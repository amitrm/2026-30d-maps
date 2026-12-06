// Plate XXIX · Hot Ground, Long Walk · Day 29 Raster
import { C, SERIF, esc, text, textWidth, legendBox, wrap, frame, svg } from '../lib/plate.js';
import { gridLines, formatAddress, toMiles, realY } from '../lib/grid.js';

// variant 'plate': the full 1080 x 1350 plate (export, download).
// variant 'map': the map alone, with hover hooks, for the day page's left column.
// variant 'chart': residents by the temperature of their ground, and each side of the city.
// variant 'inset': one mile in Clearing beside one mile in Rogers Park, pixel by pixel.
// Landsat's surface temperature, the median of the clear summer mornings, arrives as squares of a
// sixteenth of a mile on the address grid ([j, first i, tenths of °F per square]); square (i, j)
// spans i/16..(i+1)/16 miles east and j/16..(j+1)/16 miles north of State & Madison. The map draws
// each square in one of ten 2 °F bands, runs of the same band merged into one rectangle.

// Gray: paper-light (cool) to ink (hot). Color: lake blue through sand to brick, centered on the
// city's middle (98 °F), the series' one diverging ramp: the data has a middle.
const RAMPS = {
  gray: ['#F2F1ED', '#E2E0DA', '#D0CEC7', '#BDBBB4', '#A6A49D', '#8E8C86', '#77756F', '#5D5B56', '#43413E', '#232323'],
  color: ['#2F5D7C', '#4D7D99', '#7DA3B4', '#AFC6C8', '#E0DCC6', '#F0D3A6', '#E8AE7C', '#D6825A', '#B9533A', '#8E2A1E'],
};

export const CHART_TITLE = 'Who lives on the hottest ground';
export const CHART_NOTE = 'Residents by the summer ground temperature of their square; in ink, those within a step-free half-mile walk of an accessible station. Below, each side of the city: half its residents live on ground at the dot or cooler';
export const INSET_TITLE = 'Inset · One mile each, pixel by pixel';

const W_COL = 300;
const fmt = (v) => Math.round(v).toLocaleString('en-US');
const f1 = (v) => (+v).toFixed(1);
const deg = (v) => `${Math.round(v)} °F`;
const pct = (v) => `${Math.round(v * 100)}%`;
const people = (v) => (v < 1000 ? fmt(Math.round(v / 10) * 10) : fmt(Math.round(v / 100) * 100));
export const classLabel = (cl, k) => (k === 0 ? `Under ${cl[0]} °F` : k === cl.length ? `${cl[k - 1]} °F or more` : `${cl[k - 1]}–${cl[k]} °F`);
// miles back to address numbers, to the nearest hundred (as Plate XX)
const addr = (m, axis) => {
  const v = axis === 'x' || m >= 0 ? m * 800 : realY(m >= -1 ? m * 1200 : -1200 + (m + 1) * 800);
  const r = Math.round(v / 100) * 100;
  return r === 0 ? (axis === 'x' ? 'State' : 'Madison') : `${Math.abs(r)} ${axis === 'x' ? (r < 0 ? 'W' : 'E') : r < 0 ? 'S' : 'N'}`;
};

export const squaresOf = (d) => {
  const out = [];
  for (const [j, i0, vs] of d.rows) vs.forEach((v, n) => v >= 0 && out.push({ i: i0 + n, j, f: v / 10 }));
  return out;
};
export const quartersOf = (d) => d.quarters.map((r) => Object.fromEntries(d.quarterCols.map((c, i) => [c, r[i]])));

export function renderDay29(data, { mode = 'gray', variant = 'plate' } = {}) {
  const { summary: s, boundary = [], edgesF: E, classesF: CL } = data;
  const out = [];
  const isPlate = variant === 'plate';
  const isMap = variant === 'map';
  const isChart = variant === 'chart';
  const isInset = variant === 'inset';
  const hooks = isMap || isChart || isInset;
  const T = isMap || isChart ? 1.3 : 1.15;
  const color = mode === 'color';
  const ramp = RAMPS[color ? 'color' : 'gray'];
  const uid = `d29-${variant}-${mode}`;
  const S = data.step;
  const band = (f) => E.filter((e) => f >= e).length;
  const clsOfBand = (b) => (b === 0 ? 0 : CL.filter((c) => E[b - 1] >= c).length);
  const attr = (o) => esc(JSON.stringify(o)).replace(/"/g, '&quot;');
  const ring = (rg, fx, fy) => 'M' + rg.map(([x, y]) => `${f1(fx(x))},${f1(fy(y))}`).join('L') + 'Z';
  const caName = (ca) => data.caNames[String(ca)] ?? 'Chicago';
  const squares = squaresOf(data);
  const byRow = new Map();
  for (const q of squares) {
    if (!byRow.has(q.j)) byRow.set(q.j, []);
    byRow.get(q.j).push(q);
  }

  // tooltip meter: the map's ten bands from 86 to 106 °F; the end bands are open
  const lo = E[0] - 2, hi = E.at(-1) + 2;
  const meter = (o) => ({ ramp, lo, hi, ticks: E.filter((_, i) => i % 2 === 0), cap: '°F, ground at 11:30 a.m.', ...o });
  const quarterCard = (q) => ({
    name: caName(q.ca),
    aside: `${addr((q.qj * 4 + 2) * S, 'y')} · ${addr((q.qi * 4 + 2) * S, 'x')}`,
    big: [deg(q.f), 'the ground on summer mornings, this quarter mile'],
    meter: meter({ value: q.f }),
    foot: q.pop > 0
      ? [`${people(q.pop)} resident${q.pop === 1 ? '' : 's'}`, q.walk == null ? '' : `${q.walk.toFixed(1)} mi step-free to ${q.station}`]
      : ['No residents', `${deg(q.lo)} to ${deg(q.hi)}`],
  });

  // squares: one path per band, runs of the same band in a row merged
  const drawSquares = (FX, FY, ppm, { gap = 0, filter } = {}) => {
    const d = ramp.map(() => []);
    for (const [j, row] of byRow) {
      const rs = filter ? row.filter(filter) : row;
      if (!rs.length) continue;
      rs.sort((a, b) => a.i - b.i);
      let start = rs[0], b0 = band(start.f), prev = start;
      const flush = (a, z, b) => {
        const x0 = FX(a.i * S) + gap / 2, x1 = FX((z.i + 1) * S) - gap / 2;
        const y0 = FY((j + 1) * S) + gap / 2, h = S * ppm - gap;
        d[b].push(`M${f1(x0)},${f1(y0)}h${f1(x1 - x0)}v${f1(h)}h${f1(x0 - x1)}z`);
      };
      for (const q of rs.slice(1)) {
        const b = band(q.f);
        if (gap > 0 || b !== b0 || q.i !== prev.i + 1) {
          flush(start, prev, b0);
          start = q;
          b0 = b;
        }
        prev = q;
      }
      flush(start, prev, b0);
    }
    return d.map((ds, b) => (ds.length ? `<g data-keys="c${clsOfBand(b)}" pointer-events="none"><path d="${ds.join('')}" fill="${ramp[b]}" shape-rendering="crispEdges"/></g>` : '')).join('');
  };

  // stations: accessible = ink dot ringed in paper; non-accessible = paper ring
  const stations = (data.stations ?? []).map((r) => Object.fromEntries(data.stationCols.map((c, i) => [c, r[i]])));
  const stationMarks = (FX, FY, r, box) => stations
    .filter((t) => !box || (t.x > box[0] && t.x < box[1] && t.y > box[2] && t.y < box[3]))
    .map((t) => {
      const mark = t.ada
        ? `<circle r="${r}" fill="${C.ink}" stroke="${C.paper}" stroke-width="${f1(r * 0.45)}"/>`
        : `<circle r="${f1(r * 0.85)}" fill="${C.paper}" stroke="${C.ink}" stroke-width="${f1(r * 0.4)}"/>`;
      const detail = t.ada
        ? `Accessible|${people(t.pop)} residents within a step-free half mile${t.pop ? `|Half of them live on ground at ${deg(t.f)} or cooler` : ''}`
        : 'Not accessible: at least one platform by stairs only';
      const g = `<g transform="translate(${f1(FX(t.x))} ${f1(FY(t.y))})">${mark}</g>`;
      return hooks ? `<g data-id="${t.id}" data-tip="${esc(t.name)}" data-name="${esc(t.short)}" data-lines="${t.lines.join(' ')}" data-ada="${t.ada ? 1 : 0}" data-detail="${esc(detail)}">${g}</g>` : g;
    }).join('');

  if (isPlate) out.push(frame({
    plate: 'XXIX', chapter: 'THE POSSIBLE', day: 29, theme: 'RASTER',
    title: 'Hot Ground, Long Walk',
    subtitle: 'The ground on summer mornings, one square per sixteenth of a mile, and the stations a wheelchair can use.',
  }));

  // ---------- main map: the extent of Plates II–XXVIII ----------
  const ext = { west: -11200, east: 4800, south: -14000, north: 10400 };
  const m0 = { west: toMiles(ext.west, 'x'), east: toMiles(ext.east, 'x'), south: toMiles(ext.south, 'y'), north: toMiles(ext.north, 'y') };
  const field = isMap ? { x: 60, y: 250, w: 760, h: 1040 } : { x: 60, y: 262, w: 575, h: 830 };
  const k = Math.min(field.w / (m0.east - m0.west), field.h / (m0.north - m0.south));
  const XM = (m) => field.x + (m - m0.west) * k;
  const YM = (m) => field.y + (m0.north - m) * k;
  const X = (x) => XM(toMiles(x, 'x'));
  const Y = (y) => YM(toMiles(y, 'y'));
  const fx0 = X(ext.west), fx1 = X(ext.east), fy0 = Y(ext.north), fy1 = Y(ext.south);
  const g = gridLines(ext);
  const gl = 8 * T;
  const labelLen = 7 * (gl * 0.6 + 0.4);
  const colX = fx1 + 6 + labelLen;
  const labelTop = fy0 - 6 - labelLen;
  const sw = (c, r = 5) => `<rect x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" fill="${c}"/>`;
  const win = (w) => [w.i0 * S, (w.i0 + 16) * S, w.j0 * S, (w.j0 + 16) * S]; // west, east, south, north (miles)

  if (isPlate || isMap) {
    out.push(`<defs><clipPath id="${uid}-map"><rect x="${fx0}" y="${fy0}" width="${fx1 - fx0}" height="${fy1 - fy0}"/></clipPath></defs>`);
    out.push(`<g clip-path="url(#${uid}-map)">`);
    if (boundary.length) out.push(`<path d="${boundary.map((r) => ring(r, X, Y)).join('')}" fill="${C.ground}" fill-rule="evenodd"/>`);
    const gg = [];
    for (const x of g.xs) gg.push(`<line x1="${X(x)}" x2="${X(x)}" y1="${fy0}" y2="${fy1}" stroke="${x === 0 ? C.pencil : C.grid}" stroke-width="${x === 0 ? 0.8 : 0.6}" opacity="${x === 0 ? 0.8 : 0.55}"/>`);
    for (const y of g.ys) gg.push(`<line x1="${fx0}" x2="${fx1}" y1="${Y(y)}" y2="${Y(y)}" stroke="${y === 0 ? C.pencil : C.grid}" stroke-width="${y === 0 ? 0.8 : 0.6}" opacity="${y === 0 ? 0.8 : 0.55}"/>`);
    out.push(`<g pointer-events="none">${gg.join('')}</g>`);
    out.push(drawSquares(XM, YM, k));
    // the mile grid over the pixels, faintly, so sixteen squares to the mile read
    const pg = [];
    for (const x of g.xs) pg.push(`<line x1="${X(x)}" x2="${X(x)}" y1="${fy0}" y2="${fy1}"/>`);
    for (const y of g.ys) pg.push(`<line x1="${fx0}" x2="${fx1}" y1="${Y(y)}" y2="${Y(y)}"/>`);
    out.push(`<g pointer-events="none" stroke="${C.paper}" stroke-width="0.5" opacity="0.45">${pg.join('')}</g>`);
    if (hooks) {
      const qs = quartersOf(data);
      out.push('<g>' + qs.map((q) => `<g data-kind="card" data-tip="${esc(caName(q.ca))}" data-name="${esc(caName(q.ca))}" data-card="${attr(quarterCard(q))}"><rect x="${f1(XM(q.qi * 4 * S))}" y="${f1(YM((q.qj + 1) * 4 * S))}" width="${f1(4 * S * k)}" height="${f1(4 * S * k)}" fill="transparent"/></g>`).join('') + '</g>');
    }
    for (const w of Object.values(data.windows)) {
      const [a, b, c, d] = win(w);
      out.push(`<rect x="${f1(XM(a))}" y="${f1(YM(d))}" width="${f1((b - a) * k)}" height="${f1((d - c) * k)}" fill="none" stroke="${C.ink}" stroke-width="0.9" pointer-events="none"/>`);
    }
    out.push(stationMarks(XM, YM, isMap ? 2.6 : 2.1));
    out.push('</g>');
    const gridLabel = (v) => (v === 0 ? { fill: C.ink, weight: 600 } : { fill: C.pencil });
    for (const x of g.xs) out.push(text(X(x) + gl * 0.35, labelTop, formatAddress(x, 'x'), { size: gl, spacing: 0.4, rotate: -90, anchor: 'end', ...gridLabel(x) }));
    for (const y of g.ys) out.push(text(colX, Y(y) + gl * 0.35, formatAddress(y, 'y'), { size: gl, spacing: 0.4, anchor: 'end', ...gridLabel(y) }));
    // mile ruler
    const rx = X(ext.west + 800), ry = Y(ext.south) - k * 0.35;
    out.push(`<line x1="${rx}" x2="${rx + 4 * k}" y1="${ry}" y2="${ry}" stroke="${C.ink}" stroke-width="1.2"/>`);
    for (let i = 0; i <= 4; i++) out.push(`<line x1="${rx + i * k}" x2="${rx + i * k}" y1="${ry - (i % 4 === 0 ? 6 : 4)}" y2="${ry}" stroke="${C.ink}" stroke-width="1.2"/>`);
    out.push(text(rx, ry - 9, '0', { size: 7.5 * T, anchor: 'middle' }));
    out.push(text(rx + 4 * k, ry - 9, '4 MI', { size: 7.5 * T, anchor: 'middle' }));

    const lgs = 9 * T;
    const dot = `<circle r="3.2" fill="${C.ink}" stroke="${C.paper}" stroke-width="1.4"/>`;
    const hollow = `<circle r="2.8" fill="${C.paper}" stroke="${C.ink}" stroke-width="1.2"/>`;
    if (isPlate) {
      // one line: the ramp as ten touching squares with every other edge labeled, then the stations
      let lx = 60;
      const y = 203;
      const lead = 'Ground at 11:30 a.m., summer median:';
      out.push(text(lx, y, lead, { size: lgs, fill: C.pencil }));
      lx += textWidth(lead, lgs) + 8;
      const cwid = 13;
      const ls2 = lgs * 0.9;
      out.push(text(lx, y, `${E[0]}`, { size: ls2, fill: C.pencil }));
      lx += textWidth(`${E[0]}`, ls2) + 4;
      ramp.forEach((c, i) => out.push(`<rect x="${lx + i * cwid}" y="${y - lgs * 0.82}" width="${cwid}" height="${lgs}" fill="${c}"/>`));
      out.push(text(lx + ramp.length * cwid + 4, y, `${E.at(-1)} °F`, { size: ls2, fill: C.pencil }));
      lx += textWidth(`${E.at(-1)} °F`, ls2) + 4;
      lx += ramp.length * cwid + 14;
      out.push(`<g transform="translate(${lx + 4} ${y - lgs * 0.35})">${dot}</g>`);
      out.push(text(lx + 11, y, 'accessible station', { size: lgs, fill: C.pencil }));
      lx += 11 + textWidth('accessible station', lgs) + 12;
      out.push(`<g transform="translate(${lx + 4} ${y - lgs * 0.35})">${hollow}</g>`);
      out.push(text(lx + 11, y, 'not accessible', { size: lgs, fill: C.pencil }));
    } else {
      const label = (b) => (b === 0 ? `Under ${E[0]} °F` : b === ramp.length - 1 ? `${E.at(-1)} °F or more` : `${E[b - 1]}–${E[b]} °F`);
      out.push(legendBox([
        ['head', 'Ground at 11:30 a.m., summer median'],
        ...ramp.map((c, b) => [sw(c), label(b)]).reverse(),
        ['gap'],
        [dot, 'Accessible station'],
        [hollow, 'Not accessible'],
      ], { x: rx, bottom: Y(ext.south) - k, k, size: lgs * 0.92 }));
    }
  }
  if (isMap) {
    return svg(out.join(''), { label: mapLabel(data), viewBox: `60 184 ${Math.ceil(colX + 4 - 60)} 1114`, align: 'xMinYMin meet' })
      .replace('<svg ', `<svg data-top="${labelTop - 184}" data-bottom="${fy1 - 184}" data-ftop="${+(fy0 - 184).toFixed(2)}" data-ppm="${+k.toFixed(3)}" `);
  }

  // ---------- margin column (plate), chart or inset (day page) ----------
  const mx = isPlate ? Math.round(colX + 38) : isChart ? 2 : 0;
  const cw = isChart ? 390 : W_COL;
  const title = (y, str) => out.push(text(mx, y, str, { size: 10.5 * T, weight: 600, spacing: 1 }));
  const ns = 10.5, nh = 14;
  const note = (y, str) => out.push(text(mx, y, str, { size: ns, font: SERIF, italic: true, fill: C.pencil }));
  let uy = 0;

  if (isPlate || isChart) {
    const cs = isChart ? 8.6 : 7.4;
    if (isPlate) {
      uy = Math.round(labelTop + 10.5 * T * 0.72);
      title(uy, CHART_TITLE.toUpperCase());
      const lines = wrap(CHART_NOTE, Math.floor(cw / (ns * 0.45)));
      lines.forEach((l, i) => note(uy + (i + 1) * nh + 4, l));
      uy += lines.length * nh + 18;
    } else uy = 4;
    // 1. one bar per class: residents (thousands), the share within a step-free half mile in ink
    const cls = [...data.classes].reverse(); // hottest first
    const maxPop = Math.max(...cls.map((c) => c.pop));
    const labW = 29 + textWidth(classLabel(CL, 0), cs, { weight: 500 }) + 8;
    const rightW = textWidth('100% · 0.00 mi', cs) + 6;
    const bx = mx + labW, bw = cw - labW - rightW;
    const rh = isChart ? 22 : 17, bh = isChart ? 12 : 9.5;
    cls.forEach((c, n) => {
      const y = uy + n * rh;
      const bands = ramp.map((_, b) => b).filter((b) => clsOfBand(b) === c.k);
      bands.forEach((b, m) => out.push(`<rect x="${mx + m * 5}" y="${f1(y + 1)}" width="5" height="${bh - 2}" fill="${ramp[b]}"/>`));
      out.push(text(mx + bands.length * 5 + 4, y + bh * 0.8, classLabel(CL, c.k).replace(' or more', '+'), { size: cs, weight: 500, fill: C.ink }));
      const w = (c.pop / maxPop) * bw, wn = (c.pop * c.near / maxPop) * bw;
      const bars = `<rect x="${f1(bx)}" y="${y}" width="${f1(w)}" height="${bh}" fill="${C.fog}"/><rect x="${f1(bx)}" y="${y}" width="${f1(wn)}" height="${bh}" fill="${C.ink}"/>`;
      if (hooks) {
        const cd = {
          name: classLabel(CL, c.k),
          aside: 'ground at home',
          big: [pct(c.near), 'live within a step-free half-mile walk of an accessible station'],
          bar: { frac: c.near, segs: [[0, 1, C.ink]], left: `${people(c.pop)} residents`, right: `half walk ${c.walk.toFixed(1)} mi or more` },
        };
        out.push(`<g data-kind="card" data-tip="${esc(cd.name)}" data-name="${esc(cd.name)}" data-hl="c${c.k}" data-card="${attr(cd)}">${bars}<rect x="${mx}" y="${y - (rh - bh) / 2}" width="${cw}" height="${rh}" fill="transparent"/></g>`);
      } else out.push(bars);
      out.push(text(bx + w + 5, y + bh * 0.8, `${pct(c.near)} · ${c.walk.toFixed(1)} mi`, { size: cs, fill: C.pencil }));
    });
    uy += cls.length * rh + 4;
    out.push(text(bx, uy + cs, 'Bar: residents; ink: within a step-free ½ mile. Right: that share, median walk', { size: cs * 0.88, fill: C.pencil }));
    uy += cs + 18;

    // 2. each side of the city: the median ground under its residents, on a °F axis
    const sides = data.sides;
    const sLab = textWidth('Far Southwest Side', cs) + 8;
    const ax0 = mx + sLab, ax1 = mx + cw - textWidth('100%', cs) - 34;
    const t0 = 92, t1 = 102;
    const AX = (v) => ax0 + ((v - t0) / (t1 - t0)) * (ax1 - ax0);
    const sh = isChart ? 16 : 12.5;
    out.push(text(mx, uy, 'BY SIDE', { size: cs * 0.9, weight: 600, spacing: 0.6 }));
    out.push(text(ax1 + 34 + textWidth('100%', cs), uy, 'step-free ½ mi', { size: cs * 0.85, fill: C.pencil, anchor: 'end' }));
    uy += 8;
    for (let v = t0; v <= t1; v += 2) {
      out.push(`<line x1="${f1(AX(v))}" x2="${f1(AX(v))}" y1="${uy}" y2="${f1(uy + sides.length * sh)}" stroke="${C.rule}" stroke-width="0.8"/>`);
      out.push(text(f1(AX(v)), f1(uy + sides.length * sh + cs + 2), `${v}${v === t1 ? ' °F' : ''}`, { size: cs * 0.85, fill: C.pencil, anchor: 'middle' }));
    }
    sides.forEach((r, n) => {
      const y = uy + n * sh + sh / 2;
      out.push(text(mx, y + cs * 0.35, r.side, { size: cs, fill: C.ink }));
      out.push(`<line x1="${f1(AX(t0))}" x2="${f1(AX(r.median))}" y1="${f1(y)}" y2="${f1(y)}" stroke="${C.frame}" stroke-width="0.8"/>`);
      const dotEl = `<circle cx="${f1(AX(r.median))}" cy="${f1(y)}" r="${isChart ? 4.6 : 3.8}" fill="${ramp[band(r.median)]}" stroke="${C.ink}" stroke-width="0.8"/>`;
      if (hooks) {
        const cd = {
          name: r.side,
          big: [deg(r.median), 'half its residents live on ground this hot or cooler'],
          meter: meter({ value: r.median }),
          foot: [`${pct(r.hot)} on ${CL.at(-1)} °F or more`, `${pct(r.near)} step-free ½ mi`],
        };
        out.push(`<g data-kind="card" data-tip="${esc(r.side)}" data-name="${esc(r.side)}" data-card="${attr(cd)}">${dotEl}<rect x="${mx}" y="${f1(y - sh / 2)}" width="${cw}" height="${sh}" fill="transparent"/></g>`);
      } else out.push(dotEl);
      out.push(text(mx + cw, y + cs * 0.35, pct(r.near), { size: cs, fill: C.pencil, anchor: 'end' }));
    });
    uy += sides.length * sh + cs + 6;
    if (isChart) {
      return svg(out.join(''), { label: chartLabel(data), viewBox: `0 0 ${cw + 6} ${Math.ceil(uy + 4)}`, align: 'xMinYMin meet' });
    }
  }

  // ---------- inset: two windows of one mile, sixteen squares a side, hairlines between ----------
  const ty = uy + 26;
  const iw = isInset ? 390 : W_COL;
  const gapW = isInset ? 18 : 14;
  const side = (iw - gapW) / 2;
  const ki = side; // px per mile
  const hairline = isInset ? 0.8 : 0.6;
  const labH = isInset ? 30 : 26, footH = isInset ? 34 : 30;
  if (isPlate) title(ty, `${INSET_TITLE.toUpperCase()}, ×${(ki / k).toFixed(0)}`);
  const ix = isInset ? 0 : mx, iy = isInset ? 0 : ty + 12;
  const ls = isInset ? 9.5 : 8;
  Object.values(data.windows).forEach((w, n) => {
    const [a, , , d] = win(w);
    const x0 = ix + n * (side + gapW), y0 = iy + labH;
    const FX = (m) => x0 + (m - a) * ki, FY = (m) => y0 + (d - m) * ki;
    out.push(text(x0, iy + ls, w.name.toUpperCase(), { size: ls, weight: 600, spacing: 0.6 }));
    out.push(text(x0, iy + ls * 2.3, w.place, { size: ls, fill: C.pencil }));
    out.push(`<rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(side)}" height="${f1(side)}" fill="${C.paper}"/>`);
    const inWin = (q) => q.i >= w.i0 && q.i < w.i0 + 16 && q.j >= w.j0 && q.j < w.j0 + 16;
    out.push(drawSquares(FX, FY, ki, { gap: hairline, filter: inWin }));
    if (hooks) {
      const cells = squares.filter(inWin).map((q) => `<g data-kind="card" data-tip="${esc(w.name)}" data-name="${esc(w.name)}" data-card="${attr({ name: w.name, aside: `${addr((q.j + 0.5) * S, 'y')} · ${addr((q.i + 0.5) * S, 'x')}`, big: [deg(q.f), 'this sixteenth of a mile, summer mornings'], meter: meter({ value: q.f }) })}"><rect x="${f1(FX(q.i * S))}" y="${f1(FY((q.j + 1) * S))}" width="${f1(S * ki)}" height="${f1(S * ki)}" fill="transparent"/></g>`);
      out.push(`<g>${cells.join('')}</g>`);
    }
    out.push(stationMarks(FX, FY, isInset ? 4 : 3.2, win(w)));
    const fy = y0 + side;
    out.push(text(x0, fy + ls * 1.9, `${deg(w.mean)} on average`, { size: ls * 1.15, weight: 600 }));
    out.push(text(x0, fy + ls * 3.3, `${pct(w.b_near)} of ${people(w.b_pop)} residents step-free ½ mi`, { size: ls * 0.92, fill: C.pencil }));
  });
  const ih = labH + side + footH;
  if (isInset) {
    const [c, r] = Object.values(data.windows);
    return svg(out.join(''), { label: `One mile in ${c.name} beside one mile in ${r.name}, pixel by pixel: ${deg(c.mean)} against ${deg(r.mean)} on summer mornings.`, viewBox: `0 0 ${iw} ${Math.ceil(ih)}`, align: 'xMidYMid meet' })
      .replace('<svg ', `<svg data-ppm="${+ki.toFixed(3)}" `);
  }

  // plate: Findings close the column
  let fy = iy + ih + 30;
  title(fy, 'FINDINGS');
  for (const l of wrap(data.finding, Math.floor(W_COL / (ns * 0.45)))) note((fy += nh) + 4, l);
  fy += 10;
  const bs = 9.5, bh2 = 12.6;
  for (const para of data.findings ?? []) {
    for (const l of wrap(para, Math.floor(W_COL / (bs * 0.46)))) out.push(text(mx, (fy += bh2), l, { size: bs, font: SERIF }));
    fy += 5;
  }

  // data ledger, under the map
  const lx = fx0;
  let dy = Math.round(fy1) + 34;
  out.push(text(lx, dy, 'DATA LEDGER', { size: 10.5 * T, weight: 600, spacing: 1 }));
  const ledger = [
    ['GROUND', `USGS Landsat 8 and 9, Collection 2 Level-2 surface temperature: median of ${s.mornings} clear mornings, June–August 2024–2026`],
    ['SQUARES', `1/16 mile on the address grid (50 numbers), mean of the 30 m pixels inside; thermal band sensed at 100 m`],
    ['WALK', `Step-free, © OpenStreetMap contributors (ODbL), 1 Nov 2026; ${s.accessible} accessible stations (Plate XXIV)`],
    ['PEOPLE', '2020 Census blocks, each in its square'],
    ['CAVEAT', 'The ground (roofs, pavement, grass) at about 11:30 a.m., not the air; clear days only'],
    ['LIMITS', 'City of Chicago, Boundaries – City · qqq8-j68g'],
  ];
  dy += 18;
  for (const [kk, v] of ledger) {
    out.push(text(lx, dy, kk, { size: 8.5, fill: C.pencil, spacing: 0.6 }));
    out.push(text(lx + 64, dy, v, { size: 9.5, font: SERIF }));
    dy += 13.5;
  }
  return svg(out.join(''), { label: mapLabel(data) });
}

const chartLabel = (d) => {
  const hot = d.classes.at(-1), cool = d.classes[0];
  return `Residents by the summer ground temperature of their square: on the hottest ground, ${Math.round(hot.near * 100)}% live within a step-free half-mile walk of an accessible station; on the coolest, ${Math.round(cool.near * 100)}%.`;
};
const mapLabel = (d) => {
  const sw = d.sides.at(-1), c = d.sides[0];
  return `Plate XXIX, Hot Ground, Long Walk: Chicago's ground on summer mornings in squares of a sixteenth of a mile, from Landsat; ${sw.side} ${Math.round(sw.median)} °F, ${c.side} ${Math.round(c.median)} °F at the median; accessible 'L' stations marked.`;
};
