// Friend kitchens over public MQTT brokers (no account, no backend). Each member publishes one retained record.
// Since 1.9.5 everything is end-to-end encrypted: the kitchen code is stretched with PBKDF2 into an AES-GCM key and
// a topic id, so the brokers (and anyone listening on them) only see random topic names and scrambled bytes.
(function () {
  const F = (window.FR = { members: {}, chat: [], live: null, status: "off", listeners: [], data: {}, hooks: {} });
  const BROKERS = ["wss://broker.emqx.io:8084/mqtt", "wss://broker.hivemq.com:8884/mqtt", "wss://test.mosquitto.org:8081/mqtt"];
  const BASE = "wolfscookmaster/v2/";
  const OLD_BASE = "wolfscookmaster/v1/"; // unencrypted, before 1.9.5; cleared on join
  let client = null, room = null, prefix = "", key = null, gen = 0;
  const te = new TextEncoder(), td = new TextDecoder();
  // Kitchen code -> AES key + topic id. 200,000 PBKDF2 rounds make guessing codes slow; the topic id reveals nothing about the code.
  const deriveRoom = async (code) => {
    const base = await crypto.subtle.importKey("raw", te.encode(code), "PBKDF2", false, ["deriveBits"]);
    const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", salt: te.encode("wolfscookmaster/v2 kitchen"), iterations: 200000, hash: "SHA-256" }, base, 384));
    const k = await crypto.subtle.importKey("raw", bits.slice(0, 32), "AES-GCM", false, ["encrypt", "decrypt"]);
    return { k, id: Array.from(bits.slice(32, 48), (b) => b.toString(16).padStart(2, "0")).join("") };
  };
  // Payload = 12-byte IV + AES-GCM ciphertext. The sub-topic is authenticated too, so a record can't be replayed under another topic.
  const seal = async (k, sub, obj) => {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: te.encode(sub) }, k, te.encode(JSON.stringify(obj))));
    const out = new Uint8Array(12 + ct.length); out.set(iv); out.set(ct, 12); return out;
  };
  const open = async (k, sub, buf) => {
    const b = new Uint8Array(buf);
    if (b.length < 29) throw new Error("short");
    return JSON.parse(td.decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: b.slice(0, 12), additionalData: te.encode(sub) }, k, b.slice(12))));
  };
  // Sends and receives go through queues so encryption never reorders them (e.g. a record followed by its delete).
  let sendQ = Promise.resolve(), recvQ = Promise.resolve();
  const send = (sub, obj, retain) => {
    const c = client, p = prefix, k = key;
    if (!c || !k) return false;
    sendQ = sendQ.then(async () => { c.publish(p + sub, obj == null ? "" : await seal(k, sub, obj), { retain: !!retain, qos: 0 }); }).catch((e) => console.warn("send", e));
    return true;
  };
  // Wipe the old unencrypted kitchen (all retained records under v1/<code>) from every broker, once per kitchen and device.
  const clearOld = async (code) => {
    const flag = "cm.v1clean." + code;
    if (localStorage.getItem(flag)) return;
    let ok = 0;
    for (const url of BROKERS) {
      try {
        const c = await tryConnect(url);
        c.on("message", (topic, payload, packet) => { if (packet && packet.retain && payload && payload.length) c.publish(topic, "", { retain: true, qos: 0 }); });
        c.subscribe(OLD_BASE + code + "/#", { qos: 0 });
        await new Promise((r) => setTimeout(r, 6000));
        c.end(); ok++;
      } catch (e) { console.warn("v1 cleanup", url, e); }
    }
    if (ok) localStorage.setItem(flag, "1");
  };
  // Anyone who knows the broker can publish into a kitchen, so every incoming record is cleaned before the app sees it:
  // no "<" or ">" in any text, ids are plain letters/digits, pictures must be data:image URLs, numbers are real numbers.
  const ID_KEYS = new Set(["id", "uid", "byUid", "rid", "did", "k", "fav", "fbv", "votes", "dvote"]);
  const IMG_KEYS = new Set(["img", "thumb", "photoL"]);
  const NUM_LIMITS = { stars: [0, 5], step: [0, 999], sec: [1, 86400], ts: [0, 1e13], votes: [0, 1e6] };
  const IMG_RE = /^data:image\/(?:jpeg|jpg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/;
  const cleanId = (s) => String(s).replace(/[^A-Za-z0-9_.~-]/g, "").slice(0, 64);
  const clean = (v, key, depth) => {
    if (depth > 6) return undefined;
    if (typeof v === "string") {
      if (IMG_KEYS.has(key)) return v.length < 600000 && IMG_RE.test(v) ? v : undefined;
      if (ID_KEYS.has(key)) return cleanId(v);
      if (key in NUM_LIMITS) return clean(Number(v), key, depth);
      return v.replace(/[<>]/g, "").slice(0, 4000);
    }
    if (typeof v === "number") {
      if (!isFinite(v)) return 0;
      const lim = NUM_LIMITS[key];
      return lim ? Math.min(lim[1], Math.max(lim[0], v)) : v;
    }
    if (typeof v === "boolean" || v === null) return v;
    if (Array.isArray(v)) return v.slice(0, 500).map((x) => clean(x, key, depth + 1)).filter((x) => x !== undefined);
    if (typeof v === "object") {
      const o = {};
      for (const k of Object.keys(v)) {
        if (k === "__proto__" || k === "constructor" || k === "prototype") continue;
        const ck = k.replace(/[<>"'&]/g, "").slice(0, 64);
        // Objects keyed by id (stars per recipe, votes per duel) keep their key cleaned like an id
        const c = clean(v[k], ID_KEYS.has(key) ? key : k, depth + 1);
        if (c !== undefined) o[ck] = c;
      }
      return o;
    }
    return undefined;
  };
  F.clean = (d) => (d == null ? d : clean(d, "", 0));
  F.uid = localStorage.getItem("cm.uid") || (() => { const u = Math.random().toString(36).slice(2, 10); localStorage.setItem("cm.uid", u); return u; })();
  F.room = () => localStorage.getItem("cm.room") || "";
  F.on = (fn) => F.listeners.push(fn);
  const emit = () => F.listeners.forEach((fn) => { try { fn(); } catch (e) { console.warn(e); } });
  // New kitchens get 10 random characters (WULF-XXXXX-XXXXX, about 50 bits); old 5-character codes keep working.
  F.newCode = () => { const a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", r = crypto.getRandomValues(new Uint8Array(10)); let s = "WULF-"; r.forEach((x, i) => { s += (i === 5 ? "-" : "") + a[x % 32]; }); return s; };
  F.codeOk = (c) => /^WULF-[A-Z0-9]{5}(-[A-Z0-9]{5})?$/i.test(String(c || "").trim());
  const loadLib = () => new Promise((res, rej) => { if (window.mqtt) return res(); const s = document.createElement("script"); s.src = "https://unpkg.com/mqtt@5.10.1/dist/mqtt.min.js"; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
  const tryConnect = (url) => new Promise((res, rej) => {
    const c = mqtt.connect(url, { clientId: "cm_" + F.uid + "_" + Math.random().toString(36).slice(2, 6), clean: true, connectTimeout: 8000, reconnectPeriod: 3000, keepalive: 30, protocolVersion: 4 });
    const to = setTimeout(() => { c.end(true); rej(new Error("timeout")); }, 9000);
    c.once("connect", () => { clearTimeout(to); res(c); });
    c.once("error", (e) => { clearTimeout(to); c.end(true); rej(e); });
  });
  F.join = async (code) => {
    code = (code || "").toUpperCase().trim(); if (!code) return;
    localStorage.setItem("cm.room", code); room = code; F.members = {}; F.chat = []; F.live = null; F.data = {};
    const my = ++gen;
    F.status = "connecting"; emit();
    if (client) { try { client.end(true); } catch (e) {} client = null; }
    key = null;
    try { await loadLib(); const d = await deriveRoom(code); if (my !== gen) return; key = d.k; prefix = BASE + d.id + "/"; } catch (e) { if (my === gen) { F.status = "error"; emit(); } return; }
    let c = null;
    for (const url of BROKERS) { try { c = await tryConnect(url); break; } catch (e) { console.warn("broker", url, e); } }
    if (my !== gen) { if (c) c.end(true); return; }
    client = c;
    if (!client) { F.status = "error"; emit(); return; }
    const k = key, p = prefix;
    F.status = "on";
    client.on("reconnect", () => { F.status = "connecting"; emit(); });
    client.on("connect", () => { F.status = "on"; F.publishMe(); emit(); });
    client.on("message", (topic, buf) => { recvQ = recvQ.then(() => onMsg(topic, buf)).catch((e) => console.warn("recv", e)); });
    const onMsg = async (topic, buf) => {
      if (my !== gen || !topic.startsWith(p)) return;
      const sub = topic.slice(p.length);
      const t = sub.split("/").map(cleanId).join("/");
      // Anything that doesn't decrypt with the kitchen key (a stranger, an old client) is ignored
      let d = null; try { d = buf.length ? F.clean(await open(k, sub, buf)) : null; } catch (e) { return; }
      if (my !== gen) return;
      if (d !== null && (typeof d !== "object" || Array.isArray(d))) return;
      if (t.startsWith("m/")) { const id = t.slice(2); if (d) F.members[id] = d; else delete F.members[id]; }
      else if (t === "live") F.live = d;
      else if (t === "chat" && d) { F.chat.push(d); F.chat = F.chat.slice(-80); if (d.uid !== F.uid && F.onChat) F.onChat(d); }
      else { const parts = t.split("/"), kind = parts[0], key = parts.slice(1).join("/") || "_"; F.data[kind] = F.data[kind] || {}; if (d) F.data[kind][key] = d; else delete F.data[kind][key]; if (F.hooks[kind]) { try { F.hooks[kind](d, key); } catch (e) { console.warn(e); } } if (kind === "react" || kind === "timer" || kind === "p") { if (kind !== "p") return; } }
      emit();
    };
    client.subscribe(p + "#", { qos: 0 });
    F.publishMe(); emit();
    clearOld(code);
  };
  F.leave = () => { gen++; const c = client; if (c) { send("m/" + F.uid, null, true); sendQ = sendQ.then(() => { try { c.end(); } catch (e) {} }); } client = null; key = null; room = null; localStorage.removeItem("cm.room"); F.members = {}; F.status = "off"; emit(); };
  F.publishMe = () => { if (!client || !room || !F.buildMe) return; const me = F.buildMe(); send("m/" + F.uid, me, true); F.members[F.uid] = me; if (F.afterPublish) F.afterPublish(); };
  F.sendChat = (txt, extra) => { if (!client || !room) return; const p = Object.assign({ uid: F.uid, name: F.myName(), av: F.myAv(), txt, ts: Date.now() }, extra || {}); send("chat", p); };
  F.pub = (sub, obj, retain) => (room ? send(sub, obj, retain) : false);
  F.list = (kind) => Object.entries(F.data[kind] || {});
  F.setLive = (obj) => { if (!client || !room) return; send("live", obj || null, true); F.live = obj; emit(); };
  F.myName = () => localStorage.getItem("cm.name") || "Koch";
  F.myAv = () => localStorage.getItem("cm.av") || "🐺";
  F.inviteUrl = () => location.href.split("#")[0] + "#/join/" + (room || F.room()) + "~" + encodeURIComponent((F.myName() || "").slice(0, 24));
  F.autoJoin = () => { const r = F.room(); if (r) F.join(r); };
})();
