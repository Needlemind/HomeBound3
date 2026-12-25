// ═══ Level 6: its art, a rough one ═══
//   THE JAWS      level 3's plant, a shade brighter: it strikes. Its hood comes down by itself while its other half's still in the ground
//   THE MOUNTAINS far off, ahead, and nearer all the way. Scott: "Please don't make the distant mountain personified. It has to feel like the planet moving, not a creature." So it's a fault in
//                 the land. Two great blocks of the one range, a crack between them: and once, slowly, one goes down and the other comes up past it. Dust off the crack; and it stops. No shape
//                 of anything, and nothing gets up
const l6Jaw = (j, part) => { const J = JW, k = j.stop ? 3 : [0, 1, 2, 0, 2, 1][j.i % 6], q = v => Math.max(0, Math.min(23, Math.round(v * 20))), hot = j.stop ? j.hot : j.hot || 2, tell = !j.stop && j.hot === 1 && j.o < 0.9 && j.o > 0.2 ? (frame >> 1) % 2 : 0, a = l3JawArt(q(j.o), hot === true ? 1 : hot, k, q(j.m)), flip = hash2(j.i, 43) < 0.45, y = j.g - J.G, x = j.x - J.X + (j.q ? j.q % 4 < 2 ? 1 : -1 : tell * 0.34);
  ctx.save(); if(flip){ ctx.translate(2 * j.x + 1, 0); ctx.scale(-1, 1); } if(part) ctx.drawImage(a, 0, J.G - 2, J.W, 6, x, y + J.G - 2, J.W, 6); else ctx.drawImage(a, x, y); ctx.restore(); };

// (at: where the crack is on the screen, clear of the stacks in front at the end, on any width)
const M6 = {k: 0.015, W: 250, H: 64, at: 252, down: 15, up: 13, over: 7, F: 0.5};
// the range: beds of rock, tipped up; a long slope to the top of it, and broken ground beyond. Its line's unbroken, until it isn't
const M6_CREST = u => { const r = (f, s) => { const v = u * f + s, i = Math.floor(v), t = v - i; return hash2(i, 97) * (1 - t) + hash2(i + 1, 97) * t; }, h = u < 0.56 ? 0.2 + 0.7 * Math.pow(u / 0.56, 0.85) : 0.9 - 0.62 * Math.pow((u - 0.56) / 0.44, 1.15); return h + 0.13 * (r(13, 1) - 0.5) + 0.09 * (r(31, 5) - 0.5); };
const m6Fault = y => M6.W * M6.F + (M6.H - y) * 0.22 + Math.sin(y * 0.33) * 1.6 + Math.sin(y * 0.9) * 0.7;
// a block of it: side 0, this side of the crack; 1, the far side, that goes up behind it, its broken face in shadow
const l6Block = side => faGet('m6' + side, () => { const {W, H} = M6, T = new Pix(W, H + 30), L = faLight(), C = L.lakes[1].pal;
  const brink = Math.round(W * M6.F + H * 0.2), flat = Math.round(H - H * M6_CREST(brink / W)) + 1;              // (its top's flat, and its edge sheer: a rounded one looked like a head behind a shoulder)
  for(let x = 0; x < W; x++){ const u = x / W, end = Math.min(1, Math.min(x, W - x) / 40), top = side && x < brink ? flat + Math.round((brink - x) * -0.12) : Math.round(H - H * M6_CREST(u) * Math.pow(end, 0.8)), slope = M6_CREST(u + 0.012) - M6_CREST(u - 0.012);
    for(let y = Math.max(0, top); y < H + 30; y++){ const f = m6Fault(y) - x; const e = x - (W * M6.F + (H - y) * 0.22 - 15) - (hash2(y >> 3, 96) < 0.5 ? 1 : 0); if(side ? e < 0 : f < 0) continue;              // (e: in from the broken edge, that's dead straight)
      const d = y - top, bed = Math.sin((y - (x - W / 2) * -0.36 + Math.sin(x * 0.06) * 3) * 0.62), gully = Math.sin(x * 0.5 + Math.sin(y * 0.17) * 1.8);
      T.set(x, y, side && f > 0 ? ramp(C, 0.2 + (bed > 0.5 ? -0.16 : bed < -0.6 ? 0.16 : 0) + (e < 1.5 ? 0.22 : 0) + (d < 1.5 ? 0.4 : 0), x, y) : ramp(C, 0.42 + slope * L.side * 1.7 - d / 260 + (d < 1.5 ? 0.3 : 0) + (bed > 0.6 ? -0.16 : bed < -0.8 ? 0.12 : 0) + (gully > 0.75 ? -0.1 : 0), x, y)); } }
  return T.done(); });
const m6Puff = (x, y, r, a, col) => { const q = ctx.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${col},${a})`); q.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = q; ctx.fillRect(x - r, y - r, r * 2, r * 2); };
F1.beyond = (L, cx, lift) => { const S = F1_S; if(!S.six) return; const s = S.shift || 0, hz = laAt(L.lakes[0], lift), at = v => Math.round(v * SCALE) / SCALE, X = M6.at + (VW - 320) * 0.1 - M6.W * M6.F - 8 + (F6.marks.look - VW / 2 - cx) * M6.k, Y = hz - M6.H + 5, o = laLook(L, {blur: 1, haze: 0.14}), M = hex(L.mist);
  if(X > viewBox()[2]) return; ctx.save(); ctx.beginPath(); ctx.rect(viewBox()[0], -999, 4000, 999 + hz + 2); ctx.clip(); depthDraw(l6Block(1), at(X - M6.over * s), at(Y - M6.up * s), o); depthDraw(l6Block(0), at(X), at(Y + M6.down * s), o); ctx.restore();
  // the dust: up out of the crack, and rolling out along the foot of it
  const t = S.over - L6.END.SHIFT; if(t > 0 && t < 560) for(let i = 0; i < 44; i++){ const a = t - i * 8, foot = i % 3 === 0; if(a < 0 || a > 200) continue; const y0 = foot ? M6.H - 4 : 6 + hash2(i, 31) * 50, x = X + m6Fault(y0) - 2 + (foot ? (hash2(i, 33) - 0.5) * a * 0.7 : 4 + a * (0.04 + 0.1 * hash2(i, 33))); m6Puff(x, Y + y0 - a * (foot ? 0.02 : 0.06), 3 + a * 0.065, 0.62 * Math.sin(a / 200 * Math.PI), '244,234,238'); }
  // and the mist it stands in, always
  ctx.save(); ctx.translate(X + M6.W / 2, hz + 1); ctx.scale(1, 0.11); m6Puff(0, 0, M6.W * 0.62, 0.9, M); ctx.restore(); };
