// ═══ The Ridge's music: the mountain's own (level 5) ═══
// Scott: "stone-heavy music, mountain giant specific theme. Something that doesn't sound instrumentally like anything else, but fits within the Planets general, natural vibe."
// So everything in it's stone: slabs struck, boulders dropped, rock rubbed on rock till it sings, scree. And wind. (Of the first go: "too twinkly. There needs to be weight behind it. That's what I mean by
// heavy. Reverb would help, like a mountain echo". Of the second: "could probably do with more of a beat, like a heartbeat, but low and slow. I also want it to feel more tuneful, not just a soundscape. I
// want people to remember this music - as there will be a darker version of it coming up with the battling mountains".)
// THE TUNE  the motif 'mountain': eight bars. Up a fifth and it reaches past it, twice (F C, D C); and then the long way down, home. No B in it: that's Immortal's. The planet's own theme answers it at the top.
//   For the darker one: MUSIC.theme('mountain', {key: 53, mode: 'minor'}): the D it reaches for drops to D flat, and leans on the C
// THE HEART lub-dub, three to a bar: low, and slow (47 a minute), and it never stops
// ONE BAR IS ONE BREATH: twelve beats, 230 frames (L5.T). The plates are a third of a breath apart, so whichever he's standing on, the moment to jump comes on one of the bar's three strong beats
// (0, 4, 8); and as it does, the game drops the big boulder, 'ridgeFall' (l5Sound, level-05.js). He can climb it with his ears
// THE ECHO  the big ones come back off the far side of the valley, on the beat: four beats later (1.278 seconds), or three
const RG_FAR = {time: 1.2778, feedback: 0.42, mix: 0.4}, RG_NEAR = {time: 0.9583, feedback: 0.38, mix: 0.38};
MUSIC.instrument('ridgeFall', {synth: 'stone', sub: true, body: 1.5, ring: 2.2, hard: 1, gain: 1.25, reverb: 0.6, fx: {echo: RG_FAR}});
MUSIC.instrument('ridgeBoulder', {synth: 'stone', sub: true, body: 1.5, ring: 1.6, hard: 0.9, gain: 1.15, reverb: 0.45, fx: {echo: RG_FAR}});
MUSIC.instrument('ridgeHeart', {synth: 'stone', sub: true, body: 1.9, ring: 0.75, hard: 0.75, gain: 1.35, reverb: 0.22});
MUSIC.instrument('ridgeTune', {synth: 'stone', tuned: true, body: 1.5, ring: 2.6, hard: 0.4, gain: 1.25, pan: -0.12, reverb: 0.55, fx: {lowpass: 2200, echo: {time: 1.2778, feedback: 0.25, mix: 0.2}}});
MUSIC.instrument('ridgeCave', {synth: 'grind', tuned: true, rough: 0.12, sung: 1, attack: 0.18, release: 0.9, gain: 0.5, pan: 0.12, reverb: 0.7, fx: {lowpass: 1400}});
MUSIC.instrument('ridgeSlab', {synth: 'stone', tuned: true, body: 1.4, ring: 1.4, hard: 0.5, gain: 0.7, pan: -0.45, reverb: 0.5, fx: {lowpass: 1500, echo: RG_NEAR}});
MUSIC.instrument('ridgeChime', {synth: 'stone', tuned: true, body: 1.3, ring: 1.8, hard: 0.3, gain: 0.5, pan: 0.45, reverb: 0.7, fx: {lowpass: 1500, echo: RG_NEAR}});
MUSIC.instrument('ridgePebL', {synth: 'stone', ring: 0.16, hard: 0.8, gain: 0.7, pan: -0.6, reverb: 0.4, fx: {lowpass: 1500}});
MUSIC.instrument('ridgePebR', {synth: 'stone', ring: 0.14, hard: 0.9, gain: 0.62, pan: 0.6, reverb: 0.4, fx: {lowpass: 1800}});
MUSIC.instrument('ridgeRub', {synth: 'grind', rough: 0.8, sung: 0.3, attack: 1.1, release: 1.6, gain: 1.0, reverb: 0.45});
MUSIC.instrument('ridgeScree', {synth: 'scrape', len: 1.4, grains: 40, tick: 0.005, from: 1700, to: 420, q: 0.9, gain: 0.7, pan: 0.3, reverb: 0.5});
// what the level sets off as it happens (SND.hit): the stone that falls when it's time to jump, and its echo; the air going in, and out; the sigh; and the last breath of all
Object.assign(SCORE_HITS, {ridgeFall: v => [['ridgeFall', 0.6 * v, 29, 0.8]], ridgeAfter: v => [['ridgeFall', 0.25 * v, 29, 0.8]], breathIn: v => [['wind', v, 73, 1.7]], breathOut: v => [['wind', v, 66, 1.7]],
  ridgeSigh: v => [['ridgeFall', v, 24, 1], ['ridgeRub', 0.9 * v, 29, 1.6], ['wind', 0.5 * v, 62, 1.8]], ridgeOut: v => [['wind', 0.7 * v, 62, 4]],
  // the boulders: rolling, landing, dropping into the crack; and coughed out again
  stoneRoll: v => [['ridgeRub', 0.4 * v, 38, 0.1]], stoneLand: v => [['ridgeBoulder', 0.9 * v, 38, 1]], stoneIn: v => [['ridgeBoulder', v, 31, 1], ['ridgeScree', 0.8 * v]], ridgeCough: v => [['ridgeFall', v, 31, 1], ['wind', 0.6 * v, 67, 0.6], ['ridgeScree', v]]});
MUSIC.motif('mountain', [[0, 1, 4, 1], [4, 5, 6, 0.95], [10, 6, 2, 0.8], [12, 5, 6, 0.95], [18, 3, 2, 0.75], [20, 2, 4, 0.8], [24, 1, 4, 0.95], [28, 5, 4, 0.9], [32, 6, 4, 1], [36, 5, 8, 0.9], [44, 5, 2, 0.7], [46, 6, 2, 0.75],
  [48, 8, 6, 1], [54, 6, 2, 0.8], [56, 5, 4, 0.85], [60, 6, 6, 0.95], [66, 5, 2, 0.75], [68, 3, 4, 0.8], [72, 5, 4, 0.9], [76, 3, 4, 0.8], [80, 2, 4, 0.85], [84, 1, 10, 1]]);
{
  const bars = (n, f) => Array.from({length: n}, (_, i) => f(i, i * 12)).flat(), vel = (notes, v) => notes.map(n => [n[0], n[1], n[2], (n[3] ?? 0.8) * v]);
  const tune = (oct, v, o = {}) => vel(MUSIC.theme('mountain', {key: 53, mode: 'lydian', octave: oct, ...o}), v), planet = (oct, at, speed, v) => vel(MUSIC.theme('planet', {key: 65, mode: 'lydian', octave: oct, at, speed}), v);
  const ROOT = [29, 29, 26, 24, 29, 26, 24, 29], root = i => ROOT[i % 8];          // (F F Dm C, F Dm C F: what the tune stands on)
  const wind = (n, v) => ({inst: 'wind', notes: [[0, 70, n * 12 - 6, v]]}), rub = (n, v) => ({inst: 'ridgeRub', notes: bars(n, (i, at) => [[at + 6, root(i) + (root(i) < 27 ? 12 : 0), 4, v]])});          // (in, all through the second half of the bar; and out)
  const heart = (n, v, at = [0, 4, 8]) => ({inst: 'ridgeHeart', notes: bars(n, (i, b) => at.flatMap((q, k) => [[b + q, 31, 1, v * (k ? 0.85 : 1)], [b + q + 1, 28, 1, v * 0.55]]))});
  const boulders = (n, v) => ({inst: 'ridgeBoulder', notes: bars(n, (i, at) => [[at, root(i), 3, v]])}), scree = (n, v) => ({inst: 'ridgeScree', notes: bars(n, (i, at) => i % 4 === 3 ? [[at + 9, 60, 3, v]] : [])});
  // the walk under the tune: root, fifth, octave, two beats each, rocking
  const rock = (n, v, up = 12) => ({inst: 'ridgeSlab', notes: bars(n, (i, at) => { const r = root(i) + up; return [[at, r, 2, v], [at + 2, r + 7, 2, v * 0.6], [at + 4, r + 12, 2, v * 0.75], [at + 6, r + 7, 2, v * 0.6], [at + 8, r + 12, 2, v * 0.75], [at + 10, r + 7, 2, v * 0.6]]; })});
  const pebbles = (n, L, R, v) => [{inst: 'ridgePebL', notes: bars(n, (i, at) => L.map((b, k) => [at + b, 50 + (b * 5 + i) % 5, 0.3, v * (k % 2 ? 0.6 : 1)]))}, {inst: 'ridgePebR', notes: bars(n, (i, at) => R.map((b, k) => [at + b, 54 + (b * 3 + i) % 5, 0.3, v * (k % 2 ? 0.55 : 0.9)]))}];
  // how loud each part is, all of it together: the top's the most there is in the level, and no louder than the most there is in any other
  const LOUD = {climb: 0.8, shoulder: 0.62, sigh: 0.7, top: 0.45, down: 0.78, out: 0.6}, ridgeLoud = parts => { for(const k in LOUD) for(const t of parts[k].tracks) t.notes = t.notes.map(n => [n[0], n[1], n[2], (n[3] ?? 0.9) * LOUD[k], ...n.slice(4)]); return parts; };
  const HOOK = [[0, 53, 4, 1], [4, 60, 6, 0.95], [10, 62, 2, 0.8], [12, 60, 10, 0.95]];
  MUSIC.piece('ridge', {bpm: 12 * 3600 / 230, beats: 12, key: 65, mode: 'lydian', start: 'foot', whole: true, breath: true, sections: ridgeLoud({          // (whole: it only ever changes on a bar line. breath: the level moves in time with it. game/sound.js)
    // the bank, where the lake left them: wind, and the planet's theme a long way down, with gaps in it
    bank: {bars: 8, tracks: [wind(8, 0.5), {inst: 'cello', notes: planet(-2, 6, 0.5, 0.95)}, {inst: 'ridgeChime', notes: [[42, 57, 4, 0.7], [90, 60, 4, 0.6]]}]},
    // the weed's after him (quick: it can't wait for a bar line). Low, and close, and never still: a figure that keeps turning back on itself, and the planet's own theme over it, gone minor
    weed: {bars: 8, bpm: 216, beats: 6, quick: true, tracks: [
      {inst: 'racing', notes: Array.from({length: 48}, (_, i) => [i, [38, 38, 34, 36][(i / 12) | 0] + [0, 7, 3, 7, 2, 7][i % 6], 0.9, i % 3 ? 0.55 : 0.95])},
      {inst: 'bass', notes: Array.from({length: 8}, (_, b) => { const r = [38, 38, 34, 36][b >> 1]; return [[b * 6, r, 2.6, 0.8], [b * 6 + 3, r, 2.4, 0.6]]; }).flat()},
      {inst: 'timpani', notes: Array.from({length: 8}, (_, b) => [[b * 6, 38, 1, 0.75], [b * 6 + 1, 38, 1, 0.4], [b * 6 + 3, 38, 1, 0.55], ...(b % 2 ? [[b * 6 + 5, 45, 1, 0.5]] : [])]).flat()},
      {inst: 'cello', notes: [0, 24].flatMap(at => vel(MUSIC.theme('planet', {key: 50, mode: 'minor', at}), 0.9))}, {inst: 'ridgeScree', notes: [[21, 60, 3, 0.4], [45, 60, 3, 0.5]]}]},
    // a hill, with something under it: the heart, a long way down; and the first four notes, twice, as if it's trying to remember the rest
    foot: {bars: 8, tracks: [wind(8, 0.55), heart(8, 0.62), rub(8, 0.4), {inst: 'ridgeTune', notes: [...vel(HOOK, 0.75), ...vel(HOOK, 0.85).map(n => [n[0] + 48, ...n.slice(1)])]}, {inst: 'ridgeCave', notes: vel(HOOK, 0.55).map(n => [n[0] + 72, n[1] - 12, n[2], n[3]])}, scree(8, 0.25)]},
    // up it: the whole tune, struck, over the heart and a rocking bass
    climb: {bars: 8, tracks: [wind(8, 0.25), heart(8, 0.85), boulders(8, 0.45), rub(8, 0.3), rock(8, 0.5), {inst: 'ridgeTune', notes: tune(0, 0.95)}, {inst: 'ridgeCave', notes: tune(-1, 0.4)}, ...pebbles(8, [2, 6, 10], [3, 7, 11], 0.35), scree(8, 0.3)]},
    // the shoulder: the mountain's singing it now, with the slabs a third under, and it's heavier on its feet
    shoulder: {bars: 8, tracks: [wind(8, 0.3), heart(8, 1), boulders(8, 0.65), rub(8, 0.4), rock(8, 0.6), {inst: 'ridgeCave', notes: tune(0, 0.85)}, {inst: 'ridgeTune', notes: tune(0, 0.95)}, {inst: 'ridgeTune', pan: -0.4, notes: tune(-1, 0.55)}, ...pebbles(8, [0, 2, 3, 6, 8, 10], [1, 4, 7, 11], 0.4), scree(8, 0.4)]},
    // it holds its breath. The heart gets quicker, and the four notes climb, over and over, and don't get home
    sigh: {bars: 4, tracks: [wind(4, 0.4), {inst: 'ridgeRub', notes: [[0, 24, 44, 0.7], [12, 31, 32, 0.6], [24, 36, 20, 0.6]]}, {inst: 'ridgeHeart', notes: [0, 4, 8, 12, 16, 20, 24, 27, 30, 33, 36, 38, 40, 42, 44, 46].flatMap((b, i) => [[b, 31, 1, 0.7 + i * 0.02], [b + (b < 24 ? 1 : b < 36 ? 1 : 0.67), 28, 1, 0.4 + i * 0.015]])},
      {inst: 'ridgeTune', notes: [0, 12, 24, 36].flatMap((at, i) => { const [a, b, c] = [[48, 55, 57], [50, 57, 60], [53, 60, 62], [55, 62, 64]][i]; return [[at, a, 2, 0.7 + i * 0.08], [at + 2, b, 4, 0.75 + i * 0.08], [at + 6, c, 2, 0.7 + i * 0.08], [at + 8, b, 4, 0.75 + i * 0.08]]; })}, {inst: 'ridgeCave', notes: [[0, 48, 12, 0.5], [12, 50, 12, 0.6], [24, 53, 12, 0.7], [36, 55, 11, 0.85]]}, {inst: 'ridgeSlab', notes: Array.from({length: 24}, (_, i) => [i * 2, [36, 43, 48][i % 3], 2, 0.35 + i * 0.016])}]},
    // the top: all there is to see. The tune, whole, sung wide open in two octaves; the planet's theme answers from far off
    top: {bars: 8, tracks: [wind(8, 0.55), heart(8, 0.8), boulders(8, 0.7), rock(8, 0.5), {inst: 'ridgeCave', notes: tune(0, 1.1)}, {inst: 'ridgeCave', pan: -0.4, notes: tune(-1, 0.9)}, {inst: 'ridgeCave', pan: 0.45, notes: tune(0, 0.45, {shift: -2}).map(n => n[1] % 12 === 11 ? [n[0], n[1] + 1, n[2], n[3]] : n)}, {inst: 'ridgeTune', notes: tune(0, 0.9)}, {inst: 'ridgeChime', notes: [...planet(-1, 36, 1, 0.6), ...planet(-1, 80, 1, 0.55)]}]},
    // down: the same tune at twice the pace, over and over, and all of it rolling
    down: {bars: 8, tracks: [heart(8, 1), boulders(8, 0.8), {inst: 'ridgeTune', notes: [...tune(0, 1, {speed: 2}), ...tune(0, 1, {speed: 2, at: 48})]}, {inst: 'ridgeCave', notes: tune(-1, 0.6, {speed: 2, at: 48})}, {inst: 'ridgeSlab', notes: bars(8, (i, at) => { const r = [29, 26, 29, 24][i % 4] + 12; return Array.from({length: 12}, (_, k) => [at + k, r + [0, 12, 7][k % 3], 1, k % 3 ? 0.5 : 0.8]); })}, ...pebbles(8, [0, 2, 4, 6, 8, 10], [1, 3, 5, 7, 9, 11], 0.55), {inst: 'ridgeScree', notes: bars(8, (i, at) => i % 2 ? [[at + 6, 60, 3, 0.45]] : [])}]},
    // and it breathes out: once more, slowly, and home; and the heart goes on
    out: {bars: 8, tracks: [wind(8, 0.55), heart(8, 0.6), rub(8, 0.3), {inst: 'ridgeCave', notes: tune(0, 0.6)}, {inst: 'ridgeCave', pan: -0.4, notes: tune(-1, 0.55)}, {inst: 'ridgeTune', notes: vel(HOOK, 0.6).map(n => [n[0] + 72, n[1] - 12, n[2], n[3]])}]},
  })});
}
