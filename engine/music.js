// ═══ Music: instruments, pieces, and a conductor that keeps time ═══
// The engine's music, for any game: it knows nothing of HOMEBOUND 3's songs (game/score.js) or its sounds.
//
// INSTRUMENTS  MUSIC.instrument(name, def). A def is a recorded one, {sample: 'piano'} (its notes in samples/piano.js,
//   loaded the first time a piece uses it), or a made one, {synth: 'pluck' | 'lead' | 'choir' | 'bass' | 'beat' | 'pad'}.
//   And for the psychedelic: 'sitar' (symp: its sympathetic strings' notes), 'tabla' (made; see SYNTHS). An
//   instrument's fx are its effects (see fx()); reverse: true plays a recorded one backwards (see backwards()).
//   The synth set: 'poly' (an analogue polysynth: brass, strings, a pluck, by its envelopes), 'fm' (electric piano;
//   bells with ratio 3.5 and ring), 'organ' (drawbars, a rotating speaker), 'mono' (a bass that glides), 'drone'.
//   A recorded kit (samples/perc.js: its file says {kit: true}) plays a drum for each note number, as recorded: the
//   take nearest the velocity's strength, a different take each hit. 'beat' is a made kick (36) and hi-hats (42, 46). Either
//   can have gain, pan (-1 left to 1 right), attack, release (seconds), reverb (how much goes to the hall, 0 to 1), and
//   a synth its own settings (see SYNTHS). Recorded notes are repitched from the nearest one recorded; held notes loop.
// PIECES  MUSIC.piece(name, {bpm, beats (a bar's), key (the tonic, a MIDI note), mode, start, sections}). A section:
//   {bars, next (the section after it; itself if not given), key, mode (if not the piece's), tracks: [{inst, notes}]}.
//   A track can also have pan (-1..1, in place of its instrument's), late (seconds behind the beat) and detune (cents):
//   two tracks playing the same part, one left and one right, a few ms and cents apart, sound like two players.
//   A note is [beat, pitch, length, velocity]: beat from the section's start (0 is its first), length in beats,
//   velocity 0 to 1 (0.8 if not given); pitch a MIDI number. Sections loop, so a piece plays until it's changed.
// TRANSITIONS  MUSIC.play(name, {at, section, fade}): change piece, or MUSIC.section(name, {at, fade}): change section.
//   at: 'now', 'beat' (the next beat), 'bar' (the next bar line, the default) or 'end' (when the section ends).
//   A section can have its own bpm and beats (a piece in movements), drift and tapeStop (see drift()).
//   Asking for the section already playing calls off a change still waiting. A section's sting (0..1, 1 if not given)
//   is how loud stingers play in it: a near-silent section wants them near-silent too.
//   Notes still sounding from before fade over `fade` seconds (0.6 if not given): tails, not cuts.
// STINGERS  MUSIC.stinger(name, {inst, notes: [[beat, degree, length, velocity]], octave, duck}): a short phrase
//   written in scale degrees (1 the tonic, 8 the tonic an octave up; 1.5 a sharpened 1, 2.5 a sharpened 2...). It's
//   played in the key and mode of what's playing, on the next beat: MUSIC.sting(name, {at}). duck: how far the music
//   dips under it (0 to 1).
// SMALL SOUNDS  MUSIC.tap(instrument, velocity, note, length): one note at once, not on the beat, for something that must sound the moment it happens.
// LISTENING  MUSIC.spectrum(bins): how loud it is just now, low to high. MUSIC.seconds(piece, section): how long a section lasts, once round.
// LEITMOTIFS  MUSIC.motif(name, [[beat, degree, length, velocity]]) defines a theme in scale degrees;
//   MUSIC.theme(name, {key, mode, octave, at, speed}) gives its notes, ready for a track, in any key and mode, from beat
//   `at`, `speed` times as fast (2: twice). A stinger can quote one: {motif: 'moon'} in place of notes.
// The engine's own needs (SND, in game/sound.js) are met from here: start() on the first touch, the level's song.
// Time is the audio clock's, not frames: notes are queued LOOKAHEAD seconds ahead, so a stalled frame never makes
// the music stumble. MUSIC.render(seconds, script) plays the same into an offline buffer (tests, demos).

var MUSIC_SAMPLES = window.MUSIC_SAMPLES || {};       // samples/<name>.js fill it in

const MUSIC = (() => {
  const LOOKAHEAD = 0.2, TICK = 25;                 // queue notes this far ahead, checking this often (ms)
  const TAPE = 0.03;                                 // the tape stage's resting delay (seconds; see graph())
  const MODES = {major: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10], dorian: [0, 2, 3, 5, 7, 9, 10],
    mixolydian: [0, 2, 4, 5, 7, 9, 10], lydian: [0, 2, 4, 6, 7, 9, 11], phrygian: [0, 1, 3, 5, 7, 8, 10]};
  const INST = {}, PIECES = {}, STINGERS = {}, MOTIFS = {}, SAMPLES = {};   // SAMPLES: decoded notes, by sample name
  let ac = null, out = null;                         // the audio context, and the graph (see graph())
  const M = {piece: null, sec: null, beat: 0, beatT: 0, playing: false, pending: null, stings: [], voices: [], on: true,
    log: null, samplePath: 'samples/'};
  let timer = null, NOW = null;                     // NOW: while rendering offline, the time its script is at

  // ── degrees and keys ──
  // degree 1..7 (and on: 8 is 1 an octave up, 0 is 7 an octave down); x.5 sharpens it a semitone
  function degree(d, key, mode){
    const sc = MODES[mode] || MODES.major, sharp = d % 1 ? 1 : 0, n = Math.floor(d) - 1;
    const oct = Math.floor(n / 7), i = ((n % 7) + 7) % 7;
    return key + oct * 12 + sc[i] + sharp;
  }
  const keyOf = () => { const P = M.piece, S = P && P.sections[M.sec]; return P ? {key: (S && S.key) ?? P.key, mode: (S && S.mode) || P.mode || 'major'} : {key: 60, mode: 'major'}; };

  // ── the graph: instruments → (dry, and a hall) → the music bus → a gentle compressor and limiter → out ──
  function graph(ctx){
    const master = ctx.createGain(); master.gain.value = 0.9;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 3; comp.attack.value = 0.02; comp.release.value = 0.25;
    const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -4; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.001; lim.release.value = 0.12;
    const music = ctx.createGain(), duck = ctx.createGain(), sting = ctx.createGain();
    const hall = ctx.createConvolver(); hall.buffer = hallIR(ctx, 2.8); const hallIn = ctx.createGain(); hallIn.gain.value = 1;
    const pre = ctx.createGain(), clip = ctx.createWaveShaper(); pre.gain.value = 0.5; clip.curve = softClip();   // (a last, soft ceiling: never past 1)
    // the tape: the music runs through a short delay whose length can wander (wow: the pitch wobbles), grow (drag: it
    // sags) or run away (a tape stop). Untouched, it's a fixed 30ms and changes nothing.
    const wob = ctx.createDelay(5), wl = ctx.createOscillator(), wd = ctx.createGain(), wg = ctx.createGain();
    wob.delayTime.value = TAPE; wl.frequency.value = 0.45; wd.gain.value = 0; wl.connect(wd); wd.connect(wob.delayTime); wl.start(0);
    music.connect(wob); wob.connect(wg); wg.connect(duck); duck.connect(comp); sting.connect(comp); hallIn.connect(hall); hall.connect(comp);
    comp.connect(lim); lim.connect(master); master.connect(pre); pre.connect(clip); clip.connect(ctx.destination);
    return {ctx, master, music, duck, sting, hall: hallIn, wob, wl, wd, wg, echoes: []};
  }
  // the ceiling: in at half (so -1..1 here is -2..2 of sound), out straight up to 0.8, then bending to meet 1 by 2
  let CLIP = null;
  function softClip(){ if(CLIP) return CLIP; CLIP = new Float32Array(2049);
    for(let i = 0; i < 2049; i++){ const x = (i / 1024 - 1) * 2, a = Math.abs(x);
      CLIP[i] = Math.sign(x) * (a < 0.8 ? a : 0.8 + 0.2 * Math.tanh((a - 0.8) / 0.2)); } return CLIP; }
  function hallIR(ctx, sec){                         // a hall: two channels of noise, dying away, darker as it dies
    const n = Math.floor(sec * ctx.sampleRate), b = ctx.createBuffer(2, n, ctx.sampleRate); let s = 12345;
    const R = () => ((s = (s * 16807) % 2147483647) / 2147483647) * 2 - 1;
    for(let c = 0; c < 2; c++){ const d = b.getChannelData(c); let y = 0;
      for(let i = 0; i < n; i++){ const t = i / ctx.sampleRate, k = 0.5 + 0.45 * Math.exp(-t * 3);   // (the filter closing)
        y += k * (R() - y); d[i] = y * Math.exp(-t * 6.9 / sec) * (i < ctx.sampleRate * 0.012 ? i / (ctx.sampleRate * 0.012) : 1); } }
    return b;
  }

  // ── recorded instruments: samples/<name>.js holds MUSIC_SAMPLES[name] = {notes: [{m, d (mp3, base64), ls, le}]} ──
  // Loaded by a <script> (it works from the files on disk, where fetch doesn't), decoded once.
  function loadSample(name){
    if(SAMPLES[name]) return SAMPLES[name].ready;
    const S = SAMPLES[name] = {notes: null};
    S.ready = new Promise(res => {
      const go = () => { try { S.kit = !!MUSIC_SAMPLES[name].kit; decodeAll(name).then(n => { S.notes = n; res(n); }, () => res(S.notes = [])); } catch(e){ res(S.notes = []); } };   // (a bad file: silent, never stuck)
      if(MUSIC_SAMPLES[name]) return go();
      const el = document.createElement('script'); el.src = M.samplePath + name + '.js'; el.onload = go; el.onerror = () => res(S.notes = []);
      document.head.appendChild(el);
    });
    return S.ready;
  }
  function decodeAll(name){
    const ctx = ac || new OfflineAudioContext(1, 1, 44100);
    return Promise.all(MUSIC_SAMPLES[name].notes.map(n => {
      const bin = atob(n.d), u = new Uint8Array(bin.length); for(let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
      return new Promise((ok, no) => ctx.decodeAudioData(u.buffer, ok, no)).then(buf => {
        // a decoder may add silence before the sound; the sound was cut to start 5ms in, so find it and start there
        const d = buf.getChannelData(0); let pk = 0; for(let i = 0; i < d.length; i++) pk = Math.max(pk, Math.abs(d[i]));
        let on = 0; while(on < d.length && Math.abs(d[on]) < pk * 0.05) on++;
        const off = Math.max(0, on / buf.sampleRate - 0.005);
        return {m: n.m, lv: n.lv, buf, off, ls: n.ls != null ? n.ls + off : null, le: n.le != null ? n.le + off : null};
      });
    })).then(a => a.sort((x, y) => x.m - y.m));
  }
  const nearest = (notes, m) => notes.reduce((b, n) => Math.abs(n.m - m) < Math.abs(b.m - m) ? n : b, notes[0]);

  // ── made instruments ──
  // pluck: a plucked string (Karplus-Strong: a burst of noise round a loop the length of one cycle, softened each time
  // round), made once per pitch and kept. bright 0..1, decay (seconds to fade 60dB), pick (0..0.5: where it's plucked)
  const PLUCK = new Map();
  function pluckBuf(midi, o){
    const k = midi + '|' + o.bright + '|' + o.decay + '|' + o.pick + '|' + (o.buzz || 0); let b = PLUCK.get(k); if(b) return b;
    const sr = 44100, f = 440 * Math.pow(2, (midi - 69) / 12), D = sr / f - 0.5, len = Math.floor(Math.min(6, o.decay * 1.1) * sr);
    const y = new Float32Array(len), N = Math.ceil(D) + 2;
    const g = Math.pow(10, -3 / (o.decay * f));     // the loss each time round, so it falls 60dB over `decay`
    let s = midi * 7919 + 1; const R = () => ((s = (s * 16807) % 2147483647) / 2147483647) * 2 - 1;
    const ex = new Float32Array(N); let lp = 0, a = 0.15 + 0.8 * o.bright;
    for(let i = 0; i < N; i++){ lp += a * (R() - lp); ex[i] = lp; }
    const pk = Math.max(1, Math.round(N * (o.pick || 0.13)));
    for(let i = N - 1; i >= pk; i--) ex[i] -= ex[i - pk];   // (the pick's place: a comb on the burst)
    let exMax = 0; for(let i = 0; i < N; i++) exMax = Math.max(exMax, Math.abs(ex[i]));
    const bz = o.buzz || 0, th = exMax * 0.3;        // buzz: the string brushing a flat bridge, clipped a little each time round
    for(let i = 0; i < len; i++){
      const x = i < N ? ex[i] : 0, p = i - D;
      let fb = 0; if(p >= 1){ const j = Math.floor(p), fr = p - j; const a0 = y[j - 1] ?? 0, a1 = y[j], a2 = y[j + 1] ?? a1;
        fb = g * (0.5 * ((a1 + (a2 - a1) * fr) + (a0 + (a1 - a0) * fr)));
        if(bz){ const a = Math.abs(fb); if(a > th) fb = Math.sign(fb) * (th + (a - th) * (1 - bz)); } }
      y[i] = x + fb;
    }
    let pkv = 0; for(let i = 0; i < len; i++) pkv = Math.max(pkv, Math.abs(y[i]));
    for(let i = 0; i < len; i++) y[i] /= pkv || 1;
    b = new AudioBuffer({length: len, sampleRate: sr, numberOfChannels: 1}); b.copyToChannel(y, 0); PLUCK.set(k, b); return b;
  }
  let GRIT = null;                                  // the grit's clip: harder one way than the other (even harmonics, warmth)
  function gritCurve(){ if(GRIT) return GRIT; GRIT = new Float32Array(2048);
    for(let i = 0; i < 2048; i++){ const x = i / 1023.5 - 1, y = x >= 0 ? Math.tanh(3 * x) : Math.tanh(4.5 * x) * 0.85; GRIT[i] = y; }
    return GRIT; }
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const SYMP = {bright: 0.35, decay: 6, pick: 0.1, buzz: 0.35};   // (a sitar's sympathetic strings)
  // an envelope: up to peak over A, down to peak × S over D, held, let go over R once the note's length is played
  function adsr(p, t, dur, peak, A, D, S, R){
    p.setValueAtTime(0, t); p.linearRampToValueAtTime(peak, t + A); p.setTargetAtTime(peak * S, t + A, D / 3);
    const at = t + Math.max(dur, A), held = peak * S + (peak - peak * S) * Math.exp(-(at - t - A) / (D / 3));
    p.setValueAtTime(held, at); p.linearRampToValueAtTime(0, at + R); return at + R;
  }
  const WAVES = new WeakMap();                       // (an organ's wave, per context and drawbars)
  function organWave(ctx, bars, H){
    let W = WAVES.get(ctx); if(!W) WAVES.set(ctx, W = {}); const k = bars.join(); if(W[k]) return W[k];
    const re = new Float32Array(17), im = new Float32Array(17), sum = bars.reduce((a, b) => a + b, 0) || 1;
    bars.forEach((b, i) => { im[Math.round(H[i] * 2)] += b / sum; });
    return W[k] = ctx.createPeriodicWave(re, im, {disableNormalization: true});
  }
  const NOISE = new WeakMap();                       // a second of white noise, per context
  function noiseBuf(ctx){ let b = NOISE.get(ctx); if(b) return b; let s = 98765; const R = () => ((s = (s * 16807) % 2147483647) / 2147483647) * 2 - 1;
    b = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = b.getChannelData(0); for(let i = 0; i < d.length; i++) d[i] = R(); NOISE.set(ctx, b); return b; }
  const DRIVE = new Map();
  function driveCurve(k){ let c = DRIVE.get(k); if(c) return c; c = new Float32Array(1024);
    for(let i = 0; i < 1024; i++){ const x = i / 511.5 - 1; c[i] = Math.tanh(x * k) / Math.tanh(k); } DRIVE.set(k, c); return c; }
  // each synth: (ctx, t, midi, dur, vel, def, dest) → {end}: dest takes the voice; end: when it's silent
  const PLUCKS = {pluck: o => ({bright: o.bright ?? 0.6, decay: o.decay ?? 3, pick: o.pick ?? 0.13}),
    sitar: o => ({bright: 0.9, decay: o.decay ?? 4, pick: 0.07, buzz: o.buzz ?? 0.55}), lead: () => ({bright: 0.9, decay: 1.2, pick: 0.13}),
    bass: o => ({bright: o.bright ?? 0.25, decay: o.decay ?? 2.5, pick: 0.25})};   // (each synth's string, for warm())
  const SCRAPE = new Map(); let scrapeN = 0;
  const SYNTHS = {
    pluck(ctx, t, m, dur, v, o, dest){                // an acoustic guitar, a harp, a mandolin: by its bright/decay/pick
      const src = ctx.createBufferSource(); src.buffer = pluckBuf(m, PLUCKS.pluck(o));
      const body = ctx.createBiquadFilter(); body.type = 'peaking'; body.frequency.value = o.body ?? 220; body.Q.value = 1.2; body.gain.value = 5;
      const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.002);   // (2ms in: a pick, not a click)
      src.connect(body); body.connect(g); g.connect(dest); src.start(t);
      const end = t + Math.min(src.buffer.duration, dur + (o.ring ?? 1.5));
      g.gain.setValueAtTime(v, Math.max(t, end - 0.08)); g.gain.linearRampToValueAtTime(0, end); src.stop(end + 0.01);
      return {end};
    },
    lead(ctx, t, m, dur, v, o, dest){                 // a sustained electric lead: a pluck to start, then a held, driven tone
      const f = 440 * Math.pow(2, (m - 69) / 12), A = o.attack ?? 0.01, Rl = o.release ?? 0.35;
      const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(); o1.type = 'sawtooth'; o2.type = 'square';
      o1.frequency.value = f; o2.frequency.value = f; o2.detune.value = 7;
      const vib = ctx.createOscillator(), vd = ctx.createGain(); vib.frequency.value = o.rate ?? 5.2; vd.gain.value = 0;
      vd.gain.setValueAtTime(0, t); vd.gain.linearRampToValueAtTime(o.vibrato ?? 14, t + Math.min(0.9, dur * 0.6));   // (vibrato, growing in)
      vib.connect(vd); vd.connect(o1.detune); vd.connect(o2.detune);
      const mix = ctx.createGain(); mix.gain.value = 0.5; o1.connect(mix); o2.connect(mix);
      const pre = ctx.createBiquadFilter(); pre.type = 'lowpass'; pre.frequency.value = 2200;
      const sh = ctx.createWaveShaper(); sh.curve = driveCurve(o.drive ?? 4); sh.oversample = '2x';
      const cab = ctx.createBiquadFilter(); cab.type = 'lowpass'; cab.frequency.value = o.tone ?? 3200; cab.Q.value = 0.9;
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 140;
      const g = ctx.createGain(); g.gain.value = 0;
      mix.connect(pre); pre.connect(sh); sh.connect(cab); cab.connect(hp); hp.connect(g); g.connect(dest);
      if(o.grit){                                     // grit (0..1): a tight distortion beside the smooth one. Tight: the lows
        const lo = ctx.createBiquadFilter(); lo.type = 'highpass'; lo.frequency.value = 420; lo.Q.value = 0.7;   // cut before it, so it never gets woolly
        const hot = ctx.createGain(); hot.gain.value = 2 + 6 * o.grit;
        const cl = ctx.createWaveShaper(); cl.curve = gritCurve(); cl.oversample = '2x';                         // (a hard, lopsided clip: an amp's)
        const bite = ctx.createBiquadFilter(); bite.type = 'peaking'; bite.frequency.value = 1900; bite.Q.value = 1.1; bite.gain.value = 4;
        const c1 = ctx.createBiquadFilter(), c2 = ctx.createBiquadFilter(); c1.type = c2.type = 'lowpass';    // a speaker cabinet: no fizz above it
        c1.frequency.value = 4200; c2.frequency.value = 5200; c1.Q.value = 0.8; c2.Q.value = 0.6;
        const gg = ctx.createGain(); gg.gain.value = 0.55 * o.grit;
        mix.connect(lo); lo.connect(hot); hot.connect(cl); cl.connect(bite); bite.connect(c1); c1.connect(c2); c2.connect(gg); gg.connect(hp);
      }
      const pl = SYNTHS.pluck(ctx, t, m, 0.2, v * 0.5, {...PLUCKS.lead(), ring: 0.3}, dest);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * 0.32, t + A + 0.04);
      const end = t + dur + Rl; g.gain.setValueAtTime(v * 0.32, t + dur); g.gain.exponentialRampToValueAtTime(0.0005, end);
      for(const n of [o1, o2, vib]){ n.start(t); n.stop(end + 0.02); }
      return {end: Math.max(end, pl.end)};
    },
    choir(ctx, t, m, dur, v, o, dest){                // voices on 'ah': detuned saws through the vowel's formants
      const f = 440 * Math.pow(2, (m - 69) / 12), A = o.attack ?? 0.7, Rl = o.release ?? 1.2;
      const VOW = {ah: [[750, 1, 9], [1180, 0.5, 10], [2600, 0.18, 14]], oo: [[330, 1, 9], [800, 0.3, 10], [2300, 0.06, 14]], ee: [[300, 1, 9], [2250, 0.35, 12], [3000, 0.15, 14]]}[o.vowel || 'ah'];
      const src = ctx.createGain(); src.gain.value = 0.25; const osc = [];
      for(const dt of [-9, -3, 4, 10]){ const os = ctx.createOscillator(); os.type = 'sawtooth'; os.frequency.value = f; os.detune.value = dt; os.connect(src); osc.push(os); }
      const vib = ctx.createOscillator(), vd = ctx.createGain(); vib.frequency.value = 4.6; vd.gain.value = 6; vib.connect(vd); for(const os of osc) vd.connect(os.detune); osc.push(vib);
      const g = ctx.createGain(); g.gain.value = 0;
      for(const [ff, a, q] of VOW){ const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = ff; bp.Q.value = q;
        const ga = ctx.createGain(); ga.gain.value = a * 3; src.connect(bp); bp.connect(ga); ga.connect(g); }
      g.connect(dest);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * 0.5, t + A);
      const end = t + dur + Rl; g.gain.setValueAtTime(v * 0.5, t + Math.max(A, dur)); g.gain.linearRampToValueAtTime(0, end);
      for(const n of osc){ n.start(t); n.stop(end + 0.02); }
      return {end};
    },
    bass(ctx, t, m, dur, v, o, dest){                 // a round bass: a dark pluck over a sine an octave down's root
      const pl = SYNTHS.pluck(ctx, t, m, dur, v * 0.8, {...PLUCKS.bass(o), body: 110, ring: 0.2}, dest);
      const s = ctx.createOscillator(); s.type = 'sine'; s.frequency.value = 440 * Math.pow(2, (m - 69) / 12);
      const g = ctx.createGain(); g.gain.value = 0; s.connect(g); g.connect(dest);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * 0.45, t + 0.01); const end = t + dur + 0.15;
      g.gain.setTargetAtTime(v * 0.3, t + 0.05, 0.3); g.gain.setValueAtTime(v * 0.3, t + dur); g.gain.linearRampToValueAtTime(0, end);
      s.start(t); s.stop(end + 0.02);
      return {end: Math.max(end, pl.end)};
    },
    beat(ctx, t, m, dur, v, o, dest){                // a kick (36) and hi-hats, closed (42) and open (46): the pulse under the kit
      m = Math.round(m);
      if(m === 36){                                   // a sine falling fast (the thump), and a tick of noise (the beater)
        const s = ctx.createOscillator(), g = ctx.createGain(); s.type = 'sine';
        s.frequency.setValueAtTime(o.from ?? 120, t); s.frequency.exponentialRampToValueAtTime(o.to ?? 46, t + 0.11);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.003); g.gain.exponentialRampToValueAtTime(0.001, t + (o.decay ?? 0.42));
        s.connect(g); g.connect(dest); s.start(t); s.stop(t + (o.decay ?? 0.42) + 0.02);
        const n = ctx.createBufferSource(), hp = ctx.createBiquadFilter(), gn = ctx.createGain(); n.buffer = noiseBuf(ctx);
        hp.type = 'highpass'; hp.frequency.value = 1500; gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(v * 0.25, t + 0.001);
        gn.gain.exponentialRampToValueAtTime(0.001, t + 0.012); n.connect(hp); hp.connect(gn); gn.connect(dest); n.start(t); n.stop(t + 0.02);
        return {end: t + (o.decay ?? 0.42) + 0.02};
      }
      const open = m === 46, d = open ? 0.32 : 0.045;  // a hat: noise, only its top, a shimmer of a ring
      const n = ctx.createBufferSource(), hp = ctx.createBiquadFilter(), bp = ctx.createBiquadFilter(), g = ctx.createGain(); n.buffer = noiseBuf(ctx);
      hp.type = 'highpass'; hp.frequency.value = 6500; bp.type = 'peaking'; bp.frequency.value = 10500; bp.Q.value = 1; bp.gain.value = 6;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * 0.5, t + 0.001); g.gain.exponentialRampToValueAtTime(0.001, t + d);
      n.connect(hp); hp.connect(bp); bp.connect(g); g.connect(dest); n.start(t, (t * 7.919) % 0.5);   // (from a different place in the noise each hit, the same each time it's played) n.stop(t + d + 0.01);
      return {end: t + d + 0.01};
    },
    // ── the synth set ──
    poly(ctx, t, m, dur, v, o, dest){                 // an analogue polysynth: two saws a hair apart and a square below, through a
      const f = hz(m), osc = [], mix = ctx.createGain(); mix.gain.value = o.lite ? 0.8 : 0.33;   // resonant filter that opens and closes with each note
      const parts = o.lite ? [['sawtooth', 1, 0], ...(o.sub ? [['square', 0.5, 0]] : [])] : [['sawtooth', 1, -7], ['sawtooth', 1, 7], ['square', 0.5, 0]];
      for(const [type, mul, dt] of parts){                   // (lite: one saw, for quick notes, arpeggios: a third of the cost)
        const os = ctx.createOscillator(); os.type = type; os.frequency.value = f * mul; os.detune.value = dt;
        const g = ctx.createGain(); g.gain.value = type === 'square' ? (o.sub ?? 0.3) : 1; os.connect(g); g.connect(mix); osc.push(os); }
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = o.res ?? 1.5;
      const base = (o.cutoff ?? 900) * Math.pow(2, (m - 60) / 24), peak = base * (1 + (o.env ?? 3) * v), fA = o.fattack ?? 0.02;
      lp.frequency.setValueAtTime(base, t); lp.frequency.linearRampToValueAtTime(Math.min(16000, peak), t + fA);
      lp.frequency.setTargetAtTime(base, t + fA, (o.fdecay ?? 0.4) / 3);
      const g = ctx.createGain(); mix.connect(lp); lp.connect(g); g.connect(dest);
      const end = adsr(g.gain, t, dur, v * 0.3, o.attack ?? 0.01, o.decay ?? 0.3, o.sustain ?? 0.7, o.release ?? 0.4);
      for(const n of osc){ n.start(t); n.stop(end + 0.02); }
      return {end};
    },
    fm(ctx, t, m, dur, v, o, dest){                   // FM: a sine bent by another sine. ratio 1, a soft index: an electric piano;
      const f = hz(m), c = ctx.createOscillator(), md = ctx.createOscillator(), mg = ctx.createGain();   // ratio 3.5, more: bells
      md.frequency.value = f * (o.ratio ?? 1); md.connect(mg); mg.connect(c.frequency); c.frequency.value = f;
      const I = (o.index ?? 1.6) * f * (0.5 + v);
      mg.gain.setValueAtTime(I, t); mg.gain.setTargetAtTime(I * 0.15, t, (o.mdecay ?? 0.8) / 3);       // (bright at the strike, mellowing)
      const osc = [c, md];
      if(o.tine){ const tn = ctx.createOscillator(), tg = ctx.createGain(); tn.frequency.value = f * 14; tn.connect(tg); tg.connect(c.frequency);   // (the tine's ping)
        tg.gain.setValueAtTime(f * o.tine * 3, t); tg.gain.setTargetAtTime(0, t, 0.015); osc.push(tn); }
      const g = ctx.createGain(), dk = (o.decay ?? 2) / 4, peak = v * 0.32; c.connect(g); g.connect(dest);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + 0.002); g.gain.setTargetAtTime(0, t + 0.002, dk);
      let end;
      if(o.ring) end = t + (o.decay ?? 2) * 1.2;      // (a bell rings out)
      else { const at = t + Math.max(0.01, dur), rl = o.release ?? 0.3; g.gain.setValueAtTime(peak * Math.exp(-(at - t) / dk), at);
        g.gain.linearRampToValueAtTime(0, at + rl); end = at + rl; }
      for(const n of osc){ n.start(t); n.stop(end + 0.02); }
      return {end};
    },
    organ(ctx, t, m, dur, v, o, dest){                // a drawbar organ: sines at the drawbars' harmonics, a key click, a rotating
      const f = hz(m), H = [0.5, 1.5, 1, 2, 3, 4, 5, 6, 8], bars = o.bars || [8, 8, 6, 0, 0, 0, 0, 0, 0];   // speaker (leslie: its speed)
      const mix = ctx.createGain(); mix.gain.value = 0;
      const osc = [], lfo = ctx.createOscillator(), vd = ctx.createGain();
      lfo.frequency.value = o.leslie ?? 0.8; vd.gain.value = 5; lfo.connect(vd); osc.push(lfo);
      // the drawbars are all harmonics of half the note, so one oscillator with that wave plays them all
      const os = ctx.createOscillator(); os.setPeriodicWave(organWave(ctx, bars, H)); os.frequency.value = f / 2; vd.connect(os.detune); os.connect(mix); osc.push(os);
      const trem = ctx.createGain(); trem.gain.value = 1; const tg = ctx.createGain(); tg.gain.value = 0.15; lfo.connect(tg); tg.connect(trem.gain);
      mix.connect(trem); trem.connect(dest);
      const peak = v * 0.3, end = t + dur + (o.release ?? 0.08);
      mix.gain.setValueAtTime(0, t); mix.gain.linearRampToValueAtTime(peak, t + 0.008); mix.gain.setValueAtTime(peak, t + dur); mix.gain.linearRampToValueAtTime(0, end);
      if(o.click){ const n = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), gn = ctx.createGain(); n.buffer = noiseBuf(ctx);
        bp.type = 'bandpass'; bp.frequency.value = 2500; bp.Q.value = 0.8; gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(v * o.click * 0.3, t + 0.001);
        gn.gain.exponentialRampToValueAtTime(0.0005, t + 0.01); n.connect(bp); bp.connect(gn); gn.connect(dest); n.start(t, (t * 3.1) % 0.5); n.stop(t + 0.015); }
      for(const n of osc){ n.start(t); n.stop(end + 0.02); }
      return {end};
    },
    mono(ctx, t, m, dur, v, o, dest){                 // a monosynth bass: a saw and a square an octave down through two filters; a note
      const f = hz(m), L = o._last;                   // that starts as the last ends slides up or down from it (glide)
      const s1 = ctx.createOscillator(), s2 = ctx.createOscillator(); s1.type = 'sawtooth'; s2.type = 'square';
      if(L && Math.abs(L.end - t) < 0.06 && o.glide){ const p = hz(L.m); s1.frequency.setValueAtTime(p, t); s2.frequency.setValueAtTime(p / 2, t);
        s1.frequency.exponentialRampToValueAtTime(f, t + o.glide); s2.frequency.exponentialRampToValueAtTime(f / 2, t + o.glide); }
      else { s1.frequency.value = f; s2.frequency.value = f / 2; }
      o._last = {m, end: t + dur};
      const mx = ctx.createGain(); mx.gain.value = 0.5; s1.connect(mx); const sg = ctx.createGain(); sg.gain.value = 0.6; s2.connect(sg); sg.connect(mx);
      const l1 = ctx.createBiquadFilter(), l2 = ctx.createBiquadFilter(); l1.type = l2.type = 'lowpass'; l1.Q.value = o.res ?? 2; l2.Q.value = 0.7;
      const base = o.cutoff ?? 220; for(const l of [l1, l2]){ l.frequency.setValueAtTime(base * (1 + (o.env ?? 4) * v), t); l.frequency.setTargetAtTime(base, t, (o.fdecay ?? 0.25) / 3); }
      const g = ctx.createGain(); mx.connect(l1); l1.connect(l2); l2.connect(g); g.connect(dest);
      const end = adsr(g.gain, t, dur, v * 0.45, 0.004, 0.2, o.sustain ?? 0.8, o.release ?? 0.1);
      s1.start(t); s2.start(t); s1.stop(end + 0.02); s2.stop(end + 0.02);
      return {end};
    },
    scrape(ctx, t, m, dur, v, o, dest){              // something dry dragged over something rough: ticks of noise, unevenly spaced. Not a note: its
      const len = o.len ?? 0.7, k = [len, o.grains ?? 40, o.tick ?? 0.004, scrapeN++ % 4].join('|');                     // length is `len` seconds, whatever the tempo; grains: ticks a second; from, to: where its filter goes
      let b = SCRAPE.get(k); if(!b){ let s = 4177 + SCRAPE.size * 911; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
        b = ctx.createBuffer(1, Math.ceil(len * 44100), 44100); const y = b.getChannelData(0), fall = Math.exp(-1 / ((o.tick ?? 0.004) * 44100));
        for(let at = 0; at < len; at += (0.25 + 1.5 * R()) / (o.grains ?? 40)){ let a = (0.25 + 0.75 * R()) * Math.pow(Math.sin(Math.PI * Math.min(1, (at + 0.03) / (len + 0.03))), 0.6);
          for(let i = Math.floor(at * 44100); i < y.length && a > 0.002; i++, a *= fall) y[i] += a * (R() * 2 - 1); }
        SCRAPE.set(k, b); }
      const n = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); n.buffer = b; f.type = 'bandpass'; f.Q.value = o.q ?? 0.9;
      f.frequency.setValueAtTime(o.from ?? 2600, t); f.frequency.exponentialRampToValueAtTime(o.to ?? 2600, t + len); g.gain.value = v;
      n.connect(f); f.connect(g); g.connect(dest); n.start(t); n.stop(t + len); return {end: t + len};
    },
    drone(ctx, t, m, dur, v, o, dest){                // a drone: saws on the note, its fifth and octave, a filter sweeping slowly
      const f = hz(m), osc = [], mix = ctx.createGain(); mix.gain.value = 0.3;   // back and forth, and a breath of air above
      for(const [mul, dt] of [[1, -5], [1.5, 4], [2, 9]]){ const os = ctx.createOscillator(); os.type = 'sawtooth'; os.frequency.value = f * mul; os.detune.value = dt; os.connect(mix); osc.push(os); }
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = o.res ?? 3; lp.frequency.value = ((o.lo ?? 250) + (o.hi ?? 1400)) / 2;
      const sw = ctx.createOscillator(), sd = ctx.createGain(); sw.frequency.value = o.sweep ?? 0.08; sd.gain.value = ((o.hi ?? 1400) - (o.lo ?? 250)) / 2;
      sw.connect(sd); sd.connect(lp.frequency); osc.push(sw);
      const n = ctx.createBufferSource(); n.buffer = noiseBuf(ctx); n.loop = true; const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f * 6; bp.Q.value = 4;
      const ng = ctx.createGain(); ng.gain.value = o.air ?? 0.12; n.connect(bp); bp.connect(ng);
      const g = ctx.createGain(); mix.connect(lp); lp.connect(g); ng.connect(g); g.connect(dest);
      const end = adsr(g.gain, t, dur, v * 0.3, o.attack ?? 2, 0.1, 1, o.release ?? 3);
      for(const x of osc){ x.start(t); x.stop(end + 0.02); } n.start(t, (t * 1.7) % 0.5); n.stop(end + 0.02);
      return {end};
    },
    sitar(ctx, t, m, dur, v, o, dest){                // a sitar: a buzzing plucked string, a bright body, and its sympathetic
      const src = ctx.createBufferSource(); src.buffer = pluckBuf(m, PLUCKS.sitar(o));   // strings (symp: their notes) ringing
      const body = ctx.createBiquadFilter(); body.type = 'peaking'; body.frequency.value = 1100; body.Q.value = 1.4; body.gain.value = 7;   // on with it
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 130;
      const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.002);
      src.connect(body); body.connect(hp); hp.connect(g); g.connect(dest);
      const end = t + Math.min(src.buffer.duration, dur + (o.ring ?? 2.5));
      g.gain.setValueAtTime(v, Math.max(t + 0.003, end - 0.1)); g.gain.linearRampToValueAtTime(0, end); src.start(t); src.stop(end + 0.01);
      for(const sm of o.symp || []){ const s2 = ctx.createBufferSource(); s2.buffer = pluckBuf(sm, SYMP);
        const g2 = ctx.createGain(); g2.gain.setValueAtTime(0, t + 0.02); g2.gain.linearRampToValueAtTime(v * (o.sympGain ?? 0.07), t + 0.15);
        g2.gain.setValueAtTime(v * (o.sympGain ?? 0.07), Math.max(t + 0.16, end - 0.2)); g2.gain.linearRampToValueAtTime(0, end);
        s2.connect(g2); g2.connect(dest); s2.start(t + 0.02); s2.stop(end + 0.01); }
      return {end};
    },
    // ── the planet's sounds, nature's: ice, wind, water ──
    ice(ctx, t, m, dur, v, o, dest){                  // clear ice, struck (or, bow: true, sung like a glass's rim): a thin plate's
      const f = hz(m), bow = !!o.bow, out = ctx.createGain(); out.connect(dest); const os = [];   // partials, inharmonic, each a
      for(const [p, k, d] of [[1, 1, 1], [2.32, 0.32, 0.45], [4.25, 0.12, 0.22], [6.63, 0.05, 0.12]]){   // pair a breath apart
        for(const dt of [-0.35, 0.35]){ const s = ctx.createOscillator(), g = ctx.createGain(); s.frequency.value = f * p + dt * p;   // (shimmering)
          const len = (o.ring ?? 4) * d, pk = v * k * 0.5;
          if(bow){ g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(pk, t + (o.attack ?? 1.2)); g.gain.setValueAtTime(pk, t + Math.max(o.attack ?? 1.2, dur)); g.gain.linearRampToValueAtTime(0, t + Math.max(o.attack ?? 1.2, dur) + len); }
          else { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(pk, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0003, t + len); }
          s.connect(g); g.connect(out); os.push([s, bow ? t + Math.max(o.attack ?? 1.2, dur) + len : t + len]); } }
      if(!bow){ const n = ctx.createBufferSource(), hp = ctx.createBiquadFilter(), g = ctx.createGain(); n.buffer = noiseBuf(ctx);   // the tap
        hp.type = 'highpass'; hp.frequency.value = 5000; g.gain.setValueAtTime(v * 0.12, t); g.gain.exponentialRampToValueAtTime(0.0003, t + 0.02);
        n.connect(hp); hp.connect(g); g.connect(out); n.start(t, (t * 3.1) % 0.5); n.stop(t + 0.03); }
      let end = t; for(const [x, e] of os){ x.start(t); x.stop(e + 0.01); end = Math.max(end, e); }
      return {end};
    },
    stone(ctx, t, m, dur, v, o, dest){                // a slab of stone, struck: a free bar's partials, and it's rock, so they die fast, the high ones first; and the knock of what struck it.
      const f = hz(m), out = ctx.createGain(); out.connect(dest); let end = t;   // ring (seconds), hard (0..1: how sharp the knock), body (how loud everything over the note itself: a phone can't play the lowest, but it can play these). tuned: a slab cut to ring true (as stone chimes are, two octaves up and more), so it can carry a tune. sub: a boulder, that drops as it lands, with weight under it
      for(const [p, k, d] of o.tuned ? [[1, 1, 1], [4, 0.34, 0.42], [10, 0.12, 0.14]] : o.sub ? [[1, 1, 1], [2.756, 0.6, 0.5], [5.404, 0.4, 0.25], [8.933, 0.22, 0.12]] : [[1, 1, 1], [2.756, 0.42, 0.36], [5.404, 0.2, 0.16], [8.933, 0.09, 0.08]]){ if(f * p > 12000) continue; const s = ctx.createOscillator(), g = ctx.createGain(), len = Math.max(0.05, (o.ring ?? 0.9) * d);
        s.frequency.setValueAtTime(f * p * (o.sub ? 1.5 : 1.012), t); s.frequency.exponentialRampToValueAtTime(f * p, t + (o.sub ? 0.07 : 0.02)); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * k * (p > 1 ? o.body ?? 1 : 1) * 0.6, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0003, t + len);
        s.connect(g); g.connect(out); s.start(t); s.stop(t + len + 0.01); end = Math.max(end, t + len + 0.01); }
      const n = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), g = ctx.createGain(), nl = o.sub ? 0.16 : 0.035; n.buffer = noiseBuf(ctx); bp.type = o.sub ? 'lowpass' : 'bandpass'; bp.frequency.value = o.sub ? 420 : Math.min(7000, Math.max(900, f * 4)); bp.Q.value = 0.8;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * (o.hard ?? 0.5), t + 0.001); g.gain.exponentialRampToValueAtTime(0.0003, t + nl); n.connect(bp); bp.connect(g); g.connect(out); n.start(t, (t * 3.1) % 0.5); n.stop(t + nl + 0.01);
      return {end};
    },
    grind(ctx, t, m, dur, v, o, dest){                // stone rubbed on stone: a rumble with a note in it, catching and slipping. rough (0..1): how much it catches; sung (0..1): how much of it's the note; tuned: it sings true, like wind over the mouth of a cave
      const f = hz(m), g = ctx.createGain(), catchy = ctx.createGain(), os = []; catchy.gain.value = 1 - 0.45 * (o.rough ?? 0.6); catchy.connect(g); g.connect(dest);
      for(const [r, d] of [[5.3, 0.5], [7.9, 0.3], [12.7, 0.2]]){ const l = ctx.createOscillator(), lg = ctx.createGain(); l.type = 'triangle'; l.frequency.value = r; lg.gain.value = 0.45 * (o.rough ?? 0.6) * d; l.connect(lg); lg.connect(catchy.gain); os.push(l); }
      const n = ctx.createBufferSource(); n.buffer = noiseBuf(ctx); n.loop = true;
      for(const [p, k, q] of o.tuned ? [[1, 3, 22], [2, 1.5, 24], [3, 0.8, 26], [5, 0.25, 26]] : [[1, 3, 14], [2.756, 1.1, 18], [5.404, 0.4, 20]]){ const b = ctx.createBiquadFilter(), bg = ctx.createGain(); b.type = 'bandpass'; b.frequency.value = Math.min(9000, f * p); b.Q.value = q; bg.gain.value = k; n.connect(b); b.connect(bg); bg.connect(catchy);
        const s = ctx.createOscillator(), sg = ctx.createGain(); s.frequency.value = f * p; sg.gain.value = (o.sung ?? 0.4) * k * 0.22; s.connect(sg); sg.connect(catchy); os.push(s); }
      const end = adsr(g.gain, t, dur, v, o.attack ?? 0.6, 0.1, 1, o.release ?? 0.8); n.start(t, (t * 1.7) % 0.5); n.stop(end + 0.02); for(const s of os){ s.start(t); s.stop(end + 0.02); }
      return {end};
    },
    wind(ctx, t, m, dur, v, o, dest){                 // wind: air through a resonance near the note, gusting (two slow swells that
      const n = ctx.createBufferSource(); n.buffer = noiseBuf(ctx); n.loop = true;   // never quite repeat together)
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = hz(m); bp.Q.value = o.q ?? 5;
      const g = ctx.createGain(), gust = ctx.createGain(); gust.gain.value = 0.6; const os = [];
      for(const [r, dep, fd] of [[o.gust ?? 0.11, 0.35, 0.3], [(o.gust ?? 0.11) * 2.71, 0.2, 0.15]]){
        const l = ctx.createOscillator(), lg = ctx.createGain(), lf = ctx.createGain(); l.frequency.value = r; lg.gain.value = dep; lf.gain.value = hz(m) * fd;
        l.connect(lg); lg.connect(gust.gain); l.connect(lf); lf.connect(bp.frequency); os.push(l); }
      n.connect(bp); bp.connect(gust); gust.connect(g); g.connect(dest);
      const end = adsr(g.gain, t, dur, v, o.attack ?? 3, 0.1, 1, o.release ?? 4);
      n.start(t, (t * 1.3) % 0.5); n.stop(end + 0.02); for(const l of os){ l.start(t); l.stop(end + 0.02); }
      return {end};
    },
    drop(ctx, t, m, dur, v, o, dest){                 // a water drop: a bubble's ring, its pitch rising as it closes
      const s = ctx.createOscillator(), g = ctx.createGain(), f = hz(m);
      s.frequency.setValueAtTime(f, t); s.frequency.exponentialRampToValueAtTime(f * 1.7, t + 0.05);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * 0.5, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0003, t + 0.14);
      s.connect(g); g.connect(dest); s.start(t); s.stop(t + 0.15); return {end: t + 0.15};
    },
    sing(ctx, t, m, dur, v, o, dest){                 // a frozen lake singing: a crack's sound runs through the ice and arrives
      const s = ctx.createOscillator(), g = ctx.createGain(), f = hz(m), len = o.len ?? 0.45;   // highs first: a falling whistle
      s.frequency.setValueAtTime(f * 12, t); s.frequency.exponentialRampToValueAtTime(f, t + len);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * 0.35, t + 0.01); g.gain.setValueAtTime(v * 0.35, t + len * 0.6); g.gain.exponentialRampToValueAtTime(0.0003, t + len * 1.6);
      s.connect(g); g.connect(dest); s.start(t); s.stop(t + len * 1.6 + 0.01); return {end: t + len * 1.6};
    },
    tabla(ctx, t, m, dur, v, o, dest){                // a tabla, made: 50 'ka' (a dry slap), below it the bayan (a deep drum whose
      m = Math.round(m); const nz = (lo, hi, d, k) => {   // pitch rises as the palm presses: 'ge'), above it the dayan (tuned, ringing)
        const n = ctx.createBufferSource(), f1 = ctx.createBiquadFilter(), f2 = ctx.createBiquadFilter(), g = ctx.createGain(); n.buffer = noiseBuf(ctx);
        f1.type = 'highpass'; f1.frequency.value = lo; f2.type = 'lowpass'; f2.frequency.value = hi;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * k, t + 0.001); g.gain.exponentialRampToValueAtTime(0.0005, t + d);
        n.connect(f1); f1.connect(f2); f2.connect(g); g.connect(dest); n.start(t, (t * 5.3) % 0.5); n.stop(t + d + 0.01); };
      if(m === 50){ nz(300, 1500, 0.07, 0.5); return {end: t + 0.08}; }
      const tone = (f, k, d, bend) => { const s = ctx.createOscillator(), g = ctx.createGain(); s.frequency.setValueAtTime(f, t);
        if(bend) s.frequency.exponentialRampToValueAtTime(f * Math.pow(2, bend / 12), t + 0.3);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * k, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0005, t + d);
        s.connect(g); g.connect(dest); s.start(t); s.stop(t + d + 0.01); };
      if(m < 50){ tone(hz(m), 0.6, 0.7, o.bend ?? 4); nz(40, 400, 0.03, 0.2); return {end: t + 0.72}; }
      for(const [p, k, d] of [[1, 0.35, 0.5], [2, 0.18, 0.3], [3, 0.12, 0.2], [4.1, 0.06, 0.12]]) tone(hz(m) * p, k, d);
      nz(2500, 9000, 0.015, 0.25); return {end: t + 0.52};
    },
    pad(ctx, t, m, dur, v, o, dest){                  // a warm held pad: detuned saws, the filter opening slowly
      const f = 440 * Math.pow(2, (m - 69) / 12), A = o.attack ?? 1.5, Rl = o.release ?? 2;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.7;
      lp.frequency.setValueAtTime(o.cutoff0 ?? 400, t); lp.frequency.linearRampToValueAtTime(o.cutoff ?? 1800, t + A * 1.5);
      const g = ctx.createGain(); g.gain.value = 0; lp.connect(g); g.connect(dest); const osc = [];
      for(const dt of [-12, 0, 12]){ const os = ctx.createOscillator(); os.type = 'sawtooth'; os.frequency.value = f; os.detune.value = dt; os.connect(lp); osc.push(os); }
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * 0.18, t + A);
      const end = t + dur + Rl; g.gain.setValueAtTime(v * 0.18, t + Math.max(A, dur)); g.gain.linearRampToValueAtTime(0, end);
      for(const n of osc){ n.start(t); n.stop(end + 0.02); }
      return {end};
    },
  };

  // ── a voice: one note of one instrument, at time t ──
  const chans = new WeakMap();                      // (each context's channel per instrument and pan: gain, pan, hall send)
  function chan(O, name, pan, sting){              // (sting: a stinger's, to the bus the music's duck doesn't touch)
    let C = chans.get(O); if(!C) chans.set(O, C = {});
    const I = INST[name], k = name + '|' + (pan ?? I.pan ?? 0) + (sting ? '|s' : ''); if(C[k]) return C[k];
    const ctx = O.ctx, g = ctx.createGain(); g.gain.value = I.gain ?? 1;
    const p = ctx.createStereoPanner(); p.pan.value = pan ?? I.pan ?? 0; fx(O, I.fx || {}, g, p); p.connect(sting ? O.sting : O.music);
    const r = ctx.createGain(); r.gain.value = I.reverb ?? 0.25; p.connect(r); r.connect(O.hall);
    return C[k] = g;
  }
  // EFFECTS, an instrument's fx: {lowpass: Hz, wah: {rate, lo, hi}, phaser: {rate, depth, mix}, flanger: {rate, depth,
  // feedback, mix}, tape: {rate, depth} (a warble: Mellotron's), echo: {time, feedback, mix} (a tape echo: its repeats
  // darken; drift makes them pile up), pan: {rate, depth} (round from ear to ear)}. In this order, from x to p.
  function fx(O, F, x, p){
    const ctx = O.ctx, lfo = (rate, amt, ...to) => { const l = ctx.createOscillator(), d = ctx.createGain(); l.frequency.value = rate; d.gain.value = amt;
      l.connect(d); for(const q of to) d.connect(q); l.start(0); };
    const blend = (src, wet, mix) => { const out = ctx.createGain(), dg = ctx.createGain(), wg = ctx.createGain(); dg.gain.value = 1 - mix; wg.gain.value = mix;
      src.connect(dg); dg.connect(out); wet.connect(wg); wg.connect(out); return out; };
    if(F.lowpass){ const l = ctx.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = F.lowpass; x.connect(l); x = l; }
    if(F.wah){ const w = ctx.createBiquadFilter(), lo = F.wah.lo ?? 400, hi = F.wah.hi ?? 2200; w.type = 'peaking'; w.Q.value = 3; w.gain.value = 14;
      w.frequency.value = (lo + hi) / 2; lfo(F.wah.rate ?? 1.2, (hi - lo) / 2, w.frequency); x.connect(w); x = w; }
    if(F.phaser){ const P = F.phaser, ap = []; for(let i = 0; i < 4; i++){ const a = ctx.createBiquadFilter(); a.type = 'allpass'; a.frequency.value = 800; a.Q.value = 0.6; if(i) ap[i - 1].connect(a); ap.push(a); }
      lfo(P.rate ?? 0.3, P.depth ?? 600, ...ap.map(a => a.frequency)); x.connect(ap[0]); x = blend(x, ap[3], P.mix ?? 0.5); }
    if(F.flanger){ const L = F.flanger, d = ctx.createDelay(0.05), fb = ctx.createGain(); d.delayTime.value = 0.004; fb.gain.value = L.feedback ?? 0.5;
      lfo(L.rate ?? 0.2, L.depth ?? 0.003, d.delayTime); x.connect(d); d.connect(fb); fb.connect(d); x = blend(x, d, L.mix ?? 0.5); }
    if(F.tape){ const d = ctx.createDelay(0.1); d.delayTime.value = 0.012; lfo(F.tape.rate ?? 0.7, F.tape.depth ?? 0.0012, d.delayTime); x.connect(d); x = d; }
    if(F.echo){ const E = F.echo, d = ctx.createDelay(3), lp = ctx.createBiquadFilter(), fb = ctx.createGain(), wet = ctx.createGain();
      d.delayTime.value = E.time ?? 0.35; lp.type = 'lowpass'; lp.frequency.value = 2600; const base = E.feedback ?? 0.35, k = driftAt(now());
      fb.gain.value = base + (0.93 - base) * k; x.connect(d); d.connect(lp); lp.connect(fb); fb.connect(d); lp.connect(wet); wet.gain.value = E.mix ?? 0.35;
      const sum = ctx.createGain(); x.connect(sum); wet.connect(sum); x = sum; O.echoes.push({fb: fb.gain, base}); }
    x.connect(p);
    if(F.pan) lfo(F.pan.rate ?? 0.25, F.pan.depth ?? 0.8, p.pan);
  }
  // each voice goes out through a fader of its own, so a change of section can fade it from wherever its envelope is
  function voice(O, name, t, m, dur, vel, dest, tr){
    const I = INST[name]; if(!I) return null; const ctx = O.ctx;
    if(tr){ t += tr.late || 0; m += (tr.detune || 0) / 100; }
    const dk = driftAt(t); if(dk) m -= dk * (0.15 + 0.35 * (((t * 7919.3) % 1 + 1) % 1));   // (drift: each note a different amount flat)
    t = (Math.round(t * ctx.sampleRate) + 0.001) / ctx.sampleRate;   // (just after a sample: a hair before one starts with a one-sample spike)
    const f = ctx.createGain(); f.connect(dest || chan(O, name, tr && tr.pan));
    const v = make(ctx, I, t, m, dur, vel, f); if(v) v.f = f; else f.disconnect(); return v;
  }
  function make(ctx, I, t, m, dur, vel, dest){
    if(I.synth) return SYNTHS[I.synth](ctx, t, m, dur, vel, I, dest);
    const S = SAMPLES[I.sample]; if(!S || !S.notes || !S.notes.length) return null;    // (not loaded yet: silent)
    if(S.kit) return hit(ctx, I, S, t, m, vel, dest);
    const n = nearest(S.notes, m), src = ctx.createBufferSource(); src.buffer = n.buf;
    src.playbackRate.value = Math.pow(2, (m - n.m) / 12);
    if(I.reverse) return backwards(ctx, src, n, t, dur, vel, dest);
    const g = ctx.createGain(), A = I.attack ?? 0.005, Rl = I.release ?? 0.4;
    if(I.touch){ const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 0.3; f.frequency.value = Math.min(18000, 900 + I.touch * vel * vel); src.connect(f); f.connect(g); }   // (touch: played softer, it's darker)
    else src.connect(g);
    g.connect(dest);
    let end;
    if(n.ls != null){ src.loop = true; src.loopStart = n.ls; src.loopEnd = n.le;            // held: loops until it's let go
      end = t + dur + Rl; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + A);
      g.gain.setValueAtTime(vel, t + Math.max(A, dur)); g.gain.linearRampToValueAtTime(0, end); }
    else { const left = (n.buf.duration - n.off) / src.playbackRate.value;               // struck: rings out, damped at its end
      end = t + Math.min(left, dur + Rl); g.gain.setValueAtTime(vel, t);
      if(I.damp !== false && dur + Rl < left){ g.gain.setValueAtTime(vel, t + dur); g.gain.linearRampToValueAtTime(0, end); } }
    src.start(t, n.off); src.stop(end + 0.02);
    return {end};
  }

  // a kit's drum: the recording at the strength nearest the velocity, the next of its takes each time; played as
  // recorded, ringing out. Softer than its recording: quieter and darker, as a drum is hit softer.
  const RR = new Map();
  function hit(ctx, I, S, t, m, vel, dest){
    m = Math.round(m); const all = S.notes.filter(n => n.m === m); if(!all.length) return null;
    const lv = all.reduce((b, n) => Math.abs(n.lv - vel) < Math.abs(b - vel) ? n.lv : b, all[0].lv), takes = all.filter(n => n.lv === lv);
    const k = I.sample + m + '|' + lv, i = RR.get(k) || 0; RR.set(k, i + 1); const n = takes[i % takes.length];
    const src = ctx.createBufferSource(); src.buffer = n.buf;
    if(I.reverse) return backwards(ctx, src, n, t, null, vel, dest);
    const r = Math.min(1.4, Math.max(0.3, vel / lv)), g = ctx.createGain(); g.gain.value = r;
    const tone = ctx.createBiquadFilter(); tone.type = 'lowpass'; tone.frequency.value = Math.min(20000, Math.max(2500, 18000 * Math.pow(r, 1.5)));
    src.connect(tone); tone.connect(g); g.connect(dest);
    const end = t + n.buf.duration - n.off; src.start(t, n.off); src.stop(end + 0.01);
    return {end};
  }

  // REVERSED: an instrument with reverse: true plays its recordings backwards, timed so the strike, now the end, lands
  // as the note ends: a swell into the next beat. (A kit's drums: the whole recording; others: the note's length of it.)
  const REV = new WeakMap();
  function backwards(ctx, src, n, t, dur, vel, dest){
    let b = REV.get(n.buf); if(!b){ b = ctx.createBuffer(1, n.buf.length, n.buf.sampleRate); const a = n.buf.getChannelData(0), d = b.getChannelData(0);
      for(let i = 0; i < a.length; i++) d[i] = a[a.length - 1 - i]; REV.set(n.buf, b); }
    const rate = src.playbackRate.value; src = ctx.createBufferSource(); src.buffer = b; src.playbackRate.value = rate; const whole = (b.duration - n.off) / rate, len = dur == null ? whole : Math.min(whole, dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + Math.min(0.05, len / 4));
    src.connect(g); g.connect(dest); src.start(t, Math.max(0, b.duration - n.off - len * rate)); src.stop(t + len + 0.01);
    return {end: t + len};
  }

  // ── drift and the tape (see graph()) ──
  // MUSIC.drift(k, seconds): pull the music out of true, k from 0 (true) to 1 (badly wrong), over seconds. A section's
  // drift: k (with driftOver: seconds, or 'section' for all of it) does the same as it starts. tapeStop (seconds): the
  // tape slows to a halt and the music with it; the next section starts with the tape back to normal.
  const DR = {from: 0, to: 0, t0: 0, t1: 0};
  function driftAt(t){ if(t >= DR.t1) return DR.to; if(t <= DR.t0) return DR.from; return DR.from + (DR.to - DR.from) * (t - DR.t0) / (DR.t1 - DR.t0); }
  function drift(k, over = 2, at = now()){
    DR.from = driftAt(at); DR.to = k; DR.t0 = at; DR.t1 = at + Math.max(0.01, over);
    const O = out; if(!O) return; const tc = Math.max(0.01, over) / 3;
    O.wd.gain.setTargetAtTime(k * 0.012, at, tc); O.wl.frequency.setTargetAtTime(0.45 - 0.25 * k, at, tc);   // (wow: deeper, slower)
    for(const e of O.echoes) e.fb.setTargetAtTime(e.base + (0.93 - e.base) * k, at, tc);
  }
  function tapeStop(secs = 3, at = now()){
    const O = out; if(!O) return; const n = 64, c = new Float32Array(n);
    for(let i = 0; i < n; i++){ const u = i / (n - 1); c[i] = TAPE + secs * u * u / 2; }   // (the delay grows ever faster: the pitch falls to nothing)
    O.wob.delayTime.cancelScheduledValues(at); O.wob.delayTime.setValueAtTime(TAPE, at); O.wob.delayTime.setValueCurveAtTime(c, at, secs);
    O.wg.gain.cancelScheduledValues(at); O.wg.gain.setValueAtTime(1, at + secs * 0.6); O.wg.gain.linearRampToValueAtTime(0, at + secs);
    for(const e of O.echoes){ e.fb.cancelScheduledValues(at); e.fb.setValueAtTime(e.fb.value, at); e.fb.linearRampToValueAtTime(0, at + secs); }   // (the echoes die with it)
    O.stopped = true;
  }
  function tapeReset(O, at){
    if(!O.stopped) return; O.stopped = false;
    O.wob.delayTime.cancelScheduledValues(at); O.wob.delayTime.setValueAtTime(TAPE, at);
    O.wg.gain.cancelScheduledValues(at); O.wg.gain.setValueAtTime(0, at); O.wg.gain.linearRampToValueAtTime(1, at + 3);   // (slowly: what was left ringing stays buried)
    for(const e of O.echoes){ e.fb.cancelScheduledValues(at); e.fb.setValueAtTime(0, at); e.fb.setTargetAtTime(e.base + (0.93 - e.base) * driftAt(at), at, 0.5); }
  }
  // a section begins (at time at): its drift and tape
  function enter(P, name, at){
    const S = P.sections[name], O = out; if(!S || !O) return;
    if(!S.tapeStop) tapeReset(O, at);
    if(S.drift != null) drift(S.drift, S.driftOver === 'section' ? S.bars * beatsOf(P, S) * 60 / (S.bpm ?? P.bpm) : (S.driftOver ?? 2), at);
    if(S.tapeStop) tapeStop(S.tapeStop, at);
  }

  // ── the conductor: what's playing, a beat at a time ──
  // a section can have its own bpm and beats (a bar's): a piece in movements
  const beatsOf = (P, S) => S.beats ?? P.beats;
  const spb = () => { const P = M.piece, S = P.sections[M.sec]; return 60 / ((S && S.bpm) ?? P.bpm); };   // seconds a beat
  function secOf(P, name){ return P.sections[name] || P.sections[P.start]; }
  function startPiece(P, sec, t){
    M.piece = P; M.sec = sec || P.start; M.beat = 0; M.beatT = t;
    warm(P); if(P.sections[M.sec].drift == null) drift(0, 0.5, t); enter(P, M.sec, t);
  }
  // plucked strings are made once a pitch, and making one takes a few ms: make a piece's all as it starts (a level
  // loading), not in the middle of it, where it would cost a frame
  // (and its recorded instruments start loading)
  function warm(P){
    if(P.warm) return; P.warm = true;
    for(const tr of allTracks(P)) if(INST[tr.inst] && INST[tr.inst].sample) loadSample(INST[tr.inst].sample);
    for(const tr of allTracks(P)){ const I = INST[tr.inst]; if(!I || !PLUCKS[I.synth]) continue;
      for(const m of new Set(tr.notes.map(n => n[1] + (tr.detune || 0) / 100))) pluckBuf(m, PLUCKS[I.synth](I));
      for(const m of I.symp || []) pluckBuf(m, SYMP); }
  }
  const allTracks = P => Object.values(P.sections).flatMap(S => S.tracks || []);
  // the beat the clock has reached is due: queue its notes, then see whether anything waits for it
  function stepBeat(O){
    const P = M.piece, S = secOf(P, M.sec), t0 = M.beatT, b = M.beat, len = S.bars * beatsOf(P, S), sp = spb();
    for(const tr of S.tracks || []) for(const n of tr.notes){ if(n[0] < b || n[0] >= b + 1) continue;
      const t = t0 + (n[0] - b) * sp, v = voice(O, tr.inst, t, n[1], n[2] * sp, n[3] ?? 0.8, null, tr);
      if(v){ v.piece = P.name; M.voices.push(v); }
      if(M.log) M.log.push({t: +t.toFixed(4), piece: P.name, sec: M.sec, beat: b, inst: tr.inst, m: n[1], dur: +(n[2] * sp).toFixed(4)}); }
    for(const s of M.stings.filter(s => s.beat === b && s.sec === M.sec && s.piece === P)) playSting(O, s, t0);
    M.stings = M.stings.filter(s => !(s.beat === b && s.sec === M.sec && s.piece === P));
    // next beat: the end of the section moves to its next; a waiting change happens on its boundary
    let nb = b + 1, nt = t0 + sp, sec = M.sec; if(nb >= len){ nb = 0; sec = S.next || M.sec; }
    const W = M.pending;
    if(W && (W.at === 'beat' || (W.at === 'bar' && nb % beatsOf(P, S) === 0) || (W.at === 'end' && nb === 0))){
      M.pending = null; tails(nt, W.fade);
      if(W.piece){ startPiece(W.piece, W.section, nt); if(M.log) M.log.push({t: +nt.toFixed(4), change: W.piece.name, sec: M.sec}); return; }
      sec = W.section; nb = 0; if(M.log) M.log.push({t: +nt.toFixed(4), change: P.name, sec}); }
    if(nb === 0 && sec !== M.sec) enter(P, sec, nt);
    M.beat = nb; M.beatT = nt; M.sec = sec;
  }
  function tails(at, fade){                         // notes still sounding at a change fade out, over `fade` seconds
    for(const v of M.voices) if(v.end > at + fade && !v.fading){ v.fading = true; const g = v.f.gain; g.setValueAtTime(1, at); g.linearRampToValueAtTime(0, at + fade); v.end = at + fade; }
  }
  function schedule(O, until){
    if(!M.piece) return;
    while(M.beatT < until) stepBeat(O);
    const now = O.ctx.currentTime; M.voices = M.voices.filter(v => v.end > now);
  }

  // ── stingers: in the key of what's playing, on its beat ──
  function playSting(O, s, t){
    const Sg = STINGERS[s.name], {key, mode} = keyOf(), sp = M.piece ? spb() : 0.5;
    const lvl = ((M.piece && M.piece.sections[M.sec] && M.piece.sections[M.sec].sting) ?? 1) * (s.gain ?? 1);   // (a quiet section plays its stingers quietly)
    const notes = Sg.motif ? MOTIFS[Sg.motif] : Sg.notes, base = key + 12 * (Sg.octave || 0);
    let last = t;
    for(const n of notes){ const at = t + n[0] * sp * (Sg.speed ? 1 / Sg.speed : 1), m = degree(n[1], base, mode), dur = n[2] * sp / (Sg.speed || 1);
      voice(O, Sg.inst, at, m, dur, (n[3] ?? 0.9) * lvl, chan(O, Sg.inst, null, true));   // (through its instrument's level, place and hall)
      last = Math.max(last, at + dur);
      if(M.log) M.log.push({t: +at.toFixed(4), sting: s.name, inst: Sg.inst, m, beatT: +t.toFixed(4)}); }
    if(Sg.duck){ const g = O.duck.gain; g.cancelScheduledValues(t); g.setTargetAtTime(1 - Sg.duck, t, 0.08); g.setTargetAtTime(1, last, 0.6); }
  }

  // ── the real-time clock ──
  // A piece waits for its recordings before its first note (6 seconds at most: a phone on a slow line), or its opening would be missing
  // instruments; and if the game's been held up (a phone busy loading, or asleep) it picks up from now, not in a rush to catch up
  function tick(){ if(!ac || !M.playing || ac.state !== 'running') return; const t = ac.currentTime;
    if(M.hold){ if(!M.ready && t < M.hold) return; M.hold = 0; M.beatT = t + 0.05; }
    if(M.beatT < t - 0.25) M.beatT = t + 0.03;
    schedule(out, t + LOOKAHEAD); }
  function start(){
    if(!ac){ try { if(navigator.audioSession) navigator.audioSession.type = 'playback'; } catch(e){}   // (an iPhone's silent switch mutes a web page's sound unless it says it's playing music)
      try { ac = new (window.AudioContext || window.webkitAudioContext)({latencyHint: 'interactive'}); } catch(e){ return; }
      out = graph(ac); out.music.gain.value = M.on ? 1 : 0;
      scope = ac.createAnalyser(); scope.fftSize = 512; scope.smoothingTimeConstant = 0.72; out.duck.connect(scope); out.hall.connect(scope); }   // (music turned off before the first touch stays off)
    if(ac.state !== 'running' && ac.state !== 'closed') ac.resume().catch(() => {});                  // (suspended; or, on an iPhone, 'interrupted' by a call or the lock screen)
    if(!timer) timer = setInterval(tick, TICK);
  }
  // MUSIC.spectrum(bins): how loud the music is just now, low to high, into a Uint8Array of 256. False until there's sound. (It only listens: nothing it hears is changed)
  let scope = null;
  function spectrum(bins){ if(!scope || ac.state !== 'running') return false; scope.getByteFrequencyData(bins); return true; }
  // MUSIC.seconds(piece, section): how long a section is, once round
  function seconds(name, sec){ const P = PIECES[name], S = P && P.sections[sec]; return S ? S.bars * beatsOf(P, S) * 60 / (S.bpm ?? P.bpm) : 0; }
  const now = () => NOW != null ? NOW : (ac ? ac.currentTime : 0);   // (offline: the script's time)
  const songSamples = P => [...new Set([...allTracks(P).map(tr => tr.inst), ...Object.values(STINGERS).map(s => s.inst)].map(n => INST[n] && INST[n].sample).filter(Boolean))];
  // a song's recordings, and every stinger's, fetched before they're needed: one asked for only as it's played is silent the first time
  function load(name){ const P = PIECES[name]; return P ? Promise.all(songSamples(P).map(loadSample)) : Promise.resolve(); }
  function hold(P){ if(NOW != null) return; const need = [...new Set(allTracks(P).map(tr => INST[tr.inst] && INST[tr.inst].sample).filter(Boolean))];
    if(need.every(s => SAMPLES[s] && SAMPLES[s].notes)) return; M.ready = false; M.hold = now() + 6; Promise.all(need.map(loadSample)).then(() => { M.ready = true; }); load(P.name); }
  function play(name, o = {}){
    const P = PIECES[name]; if(!P) return; warm(P);   // (now, while the level loads, not at the bar line it starts on)
    if(!M.piece || o.at === 'now' || !M.playing){ if(M.piece) tails(now(), o.fade ?? 0.6); M.pending = null; startPiece(P, o.section, now() + 0.05); M.playing = true; hold(P); return; }
    if(M.piece === P && !o.section) return;          // (already playing it)
    M.pending = {piece: P, section: o.section, at: o.at || 'bar', fade: o.fade ?? 0.6};
  }
  function section(name, o = {}){
    if(!M.piece || !M.piece.sections[name]) return;
    if(name === M.sec && o.at !== 'now'){ if(M.pending && !M.pending.piece) M.pending = null; return; }   // (stay: a waiting change is called off)
    if(M.hold){ M.sec = name; M.beat = 0; M.pending = null; enter(M.piece, name, now()); return; }     // (not begun yet: it begins there)
    if(o.at === 'now'){ tails(now(), o.fade ?? 0.6); M.pending = null; M.sec = name; M.beat = 0; M.beatT = now() + 0.05; enter(M.piece, name, M.beatT); return; }
    M.pending = {section: name, at: o.at || 'bar', fade: o.fade ?? 0.6};
  }
  function sting(name, o = {}){                     // on the next beat (or bar) of what's playing; o.gain: louder or softer
    if(!STINGERS[name]) return;
    if(!M.piece || !out){ return; }
    const P = M.piece, S = secOf(P, M.sec), len = S.bars * beatsOf(P, S);
    let b = M.beat; if(o.at === 'bar') while(b % beatsOf(P, S)) b++;
    if(b >= len){ return; }                          // (past the section's end: rare; skipped rather than misplaced)
    M.stings.push({name, beat: b, sec: M.sec, piece: P, gain: o.gain});
    const I = INST[STINGERS[name].inst]; if(I && I.sample) loadSample(I.sample);
  }
  // (a sound effect: an instrument, once, now, on nobody's beat)
  function tap(name, vel = 0.6, m = 60, dur = 0.2){ if(!out || !INST[name]) return; if(INST[name].sample) loadSample(INST[name].sample); voice(out, name, now() + 0.005, m, dur, vel); }
  function stop(fade = 1){ tails(now(), fade); M.playing = false; M.piece = null; M.pending = null; drift(0, fade); if(out) tapeReset(out, now() + fade); }
  function setOn(on){ M.on = on; if(out) out.music.gain.setTargetAtTime(on ? 1 : 0, now(), 0.15); }
  function duck(k){ if(out) out.music.gain.setTargetAtTime(M.on ? 1 - k : 0, now(), 0.4); }

  // ── offline: the same music into a buffer (tests, demos) ──
  // script: [[seconds, () => {...}], ...] run at those times (MUSIC.section, MUSIC.sting...). Resolves to an AudioBuffer.
  function render(seconds, script = [], sr = 44100){
    const ctx = new OfflineAudioContext(2, Math.ceil(seconds * sr), sr), O = graph(ctx);
    const keep = {...M, voices: [], stings: []}, keepDR = {...DR}, wasAc = ac, wasOut = out;
    const names = new Set(Object.values(INST).filter(I => I.sample).map(I => I.sample));
    return Promise.all([...names].map(loadSample)).then(() => {
      ac = ctx; out = O; M.voices = []; M.stings = []; M.pending = null; M.playing = true; Object.assign(DR, {from: 0, to: 0, t0: 0, t1: 0});
      const steps = [...script].sort((a, b) => a[0] - b[0]); let k = 0;
      for(let t = 0; t <= seconds; t += 0.05){
        while(k < steps.length && steps[k][0] <= t){ NOW = t; steps[k][1](); k++; }
        NOW = t; schedule(O, Math.min(seconds, t + LOOKAHEAD));
      }
      NOW = null; ac = wasAc; out = wasOut; Object.assign(M, keep); Object.assign(DR, keepDR);
      return ctx.startRendering();
    });
  }

  // ── the score's means ──
  function instrument(name, def){ INST[name] = def; }
  function piece(name, P){ P.name = name; P.start = P.start || Object.keys(P.sections)[0]; P.mode = P.mode || 'major'; PIECES[name] = P; }
  function stinger(name, S){ STINGERS[name] = S; }
  function motif(name, notes){ MOTIFS[name] = notes; }
  // (shift: moved by that many scale degrees, -2 a third below: a harmony line for a second player)
  function theme(name, o = {}){
    const sp = o.speed || 1, base = (o.key ?? 60) + 12 * (o.octave || 0), mode = o.mode || 'major', at = o.at || 0;
    return MOTIFS[name].map(n => [at + n[0] / sp, degree(n[1] + (o.shift || 0), base, mode), n[2] / sp, n[3] ?? 0.8]);
  }

  // ARPEGGIOS  MUSIC.arp(notes, {rate, pattern, octaves, gate, vel}): held chords (notes starting together) become a
  // run of single notes through them: rate a beat ('2': twice a beat), pattern 'up', 'down', 'updown' or 'outside' (low,
  // high, next low...), over octaves, each note gate of its step long. Ready for a track, like theme().
  function arp(notes, o = {}){
    const rate = o.rate || 2, oct = o.octaves || 1, gate = o.gate ?? 0.7, out = [], by = new Map();
    for(const n of notes){ if(!by.has(n[0])) by.set(n[0], []); by.get(n[0]).push(n); }
    for(const [at, ch] of by){ const ps = [...new Set(ch.map(n => n[1]))].sort((a, b) => a - b), len = Math.max(...ch.map(n => n[2]));
      let seq = []; for(let k = 0; k < oct; k++) seq.push(...ps.map(p => p + 12 * k));
      if(o.pattern === 'down') seq.reverse();
      else if(o.pattern === 'updown') seq = [...seq, ...seq.slice(1, -1).reverse()];
      else if(o.pattern === 'outside'){ const s2 = []; for(let i = 0, j = seq.length - 1; i <= j; i++, j--){ s2.push(seq[i]); if(i !== j) s2.push(seq[j]); } seq = s2; }
      const steps = Math.round(len * rate);
      for(let i = 0; i < steps; i++) out.push([at + i / rate, seq[i % seq.length], gate / rate, (o.vel ?? 0.7) * (i % 2 ? 0.82 : 1)]); }
    return out;
  }

  // STRUMMING  MUSIC.strum(chords, shapes, hand, {vel, seed, beats}): a guitar part as a hand plays it. shapes: {name: [six strings' notes, lowest
  // first; 0 not played]}; chords: a name for each bar. hand: patterns of strokes, a bar each, gone round in turn: [beat, 'd' down or 'u' up, lowest
  // string, highest, how hard, beats between one string and the next], or [beat, 'h', string, semitones, only on this chord]: a finger hammered on or
  // lifted off. Every string rings until it's struck again; time and touch are a little loose (seed: another player). Ready for a track, like theme().
  function strum(chords, shapes, hand, o = {}){
    const vel = o.vel ?? 0.6, seed = o.seed || 0, beats = o.beats || 7, hits = []; let q = seed * 97;
    const R = (i, k) => { const h = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return h - Math.floor(h); };
    chords.forEach((c, bar) => { const S = shapes[c], b = bar * beats;
      for(const [e, way, lo, hi, k, gap] of hand[bar % hand.length]){ const jt = (R(++q, 7) - 0.5) * 0.06;
        if(way === 'h'){ if(S[lo] && (!k || k === c)) hits.push([b + e + jt, S[lo] + hi, vel * 0.42, lo]); continue; }
        const on = []; for(let s = lo; s <= hi; s++) if(S[s]) on.push(s); if(way === 'u') on.reverse();
        on.forEach((s, i) => hits.push([Math.max(0, b + e + jt + i * gap * (0.85 + 0.3 * R(q * 7 + i, 8))), S[s], vel * k * (way === 'd' ? 1 - i * 0.035 : 0.85 + i * 0.04) * (0.86 + 0.28 * R(q * 11 + i, 9)), s])); } });
    const end = chords.length * beats; hits.sort((a, b) => a[0] - b[0]);
    return hits.map((h, i) => { const next = hits.slice(i + 1).find(n => n[3] === h[3]); return [h[0], h[1], Math.max(0.2, Math.min(9, (next ? next[0] : end) - h[0] - 0.02)), h[2]]; });
  }

  const api = {start, play, arp, strum, tap, load, drift, tapeStop, get driftLevel(){ return driftAt(now()); }, get driftTarget(){ return DR.to; }, section, sting, stop, setOn, duck, spectrum, seconds, render, instrument, piece, stinger, motif, theme, degree,
    loadSample, state: M, MODES, get context(){ return ac; }, get pieces(){ return PIECES; }, get instruments(){ return INST; }};
  return api;
})();
