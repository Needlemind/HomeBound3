// ═══ Rocks: level 6's music ═══ (its sounds, but for the ice, are the Ridge's: game/score-ridge.js, which has to come first)
// Scott, 2026-12-28: "the music needs to turn cold alongside the level". So it's the mountain's tune again, on the same heart, and it goes cold a step at a time, where the scenery does (level-06.js says when).
// WHAT GOES COLD  not the weight of it (he'd had "too twinkly"): the heart and the boulders are under all of it. What changes is what's over them:
//   the harmony   F lydian, as the Ridge was. Then its thirds go, and it's hollow. Then dorian: the bright A has dropped to an A flat. (Not minor: that's the giants' battle, to come)
//   the sound     the cave that sang the tune gives way to ice: a bow drawn across it, long and thin; a crack, now and then; and the wind gets up, and higher
//   the room      it gets bigger, and there's less in it
// ONE BAR IS ONE BLOW  twelve beats, 230 frames (L6.T). The blow lands on the first of them; the game drops the boulder ('ridgeFall')
const RK_FAR = {time: 1.2778, feedback: 0.5, mix: 0.45};
MUSIC.instrument('iceBow', {synth: 'grind', tuned: true, rough: 0.03, sung: 1, attack: 1.1, release: 2.2, gain: 0.5, pan: 0.3, reverb: 0.9, fx: {lowpass: 3200, echo: RK_FAR}});
MUSIC.instrument('iceBowL', {synth: 'grind', tuned: true, rough: 0.03, sung: 1, attack: 1.6, release: 2.6, gain: 0.45, pan: -0.5, reverb: 0.95, fx: {lowpass: 2600}});
MUSIC.instrument('iceStone', {synth: 'stone', tuned: true, body: 1.1, ring: 3.2, hard: 0.7, gain: 0.6, pan: 0.35, reverb: 0.9, fx: {lowpass: 4200, echo: RK_FAR}});
MUSIC.instrument('iceCrack', {synth: 'scrape', len: 0.5, grains: 26, tick: 0.003, from: 3400, to: 900, q: 1.4, gain: 0.6, pan: -0.55, reverb: 0.9, fx: {echo: RK_FAR}});
{
  const bars = (n, f) => Array.from({length: n}, (_, i) => f(i, i * 12)).flat(), vel = (notes, v) => notes.map(n => [n[0], n[1], n[2], (n[3] ?? 0.8) * v]);
  const tune = (mode, oct, v, o = {}) => vel(MUSIC.theme('mountain', {key: 53, mode, octave: oct, ...o}), v), hollow = notes => notes.map(n => n[1] % 12 === 9 ? [n[0], n[1] - 2, n[2], n[3]] : n);          // (hollow: no third; the G under it)
  const WARM = [29, 29, 26, 24, 29, 26, 24, 29], COLD = [29, 29, 27, 24, 29, 32, 27, 29];          // what the tune stands on: F F D C F D C F; and F F E flat C, F A flat E flat F
  const wind = (n, v, m = 70) => [{inst: 'wind', notes: [[0, m, n * 12 - 6, v]]}, {inst: 'wind2', notes: [[6, m + 7, n * 12 - 10, v * 0.6]]}];
  const heart = (n, v, at = [0, 4, 8]) => ({inst: 'ridgeHeart', notes: bars(n, (i, b) => at.flatMap((q, k) => [[b + q, 31, 1, v * (k ? 0.85 : 1)], [b + q + 1, 28, 1, v * 0.55]]))});
  const boulders = (R, v) => ({inst: 'ridgeBoulder', notes: bars(8, (i, at) => [[at, R[i], 3, v]])}), rub = (R, v) => ({inst: 'ridgeRub', notes: bars(8, (i, at) => [[at + 6, R[i] + (R[i] < 27 ? 12 : 0), 4, v]])});
  const rock = (R, v) => ({inst: 'ridgeSlab', notes: bars(8, (i, at) => [0, 7, 12, 7, 12, 7].map((d, k) => [at + k * 2, R[i] + 12 + d, 2, v * [1, 0.6, 0.75, 0.6, 0.75, 0.6][k]]))});
  const pebbles = (L, R, v) => [{inst: 'ridgePebL', notes: bars(8, (i, at) => L.map((b, k) => [at + b, 50 + (b * 5 + i) % 5, 0.3, v * (k % 2 ? 0.6 : 1)]))}, {inst: 'ridgePebR', notes: bars(8, (i, at) => R.map((b, k) => [at + b, 54 + (b * 3 + i) % 5, 0.3, v * (k % 2 ? 0.55 : 0.9)]))}];
  // the ice: fifths, held right across the bar lines; a note or two of the tune, struck, late, and a long way up the valley; and a crack
  const bow = (R, v, up = 36) => [{inst: 'iceBow', notes: [0, 2, 4, 6].map(i => [i * 12 + 2, R[i] + up + 7, 20, v])}, {inst: 'iceBowL', notes: [1, 3, 5, 7].map(i => [i * 12, R[i] + up, 16, v * 0.9])}];
  const far = (at, v) => ({inst: 'iceStone', notes: at.map(([b, m]) => [b, m, 5, v])}), crack = (at, v) => ({inst: 'iceCrack', notes: at.map((b, i) => [b, 60, 1, v * (i % 2 ? 0.6 : 1)])});
  // (how loud each part is, all of it together: no louder at its most than any other level)
  const LOUD = {thaw: 0.7, frost: 0.84, ice: 0.76, snow: 0.82, summit: 0.46, slide: 0.74, still: 0.74}, HOOK = [[0, 53, 4, 1], [4, 60, 6, 0.95], [10, 62, 2, 0.8], [12, 60, 10, 0.95]];
  const loud = parts => { for(const k in LOUD) for(const t of parts[k].tracks) t.notes = t.notes.map(n => [n[0], n[1], n[2], (n[3] ?? 0.9) * LOUD[k], ...n.slice(4)]); return parts; };
  MUSIC.piece('rocks', {bpm: 12 * 3600 / 230, beats: 12, key: 65, mode: 'lydian', start: 'thaw', whole: true, breath: true, sections: loud({
    // where the Ridge breathed out: the cave still singing, low, and warm; the planet's theme behind it
    thaw: {bars: 8, tracks: [...wind(8, 0.4, 66), heart(8, 0.7), rub(WARM, 0.3), {inst: 'ridgeCave', notes: tune('lydian', -1, 0.7)}, {inst: 'ridgeTune', notes: [...vel(HOOK, 0.7), ...vel(HOOK, 0.8).map(n => [n[0] + 48, ...n.slice(1)])]}, {inst: 'cello', notes: vel(MUSIC.theme('planet', {key: 65, mode: 'lydian', octave: -2, at: 24, speed: 0.5}), 0.6)}]},
    // the tune, struck, and the bass rocking. The first of the ice: two notes of it, at the ends of the lines
    frost: {bars: 8, tracks: [...wind(8, 0.32, 68), heart(8, 0.85), boulders(WARM, 0.45), rock(WARM, 0.5), {inst: 'ridgeTune', notes: tune('lydian', 0, 0.95)}, {inst: 'ridgeCave', notes: tune('lydian', -1, 0.4)}, ...pebbles([2, 6, 10], [3, 7, 11], 0.35), far([[43, 72], [91, 77]], 0.5)]},
    // hollow: no thirds. The bow comes in over it, and the cave's nearly gone
    ice: {bars: 8, tracks: [...wind(8, 0.4, 72), heart(8, 0.95), boulders(WARM, 0.55), rock(WARM, 0.5), {inst: 'ridgeTune', notes: hollow(tune('lydian', 0, 0.95))}, {inst: 'ridgeCave', notes: hollow(tune('lydian', -1, 0.3))}, ...bow([29, 29, 26, 24, 29, 26, 24, 29], 0.4), ...pebbles([2, 6, 10], [7], 0.35), far([[19, 72], [43, 74], [67, 72], [91, 77]], 0.55), crack([21, 69], 0.5)]},
    // and it's turned: the A's an A flat. The heaviest of it, with the wind up
    snow: {bars: 8, mode: 'dorian', tracks: [...wind(8, 0.5, 74), heart(8, 1), boulders(COLD, 0.7), rock(COLD, 0.55), rub(COLD, 0.35), {inst: 'ridgeTune', notes: tune('dorian', 0, 1)}, {inst: 'ridgeTune', pan: -0.4, notes: tune('dorian', -1, 0.6)}, ...bow(COLD, 0.55), far([[19, 72], [31, 77], [43, 74], [67, 72], [91, 77]], 0.55), crack([9, 45, 57, 93], 0.55)]},
    // the brow: all there is to see. The tune on the ice itself, drawn right out, over the giants' feet
    summit: {bars: 8, mode: 'dorian', tracks: [...wind(8, 0.6, 77), heart(8, 0.85), boulders(COLD, 0.8), rock(COLD, 0.4), {inst: 'iceBow', notes: tune('dorian', 1, 0.75)}, {inst: 'iceBowL', notes: tune('dorian', 0, 0.9)}, {inst: 'ridgeCave', notes: tune('dorian', -1, 0.8)}, {inst: 'ridgeTune', notes: tune('dorian', 0, 0.9)}, crack([33, 81], 0.6)]},
    // down it: twice the pace, and all of it rolling
    slide: {bars: 8, mode: 'dorian', tracks: [...wind(8, 0.45, 79), heart(8, 1), boulders(COLD, 0.85), {inst: 'ridgeTune', notes: [...tune('dorian', 0, 1, {speed: 2}), ...tune('dorian', 0, 1, {speed: 2, at: 48})]}, {inst: 'iceStone', pan: 0.2, notes: tune('dorian', 1, 0.45, {speed: 2, at: 48})}, {inst: 'ridgeSlab', notes: bars(8, (i, at) => { const r = [29, 27, 32, 24, 29, 27, 24, 29][i] + 12; return Array.from({length: 12}, (_, k) => [at + k, r + [0, 12, 7][k % 3], 1, k % 3 ? 0.5 : 0.8]); })}, ...pebbles([0, 2, 4, 6, 8, 10], [1, 3, 5, 7, 9, 11], 0.5), ...bow([29, 27, 32, 24, 29, 27, 24, 29], 0.35), crack([22, 46, 70, 94], 0.6)]},
    // the bottom: snow over everything. The heart, further off; four notes of the tune, on the ice; and the wind
    still: {bars: 8, mode: 'dorian', tracks: [...wind(8, 0.6, 77), heart(8, 0.6, [0, 8]), ...bow(COLD, 0.6), {inst: 'iceStone', notes: [...vel(HOOK, 0.6).map(n => [n[0] + 12, n[1] + 12, n[2], n[3]]), ...vel(HOOK, 0.5).map(n => [n[0] + 60, n[1] + 12, n[2], n[3]])]}, {inst: 'ridgeTune', notes: vel(HOOK, 0.5).map(n => [n[0] + 36, n[1] - 12, n[2], n[3]])}, crack([57], 0.4)]},
  })});
}
