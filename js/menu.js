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
  const got = c => save.stars[c + "." + save.level] || 0, done = save.daily[today()], c = save.current && unpack(save.current.code);
  app.className = "menu";
  app.innerHTML = `<div class="poster"><div class="rays"></div><div class="man">${grist("win")}</div><div class="say"><h1>Rigged</h1><p>This man has to win an election. Nobody likes him.</p>
      ${c ? `<button type="button" class="go" id="resume">Continue in ${COUNTRIES[c.country].name}</button>` : `<button type="button" class="go" id="play">${Object.keys(save.tries).length ? "Play" : "Get him elected"}</button>`}<button type="button" class="plain" id="how">How to play</button></div></div>
    <section class="career"><div class="row"><h2>Five countries, five voting laws</h2><div class="tabs" role="group" aria-label="Difficulty">${GRADES.map(g => `<button type="button" data-level="${g}" aria-pressed="${g === save.level}">${LEVELNAME[g]}</button>`).join("")}</div></div>
      <div class="lands">${IDS.map(id => { const open = unlocked(id), n = got(id); return `<button type="button" class="land" data-land="${id}" ${open ? "" : "disabled"}>${mini(id)}<b>${COUNTRIES[id].name}</b><span>${open ? COUNTRY[id].law : "Win " + COUNTRIES[IDS[IDS.indexOf(id) - 1]].name + " first, or lose there three times"}</span><em aria-label="${n} of 3 stars">${open ? "★".repeat(n) + `<i>${"★".repeat(3 - n)}</i>` : "Locked"}</em></button>`; }).join("")}</div></section>
    <div class="more"><button type="button" class="card" id="daily"><div class="who">${lind()}</div><div><b>Today's election</b><span>${done ? (done.stars ? "You won it with " + plural(done.stars, "star") + ". New one tomorrow" : "You lost this one. New one tomorrow") : "Everyone gets the same map today"}</span></div></button>
      <button type="button" class="card" id="hunt"><div class="who">${nell()}</div><div><b>Switch sides</b><span>${save.cases ? `Investigate a rigged election. You solved ${save.solved} of ${save.cases}` : "Work for Nell and catch somebody else cheating"}</span></div></button></div>
    <p class="foot"><button type="button" class="plain" id="mute">Sound: ${save.sound ? "on" : "off"}</button><span>All people, countries and ducks are made up.</span></p>`;
  const on = (id, f) => { const b = $(id); if (b) b.onclick = f; };
  on("play", () => campaign(IDS.filter(unlocked).find(x => !got(x)) || IDS[0], save.level)); on("resume", () => resume(c)); on("how", howto);
  on("daily", () => campaign(...todays(), today())); on("hunt", newcase);
  on("mute", () => { save.sound = !save.sound; keep(); $("mute").textContent = "Sound: " + (save.sound ? "on" : "off"); sound("tap"); });
  app.querySelectorAll("[data-level]").forEach(b => { b.onclick = () => { save.level = b.dataset.level; keep(); const y = scrollY; menu(); scrollTo(0, y); }; });
  app.querySelectorAll("[data-land]").forEach(b => { b.onclick = () => campaign(b.dataset.land, save.level); });
}

// a tiny map for each country's button
function mini(id) {
  const n = IDS.indexOf(id) + 3, m = shape(n * 41, false), r = dice(n);
  return `<svg viewBox="0 0 ${m.box[0]} ${m.box[1]}" aria-hidden="true">${m.cells([]).map(d => `<path d="${d}" style="fill:${shade(0.5 + (r() - 0.5) * 0.24)}"/>`).join("")}</svg>`;
}

function resume(state) {
  begin(state, save.current.daily);
  report("Grist campaign returns from a short nap");
  drawgame();
  if (s.dilemma) { paper = { week: s.week - 1, main: "Grist campaign returns from a short nap", small: [], visits: "Lind did not nap" }; frontpage(false); }
}

function howto() {
  show(`<div class="how"><h2>How to play</h2>
    <div class="step"><div class="who">${grist("smug")}</div><p><b>Get Grist elected.</b> You have seven weeks and two moves a week. Tap a district to spend them. Every country counts votes in its own way.</p></div>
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

let resized = narrow();
addEventListener("resize", () => { if (narrow() === resized) return; resized = narrow(); if (app.classList.contains("case")) drawcase(); else if (app.classList.contains("game")) drawgame(); });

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
