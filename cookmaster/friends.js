// Friend kitchens over public MQTT brokers (no account, no backend). Each member publishes one retained record.
(function () {
  const F = (window.FR = { members: {}, chat: [], live: null, status: "off", listeners: [], data: {}, hooks: {} });
  const BROKERS = ["wss://broker.emqx.io:8084/mqtt", "wss://broker.hivemq.com:8884/mqtt", "wss://test.mosquitto.org:8081/mqtt"];
  const BASE = "wolfscookmaster/v1/";
  let client = null, room = null;
  F.uid = localStorage.getItem("cm.uid") || (() => { const u = Math.random().toString(36).slice(2, 10); localStorage.setItem("cm.uid", u); return u; })();
  F.room = () => localStorage.getItem("cm.room") || "";
  F.on = (fn) => F.listeners.push(fn);
  const emit = () => F.listeners.forEach((fn) => { try { fn(); } catch (e) { console.warn(e); } });
  F.newCode = () => { const a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; let s = "WULF-"; for (let i = 0; i < 5; i++) s += a[Math.floor(Math.random() * a.length)]; return s; };
  const loadLib = () => new Promise((res, rej) => { if (window.mqtt) return res(); const s = document.createElement("script"); s.src = "https://unpkg.com/mqtt@5/dist/mqtt.min.js"; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
  const tryConnect = (url) => new Promise((res, rej) => {
    const c = mqtt.connect(url, { clientId: "cm_" + F.uid + "_" + Math.random().toString(36).slice(2, 6), clean: true, connectTimeout: 8000, reconnectPeriod: 3000, keepalive: 30, protocolVersion: 4 });
    const to = setTimeout(() => { c.end(true); rej(new Error("timeout")); }, 9000);
    c.once("connect", () => { clearTimeout(to); res(c); });
    c.once("error", (e) => { clearTimeout(to); c.end(true); rej(e); });
  });
  F.join = async (code) => {
    code = (code || "").toUpperCase().trim(); if (!code) return;
    localStorage.setItem("cm.room", code); room = code; F.members = {}; F.chat = []; F.live = null; F.data = {};
    F.status = "connecting"; emit();
    try { await loadLib(); } catch (e) { F.status = "error"; emit(); return; }
    if (client) { try { client.end(true); } catch (e) {} client = null; }
    for (const url of BROKERS) { try { client = await tryConnect(url); break; } catch (e) { console.warn("broker", url, e); } }
    if (!client) { F.status = "error"; emit(); return; }
    F.status = "on";
    client.on("reconnect", () => { F.status = "connecting"; emit(); });
    client.on("connect", () => { F.status = "on"; F.publishMe(); emit(); });
    client.on("message", (topic, buf) => {
      const t = topic.slice((BASE + room + "/").length);
      let d = null; try { d = buf.length ? JSON.parse(buf.toString()) : null; } catch (e) { return; }
      if (t.startsWith("m/")) { const id = t.slice(2); if (d) F.members[id] = d; else delete F.members[id]; }
      else if (t === "live") F.live = d;
      else if (t === "chat" && d) { F.chat.push(d); F.chat = F.chat.slice(-80); if (d.uid !== F.uid && F.onChat) F.onChat(d); }
      else { const parts = t.split("/"), kind = parts[0], key = parts.slice(1).join("/") || "_"; F.data[kind] = F.data[kind] || {}; if (d) F.data[kind][key] = d; else delete F.data[kind][key]; if (F.hooks[kind]) { try { F.hooks[kind](d, key); } catch (e) { console.warn(e); } } if (kind === "react" || kind === "timer" || kind === "p") { if (kind !== "p") return; } }
      emit();
    });
    client.subscribe(BASE + room + "/#", { qos: 0 });
    F.publishMe(); emit();
  };
  F.leave = () => { if (client) { try { client.publish(BASE + room + "/m/" + F.uid, "", { retain: true }); client.end(); } catch (e) {} } client = null; room = null; localStorage.removeItem("cm.room"); F.members = {}; F.status = "off"; emit(); };
  F.publishMe = () => { if (!client || !room || !F.buildMe) return; const me = F.buildMe(); client.publish(BASE + room + "/m/" + F.uid, JSON.stringify(me), { retain: true, qos: 0 }); F.members[F.uid] = me; if (F.afterPublish) F.afterPublish(); };
  F.sendChat = (txt, extra) => { if (!client || !room) return; const p = Object.assign({ uid: F.uid, name: F.myName(), av: F.myAv(), txt, ts: Date.now() }, extra || {}); client.publish(BASE + room + "/chat", JSON.stringify(p)); };
  F.pub = (sub, obj, retain) => { if (!client || !room) return false; client.publish(BASE + room + "/" + sub, obj == null ? "" : JSON.stringify(obj), { retain: !!retain, qos: 0 }); return true; };
  F.list = (kind) => Object.entries(F.data[kind] || {});
  F.setLive = (obj) => { if (!client || !room) return; client.publish(BASE + room + "/live", obj ? JSON.stringify(obj) : "", { retain: true }); F.live = obj; emit(); };
  F.myName = () => localStorage.getItem("cm.name") || "Koch";
  F.myAv = () => localStorage.getItem("cm.av") || "🐺";
  F.inviteUrl = () => location.href.split("#")[0] + "#/join/" + (room || F.room()) + "~" + encodeURIComponent((F.myName() || "").slice(0, 24));
  F.autoJoin = () => { const r = F.room(); if (r) F.join(r); };
})();
