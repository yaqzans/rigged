// The front page, and opening links.

const unlocked = c => { const i = IDS.indexOf(c), p = IDS[i - 1]; return i === 0 || (save.tries[p] || 0) >= 3 || GRADES.some(g => save.stars[p + "." + g]); };
const LEVELNAME = { easy: "Easy", normal: "Normal", hard: "Hard" };
const today = () => new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
function todays() {
  const d = new Date(), n = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  return [IDS[n % IDS.length], "normal", n * 7919];
}

function menu() {
  hide(); scrollTo(0, 0); history.replaceState(null, "", location.pathname + location.search);
  const saved = save.current && unpack(save.current.code), nextup = IDS.filter(unlocked).find(c => !save.stars[c + "." + save.level]);
  const here = saved ? saved.country : nextup || null, first = !Object.keys(save.tries).length;
  const all = IDS.every(c => GRADES.some(g => save.stars[c + "." + g]));
  const talk = all && !save.rumours.interview;
  const main = talk && !saved ? ['id="nell"', "Nell wants to see you"] : saved ? ['id="resume"', "Continue in " + COUNTRIES[saved.country].name] : ['id="play"', first ? "Get him elected" : "Play " + COUNTRIES[nextup || IDS[0]].name];
  const focus = keepfocus();
  app.className = "menu"; app.innerHTML = `<h1 class="unseen">Rigged</h1>${fullbutton("Full screen")}` + room(innerWidth < 900, main, here);
  const line = first ? ADDER.first : talk ? ADDER.nell : all ? ADDER.done : ADDER.again[Math.floor(Math.random() * ADDER.again.length)];
  const say = t => { $("speech").textContent = t; }; say(line);
  const press = (b, act, remark) => {
    b.addEventListener("click", act);
    b.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); act(); } });
    if (remark) for (const [on, off] of [["pointerenter", "pointerleave"], ["focus", "blur"]]) { b.addEventListener(on, () => say(remark)); b.addEventListener(off, () => say(line)); }
  };
  const on = (id, act, remark) => { const b = $(id); if (b) press(b, act, remark); };
  on("play", () => campaign(nextup || IDS[0], save.level)); on("resume", () => resume(saved));
  on("nell", interview); on("rumours", rumours, ADDER.rumours);
  on("how", howto, ADDER.how); on("daily", () => afresh(() => campaign(...todays(), today())), ADDER.daily); on("hunt", newcase, ADDER.hunt);
  on("mute", () => { save.sound = !save.sound; keep(); redo(); sound("tap"); }, ADDER.mute);
  const redo = () => { const y = scrollY; menu(); scrollTo(0, y); };
  let quiet;
  app.querySelectorAll("[data-poke]").forEach(b => {
    const act = () => { say(poked(b.dataset.poke)); sound("tap"); b.classList.remove("poked"); b.getBBox(); b.classList.add("poked"); clearTimeout(quiet); quiet = setTimeout(() => { if ($("speech")) say(line); }, 5000); };
    b.addEventListener("click", act); b.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); act(); } });
  });
  app.querySelectorAll("[data-level]").forEach(b => press(b, () => { save.level = b.dataset.level; keep(); sound("tap"); redo(); }, ADDER.level[b.dataset.level]));
  app.querySelectorAll("[data-land]").forEach(b => {
    const c = b.dataset.land, shut = ADDER.shut.replace("{p}", COUNTRIES[IDS[IDS.indexOf(c) - 1]]?.name);
    if (unlocked(c)) press(b, () => afresh(() => campaign(c, save.level)), ADDER.land[c]);
    else press(b, () => { say(shut); sound("bad"); b.classList.remove("no"); b.getBBox(); b.classList.add("no"); }, shut);
  });
  focus(); fullwire();
}

// starting something new would throw away the campaign you're in, so ask first
function afresh(go) {
  const old = save.current && unpack(save.current.code);
  if (!old) return go();
  show(`<h2>You're still busy in ${COUNTRIES[old.country].name}</h2><p>If you start something new, that campaign is gone. Nobody will ever find it. You're good at that.</p>
    <button type="button" class="go" id="stay">Go back to ${COUNTRIES[old.country].name}</button><button type="button" class="pick" id="drop" style="margin-top:8px"><b>Start something new</b><span>The old one never happened</span></button>`, () => {});
  $("stay").onclick = () => { hide(); resume(old); }; $("drop").onclick = () => { hide(); go(); };
}
function resume(state) {
  const old = save.current;
  begin(state, old.daily);
  // what you already told the investigators can't be taken back
  for (const [what, n] of old.said || []) if (s.findings?.[n]) { heard = n; if (what === "blame" && canblame(s)) blame(s, n); if (what === "deny" && !s.denied) deny(s, n); }
  if (s.phase === "investigation" && s.won) heard = Math.min(old.heard || 0, s.findings.length);
  s.said = old.said || [];
  report("Grist campaign returns from a short nap");
  drawgame();
  if (s.phase === "investigation" && s.won && heard >= s.findings.length) { finish(); drawgame(); }
  if (s.dilemma) { meeting(); }
}

// what people say about you
function rumours() {
  const n = RUMOURS.filter(r => save.rumours[r.id]).length;
  show(`<div class="file"><h2>What they say about Adder</h2><p class="sub">${n ? `${n} of ${RUMOURS.length} rumours going round. Nobody has a picture.` : "Nothing yet. Give them something to talk about."}</p><ol>${RUMOURS.map(r => save.rumours[r.id] ? `<li>${r.text}</li>` : `<li class="not">${r.hint}</li>`).join("")}</ol>
    <h3>How it ended</h3><p class="sub">${[...Object.entries(CAUGHT), ...Object.entries(BEATEN)].map(([id, f]) => save.ends[id] ? f.end : "?").join(" · ")}</p>
    ${IDS.every(c => GRADES.some(g => save.stars[c + "." + g])) ? `<button type="button" class="pick" id="again">${save.rumours.interview ? "Talk to Nell again" : "Nell wants to see you"}</button>` : ""}<button type="button" class="go" id="ok">Close</button></div>`, () => {});
  $("ok").onclick = () => { hide(); sound("tap"); }; if ($("again")) $("again").onclick = interview;
}

// the ending. Nell asks who Adder is, and you look around the room for answers
function interview() {
  const used = [], said = [];
  app.className = "scene"; hide(); scrollTo(0, 0);
  const draw = (picture, talk, rest) => { app.innerHTML = `<div class="stagebox">${picture}<div class="talk">${talk.map(([who, t]) => `<p class="${who}">${t}</p>`).join("")}</div>${rest}</div>`; };
  const next = (t, act) => { $("ok").onclick = () => { sound("tap"); act(); }; };
  const go = t => `<button type="button" class="go" id="ok">${t}</button>`;
  draw(office([]), [["left", "Thanks for coming in. I'm writing about Adder, and you're the only person who says he met him."], ["them", "Only once, Miss Quill. I actually came about the toaster."]], go("Sit down"));
  next("", () => ask(0));
  function ask(q) {
    draw(office(used, { asking: true }), [["left", INTERVIEW[q].ask]], `<p class="hint">Quick, make something up. Look around her office.</p><div class="things">${Object.keys(THINGS).filter(t => !used.includes(t)).map(t => `<button type="button" class="charge" data-pick="${t}">${THINGNAME[t]}</button>`).join("")}</div>`);
    const pick = t => {
      if (used.includes(t)) return;
      used.push(t); said.push(INTERVIEW[q][t]); sound("stamp");
      draw(office(used), [["left", INTERVIEW[q].ask], ["them", INTERVIEW[q][t]]], go(q < 3 ? "She writes it down" : "She closes her notebook"));
      next("", () => (q < 3 ? ask(q + 1) : leave()));
    };
    app.querySelectorAll("[data-pick]").forEach(b => { b.onclick = () => pick(b.dataset.pick); });
    app.querySelectorAll("[data-thing]").forEach(b => { b.addEventListener("click", () => pick(b.dataset.thing)); b.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(b.dataset.thing); } }); });
  }
  function leave() {
    draw(office(used), [["left", "This is wonderful. I'm sorry, I never asked your name."], ["them", "Oh, nobody. Good luck finding him."]], go("Leave quietly"));
    next("", () => look(0));
  }
  // one by one, she sees it
  function look(n) {
    if (n >= used.length) return end();
    draw(office(used, { lit: used[n], gone: true }), [["left", said[n]]], `<p class="hint">${["Nell looks up from her notes.", "She looks at the wall.", "She looks at the wall again.", "Oh no."][n]}</p>` + go(n < 3 ? "Keep watching" : "She runs to the door"));
    sound(n < 3 ? "count" : "bad"); next("", () => look(n + 1));
  }
  function end() {
    hear("interview"); sound("win");
    draw(`<div class="finale">${adder("win")}</div>`, [], `<h1>He came about the toaster</h1><p>You rigged five countries. The only person who ever asked about you wrote down a story about her own office, and thanked you for it.</p><p>The street was empty when she got there. There was just a flat cap missing from the coat stand.</p>${go("Back to the back room")}`);
    next("", menu);
  }
}

function howto() {
  show(`<div class="how"><h2>How to play</h2>
    <div class="step"><div class="who">${grist("smug")}</div><p><b>You are Adder. You fix elections.</b> Your client is Bolo Grist, and nobody likes him. He shakes the hands, you make the deals. You have seven weeks and three moves a week. Tap a district to spend them. Every country counts votes in its own way.</p></div>
    <div class="step"><div class="who">${nell()}</div><p><b>Don't get caught.</b> Everything dirty leaves evidence, shown as red dots. Nell Quill visits a different district each week. Cheat where she is and it counts double.</p></div>
    <div class="step"><div class="who">${lind()}</div><p><b>Win by a little.</b> After the count, investigators add up the doubt: results that beat the polls, strange turnout, witnesses, paperwork. At 100, your win is thrown out.</p></div>
    <div class="step"><div class="who">${CROWD.brovenia()}</div><p><b>Money and anger.</b> Sell caps, laws or your friends. Blaming people is cheap and it works, but anger burns. Three pages in Nell's notebook make a front page.</p></div>
    <button type="button" class="go" id="ok">Got it</button></div>`, () => {});
  $("ok").onclick = () => { hide(); sound("tap"); };
}

// on phones the district panel slides over the map, so keep the district in sight
function follow() {
  if (!narrow() || chosen === null) return;
  const cell = document.querySelector(".cell.sel"), sheet = document.querySelector(".here"), head = document.querySelector("header"); if (!cell || !sheet) return;
  const c = cell.getBoundingClientRect(), top = head.getBoundingClientRect().bottom, floor = innerHeight - sheet.getBoundingClientRect().height;
  if (c.bottom > floor || c.top < top) scrollBy({ top: Math.min(c.top - top - 8, Math.max(c.bottom - floor + 12, c.top < top ? -1e4 : 0)), behavior: "smooth" });
}

const shapeof = () => (narrow() ? 0 : innerWidth < 900 ? 1 : 2);
let resized = shapeof();
addEventListener("resize", () => { if (shapeof() === resized) return; resized = shapeof(); if (app.classList.contains("case")) drawcase(); else if (app.classList.contains("menu")) menu(); else if (app.classList.contains("game")) drawgame(); });

function open() {
  let h = location.hash.slice(1); try { h = decodeURIComponent(h); } catch {}
  if (h.startsWith("case=")) {
    let state = null; try { state = unpack(h.slice(5)); } catch {}
    if (state && state.phase === "investigation" && state.won) return opened(state, true);
    menu(); show(`<h2>That link is broken</h2><p>Part of it went missing, possibly into a lake. Ask your friend to copy it again.</p><button type="button" class="go" id="ok">OK</button>`, () => {}); $("ok").onclick = hide; return;
  }
  if (h === "daily") { menu(); afresh(() => campaign(...todays(), today())); return; }
  menu();
}
addEventListener("hashchange", () => { if (location.hash.length > 1) open(); });
open();
