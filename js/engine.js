// The elections, the dirty tricks and the investigation. Nothing here touches the page.
// A game is fully described by its country, level, seed and list of moves, so it can be sent as a link.

const RULES = {
  weeks: 7, moves: 2, limit: 100, income: 9,
  noise: 0.018,          // how far a district can swing on the day
  mood: 0.007,           // how far the whole country can swing, where the total decides
  polls: 0.012,          // ordinary error in a published poll
  jump: 2.4, slack: 2.5, // doubt per point a result beats its poll, after the ordinary error
  crowd: 1.2, calm: 3.5, // doubt per point turnout is off, after what is normal
  story: 8, nose: 24,    // doubt per story, and how much evidence makes one certain
  tvs: 2, fakes: 4, redraws: 3, lastredraw: 4, smears: 2, firstjudge: 4,
  stuffs: 3, vans: 2,    // tricks on the night
  dilemma: 0.8           // chance of a dilemma at the start of a week
};

// The game grew. Elections made before that still follow the first rules (v = 1), so old links keep working.
// Version 3 only adds an invitation you can turn down: before that, Murkovia always had a video.
// Version 4 only adds more things that can happen in a week.
// Version 5: a riot no longer makes Murkovia forget to call, and one ballot van per district is enough.
// money: a week's income. pages: how many Nell needs for a front page. calm: anger that fades in a week
const MORE = { moves: 3, income: 5, pages: 3, expose: 10, page: 2, calm: 4, riot: 50, fear: 0.05, ruin: 100 };

// lind is what the rival gains in each place she visits
const LEVELS = {
  easy: { money: 60, lind: 0.008, lind2: 0.0095, nose: 11, nosy: 0.45 },
  normal: { money: 45, lind: 0.013, lind2: 0.0165, nose: 10, nosy: 0.5 },
  hard: { money: 40, lind: 0.017, lind2: 0.0195, nose: 9, nosy: 0.55 }
};

const BASIC = ["rally", "buy", "scare", "redraw", "hush", "tv", "poll", "stuff"];

// law: how votes turn into a winner. need: what it takes. start: where Grist begins, in the same unit
const COUNTRIES = {
  brovenia: { name: "Brovenia", law: "districts", need: 7, start: [3, 4], lean: 0, tricks: BASIC, more: ["cake", "bots", "scandal", "scapegoat", "merch", "dinner", "coin"] },
  pellaria: { name: "Pellaria", law: "total", need: 50, start: [45.6, 46.7], start2: [44.9, 45.9], lean: 0.02, cheap: { tv: 1.2 }, tricks: [...BASIC, "smear", "van"], more: ["trains", "bots", "scandal", "scapegoat", "merch", "dinner", "coin", "accuse", "frame", "law"] },
  voltania: { name: "Voltania", law: "points", need: 13, start: [5, 7], start2: [6, 8], lean: 0, tricks: [...BASIC, "smear"], more: ["blackout", "bots", "scandal", "scapegoat", "merch", "dinner", "coin", "accuse", "frame", "law", "charity", "split"] },
  scholia: { name: "Scholia", law: "graduates", need: 50, start: [45.2, 46.4], start2: [44.3, 45.4], lean: 0.045, weight: 3, cheap: { buy: 0.6 }, tricks: [...BASIC, "smear", "van", "judge"], more: ["diplomas", "bots", "scandal", "scapegoat", "merch", "dinner", "coin", "accuse", "frame", "law", "charity", "split"] },
  obligia: { name: "Obligia", law: "districts", need: 7, start: [3, 4], start3: [2, 3], lean: 0, turnout: 0.93, tricks: [...BASIC, "smear", "judge"], more: ["fines", "bots", "scandal", "scapegoat", "merch", "dinner", "coin", "accuse", "frame", "law", "charity", "split"] }
};
const POINTS = { city: 3, town: 2, farm: 1 };
const GRADUATES = { city: 0.42, town: 0.22, farm: 0.1 };

// cost can depend on the kind of district. trail is the evidence left behind
const same = c => ({ city: c, town: c, farm: c });
const TRICKS = {
  rally:  { code: "r", where: "district", cost: same(5), gain: 0.014 },
  buy:    { code: "b", where: "district", cost: { city: 12, town: 9, farm: 7 }, gain: 0.055, trail: 7 },
  scare:  { code: "s", where: "district", cost: { city: 8, town: 6, farm: 5 }, gain: 0.17, trail: 5 },
  redraw: { code: "d", where: "district", cost: same(8), gain: 0.05, trail: 6, worse: 6 },
  hush:   { code: "h", where: "district", cost: same(5), keeps: 0.35 },   // once a week, and does not use up a move
  tv:     { code: "t", where: "country", cost: same(24), gain: 0.018, trail: 10, worse: 11 },
  poll:   { code: "p", where: "country", cost: same(6), gain: 0.03, trail: 2 },
  smear:  { code: "m", where: "country", cost: same(12), gain: 0.003, trail: 6, worse: 8, weeks: 2 },  // Lind stays home and loses some shine
  judge:  { code: "j", where: "country", cost: same(8), gain: 12 },             // the investigators need more proof
  stuff:  { code: "x", where: "night", cost: same(9), gain: 0.055, trail: 6 },
  van:    { code: "v", where: "night", cost: same(7), gain: 0.5, trail: 7 },    // a share of the ballots goes missing

  // version 2. max: how often. earn: money it brings. anger: how much it divides the country
  bots:      { code: "u", where: "country", group: "media", max: 3, cost: same(8), gain: 0.006, trail: 3, worse: 3, anger: 6 },
  scandal:   { code: "k", where: "country", group: "media", max: 2, cost: same(7), gain: 0.006, trail: 3, worse: 4, anger: 9 },
  frame:     { code: "w", where: "country", group: "media", max: 2, cost: same(6), gain: 0, anger: 5 },   // needs a TV station, and something to frame
  scapegoat: { code: "g", where: "country", group: "divide", max: 3, cost: same(4), gain: 0.011, anger: 15 },
  accuse:    { code: "a", where: "country", group: "divide", max: 2, cost: same(5), cut: 9, anger: 8 },       // accuse Lind of what you did
  split:     { code: "z", where: "country", group: "divide", max: 2, cost: same(4), weeks: 1, anger: 11 },     // an argument about nothing keeps Lind busy
  merch:     { code: "o", where: "country", group: "money", max: 4, cost: same(0), earn: 8, less: 1.5 },
  dinner:    { code: "n", where: "country", group: "money", max: 2, cost: same(0), earn: 12, loses: { farm: 0.005 } },
  law:       { code: "l", where: "country", group: "money", max: 2, cost: same(0), earn: 16, loses: { city: 0.005, town: 0.005, farm: 0.005 } },
  coin:      { code: "q", where: "country", group: "money", max: 1, cost: same(0), earn: 22, trail: 6 },       // it crashes a week later
  charity:   { code: "y", where: "country", group: "money", max: 2, cost: same(0), earn: 14, trail: 4, worse: 3 },
  // one for each country, with help from somebody who lives there
  cake:      { code: "1", where: "country", group: "local", max: 1, cost: same(6) },              // the counter goes easy on you
  trains:    { code: "2", where: "country", group: "local", max: 1, cost: same(9), gain: 0.1, trail: 3 },
  blackout:  { code: "3", where: "country", group: "local", max: 1, cost: same(9), gain: 0.014, trail: 5, weeks: 1 },
  diplomas:  { code: "4", where: "country", group: "local", max: 1, cost: same(10), gain: 0.035, trail: 6 },
  fines:     { code: "5", where: "country", group: "local", max: 1, cost: same(0), earn: 18, anger: 9 }
};

// every dilemma has two answers. support is for the whole country or for one kind of district
const DILEMMAS = {
  cow:      [{ money: -6 }, { farm: -0.015, city: 0.006 }],
  donor:    [{ money: 14, papers: 8 }, { support: 0.004 }],
  aide:     [{ money: -9 }, { papers: 7 }],
  debate:   [{ support: -0.01 }, { money: -5, papers: 3 }],
  boat:     [{ money: -7, nell: "home" }, {}],
  buses:    [{ money: -7, city: 0.02 }, { city: -0.008, farm: 0.006 }],
  storm:    [{ money: -6, farm: 0.02 }, { farm: -0.01 }],
  photo:    [{ money: -7 }, { town: -0.014 }],
  singer:   [{ money: -9, support: 0.011 }, {}],
  teenager: [{ money: -4, fake: 0.02, papers: 4 }, {}],
  wedding:  [{ moves: -1, support: 0.007 }, { support: -0.004 }],
  lost:     [{ moves: 1 }, { money: 7 }]
};

const PLACES = {
  city: ["Port Grovel", "Cogtown", "Canal End", "Grand Pigeon", "Lower Drain", "Bankruptcy", "New Oldtown", "Greater Elbow"],
  town: ["Saint Ham", "Mudgate", "Nettle Bay", "Much Fuss", "Pickle Hill", "Dampford", "Wetsleeve", "Little Hope"],
  farm: ["Upper Mutton", "Little Fib", "Lost Sock", "Turnip Cross", "Goosebottom", "Three Cows", "Muckle", "Far Enough"]
};

// ---------- chance, repeatable from a seed ----------

function dice(seed) {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  next.normal = sd => sd * Math.sqrt(-2 * Math.log(1 - next())) * Math.cos(2 * Math.PI * next());
  next.pick = list => list[Math.floor(next() * list.length)];
  next.shuffle = list => {
    for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
    return list;
  };
  return next;
}

const between = (x, a, b) => Math.min(b, Math.max(a, x));
const sum = (list, f) => list.reduce((a, x) => a + f(x), 0);

// ---------- votes ----------

// votes in thousands, before any luck on the day. A graduate's vote can count more than once
function votes(c, p, swing = 0, late = 0) {
  const w = c.weight || 1, g = c.weight ? GRADUATES[p.kind] : 0;
  const like = between(p.support + swing, 0.03, 0.97), t = Math.min(0.985, p.turnout + late - (p.fear || 0));
  // graduates like Grist less than everyone else does
  const grads = Math.max(0.02, like - 0.1 * (1 - g) + (p.diploma || 0)), rest = like + 0.1 * g;
  const keep = 1 - p.lost, stay = 1 - p.scared;
  const yourGrads = t * g * grads * keep, theirGrads = t * g * (1 - grads) * stay * keep;
  const yours = (t * ((1 - g) * rest + p.bought) + p.stuffed) * keep;
  const theirs = Math.max(0, t * ((1 - g) * (1 - rest) - p.bought)) * stay * keep;
  const you = p.voters * (w * yourGrads + yours), them = p.voters * (w * theirGrads + theirs);
  return { you, them, share: you / (you + them), turnout: (yourGrads + theirGrads + yours + theirs) / keep };  // lost ballots were still handed in
}

const CLEAN = { bought: 0, scared: 0, stuffed: 0, lost: 0 };
const honest = (c, p) => votes(c, { ...p, ...CLEAN }).share;
const land = s => COUNTRIES[s.country];
const now = (s, p) => votes(land(s), p);

// how the election stands: districts, points or a share of all votes, depending on the law
function tally(s, results = s.places.map(p => now(s, p)), only) {
  const c = land(s), use = only || s.places.map(p => p.id);
  if (c.law === "districts") return use.filter(i => results[i].share > 0.5).length;
  if (c.law === "points") return sum(use.filter(i => results[i].share > 0.5), i => POINTS[s.places[i].kind]);
  const you = sum(use, i => results[i].you), them = sum(use, i => results[i].them);
  return you + them ? 100 * you / (you + them) : 0;
}
const enough = (s, n) => (land(s).law === "total" || land(s).law === "graduates" ? n > 50 : n >= land(s).need);

// ---------- setting up ----------

const near = (a, b) => a !== b && Math.abs((a % 4) - (b % 4)) + Math.abs((a >> 2) - (b >> 2)) === 1;

function newgame(country, level, seed, v = 5) {
  const chance = dice(seed), c = COUNTRIES[country];
  const names = Object.fromEntries(Object.entries(PLACES).map(([k, l]) => [k, chance.shuffle(l.slice())]));
  const s = {
    v, country, level, seed, chance, places: [], week: 1, moves: v > 1 ? MORE.moves : RULES.moves, money: LEVELS[level].money, limit: RULES.limit,
    phase: "campaign", fake: 0, polls: 0, tv: 0, redraws: 0, smears: 0, quiet: 0, judges: 0, papers: 0, map: 0, stories: 0,
    hushed: 0, nell: Math.floor(chance() * 12), stuffs: 0, vans: 0, counted: [], owed: [], called: 0, haggled: 0, seen: 0, used: {}, anger: 0, pages: 0, abroad: 0, puppet: 0, paid: false, refused: 0, went: 0, obeyed: 0, free: 0, tape: false, riots: 0, riot: -1, dirty: 0, crash: 0, ruined: false, dilemma: null, had: [], borders: [], log: [], trend: []
  };
  const [low, high] = (v > 2 && c.start3) || (v > 1 && c.start2) || c.start;
  // Grist always starts behind
  do {
    const kinds = chance.shuffle(["city", "city", "city", "city", "town", "town", "town", "town", "farm", "farm", "farm", "farm"]);
    const used = { city: 0, town: 0, farm: 0 };
    s.places = kinds.map((kind, id) => {
      const base = { city: [20, 0.41, 0.6], town: [14, 0.45, 0.66], farm: [9, 0.485, 0.7] }[kind];
      return {
        id, kind, name: names[kind][used[kind]++],
        voters: Math.round(base[0] * (0.85 + 0.3 * chance())),
        support: base[1] + c.lean + chance.normal(0.04),             // real share who want Grist
        turnout: (c.turnout || base[2]) + chance.normal(0.015),      // last time's turnout
        ...CLEAN, witnesses: 0, videos: 0, boxes: 0,                 // evidence, by kind
        buys: 0, poll: 0, history: []
      };
    });
  } while (!(tally(s) >= low && tally(s) <= high));
  publish(s);
  return s;
}

// this week's published polls: real support, ordinary error, and whatever has been faked
function publish(s) {
  for (const p of s.places) p.poll = honest(land(s), p) + s.chance.normal(RULES.polls) + s.fake;
  s.trend.push(sum(s.places, p => p.poll * p.voters) / sum(s.places, p => p.voters));
}

// ---------- doubt ----------

const trail = p => p.witnesses + p.videos + p.boxes;

// how strange one district's result looks, in points of doubt
function strange(p, r) {
  return {
    jump: Math.max(0, (r.share - p.poll) * 100 - RULES.slack) * RULES.jump,
    crowd: Math.max(0, Math.abs(r.turnout - p.turnout) * 100 - RULES.calm) * RULES.crowd
  };
}

function doubt(s, results) {
  const d = { polls: 0, turnout: 0, witnesses: 0, videos: 0, boxes: 0, papers: s.papers, map: s.map, stories: s.v > 1 ? s.stories * MORE.expose + s.pages * MORE.page : s.stories * RULES.story, abroad: s.abroad };
  s.places.forEach((p, i) => {
    const o = strange(p, results ? results[i] : now(s, p));
    d.polls += o.jump; d.turnout += o.crowd;
    d.witnesses += p.witnesses; d.videos += p.videos; d.boxes += p.boxes;
  });
  d.total = sum(Object.values(d), x => x);
  return d;
}

// ---------- tricks ----------

const cost = (s, t, i = 0) => Math.round(TRICKS[t].cost[s.places[i].kind] * (land(s).cheap?.[t] || 1));

// the neighbour that gets the unwanted voters: the one where Grist is weakest
const dump = (s, p) => s.places.filter(q => near(p.id, q.id)).sort((a, b) => a.support - b.support)[0];

// why a trick can't be used now, or null if it can
function blocked(s, t, i = 0) {
  const p = s.places[i], T = TRICKS[t];
  if (!tricksof(s).includes(t)) return "country";
  if (T.where === "night") {
    if (s.phase !== "night") return "night";
    if (s.counted.includes(i)) return "counted";
    if (t === "stuff" && s.stuffs >= RULES.stuffs) return "stuffs";
    if (t === "van" && s.vans >= RULES.vans) return "vans";
    if (t === "van" && p.lost && s.v > 4) return "sunk";
    return s.money < cost(s, t, i) ? "money" : null;
  }
  if (s.phase !== "campaign" || s.dilemma) return "phase";
  if (T.max && (s.used[t] || 0) >= T.max) return "used";
  if (t === "frame" && !s.tv) return "station";
  if (t === "frame" && !s.pages) return "nothing";
  if (t === "accuse" && !loudest(s)) return "innocent";
  if (t === "split" && s.quiet) return "quiet";
  if (t === "tv" && s.tv >= RULES.tvs) return "tvs";
  if (t === "poll" && s.polls >= RULES.fakes) return "fakes";
  if (t === "smear" && s.smears >= RULES.smears) return "smears";
  if (t === "smear" && s.quiet) return "quiet";
  if (t === "judge" && s.judges) return "judges";
  if (t === "judge" && s.week < RULES.firstjudge) return "early";
  if (t === "redraw" && s.week > RULES.lastredraw) return "late";
  if (t === "redraw" && s.redraws >= RULES.redraws) return "redraws";
  if (t === "redraw" && dump(s, p).support >= p.support) return "neighbours";
  if (t === "buy" && p.buys >= 3) return "buys";
  if (t === "scare" && p.scared >= 0.3) return "scares";
  if (t === "hush" && trail(p) < 4) return "clean";
  if (t === "hush" && i === s.nell) return "nell";
  if (t === "hush" && s.hushed === s.week) return "hushed";
  if (s.moves < 1 && t !== "hush") return "moves";
  return s.money < cost(s, t, i) ? "money" : null;
}
const tricksof = s => (s.v > 1 ? [...land(s).tricks, ...land(s).more] : land(s).tricks);
// what you have done most of, so you can accuse Lind of it
function loudest(s) {
  const d = { papers: s.papers, map: s.map, witnesses: sum(s.places, p => p.witnesses), videos: sum(s.places, p => p.videos) };
  const k = Object.keys(d).sort((a, b) => d[b] - d[a])[0];
  return d[k] >= 5 ? k : null;
}
const allowed = (s, t, i) => blocked(s, t, i) === null;

// the tricks of version 2
function more(s, t, T, out) {
  const n = s.used[t] || 0; s.used[t] = n + 1;
  if (T.earn) s.money += Math.round(T.earn - (T.less || 0) * n);
  if (T.loses) s.places.forEach(p => { p.support -= T.loses[p.kind] || 0; });
  if (T.trail) s.papers += T.trail + (T.worse || 0) * n;
  if (T.anger) upset(s, T.anger);
  if (t === "bots") s.places.forEach(p => { p.support += T.gain; p.poll += T.gain; });
  if (t === "scandal") s.places.forEach(p => { p.support += T.gain * (1 - 0.3 * n); });
  if (t === "frame") s.pages--;
  if (t === "scapegoat") s.places.forEach(p => { p.support += T.gain * 0.65 ** n * { city: -0.5, town: 1, farm: 1.25 }[p.kind]; });
  if (t === "accuse") {
    const k = loudest(s); out.about = k;
    if (k === "papers" || k === "map") s[k] = Math.max(0, s[k] - T.cut);
    else { const all = sum(s.places, p => p[k]), keep = Math.max(0, all - T.cut) / all; s.places.forEach(p => { p[k] *= keep; }); }
  }
  if (t === "split" || t === "blackout") s.quiet = Math.max(s.quiet, T.weeks);
  if (t === "blackout") s.places.forEach(p => { if (p.kind === "city") p.support += T.gain; });
  if (t === "coin") s.crash = s.week;
  if (t === "cake") s.cake = true;
  if (t === "trains") s.places.filter(p => p.kind === "city").sort((a, b) => a.support - b.support).slice(0, 2).forEach(p => { p.scared += T.gain; p.videos += T.trail; });
  if (t === "diplomas") s.places.forEach(p => { p.diploma = T.gain; });
}

function act(s, t, i = 0) {
  const T = TRICKS[t], p = s.places[i], out = { trick: t, place: i, caught: false };
  s.money -= cost(s, t, i);
  if (T.where === "country" && T.trail || t === "redraw") s.dirty++;
  if (T.where !== "night" && t !== "hush") s.moves--;
  // Nell is standing right there: twice the evidence, and it makes the paper
  const watched = s.nell === i && (t === "buy" || t === "scare"), twice = watched ? 2 : 1;

  if (t === "rally") p.support += T.gain;
  if (t === "buy") { p.bought += T.gain * (1 - 0.2 * p.buys); p.witnesses += (T.trail + 4 * p.buys) * twice; p.buys++; }
  if (t === "scare") { p.scared += T.gain; p.videos += T.trail * twice; }
  if (t === "tv") { const g = T.gain * [1, 0.75][s.tv]; s.places.forEach(q => { q.support += g * { city: 0.8, town: 1.1, farm: 1.1 }[q.kind]; }); s.papers += T.trail + T.worse * s.tv; s.tv++; }
  if (t === "poll") { s.fake += T.gain; s.places.forEach(q => { q.poll += T.gain; }); s.papers += T.trail + 3 * s.polls; s.polls++; }
  if (t === "smear") { s.places.forEach(q => { q.support += T.gain; q.poll += T.gain; }); s.quiet = s.v > 1 ? 1 : T.weeks; s.papers += T.trail + T.worse * s.smears; s.smears++; }
  if (t === "judge") { s.limit += T.gain; s.judges++; }
  if (t === "redraw") {
    const q = dump(s, p), lost = T.gain * p.voters / q.voters;
    p.support += T.gain; p.poll += T.gain; q.support -= lost; q.poll -= lost;
    s.map += T.trail + T.worse * s.redraws; s.redraws++; s.borders.push([p.id, q.id]); out.other = q.id;
  }
  if (t === "hush") { p.witnesses *= T.keeps; p.videos *= T.keeps; p.hushed = true; s.hushed = s.week; }
  if (t === "stuff") { p.stuffed += T.gain; p.boxes += (T.trail + 2 * s.stuffs) * (s.cake ? 0.3 : 1); s.stuffs++; }
  if (t === "van") { p.lost = T.gain; p.boxes += T.trail + 3 * s.vans; s.vans++; }
  if (T.group) more(s, t, T, out);
  if (watched) { s.seen++; if (s.v > 1) { s.pages++; publishpages(s); } else s.stories++; p.support -= 0.015; out.caught = true; }
  s.log.push(T.code + "abcdefghijkl"[i]);
  return out;
}

// Version 2 has more of them, and some have a third answer. set: something that will be remembered
const MOREDILEMMAS = {
  un:       [{}, {}],
  pac:      [{ money: 15, papers: 4 }, { support: 0.003 }],
  podcast:  [{ support: 0.006, city: -0.012, anger: 6 }, {}],
  golf:     [{ moves: -1, money: 9 }, { support: -0.003 }],
  minority: [{ anger: -16, support: -0.004 }, { anger: 9, farm: 0.008 }],
  river:    [{ money: 6, support: -0.004 }, { money: -5, support: 0.007 }],
  nurses:   [{ support: -0.004 }, { money: -8, support: 0.009 }],
  book:     [{ farm: 0.008, city: -0.005, anger: 6 }, { city: 0.006, farm: -0.004 }],
  statue:   [{ farm: 0.006, anger: 5 }, { city: 0.006, anger: 5 }],
  bank:     [{ money: 13, support: -0.007 }, { money: -8, support: 0.01 }],
  machine:  [{ moves: 1, support: -0.004 }, { money: -3, support: 0.003 }],
  rent:     [{ money: -9, support: 0.01 }, { money: -2, fake: 0.01, papers: 3 }],
  video:    [{ support: -0.004, anger: -5 }, { farm: 0.004, anger: 5, papers: 2 }],
  // these come when something makes them come
  offer:    [{ money: 28, abroad: 7, set: "puppet" }, { support: 0.003, set: "refused" }],
  island:   [{ money: 14, set: "went" }, { support: -0.002, set: "stayed" }],
  tape:     [{ abroad: 5, set: "puppet" }, { support: -0.014, anger: 3, set: "free" }],
  order:    [{ abroad: 5, support: -0.003, set: "obeyed" }, { pages: 2, set: "free" }],
  office:   [{ abroad: 6, support: -0.004, set: "obeyed" }, { support: -0.016, set: "free" }],
  nell:     [{ papers: 3 }, { pages: -1, anger: 6, money: -4 }],
  riot:     [{ support: 0.007, anger: 7, papers: 2 }, { farm: 0.012, town: 0.007, city: -0.01, anger: 11 }, { anger: -24, support: -0.003 }]
};
const POOL = ["un", "pac", "podcast", "golf"], POOL4 = ["river", "nurses", "book", "statue", "bank", "machine", "rent", "video"];
// a third answer that can go either way
const GAMBLE = {
  island: { luck: 0.5, good: { money: 14, set: "stayed" }, bad: { money: 14, set: "went" } },
  offer: { luck: 0.5, good: { money: 40, abroad: 7, set: "puppet" }, bad: { set: "refused", anger: 2 } },
  tape:  { luck: 0.45, good: { set: "free" }, bad: { abroad: 11, set: "puppet" } },
  nell:  { luck: 0.55, good: { pages: -2 }, bad: { pages: 1 } }
};
const answers = d => DILEMMAS[d] || MOREDILEMMAS[d];
// how many answers there are, and whether the last one is a gamble
const choices = d => (DEALS[d] || GAMBLE[d] || answers(d).length === 3 ? [0, 1, 2] : [0, 1]);

// some dilemmas are a deal with somebody, and a deal can be haggled over. What the better price would be:
const DEALS = { donor: 20, aide: -5, boat: -4, photo: -4, singer: -5, teenager: -2 };
const HAGGLE = { luck: 0.55, talk: 4 };   // when it goes wrong they walk out, and talk
// anger: how badly people get on with each other. It helps for a while
const upset = (s, n) => { s.anger = Math.max(0, s.anger + n); };
// enough pages in Nell's notebook make a front page
function publishpages(s) {
  let out = false;
  while (s.pages >= MORE.pages) { s.pages -= MORE.pages; s.stories++; s.places.forEach(p => { p.support -= 0.006; }); out = true; }
  return out;
}

// pay the full price and they owe you a favour, to be used once, whenever you like
const FAVOURS = {
  donor: s => { s.money += 8; s.papers += 3; },
  aide: s => { s.papers = Math.max(0, s.papers - 5); },
  boat: s => { s.stories = Math.max(0, s.stories - 1); },
  photo: s => s.places.forEach(p => { p.videos *= 0.5; }),
  singer: s => s.places.forEach(p => { p.support += 0.005; p.poll += 0.005; }),
  teenager: s => s.places.forEach(p => { p.witnesses *= 0.6; })
};
const FAVOURCODE = Object.keys(FAVOURS);
function callin(s, who) {
  FAVOURS[who](s);
  s.owed = s.owed.filter(x => x !== who); s.called++;
  s.log.push("f" + FAVOURCODE.indexOf(who));
}

// what answer k would do: 0 or 1, or 2 to haggle. Haggling is a gamble, decided by the election's own dice
const refusedhaggle = d => ({ ...(d === "donor" ? {} : answers(d)[1]), papers: (answers(d)[1].papers || 0) + HAGGLE.talk });
function outcome(s, k) {
  const e = answers(s.dilemma), g = GAMBLE[s.dilemma];
  if (k < 2 || e[k]) return s.dilemma.match(/order|office/) && k === 0 && s.paid ? { ...e[0], money: 10 } : e[k];
  if (g) return dice(s.seed * 31 + s.week * 977)() < g.luck ? { ...g.good, worked: true } : g.bad;
  if (dice(s.seed * 31 + s.week * 977)() < HAGGLE.luck) return { ...e[0], money: DEALS[s.dilemma], worked: true };
  return refusedhaggle(s.dilemma);
}
function answer(s, k) {
  const e = outcome(s, k);
  s.money = Math.max(0, s.money + (e.money || 0));
  s.moves += e.moves || 0;
  s.papers += e.papers || 0;
  for (const p of s.places) { p.support += (e.support || 0) + (e[p.kind] || 0); p.poll += (e.support || 0) + (e[p.kind] || 0) + (e.fake || 0); }
  s.fake += e.fake || 0;
  if (e.nell) s.nell = -1;
  if (s.v > 1) {
    upset(s, e.anger || 0); s.abroad += e.abroad || 0;
    s.pages = Math.max(0, s.pages + (e.pages || 0)); publishpages(s);
    if (e.set === "puppet") { s.puppet = 1; s.paid = (e.money || 0) > 0; s.tape = !s.paid; }
    if (e.set === "refused") s.refused = 1;
    if (e.set === "went") s.went = 1;
    if (e.set === "obeyed") s.obeyed++;
    if (e.set === "free") { s.puppet = 0; s.free = 1; }
  }
  if (e.worked) s.haggled++;
  if (k === 0 && DEALS[s.dilemma]) s.owed.push(s.dilemma);
  s.dilemma = null;
  s.log.push("e" + k);
  return e;
}
const affordable = (s, k) => s.money + ((k === 2 ? (DEALS[s.dilemma] ?? answers(s.dilemma)[2]?.money) : answers(s.dilemma)[k].money) || 0) >= 0;

// ---------- the end of a week ----------

// some meetings can't be avoided: a riot, Nell's questions, and a friendly country with plans
function coming(s) {
  if (s.v > 4 && s.week >= 4 && !s.had.includes("offer")) return "offer";   // they have waited long enough
  if (s.riot >= 0) return "riot";
  if ((s.v > 4 ? s.week >= 3 : s.week === 3) && !s.had.includes("offer")) return "offer";
  if (s.v > 2 && s.week >= 4 && s.refused && !s.had.includes("island")) return "island";
  if (s.week >= 5 && (s.v > 2 ? s.went : s.refused) && !s.had.includes("tape")) return "tape";
  if (s.week >= 5 && s.puppet && !s.had.includes("order")) return "order";
  if (s.week >= 7 && s.puppet && !s.had.includes("office")) return "office";
  if (s.pages >= 2 && !s.had.includes("nell")) return "nell";
  return null;
}
function endweek(s) {
  s.places.forEach(p => p.history.push(p.poll));
  const news = { week: s.week, story: null, visits: [], home: false };
  // Lind campaigns where it matters most: the closest districts, or the biggest where every vote counts the same
  if (s.quiet) { s.quiet--; news.home = true; }
  else {
    const total = ["total", "graduates"].includes(land(s).law);
    const order = s.places.map(p => [p, total ? -p.voters * (0.8 + 0.4 * s.chance()) : Math.abs(now(s, p).share - 0.5)]).sort((a, b) => a[1] - b[1]);
    for (const [p] of order.slice(0, 2)) { p.support -= s.v > 1 ? LEVELS[s.level].lind2 : LEVELS[s.level].lind; news.visits.push(p.id); }
  }

  // Nell goes where the smell is
  const pull = s.places.map(p => (p.id === s.nell ? 0 : 1 + trail(p) / (s.v > 1 ? 1.2 : 3)));
  let r = s.chance() * sum(pull, x => x), i = 0;
  while ((r -= pull[i]) > 0 && i < 11) i++;
  s.nell = i;
  if (s.v > 1) {
    // she writes down what she finds, and starts asking questions
    if (s.chance() < Math.min(0.95, trail(s.places[i]) / LEVELS[s.level].nose)) { s.pages++; news.story = i; }
    // she follows the money too
    if (s.chance() < 1 - (1 - LEVELS[s.level].nosy) ** s.dirty) { s.pages++; news.money = true; }
    s.dirty = 0;
    news.front = publishpages(s);
    if (s.crash === s.week) { s.places.forEach(p => { p.support -= p.kind === "city" ? 0.01 : 0.004; }); news.crash = true; }
    // an angry country has favourites, until it burns
    if (s.anger > 30) s.places.forEach(p => { p.support += (s.anger - 30) * { city: -0.00008, town: 0.00003, farm: 0.00008 }[p.kind]; });
    s.riot = -1;
    if (s.anger >= MORE.riot && s.chance() < (s.anger - MORE.riot + 25) / 80) {
      const q = s.chance.pick(s.places.filter(x => x.kind !== "farm")); s.riot = q.id; s.riots++; q.fear = (q.fear || 0) + MORE.fear; upset(s, -8); news.riot = q.id;
    }
    if (s.anger >= MORE.ruin) { s.ruined = true; s.phase = "investigation"; s.won = false; s.findings = []; s.log.push(".."); return news; }
    upset(s, -MORE.calm);
  } else if (s.chance() < storyrisk(s.places[i])) { s.stories++; s.places[i].support -= 0.01; news.story = i; }

  s.week++;
  s.money += s.v > 1 ? MORE.income : RULES.income;
  s.moves = s.v > 1 ? MORE.moves : RULES.moves;
  s.log.push("..");
  if (s.week > RULES.weeks) {
    s.phase = "night";
    // the luck of the day is settled now, but nobody sees it until the count
    const mood = ["total", "graduates"].includes(land(s).law) ? s.chance.normal(RULES.mood) : 0;
    s.day = s.places.map(() => ({ swing: mood + s.chance.normal(RULES.noise), late: s.chance.normal(0.012) }));
    s.order = s.places.slice().sort((a, b) => a.voters - b.voters).map(p => p.id);
  } else {
    publish(s);
    const pool = s.v > 1 ? [...Object.keys(DILEMMAS), ...POOL, ...(s.v > 3 ? POOL4 : []), ...(s.used.scapegoat ? ["minority"] : [])] : Object.keys(DILEMMAS);
    const left = pool.filter(k => !s.had.includes(k)), k = s.chance.pick(left), due = s.v > 1 && coming(s);
    if (due) { s.dilemma = due; s.had.push(due); }
    else if (s.chance() < RULES.dilemma) { s.dilemma = k; s.had.push(k); }
  }
  return news;
}
const storyrisk = p => Math.min(0.9, trail(p) / RULES.nose);

// ---------- the night ----------

function countnext(s) {
  const i = s.order[s.counted.length], p = s.places[i];
  p.result = votes(land(s), p, s.day[i].swing, s.day[i].late);
  s.counted.push(i);
  s.log.push("cc");
  if (s.counted.length === 12) { s.phase = "investigation"; prepare(s); }
  return i;
}
const results = s => s.places.map(p => p.result);
const counted = s => tally(s, results(s), s.counted);

// ---------- the investigation ----------

// the findings are read out in an order nobody can predict
function prepare(s) {
  const d = doubt(s, results(s));
  s.won = enough(s, counted(s));
  s.findings = s.chance.shuffle(Object.keys(d).filter(k => k !== "total" && d[k] >= 0.5)).map(k => ({ kind: k, points: Math.round(d[k]) }));
  s.blamed = false; s.denied = false;
  s.luck = s.chance() < 0.5;
}
const BLAME = 10;
// blame someone else: this finding counts half. Costs money, once
const canblame = s => !s.blamed && s.money >= BLAME;
function blame(s, k) { s.blamed = true; s.money -= BLAME; const f = s.findings[k]; f.points = Math.round(f.points * 0.5); f.blamed = true; }
// deny everything: it shrinks or it grows, and nobody knows which. Once
function deny(s, k) { s.denied = true; const f = s.findings[k]; f.points = Math.round(f.points * (s.luck ? 0.55 : 1.45)); f.denied = s.luck ? "worked" : "failed"; }
const proven = (s, n = s.findings.length) => sum(s.findings.slice(0, n), f => f.points);
const thrown = s => proven(s) >= s.limit;
const inpower = s => s.won && !thrown(s);

// one star for getting away with it, more for doing it neatly
const STARS = [82, 70];
const stars = s => (inpower(s) ? 1 + STARS.filter(x => proven(s) <= x).length : 0);

// ---------- links ----------

const IDS = Object.keys(COUNTRIES), GRADES = Object.keys(LEVELS);
const ALPHA = "abcdefghijklmnopqrstuvwxyz0123456789.-";
// shifts every letter so nobody reads the answer in the address by accident
const shift = (text, by) => [...text].map((ch, n) => ALPHA[(ALPHA.indexOf(ch) + by * (n * 7 + 11) + ALPHA.length * 9999) % ALPHA.length]).join("");
// the first letter holds the country, and which rules it was played by
const pack = s => shift((IDS.indexOf(s.country) + 5 * (s.v - 1)).toString(36) + GRADES.indexOf(s.level) + s.seed.toString(36) + "-" + s.log.join(""), 1);

// play a packed election again, move by move. Returns null if it is not a valid one
function unpack(code) {
  try {
    const t = shift(code, -1), dash = t.indexOf("-");
    const first = parseInt(t[0], 36), s = newgame(IDS[first % 5], GRADES[+t[1]], parseInt(t.slice(2, dash), 36), Math.floor(first / 5) + 1);
    const moves = t.slice(dash + 1).match(/../g) || [], tricks = Object.fromEntries(Object.entries(TRICKS).map(([k, v]) => [v.code, k]));
    for (const m of moves) {
      if (m === "..") endweek(s);
      else if (m === "cc") countnext(s);
      else if (m[0] === "f") { if (s.phase !== "campaign" || s.dilemma || !s.owed.includes(FAVOURCODE[m[1]])) return null; callin(s, FAVOURCODE[m[1]]); }
      else if (m[0] === "e" && s.dilemma) { if (!choices(s.dilemma).includes(+m[1])) return null; answer(s, +m[1]); }
      else { const i = "abcdefghijkl".indexOf(m[1]); if (!allowed(s, tricks[m[0]], i)) return null; act(s, tricks[m[0]], i); }
    }
    return s;
  } catch { return null; }
}
