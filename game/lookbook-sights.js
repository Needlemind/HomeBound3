// ═══ The Lookbook: the entrance, the Stone giants and the Kite ═══
// Three spots at the Playground's start (Visual Dictionary: Look, Stone giants, Kite). Studies, not the art (phase 4).

// ── the entrance: one crisp rock beside one soft gold glow (Visual Dictionary: the Look) ──
const EN_ROCK = {z: 'medium', x: LB_BT_W + 48, face: 0, seed: 9};
function enDraw(){
  EN_ROCK.face = plFace(EN_ROCK.x); plRockDraw(EN_ROCK, 2);                       // pixels for the world: mountain granite, crisp
  const y = PL_G - 8;                                                              // soft light for Immortal: her glow, nothing else
  glow(66, y, {size: 20, colour: COL.gold[1], intensity: 0.5, pulse: 0.1}); glow(66, y, {size: 4, colour: COL.white[0], intensity: 0.7, pulse: 0.1});
}

// ── the stone giants: the moving mountains' own, not Rocks. Background only: huge, slow and hazy, fighting in the
// distance, bigger than the screen; never close enough to touch. Seen through the haze of the mountains' air ──
const GT = {x: LB_GT + 20, w: 400, par: 0.45};             // the spot; how far off they stand (parallax: 0 far, 1 his plane)
const GT_STONE = PL_STONE[2].c, GT_SKY = () => asSky(2);  // mountain granite: the giants' flesh
function gtHaze(col, k){ return asMix(col, GT_SKY()[1], k); }
function gtBlock(x, y, w, h, k, seed){                    // one boulder of a giant, lit from the top-left, hazed by distance
  for(let j = 0; j < h; j++){ const t = j / h, col = gtHaze(GT_STONE[t < 0.2 ? 0 : t < 0.7 ? 1 : 2], k);
    const inset = Math.round((hash2(seed, j) < 0.3 ? 1 : 0) + (j === 0 || j === h - 1 ? 2 : 0));
    ctx.fillStyle = col; ctx.fillRect(Math.round(x + inset), Math.round(y + j), Math.max(1, Math.round(w - inset * 2)), 1); }
  ctx.fillStyle = gtHaze(GT_STONE[3], k); ctx.fillRect(Math.round(x + w - 2), Math.round(y + 2), 2, Math.max(1, Math.round(h - 4)));
}
function gtLimb(x0, y0, ang, len, w, k, seed){            // an arm or leg: boulders strung along a line
  const n = Math.max(2, Math.round(len / (w * 0.8)));
  for(let i = 0; i < n; i++){ const t = (i + 0.5) / n, bx = x0 + Math.sin(ang) * len * t, by = y0 + Math.cos(ang) * len * t;
    gtBlock(bx - w / 2, by - w / 2, w, w * 0.9, k, seed + i); }
  return [x0 + Math.sin(ang) * len, y0 + Math.cos(ang) * len];
}
function gtGiant(x, base, face, pose, k, seed){           // a giant: legs into the haze below, a torso of slabs, a head, two arms
  const H = 175, hip = base - H * 0.42, sh = base - H * 0.86, lean = pose.lean;
  gtLimb(x - 16, hip, -0.05, H * 0.45, 22, k, seed); gtLimb(x + 14, hip, 0.08, H * 0.45, 22, k, seed + 9);
  for(let i = 0; i < 4; i++){ const ty = hip - (i + 1) * (H * 0.11), tx = x + lean * (i + 1) * 6;
    gtBlock(tx - 30 + i * 2, ty, 60 - i * 4, H * 0.12, k, seed + 20 + i); }
  const hx = x + lean * 30 + face * 8; gtBlock(hx - 12, sh - 34, 26, 26, k, seed + 30);
  ctx.fillStyle = gtHaze('#0c0c10', k); ctx.fillRect(Math.round(hx + face * 5 - 1), Math.round(sh - 24), 3, 2);   // the shadow of an eye
  const [ax, ay] = gtLimb(x + lean * 26 + face * 26, sh, pose.arm, H * 0.32, 18, k, seed + 40);                     // the near arm, swinging
  gtBlock(ax - 13, ay - 11, 26, 22, k, seed + 50);                                                                    // its fist
  gtLimb(x + lean * 26 - face * 24, sh + 4, pose.back, H * 0.28, 16, k + 0.1, seed + 60);
  return [ax, ay];
}
const GT_STATE = {dust: []};
function gtDraw(cx, cy){                                   // drawn with the sky, behind his ground; screen space
  const sx = GT.x - cx; if(sx > VW || sx + GT.w < 0) return;
  ctx.save(); ctx.beginPath(); ctx.rect(sx, 0, GT.w, VH); ctx.clip(); ctx.translate(0, -cy);
  const L = sx * GT.par + 70, sky = GT_SKY();                                     // (far off: they move less than his ground)
  for(let y = 40; y < PL_G; y++){ ctx.fillStyle = ramp(sky, (y - 40) / (PL_G - 40), 0, y); ctx.fillRect(sx, y, GT.w, 1); }
  const t = frame / 60, swing = Math.sin(t * 0.55), hit = Math.max(0, Math.sin(t * 0.55 + 1.2));   // slow: a blow every eleven seconds or so
  const a = gtGiant(L + 50, PL_G + 16, 1, {lean: 0.15 + swing * 0.12, arm: 1.3 + swing * 0.9, back: -0.4}, 0.68, 3);
  gtGiant(L + 200, PL_G + 22, -1, {lean: -0.2 - hit * 0.25, arm: -1.1 - hit * 0.6, back: 0.4}, 0.74, 17);
  if(swing > 0.95 && frame % 6 === 0) GT_STATE.dust.push({x: a[0], y: a[1], r: 4, life: 120});                     // where the blow lands: dust
  for(const d of GT_STATE.dust){ d.r += 0.25; d.life--; ctx.fillStyle = `rgba(${hex(gtHaze('#8a847c', 0.5)).join(',')},${d.life / 400})`;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 7); ctx.fill(); }
  GT_STATE.dust = GT_STATE.dust.filter(d => d.life > 0);
  for(let y = PL_G - 70; y < PL_G; y++){ ctx.fillStyle = `rgba(${hex(sky[2]).join(',')},${(y - PL_G + 70) / 110})`; ctx.fillRect(sx, y, GT.w, 1); }   // the haze at their feet
  ctx.restore();
}

// ── the kite: Moon spread wide and thin as a sail, Barnes hanging below on one of Moon's own tentacles, from the Cliff
// out over the Frozen Sea. Barnes steers; Moon flies; Barnes lets the string out and Moon climbs ──
const KT = {x: LB_KT + 20, w: 300};
function ktSea(){                                         // the Frozen Sea: white frozen waves, then a deep Arctic green-blue
  const x = KT.x, w = KT.w, sky = asSky(5);
  asBand(x, w, 150, PL_G - 26, sky);
  for(let y = PL_G - 26; y < PL_G - 10; y++){ ctx.fillStyle = ramp(['#1e5a5e', '#14464e', '#0c3240'], (y - PL_G + 26) / 16, x, y); ctx.fillRect(x, y, w, 1); }
  for(let i = 0; i < w; i += 3){ const h = 2 + Math.round(2 * Math.sin(i * 0.3) + hash2(i, 5) * 2);              // frozen waves along the near edge
    ctx.fillStyle = '#eef6ff'; ctx.fillRect(x + i, PL_G - 10 - h, 3, 1); ctx.fillStyle = '#a8c8e8'; ctx.fillRect(x + i, PL_G - 9 - h, 3, h); }
  for(let y = 240; y < PL_G; y++){ const cw = Math.round(30 + (y - 240) * 0.2 + Math.sin(y * 0.2) * 2);         // the Cliff, at the left
    ctx.fillStyle = y < 243 ? '#eef6ff' : ramp(PL_STONE[5].c.slice(1), (y - 240) / 60, x, y); ctx.fillRect(x, y, cw, 1); }
}
function ktCanopy(cx, cy, spread){                        // teenage Moon, stretched thin: a wide dome with the light through it
  const w = Math.round(24 + 22 * spread), h = Math.round(10 - 3 * spread);
  for(let y = 0; y < h; y++) for(let x = -w; x <= w; x++){ const dx = x / w, dy = (h - y - 0.5) / h; if(dx * dx + dy * dy > 1) continue;
    const thin = 1 - Math.sqrt(Math.max(0, 1 - dx * dx - dy * dy)), lit = 0.5 + dy * 0.35 - dx * 0.2 + thin * 0.3;
    ctx.globalAlpha = 0.55 + 0.4 * (1 - thin * spread);                                                         // thinner, the more he spreads
    ctx.fillStyle = MOON_PAL[Math.max(1, Math.min(4, Math.round(lit * 4)))]; ctx.fillRect(Math.round(cx + x), Math.round(cy - h + y), 1, 1); }
  ctx.globalAlpha = 1; ctx.fillStyle = MOON_PAL[1]; ctx.fillRect(Math.round(cx - w), Math.round(cy), w * 2 + 1, 1);     // his rim
  return w;
}
function ktDraw(){
  if(Math.abs(P.x - KT.x - KT.w / 2) > KT.w + VW) return;
  ktSea();
  const t = frame / 60, cyc = (t % 14) / 14;                                       // a flight: off the Cliff, out, letting out the string
  const out = Math.min(1, cyc * 1.6), let_ = 0.5 - 0.5 * Math.cos(Math.min(1, Math.max(0, (cyc - 0.35) / 0.5)) * Math.PI);
  const bx = KT.x + 30 + out * 170 + Math.sin(t * 0.9) * 4, by = 252 + Math.sin(t * 1.3) * 3 - out * 6;   // Barnes, steering
  const len = 8 + let_ * 18, mx = bx - 6 + Math.sin(t * 0.7) * 6, my = by - 10 - len;                       // Moon, up the string
  const w = ktCanopy(mx, my, 0.6 + 0.4 * out);
  for(let i = -2; i <= 2; i++){ if(!i) continue; plLine(Math.round(mx + i * w * 0.4), Math.round(my), Math.round(mx), Math.round(my + 6), MOON_PAL[2]); }   // his tentacles, gathered
  for(let k = 0; k <= 12; k++){ const s = k / 12, sag = Math.sin(s * Math.PI) * 3;                              // the string: one of his tentacles, down to Barnes's hands
    ctx.fillStyle = MOON_PAL[k & 1 ? 2 : 3]; ctx.fillRect(Math.round(mx + (bx + 4 - mx) * s + sag), Math.round(my + 6 + (by - my - 6) * s), 1, 1); }
  const f = playerFrame(); ctx.save(); ctx.translate(Math.round(bx), Math.round(by)); ctx.rotate(Math.sin(t * 0.9) * 0.12);   // Barnes, hanging
  ctx.drawImage(f.img, -(f.img.width >> 1), 0); ctx.restore();
}

PG_SIGNS.push([LB_BT_W + 4, 'THE LOOK'], [LB_GT, 'STONE GIANTS'], [LB_KT, 'THE KITE']);
{ const back0 = PG.play.drawBackground, world0 = PG.play.drawWorld;
  PG.play.drawBackground = function(cx, cy){ back0.call(this, cx, cy); gtDraw(cx, cy); };
  PG.play.drawWorld = function(){ world0.call(this); if(camX < LB_PL){ enDraw(); ktDraw(); } };
}
