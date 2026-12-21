// ═══ Glow: the one way everything in HOMEBOUND 3 gives off light ═══
// The Visual Dictionary's Glow entry (VISUAL_DICTIONARY.md): light added to whatever is behind it ('lighter'), never
// painted on, so it keeps its colour over anything. Four settings, and only these change from one glow to the next:
//   size       how far it reaches, in pixels, from its centre
//   colour     '#rrggbb', from the glowing thing's own family
//   intensity  0 (none) to 1 (as bright as the game allows), at its heart
//   pulse      0 (still) to 1 (breathing very quickly): it swells and eases
// glow(x, y, G, phase) draws one at x, y in whatever space ctx is in; phase offsets the breath so a row of glows
// doesn't breathe in step. glowLevel(G, phase) is the brightness it's at now (0 to 1), for whatever else breathes with it.

const GLOW_BREATH = 0.35;                      // how far a pulse dips from full, at its lowest
const GLOW_RATE = 3;                           // breaths a second at pulse 1
function glowLevel(G, phase = 0){
  const p = G.pulse || 0; if(p <= 0) return 1;
  const t = frame / 60 * p * GLOW_RATE * 2 * Math.PI + phase;
  return 1 - GLOW_BREATH * (0.5 - 0.5 * Math.cos(t));
}
function glow(x, y, G, phase = 0){
  const a = Math.max(0, Math.min(1, (G.intensity ?? 0.5) * glowLevel(G, phase))); if(a <= 0 || !G.size) return;
  const [r, g, b] = hex(G.colour), rg = ctx.createRadialGradient(x, y, 0, x, y, G.size);
  rg.addColorStop(0, `rgba(${r},${g},${b},${a})`);
  rg.addColorStop(0.35, `rgba(${r},${g},${b},${a * 0.55})`);
  rg.addColorStop(1, `rgba(${r},${g},${b},0)`);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rg;
  ctx.fillRect(x - G.size, y - G.size, G.size * 2, G.size * 2); ctx.restore();
}
