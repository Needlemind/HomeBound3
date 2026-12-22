// ═══ Phase 3 study: a reason to go on (LEVEL_01.md) ═══
// Scott, 2026-12-22: "There should be a pulse at the start of the level, something that says 'investigate this' without
// being obvious." and "let Moon go off and find these things himself, little crumbs of glittery something".
//   THE ECHO    Moon pings; something far to the right answers, and the whole field leans towards it for a moment
//   THE RIDGE   the ship's taken, and then it goes: a ridge under the turf, the way the echo came from
//   CRUMBS      Moon spots one, leans, and is off to fetch it by himself. Each is the next note of his tune
// The scenes are game/field-kit.js and game/field-echo.js. R plays it again, G goes past it.

const EC_X = LB_EC + 30, EC_G = 300;
const EC_C = {ship: EC_X + 60, shipG: EC_G, take: 300, far: true, watches: () => Math.abs(l1Mid() - EC_X - 60) < 300,
  buds: [], gates: [], hides: [{x: 0, g: 0}],
  rocks: [{x: EC_X + 985, g: EC_G}, {x: EC_X + 610, g: EC_G, small: true}],
  flowers: [-10, 18, 105, 128, 155, 470, 520, 600, 655, 700, 845, 880, 930, 1040, 1075, 1180, 1215, 1250, 1290].map(o => ({x: EC_X + o, g: EC_G, turn: 0})),
  crumbs: [{x: EC_X + 400, y: 288}, {x: EC_X + 800, y: 200}, {x: EC_X + 985, y: 276}, {x: EC_X + 1135, y: 196}]};
const EC_LEDGES = [[640, 262, 90], [760, 224, 80], [1085, 258, 100]].map(([x, y, w]) => ({x: EC_X + x, y, w, h: 12, t: 'g'}));
PG.solids.push(...EC_LEDGES); PG.colliders.push(...EC_LEDGES);
const ECK = fieldKit(PG, EC_C), ECE = fieldEcho(ECK, {from: EC_C.ship, end: LB_L1 - 30, ground: () => EC_G});
const EC_GRASS = grSow({x0: EC_X + 185, x1: EC_X + 440, g: EC_G, strikes: false, at: [], push: x => ECE.pull(x)});
const ecIn = () => P.x >= LB_EC - 10 && P.x < LB_L1 - 10, ecReset = () => { ECK.reset(); ECE.reset(); for(const c of EC_C.crumbs) c.got = false; };

PG_SIGNS.push([EC_X + 30, 'THE ECHO'], [EC_X + 300, 'THE RIDGE'], [EC_X + 860, 'CRUMBS']);
{ const tick0 = PG.play.tick, start0 = PG.play.start, world0 = PG.play.drawWorld, front0 = PG.play.drawWorldFront,
        hud0 = PG.play.drawHUD, key0 = PG.play.key, camX0 = PG.play.camX;
  PG.play.start = function(L){ if(start0) start0.call(this, L); ecReset(); };
  PG.play.tick = function(){ if(tick0) tick0.call(this); if(ecIn()){ ECK.tick(); ECE.tick(); grTick(EC_GRASS); } else if(ECK.S.duck) ECK.duck(0); };
  PG.play.camX = function(){ return ecIn() && ECK.watching() ? (l1Mid() + EC_C.ship) / 2 - VW / 2 : camX0.call(this); };
  PG.play.drawWorld = function(){
    if(camX < LB_L1 + 20 && camX + VW > LB_EC - 20){ l1Field(LB_EC, LB_L1); ctx.save(); ctx.beginPath(); ctx.rect(camX, camY - 5, VW + 5, EC_G - camY + 5); ctx.clip(); ECE.drawBack(); ctx.restore();
      ctx.fillStyle = PL_LEAF[0][0]; ctx.fillRect(LB_EC, EC_G, LB_L1 - LB_EC, 4); ctx.fillStyle = PL_LEAF[0][2]; ctx.fillRect(LB_EC, EC_G, LB_L1 - LB_EC, 1);
      ECK.draw(); ECE.draw(); grBlades(EC_GRASS, false); }
    world0.call(this); };
  PG.play.drawWorldFront = function(){ if(front0) front0.call(this); if(ecIn()){ ECK.drawFront(); grBlades(EC_GRASS, true); } };
  PG.play.drawHUD = function(){ if(hud0) hud0.call(this); if(ecIn()) px('R  AGAIN    G  GO PAST', 6, 6, '#8aa8d0'); };
  PG.play.key = function(e){
    if(ecIn() && !e.repeat && (e.code === 'KeyR' || e.code === 'KeyG')){
      if(e.code === 'KeyR') ecReset(); setCrouch(false); Object.assign(P, {x: e.code === 'KeyR' ? LB_EC + 5 : LB_L1 + 20, y: 270, vx: 0, vy: 0}); return; }
    if(key0) key0.call(this, e); };
}
