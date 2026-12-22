// ═══ The echo and the ridge: what makes Barnes move on in the field (LEVEL_01.md) ═══
// Scott, 2026-12-22: "The pulse is the echo from HB2, the space jelly's method of communicating across vast distances."
// It picks up where HB2's teaser stopped: Moon pings, in orange rings, and something far off to the right answers, lower,
// in pale ones. Then it calls again by itself, every so often. Whatever it washes over leans towards it: grass, flowers,
// Moon. And the ship, once the vines have it, goes the same way: a ridge under the turf, surging each time the echo comes.
//
// fieldEcho(K, C) adds both to a fieldKit K. C: from (the ridge's start), end (where it goes too deep to see), ground(x).
// It gives back {E (the echo), R (the ridge), reset, tick, pull(x), drawBack, draw}. pull(x): 0 to 1, how hard it's leaning at x now.

const EC = {hail: 110, reply: 150, every: 540, speed: 3, reach: 560};      // frames: his ping, then its answer; then between calls. px a frame; px
function fieldEcho(K, C){
  const E = {}, R = {}, S = K.S;
  function reset(){ Object.assign(E, {n: 0, t: -1, next: EC.hail + EC.reply, hail: 0, x: 0, y: 0, hx: 0, hy: 0, clock: 0});
    Object.assign(R, {on: false, gone: 0, x: C.from, v: 0, wait: 0}); }
  // the wave comes in from the right; a place starts to lean as it arrives, and lets go again after a second
  function pull(x){ if(E.t < 0) return 0; const age = E.t - (E.x - x) / EC.speed; return age > 0 && age < 64 ? Math.sin(Math.PI * age / 64) : 0; }
  function tick(){
    const mid = l1Mid(); E.clock++; if(E.t >= 0) E.t++; if(E.hail > 0) E.hail++;
    if(E.clock === EC.hail){ E.hail = 1; E.hx = S.moon.x; E.hy = S.moon.y - 8; SND.sfx('pingMoon'); }
    if(E.clock === E.next){ E.t = 0; E.n++; E.x = camX + VW + 70; E.y = camY + 60; E.next += EC.every; SND.sfx('pingFar'); }
    S.pull = pull(mid); S.pullAt = pull;
    // the ridge: off after the ship's gone under, past him (or beneath him), then never far ahead: it waits, heaving, till he comes
    if(!R.on && !R.gone && S.take >= 1 && ++R.wait > 40){ R.on = true; SND.sfx('drop'); }
    if(R.on){ const lead = R.x - mid, want = (lead < 60 ? 2.5 : lead < 125 ? 1.2 : 0) + 1.6 * pull(R.x);
      R.v += (want - R.v) * 0.08; R.x += R.v;
      if(R.v > 0.4 && frame % 4 === 0) burst(R.x + 6 + Math.random() * 8, C.ground(R.x) - 4, COL.wood[2], 1);
      if(R.x >= C.end){ R.on = false; R.gone = 1; burst(C.end, C.ground(C.end) - 3, COL.wood[2], 12); SND.sfx('drop'); } }
  }
  function rings(x, y, t, sp, reach, rgb, a){
    for(const off of [0, 22, 44]){ const r = (t - off) * sp; if(r <= 0 || r > reach) continue;
      ctx.strokeStyle = `rgba(${rgb},${(a * (1 - r / reach)).toFixed(3)})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(Math.round(x), Math.round(y), r, 0, 7); ctx.stroke(); } }
  // the rings, behind everything: his orange, as in the teaser; the answer pale and warm (Visual Dictionary: White)
  function drawBack(){ if(E.hail > 0) rings(E.hx, E.hy, E.hail, 1.6, 200, '255,150,60', 0.9); if(E.t >= 0) rings(E.x, E.y, E.t, EC.speed, EC.reach, '255,244,220', 0.75); }
  function draw(){
    if(!R.on && !R.gone) return;
    for(let x = Math.max(C.from + 24, Math.floor(camX)); x < Math.min(R.x, camX + VW); x++){ const g = C.ground(x);                  // the turned soil it leaves
      ctx.fillStyle = COL.wood[hash2(x, 3) < 0.5 ? 1 : 2]; ctx.fillRect(x, g - (hash2(x, 6) < 0.35 ? 1 : 0), 1, 2 + (hash2(x, 8) * 2 | 0)); }
    if(!R.on) return;
    const w = 27, h = 13 + Math.sin(frame / 9) * 1.2 + Math.min(2, R.v), cx = Math.round(R.x);
    for(let d = -w; d <= w; d++){ const x = cx + d, g = C.ground(x), k = 1 - d * d / (w * w), top = Math.round(g - h * k * (d < 0 ? 1 : 0.92));
      for(let y = top; y <= g; y++){ ctx.fillStyle = y === top ? PL_LEAF[0][2] : y < top + 3 ? PL_LEAF[0][1] : COL.wood[y & 1 ? 1 : 2]; ctx.fillRect(x, y, 1, 1); }
      if(hash2(x, 12) < 0.16 && k > 0.3){ ctx.fillStyle = COL.wood[0]; ctx.fillRect(x, top, 1, Math.ceil(h * k * 0.7)); } }           // cracks
  }
  reset();
  return {E, R, reset, tick, pull, drawBack, draw};
}
