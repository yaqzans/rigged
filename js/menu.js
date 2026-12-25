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
  const main = saved ? ['id="resume"', "Continue in " + COUNTRIES[saved.country].name] : ['id="play"', first ? "Get him elected" : "Play " + COUNTRIES[nextup || IDS[0]].name];
  const focus = keepfocus();
  app.className = "menu"; app.innerHTML = `<h1 class="unseen">Rigged</h1>` + room(innerWidth < 900, main, here);
  const line = first ? ADDER.first : all ? ADDER.done : ADDER.again[Math.floor(Math.random() * ADDER.again.length)];
  const say = t => { $("speech").textContent = t; }; say(line);
  const press = (b, act, remark) => {
    b.addEventListener("click", act);
    b.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); act(); } });
    if (remark) for (const [on, off] of [["pointerenter", "pointerleave"], ["focus", "blur"]]) { b.addEventListener(on, () => say(remark)); b.addEventListener(off, () => say(line)); }
  };
  const on = (id, act, remark) => { const b = $(id); if (b) press(b, act, remark); };
  on("play", () => campaign(nextup || IDS[0], save.level)); on("resume", () => resume(saved));
  on("how", howto, ADDER.how); on("daily", () => campaign(...todays(), today()), ADDER.daily); on("hunt", newcase, ADDER.hunt);
  on("mute", () => { save.sound = !save.sound; keep(); redo(); sound("tap"); }, ADDER.mute);
  const redo = () => { const y = scrollY; menu(); scrollTo(0, y); };
  app.querySelectorAll("[data-level]").forEach(b => press(b, () => { save.level = b.dataset.level; keep(); sound("tap"); redo(); }, ADDER.level[b.dataset.level]));
  app.querySelectorAll("[data-land]").forEach(b => {
    const c = b.dataset.land, shut = ADDER.shut.replace("{p}", COUNTRIES[IDS[IDS.indexOf(c) - 1]]?.name);
    if (unlocked(c)) press(b, () => campaign(c, save.level), ADDER.land[c]);
    else press(b, () => { say(shut); sound("bad"); b.classList.remove("no"); b.getBBox(); b.classList.add("no"); }, shut);
  });
  focus();
}

function resume(state) {
  begin(state, save.current.daily);
  report("Grist campaign returns from a short nap");
  drawgame();
  if (s.dilemma) { paper = { week: s.week - 1, main: "Grist campaign returns from a short nap", small: [], visits: "Lind did not nap" }; if (MEETING[s.dilemma]) meeting(); else frontpage(false); }
}

function howto() {
  show(`<div class="how"><h2>How to play</h2>
    <div class="step"><div class="who">${grist("smug")}</div><p><b>You are Adder. You fix elections.</b> Your client is Bolo Grist, and nobody likes him. You have seven weeks and two moves a week. Tap a district to spend them. Every country counts votes in its own way.</p></div>
    <div class="step"><div class="who">${nell()}</div><p><b>Don't get caught.</b> Everything dirty leaves evidence, shown as red dots. Nell Quill visits a different district each week. Cheat where she is and it counts double.</p></div>
    <div class="step"><div class="who">${lind()}</div><p><b>Win by a little.</b> After the count, investigators add up the doubt: results that beat the polls, strange turnout, witnesses, paperwork. At 100, your win is thrown out.</p></div>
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
  const h = decodeURIComponent(location.hash.slice(1));
  if (h.startsWith("case=")) {
    let state = null; try { state = unpack(h.slice(5)); } catch {}
    if (state && state.phase === "investigation" && state.won) return opened(state, true);
    menu(); show(`<h2>That link is broken</h2><p>Part of it went missing, possibly into a lake. Ask your friend to copy it again.</p><button type="button" class="go" id="ok">OK</button>`, () => {}); $("ok").onclick = hide; return;
  }
  if (h === "daily") { menu(); campaign(...todays(), today()); return; }
  menu();
}
addEventListener("hashchange", () => { if (location.hash.length > 1) open(); });
open();
