// ═══ Level 2: its opening only (LEVELS.md, row 2). The level itself isn't designed yet ═══
// Scott, 2026-12-23: "can we leave this level in blackness, the fade up in sunset? We could continue level 2 directly from this location couldn't we?"
// So there's no card between them: level 1 ends in black (field-end.js), and the same hilltop comes up out of it at sunset, Barnes where he was, his head
// down. Her trail's still there, over the far hill. For now it's level 1's own ground, from the hilltop on: he can walk down the far side, as far as it goes.
//   S.two  0 in level 1; in level 2, frames since it began
const L2 = {X: 7823, WALL: 7700, BLACK: 40, UP: 210, FREE: 170, END: 8270, wall: {x: 7690, y: -999, w: 10, h: 900, t: 'g'}};
F1.colliders.push(L2.wall);                                                 // (he can't walk back into the morning)
const l2On = () => CUR && CUR.L === F1 && CUR.num === 2;
{ const play = F1.play, start = play.start, tick = play.tick, key = play.key, cam = play.camera, hud = play.drawHUD, guide = F1.guide, pose = F1.pose, now = F1.musicNow;
  play.start = function(){ start.call(this); const S = F1_S, two = l2On(); S.two = two ? 1 : 0; L2.wall.y = two ? 0 : -999; if(!two) return;
    Object.assign(S, {take: 1, show: 4, settled: 0.5, look: -1, walked: true, jumped: true, crawled: true});                                     // all that's behind him
    Object.assign(F1E.R, {on: false, gone: 1, free: true, x: 8180}); F1E.E.clock = 1e6; for(const s of F1_STIRS) s.t = 99; for(const m of F1_HEAPS) m.k = 1; for(const c of F1_C.crumbs) c.got = true; };
  play.tick = function(){ tick.call(this); const S = F1_S; if(!S.two) return; S.two++;
    if(S.two < L2.FREE){ for(const q in K) K[q] = false; if(typeof setTouchCrouch === 'function') setTouchCrouch(false); }
    if(l1Mid() > L2.END) showToast('LEVEL 2 GOES ON FROM HERE', 20); };
  play.key = function(e){ if(F1_S.two){ if(e.code === 'KeyL') key.call(this, e); return; } key.call(this, e); };
  play.camera = function(){ const S = F1_S; if(!S.two) return cam.call(this); const k = TK.ease((S.two - L2.FREE) / 120);                       // from exactly where level 1 left it, to his shoulder
    camX = FE.CAM + (Math.min(WW - VW, Math.max(L2.WALL - 60, l1Mid() - VW / 2)) - FE.CAM) * k; camY += (f1y(L2.X) - 160 - camY) * (1 - k); };
  F1.guide = () => F1_S.two ? null : guide(); F1.musicNow = () => F1_S.two ? null : now();
  F1.pose = () => F1_S.two && F1_S.two < L2.FREE - 20 ? 'b_idle' : pose();
  play.drawHUD = function(){ const t = F1_S.two; if(!t) return hud.apply(this, arguments);
    const a = 1 - TK.ease((t - L2.BLACK) / (L2.UP - L2.BLACK)); if(a > 0){ ctx.globalAlpha = a; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; } };
  play.hidePauseBtn = () => F1_S.end === 3 || F1_S.two > 0 && F1_S.two < L2.UP; }
