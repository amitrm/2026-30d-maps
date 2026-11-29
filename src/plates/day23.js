// Plate XXIII · The Walk Home with Groceries · Day 23 Senses: Taste
import { C, SERIF, esc, text, textWidth, legendBox, wrap, frame, svg } from '../lib/plate.js';
import { gridLines, formatAddress, toMiles } from '../lib/grid.js';

// variant 'plate': the full 1080 x 1350 plate (export, download).
// variant 'map': the map alone, with hover hooks, for the day page's left column.
// variant 'chart': residents by the walk to their nearest full grocery, one bar per side, with hover hooks.
// variant 'inset': one window of the South Side in 2015 and 2025, side by side, with hover hooks.
// Every 2020 census block with residents walks to its nearest full grocery (USDA SNAP: Supermarket,
// Super Store, Large Grocery Store), the nearest along the OpenStreetMap walk network. The blocks that
// walk to the same store make its area (a Voronoi diagram measured on foot), cut into four walk bands
// and shaded by them, with no outlines. Blocks with under 1,000 residents per square mile are counted
// but left blank. Areas arrive as [store, band, rings] and each store's whole area (the hover target)
// as [store, rings], each ring a flat list of thousandths of a mile from State & Madison.

// Gray: the farther, the darker. Color: sage to slate, fresh green near the store, cool slate far away.
const SHADES = {
  gray: ['#C9C7C0', '#A3A19B', '#6E6C67', C.ink],
  color: ['#DCE5CC', '#A9C7A6', '#6C9A9A', '#3B566F'],
};
export const BAND_TEXT = ['¼ mile or less', '¼ to ½ mile', '½ to 1 mile', 'More than 1 mile'];
const BAND_SHORT = ['¼ mi or less', '¼–½ mi', '½–1 mi', '1 mi +'];

export const CHART_TITLE = 'Residents by the walk to a full grocery';
export const CHART_NOTE = 'Each side of the city: its residents by the walk from home to the nearest full grocery store; the median walk at right';
export const INSET_TITLE = 'Inset · The same blocks, ten years apart';
export const insetNote = (d) =>
  `${areaText(d.inset.areas)}, at the end of ${d.snap.then} and of ${d.snap.now}: each store’s area, shaded by the walk. Crossed rings mark stores that closed.`;

const fmt = (v) => Math.round(v).toLocaleString('en-US');
const pct = (v) => `${Math.round(v * 100)}%`;
const mi = (v) => `${v.toFixed(2)} mi`;
const band = (w) => (w <= 0.25 ? 0 : w <= 0.5 ? 1 : w <= 1 ? 2 : 3);
export const areaText = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`);
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const monthYear = (ym) => {
  const [y, m] = ym.split('-').map(Number);
  return `${MONTHS[m - 1]} ${y}`;
};
const TYPE = { Supermarket: 'supermarket', 'Super Store': 'super store', 'Large Grocery Store': 'large grocery' };

export function renderDay23(data, { mode = 'gray', variant = 'plate' } = {}) {
  const { summary: s, sides, boundary = [] } = data;
  const out = [];
  const isPlate = variant === 'plate';
  const isMap = variant === 'map';
  const isChart = variant === 'chart';
  const isInset = variant === 'inset';
  const hooks = isMap || isChart || isInset;
  const T = isMap || isChart ? 1.3 : 1.15;
  const color = mode === 'color';
  const shade = SHADES[color ? 'color' : 'gray'];
  const stores = data.stores.map((r) => Object.fromEntries(data.storeCols.map((c, i) => [c, r[i]])));
  const attr = (o) => esc(JSON.stringify(o)).replace(/"/g, '&quot;');
  const segsOf = (b, n) => {
    let a = 0;
    return b.map((v, i) => [a, (a += v / n), shade[i]]);
  };
  // residents by band, per store (for its card)
  const perStore = stores.map(() => [0, 0, 0, 0]);
  for (const [, , p, si, w] of data.blocks) perStore[si][band(w)] += p;
  const storeCard = (st, i) => {
    const b = perStore[i];
    const n = b.reduce((a, v) => a + v, 0);
    return {
      name: st.name,
      aside: `${TYPE[st.type] ?? st.type}${st.inCity ? '' : st.state === 'IN' ? ' · Indiana' : ' · outside the city'}`,
      big: [fmt(n), 'residents have it as their nearest full grocery'],
      bar: { frac: 1, segs: segsOf(b, Math.max(1, n)), left: `half walk ${mi(st.median)} or less`, right: '', tick: false },
      foot: [`${pct((b[2] + b[3]) / Math.max(1, n))} walk more than ½ mile`, ''],
    };
  };
  const storeMark = (x, y, r) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${C.paper}" stroke="${C.ink}" stroke-width="${(r * 0.45).toFixed(2)}"/>`;
  const closedMark = (x, y, r) =>
    `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="none" stroke="${C.ink}" stroke-width="${(r * 0.28).toFixed(2)}"/>` +
    `<path d="M${(x - r * 0.55).toFixed(1)},${(y - r * 0.55).toFixed(1)}L${(x + r * 0.55).toFixed(1)},${(y + r * 0.55).toFixed(1)}M${(x - r * 0.55).toFixed(1)},${(y + r * 0.55).toFixed(1)}L${(x + r * 0.55).toFixed(1)},${(y - r * 0.55).toFixed(1)}" stroke="${C.ink}" stroke-width="${(r * 0.28).toFixed(2)}"/>`;
  const ring = (rg, fx, fy) => 'M' + rg.map(([x, y]) => `${fx(x).toFixed(1)},${fy(y).toFixed(1)}`).join('L') + 'Z';
  // a flat ring in thousandths of a mile -> path data
  const flat = (rings, FX, FY) => rings.map((r) => {
    let d = '';
    for (let i = 0; i < r.length; i += 2) d += `${i ? 'L' : 'M'}${FX(r[i] / 1000).toFixed(1)},${FY(r[i + 1] / 1000).toFixed(1)}`;
    return d + 'Z';
  }).join('');
  // the areas, one path per walk band (a hairline of the same shade closes the seams between pieces)
  const fills = (areas, FX, FY, keyed, hair) => {
    const ds = [[], [], [], []];
    for (const [, b, rings] of areas) ds[b].push(flat(rings, FX, FY));
    return ds.map((d, i) => `<g${keyed ? ` data-keys="k${i}"` : ''} pointer-events="none"><path d="${d.join('')}" fill="${shade[i]}" fill-rule="evenodd" stroke="${shade[i]}" stroke-width="${hair}" stroke-linejoin="round"/></g>`).join('');
  };
  // each store's whole area as a hover target, unseen until hovered (then a 14% ink tint); no outlines.
  // In a group of their own: a hovered area is raised to the end of this group, still under the stores.
  const targets = (outlines, FX, FY, card) => '<g>' + outlines.map(([i, r]) => {
    const st = stores[i];
    return `<g class="terr" data-kind="card" data-id="g${i}" data-tip="${esc(st.name)}" data-name="${esc(st.name)}" data-card="${attr(card(st, i))}"><path d="${flat(r, FX, FY)}" fill="${C.ink}" fill-opacity="0" fill-rule="evenodd"/></g>`;
  }).join('') + '</g>';

  if (isPlate) out.push(frame({
    plate: 'XXIII',
    chapter: 'THE BODY',
    day: 23,
    theme: 'SENSES: TASTE',
    title: 'The Walk Home with Groceries',
    subtitle: 'Chicago shared out among its full grocery stores, each block to the store it reaches first on foot, shaded by the walk there and back with the bags.',
  }));

  // ---------- main map: the extent of Plates II–XXI ----------
  const ext = { west: -11200, east: 4800, south: -14000, north: 10400 };
  const mi0 = { west: toMiles(ext.west, 'x'), east: toMiles(ext.east, 'x'), south: toMiles(ext.south, 'y'), north: toMiles(ext.north, 'y') };
  const field = isMap ? { x: 60, y: 250, w: 760, h: 1040 } : { x: 60, y: 262, w: 575, h: 830 };
  const k = Math.min(field.w / (mi0.east - mi0.west), field.h / (mi0.north - mi0.south));
  const XM = (m) => field.x + (m - mi0.west) * k;
  const YM = (m) => field.y + (mi0.north - m) * k;
  const X = (x) => XM(toMiles(x, 'x'));
  const Y = (y) => YM(toMiles(y, 'y'));
  const fx0 = X(ext.west), fx1 = X(ext.east), fy0 = Y(ext.north), fy1 = Y(ext.south);
  const g = gridLines(ext);
  const gl = 8 * T;
  const labelLen = 7 * (gl * 0.6 + 0.4);
  const colX = fx1 + 6 + labelLen;
  const labelTop = fy0 - 6 - labelLen;
  const sw = (b) => `<rect x="-6" y="-4.5" width="12" height="9" fill="${shade[b]}"/>`;
  const sMark = `<circle r="2.4" fill="${C.paper}" stroke="${C.ink}" stroke-width="1.1"/>`;

  if (isPlate || isMap) {
    const uid = `d23-${variant}-${mode}`;
    out.push(`<defs><clipPath id="${uid}-map"><rect x="${fx0}" y="${fy0}" width="${fx1 - fx0}" height="${fy1 - fy0}"/></clipPath></defs>`);
    out.push(`<g clip-path="url(#${uid}-map)">`);
    if (boundary.length) out.push(`<path d="${boundary.map((r) => ring(r, X, Y)).join('')}" fill="${C.ground}" fill-rule="evenodd"/>`);
    const gg = [];
    for (const x of g.xs) gg.push(`<line x1="${X(x)}" x2="${X(x)}" y1="${fy0}" y2="${fy1}" stroke="${x === 0 ? C.pencil : C.grid}" stroke-width="${x === 0 ? 0.8 : 0.6}" opacity="${x === 0 ? 0.8 : 0.55}"/>`);
    for (const y of g.ys) gg.push(`<line x1="${fx0}" x2="${fx1}" y1="${Y(y)}" y2="${Y(y)}" stroke="${y === 0 ? C.pencil : C.grid}" stroke-width="${y === 0 ? 0.8 : 0.6}" opacity="${y === 0 ? 0.8 : 0.55}"/>`);
    out.push(`<g pointer-events="none">${gg.join('')}</g>`);
    out.push(fills(data.areas, XM, YM, hooks, 0.3));
    if (hooks) out.push(targets(data.outlines, XM, YM, storeCard));
    // the inset's window
    {
      const w = data.inset;
      out.push(`<rect x="${XM(w.cx - w.rx).toFixed(1)}" y="${YM(w.cy + w.ry).toFixed(1)}" width="${(2 * w.rx * k).toFixed(1)}" height="${(2 * w.ry * k).toFixed(1)}" fill="none" stroke="${C.ink}" stroke-width="0.8" pointer-events="none"/>`);
    }
    // stores: every full grocery in the field, those with residents hoverable
    const sr = isMap ? 2.2 : 1.7;
    stores.forEach((st, i) => {
      const x = XM(st.x), y = YM(st.y);
      if (x < fx0 - 4 || x > fx1 + 4 || y < fy0 - 4 || y > fy1 + 4) return;
      const m = storeMark(x, y, st.residents ? sr : sr * 0.8);
      if (!hooks || !st.residents) out.push(m);
      else out.push(`<g data-kind="card" data-id="g${i}" data-tip="${esc(st.name)}" data-name="${esc(st.name)}" data-card="${attr(storeCard(st, i))}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="transparent"/>${m}</g>`);
    });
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
    if (isPlate) {
      let lx = 60;
      const y = 203;
      const item = (mark, lab, wMark = 13) => {
        out.push(`<g transform="translate(${lx + 6} ${y - lgs * 0.35})">${mark}</g>`);
        out.push(text(lx + wMark + 2, y, lab, { size: lgs, fill: C.pencil }));
        lx += wMark + 2 + textWidth(lab, lgs) + 11;
      };
      const lead = 'Walk to the nearest full grocery:';
      out.push(text(lx, y, lead, { size: lgs, fill: C.pencil }));
      lx += textWidth(lead, lgs) + 18;
      [0, 1, 2, 3].forEach((i) => item(sw(i), BAND_SHORT[i]));
      lx += 4;
      item(sMark, 'full grocery store', 10);
    } else {
      out.push(legendBox([
        ['head', 'Walk from home to the nearest full grocery'],
        ...[0, 1, 2, 3].map((i) => [sw(i), BAND_TEXT[i]]),
        ['gap'],
        [sMark, 'Full grocery store'],
        [`<rect x="-6" y="-4.5" width="12" height="9" fill="${C.ground}"/>`, 'Few or no residents'],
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
    const cs = isChart ? 8 * T : 8;
    if (isPlate) {
      uy = Math.round(labelTop + 10.5 * T * 0.72);
      title(uy, CHART_TITLE.toUpperCase());
      const noteLines = wrap(CHART_NOTE, Math.floor(cw / (ns * 0.45)));
      noteLines.forEach((l, i) => note(uy + (i + 1) * nh + 4, l));
      uy += noteLines.length * nh + 20;
    } else uy = 4;
    const rows = [{ side: 'Chicago', ...s, bold: true }, ...sides];
    const labW = textWidth('Far Southwest Side', cs, { weight: 500 }) + 8;
    const medW = textWidth('0.00 mi', cs * 0.95, { weight: 600 }) + 6;
    const bx = mx + labW, bw = cw - labW - medW - 2;
    const rh = isChart ? 21 : 16, bh = isChart ? 12 : 9;
    rows.forEach((r, i) => {
      const y = uy + i * rh + (i ? 6 : 0);
      out.push(text(mx, y + bh * 0.8, r.side, { size: cs, weight: r.bold ? 600 : 400, fill: C.ink }));
      let x = bx;
      r.bands.forEach((v, c) => {
        const w = (v / r.pop) * bw;
        if (w <= 0) return;
        const rect = `<rect x="${x.toFixed(1)}" y="${y}" width="${Math.max(0, w - 0.6).toFixed(1)}" height="${bh}" fill="${shade[c]}"/>`;
        if (hooks) {
          const cd = {
            name: r.side,
            aside: BAND_TEXT[c].toLowerCase(),
            big: [pct(v / r.pop), `of ${fmt(r.pop)} residents walk ${BAND_TEXT[c].toLowerCase()} to a full grocery`],
            bar: { frac: 1, segs: segsOf(r.bands, r.pop), left: `half walk ${mi(r.median)} or less`, right: '', tick: false },
            foot: [`${fmt(v)} residents · ${fmt(r.bandsThen[c])} in ${data.snap.then}`, ''],
          };
          out.push(`<g data-kind="card" data-tip="${esc(r.side)}" data-name="${esc(r.side)}" data-hl="k${c}" data-card="${attr(cd)}">${rect}<rect x="${x.toFixed(1)}" y="${y - (rh - bh) / 2}" width="${w.toFixed(1)}" height="${rh}" fill="transparent"/></g>`);
        } else out.push(rect);
        x += w;
      });
      out.push(text(bx + bw + medW, y + bh * 0.8, mi(r.median), { size: cs * 0.95, weight: 600, anchor: 'end' }));
    });
    const by = uy + rows.length * rh + 6 + 6;
    let kx = bx;
    const ks = cs * 0.85;
    [0, 1, 2, 3].forEach((i) => {
      out.push(`<rect x="${kx}" y="${by + 2}" width="7" height="7" fill="${shade[i]}"/>`);
      const lab = BAND_SHORT[i];
      out.push(text(kx + 9, by + 8.5, lab, { size: ks, fill: C.pencil }));
      kx += 9 + textWidth(lab, ks) + 8;
    });
    uy = by + 12;
    if (isChart) {
      const far = (r) => 1 - (r.bands[0] + r.bands[1]) / r.pop;
      return svg(out.join(''), { label: `Residents by the walk to the nearest full grocery: half of Chicagoans walk ${mi(s.median)} or less; ${pct(far(s))} more than half a mile, from ${pct(far(sides[0]))} on the ${sides[0].side} to ${pct(far(sides.at(-1)))} on the ${sides.at(-1).side}.`, viewBox: `0 0 ${cw + 6} ${Math.ceil(uy + 4)}`, align: 'xMinYMin meet' });
    }
  }

  // ---------- inset: the window in the earlier year and now, side by side ----------
  const w = data.inset;
  const iw = isInset ? 390 : W_COL;
  const gap = isInset ? 14 : 10;
  const pw = (iw - gap) / 2;
  const head = isInset ? 34 : 28;
  const ty = uy + 30;
  if (isPlate) {
    title(ty, INSET_TITLE.toUpperCase());
    wrap(insetNote(data), Math.floor(cw / (ns * 0.45))).forEach((l, i) => note(ty + (i + 1) * nh + 4, l));
  }
  const noteH = isPlate ? wrap(insetNote(data), Math.floor(cw / (ns * 0.45))).length * nh : 0;
  const keyH = isInset ? 22 : 18;
  const ki = pw / (2 * w.rx);
  const ph = 2 * w.ry * ki;
  const ih = head + ph + keyH;
  const box = isInset ? { x: 0, y: 0, w: iw, h: ih } : { x: mx, y: ty + noteH + 14, w: iw, h: ih };
  const hs = isInset ? 9.5 : 8;
  const pad = 0.6; // areas and stores drawn a little past the window, clipped
  const panels = [
    { year: data.snap.then, median: w.medianThen, far: w.farHalfThen, areas: w.areasThen, outlines: w.outlinesThen,
      stores: w.storesThen.map(([name, x, y]) => ({ name, x, y })) },
    { year: data.snap.now, median: w.median, far: w.farHalf, areas: w.areasNow, outlines: w.outlinesNow,
      stores: w.storesNow.map((i) => ({ ...stores[i], i })) },
  ];
  panels.forEach((p, j) => {
    const px = box.x + j * (pw + gap), py = box.y + head;
    const IX = (m) => px + (m - w.cx + w.rx) * ki, IY = (m) => py + (w.cy + w.ry - m) * ki;
    out.push(text(px, py - hs * 1.55 - 2, `END OF ${p.year}`, { size: hs, weight: 600, spacing: 0.5 }));
    out.push(text(px, py - 5, `half walk ${mi(p.median)} or less`, { size: hs * 0.9, fill: C.pencil }));
    const cid = `d23-${variant}-${mode}-i${j}`;
    out.push(`<defs><clipPath id="${cid}"><rect x="${px}" y="${py}" width="${pw}" height="${ph}"/></clipPath></defs>`);
    out.push(`<rect x="${px}" y="${py}" width="${pw}" height="${ph}" fill="${C.ground}"/>`);
    out.push(`<g clip-path="url(#${cid})">`);
    out.push(fills(p.areas, IX, IY, false, 0.3));
    if (hooks && j === 1) out.push(targets(p.outlines, IX, IY, storeCard));
    for (const st of p.stores) {
      if (Math.abs(st.x - w.cx) > w.rx + pad || Math.abs(st.y - w.cy) > w.ry + pad) continue;
      const m = storeMark(IX(st.x), IY(st.y), isInset ? 3.2 : 2.4);
      if (hooks && st.i !== undefined) out.push(`<g data-kind="card" data-id="g${st.i}" data-tip="${esc(st.name)}" data-name="${esc(st.name)}" data-card="${attr(storeCard(st, st.i))}"><circle cx="${IX(st.x).toFixed(1)}" cy="${IY(st.y).toFixed(1)}" r="7" fill="transparent"/>${m}</g>`);
      else out.push(`<g pointer-events="none">${m}</g>`);
    }
    if (j === 1) {
      for (const [name, addr, x, y, ym] of w.closed) {
        if (Math.abs(x - w.cx) > w.rx || Math.abs(y - w.cy) > w.ry) continue;
        const m = closedMark(IX(x), IY(y), isInset ? 5 : 3.8);
        if (hooks) {
          const cd = { name, aside: 'closed', big: [monthYear(ym), 'last month on USDA’s list of SNAP stores'], foot: [addr, ''] };
          out.push(`<g data-kind="card" data-tip="${esc(name)}" data-name="${esc(name)}" data-card="${attr(cd)}"><circle cx="${IX(x).toFixed(1)}" cy="${IY(y).toFixed(1)}" r="8" fill="transparent"/>${m}</g>`);
        } else out.push(`<g pointer-events="none">${m}</g>`);
      }
    }
    out.push('</g>');
    out.push(`<rect x="${px}" y="${py}" width="${pw}" height="${ph}" fill="none" stroke="${C.ink}" stroke-width="0.8" pointer-events="none"/>`);
  });
  // key under the two windows
  {
    const ks = isInset ? 8.5 : 7.4;
    let kx = box.x;
    const ky = box.y + head + ph + keyH - 5;
    const item = (m, lab) => {
      out.push(`<g transform="translate(${kx + 5} ${ky - ks * 0.35})">${m}</g>`);
      out.push(text(kx + 12, ky, lab, { size: ks, fill: C.pencil }));
      kx += 12 + textWidth(lab, ks) + 10;
    };
    item(storeMark(0, 0, isInset ? 3.2 : 2.4), 'full grocery');
    item(closedMark(0, 0, isInset ? 4.5 : 3.6), `closed by ${data.snap.now}`);
    const half = (p) => `${fmt(p.far)}`;
    item('', `more than ½ mile: ${half(panels[0])} → ${half(panels[1])} residents`);
  }

  if (isInset) {
    return svg(out.join(''), { label: `${areaText(w.areas)}: half of the residents walked ${mi(w.medianThen)} or less to a full grocery at the end of ${data.snap.then}, ${mi(w.median)} at the end of ${data.snap.now}.`, viewBox: `0 0 ${box.w} ${Math.ceil(box.h)}`, align: 'xMidYMid meet' })
      .replace('<svg ', `<svg data-ppm="${+ki.toFixed(3)}" `);
  }

  // plate: Findings close the column
  let fy = box.y + box.h + 34;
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
    ['STORES', `USDA SNAP Retailer Locator, 2005–${data.snap.now}: Supermarket, Super Store, Large Grocery Store open 31 Dec; clubs left out`],
    ['WALK', `OpenStreetMap walk network (Plate III), extract of ${longDate(data.osm.date)}; each block’s internal point to the nearest store`],
    ['AREAS', `2020 census blocks (Chicago Data Portal 3aji-w8h2) grouped by the store each reaches first; under 1,000 residents per sq mi blank`],
    ['PEOPLE', '2020 Census blocks; difficulty walking from ACS 2020–2024 (B18105), spread over blocks by population'],
    ['CLOSED', `Open at the end of ${data.snap.then}, no full grocery within 150 m at the end of ${data.snap.now}`],
    ['CAVEAT', `SNAP stores only; store type is USDA’s; openings and closings after ${data.snap.now} not in the file`],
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

const W_COL = 300;
export const longDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};

const mapLabel = (d) =>
  `Plate XXIII, The Walk Home with Groceries: Chicago divided among its full grocery stores, each of its ${d.blocks.length.toLocaleString('en-US')} census blocks with residents in the area of the store it reaches first on foot, shaded by the walk; half of Chicagoans walk ${d.summary.median.toFixed(2)} miles or less.`;
