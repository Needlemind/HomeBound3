// ═══ Level 4: the logs, and Moon's calling (LEVEL_04.md) ═══
// THE LOGS  the lake's moving platforms. Each goes over and back by itself, for ever, with a wait at both ends. He can stand on one, and it carries him. Nothing sets them off
//           and nothing stops them, so there's nothing to know but: get on. He can climb onto one out of the water as well, and Down won't drop him through it
// THE CALLS  he calls to her from his father's back, at every water. Nobody answers. Then, out in the last one, he calls as loudly as he can, and something does (level-04.js)
const L4G = {V: 1.15, WAIT: 80, UP: 5};
const L4_LOGS = LKS.waters.filter(w => w.log).map(w => { let na = w.a + 10, fb = w.b - 10; while(f1y(na) > LK.Y) na--; while(f1y(fb) > LK.Y) fb++; const W = w.log.w, five = w.log.from !== undefined, deep = w.a + 62, from = five ? deep + w.log.from : na + W / 2 + 14, to = w.log.to ? five ? deep + w.log.to : na + w.log.to - W / 2 : fb - W / 2 - 14;
  return {water: w, na, fb, w: W, from, to, x: from, v: 0, way: 1, wait: 0, dip: 0, held: null, box: {x: 0, y: -999, w: W, h: 5, t: 'p'}}; });          // (held: level 5's weed has hold of it)
for(const L of L4_LOGS) F1.colliders.push(L.box);
const l4Riding = () => P.grnd && P.on === 'p' && L4_LOGS.find(L => Math.abs(P.y + P.h - L.box.y) < 2 && P.x + P.w > L.box.x && P.x < L.box.x + L.w) || null;
function l4LogsStart(on){ for(const L of L4_LOGS){ L.x = L.from; L.v = L.wait = L.dip = 0; L.way = 1; L.held = null; L.box.x = L.x - L.w / 2; L.box.y = on ? LK.Y - L4G.UP : -999; } }
function l4LogsTick(){ const S = F1_S, ride = l4Riding();
  for(const L of L4_LOGS){ const to = L.way > 0 ? L.to : L.from, left = Math.abs(to - L.x); if(L.wait > 0) L.wait--; const v = L.wait > 0 || L.held ? 0 : L.way * Math.min(L4G.V, 0.12 + left * 0.05); L.v += (v - L.v) * 0.08;
    if(!L.wait && !L.held && left < 1){ L.v = 0; L.way = -L.way; L.wait = L4G.WAIT; } L.x += L.v; L.box.x = L.x - L.w / 2; const on = ride === L; L.dip += ((on ? 1 : 0) - L.dip) * 0.15; if(on) P.x += L.v; if(Math.abs(L.v) > 0.6 && S.four % 50 === 0 && l4See(L.x, L.w)) l4Ring(L.x + Math.sign(L.v) * L.w / 2, 0.6); } }

Object.assign(F1_C.moonDoes, {
  // on his father's pack, but leaning right out over the water; a call to it, and a listen
  ask(M, px0, py0){ const S = F1_S, k = TK.ease(M.t / 24) * (1 - TK.ease((M.t - 190) / 24)); M.x = px0 + (P.dir * 10) * k; M.y = py0 + 2 * k; if(M.t === 40){ SND.sfx('moonNear', {gain: 0.9}); S.note = 46; } if(M.t > 214) F1K.moon('pack'); return P.dir * 4 * k; },
  // in the open lake, up on his father's back, as loud as he can. And where the call came from is the two of them
  cry(M, px0, py0){ const S = F1_S; if(M.t === 6 || M.t === 58){ SND.sfx('moonNear', {gain: M.t === 6 ? 1.2 : 1.6}); S.note = 50; l4Ring(px0, 1.2); } M.x += (px0 + P.dir * 3 - M.x) * 0.5; M.y += (py0 - 9 - 3 * Math.abs(Math.sin(M.t / 6)) - M.y) * 0.6; if(M.t > 104) F1K.moon('pack'); return P.dir * 4; },
});
// where he calls to her by himself: once on each log, as it takes them out
function l4Calls(){ const S = F1_S, w = L4_LAST, m = l1Mid(), L = l4Riding(); if(S.cry) S.cry++; if(S.moon.mode !== 'pack' || S.over) return;
  if(!S.cry && m > w.b - L4H.CRY && m < w.b - 110){ S.cry = 1; F1K.moon('cry'); } else if(L && !S.asked.has(L) && Math.abs(L.v) > 0.8){ S.asked.add(L); F1K.moon('ask'); } }
// (how they're drawn: level-04-art.js)
