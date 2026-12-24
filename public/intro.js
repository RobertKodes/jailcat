/* The opening: a door at the end of the corridor, a cat, and the glass between you and him.
   Drawn on one canvas so it stays smooth. Any tap, key or scroll skips it. */
const INTRO = (() => {
const C = {k:'#050505', f:'#343333', m:'#777674', y:'#fdc90b', night:'#0b0a08', gold:'#fdc90b', pale:'#f3eca0'};
const cache = {}, P = d => cache[d] ??= new Path2D(d);
const ease = {in3: t => t * t * t, out3: t => 1 - (1 - t) ** 3, io: t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2};
const span = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a))), mix = (a, b, t) => a + (b - a) * t;

/* he has four paws and every one of them is coming at you */
const PAW = 'M-92 42C-116-6-108-58-74-68C-72-106-26-118-8-88C8-118 54-110 58-74C94-78 112-34 96 8C100 62 54 98 2 98C-50 98-86 84-92 42Z';
const BEANS = 'M-40 34C-44 4-18-10 2-10C24-10 46 6 42 34C40 58 18 56 2 50C-14 56-38 58-40 34ZM-66-18C-74-36-62-52-50-46C-38-40-40-14-50-10C-58-8-64-12-66-18ZM-34-56C-36-78-18-88-8-76C2-62-6-40-18-38C-28-38-33-46-34-56ZM18-70C26-86 44-80 44-62C44-46 32-36 22-40C12-44 12-58 18-70ZM62-40C74-48 84-36 80-22C76-8 64-2 58-10C52-18 54-34 62-40Z';
function paw(g, x, y, s, r){ g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s); g.lineJoin = 'round'; g.strokeStyle = C.k; g.lineWidth = 60 / s; g.stroke(P(PAW)); g.fillStyle = C.f; g.fill(P(PAW)); g.fillStyle = C.m; g.fill(P(BEANS)); g.restore(); }
function limb(g, d, w, tape){
  g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = C.k; g.lineWidth = w + 56; g.stroke(P(d)); g.strokeStyle = C.f; g.lineWidth = w; g.stroke(P(d));
  if (tape) for (const t of tape){ g.lineCap = 'butt'; g.strokeStyle = C.k; g.lineWidth = w + 56; g.stroke(P(t)); g.save(); g.setLineDash([58, 40]); g.strokeStyle = C.y; g.lineWidth = w + 2; g.stroke(P(t)); g.restore(); }
}
function leaper(g){ // drawn in the units of the profile picture, whose head this is
  const a = ART.face;
  limb(g, 'M1500 2700C2050 2760 2380 2520 2440 2180', 120); // tail
  limb(g, 'M760 2700C560 2860 420 2960 330 3040', 300); limb(g, 'M1300 2700C1500 2860 1640 2950 1740 3010', 300);
  g.fillStyle = C.k; g.beginPath(); g.ellipse(1030, 2430, 690, 560, 0, 0, 7); g.fill(); g.fillStyle = C.f; g.beginPath(); g.ellipse(1030, 2430, 662, 532, 0, 0, 7); g.fill();
  paw(g, 250, 3080, 2.5, -.5); paw(g, 1820, 3050, 2.5, .5);
  limb(g, 'M420 2330C-40 2330-420 2080-600 1700', 300, ['M60 2282L-110 2212', 'M-190 2166L-330 2060']); limb(g, 'M1640 2330C2100 2330 2470 2080 2650 1700', 300, ['M1990 2282L2160 2212', 'M2240 2166L2380 2060']);
  const head = 'M12 1142C-150 1336-262 1560-250 1800C-236 2170 380 2330 1024 2330C1670 2330 2296 2170 2300 1800C2310 1560 2200 1340 2036 1152Z';
  g.lineJoin = 'round'; g.fillStyle = C.m; g.strokeStyle = C.k; g.lineWidth = 27; g.stroke(P(head)); g.fill(P(head));
  g.fillStyle = C.k; g.fill(P(a.k)); g.fillStyle = C.m; g.fill(P('M22 1172L-24 1216V2112H60V1230zM2028 1178L2072 1226V2112H1290V2036L1560 1866L1852 1650V1470L2000 1250zM-20 2042H2068V2112H-20z'));
  g.fill(P(a.m)); g.fillStyle = C.f; g.fill(P(a.f)); g.fillStyle = C.y; g.fill(P(a.y));
  g.strokeStyle = C.k; g.lineWidth = 22; g.lineCap = 'round'; g.stroke(P('M250 2110C700 2230 1370 2230 1810 2104')); g.lineWidth = 18; g.stroke(P('M420 2180L396 2250M700 2222L688 2300M1024 2236V2318M1350 2222L1364 2300M1630 2176L1656 2246'));
  paw(g, -640, 1500, 4.6, -.22); paw(g, 2690, 1500, 4.6, .22);
}
const BOX = [-1130, 230, 4310, 3230]; // everything leaper() covers
function sprite(w){ const c = document.createElement('canvas'), k = w / BOX[2]; c.width = w; c.height = BOX[3] * k; const g = c.getContext('2d'); g.scale(k, k); g.translate(-BOX[0], -BOX[1]); leaper(g); return c; }
function leapEyes(g, dx, dy, wide){
  for (const e of ART.face.eyes){ const [cx, cy] = e.c, [px, py] = e.p; g.fillStyle = C.y; g.fill(P(e.eye)); g.save(); g.clip(P(e.eye)); g.translate(cx + dx * e.r[0] * .5, cy + dy * e.r[1] * .3); g.scale(wide, 1); g.translate(-px, -py); g.fillStyle = C.k; g.fill(P(e.pupil)); g.restore(); }
}

/* ---------- the glass ---------- */
function shatter(W, H, x, y, r){
  const n = 17, far = Math.hypot(W, H), rings = [.045, .11, .21, .36, .6, 1.25].map(v => v * far), turn = []; let a = r() * 6;
  for (let i = 0; i < n; i++) turn.push(a += (Math.PI * 2 / n) * (.62 + r() * .76)); const fix = (turn[n - 1] - turn[0] + (Math.PI * 2 / n)) / (Math.PI * 2); const T = turn.map(v => turn[0] + (v - turn[0]) / fix);
  const at = rings.map((R, i) => T.map(t => { const q = R * (.8 + r() * .42), b = t + (r() - .5) * (i ? .16 : .3); return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));
  const cells = []; for (let j = 0; j < n; j++) cells.push([[x, y], at[0][j], at[0][(j + 1) % n]]);
  for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < n; j++){ const q = [at[i][j], at[i + 1][j], at[i + 1][(j + 1) % n], at[i][(j + 1) % n]]; if (r() > .45) cells.push([q[0], q[1], q[2]], [q[0], q[2], q[3]]); else cells.push([q[0], q[1], q[3]], [q[1], q[2], q[3]]); }
  const lines = []; // what you see before it goes: long splits out of the middle, a few cross-links
  for (let j = 0; j < n; j++){ const reach = r() > .3 ? 6 : 3 + (r() * 2 | 0), l = [[x, y]]; for (let i = 0; i < reach; i++) l.push(at[i][j]); lines.push(l); }
  for (let i = 1; i < 5; i++) for (let j = 0; j < n; j++) if (r() > (i < 2 ? .5 : .62)) lines.push([at[i][j], at[i][(j + 1) % n]]);
  const out = cells.map(q => { const c = [q.reduce((s, v) => s + v[0], 0) / 3, q.reduce((s, v) => s + v[1], 0) / 3], d = Math.hypot(c[0] - x, c[1] - y) || 1, push = far * (.5 + r() * .7) * Math.max(.16, 1 - d / far * 1.15);
    return {c, q: q.map(v => [v[0] - c[0], v[1] - c[1]]), d: d / far, v: [(c[0] - x) / d * push, (c[1] - y) / d * push - far * .16 * r()], z: (.35 + r() * 1.5) * Math.max(.2, 1 - d / far * 1.6), axis: r() * 3.14, flip: (r() - .5) * 13, spin: (r() - .5) * 5, near: r() > .5, tone: r()}; });
  out.lines = lines.map(l => ({l, d: Math.hypot(l[0][0] - x, l[0][1] - y) / far})); return out;
}

/* ---------- the film ---------- */
const CUT = {door: .18, open: .42, crouch: .86, leap: 1.08, hit: 1.5, burst: 1.98, land: 2.42, end: 3.1};
let raf = 0, stop = null;
function play(box, {land, done}){
  const cv = box.querySelector('canvas'), g = cv.getContext('2d'), W = innerWidth, H = innerHeight, D = Math.min(2, devicePixelRatio || 1); cv.width = W * D; cv.height = H * D;
  let s = 20261; const r = () => (s = s * 16807 % 2147483647) / 2147483647, small = W < H;
  const hx = W / 2, hy = H * .47, big = sprite(Math.min(2000, Math.round(Math.max(W, 600) * D * 1.25))), cy = hy - (small ? W * .2 : Math.min(W * .1, H * .16)), glass = shatter(W, H, hx, cy, r);
  const doorH = Math.min(H * .3, W * .5), doorW = doorH * .62, floor = H * .6, full = (small ? W * 1.34 : Math.min(W * .74, H * 1.18)) / BOX[2]; let landed = false, t0 = null;
  box.hidden = false; box.classList.add('on');
  const quit = e => { if (e?.type === 'pointerdown'){ const eat = c => { c.preventDefault(); c.stopPropagation(); }; addEventListener('click', eat, {capture: true, once: true}); setTimeout(() => removeEventListener('click', eat, true), 500); } cancelAnimationFrame(raf); if (!landed){ landed = true; land(); } box.hidden = true; box.classList.remove('on'); for (const e of ['pointerdown', 'wheel', 'touchmove', 'keydown']) removeEventListener(e, quit, true); stop = null; done?.(); };
  for (const e of ['pointerdown', 'wheel', 'touchmove', 'keydown']) addEventListener(e, quit, {capture: true, passive: true}); stop = quit;

  function corridor(t){
    g.fillStyle = C.night; g.fillRect(-60, -60, W + 120, H + 120);
    const o = ease.out3(span(t, CUT.door, CUT.open)), dw = doorW * o, top = floor - doorH, bw = Math.min(doorW * 1.9, W * .36), back = [hx - bw, floor - doorH * 1.55, hx + bw, floor];
    g.strokeStyle = '#2a2316'; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); // walls running back to the door
    for (const [x, y, X, Y] of [[back[0], back[1], -W * .2, -H * .35], [back[2], back[1], W * 1.2, -H * .35], [back[0], back[3], -W * .3, H * 1.25], [back[2], back[3], W * 1.3, H * 1.25]]){ g.moveTo(x, y); g.lineTo(X, Y); }
    g.rect(back[0], back[1], back[2] - back[0], back[3] - back[1]);
    for (let i = 1; i < 6; i++){ const k = i / 6, u = 1.5 ** (i * 1.35) - 1; for (const sd of [0, 1]){ const x0 = back[sd * 2], X = sd ? W * 1.25 : -W * .25, x = mix(x0, X, u / 16); g.moveTo(x, mix(back[1], -H * .35, u / 16)); g.lineTo(x, mix(back[3], H * 1.25, u / 16)); const y = mix(back[1], back[3], k); g.moveTo(x0, y); g.lineTo(X, mix(-H * .35, H * 1.25, k)); } }
    g.stroke();
    if (o){ // light falls out of the doorway in one hard-edged piece
      g.fillStyle = '#6d5308'; g.beginPath(); g.moveTo(hx - dw / 2, floor); g.lineTo(hx + dw / 2, floor); g.lineTo(hx + dw * 2.6, H + 60); g.lineTo(hx - dw * 2.6, H + 60); g.fill();
      g.fillStyle = C.gold; g.fillRect(hx - dw / 2, top, dw, doorH);
    }
  }
  function standing(t){
    const a = ART.sheet, sq = ease.io(span(t, CUT.crouch, CUT.leap)), k = doorH * .8 / 1330, blink = t > .66 && t < .76;
    if (t < CUT.door + .06) return; g.save(); g.beginPath(); const o = ease.out3(span(t, CUT.door, CUT.open)); g.rect(hx - doorW * o / 2 - doorW * .2 * o, 0, doorW * o * 1.4, H); g.clip();
    g.translate(hx, floor + 8); g.scale(k * (1 + sq * .16), k * (1 - sq * .3)); g.translate(-1015, -1690); g.fillStyle = C.k; g.fill(P(a.sil));
    if (!blink) for (const e of a.eyes){ g.fillStyle = C.y; g.fill(P(e.eye)); g.fillStyle = C.k; g.save(); g.clip(P(e.eye)); g.translate(e.c[0] - e.p[0], e.c[1] - e.p[1]); g.fill(P(e.pupil)); g.restore(); } g.restore();
  }
  function flying(t){
    const u = span(t, CUT.leap, CUT.hit), out = span(t, CUT.burst, CUT.burst + .42), hold = span(t, CUT.hit, CUT.burst), splat = t >= CUT.hit ? Math.exp(-(t - CUT.hit) * 9) * Math.cos((t - CUT.hit) * 34) : 0;
    const near = 1 / mix(8.5, 1, u ** 1.35), k = full * near * (out ? 1 + ease.in3(out) * 2.6 : 1), arc = -Math.sin(u * Math.PI) * H * .13;
    const x = hx, y = mix(floor - doorH * .4, hy, u) + arc * (1 - u * .4) + hold * H * .022 - ease.in3(out) * H * 1.9; if (out >= 1) return;
    g.save(); g.translate(x, y); g.rotate(Math.sin(u * 5) * .07 * (1 - u) - out * .12); g.scale(k * (1 + splat * .1), k * (1 - splat * .13)); g.translate(-1024, -1560);
    g.drawImage(big, ...BOX); const gl = t < CUT.hit ? [0, .1, .8] : hold < .3 ? [0, 0, 1.5] : hold < .62 ? [-.75, .15, 1.1] : hold < 1 ? [.75, .15, 1.1] : [0, 0, .8]; leapEyes(g, ...gl); g.restore();
  }
  function cracks(t){
    const u = ease.out3(span(t, CUT.hit, CUT.hit + .16)), more = span(t, CUT.burst - .14, CUT.burst), R = u * .3 + more * 1.2; g.lineJoin = 'miter'; g.lineCap = 'round';
    for (const pass of [0, 1]){ g.beginPath(); for (const {l, d} of glass.lines){ if (d > R) continue; g.moveTo(...l[0]); for (let i = 1; i < l.length; i++){ const v = Math.hypot(l[i][0] - hx, l[i][1] - cy) / Math.hypot(W, H); if (v > R + .08) break; g.lineTo(...l[i]); } }
      g.strokeStyle = pass ? '#fffbe0' : '#050505'; g.lineWidth = pass ? 2.5 : 7; g.stroke(); }
  }
  function shards(t, near){
    const u = t - CUT.burst; g.lineJoin = 'round';
    for (const p of glass){ if (p.near !== near) continue; const lag = Math.max(0, u - p.d * .2), z = 1 + p.z * lag * 2.2, x = p.c[0] + p.v[0] * lag, y = p.c[1] + p.v[1] * lag + H * 1.55 * lag * lag; if (y > H * 1.5) continue;
      const tilt = Math.cos(p.flip * lag), lit = lag > 0 && Math.sin(p.flip * lag * 1.3 + p.tone * 6) > .86;
      g.save(); g.translate(x, y); g.rotate(p.spin * lag); g.rotate(p.axis); g.scale(z, z * (Math.abs(tilt) < .06 ? .06 : tilt)); g.rotate(-p.axis);
      g.beginPath(); p.q.forEach((v, i) => g[i ? 'lineTo' : 'moveTo'](v[0], v[1])); g.closePath(); const c = lit ? C.pale : lag > 0 && p.tone > .62 ? '#2a2417' : '#100e0a';
      g.fillStyle = c; g.strokeStyle = lag > 0 ? C.k : c; g.lineWidth = (lag > 0 ? 4 : 1.5) / z; g.fill(); g.stroke(); g.restore(); }
  }
  raf = requestAnimationFrame(function frame(){
    t0 ??= performance.now(); const t = (performance.now() - t0) / 1000 * (play.speed || 1); g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H);
    const kick = t > CUT.hit ? Math.exp(-(t - CUT.hit) * 11) * 16 + (t > CUT.burst ? Math.exp(-(t - CUT.burst) * 9) * 20 : 0) : 0; g.translate(Math.sin(t * 91) * kick, Math.cos(t * 77) * kick);
    if (t < CUT.burst){ corridor(t); t < CUT.leap ? standing(t) : flying(t); if (t > CUT.hit) cracks(t); }
    else { shards(t, false); flying(t); shards(t, true); }
    if (t > CUT.land && !landed){ landed = true; land(); }
    if (t > CUT.end) return quit(); raf = requestAnimationFrame(frame);
  });
}
return {play, CUT, leaper, BOX, skip: () => stop?.()};
})();
