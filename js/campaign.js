// Running a campaign: seven weeks, one night, and the investigation.

let s, chosen, news, paper, heard, daily, popped, spoken;

const groupname = t => t.replace(/\{g\}/g, GROUP[s.country].name).replace(/\{G\}/g, GROUP[s.country].name.replace(/^t/, "T"));
const title = t => groupname(TITLES[t]);
const pickline = (kind, p, q, about) => {
  const l = about ? [HEADLINES[kind][about]] : HEADLINES[kind], n = (spoken[kind] = (spoken[kind] ?? Math.floor(Math.random() * l.length)) + 1);
  return groupname(l[n % l.length].replace(/\{p\}/g, p?.name).replace(/\{q\}/g, q?.name).replace(/\{c\}/g, COUNTRIES[s.country].name));
};
const report = (text, big, when, kind) => news.unshift({ kind, when: when || (s.phase === "campaign" ? "Week " + s.week : "Election night"), text, big });

function campaign(country, level, seed = Math.floor(Math.random() * 1e8), today = null) {
  begin(newgame(country, level, seed), today); tab = "media";
  save.tries[country] = (save.tries[country] || 0) + 1; store();
  report(pickline("start"));
  const c = COUNTRIES[country], w = COUNTRY[country];
  drawgame();
  const job = () => show(`<div class="brief"><div class="who">${grist("smug")}</div><div><p class="kick">${today ? "Today's challenge" : "Your next job"}</p><h2>${c.name}</h2><p class="law">${w.law}.</p><p>${w.twist}</p>
    ${newtricks(country)}<button type="button" class="go" id="ok">Start the campaign</button></div></div>`, () => {});
  const start = () => { job(); $("ok").onclick = () => { hide(); sound("stamp"); }; };
  if (save.seen.adder) return start();
  // the very first time, say who you are
  show(`<div class="calling"><p class="kick">You are</p><div class="bizcard"><b>Adder</b><span>Elections, fixed</span><small>No photographs, please</small></div><p>Your client is <b>Bolo Grist</b>. He's a terrible man with a lot of money, and he'd like to be president.</p><p>He shakes the hands. You make the deals, so his stay clean.</p><button type="button" class="go" id="ok">Take the job</button></div>`, () => {});
  $("ok").onclick = () => { save.seen.adder = true; keep(); sound("stamp"); start(); };
}
// somebody always has something to say, and it's usually a hint
const PEOPLE = { grist, nell, envoy };
const says = (k, look) => { const [who, line] = TALK[k]; return `<div class="advice"><div class="who">${PEOPLE[who](look)}</div><p>${line.replace("{p}", s.places[s.nell]?.name)}</p></div>`; };
function tip() {
  const d = doubt(s).total, near = s.nell >= 0 && trail(s.places[s.nell]) >= 4;
  return says(d > s.limit * 0.85 ? "doubt" : s.anger >= 60 ? "angry" : s.v > 1 && s.pages === MORE.pages - 1 ? "notes" : near ? "nell" : s.week === 1 ? "start" : s.money < 5 ? "broke" : enough(s, tally(s)) ? "ahead" : s.week >= 6 ? "late" : "usual", mood());
}
const newtricks = country => {
  const k = IDS.indexOf(country), all = c => [...COUNTRIES[c].tricks, ...COUNTRIES[c].more.slice(1)], old = IDS.slice(0, k).flatMap(all), fresh = all(country).filter(t => !old.includes(t));
  const l = LOCAL[country], meet = `<div class="meetlocal"><div class="who">${CROWD[country]()}</div><p><b>${l.name}</b>, ${l.job}<br>"${l.hi}"</p></div>`;
  return meet + (k && fresh.length ? `<p class="new"><b>New here:</b> ${fresh.map(t => title(t).replace(/^[A-Z](?=[a-z])/, x => x.toLowerCase())).join(", ")}.</p>` : "");
};
function begin(state, today) { s = state; daily = today; chosen = popped = null; news = []; spoken = {}; paper = null; heard = 0; whispers = []; reaction = null; hide(); scrollTo(0, 0); }

const store = () => { save.current = { code: pack(s), daily, said: s.said || [], heard }; keep(); };

// ---------- playing ----------

function use(t) {
  const i = TRICKS[t].where === "country" ? 0 : chosen, p = s.places[i], r = act(s, t, i);
  report(pickline(t, p, s.places[r.other], r.about));
  if (r.caught) report("LANTERN EXCLUSIVE: " + pickline("caught", p), true);
  if (TRICKS[t].group === "local") { const l = LOCAL[s.country]; show(`${meetingroom(s.country, "win")}<div class="talk"><p class="you">${l.ask}</p><p class="them">${l.yes}</p></div><button type="button" class="go" id="ok">${l.bye}</button>`); $("ok").onclick = () => { hide(); sound("stamp"); }; }
  sound(r.caught ? "bad" : t === "rally" ? "tap" : "money");
  const said = REACT[t]; reaction = said && said[Math.floor(Math.random() * said.length)];
  store(); drawgame();
}
let reaction = null;
const reacted = () => (reaction ? `<div class="advice react"><div class="who">${{ grist, nell, lind }[reaction[0]](reaction[0] === "grist" ? "win" : undefined)}</div><p>${reaction[1]}</p></div>` : "");

function finishweek() {
  reaction = null;
  const w = s.week, did = news.filter(n => n.when === "Week " + w && !n.big), n = endweek(s), when = "Week " + w;
  const visits = n.home ? pickline("home") : pickline("visit", s.places[n.visits[0]], s.places[n.visits[1]]);
  report(visits, false, when);
  let story = null;
  if (n.story !== null) { story = pickline("story", s.places[n.story]); report("LANTERN EXCLUSIVE: " + story, true, when); }
  const riot = n.riot != null && pickline("riot", s.places[n.riot]);
  if (riot) report("LANTERN EXCLUSIVE: " + riot, true, when, "riot");
  if (n.crash) report(pickline("crash"), false, when);
  if (n.money) { story ??= pickline("money"); if (n.story === null) report("LANTERN EXCLUSIVE: " + story, true, when); }
  const front = n.front && pickline("front");
  if (front) { story = front; report("LANTERN EXCLUSIVE: " + front, true, when); }
  if (s.ruined) { sound("lose"); finish(); return drawgame(); }
  const caught = news.find(x => x.when === when && x.big && x.kind !== "riot" && !x.text.endsWith(story));
  paper = { week: w, front: !!front, riot: n.riot, main: story || (caught ? caught.text.replace("LANTERN EXCLUSIVE: ", "") : null), small: did.slice(0, 2).map(x => x.text), visits };
  if (!paper.main) paper.main = paper.small.shift() || pickline("quiet");
  if (riot && !front) { if (story || caught) paper.small.unshift(paper.main); paper.main = riot; }
  while (paper.small.length < 2) paper.small.push(pickline("quiet"));
  paper.small = paper.small.slice(0, 2);
  chosen = null;
  store(); drawgame(); frontpage(!!story || !!caught);
}

const effects = e => {
  const out = [];
  if (e.money) out.push(`<b class="${e.money < 0 ? "" : "good"}">${e.money < 0 ? "Costs " + -e.money + "k" : "+" + e.money + "k"}</b>`);
  const pts = (n, where) => out.push(`${n > 0 ? "Up" : "Down"} ${Math.abs(n * 100).toFixed(1).replace(".0", "")} points ${where}`);
  if (e.support) pts(e.support, "everywhere");
  for (const [k, w] of [["city", "in cities"], ["town", "in towns"], ["farm", "on farms"]]) if (e[k]) pts(e[k], w);
  if (e.fake) out.push(`Polls look ${plural(Math.round(e.fake * 100), "point")} better`);
  if (e.moves) out.push(e.moves > 0 ? "One extra move this week" : "One move less this week");
  if (e.nell) out.push("Nell can't catch you this week");
  if (e.papers || e.abroad) out.push(`<b class="bad">Doubt +${(e.papers || 0) + (e.abroad || 0)}</b>`);
  if (e.anger) out.push(e.anger > 0 ? `<b class="bad">Anger +${e.anger}</b>` : `<b class="good">Anger ${signed(e.anger)}</b>`);
  if (e.pages) out.push(e.pages > 0 ? `<b class="bad">Nell gets ${plural(e.pages, "page")}</b>` : `<b class="good">Nell loses ${plural(-e.pages, "page")}</b>`);
  if (e.set === "went") out.push("What could go wrong?");
  return out.join(". ") || "Nothing happens";
};

function frontpage(hot) {
  const d = s.dilemma;
  show(`<div class="lantern"><p class="mast">The Daily Lantern</p><p class="date"><span>${COUNTRIES[s.country].name}</span><span>End of week ${paper.week}</span><span>Price: one duck</span></p>
    <h2 class="${paper.front ? "huge" : ""}">${paper.main}</h2><div class="lead">${hot ? nell() : s.quiet ? lind() : grist(mood())}<p>${paper.front ? "By Nell Quill. Three pages of evidence, and a very good photo." : hot ? "By Nell Quill, who saw it with her own eyes." : "Mr Grist was unavailable for comment, then available for far too long."}</p></div>
    <div class="cols"><p>${paper.visits}.</p>${paper.small.map(t => `<p>${/[.?!]['"]?$/.test(t) ? t : t + "."}</p>`).join("")}</div></div>
    ${s.v > 1 && s.phase === "campaign" ? `<p class="notebook">Nell's notebook: ${notes()} ${paper.front ? "A front page costs you support and a lot of doubt." : s.pages ? `${plural(s.pages, "page")} about you. ${MORE.pages} make a front page.` : "Nothing about you. Yet."}</p>` : ""}
    <button type="button" class="pick turn" id="turn"><b>Page 2</b><span>${ARTICLES[(s.seed * 3 + s.week * 3) % ARTICLES.length][0]}</span></button><button type="button" class="go" id="ok">${d ? (d === "riot" ? "Do something" : MEETING[d] ? (d === "nell" ? "Nell is at the door" : "Somebody wants to see you") : "Grist needs you") : s.phase === "night" ? "Go to election night" : "Start week " + s.week}</button>`);
  sound(hot ? "bad" : "tap");
  $("turn").onclick = () => pagetwo(() => frontpage(hot));
  if (d) $("ok").onclick = meeting;
  else $("ok").onclick = () => { hide(); sound("stamp"); if (s.phase === "night") report(pickline("night")); drawgame(); };
}
const choice = (k, title) => { const can = affordable(s, k), said = answers(s.dilemma)[k]; return `<button type="button" class="pick" data-k="${k}" ${can ? "" : "disabled"}><b>${title}</b><span>${!can ? "Not enough money" : k === 2 && !said ? gamble() : effects(outcome(s, k)) + (k === 0 && DEALS[s.dilemma] ? ". They'll owe you a favour" : "")}</span></button>`; };
const gamble = () => { const g = GAMBLE[s.dilemma], m = DEALS[s.dilemma]; if (g) return `${Math.round(g.luck * 100)}% chance: ${GAIN[s.dilemma][0]}. Or: ${GAIN[s.dilemma][1]}`; return `${m > 0 ? `You might get ${m}k` : `It might cost only ${-m}k`}. Or they walk out and talk: ${effects(refusedhaggle(s.dilemma))}`; };
const GAIN = { island: ["+14k, and nobody can prove he was there", "+14k, the bag falls off, and somebody films it"], offer: ["+40k instead", "they leave, offended"], tape: ["no tape, no problem", "you get caught, Doubt +11, and you work for them anyway"], nell: ["she tears out both pages", "she writes a third one, and that's a front page"] };
function decide(k) {
  const d = s.dilemma, title = groupname(k === 2 && MEETING[d]?.[2] ? MEETING[d][2] : DILEMMA[d][2 + k]), e = answer(s, k);
  if (d === "tape" && e.worked) hear("tape");
  report(fill(DILEMMA[d][0]) + ". Your answer: " + title.toLowerCase()); sound(k === 2 ? (e.worked ? "money" : "bad") : "stamp"); store(); drawgame();
  return e;
}

const fill = t => groupname(t).replace(/\{p\}/g, s.places[s.riot]?.name || "");
// page 2 of the paper: an article, three people in the street, and the small print
const fromweek = (list, k) => list[(s.seed + (s.week + k) * 5) % list.length];
function pagetwo(back) {
  const [h, one, two] = ARTICLES[(s.seed * 3 + s.week * 3) % ARTICLES.length], v = s.riots && s.week % 2 ? VOICES[5] : fromweek(VOICES, 1), n = s.seed + s.week * 3;
  show(`<div class="lantern pagetwo"><p class="date"><span>Page 2</span><span>The Daily Lantern</span><span>Still one duck</span></p><h2>${h}</h2><p class="body">${one}</p><p class="body">${two}</p>
    <div class="voices"><h3>We asked three people: ${groupname(v[0])}</h3>${v.slice(1).map((x, i) => `<div><i>${VOTERFACE(n + i * 3)}</i><p>${groupname(x)}</p></div>`).join("")}</div>
    <div class="small"><p><b>Correction.</b> ${groupname(fromweek(CORRECTIONS, 2))}</p><p><b>For sale.</b> ${fromweek(ADVERTS, 3)}</p></div></div>
    <button type="button" class="go" id="ok">Back to page 1</button>`);
  sound("tap"); $("ok").onclick = back;
}
// in public Grist does the waving. The deals happen across a table at night, so his hands stay clean
function meeting() {
  const d = s.dilemma, w = DILEMMA[d], m = MEETING[d] && MEETING[d].slice(), here = IDS.indexOf(s.country), paid = s.paid;
  if (d === "order") m[0] = ORDERS[here][0];
  if (d === "office") m[0] = OFFICES[here][0];
  const scene = (picture, talk, rest) => show(`${picture}<div class="talk">${talk.map(([who, line]) => `<p class="${who}">${line}</p>`).join("")}</div>${rest}`);
  const list = choices(d).filter(k => k < 2 || answers(d)[2] || m?.[2]);
  const options = `<div class="dilemma"><h3>${fill(w[0])}</h3>${DEALS[d] ? "" : `<p>${fill(w[1])}</p>`}${(DEALS[d] ? [0, 2, 1] : list).map(k => choice(k, groupname(k === 2 && m?.[2] ? m[2] : w[2 + k]))).join("")}</div>`;
  sound("tap");
  if (!m) scene(stage(d, PUBLIC[d][0]), [["left", PUBLIC[d][1]], ...(d === "minority" ? [["them", GROUP[s.country].say]] : [])], options);
  else scene(meetingroom(d, "smug"), [["them", m[0]], ["you", m[1]]], options);
  $("sheet").querySelectorAll("[data-k]").forEach(b => { b.onclick = () => {
    const k = +b.dataset.k, e = decide(k), lost = k === 2 && !e.worked;
    if (!m) return hide();
    const theirs = d === "island" ? (k === 1 ? AFTER.stayed : lost ? AFTER.filmed : "") : d === "nell" ? (lost ? AFTER.lied : "") : d === "offer" ? (k === 1 || lost ? AFTER.refused : "") : d === "tape" ? (lost ? AFTER.stolen : "") : MURKY.includes(d) ? (k === 1 ? AFTER.free : "") : lost ? AFTER.walked : "";
    const mine = d === "island" && theirs ? (k === 1 ? AFTER.home : AFTER.bag) : theirs ? AFTER.calm : d === "island" && k === 0 ? AFTER.gone : k === 2 ? m[3] : k ? AFTER.no : AFTER.yes;
    scene(meetingroom(d, theirs ? "calm" : k === 1 ? "smug" : "win"), [...(theirs ? [["them", theirs]] : []), ["you", mine]],
      `<p class="sub">${effects(e).replace(/[^?]$/, "$&.")}${k === 0 && DEALS[d] ? " They owe you a favour now. You'll find it under People." : ""}${s.puppet && (d === "offer" || d === "tape") ? " Murkovia will be in touch." : ""}</p><button type="button" class="go" id="ok">Back to the campaign</button>`);
    $("ok").onclick = () => { hide(); sound("stamp"); };
  }; });
}

// anger, and what Nell has on you
const notes = () => `<span class="pages">${Array.from({ length: MORE.pages }, (_, i) => `<i class="${i < s.pages ? "on" : ""}"></i>`).join("")}</span>`;
function feelings() {
  if (s.v < 2 || s.phase !== "campaign") return "";
  const a = Math.round(s.anger), word = FEELING.filter(f => a >= f[0]).pop()[1];
  return `<div class="feelings"><p><b>Anger ${a}</b> ${word}<u><i style="width:${Math.min(100, a)}%" class="${a >= 60 ? "hot" : ""}"></i></u></p><p><b>Nell's notebook</b> ${notes()}</p></div>`;
}

// favours you can call in
function favours() {
  if (!s.owed.length) return "";
  return `<h3>They owe you</h3>${s.owed.map(who => {
    const [name, text, useless] = FAVOUR[who], c = copy(s); callin(c, who);
    const gain = Math.round(doubt(c).total) - Math.round(doubt(s).total), idle = useless && gain === 0;
    return `<button type="button" class="trick favour" data-favour="${who}" ${idle || s.dilemma ? "disabled" : ""}><i>${VISITOR[who]()}</i><b>${name}</b><em>Free</em><span>${idle ? useless : text}</span>${gain ? `<small class="${gain > 0 ? "bad" : "good"}">Doubt ${signed(gain)}</small>` : ""}</button>`;
  }).join("")}`;
}

function count() {
  const i = countnext(s), p = s.places[i], ours = p.result.share > 0.5;
  popped = i; if (chosen === i) chosen = null;
  report(pickline(ours ? "win" : "lose", p) + ", " + pc(Math.max(p.result.share, 1 - p.result.share)), false, "Election night");
  if (p.result.turnout > 1) report(`Turnout in ${p.name} is ${pc(p.result.turnout)}. The mayor is proud, and slightly worried`, false, "Election night");
  sound(ours ? "money" : "count");
  store(); drawgame(); popped = null;
  // so clean that they found nothing at all
  if (s.phase === "investigation" && s.won && !s.findings.length) finish();
  if (s.phase === "investigation") { if (s.won) sound("win"); else { sound("lose"); finish(); } }
}

// ---------- the end ----------

// nothing but rallies, deals and honest money
const spotless = () => !crimes(s).length && !s.map && Object.keys(s.used).every(t => t === "merch" || t === "dinner");
// a new story about Adder starts going round
let whispers = [];
function hear(id) { if (!save.rumours[id]) { save.rumours[id] = 1; whispers.push(id); keep(); } }
const whispered = () => (whispers.length ? `<div class="rumour"><b>${whispers.length > 1 ? "New rumours" : "A new rumour"} about you</b>${whispers.map(id => `<p>${RUMOURS.find(r => r.id === id).text}</p>`).join("")}</div>` : "");

function finish() {
  save.current = null;
  const n = stars(s), key = s.country + "." + s.level;
  if (n > (save.stars[key] || 0)) save.stars[key] = n;
  if (inpower(s)) {
    const only = spotless();
    const heardof = { first: true, perfect: n === 3, close: proven(s) >= 95, honest: only, seen: s.seen > 0, haggle: s.haggled >= 2, favours: s.called >= 2, puppet: s.puppet > 0, island: !!s.refused && s.had.includes("island") && !s.went && !s.obeyed, rich: s.money >= 60, hard: s.level === "hard", daily: !!daily, five: IDS.every(c => GRADES.some(g => save.stars[c + "." + g])) };
    for (const id in heardof) if (heardof[id]) hear(id);
  } else if (s.haggled >= 2) hear("haggle");
  if (s.ruined) hear("ruined");
  if (daily && !save.daily[daily]) save.daily[daily] = { stars: n, doubt: s.won ? Math.round(proven(s)) : null };
  keep();
}
const mood = () => {
  if (s.phase === "investigation") return !s.won ? "lose" : heard >= s.findings.length ? (inpower(s) ? "win" : "lose") : "worry";
  const d = doubt(s).total; return d > s.limit * 0.85 ? "worry" : enough(s, tally(s)) ? "win" : "smug";
};

// ---------- drawing ----------

const over = () => s.phase === "investigation";
const LAWS = { districts: "districts", points: "points", total: "of the vote", graduates: "of the vote" };
function progress() {
  const c = land(s), camp = s.phase === "campaign", got = camp ? tally(s) : counted(s), share = c.law === "total" || c.law === "graduates";
  const big = share ? got.toFixed(1) + "%" : String(got), need = share ? "more than 50%" : c.need;
  const bar = share
    ? `<div class="votes"><i style="width:${got}%"></i><u style="left:50%"></u></div>`
    : `<div class="pips">${s.places.map(p => { const r = camp ? now(s, p) : p.result, known = camp || s.counted.includes(p.id); return [r && known ? (r.share > 0.5 ? 0 : 2) : 1, c.law === "points" ? POINTS[p.kind] : 1]; }).sort((a, b) => a[0] - b[0]).map(([k, w]) => `<i class="${["us", "un", "them"][k]}" style="flex:${w}"></i>`).join("")}<u style="left:${(100 * c.need) / (c.law === "points" ? 24 : 12)}%"></u></div>`;
  return `<div class="stand"><p><b>${big}</b> ${LAWS[c.law]}${camp ? " if the vote were today" : s.phase === "night" ? " so far" : ""}. You need${over() ? "ed" : ""} ${need}.</p>${bar}</div>`;
}

function doubtbar() {
  const end = s.phase === "investigation" && s.won, d = doubt(s, s.phase === "investigation" && !s.ruined ? results(s) : null);
  const n = end ? proven(s, heard) : d.total;
  const why = Object.keys(FINDING).filter(k => d[k] >= 1).sort((a, b) => d[b] - d[a]).slice(0, 2).map(k => FINDING[k][0].replace(/^The L/, "the L").replace(/^[A-Z](?=[a-z])/, x => x.toLowerCase()) + " " + Math.round(d[k]));
  return `<div class="doubt"><p><b>Doubt ${Math.round(n)}</b> of ${s.limit}<span>${end ? (heard < s.findings.length ? "The investigators are talking" : "") : why.length ? "Mostly " + why.join(", ") : "Nobody suspects anything"}</span></p>
    <div class="fuse"><i style="width:${Math.min(100, (100 * n) / s.limit)}%" class="${n / s.limit > 0.85 ? "hot" : ""}"></i></div></div>`;
}

function cells() {
  const camp = s.phase === "campaign";
  return s.places.map(p => {
    const known = camp || s.counted.includes(p.id), r = known && !camp ? p.result : now(s, p);
    const small = s.phase === "investigation" ? [] : [p.fear ? "smoke" : p.buys ? "toaster" : null, p.kind === "farm" ? "cow" : p.kind === "city" ? "car" : null].filter(Boolean);
    return { name: p.name, kind: p.kind, share: r.share, small, wait: !known, pop: popped === p.id, text: (known ? "" : "~") + pc(r.share), dots: s.phase === "investigation" ? "" : dots(trail(p)),
      label: `${p.name}, ${p.kind}, ${known ? "" : "about "}${pc(r.share)} for Grist${s.nell === p.id && camp ? ", Nell is here" : ""}` };
  });
}

// what a move would do, worked out on a copy
function preview(t, i) {
  const c = copy(s), before = doubt(s).total, was = now(s, s.places[i]).share; act(c, t, i);
  return { share: [was, now(c, c.places[i]).share], doubt: Math.round(doubt(c).total) - Math.round(before), stand: [tally(s), tally(c)] };
}
const EXPLAIN = {
  tv: () => "More support everywhere, and the polls will show it", poll: () => "Wins no votes, but makes your results look more normal", hush: () => "Removes most of what Nell could find here",
  smear: () => `Lind stays home for ${s.v > 1 ? "a week" : "2 weeks"} and loses a little support`, judge: () => "It will take 12 more doubt to throw out the result",
  bots: () => "Up 0.6 points everywhere, and it looks natural", scandal: () => "Lind spends a week explaining soup. Up to 0.6 points everywhere", frame: () => "Channel 5 explains it differently. Nell loses a page",
  scapegoat: () => `They're ${GROUP[s.country].about}. Farms and towns love it, cities don't`, accuse: () => `She looks guilty of ${{ witnesses: "buying votes", videos: "scaring voters", map: "moving borders", papers: "taking dirty money" }[loudest(s)]}. That was you`,
  split: () => "Everybody argues about soup. Lind can't visit anyone next week", merch: () => `Legal. Brings in ${Math.round(8 - 1.5 * (s.used.merch || 0))}k`, dinner: () => "Legal. Brings in 12k. Farms aren't invited, and like you half a point less",
  law: () => `Legal, somehow. Brings in 16k, costs you half a point everywhere. "${SOLDLAWS[(s.used.law || 0) + (IDS.indexOf(s.country) % 2)]}"`, coin: () => "Illegal. Brings in 22k. Crashes in a week, and cities lose their savings", charity: () => "Illegal. Brings in 14k. There are no children",
  cake: () => LOCAL.brovenia.text, trains: () => LOCAL.pellaria.text, blackout: () => LOCAL.voltania.text, diplomas: () => LOCAL.scholia.text, fines: () => `${LOCAL.obligia.text}. Brings in 18k`
};
function trickbutton(t, i = 0) {
  const why = blocked(s, t, i), T = TRICKS[t]; if (why === "country") return "";
  const p = s.places[i], v = why ? null : preview(t, i), total = ["total", "graduates"].includes(land(s).law); let text = BLOCKED[why];
  if (v) {
    const all = total ? `, ${v.stand[0].toFixed(1)}% to ${v.stand[1].toFixed(1)}% overall` : "";
    text = EXPLAIN[t] ? EXPLAIN[t]() + (total && Math.abs(v.stand[1] - v.stand[0]) >= 0.05 ? `${/[.?!"]$/.test(EXPLAIN[t]()) ? "" : "."} ${v.stand[0].toFixed(1)}% to ${v.stand[1].toFixed(1)}% overall` : "") : t === "van" ? "Half of these ballots vanish" + all : `${pc(v.share[0])} to ${pc(v.share[1])} here${all}`;
    if (t === "redraw") text += `. ${dump(s, p).name} gets the leftovers`;
  }
  const seen = v && s.nell === i && (t === "buy" || t === "scare"), local = T.group === "local";
  const small = [v && v.doubt ? `<small class="${v.doubt > 0 ? "bad" : "good"}">Doubt ${signed(v.doubt)}</small>` : "", v && T.anger ? `<small class="bad">Anger +${T.anger}</small>` : ""].filter(Boolean).join("");
  return `<button type="button" class="trick ${local ? "favour" : ""}" data-trick="${t}" ${why ? "disabled" : ""}>${local ? `<i>${CROWD[s.country]()}</i>` : ""}<b>${title(t)}</b><em>${T.earn ? `+${Math.round(T.earn - (T.less || 0) * (s.used[t] || 0))}k` : cost(s, t, i) + "k"}</em><span>${text}</span>${small ? `<div class="tags">${small}</div>` : ""}${seen ? '<strong>Nell is watching. It counts double.</strong>' : ""}</button>`;
}
// the whole country's tricks, sorted into drawers
let tab = "media";
const TABS = { media: "Media", divide: "Divide", money: "Money", people: "People" };
function drawers(country) {
  if (s.v < 2) return `<h3>Whole country</h3>${country.map(t => trickbutton(t)).join("")}`;
  const drawer = t => { const g = TRICKS[t].group; return t === "tv" || t === "poll" ? "media" : !g || g === "local" ? "people" : g; };
  const list = country.filter(t => drawer(t) === tab).sort((a, b) => (b === "tv") - (a === "tv"));
  return `<div class="tabs drawers" role="group" aria-label="What to do in the whole country">${Object.entries(TABS).map(([k, n]) => `<button type="button" data-tab="${k}" aria-pressed="${k === tab}">${n}</button>`).join("")}</div>${list.map(t => trickbutton(t)).join("")}${tab === "people" ? favours() : ""}${tab === "divide" ? '<p class="sub">Dividing people works, until it burns. Riots start around 50 anger. At 100 there is no country left to win.</p>' : tab === "money" ? "<p class=\"sub\">You need money, and money needs you. Some of this is even legal.</p>" : ""}`;
}

function sidepanel() {
  const p = chosen === null ? null : s.places[chosen], own = tricksof(s);
  if (s.phase === "campaign") {
    const country = own.filter(t => TRICKS[t].where === "country"), r = p && now(s, p);
    const here = p ? `<div class="here"><button type="button" class="x" id="unpick" aria-label="Close">×</button><h2>${p.name}</h2><p class="sub">${p.kind[0].toUpperCase() + p.kind.slice(1)} with ${p.voters},000 voters${land(s).law === "points" ? `, worth ${plural(POINTS[p.kind], "point")}` : ""}${land(s).weight ? `, ${Math.round(GRADUATES[p.kind] * 100)}% graduates` : ""}. The polls say ${pc(p.poll)}. Turnout: ${pc(r.turnout)}, last time ${pc(p.turnout)}.</p>${reacted() || `<div class="voter"><i>${VOTERFACE(s.seed + p.id * 5)}</i><p>"${groupname(VOTERS[(s.seed + p.id * 11 + s.week * 7) % VOTERS.length])}"</p></div>`}${own.filter(t => TRICKS[t].where === "district").map(t => trickbutton(t, chosen)).join("")}</div>`
      : `<div class="here empty">${reacted() || tip()}<p class="sub">Tap a district on the map to see what you can do there.</p></div>`;
    return here + `<div class="country">${drawers(country)}</div><button type="button" class="go" id="next" ${s.dilemma ? "disabled" : ""}>${s.week === RULES.weeks ? "Close the campaign" : "End week " + s.week}${s.moves > 0 && !s.dilemma ? ` <small>${plural(s.moves, "move")} left</small>` : ""}</button>`;
  }
  if (s.phase === "night") {
    const next = s.places[s.order[s.counted.length]], left = 12 - s.counted.length, night = own.filter(t => TRICKS[t].where === "night");
    return `<div class="here ${p ? "" : "empty"}">${p ? `<button type="button" class="x" id="unpick" aria-label="Close">×</button><h2>${p.name}</h2><p class="sub">Not counted yet. You expect about ${pc(now(s, p).share)}.</p>` + night.map(t => trickbutton(t, chosen)).join("") : `<h2>Election night</h2><p class="sub">${left === 12 ? "Your numbers are only a guess, and any district can swing a couple of points. Until one is counted, you can still tamper with it: tap it on the map." : "Tap a district that isn't counted yet to tamper with it."}</p>`}</div>
      <button type="button" class="go" id="next">Count ${next.name}</button>`;
  }
  return ending();
}

// caught, or beaten: you still get to choose how it ends
const fates = () => (s.won ? CAUGHT : BEATEN);
function fatechoices() {
  const list = Object.entries(fates()).filter(([, f]) => !f.if || f.if(s));
  return `<div class="fates"><h3>${s.won ? "They have you in a small room. What do you do?" : "And now?"}</h3>${list.map(([id, f]) => `<button type="button" class="pick" data-fate="${id}"><b>${groupname(f.pick)}</b><span>${f.hint}${save.ends[id] ? ". You know how this ends" : ""}</span></button>`).join("")}</div>`;
}
function fate(id) {
  const f = fates()[id], dead = f.dead, face = { inspector, grist, nell };
  const page = (picture, talk, rest) => show(`${picture}${talk.length ? `<div class="talk">${talk.map(([who, line]) => `<p class="${who}">${groupname(line)}</p>`).join("")}</div>` : ""}${rest}`);
  const last = () => {
    s.fate = id; save.ends[id] = 1; keep(); if (Object.keys(save.ends).length >= 8) hear("endings");
    page(FATE[dead ? "dead" : id](), [], `<div class="stamp">${f.end}</div>${f.text.map(x => `<p>${groupname(x)}</p>`).join("")}${f.after ? `<div class="advice"><div class="who">${grist("win")}</div><p>${f.after}</p></div>` : ""}<button type="button" class="go" id="ok">${dead ? "Rest in peace, Adder" : "The end"}</button>`);
    sound(dead ? "bad" : "stamp"); $("sheet").classList.add("fatal");
    $("ok").onclick = () => { $("sheet").classList.remove("fatal"); hide(); drawgame(); };
  };
  if (!s.won) return last();
  page(FATE.caught(), [["you", f.say], [f.they[0] === "grist" ? "them" : "them", f.they[1]]], `<button type="button" class="go" id="ok">${dead ? "Sleep well" : "Go on"}</button>`);
  sound("tap"); $("ok").onclick = last;
}
const fated = () => { const f = fates()[s.fate]; return `<div class="laws"><b>${f.end}</b>${f.text.map(x => `<p>${groupname(x)}</p>`).join("")}</div><button type="button" class="pick" id="refate"><b>Choose differently</b><span>${Object.keys(save.ends).length} of ${Object.keys(CAUGHT).length + Object.keys(BEATEN).length} endings seen</span></button>`; };
function ending() {
  const w = COUNTRY[s.country], c = COUNTRIES[s.country];
  const l = LOCAL[s.country], local = ok => `<div class="advice"><div class="who">${CROWD[s.country]()}</div><p>${ok ? l.won : l.lost}</p></div>`;
  if (s.ruined) return `<div class="over"><div class="who">${grist("win")}</div><div class="stamp">Nothing left</div>${says("ruined", "win")}<p>The country got so angry that it caught fire. There's no election, no result, and no country. Everybody agrees that it was the others.</p><p>${UN[4]}</p></div>` + after(false);
  if (!s.won) return `<div class="over"><div class="who">${lind()}</div><h2>Lind wins</h2>${says("lost", "lose")}<p>${w.lose} Grist ended on ${["total", "graduates"].includes(c.law) ? counted(s).toFixed(1) + "% of the vote" : plural(counted(s), c.law === "points" ? "point" : "district") + ", and needed " + c.need}.</p>${local(false)}${s.fate ? fated() : fatechoices()}${later(false)}</div>` + after(false);
  const list = s.findings.slice(0, heard + 1), last = heard >= s.findings.length, f = s.findings[heard];
  const rows = list.map((x, k) => `<div class="finding ${k === heard ? "now" : ""}"><div><b>${FINDING[x.kind][0]}</b><span>${k === heard ? FINDING[x.kind][1] : x.blamed ? "An intern has been fired for this." : x.denied ? (x.denied === "worked" ? "Denied, and they believed it." : "Denied. That made it worse.") : FINDING[x.kind][1]}</span></div><em>+${Math.round(x.points)}</em></div>`).join("");
  if (!last) return `<h2>You won. Now the investigators</h2>${rows}<div class="advice"><div class="who">${adder(proven(s, heard + 1) > s.limit * 0.75 ? "calm" : "smug")}</div><p>${FINDING[f.kind][2]}.</p></div><div class="answer"><button type="button" class="go" id="next">${heard + 1 === s.findings.length ? "Hear the verdict" : "Next finding"}</button>
      <button type="button" class="pick" id="blame" ${canblame(s) && !f.denied ? "" : "disabled"}><b>Blame the intern</b><span>${s.blamed ? "You only had one intern" : s.money < BLAME ? `Costs ${BLAME}k, and you're broke` : `Costs ${BLAME}k. This finding counts half`}</span></button>
      <button type="button" class="pick" id="deny" ${s.denied || f.blamed ? "disabled" : ""}><b>Deny everything</b><span>${s.denied ? "You can't deny two things" : "It shrinks or grows by about half. Works once"}</span></button></div>`;
  const ok = inpower(s), n = stars(s);
  return `<div class="over ${ok ? "won" : ""}"><div class="who">${grist(ok ? "win" : "lose")}</div><div class="stamp">${ok ? "Elected" : "Thrown out"}</div>
      <p>${ok ? `Doubt stopped at ${Math.round(proven(s))} of ${s.limit}. ${w.win}` : `Doubt reached ${Math.round(proven(s))}, and ${s.limit} is all it takes. The vote will be held again, without you.`}</p>
      ${ok ? `<p class="stars" aria-label="${n} of 3 stars">${"★".repeat(n)}<i>${"★".repeat(3 - n)}</i></p><p class="sub">${n < 3 ? `Keep doubt at ${STARS[n - 1]} or less for ${n + 1} stars.` : "A perfect crime."}</p>${says(n === 3 ? "perfect" : s.puppet ? "puppet" : "won", "win")}${local(true)}${newlaws()}${later(true)}` : `<p class="sub">What hurt most: ${worst()}.</p>${s.fate ? fated() : says("thrown") + fatechoices()}`}</div>` + after(ok) + `<h3>What they found</h3>${rows}`;
}
const worst = () => { const f = s.findings.slice().sort((a, b) => b.points - a.points)[0]; return FINDING[f.kind][0].replace(/^[A-Z](?=[a-z])/, x => x.toLowerCase()); };

function later(ok) {
  const done = { scapegoat: s.used.scapegoat, puppet: s.puppet, law: s.used.law, riots: s.riots, coin: s.used.coin, tv: s.tv, merch: s.used.merch, scare: s.places.some(p => p.scared), buy: s.places.some(p => p.buys), redraw: s.redraws, honest: spotless() };
  const list = ok ? [...Object.keys(LATER).filter(k => done[k]).slice(0, 3).map(k => LATER[k]), ANYWAY[s.seed % ANYWAY.length]] : [0, 1, 2].map(k => LINDLATER[(s.seed + k) % LINDLATER.length]);
  return `<div class="laws later"><b>One year later</b>${list.map(x => `<p>${groupname(x).replace(/\{c\}/g, COUNTRIES[s.country].name)}</p>`).join("")}</div>`;
}
// what the country gets out of it
function newlaws() {
  const here = IDS.indexOf(s.country), list = [...SOLDLAWS.slice(here % 2, here % 2 + (s.used.law || 0)), ...(s.obeyed > 0 ? [ORDERS[here][1]] : []), ...(s.obeyed > 1 ? [OFFICES[here][1]] : [])];
  return list.length ? `<div class="laws"><b>New laws, from the people's president</b>${list.map(x => `<p>${x}.</p>`).join("")}</div>` : "";
}
function after(ok) {
  const k = IDS.indexOf(s.country), nextone = IDS[k + 1];
  return `<div class="after">${whispered()}${ok ? `<div class="dare"><b>Think you hid it well?</b><p>Send this election to a friend. They get to investigate it and work out what you did.</p><button type="button" class="pick" id="send">Copy the link</button></div>` : ""}
    ${daily ? `<button type="button" class="pick" id="share">Copy today's result</button>` : ""}
    ${ok && nextone && !daily ? `<button type="button" class="go" id="onward">Next: ${COUNTRIES[nextone].name}</button>` : ""}
    <div class="two">${daily ? "" : `<button type="button" class="pick" id="new">New election</button><button type="button" class="pick" id="same">Same map again</button>`}<button type="button" class="pick" id="home">Menu</button></div></div>`;
}

let unsays = null;
// things that swim, float and fly past. They keep their place when the page is drawn again
const LIVE = [["duck", 70, "low", 1], ["boat", 95, "high", 1], ["blimp", 80, "sky", 1], ["bottle", 120, "low", 1], ["periscope", 60, "low", 0], ["ufo", 150, "sky", 0]];
function life() {
  const now = Date.now() / 1000, ufo = s.seed % 6 === 0 && s.week >= 4;
  return LIVE.filter(([k, , , always]) => always || (k === "periscope" && s.puppet) || (k === "ufo" && ufo)).map(([k, long, lane], i) => `<button type="button" class="alive ${lane} ${k}" data-poke="${k}" aria-label="${k}" style="animation-duration:${long}s;animation-delay:-${(now + s.seed % 97 + i * 31) % long}s">${typeof LIFE[k] === "function" ? LIFE[k]() : LIFE[k]}</button>`).join("");
}
function ticker() {
  if (!s.tv || s.phase === "investigation") return "";
  const line = [0, 1, 2, 3, 4].map(k => TICKER[(s.seed + s.week + k * 5) % TICKER.length]).join(" &nbsp; • &nbsp; ");
  return `<div class="ticker" aria-hidden="true"><b>CHANNEL 5</b><p><span style="animation-delay:-${(Date.now() / 1000) % 60}s">${line} &nbsp; • &nbsp; ${line} &nbsp; • &nbsp; </span></p></div>`;
}
// now and then somebody says something
setInterval(() => {
  const sea = $("sea"); if (!sea || document.hidden || !$("overlay").hidden || !app.classList.contains("campaign") || sea.querySelector(".mutter")) return;
  const p = s.places[Math.floor(Math.random() * 12)], pool = [...CHATTER.any, ...CHATTER[p.kind], ...CHATTER[p.kind], ...(p.buys ? [...CHATTER.bought, ...CHATTER.bought, ...CHATTER.bought] : []), ...(p.scared ? CHATTER.scared : []), ...(p.fear ? [...CHATTER.riot, ...CHATTER.riot, ...CHATTER.riot, ...CHATTER.riot] : []), ...(s.anger > 30 ? CHATTER.angry : [])];
  const shapehere = shapes[s.seed + "" + narrow()], [x, y] = shapehere.middle(p.id), b = document.createElement("p");
  b.className = "mutter"; b.setAttribute("aria-hidden", "true"); b.textContent = pool[Math.floor(Math.random() * pool.length)];
  b.style.left = Math.min(narrow() ? 70 : 84, Math.max(narrow() ? 30 : 16, (100 * x) / shapehere.box[0])) + "%"; b.style.top = (100 * (y - (narrow() ? 78 : 58))) / shapehere.box[1] + "%";
  sea.append(b); setTimeout(() => b.remove(), 4200);
}, 6500);
function drawgame() {
  const camp = s.phase === "campaign", over = s.phase === "investigation", focus = keepfocus();
  app.className = "game " + s.phase + (chosen !== null ? " picked" : "");
  app.innerHTML = `<header><button type="button" class="back" id="menu">Menu</button><div class="title"><b>${COUNTRIES[s.country].name}</b><span>${COUNTRY[s.country].law}</span></div>
      <div class="facts"><p><span>${camp ? "Week" : "Counted"}</span><b>${camp ? s.week + " of " + RULES.weeks : s.counted.length + " of 12"}</b></p>${camp ? `<p><span>Moves</span><b class="moves">${"●".repeat(Math.max(0, s.moves))}<i>${"●".repeat(Math.max(0, (s.v > 1 ? MORE.moves : RULES.moves) - s.moves))}</i></b></p>` : ""}<p><span>Money</span><b>${s.money}k</b></p>${fullbutton()}</div>
      ${doubtbar()}</header>
    <main><section class="left">${s.ruined ? "" : progress()}${feelings()}<div class="sea" id="sea">${mapsvg(s.seed, s.borders, cells(), chosen)}${camp && s.nell >= 0 ? `<div class="pin" id="pin" title="Nell Quill is here">${nell()}</div>` : ""}${s.v > 1 && !over ? `<button type="button" class="unman" id="un" aria-label="The UN observer">${observer()}</button>` : ""}${over ? "" : life()}${unsays ? `<p class="unsays">${unsays}</p>` : ""}</div>${ticker()}
      <p class="key"><i class="us"></i>Grist <i class="them"></i>Lind${camp ? ` <em>●</em>evidence <b>${nell()}</b>Nell, the reporter` : over ? "" : ` <i class="un"></i>not counted`}</p>
      <div class="feed"><h3>The Daily Lantern</h3><ol>${news.slice(0, 40).map(n => `<li class="${n.big ? "big" : ""}"><small>${n.when}</small>${n.text}</li>`).join("")}</ol></div></section>
      <section class="side" id="side">${sidepanel()}</section></main>`;
  onmap($("sea"), i => { if (over || (s.phase === "night" && s.counted.includes(i))) return; chosen = chosen === i ? null : i; reaction = null; save.seen.tip = true; sound("tap"); drawgame(); });
  follow(); focus(); fullwire();
  if ($("un")) $("un").onclick = e => { e.stopPropagation(); unsays = poked("un"); sound("tap"); drawgame(); };
  $("sea").querySelectorAll("[data-poke]").forEach(b => { b.onclick = e => { e.stopPropagation(); unsays = poked(b.dataset.poke); sound("tap"); drawgame(); }; });
  unsays = null;
  const pin = $("pin"); if (pin) { const [x, y] = pinplace(s.seed, s.nell); pin.style.left = x + "%"; pin.style.top = y + "%"; }
  const on = (id, f) => { const b = $(id); if (b) b.onclick = f; };
  $("side").querySelectorAll("[data-tab]").forEach(b => { b.onclick = () => { tab = b.dataset.tab; sound("tap"); drawgame(); }; });
  $("side").querySelectorAll("[data-trick]").forEach(b => { b.onclick = () => use(b.dataset.trick); });
  $("side").querySelectorAll("[data-favour]").forEach(b => { b.onclick = () => { const who = b.dataset.favour; callin(s, who); report(FAVOUR[who][0] + " returns a favour"); sound("money"); store(); drawgame(); }; });
  $("side").querySelectorAll("[data-fate]").forEach(b => { b.onclick = () => fate(b.dataset.fate); }); on("refate", () => { s.fate = null; drawgame(); });
  on("menu", menu); on("home", menu); on("unpick", () => { chosen = null; drawgame(); });
  on("next", () => { if (camp) finishweek(); else if (!over) count(); else { heard++; if (heard >= s.findings.length) { finish(); sound("stamp"); setTimeout(() => sound(inpower(s) ? "win" : "lose"), 250); } else { store(); sound("count"); } drawgame(); } });
  on("blame", () => { (s.said ??= []).push(["blame", heard]); blame(s, heard); sound("money"); heardnow(); });
  on("deny", () => { (s.said ??= []).push(["deny", heard]); deny(s, heard); sound(s.luck ? "money" : "bad"); heardnow(); });
  on("send", e => copytext(e.target, link("case=" + pack(s))));
  on("share", e => { const d = save.daily[daily]; copytext(e.target, `Rigged, ${daily}: ${d.stars ? "elected " + "★".repeat(d.stars) + ", doubt " + d.doubt : d.doubt ? "caught, doubt " + d.doubt : "lost to Lind"}\n${link("daily")}`); });
  on("new", () => campaign(s.country, s.level)); on("same", () => campaign(s.country, s.level, s.seed)); on("onward", () => campaign(IDS[IDS.indexOf(s.country) + 1], s.level));
}
function heardnow() { heard++; if (heard >= s.findings.length) { finish(); setTimeout(() => sound(inpower(s) ? "win" : "lose"), 250); } else store(); drawgame(); }
