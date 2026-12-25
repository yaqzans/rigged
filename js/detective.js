// The other side of the table: somebody got away with it, and you have to work out how.

// share: how much of what happened has to be proven
const CASES = {
  easy: { days: 8, strikes: 3, share: 0.6 },
  normal: { days: 6, strikes: 2, share: 0.75 },
  hard: { days: 4, strikes: 2, share: 0.85 }
};
const CRIMES = { district: ["buy", "scare", "redraw", "stuff", "van"], country: ["tv", "poll", "smear", "judge", "bots", "scandal", "coin", "charity", "abroad", "cake", "diplomas", "blackout"] };
// where each of them can be found, since elections got more complicated
const TRACES = { papers: ["tv", "smear", "judge", "coin", "charity", "cake", "diplomas", "blackout"], online: ["poll", "bots", "scandal"], embassy: ["abroad"] };
// what a day can be spent on
const LOOKS = { ask: "district", private: "district", papers: "country", oldmap: "country", online: "country", embassy: "country" };

// everything that really happened, as "trick:district" or "trick"
function crimes(s) {
  const list = [];
  for (const p of s.places) {
    if (p.buys) list.push("buy:" + p.id);
    if (p.scared) list.push("scare:" + p.id);
    if (p.stuffed) list.push("stuff:" + p.id);
    if (p.lost) list.push("van:" + p.id);
  }
  new Set(s.borders.map(b => b[0])).forEach(i => list.push("redraw:" + i));
  for (const [t, n] of [["tv", s.tv], ["poll", s.polls], ["smear", s.smears], ["judge", s.judges]]) if (n) list.push(t);
  for (const t of ["bots", "scandal", "coin", "charity", "cake", "diplomas", "blackout"]) if (s.used[t]) list.push(t);
  if (s.abroad) list.push("abroad");
  return list;
}

function opencase(s, grade = "normal") {
  const all = crimes(s), g = s.v > 1 ? { ...CASES[grade], days: CASES[grade].days + 2 } : CASES[grade];
  return { s, all, grade, need: Math.min(all.length, 10, Math.max(3, Math.ceil(all.length * g.share))), days: g.days, allowed: g.strikes, strikes: 0, found: [], wrong: [], looked: {}, chance: dice(s.seed + 7), over: null };
}

const prove = (k, c) => { if (!k.found.includes(c)) k.found.push(c); if (k.found.length >= k.need) k.over = "caught"; };
const fresh = (k, what, i) => !k.looked[what + (LOOKS[what] === "district" ? ":" + i : "")];

// spend a day. Returns what turned up
function look(k, what, i) {
  const p = k.s.places[i], out = { what, place: i, found: [] };
  k.days--;
  if (what === "ask") {
    // more evidence, more talk. Cleaned-up districts go quiet, which says something too
    const heard = (crime, e) => { if (k.all.includes(crime + ":" + i) && k.chance() < Math.min(0.95, 0.4 + e / 14)) out.found.push(crime + ":" + i); };
    heard("buy", p.witnesses); heard("scare", p.videos); heard("stuff", p.boxes); heard("van", p.boxes);
    out.quiet = !!p.hushed;
  }
  if (what === "private") out.support = honest(land(k.s), p) + k.chance.normal(0.006);
  if (TRACES[what]) out.found = k.all.filter(c => (k.s.v > 1 ? TRACES[what] : CRIMES.country).includes(c));
  if (what === "oldmap") out.found = k.all.filter(c => c.startsWith("redraw"));
  k.looked[what + (LOOKS[what] === "district" ? ":" + i : "")] = out;
  out.found.forEach(c => prove(k, c));
  return out;
}

// say it out loud without waiting for proof. A wrong one is a strike
function accuse(k, c) {
  if (k.all.includes(c)) { prove(k, c); return true; }
  k.wrong.push(c); k.strikes++;
  if (k.strikes >= k.allowed && !k.over) k.over = "sacked";
  return false;
}
// say it was all fair. Once in a while that is even true
const clear = k => { if (!k.over) k.over = k.all.length ? "fooled" : "cleared"; };
const cracked = k => k.over === "caught" || k.over === "cleared";
