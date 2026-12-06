// Plate XXX · Where It Began · Day 30 Pen & paper
import { C, SERIF, esc, text, wrap, frame, svg } from '../lib/plate.js';

// variant 'plate': the full 1080 x 1350 plate (export, download).
// variant 'map': the sketch alone, for the day page's left column (hover a part for what it became).
// variant 'chart': the 29 published plates stacked (their mean image), the parts labeled with the sketch's words.
// variant 'inset': the thirty plates as a contact sheet, the sketch in the last cell.
// The images arrive as JPEG data URIs in plate.json (images.stack per mode; images.sketch
// is the scan laid on the plate's paper, the same in both modes; images.thumbs one thumbnail per plate).
// Where each part's tag sits on the stack (plate px): beside its part, apart from the others.
const ANCHOR = {
  header: [990, 78], title: [470, 140], legend: [600, 203], map: [330, 560], ruler: [235, 1082],
  chart: [960, 236], inset: [960, 655], findings: [960, 995], ledger: [600, 1130], footer: [990, 1292],
};

export const CHART_TITLE = 'Twenty-nine plates, stacked';
export const CHART_NOTE = 'Every published plate laid on the others: what stays sharp is the sheet they share. Labels in ink are the sketch’s own words; in gray, parts the sketch did not have';
export const INSET_TITLE = 'Inset · Thirty plates';
export const INSET_NOTE = 'Plates I to XXIX as published; the thirtieth cell is the sketch.';

// What each part of the sketch became (keys as plate.json parts).
export const PART_TEXT = {
  header: ['I–XXX', 'plate, chapter, day and theme across the top, ruled underneath'],
  title: ['54 pt', 'a serif title, then an italic subtitle that says what the map shows'],
  legend: ['1 line', 'the legend under the subtitle; the day page draws it as a box on the map'],
  map: ['1 mi²', 'each grid cell: no basemap, the city on its own address grid, 800 numbers to the mile, every grid line labeled along the top and the right, State and Madison in bold'],
  ruler: ['4 mi', 'the mile ruler, in the bottom row of cells'],
  chart: ['300 px', 'the margin column opens with a chart'],
  inset: ['×N', 'a closer look at part of the map, its scale stated against the map'],
  findings: ['1 headline', 'in italics, then short paragraphs'],
  ledger: ['Every source', 'with its date and caveats, under the map'],
  footer: ['Every plate', 'the atlas and the challenge, ruled above'],
};

const W_COL = 300;
const f1 = (v) => (+v).toFixed(1);

export function renderDay30(data, { mode = 'gray', variant = 'plate' } = {}) {
  const out = [];
  const isPlate = variant === 'plate';
  const isMap = variant === 'map';
  const isChart = variant === 'chart';
  const isInset = variant === 'inset';
  const hooks = isMap || isChart || isInset;
  const T = isMap || isChart ? 1.3 : 1.15;
  const color = mode === 'color';
  const img = data.images;
  const attr = (o) => esc(JSON.stringify(o)).replace(/"/g, '&quot;');
  const partCard = (p) => ({ name: p.name, aside: p.word ? `“${p.word}” on the sketch` : p.added ? 'added after the sketch' : 'drawn on the sketch', big: PART_TEXT[p.key] });
  // a part's tag on the stack: the sketch's word in ink, or a part added later in pencil
  const tag = (x, y, p, size) => {
    const str = p.word ?? (p.added ? `+ ${p.name.split(' ')[0].toUpperCase()}` : null);
    if (!str) return '';
    const w = str.length * size * 0.68 + size * 0.9, h = size * 1.5;
    return `<g pointer-events="none"><rect x="${f1(x - w / 2)}" y="${f1(y - h / 2)}" width="${f1(w)}" height="${f1(h)}" fill="${C.paper}" stroke="${p.added ? C.frame : C.ink}" stroke-width="0.6"/>${text(f1(x), f1(y + size * 0.36), str, { size, weight: 600, spacing: 0.4, anchor: 'middle', fill: p.added ? C.pencil : C.ink })}</g>`;
  };

  if (isPlate) out.push(frame({
    plate: 'XXX', chapter: 'THE POSSIBLE', day: 30, theme: 'PEN & PAPER',
    title: 'Where It Began',
    subtitle: 'Before any code, every plate in this atlas was one sheet of paper.',
  }));

  // ---------- the sketch: the map field of the plate, the left column of the page ----------
  const field = isMap ? { x: 60, y: 250, w: 760, h: 1040 } : { x: 60, y: 262, w: 625, h: 830 };
  const sk = img.sketch;
  const ratio = sk ? sk.h / sk.w : 1.25;
  const sw = Math.min(field.w, field.h / ratio), sh = sw * ratio;
  const sx = field.x, sy = field.y;
  if (isPlate || isMap) {
    if (sk) out.push(`<image href="${sk.src}" x="${f1(sx)}" y="${f1(sy)}" width="${f1(sw)}" height="${f1(sh)}" preserveAspectRatio="xMidYMid meet"/>`);
    else {
      out.push(`<rect x="${f1(sx)}" y="${f1(sy)}" width="${f1(sw)}" height="${f1(sh)}" fill="${C.paper}" stroke="${C.frame}" stroke-dasharray="6 4"/>`);
      out.push(text(sx + sw / 2, sy + sh / 2, 'The sketch, scanned, goes here', { size: 18, font: SERIF, italic: true, fill: C.pencil, anchor: 'middle' }));
    }
    if (hooks) {
      for (const p of data.parts.filter((q) => q.sketch)) {
        const [a, b, c, d] = p.sketch;
        out.push(`<g data-kind="card" data-tip="${esc(p.name)}" data-name="${esc(p.name)}" data-card="${attr(partCard(p))}"><rect x="${f1(sx + a * sw)}" y="${f1(sy + b * sh)}" width="${f1(c * sw)}" height="${f1(d * sh)}" fill="transparent"/></g>`);
      }
    }
    if (isPlate) out.push(text(60, 203, 'Ink on paper, drawn by hand in October 2026. Beside it, its own words label the 29 plates that followed.', { size: 9 * T, fill: C.pencil }));
  }
  if (isMap) {
    return svg(out.join(''), { label: mapLabel(data), viewBox: `60 184 ${field.w} 1114`, align: 'xMinYMin meet' })
      .replace('<svg ', `<svg data-top="${f1(sy - 184)}" data-bottom="${f1(sy + sh - 184)}" data-ftop="${f1(sy - 184)}" `);
  }

  // ---------- margin column (plate), chart or inset (day page) ----------
  const mx = isPlate ? 720 : 0;
  const title = (y, str) => out.push(text(mx, y, str, { size: 10.5 * T, weight: 600, spacing: 1 }));
  const ns = 10.5, nh = 14;
  const note = (y, str) => out.push(text(mx, y, str, { size: ns, font: SERIF, italic: true, fill: C.pencil }));
  let uy = 0;

  // the stack, with the nine parts numbered where they sit on the sheet
  if (isPlate || isChart) {
    const cw = isChart ? 390 : W_COL;
    if (isPlate) {
      uy = 223;
      title(uy, CHART_TITLE.toUpperCase());
      const lines = wrap(CHART_NOTE, Math.floor(cw / (ns * 0.45)));
      lines.forEach((l, i) => note(uy + (i + 1) * nh + 4, l));
      uy += lines.length * nh + 16;
    } else uy = 2;
    const st = img.stack, k = cw / 1080, h = 1350 * k;
    out.push(`<image href="${color ? st.color : st.gray}" x="${mx}" y="${f1(uy)}" width="${cw}" height="${f1(h)}"/>`);
    out.push(`<rect x="${mx}" y="${f1(uy)}" width="${cw}" height="${f1(h)}" fill="none" stroke="${C.frame}" stroke-width="0.6"/>`);
    const ts = isChart ? 7.4 : 5.8;
    for (const p of data.parts) {
      const [x, y, w, hh] = p.box;
      const X = mx + x * k, Y = uy + y * k;
      if (hooks) out.push(`<g data-kind="card" data-tip="${esc(p.name)}" data-name="${esc(p.name)}" data-card="${attr(partCard(p))}"><rect x="${f1(X)}" y="${f1(Y)}" width="${f1(w * k)}" height="${f1(hh * k)}" fill="transparent"/></g>`);
      const [ax, ay] = ANCHOR[p.key];
      out.push(tag(mx + ax * k, uy + ay * k, p, ts));
    }
    uy += h;
    if (isChart) return svg(out.join(''), { label: chartLabel(data), viewBox: `0 0 ${cw} ${Math.ceil(uy + 2)}`, align: 'xMinYMin meet' });
  }

  // the contact sheet: 29 plates and the sketch; six columns on the plate, ten on the page
  const ty = uy + 28;
  const iw = isInset ? 390 : W_COL;
  if (isPlate) title(ty, INSET_TITLE.toUpperCase());
  const ix = isInset ? 0 : mx, iy = isInset ? 0 : ty + 12;
  const cols = isInset ? 10 : 6, gap = isInset ? 4 : 5;
  const cwid = (iw - (cols - 1) * gap) / cols, chgt = cwid * 1.25;
  const cells = [...data.plates, null];
  const rows = Math.ceil(cells.length / cols);
  const th = img.thumbs[color ? 'color' : 'gray'];
  cells.forEach((p, n) => {
    const cx = ix + (n % cols) * (cwid + gap), cy = iy + Math.floor(n / cols) * (chgt + gap );
    const src = p ? th[n] : img.thumbs.sketch;
    if (src) out.push(`<image href="${src}" x="${f1(cx)}" y="${f1(cy)}" width="${f1(cwid)}" height="${f1(chgt)}" preserveAspectRatio="xMidYMid slice"/>`);
    else out.push(`<rect x="${f1(cx)}" y="${f1(cy)}" width="${f1(cwid)}" height="${f1(chgt)}" fill="${C.paper}"/>`);
    out.push(`<rect x="${f1(cx)}" y="${f1(cy)}" width="${f1(cwid)}" height="${f1(chgt)}" fill="none" stroke="${p ? C.frame : C.ink}" stroke-width="${p ? 0.5 : 1}"/>`);
    if (!p && !src) out.push(text(cx + cwid / 2, cy + chgt / 2 + 3, 'XXX', { size: isInset ? 8 : 9, weight: 600, anchor: 'middle' }));
    if (hooks) {
      const cd = p
        ? { name: p.title, num: { text: p.plate, fill: C.ink, on: C.paper }, aside: p.theme, foot: [`Chapter: ${p.chapter}`, `Day ${String(p.day).padStart(2, '0')}`] }
        : { name: 'Where It Began', num: { text: 'XXX', fill: C.ink, on: C.paper }, aside: 'Pen & paper', foot: ['Chapter: The Possible', 'Day 30'] };
      out.push(`<g data-kind="card" data-tip="${esc(cd.name)}" data-name="${esc(cd.name)}" data-card="${attr(cd)}"><rect x="${f1(cx)}" y="${f1(cy)}" width="${f1(cwid)}" height="${f1(chgt)}" fill="transparent"/></g>`);
    }
  });
  const ih = rows * chgt + (rows - 1) * gap + 2;
  if (isInset) {
    return svg(out.join(''), { label: `The thirty plates of the atlas as a contact sheet: Plates I to XXIX as published, and the sketch.`, viewBox: `0 0 ${iw} ${Math.ceil(ih)}`, align: 'xMidYMid meet' });
  }

  // plate: Findings close the column
  let fy = iy + ih + 22;
  title(fy, 'FINDINGS');
  for (const l of wrap(data.finding, Math.floor(W_COL / (ns * 0.45)))) note((fy += nh) + 4, l);
  fy += 10;
  const bs = 9.5, bh2 = 12.6;
  for (const para of data.findings ?? []) {
    for (const l of wrap(para, Math.floor(W_COL / (bs * 0.46)))) out.push(text(mx, (fy += bh2), l, { size: bs, font: SERIF }));
    fy += 5;
  }

  // data ledger, under the map field (at the height of every other plate's)
  const lx = 60;
  let dy = 1092 + 34;
  out.push(text(lx, dy, 'DATA LEDGER', { size: 10.5 * T, weight: 600, spacing: 1 }));
  const s0 = data.summary;
  const ledger = [
    ['DRAWING', 'Ink on paper, drawn by hand in October 2026 to plan the format; photo straightened, ink not retouched'],
    ['STACK', `Mean of the ${s0.plates} published plate images (Plates I–XXIX), equal weight; ${color ? 'color' : 'grayscale'} versions`],
    ['PLATES', `${s0.plates} plates, 1080 × 1350 each; first commit ${longDate(s0.firstCommit)}: site and plate frame`],
    ['ATLAS', 'amitrm.github.io/2026-30d-maps · sources for each plate in its own ledger'],
  ];
  dy += 18;
  for (const [kk, v] of ledger) {
    out.push(text(lx, dy, kk, { size: 8.5, fill: C.pencil, spacing: 0.6 }));
    out.push(text(lx + 64, dy, v, { size: 9.5, font: SERIF }));
    dy += 13.5;
  }
  return svg(out.join(''), { label: mapLabel(data) });
}

export const longDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][m - 1]} ${y}`;
};
const chartLabel = (d) => `The ${d.summary.plates} published plates of the atlas laid on top of each other: the frame, the grid labels and the city stay sharp, each plate's own data blurs.`;
const mapLabel = (d) => `Plate XXX, Where It Began: the plate format of this atlas drawn by hand in ink${d.images.sketch ? '' : ' (scan to come)'}, beside the ${d.summary.plates} published plates stacked.`;
