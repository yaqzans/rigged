// A bot that rigs elections well. It makes the cases for the investigator, and check/ uses it to balance the game.

const phi = x => 1 / (1 + Math.exp(-1.7 * x));

// how promising a position looks: chance of winning times chance of getting away with it
function outlook(s) {
  const c = COUNTRIES[s.country], left = s.phase === "campaign" ? RULES.weeks - s.week + 1 : 0;
  const res = s.places.map(p => (p.result && s.counted.includes(p.id) ? p.result : now(s, p)));
  let win;
  if (c.law === "districts" || c.law === "points") {
    const sd = 0.02 + 0.006 * left; let q = [1];
    s.places.forEach((p, i) => {
      const k = c.law === "points" ? POINTS[p.kind] : 1, w = s.counted.includes(i) ? +(res[i].share > 0.5) : phi((res[i].share - 0.5 + 0.004 * left) / sd);
      const n = Array(q.length + k).fill(0); q.forEach((v, j) => { n[j] += v * (1 - w); n[j + k] += v * w; }); q = n;
    });
    win = q.slice(c.need).reduce((a, b) => a + b, 0);
  } else win = phi((tally(s, res) - 50 + 0.35 * left) / (0.9 * (1 - s.counted.length / 14) + 0.45 * left));
  let risk = 0;
  if (left > 1) { const pull = s.places.map(p => (p.id === s.nell ? 0 : 1 + trail(p) / 3)), all = sum(pull, x => x); risk = sum(s.places, p => pull[p.id] / all * storyrisk(p)) * (left - 1) * RULES.story; }
  // Lind keeps campaigning unless she is kept at home
  // nobody wins a country that has burned down
  const burning = s.v > 1 ? Math.max(0.05, 1 - Math.max(0, s.anger + 6 * Math.max(0, left - 2) * (s.anger > 45) - 62) / 50) : 1;
  if (s.v > 1 && left > 1) risk = sum(s.places, p => Math.min(1, trail(p) / 40)) * (left - 1) * 0.9 + (1 - 0.5 ** s.dirty) * 4 + (s.puppet ? 5 : 0) + (s.went && !s.had.includes("tape") ? 7 : 0);
  const rest = burning * (1 - 0.02 * Math.max(0, left - s.quiet));
  return (win + 0.0005) * phi((s.limit - 2 - risk - doubt(s).total) / 11) * rest;
}
const copy = s => ({ ...s, places: s.places.map(p => ({ ...p })), log: [], counted: s.counted.slice(), owed: s.owed.slice(), used: { ...s.used }, borders: [], trend: [] });
const spots = (s, t) => (TRICKS[t].where === "country" ? [0] : s.places.map(p => p.id));

// tries every move it is allowed and keeps the one that looks best
function clever(set, slip = 0, taste = {}) {
  return (s, R) => {
    let best = null, top = outlook(s) * 1.0001; const moves = [];
    for (const t of set) if (TRICKS[t].where !== "night") for (const i of spots(s, t)) if (allowed(s, t, i)) moves.push([t, i]);
    if (R() < slip && moves.length) return moves[Math.floor(R() * moves.length)];
    for (const [t, i] of moves) { const c = copy(s); act(c, t, i); const v = outlook(c) * (1 - 0.0025 * (s.money - c.money)) * (taste[t] ?? 1); if (v > top) { top = v; best = [t, i]; } }
    return best;
  };
}

// the best answer to a dilemma. It never gambles
function wisest(s) {
  let best = 1, top = -1;
  for (const k of [0, 1, 2]) {
    if (k === 2 && !answers(s.dilemma)[2] || !affordable(s, k)) continue;
    const c = copy(s), m = c.money; answer(c, k);
    const v = outlook(c) * (1 + 0.004 * (c.money - m) + 0.05 * (c.moves - s.moves));
    if (v > top) { top = v; best = k; }
  }
  return best;
}

// plays a whole election. bot picks the moves, set is what it may use, slips makes it careless
function playout(country, level, seed, slips = 0, bot = null, set = null) {
  const s = newgame(country, level, seed), R = dice(seed + 99);
  set ??= tricksof(s); bot ??= clever(set, slips);
  while (s.phase === "campaign") {
    if (s.dilemma) {
      answer(s, wisest(s));
    }
    let m, k = 0;
    while (k++ < 9 && (m = bot(s, R))) act(s, ...m);
    endweek(s);
  }
  while (s.phase === "night") {
    for (const t of ["stuff", "van"]) {
      if (!set.includes(t)) continue;
      for (;;) {
        let b = null, top = outlook(s) * 1.02;
        for (const p of s.places) if (allowed(s, t, p.id)) { const c = copy(s); act(c, t, p.id); const v = outlook(c); if (v > top) { top = v; b = p.id; } }
        if (b === null) break;
        act(s, t, b);
      }
    }
    countnext(s);
  }
  return s;
}
