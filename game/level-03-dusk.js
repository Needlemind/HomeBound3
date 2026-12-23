// ═══ Sunset into dusk: level 2 into level 3, with no cut (LEVEL_03.md) ═══
// Scott: "let's transition from sunset to dusk as Level 2 progress into Level 3, keep it subtle in the background. That fade to black is a code for an unspecified
// amount of time passing, and there's no time passing between 2 & 3."
// From the far side of the field to a little way into level 3, the place is painted in both lights and one's laid over the other, more of it the further he goes.
// The levels change hands in the middle of that, on the crest: level 3 takes him, Moon, the view and the light exactly as level 2 had them.
//   F1_S.dusk    how far it's gone, 0 sunset to 1 dusk. It only goes one way
//   F1_S.fresh   frames of level 3, when he walked into it from level 2; 0 when it was begun from the title, which still comes up out of black
const DK = {A: 12740, B: 13620, T: null, going: false, drawing: false, cx: 0, cy: 0};
function duskLight(i, fn){ const was = FA.i, set = k => { FA.i = k; const L = faLight(); L.turf.forEach((c, n) => F1_TURF[n] = c); L.earth.forEach((c, n) => F1_EARTH[n] = c); }; if(!DK.T) DK.T = tiledTerrain(F1, faPaint, 64); set(i); try { fn(); } finally { set(was); } }

// the dusk, painted ahead: a hill or a cloud every few frames while he's still in the field, and then the ground he's coming to
function duskReady(){ const S = F1_S, m = l1Mid(), L = F1_LIGHTS[2]; if(!S.two || FA.i !== 1 || m < 11600) return;
  const jobs = [['clouds', () => faClouds(L), 1.1, 0.12], ...L.layers.map((D, i) => ['l' + i, () => faLayer(L, D), D.blur, D.haze]), ['bank', () => faBank(L), 0, 0]];
  if(S.two % 9 === 0 && S.warm < jobs.length){ const j = jobs[S.warm++]; duskLight(2, () => nightSheet(() => depthLayer(1, () => faWrap(faGet(j[0], j[1]), 0, 0, j[2], j[3]), {baked: true}))); }
  if(m > 12400 && S.dusk < 1) duskLight(2, () => terrainWarm(DK.T, Math.max(12600, camX), camY, VW + 60, VH, 2)); }

// the other light, laid over this one
function duskOver(){ const S = F1_S, k = S.two ? S.dusk : 1 - S.dusk, other = S.two ? 2 : 1; if(DK.drawing || k <= 0.004 || k >= 1 || FA.i !== (S.two ? 1 : 2) || !(S.two || S.fresh)) return;
  const B = levelPlay(), [cx, cy] = camPixels(), here = CUR.terrain; if(!DK.T) duskLight(other, () => {});
  duskLight(other, () => nightSheet(() => { DK.drawing = true; CUR.terrain = DK.T; try { B.drawBackground(cx, cy); drawPlane(B, cx, cy); drawNear(B, cx, cy); } finally { DK.drawing = false; CUR.terrain = here; } }));
  ctx.globalAlpha = k; ctx.drawImage(NT.sheet, 0, 0, VW, VH); ctx.globalAlpha = 1; }

// ── over to level 3 ──
const DK_KEEP = ['cover', 'open', 'saw', 'dusk', 'look2'];
function duskGo(){ const S = F1_S, him = {x: P.x, y: P.y, dir: P.dir, anim: P.anim, at: P.at, grnd: true}, moon = {...S.moon}, view = [camX, camY, frame, blink], kept = DK_KEEP.map(k => S[k]), life = {lean: FL.lean.slice(), dust: FL.dust}, turned = F1_C.flowers.map(f => [f.seen, f.turn]), doors = F1_C.gates.map(g => [g.k, g.c.y]), buds = F1_C.buds.map(b => [b.open, b.pressed, b.lit]);
  if(!DK.T) duskLight(2, () => {}); const sunset = F1_TERRAIN.tiles, dusk = DK.T.tiles; F1_TERRAIN.tiles = new Map();                          // (the two lots of painted ground change places)
  DK.going = true; try { advance(); } finally { DK.going = false; }
  F1_TERRAIN.tiles = dusk; DK.T.tiles = sunset; F1_TERRAIN.viewAt = DK.T.viewAt = '';
  Object.assign(P, him); Object.assign(S.moon, moon); [camX, camY, frame, blink] = view; DK.cx = camX; DK.cy = camY; DK_KEEP.forEach((k, i) => S[k] = kept[i]); FL.lean.set(life.lean); FL.dust = life.dust; F1_C.flowers.forEach((f, i) => [f.seen, f.turn] = turned[i]);
  F1_C.gates.forEach((g, i) => { if(g.x < L3.X) [g.k, g.c.y] = doors[i]; }); F1_C.buds.forEach((b, i) => { if(b.x < L3.X) [b.open, b.pressed, b.lit] = buds[i]; });          // (what he opened behind him stays open)
  S.fresh = 1; S.three = L3.CARD; }

{ const play = F1.play, start = play.start, tick = play.tick, cam = play.camera, weather = play.drawWeather;
  play.start = function(){ start.call(this); const S = F1_S; S.fresh = 0; S.warm = 0; S.dusk = S.three ? 1 : 0; if(!DK.going && DK.T) terrainFree(DK.T); };
  play.tick = function(){ tick.call(this); const S = F1_S; if(S.three && S.fresh && S.dusk >= 1 && l1Mid() > 13300) S.fresh = 0; if(S.fresh) S.fresh++; if(!S.two && !S.fresh) return; duskReady();
    if(l1Mid() > DK.A || S.fresh) S.dusk = Math.min(1, Math.max(S.dusk + 0.0005, TK.ease((l1Mid() - DK.A) / (DK.B - DK.A)))); };                                                        // (and by itself, slowly, while he stands there)
  play.camera = function(){ if(cam) cam.call(this); const S = F1_S; if(!S.fresh) return; const k = 0.04 + 0.96 * TK.ease(S.fresh / 260); camX = DK.cx += (camX - DK.cx) * k; camY = DK.cy += (camY - DK.cy) * k; };   // from where level 2 left it, to his shoulder
  play.drawWeather = function(){ if(weather) weather.call(this); duskOver(); }; }
