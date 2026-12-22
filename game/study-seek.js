// ═══ Phase 3 study: hide and seek with the buds (LEVEL_01.md) ═══
// Three buds, three games of the same rule (game/field-seek.js): the button can see you, and doesn't want to be found. The
// signs don't say how, because finding out is the point. First in the row: R plays it again, G goes past it.

const SK_X = LB_SK + 30, SK_G = 300, SK_END = LB_EC - 10;
const SK_BUDS = [{x: SK_X + 300, gate: 0}, {x: SK_X + 700, gate: 1}, {x: SK_X + 1180, gate: 2}].map(b => ({...b, g: SK_G}));
const SK_FL = [640, 682, 726, 768, 812].map(o => ({x: SK_X + o, g: SK_G, turn: 0}));
const SK_ROCK = {x: SK_X + 1085, g: SK_G};
const SK_C = {ship: -9999, shipG: SK_G, take: 300, sees: () => false, watches: () => false, hides: [{x: 0, g: 0}], buds: SK_BUDS,
  gates: [500, 910, 1330].map(o => ({x: SK_X + o, y: 200, h: 100})), rocks: [SK_ROCK],
  flowers: [...SK_FL, ...[60, 110, 560, 965, 1375, 1410].map(o => ({x: SK_X + o, g: SK_G, turn: 0}))],
  seek: [{kind: 'sneak', bud: SK_BUDS[0], spots: [300, 215, 390, 455].map(o => SK_X + o), grass: [SK_X + 165, SK_X + 480]},
    {kind: 'odd', bud: SK_BUDS[1], flowers: SK_FL}, {kind: 'bait', bud: SK_BUDS[2], at: SK_X + 1180, rock: SK_ROCK, range: [SK_X + 980, SK_X + 1300]}]};
const SKK = fieldKit(PG, SK_C), SKQ = fieldSeek(SKK, SK_C);
const SK_GRASS = grSow({x0: SK_X + 165, x1: SK_X + 480, g: SK_G, strikes: false, at: []});
const skIn = () => P.x < SK_END, skReset = () => { SKK.reset(); SKQ.reset(); };

PG_SIGNS.push([SK_X + 150, 'BUD ONE'], [SK_X + 640, 'BUD TWO'], [SK_X + 1040, 'BUD THREE']);
{ const tick0 = PG.play.tick, start0 = PG.play.start, world0 = PG.play.drawWorld, front0 = PG.play.drawWorldFront, hud0 = PG.play.drawHUD, key0 = PG.play.key;
  PG.play.start = function(L){ if(start0) start0.call(this, L); skReset(); };
  PG.play.tick = function(){ if(tick0) tick0.call(this); if(skIn()){ SKQ.tick(); SKK.tick(); grTick(SK_GRASS); } };
  PG.play.drawWorld = function(){ if(camX < SK_END + 20){ l1Field(LB_SK, SK_END); ctx.fillStyle = PL_LEAF[0][0]; ctx.fillRect(LB_SK, SK_G, SK_END - LB_SK, 4); ctx.fillStyle = PL_LEAF[0][2]; ctx.fillRect(LB_SK, SK_G, SK_END - LB_SK, 1);
      grBlades(SK_GRASS, false); SKQ.draw(); SKK.draw(); }
    world0.call(this); };
  PG.play.drawWorldFront = function(){ if(front0) front0.call(this); if(skIn()){ SKK.drawFront(); SKQ.drawFront(); grBlades(SK_GRASS, true); } };
  PG.play.drawHUD = function(){ if(hud0) hud0.call(this); if(skIn()) px('R  AGAIN    G  GO PAST', 6, 6, '#8aa8d0'); };
  PG.play.key = function(e){
    if(skIn() && !e.repeat && (e.code === 'KeyR' || e.code === 'KeyG')){
      if(e.code === 'KeyR') skReset(); setCrouch(false); Object.assign(P, {x: e.code === 'KeyR' ? PG.spawn.x : LB_EC + 5, y: 270, vx: 0, vy: 0}); return; }
    if(key0) key0.call(this, e); };
}
