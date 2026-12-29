// Readings beyond the standard set, for Hyundai and Kia. Only services that READ (21 and 22) are used.
// Decoding rules from the OBDb project (github.com/OBDb), licensed CC BY-SA 4.0. Battery current and voltage added from recorded answers.
#pragma once
#include <stdint.h>
#include <string>
#include <vector>
#include <math.h>
#include <string.h>

enum { G_BATT, G_HEALTH, G_MOTOR, G_TIRES, G_TRANS, G_ODO, G_OIL, G_AWD, G_CABIN, G_VENT, G_CELL1, G_CELL2, G_CELL3, G_COOL, G_BOOST, G_MISS, G_WHEEL, G_BODY, G_LOCK, G_RAIL, G_LOWP, G_TSOC, G_TTEMP, G_TINV, G_TRES, GROUPS };
struct ExCmd { uint8_t group; uint16_t header; const char *cmd; };
static const ExCmd EXC[] = {                       // the first one in a group that answers is kept
  {G_BATT, 0x7E4, "220101"}, {G_BATT, 0x7E4, "2101"}, {G_HEALTH, 0x7E4, "220105"}, {G_MOTOR, 0x7E3, "22E002"}, {G_TIRES, 0x7A0, "22C00B"},
  {G_TRANS, 0x7E1, "2201A0"}, {G_TRANS, 0x7E1, "21A0"}, {G_ODO, 0x7C6, "22B002"}, {G_OIL, 0x7E0, "22E001"}, {G_AWD, 0x740, "2201A1"}, {G_CABIN, 0x7B3, "220100"}, {G_VENT, 0x7B3, "220101"},
  {G_CELL1, 0x7E4, "220102"}, {G_CELL2, 0x7E4, "220103"}, {G_CELL3, 0x7E4, "220104"}, {G_COOL, 0x7E4, "220106"}, {G_BOOST, 0x7E0, "22E003"}, {G_MISS, 0x7E0, "22E00D"}, {G_WHEEL, 0x7E7, "22C101"}, {G_BODY, 0x770, "22BC03"}, {G_LOCK, 0x770, "22BC04"},
  {G_CELL1, 0x7E4, "2102"}, {G_CELL2, 0x7E4, "2103"}, {G_CELL3, 0x7E4, "2104"},
  {G_RAIL, 0x7E0, "22E023"}, {G_RAIL, 0x7E0, "2123"}, {G_LOWP, 0x7E0, "22E006"},
  // Toyota hybrids such as the Prius v (third generation), all from the hybrid computer
  {G_BATT, 0x7E2, "2198"}, {G_CELL1, 0x7E2, "2181"}, {G_TSOC, 0x7E2, "2101"}, {G_TTEMP, 0x7E2, "2187"}, {G_TINV, 0x7E2, "2171"}, {G_TRES, 0x7E2, "2195"}};        // the same cells in hybrids up to about 2019. New lines go at the end: the numbers are saved
static const uint64_t LIST_4 = 1ull << 63;           // marks a car that was asked with this list. Change the letter of its storage key when old lines move
static const int FIRST_TOYOTA = 27;
static const int NCMD = sizeof EXC / sizeof *EXC;
static_assert(NCMD < 63 && NCMD == FIRST_TOYOTA + 6, "the marks need one bit each");

enum { X_SOC, X_AMPS, X_VOLTS, X_BTEMP, X_SOH, X_MRPM, X_MTORQUE, X_MTEMP, X_TFL, X_TFR, X_TRL, X_TRR, X_ATF, X_GEAR, X_LEVER, X_ODO, X_OIL, X_AWD, X_CABIN, X_BKW, X_MKW, X_VENT, X_CLO, X_CHI, X_CDIFF, X_FAN, X_COMP, X_BOOST, X_MISS, X_WFL, X_WFR, X_WRL, X_WRR, X_DFL, X_DFR, X_DRL, X_DRR, X_TRUNK, X_PBRAKE, X_BELTD, X_BELTP, X_LOCKL, X_LOCKR, X_RAIL, X_RAILW, X_LOWP, X_FANHZ, X_INV, X_RES, NEX };   // new ones go at the end: the numbers are saved as picks
struct ExDef { uint8_t group; const char *name, *unit; uint16_t bit; uint8_t len; bool sign, little, zeroIsNone; float mul, add, lo, hi; };
static const ExDef EXD[NEX] = {
  {G_BATT, "Hybrid battery", "%", 32, 8, 0, 0, 1, .5f, 0, 0, 100}, {G_BATT, "Battery current", "A", 80, 16, 1, 0, 0, .1f, 0, -400, 400},
  {G_BATT, "Battery voltage", "V", 96, 16, 0, 0, 1, .1f, 0, 30, 900}, {G_BATT, "Battery temp", "C", 112, 8, 1, 0, 0, 1, 0, -40, 90},
  {G_HEALTH, "Battery health", "%", 200, 16, 0, 0, 1, .1f, 0, 1, 100},
  {G_MOTOR, "Electric motor", "rpm", 32, 16, 1, 1, 0, 1, 0, -20000, 20000}, {G_MOTOR, "Motor torque", "Nm", 64, 16, 1, 1, 0, .1f, 0, -500, 500}, {G_MOTOR, "Motor temp", "C", 96, 16, 1, 1, 1, .01f, 0, -40, 200},
  {G_TIRES, "Tire front left", "psi", 32, 8, 0, 0, 1, .2f, 0, 1, 51}, {G_TIRES, "Tire front right", "psi", 72, 8, 0, 0, 1, .2f, 0, 1, 51},
  {G_TIRES, "Tire rear left", "psi", 112, 8, 0, 0, 1, .2f, 0, 1, 51}, {G_TIRES, "Tire rear right", "psi", 152, 8, 0, 0, 1, .2f, 0, 1, 51},
  {G_TRANS, "Gearbox temp", "C", 104, 8, 0, 0, 1, 1, -40, -39, 170}, {G_TRANS, "Gear", "gear", 168, 8, 0, 0, 0, 1, 0, 0, 10}, {G_TRANS, "Lever", "lever", 160, 8, 0, 0, 0, 1, 0, 0, 20},
  {G_ODO, "Odometer", "km", 48, 24, 0, 0, 1, 1, 0, 1, 2000000}, {G_OIL, "Engine oil", "C", 272, 8, 0, 0, 1, .75f, -48, -47, 143},
  {G_AWD, "All-wheel torque", "Nm", 128, 16, 1, 0, 0, .125f, 0, -4000, 4000}, {G_CABIN, "Cabin temp", "C", 40, 8, 0, 0, 1, .5f, -40, -39, 85},
  {G_BATT, "Battery power", "kW", 0, 0, 0, 0, 0, 0, 0, 0, 0}, {G_MOTOR, "Motor power", "kW", 0, 0, 0, 0, 0, 0, 0, 0, 0}, {G_VENT, "AC vent air", "C", 64, 8, 0, 0, 1, .5f, -40, -39, 85},
  {G_CELL1, "Lowest cell", "V2", 0, 0, 0, 0, 0, 0, 0, 0, 0}, {G_CELL1, "Highest cell", "V2", 0, 0, 0, 0, 0, 0, 0, 0, 0}, {G_CELL1, "Cell difference", "mV", 0, 0, 0, 0, 0, 0, 0, 0, 0},
  {G_COOL, "Battery fan", "%", 64, 8, 0, 0, 0, 1, 0, 0, 100}, {G_COOL, "AC compressor", "rpm", 96, 8, 0, 0, 0, 20, 0, 0, 5100},
  {G_BOOST, "Turbo boost", "boost", 280, 16, 0, 1, 1, .0011313f, -14.7f, -14.6f, 45}, {G_MISS, "Misfires counted", "", 432, 16, 0, 1, 0, 1, 0, 0, 65000},
  {G_WHEEL, "Wheel front left", "km/h", 88, 8, 0, 0, 0, 1, 0, 0, 254}, {G_WHEEL, "Wheel front right", "km/h", 96, 8, 0, 0, 0, 1, 0, 0, 254}, {G_WHEEL, "Wheel rear left", "km/h", 104, 8, 0, 0, 0, 1, 0, 0, 254}, {G_WHEEL, "Wheel rear right", "km/h", 112, 8, 0, 0, 0, 1, 0, 0, 254},
  {G_BODY, "Door front left", "open", 34, 1, 0, 0, 0, 1, 0, 0, 1}, {G_BODY, "Door front right", "open", 35, 1, 0, 0, 0, 1, 0, 0, 1}, {G_BODY, "Door rear left", "open", 39, 1, 0, 0, 0, 1, 0, 0, 1}, {G_BODY, "Door rear right", "open", 37, 1, 0, 0, 0, 1, 0, 0, 1},
  {G_BODY, "Trunk", "open", 32, 1, 0, 0, 0, 1, 0, 0, 1}, {G_BODY, "Parking brake", "on", 36, 1, 0, 0, 0, 1, 0, 0, 1}, {G_BODY, "Belt driver", "on", 46, 1, 0, 0, 0, 1, 0, 0, 1}, {G_BODY, "Belt passenger", "on", 45, 1, 0, 0, 0, 1, 0, 0, 1},
  {G_LOCK, "Lock front left", "on", 36, 1, 0, 0, 0, 1, 0, 0, 1}, {G_LOCK, "Lock front right", "on", 37, 1, 0, 0, 0, 1, 0, 0, 1},
  {G_RAIL, "Fuel high side", "kPa", 32, 16, 0, 1, 1, .53067f, 0, 1, 34000}, {G_RAIL, "Fuel wanted", "kPa", 48, 16, 0, 1, 1, .53067f, 0, 1, 34000}, {G_LOWP, "Fuel low side", "kPa", 352, 16, 0, 1, 1, .1f, 0, 1, 2000}, {G_BATT, "Battery fan", "Hz", 224, 8, 0, 0, 0, 1, 0, 0, 254},
  {G_TINV, "Inverter temp", "C", 0, 0, 0, 0, 0, 0, 0, 0, 0}, {G_TRES, "Block resistance", "mOhm", 0, 0, 0, 0, 0, 0, 0, 0, 0}};

struct Extras {
  uint8_t raw[8] = {}; bool newBody = false;          // from about 2024/25 the body computer uses another layout: what it means is not known yet
  float v[NEX]; uint32_t at[NEX] = {0}; uint8_t cell[3][2] = {{0}}, cellGroups = 0; uint32_t cellAt[3] = {0}; bool cellRest[3] = {0}, still = false; uint8_t cellCnt[3] = {0}; int cellSum() const { return cellCnt[0] + cellCnt[1] + cellCnt[2]; } uint64_t ok = 0; bool probed = false, blocks = false;   // ok: one bit per command that answered
  bool fresh(int i, uint32_t now, uint32_t max = 90000) const { return at[i] && now - at[i] < max; }
  bool group(int g) const { for (int i = 0; i < NCMD; i++) if (EXC[i].group == g && ok >> i & 1) return true; return false; }
  void set(int i, float x, uint32_t now) { v[i] = x; at[i] = now ? now : 1; }
};
// data = the answer without header and length, starting with 62 or 61. Returns true if it belongs to cmd.
static bool decodeExtra(Extras &e, const char *cmd, const std::vector<uint8_t> &data, uint32_t now) {
  size_t k = strlen(cmd) / 2; if (data.size() <= k) return false;
  for (size_t i = 0; i < k; i++) { int x = strtoul(std::string(cmd + i * 2, 2).c_str(), nullptr, 16); if (data[i] != (i ? x : x + 0x40)) return false; }
  int g = -1; for (auto &c : EXC) if (!strcmp(c.cmd, cmd)) { g = c.group; break; }
  return g >= 0;
}
static void decodeGroup(Extras &e, int g, size_t skip, const std::vector<uint8_t> &d, uint32_t now) {
  if (g == G_BODY || g == G_LOCK) {
    bool nw = g == G_BODY ? d.size() < 11 : d.size() > skip && d[skip] == 0xBF; if (nw) e.newBody = true;
    for (int i = 0; i < 4; i++) e.raw[(g == G_LOCK) * 4 + i] = skip + 4 + i < d.size() ? d[skip + 4 + i] : 0;
    if (nw || e.newBody) { for (int i = X_DFL; i <= X_LOCKR; i++) e.at[i] = 0; return; }
  }
  for (int i = 0; i < NEX; i++) {
    const ExDef &x = EXD[i]; if (x.group != g || !x.len) continue;
    if (x.len == 1) { size_t a = skip + x.bit / 8; if (a < d.size()) e.set(i, d[a] >> (7 - x.bit % 8) & 1, now); continue; }      // one switch
    size_t a = skip + x.bit / 8, n = x.len / 8; if (a + n > d.size()) continue;
    uint32_t r = 0; for (size_t j = 0; j < n; j++) r |= (uint32_t)d[a + j] << 8 * (x.little ? j : n - 1 - j);
    if (x.zeroIsNone && !r) continue;
    int32_t s = x.sign && r >> (x.len - 1) & 1 ? (int32_t)r - (1 << x.len) : (int32_t)r;
    float f = s * x.mul + x.add; if (f < x.lo || f > x.hi) continue;
    e.set(i, f, now);
  }
  if (g >= G_CELL1 && g <= G_CELL3) {                // hybrid battery cells, 32 per answer, 20 mV steps; unused places are 0
    uint8_t lo = 255, hi = 0, n = 0, cnt = 0; for (size_t a = skip + 4; a < d.size() && n < 32; a++, n++) if (d[a] >= 100 && d[a] <= 220) { cnt++; if (d[a] < lo) lo = d[a]; if (d[a] > hi) hi = d[a]; }
    int me = g - G_CELL1; e.cellCnt[me] = cnt; e.cell[me][0] = hi ? lo : 0; e.cell[me][1] = hi; e.cellAt[me] = now ? now : 1;
    // Every cell moves when current flows, so cells from two answers may only be compared when both were measured standing and without load.
    e.cellRest[me] = e.still && e.at[X_AMPS] && now - e.at[X_AMPS] < 15000 && fabsf(e.v[X_AMPS]) < 6;
    lo = 255; hi = 0; e.cellGroups = 0;
    for (int i = 0; i < 3; i++) { if (!e.cellAt[i] || now - e.cellAt[i] > 40000 || (i != me && !(e.cellRest[i] && e.cellRest[me]))) continue; if (e.cellRest[i]) e.cellGroups++; auto &c = e.cell[i]; if (!c[1]) continue; if (c[0] < lo) lo = c[0]; if (c[1] > hi) hi = c[1]; }
    if (hi) { e.set(X_CLO, lo * .02f, now); e.set(X_CHI, hi * .02f, now); e.set(X_CDIFF, (hi - lo) * 20, now); }
  }
  if (g == G_ODO && d.size() >= skip + 12) {         // US cars leave the km field at zero and send miles behind it
    const uint8_t *q = &d[skip]; uint32_t km = q[6] << 16 | q[7] << 8 | q[8], mi = q[9] << 16 | q[10] << 8 | q[11];
    if (!km && mi && mi < 1200000) e.set(X_ODO, mi * 1.609344f, now);
  }
  if (g == G_BATT && e.at[X_VOLTS] && e.at[X_AMPS]) e.set(X_BKW, e.v[X_AMPS] * e.v[X_VOLTS] / 1000, now);       // + = battery is giving
  if (g == G_MOTOR && e.at[X_MRPM] && e.at[X_MTORQUE]) e.set(X_MKW, e.v[X_MRPM] * e.v[X_MTORQUE] * 6.2832f / 60000, now);
}

// Which question is the most overdue? want = how often each group should be asked, 0 = not now. With a fixed order the last ones hardly ever got a turn.
static int mostOverdue(const uint32_t *last, const uint32_t *want, uint64_t ok, uint32_t now) {
  int best = -1; float top = 1; for (int i = 0; i < NCMD; i++) { int g = EXC[i].group; if (!(ok >> i & 1) || !want[g]) continue; if (!last[g]) return i; float x = (float)(now - last[g]) / want[g]; if (x > top) { top = x; best = i; } } return best;
}

// Toyota's hybrid battery is watched in 14 blocks of 12 small cells, all measured in one answer. d starts with 61 and the number of the question.
static void decodeToyota(Extras &e, const char *cmd, const std::vector<uint8_t> &d, uint32_t now) {
  auto w = [&](size_t i) { return i + 4 <= d.size() ? d[i + 2] * 256 + d[i + 3] : -1; }; int q = strtoul(cmd + 2, nullptr, 16); size_t n = d.size() - 2;
  if (q == 0x98 && n >= 2) { e.set(X_AMPS, w(0) / 100.f - 327.68f, now); }
  if (q == 0x01 && n >= 22) { if (d[2 + 21]) e.set(X_SOC, d[2 + 21] * 100 / 255.f, now); }
  if (q == 0x81 && n >= 28) { float lo = 99, hi = 0, sum = 0; int k = 0; for (int i = 0; i < 14; i++) { float v = w(i * 2) * .0012205692f; if (v < 6 || v > 25) continue; k++; sum += v; if (v < lo) lo = v; if (v > hi) hi = v; }
    if (k >= 8) { e.blocks = true; e.cellCnt[0] = k; e.cellRest[0] = e.still && e.at[X_AMPS] && now - e.at[X_AMPS] < 15000 && fabsf(e.v[X_AMPS]) < 6; e.cellGroups = e.cellRest[0]; e.cellAt[0] = now ? now : 1; e.set(X_CLO, lo, now); e.set(X_CHI, hi, now); e.set(X_CDIFF, (hi - lo) * 1000, now); if (k == 14) e.set(X_VOLTS, sum, now); } }
  if (q == 0x87 && n >= 8) { float t = -99; for (int i = 1; i < 4; i++) { float x = w(i * 2) * .0039047837f - 50; if (x > t && x < 100) t = x; } if (t > -40) e.set(X_BTEMP, t, now); }
  if (q == 0x71 && n >= 1 && d[2]) e.set(X_INV, d[2] - 40, now);
  if (q == 0x95 && n >= 14) { int m = 0; for (int i = 0; i < 14; i++) if (d[2 + i] < 255 && d[2 + i] > m) m = d[2 + i]; if (m) e.set(X_RES, m, now); }
  if (e.at[X_VOLTS] && e.at[X_AMPS] && now - e.at[X_VOLTS] < 30000) e.set(X_BKW, e.v[X_AMPS] * e.v[X_VOLTS] / 1000, now);
}

// ---- which car is it? ----
static bool isHyundaiKia(const std::string &v) {
  static const char *w[] = {"KMH", "KM8", "KMT", "5NP", "5NM", "5NT", "7YA", "KNA", "KNC", "KND", "5XX", "5XY", "3KP", "TMA", "TMC", "U5Y", "NLH", "2HM", "KMU"};
  for (auto x : w) if (v.compare(0, 3, x) == 0) return true; return false;
}
// The Santa Fe and Palisade send their tire pressures in another layout, so they are left out.
static bool tiresKnown(const std::string &v) { for (auto x : {"KM8S", "5NMS", "5NMP", "KM8R", "KMHS"}) if (v.compare(0, 4, x) == 0) return false; return true; }
static int vinYear(const std::string &v) {
  if (v.size() != 17) return 0; const char *s = "ABCDEFGHJKLMNPRSTVWXY123456789", *p = strchr(s, v[9]); if (!p || !v[9]) return 0;
  int y = 1980 + (p - s); if (isalpha((unsigned char)v[6])) y += 30; return y < 1996 ? y + 30 : y;
}
// Which special questions make sense for this car? Range in EXC, empty = none.
static bool isToyotaHybrid(const std::string &v) { for (auto x : {"JTDZ", "JTDK", "JTDA", "JTDE", "JTNB", "4T1B"}) if (v.compare(0, 4, x) == 0) return true; return false; }
static bool askable(const std::string &v, int i) { return i < FIRST_TOYOTA ? isHyundaiKia(v) : isToyotaHybrid(v); }
static bool special(const std::string &v) { return isHyundaiKia(v) || isToyotaHybrid(v); }
// The model stands in the first places of the VIN. Only what is certain, otherwise just the brand.
static const char *carModel(const std::string &v) {
  static const struct { const char *w, *n; } M[] = {{"KMHE", "Sonata"}, {"KMHL", "Sonata"}, {"5NPE", "Sonata"}, {"5NPL", "Elantra"}, {"5NPD", "Elantra"}, {"KMHD", "Elantra"}, {"KM8J", "Tucson"}, {"5NMJ", "Tucson"}, {"KM8K", "Kona"}, {"5NMS", "Santa Fe"}, {"KM8S", "Santa Fe"}, {"KM8R", "Palisade"}, {"KMHC", "Ioniq"},
    {"JTDZN3E", "Prius v"}, {"JTDZ", "Prius v"}, {"JTDKDTB", "Prius c"}, {"JTDK", "Prius"}, {"2HGF", "Civic"}, {"19XF", "Civic"}, {"SHHF", "Civic"}, {"JHMF", "Civic"}, {"1HGC", "Accord"}, {"2HKR", "CR-V"}, {"5J6R", "CR-V"}, {"7FAR", "CR-V"}};
  for (auto &m : M) if (v.compare(0, strlen(m.w), m.w) == 0) return m.n; return "";
}
static std::string carName(const std::string &v) {
  static const struct { const char *w, *n; } M[] = {{"KNA", "Kia"}, {"KNC", "Kia"}, {"KND", "Kia"}, {"5XX", "Kia"}, {"5XY", "Kia"}, {"3KP", "Kia"}, {"U5Y", "Kia"}, {"KMT", "Genesis"}, {"KMU", "Genesis"},
    {"1HG", "Honda"}, {"2HG", "Honda"}, {"19X", "Honda"}, {"JHM", "Honda"}, {"SHH", "Honda"}, {"2HK", "Honda"}, {"5J6", "Honda"}, {"7FA", "Honda"}, {"5FN", "Honda"}, {"5YJ", "Tesla"}, {"7SA", "Tesla"}, {"JT", "Toyota"}, {"4T", "Toyota"}, {"5TD", "Toyota"}, {"2T", "Toyota"},
    {"WVW", "Volkswagen"}, {"3VW", "Volkswagen"}, {"1VW", "Volkswagen"}, {"WAU", "Audi"}, {"WA1", "Audi"}, {"WBA", "BMW"}, {"5UX", "BMW"}, {"WDD", "Mercedes"}, {"W1K", "Mercedes"}, {"1FA", "Ford"}, {"1FM", "Ford"}, {"1FT", "Ford"}, {"3FA", "Ford"},
    {"1G1", "Chevrolet"}, {"1GC", "Chevrolet"}, {"JM1", "Mazda"}, {"3MZ", "Mazda"}, {"JF", "Subaru"}, {"4S", "Subaru"}, {"1N4", "Nissan"}, {"5N1", "Nissan"}, {"JN", "Nissan"}, {"1C", "Chrysler group"}};
  if (v.size() != 17) return ""; std::string n = "Car";
  for (auto &m : M) if (v.compare(0, strlen(m.w), m.w) == 0) { n = m.n; break; }
  if (n == "Car" && isHyundaiKia(v)) n = "Hyundai";
  const char *m = carModel(v); if (*m) n += std::string(" ") + m; int y = vinYear(v); return y ? n + " " + std::to_string(y) : n;
}
