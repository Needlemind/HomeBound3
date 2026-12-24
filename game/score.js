// ═══ HOMEBOUND 3's music: the instruments, the themes, the pieces ═══
// Written for the engine's music (engine/music.js, which explains the notation). For now: the two leitmotifs, a few
// stingers, a title piece, and the Playground's test piece, which builds the way a long instrumental does: one
// figure going round, instruments joining it, a quiet turn underground, and everything at the view.
//
// THE PLAYGROUND PIECE: D major, 7/8 (2+2+3: the beat is an eighth). Two acoustic guitars throughout, fingerpicked and strummed; four
// bars to a turn of its chords, D, G, Bm, A. Parts come in pairs, one in each ear, a few ms and cents apart (MUSIC's
// track pan, late, detune). Who plays whom: Barnes is the piano (the cello his shadow), left; Moon the flute, right.
//   dawn   the fingerpicked guitar alone, left, a pad under it. Goes on by itself to:
//   walk   + bass, harp, the strummed guitar right; then Barnes's theme on the piano   (ground, ledges)
//   under  B minor, hushed: harp, cello, glockenspiel                (crawl, hide)
//   water  + strings, voices on 'oo', Moon's theme on the flute       (pool)
//   view   everything: Barnes's theme on the piano in octaves, bells, timpani, voices, then the electric guitar   (the view on)

// ── the instruments ──
MUSIC.instrument('piano', {sample: 'piano', gain: 0.55, pan: -0.55, release: 0.6, reverb: 0.3});
MUSIC.instrument('harp', {sample: 'harp', gain: 0.5, pan: 0.6, release: 0.8, reverb: 0.4});
MUSIC.instrument('strings', {sample: 'strings', gain: 0.32, pan: 0.1, attack: 0.35, release: 1.2, reverb: 0.45});
MUSIC.instrument('cello', {sample: 'cello', gain: 0.42, pan: -0.25, attack: 0.15, release: 0.8, reverb: 0.35});
MUSIC.instrument('horn', {sample: 'horn', gain: 0.38, pan: -0.3, attack: 0.06, release: 0.7, reverb: 0.5});
MUSIC.instrument('flute', {sample: 'flute', gain: 0.36, pan: 0.45, attack: 0.05, release: 0.5, reverb: 0.45});
MUSIC.instrument('glock', {sample: 'glock', gain: 0.25, pan: 0.45, reverb: 0.5});
MUSIC.instrument('bells', {sample: 'bells', gain: 0.4, pan: 0.2, reverb: 0.55, damp: false});
MUSIC.instrument('timpani', {sample: 'timpani', gain: 0.55, reverb: 0.4, damp: false});
MUSIC.instrument('roll', {sample: 'timpaniroll', gain: 0.4, attack: 1.2, release: 0.3, reverb: 0.4});
MUSIC.instrument('guitar', {synth: 'pluck', gain: 0.3, pan: 0.3, bright: 0.55, decay: 4, reverb: 0.3});
MUSIC.instrument('guitarL', {synth: 'pluck', gain: 0.3, pan: -0.6, bright: 0.5, decay: 5, pick: 0.18, body: 180, ring: 0.6, reverb: 0.3});   // (fingerpicked, left)
MUSIC.instrument('guitarR', {synth: 'pluck', gain: 0.24, pan: 0.6, bright: 0.62, decay: 3, pick: 0.1, body: 240, ring: 0.25, reverb: 0.3});   // (strummed, right: a hand damping it)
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
MUSIC.stinger('tell', {inst: 'cello', notes: [[0, 1, 1, 0.5]], octave: -1});   // (Planet life: one low note under every tell, the same across the planet)

// level 1 (LEVEL_01.md): Moon pleased with himself; Moon somewhere near, his theme's first three notes; and Immortal, far off,
// two notes of her theme and no more. Her voice is from her own set (a Mellotron choir), never his flute
MUSIC.stinger('moonYes', {inst: 'flute', notes: [[0, 5, 1, 0.8], [1, 8, 1, 0.8], [2, 10, 2.5, 0.9]], octave: 1});
MUSIC.stinger('moonNear', {inst: 'flute', notes: [[0, 3, 1.5], [1.5, 5, 1.5], [3, 10, 4]], octave: 1});
MUSIC.instrument('callFar', {synth: 'choir', vowel: 'oo', attack: 0.5, release: 1.8, gain: 0.8, pan: 0.75, reverb: 0.9, fx: {tape: {rate: 0.4, depth: 0.0016}, echo: {time: 0.6, feedback: 0.4, mix: 0.35}}});
MUSIC.stinger('call', {inst: 'callFar', notes: [[0, 5, 5, 0.8], [5, 6, 9, 0.7]]});
// the echo (game/field-echo.js), after HB2's sonar: a pure note dying away. Moon's is high; the answer is lower, late, far to the right
MUSIC.instrument('ping', {synth: 'fm', ratio: 2.01, index: 0.25, mdecay: 0.25, decay: 2.2, ring: true, gain: 0.5, pan: 0, reverb: 0.5});
MUSIC.instrument('pingFar', {synth: 'fm', ratio: 2.01, index: 0.2, mdecay: 0.25, decay: 3, ring: true, gain: 0.26, pan: 0.7, reverb: 0.9, fx: {echo: {time: 0.55, feedback: 0.45, mix: 0.4}}});
MUSIC.stinger('pingMoon', {inst: 'ping', notes: [[0, 5, 2, 0.8]], octave: 2});
MUSIC.stinger('pingFar', {inst: 'pingFar', notes: [[0, 5, 4, 0.8]], octave: 1});
// Hide and seek: a bud ducking (two quick notes down), and coming up for a look (one up)
MUSIC.stinger('budDuck', {inst: 'glint', notes: [[0, 5, 0.5, 0.7], [0.5, 1, 0.5, 0.6]], octave: 1});
MUSIC.stinger('budPeek', {inst: 'glint', notes: [[0, 3, 0.5, 0.45]], octave: 1});
// the creeper on the cliff (game/field-taken.js): dry scratches as it feels its way up, and a slither as it draws back. The planet's own
// set (wood on stone), so no notes
MUSIC.instrument('scratch', {synth: 'scrape', gain: 0.9, pan: 0.15, len: 0.75, grains: 34, tick: 0.005, from: 2100, to: 3000, reverb: 0.12});
MUSIC.instrument('slither', {synth: 'scrape', gain: 0.9, pan: 0.05, len: 1.7, grains: 130, tick: 0.004, from: 2600, to: 650, reverb: 0.2});
MUSIC.stinger('creep', {inst: 'scratch', notes: [[0, 1, 2, 0.8]]});
MUSIC.stinger('slither', {inst: 'slither', notes: [[0, 1, 4, 0.8]]});
// his boots, on grass: a swish and a soft weight (SCORE_FEET: [instrument, how hard] by what he's done, by what he's walking on)
MUSIC.instrument('swish', {synth: 'scrape', gain: 0.5, pan: 0, len: 0.1, grains: 420, tick: 0.0015, from: 2600, to: 1500, q: 0.6, reverb: 0.03});
MUSIC.instrument('swishLong', {synth: 'scrape', gain: 0.5, pan: 0, len: 0.2, grains: 420, tick: 0.0018, from: 2400, to: 900, q: 0.5, reverb: 0.05});
MUSIC.instrument('tread', {synth: 'scrape', gain: 1, pan: 0, len: 0.07, grains: 300, tick: 0.006, from: 170, to: 90, q: 0.9, reverb: 0.02});
// ONE SOUND, NOW  what a level can ask for with SND.hit(name, how hard, which): at once, not on the beat. The level says what's happened; what that sounds like is all in here (Scott: the music
// never "lives within the level itself"). Each gives [instrument, how hard, note, length]
const SCORE_SKIM = [62, 64, 66, 69, 71, 74, 76, 78, 81, 83, 86, 88, 90];          // (a skim, going up: a note a bounce)
const SCORE_HITS = {
  leafUp: v => [['leafUp', 0.9 * v]], crumble: v => [['crumble', 0.55 * v]], podLeaf: v => [['podLeaf', 0.8 * v]], podOpen: v => [['podOpen', 0.8 * v]], podRise: (v, n) => [[['podA', 'podB', 'podC'][n % 3], v]],
  skim: (v, n) => [['skimHop', v, SCORE_SKIM[Math.max(0, Math.min(SCORE_SKIM.length - 1, n))]]],
};
const SCORE_FEET = {grass: {step: [['swish', 0.42], ['tread', 0.5]], jump: [['swish', 0.55]], land: [['swishLong', 0.5], ['tread', 0.8]]}};
// a Snapper shutting, and one opening at Moon's tap (level 3). Scott: "the snapper 'ding' is a bit off putting, not plant-like enough". So no note in it: big wet leaves clapped
// together, and a hollow pod behind them, three sizes of it in turn; and a stalk creaking as it's eased open
MUSIC.instrument('podLeaf', {synth: 'scrape', gain: 1.1, pan: 0.05, len: 0.11, grains: 300, tick: 0.003, from: 1700, to: 420, q: 0.7, reverb: 0.1});
['podA', 'podB', 'podC'].forEach((n, i) => MUSIC.instrument(n, {synth: 'scrape', gain: 4.6, pan: 0.05, len: 0.075, grains: 220, tick: 0.007, from: [330, 285, 370][i], to: [190, 165, 215][i], q: 4.5, reverb: 0.14}));
MUSIC.instrument('podOpen', {synth: 'scrape', gain: 3, pan: 0.05, len: 0.34, grains: 70, tick: 0.006, from: 260, to: 720, q: 5, reverb: 0.15});
// the run (game/level-03-run.js): his hip along the turf; a big leaf letting go; stone breaking up behind him. None of them a note
MUSIC.instrument('slideOn', {synth: 'scrape', gain: 0.8, pan: 0, len: 0.42, grains: 240, tick: 0.004, from: 1500, to: 520, q: 0.8, reverb: 0.08});
MUSIC.instrument('skimHop', {synth: 'fm', ratio: 1.41, index: 1.1, mdecay: 0.04, decay: 0.22, ring: true, gain: 0.5, pan: 0, reverb: 0.25});   // (a stone off water: a note each bounce, going up as they quicken)
MUSIC.instrument('leafUp', {synth: 'scrape', gain: 2.2, pan: 0, len: 0.2, grains: 260, tick: 0.006, from: 220, to: 900, q: 3, reverb: 0.16});
MUSIC.instrument('crumble', {synth: 'scrape', gain: 1.5, pan: 0, len: 0.26, grains: 60, tick: 0.007, from: 620, to: 180, q: 1.6, reverb: 0.12});
MUSIC.stinger('slideOn', {inst: 'slideOn', notes: [[0, 1, 2, 0.8]]});
// Moon's crumbs: each one he brings back is the next note of his theme
MUSIC.instrument('glint', {sample: 'glock', gain: 1.6, pan: 0.2, reverb: 0.5});
[3, 5, 10, 9, 8, 9].forEach((d, i) => MUSIC.stinger('crumb' + (i + 1), {inst: 'glint', notes: [[0, d, 2, 0.8]], octave: 1}));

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

// the guitars, played as a person would: a hand's looseness (a few ms early or late, never twice the same, and an
// uneven touch), from a fixed seed so every play is the same
const scHand = (i, k = 1) => { const h = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return h - Math.floor(h); };
// fingerpicked: the thumb on each group's bass note (2+2+3), the fingers rolling up and back through the chord in
// sixteenths; every note left ringing to the end of the bar, so they blur into the chord
function scPicked(chords, up = 0, vel = 0.6){
  const n = []; let i = 0;
  chords.forEach((c, bar) => { const C = SC[c].map(m => m + up), end = (bar + 1) * 7;
    const fingers = [C[2], C[3], C[4], C[3], C[2], C[3], C[4], C[3], C[2], C[3], C[4], C[3], C[2], C[3]];   // (i m a m, round)
    for(let k = 0; k < 14; k++){ const at = bar * 7 + k / 2, group = k === 0 || k === 4 || k === 8;
      const jt = scHand(i) * 0.05, v = vel * (group ? 1 : k % 2 ? 0.55 : 0.72) * (0.88 + 0.24 * scHand(i, 2)); i++;
      if(group) n.push([at + jt, k === 4 ? C[1] : C[0], end - at, vel * (k ? 0.85 : 1)]);   // (the thumb: root, then the fifth)
      n.push([at + jt + (group ? 0.03 : 0), fingers[k], Math.max(0.5, end - at), v]); } });
  return n;
}
// strummed: the chord across the strings on each group's start, down (low to high) and up (high to low), the strings a
// few ms apart; quieter and shorter between, as a hand damps them
function scStrummed(chords, up = 0, vel = 0.5){
  const n = []; let i = 0;
  chords.forEach((c, bar) => { const C = SC[c].map(m => m + up);
    for(const [e, down, len, k] of [[0, true, 1.6, 1], [2, true, 1.6, 0.85], [3.5, false, 0.4, 0.5], [4, true, 1.6, 0.9], [5.5, false, 0.4, 0.5], [6, false, 0.6, 0.6]]){
      const strings = down ? C : [...C].reverse().slice(0, 4), jt = scHand(i, 3) * 0.05; i++;
      strings.forEach((m, s) => n.push([bar * 7 + e + jt + s * 0.045, m, len, vel * k * (0.85 + 0.3 * scHand(i * 7 + s, 4)) * (down ? 1 - s * 0.06 : 1)])); } });
  return n;
}

const PG_CH = ['D', 'G', 'Bm', 'A'];
MUSIC.piece('playground', {bpm: 216, beats: 7, key: 62, mode: 'major', start: 'dawn', sections: {
  dawn: {bars: 4, next: 'walk', tracks: [
    {inst: 'guitarL', notes: scPicked(PG_CH, 0, 0.6)},
    {inst: 'pad', notes: scHeld(PG_CH, -12, 0.5)},
  ]},
  walk: {bars: 8, tracks: [
    {inst: 'guitarL', notes: scTwice(scPicked(PG_CH, 0, 0.55), 4)},
    {inst: 'bass', notes: scTwice(scBass(PG_CH), 4)},
    {inst: 'harp', notes: scTwice(scFigure(PG_CH, 24, 0.26, [4, 2, 3, 1, 2, 0, 1]), 4)},
    {inst: 'guitarR', notes: scTwice(scStrummed(PG_CH, 0, 0.42), 4)},           // (strummed, right)
    {inst: 'piano', pan: -0.45, notes: MUSIC.theme('barnes', {key: 62, at: 28}).map(n => [n[0], n[1], n[2], 1.5])},   // Barnes: piano, left
    {inst: 'cello', pan: -0.25, late: 0.01, notes: MUSIC.theme('barnes', {key: 62, octave: -1, at: 28}).map(n => [n[0], n[1], n[2], 0.5])},   // (his shadow)
    // a low pulse: the shaker throughout, right; a soft kick once the theme comes
    {inst: 'perc', pan: 0.5, notes: scDrum([[0, DR.shaker, 0.45], [1, DR.shaker, 0.28], [2, DR.shaker, 0.4], [3, DR.shaker, 0.26], [4, DR.shaker, 0.42], [5, DR.shaker, 0.26], [6, DR.shaker, 0.3]], scBars(0, 8))},
    {inst: 'kit', notes: scDrum([[0, DR.kick, 0.55], [4, DR.kick, 0.45]], scBars(4, 8))},
  ]},
  under: {bars: 4, key: 59, mode: 'minor', tracks: [
    {inst: 'harp', pan: -0.5, notes: scFigure(['Bm', 'Gr', 'Em', 'Fs'], 12, 0.4)},
    {inst: 'guitarL', pan: 0.5, notes: scPicked(['Bm', 'Gr', 'Em', 'Fs'], 0, 0.32)},
    {inst: 'cello', notes: [[0, 47, 14, 0.6], [14, 40, 7, 0.55], [21, 42, 7, 0.6]]},
    {inst: 'pad', notes: scHeld(['Bm', 'Gr', 'Em', 'Fs'], -12, 0.35)},
    {inst: 'glock', notes: [[4, 78, 2, 0.35], [18, 76, 2, 0.3], [25, 73, 3, 0.3]]},
  ]},
  water: {bars: 4, tracks: [
    {inst: 'guitarL', notes: scPicked(['Gr', 'D', 'Em', 'A'], 0, 0.5)},
    {inst: 'harp', notes: scFigure(['Gr', 'D', 'Em', 'A'], 24, 0.35, [4, 3, 2, 3, 4, 3, 2])},
    {inst: 'bass', notes: scBass(['Gr', 'D', 'Em', 'A'], 0.65)},
    {inst: 'strings', notes: scHeld(['Gr', 'D', 'Em', 'A'], 0, 0.42)},
    {inst: 'voicesOo', notes: scHeld(['Gr', 'D', 'Em', 'A'], -12, 0.38)},
    {inst: 'flute', pan: 0.6, notes: MUSIC.theme('moon', {key: 62, octave: 1, at: 7}).map(n => [n[0], n[1], n[2], 1.3])},   // Moon: flute, right
    {inst: 'flute', pan: 0.2, late: 0.012, detune: -6, notes: MUSIC.theme('moon', {key: 62, octave: 1, at: 7, shift: -2}).map(n => [n[0], n[1], n[2], 0.55])},   // (a third below, nearer the middle: still his side)
  ]},
  view: {bars: 8, tracks: [
    {inst: 'guitarL', notes: scTwice(scPicked(PG_CH, 0, 0.55), 4)},
    {inst: 'harp', notes: scTwice(scFigure(PG_CH, 24, 0.4, [4, 2, 3, 1, 2, 0, 1]), 4)},
    {inst: 'guitarR', notes: scTwice(scStrummed(PG_CH, 0, 0.45), 4)},
    {inst: 'bass', notes: scTwice(scBass(PG_CH, 0.9), 4)},
    {inst: 'strings', notes: scTwice(scHeld(PG_CH, 0, 0.58), 4)},
    {inst: 'voices', notes: scTwice(scHeld(PG_CH, -12, 0.5), 4)},
    {inst: 'piano', pan: -0.45, notes: scTwice([...MUSIC.theme('barnes', {key: 62}), ...MUSIC.theme('barnes', {key: 62, octave: 1})].map(n => [n[0], n[1], n[2], 1.5]), 4)},   // Barnes: piano, in octaves, left
    {inst: 'cello', pan: -0.25, late: 0.012, notes: scTwice(MUSIC.theme('barnes', {key: 62, octave: -1}), 4)},          // (his shadow, an octave down)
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

// ── the synth-led variation: the same piece, the same sections, mostly synths (V in the Playground switches) ──
// Shows the synth set, and the range the music needs: walk and the view drive; under is almost silence.
MUSIC.instrument('epiano', {synth: 'fm', ratio: 1, index: 1.4, mdecay: 0.9, decay: 2.4, tine: 0.35, release: 0.3, gain: 1, pan: -0.55, reverb: 0.3});
MUSIC.instrument('fmbell', {synth: 'fm', ratio: 3.5, index: 2.6, mdecay: 1.4, decay: 4, ring: true, gain: 0.4, pan: 0.5, reverb: 0.6});
MUSIC.instrument('polybrass', {synth: 'poly', cutoff: 650, env: 3.5, fattack: 0.07, fdecay: 0.6, attack: 0.04, decay: 0.5, sustain: 0.75, release: 0.35, res: 1.4, gain: 0.9, pan: -0.45, reverb: 0.45});
MUSIC.instrument('polystrings', {synth: 'poly', cutoff: 1300, env: 0.6, fattack: 1.2, fdecay: 2, attack: 1.1, sustain: 1, release: 1.8, res: 0.7, sub: 0, gain: 0.6, reverb: 0.55});
MUSIC.instrument('arpL', {synth: 'poly', lite: true, cutoff: 1000, env: 4, fattack: 0.003, fdecay: 0.14, attack: 0.003, decay: 0.15, sustain: 0.25, release: 0.12, res: 4, sub: 0, gain: 0.5, pan: -0.6, reverb: 0.35});
MUSIC.instrument('arpR', {synth: 'poly', lite: true, cutoff: 1300, env: 3.5, fattack: 0.003, fdecay: 0.12, attack: 0.003, decay: 0.13, sustain: 0.2, release: 0.1, res: 3, sub: 0, gain: 0.5, pan: 0.6, reverb: 0.35});
MUSIC.instrument('synthPluck', {synth: 'poly', lite: true, cutoff: 900, env: 2.2, fattack: 0.012, fdecay: 0.16, attack: 0.01, decay: 0.18, sustain: 0.25, release: 0.12, res: 2, sub: 0, gain: 0.5, pan: -0.6, reverb: 0.35});   // (the figure's player in the synth version, left)
MUSIC.instrument('organ', {synth: 'organ', bars: [6, 0, 8, 6, 0, 4, 0, 0, 2], leslie: 0.8, click: 0.25, gain: 0.5, pan: 0.45, reverb: 0.4});
MUSIC.instrument('organFast', {synth: 'organ', bars: [8, 0, 8, 8, 4, 6, 0, 0, 4], leslie: 6.5, click: 0.3, gain: 0.55, pan: 0.5, reverb: 0.4});
MUSIC.instrument('monobass', {synth: 'mono', cutoff: 200, env: 4, fdecay: 0.22, glide: 0.07, gain: 0.95, reverb: 0.05});
MUSIC.instrument('drone', {synth: 'drone', lo: 180, hi: 900, sweep: 0.06, air: 0.1, gain: 0.3, reverb: 0.7});

// a bass that runs note into note, so the monosynth slides between them
const scBassLegato = (chords, vel = 0.8) => chords.flatMap((c, b) => [[b * 7, SC.root[c], 4, vel], [b * 7 + 4, SC.root[c] + 12, 3, vel * 0.8]]);
const scFrom = (piece, sec, insts) => MUSIC.pieces[piece].sections[sec].tracks.filter(t => insts.includes(t.inst));   // (borrowed parts)
const PG_W = ['Gr', 'D', 'Em', 'A'], PG_U = ['Bm', 'Gr', 'Em', 'Fs'];
MUSIC.piece('playgroundSynth', {bpm: 216, beats: 7, key: 62, mode: 'major', start: 'dawn', sections: {
  dawn: {bars: 4, next: 'walk', tracks: [
    {inst: 'synthPluck', notes: scFigure(PG_CH, 12, 0.7)},
    {inst: 'fmbell', late: 0.012, notes: scFigure(PG_CH, 24, 0.3).filter((n, i) => i % 7 === 0 || i % 7 === 4)},   // (the figure's peaks, an octave up, right)
    {inst: 'polystrings', notes: scHeld(PG_CH, -12, 0.5)},
  ]},
  walk: {bars: 8, tracks: [
    {inst: 'synthPluck', notes: scTwice(scFigure(PG_CH, 12, 0.7), 4)},
    {inst: 'arpR', notes: scTwice(MUSIC.arp(scHeld(PG_CH, 0, 0.6), {rate: 2, pattern: 'updown', octaves: 2, vel: 0.45}), 4)},
    {inst: 'monobass', notes: scTwice(scBassLegato(PG_CH), 4)},
    {inst: 'polystrings', notes: scTwice(scHeld(PG_CH, -12, 0.45), 4)},
    {inst: 'epiano', pan: -0.45, notes: MUSIC.theme('barnes', {key: 62, at: 28}).map(n => [n[0], n[1], n[2], 1.3])},   // Barnes: the electric piano, left
    {inst: 'polybrass', pan: -0.25, notes: MUSIC.theme('barnes', {key: 62, octave: -1, at: 28}).map(n => [n[0], n[1], n[2], 0.45])},   // (his shadow)
    ...scFrom('playground', 'walk', ['perc', 'kit']),
  ]},
  under: {bars: 4, key: 59, mode: 'minor', sting: 0.35, tracks: [    // almost silence: a drone, a bell now and then (and quiet stingers)
    {inst: 'drone', notes: [[0, 35, 28, 0.55]]},
    {inst: 'fmbell', notes: [[3, 78, 4, 0.3], [17, 74, 4, 0.22]]},
  ]},
  water: {bars: 4, tracks: [
    {inst: 'organ', notes: scHeld(PG_W, -12, 0.38)},
    {inst: 'arpL', notes: MUSIC.arp(scHeld(PG_W, -12, 0.55), {rate: 2, pattern: 'up', octaves: 2, vel: 0.5})},
    {inst: 'polystrings', notes: scHeld(PG_W, 0, 0.32)},
    {inst: 'monobass', notes: scBassLegato(PG_W, 0.65)},
    {inst: 'flute', pan: 0.6, notes: MUSIC.theme('moon', {key: 62, octave: 1, at: 7}).map(n => [n[0], n[1], n[2], 1.3])},   // Moon: flute, right, even here
    {inst: 'fmbell', pan: 0.3, late: 0.012, notes: MUSIC.theme('moon', {key: 62, octave: 1, at: 7, shift: -2}).map(n => [n[0], n[1], n[2], 0.4])},   // (a third below, his side)
  ]},
  view: {bars: 8, tracks: [
    {inst: 'arpL', notes: scTwice(MUSIC.arp(scHeld(PG_CH, -12, 0.6), {rate: 2, pattern: 'up', octaves: 2, vel: 0.6}), 4)},
    {inst: 'arpR', late: 0.01, notes: scTwice(MUSIC.arp(scHeld(PG_CH, 0, 0.6), {rate: 2, pattern: 'down', octaves: 2, vel: 0.6}), 4)},
    {inst: 'epiano', pan: -0.45, notes: scTwice(MUSIC.theme('barnes', {key: 62}).map(n => [n[0], n[1], n[2], 1.4]), 4)},   // Barnes, left
    {inst: 'polybrass', pan: -0.25, notes: scTwice(MUSIC.theme('barnes', {key: 62, octave: -1}).map(n => [n[0], n[1], n[2], 0.6]), 4)},   // (his shadow)
    {inst: 'organFast', notes: scTwice(scHeld(PG_CH, -12, 0.45), 4)},
    {inst: 'polystrings', notes: scTwice(scHeld(PG_CH, 0, 0.42), 4)},
    {inst: 'monobass', notes: scTwice(scBassLegato(PG_CH, 0.9), 4)},
    ...scFrom('playground', 'view', ['electric', 'electric2', 'bells', 'timpani', 'roll', 'perc', 'kit']),
  ]},
}});

// ── IMMORTAL'S PULL: the psychedelic episode (Scott's, 2026-12-20) ──
// Moon goes through something bad that presents as bright, drug-like colour. Prog rock leads, 1960s psychedelia woven
// through. Five movements, each running on into the next: the lure (seductive, already a little off true), the rush
// (a prog anthem in 5/4), the turn (drift rising through it: the harmony slides, the echoes pile up, sounds run
// backwards), the collapse (the tape stops), and after (near-silence). Immortal's theme in its lure form: sinuous,
// in E dorian, ending on the note below home, unresolved. Her true theme comes later in the story; this is its mask.
MUSIC.motif('immortal', [[0, 5, 1.5], [1.5, 6, 0.5], [2, 5, 1], [3, 3, 1], [4, 4, 0.5], [4.5, 3, 0.5], [5, 1, 1.5], [6.5, 2, 0.5], [7, 0, 1]]);
MUSIC.instrument('sitar', {synth: 'sitar', symp: [52, 59, 64, 71], gain: 1.3, pan: -0.3, reverb: 0.45, fx: {phaser: {rate: 0.15, depth: 500, mix: 0.35}}});
MUSIC.instrument('sitarRiff', {synth: 'sitar', symp: [52, 64], decay: 2.5, ring: 0.8, gain: 0.8, pan: 0.3, reverb: 0.4, fx: {pan: {rate: 0.3, depth: 0.85}, echo: {time: 0.341, feedback: 0.3, mix: 0.25}}});   // (circling the head)
MUSIC.instrument('sitarFar', {synth: 'sitar', symp: [52, 64], gain: 0.6, pan: 0.5, reverb: 0.8, fx: {echo: {time: 0.75, feedback: 0.55, mix: 0.5}}});
// and hers from under a lake, at night (level 3's end): the same sitar with its edge gone, nearly all echo and hall, off to the right. The start of her theme, slow; then
// the end of it, which never quite gets home (Scott, 2026-12-23: "very echoy reverb heavy... make it sound as though it's coming from far away")
MUSIC.instrument('sitarLake', {synth: 'sitar', symp: [50, 57, 62, 69], decay: 6, ring: 5, gain: 0.34, pan: 0.45, reverb: 3.2, fx: {lowpass: 1700, tape: {rate: 0.35, depth: 0.0014}, echo: {time: 0.625, feedback: 0.62, mix: 0.75}}});
MUSIC.stinger('farCall', {inst: 'sitarLake', notes: [[0, 5, 1.5, 0.8], [1.5, 6, 0.5, 0.6], [2, 5, 1, 0.7], [3, 3, 3, 0.75]]});
MUSIC.stinger('farGo', {inst: 'sitarLake', notes: [[0, 4, 0.5, 0.6], [0.5, 3, 0.5, 0.55], [1, 1, 1.5, 0.7], [2.5, 2, 0.5, 0.5], [3, 0, 5, 0.7]]});
MUSIC.instrument('tanpura', {synth: 'sitar', buzz: 0.75, decay: 6, ring: 4, gain: 0.5, pan: 0.25, reverb: 0.6, fx: {pan: {rate: 0.07, depth: 0.5}}});
MUSIC.instrument('tabla', {synth: 'tabla', gain: 0.55, pan: 0.3, reverb: 0.3});
MUSIC.instrument('hand', {sample: 'perc', gain: 0.6, pan: -0.35, reverb: 0.3});
MUSIC.instrument('tronFlute', {sample: 'flute', gain: 0.4, pan: 0.45, attack: 0.08, release: 0.5, reverb: 0.5, fx: {lowpass: 4200, tape: {rate: 0.6, depth: 0.0014}}});
MUSIC.instrument('tronStrings', {sample: 'strings', gain: 0.32, attack: 0.25, release: 1, reverb: 0.5, fx: {lowpass: 3800, tape: {rate: 0.5, depth: 0.0012}}});
MUSIC.instrument('tronChoir', {synth: 'choir', vowel: 'ah', gain: 1, reverb: 0.6, fx: {tape: {rate: 0.55, depth: 0.0012}, flanger: {rate: 0.1, depth: 0.002, feedback: 0.4, mix: 0.3}}});
MUSIC.instrument('hammond', {synth: 'organ', bars: [8, 0, 8, 8, 0, 6, 0, 0, 6], leslie: 6.2, click: 0.4, gain: 0.42, pan: -0.4, reverb: 0.3});
MUSIC.instrument('moog', {synth: 'mono', cutoff: 900, env: 3, res: 5, fdecay: 0.4, glide: 0.09, sustain: 0.9, release: 0.25, gain: 0.45, pan: -0.25, reverb: 0.35, fx: {echo: {time: 0.341, feedback: 0.3, mix: 0.3}}});
MUSIC.instrument('fuzz', {synth: 'lead', drive: 9, tone: 3400, vibrato: 20, grit: 0.9, release: 0.5, gain: 0.12, pan: 0.35, reverb: 0.4, fx: {wah: {rate: 1.6, lo: 450, hi: 1900}}});
MUSIC.instrument('progbass', {synth: 'mono', cutoff: 260, env: 5, res: 3, glide: 0.035, gain: 0.6, reverb: 0.05});
MUSIC.instrument('revcrash', {sample: 'perc', reverse: true, gain: 0.7, pan: 0.2, reverb: 0.5});
MUSIC.instrument('revpiano', {sample: 'piano', reverse: true, gain: 0.5, pan: 0.5, reverb: 0.6, fx: {echo: {time: 0.45, feedback: 0.5, mix: 0.4}}});
MUSIC.instrument('revbells', {sample: 'bells', reverse: true, gain: 0.4, pan: -0.4, reverb: 0.7});

// writing helpers for it: a bar's pattern on bars, chords a bar each
const imRep = (hits, bars, beats) => bars.flatMap(b => hits.map(h => [b * beats + h[0], h[1], h[2] ?? 0.5, h[3] ?? 0.7]));
const IM_V = {Em: [59, 64, 67, 71], C: [60, 64, 67, 72], G: [59, 62, 67, 71], D: [57, 62, 66, 69], Am: [57, 60, 64, 69], B: [59, 63, 66, 71]};
const IM_R = {Em: 40, C: 36, G: 43, D: 38, Am: 45, B: 35};
const IM_RUSH = ['Em', 'C', 'G', 'D', 'Em', 'C', 'Am', 'B'], IM_16 = [...IM_RUSH, ...IM_RUSH];
const imChords = (chs, beats, len, up = 0, v = 0.6, shift = () => 0) => chs.flatMap((c, b) => IM_V[c].map(m => [b * beats, m + up + shift(b), len, v]));
const imStabs = (chs, up = -12, v = 0.65, shift = () => 0) => chs.flatMap((c, b) => [[0, 1], [1.5, 0.5], [2, 1], [3, 2]].flatMap(([at, l]) => IM_V[c].map(m => [b * 5 + at, m + up + shift(b), l, v])));
const imBass = (chs, v = 0.8) => chs.flatMap((c, b) => [0, 0, 12, 0, 7, 0, 0, 12, 7, 12].map((o, i) => [b * 5 + i * 0.5, IM_R[c] + o, 0.5, i % 2 ? v * 0.75 : v]));
const IM_LEAD = [...MUSIC.theme('immortal', {key: 64, mode: 'minor', speed: 0.8}), ...MUSIC.theme('immortal', {key: 64, mode: 'minor', speed: 0.8, at: 10, shift: 2}),
  ...MUSIC.theme('immortal', {key: 76, mode: 'minor', speed: 0.8, at: 20}),
  [30, 69, 1, 0.8], [31, 71, 1, 0.8], [32, 72, 1.5, 0.85], [33.5, 74, 0.5, 0.8], [34, 75, 1, 0.9], [35, 75, 2, 0.9], [37, 71, 1, 0.8], [38, 78, 2, 0.95]];   // (climbing to a high F#, unresolved)
const IM_DRUMS = [[0, DR.kick, 0.5, 0.85], [1.5, DR.kick, 0.5, 0.6], [3, DR.kick, 0.5, 0.8]];
const IM_HATS = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5].map((at, i) => [at, DR.hat, 0.25, i % 2 ? 0.25 : 0.42]);
const IM_SNARE = [[2, DR.snare, 0.5, 0.8], [4, DR.snare, 0.5, 0.85]];
const IM_FILL = [[3, DR.tenorHi, 0.5, 0.7], [3.25, DR.tenorHi, 0.5, 0.6], [3.5, DR.tenorLo, 0.5, 0.75], [3.75, DR.tenorLo, 0.5, 0.65], [4, DR.snare, 0.5, 0.8], [4.25, DR.snare, 0.5, 0.85], [4.5, DR.giant, 0.5, 0.95]];
const IM_CONGA = [[0.5, 62, 0.5, 0.6], [1.5, 63, 0.5, 0.7], [2.5, 62, 0.5, 0.55], [3.5, 64, 0.5, 0.6], [4.5, 63, 0.5, 0.65]];
const IM_SLIDE = b => -Math.floor((b + 1) / 2);   // (the turn: down a semitone every two bars, over a held E)

MUSIC.piece('immortal', {bpm: 132, beats: 5, key: 52, mode: 'minor', start: 'lure', sections: {
  lure: {bars: 8, bpm: 72, beats: 4, mode: 'dorian', next: 'rush', drift: 0.1, driftOver: 1, tracks: [
    {inst: 'drone', notes: [[0, 40, 32, 0.5]]},
    {inst: 'tanpura', notes: imRep([[0, 47], [1, 52], [2, 52], [3, 40]], [0, 1, 2, 3, 4, 5, 6, 7], 4).map(n => [n[0], n[1], 1, 0.5])},
    {inst: 'sitar', notes: [[2, 71, 0.5, 0.6], [2.5, 69, 0.5, 0.55], [3, 67, 1, 0.65], [4, 64, 2, 0.7], [6.5, 66, 0.25, 0.5], [6.75, 67, 1.25, 0.65],
      ...MUSIC.theme('immortal', {key: 64, mode: 'dorian', at: 8}), ...MUSIC.theme('immortal', {key: 64, mode: 'dorian', at: 24})]},
    {inst: 'tronFlute', late: 0.015, notes: MUSIC.theme('immortal', {key: 64, mode: 'dorian', octave: 1, at: 24}).map(n => [n[0], n[1], n[2], 0.55])},
    {inst: 'tronStrings', notes: [[8, [52, 59, 66, 67]], [16, [52, 57, 61, 64]], [24, [52, 59, 66, 67]]].flatMap(([at, c]) => c.map(m => [at, m, 8, 0.5]))},
    {inst: 'tabla', notes: imRep([[0, 45, 0.5, 0.7], [0.75, 64, 0.25, 0.55], [1, 64, 0.25, 0.4], [1.5, 50, 0.25, 0.5], [2, 45, 0.5, 0.65], [2.5, 64, 0.25, 0.55], [3, 64, 0.25, 0.45], [3.5, 64, 0.25, 0.35]], [4, 5, 6, 7], 4)},
    {inst: 'tronChoir', notes: [[16, 64, 16, 0.4], [16, 71, 16, 0.35]]},
    {inst: 'revcrash', notes: [[28, DR.crash, 4, 0.8]]},   // (backwards, into the rush)
  ]},
  rush: {bars: 16, next: 'turn', drift: 0.04, driftOver: 1, tracks: [
    {inst: 'hammond', notes: imStabs(IM_16)},
    {inst: 'progbass', notes: imBass(IM_16)},
    {inst: 'tronStrings', notes: imChords(IM_16, 5, 5, 0, 0.5)},
    {inst: 'tronChoir', notes: imChords(IM_16.slice(8), 5, 5, -12, 0.5).map(n => [n[0] + 40, n[1], n[2], n[3]])},
    {inst: 'moog', notes: [...IM_LEAD, ...IM_LEAD.map(n => [n[0] + 40, n[1], n[2], n[3]])]},
    {inst: 'fuzz', late: 0.015, notes: IM_LEAD.map(n => [n[0] + 40, n[1], n[2], 0.75])},
    {inst: 'sitarRiff', notes: MUSIC.arp(imChords(IM_16, 5, 5, 12, 0.45), {rate: 2, pattern: 'outside', vel: 0.45, gate: 0.9})},
    {inst: 'kit', notes: [...imRep(IM_DRUMS, Array.from({length: 16}, (_, i) => i), 5), ...imRep(IM_HATS, Array.from({length: 16}, (_, i) => i), 5)].map(n => [n[0], n[1], n[2], n[3]])},
    {inst: 'perc', pan: -0.1, notes: [...imRep(IM_SNARE, [0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14], 5), ...imRep(IM_FILL, [7, 15], 5), ...imRep([[0, DR.crash, 0.5, 0.85]], [0, 8], 5)]},
    {inst: 'hand', notes: imRep(IM_CONGA, Array.from({length: 16}, (_, i) => i), 5)},
    {inst: 'revcrash', notes: [[36, DR.crash, 4, 0.75], [76, DR.crash, 4, 0.8]]},
  ]},
  turn: {bars: 8, next: 'collapse', drift: 1, driftOver: 'section', tracks: [
    {inst: 'tronStrings', notes: imChords(Array(8).fill('Em'), 5, 5, 0, 0.55, IM_SLIDE)},
    {inst: 'hammond', notes: imStabs(Array(6).fill('Em'), -12, 0.6, IM_SLIDE)},
    {inst: 'progbass', notes: Array.from({length: 60}, (_, i) => [i * 0.5, 40, 0.45, i % 2 ? 0.6 : 0.8])},   // (the E held under it all)
    {inst: 'moog', notes: [0, 10, 20, 30].flatMap((at, k) => MUSIC.theme('immortal', {key: 64, mode: 'minor', speed: 0.8 - k * 0.1, at}).slice(0, 4))},
    {inst: 'sitarRiff', notes: MUSIC.arp(imChords(['Em', 'Em', 'Em', 'Em'], 5, 5, 12, 0.4, IM_SLIDE), {rate: 2 - 0, pattern: 'outside', vel: 0.4}).filter((n, i) => n[0] < 20 && i % (1 + Math.floor(n[0] / 5)) === 0)},
    {inst: 'kit', notes: [...imRep(IM_DRUMS, [0, 1, 2, 3], 5), ...imRep(IM_HATS, [0, 1, 2], 5), ...imRep([[0, DR.kick, 0.5, 0.7], [2.5, DR.kick, 0.5, 0.5]], [4, 5, 6, 7], 5)]},
    {inst: 'perc', pan: -0.1, notes: imRep(IM_SNARE, [0, 1, 2, 3], 5)},
    {inst: 'revpiano', notes: [[2, 76, 3, 0.7], [12, 75, 3, 0.6], [22, 74, 3, 0.6], [32, 73, 3, 0.7]]},
    {inst: 'tronChoir', notes: [[20, 64, 20, 0.45], [20, 65, 20, 0.4]]},   // (E against F)
    {inst: 'revbells', notes: [[36, 76, 4, 0.6]]},
  ]},
  collapse: {bars: 2, next: 'after', tapeStop: 4, tracks: [
    {inst: 'tronStrings', notes: [52, 53, 59, 64, 65].map(m => [0, m, 10, 0.6])},
    {inst: 'hammond', notes: [40, 52, 59, 64, 65].map(m => [0, m, 10, 0.65])},
    {inst: 'moog', notes: [[0, 76, 10, 0.8]]},
    {inst: 'tronChoir', notes: [[0, 64, 10, 0.5], [0, 65, 10, 0.45]]},
    {inst: 'perc', notes: [[0, DR.crash, 1, 0.9], [0, DR.giant, 1, 0.95]]},
  ]},
  after: {bars: 4, bpm: 60, beats: 4, mode: 'dorian', drift: 0, driftOver: 6, sting: 0.3, tracks: [   // (near-silence; loops until the game moves on)
    {inst: 'drone', notes: [[0, 40, 16, 0.35]]},
    {inst: 'revbells', notes: [[4, 76, 4, 0.25]]},
    {inst: 'sitarFar', notes: [[11, 71, 3, 0.25]]},
  ]},
}});

// ── THE PLANET (Scott's, 2026-12-20) ──
// Clear blue ice, awakened, not by choice: what does a planet think? A million things kept in balance. Its music is
// cycles, short figures of different lengths each going round on its own, drifting in and out of step; when they all
// land together, that's a thought, and the notes they land on spell its theme. Its sound stays near nature: ice
// struck and sung, wind, water, harp, glockenspiel, bells. F lydian; but in act 1 it has no B at all (F G A C D E: open,
// harmonious): we don't know Immortal yet, and B is her note (her theme opens on it). It arrives with her, in act 2: the next step in its
// chain of fifths (F C G D A E, then B), a note its world never had. Its arc: indifference (act 1, sketched here), obsession (act 2: one cycle
// fixed on Immortal, butting at her note: a wince, not a laugh), letting go (act 3: the cycles align and stay; the
// theme whole and resolved). The psychedelic palette is its own: its senses, flooding Moon.
MUSIC.motif('planet', [[0, 1, 2], [2, 5, 2], [4, 9, 2], [6, 13, 3], [9, 10, 1], [10, 12, 4]]);   // (in eighths: F C G D, rising in fifths, D held, then A, high C: open, not home)
MUSIC.instrument('iceStruck', {synth: 'ice', ring: 4, gain: 0.5, pan: 0.6, reverb: 0.6});
MUSIC.instrument('iceSung', {synth: 'ice', bow: true, attack: 1.5, ring: 3, gain: 0.25, reverb: 0.7});
MUSIC.instrument('wind', {synth: 'wind', q: 4, gust: 0.09, gain: 0.9, reverb: 0.3});
MUSIC.instrument('wind2', {synth: 'wind', q: 6, gust: 0.13, gain: 0.6, pan: 0.5, reverb: 0.3});
MUSIC.instrument('drops', {synth: 'drop', gain: 0.5, reverb: 0.5});
MUSIC.instrument('sing', {synth: 'sing', len: 0.5, gain: 0.45, reverb: 0.7});
MUSIC.instrument('harpL', {sample: 'harp', gain: 0.42, pan: -0.6, release: 0.8, reverb: 0.5});
MUSIC.instrument('glockC', {sample: 'glock', gain: 0.5, pan: -0.2, reverb: 0.6});
MUSIC.instrument('bellsFar', {sample: 'bells', gain: 0.4, pan: 0.25, reverb: 0.7, damp: false});
MUSIC.instrument('stringsLow', {sample: 'strings', gain: 0.2, attack: 3, release: 3, reverb: 0.6});

// a cycle: its figure, going round from `anchor` (where every cycle lands together) in both directions, heard from..to
const plCycle = (fig, len, anchor, from, to) => { const out = []; let k = Math.ceil((from - anchor) / len);
  for(let at = anchor + k * len; at < to; at += len) for(const [o, m, l, v] of fig) if(at + o >= from && at + o < to) out.push([at + o, m, l, v]);
  return out; };
const PL_A = 60, PL_THOUGHT = 14, PL_END = 128;          // (in eighths: the thought at 60, its theme 14 long)
const PL_DROPS = Array.from({length: 22}, (_, i) => { const h = Math.sin(i * 91.7) * 43758.5; const u = h - Math.floor(h);
  return [Math.floor(u * PL_END), [89, 91, 93, 96, 98, 100][Math.floor(u * 997) % 6], 0.2, 0.3 + 0.3 * ((u * 13) % 1)]; }).filter(n => n[0] < PL_A - 4 || n[0] > PL_A + PL_THOUGHT + 4);
const PL_FIGS = {        // [figure, length], all from F lydian (F G A B C D E)
  harpL: [[[0, 65, 1, 0.55], [1, 72, 1, 0.35], [2, 79, 1, 0.35]], 3],     // 3: rising fifths, left
  iceStruck: [[[0, 88, 1, 0.5], [2, 84, 1, 0.3]], 4],                     // 4: E, C, right
  glockC: [[[0, 81, 1, 0.45], [3, 86, 1, 0.3]], 5],                       // 5: A, D
  bellsFar: [[[0, 72, 4, 0.35]], 7],                                     // 7: a low C, slow
};
const PL_IN = {bellsFar: 4, harpL: 8, iceStruck: 18, glockC: 28};          // (each joins in turn; none lands with another until the thought)
const PL_AFTER = {harpL: 0, iceStruck: 1, glockC: 3, bellsFar: 5};          // (after it, each a little out of step: the balance kept, not held)

MUSIC.piece('planet', {bpm: 168, beats: 4, key: 65, mode: 'lydian', start: 'act1', sections: {
  act1: {bars: PL_END / 4, tracks: [
    {inst: 'wind', notes: [[0, 77, PL_END - 8, 0.5]]},
    {inst: 'wind2', notes: [[16, 84, 40, 0.35], [80, 81, 40, 0.3]]},
    {inst: 'stringsLow', notes: [[8, 53, 48, 0.4], [8, 60, 48, 0.35], [PL_A, 53, 40, 0.5], [PL_A, 60, 40, 0.45], [PL_A, 67, 40, 0.35]]},
    ...Object.entries(PL_FIGS).flatMap(([inst, [fig, len]]) => [
      {inst, notes: plCycle(fig, len, PL_A, PL_IN[inst], PL_A + 1).map(n => [n[0], n[1], n[2], n[3] * (n[0] === PL_A ? 1.2 : Math.min(0.8, 0.25 + (n[0] - PL_IN[inst]) / 30))])},   // (growing in; the thought's downbeat together)
      {inst, notes: plCycle(fig, len, PL_A + PL_THOUGHT + PL_AFTER[inst], PL_A + PL_THOUGHT, PL_END - 12 - PL_AFTER[inst] * 2).map(n => [n[0], n[1], n[2], n[3] * Math.max(0.2, 0.65 - (n[0] - PL_A - PL_THOUGHT) / 90)])}]),   // (then back, and away)
    // the thought: they land together, the lake sings, and the theme is spelled out in octaves
    {inst: 'sing', notes: [[PL_A, 77, 1, 0.6], [PL_A + 9, 84, 1, 0.35]]},
    {inst: 'iceSung', notes: MUSIC.theme('planet', {key: 65, mode: 'lydian', octave: 1, at: PL_A + 1}).map(n => [n[0], n[1], n[2], 0.75])},
    {inst: 'harpL', notes: MUSIC.theme('planet', {key: 65, mode: 'lydian', at: PL_A + 1}).map(n => [n[0], n[1], n[2], 0.65])},
    {inst: 'glockC', notes: MUSIC.theme('planet', {key: 65, mode: 'lydian', octave: 1, at: PL_A + 1}).map(n => [n[0], n[1], n[2], 0.35])},
    {inst: 'bellsFar', notes: [[PL_A + 11, 72, 6, 0.4]]},
    {inst: 'drops', notes: PL_DROPS},
    {inst: 'sing', notes: [[100, 72, 1, 0.3]]},
  ]},
}});

// ── THE DARKNESS: the last level of act 1 (Scott's, 2026-12-21) ──
// The planet's cosy cold goes wrong from inside. Its bright notes cloud over one by one (A to Ab, E to Eb, D to Db:
// F lydian becomes F minor), and its cycles keep turning, but the thought never comes: they nearly land together and
// one lands a beat late. Barnes's and Moon's themes argue over it, talking across each other, Moon's quicker and
// higher. Then Moon's breaks off mid-phrase; Barnes calls, twice, on the piano, and nothing answers; the cycles stop one by one.
// Then only wind, as he finds he's alone. Still no B: Immortal isn't known yet. The planet's slight drift under the
// argument is its own palette, its unease. Sections: dusk, quarrel, gone, alone (loops: the wind until the game moves on).
const DK_FLAT = [[16, 81, 80], [16, 69, 68], [28, 88, 87], [28, 76, 75], [40, 86, 85], [40, 74, 73]];   // [from, note, clouded]
const dkCloud = (notes, base = 0) => notes.map(n => { let m = n[1]; for(const [at, a, b] of DK_FLAT) if(base + n[0] >= at && m === a) m = b; return [n[0], m, n[2], n[3]]; });
const DK_CYC = (from, to, anchor, late, fade) => Object.entries(PL_FIGS).map(([inst, [fig, len]]) => ({inst,
  notes: dkCloud(plCycle(fig, len, anchor + (inst === 'iceStruck' ? late : 0), from, to)).map(n => [n[0], n[1], n[2], n[3] * fade(n[0], inst)])}));
const DK_GONE = {glockC: 8, iceStruck: 14, harpL: 22, bellsFar: 30};       // (in 'gone': each cycle stops in turn)
const dkTheme = (name, o) => MUSIC.theme(name, {mode: 'minor', ...o});

MUSIC.piece('darkness', {bpm: 168, beats: 4, key: 65, mode: 'minor', start: 'dusk', sections: {
  dusk: {bars: 16, next: 'quarrel', mode: 'lydian', tracks: [   // (the planet as it was, clouding; the thought missed at 56)
    {inst: 'wind', notes: [[0, 77, 64, 0.5]]},
    {inst: 'stringsLow', notes: [[0, 53, 64, 0.35], [0, 60, 32, 0.3], [32, 56, 32, 0.35]]},   // (C, then Ab under it: darker)
    {inst: 'cello', pan: 0, notes: [[40, 41, 24, 0.35]]},                                   // (a low F, creeping in)
    ...DK_CYC(0, 64, 56, 1, (b, inst) => Math.min(0.75, 0.35 + b / 60)),
    {inst: 'drops', notes: PL_DROPS.filter(n => n[0] < 30).map(n => [n[0], n[1] === 93 ? 92 : n[1] === 100 ? 99 : n[1] === 98 ? 97 : n[1], n[2], n[3]])},
  ]},
  quarrel: {bars: 16, next: 'gone', drift: 0.12, driftOver: 'section', tracks: [   // (the themes argue; the planet uneasy under them)
    {inst: 'wind', notes: [[0, 77, 64, 0.4]]},
    {inst: 'wind2', notes: [[16, 80, 40, 0.25]]},
    {inst: 'stringsLow', notes: [[0, 53, 32, 0.28], [0, 56, 32, 0.25], [32, 49, 32, 0.28], [32, 56, 32, 0.28]]},   // (F minor, then Db under it)
    ...DK_CYC(0, 64, 2, 1, () => 0.26).map(t => ({...t, notes: dkCloud(t.notes, 64)})),
    {inst: 'cello', pan: -0.45, notes: dkTheme('barnes', {key: 53, at: 0}).map(n => [n[0], n[1], n[2], 0.65])},                         // Barnes, low, left
    {inst: 'flute', pan: 0.5, notes: dkTheme('moon', {key: 77, at: 16}).map(n => [n[0], n[1], n[2], 1.05])},                            // Moon, across him, right
    {inst: 'piano', pan: -0.4, notes: dkTheme('barnes', {key: 53, at: 32}).map(n => [n[0], n[1], n[2], 0.9])},   // Barnes again, firmer
    {inst: 'flute', pan: 0.5, notes: dkTheme('moon', {key: 77, speed: 1.5, at: 40}).map(n => [n[0], n[1], n[2], 0.9])},   // Moon, higher, quicker
    {inst: 'flute', pan: 0.4, notes: dkTheme('moon', {key: 77, speed: 1.5, at: 50}).slice(0, 4).map(n => [n[0], n[1], n[2], 0.95])},   // (and again, cut short)
    {inst: 'timpani', notes: [0, 8, 16, 24, 32, 36, 40, 44, 48, 50, 52, 54, 56, 58, 60, 62].map((b, i) => [b, 41, 1, 0.22 + i * 0.025])},   // (a heartbeat, quickening)
    {inst: 'roll', notes: [[56, 41, 8, 0.6]]},
  ]},
  gone: {bars: 12, next: 'alone', drift: 0, driftOver: 4, sting: 0.3, tracks: [   // (Moon's theme breaks off; Barnes calls; no answer)
    {inst: 'wind', notes: [[0, 77, 48, 0.45]]},
    {inst: 'wind2', notes: [[0, 80, 44, 0.3]]},
    {inst: 'flute', pan: 0.6, notes: dkTheme('moon', {key: 77, at: 0}).slice(0, 3).map((n, i) => [n[0], n[1], i === 2 ? 1.2 : n[2], 0.8])},   // (and he's gone)
    ...DK_CYC(0, 48, 2, 1, () => 0.35).map(t => ({...t, notes: dkCloud(t.notes, 64).filter(n => n[0] < DK_GONE[t.inst])})),
    {inst: 'stringsLow', notes: [[0, 53, 30, 0.35], [0, 56, 30, 0.3]]},
    {inst: 'piano', pan: -0.35, notes: dkTheme('barnes', {key: 53, octave: 1, at: 12}).slice(0, 4).map(n => [n[0], n[1], n[2], 0.7])},   // Barnes calls
    {inst: 'piano', pan: -0.55, notes: dkTheme('barnes', {key: 53, octave: 1, at: 28}).slice(0, 4).map(n => [n[0], n[1], n[2], 0.4])},   // again, further off
    {inst: 'sing', notes: [[40, 72, 1, 0.25]]},                                                  // (the ice, far away, and nothing else)
  ]},
  alone: {bars: 8, sting: 0.2, tracks: [   // only the wind
    {inst: 'wind', notes: [[0, 77, 32, 0.9]]},            // (louder now: nothing between him and it)
    {inst: 'wind2', notes: [[2, 80, 26, 0.55]]},
  ]},
}});

// the title (Scott's, 2026-12-21): the two of them, introduced. Barnes's theme whole on the piano, left; Moon's answering
// on the flute, right: a call and a reply, warm, in D major, nothing in the way. This is the duet the darkness turns
// into a quarrel, so the player has to learn it here: each theme plain, on its own instrument, in its own ear.
// (Barnes: piano, the cello his shadow, left. Moon: flute, right. They don't swap.)
const TI_SP = 7 / 4;                                         // (the themes' eighths at a bar of 4 beats each 7)
const TI_CH = ['D', 'Bm', 'D', 'G', 'Bm', 'A', 'D', 'A', 'D', 'D', 'A', 'D'];   // a bar each
MUSIC.piece('title', {bpm: 63, beats: 4, key: 62, mode: 'major', sections: {
  open: {bars: 12, tracks: [
    {inst: 'strings', notes: TI_CH.flatMap((c, b) => SC.V[c].map(m => [b * 4, m - 12, 4, b < 2 || b > 10 ? 0.5 : 0.26]))},   // (under the themes, back)
    {inst: 'cello', notes: TI_CH.map((c, b) => [b * 4, SC.root[c] + 12, 4, b < 2 || b > 10 ? 0.45 : 0.32])},
    {inst: 'bells', notes: [[0, 74, 4, 0.6], [4, 71, 4, 0.5], [40, 74, 4, 0.55], [44, 69, 4, 0.45]]},
    {inst: 'piano', pan: -0.4, notes: MUSIC.theme('barnes', {key: 62, at: 8, speed: TI_SP}).map(n => [n[0], n[1], n[2], 1.1])},   // Barnes, whole
    {inst: 'flute', pan: 0.45, notes: MUSIC.theme('moon', {key: 62, octave: 1, at: 24, speed: TI_SP}).map(n => [n[0], n[1], n[2], 0.9])},   // Moon answers
    {inst: 'harp', pan: 0.55, notes: [[24, 'D'], [28, 'A']].flatMap(([at, c]) => SC[c].map((m, k) => [at + k * 0.5, m + 12, 1.5, 0.35]))},   // (light under him)
    {inst: 'piano', pan: -0.4, notes: MUSIC.theme('barnes', {key: 62, at: 32, speed: TI_SP}).slice(0, 4).map(n => [n[0], n[1], n[2], 0.8])},   // Barnes again, softer: his first phrase
    {inst: 'flute', pan: 0.45, notes: MUSIC.theme('moon', {key: 62, octave: 1, at: 36, speed: TI_SP}).map(n => [n[0], n[1], n[2], 0.6])},   // and Moon, with him this time
    {inst: 'voicesOo', notes: [[40, 62, 8, 0.35], [40, 66, 8, 0.3]]},
  ]},
}});

// ── the levels' cues: where in a level each section belongs (game/sound.js follows them) ──
// [from x, section, sections that may go on playing there]
const PG_RUN = typeof PG_O === 'undefined' ? 0 : PG_O;   // (the original run starts this far in: the Lookbook comes first)
PG.music = [[0, 'walk', ['dawn']], [PG_RUN + 440, 'under'], [PG_RUN + 790, 'water'], [PG_RUN + 1220, 'view']];
// sound effects that are musical: a stinger (or two) for the effect's name; the rest are still silent
const SCORE_STINGS = {win: ['win', 'winHorn'], splash: ['ripple'], hide: ['hush'], view: ['moon'], tell: ['tell'],
  pingMoon: ['pingMoon'], pingFar: ['pingFar'], budDuck: ['budDuck'], budPeek: ['budPeek'], crumb1: ['crumb1'], crumb2: ['crumb2'], crumb3: ['crumb3'], crumb4: ['crumb4'], crumb5: ['crumb5'], crumb6: ['crumb6'],
  moonYes: ['moonYes'], moonNear: ['moonNear'], call: ['call'], creep: ['creep'], slither: ['slither'], slide: ['slideOn'], farCall: ['farCall'], farGo: ['farGo']};

// ── MORNING: a sketch for level 1 (Scott, 2026-12-22: "I want the music to have more of a morning feel"). For him to hear; not settled ──
// The same tune, key and 7/8 as the Playground's piece, so it's still this game; what's changed is the light. Slower (150, from 216).
// Everything high and thin to begin with, and the bass kept back, so there's a place for the sun to come up into. No kit, no
// electric guitars. The chords leave out what would settle them (ninths, a fourth, D held under them).
//   dawn   the dell: dew (harp and glockenspiel, a few drops), a held D high up; Barnes starts his theme and stops; Moon has his whole. A horn
//   trail  she's taken, and he's following (Scott, asked if the middle should turn uneasy: "Yes, that may help"). The morning with the comfort taken
//          out: no bass, no strum. Barnes's theme goes the way it always did, but its last note comes to rest a semitone low
//   trail2 further in: the ground's gone from under it, there's a second wrong note, and a slow heart, which is the chase's to come. Moon's tune is
//          as it ever was: he hasn't understood yet. No bells in either: they come back as she does (`chase`, `surge`, `gone`)
//   walk, water  (level 3's, for now) what those were, when it was only a morning's walk         view   (level 3's, once he has the boots) the sun's right up. Horn and piano, strings, two guitars, his theme on the bells
Object.assign(SC, {mD: [50, 57, 62, 64, 69], mG: [50, 59, 62, 67, 69], mB: [47, 54, 62, 64, 66], mA: [45, 52, 57, 62, 64], mE: [40, 47, 55, 57, 62]});
Object.assign(SC.V, {mD: [69, 74, 76], mG: [67, 71, 74], mB: [66, 69, 74], mA: [64, 69, 74], mE: [67, 71, 74]});
Object.assign(SC.root, {mD: 38, mG: 43, mB: 47, mA: 45, mE: 40});
MUSIC.instrument('dew', {sample: 'glock', gain: 0.5, pan: 0.35, reverb: 0.7});
MUSIC.instrument('sun', {sample: 'strings', gain: 0.3, pan: 0, attack: 2.4, release: 2.4, reverb: 0.6});
MUSIC.instrument('sunHorn', {sample: 'horn', gain: 0.34, pan: -0.2, attack: 0.5, release: 1.4, reverb: 0.65});
const MO_CH = ['mD', 'mG', 'mB', 'mA'], moVel = (notes, k) => notes.map(n => [n[0], n[1], n[2], (n[3] ?? 1) * k]), moBarnes = MUSIC.theme('barnes', {key: 62}), moMoon = MUSIC.theme('moon', {key: 62, octave: 1});
// harp drops: three or four to a bar, rising, uneven, left ringing
const moDrops = (chords, vel) => chords.flatMap((c, b) => [[0, 0], [2, 2], [4, 4], ...(b % 2 ? [[5.5, 3]] : [])].map(([e, i], k) => [b * 7 + e + scHand(b * 5 + k) * 0.08, SC[c][i] + 12, 9, vel * (0.8 + 0.35 * scHand(b * 5 + k, 2))]));
// the guitar (Scott: "some realistic guitar playing, not just single-note picking"): recorded, and played as a hand does. Chord shapes, string by
// string from the lowest (0: not played); a stroke crosses its strings one after another, down or up; each string rings until it's struck again
MUSIC.instrument('steelL', {sample: 'acoustic', gain: 0.62, pan: -0.5, release: 0.25, touch: 21000, reverb: 0.28});
MUSIC.instrument('steelR', {sample: 'acoustic', gain: 0.5, pan: 0.55, release: 0.25, touch: 17000, reverb: 0.32});
const MO_SHAPE = {mD: [0, 0, 50, 57, 62, 66], mG: [43, 47, 50, 55, 62, 67], mB: [0, 47, 54, 57, 62, 66], mA: [0, 45, 52, 57, 62, 64], mE: [40, 47, 52, 55, 62, 67]};
// a bar's strokes: [beat, 'd' down or 'u' up, lowest string, highest, how hard, beats between one string and the next]; or [beat, 'h', string, semitones]: a finger hammered on or lifted off
const MO_HAND = [
  [[0, 'd', 0, 5, 1, 0.075], [2, 'd', 2, 5, 0.52, 0.03], [3, 'u', 3, 5, 0.4, 0.025], [4, 'd', 0, 5, 0.74, 0.04], [5.5, 'u', 2, 5, 0.42, 0.025], [6, 'd', 3, 5, 0.42, 0.025], [6.5, 'h', 5, -2]],
  [[0, 'd', 0, 5, 0.92, 0.045], [2, 'd', 2, 5, 0.5, 0.03], [3.5, 'u', 3, 5, 0.38, 0.025], [4, 'd', 0, 3, 0.7, 0.04], [5, 'd', 2, 5, 0.52, 0.03], [6, 'u', 2, 5, 0.42, 0.025], [6.5, 'u', 4, 5, 0.28, 0.02]],
  [[0, 'd', 0, 5, 0.95, 0.42], [3, 'u', 3, 5, 0.38, 0.2], [4, 'd', 0, 5, 0.72, 0.05], [5.5, 'u', 3, 5, 0.4, 0.025]],                                       // (rolled right across, a string at a time)
  [[0, 'd', 0, 5, 0.95, 0.06], [2, 'd', 2, 5, 0.5, 0.03], [3, 'h', 4, -1, 'mA'], [4, 'd', 0, 5, 0.8, 0.035], [5, 'u', 2, 5, 0.45, 0.025], [6, 'd', 1, 5, 0.55, 0.03], [6.5, 'u', 2, 5, 0.42, 0.025]]];
const MO_ROLL = [[[0, 'd', 0, 5, 0.8, 0.13]], [[0, 'd', 0, 5, 0.7, 0.1], [4, 'u', 2, 5, 0.42, 0.06]]];                                                      // (one slow chord, left to ring)
const moGuitar = (chords, vel, hand = MO_HAND, seed = 0) => MUSIC.strum(chords, MO_SHAPE, hand, {vel, seed});
MUSIC.instrument('harpWet', {sample: 'harp', gain: 0.44, pan: 0.35, release: 2.5, reverb: 1.15, fx: {echo: {time: 1.2, feedback: 0.3, mix: 0.22}}});   // (Scott: "more reverb on the harp")
MUSIC.instrument('bellsFar', {sample: 'bells', gain: 0.34, pan: 0.15, reverb: 0.95, damp: false});                                                      // (Scott: "some tubular bells")
// The chase (Scott: "upping the tempo, like a pulse racing"; and not bright: "it should be leading the player to know that losing the ship isn't right at
// all"). B minor, the same notes as the morning's D major with the floor gone: no sour ones. A pulse of short low notes that never lets up
MUSIC.instrument('racing', {sample: 'cello', gain: 0.62, pan: -0.2, attack: 0.012, release: 0.07, reverb: 0.15});
MUSIC.instrument('racingHi', {sample: 'strings', gain: 0.4, pan: 0.3, attack: 0.012, release: 0.07, reverb: 0.25});
Object.assign(MO_SHAPE, {cFs: [42, 49, 54, 57, 61, 66], cA: [0, 49, 52, 57, 61, 64], cD: [0, 50, 54, 59, 62, 66]});
const MO_RUN = [[[0, 'd', 0, 5, 1, 0.03], [1, 'u', 3, 5, 0.42, 0.02], [2, 'd', 1, 5, 0.8, 0.025], [3, 'u', 3, 5, 0.45, 0.02], [4, 'd', 0, 5, 0.95, 0.03], [5, 'd', 2, 5, 0.5, 0.02], [5.5, 'u', 3, 5, 0.4, 0.02], [6, 'd', 2, 5, 0.65, 0.02], [6.5, 'u', 2, 5, 0.5, 0.02]]];
const moPulse = (roots, vel, per = 1) => roots.flatMap((r, b) => Array.from({length: 7 * per}, (_, k) => [b * 7 + k / per, r, 0.55 / per, vel * ([0, 2, 4].includes(k / per) ? 1 : k % per ? 0.5 : 0.66)]));
const moHeart = (at, vel) => at.flatMap(([a, gap, k]) => [[a, 47, 1, vel * k], [a + gap, 42, 1, vel * k * 0.7]]);                                       // (lub, dub)
MUSIC.piece('morning', {bpm: 150, beats: 7, key: 62, mode: 'major', start: 'dawn', sections: {
  dawn: {bars: 8, tracks: [
    {inst: 'sun', notes: [[0, 81, 28, 0.3], [14, 86, 14, 0.18], [28, 81, 28, 0.36], [28, 76, 28, 0.26], [42, 74, 14, 0.3]]},
    {inst: 'harpWet', notes: moDrops([...MO_CH, ...MO_CH], 0.52)},
    {inst: 'dew', notes: [[3, 93, 3, 0.4], [10.5, 88, 3, 0.3], [19, 90, 3, 0.36], [26, 86, 3, 0.26], [33, 93, 3, 0.36], [48, 88, 3, 0.36], [51.5, 93, 3, 0.26]]},
    {inst: 'piano', pan: -0.4, notes: moVel(moBarnes.slice(0, 4).map(n => [n[0] + 7, ...n.slice(1)]), 0.85)},                      // Barnes: starts it, and stops
    {inst: 'flute', pan: 0.5, notes: moVel(moMoon.map(n => [n[0] + 28, ...n.slice(1)]), 1.0)},                                     // Moon: all of his, straight off
    {inst: 'sunHorn', notes: [[42, 50, 7, 0.4], [42, 57, 13.5, 0.45], [49, 62, 6.5, 0.45]]},                                       // the light
    {inst: 'bellsFar', notes: [[42, 74, 7, 0.5], [49, 69, 7, 0.4]]},                                                               // and bells, a long way off
    {inst: 'steelL', notes: scShift(moGuitar(['mD', 'mG', 'mB', 'mA'], 0.42, MO_ROLL), 28)},                                          // (a chord or two, left to ring)
  ]},
  trail: {bars: 8, tracks: [
    {inst: 'steelL', notes: moGuitar(['mD', 'mG', 'mB', 'mA', 'mD', 'mG', 'mB', 'mE'], 0.42, MO_ROLL).filter(n => n[0] % 14 < 7)},             // a chord, and a bar of nothing
    {inst: 'harpWet', notes: moDrops([...MO_CH, 'mD', 'mG', 'mB', 'mE'], 0.34).filter((n, i) => i % 3 !== 1)},
    {inst: 'sun', notes: [[0, 81, 26, 0.2], [28, 81, 20, 0.2], [49, 80, 7, 0.2]]},                                                     // (the light, thin; it slips as his tune does)
    {inst: 'cello', notes: [[14, 47, 7, 0.26], [21, 45, 7, 0.26], [42, 47, 7, 0.28], [49, 40, 7, 0.32]]},
    {inst: 'piano', pan: -0.4, notes: moVel([...moBarnes.slice(0, 4), ...moBarnes.map((n, i) => [n[0] + 28, i === moBarnes.length - 1 ? n[1] - 1 : n[1], n[2], n[3]])], 1.05)},   // begun; then whole, and the last note's wrong
    {inst: 'flute', pan: 0.55, notes: moVel(moMoon.map(n => [n[0] + 14, ...n.slice(1)]), 0.75)},
  ]},
  trail2: {bars: 8, tracks: [
    {inst: 'steelL', notes: moGuitar(['mB', 'mB', 'mG', 'mG', 'mE', 'mE', 'mB', 'mB'], 0.4, MO_ROLL, 2).filter(n => n[0] % 14 < 7)},
    {inst: 'harpWet', notes: moDrops(['mB', 'mE', 'mG', 'mE', 'mE', 'mB', 'mG', 'mE'], 0.3).filter((n, i) => i % 3 !== 1)},
    {inst: 'sun', notes: [[0, 78, 24, 0.2], [28, 79, 14, 0.2], [42, 78, 14, 0.22]]},
    {inst: 'cello', notes: [[0, 47, 13, 0.36], [14, 46, 7, 0.3], [21, 45, 7, 0.3], [28, 40, 13, 0.36], [42, 43, 7, 0.32], [49, 42, 7, 0.36]]},          // (down by half steps, under everything)
    {inst: 'piano', pan: -0.4, notes: moVel([...moBarnes.slice(0, 4).map((n, i) => [n[0], i === 3 ? n[1] - 1 : n[1], n[2], n[3]]), ...moBarnes.slice(4).map((n, i, a) => [n[0] + 28, i === a.length - 1 ? n[1] - 1 : n[1], n[2], n[3]])], 1)},
    {inst: 'flute', pan: 0.55, notes: moVel(moMoon.map(n => [n[0] + 21, ...n.slice(1)]), 0.85)},
    {inst: 'piano', pan: 0, notes: moHeart([0, 14, 28, 42, 49].map(a => [a, 0.9, 1]), 0.34)}, {inst: 'timpani', notes: moHeart([0, 14, 28, 42, 49].map(a => [a, 0.9, 1]), 0.4)},
  ]},
  walk: {bars: 8, tracks: [
    {inst: 'steelL', notes: moGuitar([...MO_CH, ...MO_CH], 0.7)},
    {inst: 'steelR', notes: scShift(moGuitar(MO_CH, 0.5, MO_ROLL, 3), 28)},
    {inst: 'harpWet', notes: scTwice(moDrops(MO_CH, 0.4), 4)},
    {inst: 'bass', notes: scTwice(MO_CH.map((c, b) => [b * 7, SC.root[c], 5, 0.5]), 4)},
    {inst: 'sun', notes: scTwice(scHeld(MO_CH, 0, 0.3), 4)},
    {inst: 'piano', pan: -0.45, notes: scTwice(moVel(moBarnes, 1.3), 4)},
    {inst: 'cello', pan: -0.25, late: 0.01, notes: moVel(moBarnes.map(n => [n[0] + 28, n[1] - 12, n[2]]), 0.5)},
    {inst: 'flute', pan: 0.55, notes: moVel(moMoon.map(n => [n[0] + 42, ...n.slice(1)]), 0.85)},
    {inst: 'dew', notes: [[6, 93, 2, 0.26], [27, 88, 2, 0.26], [34, 93, 2, 0.26]]},
    {inst: 'perc', pan: 0.5, notes: scDrum([[0, DR.shaker, 0.24], [2, DR.shaker, 0.16], [4, DR.shaker, 0.2]], scBars(4, 8))},
  ]},
  under: {bars: 4, tracks: [
    {inst: 'harpWet', notes: moDrops(['mB', 'mG', 'mE', 'mA'], 0.36)}, {inst: 'cello', notes: [[0, 47, 14, 0.42], [14, 40, 7, 0.4], [21, 45, 7, 0.4]]}, {inst: 'dew', notes: [[4, 90, 2, 0.24], [18, 88, 2, 0.24]]},
  ]},
  water: {bars: 4, tracks: [
    {inst: 'harpWet', notes: scFigure(['mG', 'mD', 'mE', 'mA'], 12, 0.42, [0, 2, 3, 4, 3, 2, 3])},
    {inst: 'steelL', notes: moGuitar(['mG', 'mD', 'mE', 'mA'], 0.48, MO_ROLL, 1)},
    {inst: 'bass', notes: ['mG', 'mD', 'mE', 'mA'].map((c, b) => [b * 7, SC.root[c], 5, 0.4])},
    {inst: 'voicesOo', notes: scHeld(['mG', 'mD', 'mE', 'mA'], -12, 0.24)},
    {inst: 'flute', pan: 0.55, notes: moVel(moMoon.map(n => [n[0] + 7, ...n.slice(1)]), 1.15)},
    {inst: 'dew', notes: [[2, 90, 2, 0.3], [23, 93, 2, 0.3]]},
  ]},
  // the chase, from the moment she comes up again. (Tried here and dropped: a drum solo, "it feels more like the start of something"; and `view`, the big
  // bright tune, below: "the music basically says 'nothing wrong here'")
  chase: {bars: 4, bpm: 205, key: 59, mode: 'minor', tracks: [
    {inst: 'racing', notes: moPulse([47, 47, 40, 42], 1)},
    {inst: 'racingHi', notes: moPulse([66, 67, 67, 66], 0.62)},
    {inst: 'piano', pan: -0.4, notes: [...moPulse([47, 47, 52, 54], 0.6), ...moPulse([59, 59, 64, 66], 0.42)]},
    {inst: 'bass', notes: [47, 43, 40, 42].flatMap((r, b) => [[b * 7, r, 3, 0.75], [b * 7 + 4, r, 2.5, 0.65]])},
    {inst: 'steelL', notes: moGuitar(['mB', 'mG', 'mE', 'cFs'], 0.8, MO_RUN)},
    {inst: 'steelR', late: 0.01, notes: moGuitar(['mB', 'mG', 'mE', 'cFs'], 0.66, MO_RUN, 5)},
    {inst: 'bells', notes: moVel(MUSIC.theme('barnes', {key: 59, mode: 'minor'}), 1)},                                              // his theme, with the floor gone
    {inst: 'horn', notes: moVel(MUSIC.theme('barnes', {key: 47, mode: 'minor'}), 0.9)},
    {inst: 'timpani', notes: [0, 1, 2, 3].flatMap(b => [[b * 7, 47, 1, 0.7], [b * 7 + 1, 47, 1, 0.42], [b * 7 + 4, 42, 1, 0.6], [b * 7 + 5, 42, 1, 0.38]])},   // a heart: lub-dub, lub-dub
  ]},
  // the echo calls and she surges: faster again, the bass climbing a step every bar, a bell on each, the pulse doubled
  surge: {bars: 4, bpm: 240, key: 59, mode: 'minor', tracks: [
    {inst: 'racing', notes: moPulse([47, 49, 50, 52], 1)},
    {inst: 'racingHi', notes: moPulse([71, 73, 74, 76], 0.66, 2)},
    {inst: 'piano', pan: -0.4, notes: [...moPulse([47, 49, 50, 52], 0.7), ...moPulse([59, 61, 62, 64], 0.5)]},
    {inst: 'bass', notes: [47, 49, 50, 52].flatMap((r, b) => [[b * 7, r, 2, 0.8], [b * 7 + 2, r, 2, 0.6], [b * 7 + 4, r, 2.5, 0.75]])},
    {inst: 'steelL', notes: moGuitar(['mB', 'cA', 'cD', 'mE'], 0.9, MO_RUN)},
    {inst: 'steelR', late: 0.01, notes: moGuitar(['mB', 'cA', 'cD', 'mE'], 0.76, MO_RUN, 5)},
    {inst: 'bells', notes: [71, 73, 74, 76].flatMap((m, b) => [[b * 7, m, 4, 0.95], [b * 7 + 4, m - 5, 3, 0.7]])},
    {inst: 'horn', notes: [59, 61, 62, 64].map((m, b) => [b * 7, m, 6.6, 0.9])},
    {inst: 'voices', notes: [[59, 66], [61, 64], [62, 66], [64, 67]].flatMap((c, b) => c.map(m => [b * 7, m, 7, 0.5]))},
    {inst: 'timpani', notes: [0, 1, 2, 3].flatMap(b => [[b * 7, 47, 1, 0.85], [b * 7 + 1, 47, 1, 0.5], [b * 7 + 2, 47, 1, 0.65], [b * 7 + 4, 47, 1, 0.8], [b * 7 + 5, 47, 1, 0.5], [b * 7 + 6, 47, 1, 0.65]])},
  ]},
  // she's out of sight, and it stops dead: one far bell, one thin high note, and his heart slowing down. Then his theme, begun low, and not finished
  gone: {bars: 6, bpm: 90, key: 59, mode: 'minor', tracks: [
    {inst: 'bellsFar', notes: [[0, 66, 8, 0.75], [21, 59, 8, 0.45]]},
    {inst: 'timpani', notes: moHeart([[1, 0.42, 1], [2.6, 0.45, 0.85], [4.5, 0.5, 0.7], [6.8, 0.56, 0.55], [9.6, 0.62, 0.42], [13, 0.7, 0.3]], 0.7)},
    {inst: 'piano', pan: 0, notes: moHeart([[1, 0.42, 1], [2.6, 0.45, 0.85], [4.5, 0.5, 0.7], [6.8, 0.56, 0.55], [9.6, 0.62, 0.42], [13, 0.7, 0.3]], 0.55)},  // (the same, where a phone can play it)
    {inst: 'sun', notes: [[3, 78, 36, 0.26]]},
    {inst: 'cello', notes: moVel(MUSIC.theme('barnes', {key: 47, mode: 'minor', at: 14}).slice(0, 4), 0.62)},
  ]},
  // level 3 (LEVEL_03.md): everything stops; and then, as he's given the boots, the start of Immortal's own piece (Scott: "the first part of Immortals psychedelic music play
  // here, no drift, just beauty and oddness"): its own notes and players, borrowed, but always in tune, and without the crash at the end that leads into her rush. Its
  // scale has just the notes this piece has, so the two sit side by side
  still: {bars: 8, bpm: 120, beats: 4, sting: 0.8, tracks: [{inst: 'sun', notes: [[2, 93, 30, 0.07]]}]},
  lure: {bars: 8, bpm: 72, beats: 4, key: 52, mode: 'dorian', drift: 0, driftOver: 0.5, tracks: MUSIC.pieces.immortal.sections.lure.tracks.filter(t => t.inst !== 'revcrash')},
  // the lake (level 4): she holds the weed off him. Her own theme, and for once in the light: major, whole, and home at the end of it. Flute and bells, no sitar
  // (Scott: "a variation of it (bright, no sitar)")
  her: {bars: 4, bpm: 104, beats: 4, key: 62, mode: 'major', tracks: [
    {inst: 'flute', pan: 0.2, notes: [...moVel(MUSIC.theme('immortal', {key: 74, mode: 'major'}), 1.25), ...moVel(MUSIC.theme('immortal', {key: 74, mode: 'major', at: 8}), 1.25)]},
    {inst: 'glock', notes: [...moVel(MUSIC.theme('immortal', {key: 86, mode: 'major'}), 0.5), ...moVel(MUSIC.theme('immortal', {key: 86, mode: 'major', at: 8}), 0.7)]},
    {inst: 'bells', notes: [[0, 62, 4, 0.7], [4, 67, 4, 0.5], [8, 71, 4, 0.6], [12, 69, 4, 0.55]]},
    {inst: 'harpWet', notes: [[50, 57, 62, 66], [43, 55, 59, 62], [47, 54, 59, 62], [45, 57, 61, 64]].flatMap((c, b) => [0, 1, 2, 3, 2, 3, 2, 1].map((k, i) => [b * 4 + i / 2, c[k] + 12, 2, i ? 0.4 : 0.55]))},
    {inst: 'strings', notes: [[62, 66, 69], [62, 67, 71], [62, 66, 71], [61, 64, 69]].flatMap((c, b) => c.map(m => [b * 4, m, 4, 0.42]))},
    {inst: 'cello', notes: [[0, 38, 4, 0.55], [4, 43, 4, 0.5], [8, 47, 4, 0.5], [12, 45, 4, 0.55]]},
  ]},
  // the night by the lake: Moon's tune, slow, going to sleep; a harp under it; and very low, something that isn't either of them
  night: {bars: 5, bpm: 72, beats: 4, tracks: [
    {inst: 'sun', notes: [[0, 74, 10, 0.2], [10, 73, 10, 0.18], [4, 81, 14, 0.1]]},
    {inst: 'harpWet', notes: [[0, 50], [1, 57], [2, 62], [3, 66], [5, 47], [6, 57], [7, 62], [10, 43], [11, 55], [12, 62], [15, 45], [16, 57], [17, 61]].map(([b, m]) => [b, m, 5, 0.34])},
    {inst: 'flute', pan: 0.3, notes: moVel(MUSIC.theme('moon', {key: 62, octave: 1, at: 1, speed: 0.9}), 0.5)},
    {inst: 'dew', notes: [[8, 86, 3, 0.2], [13.5, 90, 3, 0.16], [18, 88, 3, 0.14]]},
    {inst: 'cello', notes: [[10, 38, 9, 0.3]]},
  ]},
  view: {bars: 8, tracks: [
    {inst: 'steelL', notes: moGuitar([...MO_CH, ...MO_CH], 0.8)},
    {inst: 'steelR', late: 0.012, notes: moGuitar([...MO_CH, ...MO_CH], 0.68, [1, 0, 3, 2].map(i => MO_HAND[i]), 5)},             // (a second player, on the other side, with his own hand)
    {inst: 'harpWet', notes: scTwice(scFigure(MO_CH, 24, 0.24, [0, 1, 2, 3, 4, 3, 2]), 4)},
    {inst: 'bass', notes: scTwice(scBass(MO_CH, 0.62), 4)},
    {inst: 'strings', notes: scTwice(scHeld(MO_CH, 0, 0.5), 4)},
    {inst: 'voices', notes: scTwice(scHeld(MO_CH, -12, 0.3), 4)},
    {inst: 'piano', pan: -0.45, notes: scTwice(moVel([...moBarnes, ...moBarnes.map(n => [n[0], n[1] + 12, n[2]])], 1.2), 4)},
    {inst: 'horn', notes: scTwice(moVel(moBarnes.map(n => [n[0], n[1] - 12, n[2]]), 0.85), 4)},
    {inst: 'flute', pan: 0.55, notes: moVel(moMoon.flatMap(n => [[n[0] + 14, ...n.slice(1)], [n[0] + 42, ...n.slice(1)]]), 1)},
    {inst: 'bells', notes: [...scTwice(moVel(moBarnes, 0.78), 4), ...[62, 67, 71, 69, 62, 67, 71, 69].map((m, b) => [b * 7, m, 7, b % 4 ? 0.42 : 0.6])]},
    {inst: 'timpani', notes: scTwice([[0, 50, 4, 0.62], [4, 50, 2, 0.36], [7, 43, 4, 0.5], [11, 43, 2, 0.34], [14, 47, 4, 0.5], [18, 47, 2, 0.36], [21, 45, 3, 0.55], [25, 45, 1, 0.4], [26, 45, 1, 0.5], [27, 45, 1, 0.62]], 4)},
    {inst: 'perc', notes: [...scSwellInto(28, 150, 0.45), ...scDrum([[0, DR.shaker, 0.3], [2, DR.shaker, 0.2], [4, DR.shaker, 0.26], [6, DR.shaker, 0.16]], scBars(0, 8))]},
  ]},
}});
