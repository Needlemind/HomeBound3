// ═══ Depth: where a thing is between the camera and the far distance, and what that does to how it's drawn ═══
// One number, z, places a layer. 0 is his plane (the world as it is); above 0 is further off (1 is twice as far,
// 3 four times); below 0 is nearer the camera (-0.2: a fifth of the way to it). From z come three things:
//   depthK(z)                how fast it moves with the camera: 1 / (1 + z) (z = 1: half as fast; z = -0.2: 1.25x)
//   depthX(wx, z, cx) / depthY(wy, z, cy)   where a point of it lands on screen, about the screen's middle
//                            (so a near thing pinned to the world sinks away as the camera climbs, and a far one lags)
//   depthLayer(z, fn)        draws what fn draws, softened (out of focus) and hazed for its depth
// What's in focus, and how strongly the rest blurs and fades, is the level's: LEVEL.depth =
//   {focus: 0, range: 0.05, near: {blur, haze, col}, far: {blur, haze, col}}
//   focus  the z in focus (0: his plane). range: how far either side of it stays sharp (in 1/(1+z) terms)
//   blur   game pixels of blur, a full step off focus (near: at the camera's own plane; far: at infinity); cap: the most
//   (so a pull of focus far away softens the world without losing him in it)
//   haze   how much of col is laid over it, a full step off focus (far: the water or air between; near: shadow)
// Without LEVEL.depth (or in focus) depthLayer just calls fn: nothing is drawn differently or costs anything.
// depthFocus(z, frames) eases the focus to another depth (pull focus: the far reef while he looks; him alone in a
// beat); depthFocusNow() is where it is this frame. A vista spot with `focus: z` pulls focus there as it eases in (and with `boost: n`, softens what's off it n times more). It runs off `frame`, so a level needs no tick for it.
// The engine draws the world (his plane, z 0) as a depth layer, and him sharp whatever the focus (engine/core.js draw).
// Blur: the layer is drawn straight onto a small canvas (1/f of the full resolution, smoothed) and scaled back up
// smooth, so it costs less than drawing it sharp, can be finer than one game pixel, and works in every browser (no
// canvas filters). One pass per depthLayer call:
// draw everything at one depth inside one call.
// Baked (no pass at all): a still picture (a cached canvas: a stack, a cloud, a strip of crags) is softened and
// hazed once, at full resolution with a true (gaussian) blur, and the copy kept. depthLayer(z, fn, {baked: true})
// says fn draws its pictures with depthDraw(cv, x, y, o): while the focus is still (the level's own, no pull, no
// vista pulling) they're drawn baked and nothing else costs anything; while it moves, the layer is drawn live as
// above and depthDraw draws them plain into it. Anything else fn draws is drawn as it is (sharp when baked).
//   o (on the layer, or per picture): wrapX (a tile: its blur wraps round, so tiles meet), fillBelow (a colour: it
//   goes on down past its foot), mist {foot, pow} (the haze thickens toward its foot: sea mist at a stack's waterline;
//   foot the haze there, pow its curve), haze (null: none), keep (as depthLayer's), full (kept at the screen's own size: more memory, but laid on without scaling, for wide layers)
//   depthWarm(key, list)   bakes a level's pictures up front ([[cv, z, o]…]), once per key and focus: call it on a
//                          level's first frame, so nothing is baked mid-play
//   rect: [x, y, w, h] on a live layer limits its pass to that part of the screen (small moving things: kelp)

const depthK = z => 1 / (1 + Math.max(-0.9, z));
const depthX = (wx, z, cx) => (wx - cx - VW / 2) * depthK(z) + VW / 2;
const depthY = (wy, z, cy) => (wy - cy - VH / 2) * depthK(z) + VH / 2;

const DEPTH = {pull: null, small: {}, passes: 0, bakes: 0};
function depthFocus(z, frames = 60){ DEPTH.pull = {from: depthFocusNow(), to: z, t0: frame, dur: Math.max(1, frames)}; }
function depthFocusReset(){ DEPTH.pull = null; }
function depthFocusNow(){
  const D = LEVEL && LEVEL.depth, P0 = DEPTH.pull; let f = D ? D.focus || 0 : 0;
  if(P0){ const u = Math.max(0, Math.min(1, (frame - P0.t0) / P0.dur)), e = u * u * (3 - 2 * u); f = P0.from + (P0.to - P0.from) * e; }
  const W = depthLook(), V = W && W.s;                     // a vista with a focus pulls it there while he looks (engine/vistas.js)
  if(V && V.focus !== undefined){ const e = W.k * W.k * (3 - 2 * W.k); f += (V.focus - f) * e; }
  return f;
}
// how far z is from the focus, and which side: a step of 1 is a full step (the camera's plane, or infinity)
function depthOff(z){ const D = LEVEL && LEVEL.depth; if(!D) return {d: 0, near: false};
  const k = depthK(z), kf = depthK(depthFocusNow()), d = Math.max(0, Math.abs(k - kf) - (D.range ?? 0.05));
  return {d, near: k > kf}; }
function depthBlur(z){ const D = LEVEL && LEVEL.depth; if(!D) return 0; const o = depthOff(z), S = (o.near ? D.near : D.far) || {}, bo = depthBoost();
  return Math.min((S.cap ?? Infinity) * bo, o.d * (S.blur || 0) * bo); }
// a vista spot's boost (engine/vistas.js): while he looks, everything off the focus softens this many times more
function depthBoost(){ const W = depthLook(), V = W && W.s; if(!V || !V.boost || W.k <= 0) return 1;
  const e = W.k * W.k * (3 - 2 * W.k); return 1 + (V.boost - 1) * e; }
// what's pulling the focus: a vista he's looking from (VIS.cur, VIS.k), or a level's own look (LEVEL.look: a spot's
// focus/boost/sharp/veil and its own k, 0 to 1: the Wreck's opening survey, its camera the level's)
function depthLook(){
  if(typeof VIS !== 'undefined' && VIS.cur) return {s: VIS.cur, k: VIS.k};
  const L = typeof LEVEL !== 'undefined' && LEVEL && LEVEL.look; return L && L.k > 0 ? {s: L, k: L.k} : null; }
function depthHaze(z){ const D = LEVEL && LEVEL.depth; if(!D) return null; const o = depthOff(z), S = (o.near ? D.near : D.far) || {};
  const a = Math.min(S.max ?? 0.9, o.d * (S.haze || 0)); return a > 0.004 && S.col ? {a, col: S.col} : null; }

function depthCanvas(w, h){ const cv = document.createElement('canvas'); cv.width = w; cv.height = h; return cv; }
// o: {blur, haze} to override what the depth says (e.g. a layer the level wants sharper); o.keep (0-1) lays the
// softened layer over itself again, so a dark thing out of focus keeps its weight instead of fading as it spreads
function depthLayer(z, fn, o = {}){
  if(o.baked && LEVEL && LEVEL.depth && depthStill()){ const was = DEPTH.bakeZ, wo = DEPTH.bakeO; DEPTH.bakeZ = z; DEPTH.bakeO = o;
    try { fn(); } finally { DEPTH.bakeZ = was; DEPTH.bakeO = wo; } return; }
  if(o.baked && LEVEL && LEVEL.depth && !DEPTH.liveHaze){   // baked, but the focus is moving: drawn live, each picture bringing
    const hz0 = o.haze !== undefined ? o.haze : depthHaze(z);   // its own haze (and mist), so nothing jumps as it changes over
    if(hz0){ const hq = {a: Math.round(hz0.a * 50) / 50, col: hz0.col}, wz = DEPTH.liveZ, wo = DEPTH.bakeO, wh = DEPTH.liveHaze;
      DEPTH.liveZ = z; DEPTH.bakeO = o; DEPTH.liveHaze = hq;
      try { depthLayer(z, fn, {...o, baked: false, haze: null}); } finally { DEPTH.liveZ = wz; DEPTH.bakeO = wo; DEPTH.liveHaze = wh; } return; } }
  const b = o.blur ?? depthBlur(z), hz = o.haze !== undefined ? o.haze : depthHaze(z), px = b * SCALE;
  if(px < 1 && !hz){ fn(); return; }                       // in focus: drawn as ever
  DEPTH.passes++;                                           // (counted: tests and profiling)
  const page = viewNow ? viewSheet : c, W = page.width, H = page.height, f = px >= 1 ? Math.max(1.5, px) : 1;   // softened: drawn small (1/f), then scaled up smooth
  const sw = Math.max(1, Math.round(W / f)), sh = Math.max(1, Math.round(H / f)), key = sw + 'x' + sh;
  const lay = DEPTH.small[key] || (DEPTH.small[key] = depthCanvas(sw, sh)), g = lay.getContext('2d'), main = ctx;
  const m = main.getTransform(), kx = sw / W, ky = sh / H;
  let R = null;                                             // (rect: only that part of the screen, in device pixels)
  if(o.rect){ const [rx, ry, rw, rh] = o.rect, x0 = Math.max(0, Math.floor(m.a * rx + m.e)), y0 = Math.max(0, Math.floor(m.d * ry + m.f));
    const x1 = Math.min(W, Math.ceil(m.a * (rx + rw) + m.e)), y1 = Math.min(H, Math.ceil(m.d * (ry + rh) + m.f));
    if(x1 <= x0 || y1 <= y0) return; R = {x: x0, y: y0, w: x1 - x0, h: y1 - y0}; }
  g.setTransform(1, 0, 0, 1, 0, 0);
  if(R) g.clearRect(Math.floor(R.x * kx) - 2, Math.floor(R.y * ky) - 2, Math.ceil(R.w * kx) + 4, Math.ceil(R.h * ky) + 4); else g.clearRect(0, 0, sw, sh);
  g.setTransform(m.a * kx, m.b * ky, m.c * kx, m.d * ky, m.e * kx, m.f * ky);
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.imageSmoothingEnabled = f > 1; g.imageSmoothingQuality = 'low';
  ctx = g;                                                  // (everything fn draws goes to the layer)
  try { fn(); } finally { ctx = main; }
  g.setTransform(1, 0, 0, 1, 0, 0);
  if(hz){ g.globalCompositeOperation = 'source-atop'; g.globalAlpha = hz.a; g.fillStyle = hz.col; g.fillRect(0, 0, sw, sh);   // hazed where it's drawn only
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; }
  main.save(); main.setTransform(1, 0, 0, 1, 0, 0); main.imageSmoothingEnabled = f > 1; main.imageSmoothingQuality = 'low';
  const put = () => R ? main.drawImage(lay, R.x * kx, R.y * ky, R.w * kx, R.h * ky, R.x, R.y, R.w, R.h) : main.drawImage(lay, 0, 0, W, H);
  put();
  if(o.keep && f > 1){ main.globalAlpha = o.keep; put(); }
  main.restore();
}

// ── baked ──
DEPTH.bake = new WeakMap(); DEPTH.bakeZ = null; DEPTH.bakeO = null; DEPTH.warm = new Set(); DEPTH.liveHaze = null; DEPTH.liveZ = null;
function depthStill(){                                      // the focus is the level's own: no pull under way or held, no vista pulling it
  const D = LEVEL && LEVEL.depth; if(!D) return true;
  if(DEPTH.pull && depthFocusNow() !== (D.focus || 0)) return false;
  if(DEPTH.pull && frame - DEPTH.pull.t0 < DEPTH.pull.dur) return false;
  const W = depthLook(), V = W && W.s;
  return !(V && (V.focus !== undefined || V.boost) && W.k > 0);
}
function depthDraw(cv, x, y, o){                            // a still picture, inside a depthLayer(z, fn, {baked: true})
  let e;
  if(DEPTH.bakeZ !== null) e = depthBaked(cv, DEPTH.bakeZ, o ? {...DEPTH.bakeO, ...o} : DEPTH.bakeO);
  else if(DEPTH.liveHaze){ const oo = {...DEPTH.bakeO, ...(o || {})};  // (live: hazed here, unblurred; the layer blurs it)
    e = depthBaked(cv, DEPTH.liveZ, {...oo, blur: 0, keep: 0, haze: oo.haze === null ? null : DEPTH.liveHaze}); }
  else { ctx.drawImage(cv, x, y); return; }
  if(e.cv === cv){ ctx.drawImage(cv, x, y); return; }
  const sm = e.s !== 1 && e.s !== SCALE, was = ctx.imageSmoothingEnabled; if(sm) ctx.imageSmoothingEnabled = true;   // (at 2x: up smooth)
  ctx.drawImage(e.cv, x - e.px, y - e.pad, e.cv.width / e.s, e.cv.height / e.s); if(sm) ctx.imageSmoothingEnabled = was;
}
function depthBaked(cv, z, o = {}){
  const b = o.blur ?? depthBlur(z), hz = o.haze !== undefined ? o.haze : depthHaze(z);
  const key = [b.toFixed(3), hz ? hz.a.toFixed(3) + hz.col : '-', o.mist ? o.mist.foot + '/' + (o.mist.pow || 1) : '', o.wrapX ? 'w' : '', o.fillBelow || '', o.keep || '', o.full ? 'f' : ''].join('|');
  let m = DEPTH.bake.get(cv); if(!m) DEPTH.bake.set(cv, m = new Map());
  let e = m.get(key); if(!e){ e = depthBake(cv, b, hz, o); m.set(key, e); }
  return e;
}
function depthWarm(key, list){                              // bake a level's pictures up front, once per key and focus
  const D = LEVEL && LEVEL.depth; if(!D || !depthStill()) return;
  const k = key + '|' + JSON.stringify(D); if(DEPTH.warm.has(k)) return; DEPTH.warm.add(k);
  for(const [cv, z, o] of list()) depthBaked(cv, z, o || {});
}
function depthBake(cv, b, hz, o){
  const sig0 = b * SCALE * 0.5, mist = o.mist && hz ? o.mist : null;          // (sig0: the blur in screen pixels)
  const S = sig0 < 0.35 ? 1 : sig0 >= 0.8 && !o.full ? 2 : SCALE, sig = sig0 * S / SCALE;   // (unblurred: at its own size; blurred wide: at 2x,
  // scaled up smooth: under half the memory and work, and nothing it had is lost, the blur having taken the fine detail)
  if(sig0 < 0.35 && !hz) return {cv, pad: 0, px: 0, s: 1};   // in focus: itself
  if(sig0 >= 0.35) DEPTH.bakes++;                          // (counted: the blurred ones, the costly ones)
  const pad = sig0 >= 0.35 ? Math.ceil(sig0 * 3 / SCALE) : 0, px = o.wrapX ? 0 : pad;
  const w = (cv.width + px * 2) * S, h = (cv.height + pad * 2) * S, out = depthCanvas(w, h), g = out.getContext('2d');
  const lay = (gg, dx) => { gg.imageSmoothingEnabled = false; gg.drawImage(cv, dx + px * S, pad * S, cv.width * S, cv.height * S);
    if(o.fillBelow){ gg.fillStyle = o.fillBelow; gg.fillRect(dx, (pad + cv.height) * S, w, pad * S); } };
  if(sig0 >= 0.35 && depthNative()){                         // the browser's own blur (on the GPU, where it has one)
    const e = o.wrapX ? Math.ceil(sig * 3) : 0, src = depthCanvas(w + e * 2, h), sg = src.getContext('2d');
    for(const dx of o.wrapX ? [e - w, e, e + w] : [0]) lay(sg, dx);   // (a tile: its neighbours either side, so it wraps)
    g.filter = `blur(${sig.toFixed(2)}px)`; g.drawImage(src, -e, 0); g.filter = 'none'; }
  else { lay(g, 0); if(sig0 >= 0.35){ const img = g.getImageData(0, 0, w, h); depthGauss(img, sig, !!o.wrapX); g.putImageData(img, 0, 0); } }
  if(hz){ g.globalCompositeOperation = 'source-atop';       // the haze, where it's drawn; thickening toward its foot if misted
    if(mist){ const y0 = pad * S, y1 = (pad + cv.height) * S, gr = g.createLinearGradient(0, y0, 0, y1), p = mist.pow || 1;
      for(let i = 0; i <= 6; i++){ const u = i / 6, a = hz.a + (mist.foot - hz.a) * Math.pow(u, p); gr.addColorStop(u, depthRGBA(hz.col, a)); }
      g.fillStyle = gr; }
    else { g.globalAlpha = hz.a; g.fillStyle = hz.col; }
    g.fillRect(0, 0, w, h); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
  if(o.keep){ const cp = depthCanvas(w, h); cp.getContext('2d').drawImage(out, 0, 0); g.globalAlpha = o.keep; g.drawImage(cp, 0, 0); g.globalAlpha = 1; }
  return {cv: out, pad, px, s: S};
}
// does the browser's canvas blur work? (a pixel blurred must spread; some browsers have the property and ignore it)
function depthNative(){
  if(DEPTH.native !== undefined) return DEPTH.native;
  try { const a = depthCanvas(9, 1), b = depthCanvas(9, 1), g = b.getContext('2d'); a.getContext('2d').fillStyle = '#fff'; a.getContext('2d').fillRect(4, 0, 1, 1);
    if(!('filter' in g)) return DEPTH.native = false;
    g.filter = 'blur(2px)'; g.drawImage(a, 0, 0); return DEPTH.native = g.getImageData(2, 0, 1, 1).data[3] > 0; }
  catch(err){ return DEPTH.native = false; }
}
function depthRGBA(col, a){ const n = parseInt(col.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(3)})`; }
// a gaussian blur (three box passes each way), premultiplied so edges don't darken; wrapX: round the sides (a tile)
function depthGauss(img, sig, wrapX){
  const {width: w, height: h, data: d} = img, n = w * h, A = new Float32Array(n * 4), B = new Float32Array(n * 4);
  for(let i = 0; i < n; i++){ const a = d[i * 4 + 3] / 255; A[i * 4] = d[i * 4] * a; A[i * 4 + 1] = d[i * 4 + 1] * a; A[i * 4 + 2] = d[i * 4 + 2] * a; A[i * 4 + 3] = a; }
  const wI = Math.sqrt(12 * sig * sig / 3 + 1); let wl = Math.floor(wI); if(wl % 2 === 0) wl--;
  const m = Math.round((12 * sig * sig - 3 * wl * wl - 12 * wl - 9) / (-4 * wl - 4));
  const line = new Float32Array((Math.max(w, h) + Math.ceil(sig * 6) + 64) * 4);
  const pass = (src, dst, r, len, count, step, stride, wrap) => {          // a box of radius r along lines of len
    const inv = 1 / (2 * r + 1), L = len + 2 * r + 1;
    for(let l = 0; l < count; l++){ const base = l * stride;
      for(let j = 0; j < L; j++){ let q = j - r; q = wrap ? ((q % len) + len) % len : (q < 0 ? 0 : q >= len ? len - 1 : q);   // the line, padded
        const si = (base + q * step) * 4, di = j * 4; line[di] = src[si]; line[di + 1] = src[si + 1]; line[di + 2] = src[si + 2]; line[di + 3] = src[si + 3]; }
      let s0 = 0, s1 = 0, s2 = 0, s3 = 0;
      for(let j = 0; j < 2 * r + 1; j++){ s0 += line[j * 4]; s1 += line[j * 4 + 1]; s2 += line[j * 4 + 2]; s3 += line[j * 4 + 3]; }
      for(let j = 0; j < len; j++){ const di = (base + j * step) * 4;
        dst[di] = s0 * inv; dst[di + 1] = s1 * inv; dst[di + 2] = s2 * inv; dst[di + 3] = s3 * inv;
        const ai = (j + 2 * r + 1) * 4, bi = j * 4;
        if(j + 2 * r + 1 < L){ s0 += line[ai] - line[bi]; s1 += line[ai + 1] - line[bi + 1]; s2 += line[ai + 2] - line[bi + 2]; s3 += line[ai + 3] - line[bi + 3]; } } } };
  for(let k = 0; k < 3; k++){ const r = ((k < m ? wl : wl + 2) - 1) / 2; if(r < 1) continue;
    pass(A, B, r, w, h, 1, w, wrapX); pass(B, A, r, h, w, w, 1, false); }
  for(let i = 0; i < n; i++){ const a = A[i * 4 + 3];
    if(a > 0.002){ d[i * 4] = A[i * 4] / a; d[i * 4 + 1] = A[i * 4 + 1] / a; d[i * 4 + 2] = A[i * 4 + 2] / a; d[i * 4 + 3] = a * 255; } else d[i * 4 + 3] = 0; }
}
