// ═══ The Ridge's music: the mountain's own (level 5) ═══
// Scott: "stone-heavy music, mountain giant specific theme. Something that doesn't sound instrumentally like anything else, but fits within the Planets general, natural vibe."
// So everything in it's stone: slabs struck, boulders dropped, rock rubbed on rock till it sings, scree. And wind. It's still the planet, so it's the planet's theme (game/score.js), its key and its
// cycles, going round out of step; two octaves down, and in no hurry (Scott, of the first go: "too twinkly. There needs to be weight behind it. That's what I mean by heavy. Reverb would help, like a mountain echo"). No B in it: that's Immortal's.
// ONE BAR IS ONE BREATH: twelve beats, 230 frames (L5.T). The plates are a third of a breath apart, so whichever he's standing on, the moment to jump comes on one of the bar's three strong beats
// (0, 4, 8); and as it does, the game drops the big boulder, 'ridgeFall' (l5Sound, level-05.js). He can climb it with his ears
// THE ECHO  the big ones come back off the far side of the valley, on the beat: four beats later (1.278 seconds), or three
const RG_FAR = {time: 1.2778, feedback: 0.42, mix: 0.4}, RG_NEAR = {time: 0.9583, feedback: 0.38, mix: 0.38};
MUSIC.instrument('ridgeFall', {synth: 'stone', sub: true, body: 1.5, ring: 2.2, hard: 1, gain: 1.25, reverb: 0.6, fx: {echo: RG_FAR}});
MUSIC.instrument('ridgeBoulder', {synth: 'stone', sub: true, body: 1.5, ring: 1.6, hard: 0.9, gain: 1.15, reverb: 0.45, fx: {echo: RG_FAR}});
MUSIC.instrument('ridgeSlab', {synth: 'stone', body: 2.2, ring: 2, hard: 0.55, gain: 0.95, pan: -0.3, reverb: 0.6, fx: {lowpass: 1500, echo: RG_NEAR}});
MUSIC.instrument('ridgeChime', {synth: 'stone', body: 2, ring: 1.8, hard: 0.35, gain: 0.6, pan: 0.4, reverb: 0.75, fx: {lowpass: 1300, echo: RG_FAR}});
MUSIC.instrument('ridgePebL', {synth: 'stone', ring: 0.16, hard: 0.8, gain: 0.7, pan: -0.6, reverb: 0.4, fx: {lowpass: 1500}});
MUSIC.instrument('ridgePebR', {synth: 'stone', ring: 0.14, hard: 0.9, gain: 0.62, pan: 0.6, reverb: 0.4, fx: {lowpass: 1800}});
MUSIC.instrument('ridgeRub', {synth: 'grind', rough: 0.8, sung: 0.3, attack: 1.1, release: 1.6, gain: 1.0, reverb: 0.45});
MUSIC.instrument('ridgeSing', {synth: 'grind', rough: 0.3, sung: 1, attack: 0.4, release: 1.4, gain: 0.42, reverb: 0.85, fx: {lowpass: 1100}});
MUSIC.instrument('ridgeScree', {synth: 'scrape', len: 1.4, grains: 40, tick: 0.005, from: 1700, to: 420, q: 0.9, gain: 0.7, pan: 0.3, reverb: 0.5});
// what the level sets off as it happens (SND.hit): the stone that falls when it's time to jump, and its echo; the air going in, and out; the sigh; and the last breath of all
Object.assign(SCORE_HITS, {ridgeFall: v => [['ridgeFall', 0.6 * v, 29, 0.8]], ridgeAfter: v => [['ridgeFall', 0.25 * v, 29, 0.8]], breathIn: v => [['wind', v, 73, 1.7]], breathOut: v => [['wind', v, 66, 1.7]],
  ridgeSigh: v => [['ridgeFall', v, 24, 1], ['ridgeRub', 0.9 * v, 29, 1.6], ['wind', 0.5 * v, 62, 1.8]], ridgeOut: v => [['wind', 0.7 * v, 62, 4]],
  // the boulders: rolling, landing, dropping into the crack; and coughed out again
  stoneRoll: v => [['ridgeRub', 0.4 * v, 38, 0.1]], stoneLand: v => [['ridgeBoulder', 0.9 * v, 38, 1]], stoneIn: v => [['ridgeBoulder', v, 31, 1], ['ridgeScree', 0.8 * v]], ridgeCough: v => [['ridgeFall', v, 31, 1], ['wind', 0.6 * v, 67, 0.6], ['ridgeScree', v]]});
{
  const bars = (n, f) => Array.from({length: n}, (_, i) => f(i, i * 12)).flat(), theme = (oct, at, speed, vel) => MUSIC.theme('planet', {key: 65, mode: 'lydian', octave: oct, at, speed}).map(n => [n[0], n[1], n[2], (n[3] ?? 0.8) * vel]);
  const cyc = (fig, len, from, to, k = 1) => plCycle(fig, len, from, from, to).map(n => [n[0], n[1], n[2], n[3] * k]);
  const RISE = [[0, 41, 2, 0.7], [2, 48, 2, 0.5], [4, 55, 2, 0.55]], TURN = [[0, 57, 2, 0.5], [3, 50, 2, 0.4]], FOUR = [[0, 48, 2, 0.5], [2, 55, 2, 0.35]], SEVEN = [[0, 45, 2, 0.5], [4, 38, 2, 0.45]];
  const wind = (n, v) => ({inst: 'wind', notes: [[0, 70, n * 12 - 6, v]]}), rub = (n, a, b, v) => ({inst: 'ridgeRub', notes: bars(n, (i, at) => [[at + 6, i % 4 === 3 ? b : a, 4, v]])});          // (in, all through the second half of the bar; and out)
  const boulders = (n, hits) => ({inst: 'ridgeBoulder', notes: bars(n, (i, at) => hits.map(([b, v, m]) => [at + b, m || (i % 4 === 3 ? 24 : 29), 2, v]))});
  const pebbles = (n, L, R, v) => [{inst: 'ridgePebL', notes: bars(n, (i, at) => L.map((b, k) => [at + b, 52 + (b * 5 + i) % 7, 0.3, v * (k % 2 ? 0.6 : 1)]))}, {inst: 'ridgePebR', notes: bars(n, (i, at) => R.map((b, k) => [at + b, 57 + (b * 3 + i) % 6, 0.3, v * (k % 2 ? 0.55 : 0.9)]))}];
  const scree = (n, v) => ({inst: 'ridgeScree', notes: bars(n, (i, at) => i % 2 ? [[at + 9, 60, 3, v]] : [])});
  MUSIC.piece('ridge', {bpm: 12 * 3600 / 230, beats: 12, key: 65, mode: 'lydian', start: 'foot', whole: true, breath: true, sections: {          // (whole: it only ever changes on a bar line. breath: the level moves in time with it. game/sound.js)
    // a hill. Something under it
    foot: {bars: 8, tracks: [wind(8, 0.7), boulders(8, [[0, 0.85], [8, 0.45]]), rub(8, 29, 24, 0.7), {inst: 'ridgeSlab', notes: bars(4, (i, at) => [[at * 2, 41, 3, 0.9], [at * 2 + 4, 48, 3, 0.75], ...(i % 2 ? [[at * 2 + 8, 55, 3, 0.75], [at * 2 + 16, 50, 6, 0.7]] : [])])}, {inst: 'ridgeChime', notes: [[44, 57, 2, 0.6], [92, 60, 2, 0.6]]}, scree(8, 0.25)]},
    // up it. The cycles: threes, fives, sevens; and the theme in the slabs, half as fast
    climb: {bars: 8, tracks: [wind(8, 0.3), boulders(8, [[0, 0.5], [4, 0.3], [8, 0.4]]), rub(8, 29, 24, 0.55), {inst: 'ridgeSlab', notes: cyc(RISE, 6, 0, 96, 0.7)}, {inst: 'ridgeChime', notes: cyc(TURN, 5, 12, 96, 0.75)}, ...pebbles(8, [0, 3, 6, 10], [4, 8, 11], 0.6), {inst: 'ridgeSing', notes: theme(-2, 48, 0.5, 0.9)}, scree(8, 0.35)]},
    // the shoulder: deeper, and closer together
    shoulder: {bars: 8, tracks: [wind(8, 0.4), boulders(8, [[0, 0.6], [4, 0.45], [8, 0.55], [10, 0.3]]), rub(8, 29, 24, 0.75), {inst: 'ridgeSlab', notes: cyc(RISE, 6, 0, 96, 0.8)}, {inst: 'ridgeSlab', pan: 0.1, notes: cyc(SEVEN, 7, 0, 96, 0.7)}, {inst: 'ridgeChime', notes: cyc(FOUR, 4, 0, 96, 0.8)}, {inst: 'ridgeChime', pan: 0.6, notes: cyc(TURN, 5, 24, 96, 0.8)}, ...pebbles(8, [0, 2, 3, 6, 8, 10], [1, 4, 5, 8, 11], 0.7), {inst: 'ridgeSing', notes: [...theme(-2, 0, 0.5, 1), ...theme(-2, 48, 0.5, 1)]}, scree(8, 0.45)]},
    // it holds its breath. The music doesn't: it leans, all of it, on C, tighter and tighter
    sigh: {bars: 4, tracks: [wind(4, 0.5), {inst: 'ridgeRub', notes: [[0, 24, 44, 0.8], [12, 31, 32, 0.7], [24, 36, 20, 0.7]]}, {inst: 'ridgeBoulder', notes: [0, 4, 8, 12, 16, 20, 24, 27, 30, 33, 36, 38, 40, 42, 44, 45, 46, 47].map((b, i) => [b, 24, 1, 0.4 + i * 0.022])}, {inst: 'ridgeSlab', notes: Array.from({length: 24}, (_, i) => [i * 2, [36, 43, 38, 36, 43, 45][i % 6], 2, 0.4 + i * 0.016])}, {inst: 'ridgeChime', notes: cyc([[0, 48, 1, 0.5]], 3, 0, 48, 0.8)}, ...pebbles(4, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], [2, 5, 8, 11], 0.6)]},
    // the top: all there is to see. The whole theme, slow, sung in the rock, and rung over it
    top: {bars: 8, tracks: [wind(8, 0.7), boulders(8, [[0, 0.7], [8, 0.3]]), rub(8, 29, 29, 0.6), {inst: 'ridgeSing', notes: [...theme(-2, 0, 0.5, 1), ...theme(-2, 48, 0.5, 1), [30, 41, 16, 0.7], [78, 41, 16, 0.7]]}, {inst: 'ridgeSing', pan: -0.4, notes: [[0, 41, 22, 0.8], [24, 36, 22, 0.7], [48, 41, 22, 0.8], [72, 36, 22, 0.7]]}, {inst: 'ridgeChime', notes: [...theme(-2, 0, 0.5, 1), ...theme(-2, 48, 0.5, 1)]}, {inst: 'ridgeSlab', notes: cyc([[0, 41, 3, 0.6], [4, 48, 3, 0.45]], 8, 24, 96, 0.8)}]},
    // down: all of it rolling
    down: {bars: 8, tracks: [boulders(8, [[0, 1], [3, 0.6], [6, 0.9], [9, 0.6], [11, 0.5]]), {inst: 'ridgeSlab', notes: bars(8, (i, at) => [60, 57, 55, 53, 50, 48, 57, 55, 53, 50, 48, 41].map((m, k) => [at + k, m - (i % 4 === 3 ? 12 : 0), 1, k % 3 ? 0.6 : 0.95]))}, {inst: 'ridgeSlab', pan: 0.3, notes: bars(8, (i, at) => [[at, 29, 3, 1], [at + 6, 36, 3, 0.9]])}, {inst: 'ridgeChime', notes: [...theme(-2, 24, 0.5, 1), ...theme(-2, 60, 0.5, 1)]}, ...pebbles(8, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], [0, 3, 5, 6, 9, 11], 0.8), {inst: 'ridgeScree', notes: bars(8, (i, at) => [[at + 6, 60, 3, 0.5]])}]},
    // and it breathes out
    out: {bars: 8, tracks: [wind(8, 0.65), {inst: 'ridgeBoulder', notes: bars(8, (i, at) => [[at, 24, 2, 0.75], [at + 1, 24, 2, 0.4]])}, rub(8, 29, 24, 0.55), {inst: 'ridgeSing', notes: theme(-2, 12, 0.35, 1)}, {inst: 'ridgeSlab', notes: theme(-2, 12, 0.35, 0.7)}, {inst: 'ridgeChime', notes: [[60, 60, 4, 0.4], [84, 53, 4, 0.35]]}]},
  }});
}
