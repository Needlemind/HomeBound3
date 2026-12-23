// ONLY WHEN IT'S NEEDED: it's slow, and music that hasn't changed doesn't need it. New or changed music: that piece. A shared instrument: the pieces
// that use it. The music engine: everything, once. Anything else: don't run it.
// The music test: loads the game in headless Chromium and checks the music engine (engine/music.js) and the score
// (game/score.js). Offline, it plays the Playground piece through every section with stingers, and checks: every
// recorded instrument loads; changes of section land on bar lines; stingers start on a beat, in the key of what's
// playing; a leitmotif comes out right in any key; nothing clips or clicks; it's wide in stereo; the drums play where
// they're written to, on the beat; the piece builds. The synth-led version: every synth sounds, cleanly, and its
// underground is near-silence. In the game, it walks
// him through the Playground and checks the music follows: the section for each stretch, a stinger for hiding.
// Writes tests/out/music.wav (the offline render) to listen to.
//   node tests/music.js       Passing: every line PASS, last line [] (no page errors).
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const PAGE = 'file://' + path.resolve(__dirname, '..', 'index.html');
const OUT = path.join(__dirname, 'out'); fs.mkdirSync(OUT, { recursive: true });
const check = (name, ok, info) => console.log(JSON.stringify({ [name]: ok ? 'PASS' : 'FAIL', ...info }));

(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage();
  const errs = []; p.on('pageerror', e => errs.push(String(e.message)));
  await p.addInitScript(() => { window.requestAnimationFrame = () => 0; });
  await p.goto(PAGE); await p.waitForTimeout(300);

  // ── the samples ──
  const S = await p.evaluate(async () => {
    const names = [...new Set(Object.values(MUSIC.instruments).filter(I => I.sample).map(I => I.sample))], r = {};
    for (const n of names){ const notes = await MUSIC.loadSample(n);
      r[n] = { notes: notes.length, loopsOk: notes.every(q => q.ls == null || (q.ls < q.le && q.le <= q.buf.duration)) }; }
    return r;
  });
  check('samples', Object.values(S).every(s => s.notes > 0 && s.loopsOk), S);

  // ── leitmotifs in any key: Barnes's theme in D major, and in A minor ──
  const T = await p.evaluate(() => ({ D: MUSIC.theme('barnes', { key: 62 }).map(n => n[1]), Am: MUSIC.theme('barnes', { key: 57, mode: 'minor' }).map(n => n[1]) }));
  check('motifs', T.D.join() === '69,71,74,76,74,73,71,69' && T.Am.join() === '64,65,69,71,69,67,65,64', T);

  // ── the piece, offline: every section, a stinger in each ──
  const R = await p.evaluate(async () => {
    MUSIC.state.log = []; const B = 7 * 60 / 216, SEC = 66;
    const buf = await MUSIC.render(SEC, [[0, () => MUSIC.play('playground', { at: 'now' })],
      [B * 12 + 0.3, () => MUSIC.section('under')], [B * 14.5, () => MUSIC.sting('hush')],
      [B * 17 + 0.5, () => MUSIC.section('water')], [B * 19.2, () => MUSIC.sting('ripple')],
      [B * 22 + 0.1, () => MUSIC.section('view')], [B * 24.3, () => MUSIC.sting('moon')],
      [B * 30.6, () => { MUSIC.sting('win'); MUSIC.sting('winHorn'); }]]);
    const L = buf.getChannelData(0), Rr = buf.getChannelData(1), sr = buf.sampleRate, log = MUSIC.state.log;
    MUSIC.state.log = null;
    // loudness a second at a time; clicks: a sample far off the line its neighbours make
    let pk = 0, clicks = 0; const rms = [];
    for (let s = 0; s < SEC; s++){ let a = 0; for (let i = s * sr; i < (s + 1) * sr && i < L.length; i++){ a += L[i] * L[i] + Rr[i] * Rr[i]; pk = Math.max(pk, Math.abs(L[i]), Math.abs(Rr[i])); } rms.push(10 * Math.log10(a / (2 * sr) + 1e-12)); }
    for (const d of [L, Rr]){ let loc = 0; const w = 441, dd = i => Math.abs(d[i + 1] - 2 * d[i] + d[i - 1]);
      for (let i = 1; i <= w; i++) loc += dd(i);
      for (let i = w + 1; i < d.length - w - 1; i++){ loc += dd(i + w) - dd(i - w); if (dd(i) > 25 * (loc / (2 * w + 1) + 1e-4)) clicks++; } }
    // stereo width, a section at a time: the side (L-R) against the middle (L+R), in dB
    const width = {}; for (const [k, a, b2] of [['dawn', 1, 7], ['walk', 8, 25], ['under', 26, 35], ['water', 36, 44], ['view', 45, 60]]){
      let m = 0, sd = 0; for (let i = a * sr; i < b2 * sr; i++){ const x = (L[i] + Rr[i]) / 2, y = (L[i] - Rr[i]) / 2; m += x * x; sd += y * y; }
      width[k] = +(10 * Math.log10(sd / m)).toFixed(1); }
    // a WAV, to listen to
    const n = L.length, ab = new ArrayBuffer(44 + n * 4), dv = new DataView(ab), W = (o, s) => { for (let i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); };
    W(0, 'RIFF'); dv.setUint32(4, 36 + n * 4, true); W(8, 'WAVE'); W(12, 'fmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 2, true);
    dv.setUint32(24, sr, true); dv.setUint32(28, sr * 4, true); dv.setUint16(32, 4, true); dv.setUint16(34, 16, true); W(36, 'data'); dv.setUint32(40, n * 4, true);
    for (let i = 0; i < n; i++){ dv.setInt16(44 + i * 4, Math.max(-1, Math.min(1, L[i])) * 32767, true); dv.setInt16(46 + i * 4, Math.max(-1, Math.min(1, Rr[i])) * 32767, true); }
    const u = new Uint8Array(ab); let str = ''; for (let i = 0; i < u.length; i += 32768) str += String.fromCharCode.apply(null, u.subarray(i, i + 32768));
    const P = MUSIC.pieces.playground, sc = (k, mode) => MUSIC.MODES[mode].map(x => (k + x) % 12);
    const notes = log.filter(e => e.m != null && !e.sting), start = notes.find(e => e.inst === 'pad').t;   // (the pad starts on the beat; the guitars, played by hand, a touch after it)
    const stings = log.filter(e => e.sting).map(e => { const at = notes.filter(q => q.t <= e.beatT + 1e-6).pop(), S = P.sections[at.sec];
      return { sting: e.sting, m: e.m, sec: at.sec, inKey: sc(S.key ?? P.key, S.mode || P.mode).includes(e.m % 12), onBeat: Math.abs(((e.beatT - start) / (60 / P.bpm)) % 1) < 1e-3 || Math.abs(((e.beatT - start) / (60 / P.bpm)) % 1 - 1) < 1e-3 }; });
    const drums = log.filter(e => e.inst === 'perc' || e.inst === 'kit'), eighth = 60 / P.bpm / 2, bySec = {};   // (a sixteenth: rolls are in them)
    for (const e of drums) bySec[e.sec] = (bySec[e.sec] || 0) + 1;
    const offGrid = drums.filter(e => e.m !== 52 && Math.abs(((e.t - start) / eighth) - Math.round((e.t - start) / eighth)) > 1e-3).length;
    return { wav: btoa(str), pk, clicks, width, drums: { bySection: bySec, offGrid }, rms: rms.map(x => +x.toFixed(1)), start, bar: B,
      changes: log.filter(e => e.change).map(e => ({ sec: e.sec, bars: +((e.t - start) / B).toFixed(4) })), stings };
  });
  fs.writeFileSync(path.join(OUT, 'music.wav'), Buffer.from(R.wav, 'base64'));
  check('transitionsOnBars', R.changes.length === 3 && R.changes.every(c => Math.abs(c.bars - Math.round(c.bars)) < 1e-3), { changes: R.changes });
  check('stingersInKeyOnBeat', R.stings.length > 0 && R.stings.every(s => s.inKey && s.onBeat),
    { stingers: [...new Set(R.stings.map(s => s.sting + ' in ' + s.sec))], wrong: R.stings.filter(s => !s.inKey || !s.onBeat) });
  const avg = (a, b) => R.rms.slice(a, b).reduce((x, y) => x + y, 0) / (b - a);
  const dawn = avg(1, 7), view = avg(46, 58);
  check('noClipsOrClicks', R.pk < 1 && R.clicks === 0, { peak: +R.pk.toFixed(3), clicks: R.clicks });
  check('stereo', Object.values(R.width).every(w => w > -14), { sideVsMiddleDb: R.width });   // (parts in pairs, left and right)
  check('drums', R.drums.bySection.walk > 0 && R.drums.bySection.view > 0 && !R.drums.bySection.under && !R.drums.bySection.water && R.drums.offGrid === 0
    && S.perc && S.perc.notes >= 30, R.drums);   // (a pulse walking, the full kit at the view, none underground; every hit on a sixteenth)
  check('builds', view > dawn + 6, { dawnDb: +dawn.toFixed(1), viewDb: +view.toFixed(1) });

  // ── the synth-led version: every synth sounding, clean, and the range from near-silence to full ──
  const Y = await p.evaluate(async () => {
    const B = 7 * 60 / 216, SEC = 62; MUSIC.state.log = [];
    const buf = await MUSIC.render(SEC, [[0, () => MUSIC.play('playgroundSynth', { at: 'now' })],
      [B * 12 + 0.3, () => MUSIC.section('under')], [B * 14.5, () => MUSIC.sting('hush')],
      [B * 17 + 0.5, () => MUSIC.section('water')], [B * 22 + 0.1, () => MUSIC.section('view')]]);
    const log = MUSIC.state.log; MUSIC.state.log = null;
    const L = buf.getChannelData(0), R = buf.getChannelData(1), sr = buf.sampleRate; let pk = 0, clicks = 0;
    for (let i = 0; i < L.length; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i]));
    for (const d of [L, R]){ let loc = 0; const w = 441, dd = i => Math.abs(d[i + 1] - 2 * d[i] + d[i - 1]);
      for (let i = 1; i <= w; i++) loc += dd(i);
      for (let i = w + 1; i < d.length - w - 1; i++){ loc += dd(i + w) - dd(i - w); if (dd(i) > 25 * (loc / (2 * w + 1) + 1e-4)) clicks++; } }
    const db = (a, b) => { let e = 0; for (let i = a * sr; i < b * sr; i++) e += L[i] * L[i] + R[i] * R[i]; return 10 * Math.log10(e / ((b - a) * sr * 2) + 1e-12); };
    const synths = {}; for (const e of log) if (e.inst){ const I = MUSIC.instruments[e.inst]; if (I.synth) synths[I.synth] = (synths[I.synth] || 0) + 1; }
    return { pk, clicks, underDb: +db(30, 35).toFixed(1), viewDb: +db(47, 58).toFixed(1), synths };
  });
  check('synthVersion', Y.pk < 1 && Y.clicks === 0 && ['poly', 'fm', 'organ', 'mono', 'drone', 'lead', 'beat'].every(k => Y.synths[k] > 0)
    && Y.viewDb - Y.underDb > 20, Y);   // (every synth plays; underground is near-silence, 20dB and more under the view)

  // ── in the game: the music follows him through the Playground ──
  const G = await p.evaluate(async () => {
    localStorage.clear(); SND.start(); beginLevel(0);
    await new Promise(r => setTimeout(r, 300));          // (the audio clock running)
    const run = (keys, n) => { for (let t = 0; t < n; t++){ for (const k in K) K[k] = false; for (const k of keys) K[k] = true; update(); } };
    const want = () => { const M = MUSIC.state; return M.pending && M.pending.section || M.sec; };
    const at = (x, y) => { P.x = x; P.y = y; P.vx = P.vy = 0; run([], 5); return want(); };
    const out = { song: MUSIC.state.piece && MUSIC.state.piece.name, running: MUSIC.context.state };
    const O = typeof PG_O === 'undefined' ? 0 : PG_O;   // (the run, past the Lookbook)
    out.lookbook = at(40, 270); out.ground = at(O + 40, 270); out.crawl = at(O + 500, 280); out.hollow = at(O + 722, 270);
    const before = MUSIC.state.stings.length; run(['ArrowDown'], 10); out.hushQueued = MUSIC.state.stings.some(s => s.name === 'hush') || MUSIC.state.stings.length > before;
    run([], 5); out.pool = at(O + 900, 300); out.view = at(O + 1300, 270); out.back = at(O + 100, 270);
    document.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyV' })); document.dispatchEvent(new KeyboardEvent('keyup', { code: 'KeyV' }));
    out.switchedTo = SND.want; out.switchWaits = MUSIC.state.pending && MUSIC.state.pending.piece && MUSIC.state.pending.piece.name;
    return out;
  });
  check('followsHim', G.song === 'playground' && G.lookbook !== 'under' && G.ground !== 'under' && G.crawl === 'under' && G.hollow === 'under' && G.hushQueued
    && G.pool === 'water' && G.view === 'view' && (G.back === 'walk' || G.back === 'dawn')
    && G.switchedTo === 'playgroundSynth' && G.switchWaits === 'playgroundSynth', G);   // (V: the synth version, from the next bar)

  // ── Immortal's pull, the psychedelic episode: its five movements in order, each at its own tempo, clean, the turn
  // pulled out of true and the collapse falling to near-silence; and the Playground's keys for it ──
  const I = await p.evaluate(async () => {
    const SEC = 100; MUSIC.state.log = [];
    const buf = await MUSIC.render(SEC, [[0, () => MUSIC.play('immortal', { at: 'now' })]]);
    const log = MUSIC.state.log.filter(e => e.inst && e.piece === 'immortal'); MUSIC.state.log = null;   // (not the Playground's, playing live)
    const L = buf.getChannelData(0), R = buf.getChannelData(1), sr = buf.sampleRate; let pk = 0, clicks = 0;
    for (let i = 0; i < L.length; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i]));
    for (const d of [L, R]){ let loc = 0; const w = 441, dd = i => Math.abs(d[i + 1] - 2 * d[i] + d[i - 1]);
      for (let i = 1; i <= w; i++) loc += dd(i);
      for (let i = w + 1; i < d.length - w - 1; i++){ loc += dd(i + w) - dd(i - w); if (dd(i) > 25 * (loc / (2 * w + 1) + 1e-4)) clicks++; } }
    const db = (a, b) => { let e = 0; for (let i = Math.round(a * sr); i < b * sr; i++) e += L[i] * L[i] + R[i] * R[i]; return +(10 * Math.log10(e / ((b - a) * sr * 2) + 1e-12)).toFixed(1); };
    const first = {}, beatLen = {};
    for (const e of log){ if (first[e.sec] == null) first[e.sec] = e.t;
      const k = e.sec; (beatLen[k] = beatLen[k] || []).push(e); }
    for (const k in beatLen){ const es = beatLen[k], b0 = es[0], b1 = es.find(e => e.beat > b0.beat + 1);   // (seconds a beat)
      beatLen[k] = b1 ? +((b1.t - b0.t) / (b1.beat - b0.beat)).toFixed(3) : null; }
    const order = Object.keys(first).sort((a, b) => first[a] - first[b]);
    return { pk, clicks, order, first, beatLen, reversed: log.filter(e => MUSIC.instruments[e.inst].reverse).length,
      rushDb: db(40, 60), afterDb: db(90, 100), endOfCollapseDb: db(first.after - 1, first.after) };
  });
  check('immortalMovements', I.order.join() === 'lure,rush,turn,collapse,after' && Math.abs(I.beatLen.lure - 60 / 72) < 0.01
    && Math.abs(I.beatLen.rush - 60 / 132) < 0.01 && Math.abs(I.beatLen.after - 1) < 0.01 && I.reversed > 0, I);
  check('immortalClean', I.pk < 1 && I.clicks === 0 && I.rushDb - I.afterDb > 20 && I.endOfCollapseDb < -28,
    { peak: +I.pk.toFixed(3), clicks: I.clicks, rushDb: I.rushDb, afterDb: I.afterDb, endOfCollapseDb: I.endOfCollapseDb });   // (the tape stops; then almost nothing)
  const K2 = await p.evaluate(async () => {
    const key = code => { document.dispatchEvent(new KeyboardEvent('keydown', { code })); document.dispatchEvent(new KeyboardEvent('keyup', { code })); };
    const out = {}; key('KeyI'); out.want = SND.want; out.waits = MUSIC.state.pending && MUSIC.state.pending.piece && MUSIC.state.pending.piece.name;
    for (let i = 0; i < 60 && !(MUSIC.state.piece && MUSIC.state.piece.name === 'immortal'); i++) await new Promise(r => setTimeout(r, 100));
    await new Promise(r => setTimeout(r, 1500));   // (in, and its opening drift settled)
    key('BracketRight'); key('BracketRight'); await new Promise(r => setTimeout(r, 1800)); out.drift = +MUSIC.driftLevel.toFixed(2);
    key('BracketLeft'); await new Promise(r => setTimeout(r, 1800)); out.driftDown = +MUSIC.driftLevel.toFixed(2);
    key('KeyI'); out.back = SND.want; return out;
  });
  check('immortalKeys', K2.want === 'immortal' && K2.waits === 'immortal' && Math.abs(K2.drift - 0.5) < 0.05 && Math.abs(K2.driftDown - 0.25) < 0.05
    && K2.back === 'playgroundSynth', K2);   // (I: in and out; ] and [: the drift up and down)

  // ── the planet, act 1: its cycles land together once (the thought), the loudest moment; clean; left alone by the zones ──
  const Pl = await p.evaluate(async () => {
    MUSIC.state.log = []; const buf = await MUSIC.render(47, [[0, () => MUSIC.play('planet', { at: 'now' })]]);
    const log = MUSIC.state.log.filter(e => e.inst && e.piece === 'planet'); MUSIC.state.log = null;
    const L = buf.getChannelData(0), R = buf.getChannelData(1), sr = buf.sampleRate; let pk = 0, clicks = 0;
    for (let i = 0; i < L.length; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i]));
    for (const d of [L, R]){ let loc = 0; const w = 441, dd = i => Math.abs(d[i + 1] - 2 * d[i] + d[i - 1]);
      for (let i = 1; i <= w; i++) loc += dd(i);
      for (let i = w + 1; i < d.length - w - 1; i++){ loc += dd(i + w) - dd(i - w); if (dd(i) > 25 * (loc / (2 * w + 1) + 1e-4)) clicks++; } }
    const db = (a, b) => { let e = 0; for (let i = Math.round(a * sr); i < b * sr; i++) e += L[i] * L[i] + R[i] * R[i]; return +(10 * Math.log10(e / ((b - a) * sr * 2) + 1e-12)).toFixed(1); };
    const cyc = ['harpL', 'iceStruck', 'glockC', 'bellsFar'], at = {};
    for (const e of log) if (cyc.includes(e.inst)) (at[e.t] = at[e.t] || new Set()).add(e.inst);
    const together = Object.keys(at).filter(t => at[t].size === cyc.length).map(Number), sp = 60 / 168;
    return { pk, clicks, together: together.map(t => +((t - log[0].t) / sp).toFixed(2)), noB: log.every(e => !MUSIC.instruments[e.inst].sample && !['ice', 'drop'].includes(MUSIC.instruments[e.inst].synth) ? true : Math.round(e.m) % 12 !== 11), beforeDb: db(10, 19), thoughtDb: db(21.4, 26.4), afterDb: db(30, 39) };
  });
  check('planetThinks', Pl.noB && Pl.together.length === 1 && Math.abs(Pl.together[0] - 60) < 0.01 && Pl.thoughtDb > Pl.beforeDb + 3 && Pl.thoughtDb > Pl.afterDb + 3
    && Pl.pk < 1 && Pl.clicks === 0, Pl);   // (once, at its eighth 60; the peak of it; and no B: Immortal's note, unknown in act 1)
  const K3 = await p.evaluate(async () => {
    const key = code => { document.dispatchEvent(new KeyboardEvent('keydown', { code })); document.dispatchEvent(new KeyboardEvent('keyup', { code })); };
    const run = n => { for (let t = 0; t < n; t++){ for (const k in K) K[k] = false; update(); } };
    key('KeyL'); const out = { want: SND.want };
    for (let i = 0; i < 60 && !(MUSIC.state.piece && MUSIC.state.piece.name === 'planet'); i++) await new Promise(r => setTimeout(r, 100));
    P.x = (typeof PG_O === 'undefined' ? 0 : PG_O) + 900; P.y = 300; run(10); out.sec = MUSIC.state.sec; out.pending = MUSIC.state.pending && MUSIC.state.pending.section;   // (in the pool's zone)
    key('KeyL'); out.back = SND.want; return out;
  });
  check('planetKey', K3.want === 'planet' && K3.sec === 'act1' && !K3.pending && K3.back === 'playgroundSynth', K3);   // (L: in and out; the zones leave it be)

  // ── the darkness (act 1's last level): clouds over, the thought missed (one cycle a beat late), the themes argue,
  // then only wind; no B (Immortal isn't known yet) ──
  const Dk = await p.evaluate(async () => {
    MUSIC.state.log = []; const buf = await MUSIC.render(76, [[0, () => MUSIC.play('darkness', { at: 'now' })]]);
    const log = MUSIC.state.log.filter(e => e.inst && e.piece === 'darkness'); MUSIC.state.log = null;
    const L = buf.getChannelData(0), R = buf.getChannelData(1); let pk = 0; for (let i = 0; i < L.length; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i]));
    const order = [...new Set(log.map(e => e.sec))], at56 = log.filter(e => e.sec === 'dusk' && e.beat === 56).map(e => e.inst);
    return { pk, order, noB: log.every(e => MUSIC.instruments[e.inst].synth === 'wind' || Math.round(e.m) % 12 !== 11),
      missed: ['harpL', 'glockC', 'bellsFar'].every(i => at56.includes(i)) && !at56.includes('iceStruck') && log.some(e => e.sec === 'dusk' && e.beat === 57 && e.inst === 'iceStruck'),
      themes: ['cello', 'flute', 'piano'].every(i => log.some(e => e.sec === 'quarrel' && e.inst === i)),
      aloneOnlyWind: log.filter(e => e.sec === 'alone').every(e => MUSIC.instruments[e.inst].synth === 'wind') };
  });
  check('darkness', Dk.order.join() === 'dusk,quarrel,gone,alone' && Dk.noB && Dk.missed && Dk.themes && Dk.aloneOnlyWind && Dk.pk < 1, Dk);

  // ── the title introduces them: Barnes's theme whole on the piano (left) first, then Moon's on the flute (right) ──
  const Ti = await p.evaluate(() => {
    const T = MUSIC.pieces.title.sections.open.tracks, first = i => Math.min(...T.filter(t => t.inst === i).flatMap(t => t.notes.map(n => n[0])));
    const pianoT = T.find(t => t.inst === 'piano'), fluteT = T.find(t => t.inst === 'flute');
    return { pianoFirst: first('piano'), fluteFirst: first('flute'), barnesWhole: pianoT.notes.length === MUSIC.theme('barnes').length,
      moonWhole: fluteT.notes.length === MUSIC.theme('moon').length, pianoPan: pianoT.pan, flutePan: fluteT.pan, horn: T.some(t => t.inst === 'horn') };
  });
  check('titleIntroduces', Ti.pianoFirst < Ti.fluteFirst && Ti.barnesWhole && Ti.moonWhole && Ti.pianoPan < 0 && Ti.flutePan > 0 && !Ti.horn, Ti);

  console.log(JSON.stringify(errs));
  await b.close();
})();
