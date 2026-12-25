// ═══ Level 5: the swim (LEVEL_05.md) ═══
// They set off from exactly where the lake left them, and there's one more pond. Scott: "let's swim through it, chased by water creepers, they get close but we always escape. Just."
// THE CHASE  all the weed in it comes up behind him, and keeps at his heels. It never gets there while he keeps going: its nearest point is always a hand's breadth short
// THE TRIPS  in the second stretch, and twice in the third, some of it's got ahead: the water stirs, and a ribbon arches up out of it. He has to leap it
// CAUGHT     he's slow, or he swims into one: it has his ankle. It holds him about a second, and his boots kick him clear, further on than he was. There's no button for that (a threat he can switch
//            off isn't a threat). It never hurts, and never pulls him under. A skim, it can't catch
// THE BANK   it comes up out of the water after him, and falls short, and goes back
//   Moon       keeps quiet, this time: he called to it once. Down behind his father's shoulder, watching it come
//   Barnes     kicked free of it the last time, he thinks. This time he does
//   S.sw  {on, t: frames since it rose, x: how far its front's got, v, up: how high out of the water, slow: how long he's dawdled, rest: how long it's been shaken off, end}    S.snag  frames it's had him
const W5 = {GO: 110, GAP: 34, V: 4.2, SLOW: 46, HOLD: 62, REST: 130, SEE: 205, TELL: 24, RISE: 14, TW: 30, TH: 13, END: 190};
const W5_EDGE = (() => { let x = F5.marks.out; while(f1y(x) <= LK.Y) x--; return x; })();             // where the far bank comes up out of the water
const W5_TRIPS = F5.trips.map(x => ({x, t: 0, k: 0, done: 0}));
const l5Swimming = () => { const m = l1Mid(); return m > F5.marks.in && m < F5.marks.out; };
function l5SwimStart(){ F1_S.sw = {on: 0, t: 0, x: 0, v: 0, up: 0, slow: 0, rest: 0, end: 0, m: 0, caught: 0}; for(const q of W5_TRIPS) q.t = q.k = q.done = 0; }

Object.assign(F1_C.moonDoes, {
  // on the ground behind his father, looking back at the lake that took her
  back5(M, px0, py0){ const t = M.t, x = M.at ?? (M.at = l1Mid() - 17), n = F1_S.hear || 120, k = TK.ease(t / 20), go = TK.ease((t - n) / 18); if(go >= 1){ F1K.moon('pack'); return 0; } const y = f1y(x) - 1; M.x = M.fx + (x - M.fx) * k; M.y = M.fy + (y - M.fy) * k - Math.sin(k * Math.PI) * 6; if(go > 0){ M.x = x + (px0 - x) * go; M.y = y + (py0 - y) * go - Math.sin(go * Math.PI) * 12; } return go > 0 ? 3 : -5; },
  // over on the far side of his father's shoulder, as low as he'll go, and he can't stop looking at it
  hide5(M, px0, py0){ const S = F1_S, jump = S.snag ? Math.sin(M.t * 1.3) : 0; M.x += (px0 + P.dir * 5 - M.x) * 0.5; M.y += (py0 + (S.snag ? 1 : 4) + jump - M.y) * 0.6; return -5; },
});

function l5Grab(){ const S = F1_S, w = S.sw; S.snag = 1; w.caught++; w.gx = l1Mid(); w.slow = 0; P.skim = P.slide = 0; P.vx = 0; SND.sfx('weed'); if(P.wet){ SND.sfx('splash'); l4Ring(w.gx, 1.2); burst(w.gx - 4, LK.Y - 1, '#eaf6f0', 10); } }
function l5Held(){ const S = F1_S, w = S.sw, n = ++S.snag, m = l1Mid(), go = K.ArrowRight || K.KeyD ? 1 : 0; P.x += (w.gx - 10 * TK.ease(n / 30) + 4 * go * Math.sin(n / 4) - m) * 0.2; P.vx = 0; P.dir = 1; P.vy = Math.max(P.vy, -0.6); w.x += (m - 26 - w.x) * 0.15; if(n % 20 === 0){ l4Ring(m, 0.7); SND.sfx('weed'); }
  if(n < W5.HOLD) return; S.snag = 0; w.rest = W5.REST; w.v = -4; w.m = m; P.push = 16; P.pushV = 3.2; if(P.wet){ l4Ring(m, 1.6); burst(m - 6, LK.Y - 1, '#eaf6f0', 16); SND.sfx('splash'); }
  for(let i = 0; i < 26; i++) S.motes.push({x: m - 4, y: P.y + P.h - 3, vx: -Math.random() * 2.6, vy: (Math.random() - 0.6) * 2, t: 0, n: 20 + Math.random() * 26}); }          // (his boots do it)
function l5SwimTick(){ const S = F1_S, w = S.sw, m = l1Mid(), M = F5.marks;
  if(!w.on){ if(m > M.in + W5.GO && l5Swimming() && P.y + P.h > LK.Y - 24){ w.on = 1; w.x = m - 170; w.m = m; SND.sfx('tell'); l5Moon('hide5'); } return; }
  w.t++; if(w.rest > 0) w.rest--;
  if(w.end){ w.end++; const k = w.end; w.x += (W5_EDGE - 16 - w.x) * 0.1; w.up = 1 - TK.ease((k - 70) / 90); if(k === 14 || k === 44){ SND.sfx('weed'); burst(W5_EDGE - 6, LK.Y - 1, '#eaf6f0', 8); l4Ring(W5_EDGE - 14, 1); } if(k === 60 && S.moon.mode === 'hide5') F1K.moon('pack'); return; }
  if(m > W5_EDGE + 12 && P.grnd && !S.snag){ w.end = 1; return; }
  if(S.snag){ l5Held(); return; }
  // how well he's doing. In the water, the current alone isn't enough; on a rise, wading's enough
  const dx = m - w.m, wet = P.wet && !P.grnd; w.m = m; if(P.skim || w.rest || P.push > 0) w.slow = 0; else w.slow = Math.max(0, w.slow + (dx < (wet ? 1.7 : 0.45) ? 1 : -2));
  const near = TK.ease(w.slow / W5.SLOW), gap = w.rest ? 70 : (W5.GAP + 8 * Math.sin(w.t / 31)) * (1 - near) + 16 * near, to = m - gap; w.v += (Math.max(-3, Math.min(W5.V, (to - w.x) * 0.12)) - w.v) * 0.14; w.x += w.v; w.up += ((w.rest ? 0.45 : 0.55 + 0.45 * l3Clamp((m - M.in) / (M.out - M.in))) - w.up) * 0.03;
  if(w.t % 26 === 0){ l4Ring(w.x, 1); if(w.t % 78 === 0) SND.sfx('weed'); }
  if(w.slow >= W5.SLOW && w.x > m - 26){ l5Grab(); return; }
  W5_TRIPS.forEach(q => { if(!q.t){ if(m > q.x - W5.SEE && m < q.x) { q.t = 1; SND.sfx('tell'); } return; } q.t++; if(q.t < W5.TELL && q.t % 8 === 2) l4Ring(q.x + (q.t % 16 < 8 ? -1 : 1) * W5.TW / 2, 0.5); if(!q.done && m > q.x + 46) q.done = 1; if(q.done) q.done++;
    if(q.t === W5.TELL) burst(q.x, LK.Y - 1, '#eaf6f0', 9); q.k = TK.ease((q.t - W5.TELL) / W5.RISE) * (1 - TK.ease(q.done / 26));
    if(q.k > 0.7 && !q.done && !P.skim && !w.rest && !S.snag && Math.abs(m - q.x) < W5.TW / 2 - 4 && P.y + P.h > LK.Y - 5){ q.done = 1; l5Grab(); } }); }

// ── drawing ── the same ribbon as ever (l4Blade, l4Ribbon: level-04-art.js)
const W5_WEED = L4_WET.filter(([a]) => a > F5.marks.in && a < F5.marks.out).flatMap(([a, b]) => { const out = []; for(let x = a + 14; x < b - 10; x += 12 + 15 * hash2(x, 61)){ const d = f1y(x) - LK.Y; if(d > 9) out.push({x: Math.round(x), d, len: Math.min(d - 2, 8 + d * (0.45 + 0.5 * hash2(x, 63))), ph: hash2(x, 64) * 6}); } return out; });
const w5Root = x => { while(f1y(x) < LK.Y + 26 && x > F5.marks.in + 60) x -= 2; return x; };          // (it's only ever rooted in deep water: on a rise, it's reaching over)
const w5Bez = (a, b, c, d, u) => { const v = 1 - u; return [0, 1].map(i => v * v * v * a[i] + 3 * u * v * v * b[i] + 3 * u * u * v * c[i] + u * u * u * d[i]); };
// the same line, gone along at an even pace (or its barbs bunch up where it's slow)
function w5Even(at){ const n = 26, L = [0], P = [at(0)]; for(let i = 1; i <= n; i++){ P.push(at(i / n)); L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); } return u => { const d = u * L[n]; let i = 1; while(i < n && L[i] < d) i++; return at((i - 1 + (d - L[i - 1]) / ((L[i] - L[i - 1]) || 1)) / n); }; }
function l5SwimDraw(front = false){ const S = F1_S, w = S.sw, m = l1Mid(), M = F5.marks; if(!w || camX > M.out + 80 || camX + VW < M.in) return;
  if(!front) for(const r of W5_WEED){ if(!l4See(r.x)) continue; const d = m - r.x, near = w.on && !w.end ? l3Clamp(1 - Math.abs(d) / 130) : 0; l4Ribbon(r.x, LK.Y + r.d, r.len, r.ph, Math.sign(d) * 0.9 * near + 0.16, near * 0.8, hash2(r.x, 66) < 0.3); }
  // the ones that have got ahead of him: up, over, and down again
  if(!front) for(const q of W5_TRIPS){ if(q.k <= 0.02 || !l4See(q.x, 60)) continue; for(let i = 0; i < 2; i++){ const s = i ? -1 : 1, g = f1y(q.x), r = W5.TW / 2 + 4 - i * 5, top = LK.Y - (W5.TH + 6 - i * 6) * q.k + (1 - q.k) * 30; l4Blade(w5Even(u => { const a = u * Math.PI * 1.12; return u < 0.35 ? w5Bez([q.x - s * (r + 8), g], [q.x - s * (r + 10), g - 20], [q.x - s * r, LK.Y + 20], [q.x - s * r, LK.Y + 6 + (1 - q.k) * 24], u / 0.35) : (() => { const v = (u - 0.35) / 0.65, b = v * Math.PI * 1.1, y0 = LK.Y + 6 + (1 - q.k) * 24; return [q.x - s * Math.cos(b) * r, y0 - Math.sin(b) * (y0 - top) + Math.sin(frame / 9 + v * 4) * 0.8]; })(); }), 1, null, i * 3 + frame * 0.03); } }
  if(!w.on || w.up <= 0.01 || !l4See(w.x, 200)) return;
  const N = 11, held = S.snag ? TK.ease(S.snag / 10) : 0, feet = P.y + P.h, e = w.end; ctx.save(); ctx.beginPath(); ctx.moveTo(w.x - 260, LK.Y - 190); ctx.lineTo(w.x + 160, LK.Y - 190); for(let x = 160; x >= -260; x -= 6) ctx.lineTo(w.x + x, f1y(w.x + x) + 1); ctx.closePath(); ctx.clip();
  for(let n = 0; n < N; n++){ const has = held > 0 && n % 4 === 1; if(front && !has) continue; const h = hash2(n, 13), i = n - (N - 1) / 2, x0 = w5Root(w.x - 24 + i * 8 + 12 * (hash2(n, 19) - 0.5)), g = f1y(x0), H = (6 + 66 * hash2(n, 11)) * w.up, rear = hash2(n, 23) < 0.4 ? 1 : 0;          // (rear: some stand up over the rest, to look)
    // they take turns to snatch: the nearest of them gets to within a hand's breadth of his heels
    const go = Math.pow(Math.max(0, Math.sin(w.t / 11 + n * 2.3)), 3), room = Math.max(0, m - 13 - w.x), up = e ? Math.max(0, Math.sin(Math.min(1, e / 34) * Math.PI), e > 34 ? 0.9 * Math.sin(l3Clamp((e - 34) / 44) * Math.PI) : 0) : 0; let tx = w.x - (rear ? 34 : 22) * h + (e ? (18 + 40 * hash2(n, 15)) * up : go * room * 0.95), ty = Math.min(f1y(tx) - 3, LK.Y - 2 - (rear ? H * 0.75 * (1 - go) : 0) - 26 * hash2(n, 17) * w.up - 8 * go + 5 * Math.sin(frame / 10 + n * 1.7)) + (1 - w.up) * 44 * (e ? 1 : 0.6); if(tx > m - 12) tx = m - 12;
    const sway = Math.sin(frame / 13 + h * 6) * 8, top = LK.Y - H + (1 - w.up) * 16; if(has){ tx += (m - 7 - tx) * held; ty += (feet - 5 - n - ty) * held; }
    const A = has ? 0.74 : 1, at = u => { if(u <= A) return [...w5Bez([x0, g], [x0 - 14 + 26 * hash2(n, 29) + sway * 0.6, top - 10], [tx - 30 + 14 * h - sway, top - 8 * go + (rear ? 14 : 0)], [tx, ty], u / A), false]; const v = (u - A) / (1 - A), b = Math.PI + v * Math.PI * 2.3, r = 7; return [m + Math.cos(b) * r * held + (tx - m + r) * (1 - held), ty - Math.sin(b) * 1.8, Math.sin(b) < 0]; };
    l4Blade(has ? at : w5Even(at), 1, has ? front : null, n * 3 + frame * 0.02); }
  ctx.restore(); }
