// ═══ The Lookbook: the Area Strip ═══
// The seven areas (Visual Dictionary: Areas), a short run of ground and background each, side by side and in order, so
// the drift between them shows: the road begins ordinary and twists further with every area, and the sky's cold blue
// deepens from the first to the last, to inky blue-black (Visual Dictionary: Colour). First sketches, not the art
// (phase 4): what each area is made of and how it sits beside the next.

const AS_X = LB_AS + 20, AS_W = 220, AS_TOP = 140, AS_G = 300;   // the strip's start, a panel's width, the sky's top, the ground
const AS_SKY0 = ['#1c3a64', '#2a5088', '#3a6aa4'], AS_SKY1 = ['#020308', '#04060e', '#0a1428'];   // the first area's sky, the last's

function asMix(a, b, t){ const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); }
function asBand(x0, w, y0, y1, pal, k0 = 0, k1 = 1){    // a vertical gradient of a palette, dithered (ramp)
  for(let y = y0; y < y1; y++){ ctx.fillStyle = ramp(pal, k0 + (k1 - k0) * (y - y0) / Math.max(1, y1 - y0), x0, y); ctx.fillRect(x0, y, w, 1); }
}
const asDx = x => (P.x + P.w / 2) - x;

// each area: its name, its ground (top to deeper), and what stands in its sky and on its ground
const AREAS = [
  {name: 'VERDANT FIELD', ground: ['#5a9a3a', '#3a7a2a', '#2e6a22', '#1e4a18'],
   back(x, i){ // soft green hills; the sky almost Earth's
     for(let dx = 0; dx < AS_W; dx++){ const h = 22 + Math.sin((x + dx) / 31) * 7 + Math.sin((x + dx) / 13) * 3;
       ctx.fillStyle = ramp(['#1e4a18', '#2e6a22'], 0.5, x + dx, 0); ctx.fillRect(x + dx, AS_G - h, 1, h); } },
   front(x){ // plants that turn to follow him: the only strangeness
     for(let k = 0; k < 6; k++){ const px0 = x + 20 + k * 34, turn = Math.max(-1, Math.min(1, asDx(px0) / 40)) * 3, top = AS_G - 18;
       ctx.fillStyle = '#163a12'; for(let y = 0; y < 16; y++) ctx.fillRect(Math.round(px0 + turn * (1 - y / 16) * (1 - y / 16)), top + y + 2, 1, 1);
       const hx = Math.round(px0 + turn); ctx.fillStyle = '#e8d070'; ctx.fillRect(hx - 2, top, 5, 3); ctx.fillStyle = '#fff4c0'; ctx.fillRect(hx - 1, top - 1, 3, 1);
       ctx.fillStyle = '#163a12'; ctx.fillRect(hx + (turn > 0 ? 1 : -1), top + 1, 1, 1); } }},           // its face, toward him
  {name: 'THE LAKE', ground: ['#8a96a0', '#5a6670', '#3a4450', '#1e2630'],
   back(x, i, sky){ // still water to the far shore, the sky in it, and something under the surface
     const top = 244;
     for(let dx = 0; dx < AS_W; dx++){ const h = 8 + Math.sin((x + dx) / 19) * 3 + Math.sin((x + dx) / 7) * 1;   // the far shore's hills
       ctx.fillStyle = '#0c1620'; ctx.fillRect(x + dx, top - h, 1, h); }
     asBand(x, AS_W, top, AS_G, ['#3a6a90', '#1e4466', '#14304a', '#0a1a2a']);                          // still water: the sky's light near the shore
     ctx.fillStyle = 'rgba(200,225,255,0.35)'; for(let k = 0; k < 9; k++){ const y = top + 3 + k * 6, s = (k * 37 + (frame >> 3)) % 40; ctx.fillRect(x + s + k * 13, y, 18 - k, 1); }
     const sx = x + 110 + Math.sin(frame / 200) * 50, sy = 272;                                           // the threat, half seen
     ctx.fillStyle = 'rgba(2,6,12,0.55)'; ctx.beginPath(); ctx.ellipse(sx, sy, 34, 7, 0, 0, 7); ctx.fill();
     ctx.fillStyle = 'rgba(46,92,154,0.5)'; if((frame >> 5) % 5 === 0) ctx.fillRect(Math.round(sx + 20), sy - 2, 1, 1); }},  // an eye, now and then
  {name: 'MOVING MOUNTAINS', ground: ['#6a6460', '#4a4440', '#2e2a28', '#1a1816'],
   back(x){ // two stone giants, slow and huge, leaning in on each other; dust where they meet
     const lean = Math.sin(frame / 150) * 6;
     for(const [cx, dir, h] of [[x + 70, 1, 110], [x + 160, -1, 96]]){
       ctx.fillStyle = '#14161c'; ctx.beginPath(); ctx.moveTo(cx - 60, AS_G); ctx.lineTo(cx + dir * (lean + 14), AS_G - h); ctx.lineTo(cx + dir * (lean + 30), AS_G - h + 14);
       ctx.lineTo(cx + 60, AS_G); ctx.closePath(); ctx.fill();
       ctx.fillStyle = '#22262e'; ctx.fillRect(Math.round(cx + dir * (lean + 14)) - 1, AS_G - h, 3, 1); }
     ctx.fillStyle = '#4a4440'; for(let k = 0; k < 8; k++) if(hash2(k, frame >> 2) < 0.5) ctx.fillRect(x + 112 + ((k * 7) % 14), AS_G - 70 + ((k * 11 + (frame >> 1)) % 40), 1, 1); }},
  {name: 'INSIDE THE MOUNTAINS', ground: ['#3a2a1e', '#2a1e16', '#1c140e', '#100a08'],
   back(x){ // the shelter: warm dark rock all round, a faint gold leaking in, bright blue veins in the walls
     asBand(x, AS_W, AS_TOP, AS_G, ['#1a120c', '#22180e', '#2a1e12']);
     for(let dx = 0; dx < AS_W; dx++){ const r = 30 + Math.sin((x + dx) / 17) * 8 + hash2(x + dx, 1) * 4;   // the cave's mouth: rock above
       ctx.fillStyle = '#0c0806'; ctx.fillRect(x + dx, AS_TOP, 1, r); }
     glow(x + 150, AS_TOP + 40, {size: 40, colour: COL.gold[1], intensity: 0.22, pulse: 0.1});              // Immortal's gold, through a crack
     ctx.fillStyle = COL.gold[2]; ctx.fillRect(x + 150, AS_TOP + 34, 1, 4);
     for(const [vx, vy, n] of [[x + 20, 230, 22], [x + 90, 214, 30], [x + 190, 240, 18]]){                  // the veins: painted, not lit (Scott's; the planet never glows)
       let px0 = vx, py0 = vy; for(let k = 0; k < n; k++){ ctx.fillStyle = k % 5 ? '#4a8ad0' : '#a8d8ff'; ctx.fillRect(px0, py0, 1, 1);
         px0 += hash2(vx, k) < 0.5 ? 1 : 0; py0 += 1 + (hash2(k, vy) < 0.3 ? 1 : 0); } } }},
  {name: 'THE GLASS RIVER', ground: ['#c8d0dc', '#9aa4b4', '#6a7484', '#3a4250'],
   back(x){ // a long winding river of glass, light splitting into colours along it
     const SPEC = ['#ff6a6a', '#ffb060', '#ffe870', '#7aff8a', '#6ac8ff', '#9a8aff'];
     for(let dx = 0; dx < AS_W; dx++){ const cy = 262 + Math.sin((x + dx) / 40) * 14, w = 10 + Math.sin((x + dx) / 23) * 3;
       for(let y = Math.round(cy - w); y < cy + w; y++){ const t = (y - cy + w) / (2 * w);
         ctx.fillStyle = ramp(['#4a5a70', '#8aa0b8', '#d0e0f0', '#8aa0b8'], t, x + dx, y); ctx.fillRect(x + dx, y, 1, 1); }
       if(hash2(x + dx, (frame >> 3)) < 0.12){ ctx.fillStyle = SPEC[(x + dx + (frame >> 3)) % SPEC.length]; ctx.fillRect(x + dx, Math.round(cy - w * 0.5 + hash2(dx, x) * w), 1, 2); } } }},
  {name: 'THE FROZEN SEA', ground: ['#eef6ff', '#cfe4ff', '#a8c8e8', '#6a8ab0'],
   back(x){ // wide, flat and empty: a deep Arctic green-blue sea, and white frozen waves standing still
     const top = 248; asBand(x, AS_W, top, AS_G, ['#0a3a40', '#0e4a54', '#14606a']);
     for(let row = 0; row < 3; row++) for(let k = 0; k < 6; k++){ const wx = x + k * 40 + (row & 1) * 20, wy = top + 10 + row * 14, s = 6 + row * 3;
       ctx.fillStyle = '#cfe4ff'; for(let i = 0; i < s; i++) ctx.fillRect(wx + i, wy - Math.round(Math.sin(i / s * Math.PI) * (2 + row)), 1, 1);
       ctx.fillStyle = '#eef6ff'; ctx.fillRect(wx + (s >> 1) - 1, wy - 2 - row, 2, 1); } }},
  {name: 'ICE FOREST AND CLIFF', ground: ['#2a2e38', '#1a1e26', '#10121a', '#08090e'],
   back(x){ // obsidian redwoods, crystal forms and a rock arch; the cliff where the land gives out
     for(const [tx, w] of [[x + 14, 9], [x + 58, 12], [x + 104, 8], [x + 150, 11]]){
       ctx.fillStyle = '#05060a'; ctx.fillRect(tx, AS_TOP, w, AS_G - AS_TOP);
       ctx.fillStyle = '#4a5a78'; ctx.fillRect(tx + w - 1, AS_TOP, 1, AS_G - AS_TOP);                    // glass catches the sky on one edge
       ctx.fillStyle = '#8aa8d0'; for(let y = AS_TOP + (tx % 23); y < AS_G; y += 29) ctx.fillRect(tx + w - 1, y, 1, 3); }
     ctx.fillStyle = '#0c0e14'; ctx.beginPath(); ctx.arc(x + 128, AS_G, 22, Math.PI, 0); ctx.arc(x + 128, AS_G, 14, 0, Math.PI, true); ctx.fill();   // the arch
     for(const [cx, h] of [[x + 40, 14], [x + 86, 9], [x + 172, 12]]){ ctx.fillStyle = '#a8c8e8'; ctx.beginPath();
       ctx.moveTo(cx - 3, AS_G); ctx.lineTo(cx, AS_G - h); ctx.lineTo(cx + 3, AS_G); ctx.fill(); ctx.fillStyle = '#eef6ff'; ctx.fillRect(cx, AS_G - h + 2, 1, h - 4); }
     ctx.fillStyle = '#020308'; ctx.beginPath(); ctx.moveTo(x + 196, AS_G); ctx.lineTo(x + 200, AS_G - 4); ctx.lineTo(x + AS_W, AS_G - 4);   // the cliff:
     ctx.lineTo(x + AS_W, AS_G); ctx.fill(); }},                                                         // the ground beyond it falls away
];

function asSky(i){ const t = i / (AREAS.length - 1); return AS_SKY0.map((c, k) => asMix(c, AS_SKY1[k], t)); }
function asBack(){                                        // world space, behind the ground: each area's sky and distance
  const x0 = Math.max(0, Math.floor((camX - AS_X) / AS_W)), x1 = Math.min(AREAS.length - 1, Math.floor((camX + VW - AS_X) / AS_W));
  for(let i = x0; i <= x1; i++){ const x = AS_X + i * AS_W, sky = asSky(i);
    asBand(x, AS_W, AS_TOP, AS_G, sky); AREAS[i].back(x, i, sky); }
}
function asFront(){                                       // world space, over the ground: its colour, its near things, its name
  const x0 = Math.max(0, Math.floor((camX - AS_X) / AS_W)), x1 = Math.min(AREAS.length - 1, Math.floor((camX + VW - AS_X) / AS_W));
  for(let i = x0; i <= x1; i++){ const A = AREAS[i], x = AS_X + i * AS_W;
    asBand(x, AS_W, AS_G, AS_G + 16, A.ground);
    if(A.front) A.front(x);
    const label = `${i + 1} ${A.name}`; px(label, x + (AS_W >> 1) - (textW(label) >> 1), AS_G + 22, '#8aa8d0'); }
}

PG_SIGNS.push([LB_AS, 'AREA STRIP']);
{ const world0 = PG.play.drawWorld, back0 = PG.play.drawBackground;
  PG.play.drawBackground = function(cx, cy){ back0.call(this, cx, cy);
    if(cx + VW > AS_X && cx < AS_X + AREAS.length * AS_W){ ctx.save(); ctx.translate(-cx, -cy); asBack(); ctx.restore(); } };
  PG.play.drawWorld = function(){ world0.call(this); if(camX + VW > AS_X && camX < AS_X + AREAS.length * AS_W) asFront(); };
}
