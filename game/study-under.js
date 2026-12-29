// ═══ Study: WHAT'S UNDER IT (level 7's second room, LEVEL_07.md) ═══
// Scott, 2026-12-28: "Now let's find a sneakily deceptive way to make use of it", and "Yes, build What's Under It and drop The Drop". It comes straight after The Step (finish that, and
// he's here), and looks like it on purpose. Its name gives it away, so on the screen it's THE SECOND ROOM
//   IT SEEMS   The Step again: a ball, a bank, a high ledge. But the biggest ball there can be leaves him short
//   IT IS      a door of roots, under the ledge, and no eye-plant to be seen. It's under the snow, well up the bank: the ball's not a step, it's a shovel. Roll it over the plant, and it comes up;
//              he ducks by it, Moon presses it, and the way on's through the rock
//   IT'S FAIR  the ball's left bare ground behind it from the first push, and a door has always meant an eye-plant. The snow's humped over it, with the tips of its leaves out; and he starts above it,
//              so as he walks down past it, Moon ducks and leans to it. Moon doesn't cheer the ball here, however big it is
//   THEN      Scott, 2026-12-29: "making the rolling snowball more of an Indiana jones style threat? That could be fun". The plant's pressed, the view goes to the door and back; and the great ball he's made, up above him,
//              shakes, and comes down after him. It's a run to the door, and it bursts on the rock behind him. Caught, he's bowled over, and it goes by: nothing's lost
// NO TRAPS   once it's been uncovered it stays up, if the snow comes back or not (it ducks while the ball goes over). Once open, the door stays open
const UN = newLevel(960, 400, {x: 800, y: 293});
const UN_X = {WALL: ST_X.WALL, LEDGE: 172, ROOF: 253, FLOOR: 293, END: 650, FIR: 56, PLANT: 172};
const unTop = x => x < UN_X.WALL ? stY(x) : x < UN_X.END ? UN_X.LEDGE : UN_X.FLOOR;          // the ground, seen from the sky
Object.assign(UN, {spawn: {x: 92, y: stY(97) - 24}, lights: [], pace: {...F1.pace}, dust: '#e6f0fa', art: {bud: (b, q) => FP.bud({...b, x: b.x + unJig()}, q)}});
UN.solids.push(...STP.solids.filter(s => s.x < UN_X.WALL), {x: UN_X.WALL, y: UN_X.LEDGE, w: UN_X.END - UN_X.WALL, h: UN_X.ROOF - UN_X.LEDGE, t: 'g'}, {x: UN_X.WALL, y: UN_X.FLOOR, w: UN.w - UN_X.WALL, h: 400 - UN_X.FLOOR, t: 'g'});
UN.colliders = [...UN.solids];
const UN_B = {x: UN_X.PLANT, g: stY(UN_X.PLANT), gate: 0, up: 0, rise: 0, look: 0, steep: 8, fuse: 45}, UN_C = {...ST_C, buds: [UN_B], gates: [{x: UN_X.WALL + 1, y: UN_X.ROOF, h: UN_X.FLOOR - UN_X.ROOF}], moonDoes: {}}, UNK = fieldKit(UN, UN_C);
const UNB = snowKit(UN, {ground: x => Math.min(300, x >= UN_X.WALL ? UN_X.FLOOR : stY(x)), from: 13, wall: UN_X.WALL, at: 402, size: 16, enough: 999, onSmash(){ UN_S.jolt = 30; UN_S.heap = 1; }});
const UN_S = {idle: 0, lead: 0, bare: false, show: 0, up: 0, rv: 0, jolt: 0, heap: 0};
// uncovered, it shakes the snow off; and then, every so often till it's pressed, it gives a wriggle, to be seen (Scott, 2026-12-29: "a little animated jiggle, to catch the unsuspecting players' eye")
const unJig = () => { const t = UN_S.up; if(!t || UN_B.pressed) return 0; const u = t < 60 ? t : (t - 60) % 110, k = t < 60 ? 1 - u / 60 : u < 34 ? Math.sin(u / 34 * Math.PI) * 0.7 : 0; return Math.round(Math.sin(u * 0.75) * 3.4 * k); };
function unTick(){ const S = UNB.S, clear = Math.abs(S.x - UN_B.x) > UNB.half() + 4;
  if(!UN_S.bare && clear && UNB.snow(UN_B.x) < 0.5){ UN_S.bare = true; burst(UN_B.x, UN_B.g - 4, '#f2f8ff', 14); SND.sfx('crumb1'); }
  UN_B.up += ((UN_S.bare && Math.abs(S.x - UN_B.x) > 4 ? 1 : 0) - UN_B.up) * 0.14;
  if(UN_S.bare){ UN_S.up++; if(!UN_B.pressed && (UN_S.up < 40 ? UN_S.up % 5 === 0 : (UN_S.up - 60) % 110 === 6)) burst(UN_B.x, UN_B.g - 24, '#f2f8ff', 3); }
  { const sit = UN_B.pressed || UN_B.up < 0.8 || UNK.S.moon.mode === 'press'; if(sit){ UN_B.rise *= 0.85; UN_S.rv = 0; } else { UN_S.rv = (UN_S.rv + (27 - UN_B.rise) * 0.05) * 0.86; UN_B.rise = Math.max(0, Math.min(34, UN_B.rise + UN_S.rv)); } } UN_B.look = Math.max(-1, Math.min(1, (l1Mid() - UN_B.x) / 20)); UN_B.blink = frame % 170 < 7;          // up on its stalk, over his head, to look at him; down, to be pressed
  const by = !UN_S.bare && P.grnd && Math.abs(l1Mid() - UN_B.x) < 60; UNK.S.meek = (UNK.S.meek || 0) + ((by ? 1 : 0) - (UNK.S.meek || 0)) * 0.1; UNK.S.hint = by ? UN_B.x : 0;
  if(UN_B.pressed && UN_S.show < 400) UN_S.show++; if(UN_S.jolt > 0) UN_S.jolt--;
  // the ball: still, while the view's away; then it shakes, and it's off. (Only if it's up there: if he's let it by, it's down at the bottom, and there's no chase)
  if(UN_B.pressed && !S.loose && !S.gone){ if(S.x > UN_X.WALL - 130) S.pin = false; else if(UN_S.show < UN_GO){ S.pin = true; if(UN_S.show > UN_GO - 45){ if(UN_S.show % 6 === 0){ burst(S.x + UNB.half() * 0.7, stY(S.x) - 3, '#e6f0fa', 4); SND.hit('crumble', 0.5); } } } else { UNB.chase(); SND.hit('stoneRoll', 1); } }
  UNK.S.cower += ((S.loose ? 0.35 : 0) - UNK.S.cower) * 0.12; }
const UN_GO = 178, unShake = () => UN_B.pressed && UN_S.show > UN_GO - 45 && UN_S.show < UN_GO && !UNB.S.gone ? (frame >> 1 & 1) : 0;
// the hint arrow, if he's stood about: get behind the ball; on up the bank with it; the plant; the door
UN.guide = () => { const S = UNB.S; if(UN_S.idle < 900 || l1Mid() > UN_X.WALL) return null; if(UN_B.pressed) return {x: UN_X.WALL + 4, y: UN_X.ROOF - 6}; if(UN_S.bare) return {x: UN_B.x, y: UN_B.g - 26};
  return l1Mid() < S.x ? {x: S.x + UNB.half() + 8, y: stY(S.x) - Math.max(28, S.d + 8)} : {x: S.x - 60, y: stY(S.x - 60) - 12}; };
UN.play = {
  start(){ Object.assign(F1_S, {three: 0, two: 0, lake: 0, epic: 0, turn: 0, six: 0, five: 0}); UNK.reset(); UNK.S.meek = 0; UNK.S.hint = 0; UNB.reset(); UN_B.up = UN_B.rise = 0; Object.assign(UN_S, {idle: 0, lead: 0, bare: false, show: 0, up: 0, rv: 0, jolt: 0, heap: 0}); },
  tick(){ UNB.tick(); unTick(); UNK.tick(); UN_S.idle = Object.values(K).some(Boolean) ? 0 : UN_S.idle + 1; },
  // as in The Step; and when Moon's pressed the plant, a look at the door as it opens
  camX(){ if(UN_S.show > 8 && UN_S.show < 130 && l1Mid() < UN_X.WALL - 60) return UN_X.WALL - VW * 0.6; const m = l1Mid(), l = m < 300 ? 62 : m < UN_X.WALL ? 62 - Math.min(1, (m - 300) / 60) * 40 : 30; UN_S.lead += ((UNB.S.loose && m < UN_X.WALL ? 20 : l) - UN_S.lead) * 0.06; return m - VW / 2 + UN_S.lead; },
  camY: () => UN_S.show > 8 && UN_S.show < 130 && l1Mid() < UN_X.WALL - 60 ? 150 : P.y - VH * 0.68 + (UN_S.jolt ? Math.sin(UN_S.jolt * 1.3) * UN_S.jolt / 6 : 0),
  drawBackground: () => stFar(),
  drawWorld(){ unLoose(); if(!UN_S.bare) unTips(); unRoots(() => UNK.draw()); UNB.S.x += unShake(); UNB.draw(); UNB.S.x -= unShake(); if(UN_S.heap) unHeap(); },
  drawWorldFront(){ UNK.drawFront(); unHump(); stSnow(unTop, UNB, UN.w); },
};
UN.lit = STP.lit; UN.musicNow = STP.musicNow;

// ── drawing it, plain ──
// the rock, with the passage through it: dark, its roof uneven
function unPaint(T, x0, y0, x1, y1){ stPaint(T, x0, y0, x1, y1, unTop); for(let x = Math.max(x0, UN_X.WALL); x < Math.min(x1, UN_X.END); x++){ const roof = UN_X.ROOF + Math.round(1.5 + Math.sin(x / 7) * 1.4 + Math.sin(x / 3.1) * 0.9);
    for(let y = Math.max(y0, roof); y < Math.min(y1, UN_X.FLOOR); y++) { const deep = x - UN_X.WALL + Math.sin(y / 5) * 4 + (y - UN_X.ROOF) * -0.3, C = deep < 14 ? ['#7f93ad', '#8fa2ba'] : deep < 28 ? ['#53667f', '#5f738c'] : deep < 46 ? ['#33435b', '#3d4e67'] : ['#1c273a', '#27344b']; T.set(x, y, C[stBand(x, y * 1.6, 2) > 0.7 ? 1 : 0]); }          // (daylight, a little way in: the roots show against it)
    for(let y = Math.max(y0, UN_X.FLOOR); y < Math.min(y1, UN_X.FLOOR + 2); y++) T.set(x, y, ST_ROCK[1]); } }
function unLoose(){ const f = stFir(), g = stY(UN_X.FIR); ctx.fillStyle = 'rgba(40,62,94,0.25)'; ctx.fillRect(UN_X.FIR - 24, g + 1, 52, 2); ctx.drawImage(f, UN_X.FIR - 45, g - 119);
  for(let y = UN_X.LEDGE + 3; y < UN_X.ROOF; y++){ const w = stEdge(y); if(w > 0){ ctx.fillStyle = ST_ROCK[2]; ctx.fillRect(UN_X.WALL - w, y, w + 3, 1); ctx.fillStyle = ST_ROCK[(y >> 2) % 5 ? 1 : 0]; ctx.fillRect(UN_X.WALL - w, y, 1, 1); } } }
// the roots' wood, dark against the pale of the passage
function unRoots(draw){ const own = COL.wood.slice(); ['#2a1a10', '#4a2f1e', '#6b4629'].forEach((v, i) => { COL.wood[i] = v; }); try { draw(); } finally { own.forEach((v, i) => { COL.wood[i] = v; }); } }
// where it's buried: a hump in the snow, and two leaf-tips
function unTips(){ const x = UN_B.x, g = UN_B.g - 5; ctx.fillStyle = PL_LEAF[0][2]; ctx.fillRect(x - 3, g - 2, 1, 2); ctx.fillRect(x - 4, g - 3, 1, 1); ctx.fillRect(x + 3, g - 1, 1, 2); ctx.fillStyle = PL_LEAF[0][1]; ctx.fillRect(x + 4, g - 2, 1, 1); }
function unHump(){ if(UN_S.bare || UNB.snow(UN_B.x) < 0.9) return; for(let i = -9; i <= 9; i++){ const x = UN_B.x + i, g = stY(x), h = Math.round(4 * Math.cos(i / 9 * Math.PI / 2)); if(h < 1) continue; ctx.fillStyle = ST_WHITE[3]; ctx.fillRect(x, g - 2 - h, 1, 1); ctx.fillStyle = ST_WHITE[i > 3 ? 1 : 2]; ctx.fillRect(x, g - 1 - h, 1, h + 1); } }
// what's left of the ball, at the foot of the rock
function unHeap(){ for(let i = -26; i <= 12; i++){ const x = UN_X.WALL - 4 + i, g = Math.min(300, x >= UN_X.WALL ? UN_X.FLOOR : stY(x)), h = Math.round(9 * Math.cos(i / (i < 0 ? 27 : 13) * Math.PI / 2) + Math.sin(i * 1.7) * 1.2); if(h < 1) continue; ctx.fillStyle = ST_WHITE[3]; ctx.fillRect(x, g - h, 1, 1); ctx.fillStyle = ST_WHITE[2]; ctx.fillRect(x, g - h + 1, 1, h); if(i > 2){ ctx.fillStyle = ST_WHITE[1]; ctx.fillRect(x, g - h + 2, 1, h - 2); } } }
const UN_LEVEL = {L: UN, num: 7, name: 'THE SECOND ROOM', hint: '', song: 'rocks', light: LAKE, from: {...UN.spawn}, build(){ this.terrain = tiledTerrain(UN, unPaint, 64); }};
// the rooms of level 7 so far, in order: finish one, and the next begins. They're only in the list of levels while they're being played
const SEVEN = [ST_LEVEL, UN_LEVEL];          // (and The Squeeze, study-squeeze.js; and The Gully, study-gully.js)
function sevenGo(n){ sevenGone(); LEVELS.push(...SEVEN); testRun = true; beginLevel(LEVELS.indexOf(SEVEN[n])); }
function sevenGone(){ for(const q of SEVEN){ const i = LEVELS.indexOf(q); if(i >= 0) LEVELS.splice(i, 1); } }
const stepGo = () => sevenGo(0), underGo = () => sevenGo(1);
