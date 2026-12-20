// ═══ The Playground ═══
// Bible Rule #5: every new element of HOMEBOUND 3 is tried here first, before any level uses it. For now it holds what
// the engine already does, one stretch each, left to right: open ground, ledges to jump and drop through, a low
// crawlway, a hiding place, a pool to wade into, a view, and the way on. Its look is a placeholder until the Visual
// Dictionary exists.

const PG = newLevel(1800, 400, {x: 1760, y: 300});
LEVEL = PG;                                   // (the builders below add to LEVEL)

// 1 GROUND: where the Kestrel came down
solid(0, 300, 420, 100);
// 2 LEDGES: jump up them; Down drops through a ledge
plat(150, 262, 50); plat(230, 230, 50); plat(310, 198, 60);
// 3 CRAWL: a low roof, 20px over the ground; standing he won't fit (22px), crouched he will (19px)
solid(420, 300, 260, 100);
solid(470, 230, 160, 50);                     // the roof: its underside at 280
// 4 HIDE: a hollow to crouch inside
solid(680, 300, 120, 100);
PG.hides = [{x: 720, y: 278, w: 30, h: 22}];
solid(700, 270, 10, 30); solid(760, 270, 10, 30);   // the hollow's lips
// 5 POOL: water deep enough to wade and sink into, with steps out
solid(800, 360, 400, 40);
solid(800, 330, 40, 30); solid(960, 345, 80, 15); solid(1160, 330, 40, 30);
PG.water = 315; PG.waterX = [800, 1200]; PG.lights = []; PG.waterBubbles = true;
// 6 VIEW and the way on
solid(1200, 300, 600, 100);
solid(1420, 272, 120, 28);

PG.colliders = [...PG.solids, ...PG.plats];
PG.spawn = {x: 40, y: 270};
const PG_SIGNS = [[20, 'GROUND'], [150, 'LEDGES'], [470, 'CRAWL'], [690, 'HIDE'], [820, 'POOL'], [1300, 'VIEW'], [1700, 'THE WAY ON']];
// a view with no words: HB3 puts no story text on screen (NOTES.md). The camera drifts out and the music ducks
const PG_VISTAS = [{x: 1340, y: 300, face: 1, look: [80, -30], lines: []}];

// ── painting it (placeholder colours) ──
const PG_ROCK = ['#0a1220', '#14223a', '#203456', '#2e4c74', '#4a6e9a'];
const PG_SKY = ['#02040c', '#060c20', '#0c1834', '#16264c', '#223866'];
function pgTerrain(L){
  const T = new Pix(L.w, L.h), R = rng(3), N = noise2(5, 64);
  for(const s of L.solids){
    for(let y = s.y; y < s.y + s.h; y++) for(let x = s.x; x < s.x + s.w; x++)
      T.set(x, y, ramp(PG_ROCK, 0.85 - (y - s.y) / 40 + N(x * 0.05, y * 0.05) * 0.25, x, y));
    for(let x = s.x; x < s.x + s.w; x++){ T.set(x, s.y, '#cfe4ff'); if(R() < 0.25) T.set(x, s.y - 1, '#8aa8d0'); }   // a frosted edge
  }
  for(const p of L.plats) for(let x = p.x; x < p.x + p.w; x++){
    T.set(x, p.y, '#e0f0ff'); T.set(x, p.y + 1, '#4a6e9a'); T.set(x, p.y + 2, x & 1 ? '#14223a' : '#203456'); }
  return T.done();
}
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
  ctx.drawImage(pgSky(), 0, -Math.round(cy * 0.3));
  for(let i = 0; i < 40; i++){ const sx = ((i * 97 - cx * 0.1) % VW + VW) % VW, sy = (i * 53) % 120;   // far stars
    ctx.fillStyle = (frame + i * 13) % 90 < 4 ? '#ffffff' : '#6a80b0'; ctx.fillRect(sx | 0, sy, 1, 1); }
}

PG.play = {
  drawBackground: (cx, cy) => pgBackground(cx, cy),
  drawWorld(){
    for(const [x, t] of PG_SIGNS) px(t, x, 210, '#8aa8d0');
    for(const H of PG.hides){ ctx.fillStyle = 'rgba(10,20,40,0.6)'; ctx.fillRect(H.x, H.y, H.w, H.h); }
  },
  drawHUD(){ if(isHidden()) pxc('HIDDEN', 8, '#8aa8d0'); },
};
