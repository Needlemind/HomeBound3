// ═══ Terrain in tiles ═══
// A level's terrain was one canvas the size of the level, painted whole when it loaded. A big level breaks that: HB2's
// Wreck took 23MB, and a level the size of its Lost City (14400×4480) would need 245MB, past the 16.7 million pixels
// an iPhone allows a canvas. So a level can paint its terrain a tile at a time instead:
//   build(){ this.terrain = tiledTerrain(L, paint); }
//   paint(T, x0, y0, x1, y1)   paints the tile from (x0, y0) to (x1, y1), world coordinates, into T: a Pix that takes
//                              world coordinates (T.set(x, y, col), T.get(x, y)) and keeps what falls in the tile
// A tile must come out the same whichever tiles were painted before it: paint from the place, never from a running
// random sequence (hash2(x, y), not rng()), and only what lies in the tile (loop over the rectangle, not the level).
// Tiles are painted when they come into view; the ring just outside the view is painted ahead, one tile a frame, so
// walking into new ground costs no more than any other frame. Tiles far from the camera are let go (TILE_KEEP at
// most), and all of a level's tiles when another level loads. What's on screen is laid together on one screen-sized
// canvas and drawn as the whole-level canvas was, so a blurred layer (engine/depth.js) shows no seams.
// A level whose terrain is a plain canvas is drawn as ever.
const TILE = 256, TILE_KEEP = 40;            // a tile's side; the most tiles kept (40 × 256KB = 10MB)

class PixTile extends Pix {                  // a Pix for one tile, addressed in world coordinates
  constructor(x0, y0, w, h){ super(w, h); this.x0 = x0; this.y0 = y0; }
  set(x, y, c){ super.set(Math.round(x) - this.x0, Math.round(y) - this.y0, c); }
  get(x, y){ return super.get(x - this.x0, y - this.y0); }
}

function tiledTerrain(L, paint, size = TILE){
  return {tiled: true, w: L.w, h: L.h, size, paint, tiles: new Map(), view: null, viewAt: '', painted: 0};
}
function terrainTile(TT, i, j){              // tile (i, j), painted if it isn't yet
  const k = i + ',' + j; let t = TT.tiles.get(k);
  if(!t){ const s = TT.size, x0 = i * s, y0 = j * s, w = Math.min(s, TT.w - x0), h = Math.min(s, TT.h - y0);
    const T = new PixTile(x0, y0, w, h); TT.paint(T, x0, y0, x0 + w, y0 + h);
    t = {cv: T.done(), x0, y0, used: 0}; TT.tiles.set(k, t); TT.painted++; TT.fresh = true; }
  t.used = frame; return t;
}
function terrainFree(TT){ if(TT && TT.tiled){ TT.tiles.clear(); TT.view = null; TT.viewAt = ''; } }
// the tiles a rectangle of the level covers
function terrainSpan(TT, x, y, w, h){
  const s = TT.size;
  return [Math.max(0, Math.floor(x / s)), Math.max(0, Math.floor(y / s)),
          Math.min(Math.ceil(TT.w / s) - 1, Math.floor((x + w - 1) / s)), Math.min(Math.ceil(TT.h / s) - 1, Math.floor((y + h - 1) / s))];
}
// draw the terrain as core.js drew the whole-level canvas: (cx, cy) the camera, vh the rows of the level on screen
function drawTerrainTiles(TT, cx, cy, vh){
  if(viewNow){                                            // (a drawn-back view, engine/view.js: whole dots, so straight onto its sheet)
    const [i0, j0, i1, j1] = terrainSpan(TT, cx, cy, VW, vh);
    for(let j = j0; j <= j1; j++) for(let i = i0; i <= i1; i++){ const t = terrainTile(TT, i, j); ctx.drawImage(t.cv, t.x0 - cx, t.y0 - cy); }
    terrainAhead(TT, cx, cy); return; }
  if(!TT.view) TT.view = document.createElement('canvas');
  if(TT.view.width !== VW || TT.view.height !== VH){ TT.view.width = VW; TT.view.height = VH; TT.viewAt = ''; }
  const key = cx + ',' + cy + ',' + vh;
  const [i0, j0, i1, j1] = terrainSpan(TT, cx, cy, VW, vh);
  TT.fresh = false;
  for(let j = j0; j <= j1; j++) for(let i = i0; i <= i1; i++) terrainTile(TT, i, j);
  if(key !== TT.viewAt || TT.fresh){                     // (the same view as last frame: laid together already)
    const g = TT.view.getContext('2d'); g.clearRect(0, 0, VW, VH);
    for(let j = j0; j <= j1; j++) for(let i = i0; i <= i1; i++){ const t = TT.tiles.get(i + ',' + j);
      g.drawImage(t.cv, t.x0 - cx, t.y0 - cy); }
    TT.viewAt = key; }
  ctx.drawImage(TT.view, 0, 0, VW, vh, 0, 0, VW, vh);
  terrainAhead(TT, cx, cy);
}
// one tile a frame from the ring around the view, nearest the camera first; then let far tiles go
function terrainAhead(TT, cx, cy, keep = viewKeep(TT.size)){
  const s = TT.size, [i0, j0, i1, j1] = terrainSpan(TT, cx - s, cy - s, VW + 2 * s, VH + 2 * s);
  let best = null, bd = Infinity;
  for(let j = j0; j <= j1; j++) for(let i = i0; i <= i1; i++){ if(TT.tiles.has(i + ',' + j)) continue;
    const d = Math.abs((i + 0.5) * s - (cx + VW / 2)) + Math.abs((j + 0.5) * s - (cy + VH / 2)); if(d < bd){ bd = d; best = [i, j]; } }
  if(best) terrainTile(TT, best[0], best[1]);
  if(TT.tiles.size > keep){
    const old = [...TT.tiles.entries()].filter(([, t]) => !(t.x0 + s > cx - s && t.x0 < cx + VW + s && t.y0 + s > cy - s && t.y0 < cy + VH + s))
      .sort((a, b) => a[1].used - b[1].used);
    for(const [k] of old){ if(TT.tiles.size <= keep) break; TT.tiles.delete(k); } }
}
// paint what a place will need, for up to so many milliseconds (the view's about to draw back over it)
function terrainWarm(TT, x, y, w, h, ms){ const [i0, j0, i1, j1] = terrainSpan(TT, x, y, w, h), end = performance.now() + ms;
  for(let j = j0; j <= j1; j++) for(let i = i0; i <= i1; i++){ if(TT.tiles.has(i + ',' + j)) continue; terrainTile(TT, i, j); if(performance.now() > end) return; } }
