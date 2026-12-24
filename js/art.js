// The three people and the map, all drawn in code.

// ---------- faces, on a 120 by 120 square ----------

const MOUTH = {
  smug: '<path d="M50 84q12 7 22-3" />', win: '<path d="M46 81h28q-3 13-14 13t-14-13z" fill="#fff"/>',
  worry: '<path d="M49 88q5-6 11-1t11-1" />', lose: '<path d="M48 91q12-11 24 0" />'
};
const BROWS = { smug: "M38 48l14 2M82 45l-14 5", win: "M37 46q7-5 14 0M69 46q7-5 14 0", worry: "M38 50l14-6M82 50l-14-6", lose: "M38 51l14-7M82 51l-14-7" };

function grist(mood = "smug") {
  return `<svg viewBox="0 0 120 120" class="face" aria-hidden="true">
    <path d="M2 120q4-24 34-27h48q30 3 34 27z" fill="#6b4a2b"/><path d="M45 92h30l-15 26z" fill="#fff"/><path d="M55 97h10l4 23H51z" fill="#b3261e"/>
    <circle cx="97" cy="108" r="8" fill="#e0a41c" stroke="#1f1d1a" stroke-width="2"/>
    <path d="M42 82h36v14q-18 11-36 0z" fill="#d99f76"/>
    <path d="M24 60q-7-2-7 7t9 8zM96 60q7-2 7 7t-9 8z" fill="#e6ae86"/>
    <path d="M25 42q2-22 35-22t35 22q3 24-2 38-7 19-33 19T27 80q-5-14-2-38z" fill="#efbb93"/>
    <path d="M27 38q2-9 8-12 5 5 11 1 6 4 13 0 7 4 14 0 6 4 12 0 6 4 8 11-10-6-33-6T27 38z" fill="#4a3323"/><path d="M58 20q3-9 10-8-3 3-3 8z" fill="#4a3323"/>
    <ellipse cx="45" cy="57" rx="5" ry="5.500" fill="#fff"/><ellipse cx="75" cy="57" rx="5" ry="5.500" fill="#fff"/><circle cx="46" cy="58" r="2.700" fill="#1f1d1a"/><circle cx="74" cy="58" r="2.700" fill="#1f1d1a"/>
    <path d="${BROWS[mood]}" stroke="#4a3323" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M60 57q-9 13-5 16 5 3 11 0 3-4-6-16z" fill="#e09a72"/>
    <g stroke="#7a3b26" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round" fill="none">${MOUTH[mood]}</g>
    <path d="M60 74q-8-4-17 1-5 4-10 1 4 9 14 7 9-1 13-5 4 4 13 5 10 2 14-7-5 3-10-1-9-5-17-1z" fill="#4a3323"/>
    ${mood === "worry" || mood === "lose" ? '<path d="M96 36q6 8 0 11-6-3 0-11z" fill="#7fb8cf"/>' : ""}</svg>`;
}

function lind() {
  return `<svg viewBox="0 0 120 120" class="face" aria-hidden="true">
    <path d="M30 50q-6-36 30-36t30 36q5 26-3 40H33q-8-14-3-40z" fill="#2c2320"/>
    <path d="M10 120q3-22 30-26h40q27 4 30 26z" fill="#2f857c"/><path d="M46 92h28l-14 20z" fill="#fff"/>
    <path d="M50 78h20v16q-10 9-20 0z" fill="#9c6847"/><path d="M36 46q2-18 24-18t24 18q2 22-5 32-7 11-19 11T41 78q-7-10-5-32z" fill="#b97f5a"/>
    <path d="M34 50q4-22 30-24 18 2 22 24-14-3-22-14-10 13-30 14z" fill="#2c2320"/>
    <g fill="none" stroke="#1f1d1a" stroke-width="2.500"><circle cx="49" cy="58" r="8.500" fill="#fff" fill-opacity=".35"/><circle cx="72" cy="58" r="8.500" fill="#fff" fill-opacity=".35"/><path d="M57.500 57q3-2 6 0"/></g>
    <circle cx="49" cy="58" r="2.700" fill="#1f1d1a"/><circle cx="72" cy="58" r="2.700" fill="#1f1d1a"/>
    <path d="M51 74q9 8 19 0" stroke="#5e2d1d" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`;
}

function nell() {
  return `<svg viewBox="0 0 120 120" class="face" aria-hidden="true">
    <circle cx="32" cy="66" r="15" fill="#a8471f"/><circle cx="88" cy="66" r="15" fill="#a8471f"/><circle cx="36" cy="82" r="11" fill="#a8471f"/><circle cx="84" cy="82" r="11" fill="#a8471f"/>
    <path d="M12 120q4-22 30-26h36q26 4 30 26z" fill="#c9b48a"/><path d="M42 94l18 14 18-14 6 6-24 20-24-20z" fill="#a8946b"/>
    <path d="M50 82h20v14q-10 8-20 0z" fill="#e3a983"/><path d="M36 52h48q2 20-5 28-7 9-19 9t-19-9q-7-8-5-28z" fill="#f3c5a0"/>
    <path d="M16 50q44-13 88 0-2 7-12 6-32-8-64 0-10 1-12-6z" fill="#4b5347"/><path d="M32 47q0-29 28-29t28 29q-28-7-56 0z" fill="#5b6457"/><path d="M32 44q28-7 56 0v6q-28-7-56 0z" fill="#1f1d1a"/>
    <rect x="73" y="26" width="17" height="20" rx="1.500" fill="#fff" stroke="#1f1d1a" stroke-width="1.500" transform="rotate(14 80 36)"/><path d="M77 33l9 2M76 38l9 2" stroke="#1f1d1a" stroke-width="2"/>
    <circle cx="49" cy="65" r="3" fill="#1f1d1a"/><circle cx="71" cy="65" r="3" fill="#1f1d1a"/><path d="M43 59q6-3 11 0M66 56q6-4 12 0" stroke="#8a3a19" stroke-width="2.700" stroke-linecap="round" fill="none"/>
    <path d="M53 79q8 4 15-3" stroke="#8a3a19" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`;
}

// small signs for the kind of district
const SIGN = {
  city: '<path d="M-14 9V-4h8v13zM-4 9v-22h9V9zM7 9V-7h8V9z"/>',
  town: '<path d="M-13 9V-2l13-11L13-2V9z"/>',
  farm: '<path d="M-14 9V1l8-6 8 6v8zM6 9v-15a4 4 0 0 1 8 0V9z"/>'
};

// ---------- the map ----------

// Every country has its own shape, made from its seed: a 4 by 3 grid with bent borders.
// tall turns it on its side for phones; neighbours stay neighbours.
function shape(seed, tall) {
  const r = dice(seed * 13 + 5), W = 206, H = 200, M = 48;
  const corner = [];
  for (let y = 0; y <= 3; y++) for (let x = 0; x <= 4; x++) corner.push([M + x * W + (r() - 0.5) * 52, M + y * H + (r() - 0.5) * 48]);
  const at = (x, y) => y * 5 + x, edges = {};
  // a wobbly line between two corners, the same from both sides
  const bend = (a, b, coast) => {
    let pts = [corner[a], corner[b]], size = coast ? 0.17 : 0.1;
    for (let k = 0; k < 4; k++) {
      const out = [pts[0]];
      for (let i = 1; i < pts.length; i++) {
        const [p, q] = [pts[i - 1], pts[i]], dx = q[0] - p[0], dy = q[1] - p[1], o = (r() - 0.5) * 2 * size;
        out.push([(p[0] + q[0]) / 2 - dy * o, (p[1] + q[1]) / 2 + dx * o], q);
      }
      pts = out;
    }
    return pts;
  };
  for (let y = 0; y <= 3; y++) for (let x = 0; x < 4; x++) edges[at(x, y) + "-" + at(x + 1, y)] = bend(at(x, y), at(x + 1, y), y === 0 || y === 3);
  for (let y = 0; y < 3; y++) for (let x = 0; x <= 4; x++) edges[at(x, y) + "-" + at(x, y + 1)] = bend(at(x, y), at(x, y + 1), x === 0 || x === 4);
  const middle = i => { const x = i % 4, y = i >> 2; return [at(x, y), at(x + 1, y), at(x, y + 1), at(x + 1, y + 1)].map(k => corner[k]).reduce((a, c) => [a[0] + c[0] / 4, a[1] + c[1] / 4], [0, 0]); };
  const turn = p => (tall ? [p[1], p[0]] : p);

  return {
    box: tall ? [3 * H + 2 * M, 4 * W + 2 * M] : [4 * W + 2 * M, 3 * H + 2 * M],
    middle: i => turn(middle(i)),
    // outlines, with redrawn borders reaching greedily into the neighbour
    cells(borders) {
      const moved = {};
      for (const [p, q] of borders) {
        const [a, b] = p < q ? [p, q] : [q, p], x = b % 4, y = b >> 2;
        const key = b - a === 1 ? at(x, y) + "-" + at(x, y + 1) : at(x, y) + "-" + at(x + 1, y);
        const e = edges[key], from = middle(p), to = middle(q), dx = (to[0] - from[0]) * 0.24, dy = (to[1] - from[1]) * 0.24, n = e.length - 1;
        moved[key] = e.map((pt, i) => { const t = i / n, k = t > 0.2 && t < 0.8 ? [1, 0.45, 1.15, 0.5][Math.floor((t - 0.2) / 0.15) % 4] : 0; return [pt[0] + dx * k, pt[1] + dy * k]; });
      }
      const line = (a, b) => { const k = a < b ? a + "-" + b : b + "-" + a, e = moved[k] || edges[k]; return a < b ? e : e.slice().reverse(); };
      return Array.from({ length: 12 }, (_, i) => {
        const x = i % 4, y = i >> 2, [a, b, c, d] = [at(x, y), at(x + 1, y), at(x + 1, y + 1), at(x, y + 1)];
        return "M" + [...line(a, b), ...line(b, c).slice(1), ...line(c, d).slice(1), ...line(d, a).slice(1)].map(p => turn(p).map(v => v.toFixed(1)).join(" ")).join("L") + "z";
      });
    }
  };
}
