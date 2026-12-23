// ── Ground that does something: springs, and ground that gives ──
// For any level, and only looks after itself: a level says where they are, and draws them.
// SPRINGS  LEVEL.springs = [{x, y, up, half}]: x its middle, y the ground it stands on, up how fast it throws him (a jump is 8.5), half its half-width
//   (22 if not given). Coming down on one throws him up, out of a slide or a crouch. It keeps k, how far it's bent just now (1 to -1, dying away), and t, the
//   frames since it last threw him, for drawing it.
// GROUND THAT GIVES  LEVEL.gives = [{x, y, w, c}]: a piece of a ledge; c is its own collider (a platform, in LEVEL.colliders too). Stood on, it holds for GIVE.HOLD
//   frames, then it's gone; and once he's well away it's back, so nobody's ever cut off. It keeps t, the frames since he first stood on it (0: whole).
// FOOTING  LEVEL.footing = how many pixels of him must be on an edge for it to hold him. Standing with less, he slips off, so he's never stood on thin air.
//   Unset, a single pixel holds him.
// The level's behaviour can have onSpring(spring), onGive(piece) (he's stood on it) and onGone(piece) (it's fallen): sounds, dust. See ENGINE.md.
const GIVE = {HOLD: 15, BACK: 260, FAR: 200};
function groundReset(){ for(const s of LEVEL.springs || []){ s.k = 0; s.t = 99; } for(const g of LEVEL.gives || []){ g.t = 0; g.c.y = g.y; } }
function groundFooting(){ if(!LEVEL.footing || !P.grnd || Math.abs(P.vx) > 0.2 || P.push > 0 || K.ArrowLeft || K.ArrowRight || K.KeyA || K.KeyD) return;
  let a = 1e9, b = -1e9; const y = P.y + P.h; for(const p of LEVEL.colliders) if(p.x < P.x + P.w && p.x + p.w > P.x && p.y > y - 3 && p.y < y + 7){ a = Math.min(a, Math.max(P.x, p.x)); b = Math.max(b, Math.min(P.x + P.w, p.x + p.w)); }
  if(b <= a || b - a >= LEVEL.footing) return; const x = P.x + (a + b < 2 * P.x + P.w ? 0.7 : -0.7);
  if(!LEVEL.colliders.some(p => p.t === 'g' && ov(x, P.y, P.w, P.h - 3, p.x, p.y, p.w, p.h))) P.x = x; }
function groundTick(B){ groundFooting(); const m = P.x + P.w / 2, y = P.y + P.h;
  for(const s of LEVEL.springs || []){ s.t++; s.k = s.t < 60 ? Math.exp(-s.t / 13) * Math.cos(s.t / 3.2) : 0;
    if(s.t > 20 && Math.abs(m - s.x) < (s.half || 22) && y > s.y - 12 && y < s.y + 5 && P.vy >= 0 && P.push <= 0){ s.t = 0; P.slide = P.skim = 0; if(P.crouch && canStand()) setCrouch(false);
      P.vy = -s.up; P.grnd = false; P.jumped = true; setTouchCrouch(false); if(B.onSpring) B.onSpring(s); } }
  for(const g of LEVEL.gives || []){ if(!g.t){ if(P.grnd && Math.abs(y - g.y) < 1 && P.x + P.w > g.x && P.x < g.x + g.w){ g.t = 1; if(B.onGive) B.onGive(g); } continue; }
    g.t++; if(g.t === GIVE.HOLD){ g.c.y = -999; if(B.onGone) B.onGone(g); }
    if(g.t > GIVE.BACK && Math.abs(m - g.x) > GIVE.FAR){ g.t = 0; g.c.y = g.y; } } }
