// Plate XXVI · As Wide as the Walk · Day 26 Water
import { C, SERIF, esc, text, textWidth, legendBox, wrap, frame, svg } from '../lib/plate.js';
import { gridLines, formatAddress, toMiles } from '../lib/grid.js';

// variant 'plate': the full 1080 x 1350 plate (export, download).
// variant 'map': the map alone, with hover hooks, for the day page's left column.
// variant 'chart': the rivers pulled straight, as wide as the walk, with a tick at every crossing.
// variant 'inset': Goose Island and downtown, closer (the page crops it to the box; data-north).
// Every 25 meters of river the notebook measures the shortest walk from the nearest street on one bank
// to the nearest street on the other. The ribbon is that walk drawn across the river, half on each
// side, at the scale of the map. It arrives in pieces, one per stretch between two crossings, as rings
// of thousandths of a mile from State & Madison; the water itself (data.river) comes the same way.

// the walk in one tone, the water in another: gray, or the two blues of color mode
const TONES = {
  gray: { walk: '#A9A7A0', water: C.ink, other: C.frame },
  color: { walk: '#A9C3CF', water: '#1F4E66', other: '#B9C4C9' },
};

export const CHART_TITLE = 'The rivers, pulled straight';
export const CHART_NOTE = 'Each river laid along a line, as wide as the walk across it, one scale along and across. Ticks: places to walk across. Numbers: the median walk';
export const INSET_TITLE = 'Inset · Around Goose Island';

const W_COL = 300;
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const longDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};
const f1 = (v) => (+v).toFixed(1);
const fmt = (v) => Math.round(v).toLocaleString('en-US');
const mi1 = (v) => `${v.toFixed(1)} mi`;
// residents rounded for the cards: to ten below 1,000, to the hundred above
const people = (v) => (v < 1000 ? fmt(Math.round(v / 10) * 10) : fmt(Math.round(v / 100) * 100));

export const stretchesOf = (d) => d.stretches.map((r, i) => ({ ...Object.fromEntries(d.stretchCols.map((c, j) => [c, r[j]])), i }));
export const samplesOf = (d) => d.samples.map((r) => Object.fromEntries(d.sampleCols.map((c, j) => [c, r[j]])));
// "Harrison Street to Roosevelt Road"; a stretch that starts or ends without a crossing names what is there
const ENDS = {
  nb: ['City limit', 'Wolf Point'], sb: ['Wolf Point', 'the Ship Canal'], ssc: ['South Branch', 'the city limit'], main: ['Lake Michigan', 'Wolf Point'],
  nsc: ['City limit', 'the North Branch'], nbc: ['North Branch', 'the North Branch'], sf: ['Head of the creek', 'the South Branch'], cal: ['Lake Michigan', 'the city limit'],
};
export const stretchName = (t) => `${t.a ?? ENDS[t.reach][0]} to ${t.b ?? ENDS[t.reach][1]}`;

// the chart's two rows: reaches in order along each line
const ROWS = [['nb', 'sb', 'ssc'], ['cal', 'nsc', 'main', 'nbc', 'sf']];
const SHORT = { nb: 'North Branch', sb: 'South Branch', ssc: 'Ship Canal', cal: 'Calumet River', nsc: 'N. Shore Ch.', main: 'Main Stem', nbc: 'N. Br. Canal', sf: 'Bubbly Cr.' };

// the inset's window, miles from State & Madison
const WIN = { cx: -0.9, cy: 0.72, rx: 1.68, ry: 2.1 };

export function renderDay26(data, { mode = 'gray', variant = 'plate' } = {}) {
  const { summary: s, boundary = [] } = data;
  const out = [];
  const isPlate = variant === 'plate';
  const isMap = variant === 'map';
  const isChart = variant === 'chart';
  const isInset = variant === 'inset';
  const hooks = isMap || isChart || isInset;
  const T = isMap || isChart ? 1.3 : 1.15;
  const color = mode === 'color';
  const tone = TONES[color ? 'color' : 'gray'];
  const stretches = stretchesOf(data);
  const uid = `d26-${variant}-${mode}`;
  const attr = (o) => esc(JSON.stringify(o)).replace(/"/g, '&quot;');
  const ring = (rg, fx, fy) => 'M' + rg.map(([x, y]) => `${f1(fx(x))},${f1(fy(y))}`).join('L') + 'Z';
  const flat = (rings, FX, FY) => rings.map((r) => {
    let p = '';
    for (let i = 0; i < r.length; i += 2) p += `${i ? 'L' : 'M'}${f1(FX(r[i] / 1000))},${f1(FY(r[i + 1] / 1000))}`;
    return p + 'Z';
  }).join('');
  const label = (k) => data.reaches[k].label;

  const stretchCard = (t) => ({
    name: stretchName(t),
    aside: label(t.reach),
    big: [mi1(t.max).replace(' ', '\u00a0'), 'the longest walk from one bank to the other'],
    bar: { frac: Math.min(1, t.max / s.max), segs: [[0, 1, tone.walk]], left: `half of it takes ${t.median.toFixed(2)} mi or more`, right: `widest ${mi1(s.max)}` },
    foot: [`${people(t.pop)} residents within ½ mile`, `${mi1(t.miles)} of river`],
  });
  const ideaCard = (r, i) => ({
    num: { text: String(i + 1), fill: C.ink, on: '#fff' },
    name: 'With a footbridge here',
    aside: label(r.reach),
    big: [`${r.before.toFixed(1)}\u00a0→\u00a0${mi1(r.after).replace(' ', '\u00a0')}`, 'the walk across at this spot'],
    foot: [`${people(r.gainers)} residents gain ¼ mile or more`, ''],
  });
  const closedCard = (r) => ({
    name: `${r.name} bridge`,
    aside: 'closed',
    big: [`until ${r.until}`, 'closed to people walking while it is rebuilt'],
    foot: [`Beside it, ${mi1(r.before)} across now; ${mi1(r.after)} once it opens`, ''],
  });

  // the ribbon, one piece per stretch (a hairline of the same tone closes the seams), then the same
  // pieces again as unseen hover targets in a group of their own
  const fills = (FX, FY) => stretches.map((t) => `<g data-keys="t${t.i}" pointer-events="none"><path d="${flat(data.ribbon[t.i], FX, FY)}" fill="${tone.walk}" stroke="${tone.walk}" stroke-width="0.4" stroke-linejoin="round"/></g>`).join('');
  const targets = (FX, FY) => '<g>' + stretches.map((t) => `<g class="terr" data-kind="card" data-id="t${t.i}" data-tip="${esc(stretchName(t))}" data-name="${esc(stretchName(t))}" data-card="${attr(stretchCard(t))}"><path d="${flat(data.ribbon[t.i], FX, FY)}" fill="${C.ink}" fill-opacity="0"/></g>`).join('') + '</g>';
  const waterPath = (FX, FY, sw) => `<path d="${flat(data.otherWater ?? [], FX, FY)}" fill="${tone.other}" fill-rule="evenodd" stroke="${tone.other}" stroke-width="${sw}" pointer-events="none"/><path d="${flat(data.river, FX, FY)}" fill="${tone.water}" fill-rule="evenodd" stroke="${tone.water}" stroke-width="${sw}" stroke-linejoin="round" pointer-events="none"/>`;
  const closedMark = (r) => `<circle r="${r}" fill="${C.paper}" stroke="${C.ink}" stroke-width="${f1(r * 0.28)}"/><path d="M${f1(-r * 0.5)},${f1(-r * 0.5)}L${f1(r * 0.5)},${f1(r * 0.5)}M${f1(-r * 0.5)},${f1(r * 0.5)}L${f1(r * 0.5)},${f1(-r * 0.5)}" stroke="${C.ink}" stroke-width="${f1(r * 0.28)}"/>`;
  const ideaMark = (i, r) => `<circle r="${r}" fill="${C.paper}" stroke="${C.ink}" stroke-width="0.9" stroke-dasharray="${f1(r * 0.5)} ${f1(r * 0.32)}"/>` + text(0, f1(r * 0.42), String(i + 1), { size: r * 1.18, weight: 600, anchor: 'middle' });
  const spots = (FX, FY, rc, ri) => {
    const o = [];
    data.closed.forEach((r) => o.push(`<g${hooks ? ` data-kind="card" data-tip="${esc(r.name)}" data-name="${esc(r.name)}" data-card="${attr(closedCard(r))}"` : ''} transform="translate(${f1(FX(r.x))} ${f1(FY(r.y))})">${hooks ? `<circle r="${rc + 4}" fill="transparent"/>` : ''}${closedMark(rc)}</g>`));
    data.ideas.forEach((r, i) => o.push(`<g${hooks ? ` data-kind="card" data-tip="footbridge ${i + 1}" data-name="footbridge ${i + 1}" data-card="${attr(ideaCard(r, i))}"` : ''} transform="translate(${f1(FX(r.x))} ${f1(FY(r.y))})">${ideaMark(i, ri)}</g>`));
    return o.join('');
  };

  if (isPlate) out.push(frame({
    plate: 'XXVI', chapter: 'THE POSSIBLE', day: 26, theme: 'WATER',
    title: 'As Wide as the Walk',
    subtitle: 'Chicago’s rivers, drawn as wide as the walk from one bank to the other.',
  }));

  // ---------- main map: the extent of Plates II–XXV ----------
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

  if (isPlate || isMap) {
    out.push(`<defs><clipPath id="${uid}-map"><rect x="${fx0}" y="${fy0}" width="${fx1 - fx0}" height="${fy1 - fy0}"/></clipPath></defs>`);
    out.push(`<g clip-path="url(#${uid}-map)">`);
    if (boundary.length) out.push(`<path d="${boundary.map((r) => ring(r, X, Y)).join('')}" fill="${C.ground}" fill-rule="evenodd"/>`);
    const gg = [];
    for (const x of g.xs) gg.push(`<line x1="${X(x)}" x2="${X(x)}" y1="${fy0}" y2="${fy1}" stroke="${x === 0 ? C.pencil : C.grid}" stroke-width="${x === 0 ? 0.8 : 0.6}" opacity="${x === 0 ? 0.8 : 0.55}"/>`);
    for (const y of g.ys) gg.push(`<line x1="${fx0}" x2="${fx1}" y1="${Y(y)}" y2="${Y(y)}" stroke="${y === 0 ? C.pencil : C.grid}" stroke-width="${y === 0 ? 0.8 : 0.6}" opacity="${y === 0 ? 0.8 : 0.55}"/>`);
    out.push(`<g pointer-events="none">${gg.join('')}</g>`);
    out.push(fills(XM, YM));
    out.push(waterPath(XM, YM, isMap ? 0.7 : 0.5));
    if (hooks) out.push(targets(XM, YM));
    out.push(`<rect x="${f1(XM(WIN.cx - WIN.rx))}" y="${f1(YM(WIN.cy + WIN.ry))}" width="${f1(2 * WIN.rx * k)}" height="${f1(2 * WIN.ry * k)}" fill="none" stroke="${C.ink}" stroke-width="0.8" pointer-events="none"${isMap ? ` data-inset-frame data-y0="${YM(0).toFixed(2)}"` : ''}/>`);
    // names of the rivers
    const ls = 7.5 * T;
    const name = (x, y, t, anchor = 'start') => t.split('|').forEach((l, i) => out.push(text(f1(XM(x)), f1(YM(y) + i * ls * 1.2), l, { size: ls, fill: C.pencil, anchor, halo: C.paper, spacing: 0.4 })));
    out.push('<g pointer-events="none">');
    name(-2.2, 6.0, 'NORTH BRANCH');
    name(-4.5, 10.1, 'NORTH SHORE|CHANNEL', 'end');
    name(-6.1, -3.3, 'SANITARY AND|SHIP CANAL', 'end');
    name(-2.4, -2.0, 'SOUTH BRANCH', 'end');
    name(3.7, -10.6, 'CALUMET RIVER', 'end');
    out.push('</g>');
    out.push(spots(XM, YM, isMap ? 4.2 : 3.2, isMap ? 7 : 5.6));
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
    const swWalk = `<rect x="-6" y="-4.5" width="12" height="9" fill="${tone.walk}"/>`;
    const swWater = `<line x1="-7" x2="7" y1="0" y2="0" stroke="${tone.water}" stroke-width="2"/>`;
    if (isPlate) {
      let lx = 60;
      const y = 203;
      const item = (mark, lab, wMark = 14) => {
        out.push(`<g transform="translate(${lx + 6} ${y - lgs * 0.35})">${mark}</g>`);
        out.push(text(lx + wMark + 3, y, lab, { size: lgs, fill: C.pencil }));
        lx += wMark + 3 + textWidth(lab, lgs) + 14;
      };
      item(swWater, 'the water', 15);
      item(swWalk, 'the walk from street to street across it, at map scale');
      item(`<line x1="-7" x2="7" stroke="${tone.other}" stroke-width="2"/>`, 'not measured', 15);
      item(closedMark(4), 'bridge closed for rebuilding');
      item(ideaMark(0, 5.6), 'where one footbridge would help most', 15);
    } else {
      out.push(legendBox([
        [swWater, 'The water'],
        [swWalk, 'The walk across it, street to street, drawn at map scale'],
        [`<line x1="-7" x2="7" stroke="${tone.other}" stroke-width="2"/>`, 'Other water, not measured'],
        ['gap'],
        [closedMark(4.4), 'Bridge closed for rebuilding'],
        [ideaMark(0, 6.4), 'Where one footbridge would help most'],
      ], { x: rx, bottom: Y(ext.south) - k, k, size: lgs }));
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
    const cs = isChart ? 8.6 : 7.2;
    if (isPlate) {
      uy = Math.round(labelTop + 10.5 * T * 0.72);
      title(uy, CHART_TITLE.toUpperCase());
      const lines = wrap(CHART_NOTE, Math.floor(cw / (ns * 0.45)));
      lines.forEach((l, i) => note(uy + (i + 1) * nh + 4, l));
      uy += lines.length * nh + 16;
    } else uy = 2;
    const samples = samplesOf(data);
    const by = Object.fromEntries(data.reachOrder.map((r) => [r, samples.map((p, i) => ({ ...p, i })).filter((p) => p.reach === r)]));
    const step = data.step / 1609.344;
    const span = (r) => [by[r][0].s - step / 2, by[r].at(-1).s + step / 2];
    const len = (r) => span(r)[1] - span(r)[0];
    const gapMi = [0.5, 1.15];
    const rowLen = ROWS.map((rs, j) => rs.reduce((n, r) => n + len(r), 0) + (rs.length - 1) * gapMi[j]);
    const kc = cw / Math.max(...rowLen); // px per mile, along and across
    ROWS.forEach((rs, j) => {
      const half = Math.max(...rs.flatMap((r) => by[r].map((p) => p.width))) / 2;
      const cy = uy + half * kc + 2;
      let cx = mx;
      for (const r of rs) {
        const [a] = span(r);
        const CX = (v) => cx + (v - a) * kc;
        // the water, then each stretch as wide as its walk
        for (const t of stretches.filter((q) => q.reach === r)) {
          const ps = by[r].filter((p) => p.stretch === t.i);
          const x0 = CX(ps[0].s - step / 2), x1 = CX(ps.at(-1).s + step / 2);
          // in pieces where the river leaves the city and comes back
          const parts = [];
          for (const p of ps) { const last = parts.at(-1); if (last && p.s - last.at(-1).s < 2 * step) last.push(p); else parts.push([p]); }
          const path = parts.map((q) => {
          const up = [[CX(q[0].s - step / 2), q[0].width * kc / 2], ...q.map((p) => [CX(p.s), p.width * kc / 2]), [CX(q.at(-1).s + step / 2), q.at(-1).width * kc / 2]];
          return 'M' + up.map(([x, h]) => `${f1(x)},${(cy - h).toFixed(2)}`).join('L') + 'L' + up.slice().reverse().map(([x, h]) => `${f1(x)},${(cy + h).toFixed(2)}`).join('L') + 'Z';
          }).join('');
          out.push(`<path d="${path}" fill="${tone.walk}" stroke="${tone.walk}" stroke-width="0.3" pointer-events="none"/>`);
          if (hooks) out.push(`<g class="terr" data-kind="card" data-id="t${t.i}" data-hl="t${t.i}" data-tip="${esc(stretchName(t))}" data-name="${esc(stretchName(t))}" data-card="${attr(stretchCard(t))}"><path d="${path}" fill="${C.ink}" fill-opacity="0"/><rect x="${f1(x0)}" y="${f1(cy - 8)}" width="${f1(x1 - x0)}" height="16" fill="transparent"/></g>`);
        }
        out.push(`<line x1="${f1(cx)}" x2="${f1(CX(span(r)[1]))}" y1="${f1(cy)}" y2="${f1(cy)}" stroke="${tone.water}" stroke-width="0.9" pointer-events="none"/>`);
        for (const [rr, v] of data.crossings) if (rr === r && v >= span(r)[0] && v <= span(r)[1]) out.push(`<line x1="${f1(CX(v))}" x2="${f1(CX(v))}" y1="${f1(cy - 3.4)}" y2="${f1(cy + 3.4)}" stroke="${C.ink}" stroke-width="0.6" pointer-events="none"/>`);
        cx += (len(r) + gapMi[j]) * kc;
      }
      // names under the row, stepping down where a short river's name would touch the next
      let lx = mx, ends = -1e9, low = false;
      const base = cy + half * kc + cs + 2;
      let drop = 0;
      for (const r of rs) {
        const str = len(r) * kc > textWidth(label(r), cs) ? label(r) : SHORT[r];
        const w = textWidth(str, cs);
        let x = Math.min(lx, mx + cw - Math.max(w, textWidth('0.00 mi', cs * 0.88)));
        low = x < ends + 4 ? !low : false;
        out.push(text(f1(x), f1(base + (low ? cs * 2.6 : 0)), str, { size: cs, fill: C.ink, weight: 500 }));
        out.push(text(f1(x), f1(base + cs * 1.12 + (low ? cs * 2.6 : 0)), `${data.reaches[r].median.toFixed(2)} mi`, { size: cs * 0.88, fill: C.pencil }));
        ends = low ? ends : x + Math.max(w, textWidth('0.00 mi', cs * 0.88));
        if (low) drop = cs * 2.6;
        lx += (len(r) + gapMi[j]) * kc;
      }
      uy = base + cs * 1.3 + drop + (j === 0 ? 8 : 2);
    });
    // the scale, along and across
    {
      uy += cs + 4;
      const rw = kc * 2;
      out.push(`<path d="M${mx},${f1(uy - cs * 0.35)}h${f1(rw)}M${mx},${f1(uy - cs * 0.35 - 3)}v6M${f1(mx + rw)},${f1(uy - cs * 0.35 - 3)}v6" fill="none" stroke="${C.ink}" stroke-width="0.8"/>`);
      out.push(text(f1(mx + rw + 6), f1(uy), '2 miles, along and across', { size: cs, fill: C.pencil }));
      uy += 4;
    }
    if (isChart) {
      return svg(out.join(''), { label: `Chicago’s rivers pulled straight and drawn as wide as the walk across: half of their length takes ${s.median.toFixed(1)} miles or more; the widest stretch takes ${s.max.toFixed(1)}.`, viewBox: `0 0 ${cw + 6} ${Math.ceil(uy + 4)}`, align: 'xMinYMin meet' });
    }
  }

  // ---------- inset ----------
  const ty = uy + 28;
  const iw = isInset ? 390 : W_COL;
  const ki = iw / (2 * WIN.rx);
  const ihPlate = 2 * WIN.ry * ki;
  const span2 = isInset ? 3.4 : WIN.ry; // the page's inset is drawn taller and cropped (data-north)
  const north = WIN.cy + span2, south = WIN.cy - span2;
  const ix = isInset ? 0 : mx, iy = isInset ? 0 : ty + 12;
  if (isPlate) title(ty, `${INSET_TITLE.toUpperCase()}, ×${(ki / k).toFixed(1).replace(/\.0$/, '')}`);
  const IX = (m) => ix + (m - (WIN.cx - WIN.rx)) * ki, IY = (m) => iy + (north - m) * ki;
  const ih = (north - south) * ki;
  out.push(`<defs><clipPath id="${uid}-in"><rect x="${ix}" y="${iy}" width="${iw}" height="${f1(ih)}"/></clipPath></defs>`);
  out.push(`<g clip-path="url(#${uid}-in)"><rect x="${ix}" y="${iy}" width="${iw}" height="${f1(ih)}" fill="${C.paper}"/>`);
  if (boundary.length) out.push(`<path d="${boundary.map((r) => ring(r, (v) => IX(toMiles(v, 'x')), (v) => IY(toMiles(v, 'y')))).join('')}" fill="${C.ground}" fill-rule="evenodd"/>`);
  {
    const gg = [];
    for (let v = Math.ceil(WIN.cx - WIN.rx); v <= WIN.cx + WIN.rx; v++) gg.push(`<line x1="${f1(IX(v))}" x2="${f1(IX(v))}" y1="${iy}" y2="${f1(iy + ih)}" stroke="${v === 0 ? C.pencil : C.grid}" stroke-width="${v === 0 ? 0.8 : 0.6}"/>`);
    for (let v = Math.ceil(south); v <= north; v++) gg.push(`<line x1="${ix}" x2="${ix + iw}" y1="${f1(IY(v))}" y2="${f1(IY(v))}" stroke="${v === 0 ? C.pencil : C.grid}" stroke-width="${v === 0 ? 0.8 : 0.6}"/>`);
    out.push(`<g pointer-events="none">${gg.join('')}</g>`);
    out.push(fills(IX, IY));
    out.push(waterPath(IX, IY, 0.4));
    if (hooks) out.push(targets(IX, IY));
    // crossings: a paper bar over the water, named where there is room
    const fs = isInset ? 7.8 : 6.6;
    const placed = [];
    const hit = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
    for (const r of [...data.closed, ...data.ideas]) placed.push([IX(r.x) - 8, IY(r.y) - 8, IX(r.x) + 8, IY(r.y) + 8]);
    const named = [];
    const tag = (x, y, str, weight, off = 8) => {
      const w = textWidth(str, fs, { weight });
      const box = [[x + off, 'start', x + off, x + off + w], [x - off, 'end', x - off - w, x - off]].map(([tx, a, b0, b1]) => ({ tx, a, b: [b0 - 1, y - fs * 0.6, b1 + 1, y + fs * 0.6] }))
        .find(({ b }) => b[0] > ix + 2 && b[2] < ix + iw - 2 && b[1] > iy + 2 && b[3] < iy + ih - 2 && !placed.some((p) => hit(p, b)));
      if (!box) return;
      placed.push(box.b);
      named.push(text(f1(box.tx), f1(y + fs * 0.35), str, { size: fs, weight, anchor: box.a, halo: C.paper }));
    };
    for (const r of data.closed) tag(IX(r.x), IY(r.y), `${r.name.replace(/ (Street|Avenue)$/, '')} (closed)`, 600, 10);
    for (const [, , nm, x, y] of data.crossings) {
      const px = IX(x), py = IY(y);
      if (px < ix + 2 || px > ix + iw - 2 || py < iy + 2 || py > iy + ih - 2) continue;
      out.push(`<circle cx="${f1(px)}" cy="${f1(py)}" r="${isInset ? 2 : 1.6}" fill="${C.paper}" stroke="${C.ink}" stroke-width="0.7" pointer-events="none"/>`);
      if (/Street|Avenue|Road|Drive|Boulevard|Goose/.test(nm)) tag(px, py, nm.replace(/ (Street|Avenue|Road|Drive|Boulevard)$/, '').replace('DuSable Lake Shore', 'Lake Shore Drive'), 400);
    }
    out.push(`<g pointer-events="none">${named.join('')}</g>`);
    out.push(spots(IX, IY, isInset ? 5 : 4, isInset ? 8 : 6.6));
  }
  out.push('</g>');
  if (!isInset) out.push(`<rect x="${ix}" y="${iy}" width="${iw}" height="${f1(ih)}" fill="none" stroke="${C.ink}" stroke-width="0.8"/>`);
  if (isInset) {
    return svg(out.join(''), { label: 'Goose Island and downtown, closer: the river swells round Goose Island and between Harrison Street and Roosevelt Road, and stays thin where a bridge stands at every street.', viewBox: `0 0 ${iw} ${Math.ceil(ih)}`, align: 'xMidYMid slice' })
      .replace('<svg ', `<svg data-ppm="${+ki.toFixed(3)}" data-north="${north.toFixed(3)}" `);
  }

  // plate: Findings close the column
  let fy = iy + ihPlate + 32;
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
    ['WATER', `© OpenStreetMap contributors (ODbL), Geofabrik extract of Illinois, ${longDate(data.osm.date)}`],
    ['WALK', `Nearest street on each bank, every ${data.step} m; shortest walk between them along streets and shared paths`],
    ['WIDTH', 'Half the walk drawn on each side of the river, at the scale of the map'],
    ['PEOPLE', '2020 Census blocks within a straight half mile of the river'],
    ['CLOSED', `Chicago Department of Transportation project pages, read ${longDate(data.cdotRead)}`],
    ['CAVEAT', 'Distance only. Where streets stop short of the water, their distance counts'],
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

const mapLabel = (d) =>
  `Plate XXVI, As Wide as the Walk: the Chicago and Calumet rivers drawn as wide as the walk from one bank to the other, along ${d.summary.miles.toFixed(0)} miles of river in the city; half of that length takes ${d.summary.median.toFixed(1)} miles or more to cross, and the widest stretch ${d.summary.max.toFixed(1)}.`;
