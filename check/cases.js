// Can the cases be solved? A careful investigator, one who guesses, and one who only asks around.
// Run: node check/cases.js [cases per country]
const { E } = require("./bots.js"), N = +process.argv[2] || 40;
const cases = c => { const l = []; for (let k = 1; l.length < N && k < N * 12; k++) { const s = E.playout(c, "easy", k * 31, 0.2); if (E.inpower(s)) l.push(s); } return l; };

// reads the numbers like a person would: jumps over the poll, odd turnout, sudden steps in the weekly polls
function clues(k, i) {
  const s = k.s, p = s.places[i], own = k.looked["private:" + i], base = own ? own.support : p.poll;
  return { jump: (p.result.share - base) * 100, crowd: (p.result.turnout - p.turnout) * 100 };
}
function careful(k, R) {
  E.look(k, "papers"); for (const w of ["online", "oldmap", "embassy"]) if (!k.over) E.look(k, w);
  const fakes = k.found.includes("poll") ? 3 * k.s.polls : 0;
  while (k.days > 0 && !k.over) {
    const i = k.s.places.map(p => { const c = clues(k, p.id); return [(k.looked["ask:" + p.id] ? -99 : 0) + Math.abs(c.crowd) + Math.max(0, c.jump + fakes), p.id]; }).sort((a, b) => b[0] - a[0])[0][1];
    E.look(k, "ask", i);
  }
  // then accuse where the numbers are clearest
  const guess = [];
  k.s.places.forEach(p => { const c = clues(k, p.id), has = x => k.found.includes(x + ":" + p.id);
    if (c.crowd < -4.5 && !has("scare")) guess.push([-c.crowd, "scare:" + p.id]);
    if (c.crowd > 4 && !has("stuff")) guess.push([c.crowd, "stuff:" + p.id]);
    const left = c.jump + fakes - (has("scare") || c.crowd < -4.5 ? 4 : 0) - (has("stuff") || c.crowd > 4 ? 4 : 0);
    if (left > 3.8 && !has("buy")) guess.push([left, "buy:" + p.id]); });
  guess.sort((a, b) => b[0] - a[0]).forEach(g => { if (!k.over) E.accuse(k, g[1]); });
}
const guesser = (k, R) => { while (!k.over) E.accuse(k, ["buy", "scare", "stuff", "redraw"][R() * 4 | 0] + ":" + (R() * 12 | 0)); };
const asker = k => { E.look(k, "papers"); const l = [...Array(12).keys()].sort(() => Math.random() - 0.5); while (k.days && !k.over) E.look(k, "ask", l.pop()); };
for (const c of (process.argv[3] ? [process.argv[3]] : Object.keys(E.COUNTRIES))) {
  const l = cases(c), R = E.dice(5), rate = (f, g) => Math.round(100 * l.filter(s => { const k = E.opencase(s, g); f(k, R); return k.over === "caught"; }).length / l.length);
  // sending it as a link and opening it again must give exactly the same election
  const same = l.every(s => { const r = E.unpack(E.pack(s)); return r && JSON.stringify(r.places) === JSON.stringify(s.places) && JSON.stringify(E.crimes(r)) === JSON.stringify(E.crimes(s)); });
  const all = g => `${g} ${rate(careful, g)}/${rate(asker, g)}/${rate(guesser, g)}%`;
  console.log(`${c}: careful / only asks around / guesses: ${["easy", "normal", "hard"].map(all).join(", ")} | ${(l.reduce((a, s) => a + E.crimes(s).length, 0) / l.length).toFixed(1)} crimes a case, link ${E.pack(l[0]).length} letters, links work: ${same}`);
}
