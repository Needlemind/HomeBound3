// ═══ The Field's living scenes: the Kestrel taken, the buds, the first runaway ═══
// Shared by the Playground's study (game/study-level1.js), where they're tried, and level 1 itself (game/level-01.js), so
// both play alike. fieldKit(L, C) sets them up on a level L from a layout C:
//   ship, shipG       the Kestrel's middle and the ground it stands on; take: frames to go under
//   far               true: the taking starts, wherever he is, once he couldn't run back before the vines have hold of it
//   sees(), watches() (without far) true when the taking starts; while the camera should hold both him and the ship
//   buds              [{x, g, gate (which gate it opens), runaway}]     gates [{x, y, h}]
//   runAt             (optional) the call waits, after the runaway bud, until he's this far on
//   mouth {x, g}      the opening Moon goes through; hides [{x, g}]: where he can hide, a different one each time
//   rocks [{x, g, small}], flowers [{x, g, turn, late}]
//   (a bud's up, rise, look, blink and x, S.meek, S.hint and S.reach are set by the hide and seek: game/field-seek.js.
//   held: not to be pressed yet; ask: Moon goes and presses it without being told)
//   (a bud with hold: Moon must stay on it. A level that has them gives him 'sit' in moonDoes, and lets him off by making it not pressed)
//   (a bud with steep: it's on a slope, so his feet can be that much higher or lower than it)
//   crumbs            (optional) [{x, y, got}]: glittery bits Moon goes off and fetches by himself
//   moonDoes          (optional) {mode: M => lean}: more things for Moon to do, a level's own. While he's in one, he's away from Barnes
// (S.brace: Moon's seen something coming at a run: -1, he ducks; 1, he stretches up)
// (S.cower, 0 to 1: he's down behind his father's shoulder)
// (S.pull, S.pullAt(x): the echo washing over Moon, and over a place; set by game/field-echo.js)
// It gives back {S (its state), reset, tick, draw, drawFront, away, watching, duck}. LEVEL_01.md says what each is for.

const l1Mid = () => P.x + P.w / 2;
// a creeper's leg, like a spider's: from its root (or hip) up to a sharp knee and down to its foot; p: how much of it has grown
function creepLeg(ax, ay, kx, ky, fx, fy, p = 1, w = 2.2){
  let lx = ax, ly = ay; const n = 14, at = q => q < 0.45 ? [ax + (kx - ax) * q / 0.45, ay + (ky - ay) * Math.sin(q / 0.45 * Math.PI / 2)]
    : [kx + (fx - kx) * (q - 0.45) / 0.55, ky + (fy - ky) * (1 - Math.cos((q - 0.45) / 0.55 * Math.PI / 2))];
  for(let s = 1; s <= n * p; s++){ const [x, y] = at(s / n);
    ctx.strokeStyle = COL.wood[s & 1 ? 1 : 2]; ctx.lineWidth = w * (1.15 - 0.55 * s / n); ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(x, y); ctx.stroke();
    if(s % 3 === 0){ ctx.fillStyle = COL.wood[0]; ctx.fillRect(Math.round(x), Math.round(y) - 2, 1, 2); } lx = x; ly = y; }
  return [lx, ly];
}

function fieldKit(L, C){
  for(const g of C.gates){ g.c = {x: g.x, y: g.y, w: 8, h: g.h, t: 'g'}; L.colliders.push(g.c); }          // (moved out of the level as it opens)
  const S = {runs: 0, duck: 0, fear: 0};
  function l1Reset(){
    Object.assign(S, {got: 0, cower: 0, take: 0, thud: false, near: null, crouchT: 0, hide: C.hides[(S.runs + 1) % C.hides.length], flute: 0, found: false, fear: 0, afraid: 0, call: false,
      moon: {mode: 'pack', lx: P.x, ly: P.y + P.h, t: 0, x: 0, y: 0, lean: 0, bud: null, placed: false}});
    S.runs++;
    for(const b of C.buds){ b.open = 0; b.pressed = false; b.shy = 0; b.lit = 0; }
    for(const g of C.gates){ g.k = 0; g.c.y = g.y; }
    MUSIC.duck(0); S.duck = 0;
  }
  const l1Duck = d => { if(S.duck !== d){ S.duck = d; MUSIC.duck(d); } };

  // ── the Kestrel, taken: 0 (there) to 1 (gone); from HELD the vines have it and it sinks ──
  // With C.far, distance alone decides: it starts the moment he's too far off to run back before HELD, so nothing need cheat
  // to beat him. Without (the study), a spot starts it, and coming near hurries it.
  const HELD = 0.45, l1Off = () => Math.abs(l1Mid() - C.ship);
  const l1Back = () => { const d = Math.max(0, l1Off() - 20); return 8 + (d < 75 ? d / 1.25 : 60 + (d - 75) / (WALK * (1 + RUN_MAX))); };   // frames to run back: turning, then the run building up
  function l1ShipTick(){
    if(!S.take){ if(C.far ? l1Back() > C.take * HELD + 15 : C.sees()){ S.take = 0.001; SND.sfx('tell'); l1Duck(0.6); } return; }
    if(S.take >= 1) return;
    S.take = Math.min(1, Math.max(S.take + 1 / C.take, C.far ? 0 : (170 - l1Off()) / 110));
    if(S.take > HELD && !S.thud){ S.thud = true; SND.sfx('drop'); }
    if(S.take > HELD && frame % 5 === 0) burst(C.ship - 60 + Math.random() * 120, C.shipG - 1, COL.wood[2], 2);
    if(S.take >= 1){ burst(C.ship, C.shipG - 2, COL.wood[2], 14); S.watched = 50; l1Duck(0); }
  }
  const l1Watching = () => S.take > 0 && (S.take < 1 || S.watched-- > 0) && C.watches();

  // ── Moon ──
  function l1Moon(mode){ const M = S.moon; M.mode = mode; M.t = 0; M.fx = M.x; M.fy = M.y; }
  function l1MoonTick(){
    const M = S.moon, mid = l1Mid(), px0 = mid - P.dir * 7, py0 = P.y + (P.crouch ? 11 : 5);        // (his feet, on the pack)
    const ease = k => k * k * (3 - 2 * k); M.t++;
    if(!M.placed){ M.x = px0; M.y = py0; M.placed = true; }
    if(M.mode === 'pack' || M.mode === 'hear'){ const dx = P.x - M.lx, dy = P.y + P.h - M.ly; if(Math.abs(dx) < 12 && Math.abs(dy) < 12){ M.x += dx; M.y += dy; } }   // he rides along
    M.lx = P.x; M.ly = P.y + P.h;
    const bud = P.grnd ? C.buds.find(b => !b.pressed && (b.up ?? 1) > 0.9 && !b.held && Math.abs(mid - b.x) < 18 && Math.abs(P.y + P.h - b.g) < (b.steep || 3)) : null;
    S.near = bud; S.crouchT = bud && P.crouch ? S.crouchT + 1 : 0;
    let lean = 0;
    if(C.moonDoes && C.moonDoes[M.mode]) lean = C.moonDoes[M.mode](M, px0, py0);
    else if(M.mode === 'pack'){
      let tx = px0, ty = py0;
      if(S.fear > 0.02){ tx -= P.dir * (1 + 3 * (S.peep || 0)) * S.fear; ty += (4 - 8 * (S.peep || 0)) * S.fear; lean = Math.sign(C.ship - mid) * 2 * S.fear; }   // small, behind his father's shoulder
      else if(bud && !P.crouch){ tx += (bud.x - px0) * 0.35; ty += 3 + Math.sin(frame / 3); lean = Math.sign(bud.x - px0) * 2; }  // he strains for it, and can't reach
      if(S.cower > 0.02){ tx -= P.dir * 2 * S.cower; ty += 7 * S.cower; }
      const near = !bud && S.fear < 0.02 && S.cower < 0.4 && l1Crumb(170);                                                    // he's seen something: he leans, then he's off
      if(near && !lean){ lean = Math.sign(near.x - px0) * 3; ty -= 2; }
      if(!bud && S.meek > 0.02){ ty += 4 * S.meek; lean = S.hint ? Math.sign(S.hint - px0) * 4 : 0; }          // hide and seek: he keeps low, and leans to where it is
      if(!bud && S.reach && S.fear < 0.02){ ty -= S.reach > 0 ? 5 + Math.sin(frame / 5) * 2 : -5; }           // there's something up there; or down there
      if(S.brace){ ty += S.brace < 0 ? 6 : -10 - Math.sin(frame / 2); tx += P.dir * (S.brace < 0 ? 1 : 4); lean = P.dir * (S.brace < 0 ? 1 : 4); }           // at a run, he's seen what's coming: down, or up (level 3)
      if(S.pull > 0.05 && S.fear < 0.02){ lean = 4 * S.pull; ty -= 4 * S.pull; }                             // the echo: up, and towards it
      M.x += (tx - M.x) * 0.35; M.y += (ty - M.y) * 0.45;
      if(Math.abs(M.x - tx) > 30){ M.x = tx; M.y = ty; }
      if(near && l1Crumb(85) === near && M.t > 30){ M.crumb = near; l1Moon('fetch'); }
      else if(S.crouchT > 10 || bud && bud.ask){ M.bud = bud; l1Moon('press'); }
      else if(S.call && P.grnd && mid > C.runAt){ S.call = false; l1Moon('hear'); }
    } else if(M.mode === 'fetch'){                                                                           // off by himself, there and back
      const c = M.crumb, tx = c.got ? px0 : c.x, ty = c.got ? py0 : c.y + 5, dx = tx - M.x, dy = ty - M.y, d = Math.hypot(dx, dy), v = Math.min(3 + Math.max(0, Math.abs(P.vx) - 1.7) * 2.5, 0.6 + M.t * 0.12);          // (quicker when his father's quicker: level 3)
      if(d > v){ M.x += dx / d * v; M.y += dy / d * v + Math.sin(M.t / 4) * 0.5; } lean = Math.sign(dx) * 3;
      if(d <= v + 1){ if(!c.got){ c.got = true; S.got++; M.t = 8; SND.sfx('crumb' + ((S.got - 1) % 6 + 1)); burst(c.x, c.y, '#f4efe6', 8); } else { M.bud = {}; l1Moon('joy'); M.t = 14; } }
    } else if(M.mode === 'press'){
      const k = ease(Math.min(1, M.t / 18)); M.x = M.fx + (M.bud.x - M.fx) * k; M.y = M.fy + (M.bud.g - 7 - M.fy) * k - Math.sin(k * Math.PI) * 6;
      if(M.t === 20){ M.bud.pressed = true; SND.sfx('moonYes'); burst(M.bud.x, M.bud.g - 8, COL.cold[1], 8); }
      if(M.t > 26) l1Moon(M.bud.hold ? 'sit' : 'joy');
    } else if(M.mode === 'joy'){                                                                             // back to the pack, bouncing
      const k = Math.min(1, M.t / 14); M.x = M.fx + (px0 - M.fx) * k; M.y = M.fy + (py0 - M.fy) * k - Math.abs(Math.sin(M.t / 5)) * 6;
      if(M.t > 48){ if(M.bud.runaway && C.runAt) S.call = true; l1Moon(M.bud.runaway && !C.runAt ? 'hear' : 'pack'); }   // (C.runAt: the call waits until he's that far on)
    } else if(M.mode === 'hear'){                                                                            // two far notes, and he goes still
      if(M.t === 1){ SND.sfx('call'); l1Duck(0.35); }
      M.x += (px0 - M.x) * 0.3; M.y += (py0 - 7 - M.y) * 0.08; lean = 3;
      if(M.t > 100) l1Moon('go');
    } else if(M.mode === 'go'){                                                                              // down, through the opening, and out of sight
      const gx = C.mouth.x, out = M.x >= gx, tx = out ? S.hide.x : gx, wantY = !out ? C.mouth.g - 10 : S.hide.g - (Math.abs(M.x - S.hide.x) < 50 ? 5 : 39);
      const v = Math.min(1.9, M.t * 0.03), dx = tx - M.x; lean = 3;      // (slow enough to be seen going)
      M.x += Math.sign(dx) * Math.min(v, Math.abs(dx)); M.y += (wantY - M.y) * 0.14;
      if(M.x >= S.hide.x - 1 && Math.abs(M.y - wantY) < 1.5){ l1Moon('hid'); S.flute = 30; }
    } else if(M.mode === 'hid'){
      M.x = S.hide.x + 3; M.y = S.hide.g - 4 + Math.sin(frame / 25); lean = 3;                               // staring off to the right
      const d = Math.hypot(mid - M.x, P.y + P.h - S.hide.g);
      if(--S.flute <= 0){ const near = Math.max(0, 1 - d / 330); SND.sfx('moonNear', {gain: 0.12 + 1.1 * near * near}); S.flute = 150 - 70 * near; S.note = 40; }
      if(d < 36 && P.grnd) l1Moon('seen');
    } else if(M.mode === 'seen'){                                                                            // up over the rock, still staring right; then he notices his father
      const up = ease(Math.min(1, M.t / 24)); M.x = M.fx; M.y = M.fy + (S.hide.g - 19 - M.fy) * up; lean = M.t < 80 ? 3 : Math.sign(mid - M.x) * 3;
      if(M.t === 84){ S.found = true; SND.sfx('view'); l1Duck(0); }                                          // (his whole theme)
      if(M.t > 100) l1Moon('back');
    } else if(M.mode === 'after'){                                                                          // a little way after her, a look, and back (field-life.js sends him)
      const k = M.t < 60 ? ease(M.t / 60) : M.t < 120 ? 1 : 1 - ease(Math.min(1, (M.t - 120) / 50)); M.x = px0 + 62 * k; M.y = py0 - 24 * k + Math.sin(M.t / 9) * 2 * k; lean = M.t < 120 ? 4 : -3;
      if(M.t === 64){ SND.sfx('moonNear', {gain: 0.9}); S.note = 40; } if(M.t > 170) l1Moon('pack');
    } else if(M.mode === 'back'){
      const k = ease(Math.min(1, M.t / 30)); M.x = M.fx + (px0 - M.fx) * k; M.y = M.fy + (py0 - M.fy) * k - Math.sin(k * Math.PI) * 10;
      if(M.t > 30){ M.bud = {}; l1Moon('joy'); }
    }
    M.lean += (lean - M.lean) * 0.12;
  }
  // the nearest crumb he hasn't fetched, if it's within r of him
  function l1Crumb(r){ let best = null; for(const c of C.crumbs || []){ const d = Math.hypot(c.x - l1Mid(), c.y - P.y - 8); if(!c.got && d < r){ best = c; r = d; } } return best; }
  const l1Away = () => ['go', 'hid', 'seen'].includes(S.moon.mode) || !!(C.moonDoes && C.moonDoes[S.moon.mode]);
  function l1Tick(){
    l1ShipTick();
    S.afraid = S.take > 0.12 && S.take < 1 ? 80 : Math.max(0, S.afraid - 1);                                  // while the ship goes, and a little after
    S.fear += ((S.afraid && Math.abs(l1Mid() - C.ship) < 420 ? 1 : 0) - S.fear) * (S.afraid ? 0.12 : 0.03);
    if(S.note > 0) S.note--;
    l1MoonTick();
    const alone = l1Away();
    for(const b of C.buds){
      b.open += ((b.pressed ? 1 : 0) - b.open) * 0.12;
      b.shy += ((alone && S.near === b && P.crouch ? 1 : 0) - b.shy) * 0.1;                                  // without Moon it only closes tighter
      const g = C.gates[b.gate]; if(b.pressed) b.lit++; if(b.pressed && b.lit > (b.fuse || 0) && g.k < 1){ if(!g.k) SND.sfx('drop');   // (fuse: frames before its door stirs, for the view to get there)
        g.k = Math.min(1, g.k + 1 / 45); if(g.k > 0.7) g.c.y = -999; }
      else if(b.hold && !b.pressed && g.k > 0){ g.k = Math.max(0, g.k - 1 / 270);                               // he's off it: the roots come slowly down again, never through Barnes
        if(g.c.y < 0 && g.k < 0.42){ if(ov(P.x, P.y, P.w, P.h, g.x - 1, g.y, 10, g.h)) g.k = 0.42; else { g.c.y = g.y; SND.sfx('drop'); } } } }
    for(const f of C.flowers){                                                                              // they turn to him; with Moon gone, to Moon
      let want = Math.max(-1, Math.min(1, ((alone ? S.moon.x : l1Mid()) - f.x) / 30)) * (alone ? 4 : 2.5), k = 0.05;
      if(f.late){ if(l1Mid() > f.x + 30) f.seen = (f.seen || 0) + 1; want = f.seen > f.late ? 4 : -2.5; k = 0.09; }   // (the way out: they let him pass, then turn, one by one)
      if(S.pullAt){ const q = S.pullAt(f.x); if(q > 0){ want = want * (1 - q) + 6 * q; k = 0.2; } }           // the echo: all of them, towards it
      f.turn += (want - f.turn) * k; }
    for(const r of C.rocks){ const want = Math.max(-1, Math.min(1, (l1Mid() - r.x) / 60)); r.turn = (r.turn || 0) + (want - (r.turn || 0)) * 0.04; }
  }

  // ── drawing ──
  function l1ShipDraw(){
    if(C.shipDraw) return C.shipDraw(S);                                                                     // (a level's own: field-taken.js)
    const k = S.take, x = C.ship, G = C.shipG, up = Math.min(1, k / 0.25), wrap = Math.max(0, Math.min(1, (k - 0.2) / 0.25)), s = Math.max(0, (k - 0.45) / 0.55), sink = s * s * 76;
    ctx.fillStyle = COL.wood[k > 0.4 ? 1 : 2]; if(k > 0.2){ ctx.fillRect(x - 62, G, 124, 3); for(let i = 0; i < 31; i++) ctx.fillRect(x - 62 + i * 4, G - 1 - (hash2(i, 5) * 2 | 0), 3, 2); }   // turned soil
    if(k >= 1) return; const lit = LEVEL.shipLit ? LEVEL.shipLit() : null; if(lit && s < 0.3) castShadow(x - 4, G, 104, {...lit, shadow: {...lit.shadow, a: lit.shadow.a * (1 - s / 0.3)}});
    ctx.save(); ctx.beginPath(); ctx.rect(x - 120, G - 160, 240, 160); ctx.clip();
    const legs = back => { for(let v = 0; v < 8; v++){ if(k <= 0 || (v & 1) !== back) continue;              // up out of the turf either side, over the top, and down onto her back
      const o = -66 + v * 19, side = o < 0 ? -1 : 1, late = Math.max(0, Math.min(1, up * 1.4 - (v % 3) * 0.2)), grip = Math.max(0, Math.min(1, wrap * 1.3 - (v % 3) * 0.15));
      const tx = o * 0.72, ty = -44 + Math.abs(o) * 0.16 + sink, kx = o + side * (10 - s * 6) + Math.sin(frame / 13 + v) * 2, ky = Math.min(-4, (-62 - (v * 7 % 13)) * (1 - s * 0.55) + Math.sin(frame / 9 + v * 2) * 2);
      const [fx, fy] = creepLeg(x + o + side * 12, G, x + kx, G + ky, x + tx, G + ty, late * 0.5 + grip * 0.5, 2.8);
      ctx.fillStyle = COL.turned[0]; ctx.fillRect(Math.round(fx) - 1, Math.round(fy) - 1, 2, 2); } };
    legs(1); ctx.save(); ctx.translate(x, G + sink); ctx.rotate(s * 0.1 + (k > 0.45 ? Math.sin(frame * 0.9) * 0.008 : 0)); ctx.drawImage(litSprite(KESTREL, lit), -88, -63); ctx.restore(); legs(0);
    ctx.restore();
  }
  function l1BudDraw(b){
    if(LEVEL.art) return LEVEL.art.bud(b, S.near === b && !P.crouch && !l1Away() ? Math.sin(frame / 2) * 0.6 : 0);          // (a level's own eye-plant: field-plants.js)
    const u = b.up ?? 1; if(u < 0.05) return;                                                                // (down its hole)
    const x = Math.round(b.x), rise = Math.round((b.rise || 0) * u), y = b.g - 1 - rise + Math.round((1 - u) * 9), o = b.open, L = PL_LEAF[0], quiver = S.near === b && !P.crouch && !l1Away() ? Math.sin(frame / 2) * 0.6 : 0;
    ctx.save(); ctx.beginPath(); ctx.rect(x - 14, b.g - 40, 28, 40); ctx.clip();
    ctx.fillStyle = COL.wood[2]; ctx.fillRect(x - 5, b.g - 2, 11, 2); ctx.fillRect(x - 3, b.g - 3, 7, 1);     // the root-knot it sits on
    if(rise > 0){ ctx.fillStyle = L[1]; ctx.fillRect(x, y - 2, 2, rise + 2); }                                // (its stalk, up for a look round)
    const w = 3 + o * 3 - b.shy, h = 6 - o * 3 + b.shy;
    for(let i = -1; i <= 1; i += 2){ plLine(x, y - 2, Math.round(x + i * w + quiver), Math.round(y - 2 - h), L[1]); plLine(x + i, y - 2, Math.round(x + i * (w + 1)), Math.round(y - 1 - h * 0.6), L[2]); }
    ctx.fillStyle = o > 0.5 ? COL.cold[2] : L[2]; ctx.fillRect(x - 2, Math.round(y - 5 + o), 5, 3);           // its heart: pale once it opens
    ctx.fillStyle = COL.cold[1]; ctx.fillRect(x, Math.round(y - 6 + o * 2), 1, 1);
    if(b.bare){ const F = (c, X, Y, w, h) => { ctx.fillStyle = c; ctx.fillRect(x + X, b.g + Y, w, h); }, up = frame % 40 < 20 ? 1 : 0;       // the button, uncovered: pale, and a little proud
      F(L[0], -4, -4, 9, 2); F(COL.cold[2], -3, -6 - up, 7, 3 + up); F('#ffffff', -2, -7 - up, 5, 1); }
    if(rise > 3){ const lk = Math.round((b.look || 0) * 1.4), e = y - 5, F = (c, X, Y, w, h) => { ctx.fillStyle = c; ctx.fillRect(x + X, e + Y, w, h); };   // up on its stalk it looks at him: a flower, not an
      F(L[0], -5, 0, 11, 1); F(L[0], -4, -1, 9, 3); F(L[0], -3, -3, 7, 7); F(L[1], -2, 3, 5, 2);                                                     // eyeball (Scott: "undeniably plant-based"): green
      F(L[2], -4, -3, 3, 1); F(L[2], 2, -3, 3, 1); F(L[2], -5, -4, 2, 1); F(L[2], 4, -4, 2, 1); F(L[1], 0, -4, 1, 1);                                 // sepals for lids, their tips curling out,
      if(b.blink){ F(L[2], -3, 0, 7, 1); F(L[1], -2, -2, 5, 2); } else { F('#dfe6c0', -3, -1, 7, 3); F('#f2f4dc', -2, -2, 5, 5); F('#c2cc98', -2, 2, 5, 1);   // pale petals, and a dark seed that turns
        F(COL.wood[0], lk - 1, -1, 3, 3); F(COL.wood[2], lk, 0, 1, 1); } }
    ctx.restore();
  }
  function l1GateDraw(g){
    if(g.k >= 1) return; const h = g.h * (1 - g.k);                                                           // woody roots, drawing back up
    for(let r = 0; r < 4; r++){ let lx = g.x + r * 2.6, ly = g.y; for(let i = 1; i <= 10; i++){ const ny = g.y + h * i / 10, nx = g.x + r * 2.6 + Math.sin(i * 1.3 + r * 2) * 1.8;
      ctx.strokeStyle = COL.wood[(r + (i >> 2)) % 2 + 1]; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(nx, ny); ctx.stroke();
      if((i + r) % 4 === 0){ ctx.fillStyle = '#5a4430'; ctx.fillRect(Math.round(nx) - 1, Math.round(ny), 1, 1); } lx = nx; ly = ny; } }
  }
  function l1FlowerDraw(f){
    const g = f.g, h = 13 + hash2(f.x, 2) * 6 | 0, top = g - h;
    ctx.fillStyle = PL_LEAF[0][1]; for(let y = 0; y < h; y++){ const k = 1 - y / h; ctx.fillRect(Math.round(f.x + f.turn * k * k), top + y, 1, 1); }
    const hx = Math.round(f.x + f.turn); ctx.fillStyle = PL_HEAD[0]; ctx.fillRect(hx - 2, top - 2, 5, 3); ctx.fillStyle = PL_TIPS[0]; ctx.fillRect(hx - 1, top - 3, 3, 1);
    ctx.fillStyle = PL_LEAF[0][0]; ctx.fillRect(hx + Math.sign(Math.round(f.turn)), top - 1, 1, 1);
  }
  function l1MoonDraw(){
    const M = S.moon, lit = C.moonLit ? C.moonLit(M) : null, s = litSprite(MOON_SPR[0], lit), small = Math.round(Math.max(S.fear, S.meek || 0, S.cower, S.brace < 0 ? 1.4 : 0) * 2), x = Math.round(M.x - s.width / 2), y = Math.round(M.y - s.height); if(lit) castShadow(M.x, M.y, 8, lit);
    for(let r = small; r < s.height; r++) ctx.drawImage(s, 0, r - small * (r < small + 2 ? 1 : 0), s.width, 1, x + Math.round(M.lean * (1 - r / s.height)), y + r, s.width, 1);   // (he has no face: his lean says where he's looking)
  }
  function l1Rock(r){                                                                                       // a rock, its cleft sliding round to keep him in sight
    const w = r.small ? 18 : 27, h = r.small ? 13 : 19; let G = r.g; if(C.rockOn) G = C.rockOn(r) + 3; else ctx.drawImage(GM_ROCK, r.x - (w >> 1), r.g - h, w, h);
    const cx = Math.round(r.x + (r.turn || 0) * w * 0.3); ctx.fillStyle = '#0a0b0e'; ctx.fillRect(cx, G - h + 5, 1, h - 10); ctx.fillRect(cx + (r.turn > 0 ? 1 : -1), G - h + 7, 1, 3);
  }
  function l1CrumbDraw(c){ const t = frame + c.x * 7, b = Math.round(Math.sin(t / 22)), k = t % 70, x = Math.round(c.x), y = Math.round(c.y) + b;   // a glint, turning
    ctx.fillStyle = '#b02a0e'; ctx.fillRect(x - 1, y, 3, 1); ctx.fillRect(x, y - 1, 1, 3); ctx.fillStyle = '#ffffff'; ctx.fillRect(x, y, 1, 1);
    if(k < 16){ const r = k < 8 ? 2 : 3; ctx.fillStyle = '#f4efe6'; for(const [a, d] of [[r, 0], [-r, 0], [0, r], [0, -r]]) ctx.fillRect(x + a, y + d, 1, 1); } }
  const behind = () => l1Away() || S.moon.mode === 'back' || S.fear > 0.25 || S.cower > 0.4;                                  // (drawn behind him)
  l1Reset();
  return {S, moon: l1Moon, reset: l1Reset, tick: l1Tick, away: l1Away, watching: l1Watching, duck: l1Duck,
    draw(){ const on = o => o.x > camX - 60 && o.x < camX + VW + 60;
      if(C.ship > camX - 130 && C.ship < camX + VW + 130) l1ShipDraw();
      for(const f of C.flowers) if(on(f)) l1FlowerDraw(f);
      for(const g of C.gates) if(on(g)) l1GateDraw(g);
      for(const b of C.buds) if(on(b)) l1BudDraw(b);
      for(const c of C.crumbs || []) if(!c.got && on(c)) l1CrumbDraw(c);
      if(S.moon.mode === 'fetch' && S.moon.crumb.got) l1CrumbDraw({x: S.moon.x, y: S.moon.y + 2});
      if(behind()) l1MoonDraw();
      for(const r of C.rocks) if(on(r)) l1Rock(r); },
    drawFront(){ if(!behind()) l1MoonDraw(); }};
}
