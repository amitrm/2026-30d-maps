// Plate XXIV · The Network, Sitting Down · Day 24 Network
import { C, LINES, esc, text, textWidth, legendBox, wrap, frame, svg } from '../lib/plate.js';
import { gridLines, formatAddress, toMiles } from '../lib/grid.js';

// variant 'plate': the full 1080 x 1350 plate (export, download).
// variant 'map': the map alone, with hover hooks, for the day page's left column.
// variant 'chart': the trip matrix, rows from and columns to, with hover hooks.
// variant 'inset': trips to Clark/Lake from the Blue Line's O'Hare branch, minute by minute (a Marey chart).
// Every one-way trip between two of the city's 'L' stations is timed twice on the weekday midday
// schedule (notebook): with every station, and boarding, getting off and changing trains only at
// accessible ones, rolling on step-free streets to another station where needed. The extra minutes
// sitting down arrive as a matrix in line order. Coordinates are miles from State & Madison.

// Extra minutes, four steps: none (under 1), under 10, 10-20, 20 or more. Gray in both modes: values,
// not categories (as Plate III's walksheds).
export const SHADES = ['#DAD8D1', '#B0AEA7', C.pencil, C.ink];
export const CLASS_TEXT = ['No extra time', 'Under 10 min', '10–20 min', '20 min or more'];

export const CHART_TITLE = 'Every trip between two stations';
export const CHART_NOTE = 'Rows are where a trip starts, columns where it ends: the city’s stations in line order, shaded by the extra minutes sitting down';
export const INSET_TITLE = 'Inset · To the Loop, minute by minute';
export const INSET_NOTE = 'Trips to Clark/Lake from the non-accessible stations on the Blue Line’s O’Hare branch. Across: minutes since setting off; up: miles still to go. Flat stretches are waits for a train';

const fmt = (v) => Math.round(v).toLocaleString('en-US');
const pct = (v) => `${Math.round(v * 100)}%`;
const cls = (v, breaks) => breaks.filter((b) => v >= b).length;
const lineText = (st) => (st.lines.length > 2 ? `${st.lines.length} lines` : st.lines.join(' & ') + (st.lines.length > 1 ? ' lines' : ' Line'));
export const stationsOf = (d) => d.stations.map((r) => Object.fromEntries(d.stationCols.map((c, i) => [c, r[i]])));

export function renderDay24(data, { mode = 'gray', variant = 'plate' } = {}) {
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
  const order = data.order;
  const rowOf = new Map(order.map((id, i) => [id, i]));
  const rollOf = new Map(data.rolls.map((r) => [r.id, r]));
  const attr = (o) => esc(JSON.stringify(o)).replace(/"/g, '&quot;');
  const trackColor = (L) => (color ? LINES[L] : C.pencil);
  const ink = (L) => (color ? LINES[L] : C.ink);

  // the tooltip for a city station: its trips' extra minutes and, if non-accessible, its roll
  const card = (st) => {
    const segs = [];
    let a = 0;
    st.mix.forEach((v, i) => { segs.push([a, a + v, SHADES[i]]); a += v; });
    const roll = rollOf.get(st.id);
    const base = {
      name: st.short,
      aside: `${lineText(st)} · ${st.ada ? 'accessible' : 'non-accessible'}`,
      bar: { frac: 1, segs, left: `${pct(st.mix[0])} no extra time`, right: `${pct(st.mix[3])} 20 min or more`, tick: false },
    };
    if (st.ada) return { ...base, big: [pct(st.mix[0]), 'of trips to or from here need no extra time sitting down'], foot: [`${st.meanExtra.toFixed(1)} min extra on average`, 'from the other end’s roll'] };
    return { ...base, big: [`+${Math.round(st.meanExtra)} min`, 'on an average trip to or from here, sitting down'], foot: [`Nearest accessible: ${byId.get(roll.to).short}`, `${(roll.m / 1609.344).toFixed(1)} mi to roll`] };
  };
  const hook = (st, inner, extra = '') =>
    `<g data-kind="card" data-id="s${st.id}" data-tip="${esc(st.short)}" data-name="${esc(st.short)}" data-card="${attr(card(st))}"${extra}>${inner}</g>`;
  const ringR = (min, base) => base * Math.sqrt(Math.max(min, 1) / 10);

  if (isPlate) out.push(frame({
    plate: 'XXIV',
    chapter: 'THE BODY',
    day: 24,
    theme: 'NETWORK',
    title: 'The Network, Sitting Down',
    subtitle: 'Of every trip between two ‘L’ stations, which can a rider using a wheelchair make, and what do the rest cost?',
  }));

  // ---------- main map: the extent of Plates II–XXI ----------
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
  const rBase = isMap ? 5.2 : 4.3; // ring radius at 10 extra minutes
  const dotR = isMap ? 2.5 : 2.1;
  const rollDash = isMap ? '2.4 1.6' : '2 1.4';
  const accMark = (r = dotR) => `<circle r="${r}" fill="${C.ink}"/>`;
  const ringMark = (r, sw = 1) => `<circle r="${r.toFixed(2)}" fill="${C.paper}" stroke="${C.ink}" stroke-width="${sw}"/>`;

  if (isPlate || isMap) {
    const uid = `d24-${variant}-${mode}`;
    out.push(`<defs><clipPath id="${uid}-map"><rect x="${fx0}" y="${fy0}" width="${fx1 - fx0}" height="${fy1 - fy0}"/></clipPath></defs>`);
    out.push(`<g clip-path="url(#${uid}-map)">`);
    if (boundary.length) out.push(`<path d="${boundary.map((r) => ring(r, X, Y)).join('')}" fill="${C.ground}" fill-rule="evenodd"/>`);
    const gg = [];
    for (const x of g.xs) gg.push(`<line x1="${X(x)}" x2="${X(x)}" y1="${fy0}" y2="${fy1}" stroke="${x === 0 ? C.pencil : C.grid}" stroke-width="${x === 0 ? 0.8 : 0.6}" opacity="${x === 0 ? 0.8 : 0.55}"/>`);
    for (const y of g.ys) gg.push(`<line x1="${fx0}" x2="${fx1}" y1="${Y(y)}" y2="${Y(y)}" stroke="${y === 0 ? C.pencil : C.grid}" stroke-width="${y === 0 ? 0.8 : 0.6}" opacity="${y === 0 ? 0.8 : 0.55}"/>`);
    out.push(`<g pointer-events="none">${gg.join('')}</g>`);
    // the track, one path per line
    const tw = (isMap ? 1.3 : 1.05) * (color ? 1.25 : 1);
    const byLine = {};
    for (const t of data.track) (byLine[t.line] ??= []).push(line(t.path));
    for (const L of Object.keys(LINES)) if (byLine[L]) out.push(`<path d="${byLine[L].join('')}" fill="none" stroke="${trackColor(L)}" stroke-width="${tw}" stroke-linejoin="round" stroke-linecap="round" pointer-events="none"/>`);
    // the rolls: each non-accessible station to its nearest accessible one, on step-free streets
    out.push(`<path d="${data.rolls.map((r) => line(r.path)).join('')}" fill="none" stroke="${C.ink}" stroke-width="${isMap ? 1.1 : 0.9}" stroke-dasharray="${rollDash}" pointer-events="none"/>`);
    out.push('</g>');
    // stations beyond the city: on the track, not counted as trip ends
    for (const st of stations.filter((t) => !t.inCity)) {
      const x = XM(st.x), y = YM(st.y);
      if (x < fx0 || x > fx1 || y < fy0 || y > fy1) continue;
      out.push(st.ada
        ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(dotR * 0.8).toFixed(2)}" fill="${C.pencil}" pointer-events="none"/>`
        : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(dotR * 0.9).toFixed(2)}" fill="${C.paper}" stroke="${C.pencil}" stroke-width="0.7" pointer-events="none"/>`);
    }
    // city stations: accessible as ink dots, non-accessible as rings by their mean extra minutes (largest under)
    const inField = (t) => XM(t.x) >= fx0 && XM(t.x) <= fx1 && YM(t.y) >= fy0 && YM(t.y) <= fy1;
    const city = stations.filter((t) => t.inCity && rowOf.has(t.id) && inField(t));
    const sorted = [...city].sort((a, b) => (a.ada - b.ada) || (b.meanExtra - a.meanExtra));
    for (const st of sorted) {
      const x = XM(st.x).toFixed(1), y = YM(st.y).toFixed(1);
      const mark = st.ada
        ? `<circle cx="${x}" cy="${y}" r="${dotR}" fill="${C.ink}"/>`
        : `<circle cx="${x}" cy="${y}" r="${ringR(st.meanExtra, rBase).toFixed(2)}" fill="${C.paper}" stroke="${C.ink}" stroke-width="${isMap ? 1.2 : 1}"/>`;
      out.push(hooks ? hook(st, `<circle cx="${x}" cy="${y}" r="${Math.max(7, st.ada ? 0 : ringR(st.meanExtra, rBase))}" fill="transparent"/>${mark}`, ` data-state-key="s${st.id}"`) : mark);
    }
    // names and minutes of the costliest non-accessible stations
    const ls = 7.5 * T;
    const named = city.filter((t) => !t.ada).sort((a, b) => b.meanExtra - a.meanExtra).slice(0, isMap ? 10 : 8);
    const avoid = city.filter((t) => !t.ada).map((t) => { const x = XM(t.x), y = YM(t.y), r = ringR(t.meanExtra, rBase); return [x - r, y - r, x + r, y + r]; });
    out.push(...placeLabels(named, XM, YM, rBase * 1.25, ls, { x0: fx0, x1: fx1, avoid, text: (t) => `${t.short} +${Math.round(t.meanExtra)}` }).map(([, t]) => t));

    // states (day page): from one station, every other city station shaded by the extra minutes sitting down
    if (isMap) {
      const dr = 3.4;
      for (const st of city) {
        const i = rowOf.get(st.id);
        const parts = [[], [], [], []];
        for (const o of city) {
          if (o.id === st.id) continue;
          parts[cls(data.extra[i][rowOf.get(o.id)], data.breaks)].push(`M${XM(o.x).toFixed(1)},${YM(o.y).toFixed(1)}h0`);
        }
        const roll = rollOf.get(st.id);
        const g2 = [`<rect x="${fx0}" y="${fy0}" width="${fx1 - fx0}" height="${fy1 - fy0}" fill="${C.paper}" opacity="0.55"/>`];
        if (roll) g2.push(`<path d="${line(roll.path)}" fill="none" stroke="${C.ink}" stroke-width="2" stroke-dasharray="3 1.8"/>`);
        parts.forEach((p, c) => {
          if (!p.length) return;
          if (c === 0) g2.push(`<path d="${p.join('')}" stroke="${C.pencil}" stroke-width="${2 * dr + 1.2}" stroke-linecap="round"/>`);
          g2.push(`<path d="${p.join('')}" stroke="${SHADES[c]}" stroke-width="${2 * dr}" stroke-linecap="round"/>`);
        });
        const x = XM(st.x).toFixed(1), y = YM(st.y).toFixed(1);
        g2.push(`<circle cx="${x}" cy="${y}" r="${st.ada ? 4.6 : Math.max(5, ringR(st.meanExtra, rBase))}" fill="${C.paper}" stroke="${C.ink}" stroke-width="2.2"/>`);
        out.push(`<g data-state="s${st.id}" display="none" pointer-events="none">${g2.join('')}</g>`);
      }
    }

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
    // three reference rings, 10, 20 and 30 minutes, side by side and centred on 0
    const ringRow = (f) => {
      const rs = [10, 20, 30].map((v) => ringR(v, rBase) * f);
      const w = 2 * rs.reduce((a, b) => a + b, 0) + 2;
      let x = -w / 2;
      const m = rs.map((r) => { const c = x + r; x += 2 * r + 1; return `<g transform="translate(${c.toFixed(2)} 0)">${ringMark(r, 0.8)}</g>`; }).join('');
      return [m, w];
    };
    const dash = `<line x1="-9" x2="9" y1="0" y2="0" stroke="${C.ink}" stroke-width="1.1" stroke-dasharray="${rollDash}"/>`;
    if (isPlate) {
      let lx = 60;
      const y = 203;
      const item = (mark, lab, w = 10) => {
        out.push(`<g transform="translate(${lx + w / 2} ${y - lgs * 0.35})">${mark}</g>`);
        out.push(text(lx + w + 4, y, lab, { size: lgs, fill: C.pencil }));
        lx += w + 4 + textWidth(lab, lgs) + 14;
      };
      item(accMark(), 'Accessible ‘L’ station');
      const [m3, w3] = ringRow(1);
      item(m3, 'non-accessible: 10, 20, 30 extra minutes per trip', w3);
      item(dash, 'roll to the nearest accessible station', 18);
    } else {
      out.push(legendBox([
        ['head', '‘L’ stations in the city'],
        [accMark(2.6), 'Accessible'],
        [ringRow(0.44)[0], 'Non-accessible: extra minutes on an average trip to or from it (10, 20, 30)'],
        [dash, 'Roll on step-free streets to the nearest accessible station'],
        ['gap'],
        ['head', 'Hover a station: extra minutes from it'],
        ...SHADES.map((c, i) => [`<circle r="3.6" fill="${c}"${i ? '' : ` stroke="${C.pencil}" stroke-width="0.6"`}/>`, CLASS_TEXT[i]]),
      ], { x: rx, bottom: Y(ext.south) - k, k, size: lgs }));
    }
  }

  if (isMap) {
    return svg(out.join(''), { label: mapLabel(data), viewBox: `60 184 ${Math.ceil(colX + 4 - 60)} 1114`, align: 'xMinYMin meet' })
      .replace('<svg ', `<svg data-state-host data-top="${labelTop - 184}" data-bottom="${fy1 - 184}" data-ftop="${+(fy0 - 184).toFixed(2)}" data-ppm="${+k.toFixed(3)}" `);
  }

  // ---------- margin column (plate), chart or inset (day page) ----------
  const mx = isPlate ? Math.round(colX + 38) : 0;
  const cw = isChart || isInset ? 390 : W_COL;
  const title = (y, str) => out.push(text(mx, y, str, { size: 10.5 * T, weight: 600, spacing: 1 }));
  const ns = 10.5, nh = 14;
  const note = (y, str) => out.push(text(mx, y, str, { size: ns, font: SERIF_NOTE, italic: true, fill: C.pencil }));
  let uy = 0;

  // line-name box (Plate I): fog with ink text; the line color with white text in color mode
  const lineBox = (x, y, L, size) => {
    const lab = L.toUpperCase(), w = textWidth(lab, size, { weight: 600, spacing: 0.4 }) + 6, h = size + 4;
    const fill = color ? LINES[L] : C.fog, tc = color ? '#fff' : C.ink;
    return { w, s: `<rect x="${(x - w).toFixed(1)}" y="${(y - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h}" fill="${fill}"/>` + text(+(x - w / 2).toFixed(1), +(y + size * 0.36).toFixed(1), lab, { size, weight: 600, spacing: 0.4, anchor: 'middle', fill: tc }) };
  };

  if (isPlate || isChart) {
    if (isPlate) {
      uy = Math.round(labelTop + 10.5 * T * 0.72);
      title(uy, CHART_TITLE.toUpperCase());
      const noteLines = wrap(CHART_NOTE, Math.floor(cw / (ns * 0.45)));
      noteLines.forEach((l, i) => note(uy + (i + 1) * nh + 4, l));
      uy += noteLines.length * nh + 16;
    } else uy = 2;
    const n = order.length;
    const bs = isChart ? 7.2 : 6.4; // line-box text
    // blocks of rows (and columns) by line
    const blocks = [];
    data.orderLine.forEach((L, i) => { if (!blocks.length || blocks.at(-1).L !== L) blocks.push({ L, a: i, b: i + 1 }); else blocks.at(-1).b = i + 1; });
    // above the columns: each block's line box, turned upright, over a thin strip the block's width
    // and beside the rows: the same line boxes and strip, so rows and columns read alike
    const sh = isChart ? 3.5 : 3, tagGap = 2;
    const tagW = Math.max(...blocks.map((b) => lineBox(0, 0, b.L, bs).w));
    const labW = Math.max(...Object.keys(LINES).map((L) => lineBox(0, 0, L, bs).w)) + tagGap + sh + 1;
    const topH = tagW + tagGap + sh + 1;
    const cell = (cw - labW) / n;
    const x0 = mx + labW, y0 = uy + topH;
    // cells: runs of one class along a row, one path per class
    const runs = [[], [], [], []];
    for (let i = 0; i < n; i++) {
      let j = 0;
      while (j < n) {
        if (i === j) { j++; continue; }
        const c = cls(data.extra[i][j], data.breaks);
        let e = j + 1;
        while (e < n && e !== i && cls(data.extra[i][e], data.breaks) === c) e++;
        runs[c].push(`M${(x0 + j * cell).toFixed(2)},${(y0 + i * cell).toFixed(2)}h${((e - j) * cell).toFixed(2)}v${cell.toFixed(2)}h${(-(e - j) * cell).toFixed(2)}Z`);
        j = e;
      }
    }
    runs.forEach((r, c) => out.push(`<path d="${r.join('')}" fill="${SHADES[c]}" pointer-events="none"/>`));
    // paper rules between the lines' blocks, then the line boxes along the left and over the top
    for (const b of blocks.slice(1)) {
      out.push(`<line x1="${x0}" x2="${x0 + n * cell}" y1="${(y0 + b.a * cell).toFixed(2)}" y2="${(y0 + b.a * cell).toFixed(2)}" stroke="${C.paper}" stroke-width="1" pointer-events="none"/>`);
      out.push(`<line y1="${y0}" y2="${y0 + n * cell}" x1="${(x0 + b.a * cell).toFixed(2)}" x2="${(x0 + b.a * cell).toFixed(2)}" stroke="${C.paper}" stroke-width="1" pointer-events="none"/>`);
    }
    for (const b of blocks) {
      out.push(lineBox(x0 - sh - 1 - tagGap, y0 + ((b.a + b.b) / 2) * cell, b.L, bs).s);
      out.push(`<rect x="${(x0 - sh - 1).toFixed(2)}" y="${(y0 + b.a * cell + 0.5).toFixed(2)}" width="${sh}" height="${((b.b - b.a) * cell - 1).toFixed(2)}" fill="${color ? LINES[b.L] : C.fog}"/>`);
      out.push(`<rect x="${(x0 + b.a * cell + 0.5).toFixed(2)}" y="${(y0 - sh - 1).toFixed(2)}" width="${((b.b - b.a) * cell - 1).toFixed(2)}" height="${sh}" fill="${color ? LINES[b.L] : C.fog}"/>`);
      const tb = lineBox(0, 0, b.L, bs);
      out.push(`<g transform="translate(${(x0 + ((b.a + b.b) / 2) * cell).toFixed(2)} ${(y0 - sh - 1 - tagGap).toFixed(2)}) rotate(-90)">${lineBox(tb.w, 0, b.L, bs).s}</g>`);
    }
    // hover: a row per station, lighting its row and column
    if (hooks) {
      order.forEach((id, i) => {
        const st = byId.get(id);
        out.push(hook(st, `<rect x="${mx}" y="${(y0 + i * cell).toFixed(2)}" width="${cw - mx}" height="${cell.toFixed(2)}" fill="transparent"/>`, ` data-state-key="s${id}"`));
      });
      order.forEach((id, i) => {
        out.push(`<g data-state="s${id}" display="none" pointer-events="none"><rect x="${x0}" y="${(y0 + i * cell).toFixed(2)}" width="${(n * cell).toFixed(2)}" height="${cell.toFixed(2)}" fill="none" stroke="${C.ink}" stroke-width="1"/><rect x="${(x0 + i * cell).toFixed(2)}" y="${y0}" width="${cell.toFixed(2)}" height="${(n * cell).toFixed(2)}" fill="none" stroke="${C.pencil}" stroke-width="0.6"/></g>`);
      });
    }
    // key
    const ky = y0 + n * cell + (isChart ? 16 : 13);
    const ks = isChart ? 8.5 : 7.4;
    let kx = x0;
    out.push(text(kx, ky + ks * 0.8, 'Extra minutes:', { size: ks, fill: C.pencil }));
    kx += textWidth('Extra minutes:', ks) + 7;
    SHADES.forEach((c, i) => {
      out.push(`<rect x="${kx}" y="${ky}" width="8" height="8" fill="${c}"/>`);
      const lab = ['none', 'under 10', '10–20', '20+'][i];
      out.push(text(kx + 11, ky + ks * 0.8, lab, { size: ks, fill: C.pencil }));
      kx += 11 + textWidth(lab, ks) + 9;
    });
    uy = ky + 10;
    if (isChart) {
      return svg(out.join(''), { label: `Every one-way trip between two of Chicago’s ${s.stations} ‘L’ stations: ${pct(s.noExtraShare)} need no extra time sitting down, ${pct(s.tenPlusShare)} cost 10 minutes or more.`, viewBox: `0 0 ${cw + 2} ${Math.ceil(uy + 4)}`, align: 'xMinYMin meet' })
        .replace('<svg ', '<svg data-state-host tabindex="0" ');
    }
  }

  // ---------- inset: trips to the Loop, minute by minute (a Marey chart) ----------
  // Each non-accessible station on the Blue Line's O'Hare branch to Clark/Lake: across, minutes since setting off;
  // up, straight-line miles still to go. Gray: every station open. Ink: sitting down, dashed while rolling on the
  // street, flat while waiting for a train (in color mode the train legs take their line's color).
  const iw = isInset ? 390 : W_COL;
  const ty = uy + 30;
  const noteLines = wrap(INSET_NOTE, Math.floor(cw / (ns * 0.45)));
  if (isPlate) {
    title(ty, INSET_TITLE.toUpperCase());
    noteLines.forEach((l, i) => note(ty + (i + 1) * nh + 4, l));
  }
  const ix = isInset ? 0 : mx, iy = isInset ? 2 : ty + noteLines.length * nh + 16;
  const fs = isInset ? 8.6 : 7.4; // station labels
  const as = isInset ? 7.8 : 6.8; // axes and key
  const lc = data.trips.cols;
  const legsOf = (rows) => rows.map((r) => Object.fromEntries(lc.map((c, i) => [c, r[i]])));
  const dest = byId.get(data.trips.to);
  const dist = (id) => Math.hypot(byId.get(id).x - dest.x, byId.get(id).y - dest.y);
  const trips = data.trips.rows.map((r) => {
    const full = legsOf(r.full), sit = legsOf(r.sit);
    const tf = full.at(-1).t1, ts = sit.at(-1).t1;
    return { st: byId.get(r.id), full, sit, tf, ts, extra: ts - tf, d: dist(r.id), roll: sit.find((l) => l.kind === 'roll') };
  });
  const worst = [...trips].sort((a, b) => b.extra - a.extra)[0];
  const allD = trips.flatMap((t) => [...t.full, ...t.sit].flatMap((l) => [dist(l.a), dist(l.b)]));
  const dMax = Math.ceil(Math.max(...allD));
  const tMax = Math.ceil(Math.max(...trips.map((t) => t.ts)) / 10) * 10;
  const nameW = Math.max(...trips.map((t) => textWidth(t.st.short, fs)), textWidth(dest.short, fs, { weight: 600 }));
  const exW = textWidth('+00', fs, { weight: 600 });
  const nameX = ix + nameW + 3, exX = nameX + 6 + exW;
  const px0 = exX + 12, px1 = ix + iw - textWidth('8 mi', as) - 8;
  const pt = iy + as + 6, ph = isInset ? 132 : 182, base = pt + ph;
  const TX = (t) => px0 + (t / tMax) * (px1 - px0);
  const DY = (d) => pt + ((dMax - d) / dMax) * ph;
  const P = (t, id) => `${TX(t).toFixed(1)},${DY(dist(id)).toFixed(1)}`;
  const lw = isInset ? 1 : 0.85; // line weight scale
  const fullColor = SHADES[1];
  const sitColor = (l) => (color && l.kind === 'ride' ? LINES[l.line] : C.ink);
  const dashI = `${(2.6 * lw).toFixed(1)} ${(1.7 * lw).toFixed(1)}`;
  // every station open: one polyline
  const fullPath = (t) => 'M' + P(0, t.st.id) + t.full.map((l) => 'L' + P(l.t1, l.b)).join('');
  // sitting down: rolls dashed; waits and rides solid, split where the color changes
  const sitPaths = (t, w) => {
    const segs = [];
    for (const l of t.sit) {
      const dash = l.kind === 'roll', c = sitColor(l), last = segs.at(-1);
      if (last && last.dash === dash && last.c === c) last.d += 'L' + P(l.t1, l.b);
      else segs.push({ dash, c, d: 'M' + P(l.t0, l.a) + 'L' + P(l.t1, l.b) });
    }
    return segs.map((s) => `<path d="${s.d}" fill="none" stroke="${s.c}" stroke-width="${(s.dash ? w * 0.95 : w).toFixed(2)}" stroke-linejoin="round" stroke-linecap="${s.dash ? 'butt' : 'round'}"${s.dash ? ` stroke-dasharray="${dashI}"` : ''}/>`).join('');
  };
  const ringAt = (t, r, sw) => `<circle cx="${TX(0).toFixed(1)}" cy="${DY(t.d).toFixed(1)}" r="${r}" fill="${C.paper}" stroke="${C.ink}" stroke-width="${sw}"/>`;
  const boardDots = (t, r) => t.sit.filter((l) => l.kind === 'roll').map((l) => `<circle cx="${TX(l.t1).toFixed(1)}" cy="${DY(dist(l.b)).toFixed(1)}" r="${r}" fill="${C.ink}"/>`).join('');
  const boardLabel = (t, size, o = {}) => {
    const l = t.roll;
    const x = TX(l.t1), y = DY(dist(l.b)), up = dist(l.b) > t.d;
    return text(+(x + 2).toFixed(1), +(up ? y - 5 : y + size + 3).toFixed(1), byId.get(l.b).short, { size, fill: C.ink, anchor: 'middle', halo: C.paper, ...o });
  };
  // grid: every 10 minutes, every 2 miles; Clark/Lake as the baseline
  const gg = [];
  for (let t = 0; t <= tMax; t += 10) gg.push(`<line x1="${TX(t)}" x2="${TX(t)}" y1="${pt}" y2="${base}" stroke="${C.grid}" stroke-width="0.6" opacity="0.8"/>`);
  for (let d = 2; d <= dMax; d += 2) {
    gg.push(`<line x1="${px0}" x2="${px1}" y1="${DY(d)}" y2="${DY(d)}" stroke="${C.grid}" stroke-width="0.6" opacity="0.8"/>`);
    gg.push(text(px1 + 4, +(DY(d) + as * 0.35).toFixed(1), d === dMax - (dMax % 2) ? `${d} mi` : String(d), { size: as, fill: C.pencil }));
  }
  out.push(`<g pointer-events="none">${gg.join('')}</g>`);
  out.push(text(+exX.toFixed(1), +(pt - 1).toFixed(1), 'EXTRA', { size: as * 0.86, fill: C.pencil, anchor: 'end', spacing: 0.5 }));
  out.push(`<line x1="${px0}" x2="${px1}" y1="${base}" y2="${base}" stroke="${C.ink}" stroke-width="0.9"/>`);
  out.push(text(+nameX.toFixed(1), +(base + fs * 0.35).toFixed(1), dest.short, { size: fs, weight: 600, anchor: 'end' }));
  for (let t = 0; t <= tMax; t += 10) {
    out.push(`<line x1="${TX(t)}" x2="${TX(t)}" y1="${base}" y2="${base + 3}" stroke="${C.ink}" stroke-width="0.7"/>`);
    out.push(text(+TX(t).toFixed(1), +(base + 4 + as).toFixed(1), t === tMax ? `${t} min` : String(t), { size: as, fill: C.pencil, anchor: 'middle' }));
  }
  out.push(text(+((px0 + px1) / 2).toFixed(1), +(base + 8 + 2 * as).toFixed(1), 'Minutes after setting off', { size: as, fill: C.pencil, anchor: 'middle' }));
  // the trips: every-door lines under, sitting down over, then the marks
  out.push(`<g pointer-events="none">`);
  out.push(`<path d="${trips.map(fullPath).join('')}" fill="none" stroke="${fullColor}" stroke-width="${(1.2 * lw).toFixed(2)}" stroke-linejoin="round"/>`);
  for (const t of trips) out.push(sitPaths(t, 1.35 * lw));
  for (const t of trips) out.push(boardDots(t, 2.1 * lw) + ringAt(t, 2.6 * lw, 1));
  out.push(boardLabel(worst, as));
  // the costliest trip's two arrival times, on the Clark/Lake line
  const arrive = (t, sw = 0) => [[t.tf, C.pencil], [t.ts, C.ink]].map(([tt, c]) => text(+TX(tt).toFixed(1), +(base - 4).toFixed(1), `${Math.round(tt)} min`, { size: as + sw, anchor: 'middle', fill: c, weight: 600, halo: C.paper })).join('');
  out.push(arrive(worst));
  out.push('</g>');
  // station names and their extra minutes, at their distance; nudged apart where two sit close
  const yOf = new Map();
  {
    const sorted = [...trips].sort((a, b) => DY(a.d) - DY(b.d));
    let prev = -Infinity;
    for (const t of sorted) { const y = Math.max(DY(t.d), prev + fs + 1.5); yOf.set(t.st.id, y); prev = y; }
  }
  const rowLabel = (t, o = {}) =>
    text(+nameX.toFixed(1), +(yOf.get(t.st.id) + fs * 0.35).toFixed(1), t.st.short, { size: fs, anchor: 'end', ...o }) +
    text(+exX.toFixed(1), +(yOf.get(t.st.id) + fs * 0.35).toFixed(1), `+${Math.round(t.extra)}`, { size: fs, anchor: 'end', weight: 600, ...o });
  for (const t of trips) out.push(rowLabel(t));
  // key
  let ky = base + 8 + 2 * as + as + 10, kx = ix;
  const keyItem = (mark, lab, w = 16) => {
    const tw = textWidth(lab, as);
    if (kx > ix && kx + w + 4 + tw > ix + iw) { kx = ix; ky += as + 7; }
    out.push(`<g transform="translate(${(kx + w / 2).toFixed(1)} ${(ky - as * 0.35).toFixed(1)})">${mark}</g>`);
    out.push(text(+(kx + w + 4).toFixed(1), +ky.toFixed(1), lab, { size: as, fill: C.pencil }));
    kx += w + 4 + tw + 11;
  };
  keyItem(`<line x1="-8" x2="8" stroke="${fullColor}" stroke-width="${1.2 * lw}"/>`, 'Every station open');
  keyItem(`<line x1="-8" x2="8" stroke="${C.ink}" stroke-width="${1.35 * lw}"/>`, color ? 'Sitting down (train in its line’s color)' : 'Sitting down');
  keyItem(`<line x1="-8" x2="8" stroke="${C.ink}" stroke-width="${1.3 * lw}" stroke-dasharray="${dashI}"/>`, 'Rolling on the street');
  keyItem(`<circle r="${2.6 * lw}" fill="${C.paper}" stroke="${C.ink}" stroke-width="1"/>`, 'Start, non-accessible', 8);
  keyItem(`<circle r="${2.1 * lw}" fill="${C.ink}"/>`, 'Boards, accessible', 8);
  const insetH = ky + 4 - iy;
  if (isInset) {
    // day page: hover a trip (or its station anywhere on the page) to lift it out
    const tripCard = (t) => ({
      name: t.st.short,
      aside: `to ${dest.short}`,
      big: [`+${Math.round(t.extra)} min`, 'sitting down'],
      foot: [`${Math.round(t.tf)} min with every station open, ${Math.round(t.ts)} sitting down`, `${Math.round(t.roll.t1 - t.roll.t0)} min rolling to ${byId.get(t.roll.b).short}`],
    });
    for (const t of trips) {
      const hit = `<path d="${fullPath(t)}${sitPaths(t, 1).match(/d="([^"]+)"/g).map((m) => m.slice(3, -1)).join('')}" fill="none" stroke="transparent" stroke-width="7" pointer-events="stroke"/>`;
      const y = yOf.get(t.st.id);
      const lab = `<rect x="${ix}" y="${(y - fs * 0.7).toFixed(1)}" width="${(px0 - ix).toFixed(1)}" height="${(fs + 1.5).toFixed(1)}" fill="transparent"/>`;
      out.push(`<g data-kind="card" data-id="s${t.st.id}" data-tip="${esc(t.st.short)}" data-name="${esc(t.st.short)}" data-card="${attr(tripCard(t))}" data-state-key="s${t.st.id}">${lab}${hit}</g>`);
    }
    for (const t of trips) {
      const g2 = [`<rect x="${ix}" y="${pt - as - 4}" width="${iw}" height="${(base - pt + as + 8).toFixed(1)}" fill="${C.paper}" opacity="0.72"/>`];
      g2.push(`<line x1="${px0}" x2="${px1}" y1="${base}" y2="${base}" stroke="${C.ink}" stroke-width="0.9"/>`);
      g2.push(`<path d="${fullPath(t)}" fill="none" stroke="${C.pencil}" stroke-width="1.8" stroke-linejoin="round"/>`);
      g2.push(sitPaths(t, 2.4), boardDots(t, 3), ringAt(t, 3.4, 1.6));
      g2.push(rowLabel(t, { weight: 600 }), boardLabel(t, as + 0.4, { weight: 600 }));
      g2.push(arrive(t, 0.4));
      out.push(`<g data-state="s${t.st.id}" display="none" pointer-events="none">${g2.join('')}</g>`);
    }
    return svg(out.join(''), { label: `Trips to ${dest.short} from the ${trips.length} non-accessible stations on the Blue Line’s O’Hare branch, minute by minute: from ${worst.st.short}, ${Math.round(worst.tf)} minutes with every station open, ${Math.round(worst.ts)} sitting down, starting with a ${Math.round(worst.roll.t1 - worst.roll.t0)}-minute roll away from the Loop to ${byId.get(worst.roll.b).short}.`, viewBox: `0 0 ${iw} ${Math.ceil(ky + 6)}`, align: 'xMidYMid meet' })
      .replace('<svg ', '<svg data-state-host tabindex="0" ');
  }

  // plate: Findings close the column
  let fy = iy + insetH + 30;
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
    ['SCHEDULE', `CTA GTFS, feed of ${longDate(data.gtfs.feed)}: weekday midday trips (${longDate(data.gtfs.day)}, leaving 10 a.m.–3 p.m.)`],
    ['MODEL', `Median ride between stations; wait half the time between trains; roll ${data.rollMps} m/s on step-free streets`],
    ['SITTING DOWN', 'Board, get off and change trains only at accessible stations (CTA flags, corrected as Plate VIII)'],
    ['STREETS', `© OpenStreetMap contributors (ODbL), ${longDate(data.osm.date)}: no stairs, no ways tagged wheelchair=no`],
    ['CAVEAT', 'Model times, station to station: no crowding or missed transfers; every elevator assumed working'],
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

const W_COL = 300;
const SERIF_NOTE = "'Source Serif 4', 'Source Serif Pro', Georgia, serif";
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const longDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};

const mapLabel = (d) =>
  `Plate XXIV, The Network, Sitting Down: of ${d.summary.pairs.toLocaleString('en-US')} one-way trips between Chicago’s ${d.summary.stations} ‘L’ stations, a rider using a wheelchair can make ${Math.round(d.summary.noExtraShare * 100)}% with no extra time; rings show the extra minutes at each non-accessible station, dashed lines the roll to the nearest accessible one.`;

function placeLabels(list, fx, fy, r, size, { x0, x1, avoid = [], text: str = (s) => s.short }) {
  const boxes = [...avoid];
  const hit = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
  const placed = [], labels = new Map();
  for (const s of list) {
    const x = fx(s.x), y = fy(s.y), t = str(s), w = textWidth(t, size, { weight: 500 });
    const rr = r * Math.sqrt(Math.max(s.meanExtra, 1) / 10) / 1.25 + 2;
    const spots = [[rr, size * 0.35, 'start'], [-rr, size * 0.35, 'end'], [rr * 0.7, -rr * 0.7, 'start'], [rr * 0.7, rr * 0.7 + size * 0.7, 'start'], [-rr * 0.7, -rr * 0.7, 'end'], [-rr * 0.7, rr * 0.7 + size * 0.7, 'end']];
    const box = ([dx, dy, a]) => (a === 'start' ? [x + dx, y + dy - size * 0.75, x + dx + w, y + dy + 1] : [x + dx - w, y + dy - size * 0.75, x + dx, y + dy + 1]);
    const free = (b) => b[0] >= x0 + 2 && b[2] <= x1 - 2 && !placed.some((p) => hit(p, b)) && !boxes.some((o) => hit(o, b));
    const spot = spots.find((sp) => free(box(sp)));
    if (!spot) continue;
    placed.push(box(spot));
    labels.set(s.id, text(x + spot[0], y + spot[1], t, { size, fill: C.ink, weight: 500, anchor: spot[2], halo: C.paper }));
  }
  return list.filter((s) => labels.has(s.id)).map((s) => [s, labels.get(s.id)]);
}
