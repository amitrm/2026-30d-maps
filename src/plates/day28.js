// Plate XXVIII · Calm Islands · Day 28 Senses: Feeling
import { C, SERIF, esc, text, textWidth, legendBox, wrap, frame, svg } from '../lib/plate.js';
import { gridLines, formatAddress, toMiles } from '../lib/grid.js';

// variant 'plate': the full 1080 x 1350 plate (export, download).
// variant 'map': the map alone, with hover hooks, for the day page's left column. Three states:
//   <g data-state="all"> (today, as the plate), "none" (no bike lanes) and "protect" (every painted or
//   buffered lane protected); the chart's key switches them ([data-state-key]).
// variant 'chart': calm reach by side of the city, three ways (a state host); a row lights its side.
// variant 'inset': Uptown, closer, with the busy streets, bike lanes and signals (same three states).
// Every populated 2020 census block is toned by its calm reach: of the residents a one-mile ride from
// home reaches on any street, the share it reaches on calm streets only. The blocks arrive dissolved by
// side of the city and class, as rings of thousandths of a mile from State & Madison.

export const RAMP = {
  gray: ['#2D2C2A', '#5F5D58', '#8F8D87', '#BDBBB4', '#F8F7F3'],
  color: ['#5B2A3C', '#93485A', '#C4907E', '#E6CCA9', '#F8F2E2'],
};
export const CHART_TITLE = 'Calm reach, three ways';
export const CHART_NOTE = 'Half of the residents of each side reach this share or more: with no bike lanes, today, and with every painted lane protected';
export const INSET_TITLE = 'Inset · Uptown';
export const STATES = { all: 'Today', none: 'No bike lanes', protect: 'Every lane protected' };
const SCEN = { all: 'now', none: 'none', protect: 'protect' };

const W_COL = 300;
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const longDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};
const f1 = (v) => (+v).toFixed(1);
// medians are said as “or more”, so they round down; other shares round (pr)
export const pc = (v) => `${Math.floor(v * 100 + 1e-9)}%`;
export const pr = (v) => `${Math.round(v * 100)}%`;
export const sideKey = (name) => name.toLowerCase().replace(/[^a-z]+/g, '-');
const classLabels = (cl) => [`Under ${pc(cl[0])}`, ...cl.slice(1).map((v, i) => `${pc(cl[i])} to ${pc(v)}`), `${pc(cl.at(-1))} or more`];

export function renderDay28(data, { mode = 'gray', variant = 'plate' } = {}) {
  const { summary: s, boundary = [] } = data;
  const out = [];
  const isPlate = variant === 'plate';
  const isMap = variant === 'map';
  const isChart = variant === 'chart';
  const isInset = variant === 'inset';
  const hooks = isMap || isChart || isInset;
  const T = isMap || isChart ? 1.3 : 1.15;
  const color = mode === 'color';
  const ramp = RAMP[color ? 'color' : 'gray'];
  const uid = `d28-${variant}-${mode}`;
  const attr = (o) => esc(JSON.stringify(o)).replace(/"/g, '&quot;');
  const states = hooks ? ['all', 'none', 'protect'] : ['all'];
  const perState = (fn) => states.map((st) => `<g data-state="${st}"${st === 'all' ? '' : ' display="none"'}>${fn(SCEN[st])}</g>`).join('');
  const ring = (rg, fx, fy) => 'M' + rg.map(([x, y]) => `${f1(fx(x))},${f1(fy(y))}`).join('L') + 'Z';
  const flat = (rings, FX, FY) => rings.map((r) => {
    let p = '';
    for (let i = 0; i < r.length; i += 2) p += `${i ? 'L' : 'M'}${f1(FX(r[i] / 1000))},${f1(FY(r[i + 1] / 1000))}`;
    return p + 'Z';
  }).join('');
  const labels = classLabels(data.classes);

  // the blocks of one version, side by side (a side is [data-keys] so a chart row can light it)
  const blocks = (fills, FX, FY, sw) => Object.entries(fills).map(([side, cls]) =>
    `<g data-keys="${sideKey(side)}" pointer-events="none">` + Object.entries(cls).map(([c, rings]) =>
      `<path d="${flat(rings, FX, FY)}" fill="${ramp[+c]}" stroke="${ramp[+c]}" stroke-width="${sw}" stroke-linejoin="round" fill-rule="evenodd"/>`).join('') + '</g>').join('');
  // the three versions as the chart draws them, and the residents in the map's darkest class
  const versions = (r) => [
    { type: 'hollow', fill: C.pencil, n: pc(r.none), label: 'No bike lanes' },
    { type: 'dot', fill: C.ink, n: pc(r.now), label: 'Today' },
    { type: 'ringdot', fill: C.ink, n: pc(r.protect), label: 'Every lane protected' },
    { type: 'square', fill: ramp[0], n: pr(r.under25), label: 'Residents who reach less than ¼ today' },
  ];
  const areaCard = (a) => ({
    name: a.name,
    aside: a.side,
    big: [pc(a.now), 'of the neighbors a mile’s ride reaches, reached on calm streets today (half of the residents, or more)'],
    meter: { ramp, lo: 0, hi: 100, ticks: [0, 20, 40, 60, 80, 100], value: Math.floor(a.now * 100 + 1e-9), cap: 'calm reach today, %' },
    sec: 'Half of the residents reach this or more',
    counts: versions(a),
    stack: true,
  });
  const sideCard = (r) => ({
    name: r.name,
    aside: 'side of the city',
    sec: 'Half of the residents reach this or more',
    counts: versions(r),
    stack: true,
    foot: [`${r.pop.toLocaleString('en-US')} residents`, ''],
  });
  const targets = (FX, FY) => '<g>' + Object.entries(data.areaRings).map(([ca, rings]) => {
    const a = data.areas[ca];
    return `<g class="terr" data-kind="card" data-id="ca${ca}" data-tip="${esc(a.name)}" data-name="${esc(a.name)}" data-card="${attr(areaCard(a))}"><path d="${flat(rings, FX, FY)}" fill="${C.ink}" fill-opacity="0"/></g>`;
  }).join('') + '</g>';

  if (isPlate) out.push(frame({
    plate: 'XXVIII', chapter: 'THE POSSIBLE', day: 28, theme: 'SENSES: FEELING',
    title: 'Calm Islands',
    subtitle: 'How much of a mile’s ride from home can a rider reach on calm streets?',
  }));

  // ---------- main map: the extent of Plates II–XXVII ----------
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
  const WIN = data.inset.win;

  const ls = 9 * T;
  const swatch = (c) => `<rect x="-6" y="-4.5" width="12" height="9" fill="${c}" stroke="${c === ramp.at(-1) ? C.frame : c}" stroke-width="0.6"/>`;
  const busyMark = `<line x1="-8" x2="8" y1="0" y2="0" stroke="${C.ink}" stroke-width="1.8"/>`;
  const laneMark = `<line x1="-8" x2="8" y1="0" y2="0" stroke="${C.ink}" stroke-width="2.6"/><line x1="-8" x2="8" y1="0" y2="0" stroke="${C.paper}" stroke-width="1.4"/>`;
  const sigMark = `<circle r="2.4" fill="${C.paper}" stroke="${C.ink}" stroke-width="0.8"/>`;

  if (isPlate || isMap) {
    out.push(`<defs><clipPath id="${uid}-map"><rect x="${fx0}" y="${fy0}" width="${fx1 - fx0}" height="${fy1 - fy0}"/></clipPath></defs>`);
    out.push(`<g clip-path="url(#${uid}-map)">`);
    if (boundary.length) out.push(`<path d="${boundary.map((r) => ring(r, X, Y)).join('')}" fill="${C.ground}" fill-rule="evenodd"/>`);
    out.push(perState((sc) => blocks(data.fills[sc], XM, YM, isMap ? 0.35 : 0.3)));
    const gg = [];
    for (const x of g.xs) gg.push(`<line x1="${X(x)}" x2="${X(x)}" y1="${fy0}" y2="${fy1}" stroke="${x === 0 ? C.pencil : C.grid}" stroke-width="${x === 0 ? 0.8 : 0.6}" opacity="${x === 0 ? 0.8 : 0.55}"/>`);
    for (const y of g.ys) gg.push(`<line x1="${fx0}" x2="${fx1}" y1="${Y(y)}" y2="${Y(y)}" stroke="${y === 0 ? C.pencil : C.grid}" stroke-width="${y === 0 ? 0.8 : 0.6}" opacity="${y === 0 ? 0.8 : 0.55}"/>`);
    out.push(`<g pointer-events="none">${gg.join('')}</g>`);
    if (hooks) out.push(targets(XM, YM));
    out.push(`<rect x="${f1(XM(WIN.cx - WIN.rx))}" y="${f1(YM(WIN.cy + WIN.ry))}" width="${f1(2 * WIN.rx * k)}" height="${f1(2 * WIN.ry * k)}" fill="none" stroke="${C.ink}" stroke-width="0.8" pointer-events="none"${isMap ? ` data-inset-frame data-y0="${YM(0).toFixed(2)}"` : ''}/>`);
    // the version shown, in the lake
    if (isMap) {
      const lx = XM(m0.east) - 10, ly = YM(9.2);
      for (const st of states) {
        out.push(`<g data-state="${st}"${st === 'all' ? '' : ' display="none"'} pointer-events="none">`);
        out.push(text(lx, ly, STATES[st].toUpperCase(), { size: 10 * T, weight: 600, spacing: 1, anchor: 'end', halo: C.paper }));
        out.push(text(lx, ly + 15 * T, `half of Chicagoans reach ${pc(s[SCEN[st]])} or more`, { size: 9.5 * T, font: SERIF, italic: true, fill: C.pencil, anchor: 'end', halo: C.paper }));
        out.push('</g>');
      }
    }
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

    if (isPlate) {
      let lx = 60;
      const y = 203;
      out.push(text(lx, y, 'calm reach', { size: ls, fill: C.pencil }));
      lx += textWidth('calm reach', ls) + 6;
      ramp.forEach((c, i) => out.push(`<rect x="${lx + i * 13}" y="${y - ls * 0.8}" width="13" height="${ls}" fill="${c}" stroke="${i === ramp.length - 1 ? C.frame : c}" stroke-width="0.6"/>`));
      lx += 5 * 13 + 4;
      const rampText = `${labels[0].toLowerCase()} to ${labels.at(-1)}: of the neighbors a mile’s ride reaches, the share reached on calm streets`;
      out.push(text(lx, y, rampText, { size: ls, fill: C.pencil }));
      lx += textWidth(rampText, ls) + 14;
      const item = (mark, lab, wMark = 16) => {
        out.push(`<g transform="translate(${lx + 8} ${y - ls * 0.35})">${mark}</g>`);
        out.push(text(lx + wMark + 3, y, lab, { size: ls, fill: C.pencil }));
        lx += wMark + 3 + textWidth(lab, ls) + 14;
      };
      item(busyMark, 'busy street');
      item(laneMark, 'bike lane or path');
      item(sigMark, 'signal', 12);
    } else {
      out.push(legendBox([
        ['head', 'Calm reach'],
        ...ramp.map((c, i) => [swatch(c), labels[i]]).reverse(),
        ['gap'],
        [busyMark, 'Busy street (inset)'],
        [laneMark, 'Bike lane or path (inset)'],
        [sigMark, 'Signal or all-way stop (inset)'],
      ], { x: rx, bottom: Y(ext.south) - k, k, size: 9 * T }));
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
    const cs = isChart ? 8.8 : 7.4;
    if (isPlate) {
      uy = Math.round(labelTop + 10.5 * T * 0.72);
      title(uy, CHART_TITLE.toUpperCase());
      const lines = wrap(CHART_NOTE, Math.floor(cw / (ns * 0.45)));
      lines.forEach((l, i) => note(uy + (i + 1) * nh + 4, l));
      uy += lines.length * nh + 14;
    } else uy = 2;
    // the key: one mark per version; on the page each is a control that shows its version on the map
    const mark = {
      none: (x, y, r) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${C.paper}" stroke="${C.pencil}" stroke-width="${f1(r * 0.42)}"/>`,
      all: (x, y, r) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${C.ink}"/>`,
      protect: (x, y, r) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 1.25)}" fill="none" stroke="${C.ink}" stroke-width="${f1(r * 0.42)}"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 0.45)}" fill="${C.ink}"/>`,
    };
    const r0 = isChart ? 3.4 : 2.8;
    if (hooks) out.push(`<style>.${uid}-key .bg{transition:fill .12s}.${uid}-key:hover .bg,.${uid}-key.on .bg{fill:${C.rule}}</style>`);
    {
      let kx = mx;
      const ky = uy + cs;
      for (const st of ['none', 'all', 'protect']) {
        const lab = STATES[st];
        const w = 14 + textWidth(lab, cs) + 8;
        if (hooks) out.push(`<g class="${uid}-key" data-state-key="${st}" data-tip="${esc(lab)}" data-name="${esc(lab)}" data-shape="none" data-detail="${esc(`Half of Chicagoans reach ${pc(s[SCEN[st]])} or more on calm streets`)}"><rect class="bg" x="${f1(kx - 3)}" y="${f1(ky - cs - 3)}" width="${f1(w)}" height="${f1(cs * 1.9)}" rx="2" fill="transparent"/>`);
        out.push(mark[st](kx + 5, ky - cs * 0.35, r0));
        out.push(text(kx + 14, ky, lab, { size: cs, fill: C.ink }));
        if (hooks) out.push('</g>');
        kx += w + 6;
      }
      uy = ky + (isChart ? 16 : 12);
    }
    // rows: the city, then the sides from least calm to most
    const left = isChart ? 128 : 104;
    const x0 = mx + left, x1 = mx + cw - 8;
    const XC = (v) => x0 + v * (x1 - x0);
    const rh = isChart ? 22 : 17;
    const rows = [{ name: 'Chicago', ...s, city: true }, ...data.sides];
    const top = uy + 8;
    for (const v of [0, 0.25, 0.5, 0.75, 1]) {
      out.push(`<line x1="${f1(XC(v))}" x2="${f1(XC(v))}" y1="${top - 4}" y2="${f1(top + rows.length * rh + 2)}" stroke="${v === 0 ? C.pencil : C.rule}" stroke-width="${v === 0 ? 0.7 : 0.6}" pointer-events="none"/>`);
      out.push(text(f1(XC(v)), top - 7, pc(v), { size: cs * 0.85, anchor: 'middle', fill: C.pencil }));
    }
    rows.forEach((r, i) => {
      const cy = top + i * rh + rh / 2;
      const vals = [r.none, r.now, r.protect];
      if (hooks && !r.city) {
        out.push(`<g data-hl="${sideKey(r.name)}" data-kind="card" data-tip="${esc(r.name)}" data-name="${esc(r.name)}" data-card="${attr(sideCard(r))}"><rect x="${mx}" y="${f1(cy - rh / 2)}" width="${cw}" height="${rh}" fill="transparent"/>`);
      }
      if (r.city) out.push(`<rect x="${mx}" y="${f1(cy - rh / 2)}" width="${cw}" height="${rh}" fill="${C.rule}" opacity="0.6"/>`);
      out.push(text(mx + 2, cy + cs * 0.35, r.name, { size: cs, fill: C.ink, weight: r.city ? 600 : 400 }));
      out.push(text(x0 - 6, cy + cs * 0.35, pc(r.now), { size: cs, fill: C.ink, anchor: 'end', weight: 600 }));
      out.push(`<line x1="${f1(XC(Math.min(...vals)))}" x2="${f1(XC(Math.max(...vals)))}" y1="${f1(cy)}" y2="${f1(cy)}" stroke="${C.fog}" stroke-width="${isChart ? 2.2 : 1.8}"/>`);
      out.push(mark.none(XC(r.none), cy, r0));
      out.push(mark.protect(XC(r.protect), cy, r0));
      out.push(mark.all(XC(r.now), cy, r0));
      if (hooks && !r.city) out.push('</g>');
    });
    uy = top + rows.length * rh + 4;
    if (isChart) {
      out.push(text(mx, uy + cs * 2, 'Hover a mark in the key to show that version on the map; hover a row to find its side.', { size: cs * 0.95, font: SERIF, italic: true, fill: C.pencil }));
      uy += cs * 2;
      return svg(out.join(''), { label: `${CHART_TITLE}: half of Chicagoans reach ${pc(s.now)} or more today, ${pc(s.none)} with no bike lanes, ${pc(s.protect)} with every painted lane protected.`, viewBox: `0 0 ${cw + 6} ${Math.ceil(uy + 8)}`, align: 'xMinYMin meet' })
        .replace('<svg ', '<svg data-state-host tabindex="0" ');
    }
  }

  // ---------- inset: Uptown ----------
  const ty = uy + 28;
  const iw = isInset ? 390 : W_COL;
  const ki = iw / (2 * WIN.rx);
  const ihPlate = 2 * WIN.ry * ki;
  const span2 = isInset ? 2.4 : WIN.ry; // the page's inset is drawn taller and cropped (data-north)
  const north = WIN.cy + span2, south = WIN.cy - span2;
  const ix = isInset ? 0 : mx, iy = isInset ? 0 : ty + 12;
  if (isPlate) title(ty, `${INSET_TITLE.toUpperCase()}, ×${(ki / k).toFixed(1).replace(/\.0$/, '')}`);
  const IX = (m) => ix + (m - (WIN.cx - WIN.rx)) * ki, IY = (m) => iy + (north - m) * ki;
  const ih = (north - south) * ki;
  out.push(`<defs><clipPath id="${uid}-in"><rect x="${ix}" y="${iy}" width="${iw}" height="${f1(ih)}"/></clipPath></defs>`);
  out.push(`<g clip-path="url(#${uid}-in)"><rect x="${ix}" y="${iy}" width="${iw}" height="${f1(ih)}" fill="${C.paper}"/>`);
  if (boundary.length) out.push(`<path d="${boundary.map((r) => ring(r, (v) => IX(toMiles(v, 'x')), (v) => IY(toMiles(v, 'y')))).join('')}" fill="${C.ground}" fill-rule="evenodd"/>`);
  const segs = (arr) => {
    let p = '';
    for (let i = 0; i < arr.length; i += 4) p += `M${f1(IX(arr[i] / 1000))},${f1(IY(arr[i + 1] / 1000))}L${f1(IX(arr[i + 2] / 1000))},${f1(IY(arr[i + 3] / 1000))}`;
    return p;
  };
  const insetLayer = (sc) => {
    const L = data.inset.lines[sc];
    return blocks({ x: data.inset.fills[sc] }, IX, IY, 0.4).replace(' data-keys="x"', '')
      + `<path d="${segs(L.s3)}" stroke="${C.ink}" stroke-width="0.8" fill="none" stroke-linecap="round"/>`
      + `<path d="${segs(L.s4)}" stroke="${C.ink}" stroke-width="1.7" fill="none" stroke-linecap="round"/>`
      + `<path d="${segs(L.lane)}" stroke="${C.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
      + `<path d="${segs(L.lane)}" stroke="${C.paper}" stroke-width="1.2" fill="none" stroke-linecap="round"/>`;
  };
  {
    const gg = [];
    for (let v = Math.ceil(WIN.cx - WIN.rx); v <= WIN.cx + WIN.rx; v++) gg.push(`<line x1="${f1(IX(v))}" x2="${f1(IX(v))}" y1="${iy}" y2="${f1(iy + ih)}" stroke="${v === 0 ? C.pencil : C.grid}" stroke-width="${v === 0 ? 0.8 : 0.6}"/>`);
    for (let v = Math.ceil(south); v <= north; v++) gg.push(`<line x1="${ix}" x2="${ix + iw}" y1="${f1(IY(v))}" y2="${f1(IY(v))}" stroke="${v === 0 ? C.pencil : C.grid}" stroke-width="${v === 0 ? 0.8 : 0.6}"/>`);
    out.push(`<g pointer-events="none">${gg.join('')}</g>`);
    out.push(`<g pointer-events="none">${perState(insetLayer)}</g>`);
    const sg = data.inset.signals;
    let dots = '';
    for (let i = 0; i < sg.length; i += 2) dots += `<circle cx="${f1(IX(sg[i] / 1000))}" cy="${f1(IY(sg[i + 1] / 1000))}" r="${isInset ? 2.6 : 2.2}"/>`;
    out.push(`<g fill="${C.paper}" stroke="${C.ink}" stroke-width="0.8" pointer-events="none">${dots}</g>`);
    if (hooks) out.push(targets(IX, IY));
  }
  out.push('</g>');
  if (!isInset) out.push(`<rect x="${ix}" y="${iy}" width="${iw}" height="${f1(ih)}" fill="none" stroke="${C.ink}" stroke-width="0.8"/>`);
  if (isInset) {
    const u = data.inset.area;
    return svg(out.join(''), { label: `Uptown, closer: busy streets box in its blocks; half of its residents reach ${pc(u.now)} or more of their mile on calm streets.`, viewBox: `0 0 ${iw} ${Math.ceil(ih)}`, align: 'xMidYMid slice' })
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
    ['STREETS', `© OpenStreetMap contributors (ODbL), Geofabrik extract of Illinois, ${longDate(data.osm.date)}: streets, paths, signals, all-way stops`],
    ['BIKE LANES', `Chicago Department of Transportation, Bike Routes · hvv9-38ut, pulled ${longDate(data.cdot.pulled)}`],
    ['CALM', 'Traffic stress levels 1–2 (Mekuria, Furth and Nixon, MTI Report 11-19, 2012): side streets, paths, protected lanes'],
    ['CROSSING', `Four lanes or 35 mph only at a signal or all-way stop: ${data.qa.signals.toLocaleString('en-US')} signalized intersections in OSM, ${data.qa.cdotSignals.toLocaleString('en-US')} per CDOT`],
    ['PEOPLE', `2020 Census blocks, ${data.qa.residents.toLocaleString('en-US')} residents; a one-mile ride from each. Blank: ${data.qa.blankBlocks} large, nearly empty blocks`],
    ['CAVEAT', `Two-lane collectors counted calm: ${pc(data.qa.collectors)}; adults’ crossings: ${pc(data.qa.adult)}. No traffic counts or one-way rules`],
    ['LIMITS', 'City of Chicago, Boundaries – City · qqq8-j68g'],
  ];
  dy += 18;
  for (const [kk, v] of ledger) {
    out.push(text(lx, dy, kk, { size: 8.5, fill: C.pencil, spacing: 0.6 }));
    out.push(text(lx + 72, dy, v, { size: 9.5, font: SERIF }));
    dy += 13.5;
  }
  return svg(out.join(''), { label: mapLabel(data) });
}

const mapLabel = (d) =>
  `Plate XXVIII, Calm Islands: Chicago’s census blocks toned by how much of a mile’s ride from home a rider reaches on calm streets; half of Chicagoans reach ${pc(d.summary.now)} or more of the neighbors a mile on any street would reach, ${pc(d.summary.none)} with no bike lanes, ${pc(d.summary.protect)} with every painted lane protected.`;
