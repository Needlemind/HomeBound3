// ═══ The Lookbook: the Ice Forest ═══
// A mood study for the final level's forest (Visual Dictionary: Ice Forest). Scott's reference, for the vibe only:
// still, ordered, silent; tall columns cropped by the frame; snow in heavy rounded lumps with the dark showing
// underneath; a slate sky; long low shadows across the snow; stippled edges. Decided: the stillness is the creepy (the
// twist comes from the planet moving inside it); the needles under the snow are the planet's blue-black; the light is
// the planet's own sun, low and from one side (the left), so every shadow lies long to the right; the obsidian
// redwoods stay real glass, their lit side caught in hard flat stripes. A study, not the art (phase 4).
const IF = {x: LB_IF + 20, w: 580};
const IF_SNOW = ['#f2f6fc', '#dfe7f2', '#c2cee0', '#9aaac4', '#74849f'];   // the world's white: cool, painted, never glowing
const IF_NEEDLE = ['#24324a', '#182234', '#0e1420'];                      // the planet's blue-black, under the snow
const IF_SKY = ['#0e131c', '#161d28', '#1e2734', '#283342', '#34414f', '#46525e'];   // slate, paler down to the low sun's horizon
const IF_SHADE = '#8796b2';                                                // a shadow on the snow: the sky's blue, lying in it
const IF_HZ = IF_SKY[4];

function ifHaze(pal, k){ return pal.map(c => asMix(c, IF_HZ, k)); }
// A conifer buried in snow: tiers of rounded snow, each lit from the left, the needles showing dark under each rim.
// Drawn into g (a layer, or the screen). The snow's edges are stippled, not smooth.
function ifFir(g, x, base, H, k, seed){
  const S = ifHaze(IF_SNOW, k), N = ifHaze(IF_NEEDLE, k), n = 3 + (H > 90 ? 2 : H > 60 ? 1 : 0), W = H * 0.3;
  g.fillStyle = N[2]; g.fillRect(Math.round(x - 1), base - 6, 3, 6);                                 // a stub of trunk at the foot
  for(let i = 0; i < n; i++){                                                                         // from the bottom tier up: heavy lumps
    const t = i / n, w = W * (1 - t * 0.62) * (0.9 + 0.2 * hash2(seed, i)), h = h0(H, n), cy = base - t * H * 0.9 - h * 0.5;
    const cx = x + (i & 1 ? 1 : -1) * w * 0.1 * hash2(i, seed + 1);
    for(let yy = Math.floor(cy - h); yy <= Math.ceil(cy + h * 0.6); yy++) for(let xx = Math.floor(cx - w); xx <= Math.ceil(cx + w); xx++){
      const dx = (xx + 0.5 - cx) / w, dy = (yy + 0.5 - cy) / (yy < cy ? h : h * 0.6);
      const edge = 1 - dx * dx - dy * dy; if(edge < 0) continue;
      if(edge < 0.07 && hash2(xx * 7 + seed, yy) > edge * 14) continue;                              // a stippled rim
      const rim = cy + h * 0.6 * Math.sqrt(Math.max(0, 1 - dx * dx)) - h * (0.32 + 0.12 * hash2(xx >> 1, seed + i));   // where the snow stops
      const ice = hash2(xx, i + seed) < 0.2 ? 2 + ((hash2(xx, seed) * 3) | 0) : 0;                    // a lump of snow hanging lower
      if(yy > rim + ice){ g.fillStyle = hash2(xx, yy * 5 + seed) < 0.03 ? S[3] : N[Math.min(2, Math.max(0, Math.round((yy - rim) / 2 + dx)))]; }
      else { const lit = 0.05 + dx * 0.75 + Math.max(0, yy - cy) / h * 0.5 - edge * 0.25;           // light from the left, low
        g.fillStyle = S[Math.max(0, Math.min(4, Math.round(lit * 4 + (hash2(xx * 5, yy + seed) - 0.5) * 1.2)))]; }   // stippled, as sprayed
      g.fillRect(xx, yy, 1, 1); } }
  const top = base - H * 0.9 - h0(H, n) * 0.4;
  for(let j = 0; j < 8; j++){ g.fillStyle = S[j < 3 ? 1 : 0]; g.fillRect(Math.round(x - (j < 4 ? 1 : 0)), Math.round(top - j * 1.5), j < 4 ? 2 : 1, 2); }   // the tip
}
function h0(H, n){ return H / n * 1.7; }

// Crystal forms, far off: tall pale spires, lit on the left. Hazed into the sky.
function ifSpire(g, x, base, H, w, k){
  const L = asMix('#d8e4f2', IF_HZ, k), D = asMix('#8a9cba', IF_HZ, k);
  for(let y = 0; y < H; y++){ const hw = w * Math.pow(1 - y / H, 0.8);
    g.fillStyle = L; g.fillRect(Math.round(x - hw), base - y, Math.max(1, Math.round(hw)), 1);
    g.fillStyle = D; g.fillRect(Math.round(x), base - y, Math.max(1, Math.round(hw)), 1); }
}
// A rock arch, vast and far: dark slate, its top line holding snow.
function ifArch(g, x, base, R, th, k){
  const rock = asMix('#141820', IF_HZ, k), snow = asMix(IF_SNOW[1], IF_HZ, k);
  for(let a = Math.PI; a <= Math.PI * 2; a += 0.004){ const c = Math.cos(a), s = Math.sin(a);
    for(let r = R - th; r < R; r++){ g.fillStyle = rock; g.fillRect(Math.round(x + c * r), Math.round(base + s * r * 1.1), 1, 1); }
    if(c > -0.75) { g.fillStyle = snow; g.fillRect(Math.round(x + c * R), Math.round(base + s * R * 1.1) - 1, 1, 2); } }
}

// The far layers are painted once into their own canvases and slid behind him at their depth (parallax).
const IF_Y0 = 100, IF_LH = PL_G - IF_Y0 + 4;              // the layers' top (world y) and height
function ifLayer(w, paint){ const c = document.createElement('canvas'); c.width = w; c.height = IF_LH; const g = c.getContext('2d');
  g.translate(0, -IF_Y0); paint(g); return c; }
let IF_FAR = null, IF_MID = null;
function ifPaint(){
  const W = VW + IF.w;
  IF_FAR = ifLayer(W, g => {                                // the sky, a few stars, the crystal spires and an arch
    for(let y = IF_Y0; y < PL_G + 4; y++) for(let x = 0; x < W; x += 1){ g.fillStyle = ramp(IF_SKY, (y - IF_Y0) / (PL_G - IF_Y0), x, y); g.fillRect(x, y, 1, 1); }
    for(let x = 0; x < W; x++) for(let y = IF_Y0; y < 220; y++) if(hash2(x * 13, y * 7) < 0.0016){ g.fillStyle = hash2(x, y) < 0.3 ? '#c8d4e8' : '#6a7890'; g.fillRect(x, y, 1, 1); }
    ifArch(g, W * 0.62, PL_G + 10, 120, 16, 0.55);
    for(let x = 6; x < W; x += 14 + ((hash2(x, 3) * 22) | 0)) ifSpire(g, x, PL_G + 2, 40 + hash2(x, 9) * 70, 3 + hash2(x, 4) * 4, 0.5);
  });
  IF_MID = ifLayer(W, g => {                                // a stand of buried firs, nearer; and the snow they stand in
    for(let x = 20; x < W; x += 70 + ((hash2(x, 13) * 60) | 0)){ const tw = 5 + ((hash2(x, 2) * 5) | 0);      // glass trunks, far: dark columns
      g.fillStyle = asMix('#0a0c14', IF_HZ, 0.3); g.fillRect(x, IF_Y0, tw, PL_G - IF_Y0); g.fillStyle = asMix('#8a9cba', IF_HZ, 0.3); g.fillRect(x + 1, IF_Y0, 1, PL_G - IF_Y0); }
    for(let x = 10; x < W; x += 38 + ((hash2(x, 11) * 40) | 0)) ifFir(g, x, PL_G - 6, 46 + hash2(x, 5) * 50, 0.45, x);
    for(let x = 0; x < W; x++){ const top = PL_G - 8 - Math.round(3 * Math.sin(x * 0.04) + 2 * Math.sin(x * 0.11));
      for(let y = top; y < PL_G + 4; y++){ g.fillStyle = y === top ? IF_SNOW[1] : ramp(ifHaze(IF_SNOW, 0.2).slice(1, 4), (y - top) / 12, x, y); g.fillRect(x, y, 1, 1); } }
  });
}
function ifBack(cx, cy){                                   // screen space, behind his ground
  const sx = IF.x - cx; if(sx > VW || sx + IF.w < 0) return;
  if(!IF_FAR) ifPaint();
  ctx.save(); ctx.beginPath(); ctx.rect(sx, 0, IF.w, VH); ctx.clip(); ctx.translate(0, -cy);
  ctx.fillStyle = IF_SKY[0]; ctx.fillRect(sx, cy, IF.w, VH);
  ctx.drawImage(IF_FAR, Math.round(sx * 0.15) - 40, IF_Y0);
  ctx.drawImage(IF_MID, Math.round(sx * 0.45) - 60, IF_Y0);
  ctx.restore();
}

// His plane: buried firs and glass redwoods standing in deep snow, and the shadows the low sun lays across it.
const IF_FIRS = [[40, 104, 3], [196, 78, 8], [262, 118, 12], [506, 92, 21]];   // [x in the spot, height, seed]
const IF_WOODS = [[120, 230, 22], [370, 200, 16]];                             // [x, height, base width]
const IF_NEAR = [450, 34];                                                     // the great one, in front of him: [x, base width]
const IF_FIRC = {};
function ifFirImg(H, seed){ const key = H + ':' + seed; if(IF_FIRC[key]) return IF_FIRC[key];
  const c = document.createElement('canvas'); c.width = Math.ceil(H * 0.6) + 8; c.height = H + 16; const g = c.getContext('2d');
  ifFir(g, c.width / 2, H + 12, H, 0, seed); return IF_FIRC[key] = c; }
function ifShadow(x, y, len, th){                          // a shadow lying long to the right, its edges stippled
  for(let i = 0; i < len; i++){ const k = i / len, t = Math.max(1, Math.round(th * (1 - k * 0.5)));
    for(let j = -1; j <= t; j++){ const e = j < 0 || j === t;                                         // the soft edge, top and bottom
      if(j > 0 && e) continue; if(hash2(x + i, y + j) < (e ? 0.5 : 0) + Math.max(0, k - 0.6) * 2.2) continue;
      ctx.fillStyle = e ? '#b4c2d8' : IF_SHADE; ctx.fillRect(x + i, y + j, 1, 1); } }
}
function ifGround(){
  const x = IF.x, w = IF.w;
  for(let y = PL_G; y < PL_G + 110; y++){ ctx.fillStyle = ramp(['#e6eef8', '#dbe4f0', '#cfd9e8'], (y - PL_G) / 110, x, y); ctx.fillRect(x, y, w, 1); }
  ctx.fillStyle = IF_SNOW[0]; ctx.fillRect(x, PL_G, w, 1);
  for(const [fx, H] of IF_FIRS) ifShadow(x + fx + 6, PL_G + 2, Math.round(H * 1.6), 2);        // the shadows of what stands on his line
  for(const [wx, , bw] of IF_WOODS) ifShadow(x + wx + (bw >> 1), PL_G + 2, 260, 1);
  for(let i = 0; i < 5; i++){ const sx = x + ((hash2(i, 77) * w * 0.8) | 0) - 100, sy = PL_G + 10 + i * 15 + ((hash2(i, 5) * 6) | 0);  // and of trees nearer
    ifShadow(sx, sy, 200 + ((hash2(i, 8) * 160) | 0), 3 + i); }                                                                  // than him, out of sight
}
let IF_GROUND = null;                                      // still: painted once
function ifWorld(){
  if(Math.abs(P.x - IF.x - IF.w / 2) > IF.w / 2 + VW) return;
  if(!IF_GROUND){ IF_GROUND = document.createElement('canvas'); IF_GROUND.width = IF.w; IF_GROUND.height = 110;
    const c0 = ctx; ctx = IF_GROUND.getContext('2d'); ctx.translate(-IF.x, -PL_G); ifGround(); ctx = c0; }
  ctx.drawImage(IF_GROUND, IF.x, PL_G);
  if(P.x > IF.x - 10 && P.x < IF.x + IF.w && P.grnd) ifShadow(Math.round(P.x + P.w), PL_G, 70, 1);   // his own, long, from the low sun
  for(const [fx, H, seed] of IF_FIRS){ const c = ifFirImg(H, seed); ctx.drawImage(c, Math.round(IF.x + fx - c.width / 2), PL_G - c.height + 4); }
  for(const [wx, H, bw] of IF_WOODS) plRedwood(IF.x + wx, H, 0, bw, {taper: 0.4, snow: true});
}
function ifFront(){
  if(Math.abs(P.x - IF.x - IF.w / 2) > IF.w / 2 + VW) return;
  plRedwood(IF.x + IF_NEAR[0], 330, 0, IF_NEAR[1], {taper: 0.15, snow: true});              // so tall the frame cuts it: he's seen through it
}

PG_SIGNS.push([LB_IF, 'ICE FOREST']);
{ const back0 = PG.play.drawBackground, world0 = PG.play.drawWorld, front0 = PG.play.drawWorldFront;
  PG.play.drawBackground = function(cx, cy){ back0.call(this, cx, cy); ifBack(cx, cy); };
  PG.play.drawWorld = function(){ world0.call(this); ifWorld(); };
  PG.play.drawWorldFront = function(){ if(front0) front0.call(this); ifFront(); };
}
