// Working for Nell: an election is over, somebody rigged it, find out how.

let k, view, last, friend;

function opened(state, fromfriend) {
  whispers = []; s = state; k = opencase(s, fromfriend ? "normal" : save.level); friend = fromfriend; chosen = null; view = "polls"; last = null; daily = null;
  hide(); scrollTo(0, 0); drawcase();
  show(`<div class="brief"><div class="who">${nell()}</div><div><p class="kick">${friend ? "A friend sent you this one" : "A new case"}</p><h2>Grist won ${COUNTRIES[s.country].name}. How?</h2>
    <p>I'm Nell Quill, and I don't believe a word of it. You have <b>${plural(k.days, "day")}</b>. ${friend ? "Your friend" : "Somebody"} cheated, probably, and we need <b>${plural(Math.max(1, k.need), "proof")}</b> to print it.</p>
    <p>Look for districts where the result beats the polls, or where turnout went strange. Spend days asking around, or just accuse. A wrong accusation is a strike, and <b>${plural(k.allowed, "strike")}</b> gets us both fired.</p>
    <button type="button" class="go" id="ok">Open the case</button></div></div>`, () => {});
  $("ok").onclick = () => { hide(); sound("stamp"); };
}

// the bot rigs an election for you to solve
function newcase() {
  const open = IDS.filter(unlocked), country = open[Math.floor(Math.random() * open.length)];
  app.className = "wait"; app.innerHTML = `<div class="busy"><div class="who">${grist("smug")}</div><p>Somewhere, an election is being rigged…</p></div>`; scrollTo(0, 0);
  setTimeout(() => {
    let state; do state = playout(country, "easy", Math.floor(Math.random() * 1e8), 0.2); while (!inpower(state) || crimes(state).length < 4);
    opened(state, false);
  }, 60);
}

const crimename = c => { const [t, i] = c.split(":"); return ACCUSE[t] + (i === undefined ? "" : " in " + s.places[i].name); };

// polls week by week, then what the ballot boxes said
function chart(p) {
  const pts = [...p.history, p.poll], all = [...pts, p.result.share, 0.5], lo = Math.min(...all) - 0.015, hi = Math.max(...all) + 0.015;
  const X = i => 14 + (i * 236) / pts.length, Y = v => 92 - ((v - lo) / (hi - lo)) * 78;
  return `<svg class="chart" viewBox="0 0 290 112" role="img" aria-label="Polls went from ${pc(pts[0])} to ${pc(p.poll)}, the result was ${pc(p.result.share)}"><path d="M8 ${Y(0.5)}H282" class="half"/>
    <polyline points="${pts.map((v, i) => X(i).toFixed(1) + "," + Y(v).toFixed(1)).join(" ")}"/><path class="leap" d="M${X(pts.length - 1)} ${Y(p.poll)}L${X(pts.length)} ${Y(p.result.share)}"/>
    ${pts.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="3"/>`).join("")}<circle class="end" cx="${X(pts.length)}" cy="${Y(p.result.share)}" r="6"/>
    <text x="8" y="109">Week 1</text><text x="282" y="109" text-anchor="end">Result ${pc(p.result.share)}</text></svg>`;
}

function said(o) {
  const name = o.place === undefined ? "" : s.places[o.place].name;
  if (o.what === "private") return `Your own poll in ${name} says ${pc(o.support)} really wanted Grist. The result was ${pc(s.places[o.place].result.share)}.`;
  if (o.found.length) return "You found something. " + o.found.map(crimename).join(", ") + ".";
  if (o.what === "ask") return o.quiet ? `Nobody in ${name} remembers anything, and they all remember it in the same words.` : `Nobody in ${name} had anything to say. That could mean there's nothing, or that they're scared.`;
  if (o.what === "online") return "Nothing strange online. That is very strange.";
  if (o.what === "embassy") return "Murkovia has never heard of Grist, and asks if he got the cheese.";
  return o.what === "papers" ? "The paperwork is clean. Suspiciously well filed, but clean." : "The old map and the new one are the same.";
}

function casepanel() {
  if (k.over) return caseover();
  const told = last ? `<p class="said" role="status">${last}</p>` : "", p = chosen === null ? null : s.places[chosen], own = [...tricksof(s), "abroad"], id = chosen;
  const day = (what, title, text) => { const done = !fresh(k, what, id); return `<button type="button" class="trick" data-look="${what}" ${done || !k.days ? "disabled" : ""}><b>${title}</b><em>1 day</em><span>${done ? "Done" : k.days ? text : "No days left"}</span></button>`; };
  const charge = (t, i) => { const c = t + (i === undefined ? "" : ":" + i), ok = k.found.includes(c), no = k.wrong.includes(c); return `<button type="button" class="charge ${ok ? "ok" : no ? "no" : ""}" data-charge="${c}" ${ok || no ? "disabled" : ""}>${ACCUSE[t]}${ok ? " ✓" : no ? " ✗" : ""}</button>`; };
  const mine = CRIMES.district.filter(t => own.includes(t)), whole = CRIMES.country.filter(t => own.includes(t) && (s.v > 1 || t !== "abroad"));
  const here = p ? `<div class="here"><button type="button" class="x" id="unpick" aria-label="Close">×</button><h2>${p.name}</h2>${told}${chart(p)}<p class="sub">The last poll said ${pc(p.poll)}. Turnout was ${pc(p.result.turnout)}, last time ${pc(p.turnout)}.${p.result.turnout > 1 ? " That's more people than live there." : ""}</p>
      ${day("ask", "Ask around", "People may tell you what happened here")}${day("private", "Run your own poll", "Find out how many people really wanted Grist")}
      <h3>Accuse them of</h3><div class="charges">${mine.map(t => charge(t, id)).join("")}</div></div>`
    : `<div class="here empty"><h2>Pick a district</h2><p class="sub">Big jumps over the polls and odd turnout are where to start.</p></div>`;
  const book = k.found.length ? `<div class="book"><h3>In your notebook</h3>${k.found.map(c => `<p>${crimename(c)}</p>`).join("")}</div>` : "";
  return (p ? "" : told) + here + book + `<div class="country"><h3>Whole country</h3>${day("papers", "Read the paperwork", "Who paid for the TV stations, the polls and the leaflets")}${s.v > 1 ? day("online", "Search the internet", "Troll farms, fake polls and invented scandals") + day("embassy", "Visit the embassy", "Find out who Murkovia has been helping") : ""}${day("oldmap", "Find the old map", "Shows every border that moved")}<h3>Accuse them of</h3><div class="charges">${whole.map(t => charge(t)).join("")}</div></div>
    <button type="button" class="pick" id="fair">Say the election was fair</button>`;
}

function caseover() {
  const good = cracked(k), text = {
    caught: `The Lantern sold out by breakfast. Grist says the ${plural(k.found.length, "proof")} are "just his way of saying hello".`,
    cleared: "You checked everything, and nobody cheated. Nell needs to sit down.",
    sacked: "You accused too many innocent people. You and Nell now write the crossword.",
    fooled: `You called it fair. ${friend ? "Your friend" : "Grist"} is laughing about it right now.`
  }[k.over];
  return `<div class="over ${good ? "won" : ""}"><div class="who">${good ? grist("lose") : grist("win")}</div><div class="stamp">${{ caught: "Caught", cleared: "Innocent", sacked: "Fired", fooled: "Fooled" }[k.over]}</div><p>${text}</p></div>
    <div class="book"><h3>What really happened</h3>${k.all.length ? k.all.map(c => `<p class="${k.found.includes(c) ? "" : "missed"}">${crimename(c)}${k.found.includes(c) ? "" : " <i>you missed this</i>"}</p>`).join("") : "<p>Nothing at all. Grist simply won.</p>"}</div>
    <div class="after">${whispered()}${friend ? `<button type="button" class="pick" id="tell">Copy your result</button><button type="button" class="go" id="back">Rig one back</button>` : `<button type="button" class="go" id="again">Another case</button>`}<button type="button" class="pick" id="home">Menu</button></div>`;
}

function drawcase() {
  const focus = keepfocus();
  const list = s.places.map(p => {
    const turnout = view === "turnout", proved = k.found.some(c => c.endsWith(":" + p.id));
    return { name: p.name, kind: p.kind, share: p.result.share, text: pc(turnout ? p.result.turnout : p.result.share), mark: turnout ? "was " + pc(p.turnout) : "poll " + pc(p.poll), pop: false,
      label: `${p.name}, ${pc(p.result.share)} for Grist, the last poll said ${pc(p.poll)}, turnout ${pc(p.result.turnout)}, last time ${pc(p.turnout)}${proved ? ", something proven here" : ""}` };
  });
  app.className = "game case" + (chosen !== null ? " picked" : "") + (k.over ? " done" : "");
  app.innerHTML = `<header><button type="button" class="back" id="menu">Menu</button><div class="title"><b>${COUNTRIES[s.country].name}</b><span>Find out how Grist won</span></div>
      <div class="facts"><p><span>Days left</span><b>${k.days}</b></p><p><span>Strikes</span><b class="strikes">${"✗".repeat(k.strikes)}<i>${"✗".repeat(k.allowed - k.strikes)}</i></b></p>${fullbutton()}</div>
      <div class="doubt"><p><b>${k.found.length} proven</b> of ${Math.max(1, k.need)} needed</p><div class="fuse proof"><i style="width:${Math.min(100, (100 * k.found.length) / Math.max(1, k.need))}%"></i></div></div></header>
    <main><section class="left"><div class="tabs" role="group" aria-label="Show on the map"><button type="button" data-view="polls" aria-pressed="${view === "polls"}">Results and polls</button><button type="button" data-view="turnout" aria-pressed="${view === "turnout"}">Turnout</button></div>
      <div class="sea" id="sea">${mapsvg(s.seed, k.looked.oldmap || k.over ? s.borders : [], list, chosen)}</div><p class="key"><i class="us"></i>Grist <i class="them"></i>Lind</p></section>
      <section class="side" id="side">${casepanel()}</section></main>`;
  onmap($("sea"), i => { chosen = chosen === i || k.over ? null : i; last = null; sound("tap"); drawcase(); });
  const on = (id, f) => { const b = $(id); if (b) b.onclick = f; };
  document.querySelectorAll("[data-view]").forEach(b => { b.onclick = () => { view = b.dataset.view; drawcase(); }; });
  $("side").querySelectorAll("[data-look]").forEach(b => { b.onclick = () => { const o = look(k, b.dataset.look, chosen ?? 0); if (LOOKS[b.dataset.look] === "country") delete o.place; last = said(o); settle(o.found.length ? "money" : "tap"); }; });
  $("side").querySelectorAll("[data-charge]").forEach(b => { b.onclick = () => { const c = b.dataset.charge, ok = accuse(k, c); last = ok ? `You were right. ${crimename(c)}.` : `Wrong. ${crimename(c)}? They have an alibi and a lawyer.`; settle(ok ? "stamp" : "bad"); }; });
  on("fair", () => { clear(k); settle("stamp"); }); on("unpick", () => { chosen = null; drawcase(); });
  on("menu", menu); on("home", menu); on("again", newcase); on("back", () => afresh(() => campaign(s.country, save.level)));
  on("tell", e => copytext(e.target, `${cracked(k) ? "I worked out how you rigged" : "You got away with rigging"} ${COUNTRIES[s.country].name}. I proved ${k.found.length} of ${k.all.length} tricks${cracked(k) ? " with " + plural(k.days, "day") + " left" : ""}.\n${link("")}`));
  follow(); focus(); fullwire();
}
function settle(noise) {
  if (k.over) { chosen = null; save.cases++; if (cracked(k)) save.solved++; if (save.solved >= 5) hear("hunter"); keep(); setTimeout(() => sound(cracked(k) ? "win" : "lose"), 250); scrollTo(0, 0); }
  sound(noise); drawcase();
}
