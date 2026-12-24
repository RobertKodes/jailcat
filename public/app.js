{
const $ = id => document.getElementById(id), all = (q, r = document) => [...r.querySelectorAll(q)];
const INK = {k:'#050505', f:'#343333', m:'#777674', y:'#fdc90b', b:'#a8a2a0'};
const p = (d, c) => `<path class="i-${c}" d="${d}"/>`;
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (a, v, b) => Math.max(a, Math.min(b, v)), replay = (e, c) => { e.classList.remove(c); void e.offsetWidth; e.classList.add(c); };
function rng(s){ return () => (s = s * 16807 % 2147483647) / 2147483647; }

/* ---------- launch details from config.js ---------- */
const web = u => /^https:\/\//.test(u || '');
all('[data-links]').forEach(s => { for (const [k, n] of [['x','X'],['telegram','Telegram'],['chart','Chart']]) if (web(SITE[k])){ const a = document.createElement('a'); a.href = SITE[k]; a.textContent = n; a.rel = 'noopener'; s.append(a); } });
all('[data-href]').forEach(a => { if (web(SITE[a.dataset.href])){ a.href = SITE[a.dataset.href]; a.hidden = false; } });
const soon = e => { const t = document.createElement('small'); t.textContent = 'soon'; e.append(t); };
all('[data-buy]').forEach(a => web(SITE.buy) ? a.href = SITE.buy : (a.setAttribute('role', 'link'), a.setAttribute('aria-disabled', 'true'), a.style.cursor = 'default', soon(a)));
if (!SITE.contract) all('[data-ca]').forEach(soon);
document.addEventListener('click', e => {
  const b = e.target.closest('[data-ca]'); if (!b) return;
  const tell = t => { all('[data-ca]').forEach(x => x.firstChild.nodeValue = t); clearTimeout(tell.t); tell.t = setTimeout(() => all('[data-ca]').forEach(x => x.firstChild.nodeValue = 'Copy CA'), 1600); };
  if (!SITE.contract) return tell('Not yet');
  navigator.clipboard.writeText(SITE.contract).then(() => tell('Copied'), () => prompt2(SITE.contract));
});
const prompt2 = t => { all('.pitch > p').forEach(x => { x.textContent = t; x.style.overflowWrap = 'anywhere'; }); getSelection().selectAllChildren(document.querySelector('.pitch > p')); };

/* ---------- paper grain, made once and shared ---------- */
function grain(size, alpha, seed){
  const c = document.createElement('canvas'), r = rng(seed); c.width = c.height = size;
  const x = c.getContext('2d'), im = x.createImageData(size, size);
  for (let i = 0; i < im.data.length; i += 4){
    const v = r(); im.data[i] = im.data[i+1] = im.data[i+2] = v > .5 ? 255 : 0; im.data[i+3] = Math.abs(v - .5) * 2 * alpha;
  }
  x.putImageData(im, 0, 0); return c;
}
const paper = grain(220, 26, 7), film = grain(260, 74, 11), root = document.documentElement.style;
root.setProperty('--grain', `url(${paper.toDataURL()})`);
root.setProperty('--grain2', `url(${film.toDataURL()})`);

/* ---------- the drawings ---------- */
const wall = $('top'), night = $('night'), lit = $('lit');
{ const twin = night.cloneNode(true); twin.removeAttribute('id'); twin.inert = true; lit.append(twin); } // the lit copy
let uid = 0;
const eyeMarkup = (e, delay) => {
  const id = 'e' + uid++, [cx, cy] = e.c, [rx, ry] = [e.r[0] + 12, e.r[1] + 12];
  return `<clipPath id="${id}"><path d="${e.eye}"/></clipPath>${p(e.eye, 'y')}<g clip-path="url(#${id})">
    <g class="pupil" data-e="${[...e.c, ...e.r, ...e.p]}">${p(e.pupil, 'k')}</g>
    <rect class="lid i-f" style="animation-delay:${delay}s" x="${cx-rx}" y="${cy-ry}" width="${rx*2}" height="${ry*2}"/></g>`;
};
const eyes = (a, delay) => a.eyes.map(e => eyeMarkup(e, delay)).join('');
const cat = delay => { const a = ART.sheet; return p(a.sil, 'k') + a.fur.map(f => p(f.d, 'f')).join('') + p(a.mask, 'm') + p(a.yel, 'y') + eyes(a, delay) + `<g class="mouth">${a.mouth.map(([c, d]) => p(d, c)).join('')}</g>`; };
const draw = {
  hole(s){ const a = ART.hole; s.setAttribute('viewBox', a.vb.join(' ')); s.innerHTML = [...'kfbmy'].map(c => p(a[c], c)).join('') + eyes(a, 1); },
  sheet(s){ s.setAttribute('viewBox', '225 200 1625 1500'); s.innerHTML = p(ART.sheet.lab, 'l') + cat(2.2); },
  subject(s){ s.setAttribute('viewBox', '590 320 840 1400'); s.innerHTML = `<path class="cast" d="${ART.sheet.sil}"/>${cat(1.4)}`; },
  face(s){ const a = ART.face; s.setAttribute('viewBox', '0 250 2048 1270');
    // the drawing is cropped at its sides, so carry the head on past both edges
    const side = 'M12 1142C-150 1336-262 1560-280 1900H2330C2310 1560 2200 1340 2036 1152Z';
    s.innerHTML = `<path class="i-m" d="${side}" stroke="${INK.k}" stroke-width="27" stroke-linejoin="round"/>${p(a.k, 'k')}<path class="i-m" d="M-20 1196H40V1900H-20zM2008 1206H2068V1900H2008z"/>` + [...'fmy'].map(c => p(a[c], c)).join('') + eyes(a, 3.4); },
};
all('[data-art]').forEach(s => draw[s.dataset.art](s));

/* caution tape, striped like the one on his ear */
document.querySelectorAll('[data-tape]').forEach(s => {
  const r = rng(+s.dataset.tape * 991), W = 2400, H = 100, j = n => (r() - .5) * n; s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.setAttribute('preserveAspectRatio', 'xMidYMid slice');
  let top = `M0 ${4+j(4)}`, bot = '', out = '';
  for (let x = 120; x <= W; x += 120) top += `L${x} ${4+j(5)}`;
  for (let x = W; x >= 0; x -= 120) bot += `L${x} ${96+j(5)}`;
  for (let x = -60; x < W; x += 142) out += `M${x+44+j(6)} ${15+j(3)}L${x+116+j(6)} ${15+j(3)}L${x+72+j(6)} ${85+j(3)}L${x+j(6)} ${85+j(3)}Z`;
  s.innerHTML = p(top + bot + 'Z', 'k') + p(out, 'y');
});

/* ---------- the line-up wall: bowed like a cheap camera, mortar stops short of anything written on it ---------- */
function brickPath(W, H, {row, len, seed, warp = (x, y) => [x, y], free = () => true, top = 0, amp = 1}){
  const r = rng(seed), a = r() * 9, wob = (x, y) => (Math.sin(x / 97 + y + a) * 2.6 + Math.sin(x / 41 + y * 3) * 1.2) * amp;
  const stroke = pts => { let d = '', on = false; for (const q of pts){ const [x, y] = warp(...q); if (free(x, y)){ d += (on ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); on = true; } else on = false; } return d; };
  let d = '', n = 0;
  for (let y = top; y < H + row; y += row, n++){
    const line = []; for (let x = -W * .1; x <= W * 1.1; x += 9) line.push([x, y + wob(x, y)]); d += stroke(line);
    for (let x = -W * .1 + (n % 2 ? .25 : .75) * len + (r() - .5) * 60 - len; x < W * 1.1; x += len * (.82 + r() * .36)){
      const lean = (r() - .5) * 6 * amp, v = []; for (let t = 0; t <= 1.001; t += .1) v.push([x + lean * t + Math.sin(t * 5 + x) * 1.2, y + wob(x, y) + (row + wob(x, y + row) - wob(x, y)) * t]); d += stroke(v);
    }
  }
  return d;
}
// layout position inside the wall, whatever animation is running
function place(e){ let x = 0, y = 0; for (let n = e; n && n !== night; n = n.offsetParent){ x += n.offsetLeft; y += n.offsetTop; } return [x, y, x + e.offsetWidth, y + e.offsetHeight]; }
function buildWall(){
  const box = night.getBoundingClientRect(), W = box.width, H = box.height, small = W < 781, pad = small ? 8 : 20;
  const at = e => { const b = e.getBoundingClientRect(); return [b.left - box.left, b.top - box.top, b.right - box.left, b.bottom - box.top]; };
  const gaps = all('[data-gap]', night).map(e => { const g = at(e); return [g[0] - pad, g[1] - pad * .3, g[2] + pad, g[3] + pad * .3]; });
  const free = (x, y) => !gaps.some(g => x > g[0] && x < g[2] && y > g[1] && y < g[3]);
  const warp = (x, y) => { const u = (x - W / 2) / (W / 2), v = (y - H * .42) / H; return [W / 2 + (x - W / 2) * (1.02 - .1 * v * v), H * .42 + (y - H * .42) * (1.03 - (small ? .16 : .13) * u * u)]; };
  const mortar = brickPath(W, H, {row: small ? 74 : 108, len: small ? 160 : 290, seed: 4242, warp, free, top: (small ? 74 : 108) * -.65});
  // height chart, measured off the suspect himself
  const [sx0, sy0, sx1, sy1] = place(night.querySelector('.subject')), cx = (sx0 + sx1) / 2, cw = sx1 - sx0, feet = sy0 + (sy1 - sy0) * .967, foot = (feet - sy0) / 2.05;
  const L = small ? 10 : cx - cw * .98, R = small ? W - 10 : Math.min(W - 16, cx + cw * .98); let chart = '', words = '';
  for (let i = 1; i <= 5; i++){
    const y = feet - foot * i / 2, big = i % 2 === 0, inset = big ? (small ? 38 : 46) : (small ? 20 : 26); if (y < 0) break;
    let d = '', on = false; for (let x = L + inset; x <= R - inset; x += 8){ const q = [x, y + Math.sin(x / 60 + i) * 1.5]; if (free(...q)){ d += (on ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); on = true; } else on = false; } chart += d;
    if (big) for (const x of [L + 14, R - 14]) if (free(x, y)) words += `<text x="${x}" y="${y + 7}">${i / 2} ft</text>`;
  }
  const fy = feet - (small ? 16 : 26); let floor = `M-20 ${H + 20}`; for (let x = -20; x <= W + 20; x += 20){ const u = (x - W / 2) / (W / 2); floor += `L${x} ${(fy - u * u * (small ? 12 : 26) + Math.sin(x / 70) * 1.5).toFixed(1)}`; }
  // light through a barred window, thrown across the wall behind him
  const ww = cw * (small ? 1.9 : 2.1), wx = cx - ww * .42, wt = Math.max(sy0 - (small ? 30 : 70), 60), wb = fy - (small ? 40 : 66), sl = ww * .16, n = 5; let win = '';
  for (let i = 0; i < n; i++) for (const [a, b] of [[0, .47], [.53, 1]]){ const x0 = wx + ww * i / n + 7, x1 = wx + ww * (i + 1) / n - 7, y0 = wt + (wb - wt) * a, y1 = wt + (wb - wt) * b, up = ww * .035; win += `M${x0 - sl * a} ${y0 - up * i}L${x1 - sl * a} ${y0 - up * (i + 1)}L${x1 - sl * b} ${y1 - up * (i + 1)}L${x0 - sl * b} ${y1 - up * i}Z`; }
  const out = `<path class="win" d="${win}"/><path class="mor" d="${mortar}"/><path class="cht" d="${chart}"/>${words}<path class="flr" d="${floor}L${W + 20} ${H + 20}Z"/>`;
  all('.bricks', wall).forEach(s => s.innerHTML = out);
  lit.style.width = W + 'px'; lit.style.height = H + 'px'; sizeLight();
}

/* ---------- pupils ---------- */
const look = {x: innerWidth * .3, y: innerHeight * .8, t: 0}, lamp1 = {x: 0, y: 0}, lamp2 = {x: 0, y: 0};
const aim = (e, dx, dy) => { // e: centre, radii, pupil centre -> pupil offset
  const [cx, cy, rx, ry, px, py] = e, l = Math.hypot(dx, dy) || 1, pull = Math.min(1, l / 1.4);
  return [cx - px + dx / l * pull * rx * .42, cy - py + dy / l * pull * ry * .22];
};
const pupils = q => all(q + ' .pupil').map(g => ({g, e: g.dataset.e.split(',').map(Number)}));
function gaze(set, to, wide = 1){
  for (const {g, e} of set){
    const m = g.parentNode.getScreenCTM(); if (!m) continue;
    const k = m.a * e[2] * 1.6, [x, y] = aim(e, (to.x - m.a * e[0] - m.e) / k, (to.y - m.d * e[1] - m.f) / k);
    const t = `translate(${(x + e[4] * (1 - wide)).toFixed(0)} ${y.toFixed(0)}) scale(${wide.toFixed(2)} 1)`; if (g._t !== t) g.setAttribute('transform', g._t = t); // repaint only when an eye really moves
  }
}

/* ---------- the searchlight ---------- */
const lens = $('lens'), halo = $('halo'), beam = $('beam');
const light = {x: 0, y: 0, r: 200, on: false, W: 1, H: 1, wide: 1, held: 2.8};
let headAt = [0, 0], castShadow = null;
function sizeLight(){
  const b = night.getBoundingClientRect(); light.W = b.width; light.H = b.height; light.r = lens.offsetWidth / 2;
  const ring = light.r * 2 + Math.max(26, light.r * .2); halo.style.width = halo.style.height = ring + 'px'; light.ring = ring / 2; beam.style.height = light.r * 2 + 'px';
  spot(); if (!light.on){ [light.x, light.y] = headAt; light.on = true; } aimLight();
}
function spot(){ // where his head is, for the current camera
  const one = wall.dataset.cam === '1', [x0, y0, x1, y1] = place(night.querySelector(one ? '.subject' : '.hole')); headAt = [(x0 + x1) / 2, y0 + (y1 - y0) * (one ? .3 : .42)];
}
const beamTo = (el, sx, sy, x, y, r) => { const l = Math.hypot(x - sx, y - sy); el.style.transform = `translate(${sx}px,${sy - r}px) rotate(${Math.atan2(y - sy, x - sx)}rad) scale(${l / 1000},1)`; };
function aimLight(){
  const {x, y, r} = light;
  lens.style.transform = `translate3d(${x - r}px,${y - r}px,0)`; lit.style.transform = `translate3d(${r - x}px,${r - y}px,0)`;
  halo.style.transform = `translate3d(${x - light.ring}px,${y - light.ring}px,0)`; beamTo(beam, light.W * .47, -90, x, y, r);
}
const TAG = {on: 'Subject 001  jailcat  $JAIL', off: 'Searching'};
const heroEyes = pupils('.wall'); castShadow = lit.querySelector('.cast');
function heroFrame(t, dt){
  let tx, ty, pace = 2.4;
  if (light.held > t){ [tx, ty] = headAt; pace = 9; }
  else if (Date.now() - look.t < 2600 && look.on === 'wall'){ const b = wall.getBoundingClientRect(); tx = look.x - b.left; ty = clamp(0, look.y - b.top, light.H); pace = 8; }
  else { // drifts off across the wall, then comes back and sits on him for a while
    const a = (t - 2.8) * .55, u = clamp(0, ((1 - Math.cos(a)) / 2 - .28) / .72, 1), away = u * u * (3 - 2 * u), wide = light.W > 780, left = Math.floor(a / (2 * Math.PI)) % 2 === 0;
    tx = headAt[0] + away * light.W * (wide ? -.62 : left ? -.42 : .42) + Math.sin(t * .9) * light.r * .1; ty = headAt[1] + Math.sin(a) * light.H * (wide ? .12 : .16) * away + Math.sin(t * 1.3) * light.r * .06; }
  const e = 1 - Math.exp(-dt * pace); light.x += (tx - light.x) * e; light.y += (ty - light.y) * e; aimLight();
  const near = Math.hypot(light.x - headAt[0], light.y - headAt[1]) < light.r * .82; setLock(near);
  light.wide += ((near ? .5 : 1.22) - light.wide) * (1 - Math.exp(-dt * (near ? 14 : 4)));
  const b = night.getBoundingClientRect(); lamp1.x = b.left + light.x; lamp1.y = b.top + light.y; gaze(heroEyes, lamp1, light.wide);
  const k = 1400 / Math.max(1, light.H); castShadow.setAttribute('transform', `translate(${clamp(-190, (headAt[0] - light.x) * k * .3 + 44, 190).toFixed(1)} ${clamp(-60, (headAt[1] - light.y) * k * .12 + 22, 80).toFixed(1)})`);
}
function setLock(on){ if (wall.classList.contains('locked') === on && setLock.done) return; setLock.done = true; wall.classList.toggle('locked', on); all('.tag').forEach(e => e.textContent = on ? TAG.on : TAG.off); }

function alarm(t){ replay(wall, 'alarm'); light.held = t + 3.6; }
let now = 0;
wall.addEventListener('click', e => {
  const c = e.target.closest('[data-cam-to]');
  if (c && c.dataset.camTo !== wall.dataset.cam){ wall.dataset.cam = c.dataset.camTo; replay($('static'), 'on'); spot(); light.held = now + 1.6; }
  if (e.target.closest('[data-rewind]')) return opening();
  if (e.target.closest('.hole')){ replay(wall, 'hit'); alarm(now); }
  if (e.target.closest('.subject')){ all('.subject', wall).forEach(s => { replay(s, 'poked'); s.classList.add('talking'); }); clearTimeout(alarm.t); alarm.t = setTimeout(() => all('.subject', wall).forEach(s => s.classList.remove('talking')), 1500); alarm(now); }
});
const two = n => String(n).padStart(2, '0');
function tick(){ const d = new Date(); all('.clock').forEach(c => c.innerHTML = `<b>${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())} </b>${two(d.getHours())}:${two(d.getMinutes())}:${two(d.getSeconds())}`); }
tick(); setInterval(tick, 1000);
const wallWatch = new ResizeObserver(buildWall); wallWatch.observe(night); document.fonts?.ready.then(buildWall);

/* ---------- under the lamp ---------- */
$('lamp').innerHTML = `<ellipse class="spill" cy="1452" rx="640" ry="88" fill="#a37d0c"/>
  <g class="swing"><path fill="#4a390a" d="M-110 60L-590 1450Q0 1536 590 1450L110 60z"/><path fill="#7d610c" d="M-60 60L-350 1476Q0 1512 350 1476L60 60z"/><path stroke="#5a5040" stroke-width="9" d="M0-900V-60"/><path fill="#fff3b8" d="M-62 50a62 44 0 0 0 124 0z"/><path fill="#fdc90b" stroke="#050505" stroke-width="10" stroke-linejoin="round" d="M-34-78H34L48-34C116-20 158 14 172 62H-172C-158 14-116-20-48-34z"/></g>`;
const LINES = ['lawyer.', 'what salmon.', 'i was home all night. i don’t have a home.', 'the tape is medical.', 'ask the goose.', 'meow is not a confession.'];
let said = 0, hush;
$('talk').onclick = () => {
  const b = $('bubble'); b.textContent = LINES[said++ % LINES.length]; replay(b, 'on'); b.parentNode.classList.add('talking');
  $('talk').textContent = 'Keep pushing'; clearTimeout(hush);
  hush = setTimeout(() => { b.classList.remove('on'); b.parentNode.classList.remove('talking'); $('talk').textContent = 'Make him talk'; }, 5000);
};

/* ---------- the witness ---------- */
const GOOSE = 'M372 960C392 760 424 500 452 330C474 178 566 88 690 92C834 96 936 196 948 330C952 380 950 428 958 470C988 528 1040 578 1066 622C1076 642 1066 652 1046 658L958 678C966 770 976 860 984 960Z';
const FISH = 'M1130 560C1190 500 1300 492 1376 556C1398 536 1430 512 1462 508C1450 548 1450 590 1466 632C1432 626 1400 604 1378 584C1300 644 1190 632 1130 560Z';
const ARM = 'M850 930C960 880 1090 770 1092 560';
const fringe = (d, arm) => [['red','#e0402f',-11,0],['blue','#3f86f0',11,-5],['','#030303',0,0]].map(([c, f, x, y]) => `<path class="${c}" d="${d}" ${arm ? `fill="none" stroke="${f}" stroke-width="92" stroke-linecap="round"` : `fill="${f}"`} transform="translate(${x} ${y})"/>`).join('');
const leaf = (x, y, a, l) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0C${l*.3} ${-l*.16} ${l*.7} ${-l*.13} ${l} 0C${l*.7} ${l*.07} ${l*.3} ${l*.08} 0 0Z"/>`;
const town = (() => { const r = rng(77); let d = 'M226 900', lights = ''; for (let x = 226; x < 1316;){ const w = 46 + r() * 74, h = 60 + r() * 190; d += `V${900 - h}H${x + w}`; for (let y = 900 - h + 18; y < 850; y += 30) for (let i = x + 12; i < x + w - 14; i += 24) if (r() > .78) lights += `M${i | 0} ${y | 0}h9v12h-9z`; x += w; } return `<path fill="#5c3f02" d="${d}V900Z"/><path fill="#ffe48a" d="${lights}"/>`; })();
$('film').innerHTML = `<defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a86f00"/><stop offset=".6" stop-color="#eeb00c"/><stop offset="1" stop-color="#ffe06a"/></linearGradient><clipPath id="pane"><path d="M226 26H1316V900H226z"/></clipPath>
  <linearGradient id="red" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#c3261a" stop-opacity=".75"/><stop offset="1" stop-color="#c3261a" stop-opacity="0"/></linearGradient><linearGradient id="blue" x1="1" x2="0" y1="0" y2="0"><stop offset="0" stop-color="#1f57c8" stop-opacity=".75"/><stop offset="1" stop-color="#1f57c8" stop-opacity="0"/></linearGradient></defs>
  <path fill="#0a0907" d="M-700 0H2300V900H-700z"/><path fill="#2c2410" d="M150 0H1400V900H150z"/><path fill="#4a3c18" d="M176 0H1366V900H176z"/><path fill="url(#dusk)" d="M226 26H1316V900H226z"/>
  <g clip-path="url(#pane)"><path class="sky" fill="#fff3c0" opacity=".55" d="M1000 900L890-200H1130L1020 900z"/>${town}</g>
  <path fill="#33290f" d="M574 26h20V900h-20zM946 26h20V900h-20zM226 444H1316v20H226z"/><path fill="#6a5521" d="M594 26h6V900h-6zM966 26h6V900h-6zM226 464H1316v6H226z"/>
  <path fill="#070604" d="M1400 0H2300V900H1376C1392 600 1384 300 1400 0z"/><path fill="#17130b" d="M1452 0h26C1470 300 1476 600 1466 900h-26C1452 600 1446 300 1452 0z"/>
  <path class="red" fill="url(#red)" d="M-700 0H226V900H-700z"/><path class="blue" fill="url(#blue)" d="M1316 0H2300V900H1316z"/>
  <g fill="#090805">${[[-20,300,-38,330],[-10,360,-14,430],[-30,430,8,420],[-10,520,-26,400],[-20,600,12,360],[-20,690,-18,390],[10,760,16,330],[-10,840,-34,400],[60,220,-58,240]].map(a => leaf(...a)).join('')}</g>
  <g id="goose" class="talker">${fringe(GOOSE)}</g>
  <g id="perp" class="talker" hidden><g transform="translate(-338 -257) scale(.92)">${fringe(ART.sheet.sil)}${eyes(ART.sheet, .4)}</g>
    <g id="fish">${fringe(ARM, 1)}<g transform="translate(-22 -28) scale(.88)">${fringe(FISH)}<circle cx="1180" cy="552" r="9" fill="${INK.y}"/><path id="tie" fill="${INK.y}" stroke="#030303" stroke-width="5" stroke-linejoin="round" d="M1222 596l30 2-7 22 18 62-24 26-22-28 14-62z"/></g></g></g>`;
const TAPE = [['goose','Anonymous','There was crime everywhere.'],['goose','Anonymous','A cat did it. He had a ski mask on.'],['goose','Officer','Can you describe the cat?'],['goose','Anonymous','I just did.'],
  ['perp','jailcat','Never seen that goose in my life.'],['goose','Anonymous','He took my salmon.'],['perp','jailcat','What salmon.'],['perp','Officer','Sir, you are holding a salmon.','fish'],['perp','jailcat','This is my lawyer.','fish tie']];
let at = 0, typing = 0;
const vis = (id, on) => $(id).style.display = on ? '' : 'none';
function type(text, n){ // the whole line keeps its place while it types, so nothing jumps
  const rest = document.createElement('s'); rest.textContent = text.slice(n); $('line').replaceChildren(text.slice(0, n), rest);
  $('witness').classList.toggle('speaking', n < text.length && $('who').textContent !== 'Officer'); clearTimeout(typing); typing = n < text.length ? setTimeout(type, 34, text, n + 1) : 0;
}
function roll(quiet){
  const [who, name, text, props = ''] = TAPE[at]; $('perp').removeAttribute('hidden');
  vis('goose', who === 'goose'); vis('perp', who === 'perp'); vis('fish', props.includes('fish')); vis('tie', props.includes('tie'));
  $('who').textContent = name; $('count').textContent = `${at + 1} of ${TAPE.length}`; $('next').textContent = at === TAPE.length - 1 ? 'Rewind' : 'Next';
  if (!quiet) $('read').textContent = `${name}: ${text}`; type(text, quiet || still ? text.length : 0);
}
$('witness').onclick = () => { if (typing) return type(TAPE[at][2], TAPE[at][2].length); at = (at + 1) % TAPE.length; roll(); }; roll(true);

/* ---------- the escape: he only moves in the dark ---------- */
const yard = $('yard'), runner = $('runner'), door = $('door'), pool = $('pool'), ray = $('ray'), runEyes = pupils('.runner');
const run = {W: 1, H: 1, cw: 100, x: 0, lx: 0, step: 0, out: 0, free: 0, wide: 1, t: 0};
function buildYard(){
  const W = yard.clientWidth, H = yard.clientHeight, first = run.W === 1, k = W / run.W; Object.assign(run, {W, H, cw: clamp(84, W * .11, 158)}); run.r = run.cw * 1.02;
  run.x = first ? W * .2 : run.x * k; run.lx = first ? W * .5 : run.lx * k; runner.style.width = run.cw + 'px'; pool.style.width = run.r * 2 + 'px'; pool.style.height = run.r * .5 + 'px';
  const top = H * .4, g = H * .8, small = W < 781, row = small ? 34 : 44, cut = (x, y) => y > top + 2 && y < g; let wire = '', posts = '';
  for (let x = -20; x < W + 40; x += small ? 21 : 30) wire += `M${x} ${top - 16}a${small ? 14 : 20} ${small ? 13 : 18} 0 1 1 1 .1`;
  for (let x = small ? 40 : 90; x < W; x += small ? 120 : 230) posts += `M${x} ${top}v${small ? -36 : -50}`;
  $('fence').setAttribute('viewBox', `0 0 ${W} ${H}`);
  $('fence').innerHTML = `<path style="fill:#15120c" d="M0 ${top}H${W}V${g}H0z"/><path stroke="#2d2718" stroke-width="3" d="${brickPath(W, H, {row, len: small ? 84 : 120, seed: 99, free: cut, top, amp: .6})}"/>
    <path stroke="#4b4128" stroke-width="3" d="${posts}"/><path stroke="#5d5132" stroke-width="2.5" d="${wire}"/><path stroke="#3d3520" stroke-width="12" d="M-10 ${top}H${W + 10}"/>
    <path style="fill:#080705" d="M0 ${g}H${W}V${H}H0z"/><path stroke="#3d3520" stroke-width="4" d="M-10 ${g}H${W + 10}"/>`;
  const d = door.getBoundingClientRect(), y = yard.getBoundingClientRect(); run.door = d.left - y.left + d.width * .5; run.sky = -yard.offsetTop + 10; ray.style.top = run.sky + 'px'; paintYard(0);
}
function paintYard(dt){
  const {W, H, cw, r} = run, feet = H * .91, seen = !run.out && Math.abs(run.lx - run.x) < r * .92; run.seen = seen; runner.classList.toggle('seen', seen);
  const walk = seen || still ? 0 : run.step, hop = Math.abs(Math.sin(walk)) * cw * .07, tilt = Math.sin(walk) * 6, s = 1 - run.out * .35;
  runner.style.transform = `translate(${run.x - cw / 2}px,${feet - cw * 1.612 - hop}px) rotate(${tilt}deg) scale(${s})`; runner.style.transformOrigin = '50% 96%'; runner.style.opacity = 1 - run.out;
  pool.style.transform = `translate3d(${run.lx - r}px,${feet - r * .25}px,0)`; { const s = W * (W > 780 ? .62 : .8), y = feet - run.sky; ray.style.clipPath = `polygon(${s - 16}px 0,${s + 16}px 0,${run.lx + r}px ${y}px,${run.lx + r * .7}px ${y + r * .17}px,${run.lx - r * .7}px ${y + r * .17}px,${run.lx - r}px ${y}px)`; };
  run.wide += ((seen ? .5 : 1.2) - run.wide) * (1 - Math.exp(-dt * 12)); const b = yard.getBoundingClientRect(); lamp2.x = seen ? b.left + W / 2 : b.left + run.lx; lamp2.y = seen ? b.top - 200 : b.top + feet; gaze(runEyes, lamp2, run.wide);
}
function yardFrame(t, dt){
  run.t += dt; const held = Date.now() - look.t < 2600 && look.on === 'yard', b = yard.getBoundingClientRect();
  const to = held ? look.x - b.left : run.W * (.47 + .4 * Math.sin(run.t * .62 + .3)); run.lx += (to - run.lx) * (1 - Math.exp(-dt * (held ? 9 : 3)));
  if (run.out){ run.out += dt * 2.4; if (run.out > 1){ run.out = 1; if ((run.wait -= dt) < 0){ run.out = 0; run.x = -run.cw; } } }
  else if (!run.seen){ run.x += dt * Math.max(46, run.W * .085); run.step += dt * 9; if (run.x > run.door){ run.out = .01; run.wait = 1.4; run.free++; $('tally').textContent = `Escapes since you got here: ${run.free}`; replay(door, 'gone'); } }
  paintYard(dt);
}
const yardWatch = new ResizeObserver(buildYard); yardWatch.observe(yard);

/* ---------- one clock for everything that moves, only while it is on screen ---------- */
const onScreen = new Set(), watcher = new IntersectionObserver(es => es.forEach(e => onScreen[e.isIntersecting ? 'add' : 'delete'](e.target))); watcher.observe(wall); watcher.observe(yard);
const slowEyes = [...pupils('.model'), ...pupils('#film'), ...pupils('.face')], tapes = all('.tape');
let queued = false;
function rest(){ queued = false; gaze(slowEyes, look); if (!still) tapes.forEach((s, i) => { const y = s.parentNode.getBoundingClientRect().top; s.style.transform = `translateX(${(clamp(-1, y / innerHeight, 1) * (i % 2 ? -1 : 1) * 7).toFixed(2)}vw)`; }); }
const ask = () => { if (!queued){ queued = true; requestAnimationFrame(rest); } };
const seen = e => { look.x = e.clientX; look.y = e.clientY; look.t = Date.now(); look.on = e.target.closest?.('.wall') ? 'wall' : e.target.closest?.('.yard') ? 'yard' : ''; ask(); };
for (const n of ['pointermove', 'pointerdown']) addEventListener(n, seen, {passive: true});
addEventListener('touchmove', e => { const t = e.touches[0]; seen({clientX: t.clientX, clientY: t.clientY, target: e.target}); }, {passive: true});
addEventListener('scroll', ask, {passive: true}); addEventListener('resize', ask);
if (still){ setLock(true); requestAnimationFrame(() => { heroFrame(0, 0); run.lx = run.W * .62; run.x = run.W * .4; paintYard(0); }); }
else {
  let last = 0;
  requestAnimationFrame(function frame(ms){ const dt = Math.min(.05, (ms - last) / 1000); last = ms; now += dt; if (onScreen.has(wall)) heroFrame(now, dt); if (onScreen.has(yard)) yardFrame(now, dt); requestAnimationFrame(frame); });
  setInterval(() => { if (Date.now() - look.t > 4000 && !document.hidden){ look.x = Math.random() * innerWidth; look.y = Math.random() * innerHeight; ask(); } }, 1700);
}

/* ---------- mugshots ---------- */
const WALLS = [['Crimepad gold','#12110f'],['Pale yellow','#f3eca0'],['Brick','#e6dcda'],['White','#ffffff'],['Salmon','#f59a83'],['Tape yellow','#fdc90b']];
const FITS = ['Own fur','County orange','Stripes'];
const CHARGES = ['grand theft salmon','loitering with whiskers','knocked it off the table','breaking, entering, napping','impersonating a smaller cat','aggravated purring','bit the hand that fed him','3 a.m. zoomies, repeat offender','tampering with a cardboard box','bought the top, twice','resisting a bath','staring at a wall, menacingly'];
$('walls').innerHTML = WALLS.map(([n, c], i) => `<span class="pick sw" style="--c:${c}"><input type="radio" name="wall" id="w${i}" value="${i}" ${i ? '' : 'checked'}><label for="w${i}">${n}</label></span>`).join('');
$('fits').innerHTML = FITS.map((n, i) => `<span class="pick"><input type="radio" name="fit" id="f${i}" value="${i}" ${i ? '' : 'checked'}><label for="f${i}">${n}</label></span>`).join('');
const cv = $('shot'), g = cv.getContext('2d'), P2 = {}, path = d => P2[d] ??= new Path2D(d), fill = (d, c) => { g.fillStyle = INK[c] || c; g.fill(path(d)); };
let stare = [.2, .55];
const FONT = '"Shantell Sans","Comic Neue",sans-serif';
function fit(text, weight, size, max){ do g.font = `${weight} ${size}px ${FONT}`; while (g.measureText(text).width > max && (size -= 2) > 20); }
function shoot(){
  const S = 1200, wallC = WALLS[+$('form').elements.wall.value][1], suit = +$('form').elements.fit.value, night = wallC === '#12110f', name = $('name').value.trim() || 'no name given', charge = $('charge').value.trim() || 'under review', a = ART.sheet;
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = wallC; g.fillRect(0, 0, S, S);
  if (night) for (const [x, y, r, o] of [[60, 20, 700, .5], [1180, 1080, 980, .95]]){ const h = g.createRadialGradient(x, y, 0, x, y, r); h.addColorStop(0, `rgba(253,190,11,${o})`); h.addColorStop(1, 'rgba(253,190,11,0)'); g.fillStyle = h; g.fillRect(0, 0, S, S); }
  // height chart
  g.strokeStyle = g.fillStyle = night ? '#f6cf1c' : INK.k; g.globalAlpha = .5; g.lineCap = 'round';
  for (let i = 0, y = 70; y < S; y += 74, i++){
    const big = i % 2 === 0; g.lineWidth = big ? 6 : 3; g.beginPath(); g.moveTo(big ? 96 : 0, y); for (let x = big ? 96 : 0; x <= S - (big ? 96 : 0); x += 40) g.lineTo(x, y + Math.sin(x / 90 + i) * 1.8); g.stroke();
    if (big){ g.font = `800 40px ${FONT}`; g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillText(45 - i * 2.5 | 0, 48, y); g.fillText(45 - i * 2.5 | 0, S - 48, y); }
  }
  g.globalAlpha = 1;
  // the cat
  g.save(); g.translate(-452, -262); g.scale(1.03, 1.03); fill(a.sil, 'k');
  const cloth = f => f.b[1] > 1000 && f.b[1] < 1290;
  a.fur.forEach(f => {
    if (!suit || !cloth(f)) return fill(f.d, 'f');
    fill(f.d, suit === 1 ? '#f0701d' : '#f4f0ea');
    if (suit === 2){ g.save(); g.clip(path(f.d)); g.fillStyle = INK.k; for (let y = 1090; y < 1700; y += 92) g.fillRect(600, y, 800, 44); g.restore(); }
  });
  fill(a.mask, 'm'); fill(a.yel, 'y');
  a.eyes.forEach(e => { fill(e.eye, 'y'); const [dx, dy] = aim([...e.c, ...e.r, ...e.p], ...stare); g.save(); g.clip(path(e.eye)); g.translate(dx, dy); fill(e.pupil, 'k'); g.restore(); });
  if ($('mouth').checked) a.mouth.forEach(([c, d]) => fill(d, c));
  g.restore();
  if ($('bars').checked) for (let x = 165; x <= S + 20; x += 348){ g.fillStyle = INK.k; g.fillRect(x - 32, -10, 64, S + 20); g.fillStyle = INK.b; g.fillRect(x - 23, -10, 46, S + 20); g.fillStyle = '#c9c3c0'; g.fillRect(x - 17, -10, 9, S + 20); }
  // the board, held out in front of any bars
  g.save(); g.translate(600, 1010); g.rotate(-.018); g.fillStyle = INK.k; g.beginPath(); g.roundRect(-400, -140, 800, 280, 14); g.fill();
  g.strokeStyle = '#fff'; g.lineWidth = 5; g.beginPath(); g.roundRect(-382, -122, 764, 244, 8); g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff'; fit(name, 800, 104, 640); g.fillText(name, 0, 6);
  g.fillStyle = INK.y; fit(charge, 700, 46, 640); g.fillText(charge, 0, 84);
  [1, 0].forEach(i => { const h = ART.hands[i], w = h.b[2] - h.b[0]; g.save(); g.translate(i ? -400 : 400, -10); g.scale(.86, .86); g.translate(-(h.b[0] + w / 2), -(h.b[1] + h.b[3]) / 2); fill(h.k, 'k'); fill(h.f, 'f'); g.restore(); });
  g.restore();
  g.fillStyle = g.createPattern(paper, 'repeat'); g.fillRect(0, 0, S, S);
}
$('form').addEventListener('input', shoot);
$('shuffle').onclick = () => { const now = $('charge').value, rest = CHARGES.filter(c => c !== now); $('charge').value = rest[Math.random() * rest.length | 0]; shoot(); replay($('photo'), 'flash'); };
cv.addEventListener('click', e => { const b = cv.getBoundingClientRect(); stare = [((e.clientX - b.left) / b.width - .5) * 4.4, ((e.clientY - b.top) / b.height - .38) * 4.4]; shoot(); });
cv.addEventListener('keydown', e => { const d = {ArrowLeft:[-.5,0],ArrowRight:[.5,0],ArrowUp:[0,-.5],ArrowDown:[0,.5]}[e.key]; if (d){ e.preventDefault(); stare = stare.map((v, i) => Math.max(-2, Math.min(2, v + d[i]))); shoot(); } });
shoot(); document.fonts?.load(`800 60px ${FONT}`).then(() => document.fonts.load(`700 46px ${FONT}`)).then(shoot, () => {});

/* ---------- saving files: the claude.ai viewer has its own way, everywhere else is a plain download ---------- */
const viewer = window.claude?.use ? window.claude.use('downloads').catch(() => null) : null;
async function save(filename, blob){
  if (viewer){ const d = await viewer; if (!d) throw 0; return d.save({filename, data: blob}); }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
$('form').onsubmit = e => {
  e.preventDefault(); replay($('photo'), 'flash'); const file = `jailcat-${($('name').value.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')) || 'mugshot'}.png`;
  cv.toBlob(b => save(file, b).then(() => $('saved').textContent = 'He’s in the system.', () => $('saved').textContent = 'Couldn’t save it here. Right-click or hold the photo to keep it.'));
};
const SHELF = [['Banner','jailcat-banner.jpg'],['PFP','jailcat-pfp.jpg'],['Talking cat','jailcat-sheet.jpg'],['Silent cat','jailcat-sheet-silent.jpg'],['Wordmark','jailcat-wordmark.svg']];
$('chalk').setAttribute('viewBox', '560 320 900 1400'); $('chalk').innerHTML = `<path d="${ART.sheet.sil}"/>`;
$('shelf').innerHTML = SHELF.map(([n, f], i) => `<figure><b class="mark" aria-hidden="true">${i + 1}</b><img src="art/${f}" alt="${n}" loading="lazy" ${f.endsWith('svg') ? 'class="word"' : ''}><figcaption>${n}<a href="art/${f}" download="${f}" aria-label="Save ${n}">Save</a></figcaption></figure>`).join('');
$('shelf').onclick = e => { const a = e.target.closest('a'); if (!a || !viewer) return; e.preventDefault(); fetch(a.getAttribute('href')).then(r => r.blob()).then(b => save(a.download, b)).then(() => a.textContent = 'Saved', () => a.textContent = 'Not saved'); };
rest();

/* ---------- the opening ---------- */
let settle = 0;
function opening(){
  scrollTo({top: 0, behavior: 'instant'}); clearTimeout(settle); all('.subject', wall).forEach(s => s.classList.remove('poked', 'talking')); wall.classList.remove('land', 'alarm', 'hit'); wall.dataset.cam = '1'; spot(); wall.classList.add('dark');
  INTRO.play($('intro'), {land(){ look.on = ''; [light.x, light.y] = headAt; light.held = now + 3.4; wall.classList.remove('dark'); wall.classList.add('land'); settle = setTimeout(() => wall.classList.remove('land'), 1500); }});
}
if (still || location.hash) $('intro').hidden = true; else opening();
}
