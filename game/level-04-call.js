// ═══ Level 4: Moon calls, and the weed comes (LEVEL_04.md) ═══
// He's calling for her. She doesn't answer, but the weed does: every ribbon stops, points at where the call came from, and goes there. That's the whole of the level's puzzle.
//   CHOKED   three of the four waters are full of weed, bank to bank, its tips lying on the top. A skim that comes down in it is over. What you see is what stops you: one ribbon,
//            within L4C.STOP of where he touches down (l4Choke)
//   THE CALL Barnes stands at the water's edge and presses ACTION (Down). Moon's been dying to: down he hops, and he calls, and goes on calling, till his father comes past
//            for him. Then he jumps aboard. The weed stays where it is until they're over (c.kept), and L4C.LINGER frames
//            after: a missed skim is only ever another run-up. (It used to drift back while he walked back for one, and caught him every time.) So nobody's left behind, and nothing's ever spent: it can always be done again
//   THE LOG  goes where the weed goes. He can stand on it, and it carries him. It won't drift home while he's on it, and in the third water it waits a bit for him to get on
//   LILIES   hold Moon. Under his father they tip. In the third water he's over them to the far bank by himself, and calls from there. If nobody follows, he comes back
//   S.sing   the water he's calling to, or null    S.at   {c, side}: which bank he's on (-1 near, 1 far)    S.calls   how many times    S.choked   skims lost to weed
const L4C = {REACH: 44, SLOW: 1.3, TELL: 26, V: 3.4, STOP: 6, LINGER: 330, EVERY: 150, FAR: 640, LOG: 1.2, HOP: 24, WAIT: 260, RISE: [30, 170]};
const L4_CHOKED = F4.waters.filter(w => w.thick).map((w, n) => { let na = w.a + 10, fb = w.b - 10; while(f1y(na) > LK.Y) na--; while(f1y(fb) > LK.Y) fb++; const rib = [];
  for(let x = na + 16, i = 0; x < fb - 8; x += 8 + 5 * hash2(i, n + 91), i++) rib.push({x0: Math.round(x), x: x, ph: hash2(i, n + 92) * 6, v: 0.75 + 0.5 * hash2(i, n + 93), up: 7 + 9 * hash2(i, n + 94), spike: hash2(i, n + 97) < 0.55 ? 5 + 7 * hash2(i, n + 98) : 0, far: hash2(i, n + 95) < 0.4, side: hash2(i, n + 96) < 0.5 ? -1 : 1});
  return {w, na, fb, rib, heap: w.heap, x: 0, t: 0, stay: 0, log: w.log ? {home: w.log.home, x: w.log.home, v: 0, wait: w.log.wait || 0, w: w.log.w, dip: 0, box: {x: 0, y: -999, w: w.log.w, h: 5, t: 'p'}} : null}; });
for(const c of L4_CHOKED) if(c.log) F1.colliders.push(c.log.box);
const l4ChokedAt = x => L4_CHOKED.find(c => x > c.na - 4 && x < c.fb + 4), l4Choke = x => { const c = l4ChokedAt(x); return !!c && c.rib.some(r => r.x > c.na && Math.abs(r.x - x) < L4C.STOP); };
const l4Riding = () => P.grnd && P.on === 'p' && L4_CHOKED.find(c => c.log && Math.abs(P.y + P.h - c.log.box.y) < 2 && P.x + P.w > c.log.box.x && P.x < c.log.box.x + c.log.w) || null;
function l4CallStart(on){ Object.assign(F1_S, {sing: null, at: null, calls: 0, choked: 0, left: false, wait: 0, taken: false, downWas: false, downNow: false, cry: 0, want: false});
  for(const c of L4_CHOKED){ c.t = c.stay = 0; c.kept = false; for(const r of c.rib) r.x = r.x0; if(c.log){ c.log.x = c.log.home; c.log.v = c.log.dip = 0; c.log.box.x = c.log.x - c.log.w / 2; c.log.box.y = on ? LK.Y - 5 : -999; } } for(const l of F4.lilies) l.k = 0; }

// ── where he can call from ── the water's edge, either side; standing, or no quicker than a walk
function l4Spot(any){ const S = F1_S, m = l1Mid(); if(S.four < L4.FREE || !any && S.moon.mode !== 'pack' || S.at || S.over || !P.grnd || l4Riding() || P.slide || P.skim || Math.abs(P.y + P.h - LK.Y) > 26) return null;
  // on a bank with water both sides, he always calls to the one ahead, from anywhere on it. (Behind them's done with; and it took the call for itself, so nothing came)
  for(const [i, c] of L4_CHOKED.entries()) if(m < c.na + L4C.REACH && m > (i ? L4_CHOKED[i - 1].fb - 30 : c.na - L4C.REACH)) return {c, side: -1};
  const c = L4_CHOKED.at(-1); return Math.abs(m - c.fb) < L4C.REACH ? {c, side: 1} : null; }
// the ACTION button (Down) is his to call with, there; and on the log, where dropping through it would only be a ducking
function l4DownTaken(){ const S = F1_S; if(S.taken) return true; if(Math.abs(P.vx) > L4C.SLOW) return false; const at = !S.downWas && l4Spot(true); if(at){ S.taken = true; if(S.moon.mode === 'pack') l4Send(at); else S.want = true; return true; }           // (off after a crumb? As soon as he's back)
  return !!l4Riding(); }
function l4Send(at){ const S = F1_S; S.at = at; S.want = false; S.left = false; S.wait = 0; if(touchCrouch) setTouchCrouch(false); SND.sfx('moonYes'); if(at.c.w.over && at.side < 0){ viewTo(0.7, {frames: 80}); F1K.moon('over'); } else F1K.moon('sing'); }
function l4Heard(c, x, gain = 1){ const S = F1_S; SND.sfx('moonNear', {gain}); S.note = 46; if(S.sing !== c){ S.sing = c; S.calls++; if(c.stay <= 0) c.t = 0; } c.x = c.w.ashore && x < c.w.a ? c.na - 13 : Math.max(c.na + c.heap + 12, Math.min(c.fb - c.heap - 12, x)); c.stay = L4C.LINGER; c.kept = !!S.at; }
function l4Aboard(){ const S = F1_S; S.sing = null; S.at = null; S.moon.bud = {}; viewHome(110); F1K.moon('back'); }
// over the lilies, there or back: where he is at frame t, from (x0, y0)
function l4Hops(M, pts){ const i = Math.floor(M.t / L4C.HOP), u = (M.t % L4C.HOP) / L4C.HOP; if(i >= pts.length) return true; const [ax, ay] = i ? pts[i - 1] : [M.fx, M.fy], [bx, by] = pts[i]; M.x = ax + (bx - ax) * u; M.y = ay + (by - ay) * u - Math.sin(u * Math.PI) * 17;
  if(i && M.t % L4C.HOP === 0){ const l = F4.lilies.find(l => Math.abs(l.x - ax) < 3); if(l){ l.k = 0.5; l4Ring(l.x, 0.5); } MUSIC.tap('skimHop', 0.35, L4_NOTES[i + 1]); } return false; }
const l4Pads = c => F4.lilies.map(l => [l.x, LK.Y - 2]);
Object.assign(F1_C.moonDoes, {
  sing(M){ const S = F1_S, {c, side} = S.at, x = side < 0 ? c.na - 3 : c.fb + 3, k = TK.ease(M.t / 18), m = l1Mid(), d = Math.abs(m - x), feet = P.y + P.h; M.x = M.fx + (x - M.fx) * k; M.y = M.fy + (f1y(x) - 1 - M.fy) * k - Math.sin(k * Math.PI) * 12;
    if(M.t >= 28 && (M.t - 28) % L4C.EVERY === 0) l4Heard(c, x, M.t === 28 ? 1.1 : 0.7); if(S.sing) c.stay = L4C.LINGER;
    if(d > 70) S.left = true; const past = side < 0 && P.dir > 0 && P.vx > 0.5 && feet > M.y - 130;                                                  // (his father, on the way over the top of him)
    if(M.t > 40 && (S.left && (d < 26 && (past || Math.abs(feet - M.y) < 30) || side > 0 && d < 46 && P.grnd && P.on !== 'p') || side < 0 && m > (c.na + c.fb) / 2 && P.on !== 'p' && !P.wet || d > L4C.FAR && !c.w.over)) l4Aboard();
    else if(c.w.over && side > 0 && m < c.na + 130 && P.grnd && !l4Riding() && Math.abs(c.log.v) < 0.05 && c.t > 200){ if(++S.wait > L4C.WAIT) F1K.moon('home'); }
    const u = (M.t - 28) % L4C.EVERY; if(u >= 0 && u < 46) M.y -= Math.abs(Math.sin(u / 7)) * 4; return -side * (u >= 0 && u < 60 ? 5 : 2 + 4 * Math.sin(M.t / 19)); },                                                // (up on his toes to call; then he looks along it for her, this way and that)
  over(M){ const {c} = F1_S.at; if(l4Hops(M, [[c.log.x - 30, LK.Y - 5], [c.log.x + 36, LK.Y - 5], ...l4Pads(c), [c.fb + 3, f1y(c.fb + 3) - 1]])){ F1_S.at = {c, side: 1}; F1_S.left = true; F1K.moon('sing'); } return 5; },
  home(M){ const S = F1_S, {c} = S.at; if(M.t === 1){ S.sing = null; c.kept = false; c.stay = 0; } if(l4Hops(M, l4Pads(c).reverse())) l4Aboard(); return -5; },
  // in the open lake, up on his father's back, as loud as he can. It's the same call; but this time where it comes from is the two of them
  cry(M, px0, py0){ const S = F1_S; if(M.t === 6 || M.t === 58){ SND.sfx('moonNear', {gain: M.t === 6 ? 1.2 : 1.6}); S.note = 50; l4Ring(px0, 1.2); } M.x += (px0 + P.dir * 3 - M.x) * 0.5; M.y += (py0 - 9 - 3 * Math.abs(Math.sin(M.t / 6)) - M.y) * 0.6; if(M.t > 104) F1K.moon('pack'); return P.dir * 4; },
});

// ── a frame of it ──
function l4CallTick(){ const S = F1_S, down = K.ArrowDown || K.KeyS || touchCrouch, spot = l4Spot(); S.downWas = S.downNow; S.downNow = !!down; if(!down) S.taken = false; if(S.want){ if(spot) l4Send(spot); else if(!l4Spot(true)) S.want = false; } S.pull = (S.pull || 0) + ((spot && spot.side < 0 && Math.abs(P.vx) < 0.3 ? 1 : 0) - (S.pull || 0)) * 0.08;         // (he leans out to it: he wants to)
  const ride = l4Riding();
  for(const c of L4_CHOKED){ const on = c.stay > 0; if(on){ if(!c.kept || l1Mid() > c.fb) c.stay--; c.t++; } const go = on && c.t > L4C.TELL, n = c.rib.length; if(on && c.t === 2) SND.sfx('tell'); if(on && c.t === L4C.TELL + 1) SND.sfx('weed');
    c.rib.forEach((r, i) => { const to = go ? c.x + (2 * i / (n - 1) - 1) * c.heap : on ? r.x : r.x0, v = L4C.V * r.v * (go ? 1 : 0.4); r.x += Math.max(-v, Math.min(v, to - r.x)); });
    const L = c.log; if(L){ const half = L.w / 2 + 5, held = ride === c, to = go && (held || c.t > L4C.TELL + L.wait) ? Math.max(c.na + half, Math.min(c.fb - half, c.x)) : on || held ? L.x : L.home, v = Math.max(-L4C.LOG, Math.min(L4C.LOG, (to - L.x) * 0.05)); L.v += (v - L.v) * 0.05; if(Math.abs(L.v) < 0.01 && Math.abs(to - L.x) < 1) L.v = 0;
      L.x += L.v; L.box.x = L.x - L.w / 2; L.dip += ((held ? 1 : 0) - L.dip) * 0.15; if(held){ P.x += L.v; if(Math.abs(L.v) > 0.6 && S.four % 46 === 0) l4Ring(L.x + Math.sign(L.v) * L.w / 2, 0.7); } } }
  for(const l of F4.lilies){ l.k *= 0.93; const log = l4ChokedAt(l.x).log; if(log && Math.abs(log.x - l.x) < log.w / 2 + 4) l.k = Math.max(l.k, 0.7);                                      // (the log goes over them)
    if(!P.skim && P.y + P.h > LK.Y - 3 && P.y < LK.Y && Math.abs(l1Mid() - l.x) < l.w / 2 + 3 && l.k < 0.9){ if(l.k < 0.2) l4Ring(l.x, 0.6); l.k = 1; } }                                    // (it tips: he's far too heavy)
  const w = L4_LAST, m = l1Mid(); if(S.cry) S.cry++; else if(!S.over && m > w.b - L4H.CRY && m < w.b - 110 && S.moon.mode === 'pack'){ S.cry = 1; F1K.moon('cry'); } }
// a skim, coming down at x: true if it's in the weed, and that's the end of it
function l4Snag(x){ if(!l4Choke(x)) return false; const S = F1_S; S.choked++; P.skim = 0; P.vx *= 0.25; P.vy = 1; P.runT = 0; if(canStand()) setCrouch(false); SND.sfx('weed'); SND.sfx('splash'); l4Ring(x, 1.2); burst(x, LK.Y - 1, L4_GREEN[2], 9); burst(x, LK.Y - 1, '#eaf6f0', 6); return true; }

// ── drawing ──
const l4Grown = () => TK.ease((F1_S.four - L4C.RISE[0]) / (L4C.RISE[1] - L4C.RISE[0]));
function l4Thick(){ const S = F1_S, k = l4Grown(); if(k <= 0) return; for(const c of L4_CHOKED){ if(c.fb < camX - 40 || c.na > camX + VW + 40) continue; const on = c.stay > 0, point = on ? TK.ease(c.t / 14) : 0, tell = on && c.t <= L4C.TELL ? 1 : 0;
  for(const r of c.rib){ if(!l4See(r.x)) continue; const g = f1y(r.x), d = g - LK.Y, s = Math.sign(c.x - r.x) || 1, far = Math.abs(c.x - r.x), lean = on ? s * point * Math.min(0.75, 0.2 + far / 90) : 0.12 * r.side, x = Math.round(r.x);
    l4Ribbon(r.x, g + 1, (Math.max(3, d) + 1) * k, r.ph, lean, tell, r.far); const top = Math.min(LK.Y, g + 1);
    // its tip, lying along the top: this is what says "choked" from right across the water
    if(k > 0.9){ const dir = on ? s : r.side, tx = x + Math.round(Math.sin(lean) * d * 0.55), lift = on ? 2 + Math.round(3 * point * (far < 70 ? 1 : 0.4)) : 0, wob = tell ? 0 : Math.sin(frame / 24 + r.ph) * 0.8;
      const lie = (dir, L) => { for(let i = 0; i < L; i += 2){ const u = i / L; ctx.fillStyle = L4_GREEN[u > 0.7 ? 2 : r.far ? 0 : 1]; ctx.fillRect(tx + dir * i, Math.round(top - 1 - lift * Math.sin(u * 2.2) + wob * u), 2, u > 0.7 ? 1 : 2); } }; lie(dir, r.up); if(!on) lie(-dir, r.up * 0.7);
      // and some of it stands clear, like spiky grass
      for(let i = 0; i < r.spike; i++){ const u = i / r.spike; ctx.fillStyle = L4_GREEN[u > 0.75 ? 2 : 1]; ctx.fillRect(Math.round(tx + (on ? s * 5 * point : r.side * 2) * u * u + wob * u), top - 1 - i, u < 0.5 ? 2 : 1, 1); } } }
  if(c.log) l4LogDraw(c); } }
const L4_LOG = ['#3a2a26', '#5d4438', '#7d6250', '#a08a72'];
function l4LogDraw(c){ const L = c.log, w = L.w; if(!l4See(L.x, w)) return; const x = Math.round(L.x - w / 2), y = LK.Y - 5 + Math.round(L.dip + Math.sin(frame / 40 + w) * 0.6);
  for(let i = 0; i < w; i++){ const e = Math.min(i, w - 1 - i), r = e < 3 ? 3 - e : 0, b = hash2(i >> 3, w) < 0.3 ? 1 : 0; ctx.fillStyle = L4_LOG[1]; ctx.fillRect(x + i, y + r + b, 1, 9 - 2 * r); ctx.fillStyle = L4_LOG[hash2(i >> 2, 7) < 0.4 ? 2 : 3]; ctx.fillRect(x + i, y + r + b, 1, 1); ctx.fillStyle = L4_LOG[0]; ctx.fillRect(x + i, y + 7 - r, 1, 2); if(hash2(i, 9) < 0.2) ctx.fillRect(x + i, y + 3 + (i % 3), 2, 1); }
  ctx.fillStyle = L4_LOG[2]; ctx.fillRect(x + 1, y + 2, 3, 5); ctx.fillStyle = L4_LOG[0]; ctx.fillRect(x + 2, y + 3, 1, 3); const s = Math.round(w * 0.72); ctx.fillStyle = L4_LOG[1]; ctx.fillRect(x + s, y - 5, 3, 6); ctx.fillStyle = L4_LOG[3]; ctx.fillRect(x + s, y - 5, 3, 1);               // (a stub of a branch)
  for(const u of [0.12, 0.3, 0.55, 0.86]){ const q = x + Math.round(w * u); ctx.fillStyle = L4_GREEN[1]; ctx.fillRect(q, y - 1, 3, 9); ctx.fillStyle = L4_GREEN[2]; ctx.fillRect(q, y - 1, 2, 1); ctx.fillRect(q + 1, y + 3, 1, 2); } }       // the weed has hold of it
function l4Lilies(){ const L = faLight(); F4.lilies.forEach((l, i) => { if(!l4See(l.x, 30)) return; const d = Math.round(l.k * 4), bob = Math.round(Math.sin(frame / 38 + i * 2) * 0.6), x = Math.round(l.x - l.w / 2), y = LK.Y - 1 + d + bob, tip = Math.round(l.k * 3); for(let j = 0; j < l.w; j++){ const e = Math.min(j, l.w - 1 - j), q = y + Math.round(tip * (j / l.w - 0.5) * 2); ctx.fillStyle = L.turf[3]; ctx.fillRect(x + j, q + 1, 1, e < 2 ? 0 : 2); ctx.fillStyle = L.turf[e < 2 ? 1 : 0]; ctx.fillRect(x + j, q - (e < 1 ? 1 : 0), 1, 1); }
  if(i % 3 === 1){ const fx = x + 6, fy = y - 4; ctx.fillStyle = '#f6dfe2'; ctx.fillRect(fx - 2, fy + 1, 6, 2); ctx.fillRect(fx, fy - 1, 2, 4); ctx.fillStyle = '#ffffff'; ctx.fillRect(fx, fy, 2, 2); } }); }                                  // (one in three has a flower)
