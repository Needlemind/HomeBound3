// ═══ The Lookbook: Panic ═══
// Barnes when Moon is gone (Visual Dictionary: Panic), on the player himself. Baby Moon waits by the sign and rides
// along beside him; a little way in he drifts up and out of sight, and Barnes panics: his breath fogs the visor from
// the bottom up as it quickens; standing, he searches left and right instead of idling; running, he goes a touch
// faster. Further on Moon drifts back down to him, and the fog clears. Never a gold flare: gold is Immortal's.

const PN_X = LB_PN + 20, PN = {gone: PN_X + 110, back: PN_X + 270, end: PN_X + 340, ground: 300};
const PN_STATE = {mx: PN_X + 30, my: 280, panic: 0, searchT: 0, wasGone: false};
const PN_FOG = 'rgba(226,236,246,';
const PN_CV = document.createElement('canvas'), PN_G = PN_CV.getContext('2d');   // a scratch layer: his frame, fogged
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
  // searching: standing still, he looks one way, then the other, quicker as the panic grows
  const still = P.grnd && P.vx === 0 && !P.crouch;
  if(gone && still && S.panic > 0.1){ if(++S.searchT > 50 - 25 * S.panic){ S.searchT = 0; P.dir = -P.dir; } }
  else S.searchT = 0;
}

// his breath on the visor: from the bottom up, higher as the panic grows, pulsing with each quick breath
// the glass of his helmet in a frame: the pixels in its top eight rows that are glass or face, not the gold rim or
// the outline (engine/hero.js's palette), worked out once per frame image
const PN_GLASS = new Set(['1', '2', '5', '6', 'e', 'x', 'w'].map(c => HERO_PAL[c]));
function pnMask(img){
  const g = img.getContext('2d'), w = img.width, h = img.height, d = g.getImageData(0, 0, w, h).data;
  let top = 5; outer: for(let y = 0; y < h; y++) for(let x = 0; x < w; x++) if(d[(y * w + x) * 4 + 3]){ top = y; break outer; }
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const mg = cv.getContext('2d'); mg.fillStyle = '#fff';
  const hx = v => v.toString(16).padStart(2, '0');
  for(let y = top; y < top + 8 && y < h; y++) for(let x = 0; x < w; x++){ const i = (y * w + x) * 4; if(!d[i + 3]) continue;
    if(PN_GLASS.has('#' + hx(d[i]) + hx(d[i + 1]) + hx(d[i + 2]))) mg.fillRect(x, y, 1, 1); }
  return {cv, top};
}
function pnFog(){                                         // (screen space: drawn after the world's depth layers, kept sharp)
  const S = PN_STATE; if(S.panic <= 0.01) return;
  const F = playerFrame(); if(!F.img) return;
  let M = PN_TOP.get(F.img);
  if(!M){ M = pnMask(F.img); PN_TOP.set(F.img, M); }
  const rate = 10 - 5 * S.panic, breath = 0.5 + 0.5 * Math.sin(frame / rate);     // quicker breaths as it grows
  const rows = Math.min(7, Math.round(S.panic * 6 + breath * S.panic * 1.5));
  if(rows <= 0) return;
  PN_CV.width = F.img.width; PN_CV.height = F.img.height;
  const bot = M.top + 9, lift = bot - rows;                                          // (the glass ends 8 rows under his outline's top)
  PN_G.drawImage(M.cv, 0, 0); PN_G.globalCompositeOperation = 'source-in';          // the fog, only on the glass, thickest at the bottom
  const fg = PN_G.createLinearGradient(0, bot, 0, lift);
  fg.addColorStop(0, PN_FOG + (0.75 + 0.1 * breath) + ')'); fg.addColorStop(1, PN_FOG + (0.3 + 0.15 * breath) + ')');
  PN_G.fillStyle = fg; PN_G.fillRect(0, 0, F.img.width, F.img.height);
  PN_G.globalCompositeOperation = 'destination-in'; PN_G.fillStyle = '#000'; PN_G.fillRect(0, lift, F.img.width, rows);
  PN_G.globalCompositeOperation = 'source-over';
  const sm = ctx.imageSmoothingEnabled; ctx.imageSmoothingEnabled = false; ctx.drawImage(PN_CV, F.x - camX, F.y - camY); ctx.imageSmoothingEnabled = sm;
}

function pnDraw(){                                        // world space: Moon, and where the stretch begins and ends
  const S = PN_STATE, s = MOON_SPR[0];
  if(S.my > camY - 20) ctx.drawImage(s, Math.round(S.mx - s.width / 2), Math.round(S.my - s.height));
  for(const [x, t] of [[PN.gone, 'MOON GOES'], [PN.back, 'MOON COMES BACK']]){
    ctx.fillStyle = '#4a6e9a'; ctx.fillRect(x, PN.ground - 1, 1, 1); px(t, x - (textW(t) >> 1), PN.ground + 6, '#8aa8d0'); }
}

PG_SIGNS.push([LB_PN, 'PANIC']);
{ const tick0 = PG.play.tick, world0 = PG.play.drawWorld, fg0 = PG.play.drawFG, speed0 = PG.play.speed;
  PG.play.tick = function(){ if(tick0) tick0.call(this); if(pnHere()) pnTick(); else { PN_STATE.panic = 0; PN_STATE.mx = PN_X + 30; PN_STATE.my = 280; } };
  PG.play.speed = function(){ const s = speed0 ? speed0.call(this) : 1; return PN_STATE.panic > 0.2 ? s * 1.06 : s; };   // a touch faster: not worth panicking for
  PG.play.drawWorld = function(){ world0.call(this); if(camX + VW > PN_X - 60 && camX < PN.end + 60) pnDraw(); };
  PG.play.drawFG = function(cx, cy){ if(fg0) fg0.call(this, cx, cy); pnFog(); };
}
