// ═══ The Playground ═══
// Bible Rule #5: every new element of HOMEBOUND 3 is tried here first, before any level uses it. For now it holds what
// the engine already does, one stretch each, left to right (after the Lookbook): open ground, ledges to jump and drop through, a low
// crawlway, a hiding place, a pool to wade into, a view, and the way on. Its look is a placeholder until the Visual
// Dictionary exists.

// The Lookbook comes first (game/lookbook*.js, the Visual Dictionary's spots, newest first, so the latest is the
// first thing found); this run follows it, PG_O pixels in. The Lookbook widens the level by PG_O.
const PG_O = 19660;
const PG = newLevel(1800, 400, {x: PG_O + 1760, y: 300});
LEVEL = PG;                                   // (the builders below add to LEVEL)

// 1 GROUND: where the Kestrel came down
solid(PG_O + 0, 300, 420, 100);
// 2 LEDGES: jump up them; Down drops through a ledge
plat(PG_O + 150, 262, 50); plat(PG_O + 230, 230, 50); plat(PG_O + 310, 198, 60);
// 3 CRAWL: a low roof, 20px over the ground; standing he won't fit (22px), crouched he will (19px)
solid(PG_O + 420, 300, 260, 100);
solid(PG_O + 470, 230, 160, 50);                 // the roof: its underside at 280
// 4 HIDE: a hollow to crouch inside
solid(PG_O + 680, 300, 120, 100);
PG.hides = [{x: PG_O + 720, y: 278, w: 30, h: 22}];
solid(PG_O + 700, 270, 10, 30); solid(PG_O + 760, 270, 10, 30);   // the hollow's lips
// 5 POOL: water deep enough to wade and sink into, with steps out
solid(PG_O + 800, 360, 400, 40);
solid(PG_O + 800, 330, 40, 30); solid(PG_O + 960, 345, 80, 15); solid(PG_O + 1160, 330, 40, 30);
PG.water = 315; PG.waterX = [PG_O + 800, PG_O + 1200]; PG.lights = []; PG.waterBubbles = true;
// 6 VIEW and the way on
solid(PG_O + 1200, 300, 600, 100);
solid(PG_O + 1420, 272, 120, 28);

PG.colliders = [...PG.solids, ...PG.plats];
PG.spawn = {x: 40, y: 270};                   // at the Lookbook's start
const PG_SIGNS = [[20, 'GROUND'], [150, 'LEDGES'], [470, 'CRAWL'], [690, 'HIDE'], [820, 'POOL'], [1300, 'VIEW'], [1700, 'THE WAY ON']].map(([x, t]) => [PG_O + x, t]);
// a view with no words: HB3 puts no story text on screen (NOTES.md). The camera drifts out and the music ducks
const PG_VISTAS = [{x: PG_O + 1340, y: 300, face: 1, look: [80, -30], lines: []}];

// ── painting it (placeholder colours) ──
const PG_ROCK = ['#0a1220', '#14223a', '#203456', '#2e4c74', '#4a6e9a'];
const PG_SKY = ['#02040c', '#060c20', '#0c1834', '#16264c', '#223866'];
// the terrain, painted for any rectangle of the level (x0, y0 to x1, y1): what's painted at a place depends on the place
// alone (hash2, not a running rng), so it comes out the same painted whole or a tile at a time (engine/terrain.js)
const PG_NOISE = noise2(5, 64);
function pgPaint(T, x0, y0, x1, y1){
  const N = PG_NOISE;
  for(const s of PG.solids){
    const ax = Math.max(s.x, x0), bx = Math.min(s.x + s.w, x1), ay = Math.max(s.y, y0), by = Math.min(s.y + s.h, y1);
    for(let y = ay; y < by; y++) for(let x = ax; x < bx; x++)
      T.set(x, y, ramp(PG_ROCK, 0.85 - (y - s.y) / 40 + N(x * 0.05, y * 0.05) * 0.25, x, y));
    if(s.y >= y0 && s.y < y1) for(let x = ax; x < bx; x++) T.set(x, s.y, '#cfe4ff');                    // a frosted edge
    if(s.y - 1 >= y0 && s.y - 1 < y1) for(let x = ax; x < bx; x++) if(hash2(x, s.y) < 0.25) T.set(x, s.y - 1, '#8aa8d0');
  }
  for(const p of PG.plats){ const ax = Math.max(p.x, x0), bx = Math.min(p.x + p.w, x1);
    for(let x = ax; x < bx; x++){
      if(p.y >= y0 && p.y < y1) T.set(x, p.y, '#e0f0ff');
      if(p.y + 1 >= y0 && p.y + 1 < y1) T.set(x, p.y + 1, '#4a6e9a');
      if(p.y + 2 >= y0 && p.y + 2 < y1) T.set(x, p.y + 2, x & 1 ? '#14223a' : '#203456'); } }
}
function pgTerrain(L){ const T = new Pix(L.w, L.h); pgPaint(T, 0, 0, L.w, L.h); return T.done(); }   // (whole: one canvas)
// the sky: painted once, a screen wide and as tall as the camera's slow climb needs, then copied each frame
// (painted fresh every frame it cost 94% of the Playground's frame: 16,000 strips)
let PG_SKYCV = null;
function pgSky(){
  if(PG_SKYCV) return PG_SKYCV;
  const h = VH + Math.ceil((PG.h - VH) * 0.3) + 1, cv = document.createElement('canvas'); cv.width = VW; cv.height = h;
  const g = cv.getContext('2d');
  for(let r = 0; r < h; r++) for(let x = 0; x < VW; x += 4){ g.fillStyle = ramp(PG_SKY, r / 240, x >> 2, r); g.fillRect(x, r, 4, 1); }
  return PG_SKYCV = cv;
}
function pgBackground(cx, cy){
  const [l, t, r, b] = viewBox(), sky = pgSky(), y = -Math.round(cy * 0.3); if(y > t){ ctx.fillStyle = ramp(PG_SKY, 0, 0, 0); ctx.fillRect(l, t, r - l, y - t + 1); } if(y + sky.height < b) { ctx.fillStyle = ramp(PG_SKY, sky.height / 240, 0, 0); ctx.fillRect(l, y + sky.height - 1, r - l, b - y - sky.height + 1); }
  for(let x = Math.floor(l / VW) * VW; x < r; x += VW) ctx.drawImage(sky, x, y);
  viewFar(() => { for(let i = 0; i < 40; i++){ const sx = ((i * 97 - cx * 0.1) % VW + VW) % VW, sy = (i * 53) % 120;   // far stars
    ctx.fillStyle = (frame + i * 13) % 90 < 4 ? '#ffffff' : '#6a80b0'; ctx.fillRect(sx | 0, sy, 1, 1); } });
}

PG.play = {
  drawBackground: (cx, cy) => pgBackground(cx, cy),
  drawWorld(){
    for(const [x, t] of PG_SIGNS) px(t, x, 210, '#8aa8d0');
    for(const H of PG.hides){ ctx.fillStyle = 'rgba(10,20,40,0.6)'; ctx.fillRect(H.x, H.y, H.w, H.h); }
  },
  drawHUD(){ if(isHidden()) pxc('HIDDEN', 8, '#8aa8d0'); },
  // V: the music's other version (orchestral or synth-led), from the same place in the same section
  key(e){ if(e.repeat) return;
    const sketch = {KeyI: 'immortal', KeyL: 'planet', KeyN: 'darkness'}[e.code];   // I: Immortal's pull; L: the planet's theme (act 1); N: the darkness; again: back
    if(sketch){ const to = SND.want === sketch ? (LEVELS[lv].song || 'playground') : sketch; SND.want = to;
      if(MUSIC.context) MUSIC.play(to, {at: 'bar', fade: 1.5}); showToast(to === sketch ? sketch.toUpperCase() : 'BACK', 90); return; }
    if(SND.want === 'immortal' && (e.code === 'BracketLeft' || e.code === 'BracketRight')){   // [ and ]: the drift down or up
      const q = MUSIC.driftTarget * 4, k = Math.max(0, Math.min(1, e.code === 'BracketRight' ? (Math.floor(q + 1e-6) + 1) / 4 : (Math.ceil(q - 1e-6) - 1) / 4)); MUSIC.drift(k, 1.5);   // (in quarters)
      showToast('DRIFT ' + Math.round(k * 100) + '%', 90); return; }
    const mv = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'].indexOf(e.code);   // 1 to 5: its movements, from the next bar
    if(SND.want === 'immortal' && mv >= 0){ const n = ['lure', 'rush', 'turn', 'collapse', 'after'][mv]; MUSIC.section(n, {at: 'bar', fade: 1}); showToast(n.toUpperCase(), 90); return; }
    if(e.code !== 'KeyV') return;
    const to = SND.want === 'playgroundSynth' ? 'playground' : 'playgroundSynth'; LEVELS[lv].song = to;
    SND.want = to; if(MUSIC.context) MUSIC.play(to, {at: 'bar', section: MUSIC.state.sec, fade: 1});
    showToast(to === 'playground' ? 'ORCHESTRA' : 'SYNTHS', 90); },
};
