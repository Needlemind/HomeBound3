// ═══ The boots ═══ from level 3 to level 9, and again from 15 (LEVELS.md)
// No button. Scott: "He runs, and the longer he runs, the faster he goes, with gold at his heels... stopping feels like a loss." And two moves of their own: the
// SLIDE and the SKIM (engine/player.js). One place for all of it, so they're the same boots in every level. A level keeps their state (S, its own), and calls:
//   bootsStart(S)                         at its start
//   bootsTick(S, on, lit, ease, extra)    every frame: on, he can run in them; lit, they glow (coming on at `ease`); extra(more), a level's own bit of speed
//   bootsDraw(S)                          over him
// S.tilt: how near full tilt he is (0 to 1). S.lead: how far ahead of him the camera should look
const BOOTS = {FAST: 1.1, MORE: 0.35, GRACE: 5,
  SLIDE: {from: 1.9, keep: 0.994, min: 14, max: 4.1, roll: 0.08, stop: 1.2},
  SKIM: {from: 1.9, keep: 0.95, hop: [0.7, 0.55], grav: 0.3, stop: 1.45, leap: 5.4}};       // (chosen by Scott, 2026-12-23: "I like the initial settings the best")
function bootsStart(S){ Object.assign(S, {tilt: 0, lit: 0, lead: 0, heel: [], motes: []}); }
function bootsTick(S, on, lit, ease = 0.05, extra){ const up = on ? TK.ease((P.runT - 24) / 130) : 0, more = up > 0 ? TK.ease((P.runT - 170) / 260) : 0, moving = Math.abs(P.vx) > 0.4, m = P.x + P.w / 2;
  LEVEL.pace.run = RUN_MAX + BOOTS.FAST * up + BOOTS.MORE * more + (extra ? extra(more) : 0); S.tilt += ((moving ? up : 0) - S.tilt) * (moving ? 0.1 : 0.05); S.lit += ((lit ? 1 : 0) - S.lit) * ease;
  S.heel.unshift([m - P.dir * 3, P.y + P.h - 1]); if(S.heel.length > 22) S.heel.pop();
  if(lit && P.grnd && S.tilt > 0.25 && frame % (S.tilt > 0.7 ? 2 : 4) === 0) S.motes.push({x: m - P.dir * 5, y: P.y + P.h - 2, vx: -P.dir * Math.random() * 0.8, vy: -0.2 - Math.random() * 0.8, t: 0, n: 20 + Math.random() * 24});
  // swimming, they do the work: their light churned out behind, under the top of the water; and the foam, which is only water, on it
  if(lit && P.afloat && P.swim > 0.5){ const [x, y] = bootsAt(); for(let i = 0; i < 2; i++) S.motes.push({x: x - P.dir * Math.random() * 4, y: y + Math.random() * 5 - 2, vx: -P.dir * (0.3 + Math.random() * 0.9), vy: (Math.random() - 0.4) * 0.5, t: 0, n: 22 + Math.random() * 26}); if(frame % 2 === 0) S.motes.push({x: x - P.dir * (2 + Math.random() * 5), y: LEVEL.water - 1 - (Math.random() < 0.3 ? 1 + Math.random() * 2 : 0), vx: -P.dir * Math.random() * 0.5, vy: 0, t: 0, n: 14 + Math.random() * 16, foam: true}); }
  for(const p of S.motes){ p.t++; p.x += p.vx; p.y += p.vy; p.vy *= 0.96; } S.motes = S.motes.filter(p => p.t < p.n);
  S.lead += (P.dir * (74 * S.tilt + 26 * more) - S.lead) * 0.035; }
// where they are: under him, or, swimming, out behind
const bootsAt = () => P.swim > 0.7 && P.afloat ? [P.x + P.w / 2 - P.dir * 10, P.y + P.h - 10] : [P.x + P.w / 2, P.y + P.h - 1];
const BOOTS_SHOD = new WeakMap();
function bootsShod(img){ let c = BOOTS_SHOD.get(img); if(!c){ c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const g = c.getContext('2d'); g.drawImage(img, 0, 0); const [bx, by, bw, bh] = img.boots || [0, 8 + STAND_H - 4, img.width, img.height]; g.globalCompositeOperation = 'source-atop'; g.fillStyle = COL.gold[1]; g.globalAlpha = 0.72; g.fillRect(0, 0, img.width, img.height); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; const k = document.createElement('canvas'); k.width = img.width; k.height = img.height; k.getContext('2d').drawImage(c, bx, by, bw, bh, bx, by, bw, bh); c = k; BOOTS_SHOD.set(img, c); } return c; }
function bootsDraw(S){ if(S.lit < 0.02) return; const F = playerFrame(), [x, y] = bootsAt(), t = S.tilt;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  if(t > 0.05) for(let i = 1; i < S.heel.length; i++){ const [ax, ay] = S.heel[i - 1], [bx, by] = S.heel[i], a = t * S.lit * (1 - i / S.heel.length); ctx.globalAlpha = a * 0.75; ctx.strokeStyle = i < 6 ? COL.gold[2] : COL.gold[1]; ctx.lineWidth = 2.6 * (1 - i / S.heel.length) + 0.4; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke(); }
  for(const p of S.motes){ if(p.foam) continue; ctx.globalAlpha = 0.9 * (1 - p.t / p.n); ctx.fillStyle = COL.gold[p.t < 8 ? 2 : 1]; ctx.fillRect(Math.round(p.x), Math.round(p.y), 1, 1); } ctx.restore(); for(const p of S.motes) if(p.foam){ ctx.globalAlpha = 0.95 * (1 - p.t / p.n); ctx.fillStyle = '#ffffff'; ctx.fillRect(Math.round(p.x), Math.round(p.y), 2, 1); } ctx.globalAlpha = 1;
  ctx.globalAlpha = S.lit; ctx.drawImage(bootsShod(F.img), F.x, F.y); ctx.globalAlpha = 1;
  glow(x, y, {size: 11 + 15 * t, colour: COL.gold[1], intensity: (0.3 + 0.35 * t) * S.lit, pulse: 0}); }
