// ═══ Hide and seek with the buds (LEVEL_01.md) ═══
// Scott, 2026-12-22: "We should probably be playing hide and seek with the bud buttons. Not too challenging, but let's get
// the player to understand things have evolved from HB2. New World, New Rules."
// One rule, never written down: THE BUTTON CAN SEE YOU, AND IT DOESN'T WANT TO BE FOUND. Three games of it, all played
// with the one thing he can already do, which is crouch:
//   'sneak'   it stands up out of the tall grass, looking round. Walk up and it ducks, and is off under the turf to come up
//             somewhere else. Crawl, with the grass over him, and it never knows he's there
//   'odd'     it's passing itself off as a flower. Every flower turns to look at him; one looks away. Crouch by that one.
//             A wrong guess, and they all duck, and it has changed places
//   'bait'    out in the open, with nothing to crawl through, it won't be caught: it keeps its distance, and follows when he
//             goes. So it's his turn to hide. Crouched behind the rock, out of sight, he waits, and it comes to find him
// Moon plays too: near a bud he makes himself small and leans to where it is; and if it's going badly he leans at the answer.
//
// fieldSeek(K, C) adds the games to a fieldKit K whose layout C has seek: [{bud, kind, ...}]:
//   sneak  spots [x], grass [x0, x1]      odd  flowers [each a flower of C.flowers]      bait  rock (one of C.rocks), range [x0, x1]
// It gives back {games, reset, tick, draw, drawFront}. Tick it before the kit's own tick.

function fieldSeek(K, C){
  const S = K.S, SEEN = 58, games = C.seek;
  const pop = (x, g) => burst(x, g - 2, COL.wood[2], 5);
  function reset(){ S.meek = 0; S.hint = 0;
    for(const q of games){ const b = q.bud; Object.assign(q, {st: 'up', t: 0, tries: 0, to: b.x, waited: 0}); b.up = q.kind === 'odd' ? 0 : 1; b.rise = q.kind === 'odd' ? 0 : 14;
      if(q.kind === 'sneak') b.x = q.spots[0]; if(q.kind === 'bait') b.x = q.at;
      if(q.kind === 'odd'){ q.odd = 1; q.flowers.forEach((f, i) => { f.odd = i === q.odd; f.shut = 0; }); } } }
  const duck = (q, to) => { q.st = 'down'; q.t = 0; q.to = to; pop(q.bud.x, q.bud.g); SND.sfx('budDuck'); };
  // under the turf to where it's going, then up again. True once it's up
  function run(q, v){ const b = q.bud; q.t++;
    if(q.st === 'down'){ b.up = Math.max(0, b.up - 0.2); if(b.up === 0){ const d = q.to - b.x; if(Math.abs(d) > v) b.x += Math.sign(d) * v; else { b.x = q.to; q.st = 'rise'; q.t = 0; } } }
    else if(q.st === 'rise' && q.t > 14){ if(b.up === 0){ pop(b.x, b.g); SND.sfx('budPeek'); } b.up = Math.min(1, b.up + 0.15); if(b.up === 1){ q.st = 'up'; q.t = 0; } }
    return q.st === 'up'; }
  const KIND = {
    sneak(q, mid, level){ const b = q.bud, low = P.crouch && mid > q.grass[0] && mid < q.grass[1];
      if(run(q, 2.4) && level && !low && Math.abs(mid - b.x) < SEEN){ q.tries++;
        const o = q.spots.filter(x => Math.abs(x - b.x) > 20 && Math.abs(x - mid) > SEEN + 10); duck(q, o.length ? o[(q.tries * 7) % o.length] : b.x); }
      b.rise += ((low && Math.abs(mid - b.x) < 24 ? 0 : 14) - b.rise) * 0.15;
      return b.x; },
    odd(q, mid, level){ const b = q.bud; q.t++;
      const f = level && P.crouch && P.grnd ? q.flowers.find(f => Math.abs(f.x - mid) < 11) : null; q.hold = f && f === q.last ? q.hold + 1 : 0; q.last = f;
      const k = q.st === 'shuffle' && q.t < 46 ? 1 : 0; for(const f of q.flowers) f.shut += (k - f.shut) * 0.2;
      if(q.st === 'shuffle'){ if(q.t === 30){ q.odd = (q.odd + 1 + (q.tries * 3) % (q.flowers.length - 1)) % q.flowers.length; q.flowers.forEach((f, i) => { f.odd = i === q.odd; }); } if(q.t > 62) q.st = 'up'; }
      else if(q.st === 'found') b.up = Math.min(1, b.up + 0.12);
      else if(q.hold > 14){ if(f.odd){ q.st = 'found'; b.x = f.x; f.shut = 1; f.gone = true; pop(b.x, b.g); SND.sfx('budPeek'); } else { q.tries++; q.st = 'shuffle'; q.t = 0; for(const f of q.flowers) pop(f.x, f.g); SND.sfx('budDuck'); } }
      if(q.st === 'found') for(const f of q.flowers){ f.odd = false; f.shut = f.gone ? 1 : 0; }
      return q.tries >= 2 ? q.flowers[q.odd].x : 0; },
    bait(q, mid, level){ const b = q.bud, r = q.rock, hid = level && P.crouch && P.grnd && Math.abs(mid - r.x) < 11, d = b.x - mid, side = Math.sign(d) || 1, near = Math.abs(d);
      const keep = x => Math.max(q.range[0], Math.min(q.range[1], x)); q.waited = hid ? q.waited + 1 : 0; q.hid = hid;
      if(run(q, hid ? 1.3 : 2.8)){
        if(hid){ if(near > 20 && q.waited > 45 && q.t > 40){ const go = near > 60 ? b.x - side * (near - 46) : mid + side * 16; q.st = 'down'; q.t = 0; q.to = go; } }     // where's he gone? closer; a look round; closer still
        else if(level && near < 72){ q.tries++; const away = keep(mid + side * 118); duck(q, Math.abs(away - mid) > 80 ? away : keep(mid - side * 118)); }
        else if(level && near > 150 && mid > q.range[0] - 60 && mid < q.range[1] + 60 && q.t > 30) { const x = keep(mid + side * 112); if(Math.abs(x - b.x) > 20) { q.st = 'down'; q.t = 0; q.to = x; } } }   // it's curious
      b.rise += ((hid && near < 24 ? 0 : 14) - b.rise) * 0.15;
      return q.tries >= 3 && !hid ? r.x : b.x; }};
  function tick(){
    const mid = l1Mid(); let meek = 0; S.hint = 0;
    for(const q of games){ const b = q.bud; if(b.pressed){ b.up = 1; b.rise += (0 - b.rise) * 0.2; if(q.hid) q.hid = P.crouch; continue; }
      if(S.moon.mode === 'press' && S.moon.bud === b) continue;                                              // caught: it stays where it is
      const lost = P.crouch && (q.hid || q.kind === 'sneak' && mid > q.grass[0] && mid < q.grass[1]);           // its eye: on him, or hunting about for him
      b.look = (b.look || 0) + ((lost ? Math.sign(Math.sin(frame / 24)) : Math.max(-1, Math.min(1, (mid - b.x) / 20))) - (b.look || 0)) * 0.25; b.blink = frame % 170 < 7;
      const level = Math.abs(P.y + P.h - b.g) < 40, hint = KIND[q.kind](q, mid, level), from = q.kind === 'odd' ? Math.min(...q.flowers.map(f => Math.abs(f.x - mid))) : Math.abs(b.x - mid);
      if(level && from < 125){ meek = 1; if(hint) S.hint = hint; }
      if(level && from < 125 && q.tries > 3 && q.kind === 'sneak' && !P.crouch) showToast('HOLD DOWN TO CRAWL', 20); }
    S.meek += (meek - S.meek) * 0.08; }
  function draw(){ for(const q of games){ const b = q.bud; if(q.st === 'down' && b.up === 0 && q.kind !== 'odd') for(let d = -7; d <= 7; d++){       // it's on the move: a small ripple in the turf
    const h = Math.round(4 * (1 - d * d / 49) + hash2(frame >> 2, d + 9)); ctx.fillStyle = hash2(d + 9, 4) < 0.5 ? COL.wood[2] : PL_LEAF[0][1]; ctx.fillRect(Math.round(b.x) + d, b.g - h, 1, h + 1); } } }
  // the rock he hides behind is in front of him
  function drawFront(){ for(const q of games) if(q.rock && q.hid) ctx.drawImage(GM_ROCK, q.rock.x - 17, q.rock.g - 21, 34, 22); }
  reset();
  return {games, reset, tick, draw, drawFront};
}
