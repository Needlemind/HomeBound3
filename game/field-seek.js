// ═══ Hide and seek with the buds (LEVEL_01.md) ═══
// Scott, 2026-12-22: "We should probably be playing hide and seek with the bud buttons. Not too challenging, but let's get
// the player to understand things have evolved from HB2. New World, New Rules."
// One rule, never written down: THE BUTTON CAN SEE YOU, AND IT DOESN'T WANT TO BE FOUND. Two games of it, both played
// with the one thing he can already do, which is crouch:
//   'sneak'   it stands up out of the tall grass, looking round. Walk up and it ducks, and is off under the turf to come up
//             somewhere else. Crawl, with the grass over him, and it never knows he's there
//   'bait'    out in the open, with nothing to crawl through, it won't be caught: it keeps its distance, and follows when he
//             goes. So it's his turn to hide. Crouched behind the rock, out of sight, he waits, and it comes to find him
//   'behind'  he won't see it at all, only that a door is shut. It's behind him, creeping up while his back's turned, and gone each
//             time he looks round. It comes closer only while he stands still. So he doesn't look: Moon rides on his back, and it comes to Moon. Then he crouches
//   'friend'  by now it isn't afraid. It stands up to see them, and it's Moon it wants: without him on the pack it looks about
//             for him, then shuts. With him, it bows down to be pressed
// And there's finding it in the first place (Scott: "the bud buttons... still appear a fraction of the distance away from the thing
// they trigger. There's no seek in this hide and seek"). A door's bud is never beside it, and the only clue is Moon, who reaches
// for one that's above or below them (a root from door to bud was tried, and was "too obvious a hint").
// (A third, a bud passing itself off as a flower, was taken out after play: "like a weaker version of bud 3".)
// Moon plays too: near a bud he makes himself small and leans to where it is; and if it's going badly he leans at the answer.
//
// fieldSeek(K, C) adds the games to a fieldKit K whose layout C has seek: [{bud, kind, ...}]:
//   sneak  spots [x], grass [x0, x1]      bait  rock (one of C.rocks), range [x0, x1], at (where it starts)
//   behind  range, at      friend  low (how far up it can stretch, if there's a roof over it)
// It gives back {games, reset, tick, draw, drawFront}. Tick it before the kit's own tick.

function fieldSeek(K, C){
  const S = K.S, SEEN = 58, games = C.seek;
  const pop = (x, g) => burst(x, g - 2, COL.wood[2], 5);
  function reset(){ S.meek = 0; S.hint = 0;
    for(const q of games){ const b = q.bud; Object.assign(q, {st: 'up', t: 0, tries: 0, to: b.x, waited: 0}); b.up = 1; b.rise = 14;
      if(q.kind === 'sneak') b.x = q.spots[0]; if(q.at) b.x = q.at; q.step = 0; if(q.kind === 'behind'){ q.st = 'gone'; b.up = 0; } if(q.low) b.rise = q.low;  } }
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
    friend(q, mid, level){ const b = q.bud, near = level && Math.abs(mid - b.x) < 18, alone = K.away(); q.t++;
      q.asked = near && alone && P.crouch ? (q.asked || 0) + 1 : near && alone && q.asked > 80 ? q.asked : 0;        // no Moon: it hunts about for him, then shuts, until Barnes goes
      const want = q.asked > 80 ? 0 : q.low ? (near && !alone && P.crouch ? 0 : q.low) : q.asked ? 26 : near && !alone && P.crouch ? 0 : 14;                       // (up over his head, to look)
      b.rise += (want - b.rise) * (want ? 0.06 : 0.12); return 0; },
    bait(q, mid, level){ const b = q.bud, r = q.rock, hid = level && P.crouch && P.grnd && Math.abs(mid - r.x) < 11, d = b.x - mid, side = Math.sign(d) || 1, near = Math.abs(d);
      const keep = x => Math.max(q.range[0], Math.min(q.range[1], x)); q.waited = hid ? q.waited + 1 : 0; q.hid = hid;
      if(run(q, hid ? 1.3 : 2.8)){
        if(hid) come(q, mid);
        else if(level && near < 72){ q.tries++; const away = keep(mid + side * 118); duck(q, Math.abs(away - mid) > 80 ? away : keep(mid - side * 118)); }
        else if(level && near > 150 && mid > q.range[0] - 60 && mid < q.range[1] + 60 && q.t > 30) { const x = keep(mid + side * 112); if(Math.abs(x - b.x) > 20) { q.st = 'down'; q.t = 0; q.to = x; } } }   // it's curious
      b.rise += ((hid && near < 24 ? 0 : 14) - b.rise) * 0.15;
      return q.tries >= 3 && !hid ? r.x : b.x; },
    behind(q, mid, level){ const b = q.bud, GAP = [88, 62, 38, 14], here = level && P.grnd && mid > q.range[0] + 70 && mid < q.range[1] + 30;
      const keep = x => Math.max(q.range[0], Math.min(q.range[1], x)), near = Math.abs(b.x - mid), facing = Math.sign(b.x - mid) === P.dir;
      if(q.st === 'gone'){ b.up = Math.max(0, b.up - 0.25); q.t = facing ? Math.min(q.t, 20) : q.t + 1;      // (never while he's looking its way)
        if(b.up === 0 && here && q.t > 46){ b.x = keep(mid - P.dir * GAP[0]); if(Math.abs(b.x - mid) > 40){ q.st = 'rise'; q.t = 0; q.step = 0; } } }
      else if(run(q, 2.2)){
        if(facing && near < 210){ q.st = 'gone'; q.t = 0; q.tries++; pop(b.x, b.g); SND.sfx('budDuck'); }    // he's turned round. What bud?
        else if(here && !P.crouch && q.t > 28){ const far = near > GAP[q.step] + 24;                          // closer, and closer; or after him, if he's walked on
          if(far || q.step < 3 && Math.abs(P.vx) < 0.05){ if(!far) q.step++; q.st = 'down'; q.t = 0; q.to = keep(mid - P.dir * GAP[q.step]); } } }
      b.rise += ((P.crouch && near < 24 ? 0 : 14) - b.rise) * 0.15;
      return b.up > 0.5 ? b.x : 0; }};
  // where's he gone? Closer; a look round; closer still
  function come(q, mid){ const b = q.bud, d = b.x - mid, near = Math.abs(d), side = Math.sign(d) || 1;
    if(near > 20 && q.waited > 45 && q.t > 40){ q.st = 'down'; q.t = 0; q.to = near > 60 ? b.x - side * (near - 46) : mid + side * 16; } }
  function tick(){
    const mid = l1Mid(); let meek = 0; S.hint = 0; S.reach = 0;
    for(const q of games){ const b = q.bud; b.held = q.held; if(q.held) continue;                             // (busy with someone else: game/field-show.js)
      if(b.pressed){ b.up = 1; b.rise += (0 - b.rise) * 0.2; if(q.hid) q.hid = P.crouch; continue; }
      if(S.moon.mode === 'press' && S.moon.bud === b) continue;                                              // caught: it stays where it is
      const lost = q.asked > 0 || P.crouch && (q.hid || q.kind === 'sneak' && mid > q.grass[0] && mid < q.grass[1]);           // its eye: on him, or hunting about for him
      b.look = (b.look || 0) + ((lost ? Math.sign(Math.sin(frame / 24)) : Math.max(-1, Math.min(1, (mid - b.x) / 20))) - (b.look || 0)) * 0.25; b.blink = frame % 170 < 7;
      const level = Math.abs(P.y + P.h - b.g) < 40, hint = KIND[q.kind](q, mid, level), from = Math.abs(b.x - mid);
      if(q.sought && !level && from < 110 && Math.abs(P.y + P.h - b.g) < 160) S.reach = b.g < P.y ? 1 : -1;    // above them, or below: he reaches for it
      if(q.low && level && from < 90) S.reach = -1;
      if(level && from < 125 && q.kind !== 'friend'){ meek = 1; if(hint) S.hint = hint; }
      if(level && from < 125 && q.tries > 3 && q.kind === 'sneak' && !P.crouch) showToast('HOLD DOWN TO CRAWL', 20); }
    S.meek += (meek - S.meek) * 0.08; }
  function draw(){ for(const q of games){ const b = q.bud; if(q.st === 'down' && b.up === 0) for(let d = -7; d <= 7; d++){       // it's on the move: a small ripple in the turf
    const h = Math.round(4 * (1 - d * d / 49) + hash2(frame >> 2, d + 9)); ctx.fillStyle = hash2(d + 9, 4) < 0.5 ? COL.wood[2] : PL_LEAF[0][1]; ctx.fillRect(Math.round(b.x) + d, b.g - h, 1, h + 1); } } }
  // the rock he hides behind is in front of him
  function drawFront(){ for(const q of games) if(q.rock && q.hid) ctx.drawImage(GM_ROCK, q.rock.x - 17, q.rock.g - 21, 34, 22); }
  reset();
  return {games, reset, tick, draw, drawFront};
}
