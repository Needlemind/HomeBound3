// ═══ The jukebox: the levels' music, from the title, without playing the levels ═══
// Scott: "can we add the Jukebox functionality from HB2 into the main menu of HB3 please. I want to enjoy listening to the sounds of these levels."
// Its working is HOMEBOUND 2's (game/jukebox.js there): J on the title, or its line in the menu. Up and Down choose, Enter, Space or Right play, Esc or Left go back;
// on a phone swipe the list and tap a song. Under the list, the music's own spectrum. Leaving puts the title's song back. Every song is open from the start
// (HB2: "The music isn't a secret, it's to be enjoyed"). It's dressed as this game's menus are: silver and bronze, and no gold.
// What's different here: a level's music isn't one long song but parts, which the level moves between as things happen. So a song is a level's parts one after another, in
// the order he meets them, each as long as it takes to hear: [the piece's section, times round, what it's called]. Choosing the one that's playing goes on to its next part.
const JB_TRACKS = [
  {name: 'HOMEBOUND 3', note: 'THE THEME', piece: 'title', parts: [['open', 1, 'THE THEME']]},
  {name: 'KESTREL', note: 'LEVEL 1', piece: 'morning', parts: [['dawn', 1, 'MORNING'], ['trail', 1, 'THE TRAIL'], ['trail2', 1, 'FURTHER IN'], ['chase', 3, 'THE CHASE'], ['surge', 3, 'SHE\'S AWAY'], ['gone', 1, 'GONE']]},
  {name: 'GRASS', note: 'LEVEL 2', piece: 'morning', parts: [['gone', 1, 'THE HILLTOP'], ['under', 2, 'WITHOUT HIM'], ['walk', 1, 'TOGETHER'], ['trail2', 1, 'THE FIELD'], ['trail', 1, 'LOOKING BACK']]},
  {name: 'BOOTS', note: 'LEVEL 3', piece: 'morning', parts: [['water', 2, 'DUSK'], ['walk', 1, 'THE SNAPPERS'], ['lure', 1, 'THE BOOTS'], ['view', 2, 'THE RUN'], ['under', 1, 'THE LAKE'], ['night', 1, 'NIGHT'], ['dawn', 1, 'MORNING']]},
  {name: 'LAKE', note: 'LEVEL 4', piece: 'morning', parts: [['water', 2, 'THE WATER'], ['walk', 1, 'THE LEDGE'], ['view', 2, 'THE OPEN LAKE'], ['chase', 3, 'CAUGHT'], ['her', 2, 'SOMETHING GOLD'], ['still', 1, 'GONE'], ['dawn', 1, 'THE FAR BANK']]},
  {name: 'RIDGE', note: 'LEVEL 5', piece: 'ridge', parts: [['bank', 1, 'THE BANK'], ['weed', 2, 'THE WEED'], ['foot', 1, 'THE FOOT'], ['climb', 1, 'THE CLIMB'], ['shoulder', 1, 'THE SHOULDER'], ['sigh', 2, 'IT HOLDS ITS BREATH'], ['top', 1, 'THE TOP'], ['down', 1, 'THE WAY DOWN'], ['out', 1, 'IT BREATHES OUT']]},
  {name: 'ROCKS', note: 'LEVEL 6', piece: 'rocks', parts: [['thaw', 1, 'THE LAST OF THE LAKE'], ['frost', 1, 'FROST'], ['ice', 1, 'ICE'], ['snow', 1, 'SNOW'], ['summit', 1, 'THE BROW'], ['slide', 1, 'THE RIDE'], ['still', 1, 'SNOWED OVER']]},
  {name: 'IMMORTAL', note: 'HER PIECE', piece: 'immortal', parts: [['lure', 1, 'THE LURE'], ['rush', 1, 'THE RUSH'], ['turn', 1, 'THE TURN'], ['collapse', 1, 'THE COLLAPSE'], ['after', 1, 'AFTER']]},
  {name: 'THE PLANET', note: 'ITS PIECE', piece: 'planet', parts: null},
  {name: 'DARKNESS', note: 'ACT 3', piece: 'darkness', parts: [['dusk', 1, 'DUSK'], ['quarrel', 1, 'THE QUARREL'], ['gone', 1, 'MOON\'S GONE'], ['alone', 1, 'ALONE']]},
  {name: 'THE PLAYGROUND', note: 'TEST PIECE', piece: 'playground', parts: [['dawn', 1, 'DAWN'], ['walk', 1, 'WALKING'], ['under', 1, 'UNDERGROUND'], ['water', 2, 'WATER'], ['view', 1, 'THE VIEW']]},
];
for(const T of JB_TRACKS) if(!T.parts) T.parts = Object.keys(MUSIC.pieces[T.piece].sections).map((s, i) => [s, 1, 'PART ' + (i + 1)]);
const jbLen = (T, i) => MUSIC.seconds(T.piece, T.parts[i][0]) * T.parts[i][1], jbTotal = T => T.parts.reduce((s, _, i) => s + jbLen(T, i), 0);

const JB = {cur: 0, playing: 0, part: 0, round: 0, beat: 0, loud: 0, scroll: 0, vel: 0, drag: null, peaks: new Float32Array(32), bins: new Uint8Array(256)};
function openJukebox(){ mode = 'jukebox'; titleT = 0; Object.assign(JB, {cur: 0, scroll: 0, vel: 0, drag: null, loud: 0}); JB.peaks.fill(0); jbStart(0, 0, MUSIC.state.piece && MUSIC.state.piece.name === 'title'); }
// (already: the title's theme is playing as he comes in, so it's left to go on)
function jbStart(i, part, already){ const T = JB_TRACKS[i]; Object.assign(JB, {playing: i, part, round: 0, beat: 0}); SND.want = T.piece; MUSIC.duck(0); if(!already && MUSIC.context) MUSIC.play(T.piece, {at: 'now', section: T.parts[part][0], fade: 0.8}); }
function jukePlay(i){ if(!JB_TRACKS[i]) return; if(!SND.music){ SND.toggleMusic(); showToast('MUSIC ON'); if(i === JB.playing) return; }          // choosing a song is asking to hear it
  jbStart(i, i === JB.playing ? (JB.part + 1) % JB_TRACKS[i].parts.length : 0); }
function jukeLeave(){ mode = 'title'; titleT = 0; if(JB_TRACKS[JB.playing].piece === GAME.titleSong) return; SND.want = GAME.titleSong; if(MUSIC.context) MUSIC.play(GAME.titleSong, {at: 'now', fade: 0.8}); }        // (at once: not at the end of the bar)
// which part it's in: each goes round its number of times, and the next is asked for at the end of the last of them, so they join as they do in the level
function jbConduct(){ const M = MUSIC.state, T = JB_TRACKS[JB.playing], next = (JB.part + 1) % T.parts.length; if(!M.piece || M.piece.name !== T.piece || M.hold) return;          // (M.hold: its instruments are still loading, and it'd begin at whatever it was asked for next)
  if(M.sec !== T.parts[JB.part][0]){ if(M.sec === T.parts[next][0]){ JB.part = next; JB.round = 0; JB.beat = M.beat; } return; }
  if(M.beat < JB.beat){ JB.round++; if(T.parts.length === 1) JB.round = 0; } JB.beat = M.beat;
  if(T.parts.length > 1 && JB.round >= T.parts[JB.part][1] - 1 && !M.pending) MUSIC.section(T.parts[next][0], {at: 'end', fade: 1}); }
const jbAt = () => { const T = JB_TRACKS[JB.playing], M = MUSIC.state, s = T.parts[JB.part][0]; let t = 0; for(let i = 0; i < JB.part; i++) t += jbLen(T, i); const S = MUSIC.pieces[T.piece].sections[s], one = MUSIC.seconds(T.piece, s); return t + one * (JB.round + JB.beat / (S.bars * (S.beats ?? MUSIC.pieces[T.piece].beats))); };

// the list, on a scroll: the keys move the choice and it follows; a finger drags it, and a tap plays
const JB_L = () => TOUCH ? {top: 28, pitch: 15, h: 14, vis: 6} : {top: 30, pitch: 11, h: 10, vis: 8}, JB_X = 48, JB_W = VW - 96;
const jbClock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`, jbMax = () => Math.max(0, JB_TRACKS.length - JB_L().vis), jbClamp = v => Math.max(0, Math.min(jbMax(), v));
function jbFollow(){ const L = JB_L(); if(JB.cur < JB.scroll + 1) JB.scroll = jbClamp(JB.cur - 1); else if(JB.cur > JB.scroll + L.vis - 2) JB.scroll = jbClamp(JB.cur - L.vis + 2); JB.vel = 0; }
const jbRowAt = p => { const L = JB_L(); if(p.x < JB_X - 14 || p.x > JB_X + JB_W + 14 || p.y < L.top || p.y >= L.top + L.vis * L.pitch) return -1; const i = Math.floor((p.y - L.top) / L.pitch + JB.scroll); return i < JB_TRACKS.length ? i : -1; };
const JB_BACK = () => TOUCH ? {x: 6, y: 4, w: 44, h: 14} : {x: (VW - 44) >> 1, y: 171, w: 44, h: 11};
MODES.jukebox = {
  wheel(d){ JB.vel = 0; JB.scroll = jbClamp(JB.scroll + d); },
  update(){ titleT++; if(toastT > 0) toastT--; jbConduct(); if(!JB.drag && JB.vel){ JB.scroll = jbClamp(JB.scroll + JB.vel); JB.vel *= 0.9; if(Math.abs(JB.vel) < 0.01) JB.vel = 0; } },
  key(e){ const k = e.code, n = JB_TRACKS.length; if(e.repeat && !/Arrow(Up|Down)/.test(k)) return;
    if(k === 'Escape' || k === 'ArrowLeft' || k === 'KeyJ') jukeLeave();
    else if(k === 'ArrowUp' || k === 'KeyW'){ JB.cur = (JB.cur + n - 1) % n; jbFollow(); } else if(k === 'ArrowDown' || k === 'KeyS'){ JB.cur = (JB.cur + 1) % n; jbFollow(); }
    else if(k === 'Enter' || k === 'Space' || k === 'ArrowRight') jukePlay(JB.cur); else if(k === 'KeyM') showToast(SND.toggleMusic() ? 'MUSIC ON' : 'MUSIC OFF'); },
  down(e){ if(e.target !== c) return; const p = canvasXY(e); if(jbRowAt(p) >= 0) JB.drag = {y0: p.y, s0: JB.scroll, moved: false, v: 0}; },                    // a finger on the list: a tap, or the start of a drag
  move(e){ const D = JB.drag; if(!D) return; const p = canvasXY(e); if(Math.abs(p.y - D.y0) > 3) D.moved = true; if(D.moved){ const s = jbClamp(D.s0 - (p.y - D.y0) / JB_L().pitch); D.v = s - JB.scroll; JB.scroll = s; } },
  tap(e){ const D = JB.drag; JB.drag = null; if(D && D.moved){ JB.vel = Math.max(-0.6, Math.min(0.6, D.v)); return; } if(e.target !== c) return;
    const p = canvasXY(e); if(inBox(p, JB_BACK(), 3)) return jukeLeave(); const i = jbRowAt(p); if(i >= 0){ JB.cur = i; jukePlay(i); } },
  draw(){ const t = titleT, L = JB_L(), listH = L.vis * L.pitch;
    GAME.drawStars(t); dimTitleBg(t); drawMenuHeading('JUKEBOX', t);
    ctx.save(); ctx.beginPath(); ctx.rect(0, L.top, VW, listH); ctx.clip();
    JB_TRACKS.forEach((T, i) => { const y = Math.round(L.top + (i - JB.scroll) * L.pitch); if(y <= L.top - L.pitch || y >= L.top + listH) return;
      const ty = y + ((L.h - 5) >> 1), sel = i === JB.cur, on = i === JB.playing, len = jbClock(jbTotal(T));
      if(sel || TOUCH){ ctx.fillStyle = sel ? FRM.sel : FRM.bg + '0.55)'; ctx.fillRect(JB_X, y, JB_W, L.h); if(sel){ ctx.fillStyle = FRM.bronze[(t >> 4) & 1 ? 2 : 0]; ctx.fillRect(JB_X, y + L.h - 1, JB_W, 1); } }
      px(String(i + 1).padStart(2, '0'), JB_X + 4, ty, FRM.bronze[1]); px(T.name, JB_X + 22, ty, on ? FRM.bronze[3] : FRM.text);
      px(len, JB_X + JB_W - 4 - textW(len), ty, on ? FRM.bronze[3] : FRM.help); px(T.note, JB_X + JB_W - 34 - textW(T.note), ty, on ? FRM.bronze[2] : FRM.silver[3]);
      if(on && SND.music) for(let k = 0; k < 3; k++){ const h = 2 + Math.round(Math.abs(Math.sin(t * 0.18 + k * 1.7)) * 4); ctx.fillStyle = FRM.bronze[2]; ctx.fillRect(JB_X - 10 + k * 3, ty + 6 - h, 2, h); } });       // playing: three little bars, bouncing
    ctx.restore();
    if(JB_TRACKS.length > L.vis){ const bx = JB_X + JB_W + 6, th = Math.max(8, Math.round(listH * L.vis / JB_TRACKS.length)), ty = L.top + Math.round((listH - th) * JB.scroll / jbMax()); ctx.fillStyle = FRM.silver[4]; ctx.fillRect(bx, L.top, 2, listH); ctx.fillStyle = JB.drag && JB.drag.moved ? FRM.bronze[2] : FRM.silver[2]; ctx.fillRect(bx, ty, 2, th); }
    // now playing: which part of it, and how far through
    const T = JB_TRACKS[JB.playing], y0 = L.top + listH + 5, w = 150;
    if(!SND.music) pxc(TOUCH ? 'MUSIC OFF. TAP A SONG TO TURN IT ON' : 'MUSIC OFF. M TO TURN IT ON', y0, FRM.bronze[3]);
    else { pxc(`${T.name}${T.parts.length > 1 ? '   ' + T.parts[JB.part][2] : ''}   ${jbClock(jbAt())} / ${jbClock(jbTotal(T))}`, y0, FRM.bronze[3]);
      let x = (VW - w) >> 1; const all = jbTotal(T), done = jbAt(), x0 = x; T.parts.forEach((_, i) => { const pw = w * jbLen(T, i) / all; ctx.fillStyle = FRM.silver[4]; ctx.fillRect(Math.round(x), y0 + 9, Math.max(1, Math.round(pw) - 1), 1); x += pw; }); ctx.fillStyle = FRM.bronze[2]; ctx.fillRect(x0, y0 + 9, Math.round(w * Math.min(1, done / all)), 1); }          // (a line, broken where the parts join)
    // the spectrum: 32 bars over the music's bands, low to high, their peaks falling slowly
    const live = MUSIC.spectrum(JB.bins), n = 32, bw = 6, gap = 2, sx = (VW - n * (bw + gap) + gap) >> 1, hmax = TOUCH ? 28 : 26, base = y0 + 14 + hmax;
    const bands = Array.from({length: n}, (_, i) => { const lo = Math.round(Math.pow(100, i / n)), hi = Math.max(lo, Math.round(Math.pow(100, (i + 1) / n)) - 1); let m = 0; if(live) for(let k = lo; k <= hi; k++) m = Math.max(m, JB.bins[k]); return m; });
    JB.loud = Math.max(...bands, JB.loud * 0.997); const full = Math.max(110, JB.loud * 1.08);                                    // (a slow gain, so a quiet song and a loud one both move)
    for(let i = 0; i < n; i++){ const h = Math.round(Math.min(1, bands[i] / full) * hmax), x = sx + i * (bw + gap); JB.peaks[i] = Math.max(h, JB.peaks[i] - 0.35);
      for(let y = 0; y < h; y++){ const k = y / hmax; ctx.fillStyle = k < 0.3 ? FRM.bronze[0] : k < 0.55 ? FRM.bronze[1] : k < 0.8 ? FRM.bronze[2] : FRM.bronze[3]; ctx.fillRect(x, base - 1 - y, bw, 1); }
      ctx.fillStyle = FRM.silver[1]; ctx.fillRect(x, base - 2 - Math.round(JB.peaks[i]), bw, 1); ctx.fillStyle = FRM.silver[4]; ctx.fillRect(x, base, bw, 1); }
    if(!live) pxc(TOUCH ? 'TAP A SONG FOR SOUND' : 'PRESS ANY KEY FOR SOUND', base - 14, FRM.help);
    drawBox(JB_BACK(), 'BACK', false, t); pxc(TOUCH ? 'TAP A SONG TO PLAY IT, AGAIN FOR ITS NEXT PART' : 'UP DOWN CHOOSE   ENTER PLAY, AGAIN FOR NEXT PART   ESC BACK', 188, FRM.help);
    if(toastT > 0){ const tw = textW(toast) + 8; ctx.fillStyle = FRM.bg + '0.9)'; ctx.fillRect((VW - tw) >> 1, base - 18, tw, 11); pxc(toast, base - 15, FRM.text); }
  },
};
