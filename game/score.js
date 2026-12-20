// ═══ HOMEBOUND 3's music: the instruments, the themes, the pieces ═══
// Written for the engine's music (engine/music.js, which explains the notation). For now: the two leitmotifs, a few
// stingers, a title piece, and the Playground's test piece, which builds the way a long instrumental does: one
// figure going round, instruments joining it, a quiet turn underground, and everything at the view.
//
// THE PLAYGROUND PIECE: D major, 7/8 (2+2+3: the beat is an eighth). One piano figure throughout; four bars to a turn
// of its chords, D, G, Bm, A. Parts come in pairs, one in each ear, a few ms and cents apart (MUSIC's track pan, late,
// detune): the piano left, a guitar doubling it right; a melody left, its double or a harmony right.
//   dawn   the piano alone, a pad under it. Goes on by itself to:
//   walk   + bass, harp; then Barnes's theme on the flute             (ground, ledges)
//   under  B minor, hushed: harp, cello, glockenspiel                (crawl, hide)
//   water  + strings, voices on 'oo', Moon's theme on the flute       (pool)
//   view   everything: horns with Barnes's theme, bells, timpani, voices, then the electric guitar   (the view on)

// ── the instruments ──
MUSIC.instrument('piano', {sample: 'piano', gain: 0.55, pan: -0.55, release: 0.6, reverb: 0.3});
MUSIC.instrument('harp', {sample: 'harp', gain: 0.5, pan: 0.6, release: 0.8, reverb: 0.4});
MUSIC.instrument('strings', {sample: 'strings', gain: 0.32, pan: 0.1, attack: 0.35, release: 1.2, reverb: 0.45});
MUSIC.instrument('cello', {sample: 'cello', gain: 0.42, pan: -0.25, attack: 0.15, release: 0.8, reverb: 0.35});
MUSIC.instrument('horn', {sample: 'horn', gain: 0.38, pan: -0.3, attack: 0.06, release: 0.7, reverb: 0.5});
MUSIC.instrument('flute', {sample: 'flute', gain: 0.36, pan: -0.4, attack: 0.05, release: 0.5, reverb: 0.45});
MUSIC.instrument('glock', {sample: 'glock', gain: 0.25, pan: 0.45, reverb: 0.5});
MUSIC.instrument('bells', {sample: 'bells', gain: 0.4, pan: 0.2, reverb: 0.55, damp: false});
MUSIC.instrument('timpani', {sample: 'timpani', gain: 0.55, reverb: 0.4, damp: false});
MUSIC.instrument('roll', {sample: 'timpaniroll', gain: 0.4, attack: 1.2, release: 0.3, reverb: 0.4});
MUSIC.instrument('guitar', {synth: 'pluck', gain: 0.3, pan: 0.3, bright: 0.55, decay: 4, reverb: 0.3});
MUSIC.instrument('mandolin', {synth: 'pluck', gain: 0.2, pan: 0.5, bright: 0.8, decay: 1, pick: 0.2, body: 500, ring: 0.05, reverb: 0.4});
MUSIC.instrument('electric', {synth: 'lead', gain: 0.26, pan: -0.7, drive: 5, tone: 3000, vibrato: 16, grit: 0.4, release: 0.6, reverb: 0.5});
MUSIC.instrument('electric2', {synth: 'lead', gain: 0.26, pan: 0.7, drive: 4.5, tone: 2700, vibrato: 12, rate: 4.7, grit: 0.4, release: 0.6, reverb: 0.5});   // (the second take: a touch darker, its vibrato slower)
MUSIC.instrument('voices', {synth: 'choir', gain: 0.26, vowel: 'ah', reverb: 0.6});
MUSIC.instrument('voicesOo', {synth: 'choir', gain: 0.26, vowel: 'oo', reverb: 0.6});
MUSIC.instrument('bass', {synth: 'bass', gain: 0.55, reverb: 0.08});
MUSIC.instrument('pad', {synth: 'pad', gain: 0.35, reverb: 0.5});
// the drums: recorded (marching snare, tenor drums, a giant drum, bass drum, cymbals, shaker), and a made kick and hats
MUSIC.instrument('perc', {sample: 'perc', gain: 0.8, reverb: 0.35});
MUSIC.instrument('kit', {synth: 'beat', gain: 0.5, reverb: 0.06});
const DR = {bass: 35, rim: 37, snare: 38, tenorLo: 41, tenorHi: 43, giant: 47, crash: 49, swell: 52, shaker: 54, kick: 36, hat: 42, hatOpen: 46};
const DR_SWELL = 3.676;   // seconds the cymbal swell takes to reach its loudest (tools/drums.py)

// ── the leitmotifs: in scale degrees, so they can be in any key ──
// Barnes: climbs and comes home, four bars of 7/8 (28 eighths). Over D, G, Bm, A.
MUSIC.motif('barnes', [[0, 5, 4], [4, 6, 1], [5, 8, 2], [7, 9, 6], [14, 8, 2], [16, 7, 2], [18, 6, 3], [21, 5, 7]]);
// Moon: lighter, quicker, and left asking (it ends on the second, not the home note). Two bars.
MUSIC.motif('moon', [[0, 3, 1], [1, 5, 1], [2, 10, 3], [5, 9, 2], [7, 8, 4], [11, 9, 3]]);

// ── stingers: short phrases, played in the key of whatever's playing ──
MUSIC.stinger('win', {inst: 'bells', notes: [[0, 8, 2], [1, 5, 2], [2, 8, 2], [3, 10, 6, 1]], duck: 0.5});
MUSIC.stinger('winHorn', {inst: 'horn', notes: [[0, 1, 2, 0.7], [1, 5, 2, 0.75], [2, 8, 6, 0.85]]});
MUSIC.stinger('hush', {inst: 'harp', notes: [[0, 1, 4, 0.5], [0.25, 5, 4, 0.42], [0.5, 8, 4, 0.36]], octave: -1, duck: 0.35});   // (a low open fifth, rolled: held breath)
MUSIC.stinger('ripple', {inst: 'harp', notes: [[0, 1, 0.5, 0.6], [0.5, 3, 0.5, 0.6], [1, 5, 0.5, 0.65], [1.5, 8, 3, 0.7]], octave: 1});
MUSIC.stinger('moon', {inst: 'flute', motif: 'moon', octave: 1, duck: 0.25});

// ── writing helpers ──
const SC = {
  // chords as five tones, low to high, for the piano figure to run through
  D: [50, 57, 62, 64, 66], G: [50, 57, 62, 67, 71], Bm: [47, 54, 59, 61, 62], A: [45, 52, 57, 62, 64],
  Gr: [43, 50, 55, 57, 59], Em: [40, 47, 52, 54, 55], Fs: [42, 49, 54, 59, 61],
  // held voicings, for strings and voices
  V: {D: [66, 69, 74], G: [67, 71, 74], Bm: [66, 71, 74], A: [64, 69, 73], Gr: [67, 71, 74], Em: [67, 71, 76], Fs: [66, 70, 73]},
  root: {D: 38, G: 43, Bm: 47, A: 45, Gr: 43, Em: 40, Fs: 42},
};
// the figure: 2+2+3, up and back; accents on the groups' starts
function scFigure(chords, up = 12, vel = 0.7, pat = [0, 1, 2, 3, 4, 3, 2]){
  const n = [];
  chords.forEach((c, bar) => pat.forEach((i, k) => n.push([bar * 7 + k, SC[c][i] + up, k === 6 ? 2 : 3, (k === 0 || k === 2 || k === 4) ? vel : vel * 0.78])));
  return n;
}
const scHeld = (chords, up = 0, vel = 0.7, len = 7) => chords.flatMap((c, bar) => SC.V[c].map(m => [bar * 7, m + up, len, vel]));
const scBass = (chords, vel = 0.8) => chords.flatMap((c, bar) => [[bar * 7, SC.root[c], 3.5, vel], [bar * 7 + 4, SC.root[c] + 12, 2.5, vel * 0.75]]);
// a held melody as a mandolin plays one: each note picked over and over, `per` picks a beat
const scTremolo = (notes, per = 2) => notes.flatMap(n => Array.from({length: Math.max(1, Math.round(n[2] * per))}, (_, i) => [n[0] + i / per, n[1], 1 / per, (n[3] ?? 0.8) * (i ? 0.75 : 0.9)]));
// a drum part: one bar's hits [eighth, drum, velocity], on the bars given (counting from 0)
const scDrum = (hits, bars) => bars.flatMap(b => hits.map(h => [b * 7 + h[0], h[1], 0.5, h[2]]));
const scBars = (a, b) => Array.from({length: b - a}, (_, i) => a + i);
// the cymbal swell, timed to be at its loudest on `beat` (at the piece's tempo)
const scSwellInto = (beat, bpm, v = 0.8) => [[beat - DR_SWELL / (60 / bpm), DR.swell, 0.5, v]];
const scShift = (notes, by) => notes.map(n => [n[0] + by, ...n.slice(1)]);
const scTwice = (notes, bars) => [...notes, ...scShift(notes, bars * 7)];

const PG_CH = ['D', 'G', 'Bm', 'A'];
MUSIC.piece('playground', {bpm: 216, beats: 7, key: 62, mode: 'major', start: 'dawn', sections: {
  dawn: {bars: 4, next: 'walk', tracks: [
    {inst: 'piano', notes: scFigure(PG_CH, 12, 0.55)},
    {inst: 'pad', notes: scHeld(PG_CH, -12, 0.5)},
  ]},
  walk: {bars: 8, tracks: [
    {inst: 'piano', notes: scTwice(scFigure(PG_CH, 12, 0.6), 4)},
    {inst: 'bass', notes: scTwice(scBass(PG_CH), 4)},
    {inst: 'harp', notes: scTwice(scFigure(PG_CH, 24, 0.35, [4, 2, 3, 1, 2, 0, 1]), 4)},
    {inst: 'guitar', pan: 0.6, late: 0.014, notes: scTwice(scFigure(PG_CH, 12, 0.5), 4)},           // (the piano's figure, doubled right)
    {inst: 'flute', pan: -0.5, notes: MUSIC.theme('barnes', {key: 62, octave: 1, at: 28})},
    {inst: 'mandolin', pan: 0.55, late: 0.01, notes: scTremolo(MUSIC.theme('barnes', {key: 62, octave: 1, at: 28}), 3)},
    // a low pulse: the shaker throughout, right; a soft kick once the theme comes
    {inst: 'perc', pan: 0.5, notes: scDrum([[0, DR.shaker, 0.45], [1, DR.shaker, 0.28], [2, DR.shaker, 0.4], [3, DR.shaker, 0.26], [4, DR.shaker, 0.42], [5, DR.shaker, 0.26], [6, DR.shaker, 0.3]], scBars(0, 8))},
    {inst: 'kit', notes: scDrum([[0, DR.kick, 0.55], [4, DR.kick, 0.45]], scBars(4, 8))},
  ]},
  under: {bars: 4, key: 59, mode: 'minor', tracks: [
    {inst: 'harp', pan: -0.5, notes: scFigure(['Bm', 'Gr', 'Em', 'Fs'], 12, 0.4)},
    {inst: 'guitar', pan: 0.5, late: 0.018, notes: scFigure(['Bm', 'Gr', 'Em', 'Fs'], 12, 0.3)},
    {inst: 'cello', notes: [[0, 47, 14, 0.6], [14, 40, 7, 0.55], [21, 42, 7, 0.6]]},
    {inst: 'pad', notes: scHeld(['Bm', 'Gr', 'Em', 'Fs'], -12, 0.35)},
    {inst: 'glock', notes: [[4, 78, 2, 0.35], [18, 76, 2, 0.3], [25, 73, 3, 0.3]]},
  ]},
  water: {bars: 4, tracks: [
    {inst: 'piano', notes: scFigure(['Gr', 'D', 'Em', 'A'], 12, 0.5)},
    {inst: 'harp', notes: scFigure(['Gr', 'D', 'Em', 'A'], 24, 0.35, [4, 3, 2, 3, 4, 3, 2])},
    {inst: 'bass', notes: scBass(['Gr', 'D', 'Em', 'A'], 0.65)},
    {inst: 'strings', notes: scHeld(['Gr', 'D', 'Em', 'A'], 0, 0.6)},
    {inst: 'voicesOo', notes: scHeld(['Gr', 'D', 'Em', 'A'], -12, 0.55)},
    {inst: 'flute', pan: 0.55, notes: MUSIC.theme('moon', {key: 62, octave: 1, at: 7})},
    {inst: 'flute', pan: -0.55, late: 0.012, detune: -6, notes: MUSIC.theme('moon', {key: 62, octave: 1, at: 7, shift: -2}).map(n => [n[0], n[1], n[2], (n[3] ?? 0.8) * 0.8])},   // (a third below, the other ear)
  ]},
  view: {bars: 8, tracks: [
    {inst: 'piano', notes: scTwice(scFigure(PG_CH, 12, 0.65), 4)},
    {inst: 'harp', notes: scTwice(scFigure(PG_CH, 24, 0.4, [4, 2, 3, 1, 2, 0, 1]), 4)},
    {inst: 'guitar', pan: 0.6, late: 0.014, notes: scTwice(scFigure(PG_CH, 12, 0.45), 4)},
    {inst: 'bass', notes: scTwice(scBass(PG_CH, 0.9), 4)},
    {inst: 'strings', notes: scTwice(scHeld(PG_CH, 0, 0.75), 4)},
    {inst: 'voices', notes: scTwice(scHeld(PG_CH, -12, 0.7), 4)},
    {inst: 'horn', pan: -0.45, notes: scTwice(MUSIC.theme('barnes', {key: 62, octave: 0}), 4)},
    {inst: 'cello', pan: 0.45, late: 0.012, notes: scTwice(MUSIC.theme('barnes', {key: 62, octave: -1}), 4)},          // (the horns' line an octave down, the other side)
    {inst: 'electric', notes: MUSIC.theme('barnes', {key: 62, octave: 1, at: 28}).map(n => [n[0], n[1], n[2], 0.75])},
    {inst: 'electric2', late: 0.017, detune: 7, notes: MUSIC.theme('barnes', {key: 62, octave: 1, at: 28}).map(n => [n[0], n[1], n[2], 0.72])},   // (double-tracked)
    {inst: 'bells', notes: scTwice([[0, 74, 7, 0.9], [7, 74, 7, 0.75], [14, 71, 7, 0.8], [21, 69, 7, 0.85]], 4)},
    {inst: 'timpani', notes: scTwice([[0, 50, 4, 0.9], [14, 47, 4, 0.75], [21, 45, 3, 0.8], [25, 45, 1, 0.6], [26, 45, 1, 0.7]], 4)},
    {inst: 'roll', notes: [[49, 45, 6.5, 0.7]]},
    // the drums, at full weight. 7/8 grouped 2+2+3: kick on the groups' first two, the snare answering, a fill each four bars
    {inst: 'kit', notes: scDrum([[0, DR.kick, 0.85], [4, DR.kick, 0.75]], scBars(0, 8))},
    {inst: 'kit', pan: -0.45, notes: scDrum([[0, DR.hat, 0.45], [1, DR.hat, 0.25], [2, DR.hat, 0.4], [3, DR.hat, 0.25], [4, DR.hat, 0.42], [5, DR.hat, 0.25], [6, DR.hatOpen, 0.32]], scBars(0, 8))},
    {inst: 'perc', pan: 0.5, notes: scDrum([[0, DR.shaker, 0.42], [1, DR.shaker, 0.26], [2, DR.shaker, 0.38], [3, DR.shaker, 0.26], [4, DR.shaker, 0.4], [5, DR.shaker, 0.26], [6, DR.shaker, 0.3]], scBars(0, 8))},
    {inst: 'perc', pan: -0.1, notes: [
      ...scDrum([[2, DR.snare, 0.8], [5, DR.snare, 0.25], [6, DR.snare, 0.7]], [0, 1, 2, 4, 5, 6]),
      ...scDrum([[2, DR.snare, 0.8], [3, DR.snare, 0.3], [3.5, DR.snare, 0.38], [4, DR.snare, 0.45], [4.5, DR.snare, 0.55], [5, DR.snare, 0.62], [5.5, DR.snare, 0.72], [6, DR.snare, 0.85], [6.5, DR.snare, 0.95]], [3]),   // (a roll up into the guitars)
      ...scDrum([[2, DR.snare, 0.8], [5, DR.rim, 0.75]], [7])]},
    {inst: 'perc', pan: 0.3, notes: scDrum([[0, DR.tenorHi, 0.7], [1, DR.tenorHi, 0.6], [2, DR.tenorLo, 0.75], [3, DR.tenorLo, 0.65], [4, DR.tenorHi, 0.8], [5, DR.tenorLo, 0.85], [6, DR.giant, 0.95]], [7])},   // (round the drums, back to the top)
    {inst: 'perc', notes: [...scDrum([[0, DR.giant, 0.9]], [0, 2, 4, 6]), ...scDrum([[0, DR.bass, 0.85]], [0, 4])]},
    {inst: 'perc', pan: 0.35, notes: [...scDrum([[0, DR.crash, 0.85]], [0, 4]), ...scSwellInto(28, 216)]},
  ]},
}});

// the title: slow, and Moon's theme before anything else (it's his story too)
MUSIC.piece('title', {bpm: 63, beats: 4, key: 62, mode: 'major', sections: {
  open: {bars: 8, tracks: [
    {inst: 'strings', notes: ['D', 'Bm', 'G', 'A', 'D', 'Bm', 'G', 'A'].flatMap((c, b) => SC.V[c].map(m => [b * 4, m - 12, 4, 0.55]))},
    {inst: 'cello', notes: ['D', 'Bm', 'G', 'A', 'D', 'Bm', 'G', 'A'].map((c, b) => [b * 4, SC.root[c] + 12, 4, 0.5])},
    {inst: 'bells', notes: [[0, 74, 4, 0.7], [8, 71, 4, 0.55], [16, 74, 4, 0.7], [24, 69, 4, 0.6]]},
    {inst: 'piano', notes: MUSIC.theme('moon', {key: 62, octave: 1, at: 16, speed: 2})},
    {inst: 'voicesOo', notes: [[16, 62, 16, 0.4], [16, 66, 16, 0.35]]},
  ]},
}});

// ── the levels' cues: where in a level each section belongs (game/sound.js follows them) ──
// [from x, section, sections that may go on playing there]
PG.music = [[0, 'walk', ['dawn']], [440, 'under'], [790, 'water'], [1220, 'view']];
// sound effects that are musical: a stinger (or two) for the effect's name; the rest are still silent
const SCORE_STINGS = {win: ['win', 'winHorn'], splash: ['ripple'], hide: ['hush'], view: ['moon']};
