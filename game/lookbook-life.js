// ═══ The Lookbook: Planet Life ═══
// The planet's families (Visual Dictionary: Planet life, and each family's entry), a ladder each: its four stages left
// to right, WATCHING, WARNING, STRIKING, HUNTING, each set off by walking past. Behind each stage, the ground and sky of
// the areas it belongs to (the Area Strip's), so the drift shows too. Every family shows its tell before it acts.
// Studies of how each looks, warns and escalates, not the art (phase 4), and not yet what each can do (phase 3).
// So far: the plants (Turners, Snappers, Creepers, Puffers, Blades, Airborne).

const PL_X = LB_PL + 20, PL_FW = 330, PL_SX = 52, PL_SW = 74, PL_G = 300;   // start, a family's width, its first stage, a stage's width
const PL_STAGES = ['WATCHING', 'WARNING', 'STRIKING', 'HUNTING'], PL_AREA = [0, 1, 3, 6];   // each stage's area (Planet life): the
                                                                                         // field, the lake, inside the mountains, the ice forest
const PL_LEAF = [['#1e4a18', '#2e6a22', '#4a8a32'], ['#183e1c', '#24582a', '#3a7038'],      // leaves, darkening to the planet's
                 ['#142e2a', '#1e4440', '#2e5a58'], ['#0e1a2a', '#16283e', '#24406a']];     // blue-black as the game goes on
const PL_HEAD = ['#e8d070', '#d8c068', '#b8a868', '#8a98a8'];
const plDx = x => (P.x + P.w / 2) - x;
const plNear = (x, r) => Math.abs(plDx(x)) < r && P.y > PL_G - 70;
function plHit(o, x){                                     // knockback, with the planet's blue (Visual Dictionary: Knockback)
  if(o.cool > 0 || GM_STATE.rescue) return;
  const away = P.vx ? -Math.sign(P.vx) : (plDx(x) >= 0 ? 1 : -1);
  P.push = 14; P.pushV = 3.2 * away; P.vy = -2.6; P.grnd = false; GM_STATE.flash = 14; o.cool = 150; SND.sfx('drop');
}
const plLine = (x0, y0, x1, y1, col) => { ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0 + 0.5, y0 + 0.5); ctx.lineTo(x1 + 0.5, y1 + 0.5); ctx.stroke(); };

// ── TURNERS: flower-headed watchers ──
function turnersInit(o, s){ o.p = [-14, 0, 14].map(dx => ({x: o.x + dx, turn: 0})); o.wave = -1; }
function turnersTick(o, s){
  const reach = [1.5, 2.5, 3, 3.5][s];
  for(const p of o.p){ const on = s === 3 || plNear(p.x, 80), want = on ? Math.max(-1, Math.min(1, plDx(p.x) / 30)) * reach : 0;
    p.turn += (want - p.turn) * (s === 3 ? 0.15 : 0.05); }
  if(s === 2){ if(o.wave < 0 && plNear(o.x, 50)) o.wave = 0; if(o.wave >= 0 && ++o.wave > 120) o.wave = plNear(o.x, 50) ? -2 : -1; }
}
function turnersDraw(o, s){
  const L = PL_LEAF[s];
  o.p.forEach((p, i) => { const top = PL_G - 20 - (s === 3 ? 3 : 0), sl = PL_G - top;
    for(let y = 0; y < sl - 3; y++){ const k = 1 - y / sl; ctx.fillStyle = L[0]; ctx.fillRect(Math.round(p.x + p.turn * k * k), top + y + 3, 1, 1); }
    ctx.fillStyle = L[1]; ctx.fillRect(Math.round(p.x + p.turn * 0.3) - 2, PL_G - 7, 2, 1); ctx.fillRect(Math.round(p.x + p.turn * 0.3) + 1, PL_G - 9, 2, 1);   // leaves
    const hx = Math.round(p.x + p.turn), f = p.turn >= 0 ? 1 : -1;
    ctx.fillStyle = PL_HEAD[s]; ctx.fillRect(hx - 3, top, 7, 4); ctx.fillRect(hx - 2, top - 1, 5, 1); ctx.fillRect(hx - 2, top + 4, 5, 1);   // petals
    ctx.fillStyle = L[0]; ctx.fillRect(hx - 1 + f, top + 1, 3, 2);                                                                            // its face
    const lit = s === 3 || (s === 1 && Math.abs(p.turn) > 2) || (s === 2 && o.wave >= i * 10 && o.wave < i * 10 + 60);
    ctx.fillStyle = lit ? '#6aa8ff' : L[0]; ctx.fillRect(hx + f * 2, top + 1, 1, 1); });
  if(s === 2 && o.wave >= 0){ ctx.fillStyle = COL.blue[0];                       // the alarm, running on ahead of him
    for(let k = 0; k < 6; k++){ const ax = o.x + 20 + o.wave * 1.2 - k * 6; if(ax > o.x + 20 && ax < o.x + 36 + PL_SW) ctx.fillRect(Math.round(ax), PL_G - 2, 2, 1); } }
}

// ── SNAPPERS: trap jaws ──
function snappersInit(o, s){ o.j = (s === 3 ? [-16, 0, 16] : [0]).map(dx => ({x: o.x + dx, open: 0.4, t: 0, cool: 0})); }
function snappersTick(o, s){
  for(const j of o.j){ if(j.cool > 0) j.cool--;
    if(s === 0){ j.open = 0.35 + 0.25 * Math.sin(frame / 40 + j.x); continue; }                       // breathing, facing him
    if(s === 3){ const ahead = plNear(j.x, 44) && Math.sign(-plDx(j.x)) === P.dir;                    // a gate: shut ahead of him,
      j.open += ((ahead ? 0 : 0.9) - j.open) * 0.3; if(j.open < 0.2 && Math.abs(plDx(j.x)) < 7) plHit(j, j.x); continue; }   // open behind
    if(j.t > 0){ j.t++; if(j.t < 30) j.open += (1 - j.open) * 0.2;                                    // the tell: open wide, and hold
      else { j.open *= 0.4; if(j.t === 31){ SND.sfx('step'); if(s === 2 && Math.abs(plDx(j.x)) < 16) plHit(j, j.x); } if(j.t > 50){ j.t = 0; j.cool = 70; } } }
    else { j.open += (0.4 - j.open) * 0.1; if(j.cool <= 0 && plNear(j.x, s === 1 ? 34 : 26)) j.t = 1; } }
}
function snappersDraw(o, s){
  const L = PL_LEAF[s];
  for(const j of o.j){ const f = plDx(j.x) >= 0 ? 1 : -1, hx = j.x, hy = PL_G - 16, a = j.open * 0.9;
    ctx.fillStyle = L[0]; ctx.fillRect(hx, hy, 2, 16); ctx.fillStyle = L[1]; ctx.fillRect(hx - 3, PL_G - 6, 3, 2); ctx.fillRect(hx + 2, PL_G - 9, 3, 2);
    for(const sgn of [-1, 1]){ const ang = sgn * a;                                // two jaws, hinged at the stalk's top, facing him
      for(let k = 1; k <= 11; k++){ const w = k < 3 ? 2 : k < 9 ? 3 : 2, cx = hx + 1 + f * Math.cos(ang) * k, cy = hy - Math.sin(ang) * k;
        for(let q = 0; q < w; q++){ ctx.fillStyle = q === 0 ? L[2] : L[1]; ctx.fillRect(Math.round(cx), Math.round(cy + sgn * q), 1, 1); }
        if(k % 2 === 1 && k > 2){ ctx.fillStyle = s >= 2 ? '#6aa8ff' : '#e8e0c0'; ctx.fillRect(Math.round(cx), Math.round(cy - sgn), 1, 1); } } } }  // teeth, on the inside
}

// ── CREEPERS: the Garden's vines (lookbook-garden.js), a stage each; hunting, three at once ──
function creepersInit(o, s){ o.v = (s === 3 ? [-18, 0, 18] : [0]).map(dx => ({x: o.x + dx, stage: Math.min(2, s), reach: 0, shiver: 0, cool: dx ? 20 + dx : 0})); }
function creepersTick(o, s){ for(const v of o.v){ if(s === 0){ v.shiver += ((plNear(v.x, 46) ? 0.5 : 0) - v.shiver) * 0.05; v.reach = 0; } else gmVineTick(v); } }
function creepersDraw(o, s){ for(const v of o.v) gmVineDraw(v); }

// ── PUFFERS: pods that swell, then burst ──
function puffersInit(o, s){ o.p = (s === 3 ? [-24, -8, 8, 24] : [0]).map(dx => ({x: o.x + dx, swell: 0, t: 0, cool: 0, cloud: 0, cx: 0, cr: 0})); }
function puffersTick(o, s){
  o.p.forEach((p, i) => { if(p.cool > 0) p.cool--; if(p.cloud > 0) p.cloud--;
    if(s === 0) return;
    if(p.t > 0){ p.t++; const dur = s === 3 ? 14 : 40;
      p.swell = Math.min(1, p.t / dur);
      if(p.t === dur){ p.swell = 0; p.t = 0; p.cool = s === 3 ? 400 : 150; p.cloud = s === 1 ? 50 : 110;
        const toward = plDx(p.x) >= 0 ? 1 : -1; p.cx = p.x + toward * (s === 1 ? 14 : 4); p.cr = s === 1 ? 8 : 24; SND.sfx('splash');
        if(s === 3){ const nx = o.p[i + P.dir]; if(nx && nx.cool <= 0 && nx.t === 0) nx.t = 1; } } }        // the next in the chain
    else if(p.cool <= 0 && plNear(p.x, s === 3 ? 10 : 46) && (s !== 3 || i === (P.dir > 0 ? 0 : o.p.length - 1) || true)) p.t = 1; });
}
function plCloudOn(){ for(const f of LF.fams) if(f.kind === 'puffers') for(const o of f.st) for(const p of o.p) if(p.cloud > 0 && o.s >= 2 && Math.abs(plDx(p.cx)) < p.cr) return true; return false; }
function puffersDraw(o, s){
  const L = PL_LEAF[s];
  for(const p of o.p){ const r = 5.5 + p.swell * 3, f = plDx(p.x) >= 0 ? 1 : -1, cy = PL_G - 13;
    ctx.fillStyle = L[0]; ctx.fillRect(p.x, cy + 3, 1, 10);
    ctx.fillStyle = L[1]; ctx.beginPath(); ctx.ellipse(p.x + 0.5, cy, r, r * 0.85, 0, 0, 7); ctx.fill();
    ctx.fillStyle = L[0]; ctx.fillRect(Math.round(p.x - r * 0.6), cy - 1, 2, 2);
    ctx.fillStyle = p.swell > 0.3 ? '#c8d0b0' : L[2]; ctx.fillRect(Math.round(p.x + f * r * 0.5), Math.round(cy - r * 0.6), 1, Math.round(r * 1.2)); }   // its seam
}
function puffersFront(o, s){                              // the clouds, over him: dull, never glowing
  for(const p of o.p){ if(p.cloud <= 0) continue; const k = Math.min(1, p.cloud / 30), cy = PL_G - 10 - (110 - p.cloud) * 0.05;
    const rx = p.cr, ry = p.cr * 0.6, drift = (110 - p.cloud) * 0.08;       // a drift of spores: dithered specks, thick at the
    for(let y = -ry; y <= ry; y++) for(let x = -rx; x <= rx; x++){            // heart and thinning out, so it never reads as a bubble
      const d = Math.hypot(x / rx, y / ry) + Math.sin(x * 0.4 + y * 0.7 + p.cloud * 0.05) * 0.15;
      const dens = (1 - d) * 1.4 * k, hsh = hash2((x + drift * 3) | 0, (y - drift) | 0);
      if(dens > hsh){ ctx.fillStyle = hsh < dens * 0.4 ? 'rgba(150,158,132,0.8)' : 'rgba(110,120,100,0.6)';
        ctx.fillRect(Math.round(p.cx + x + drift), Math.round(cy + y), 1, 1); } } }
}

// ── BLADES: grass that parts, leans, snaps, and comes in a wave ──
function bladesInit(o, s){ o.b = []; for(let k = 0; k < 13; k++) o.b.push({x: o.x - 26 + k * 4 + (hash2(k, s) * 2 | 0), h: 8 + (hash2(s, k) * 5 | 0), lean: 0}); o.t = 0; o.cool = 0; o.front = null; }
function bladesTick(o, s){
  if(o.cool > 0) o.cool--;
  if(s === 0){ for(const b of o.b){ const d = plDx(b.x), want = Math.abs(d) < 8 && P.grnd ? -Math.sign(d) * 4 : 0; b.lean += (want - b.lean) * 0.2; } return; }
  if(s === 3){ if(!o.front && o.cool <= 0 && plNear(o.x, 70)) o.front = {x: plDx(o.x) >= 0 ? o.x - 30 : o.x + 30, dir: plDx(o.x) >= 0 ? 1 : -1};
    if(o.front){ o.front.x += o.front.dir * 1.6;
      if(Math.abs(o.front.x - (P.x + P.w / 2)) < 4 && P.y > PL_G - 40){ plHit(o, o.front.x - o.front.dir * 10); o.front = null; }
      else if(Math.abs(o.front.x - o.x) > 60){ o.front = null; o.cool = 90; } }
    for(const b of o.b){ const d = o.front ? (b.x - o.front.x) * o.front.dir : 99, want = d > -10 && d < 0 ? o.front.dir * 6 : Math.sin(frame / 30 + b.x) * 0.5;
      b.lean += (want - b.lean) * 0.3; } return; }
  if(o.t > 0){ o.t++; const dir = plDx(o.x) >= 0 ? 1 : -1;
    for(const b of o.b){ let want = o.t < 40 ? -dir * 3 : 0;                         // the tell: all lean one way, as if a wind came
      if(o.t >= 40 && s === 1) want = (hash2(b.x, frame >> 1) - 0.5) * 3;            // then stiffen and rattle
      if(o.t >= 40 && s === 2) want = dir * 7;                                       // or snap flat towards him
      b.lean += (want - b.lean) * (o.t >= 40 && s === 2 ? 0.6 : 0.15); }
    if(s === 2 && o.t === 42 && Math.abs(plDx(o.x)) < 30) plHit(o, o.x);
    if(o.t > 90){ o.t = 0; o.cool = 120; } }
  else { for(const b of o.b) b.lean += (Math.sin(frame / 40 + b.x) * 0.6 - b.lean) * 0.1; if(o.cool <= 0 && plNear(o.x, 44)) o.t = 1; }
}
function bladesDraw(o, s){
  const L = PL_LEAF[s];
  for(const b of o.b){ const h = b.h - Math.abs(b.lean) * 0.4; plLine(b.x, PL_G - 1, Math.round(b.x + b.lean), Math.round(PL_G - 1 - h), Math.abs(b.lean) > 5 && s >= 2 ? COL.blue[0] : s === 3 ? L[2] : L[1]);
    ctx.fillStyle = s === 3 ? '#5a7aaa' : L[2]; ctx.fillRect(Math.round(b.x + b.lean), Math.round(PL_G - 1 - h), 1, 1); }
}

// ── AIRBORNE: spinning keys, like sycamore seeds ──
function airborneInit(o, s){ o.k = []; o.t = 0; o.cool = 60; o.follow = 0; }
function plKey(o, vx, vy, home){ o.k.push({x: o.x + (Math.random() - 0.5) * 6, y: PL_G - 30, vx, vy, a: Math.random() * 6, home, life: 0, landed: false}); }
function airborneTick(o, s){
  if(o.cool > 0) o.cool--;
  if(s === 0){ if(o.cool <= 0){ plKey(o, 0, 0.25, 0); o.cool = 90; } }
  else if(o.t > 0){ o.t++;
    if(o.t === 30){ const n = s === 3 ? 10 : s === 2 ? 4 : 6;
      for(let i = 0; i < n; i++) plKey(o, (Math.random() - 0.5) * 0.6, s === 1 ? 0.5 : 0.2, s === 1 ? 0 : s === 2 ? 1 : 2);
      if(s === 1){ const short = (P.x + P.w / 2) - (plDx(o.x) >= 0 ? 16 : -16); for(const k of o.k) if(!k.landed && k.life === 0) k.tx = short + (Math.random() - 0.5) * 10; }
      o.t = 0; o.cool = s === 3 ? 360 : 180; } }
  else if(o.cool <= 0 && plNear(o.x, s === 3 ? 70 : 54)) o.t = 1;
  for(const k of o.k){ k.life++; if(k.landed){ continue; }
    k.a += k.home === 1 ? 0.5 : 0.25;
    if(k.tx !== undefined) k.vx += (k.tx - k.x) * 0.002;
    if(k.home === 1){ const dx = (P.x + P.w / 2) - k.x, dy = (P.y + 8) - k.y, d = Math.hypot(dx, dy) || 1;   // a dive at him
      k.vx += dx / d * 0.08; k.vy += dy / d * 0.08; k.vx *= 0.97; k.vy *= 0.97; if(d < 6){ plHit(o, k.x); k.home = 0; } }
    else if(k.home === 2 && k.life < 170){ const tx = P.x + P.w / 2 + Math.sin(k.life / 20 + k.a) * 14, ty = P.y - 10 + Math.cos(k.life / 15 + k.a) * 6;   // a swarm, following
      k.vx += (tx - k.x) * 0.004; k.vy += (ty - k.y) * 0.004; k.vx *= 0.96; k.vy *= 0.96;
      if(Math.hypot(tx - k.x, ty - k.y) < 5 && k.life > 60) plHit(o, k.x); }
    else if(k.home === 2){ k.vx += ((o.pileX ??= P.x + P.w / 2 + P.dir * 30) - k.x) * 0.01; k.vy = Math.min(k.vy + 0.03, 0.8); }   // then settles ahead of him
    else { k.vy = Math.min(k.vy + 0.004, 0.45); k.vx += (s === 0 ? Math.sign(plDx(k.x)) * 0.004 : 0); }
    k.x += k.vx; k.y += k.vy;
    if(k.y >= PL_G - 2){ k.y = PL_G - 2; k.landed = true; } }
  o.k = o.k.filter(k => !(k.landed && k.life > (s === 3 ? 900 : 400))); if(!o.k.some(k => k.home === 2)) o.pileX = undefined;
}
function airborneDraw(o, s){
  const L = PL_LEAF[s], hx = o.x, top = PL_G - 34, shake = o.t > 0 ? ((frame >> 1) & 1) * (frame & 2 ? 1 : -1) : 0;
  ctx.fillStyle = L[0]; ctx.fillRect(hx, top, 2, 34);                                     // the stalk, and its seed-head, hung with keys
  for(let b = -1; b <= 1; b += 2){ plLine(hx + 1, top + 2, hx + 1 + b * 7 + shake, top - 2, L[1]); }
  for(let i = 0; i < 5; i++){ const kx = hx - 6 + i * 3 + shake, ky = top - 1 + (i & 1) * 2;
    ctx.fillStyle = '#4a3a20'; ctx.fillRect(kx, ky, 2, 2); ctx.fillStyle = '#c8b890'; ctx.fillRect(kx, ky + 2, 1, 3); }
  for(const k of o.k){ const wx = Math.cos(k.a) * 4, wy = Math.sin(k.a) * 1.5;            // a key: a seed and its wing, spinning
    plLine(Math.round(k.x + 1), Math.round(k.y + 1), Math.round(k.x + 1 + wx), Math.round(k.y + 1 - wy), '#c8b890');
    ctx.fillStyle = s >= 2 && !k.landed ? '#6aa8ff' : '#4a3a20'; ctx.fillRect(Math.round(k.x), Math.round(k.y), 2, 2); }
}

// ── the ladders ──
const PL_FAMS = [
  {kind: 'turners',  name: 'TURNERS',  init: turnersInit,  tick: turnersTick,  draw: turnersDraw},
  {kind: 'snappers', name: 'SNAPPERS', init: snappersInit, tick: snappersTick, draw: snappersDraw},
  {kind: 'creepers', name: 'CREEPERS', init: creepersInit, tick: creepersTick, draw: creepersDraw},
  {kind: 'puffers',  name: 'PUFFERS',  init: puffersInit,  tick: puffersTick,  draw: puffersDraw, front: puffersFront},
  {kind: 'blades',   name: 'BLADES',   init: bladesInit,   tick: bladesTick,   draw: bladesDraw},
  {kind: 'airborne', name: 'AIRBORNE', init: airborneInit, tick: airborneTick, draw: airborneDraw},
];
const LF = {fams: PL_FAMS.map((F, i) => { const fx = PL_X + i * PL_FW;
  return {...F, fx, st: PL_STAGES.map((_, s) => { const o = {x: fx + PL_SX + s * PL_SW, s, cool: 0}; F.init(o, s); return o; })}; })};
const LF_END = PL_X + PL_FAMS.length * PL_FW;

function plBack(f){                                        // each stage stands on its areas' ground, under its areas' sky
  f.st.forEach((o, s) => { const i = PL_AREA[s], x = o.x - (PL_SW >> 1) + 1;
    asBand(x, PL_SW - 2, 236, PL_G, asSky(i)); asBand(x, PL_SW - 2, PL_G, PL_G + 12, AREAS[i].ground);
    px(PL_STAGES[s], o.x - (textW(PL_STAGES[s]) >> 1), PL_G + 16, '#8aa8d0'); });
}
PG_SIGNS.push([LB_PL, 'PLANET LIFE']);
for(const f of LF.fams) PG_SIGNS.push([f.fx + 14, f.name]);
{ const tick0 = PG.play.tick, world0 = PG.play.drawWorld, front0 = PG.play.drawWorldFront, speed0 = PG.play.speed;
  const near = f => Math.abs(P.x - f.fx - PL_FW / 2) < PL_FW;
  PG.play.tick = function(){ if(tick0) tick0.call(this); if(P.x < LF_END + 40) for(const f of LF.fams) if(near(f)) for(const o of f.st){ if(o.cool > 0) o.cool--; f.tick(o, o.s); } };
  PG.play.speed = function(){ const sp = speed0 ? speed0.call(this) : 1; return P.x < LF_END && plCloudOn() ? sp * 0.6 : sp; };   // spores slow him
  PG.play.drawWorld = function(){ world0.call(this); if(camX > LF_END + 20) return;
    for(const f of LF.fams){ if(f.fx > camX + VW || f.fx + PL_FW < camX) continue; plBack(f); for(const o of f.st) f.draw(o, o.s); } };
  PG.play.drawWorldFront = function(){ if(front0) front0.call(this); if(camX > LF_END + 20) return;
    for(const f of LF.fams) if(f.front && !(f.fx > camX + VW || f.fx + PL_FW < camX)) for(const o of f.st) f.front(o, o.s); };
}
