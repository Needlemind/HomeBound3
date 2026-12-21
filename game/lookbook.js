// ═══ The Lookbook: the Visual Dictionary's spots in the Playground ═══
// Each entry in the Visual Dictionary (VISUAL_DICTIONARY.md, a copy of Scott's doc) names a spot here, so the words
// can be seen on screen. Words change in the doc first; this follows. The spots extend the Playground to the right,
// after the VIEW, and the way on moves to their end. Everything drawn here is a study (sizes and colours), not the
// art: the art pass is phase 4.

const LB_X = 1800, LB_W = 400;                 // where the Lookbook starts, and how wide it is so far
PG.w += LB_W;
LEVEL = PG; solid(LB_X, 300, LB_W, 100); LEVEL = null;
PG.colliders = [...PG.solids, ...PG.plats];
PG.exit.x += LB_W;
for(const s of PG_SIGNS) if(s[1] === 'THE WAY ON') s[0] += LB_W;

// ── the Scale Line (Visual Dictionary: Scale) ──
// Moon at his three sizes, Barnes, and a slice of Immortal, standing side by side on flat ground. A dotted line
// at Barnes's height (22px) runs along them to measure against.
const LB_SCALE = {x: LB_X + 60, ground: 300};
const MOON_PAL = ['#3a0804', '#7a1608', '#b02a0e', '#d8441a', '#ff7a40'];   // a deep, red blood orange (Decided)
const MOON_SIZES = [                                                       // [name, bell width, bell height, tendrils]
  ['BABY', 7, 5, 3],                                                      // about a third of Barnes: rides the backpack
  ['CHILD', 10, 7, 4],                                                    // about half: carries a level alone
  ['TEEN', 16, 12, 8],                                                    // close to his height: too big for the backpack
];
// one Moon, drawn in code: a dome of a bell, shaded from the top-left, and tendrils hanging under it
function moonSprite(bw, bh, tl){
  const w = bw + 2, h = bh + tl + 1, T = new Pix(w, h), cx = (bw - 1) / 2 + 1;
  for(let y = 0; y < bh; y++) for(let x = 0; x < w; x++){
    const dx = (x - cx) / (bw / 2), dy = (bh - y - 0.5) / bh;
    if(dx * dx + dy * dy > 1) continue;
    const lit = 0.55 + (1 - dy) * -0.2 + dy * 0.3 - dx * 0.25;
    T.set(x, y, MOON_PAL[Math.max(1, Math.min(4, Math.round(lit * 4)))]);
  }
  for(let x = 1; x < w - 1; x++) T.set(x, bh, MOON_PAL[1]);                // the bell's rim
  const n = Math.max(2, Math.round(bw / 4));
  for(let i = 0; i < n; i++){ const x0 = Math.round(1 + (i + 0.5) * (bw / n));
    for(let y = 1; y <= tl; y++) T.set(x0 + ((y >> 1) & 1 ? (i & 1 ? 1 : -1) : 0), bh + y, MOON_PAL[y > tl - 2 ? 1 : 2]); }
  return T.done();
}
const MOON_SPR = MOON_SIZES.map(([, bw, bh, tl]) => moonSprite(bw, bh, tl));

// Immortal: bigger than the screen, only ever seen in part. Here the top of her bell, rising from below the ground
// behind the line, and one tendril curling up in front of it; soft light, not pixels (Visual Dictionary: the look in
// one line). Drawn with the sky, so the ground stays in front of her
function lbImmortal(){
  const {x, ground} = LB_SCALE, ix = x + 230, iy = ground + 200, ir = 240;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';   // light added to what's behind, not paint over it: over the planet's
                                                          // blue, translucent gold paint goes a muddy olive; added light stays gold
  const g = ctx.createRadialGradient(ix, iy, ir * 0.55, ix, iy, ir);
  g.addColorStop(0, 'rgba(255,208,96,0)'); g.addColorStop(0.8, 'rgba(150,100,20,0.35)'); g.addColorStop(1, 'rgba(220,160,50,0.7)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ix, iy, ir, Math.PI, 2 * Math.PI); ctx.fill();
  ctx.strokeStyle = 'rgba(255,224,138,0.7)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(ix, iy, ir, Math.PI * 1.12, Math.PI * 1.62); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,214,110,0.55)'; ctx.lineWidth = 2; ctx.beginPath();
  for(let t = 0; t <= 1.001; t += 0.05){ const tx = x + 158 + Math.sin(t * 5 + frame / 50) * 6, ty = ground - t * 70; t ? ctx.lineTo(tx, ty) : ctx.moveTo(tx, ty); }
  ctx.stroke(); ctx.restore();
}
function lbScaleLine(){
  const {x, ground} = LB_SCALE, bob = Math.round(Math.sin(frame / 40));
  // the line at Barnes's height
  ctx.fillStyle = '#4a6e9a'; for(let lx = x - 20; lx < x + 140; lx += 4) ctx.fillRect(lx, ground - STAND_H, 2, 1);
  // Moon at three sizes, floating a pixel or two over the ground
  let mx = x;
  MOON_SIZES.forEach(([name], i) => { const s = MOON_SPR[i];
    ctx.drawImage(s, mx, ground - s.height - 2 + (i === 1 ? -bob : bob));
    px(name, mx + (s.width >> 1) - (textW(name) >> 1), ground + 6, '#8aa8d0'); mx += s.width + 26; });
  // Barnes, standing still, drawn as the engine draws him (the player can walk up and stand beside him too)
  const bx = mx; ctx.drawImage(HERO.idleR, bx - 7, ground - STAND_H - 8);
  px('BARNES', bx + 5 - (textW('BARNES') >> 1), ground + 6, '#8aa8d0');
  px('IMMORTAL', x + 158 - (textW('IMMORTAL') >> 1), ground + 14, '#c8a860');
}

PG_SIGNS.push([LB_X + 20, 'SCALE LINE']);
const lbDrawWorld = PG.play.drawWorld, lbDrawBackground = PG.play.drawBackground;
PG.play.drawWorld = function(){ lbScaleLine(); lbDrawWorld.call(this); };
PG.play.drawBackground = function(cx, cy){ lbDrawBackground.call(this, cx, cy);
  if(cx + VW > LB_SCALE.x - 40){ ctx.save(); ctx.translate(-cx, -cy); lbImmortal(); ctx.restore(); } };
