// Plate XXV · Tree Rings · Day 25 Is this a map?
import { C, LINES, esc, text, textWidth, legendBox, wrap, frame, svg } from '../lib/plate.js';
import { gridLines, formatAddress, toMiles } from '../lib/grid.js';

// variant 'plate': the full 1080 x 1350 plate (export, download).
// variant 'map': the forest alone, with hover hooks, for the day page's left column.
// variant 'chart': entries a year for all stations, then the scars, station by station, grouped.
// variant 'inset': the Loop, closer (the page crops it to the box; data-north).
// Every 'L' station is a tree: one ring a year from 2001 at the center to 2025, January to September
// 2026 as the bark. In each direction (January at the top, clockwise) a ring is as wide as that month's
// entries, divided by the month's share of the year at all stations, so a ring bends only where its own
// station did something different. Months a station was closed, or nearly, are filled in ink: its scars.
// The notebook finds the scars and lays the trees out (pushed apart where they crowd); this file draws
// the rings. Coordinates are miles from State & Madison.

export const CHART_TITLE = 'Every ring, and every scar';
export const CHART_NOTE = 'Above, entries a year at all stations. Below, each station closed two months or more, one line each, ink while closed; grouped where closings came together';
export const INSET_TITLE = 'Inset · The Loop';
export const RING_2020 = 19; // the year index of 2020 (2001 = 0)

const W_COL = 300;
const SERIF_NOTE = "'Source Serif 4', 'Source Serif Pro', Georgia, serif";
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const monthName = (i) => `${MON[i % 12]} ${2001 + Math.floor(i / 12)}`;
export const millions = (v) => (v >= 1e9 ? `${(v / 1e9).toFixed(1)} billion` : v >= 1e7 ? `${Math.round(v / 1e6)} million` : `${(v / 1e6).toFixed(1)} million`);
export const stationsOf = (d) => d.stations.map((r, i) => ({ ...Object.fromEntries(d.stationCols.map((c, j) => [c, r[j]])), m: d.m[i], scars: d.scars[i] }));
// a scar as text: "Jun–Oct 2013", "Dec 2007 – Nov 2008"
export const span = ([a, b]) => {
  const ya = 2001 + Math.floor(a / 12), yb = 2001 + Math.floor(b / 12);
  return ya === yb ? `${MON[a % 12]}–${MON[b % 12]} ${ya}` : `${monthName(a)} – ${monthName(b)}`;
};
const lineText = (st) => (st.lines.length > 2 ? `${st.lines.length} lines` : st.lines.join(' & ') + (st.lines.length > 1 ? ' lines' : ' Line'));

// ---------- the tree: ring radii by year and month, in units of the tree's own scale ----------
export function treeRings(st, seas, nfull) {
  const N = st.m.length, NY = Math.ceil(N / 12);
  const closed = new Uint8Array(NY * 12);
  for (const [a, b] of st.scars) for (let i = a; i <= Math.min(b, N - 1); i++) closed[i] = 1;
  const born = (i) => i >= st.first && i <= st.last;
  const open = [];
  for (let i = 0; i < Math.min(nfull, N); i++) if (born(i) && !closed[i]) open.push(st.m[i] / seas[i % 12]);
  open.sort((a, b) => a - b);
  const med = open.length ? open[Math.floor(open.length / 2)] : 1;
  const B = [new Array(12).fill(0)];
  for (let k = 0; k < NY; k++) {
    const row = B[k].slice();
    for (let j = 0; j < 12; j++) {
      const i = k * 12 + j;
      if (i >= N || !born(i)) continue;
      row[j] += closed[i] ? med : st.m[i] / seas[j];
    }
    B.push(row);
  }
  const lastYear = Math.floor(st.last / 12); // a stump ends here
  const ref = Math.min(lastYear + 1, nfull / 12);
  const mean = B[ref].reduce((a, b) => a + b, 0) / 12 || 1;
  return { B: B.map((r) => r.map((v) => v / mean)), closed, firstYear: Math.floor(st.first / 12), lastYear, NY, stump: st.last < nfull - 1 };
}

// closed Catmull-Rom curve through the month centers, as cubic Béziers
const ang = (j) => ((j + 0.5) / 12) * 2 * Math.PI;
const pts = (rs, cx, cy, R) => rs.map((r, j) => [cx + r * R * Math.sin(ang(j)), cy - r * R * Math.cos(ang(j))]);
const f1 = (v) => +v.toFixed(2);
function ringD(P) {
  const n = P.length, at = (i) => P[(i + n) % n];
  let d = `M${f1(P[0][0])},${f1(P[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
    d += `C${f1(p1[0] + (p2[0] - p0[0]) / 6)},${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)},${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])},${f1(p2[1])}`;
  }
  return d + 'Z';
}
// a point on the curve: segment i (center i to center i+1), t in 0..1
function onCurve(P, i, t) {
  const n = P.length, at = (k) => P[((k % n) + n) % n];
  const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
  const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
  const u = 1 - t;
  return [0, 1].map((a) => u * u * u * p1[a] + 3 * u * u * t * c1[a] + 3 * u * t * t * c2[a] + t * t * t * p2[a]);
}
// month j's arc runs from the middle of segment j-1 to the middle of segment j
function arc(P, j0, j1, steps = 4) {
  const out = [];
  for (let j = j0; j <= j1; j++) {
    for (let s = 0; s < steps; s++) out.push(onCurve(P, j - 1, 0.5 + (0.5 * s) / steps));
    for (let s = 0; s < steps; s++) out.push(onCurve(P, j, (0.5 * s) / steps));
  }
  out.push(onCurve(P, j1, 0.5));
  return out;
}

// the drawing: paper disc, rings (pencil), 2020 (ink), bark (ink, or the line color), scars (ink), pith
export function drawTree(st, geo, cx, cy, R, o = {}) {
  const { sw = 0.25, color = false, hatch = '', pith = true } = o;
  const { B, closed, firstYear, lastYear, NY, stump } = geo;
  const top = stump ? lastYear + 1 : NY; // the outermost boundary drawn
  const P = B.map((rs) => pts(rs, cx, cy, R));
  const out = [];
  const outer = ringD(P[top]);
  out.push(`<path d="${outer}" fill="${C.paper}"/>`);
  // scars: each run of closed months inside one year, between that year's two boundaries
  const scar = [];
  for (let k = firstYear; k < Math.min(top, NY); k++) {
    let j = 0;
    while (j < 12) {
      if (!closed[k * 12 + j]) { j++; continue; }
      let e = j;
      while (e + 1 < 12 && closed[k * 12 + e + 1]) e++;
      const steps = R > 12 ? 4 : 2;
      const o1 = arc(P[k + 1], j, e, steps), i1 = arc(P[k], j, e, steps).reverse();
      scar.push('M' + [...o1, ...i1].map(([x, y]) => `${f1(x)},${f1(y)}`).join('L') + 'Z');
      j = e + 1;
    }
  }
  if (scar.length) out.push(`<path class="tr-s" d="${scar.join('')}" fill="${C.ink}"/>`);
  const rings = [];
  for (let k = firstYear + 1; k < top; k++) if (k !== RING_2020 + 1) rings.push(ringD(P[k]));
  if (rings.length) out.push(`<path class="tr-r" d="${rings.join('')}" fill="none" stroke="${C.pencil}" stroke-width="${sw}"/>`);
  if (top > RING_2020 + 1 && firstYear <= RING_2020) out.push(`<path class="tr-y" d="${ringD(P[RING_2020 + 1])}" fill="none" stroke="${C.ink}" stroke-width="${(sw * 2.2).toFixed(2)}"/>`);
  if (stump && hatch) out.push(`<path d="${outer}" fill="url(#${hatch})"/>`);
  const barkC = color && st.lines.length === 1 && !stump ? LINES[st.lines[0]] : C.ink;
  out.push(`<path class="tr-b" d="${outer}" fill="none" stroke="${barkC}" stroke-width="${(sw * (color && barkC !== C.ink ? 4.4 : 3.2)).toFixed(2)}"/>`);
  if (pith) {
    const pr = Math.max(0.55, Math.min(1.3, R * 0.07));
    out.push(st.ada && !stump
      ? `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(pr)}" fill="${C.ink}"/>`
      : `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(pr)}" fill="${C.paper}" stroke="${C.ink}" stroke-width="${f1(Math.max(0.3, pr * 0.4))}"/>`);
  }
  return out.join('');
}

export function renderDay25(data, { mode = 'gray', variant = 'plate' } = {}) {
  const { summary: s, boundary = [] } = data;
  const out = [];
  const isPlate = variant === 'plate';
  const isMap = variant === 'map';
  const isChart = variant === 'chart';
  const isInset = variant === 'inset';
  const hooks = isMap || isChart || isInset;
  const T = isMap || isChart ? 1.3 : 1.15;
  const color = mode === 'color';
  const stations = stationsOf(data);
  const byId = new Map(stations.map((st) => [st.id, st]));
  const geo = new Map(stations.map((st) => [st.id, treeRings(st, data.seas, data.nfull)]));
  const attr = (o) => esc(JSON.stringify(o)).replace(/"/g, '&quot;');
  const uid = `d25-${variant}-${mode}`;
  const hatch = `${uid}-h`;
  out.push(`<defs><pattern id="${hatch}" width="2.4" height="2.4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="2.4" stroke="${C.pencil}" stroke-width="0.7"/></pattern></defs>`);
  // the groups each station's scars belong to (chart rows and map highlight keys)
  const groupsOf = new Map();
  data.groups.forEach((g, gi) => g.rows.forEach(([id]) => groupsOf.set(id, [...(groupsOf.get(id) ?? []), `g${gi}`])));
  const yearsOf = (st) => Array.from({ length: Math.ceil(st.m.length / 12) }, (_, k) => st.m.slice(k * 12, k * 12 + 12).reduce((a, b) => a + b, 0));

  // the tooltip: the station's tree, large (cloned by the page), and its story in numbers
  const card = (st) => {
    const g = geo.get(st.id), yrs = yearsOf(st);
    const full = yrs.slice(0, data.nfull / 12);
    const peak = full.indexOf(Math.max(...full));
    const foot = g.stump
      ? [`Closed for good, ${monthName(st.last + 1)}`, `last full year ${2001 + g.lastYear - (st.last % 12 === 11 ? 0 : 1)}`]
      : [`Busiest year ${2001 + peak}`, full[18] > 0 ? `2025: ${Math.round((full[24] / full[18]) * 100)}% of 2019` : `first year ${2001 + g.firstYear}`];
    return {
      name: st.short,
      aside: `${lineText(st)} · ${g.stump ? 'closed' : st.ada ? 'accessible' : 'non-accessible'}`,
      tree: `s${st.id}`,
      big: [millions(st.tot).replace(' million', ' M').replace(' billion', ' B'), `entries ${2001 + g.firstYear}–${g.stump ? 2001 + g.lastYear : 2025}`],
      ...(st.scars.length ? { sec: st.scars.length > 1 ? 'Scars' : 'Scar', chips: st.scars.map((r) => (r[1] >= data.m[0].length - 1 ? `since ${monthName(r[0])}` : span(r))) } : {}),
      foot,
    };
  };
  const hook = (st, inner, box) =>
    `<g data-kind="card" data-id="s${st.id}" data-tip="${esc(st.short)}" data-name="${esc(st.short)}" data-keys="${(groupsOf.get(st.id) ?? ['none']).join(' ')}" data-card="${attr(card(st))}"${box ? ` data-tree="s${st.id}" data-box="${box}"` : ''}>${inner}</g>`;

  if (isPlate) out.push(frame({
    plate: 'XXV',
    chapter: 'THE POSSIBLE',
    day: 25,
    theme: 'IS THIS A MAP?',
    title: 'Tree Rings',
    subtitle: 'Every ‘L’ station as a tree, one ring a year since 2001. The dark scars are the months it was closed.',
  }));

  // ---------- main map: the extent of Plates II–XXIV ----------
  const ext = { west: -11200, east: 4800, south: -14000, north: 10400 };
  const mi = { west: toMiles(ext.west, 'x'), east: toMiles(ext.east, 'x'), south: toMiles(ext.south, 'y'), north: toMiles(ext.north, 'y') };
  const field = isMap ? { x: 60, y: 250, w: 760, h: 1040 } : { x: 60, y: 262, w: 575, h: 830 };
  const k = Math.min(field.w / (mi.east - mi.west), field.h / (mi.north - mi.south));
  const XM = (m) => field.x + (m - mi.west) * k;
  const YM = (m) => field.y + (mi.north - m) * k;
  const X = (x) => XM(toMiles(x, 'x'));
  const Y = (y) => YM(toMiles(y, 'y'));
  const fx0 = X(ext.west), fx1 = X(ext.east), fy0 = Y(ext.north), fy1 = Y(ext.south);
  const g = gridLines(ext);
  const gl = 8 * T;
  const labelLen = 7 * (gl * 0.6 + 0.4);
  const colX = fx1 + 6 + labelLen;
  const labelTop = fy0 - 6 - labelLen;
  const ring = (rg, fx, fy) => 'M' + rg.map(([x, y]) => `${fx(x).toFixed(1)},${fy(y).toFixed(1)}`).join('L') + 'Z';
  const line = (p, fx = XM, fy = YM) => 'M' + p.map(([x, y]) => `${fx(x).toFixed(1)},${fy(y).toFixed(1)}`).join('L');
  const Rmi = (st) => data.kr * Math.sqrt(st.tot / 1e6);
  // the Loop inset's window (miles), as drawn on the plate
  const win = { cx: -0.2, cy: 0.35, rx: 2.4, ry: 2.4 };

  // the forest, largest trees first so smaller ones sit on top; a leader to the station where a tree moved
  const forest = (FX, FY, kk, { sw, labels = false, clip = null, pad = 0 }) => {
    const o = [];
    const sorted = [...stations].sort((a, b) => b.tot - a.tot);
    const lead = [], dots = [];
    for (const st of sorted) {
      const R = Rmi(st) * kk, x = FX(st.fx), y = FY(st.fy), hx = FX(st.x), hy = FY(st.y);
      if (clip && (x + R < clip[0] - pad || x - R > clip[2] + pad || y + R < clip[1] - pad || y - R > clip[3] + pad)) continue;
      if (Math.hypot(x - hx, y - hy) > R) { lead.push(`M${f1(hx)},${f1(hy)}L${f1(x)},${f1(y)}`); dots.push(`M${f1(hx)},${f1(hy)}h0`); }
    }
    o.push(`<path d="${lead.join('')}" stroke="${C.pencil}" stroke-width="${(sw * 2.4).toFixed(2)}" fill="none" pointer-events="none"/>`);
    o.push(`<path d="${dots.join('')}" stroke="${C.pencil}" stroke-width="${(sw * 7).toFixed(2)}" stroke-linecap="round" fill="none" pointer-events="none"/>`);
    for (const st of sorted) {
      const R = Rmi(st) * kk, x = FX(st.fx), y = FY(st.fy);
      if (clip && (x + R < clip[0] - pad || x - R > clip[2] + pad || y + R < clip[1] - pad || y - R > clip[3] + pad)) continue;
      const t = drawTree(st, geo.get(st.id), x, y, R, { sw, color, hatch });
      const box = [x - R * 1.35, y - R * 1.35, R * 2.7, R * 2.7].map(f1).join(' ');
      o.push(hooks ? hook(st, t, box) : `<g>${t}</g>`);
    }
    return o.join('');
  };

  if (isPlate || isMap) {
    out.push(`<defs><clipPath id="${uid}-map"><rect x="${fx0}" y="${fy0}" width="${fx1 - fx0}" height="${fy1 - fy0}"/></clipPath></defs>`);
    out.push(`<g clip-path="url(#${uid}-map)">`);
    if (boundary.length) out.push(`<path d="${boundary.map((r) => ring(r, X, Y)).join('')}" fill="${C.ground}" fill-rule="evenodd"/>`);
    const gg = [];
    for (const x of g.xs) gg.push(`<line x1="${X(x)}" x2="${X(x)}" y1="${fy0}" y2="${fy1}" stroke="${x === 0 ? C.pencil : C.grid}" stroke-width="${x === 0 ? 0.8 : 0.6}" opacity="${x === 0 ? 0.8 : 0.55}"/>`);
    for (const y of g.ys) gg.push(`<line x1="${fx0}" x2="${fx1}" y1="${Y(y)}" y2="${Y(y)}" stroke="${y === 0 ? C.pencil : C.grid}" stroke-width="${y === 0 ? 0.8 : 0.6}" opacity="${y === 0 ? 0.8 : 0.55}"/>`);
    out.push(`<g pointer-events="none">${gg.join('')}</g>`);
    // the track, quiet: fog (line colors in color mode)
    const byLine = {};
    for (const t of data.track) (byLine[t.line] ??= []).push(line(t.path));
    for (const L of Object.keys(LINES)) if (byLine[L]) out.push(`<path d="${byLine[L].join('')}" fill="none" stroke="${color ? LINES[L] : C.fog}" stroke-width="${isMap ? 1.4 : 1.1}" stroke-linejoin="round" stroke-linecap="round" pointer-events="none"/>`);
    out.push(forest(XM, YM, k, { sw: isMap ? 0.24 : 0.2 }));
    // the inset's window
    out.push(`<rect x="${XM(win.cx - win.rx).toFixed(1)}" y="${YM(win.cy + win.ry).toFixed(1)}" width="${(2 * win.rx * k).toFixed(1)}" height="${(2 * win.ry * k).toFixed(1)}" fill="none" stroke="${C.ink}" stroke-width="0.8" pointer-events="none"${isMap ? ` data-inset-frame data-y0="${YM(0).toFixed(2)}"` : ''}/>`);
    out.push('</g>');
    // names of the trees the story is about
    const ls = 7.5 * T;
    const pick = (short, L) => stations.find((t) => t.short === short && (!L || t.lines.includes(L)));
    const named = [pick('Lawrence'), pick('Wellington'), pick('Garfield', 'Red'), pick('Kedzie', 'Pink'), pick('UIC-Halsted'), pick('O\'Hare'), pick('95th/Dan Ryan'), pick('Howard'), pick('Racine', 'Blue'), pick('Midway'), pick('Oakton-Skokie')].filter(Boolean);
    const avoid = stations.map((t) => [XM(t.fx), YM(t.fy)]);
    const inWin = (t) => Math.abs(t.fx - win.cx) < win.rx && Math.abs(t.fy - win.cy) < win.ry;
    out.push(...placeLabels(named.filter((t) => !inWin(t)), XM, YM, (t) => Rmi(t) * k, ls, { x0: fx0, x1: fx1, y0: fy0, y1: fy1, avoid }).map(([, t]) => t));

    const gridLabel = (v) => (v === 0 ? { fill: C.ink, weight: 600 } : { fill: C.pencil });
    for (const x of g.xs) out.push(text(X(x) + gl * 0.35, labelTop, formatAddress(x, 'x'), { size: gl, spacing: 0.4, rotate: -90, anchor: 'end', ...gridLabel(x) }));
    for (const y of g.ys) out.push(text(colX, Y(y) + gl * 0.35, formatAddress(y, 'y'), { size: gl, spacing: 0.4, anchor: 'end', ...gridLabel(y) }));

    // mile ruler
    const rx = X(ext.west + 800), ry = Y(ext.south) - k * 0.35;
    out.push(`<line x1="${rx}" x2="${rx + 4 * k}" y1="${ry}" y2="${ry}" stroke="${C.ink}" stroke-width="1.2"/>`);
    for (let i = 0; i <= 4; i++) out.push(`<line x1="${rx + i * k}" x2="${rx + i * k}" y1="${ry - (i % 4 === 0 ? 6 : 4)}" y2="${ry}" stroke="${C.ink}" stroke-width="1.2"/>`);
    out.push(text(rx, ry - 9, '0', { size: 7.5 * T, anchor: 'middle' }));
    out.push(text(rx + 4 * k, ry - 9, '4 MI', { size: 7.5 * T, anchor: 'middle' }));

    // legend marks: a specimen (Wellington: a scar), the 2020 ring, a scar, a stump, the pith
    const lgs = 9 * T;
    const spec = (r, id = '41210') => drawTree(byId.get(id), geo.get(id), 0, 0, r, { sw: 0.3, color, hatch });
    const scarMark = `<path d="M-6,-3.2h12v2.4h-12Z" fill="${C.ink}"/><path d="M-6,-3.2h12M-6,-0.8h12M-6,1.6h12" stroke="${C.pencil}" stroke-width="0.4"/>`;
    const ringMark = `<path d="M-6,-1.6h12M-6,1.6h12" stroke="${C.pencil}" stroke-width="0.4"/><path d="M-6,0h12" stroke="${C.ink}" stroke-width="1"/>`;
    const stumpMark = `<circle r="5" fill="url(#${hatch})" stroke="${C.ink}" stroke-width="0.8"/>`;
    const pithMark = `<circle cx="-3.5" r="1.6" fill="${C.ink}"/><circle cx="3.5" r="1.4" fill="${C.paper}" stroke="${C.ink}" stroke-width="0.6"/>`;
    if (isPlate) {
      let lx = 60;
      const y = 203;
      const item = (mark, lab, w = 12) => {
        out.push(`<g transform="translate(${lx + w / 2} ${y - lgs * 0.35})">${mark}</g>`);
        out.push(text(lx + w + 4, y, lab, { size: lgs, fill: C.pencil }));
        lx += w + 4 + textWidth(lab, lgs) * 1.06 + 14;
      };
      item(spec(6.5), 'Station: area = entries 2001–25', 14);
      item(ringMark, '2020');
      item(scarMark, 'closed, or nearly');
      item(stumpMark, 'closed for good');
      item(pithMark, 'accessible / not, today', 13);
    } else {
      out.push(legendBox([
        ['head', 'Each tree is one ‘L’ station'],
        [spec(9.5), 'Area: entries 2001–2025. A ring a year from the center, January at the top'],
        [ringMark, 'The 2020 ring'],
        [scarMark, 'Scar: months it was closed, or nearly'],
        [stumpMark, 'Stump: closed for good'],
        [pithMark, 'Center filled: accessible today'],
        ['gap'],
        [`<path d="M-8,0h16" stroke="${C.pencil}" stroke-width="0.6"/><circle cx="-8" r="1" fill="${C.pencil}"/>`, 'Moved: line to its station'],
      ], { x: rx, bottom: Y(ext.south) - k, k, size: lgs }));
    }
  }

  if (isMap) {
    return svg(out.join(''), { label: mapLabel(data), viewBox: `60 184 ${Math.ceil(colX + 4 - 60)} 1114`, align: 'xMinYMin meet' })
      .replace('<svg ', `<svg data-top="${labelTop - 184}" data-bottom="${fy1 - 184}" data-ftop="${+(fy0 - 184).toFixed(2)}" data-ppm="${+k.toFixed(3)}" `);
  }

  // ---------- margin column (plate), chart or inset (day page) ----------
  const mx = isPlate ? Math.round(colX + 38) : 0;
  const cw = isChart || isInset ? 390 : W_COL;
  const title = (y, str) => out.push(text(mx, y, str, { size: 10.5 * T, weight: 600, spacing: 1 }));
  const ns = 10.5, nh = 14;
  const note = (y, str) => out.push(text(mx, y, str, { size: ns, font: SERIF_NOTE, italic: true, fill: C.pencil }));
  let uy = 0;
  const lineBox = (x, y, L, size) => {
    const lab = L.toUpperCase(), w = textWidth(lab, size, { weight: 600, spacing: 0.4 }) + 6, h = size + 4;
    const fill = color ? LINES[L] : C.fog, tc = color ? '#fff' : C.ink;
    return { w, s: `<rect x="${f1(x)}" y="${f1(y - h / 2)}" width="${f1(w)}" height="${h}" fill="${fill}"/>` + text(f1(x + w / 2), f1(y + size * 0.36), lab, { size, weight: 600, spacing: 0.4, anchor: 'middle', fill: tc }) };
  };

  if (isPlate || isChart) {
    if (isPlate) {
      uy = Math.round(labelTop + 10.5 * T * 0.72);
      title(uy, CHART_TITLE.toUpperCase());
      const noteLines = wrap(CHART_NOTE, Math.floor(cw / (ns * 0.45)));
      noteLines.forEach((l, i) => note(uy + (i + 1) * nh + 4, l));
      uy += noteLines.length * nh + 16;
    } else uy = 2;
    const as = isChart ? 8.2 : 7.2; // axis and labels
    const names = data.groups.map((grp, gi) => data.groupNames?.[gi] ?? grp.lines.join(', '));
    const labW = Math.max(isChart ? 96 : 80, ...names.map((n) => textWidth(n, as, { weight: 600 }) + (color ? 16 : 8)));
    const x0 = mx + labW, x1 = mx + cw - 4;
    const NM = data.m[0].length;
    const TX = (i) => x0 + (i / (Math.ceil(NM / 12) * 12)) * (x1 - x0); // months since Jan 2001
    // entries a year, all stations: one bar per ring, 2020 in ink, 2026 (to September) open
    const years = Object.keys(s.years).map(Number);
    const vmax = Math.max(...Object.values(s.years));
    const bh = isChart ? 52 : 44, by = uy + as + 4;
    out.push(text(mx, by + as * 0.8, 'All stations', { size: as, weight: 600 }));
    out.push(text(mx, by + as * 2, 'entries a year', { size: as, fill: C.pencil }));
    const yw = (x1 - x0) / years.length;
    years.forEach((yr, i) => {
      const v = s.years[yr], h = (v / vmax) * bh, xx = x0 + i * yw + 0.6;
      const partial = yr > 2025;
      out.push(`<rect x="${f1(xx)}" y="${f1(by + bh - h)}" width="${f1(yw - 1.2)}" height="${f1(h)}" fill="${yr === 2020 ? C.ink : partial ? C.paper : C.frame}"${partial ? ` stroke="${C.pencil}" stroke-width="0.6"` : ''}/>`);
    });
    const callout = (yr, lab) => {
      const i = years.indexOf(yr), h = (s.years[yr] / vmax) * bh;
      out.push(text(f1(x0 + (i + 0.5) * yw), f1(by + bh - h - 3), lab, { size: as * 0.9, anchor: 'middle', fill: yr === 2020 ? C.ink : C.pencil, halo: C.paper }));
    };
    callout(s.peakYear, `${Math.round(s.years[s.peakYear] / 1e6)} M`);
    callout(2020, `${Math.round(s.years[2020] / 1e6)} M`);
    callout(2025, `${Math.round(s.years[2025] / 1e6)} M`);
    // the time axis
    const ay = by + bh + 2;
    out.push(`<line x1="${x0}" x2="${x1}" y1="${ay}" y2="${ay}" stroke="${C.ink}" stroke-width="0.6"/>`);
    for (const yr of [2001, 2005, 2010, 2015, 2020, 2025]) {
      const xx = TX((yr - 2001) * 12 + 6);
      out.push(text(f1(xx), f1(ay + as + 2), String(yr), { size: as, fill: C.pencil, anchor: 'middle' }));
    }
    // the scars, group by group: a header (line boxes, years, count), then one thin line per station
    let gy = ay + as + 14;
    const rowH = isChart ? 4.2 : 3.6, lb = isChart ? 6.8 : 6;
    const groupH = [];
    data.groups.forEach((grp, gi) => {
      const rows = grp.rows;
      const head = names[gi];
      const ya = 2001 + Math.floor(grp.a / 12), yb = 2001 + Math.floor(grp.b / 12);
      const when = grp.b >= NM - 1 ? `since ${ya}` : ya === yb ? String(ya) : `${ya}–${String(yb).slice(2)}`;
      const h = Math.max(as * 2 + 4, rows.length * rowH + 2);
      const top = gy;
      // header text: name and years, then the count
      out.push(text(mx, f1(top + as * 0.85), head, { size: as, weight: 600 }));
      out.push(text(mx, f1(top + as * 2.05), `${when} · ${rows.length} station${rows.length > 1 ? 's' : ''}`, { size: as * 0.92, fill: C.pencil }));
      // station lines: alive in frame gray, closed months ink
      rows.forEach(([id, a, b], r) => {
        const st = byId.get(id), y = top + 1 + r * rowH + rowH / 2;
        const live = `M${f1(TX(st.first))},${f1(y)}H${f1(TX(Math.min(st.last + 1, NM)))}`;
        out.push(`<path d="${live}" stroke="${C.fog}" stroke-width="${f1(rowH * 0.5)}"/>`);
        out.push(`<path d="M${f1(TX(a))},${f1(y)}H${f1(TX(Math.min(b + 1, NM)))}" stroke="${C.ink}" stroke-width="${f1(rowH * 0.78)}"/>`);
        if (b >= NM - 1) out.push(`<path d="M${f1(TX(NM) + 1)},${f1(y - 2)}l3,2l-3,2" fill="none" stroke="${C.ink}" stroke-width="0.8"/>`);
      });
      // line color ticks in color mode
      if (color) grp.lines.forEach((L, li) => out.push(`<rect x="${f1(x0 - 5 - li * 3.4)}" y="${f1(top + 1)}" width="2.4" height="${f1(Math.max(rowH, rows.length * rowH))}" fill="${LINES[L]}"/>`));
      if (hooks) {
        const cd = {
          name: head, aside: when,
          big: [String(rows.length), `station${rows.length > 1 ? 's' : ''} closed, or nearly, ${rows.every(([, , b]) => b >= NM - 1) ? `since ${monthName(grp.a)}` : `for ${rangeText(rows.map(([, a, b]) => b - a + 1), NM, rows)}`}`],
          chips: rows.map(([id, a, b]) => `${byId.get(id).short} ${b >= NM - 1 ? `since ${monthName(a)}` : span([a, b])}`),
        };
        out.push(`<g data-kind="card" data-hl="g${gi}" data-tip="${esc(head)}" data-name="${esc(head)}" data-card="${attr(cd)}"><rect x="${mx}" y="${f1(top - 2)}" width="${cw - mx}" height="${f1(h + 4)}" fill="transparent"/></g>`);
      }
      groupH.push(h);
      gy += h + (isChart ? 7 : 5.5);
    });
    // key
    const ky = gy + 4, ks = isChart ? 8 : 7;
    let kx = x0;
    const key = (m, lab) => { out.push(`<g transform="translate(${kx} ${ky - ks * 0.35})">${m}</g>`); out.push(text(kx + 14, ky, lab, { size: ks, fill: C.pencil })); kx += 14 + textWidth(lab, ks) + 10; };
    key(`<path d="M0,0h10" stroke="${C.fog}" stroke-width="2"/>`, 'open');
    key(`<path d="M0,0h10" stroke="${C.ink}" stroke-width="3.2"/>`, 'closed, or nearly');
    uy = ky + 6;
    if (isChart) {
      return svg(out.join(''), { label: `Entries a year at all ‘L’ stations, 2001 to 2026, and the ${s.scarred} stations closed for two months or more, by year.`, viewBox: `0 0 ${cw + 2} ${Math.ceil(uy + 4)}`, align: 'xMinYMin meet' });
    }
  }

  // ---------- inset: the Loop, closer ----------
  const ty = uy + 28;
  const iw = isInset ? 390 : W_COL;
  const ki = iw / (2 * win.rx);
  const ihPlate = 2 * win.ry * ki;
  const span2 = isInset ? 3.6 : win.ry; // the page's inset is drawn taller and cropped (data-north)
  const north = win.cy + span2, south = win.cy - span2;
  const ix = isInset ? 0 : mx, iy = isInset ? 0 : ty + 14;
  if (isPlate) title(ty, `${INSET_TITLE.toUpperCase()}, ×${(ki / k).toFixed(1).replace(/\.0$/, '')}`);
  const IX = (m) => ix + (m - (win.cx - win.rx)) * ki, IY = (m) => iy + (north - m) * ki;
  const ih = (north - south) * ki;
  out.push(`<defs><clipPath id="${uid}-in"><rect x="${ix}" y="${iy}" width="${iw}" height="${f1(ih)}"/></clipPath></defs>`);
  out.push(`<rect x="${ix}" y="${iy}" width="${iw}" height="${f1(ih)}" fill="${C.ground}"/>`);
  out.push(`<g clip-path="url(#${uid}-in)">`);
  {
    const gg = [];
    for (let v = Math.ceil(win.cx - win.rx); v <= win.cx + win.rx; v++) gg.push(`<line x1="${f1(IX(v))}" x2="${f1(IX(v))}" y1="${iy}" y2="${f1(iy + ih)}" stroke="${v === 0 ? C.pencil : C.grid}" stroke-width="${v === 0 ? 0.8 : 0.6}"/>`);
    for (let v = Math.ceil(south); v <= north; v++) gg.push(`<line x1="${ix}" x2="${ix + iw}" y1="${f1(IY(v))}" y2="${f1(IY(v))}" stroke="${v === 0 ? C.pencil : C.grid}" stroke-width="${v === 0 ? 0.8 : 0.6}"/>`);
    out.push(`<g pointer-events="none">${gg.join('')}</g>`);
    const byLine = {};
    for (const t of data.track) (byLine[t.line] ??= []).push(line(t.path, IX, IY));
    for (const L of Object.keys(LINES)) if (byLine[L]) out.push(`<path d="${byLine[L].join('')}" fill="none" stroke="${color ? LINES[L] : C.fog}" stroke-width="2" stroke-linejoin="round" pointer-events="none"/>`);
    out.push(forest(IX, IY, ki, { sw: isInset ? 0.32 : 0.28, clip: [ix, iy, ix + iw, iy + ih], pad: 4 }));
    // names, on each tree's top edge (or under it), largest trees first; a name that would cover
    // another is left out; names shared by two stations in view carry the line
    const fs = isInset ? 7.6 : 6.4;
    const seen = stations.filter((st) => { const x = IX(st.fx), y = IY(st.fy); return x > ix + 8 && x < ix + iw - 8 && y > iy + 8 && y < iy + ih - 8; });
    const dup = new Set(seen.map((t) => t.short).filter((n, i, a) => a.indexOf(n) !== i));
    const placed = [];
    for (const st of [...seen].sort((a, b) => b.tot - a.tot)) {
      const R = Rmi(st) * ki, x = IX(st.fx), y = IY(st.fy);
      const lab = st.short.startsWith('Harold Washington') ? 'Library' : dup.has(st.short) ? `${st.short} (${st.lines[0]})` : st.short;
      const w = textWidth(lab, fs, { weight: 500 });
      const spot = [y - R + fs * 0.35, y + R * 0.55, y].map((yy) => [x - w / 2 - 1, yy - fs * 0.8, x + w / 2 + 1, yy + 2]).find((b) =>
        b[0] > ix + 1 && b[2] < ix + iw - 1 && b[1] > iy + 1 && b[3] < iy + ih - 1 && !placed.some((p) => p[0] < b[2] && b[0] < p[2] && p[1] < b[3] && b[1] < p[3]));
      if (!spot) continue;
      placed.push(spot);
      out.push(text(f1(x), f1(spot[3] - 2), lab, { size: fs, anchor: 'middle', fill: C.ink, weight: 500, halo: C.paper }));
    }
  }
  out.push('</g>');
  if (!isInset) out.push(`<rect x="${ix}" y="${iy}" width="${iw}" height="${f1(ih)}" fill="none" stroke="${C.ink}" stroke-width="0.8"/>`);
  if (isInset) {
    return svg(out.join(''), { label: `The Loop’s stations as trees, closer: three stumps where stations closed for good, beside Washington/Wabash, opened in 2017.`, viewBox: `0 0 ${iw} ${Math.ceil(ih)}`, align: 'xMidYMid slice' })
      .replace('<svg ', `<svg data-ppm="${+ki.toFixed(3)}" data-north="${north.toFixed(3)}" `);
  }

  // plate: Findings close the column
  let fy = iy + ihPlate + 34;
  title(fy, 'FINDINGS');
  for (const l of wrap(data.finding, Math.floor(W_COL / (ns * 0.45)))) note((fy += nh) + 4, l);
  fy += 10;
  const bfs = 9.5, bh2 = 12.6;
  for (const para of data.findings ?? []) {
    for (const l of wrap(para, Math.floor(W_COL / (bfs * 0.46)))) out.push(text(mx, (fy += bh2), l, { size: bfs, font: SERIF_NOTE }));
    fy += 5;
  }

  // data ledger, under the map
  const lx = fx0;
  let dy = Math.round(fy1) + 34;
  out.push(text(lx, dy, 'DATA LEDGER', { size: 10.5 * T, weight: 600, spacing: 1 }));
  const ledger = [
    ['ENTRIES', `CTA, ‘L’ Station Entries, Daily Totals (Chicago Data Portal 5neh-572f), January 2001 – September 2026, by month`],
    ['RINGS', 'Width in each direction: the month’s entries over that month’s share of the year at all stations (2001–19)'],
    ['SCARS', `${data.qa.scarRule.months}+ months under ${Math.round(data.qa.scarRule.share * 100)}% of the station’s usual share of all entries; spring 2020 left out`],
    ['STATIONS', 'List of ‘L’ Stops (8pix-ypme), accessibility as Plate VIII; three closed Loop stations placed by hand'],
    ['CAVEAT', 'Entries at the turnstile only: riders changing trains inside a station are not counted'],
    ['LIMITS', 'City of Chicago, Boundaries – City · qqq8-j68g'],
  ];
  dy += 18;
  for (const [kk, v] of ledger) {
    out.push(text(lx, dy, kk, { size: 8.5, fill: C.pencil, spacing: 0.6 }));
    out.push(text(lx + 78, dy, v, { size: 9.5, font: SERIF_NOTE }));
    dy += 13.5;
  }
  return svg(out.join(''), { label: mapLabel(data) });
}

function rangeText(lens, NM, rows) {
  const done = lens.filter((_, i) => rows[i][2] < NM - 1);
  if (!done.length) return 'months, still closed';
  const lo = Math.min(...done), hi = Math.max(...done);
  const m = (n) => (n >= 24 && n % 12 === 0 ? `${n / 12} years` : `${n} months`);
  return lo === hi ? m(lo) : `${lo} to ${m(hi)}`;
}

const mapLabel = (d) =>
  `Plate XXV, Tree Rings: every ‘L’ station drawn as a tree with one ring a year since 2001; ${d.summary.scarred} stations carry a scar, months they were closed, and ${d.summary.accessibleScarred} of them are accessible today.`;

function placeLabels(list, fx, fy, rOf, size, { x0, x1, y0, y1, avoid = [] }) {
  const boxes = [...avoid];
  const hit = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
  const placed = [], labels = new Map();
  for (const s of list) {
    const x = fx(s.fx), y = fy(s.fy), t = s.short, w = textWidth(t, size, { weight: 500 });
    const rr = rOf(s) + 2;
    const spots = [[rr, size * 0.35, 'start'], [-rr, size * 0.35, 'end'], [rr * 0.75, -rr * 0.75, 'start'], [-rr * 0.75, -rr * 0.75, 'end'], [rr * 0.75, rr * 0.75 + size * 0.7, 'start'], [-rr * 0.75, rr * 0.75 + size * 0.7, 'end']];
    const box = ([dx, dy, a]) => (a === 'start' ? [x + dx, y + dy - size * 0.75, x + dx + w, y + dy + 1] : [x + dx - w, y + dy - size * 0.75, x + dx, y + dy + 1]);
    // a spot clear of other names and of every other tree's center
    const free = (b) => b[0] >= x0 + 2 && b[2] <= x1 - 2 && b[1] >= y0 + 2 && b[3] <= y1 - 2 && !placed.some((p) => hit(p, b)) && !boxes.some(([cx, cy]) => (cx !== x || cy !== y) && cx > b[0] && cx < b[2] && cy > b[1] && cy < b[3]);
    const spot = spots.find((sp) => free(box(sp)));
    if (!spot) continue;
    placed.push(box(spot));
    labels.set(s.id, text(f1(x + spot[0]), f1(y + spot[1]), t, { size, fill: C.ink, weight: 500, anchor: spot[2], halo: C.paper }));
  }
  return list.filter((s) => labels.has(s.id)).map((s) => [s, labels.get(s.id)]);
}
