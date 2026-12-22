// ═══ Hide and seek with the buds (LEVEL_01.md) ═══
// Scott, 2026-12-22: "We should probably be playing hide and seek with the bud buttons. Not too challenging, but let's get
// the player to understand things have evolved from HB2. New World, New Rules."
// Level 1 uses 'still', the simplest. The two trickier games are the Playground's, for later levels perhaps, both played
// with the one thing he can already do, which is crouch:
//   'sneak'   it stands up out of the tall grass, looking round. Walk up and it ducks, and is off under the turf to come up
//             somewhere else. Crawl, with the grass over him, and it never knows he's there
//   'bait'    out in the open, with nothing to crawl through, it won't be caught: it keeps its distance, and follows when he
//             goes. So it's his turn to hide. Crouched behind the rock, out of sight, he waits, and it comes to find him
//   'still'   (level 1) it never moves. Its button is under it: poke it in the eye, and it shuts the eye, and folds down, and there's the
//             button. That takes two: Barnes pokes (Down), Moon presses. Without Moon, nobody presses, and it gets up again
//             With a poker, a brown creeper beside it does both, the first time, for Barnes to see
// Scott: "The eye-plant is too tricksy now... have the first one stay still, on a platform away from the door (so Barnes has to run back
// to find it)... Put one of those vine-creeper-plants next to it... This will teach Barnes what to do." Then the second "high up on a
// level Barnes has to discover... presses down to poke the plant in the eye, it shuts its eye, collapses, and Moon presses the bud button".
// (Tried in level 1 and taken out: a root from door to bud, a bud that crept up behind him, two sprouts who showed him how.)
// (A third, a bud passing itself off as a flower, was taken out after play: "like a weaker version of bud 3".)
// Moon plays too: near a bud he makes himself small and leans to where it is; and if it's going badly he leans at the answer.
//
// fieldSeek(K, C) adds the games to a fieldKit K whose layout C has seek: [{bud, kind, ...}]:
//   sneak  spots [x], grass [x0, x1]      bait  rock (one of C.rocks), range [x0, x1], at (where it starts)
//   still  low (how far up it can stretch, if there's a roof over it), sought (Moon reaches up or down for it), poker {x, door, mates [x]}: the
//          creeper, and the others it's squabbling with; C.tangles [{x: [x], k}] are more of them, elsewhere; and the x he must have reached (its door) before it stirs, unless he's climbed up beside it
// It gives back {games, reset, tick, draw, drawFront}. Tick it before the kit's own tick.

function fieldSeek(K, C){
  const S = K.S, SEEN = 58, games = C.seek;
  const pop = (x, g) => burst(x, g - 2, COL.wood[2], 5);
  function reset(){ S.meek = 0; S.hint = 0;
    for(const q of games){ const b = q.bud; Object.assign(q, {st: 'up', t: 0, tries: 0, to: b.x, waited: 0}); b.up = 1; b.rise = 14;
      if(q.kind === 'sneak') b.x = q.spots[0]; if(q.at) b.x = q.at; if(q.kind === 'still'){ b.rise = q.low || 14; b.held = true; b.ask = false; q.poke = 0; q.down = 0; q.show = 0; q.met = false; } } }
  const duck = (q, to) => { q.st = 'down'; q.t = 0; q.to = to; pop(q.bud.x, q.bud.g); SND.sfx('budDuck'); };
  // under the turf to where it's going, then up again. True once it's up
  function run(q, v){ const b = q.bud; q.t++;
    if(q.st === 'down'){ b.up = Math.max(0, b.up - 0.2); if(b.up === 0){ const d = q.to - b.x; if(Math.abs(d) > v) b.x += Math.sign(d) * v; else { b.x = q.to; q.st = 'rise'; q.t = 0; } } }
    else if(q.st === 'rise' && q.t > 14){ if(b.up === 0){ pop(b.x, b.g); SND.sfx('budPeek'); } b.up = Math.min(1, b.up + 0.15); if(b.up === 1){ q.st = 'up'; q.t = 0; } }
    return q.st === 'up'; }
  const JAB = 78, PUSH = 168, shut = q => { q.down = 1; SND.sfx('budDuck'); burst(q.bud.x, q.bud.g - 20, PL_LEAF[0][2], 4); };
  const KIND = {
    sneak(q, mid, level){ const b = q.bud, low = P.crouch && mid > q.grass[0] && mid < q.grass[1];
      if(run(q, 2.4) && level && !low && Math.abs(mid - b.x) < SEEN){ q.tries++;
        const o = q.spots.filter(x => Math.abs(x - b.x) > 20 && Math.abs(x - mid) > SEEN + 10); duck(q, o.length ? o[(q.tries * 7) % o.length] : b.x); }
      b.rise += ((low && Math.abs(mid - b.x) < 24 ? 0 : 14) - b.rise) * 0.15;
      return b.x; },
    still(q, mid, level){ const b = q.bud, tall = q.low || 14, near = P.grnd && Math.abs(P.y + P.h - b.g) < 3 && Math.abs(mid - b.x) < 20, k = q.poker;
      if(k && mid > k.door) q.met = true;
      if(k && !q.show && (q.met && Math.abs(mid - b.x) < 128 || level && Math.abs(mid - b.x) < 60)) q.show = 1;
      if(q.show){ q.show++;                                                                                  // the creeper's turn: a look, back, a jab; and then the button
        if(q.show < JAB) b.look += (1.2 - b.look) * 0.3; if(q.show === JAB) shut(q); if(q.show === PUSH){ b.pressed = true; burst(b.x, b.g - 8, COL.cold[1], 8); SND.sfx('budPeek'); } }
      else { if(!near || !P.crouch) q.fresh = true;                                                          // Barnes's: one poke each time he crouches
        q.poke = near && P.crouch && !q.down && (q.fresh || q.poke) ? q.poke + 1 : 0; if(q.poke){ q.fresh = false; if(Math.abs(b.x - mid) > 3) P.dir = Math.sign(b.x - mid); }
        if(q.poke > 9){ q.poke = 0; shut(q); } }
      b.bare = q.down > 30; if(q.down){ q.down++; b.blink = true;
        if(q.down > 16) b.rise = Math.max(0, b.rise - tall / 9 * (q.down > 22 ? 1.5 : 0.7));                  // a shiver, and down it goes
        if(q.down === 34) pop(b.x, b.g); if(q.down > 34 && !q.show){ b.held = false; b.ask = true; }
        if(q.down > 210 && !q.show && !(S.moon.mode === 'press')){ q.down = 0; b.held = true; b.ask = false; SND.sfx('budPeek'); } }   // nobody pressed it
      else b.rise += (tall - b.rise) * 0.12;
      return 0; },
    bait(q, mid, level){ const b = q.bud, r = q.rock, hid = level && P.crouch && P.grnd && Math.abs(mid - r.x) < 11, d = b.x - mid, side = Math.sign(d) || 1, near = Math.abs(d);
      const keep = x => Math.max(q.range[0], Math.min(q.range[1], x)); q.waited = hid ? q.waited + 1 : 0; q.hid = hid;
      if(run(q, hid ? 1.3 : 2.8)){
        if(hid) come(q, mid);
        else if(level && near < 72){ q.tries++; const away = keep(mid + side * 118); duck(q, Math.abs(away - mid) > 80 ? away : keep(mid - side * 118)); }
        else if(level && near > 150 && mid > q.range[0] - 60 && mid < q.range[1] + 60 && q.t > 30) { const x = keep(mid + side * 112); if(Math.abs(x - b.x) > 20) { q.st = 'down'; q.t = 0; q.to = x; } } }   // it's curious
      b.rise += ((hid && near < 24 ? 0 : 14) - b.rise) * 0.15;
      return q.tries >= 3 && !hid ? r.x : b.x; }};
  // where's he gone? Closer; a look round; closer still
  function come(q, mid){ const b = q.bud, d = b.x - mid, near = Math.abs(d), side = Math.sign(d) || 1;
    if(near > 20 && q.waited > 45 && q.t > 40){ q.st = 'down'; q.t = 0; q.to = near > 60 ? b.x - side * (near - 46) : mid + side * 16; } }
  function tick(){
    const mid = l1Mid(); let meek = 0; S.hint = 0; S.reach = 0;
    for(const q of games){ const b = q.bud; if(b.pressed){ b.up = 1; b.bare = false; if(q.show) q.show++; b.rise += (0 - b.rise) * 0.2; if(q.hid) q.hid = P.crouch; continue; }
      if(S.moon.mode === 'press' && S.moon.bud === b) continue;                                              // caught: it stays where it is
      const lost = P.crouch && (q.hid || q.kind === 'sneak' && mid > q.grass[0] && mid < q.grass[1]);           // its eye: on him, or hunting about for him
      b.look = (b.look || 0) + ((lost ? Math.sign(Math.sin(frame / 24)) : Math.max(-1, Math.min(1, (mid - b.x) / 20))) - (b.look || 0)) * 0.25; b.blink = frame % 170 < 7;
      const level = Math.abs(P.y + P.h - b.g) < 40, hint = KIND[q.kind](q, mid, level), from = Math.abs(b.x - mid);
      if(q.sought && !level && from < 110 && Math.abs(P.y + P.h - b.g) < 160) S.reach = b.g < P.y ? 1 : -1;    // above them, or below: he reaches for it
      if(level && from < 125 && q.kind !== 'still'){ meek = 1; if(hint) S.hint = hint; }
      if(level && from < 125 && q.tries > 3 && q.kind === 'sneak' && !P.crouch) showToast('HOLD DOWN TO CRAWL', 20); }
    S.meek += (meek - S.meek) * 0.08; }
  function draw(){ for(const q of games){ const b = q.bud; if(q.st === 'down' && b.up === 0) for(let d = -7; d <= 7; d++){       // it's on the move: a small ripple in the turf
    const h = Math.round(4 * (1 - d * d / 49) + hash2(frame >> 2, d + 9)); ctx.fillStyle = hash2(d + 9, 4) < 0.5 ? COL.wood[2] : PL_LEAF[0][1]; ctx.fillRect(Math.round(b.x) + d, b.g - h, 1, h + 1); } } }
  // brown creepers, futzing with each other (Scott: "so it isn't such an obvious 'tutorial' and reads more like natural behaviour"):
  // one leans over and prods its neighbour, who flinches, and slaps back; then it's someone else's turn. Where creeper i's tip is:
  function futz(xs, i, g){ const T = 66, seg = Math.floor((frame + xs[0]) / T), u = ((frame + xs[0]) % T) / T, n = xs.length, a = Math.floor(hash2(seg, xs[0]) * n) % n, b = a + 1 < n && (a === 0 || hash2(seg, 9) < 0.5) ? a + 1 : a - 1;
    const bell = (c, w) => Math.max(0, 1 - Math.abs(u - c) / w), s = Math.sign(xs[b] - xs[a]) || 1, gap = Math.min(16, Math.abs(xs[b] - xs[a])), w = frame / 13 + i * 2.1;
    let x = xs[i] + Math.sin(w) * 2.5, y = g - 26 - (i * 5) % 7 + Math.cos(w * 0.7) * 1.5;                      // (never quite still)
    if(i === a){ x += s * (gap + 5) * (bell(0.2, 0.12) + bell(0.4, 0.08)) - s * 13 * bell(0.72, 0.16); y += 9 * (bell(0.2, 0.12) + bell(0.4, 0.08)) + 8 * bell(0.72, 0.16); }     // a prod, another; and slapped
    if(i === b){ x += s * 11 * (bell(0.26, 0.12) + bell(0.46, 0.1)) - s * (gap + 7) * bell(0.66, 0.1); y += 6 * bell(0.26, 0.12) - 5 * bell(0.55, 0.08) + 11 * bell(0.66, 0.1); }
    return [x + (hash2(frame >> 5, xs[i]) < 0.2 ? Math.sin(frame * 1.3) : 0), y]; }
  function stick(x0, g, tx, ty){ const bx = (x0 + tx) / 2 + (tx < x0 ? 3 : -3), by = Math.min(ty, g - 20) - 9; if(LEVEL.art) return LEVEL.art.stick(x0, g, bx, by, tx, ty); let lx = x0, ly = g;             // from its root, over its bend, to its tip
    for(let i = 1; i <= 14; i++){ const u = i / 14, x = (1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * bx + u * u * tx, y = (1 - u) * (1 - u) * g + 2 * u * (1 - u) * by + u * u * ty;
      ctx.strokeStyle = COL.wood[i & 1 ? 1 : 2]; ctx.lineWidth = i < 6 ? 3 : 2; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(x, y); ctx.stroke();
      if(i % 4 === 0){ ctx.fillStyle = COL.wood[0]; ctx.fillRect(Math.round(x) + 1, Math.round(y) - 1, 1, 2); } lx = x; ly = y; } }
  // the one that's shoved into the eye-plant, and jabs it; the others stop to look, start when the button goes, and are soon back at it
  function pokerDraw(q){ const b = q.bud, x0 = q.poker.x, g = b.g, t = q.show, xs = [x0, ...(q.poker.mates || [])].sort((a, z) => a - z), me = xs.indexOf(x0), E = (a, z) => { const k = Math.max(0, Math.min(1, (t - a) / (z - a))); return k * k * (3 - 2 * k); };
    xs.forEach((x, i) => { const f = futz(xs, i, g);
      const at = i === me ? [[0, ...f], [30, x0 + 7, g - 28], [44, x0 - 6, g - 29], [66, x0 + 8, g - 27], [JAB, b.x + 3, g - 19], [JAB + 12, b.x + 3, g - 19], [112, x0 - 5, g - 30], [150, b.x + 3, g - 23], [PUSH, b.x + 1, g - 6], [PUSH + 14, b.x + 1, g - 5], [230, ...f]]
        : i === me + 1 ? [[0, ...f], [26, x + 6, g - 27], [40, x0 + 3, g - 26], [62, x + 2, g - 28], [72, x0 + 5, g - 24], [100, x - 5, g - 29], [PUSH, x - 6, g - 26], [PUSH + 8, x + 5, g - 30], [250, ...f]]            // (it does the shoving)
        : [[0, ...f], [70, ...f], [100, x + Math.sign(b.x - x) * 6, g - 25], [PUSH, x + Math.sign(b.x - x) * 7, g - 23], [PUSH + 8, x - Math.sign(b.x - x) * 4, g - 29], [250, ...f]];
      let [, tx, ty] = at[0]; for(let n = 1; n < at.length; n++){ const k = E(at[n - 1][0], at[n][0]); tx += (at[n][1] - at[n - 1][1]) * k; ty += (at[n][2] - at[n - 1][2]) * k; }
      stick(x, g, tx, ty); }); }
  function tangleDraw(c){ c.x.forEach((x, i) => { const g = C.ground(x), [tx, ty] = futz(c.x, i, g); stick(x, g + 1, x + (tx - x) * c.k, g - (g - ty) * c.k); }); }
  // Barnes's arm, reaching for its eye
  function pokeDraw(q){ const b = q.bud, k = Math.min(1, q.poke / 7), f = P.dir, sx = l1Mid() + f * 3, sy = P.y + P.h - 9, ex = sx + (b.x - f * 2 - sx) * k, ey = sy + (b.g - 6 - b.rise - sy) * k;
    const A = LEVEL.art ? LEVEL.art.arm() : ['#262c3c', '#a8b2c4', '#a0662a', '#cd8a3c'];
    for(const [c, w] of [[A[0], 3], [A[1], 1.6]]){ ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke(); } ctx.fillStyle = A[2]; ctx.fillRect(Math.round(ex) - 1, Math.round(ey) - 1, 3, 3); ctx.fillStyle = A[3]; ctx.fillRect(Math.round(ex) - 1, Math.round(ey) - 1, 2, 2); }   // (his bronze glove)
  // the rock he hides behind is in front of him
  function drawFront(){ for(const c of C.tangles || []) if(c.x[0] > camX - 40 && c.x[0] < camX + VW + 40) tangleDraw(c);
    for(const q of games){ if(q.poker && q.poker.x > camX - 40 && q.poker.x < camX + VW + 40) pokerDraw(q); if(q.poke) pokeDraw(q); }
    for(const q of games) if(q.rock && q.hid) ctx.drawImage(GM_ROCK, q.rock.x - 17, q.rock.g - 21, 34, 22); }
  reset();
  return {games, reset, tick, draw, drawFront};
}
