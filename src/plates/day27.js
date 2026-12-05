// Plate XXVII · What the Slime Mold Would Build · Day 27 New tool
import { C, LINES, SERIF, esc, text, textWidth, legendBox, wrap, frame, svg } from '../lib/plate.js';
import { gridLines, formatAddress, toMiles } from '../lib/grid.js';

// variant 'plate': the full 1080 x 1350 plate (export, download).
// variant 'map': the map alone, with hover hooks, for the day page's left column.
// variant 'chart': a star and a web (which way the track and the tubes point), then the mold's streets far
//   from the 'L' with the bus on each, rows lighting their streets on the map (data-hl / data-keys).
// variant 'inset': how one run grows, step by step (small multiples, no scale).
// The notebook grows a slime-mold model (Tero et al. 2010) on Chicago's arterial streets 48 times. Each
// street arrives as a flat list of thousandths of a mile from State & Madison with the share of runs that
// keep a tube on it (data.streets: [path, freq, name]); data.grow holds one run's tubes at five steps.

const TONES = {
  gray: { most: C.ink, some: C.pencil, track: C.frame, food: C.ink },
  color: { most: '#A8740A', some: '#D9B867', track: null, food: '#7A5306' },
};

export const CHART_TITLE = 'A star and a web';
export const CHART_NOTE = 'Which way the miles point: toward State & Madison (within 45°) or across. Below, the mold’s streets more than half a mile from any ‘L’ station, and the busiest CTA bus on each';
export const INSET_TITLE = 'How it grows';
export const INSET_NOTE = 'One run, steps 5 to 600: every street starts as a tube; those that carry little flow shrink away. The last panel: all 48 runs';

const W_COL = 300;
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const longDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};
const f1 = (v) => (+v).toFixed(1);
const fmt = (v) => Math.round(v).toLocaleString('en-US');
const hundreds = (v) => fmt(Math.round(v / 100) * 100);
export const streetName = (s) => (s || 'Unnamed street').replace(/^(North|South|East|West) /, '').replace('Doctor Martin Luther King Junior Drive', 'King Drive');
const RUNS = 48;

export function renderDay27(data, { mode = 'gray', variant = 'plate' } = {}) {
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
  const uid = `d27-${variant}-${mode}`;
  const attr = (o) => esc(JSON.stringify(o)).replace(/"/g, '&quot;');
  const ring = (rg, fx, fy) => 'M' + rg.map(([x, y]) => `${f1(fx(x))},${f1(fy(y))}`).join('L') + 'Z';
  const line = (p, FX, FY) => {
    let d = '';
    for (let i = 0; i < p.length; i += 2) d += `${i ? 'L' : 'M'}${f1(FX(p[i] / 1000))},${f1(FY(p[i + 1] / 1000))}`;
    return d;
  };
  const streets = data.streets;
  // the far streets of the chart: their segments carry a key the chart row lights
  const farKey = new Map();
  data.far.slice(0, 10).forEach((r, i) => r.edges.forEach((e) => farKey.set(e, i)));
  const farRow = (i) => data.far[i];
  const width = (f, sc) => sc * (0.35 + 3.1 * f);

  const tubeCard = (i) => {
    const [, f, nm] = streets[i];
    const fr = farKey.has(i) ? farRow(farKey.get(i)) : null;
    return {
      name: streetName(nm),
      aside: f >= 0.5 ? 'the mold’s street' : 'sometimes',
      big: [`${Math.round(f * RUNS)} of ${RUNS}`, 'runs keep a tube here'],
      bar: { frac: f, segs: [[0, 0.5, tone.some], [0.5, 1, tone.most]], left: 'half the runs', right: 'all' },
      foot: fr ? [fr.routeName ? `Bus ${fr.route} ${fr.routeName}: ${hundreds(fr.riders)} riders a weekday` : 'No CTA bus along most of it', 'more than ½ mi from the ‘L’'] : undefined,
    };
  };
  const foodCard = (r) => ({
    name: r.name,
    aside: 'food',
    big: [fmt(r.residents + r.jobs), 'residents and jobs'],
    foot: [`${fmt(r.residents)} residents`, `${fmt(r.jobs)} jobs`],
  });
  const maxFood = Math.max(...data.food.map((r) => r.residents + r.jobs));
  const foodR = (r, sc) => sc * (1.4 + 8.6 * Math.sqrt((r.residents + r.jobs) / maxFood));

  // all arterials, faint; the 'L' under the tubes; tubes thin to thick; food on top
  const base = (FX, FY, sw) => `<path d="${streets.map(([p]) => line(p, FX, FY)).join('')}" fill="none" stroke="${C.fog}" stroke-width="${sw}" stroke-linecap="round" pointer-events="none"/>`;
  const trackPaths = (FX, FY, sw) => {
    if (!color) return `<path d="${data.track.map((t) => 'M' + t.path.map(([x, y]) => `${f1(FX(x))},${f1(FY(y))}`).join('L')).join('')}" fill="none" stroke="${tone.track}" stroke-width="${sw * 2.2}" stroke-linecap="round" stroke-linejoin="round" pointer-events="none"/>`;
    const by = {};
    for (const t of data.track) (by[t.line] ??= []).push('M' + t.path.map(([x, y]) => `${f1(FX(x))},${f1(FY(y))}`).join('L'));
    return Object.entries(by).map(([l, d]) => `<path d="${d.join('')}" fill="none" stroke="${LINES[l] ?? C.pencil}" stroke-width="${sw * 1.1}" stroke-linecap="round" stroke-linejoin="round" pointer-events="none"/>`).join('');
  };
  const tubes = (FX, FY, sc, withHooks) => {
    const order = streets.map((r, i) => [r[1], i]).filter(([f]) => f > 0).sort((a, b) => a[0] - b[0]);
    return order.map(([f, i]) => {
      const d = line(streets[i][0], FX, FY);
      const key = farKey.has(i) ? `s${farKey.get(i)}` : 'm';
      const col = f >= 0.5 ? tone.most : tone.some;
      const vis = `<path d="${d}" fill="none" stroke="${col}" stroke-width="${f1(width(f, sc))}" stroke-linecap="round" stroke-linejoin="round"/>`;
      if (!withHooks) return vis;
      return `<g data-keys="${key}" data-kind="card" data-id="e${i}" data-tip="${esc(streetName(streets[i][2]))}" data-name="${esc(streetName(streets[i][2]))}" data-card="${attr(tubeCard(i))}">${vis}<path d="${d}" fill="none" stroke="transparent" stroke-width="7"/></g>`;
    }).join('');
  };
  const foods = (FX, FY, sc, withHooks) => data.food.map((r) => {
    const c = `<circle cx="${f1(FX(r.x))}" cy="${f1(FY(r.y))}" r="${f1(foodR(r, sc))}" fill="${C.paper}" stroke="${tone.food}" stroke-width="${f1(0.8 * sc)}"/>`;
    return withHooks ? `<g data-keys="f" data-kind="card" data-tip="${esc(r.name)}" data-name="${esc(r.name)}" data-card="${attr(foodCard(r))}">${c}</g>` : `<g pointer-events="none">${c}</g>`;
  }).join('');

  if (isPlate) out.push(frame({
    plate: 'XXVII', chapter: 'THE POSSIBLE', day: 27, theme: 'NEW TOOL',
    title: 'What the Slime Mold Would Build',
    subtitle: 'A slime-mold model, fed with where Chicagoans live and work, grows a web along the streets; the ‘L’ is a star.',
  }));

  // ---------- main map: the extent of Plates II–XXVI ----------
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
  const sc = isMap ? 1.25 : 1;

  if (isPlate || isMap) {
    out.push(`<defs><clipPath id="${uid}-map"><rect x="${fx0}" y="${fy0}" width="${fx1 - fx0}" height="${fy1 - fy0}"/></clipPath></defs>`);
    out.push(`<g clip-path="url(#${uid}-map)">`);
    if (boundary.length) out.push(`<path d="${boundary.map((r) => ring(r, X, Y)).join('')}" fill="${C.ground}" fill-rule="evenodd"/>`);
    const gg = [];
    for (const x of g.xs) gg.push(`<line x1="${X(x)}" x2="${X(x)}" y1="${fy0}" y2="${fy1}" stroke="${x === 0 ? C.pencil : C.grid}" stroke-width="${x === 0 ? 0.8 : 0.6}" opacity="${x === 0 ? 0.8 : 0.55}"/>`);
    for (const y of g.ys) gg.push(`<line x1="${fx0}" x2="${fx1}" y1="${Y(y)}" y2="${Y(y)}" stroke="${y === 0 ? C.pencil : C.grid}" stroke-width="${y === 0 ? 0.8 : 0.6}" opacity="${y === 0 ? 0.8 : 0.55}"/>`);
    out.push(`<g pointer-events="none">${gg.join('')}</g>`);
    out.push(base(XM, YM, 0.45 * sc));
    out.push(trackPaths(XM, YM, 1.2 * sc));
    out.push(`<g>${tubes(XM, YM, sc, hooks)}</g>`);
    out.push(`<g>${foods(XM, YM, sc, hooks)}</g>`);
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
    const swMost = `<line x1="-7" x2="7" stroke="${tone.most}" stroke-width="${f1(width(1, 1))}" stroke-linecap="round"/>`;
    const swSome = `<line x1="-7" x2="7" stroke="${tone.some}" stroke-width="${f1(width(0.25, 1))}" stroke-linecap="round"/>`;
    const swTrack = color
      ? `<line x1="-7" x2="7" y1="-1.6" y2="-1.6" stroke="${LINES.Red}" stroke-width="1.3"/><line x1="-7" x2="7" y1="1.6" y2="1.6" stroke="${LINES.Blue}" stroke-width="1.3"/>`
      : `<line x1="-7" x2="7" stroke="${tone.track}" stroke-width="2.6" stroke-linecap="round"/>`;
    const swFood = `<circle r="4.2" fill="${C.paper}" stroke="${tone.food}" stroke-width="0.8"/>`;
    const swBase = `<line x1="-7" x2="7" stroke="${C.fog}" stroke-width="0.8"/>`;
    if (isPlate) {
      let lx = 60;
      const y = 203;
      const item = (mark, lab, wMark = 14) => {
        out.push(`<g transform="translate(${lx + 7} ${y - lgs * 0.35})">${mark}</g>`);
        out.push(text(lx + wMark + 3, y, lab, { size: lgs, fill: C.pencil }));
        lx += wMark + 3 + textWidth(lab, lgs) + 14;
      };
      item(swMost, `tube kept in half the ${RUNS} runs or more`, 15);
      item(swSome, 'in fewer', 15);
      item(swTrack, '‘L’ track', 15);
      item(swFood, 'food: a community area’s residents and jobs');
    } else {
      out.push(legendBox([
        [swFood, 'Food: a community area, as large as its residents and jobs'],
        [swBase, 'Arterial street: where a tube can grow'],
        ['gap'],
        [swMost, `Tube kept in half the ${RUNS} runs or more, wider the more often`],
        [swSome, 'Kept in fewer than half'],
        [swTrack, '‘L’ track'],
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
    const cs = isChart ? 9.4 : 7.6;
    if (isPlate) {
      uy = Math.round(labelTop + 10.5 * T * 0.72);
      title(uy, CHART_TITLE.toUpperCase());
      const lines = wrap(CHART_NOTE, Math.floor(cw / (ns * 0.45)));
      lines.forEach((l, i) => note(uy + (i + 1) * nh + 4, l));
      uy += lines.length * nh + 20;
    } else uy = 4;
    // 1. a star and a web: two bars, toward the Loop (dark) and across (light)
    const bh = isChart ? 13 : 10.5;
    const across = color ? '#E6D3A3' : C.fog;
    const rows = [['‘L’ track', s.lSpoke, color ? C.ink : C.ink], ['The mold’s streets', s.moldSpoke, tone.most]];
    const lw = isChart ? 118 : 96;
    for (const [lab, v, fill] of rows) {
      out.push(text(mx, uy + bh * 0.75, lab, { size: cs, weight: 500 }));
      const bx = mx + lw, bw = cw - lw;
      out.push(`<rect x="${bx}" y="${uy}" width="${f1(bw * v)}" height="${bh}" fill="${fill}"/><rect x="${f1(bx + bw * v)}" y="${uy}" width="${f1(bw * (1 - v))}" height="${bh}" fill="${across}"/>`);
      out.push(text(f1(bx + 4), uy + bh * 0.75, `${Math.round(v * 100)}%`, { size: cs * 0.95, fill: '#fff', weight: 600 }));
      out.push(text(f1(bx + bw - 4), uy + bh * 0.75, `${Math.round((1 - v) * 100)}%`, { size: cs * 0.95, fill: C.ink, anchor: 'end' }));
      uy += bh + 6;
    }
    out.push(text(mx + lw, uy + cs * 0.8, 'toward State & Madison', { size: cs * 0.9, fill: C.pencil }));
    out.push(text(mx + cw, uy + cs * 0.8, 'across town', { size: cs * 0.9, fill: C.pencil, anchor: 'end' }));
    uy += cs + 22;
    // 2. the mold's streets far from the 'L', and the bus on each
    out.push(text(mx, uy, 'FAR FROM THE ‘L’', { size: cs * 0.95, weight: 600, spacing: 0.8 }));
    out.push(text(mx + cw, uy, 'busiest bus along it, riders a weekday', { size: cs * 0.85, fill: C.pencil, anchor: 'end' }));
    uy += 8;
    const far = data.far.slice(0, 10);
    const maxMi = Math.max(...far.map((r) => r.mi));
    const nameW = isChart ? 112 : 88, barW = isChart ? 96 : 74;
    const rh = isChart ? 20 : 16;
    far.forEach((r, i) => {
      const y = uy + i * rh;
      const parts = [];
      parts.push(`<rect x="${mx - 2}" y="${y}" width="${cw + 4}" height="${rh}" fill="transparent"/>`);
      parts.push(text(mx, y + rh * 0.68, streetName(r.name).replace(/ (Avenue|Street|Road|Boulevard|Drive)$/, ''), { size: cs, weight: 500 }));
      parts.push(`<rect x="${mx + nameW}" y="${f1(y + rh * 0.22)}" width="${f1((r.mi / maxMi) * barW)}" height="${f1(rh * 0.56)}" fill="${tone.most}"/>`);
      parts.push(text(f1(mx + nameW + (r.mi / maxMi) * barW + 4), y + rh * 0.68, `${r.mi.toFixed(1)} mi`, { size: cs * 0.9, fill: C.pencil }));
      if (r.route) {
        const tag = r.route;
        const tw = textWidth(tag, cs * 0.9, { weight: 600 }) + 8;
        const ride = hundreds(r.riders);
        const rw = textWidth(ride, cs * 0.9);
        const x1 = mx + cw - rw;
        parts.push(text(mx + cw, y + rh * 0.68, ride, { size: cs * 0.9, anchor: 'end' }));
        parts.push(`<rect x="${f1(x1 - tw - 5)}" y="${f1(y + rh * 0.18)}" width="${f1(tw)}" height="${f1(rh * 0.64)}" rx="2" fill="${C.ink}"/>`);
        parts.push(text(f1(x1 - tw / 2 - 5), y + rh * 0.66, tag, { size: cs * 0.9, weight: 600, fill: '#fff', anchor: 'middle' }));
      } else parts.push(text(mx + cw, y + rh * 0.68, 'none', { size: cs * 0.9, fill: C.pencil, anchor: 'end' }));
      out.push(hooks ? `<g data-hl="s${i}" data-kind="card" data-tip="${esc(streetName(r.name))}" data-name="${esc(streetName(r.name))}" data-card="${attr({ name: streetName(r.name), aside: 'far from the ‘L’', big: [`${r.mi.toFixed(1)} mi`, 'of the mold’s street more than ½ mi from any ‘L’ station'], foot: [r.route ? `Bus ${r.route} ${r.routeName}: ${hundreds(r.riders)} riders a weekday` : 'No CTA bus along most of it', ''] })}">${parts.join('')}</g>` : parts.join(''));
    });
    uy += far.length * rh + 6;
    if (isChart) {
      return svg(out.join(''), { label: `Which way the miles point: ${Math.round(s.lSpoke * 100)}% of ‘L’ track toward State & Madison, ${Math.round(s.moldSpoke * 100)}% of the slime mold’s streets; the mold’s streets far from the ‘L’, with the bus on each.`, viewBox: `0 0 ${cw + 6} ${Math.ceil(uy + 4)}`, align: 'xMinYMin meet' });
    }
  }

  // ---------- inset: how it grows ----------
  const ty = uy + 28;
  if (isPlate) title(ty, INSET_TITLE.toUpperCase());
  const iw = isInset ? 390 : W_COL;
  const cols = 3, gap = isInset ? 10 : 8;
  const pw = (iw - gap * (cols - 1)) / cols;
  const win = { west: -11.6, east: 4.6, south: -15.6, north: 10.2 };
  const kp = pw / (win.east - win.west);
  const ph = (win.north - win.south) * kp;
  const lab = isInset ? 14 : 12;
  let iy = isInset ? 0 : ty + 14;
  if (isPlate) {
    wrap(INSET_NOTE, Math.floor(iw / (ns * 0.45))).forEach((l) => { note(iy + 4, l); iy += nh; });
    iy += 6;
  }
  const steps = [...data.growSteps.map(String), 'all'];
  steps.forEach((st, j) => {
    const px = (isInset ? 0 : mx) + (j % cols) * (pw + gap);
    const py = iy + Math.floor(j / cols) * (ph + lab + gap);
    const FX = (m) => px + (m - win.west) * kp, FY = (m) => py + lab + (win.north - m) * kp;
    out.push(text(f1(px), f1(py + lab * 0.7), st === 'all' ? `All ${RUNS} runs` : `Step ${st}`, { size: isInset ? 9.4 : 7.6, fill: C.pencil }));
    if (boundary.length) out.push(`<path d="${boundary.map((r) => ring(r, (v) => FX(toMiles(v, 'x')), (v) => FY(toMiles(v, 'y')))).join('')}" fill="${C.ground}" fill-rule="evenodd" pointer-events="none"/>`);
    const tw = isInset ? 1.25 : 1;
    // at panel size each street is a straight line from end to end, grouped into a few widths
    const ends = (e) => { const q = streets[e][0]; return `M${f1(FX(q[0] / 1000))},${f1(FY(q[1] / 1000))}L${f1(FX(q[q.length - 2] / 1000))},${f1(FY(q[q.length - 1] / 1000))}`; };
    const items = st === 'all' ? streets.map(([, f], e) => [e, f]).filter(([, f]) => f >= 0.5) : data.grow[st];
    const bins = new Map();
    for (const [e, w] of items) {
      const sw = st === 'all' ? 0.3 + 1.2 * w : tw * (0.2 + 1.3 * w);
      const b = Math.round(sw * 4) / 4;
      bins.set(b, (bins.get(b) ?? '') + ends(e));
    }
    out.push(`<g pointer-events="none">${[...bins].map(([b, d]) => `<path d="${d}" fill="none" stroke="${tone.most}" stroke-width="${b}" stroke-linecap="round"/>`).join('')}</g>`);
  });
  const ihAll = Math.ceil(steps.length / cols) * (ph + lab + gap) - gap;
  if (isInset) {
    return svg(out.join(''), { label: 'How one run grows: at first every street is a tube; by step 600 only a web of thick tubes is left. The last panel shows the streets kept in half of all 48 runs.', viewBox: `0 0 ${iw} ${Math.ceil(ihAll)}`, align: 'xMidYMin meet' });
  }

  // plate: Findings close the column
  let fy = iy + ihAll + 30;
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
    ['STREETS', `© OpenStreetMap contributors (ODbL), Geofabrik extract of Illinois, ${longDate(data.osm.date)}: arterials, ${fmt(data.qa.graphMi)} miles`],
    ['MODEL', `Tero et al., Science 327:439 (2010); 3 settings × food weighted or equal × 8 seeds, ${data.qa.steps} steps each`],
    ['FOOD', '77 community areas: 2020 Census residents + LEHD LODES 2023 jobs, at their center'],
    ['‘L’', 'CTA GTFS track and stations, as on Plate XXIV; distances in a straight line'],
    ['BUS', `Busiest CTA route along each street, weekday riders ${data.busWindow.map((d) => d.slice(0, 7)).join(' to ')} (Plate II)`],
    ['CAVEAT', 'A model of a mold, not a plan: no cost, no right of way, no trips'],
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
  `Plate XXVII, What the Slime Mold Would Build: a slime-mold model grown 48 times on Chicago’s arterial streets, fed with the residents and jobs of its 77 community areas. About ${Math.round(d.summary.mostMi / 10) * 10} miles of street keep a tube in half the runs or more; ${Math.round(d.summary.moldSpoke * 100)}% of them point toward State & Madison, against ${Math.round(d.summary.lSpoke * 100)}% of ‘L’ track.`;
