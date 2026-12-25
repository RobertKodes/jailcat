/* His body, posable. The original drawing has its arms fixed at its sides, so anything he holds, waves or runs with
   is built here instead: the original head, one body and exactly one pair of arms.
   A pose is a list of plain drawing steps that can become SVG (svg) or be painted on a canvas (paint). */
const RIG = (() => {
const HEAD = 'M540 280H1500V1010L1268 1096Q1020 1182 728 1072L690 1000H540Z';
const BODY = 'M750 1064C736 1150 746 1250 741 1330C734 1440 737 1560 768 1636Q784 1660 812 1660L930 1658Q953 1650 963 1612Q977 1560 982 1508L1004 1508Q1008 1570 1021 1622Q1031 1652 1051 1658L1186 1662Q1217 1658 1231 1620Q1251 1520 1255 1420C1261 1300 1263 1180 1248 1078Z';
const TORSO = 'M752 1064C716 1190 724 1400 796 1490C900 1552 1112 1552 1194 1484C1266 1400 1272 1180 1246 1070Z';
const PAW = 'M-92 42C-116-6-108-58-74-68C-72-106-26-118-8-88C8-118 54-110 58-74C94-78 112-34 96 8C100 62 54 98 2 98C-50 98-86 84-92 42Z';
const BEANS = 'M-40 34C-44 4-18-10 2-10C24-10 46 6 42 34C40 58 18 56 2 50C-14 56-38 58-40 34ZM-66-18C-74-36-62-52-50-46C-38-40-40-14-50-10C-58-8-64-12-66-18ZM-34-56C-36-78-18-88-8-76C2-62-6-40-18-38C-28-38-33-46-34-56ZM18-70C26-86 44-80 44-62C44-46 32-36 22-40C12-44 12-58 18-70ZM62-40C74-48 84-36 80-22C76-8 64-2 58-10C52-18 54-34 62-40Z';
const KNOT = 'M-6 4L-62-34Q-46-44-40-58L-4-14Q-14-50-6-74Q10-64 26-70L10-8Z';
const OUT = 34; // ink on both sides of a limb, to match the drawing
const place = (x, y, k, r, ops, flip = 1) => { const a = r * Math.PI / 180, c = Math.cos(a) * k, s = Math.sin(a) * k; return {m: [c * flip, s * flip, -s, c, x, y], ops}; };
const limb = (d, w, c = 'f') => [{d, s: 'k', w: w + OUT}, {d, s: c, w}];
const band = (d, w, knot) => [{d, s: 'k', w: w + OUT, butt: 1}, {d, s: 'y', w: w + 2, dash: [27, 19], butt: 1}, ...(knot ? [place(...knot, [{d: KNOT, s: 'k', w: 18}, {d: KNOT, f: 'y'}])] : [])];
const paw = (x, y, k, r) => place(x, y, k, r, [{d: PAW, s: 'k', w: OUT / k}, {d: PAW, f: 'f'}, {d: BEANS, f: 'm'}]);
const fist = (x, y, k, side, r = 0) => { const h = ART.hands[side ? 0 : 1], b = h.b; return place(x, y, k, r, [{m: [1, 0, 0, 1, -(b[0] + b[2]) / 2, -(b[1] + b[3]) / 2], ops: [{d: h.k, f: 'k'}, {d: h.f, f: 'f'}]}]); };
const cloth = (d, fit) => fit === 'orange' ? [{d, f: '#f0701d'}] : fit === 'stripes' ? [{d, f: '#f4f0ea'}, {clip: d, ops: [...Array(8)].map((_, i) => ({d: `M400 ${1108 + i * 92}H1600V${1154 + i * 92}H400Z`, f: 'k'}))}] : [{d, f: 'f'}];
const sleeve = fit => fit === 'orange' ? '#f0701d' : fit === 'stripes' ? '#f4f0ea' : 'f';
const ink = d => [{d, s: 'k', w: 34}]; // half of it sits under the fill

const head = () => [{clip: HEAD, ops: [{d: ART.sheet.sil, f: 'k'}, ...ART.sheet.fur.filter(f => f.b[1] < 1000).map(f => ({d: f.d, f: 'f'})), {d: ART.sheet.mask, f: 'm'}, {d: ART.sheet.yel, f: 'y'}]}];
const shadow = {d: 'M720 1656A279 33 0 1 0 1278 1656A279 33 0 1 0 720 1656Z', f: 'k'};
const tail = limb('M1236 1470C1322 1466 1362 1424 1346 1366', 62);
const ARMS = {
  none: () => [],
  hold: fit => [...limb('M836 1060C716 1096 650 1200 680 1296C704 1356 780 1370 850 1352', 100, sleeve(fit)), ...band('M694 1164L668 1220', 100, [640, 1176, .8, -14]), ...limb('M1164 1060C1284 1096 1350 1200 1320 1296C1296 1356 1220 1370 1150 1352', 100, sleeve(fit)), ...band('M1306 1164L1332 1220', 100, [1362, 1176, .8, 74])],
  board: fit => [...limb('M856 1080C752 1066 652 1116 630 1236', 100, sleeve(fit)), ...band('M748 1078L700 1104', 100, [700, 1034, .8, 18]), ...limb('M1150 1080C1262 1066 1386 1112 1413 1228', 100, sleeve(fit)), ...band('M1268 1078L1318 1102', 100, [1326, 1032, .8, 60])],
  cheer: fit => [...limb('M850 1090C712 1122 632 1040 596 912', 100, sleeve(fit)), ...band('M646 1050L622 996', 100, [592, 1052, .8, -30]), ...limb('M1150 1090C1300 1122 1384 1040 1420 912', 100, sleeve(fit)), ...band('M1372 1050L1396 996', 100, [1424, 1050, .8, 96]), paw(580, 848, .92, -16), paw(1438, 848, .92, 16)],
};
// standing, with whichever arms he needs. what he holds and his hands go on top, see hands()
const stand = ({arms = 'none', fit = ''} = {}) => [shadow, ...tail, ...ink(BODY), ...cloth(BODY, fit), ...ARMS[arms](fit), ...head()];
const hands = (y = 1330, half = 146, k = .84) => [fist(1000 - half, y, k, 0, 6), fist(1000 + half, y, k, 1, -6)];

// one step of a run, ph in radians. same height as the standing pose, so he can freeze mid-stride
const blend = (x, y, r) => ({d: `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`, f: 'f'});
const leg = (hx, ph) => { const s = Math.sin(ph), c = Math.max(0, Math.cos(ph)), fx = hx + 236 * s, fy = 1640 - c * 176 - Math.max(0, -s) * 66, kx = (hx + fx) / 2 + 66 + c * 62, ky = (1452 + fy) / 2 - 24 - c * 20, foot = {d: 'M-84 0A84 50 0 1 0 84 0A84 50 0 1 0-84 0Z'}; return [...limb(`M${hx} 1440Q${kx.toFixed(0)} ${ky.toFixed(0)} ${fx.toFixed(0)} ${fy.toFixed(0)}`, 128), place(fx + 34, fy + 18, 1, -s * 34 + c * 24, [{...foot, s: 'k', w: 34}, {...foot, f: 'f'}])]; };
const arm = (sx, ph) => { const s = Math.sin(ph), ex = sx - 60 - 70 * s, ey = 1268 - Math.abs(s) * 16, hx = ex + 120 + 60 * s, hy = 1330 - s * 74; return [...limb(`M${sx} 1164Q${ex.toFixed(0)} ${ey.toFixed(0)} ${hx.toFixed(0)} ${hy.toFixed(0)}`, 100), blend(sx + 6, 1150, 48), place(hx, hy, .62, 0, [{d: PAW, s: 'k', w: 54}, {d: PAW, f: 'f'}])]; };
const run = ph => { const s = Math.sin(ph); return {back: [...arm(1172, ph), ...limb(`M770 1400C660 ${(1420 + s * 40).toFixed(0)} 590 ${(1330 - s * 50).toFixed(0)} 520 ${(1352 - s * 60).toFixed(0)}`, 58), ...leg(1070, ph + Math.PI)], mid: [...ink(TORSO), {d: TORSO, f: 'f'}], front: [...leg(944, ph), blend(944, 1424, 66), blend(1000, 1400, 60)], over: [...arm(820, ph + Math.PI)]}; };

const key = c => c.length === 1;
function svg(ops, C){ // C given: write the colours in. otherwise use the page's i- and s- classes
  return ops.map(o => {
    if (o.m) return `<g transform="matrix(${o.m.map(v => +v.toFixed(4)).join(' ')})">${svg(o.ops, C)}</g>`;
    if (o.clip){ const id = 'r' + svg.n++; return `<clipPath id="${id}"><path d="${o.clip}"/></clipPath><g clip-path="url(#${id})">${svg(o.ops, C)}</g>`; }
    if (o.f) return key(o.f) && !C ? `<path class="i-${o.f}" d="${o.d}"/>` : `<path fill="${key(o.f) ? C[o.f] : o.f}" d="${o.d}"/>`;
    return `<path d="${o.d}" fill="none" ${key(o.s) && !C ? `class="s-${o.s}"` : `stroke="${key(o.s) ? C[o.s] : o.s}"`} stroke-width="${o.w}" stroke-linejoin="round" stroke-linecap="${o.butt ? 'butt' : 'round'}"${o.dash ? ` stroke-dasharray="${o.dash.join(' ')}"` : ''}/>`;
  }).join('');
}
svg.n = 0;
const P = {}, path = d => P[d] ??= new Path2D(d);
function paint(g, ops, C){
  for (const o of ops){
    if (o.m || o.clip){ g.save(); o.m ? g.transform(...o.m) : g.clip(path(o.clip)); paint(g, o.ops, C); g.restore(); continue; }
    if (o.f){ g.fillStyle = key(o.f) ? C[o.f] : o.f; g.fill(path(o.d)); continue; }
    g.save(); g.strokeStyle = key(o.s) ? C[o.s] : o.s; g.lineWidth = o.w; g.lineJoin = 'round'; g.lineCap = o.butt ? 'butt' : 'round'; if (o.dash) g.setLineDash(o.dash); g.stroke(path(o.d)); g.restore();
  }
}
return {stand, hands, fist, paw, head, run, svg, paint};
})();
