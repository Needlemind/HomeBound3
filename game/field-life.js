// ═══ Level 1: small life (LEVEL_01.md) ═══
// Grass that parts as he runs and bends in the wind, seeds adrift, dust and torn grass under his boots, and the beat after the Kestrel's gone.
// The grass is the ground's own (field-art.js painted it into the tiles): the same blades, the same shapes, only drawn each frame so they can
// move. Still, they're exactly as they were. No animals, no birdsong: what moves is the wind, the planet and him.
const FL = {lean: new Float32Array(F1.w), seeds: [], dust: [], fall: 0, air: false};
const flThick = x => PG_NOISE(x * 0.7 * 0.05, 9 * 0.05);
// the blade at x: [height, lean at its tip], or 0. As field-art.js had it
const FL_BLADE = Array.from({length: F1.w}, (_, x) => { if(x < 2 || x > F1.w - 2 || Math.abs(F1_Y[Math.min(F1.w - 1, x + 3)] - F1_Y[x]) > 6 || x > F1_CLIFF - 80 && x < F1_CLIFF + 4) return 0;
  const k = flThick(x); if(hash2(x, 61) >= 0.2 + k * 0.45) return 0; const h = 2 + hash2(x, 62) * (3 + k * 8); return [h, (hash2(x, 63) - 0.5) * h * 0.8]; });
// those behind a rock stay in the tiles, with the rock over them
const FL_LIVE = Uint8Array.from(FL_BLADE, (b, x) => b && !F1_ROCKS.some(([bx, by, bw, bh]) => x > bx - 8 && x < bx + bw + 8 && by + bh > F1_Y[x] - 14) && !F1_BOX.some(([bx, by, bw, bh]) => x > bx - 8 && x < bx + bw + 8 && by + bh + 14 > F1_Y[x] - 14) ? 1 : 0);
const flGust = x => { const u = Math.sin(frame / 95 - x * 0.011) * Math.sin(frame / 231 - x * 0.004 + 1); return u > 0.25 ? (u - 0.25) * 1.33 : 0; };      // the wind, in gusts, from the left

function flTick(){ const m = l1Mid(), feet = P.y + P.h, low = feet > f1y(m) - 8, sp = Math.abs(P.vx), R = F1E.R, S = F1_S, lo = Math.max(0, Math.floor(camX) - 8), hi = Math.min(F1.w - 1, camX + VW + 8), wind = F1_S.show === 1 ? 0 : 1;
  for(let x = lo; x <= hi; x++){ if(!FL_LIVE[x]) continue; const d = x - m, a = Math.abs(d); let want = flGust(x) * 2.6 * wind + 3.2 * F1E.pull(x), k = 0.07;
    if(low && a < 9){ want = (d < 0 ? -1 : 1) * (2.2 + sp * 1.3) * (1 - a / 14); k = 0.45; } else if(low && sp > 1.2 && a < 24 && d * P.vx < 0){ want += Math.sign(P.vx) * (1 - a / 24) * sp * 1.5; k = 0.16; }   // apart where he is, and drawn after him where he's been
    if(R.on && Math.abs(x - R.x) < 118){ want = 4; k = 0.2; }                                                                                          // (and away from her)
    FL.lean[x] += (want - FL.lean[x]) * k; }
  // his boots: landing, a low puff to either side; running, a little torn grass (the engine's, in the hour's green)
  const L = faLight(); F1.dust = L.turf[1];
  if(!P.grnd){ FL.air = true; FL.fall = Math.max(FL.fall, P.vy); }
  else if(FL.air){ FL.air = false; const f = Math.min(1, FL.fall / 6); FL.fall = 0; if(f > 0.3) for(let i = 0; i < 5 + 7 * f; i++){ const s = i & 1 ? 1 : -1; FL.dust.push({x: m + s * (2 + Math.random() * 4), y: feet - 1 - Math.random() * 2, vx: s * (0.5 + Math.random() * 1.3) * (0.5 + f * 0.7), vy: -Math.random() * 0.5 * f, t: 0, life: 16 + Math.random() * 16, w: Math.random() < 0.4 ? 2 : 1, g: Math.random() < 0.3}); }
    if(f > 0.3) flSeeds(m, feet, 1 + (Math.random() * 2 | 0)); }
  if(P.grnd && sp > 1.7 && frame % 14 === 0) FL.dust.push({x: m - P.dir * 5, y: feet - 1, vx: -P.dir * 0.25, vy: -0.16, t: 0, life: 22, w: 2, g: false});
  if(low && sp > 1.4 && frame % 23 === 0 && flThick(Math.round(m)) > 0.5) flSeeds(m, feet, 1);                                                      // (running through the long grass shakes one loose)
  for(const p of FL.dust){ p.t++; p.x += p.vx; p.y += p.vy; p.vx *= 0.9; p.vy *= 0.94; } FL.dust = FL.dust.filter(p => p.t < p.life);
  // the seeds: a few always about, down on the wind
  if(FL.seeds.length < 7 && frame % 40 === 0){ const y = camY + 30 + Math.random() * 110; FL.seeds.push({x: camX - 6 + (Math.random() < 0.4 ? Math.random() * VW : 0), y, vy: 0, s: Math.random() * 99, t: 0}); }
  for(const s of FL.seeds){ s.t++; s.x += 0.28 + flGust(s.x) * 1.1 * wind + 0.9 * F1E.pull(s.x) + s.s % 1 * 0.15; s.vy += (0.07 + Math.sin(frame / 37 + s.s) * 0.16 - flGust(s.x) * 0.22 - s.vy) * 0.05; s.y += s.vy;
    if(Math.abs(s.x - m) < 12 && Math.abs(s.y - P.y - 10) < 14 && sp > 0.5){ s.vy -= 0.12; s.x += P.vx * 0.35; } }                                 // (he stirs them)
  FL.seeds = FL.seeds.filter(s => s.x < camX + VW + 30 && s.x > camX - 40 && s.t < 1500 && s.y < f1y(s.x) - 1 && s.y > camY - 60);
  // she's gone over the hill. He slows, and if he's let stand he holds a hand out after her; Moon goes a little way, and comes back
  if(R.broke && R.x > 5200 && !S.after && S.moon.mode === 'pack' && m < 5440){ S.after = 1; S.moon.mode = 'after'; S.moon.t = 0; }
  if(S.after && S.after < 150){ S.after++; F1.pace.run += (RUN_MAX * 0.15 - F1.pace.run) * 0.07; }
  if(S.show === 4 && R.broke){ const held = S.idle > 12 && m < 5440 && S.after && S.after < 150 || S.idle > 12 && R.on; if(held) P.dir = 1; S.arm = held ? Math.min(1, S.arm + 0.05) : Math.max(0, S.arm - 0.1); } }
function flSeeds(x, y, n){ for(let i = 0; i < n && FL.seeds.length < 16; i++) FL.seeds.push({x: x + Math.random() * 14 - 7, y: y - 6 - Math.random() * 6, vy: -0.5 - Math.random() * 0.4, s: Math.random() * 99, t: 0}); }

function flGrass(){ const T = faLight().turf, S = faLight().side, lo = Math.max(0, Math.floor(camX) - 8), hi = Math.min(F1.w - 1, camX + VW + 8), rows = [[], [], [], []];
  for(let x = lo; x <= hi; x++){ if(!FL_LIVE[x]) continue; const [h, l0] = FL_BLADE[x], g = F1_Y[x], l = l0 + FL.lean[x] * Math.min(1, h / 7), dip = Math.abs(l) > h * 0.5 ? (Math.abs(l) - h * 0.5) * 0.4 : 0, c = l0 * S > 0 ? 1 : 2;
    for(let i = 1; i <= h; i++) rows[(i > h * 0.55 ? c : i > h * 0.25 ? 3 : 4) - 1].push(Math.round(x + l * (i / h) * (i / h)), Math.round(g - i + dip * i / h)); }
  rows.forEach((r, k) => { ctx.fillStyle = T[k + 1]; for(let i = 0; i < r.length; i += 2) ctx.fillRect(r[i], r[i + 1], 1, 1); }); }
function flAir(){ const L = faLight(), white = L.stars ? '#a4aac4' : '#ffffff';
  for(const p of FL.dust){ ctx.globalAlpha = 0.75 * (1 - p.t / p.life); ctx.fillStyle = p.g ? L.turf[1] : L.earth[3]; ctx.fillRect(Math.round(p.x), Math.round(p.y), p.w, p.w); }
  for(const s of FL.seeds){ const x = Math.round(s.x), y = Math.round(s.y); ctx.globalAlpha = Math.min(1, s.t / 30) * 0.9; ctx.fillStyle = white; ctx.fillRect(x - 1, y, 3, 1); ctx.fillRect(x, y - 1, 1, 1); ctx.globalAlpha *= 0.6; ctx.fillRect(x + (Math.sin(frame / 37 + s.s) > 0 ? 1 : 0), y + 1, 1, 2); }
  ctx.globalAlpha = 1; }

// the music (game/score.js): `chase` the moment she comes up again and the creepers kick up dirt; `surge` when the echo calls and she breaks away; and
// `gone`, all but silence, as she goes out of sight, till he's over the hill too
F1.musicNow = () => { const R = F1E.R, m = l1Mid(); return R.x < 3900 || m < 3700 || m > 5448 || !R.on && !R.gone ? null : R.gone || R.x > 5330 ? 'gone' : R.broke ? 'surge' : 'chase'; };
F1.foot = 'grass';
{ const play = F1.play, tick = play.tick, start = play.start, world = play.drawWorld, front = play.drawWorldFront;
  play.start = function(){ start.call(this); FL.lean.fill(0); FL.seeds = []; FL.dust = []; FL.air = false; FL.fall = 0; F1_S.after = 0; };
  play.tick = function(){ tick.call(this); flTick(); };
  play.drawWorld = function(){ flGrass(); world.call(this); };
  play.drawWorldFront = function(){ front.call(this); flAir(); }; }
