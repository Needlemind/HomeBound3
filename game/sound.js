// ═══ Sound: what the engine asks for, answered by the music (engine/music.js, game/score.js) ═══
// The engine calls SND for music, sound effects, rain and the vista's duck. Music: a level's song is a piece in the
// score; its sections follow him through the level (LEVEL.music: [from x, section, sections that may go on there]),
// changing on the bar line. Sound effects: those the score gives a stinger (SCORE_STINGS) play it, in key and on the
// beat; the rest, and rain, are still silent (sound effects are the next piece of work).
const SND = {
  music: true,
  start(){ MUSIC.start(); if(!SND.loading && MUSIC.context){ SND.loading = true; const l = LEVELS[Math.max(1, lv)] || LEVELS[1]; if(l && l.song) MUSIC.load(l.song); } if(SND.want && !MUSIC.state.piece) SND.setSong(SND.want); },   // (the first gesture unlocks audio)
  sfx(name, o, p, vol = 1){
    if(mode === 'play' && LEVEL.foot && SCORE_FEET[LEVEL.foot][name]) for(const [inst, vel] of SCORE_FEET[LEVEL.foot][name]) MUSIC.tap(inst, vel * vol * (0.8 + Math.random() * 0.4));   // (his boots: at once, not on the beat)
    for(const s of SCORE_STINGS[name] || []) MUSIC.sting(s, o); },
  hit(name, vol = 1, which = 0){ for(const n of SCORE_HITS[name](vol, which)) MUSIC.tap(...n); },          // (one sound, at once: SCORE_HITS, game/score.js)
  // where the song is in its bar, 0 to 1, if it's one that a level moves in time with (its piece says so: breath); or null
  bar(){ const M = MUSIC.state, c = MUSIC.context, P = M.piece; if(!c || c.state !== 'running' || !P || !P.breath || P.sections[M.sec].quick) return null; const b = (M.beat - (M.beatT - c.currentTime) * P.bpm / 60) / P.beats; return b - Math.floor(b); },
  setSong(name){
    SND.want = name; MUSIC.duck(0); if(!MUSIC.context) return;      // (before the first gesture: played once it comes)
    if(!MUSIC.pieces[name]) return MUSIC.stop(1.5);
    MUSIC.play(name, {at: MUSIC.state.piece ? 'bar' : 'now', fade: 1.2});
  },
  rain(level, muffled){},
  duck(amount){ MUSIC.duck(amount * 0.35); if(amount > 0 && !SND.viewed){ SND.viewed = true; SND.sfx('view'); } },   // (a view: Moon's theme, once a level)
  toggleMusic(){ SND.music = !SND.music; MUSIC.setOn(SND.music); return SND.music; },
  // every frame: the section for where he is, and stingers for what he's just done
  cue(){
    if(mode !== 'play'){ SND.hid = false; return; }
    if(LEVEL !== SND.lev){ SND.lev = LEVEL; SND.viewed = false; SND.hid = false; }
    const Z = LEVEL.music, M = MUSIC.state;
    if(Z && M.piece && M.piece.name === SND.want){
      let z = Z[0]; for(const c of Z) if(P.x >= c[0]) z = c;
      const now = LEVEL.musicNow && LEVEL.musicNow(), to = now && M.piece.sections[now] ? now : z[2] && z[2].includes(M.sec) ? M.sec : z[1], waiting = M.pending && M.pending.section;
      if(!M.piece.sections[to]) return SND.hideCue();       // (a piece without the zones' sections, a sketch: left alone)
      const quick = (now || z[3]) && (!M.piece.whole || !!(M.piece.sections[to].quick || (M.piece.sections[M.sec] || {}).quick));                               // (something's happened: on the next beat. A place he's walked into: on the next bar)
      if(waiting ? waiting !== to : M.sec !== to) MUSIC.section(to, quick ? {at: 'beat', fade: 0.25} : {at: 'bar', fade: 1.5});
    }
    SND.hideCue();
  },
  hideCue(){ const h = isHidden(); if(h && !SND.hid) SND.sfx('hide'); SND.hid = h; },
};
