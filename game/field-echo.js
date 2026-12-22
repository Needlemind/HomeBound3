// ═══ The echo and the ridge: what makes Barnes move on in the field (LEVEL_01.md) ═══
// Scott, 2026-12-22: "The pulse is the echo from HB2, the space jelly's method of communicating across vast distances."
// It picks up where HB2's teaser stopped: Moon pings, in orange rings, and something far off to the right answers, lower,
// in pale ones. Then it calls again by itself, every so often. Whatever it washes over leans towards it: grass, flowers,
// Moon. And the ship, once the vines have it, goes the same way: a ridge under the turf, surging each time the echo comes.
// The creepers haul it (Scott: "perhaps some creeper visualisation may help sell it"): lashed round its hull, nose and one fin
// breaking the surface, they throw themselves ahead, grip the ground, pull, and reach again. When it waits it sinks to its nose.
//
// fieldEcho(K, C) adds both to a fieldKit K. C: from (the ridge's start), end (where it goes too deep to see), ground(x).
// It gives back {E (the echo), R (the ridge), reset, tick, pull(x), drawBack, draw}. pull(x): 0 to 1, how hard it's leaning at x now.

const EC = {hail: 110, reply: 150, every: 540, speed: 3, reach: 560};      // frames: his ping, then its answer; then between calls. px a frame; px
function fieldEcho(K, C){
  const E = {}, R = {}, S = K.S;
  function reset(){ Object.assign(E, {n: 0, t: -1, next: EC.hail + EC.reply, hail: 0, x: 0, y: 0, hx: 0, hy: 0, clock: 0});
    Object.assign(R, {on: false, gone: 0, x: C.from, v: 0, wait: 0, up: 0, lines: [0, 1, 2, 3].map(i => ({ax: C.from + 40 + i * 9, fx: C.from + 20, t: 1}))}); }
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
      R.up += ((R.v > 0.5 ? 1 : 0.5) * Math.min(1, (C.end - R.x) / 70) - R.up) * 0.05;                       // (up as it moves; down as it waits, and at the last)
      for(const [i, l] of R.lines.entries()){                                                                // each gripping a spot until it's hauled past it, then flung ahead again
        if(l.t < 1) l.t = Math.min(1, l.t + 0.07); if(l.t < 1 && l.t + 0.07 >= 1) burst(l.ax, C.ground(l.ax) - 2, COL.wood[2], 2);
        if(l.t >= 1 && l.ax < R.x + 40 + i * 3 && R.lines.every(o => o === l || o.t > 0.45)){ l.fx = l.ax; l.ax = R.x + 78 + hash2(frame, i) * 26; l.t = 0; } }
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
    const cx = Math.round(R.x), g0 = C.ground(R.x), heave = Math.sin(frame / 9), tilt = 0.98 + heave * 0.03, pull1 = Math.min(1, R.v);
    const bx = cx - 14, by = g0 + 6 + (1 - R.up) * 26;                                                      // its foot, under the ground
    ctx.save(); ctx.beginPath(); ctx.rect(cx - 70, g0 - 80, 140, 80); ctx.clip(); ctx.translate(bx, by); ctx.rotate(tilt); ctx.drawImage(L1_SHIP, -20, -44);
    for(let v = 0; v < 4; v++) for(const [c, d] of [[COL.wood[0], 1], [COL.wood[2], 0]]){ ctx.strokeStyle = c; ctx.lineWidth = 1.6; ctx.beginPath();      // the lashings
      ctx.moveTo(-12, -12 - v * 7 + d); ctx.quadraticCurveTo(0, -9 - v * 7 + d + (v & 1 ? -5 : 4), 12, -14 - v * 7 + d); ctx.stroke(); }
    ctx.restore();
    // the haulers: from its neck, over, and down into the turf ahead; taut while it moves, sagging and twitching while it waits
    const nx = bx + Math.sin(tilt) * 34, ny = Math.min(g0 - 2, by - Math.cos(tilt) * 34);
    R.lines.forEach((l, i) => {
      const k = l.t * l.t * (3 - 2 * l.t), ax = l.fx + (l.ax - l.fx) * k, ay = C.ground(ax) - Math.sin(k * Math.PI) * 26;
      const mx = (nx + ax) / 2 + 4, my = Math.min(ny, ay) - 9 - i * 4 - (1 - pull1) * -5 + (l.t < 1 ? -8 : 0) + Math.sin(frame / (5 + i) + i) * (l.t < 1 ? 2 : 1);
      let lx = nx, ly = ny;
      for(let s = 1; s <= 12; s++){ const q = s / 12, x = (1 - q) * (1 - q) * nx + 2 * q * (1 - q) * mx + q * q * ax, y = (1 - q) * (1 - q) * ny + 2 * q * (1 - q) * my + q * q * ay;
        ctx.strokeStyle = COL.wood[s & 1 ? 1 : 2]; ctx.lineWidth = s < 7 ? 2.2 : 1.6; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(x, y); ctx.stroke();
        if(s % 3 === 0){ ctx.fillStyle = COL.wood[0]; ctx.fillRect(Math.round(x), Math.round(y) - 2, 1, 2); } lx = x; ly = y; }                                  // thorns
      ctx.fillStyle = COL.wood[2]; for(const d of [-2, 0, 2]) ctx.fillRect(Math.round(ax) + d, Math.round(ay) - (d ? 1 : 2), 1, 3); });                           // its grip
    // the turf it's pushing up, in front
    const w = 30, h = 7 + heave + pull1 * 2;
    for(let d = -w; d <= w; d++){ const x = cx + d, g = C.ground(x), k = 1 - d * d / (w * w), top = Math.round(g - h * k * (0.75 + hash2(x >> 1, 21) * 0.4));
      for(let y = top; y <= g; y++){ ctx.fillStyle = y === top && hash2(x >> 2, 5) < 0.55 ? PL_LEAF[0][1] : COL.wood[hash2(x, y) < 0.5 ? 1 : 2]; ctx.fillRect(x, y, 1, 1); } }
  }
  reset();
  return {E, R, reset, tick, pull, drawBack, draw};
}
