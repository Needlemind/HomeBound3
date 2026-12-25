// ═══ The view: drawing back from the world, and coming home ═══
// Any level can have the view draw back, for as long as it likes, while the game goes on: he can still be played.
//   viewTo(z, o)      draw back until everything in his plane is z of its size (1: as ever; 0.2, a fifth, is the most)
//     o.frames          how long it takes (180); o.wait: frames before it starts (its ground is painted meanwhile)
//     o.x, o.y          a place in the world to hold on to; without it, whatever the ordinary camera is following
//     o.at              where on the screen that place ends up, [across, down] from 0 to 1 ([0.5, 0.7])
//     o.sky             how high the distance looks from, as a camera height (the view's own, if not given)
//   viewHome(frames)  back to the ordinary view (from wherever it's got to)
//   viewReset()       at once (every level starts with it)
//   viewZ()           how big things are now: 1 is ordinary; viewWide() is whether it's drawn back at all
//   viewPoint(x, y)   where a place in the world is on the screen, in either view
// Calling viewTo again while it's back goes on from there, to somewhere else.
//
// It is the real level, all of it that would be seen: nothing is a picture of it. What's far off (drawBackground)
// draws back too, exactly as much as his plane does, or it would seem to grow (Scott: "the willows appear to grow into giants whenever
// we zoom out"). The engine does that, for every level: it shrinks about the height he stands at (VIEW_FOOT), so the hills still come down to his ground, and
// each layer still drifts by its own distance. All a level's background has to do is cover what's asked for, and that's more than the screen:
//   viewBox()         [left, top, right, bottom] of what a background must cover, in its own terms: [0, 0, VW, VH] as ever, and further out all
//                     round (less than 0; more than VW) when it's drawn back. A sky fills it; a strip that comes round again goes on till it's full
//   viewFar(fn)       what fn draws is so far off that it doesn't shrink: the stars
// HOW: while the world is drawn, VW and VH are the size of the wider view, and camX, camY its corner, so whatever
// asks "is it on screen?" (camX + VW) gets the right answer without knowing. In that: drawTerrain, drawWorld, him,
// drawWorldFront, drawLight, drawGlow, water. As ever, in the ordinary view: drawFG (tints, rays: laid over
// the wide view, so after drawLight), and all that's written over it. So a level mustn't keep VW or VH in a constant if it draws the world with it.
// It's drawn onto a sheet, a whole number of dots to a game pixel, and the sheet shrunk to the screen, so there are
// no seams and nothing shimmers.
const VIEW_FOOT = 134;                                      // about how far down the screen he stands
let VIEW = null, viewSheet = null;
const VIEW_MIN = 0.2;
const viewEase = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
function viewReset(){ VIEW = null; }
const viewDone = () => VIEW && VIEW.to.home && frame >= VIEW.t0 + VIEW.dur;
function viewZ(){ if(!VIEW || viewDone()) return 1; const {from, to, t0, dur} = VIEW; return from.z * Math.pow(to.z / from.z, viewEase((frame - t0) / dur)); }
const viewWide = () => viewZ() < 0.9995;
// the ordinary camera's hold on things: what it follows, about the middle and a little below
const viewHold = () => VIEW && VIEW.x !== null ? [VIEW.x, VIEW.y] : [camX + VIEW_W / 2, camY + VIEW_FOOT];
// the corner of the view that has a place (x, y) at (sx, sy) on the screen: never past the level's sides, nor under it
function viewCorner(x, y, sx, sy, z){ const W = VIEW_W / z, H = VIEW_H / z, cx = x - sx / z, cy = y - sy / z;
  return [WW > W ? Math.max(0, Math.min(WW - W, cx)) : (WW - W) / 2, Math.min(cy, Math.max(WH - H, camY > CAM_MAXY ? camY : -1e9))]; }
function viewWhere(){                                       // {z, cx, cy: the wide view's corner, sky}, or null
  const z = viewZ(); if(z >= 0.9995) return null; const {from, to, t0, dur} = VIEW;
  const k = Math.abs(to.z - from.z) > 0.001 ? (z - from.z) / (to.z - from.z) : viewEase((frame - t0) / dur);     // (even in size, so it draws back from one place)
  const [x, y] = viewHold(), s = q => q.s || [x - camX, y - camY], a = s(from), b = s(to), [cx, cy] = viewCorner(x, y, a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, z), sky = q => q.sky ?? cy + VIEW_FOOT / z - VIEW_FOOT;
  return {z, cx, cy, sky: sky(from) + (sky(to) - sky(from)) * k}; }
function viewPoint(x, y){ const w = viewWhere(); return w ? [(x - w.cx) * w.z, (y - w.cy) * w.z] : [x - camX, y - camY]; }
function viewTo(z, o = {}){
  viewPaper(1640, 1030); const now = viewWhere(), x = o.x ?? null, y = o.y ?? null, at = o.at || [0.5, 0.7];
  const from = now ? {z: now.z, sky: now.sky, s: viewPoint(...(x === null ? [camX + VIEW_W / 2, camY + VIEW_FOOT] : [x, y]))} : {z: 1};
  VIEW = {x, y, from, to: {z: Math.max(VIEW_MIN, Math.min(1, z)), s: [at[0] * VIEW_W, at[1] * VIEW_H], sky: o.sky}, t0: frame + (o.wait || 0), dur: Math.max(1, o.frames ?? 180)}; }
function viewHome(frames = 150){ const now = viewWhere(); if(!now){ VIEW = null; return; }
  VIEW = {...VIEW, from: {z: now.z, sky: now.sky, s: viewPoint(...viewHold())}, to: {z: 1, home: true}, t0: frame, dur: Math.max(1, frames)}; }

// ── drawing it (engine/core.js draw) ──
let viewBack = null;                                        // (while the background's being drawn, drawn back: what it must cover)
const viewBox = () => viewBack || [0, 0, VW, VH];
function viewBackground(B, w){ const {z} = w, x = VW / z / 2 - VW / 2, y = VIEW_FOOT / z - VIEW_FOOT, main = ctx;
  main.save(); main.fillStyle = '#000'; main.fillRect(0, 0, VW, VH); main.translate(VW / 2, VIEW_FOOT); main.scale(z, z); main.translate(-VW / 2, -VIEW_FOOT); main.imageSmoothingEnabled = true; viewBack = [Math.floor(-x) - 1, Math.floor(-y) - 1, Math.ceil(VW + x) + 1, Math.ceil(VH / z - y) + 1];
  try { B.drawBackground(w.cx + x, w.sky); } finally { viewBack = null; main.restore(); } }
function viewFar(fn){ if(!viewBack) return fn(); const was = viewBack, z = viewZ(), smooth = ctx.imageSmoothingEnabled; viewBack = null; ctx.save(); ctx.translate(VW / 2, VIEW_FOOT); ctx.scale(1 / z, 1 / z); ctx.translate(-VW / 2, -VIEW_FOOT); try { fn(); } finally { ctx.restore(); ctx.imageSmoothingEnabled = smooth; viewBack = was; } }
// the ground it will need, painted a few milliseconds a frame before it's wanted
function viewWarm(){ if(!VIEW || VIEW.to.home || !CUR.terrain.tiled) return; const z = VIEW.to.z, [x, y] = viewHold(), [sx, sy] = VIEW.to.s;
  terrainWarm(CUR.terrain, ...viewCorner(x, y, sx, sy, z), VIEW_W / z, VIEW_H / z, 4); }
// how many tiles are worth keeping: enough for the widest it's been or will be, and some to spare
function viewKeep(size){ if(!VIEW || viewDone()) return TILE_KEEP; const z = Math.min(VIEW.from.z, VIEW.to.z); return TILE_KEEP + Math.ceil(1.3 * (VIEW_W / z / size + 3) * (VIEW_H / z / size + 3)); }
function viewPaper(w, h){ if(!viewSheet) viewSheet = document.createElement('canvas'); if(viewSheet.width < w) viewSheet.width = w; if(viewSheet.height < h) viewSheet.height = h; }     // (only ever grows; big enough for any view from the start, so it isn't remade on the way)
let viewNow = null;                                         // (while one is being drawn)
function viewBegin(){                                       // the background's on the screen: lay it on the sheet, and be the wide view
  const w = viewWhere(); if(!w) return;
  const S = Math.max(1, Math.ceil(w.z * SCALE - 0.2)), W = VIEW_W / w.z, H = VIEW_H / w.z, need = [Math.ceil(W * S) + 2 * S, Math.ceil(H * S) + 2 * S];
  viewPaper(...need);
  const cx = Math.floor(w.cx), cy = Math.floor(w.cy);
  viewNow = {S, W, H, cx, cy, ox: (w.cx - cx) * S, oy: (w.cy - cy) * S, main: ctx, cam: [camX, camY]};
  ctx = viewSheet.getContext('2d'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.imageSmoothingEnabled = true;
  ctx.drawImage(c, viewNow.ox, viewNow.oy, W * S, H * S); ctx.setTransform(S, 0, 0, S, 0, 0); ctx.imageSmoothingEnabled = false;
  VW = Math.ceil(W) + 1; VH = Math.ceil(H) + 1; camX = cx; camY = cy; }
function viewEnd(){ const v = viewNow; if(!v) return; VW = VIEW_W; VH = VIEW_H; [camX, camY] = v.cam; viewNow = null; ctx.restore(); ctx = v.main;
  ctx.imageSmoothingEnabled = true; ctx.drawImage(viewSheet, v.ox, v.oy, v.W * v.S, v.H * v.S, 0, 0, VIEW_W, VIEW_H); ctx.imageSmoothingEnabled = false; }
