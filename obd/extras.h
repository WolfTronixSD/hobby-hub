// Readings beyond the standard set, for Hyundai and Kia. Only services that READ (21 and 22) are used.
// Decoding rules from the OBDb project (github.com/OBDb), licensed CC BY-SA 4.0. Battery current and voltage added from recorded answers.
#pragma once
#include <stdint.h>
#include <string>
#include <vector>
#include <math.h>
#include <string.h>

enum { G_BATT, G_HEALTH, G_MOTOR, G_TIRES, G_TRANS, G_ODO, G_OIL, G_AWD, G_CABIN, GROUPS };
struct ExCmd { uint8_t group; uint16_t header; const char *cmd; };
static const ExCmd EXC[] = {                       // the first one in a group that answers is kept
  {G_BATT, 0x7E4, "220101"}, {G_BATT, 0x7E4, "2101"}, {G_HEALTH, 0x7E4, "220105"}, {G_MOTOR, 0x7E3, "22E002"}, {G_TIRES, 0x7A0, "22C00B"},
  {G_TRANS, 0x7E1, "2201A0"}, {G_TRANS, 0x7E1, "21A0"}, {G_ODO, 0x7C6, "22B002"}, {G_OIL, 0x7E0, "22E001"}, {G_AWD, 0x740, "2201A1"}, {G_CABIN, 0x7B3, "220101"}};
static const int NCMD = sizeof EXC / sizeof *EXC;

enum { X_SOC, X_AMPS, X_VOLTS, X_BTEMP, X_SOH, X_MRPM, X_MTORQUE, X_MTEMP, X_TFL, X_TFR, X_TRL, X_TRR, X_ATF, X_GEAR, X_LEVER, X_ODO, X_OIL, X_AWD, X_CABIN, X_BKW, X_MKW, NEX };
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
  {G_AWD, "All-wheel torque", "Nm", 128, 16, 1, 0, 0, .125f, 0, -4000, 4000}, {G_CABIN, "Cabin temp", "C", 64, 8, 0, 0, 1, .5f, -40, -39, 85},
  {G_BATT, "Battery power", "kW", 0, 0, 0, 0, 0, 0, 0, 0, 0}, {G_MOTOR, "Motor power", "kW", 0, 0, 0, 0, 0, 0, 0, 0, 0}};

struct Extras {
  float v[NEX]; uint32_t at[NEX] = {0}; uint16_t ok = 0; bool probed = false;   // ok: one bit per command that answered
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
  for (int i = 0; i < NEX; i++) {
    const ExDef &x = EXD[i]; if (x.group != g || !x.len) continue;
    size_t a = skip + x.bit / 8, n = x.len / 8; if (a + n > d.size()) continue;
    uint32_t r = 0; for (size_t j = 0; j < n; j++) r |= (uint32_t)d[a + j] << 8 * (x.little ? j : n - 1 - j);
    if (x.zeroIsNone && !r) continue;
    int32_t s = x.sign && r >> (x.len - 1) & 1 ? (int32_t)r - (1 << x.len) : (int32_t)r;
    float f = s * x.mul + x.add; if (f < x.lo || f > x.hi) continue;
    e.set(i, f, now);
  }
  if (g == G_BATT && e.at[X_VOLTS] && e.at[X_AMPS]) e.set(X_BKW, e.v[X_AMPS] * e.v[X_VOLTS] / 1000, now);       // + = battery is giving
  if (g == G_MOTOR && e.at[X_MRPM] && e.at[X_MTORQUE]) e.set(X_MKW, e.v[X_MRPM] * e.v[X_MTORQUE] * 6.2832f / 60000, now);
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
static std::string carName(const std::string &v) {
  static const struct { const char *w, *n; } M[] = {{"KNA", "Kia"}, {"KNC", "Kia"}, {"KND", "Kia"}, {"5XX", "Kia"}, {"5XY", "Kia"}, {"3KP", "Kia"}, {"U5Y", "Kia"}, {"KMT", "Genesis"}, {"KMU", "Genesis"},
    {"1HG", "Honda"}, {"2HG", "Honda"}, {"19X", "Honda"}, {"JHM", "Honda"}, {"SHH", "Honda"}, {"2HK", "Honda"}, {"5J6", "Honda"}, {"7FA", "Honda"}, {"5FN", "Honda"}, {"5YJ", "Tesla"}, {"7SA", "Tesla"}, {"JT", "Toyota"}, {"4T", "Toyota"}, {"5TD", "Toyota"}, {"2T", "Toyota"},
    {"WVW", "Volkswagen"}, {"3VW", "Volkswagen"}, {"1VW", "Volkswagen"}, {"WAU", "Audi"}, {"WA1", "Audi"}, {"WBA", "BMW"}, {"5UX", "BMW"}, {"WDD", "Mercedes"}, {"W1K", "Mercedes"}, {"1FA", "Ford"}, {"1FM", "Ford"}, {"1FT", "Ford"}, {"3FA", "Ford"},
    {"1G1", "Chevrolet"}, {"1GC", "Chevrolet"}, {"JM1", "Mazda"}, {"3MZ", "Mazda"}, {"JF", "Subaru"}, {"4S", "Subaru"}, {"1N4", "Nissan"}, {"5N1", "Nissan"}, {"JN", "Nissan"}, {"1C", "Chrysler group"}};
  if (v.size() != 17) return ""; std::string n = "Car";
  for (auto &m : M) if (v.compare(0, strlen(m.w), m.w) == 0) { n = m.n; break; }
  if (n == "Car" && isHyundaiKia(v)) n = "Hyundai";
  int y = vinYear(v); return y ? n + " " + std::to_string(y) : n;
}
