// Pieces shared by every screen: saving, sound, the map, and the small helpers.

const $ = id => document.getElementById(id);
const app = $("app");
const pc = x => (x * 100).toFixed(Math.abs(x - 0.5) < 0.01 ? 1 : 0) + "%";   // close calls get a decimal
const signed = n => (n > 0 ? "+" + n : n < 0 ? "−" + -n : "0");
const narrow = () => matchMedia("(max-width: 820px)").matches;   // the same question the style sheet asks
const plural = (n, word) => n + " " + word + (n === 1 ? "" : "s");

// ---------- saving ----------

const BLANK = { level: "normal", stars: {}, tries: {}, current: null, daily: {}, rumours: {}, poked: {}, ends: {}, cases: 0, solved: 0, sound: true, seen: {} };
// whatever is in there, only take what looks right. A damaged save must never stop the game from opening
const save = (() => {
  let old; try { old = JSON.parse(localStorage.getItem("rigged")); } catch {}
  const out = structuredClone(BLANK), plain = x => x && typeof x === "object" && !Array.isArray(x);
  if (!plain(old)) return out;
  for (const k in BLANK) if (k === "current" ? plain(old[k]) && typeof old[k].code === "string" : plain(BLANK[k]) ? plain(old[k]) : typeof old[k] === typeof BLANK[k]) out[k] = old[k];
  if (!GRADES.includes(out.level)) out.level = BLANK.level;
  for (const k in out.stars) out.stars[k] = Math.min(3, Math.max(0, Math.round(+out.stars[k]) || 0));
  for (const k of ["cases", "solved"]) out[k] = Math.max(0, Math.round(out[k]) || 0);
  return out;
})();
const keep = () => { try { localStorage.setItem("rigged", JSON.stringify(save)); } catch {} };

// ---------- sound, made on the spot ----------

let audio;
function sound(kind) {
  if (!save.sound) return;
  try {
    audio ??= new AudioContext();
    const t = audio.currentTime, out = audio.createGain(); out.connect(audio.destination);
    const tone = (f, at, len, vol, type = "triangle", to = f) => {
      const o = audio.createOscillator(), g = audio.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t + at); o.frequency.exponentialRampToValueAtTime(to, t + at + len);
      g.gain.setValueAtTime(vol, t + at); g.gain.exponentialRampToValueAtTime(0.001, t + at + len);
      o.connect(g).connect(out); o.start(t + at); o.stop(t + at + len);
    };
    if (kind === "tap") tone(420, 0, 0.05, 0.05);
    if (kind === "money") { tone(900, 0, 0.07, 0.05); tone(1350, 0.06, 0.12, 0.05); }
    if (kind === "stamp") { tone(120, 0, 0.16, 0.35, "sine", 45); tone(70, 0.01, 0.1, 0.2, "square", 40); }
    if (kind === "bad") { tone(220, 0, 0.18, 0.08, "sawtooth", 150); tone(150, 0.14, 0.3, 0.08, "sawtooth", 90); }
    if (kind === "count") { tone(300, 0, 0.05, 0.06, "square"); tone(300, 0.07, 0.05, 0.06, "square"); }
    if (kind === "win") [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.25, 0.09));
    if (kind === "lose") [392, 349, 311, 233].forEach((f, i) => tone(f, i * 0.16, 0.3, 0.08));
  } catch {}
}

// every move redraws the page, so give the keyboard its place back
function keepfocus() {
  const a = document.activeElement, d = a && Object.keys(a.dataset || {})[0];
  const q = a?.id && a.id !== "sheet" ? "#" + a.id : d ? `[data-${d}="${a.dataset[d]}"]` : null;
  return () => { if (q) document.querySelector(q)?.focus({ preventScroll: true }); };
}

// ---------- pop-up sheet ----------

let closing = null;
// while a window is open, nothing behind it can be reached
function show(html, onclose) {
  $("sheet").innerHTML = html; $("sheet").classList.remove("fatal"); $("overlay").hidden = false; app.inert = true; closing = onclose || null;
  $("sheet").scrollTop = 0; $("sheet").focus({ preventScroll: true });
}
function hide() { $("overlay").hidden = true; app.inert = false; $("sheet").innerHTML = ""; }
$("overlay").onclick = e => { if (e.target === $("overlay") && closing) { hide(); closing(); } };
document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("overlay").hidden && closing) { hide(); closing(); } });

async function copytext(button, text) {
  try { await navigator.clipboard.writeText(text); button.textContent = "Copied"; } catch { prompt("Copy this:", text); }
}
const link = hash => location.href.split("#")[0] + "#" + hash;

// ---------- the map ----------

function shade(share) {
  const k = Math.min(1, Math.abs(share - 0.5) / 0.12);
  return `color-mix(in srgb, var(--${share > 0.5 ? "us" : "them"}) ${(38 + 62 * k).toFixed(0)}%, #fff)`;
}

const shapes = {};
// cells: for each district { share, text, wait, dots, mark, label }
function mapsvg(seed, borders, cells, chosen) {
  const tall = narrow(), s = (shapes[seed + "" + tall] ??= shape(seed, tall)), paths = s.cells(borders), big = tall ? 1.3 : 1;
  const land = paths.map((d, i) => `<g class="cell ${i === chosen ? "sel" : ""} ${cells[i].pop ? "pop" : ""}" data-i="${i}" tabindex="0" role="button" aria-label="${cells[i].label}"><path d="${d}" style="fill:${cells[i].wait ? "url(#wait)" : shade(cells[i].share)}"/></g>`);
  // names go on top of every district, so a greedy border never hides them
  const names = paths.map((d, i) => {
    const c = cells[i], [x, y] = s.middle(i), words = c.name.split(" "), two = tall && c.name.length > 9 && words.length > 1;
    const lines = two ? [words.slice(0, -1).join(" "), words[words.length - 1]] : [c.name];
    return `<g transform="translate(${x} ${y - 46 * big})" fill="currentColor" opacity=".75"><g transform="scale(${big})">${SIGN[c.kind]}</g></g>
      ${lines.map((l, k) => `<text class="nm" x="${x}" y="${y - 14 * big + k * 23}" font-size="${tall ? 23 : 19}">${l}</text>`).join("")}
      <text class="sh" x="${x}" y="${y + (two ? 38 : 20) * (tall ? 1.05 : 1)}" font-size="${tall ? 36 : 31}">${c.text}</text>
      <text class="ev" x="${x}" y="${y + (tall ? (two ? 62 : 46) : 42)}" font-size="${tall ? 22 : 19}">${c.dots || ""}</text>
      ${c.mark ? `<text class="mk" x="${x}" y="${y + (tall ? (two ? 62 : 46) : 42)}" font-size="${tall ? 20 : 16}">${c.mark}</text>` : ""}${(c.small || []).map((k, n) => `<g transform="translate(${x + (n ? 1 : -1) * 62} ${y + (tall ? 74 : 66)}) scale(${big})" style="--d:-${((i * 7 + n * 3) % 11) + (Date.now() / 1000) % 22}s">${SMALL[k]}</g>`).join("")}`;
  });
  // the chosen one last, so its outline is on top
  if (chosen != null) land.push(land.splice(chosen, 1)[0]);
  return `<svg class="map" viewBox="0 0 ${s.box[0]} ${s.box[1]}"><defs><pattern id="wait" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="#f1eee6"/><rect width="7" height="14" fill="#dfdacc"/></pattern></defs>${land.join("")}<g class="names" aria-hidden="true">${names.join("")}</g></svg>`;
}
function pinplace(seed, i) {
  const s = shapes[seed + "" + narrow()], [x, y] = s.middle(i);
  return [(100 * (x + (narrow() ? 58 : 66))) / s.box[0], (100 * (y - (narrow() ? 74 : 62))) / s.box[1]];
}
const dots = e => (e > 0 ? "●".repeat(Math.min(5, Math.ceil(e / 6))) : "");

// clicks and keys on the map
function onmap(root, act) {
  root.onclick = e => { const c = e.target.closest("[data-i]"); if (c) act(+c.dataset.i); };
  root.onkeydown = e => { const c = e.target.closest("[data-i]"); if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); act(+c.dataset.i); document.querySelector(`[data-i="${c.dataset.i}"]`)?.focus(); } };
}

// ---------- full screen ----------

const canfull = () => !!document.documentElement.requestFullscreen;
const fullbutton = (words = "") => (canfull() ? `<button type="button" class="full" id="full" aria-label="Full screen"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="${document.fullscreenElement ? "M8 2v6H2M12 2v6h6M8 18v-6H2M12 18v-6h6" : "M2 8V2h6M18 8V2h-6M2 12v6h6M18 12v6h-6"}" fill="none" stroke="currentColor" stroke-width="2.500"/></svg>${words}</button>` : "");
function fullwire() {
  const b = $("full"); if (!b) return;
  b.onclick = async () => { try { if (document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen(); } catch {} };
}
document.addEventListener("fullscreenchange", () => { const b = $("full"); if (!b) return; const words = b.textContent; b.outerHTML = fullbutton(words && (document.fullscreenElement ? "Leave full screen" : "Full screen")); fullwire(); });

// ---------- poking things ----------

const POKED = 9;
function poked(what) {
  const l = POKE[what], n = (save.poked[what] || 0); save.poked[what] = n + 1; keep();
  if (Object.keys(save.poked).length >= POKED) hear("poker");
  return l[n % l.length];
}

// ---------- double taps ----------

// the page redraws after every tap, so a second tap can land on something else. Ignore it
let tapped = 0;
document.addEventListener("click", e => {
  if (!e.isTrusted) return;
  const now = performance.now();
  if (now - tapped < (e.detail ? 260 : 70)) { e.stopPropagation(); e.preventDefault(); } else tapped = now;
}, true);
