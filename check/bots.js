// Bots that look for tricks that are too strong. Run: node check/bots.js [games] [level]
const fs = require("fs"), path = require("path");
const E = new Function(["engine", "bot", "detective"].map(f => fs.readFileSync(path.join(__dirname, "../js/" + f + ".js"), "utf8")).join("\n") +
  "; return { RULES, LEVELS, COUNTRIES, TRICKS, DILEMMAS, POINTS, newgame, votes, now, tally, enough, doubt, trail, storyrisk, allowed, act, answer, affordable, endweek, countnext, counted, results, canblame, blame, deny, proven, inpower, stars, pack, unpack, cost, dump, sum, honest, dice, outlook, copy, clever, playout, opencase, crimes, look, accuse, LOOKS, fresh, clear, cracked, DEALS, FAVOURS, callin };")();
const { COUNTRIES, outlook, copy, clever } = E;
const random = set => (s, R) => { const m = []; for (const t of set) if (E.TRICKS[t].where !== "night") for (const i of (E.TRICKS[t].where === "country" ? [0] : s.places.map(p => p.id))) if (E.allowed(s, t, i)) m.push([t, i]); return m.length ? m[Math.floor(R() * m.length)] : null; };

function game(country, level, seed, bot, set, wise = true) {
  const s = E.newgame(country, level, seed), used = {}; let r = seed * 7919 + 1; const R = () => (r = (r * 16807) % 2147483647) / 2147483647;
  const note = t => { used[t] = (used[t] || 0) + 1; };
  while (s.phase === "campaign") {
    // HAGGLE=1 haggles over every deal, to see whether that is too good
    if (process.env.HAGGLE && E.DEALS[s.dilemma] && E.affordable(s, 2)) { E.answer(s, 2); note("haggle"); }
    if (process.env.PAY && E.DEALS[s.dilemma] && E.affordable(s, 0)) E.answer(s, 0);
    if (s.dilemma) { const v = [0, 1].map(k => { if (!E.affordable(s, k)) return -1; if (!wise) return R(); const c = copy(s), m = c.money; E.answer(c, k); return outlook(c) * (1 + 0.004 * (c.money - m) + 0.05 * (c.moves - s.moves)); }); E.answer(s, v[1] > v[0] ? 1 : 0); }
    // favours are used as soon as they help (NOFAVOURS=1 leaves them alone)
    if (wise && !process.env.NOFAVOURS) for (const f of s.owed.slice()) { const c = copy(s); E.callin(c, f); if (outlook(c) * (1 + 0.004 * (c.money - s.money)) > outlook(s) * 1.03) { E.callin(s, f); note("favour"); } }
    // PAY=1 pays everybody, to collect favours
    let m, k = 0; while (k++ < 9 && (m = bot(s, R))) { E.act(s, ...m); note(m[0]); }
    E.endweek(s);
  }
  while (s.phase === "night") {
    for (const t of ["stuff", "van"]) if (set.includes(t)) for (;;) { let b = null, top = outlook(s) * 1.02; for (const p of s.places) if (E.allowed(s, t, p.id)) { const c = copy(s); E.act(c, t, p.id); const v = outlook(c); if (v > top) { top = v; b = p.id; } } if (b === null) break; E.act(s, t, b); note(t); }
    E.countnext(s);
  }
  const before = E.proven(s);
  if (wise && s.won && before >= s.limit) { const big = () => s.findings.map((f, i) => [f.points, i]).sort((a, b) => b[0] - a[0])[0][1]; if (E.canblame(s)) { E.blame(s, big()); note("blame"); } if (E.proven(s) >= s.limit) { E.deny(s, big()); note("deny"); } }
  return { s, used, won: s.won, power: E.inpower(s), total: E.proven(s), stars: E.stars(s) };
}
function run(name, country, level, bot, set, n, wise = true, seed0 = 0) {
  const g = Array.from({ length: n }, (_, k) => game(country, level, seed0 + k + 1, bot, set, wise)), P = f => Math.round(100 * g.filter(f).length / n), u = {};
  g.forEach(x => Object.entries(x.used).forEach(([k, v]) => { u[k] = (u[k] || 0) + v / n; }));
  return { power: P(x => x.power), text: `${name} ${P(x => x.power)}% (won ${P(x => x.won)}%, 2 stars ${P(x => x.stars > 1)}%, 3 stars ${P(x => x.stars > 2)}%) ` + Object.entries(u).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + " " + v.toFixed(1)).join(", ") };
}
function report(country, level, n) {
  const all = COUNTRIES[country].tricks, one = (set, slip) => run("", country, level, clever(set, slip), set, n).power;
  const out = [`${country} (${level})`, "  " + run("best mix", country, level, clever(all), all, n).text, "  slips " + one(all, 0.25) + ", random " + run("", country, level, random(all), all, n, false).power + ", honest " + one(["rally"]) ];
  out.push("  alone   " + all.filter(t => t !== "rally" && t !== "hush" && t !== "judge" && t !== "smear").map(t => t + " " + one([t, "rally"])).join(", "));
  out.push("  without " + all.map(t => t + " " + one(all.filter(x => x !== t))).join(", "));
  return out.join("\n");
}
module.exports = { E, run, clever, random, game, report, outlook, copy };
if (require.main === module) for (const c of (process.argv[4] ? [process.argv[4]] : Object.keys(COUNTRIES))) console.log(report(c, process.argv[3] || "normal", +process.argv[2] || 60));
