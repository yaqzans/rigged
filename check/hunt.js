// Looks for a strategy that beats the game: starts from the best bot and keeps changing its taste for each trick.
// Run: node check/hunt.js country [level] [seconds]
const { E, run, clever } = require("./bots.js");
const [, , country = "brovenia", level = "normal", seconds = 40] = process.argv, all = [...E.COUNTRIES[country].tricks, ...E.COUNTRIES[country].more];
const score = (t, n, from) => run("", country, level, clever(all, 0, t), all, n, true, from);
let best = {}, top = score(best, 90, 0).power, tries = 0; const start = top, end = Date.now() + seconds * 1000;
while (Date.now() < end) {
  const t = { ...best };
  for (let k = 0; k < 2; k++) { const x = all[Math.random() * all.length | 0]; t[x] = Math.min(4, Math.max(0.2, (t[x] ?? 1) * Math.exp((Math.random() - 0.5) * 1.6))); }
  const r = score(t, 90, 0).power; tries++; if (r >= top) { top = r; best = t; }
}
// judged on elections it has never seen
const fair = score(best, 300, 100000);
console.log(`${country} ${level}: plain bot ${start}%, best of ${tries} changed strategies on new elections:` + fair.text);
