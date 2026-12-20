// The frame loop against real displays: feeds loop() the timestamps a display would give (60 Hz, a little off 60,
// with jitter, 120, 144, 30) and counts what a player would see. A display's refresh that brings no update
// repeats the last picture (a stutter); one that brings two skips a step (a jump); a draw with no update since the
// last is wasted work. Smooth on a 60 Hz-ish display: every refresh one update.
//   node tests/loop.js        Passing: every line PASS.
const path = require('path');
const { chromium } = require('playwright');
const PAGE = 'file://' + path.resolve(__dirname, '..', 'index.html');
const DISPLAYS = [
  { name: '60 Hz', hz: 60 }, { name: '59.94 Hz', hz: 59.94 }, { name: '60.05 Hz', hz: 60.05 },
  { name: '60 Hz, jitter 0.5ms', hz: 60, jitter: 0.5 }, { name: '60 Hz, jitter 1.5ms', hz: 60, jitter: 1.5 },
  { name: '120 Hz', hz: 120 }, { name: '144 Hz', hz: 144 }, { name: '75 Hz', hz: 75 }, { name: '50 Hz', hz: 50 }, { name: '30 Hz', hz: 30 },
];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.addInitScript(() => { window.requestAnimationFrame = () => 0; });
  await p.goto(PAGE); await p.waitForTimeout(300);
  const res = await p.evaluate(DISPLAYS => {
    beginLevel(0);
    const realU = window.update, realD = window.draw; let u = 0, d = 0;
    return DISPLAYS.map(D => {
      update = () => { u++; }; draw = () => { d++; };
      prevT = 0; acc = 0; if (typeof drewAt !== "undefined"){ drewAt = -1; steps = 0; }
      let s = 99; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
      const N = Math.round(D.hz * 60), per = 1000 / D.hz;            // a minute of refreshes
      let zero = 0, two = 0, wasted = 0, total = 0, t = 1000;
      loop(t);
      for (let i = 0; i < N; i++) {
        t = 1000 + (i + 1) * per + (D.jitter ? (rnd() * 2 - 1) * D.jitter : 0);
        const u0 = u, d0 = d; loop(t); const du = u - u0, dd = d - d0;
        total += du; if (du === 0) zero++; if (du >= 2) two++; if (dd && !du) wasted++;
      }
      update = realU; draw = realD;
      return { display: D.name, refreshes: N, updates: total, noUpdate: zero, doubleUpdate: two, wastedDraws: wasted };
    });
  }, DISPLAYS);
  for (const r of res) {
    // the 60 Hz family: one update every refresh. Every display: game time keeps to real time (a minute of play is
    // 3600 updates, within a few), except the 60 Hz family's own pace (59.94 plays its 3596)
    const sixty = /^60|^59/.test(r.display), ok = sixty ? r.noUpdate + r.doubleUpdate <= 2 : Math.abs(r.updates - 3600) <= 3;
    console.log(JSON.stringify({ [r.display]: ok ? 'PASS' : 'FAIL', ...r }));
  }
  await b.close();
})();
