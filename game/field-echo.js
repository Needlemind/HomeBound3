// ═══ The echo and the ridge: what makes Barnes move on in the field (LEVEL_01.md) ═══
// Scott, 2026-12-22: "The pulse is the echo from HB2, the space jelly's method of communicating across vast distances."
// It picks up where HB2's teaser stopped: Moon pings, in orange rings, and something far off to the right answers, lower,
// in pale ones. Then it calls again by itself, every so often. Whatever it washes over leans towards it: grass, flowers,
// Moon. And the ship, once the vines have it, goes the same way: a ridge under the turf, surging each time the echo comes.
// The creepers haul it (Scott: "perhaps some creeper visualisation may help sell it"): her back and cockpit
// out of the ground, they stride along on her like a spider's legs, gripping the turf, hauling, and reaching again. When she waits she sinks.
//
// fieldEcho(K, C) adds both to a fieldKit K. C: from (the ridge's start), end (where it goes too deep to see), ground(x). Also,
// if wanted: every (frames between calls), hush() (true while nothing should call), and next {from, end, chase}: where it comes
// up again after that. On a chase it runs, and gets away from a player who's slow, though never out of reach for good.
// `runs`: [[from, to]]: there she outruns him: it calls, and she's hauled off at a speed he can't match. `snag`: where she's caught fast, and
// strains, till he's all but got to her; then she's torn free, and only just ahead of him from there on.
// It gives back {E (the echo), R (the ridge), reset, tick, pull(x), drawBack, draw}. pull(x): 0 to 1, how hard it's leaning at x now.

const EC = {hail: 110, reply: 150, every: 540, speed: 3, reach: 560};      // frames: his ping, then its answer; then between calls. px a frame; px
const RL = [[-40, 12], [-18, 30], [6, 14], [24, 34], [42, 26], [50, 44], [54, 58]];    // the ship's legs: each one's hip along her hull, and its stride
function fieldEcho(K, C){
  const E = {}, R = {}, S = K.S; let leg = C;
  function reset(){ leg = C; Object.assign(E, {n: 0, t: -1, next: EC.hail + EC.reply, hail: 0, x: 0, y: 0, hx: 0, hy: 0, clock: 0});
    ridge(); R.done = []; }
  function ridge(){ const C = leg; Object.assign(R, {on: false, broke: false, free: false, gone: 0, x: C.from, v: 0, wait: 0, up: 0, legs: RL.map(([hip, stride]) => ({ax: C.from + hip + stride, fx: C.from + hip, t: 1}))}); }
  // the wave comes in from the right; a place starts to lean as it arrives, and lets go again after a second
  function pull(x){ if(E.t < 0) return 0; const age = E.t - (E.x - x) / EC.speed; return age > 0 && age < 64 ? Math.sin(Math.PI * age / 64) : 0; }
  function tick(){
    const mid = l1Mid(); E.clock++; if(E.t >= 0) E.t++; if(E.hail > 0) E.hail++;
    if(E.clock === EC.hail){ E.hail = 1; E.hx = S.moon.x; E.hy = S.moon.y - 8; SND.sfx('pingMoon'); }
    if(E.clock === E.next){ E.t = 0; E.n++; E.x = camX + VW + 70; E.y = camY + 60; E.next += C.every || EC.every; if(C.hush && C.hush()) E.t = -1; else SND.sfx('pingFar'); }
    S.pull = pull(mid); S.pullAt = pull;
    // the ridge: off after the ship's gone under, past him (or beneath him), then never far ahead: it waits, heaving, till he comes
    if(!R.on && !R.gone && S.take >= 1 && ++R.wait > 40 && mid > leg.from - (leg.chase ? 150 : C.next ? 230 : 9999)){ R.on = true; SND.sfx('drop'); }
    if(R.on && leg.runs){ const run = leg.runs.some(([a, b]) => R.x > a && R.x < b); if(run && !R.broke) call(); R.broke = run; }     // it's called: and she's off, whether he keeps up or not
    const snagged = R.on && leg.snag && R.x >= leg.snag && !R.free; if(snagged && R.x - mid < 70){ R.free = true; SND.sfx('drop'); burst(R.x, C.ground(R.x) - 8, COL.wood[2], 16); }
    if(R.on){ const lead = R.x - mid, want = snagged ? 0.12 + 0.1 * Math.sin(frame / 7) : R.broke ? 3.1 : R.free ? (lead < 48 ? 2.9 : lead < 95 ? 2.04 : lead < 150 ? 1.7 : lead < 260 ? 0.8 : 0) : leg.chase ? (lead < 52 ? 2.9 : lead < 135 ? 2.02 : lead < 185 ? 1.5 : lead < 260 ? 0.8 : 0) : (lead < 66 ? 2.8 : lead < 104 ? 1.2 : 0) + (lead < 120 ? 1.6 * pull(R.x) : 0);
      R.v += (want - R.v) * 0.08; R.x += R.v;
      if(R.v > 0.4 && frame % 4 === 0) burst(R.x + 6 + Math.random() * 8, C.ground(R.x) - 4, COL.wood[2], 1);
      R.up += ((R.v > 0.5 ? 1 : 0.5) * Math.min(1, (leg.end - R.x) / 70) - R.up) * 0.05;                       // (up as it moves; down as it waits, and at the last)
      for(const [i, l] of R.legs.entries()){                                                                 // each foot holds its spot till she's hauled past it, then it's flung ahead again
        if(l.t < 1){ l.t = Math.min(1, l.t + 0.07 + Math.max(0, R.v - 2) * 0.05); if(l.t === 1) burst(l.ax, C.ground(l.ax) - 2, COL.wood[2], 2); }
        else if(l.ax < R.x + RL[i][0] - 6 && R.legs.filter(o => o.t < 1).length < 3){ l.fx = l.ax; l.ax = R.x + RL[i][0] + RL[i][1] + hash2(frame, i) * 14; l.t = 0; } }
      if(R.x >= leg.end){ R.on = false; R.gone = 1; burst(leg.end, C.ground(leg.end) - 3, COL.wood[2], 12); SND.sfx('drop');
        if(leg.next){ R.done.push([leg.from, leg.end]); leg = leg.next; ridge(); } } }
  }
  function rings(x, y, t, sp, reach, rgb, a){
    for(const off of [0, 22, 44]){ const r = (t - off) * sp; if(r <= 0 || r > reach) continue;
      ctx.strokeStyle = `rgba(${rgb},${(a * (1 - r / reach)).toFixed(3)})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(Math.round(x), Math.round(y), r, 0, 7); ctx.stroke(); } }
  // the rings, behind everything: his orange, as in the teaser; the answer pale and warm (Visual Dictionary: White)
  function drawBack(){ if(E.hail > 0) rings(E.hx, E.hy, E.hail, 1.6, 200, '255,150,60', 0.9); if(E.t >= 0) rings(E.x, E.y, E.t, EC.speed, EC.reach, '255,244,220', 0.75); }
  function draw(){
    if(K.ridgeDraw) return K.ridgeDraw(R, leg, C.ground);              // (a level's own: field-ridge.js)
    for(const [a, b] of [...R.done, ...(R.on || R.gone ? [[leg.from, R.x]] : [])]) for(let x = Math.max(a + 24, Math.floor(camX)); x < Math.min(b, camX + VW); x++){ const g = C.ground(x);   // the turned soil it leaves
      ctx.fillStyle = COL.wood[hash2(x, 3) < 0.5 ? 1 : 2]; ctx.fillRect(x, g - (hash2(x, 6) < 0.35 ? 1 : 0), 1, 2 + (hash2(x, 8) * 2 | 0)); }
    if(!R.on) return;
    const cx = Math.round(R.x), g0 = C.ground(R.x), heave = Math.sin(frame / 9), haul = Math.min(1, R.v), by = g0 + 24 + Math.round((1 - R.up) * 30);
    const legs = back => R.legs.forEach((l, i) => { if((i & 1) !== back) return;
      const [hip] = RL[i], k = l.t * l.t * (3 - 2 * l.t), hx = cx + hip, hy = Math.min(g0 + 2, by - 44 + Math.abs(hip - 10) * 0.22), ax = l.fx + (l.ax - l.fx) * k, ay = C.ground(ax) - Math.sin(k * Math.PI) * 24;
      creepLeg(hx, hy, hx + (ax - hx) * 0.45 + 2, Math.min(hy, ay) - 15 - (i * 5 % 9) - (l.t < 1 ? 9 : 0) + Math.sin(frame / (5 + i) + i) * (2 - haul), ax, ay, 1, 2.8);
      ctx.fillStyle = COL.wood[2]; for(const d of [-2, 0, 2]) ctx.fillRect(Math.round(ax) + d, Math.round(ay) - (d ? 1 : 2), 1, 3); });                   // its grip
    legs(1);
    ctx.save(); ctx.beginPath(); ctx.moveTo(cx - 100, g0 - 140); for(let x = cx - 100; x <= cx + 100; x += 4) ctx.lineTo(x, C.ground(x)); ctx.lineTo(cx + 100, g0 - 140); ctx.clip();
    ctx.translate(cx, by); ctx.rotate(Math.atan2(C.ground(cx + 45) - C.ground(cx - 45), 90) - 0.07 + heave * 0.012); ctx.drawImage(litSprite(KESTREL, LEVEL.shipLit ? LEVEL.shipLit() : null), -88, -63);
    for(const [o, lean] of [[-22, 5], [8, -6], [40, 4]]) for(const [c, d] of [[COL.wood[0], 1], [COL.wood[2], 0]]){                                      // lashed round and round
      ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(o + d, -10); ctx.quadraticCurveTo(o + lean + d, -30, o - lean * 0.6 + d, -47 + Math.abs(o) * 0.12); ctx.stroke(); }
    ctx.restore(); legs(0);
    // the turf she's pushing up, in front
    const w = 66, h = 6 + heave + haul * 2;
    for(let d = -w; d <= w; d++){ const x = cx + d, g = C.ground(x), k = Math.pow(1 - d * d / (w * w), 0.5), top = Math.round(g - h * k * (0.6 + hash2(x >> 1, 21) * 0.55));
      for(let y = top; y <= g; y++){ ctx.fillStyle = y === top && hash2(x >> 2, 5) < 0.55 ? PL_LEAF[0][1] : COL.wood[hash2(x, y) < 0.5 ? 1 : 2]; ctx.fillRect(x, y, 1, 1); } }
  }
  // call again now (for a moment that needs it)
  const call = () => { E.next = E.clock + 1; };
  reset();
  return {E, R, reset, tick, pull, call, drawBack, draw};
}
