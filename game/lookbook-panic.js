// ═══ The Lookbook: Panic ═══
// Barnes when Moon is gone (Visual Dictionary: Panic), on the player himself. Baby Moon waits by the sign and rides
// along beside him; a little way in he drifts up and out of sight, and Barnes panics: his breath fogs the visor from
// the bottom up as it quickens; standing, he searches left and right instead of idling; running, he goes a touch
// faster. Further on Moon drifts back down to him, and the fog clears. Never a gold flare: gold is Immortal's.

const PN_X = LB_PN + 20, PN = {gone: PN_X + 110, back: PN_X + 270, end: PN_X + 340, ground: 300};
const PN_STATE = {mx: PN_X + 30, my: 280, panic: 0, searchT: 0, fog: 0, puff: 0, ph: 0};
// his breathing, and the fog it leaves: each out-breath puts a little fog on the glass, and the glass always clears a
// little. Breathe fast and the fog outpaces the clearing; breathe slower and it settles back. So how fogged he gets
// follows how hard he's breathing: worst running in full panic, less standing still, none when calm (Scott's)
const PN_BREATH = {calm: 80, panic: 34, run: 0.38, puff: 0.32, clear: 0.01};   // frames a breath, at rest and in full panic; running
                                                                              // shortens it; each breath's fog; the clearing a frame
const PN_FOG = 'rgba(226,236,246,';
const PN_TOP = new WeakMap();                                                    // each frame's helmet glass (pnMask)

const pnHere = () => P.x > PN_X - 40 && P.x < PN.end + 40;
const pnGone = () => P.x + P.w / 2 > PN.gone && P.x + P.w / 2 < PN.back;          // Moon out of sight

function pnTick(){
  const S = PN_STATE, gone = pnGone();
  // where Moon wants to be: waiting by the sign before Barnes reaches him, riding at his backpack, or gone above
  let tx, ty;
  if(gone){ tx = PN.gone + 40; ty = 120; }
  else if(P.x < PN_X + 20){ tx = PN_X + 30; ty = PN.ground - 18 + Math.sin(frame / 30) * 2; }
  else { tx = P.x + P.w / 2 - P.dir * 9; ty = P.y - 4 + Math.sin(frame / 20) * 1.5; }
  const k = gone ? 0.03 : 0.08; S.mx += (tx - S.mx) * k; S.my += (ty - S.my) * k;
  // panic builds while he's gone, and ebbs once he's back
  S.panic = gone ? Math.min(1, S.panic + 1 / 300) : Math.max(0, S.panic - 1 / 90);
  const B = PN_BREATH, running = P.grnd && P.vx !== 0;
  const period = (B.calm + (B.panic - B.calm) * S.panic) * (running ? B.run : 1);
  const was = S.ph; S.ph += 1 / period;
  if(was < 0.5 && S.ph >= 0.5) pnBreathSound(S.panic, period, false);                       // a breath in, heard
  if(S.ph >= 1){ S.ph -= 1; S.puff += B.puff * S.panic * (1 - S.fog); pnBreathSound(S.panic, period, true); }   // a breath out
  pnDuck(S.panic);
  const step = S.puff * 0.15; S.puff -= step; S.fog = Math.min(1, S.fog + step);             // (the breath spreads over a few frames)
  S.fog *= 1 - B.clear;
  // searching: standing still, he looks one way, then the other, quicker as the panic grows
  const still = P.grnd && P.vx === 0 && !P.crouch;
  if(gone && still && S.panic > 0.1){ if(++S.searchT > 50 - 25 * S.panic){ S.searchT = 0; P.dir = -P.dir; } }
  else S.searchT = 0;
}

// the music cuts out as the panic grows, leaving only his breathing in the helmet; it comes back with Moon
let PNC_DUCK = 0, PNC_NOISE = null;
function pnDuck(panic){ const d = Math.round(Math.min(1, panic * 1.6) * 20) / 20; if(d !== PNC_DUCK){ PNC_DUCK = d; MUSIC.duck(d); } }
function pnBreathSound(panic, period, out){              // his breath, close inside the glass: filtered noise, quicker with the panic
  const ac = MUSIC.context; if(!ac || panic < 0.05 || !MUSIC.state.on) return;
  if(!PNC_NOISE){ PNC_NOISE = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = PNC_NOISE.getChannelData(0); for(let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const t = ac.currentTime, len = Math.min(0.6, period / 60 * 0.45), src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  src.buffer = PNC_NOISE; f.type = 'bandpass'; f.frequency.value = out ? 900 : 1600; f.Q.value = 0.8;
  const v = (out ? 0.22 : 0.12) * Math.min(1, panic * 1.3);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + len * 0.3); g.gain.linearRampToValueAtTime(0, t + len);
  src.connect(f); f.connect(g); g.connect(ac.destination); src.start(t, Math.random() * 0.3); src.stop(t + len + 0.05);
}

// the glass of his helmet in a frame: the pixels near its top that are glass or face, not the gold rim or the outline
// (engine/hero.js's palette); and his mouth, the lowest, frontmost pixel of his face. Worked out once per frame image
const PN_GLASS = new Set(['1', '2', '5', '6', 'e', 'x', 'w'].map(c => HERO_PAL[c])), PN_SKIN = new Set(['5', '6'].map(c => HERO_PAL[c]));
function pnMask(img){
  const g = img.getContext('2d'), w = img.width, h = img.height, d = g.getImageData(0, 0, w, h).data;
  let top = 5; outer: for(let y = 0; y < h; y++) for(let x = 0; x < w; x++) if(d[(y * w + x) * 4 + 3]){ top = y; break outer; }
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const mg = cv.getContext('2d'); mg.fillStyle = '#fff';
  const hx = v => v.toString(16).padStart(2, '0'), skin = [];
  let gx = 0, gn = 0;
  for(let y = top; y < top + 10 && y < h; y++) for(let x = 0; x < w; x++){ const i = (y * w + x) * 4; if(!d[i + 3]) continue;
    const c = '#' + hx(d[i]) + hx(d[i + 1]) + hx(d[i + 2]);
    if(PN_GLASS.has(c)){ mg.fillRect(x, y, 1, 1); gx += x; gn++; if(PN_SKIN.has(c)) skin.push([x, y]); } }
  if(!skin.length) return {cv, mouth: [w / 2, top + 7], front: 1};
  const sx = skin.reduce((a, p) => a + p[0], 0) / skin.length, front = sx >= gx / gn ? 1 : -1;   // which way his face looks
  const low = Math.max(...skin.map(p => p[1])), row = skin.filter(p => p[1] >= low - 1);
  const mx = front > 0 ? Math.max(...row.map(p => p[0])) : Math.min(...row.map(p => p[0]));
  return {cv, mouth: [mx + 0.5, low + 0.5], front};
}
// his breath on the visor: a soft cloud from his mouth, larger as the panic grows, so it fills the glass diagonally, up
// and back from his mouth; each quick breath puffs it out a little. Drawn at the screen's full resolution (SCALE),
// so its edge is soft, and kept to the glass
const PN_HI = document.createElement('canvas'), PN_HG = PN_HI.getContext('2d');
function pnFog(){                                         // (screen space: drawn after the world's depth layers, kept sharp)
  const S = PN_STATE; if(S.fog <= 0.01) return;
  const F = playerFrame(); if(!F.img) return;
  let M = PN_TOP.get(F.img);
  if(!M){ M = pnMask(F.img); PN_TOP.set(F.img, M); }
  const breath = Math.min(1, S.puff * 8);                                             // a breath going out, swelling the cloud
  const R = 1 + S.fog * 9 + breath * 1.2;                                             // how far the fog has spread from his mouth
  const [mx, my] = M.mouth, cx = mx - M.front * R * 0.35, cy = my - R * 0.35;         // it rises and drifts back as it spreads
  const w = F.img.width * SCALE, h = F.img.height * SCALE;
  if(PN_HI.width !== w || PN_HI.height !== h){ PN_HI.width = w; PN_HI.height = h; }
  PN_HG.clearRect(0, 0, w, h); PN_HG.imageSmoothingEnabled = false;
  PN_HG.globalCompositeOperation = 'source-over'; PN_HG.drawImage(M.cv, 0, 0, w, h);   // the glass, at full resolution
  PN_HG.globalCompositeOperation = 'source-in';
  const a = 0.3 + 0.45 * S.fog + 0.1 * breath, g = PN_HG.createRadialGradient(mx * SCALE, my * SCALE, 0, cx * SCALE, cy * SCALE, R * SCALE);
  g.addColorStop(0, PN_FOG + a + ')'); g.addColorStop(0.55, PN_FOG + a * 0.75 + ')'); g.addColorStop(1, PN_FOG + '0)');
  PN_HG.fillStyle = g; PN_HG.fillRect(0, 0, w, h);
  PN_HG.globalCompositeOperation = 'source-over';
  ctx.drawImage(PN_HI, F.x - camX, F.y - camY, F.img.width, F.img.height);           // (1:1 with the screen's pixels)
}

function pnDraw(){                                        // world space: Moon, and where the stretch begins and ends
  const S = PN_STATE, s = MOON_SPR[0];
  if(S.my > camY - 20) ctx.drawImage(s, Math.round(S.mx - s.width / 2), Math.round(S.my - s.height));
  for(const [x, t] of [[PN.gone, 'MOON GOES'], [PN.back, 'MOON COMES BACK']]){
    ctx.fillStyle = '#4a6e9a'; ctx.fillRect(x, PN.ground - 1, 1, 1); px(t, x - (textW(t) >> 1), PN.ground + 6, '#8aa8d0'); }
}

PG_SIGNS.push([LB_PN, 'PANIC']);
{ const tick0 = PG.play.tick, world0 = PG.play.drawWorld, fg0 = PG.play.drawFG, speed0 = PG.play.speed;
  PG.play.tick = function(){ if(tick0) tick0.call(this); if(pnHere()) pnTick(); else { PN_STATE.panic = PN_STATE.fog = PN_STATE.puff = 0; PN_STATE.mx = PN_X + 30; PN_STATE.my = 280; if(PNC_DUCK) pnDuck(0); } };
  const camX0 = PG.play.camX;                              // the camera hangs on him, close, unsteady with the panic, and stops looking ahead
  PG.play.camX = function(){ const k = PN_STATE.panic; if(pnHere() && k > 0.05) return P.x - VW / 2 + P.w / 2 + Math.sin(frame * 0.045) * k * 3 + Math.sin(frame * 0.13) * k;
    return camX0 ? camX0.call(this) : P.x - VW / 2 + P.w / 2 + VIS.cx; };
  PG.play.speed = function(){ const s = speed0 ? speed0.call(this) : 1; return PN_STATE.panic > 0.2 ? s * 1.06 : s; };   // a touch faster: not worth panicking for
  PG.play.drawWorld = function(){ world0.call(this); if(camX + VW > PN_X - 60 && camX < PN.end + 60) pnDraw(); };
  PG.play.drawFG = function(cx, cy){ if(fg0) fg0.call(this, cx, cy); pnFog(); };
}
