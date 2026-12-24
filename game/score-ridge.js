// ═══ The Ridge's music: the mountain's own (level 5) ═══
// Scott: "stone-heavy music, mountain giant specific theme. Something that doesn't sound instrumentally like anything else, but fits within the Planets general, natural vibe."
// So everything in it's stone: slabs struck, boulders dropped, rock rubbed on rock till it sings, scree. And wind. It's still the planet, so it's the planet's theme (game/score.js), its key and its
// cycles, going round out of step; an octave or two down, and in no hurry. No B in it: that's Immortal's.
// ONE BAR IS ONE BREATH: twelve beats, 230 frames (L5.T). The plates are a third of a breath apart, so whichever he's standing on, the moment to jump comes on one of the bar's three strong beats
// (0, 4, 8); and as it does, the game drops the big boulder, 'ridgeFall' (l5Sound, level-05.js). He can climb it with his ears
MUSIC.instrument('ridgeFall', {synth: 'stone', sub: true, ring: 1.3, hard: 0.9, gain: 1.0, reverb: 0.35});
MUSIC.instrument('ridgeBoulder', {synth: 'stone', sub: true, ring: 0.8, hard: 0.75, gain: 1.05, reverb: 0.3});
MUSIC.instrument('ridgeSlab', {synth: 'stone', ring: 1.3, hard: 0.5, gain: 0.95, pan: -0.35, reverb: 0.35});
MUSIC.instrument('ridgeChime', {synth: 'stone', ring: 0.9, hard: 0.4, gain: 0.62, pan: 0.45, reverb: 0.5});
MUSIC.instrument('ridgePebL', {synth: 'stone', ring: 0.09, hard: 0.9, gain: 0.55, pan: -0.65, reverb: 0.2});
MUSIC.instrument('ridgePebR', {synth: 'stone', ring: 0.07, hard: 1, gain: 0.5, pan: 0.65, reverb: 0.2});
MUSIC.instrument('ridgeRub', {synth: 'grind', rough: 0.8, sung: 0.25, attack: 1.1, release: 1.4, gain: 0.8, reverb: 0.3});
MUSIC.instrument('ridgeSing', {synth: 'grind', rough: 0.25, sung: 1, attack: 0.35, release: 0.9, gain: 0.33, reverb: 0.7});
MUSIC.instrument('ridgeScree', {synth: 'scrape', len: 1.1, grains: 46, tick: 0.003, from: 4200, to: 1500, q: 1.1, gain: 0.55, pan: 0.3, reverb: 0.3});
// what the level sets off as it happens (SND.hit): the stone that falls when it's time to jump, and its echo; the air going in, and out; the sigh; and the last breath of all
Object.assign(SCORE_HITS, {ridgeFall: v => [['ridgeFall', 0.6 * v, 36, 0.8]], ridgeAfter: v => [['ridgeFall', 0.25 * v, 36, 0.8]], breathIn: v => [['wind', v, 73, 1.7]], breathOut: v => [['wind', v, 66, 1.7]],
  ridgeSigh: v => [['ridgeFall', v, 31, 1], ['ridgeRub', 0.9 * v, 41, 1.6], ['wind', 0.5 * v, 62, 1.8]], ridgeOut: v => [['wind', 0.7 * v, 62, 4]]});
{
  const bars = (n, f) => Array.from({length: n}, (_, i) => f(i, i * 12)).flat(), theme = (oct, at, speed, vel) => MUSIC.theme('planet', {key: 65, mode: 'lydian', octave: oct, at, speed}).map(n => [n[0], n[1], n[2], (n[3] ?? 0.8) * vel]);
  const cyc = (fig, len, from, to, k = 1) => plCycle(fig, len, from, from, to).map(n => [n[0], n[1], n[2], n[3] * k]);
  const RISE = [[0, 53, 1, 0.6], [1, 60, 1, 0.4], [2, 67, 1, 0.45]], TURN = [[0, 81, 1, 0.5], [3, 74, 1, 0.35]], FOUR = [[0, 72, 1, 0.5], [2, 79, 1, 0.3]], SEVEN = [[0, 57, 2, 0.5], [4, 62, 2, 0.35]];
  const wind = (n, v) => ({inst: 'wind', notes: [[0, 70, n * 12 - 6, v]]}), rub = (n, a, b, v) => ({inst: 'ridgeRub', notes: bars(n, (i, at) => [[at + 6, i % 4 === 3 ? b : a, 4, v]])});          // (in, all through the second half of the bar; and out)
  const boulders = (n, hits) => ({inst: 'ridgeBoulder', notes: bars(n, (i, at) => hits.map(([b, v, m]) => [at + b, m || (i % 4 === 3 ? 36 : 41), 2, v]))});
  const pebbles = (n, L, R, v) => [{inst: 'ridgePebL', notes: bars(n, (i, at) => L.map((b, k) => [at + b, 88 + (b * 5 + i) % 7, 0.3, v * (k % 2 ? 0.6 : 1)]))}, {inst: 'ridgePebR', notes: bars(n, (i, at) => R.map((b, k) => [at + b, 93 + (b * 3 + i) % 6, 0.3, v * (k % 2 ? 0.55 : 0.9)]))}];
  const scree = (n, v) => ({inst: 'ridgeScree', notes: bars(n, (i, at) => i % 2 ? [[at + 9, 60, 3, v]] : [])});
  MUSIC.piece('ridge', {bpm: 12 * 3600 / 230, beats: 12, key: 65, mode: 'lydian', start: 'foot', whole: true, breath: true, sections: {          // (whole: it only ever changes on a bar line. breath: the level moves in time with it. game/sound.js)
    // a hill. Something under it
    foot: {bars: 8, tracks: [wind(8, 0.7), boulders(8, [[0, 0.85], [8, 0.45]]), rub(8, 41, 36, 0.7), {inst: 'ridgeSlab', notes: bars(4, (i, at) => [[at * 2, 53, 3, 0.85], [at * 2 + 4, 60, 3, 0.7], ...(i % 2 ? [[at * 2 + 8, 67, 3, 0.7], [at * 2 + 16, 62, 6, 0.65]] : [])])}, {inst: 'ridgeChime', notes: [[44, 81, 2, 0.55], [92, 84, 2, 0.55]]}, scree(8, 0.25)]},
    // up it. The cycles: threes, fives, sevens; and the theme in the slabs, half as fast
    climb: {bars: 8, tracks: [wind(8, 0.3), boulders(8, [[0, 0.5], [4, 0.3], [8, 0.4]]), rub(8, 41, 36, 0.4), {inst: 'ridgeSlab', notes: cyc(RISE, 3, 0, 96, 0.7)}, {inst: 'ridgeChime', notes: cyc(TURN, 5, 12, 96, 0.75)}, ...pebbles(8, [0, 3, 6, 10], [4, 8, 11], 0.6), {inst: 'ridgeSing', notes: theme(-1, 48, 0.5, 0.7)}, scree(8, 0.35)]},
    // the shoulder: deeper, and closer together
    shoulder: {bars: 8, tracks: [wind(8, 0.4), boulders(8, [[0, 0.6], [4, 0.45], [8, 0.55], [10, 0.3]]), rub(8, 41, 34 + 2, 0.6), {inst: 'ridgeSlab', notes: cyc(RISE, 3, 0, 96, 0.8)}, {inst: 'ridgeSlab', pan: 0.1, notes: cyc(SEVEN, 7, 0, 96, 0.7)}, {inst: 'ridgeChime', notes: cyc(FOUR, 4, 0, 96, 0.8)}, {inst: 'ridgeChime', pan: 0.6, notes: cyc(TURN, 5, 24, 96, 0.8)}, ...pebbles(8, [0, 2, 3, 6, 8, 10], [1, 4, 5, 8, 11], 0.7), {inst: 'ridgeSing', notes: [...theme(-1, 0, 0.5, 0.85), ...theme(0, 48, 0.5, 0.75)]}, scree(8, 0.45)]},
    // it holds its breath. The music doesn't: it leans, all of it, on C, tighter and tighter
    sigh: {bars: 4, tracks: [wind(4, 0.5), {inst: 'ridgeRub', notes: [[0, 36, 44, 0.75], [12, 43, 32, 0.6], [24, 48, 20, 0.6]]}, {inst: 'ridgeBoulder', notes: [0, 4, 8, 12, 16, 20, 24, 27, 30, 33, 36, 38, 40, 42, 44, 45, 46, 47].map((b, i) => [b, 36, 1, 0.35 + i * 0.02])}, {inst: 'ridgeSlab', notes: Array.from({length: 48}, (_, i) => [i, [60, 67, 62, 60, 67, 69][i % 6], 1, 0.3 + i * 0.006])}, {inst: 'ridgeChime', notes: cyc([[0, 79, 1, 0.5]], 3, 0, 48, 0.8)}, ...pebbles(4, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], [2, 5, 8, 11], 0.6)]},
    // the top: all there is to see. The whole theme, slow, sung in the rock, and rung over it
    top: {bars: 8, tracks: [wind(8, 0.7), boulders(8, [[0, 0.7], [8, 0.3]]), rub(8, 41, 41, 0.45), {inst: 'ridgeSing', notes: [...theme(0, 0, 0.5, 1), ...theme(0, 48, 0.5, 1), [30, 53, 16, 0.6], [78, 53, 16, 0.6]]}, {inst: 'ridgeSing', pan: -0.4, notes: [[0, 53, 22, 0.6], [24, 48, 22, 0.5], [48, 53, 22, 0.6], [72, 48, 22, 0.5]]}, {inst: 'ridgeChime', notes: [...theme(1, 0, 0.5, 0.7), ...theme(1, 48, 0.5, 0.7)]}, {inst: 'ridgeSlab', notes: cyc([[0, 65, 2, 0.4], [2, 72, 2, 0.3]], 4, 24, 96, 0.8)}]},
    // down: all of it rolling
    down: {bars: 8, tracks: [boulders(8, [[0, 1], [3, 0.6], [6, 0.9], [9, 0.6], [11, 0.5]]), {inst: 'ridgeSlab', notes: bars(8, (i, at) => [77, 74, 72, 69, 67, 65, 74, 72, 69, 67, 65, 60].map((m, k) => [at + k, m - (i % 4 === 3 ? 5 : 0) - (i % 4 === 3 && (m - 5) % 12 === 11 ? 2 : 0), 1, k % 3 ? 0.6 : 0.95]))}, {inst: 'ridgeSlab', pan: 0.3, notes: bars(8, (i, at) => [[at, 41, 3, 0.95], [at + 6, 48, 3, 0.85]])}, {inst: 'ridgeChime', notes: [...theme(1, 24, 1, 1), ...theme(1, 48, 1, 1), ...theme(1, 72, 1, 1)]}, ...pebbles(8, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], [0, 3, 5, 6, 9, 11], 0.8), {inst: 'ridgeScree', notes: bars(8, (i, at) => [[at + 6, 60, 3, 0.5]])}]},
    // and it breathes out
    out: {bars: 8, tracks: [wind(8, 0.65), {inst: 'ridgeBoulder', notes: bars(8, (i, at) => [[at, 36, 2, 0.55], [at + 1, 36, 2, 0.3]])}, rub(8, 41, 36, 0.4), {inst: 'ridgeSing', notes: theme(-1, 12, 0.35, 0.85)}, {inst: 'ridgeSlab', notes: theme(0, 12, 0.35, 0.5)}, {inst: 'ridgeChime', notes: [[60, 84, 4, 0.3], [84, 77, 4, 0.25]]}]},
  }});
}
