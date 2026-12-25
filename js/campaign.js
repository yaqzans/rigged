// Running a campaign: seven weeks, one night, and the investigation.

let s, chosen, news, paper, heard, daily, popped, spoken;

const pickline = (kind, p, q) => {
  const l = HEADLINES[kind], n = (spoken[kind] = (spoken[kind] ?? Math.floor(Math.random() * l.length)) + 1);
  return l[n % l.length].replace(/\{p\}/g, p?.name).replace(/\{q\}/g, q?.name).replace(/\{c\}/g, COUNTRIES[s.country].name);
};
const report = (text, big, when) => news.unshift({ when: when || (s.phase === "campaign" ? "Week " + s.week : "Election night"), text, big });

function campaign(country, level, seed = Math.floor(Math.random() * 1e8), today = null) {
  begin(newgame(country, level, seed), today);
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
const PEOPLE = { grist, nell };
const says = (k, look) => { const [who, line] = TALK[k]; return `<div class="advice"><div class="who">${PEOPLE[who](look)}</div><p>${line.replace("{p}", s.places[s.nell]?.name)}</p></div>`; };
function tip() {
  const d = doubt(s).total, near = s.nell >= 0 && trail(s.places[s.nell]) >= 4;
  return says(d > s.limit * 0.85 ? "doubt" : near ? "nell" : s.week === 1 ? "start" : s.money < 5 ? "broke" : enough(s, tally(s)) ? "ahead" : s.week >= 6 ? "late" : "usual", mood());
}
const newtricks = country => {
  const k = IDS.indexOf(country), old = IDS.slice(0, k).flatMap(c => COUNTRIES[c].tricks), fresh = COUNTRIES[country].tricks.filter(t => !old.includes(t));
  return k && fresh.length ? `<p class="new"><b>New here:</b> ${fresh.map(t => TITLES[t].toLowerCase().replace("ada lind", "Ada Lind")).join(", ")}.</p>` : "";
};
function begin(state, today) { s = state; daily = today; chosen = popped = null; news = []; spoken = {}; paper = null; heard = 0; whispers = []; hide(); scrollTo(0, 0); }

const store = () => { save.current = { code: pack(s), daily }; keep(); };

// ---------- playing ----------

function use(t) {
  const i = TRICKS[t].where === "country" ? 0 : chosen, p = s.places[i], r = act(s, t, i);
  report(pickline(t, p, s.places[r.other]));
  if (r.caught) report("LANTERN EXCLUSIVE: " + pickline("caught", p), true);
  sound(r.caught ? "bad" : t === "rally" ? "tap" : "money");
  store(); drawgame();
}

function finishweek() {
  const w = s.week, did = news.filter(n => n.when === "Week " + w && !n.big), n = endweek(s), when = "Week " + w;
  const visits = n.home ? pickline("home") : pickline("visit", s.places[n.visits[0]], s.places[n.visits[1]]);
  report(visits, false, when);
  let story = null;
  if (n.story !== null) { story = pickline("story", s.places[n.story]); report("LANTERN EXCLUSIVE: " + story, true, when); }
  const caught = news.find(x => x.when === when && x.big && !x.text.endsWith(story));
  paper = { week: w, main: story || (caught ? caught.text.replace("LANTERN EXCLUSIVE: ", "") : null), small: did.slice(0, 2).map(x => x.text), visits };
  if (!paper.main) paper.main = paper.small.shift() || pickline("quiet");
  if (paper.small.length < 2) paper.small.push(pickline("quiet"));
  chosen = null;
  store(); drawgame(); frontpage(!!story || !!caught);
}

const effects = e => {
  const out = [];
  if (e.money) out.push(`<b class="${e.money < 0 ? "" : "good"}">${e.money < 0 ? "Costs " + -e.money + "k" : "+" + e.money + "k"}</b>`);
  const pts = (n, where) => out.push(`${n > 0 ? "Up" : "Down"} ${Math.abs(n * 100).toFixed(1).replace(".0", "")} points ${where}`);
  if (e.support) pts(e.support, "everywhere");
  for (const [k, w] of [["city", "in cities"], ["town", "in towns"], ["farm", "on farms"]]) if (e[k]) pts(e[k], w);
  if (e.fake) out.push("Polls look 2 points better");
  if (e.moves) out.push(e.moves > 0 ? "One extra move this week" : "One move less this week");
  if (e.nell) out.push("Nell can't catch you this week");
  if (e.papers) out.push(`<b class="bad">Doubt +${e.papers}</b>`);
  return out.join(". ") || "Nothing happens";
};

function frontpage(hot) {
  const d = s.dilemma;
  show(`<div class="lantern"><p class="mast">The Daily Lantern</p><p class="date"><span>${COUNTRIES[s.country].name}</span><span>End of week ${paper.week}</span><span>Price: one duck</span></p>
    <h2>${paper.main}</h2><div class="lead">${hot ? nell() : s.quiet ? lind() : grist(mood())}<p>${hot ? "By Nell Quill, who saw it with her own eyes." : "Mr Grist was unavailable for comment, then available for far too long."}</p></div>
    <div class="cols"><p>${paper.visits}.</p>${paper.small.map(t => `<p>${t}.</p>`).join("")}</div></div>
    <button type="button" class="go" id="ok">${d ? (MEETING[d] ? "Somebody wants to see you" : "Grist needs you") : s.phase === "night" ? "Go to election night" : "Start week " + s.week}</button>`);
  sound(hot ? "bad" : "tap");
  if (d) $("ok").onclick = meeting;
  else $("ok").onclick = () => { hide(); sound("stamp"); if (s.phase === "night") report(pickline("night")); drawgame(); };
}
const choice = (k, title) => { const can = affordable(s, k); return `<button type="button" class="pick" data-k="${k}" ${can ? "" : "disabled"}><b>${title}</b><span>${!can ? "Not enough money" : k === 2 ? gamble() : effects(DILEMMAS[s.dilemma][k]) + (k === 0 && DEALS[s.dilemma] ? ". They'll owe you a favour" : "")}</span></button>`; };
const gamble = () => { const m = DEALS[s.dilemma]; return `${m > 0 ? `You might get ${m}k` : `It might cost only ${-m}k`}. Or they walk out and talk, <b class="bad">Doubt +${HAGGLE.talk}</b>`; };
function decide(k) {
  const d = s.dilemma, title = k === 2 ? MEETING[d][2] : DILEMMA[d][2 + k], e = answer(s, k);
  report(DILEMMA[d][0] + ". Your answer: " + title.toLowerCase()); sound(k === 2 ? (e.worked ? "money" : "bad") : "stamp"); store(); drawgame();
  return e;
}

// in public Grist does the waving. The deals happen across a table at night, so his hands stay clean
function meeting() {
  const d = s.dilemma, w = DILEMMA[d], m = MEETING[d];
  const scene = (picture, talk, rest) => show(`${picture}<div class="talk">${talk.map(([who, line]) => `<p class="${who}">${line}</p>`).join("")}</div>${rest}`);
  const options = list => `<div class="dilemma"><h3>${w[0]}</h3>${m ? "" : `<p>${w[1]}</p>`}${list.map(k => choice(k, k === 2 ? m[2] : w[2 + k])).join("")}</div>`;
  sound("tap");
  if (!m) scene(stage(d, PUBLIC[d][0]), [["left", PUBLIC[d][1]]], options([0, 1]));
  else scene(meetingroom(d, "smug"), [["them", m[0]], ["you", m[1]]], options([0, 2, 1]));
  $("sheet").querySelectorAll("[data-k]").forEach(b => { b.onclick = () => {
    const k = +b.dataset.k, e = decide(k), lost = k === 2 && !e.worked;
    if (!m) return hide();
    scene(meetingroom(d, lost ? "calm" : k === 1 ? "smug" : "win"), lost ? [["them", AFTER.walked], ["you", AFTER.calm]] : [["you", k === 2 ? m[3] : k ? AFTER.no : AFTER.yes]],
      `<p class="sub">${effects(e)}.${k === 0 ? " They owe you a favour now. You'll find it under the map's tricks." : ""}</p><button type="button" class="go" id="ok">Back to the campaign</button>`);
    $("ok").onclick = () => { hide(); sound("stamp"); };
  }; });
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
  sound(ours ? "money" : "count");
  store(); drawgame(); popped = null;
  if (s.phase === "investigation") { if (s.won) sound("win"); else { sound("lose"); finish(); } }
}

// ---------- the end ----------

// a new story about Adder starts going round
let whispers = [];
function hear(id) { if (!save.rumours[id]) { save.rumours[id] = 1; whispers.push(id); keep(); } }
const whispered = () => (whispers.length ? `<div class="rumour"><b>${whispers.length > 1 ? "New rumours" : "A new rumour"} about you</b>${whispers.map(id => `<p>${RUMOURS.find(r => r.id === id).text}</p>`).join("")}</div>` : "");

function finish() {
  save.current = null;
  const n = stars(s), key = s.country + "." + s.level;
  if (n > (save.stars[key] || 0)) save.stars[key] = n;
  if (inpower(s)) {
    const only = crimes(s).length === 0;
    const heardof = { first: true, perfect: n === 3, close: proven(s) >= 95, honest: only, seen: s.seen > 0, haggle: s.haggled >= 2, favours: s.called >= 2, hard: s.level === "hard", daily: !!daily, five: IDS.every(c => GRADES.some(g => save.stars[c + "." + g])) };
    for (const id in heardof) if (heardof[id]) hear(id);
  } else if (s.haggled >= 2) hear("haggle");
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
  const end = s.phase === "investigation" && s.won, d = doubt(s, s.phase === "investigation" ? results(s) : null);
  const n = end ? proven(s, heard) : d.total;
  const why = Object.keys(FINDING).filter(k => d[k] >= 1).sort((a, b) => d[b] - d[a]).slice(0, 2).map(k => FINDING[k][0].replace(/^The L/, "the L").replace(/^[A-Z](?=[a-z])/, x => x.toLowerCase()) + " " + Math.round(d[k]));
  return `<div class="doubt"><p><b>Doubt ${Math.round(n)}</b> of ${s.limit}<span>${end ? (heard < s.findings.length ? "The investigators are talking" : "") : why.length ? "Mostly " + why.join(", ") : "Nobody suspects anything"}</span></p>
    <div class="fuse"><i style="width:${Math.min(100, (100 * n) / s.limit)}%" class="${n / s.limit > 0.85 ? "hot" : ""}"></i></div></div>`;
}

function cells() {
  const camp = s.phase === "campaign";
  return s.places.map(p => {
    const known = camp || s.counted.includes(p.id), r = known && !camp ? p.result : now(s, p);
    return { name: p.name, kind: p.kind, share: r.share, wait: !known, pop: popped === p.id, text: (known ? "" : "~") + pc(r.share), dots: s.phase === "investigation" ? "" : dots(trail(p)),
      label: `${p.name}, ${p.kind}, ${known ? "" : "about "}${pc(r.share)} for Grist${s.nell === p.id && camp ? ", Nell is here" : ""}` };
  });
}

// what a move would do, worked out on a copy
function preview(t, i) {
  const c = copy(s), before = doubt(s).total, was = now(s, s.places[i]).share; act(c, t, i);
  return { share: [was, now(c, c.places[i]).share], doubt: Math.round(doubt(c).total) - Math.round(before), stand: [tally(s), tally(c)] };
}
function trickbutton(t, i = 0) {
  const why = blocked(s, t, i); if (why === "country") return "";
  const p = s.places[i], v = why ? null : preview(t, i), total = ["total", "graduates"].includes(land(s).law); let text = BLOCKED[why];
  if (v) {
    const move = `${pc(v.share[0])} to ${pc(v.share[1])} here`, all = total ? `, ${v.stand[0].toFixed(1)}% to ${v.stand[1].toFixed(1)}% overall` : "";
    text = { tv: "More support everywhere, and the polls will show it", poll: "Wins no votes, but makes your results look more normal", hush: "Removes most of what Nell could find here",
      smear: "Lind stays home for 2 weeks and loses a little support", judge: "It will take 12 more doubt to throw out the result", van: total ? `Half of these ballots vanish${all}` : "Half of these ballots vanish" }[t] || move + all;
    if (t === "redraw") text += `. ${dump(s, p).name} gets the leftovers`;
  }
  const seen = v && s.nell === i && (t === "buy" || t === "scare");
  return `<button type="button" class="trick" data-trick="${t}" ${why ? "disabled" : ""}><b>${TITLES[t]}</b><em>${cost(s, t, i)}k</em><span>${text}</span>${v && v.doubt ? `<small class="${v.doubt > 0 ? "bad" : "good"}">Doubt ${signed(v.doubt)}</small>` : ""}${seen ? '<strong>Nell is watching. It counts double.</strong>' : ""}</button>`;
}

function sidepanel() {
  const p = chosen === null ? null : s.places[chosen], own = land(s).tricks;
  if (s.phase === "campaign") {
    const country = own.filter(t => TRICKS[t].where === "country"), r = p && now(s, p);
    const here = p ? `<div class="here"><button type="button" class="x" id="unpick" aria-label="Close">×</button><h2>${p.name}</h2><p class="sub">${p.kind[0].toUpperCase() + p.kind.slice(1)} with ${p.voters},000 voters${land(s).law === "points" ? `, worth ${plural(POINTS[p.kind], "point")}` : ""}${land(s).weight ? `, ${Math.round(GRADUATES[p.kind] * 100)}% graduates` : ""}. The polls say ${pc(p.poll)}. Turnout: ${pc(r.turnout)}, last time ${pc(p.turnout)}.</p>${own.filter(t => TRICKS[t].where === "district").map(t => trickbutton(t, chosen)).join("")}</div>`
      : `<div class="here empty">${tip()}<p class="sub">Tap a district on the map to see what you can do there.</p></div>`;
    return here + `<div class="country">${favours()}<h3>Whole country</h3>${country.map(t => trickbutton(t)).join("")}</div><button type="button" class="go" id="next">${s.week === RULES.weeks ? "Close the campaign" : "End week " + s.week}${s.moves > 0 && !s.dilemma ? ` <small>${plural(s.moves, "move")} left</small>` : ""}</button>`;
  }
  if (s.phase === "night") {
    const next = s.places[s.order[s.counted.length]], left = 12 - s.counted.length, night = own.filter(t => TRICKS[t].where === "night");
    return `<div class="here ${p ? "" : "empty"}">${p ? `<button type="button" class="x" id="unpick" aria-label="Close">×</button><h2>${p.name}</h2><p class="sub">Not counted yet. You expect about ${pc(now(s, p).share)}.</p>` + night.map(t => trickbutton(t, chosen)).join("") : `<h2>Election night</h2><p class="sub">${left === 12 ? "Your numbers are only a guess, and any district can swing a couple of points. Until one is counted, you can still tamper with it: tap it on the map." : "Tap a district that isn't counted yet to tamper with it."}</p>`}</div>
      <button type="button" class="go" id="next">Count ${next.name}</button>`;
  }
  return ending();
}

function ending() {
  const w = COUNTRY[s.country], c = COUNTRIES[s.country];
  if (!s.won) return `<div class="over"><div class="who">${lind()}</div><h2>Lind wins</h2>${says("lost", "lose")}<p>${w.lose} Grist ended on ${["total", "graduates"].includes(c.law) ? counted(s).toFixed(1) + "% of the vote" : plural(counted(s), c.law === "points" ? "point" : "district") + ", and needed " + c.need}.</p></div>` + after(false);
  const list = s.findings.slice(0, heard + 1), last = heard >= s.findings.length, f = s.findings[heard];
  const rows = list.map((x, k) => `<div class="finding ${k === heard ? "now" : ""}"><div><b>${FINDING[x.kind][0]}</b><span>${k === heard ? FINDING[x.kind][1] : x.blamed ? "An intern has been fired for this." : x.denied ? (x.denied === "worked" ? "Denied, and they believed it." : "Denied. That made it worse.") : FINDING[x.kind][1]}</span></div><em>+${Math.round(x.points)}</em></div>`).join("");
  if (!last) return `<h2>You won. Now the investigators</h2>${rows}<div class="advice"><div class="who">${adder(proven(s, heard + 1) > s.limit * 0.75 ? "calm" : "smug")}</div><p>${FINDING[f.kind][2]}.</p></div><div class="answer"><button type="button" class="go" id="next">${heard + 1 === s.findings.length ? "Hear the verdict" : "Next finding"}</button>
      <button type="button" class="pick" id="blame" ${canblame(s) && !f.denied ? "" : "disabled"}><b>Blame the intern</b><span>${s.blamed ? "You only had one intern" : s.money < BLAME ? `Costs ${BLAME}k, and you're broke` : `Costs ${BLAME}k. This finding counts half`}</span></button>
      <button type="button" class="pick" id="deny" ${s.denied || f.blamed ? "disabled" : ""}><b>Deny everything</b><span>${s.denied ? "You can't deny two things" : "It shrinks or grows by about half. Works once"}</span></button></div>`;
  const ok = inpower(s), n = stars(s);
  return `<div class="over ${ok ? "won" : ""}"><div class="who">${grist(ok ? "win" : "lose")}</div><div class="stamp">${ok ? "Elected" : "Thrown out"}</div>
      <p>${ok ? `Doubt stopped at ${Math.round(proven(s))} of ${s.limit}. ${w.win}` : `Doubt reached ${Math.round(proven(s))}, and ${s.limit} is all it takes. The vote will be held again, without you.`}</p>
      ${ok ? `<p class="stars" aria-label="${n} of 3 stars">${"★".repeat(n)}<i>${"★".repeat(3 - n)}</i></p><p class="sub">${n < 3 ? `Keep doubt at ${STARS[n - 1]} or less for ${n + 1} stars.` : "A perfect crime."}</p>${says(n === 3 ? "perfect" : "won", "win")}` : `<p class="sub">What hurt most: ${worst()}.</p>${says("thrown")}`}</div>` + after(ok) + `<h3>What they found</h3>${rows}`;
}
const worst = () => { const f = s.findings.slice().sort((a, b) => b.points - a.points)[0]; return FINDING[f.kind][0].replace(/^[A-Z](?=[a-z])/, x => x.toLowerCase()); };

function after(ok) {
  const k = IDS.indexOf(s.country), nextone = IDS[k + 1];
  return `<div class="after">${whispered()}${ok ? `<div class="dare"><b>Think you hid it well?</b><p>Send this election to a friend. They get to investigate it and work out what you did.</p><button type="button" class="pick" id="send">Copy the link</button></div>` : ""}
    ${daily ? `<button type="button" class="pick" id="share">Copy today's result</button>` : ""}
    ${ok && nextone && !daily ? `<button type="button" class="go" id="onward">Next: ${COUNTRIES[nextone].name}</button>` : ""}
    <div class="two">${daily ? "" : `<button type="button" class="pick" id="new">New election</button><button type="button" class="pick" id="same">Same map again</button>`}<button type="button" class="pick" id="home">Menu</button></div></div>`;
}

function drawgame() {
  const camp = s.phase === "campaign", over = s.phase === "investigation", focus = keepfocus();
  app.className = "game " + s.phase + (chosen !== null ? " picked" : "");
  app.innerHTML = `<header><button type="button" class="back" id="menu">Menu</button><div class="title"><b>${COUNTRIES[s.country].name}</b><span>${COUNTRY[s.country].law}</span></div>
      <div class="facts"><p><span>${camp ? "Week" : "Counted"}</span><b>${camp ? s.week + " of " + RULES.weeks : s.counted.length + " of 12"}</b></p>${camp ? `<p><span>Moves</span><b class="moves">${"●".repeat(Math.max(0, s.moves))}<i>${"●".repeat(Math.max(0, RULES.moves - s.moves))}</i></b></p>` : ""}<p><span>Money</span><b>${s.money}k</b></p></div>
      ${doubtbar()}</header>
    <main><section class="left">${progress()}<div class="sea" id="sea">${mapsvg(s.seed, s.borders, cells(), chosen)}${camp && s.nell >= 0 ? `<div class="pin" id="pin" title="Nell Quill is here">${nell()}</div>` : ""}</div>
      <p class="key"><i class="us"></i>Grist <i class="them"></i>Lind${camp ? ` <em>●</em>evidence <b>${nell()}</b>Nell, the reporter` : over ? "" : ` <i class="un"></i>not counted`}</p>
      <div class="feed"><h3>The Daily Lantern</h3><ol>${news.slice(0, 40).map(n => `<li class="${n.big ? "big" : ""}"><small>${n.when}</small>${n.text}</li>`).join("")}</ol></div></section>
      <section class="side" id="side">${sidepanel()}</section></main>`;
  onmap($("sea"), i => { if (over || (s.phase === "night" && s.counted.includes(i))) return; chosen = chosen === i ? null : i; save.seen.tip = true; sound("tap"); drawgame(); });
  follow(); focus();
  const pin = $("pin"); if (pin) { const [x, y] = pinplace(s.seed, s.nell); pin.style.left = x + "%"; pin.style.top = y + "%"; }
  const on = (id, f) => { const b = $(id); if (b) b.onclick = f; };
  $("side").querySelectorAll("[data-trick]").forEach(b => { b.onclick = () => use(b.dataset.trick); });
  $("side").querySelectorAll("[data-favour]").forEach(b => { b.onclick = () => { const who = b.dataset.favour; callin(s, who); report(FAVOUR[who][0] + " returns a favour"); sound("money"); store(); drawgame(); }; });
  on("menu", menu); on("home", menu); on("unpick", () => { chosen = null; drawgame(); });
  on("next", () => { if (camp) finishweek(); else if (!over) count(); else { heard++; if (heard >= s.findings.length) { finish(); sound("stamp"); setTimeout(() => sound(inpower(s) ? "win" : "lose"), 250); } else sound("count"); drawgame(); } });
  on("blame", () => { blame(s, heard); sound("money"); heardnow(); });
  on("deny", () => { deny(s, heard); sound(s.luck ? "money" : "bad"); heardnow(); });
  on("send", e => copytext(e.target, link("case=" + pack(s))));
  on("share", e => { const d = save.daily[daily]; copytext(e.target, `Rigged, ${daily}: ${d.stars ? "elected " + "★".repeat(d.stars) + ", doubt " + d.doubt : d.doubt ? "caught, doubt " + d.doubt : "lost to Lind"}\n${link("daily")}`); });
  on("new", () => campaign(s.country, s.level)); on("same", () => campaign(s.country, s.level, s.seed)); on("onward", () => campaign(IDS[IDS.indexOf(s.country) + 1], s.level));
}
function heardnow() { heard++; if (heard >= s.findings.length) { finish(); setTimeout(() => sound(inpower(s) ? "win" : "lose"), 250); } drawgame(); }
