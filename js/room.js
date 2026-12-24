// The back room: the home screen, drawn in code. Everything with class "hot" can be pressed.

const INK = "#1f1d1a", WHITE = "#fffefa";
const SLAB = 'font-family="Alfa Slab One, Rockwell, serif"', ZILLA = 'font-family="Zilla Slab, Rockwell, serif" font-weight="700"', SANS = 'font-family="Barlow, Segoe UI, sans-serif" font-weight="600"', MID = 'text-anchor="middle"';

// ---------- the man you play ----------

const KALOMOOD = {
  smug: ["M40 55q7-3 13 1M67 54q7-5 13-2", '<path d="M50 83q12 3 21-5"/>'],
  win: ["M39 53q7-5 14 0M67 53q7-5 14 0", '<path d="M48 80h25q-2 11-12 11t-13-11z" fill="#fff"/>'],
  worry: ["M40 56l13-4M80 56l-13-4", '<path d="M50 85q5-5 10-1t11-1"/>']
};
function kalo(mood = "smug") {
  const [brows, mouth] = KALOMOOD[mood];
  return `<svg viewBox="0 0 120 120" class="face" aria-hidden="true">
    <path d="M8 120q3-22 32-27h40q29 5 32 27z" fill="#4b5347"/><path d="M60 100l-14 20h28z" fill="#5b6457"/><path d="M38 88q22 15 44 0l4 12q-26 16-52 0z" fill="#b3261e"/><path d="M68 104h14l3 16H70z" fill="#9c1f18"/><path d="M73 112h9M74 116h9" stroke="#e2a829" stroke-width="2"/>
    <path d="M34 60q-7-2-6 6t8 7zM86 60q7-2 6 6t-8 7z" fill="#cf9a72"/><path d="M36 40h48q4 28-2 39-8 13-22 13T38 79q-6-11-2-33z" fill="#dda983"/><path d="M34 48q-2 13 3 20l4-18zM86 48q2 13-3 20l-4-18z" fill="#3a2a20"/>
    <path d="M29 47q-5-19 12-26 20-7 40 0 16 7 11 24-32-8-63 2z" fill="#8a6844"/><path d="M46 20q-9 9-9 22M75 20q8 8 9 20M60 18v22" stroke="#765638" stroke-width="2.500" fill="none"/><path d="M53 18q7-5 15 0z" fill="#765638"/><path d="M26 49q14-15 40-13 22 1 29 11-32-6-69 2z" fill="#6b4d31"/>
    <ellipse cx="47" cy="63" rx="5" ry="5.500" fill="#fff"/><ellipse cx="73" cy="63" rx="5" ry="5.500" fill="#fff"/><circle cx="48.500" cy="63.500" r="2.700" fill="${INK}"/><circle cx="74.500" cy="63.500" r="2.700" fill="${INK}"/>
    <path d="${brows}" stroke="#3a2a20" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M60 62q-7 10-5 13 5 3 11 0 2-3-6-13z" fill="#c78a62"/>
    <g stroke="#7a3b26" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round" fill="none">${mouth}</g></svg>`;
}

// ---------- small drawing helpers ----------

const put = (svg, x, y, w) => svg.replace("<svg ", `<svg x="${x}" y="${y}" width="${w}" height="${w}" `);
const word = (x, y, size, t, o = "") => `<text x="${x}" y="${y}" font-size="${size}" ${o}>${t}</text>`;
const COLOUR = { brovenia: "#e2a829", pellaria: "#cf5f43", voltania: "#3f9087", scholia: "#8d5274", obligia: "#7f9440" };
const SHORTLAW = { brovenia: "Win 7 of 12 districts", pellaria: "Win the most votes", voltania: "Win on points", scholia: "Graduates count 3 times", obligia: "Everybody must vote" };

// something you can press. The tag is how you know
const hot = (id, x, y, turn, label, inner, extra = "") => `<g transform="translate(${x} ${y}) rotate(${turn})"><g class="hot ${extra}" ${id} role="button" tabindex="0" aria-label="${label}">${inner}</g></g>`;
const tag = (x, y, t, size = 16) => { const w = t.length * size * 0.56 + size * 2.3; return `<g class="tag" transform="translate(${x} ${y})"><rect width="${w}" height="${size * 1.9}" rx="${size * 0.95}" fill="#ffd34d" stroke="${INK}" stroke-width="2.500"/>${word(size * 0.8, size * 1.3, size, t, SANS)}<path d="M${w - size * 1.15} ${size * 0.55}l${size * 0.55} ${size * 0.4}-${size * 0.55} ${size * 0.4}z" fill="${INK}"/></g>`; };
const button = (id, x, y, w, h, size, t, on = true) => hot(id, x, y, 0, t, `<rect width="${w}" height="${h}" rx="9" fill="${on ? "#ffd34d" : "#6d4526"}" stroke="${INK}" stroke-width="3"/>${word(w / 2, h / 2 + size * 0.35, size, t, `${SANS} ${MID} fill="${on ? INK : "#f6e7cf"}"`)}`);

// landmarks, each about 150 wide and 110 tall, standing on y = 0
const MARK = {
  brovenia: `<g stroke="${INK}" stroke-width="3" stroke-linejoin="round"><path d="M-70 0v-38l24-20 24 20V0z" fill="${WHITE}"/><path d="M-76-36l30-27 30 27" fill="none" stroke-width="7"/><path d="M22 0v-46l22-18 22 18V0z" fill="#f3d9a4"/><path d="M16-44l28-25 28 25" fill="none" stroke-width="7"/><path d="M-18 0v-84h38V0z" fill="#b3261e"/><path d="M-24-84L1-114l25 30z" fill="${INK}"/><circle cx="1" cy="-62" r="13" fill="${WHITE}"/><path d="M1-70v8h6" fill="none"/><path d="M-7 0v-22a8 8 0 0 1 16 0V0z" fill="${INK}"/><path d="M-52 0v-16h12V0M38 0v-18h12V0" fill="${INK}"/></g><g stroke="${INK}" stroke-width="2.500"><path d="M80-4q-2-14 14-14 4-14 14-10 6 3 3 10l8 3-9 2q-2 11-16 11-12 0-14-2z" fill="${WHITE}"/><circle cx="106" cy="-23" r="1.500" fill="${INK}"/></g>`,
  pellaria: `<g stroke="${INK}" stroke-width="3" stroke-linejoin="round"><path d="M-92 0v-14H98V0H84a16 14 0 0 0-32 0H30a16 14 0 0 0-32 0h-22a16 14 0 0 0-32 0z" fill="#e8d5b0"/><path d="M-84-20v-30h46v30zM-32-20v-30h46v30z" fill="${WHITE}"/><path d="M-76-42h10v10h-10zM-60-42h10v10h-10zM-24-42h10v10h-10zM-8-42h10v10H-8z" fill="${INK}"/><path d="M20-20v-44h26v14h40q8 10 4 30z" fill="#2f857c"/><path d="M70-50v-18h11v18z" fill="${INK}"/><path d="M26-58h14v14H26z" fill="#f3d9a4"/><circle cx="-72" cy="-17" r="6"/><circle cx="-50" cy="-17" r="6"/><circle cx="-20" cy="-17" r="6"/><circle cx="2" cy="-17" r="6"/><circle cx="34" cy="-18" r="7"/><circle cx="54" cy="-18" r="7"/><circle cx="74" cy="-18" r="7"/></g><g fill="${WHITE}" stroke="${INK}" stroke-width="2.500"><circle cx="70" cy="-80" r="8"/><circle cx="56" cy="-92" r="11"/><circle cx="36" cy="-100" r="13"/></g>`,
  voltania: `<g stroke="${INK}" stroke-width="3.500" fill="none" stroke-linejoin="round"><path d="M-72 0l18-88L-36 0M-68-20h28M-64-40h20M-68-20l24-20M-40-20l-24-20M-78-68h48M-74-54h40"/><path d="M40 0l18-88L76 0M44-20h28M48-40h20M44-20l24-20M72-20L48-40M34-68h48M38-54h40"/><path d="M-30-68Q2-46 34-68M-34-54Q2-32 38-54"/></g><g stroke="${INK}" stroke-width="3" stroke-linejoin="round"><path d="M-9-28h20v8l-5 6H-4l-5-6z" fill="#8c8c84"/><path d="M-9-28q-16-14-12-32a22 22 0 0 1 44 0q4 18-12 32z" fill="#ffd95a"/><path d="M-6-52l7 8 7-8M1-44v16" fill="none" stroke-width="2.500"/><path d="M1-96v-10M-28-84l-8-8M30-84l8-8" stroke-width="4"/></g>`,
  scholia: `<g stroke="${INK}" stroke-width="3" stroke-linejoin="round"><path d="M-66 0v-10H66V0z" fill="${WHITE}"/><path d="M-56-10v-40H56v40z" fill="#f3d9a4"/><path d="M-48-10v-40h9v40zM-26-10v-40h9v40zM17-10v-40h9v40zM39-10v-40h9v40z" fill="${WHITE}"/><path d="M-9-10v-26a9 9 0 0 1 18 0v26z" fill="${INK}"/><path d="M-66-50L0-74l66 24z" fill="${WHITE}"/><path d="M-24-66q2-28 24-28t24 28L0-74z" fill="#2f857c"/><path d="M-34-104L0-118l34 14L0-90z" fill="${INK}"/><path d="M30-104v18" fill="none"/><circle cx="30" cy="-83" r="4" fill="#e2a829"/></g>`,
  obligia: `<g stroke="${INK}" stroke-width="3" stroke-linejoin="round"><path d="M10 0v-56h72V0z" fill="${WHITE}"/><path d="M4-56h84v-12H4z" fill="#b3261e"/><path d="M30-62h32" stroke-width="5"/><path d="M34-64v-26h24v26z" fill="${WHITE}"/><path d="M40-84l12 12M52-84l-12 12" stroke="#b3261e" stroke-width="3.500"/><path d="M28-28l12 13 24-26" fill="none" stroke-width="6"/>${[[-14, "#2f857c", "#efbb93"], [-38, "#e2a829", "#9c6847"], [-62, "#8d5274", "#f3c5a0"], [-86, "#4a3323", "#b97f5a"]].map(([x, c, f]) => `<path d="M${x - 10} 0v-26q0-10 10-10t10 10V0z" fill="${c}"/><circle cx="${x}" cy="-46" r="9" fill="${f}"/>`).join("")}</g>`
};
const padlock = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-9-2v-8a9 9 0 0 1 18 0v8" fill="none" stroke="${INK}" stroke-width="5"/><rect x="-15" y="-3" width="30" height="24" rx="4" fill="${INK}"/><circle cy="8" r="3.500" fill="${WHITE}"/></g>`;

// ---------- the things in the room ----------

// a photo of a country, pinned to the board
function photo(id, x, y, turn, k, big, here) {
  const open = unlocked(id), n = save.stars[id + "." + save.level] || 0, name = COUNTRIES[id].name;
  const inner = `<g transform="scale(${k})"><rect x="-103" y="-90" width="218" height="190" fill="#000" opacity=".22"/><rect x="-109" y="-96" width="218" height="190" fill="${WHITE}"/>
    <g ${open ? "" : 'opacity=".45"'}><rect x="-99" y="-86" width="198" height="114" fill="${open ? COLOUR[id] : "#a5a196"}"/><g transform="translate(${open ? 6 : -4} 20) scale(.8)">${MARK[id]}</g></g>
    ${word(-98, big ? 56 : 52, big ? 27 : 23, name, ZILLA)}${word(-98, big ? 80 : 74, big ? 18.5 : 16, SHORTLAW[id], `${SANS} fill="#5d6059"`)}
    ${open ? `<text x="99" y="${big ? 55 : 51}" font-size="${big ? 23 : 20}" text-anchor="end" fill="#c48a00">${"★".repeat(n)}<tspan fill="#d5d5cb">${"★".repeat(3 - n)}</tspan></text>` : padlock(82, big ? 42 : 40, 0.8)}
    ${open ? tag(-94, -81, "Play", big ? 20 : 16) : ""}</g>`;
  return hot(`data-land="${id}"`, x, y, turn, open ? `Play ${name}. ${COUNTRY[id].law}. ${n} of 3 stars` : `${name}, locked`, inner, (open ? "" : "shut") + (here ? " here" : "")) + `<circle cx="${x}" cy="${y - 88 * k}" r="${9 * k}" fill="#b3261e" stroke="${INK}" stroke-width="2.500" pointer-events="none"/>`;
}
const string = pts => `<path d="M${pts.map(p => p.join(" ")).join("L")}" fill="none" stroke="#b3261e" stroke-width="3.500"/>`;
const board = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#7a4d29"/><rect x="${x + 14}" y="${y + 14}" width="${w - 28}" height="${h - 28}" fill="#cf9f64"/>${Array.from({ length: 110 }, (_, i) => `<circle cx="${x + 22 + ((i * 97) % (w - 44))}" cy="${y + 22 + ((i * 61) % (h - 44))}" r="2.300" fill="#b98548"/>`).join("")}`;
const sign = (x, y, k) => `<g transform="translate(${x} ${y}) rotate(-3) scale(${k})"><path d="M-200-68l-14 22 14 24-14 22 14 24-14 22 14 22H200l14-22-14-24 14-22-14-24 14-22-14-22z" fill="#e2a829"/>${word(0, 42, 98, "Rigged", `${SLAB} ${MID}`)}</g>`;
const lamp = x => `<path d="M${x}-600V24" stroke="${INK}" stroke-width="6"/><path d="M${x - 58} 60q10-38 58-38t58 38z" fill="${INK}"/><ellipse cx="${x}" cy="61" rx="25" ry="8" fill="#ffd95a"/>`;
const poster = (x, y, w, turn) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${w / 130})"><rect x="4" y="5" width="130" height="182" fill="#000" opacity=".25"/><rect width="130" height="182" fill="#e2a829"/><rect y="130" width="130" height="52" fill="${INK}"/>${put(grist("win"), 4, 10, 122)}${word(65, 153, 20, "Vote Grist", `${SLAB} ${MID} fill="${WHITE}"`)}${word(65, 172, 13, "He asked nicely", `${SANS} ${MID} fill="#e2a829"`)}</g>`;
const cash = (x, y) => `<g transform="translate(${x} ${y})" stroke="${INK}" stroke-width="2.500">${[0, 1, 2, 3].map(i => `<rect x="${(i % 2) * 4}" y="${-i * 13}" width="82" height="13" fill="#a8bd7a"/>`).join("")}<rect x="32" y="-39" width="18" height="52" fill="${WHITE}"/></g>`;
// a bribe, wrapped
const gift = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><g stroke="${INK}" stroke-width="3" stroke-linejoin="round">${[14, 52].map(a => `<path d="M${a} -40v-26q-5-3-3-9 3-7 11-7h12q8 0 11 7 2 6-3 9v26z" fill="#e8b765"/><path d="M${a + 7} -44v-24h14v24" fill="#f6dba6" stroke="none"/>`).join("")}<path d="M0 0v-32q0-16 16-16h70q16 0 16 16V0z" fill="#d6dad3"/><path d="M102-30h11v11h-11M12 0v6h14V0M76 0v6h14V0" fill="${INK}"/><path d="M42-48h16V0H42z" fill="#b3261e"/><path d="M50-24q-26-12-25 2 1 12 25-2zM50-24q26-12 25 2-1 12-25-2z" fill="#d8453a"/></g><g transform="rotate(4 60 24)"><rect x="-10" y="11" width="136" height="29" rx="4" fill="${WHITE}" stroke="${INK}" stroke-width="2"/>${word(58, 31, 15, "For a loyal voter", `${ZILLA} ${MID}`)}</g></g>`;
const radio = (x, y, k = 1) => hot('id="mute"', x, y, 0, save.sound ? "Sound is on" : "Sound is off", `<g transform="scale(${k})"><g stroke="${INK}" stroke-width="3"><path d="M82-60l22-34" fill="none"/><rect y="-60" width="110" height="60" rx="8" fill="#a8471f"/><circle cx="30" cy="-30" r="19" fill="#e8c78c"/><path d="M18-34h24M18-26h24" stroke-width="2"/><rect x="60" y="-48" width="40" height="15" fill="${save.sound ? "#ffd95a" : "#6b645a"}"/></g>${word(80, -13, 13, save.sound ? "On" : "Off", `${SANS} ${MID} fill="${WHITE}"`)}${word(55, 21, 16, save.sound ? "Sound on" : "Sound off", `${SANS} ${MID} fill="#f6e7cf"`)}</g>`);
const note = (x, y, turn, k = 1) => hot('id="how"', x, y, turn, "How to play", `<g transform="scale(${k})"><rect x="4" y="5" width="100" height="92" fill="#000" opacity=".22"/><rect width="100" height="92" fill="#ffe27a"/>${word(50, 36, 21, "How to", `${ZILLA} ${MID}`)}${word(50, 58, 21, "play", `${ZILLA} ${MID}`)}<path d="M22 72q28 8 54-2" stroke="${INK}" stroke-width="2.500" fill="none"/></g>`);

function lantern(x, y, turn, k) {
  const done = save.daily[today()], line = done ? (done.stars ? `You won today: ${"★".repeat(done.stars)}` : "You lost today's.") : "A new map every day.";
  return hot('id="daily"', x, y, turn, "Daily challenge. A new map every day, the same for everyone", `<g transform="scale(${k})"><rect x="5" y="6" width="218" height="186" fill="#000" opacity=".25"/><rect width="218" height="186" fill="${WHITE}"/>${word(109, 29, 21, "The Daily Lantern", `${SLAB} ${MID}`)}<path d="M12 39h194" stroke="${INK}" stroke-width="2"/>${word(14, 69, 25, "Daily challenge", ZILLA)}${word(14, 94, 17, line, SANS)}${word(14, 115, 17, done ? "New one tomorrow." : "Beat your friends.", SANS)}${tag(12, 136, done ? "Try it again" : "Play today's", 17)}</g>`);
}
function folder(x, y, turn, k) {
  return hot('id="hunt"', x, y, turn, "Work for Nell. Investigate a rigged election", `<g transform="scale(${k})"><path d="M6 6h84l12 16h116v172H6z" fill="#000" opacity=".25"/><path d="M0 0h84l12 16h116v172H0z" fill="#d9b06a"/><rect x="14" y="32" width="78" height="82" fill="${WHITE}" transform="rotate(-4 50 74)"/>${put(nell(), 19, 38, 68)}${word(102, 56, 23, "Work for", ZILLA)}${word(102, 81, 23, "Nell", ZILLA)}${word(102, 104, 14.5, save.cases ? `Solved ${save.solved} of ${save.cases}` : "Switch sides", `${SANS} fill="#6b4a1c"`)}${word(14, 135, 16.5, "Catch another cheat", SANS)}${tag(12, 146, "Investigate", 17)}</g>`);
}
const bubble = (x, y, w, h, tail, size) => `<path d="M${x + 12} ${y}h${w - 24}q12 0 12 12v${h - 24}q0 12-12 12h-${w - 24}q-12 0-12-12v-${h - 24}q0-12 12-12z" fill="${WHITE}" stroke="${INK}" stroke-width="3"/><path d="${tail}" fill="${WHITE}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><foreignObject x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 10}"><div class="speech" style="font-size:${size}px"><p id="speech" aria-live="polite"></p></div></foreignObject>`;
const levels = (x, y, w, h, size) => GRADES.map((g, i) => button(`data-level="${g}" aria-pressed="${g === save.level}"`, x + (i * (w + 8)) / 3, y, (w - 16) / 3, h, size, LEVELNAME[g], g === save.level)).join("");

// ---------- the room itself, wide and tall ----------

function room(tall, main, here) {
  const stripes = (h) => Array.from({ length: 80 }, (_, i) => `<path d="M${-1300 + i * 50} -600v${h + 600}" stroke="#516048" stroke-width="16"/>`).join("");
  const desk = y => `<rect x="-1400" y="${y}" width="4200" height="3000" fill="#8a5a33"/><rect x="-1400" y="${y}" width="4200" height="14" fill="#a9713f"/>`;
  if (!tall) {
    const at = { brovenia: [682, 144, -4], pellaria: [910, 138, 2], voltania: [1136, 148, -2], scholia: [796, 348, 3], obligia: [1026, 352, -3] }, k = 0.95;
    return `<svg class="room" viewBox="0 0 1300 760" fill="${INK}">${stripes(592)}<path d="M200 60L-160 600H820L262 60z" fill="#ffe9a0" opacity=".17"/>
      ${board(560, 30, 700, 436)}${string(["brovenia", "pellaria", "voltania", "obligia", "scholia"].map(c => [at[c][0], at[c][1] - 84]))}${IDS.map(c => photo(c, ...at[c], k, false, c === here)).join("")}
      ${lamp(231)}${sign(222, 152, 0.92)}${poster(412, 236, 128, 4)}${put(kalo("smug"), 14, 246, 368)}${desk(592)}
      ${bubble(408, 486, 424, 88, "M410 506L372 494L410 528", 18)}
      ${button(main[0], 44, 624, 340, 66, 25, main[1])}${levels(44, 704, 340, 38, 17)}
      ${cash(424, 652)}${gift(536, 676)}${radio(676, 664, 0.92)}${note(772, 646, 5, 0.86)}${lantern(866, 558, -4, 0.92)}${folder(1090, 546, 4, 0.92)}</svg>`;
  }
  const at = { brovenia: [104, 700, -3], pellaria: [286, 706, 3], voltania: [104, 868, 2], scholia: [286, 876, -3], obligia: [195, 1040, -1] };
  return `<svg class="room" viewBox="0 0 390 1450" fill="${INK}">${stripes(440)}<path d="M170 60L-60 440H450L220 60z" fill="#ffe9a0" opacity=".17"/>
    ${lamp(195)}${sign(195, 112, 0.74)}${bubble(16, 178, 358, 76, "M116 252L128 274L150 252", 16.5)}${poster(270, 278, 98, 4)}${put(kalo("smug"), 14, 256, 212)}${desk(440)}
    ${button(main[0], 20, 464, 350, 62, 24, main[1])}${levels(20, 538, 350, 40, 17)}
    ${board(8, 594, 374, 540)}${string(["brovenia", "pellaria", "scholia", "voltania", "obligia"].map(c => [at[c][0], at[c][1] - 70]))}${IDS.map(c => photo(c, ...at[c], 0.8, true, c === here)).join("")}
    ${lantern(12, 1158, -3, 0.82)}${folder(204, 1150, 3, 0.82)}${radio(24, 1396, 0.84)}${note(150, 1344, -3, 0.72)}${gift(256, 1398, 0.88)}</svg>`;
}
