// The report: how HOMEBOUND 3 is going, in numbers. Time spent (from TIMELOG.md, checked against the commit times),
// the history, the story (decisions, words), the game (levels), lines of code, bugs. MEASURING.md says what each
// number means and where it comes from.
//   node tools/stats.js            prints markdown
//   node tools/stats.js > report.md
// From HOMEBOUND 2's tools/stats.js. Reads TIMELOG.md, BUGS.md, CHANGELOG.md, the .md files, engine/, game/, tests/,
// tools/ and the git history; the game's page only if Playwright is here (optional).
'use strict';
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const sh = c => execSync(c, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20 });
const read = f => fs.existsSync(path.join(ROOT, f)) ? fs.readFileSync(path.join(ROOT, f), 'utf8') : '';
const n = x => x.toLocaleString('en-GB');
const hm = m => `${Math.floor(m / 60)}h ${String(Math.round(m % 60)).padStart(2, '0')}m`;

// A markdown table under a "## heading": its rows, cells trimmed (the header and the |---| line left out).
function table(md, heading) {
  const i = md.indexOf('## ' + heading);
  if (i < 0) return [];
  const rest = md.slice(i).split('\n').slice(1), j = rest.findIndex(l => l.startsWith('## '));
  return (j < 0 ? rest : rest.slice(0, j)).filter(l => l.startsWith('|')).slice(2)
    .map(l => l.split('|').slice(1, -1).map(c => c.trim())).filter(r => r.length >= 4);
}
const sum = (rows, key, val) => rows.reduce((m, r) => { const k = key(r); m[k] = (m[k] || 0) + val(r); return m; }, {});

// ── Time: the log (TIMELOG.md), and the commits as a cross-check ──
// TIMELOG.md's rows: Date | Session | Worked (UTC) | Minutes | Area | What.
const tl = table(read('TIMELOG.md'), 'The log').map(r => ({ date: r[0], sess: r[1], mins: Number(r[3]) || 0, area: (r[4] || '?').toLowerCase() }));
const tlTotal = tl.reduce((s, r) => s + r.mins, 0);
// The commits: grouped into sittings (a gap over GAP minutes starts a new one), each sitting's span plus LEAD minutes
// before its first commit. Rougher: it misses talk that commits nothing, and adds half an hour to every short sitting.
const GAP = 60, LEAD = 30;
const ts = [...new Set(sh('git log --all --format=%at').split('\n').filter(Boolean).map(Number))].sort((a, b) => a - b);
function gitHours(gap) {
  if (!ts.length) return { h: 0, n: 0 };
  let tot = 0, start = ts[0], prev = ts[0], k = 1;
  for (const t of ts.slice(1)) {
    if (t - prev > gap * 60) { tot += prev - start + LEAD * 60; start = t; k++; }
    prev = t;
  }
  return { h: (tot + prev - start + LEAD * 60) / 3600, n: k };
}
const day = t => new Date(t * 1000).toISOString().slice(0, 10);
const days = new Set(ts.map(day));

// ── History ──
const count = c => Number(sh(c).trim());
const hist = {
  all: count('git rev-list --count --all'),
  branches: sh('git branch -r').split('\n').filter(l => l.trim() && !/HEAD/.test(l)).length,
  sessions: new Set((sh('git log --all --format=%B').match(/Claude-Session: \S+/g) || [])).size,
};

// ── The story: decisions (CHANGELOG.md's rows, by whose), words written ──
const decisions = read('CHANGELOG.md').split('\n').filter(l => /^\| \d{4}-\d\d-\d\d \|/.test(l)).map(l => l.split('|').slice(1, -1).map(c => c.trim()));
const whose = v => /claude/i.test(v) && !/scott|owner/i.test(v) ? 'Claude' : /scott|owner/i.test(v) ? 'Scott' : v || '?';
const mdFiles = fs.readdirSync(ROOT).filter(f => f.endsWith('.md'));
const words = mdFiles.map(f => ({ f, n: read(f).split(/\s+/).filter(Boolean).length })).sort((a, b) => b.n - a.n);

// ── Lines of code: non-blank lines, per folder (samples/ is recorded sound, not code) ──
const CODE = /\.(js|py|gs)$/;
function lines(dir) {
  const d = path.join(ROOT, dir);
  if (!fs.existsSync(d)) return [];
  return fs.readdirSync(d).filter(f => CODE.test(f)).map(f => ({
    file: f, n: fs.readFileSync(path.join(d, f), 'utf8').split('\n').filter(l => l.trim()).length,
  })).sort((a, b) => b.n - a.n);
}
const parts = ['engine', 'game', 'tests', 'tools'].map(p => ({ p, files: lines(p) }));
parts.forEach(x => x.n = x.files.reduce((s, f) => s + f.n, 0));

// ── Bugs: BUGS.md's two tables (Date | Found by | Part | Level | What was wrong) ──
const bugsMd = read('BUGS.md');
const logged = table(bugsMd, 'The log'), recovered = table(bugsMd, 'Recovered from history');
const finder = v => { const x = v.toLowerCase();
  if (/test|reach|parity/.test(x)) return 'a test';
  if (/scott|owner/.test(x)) return 'Scott';
  if (/player/.test(x)) return 'a player';
  if (/claude/.test(x)) return 'Claude';
  return v || '?'; };
const fixed = r => r[0] !== 'open';
const fmt = o => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(', ') || 'none';

// ── The game, from its page (optional: needs Playwright) ──
function fromGame() {
  try { require.resolve('playwright'); } catch (e) { return null; }
  const src = `(async () => { const b = await require('playwright').chromium.launch(); const p = await b.newPage();
    await p.goto('file://' + ${JSON.stringify(path.join(ROOT, 'index.html'))}); await p.waitForTimeout(800);
    const r = await p.evaluate(() => ({
      levels: typeof LEVELS !== 'undefined' ? LEVELS.map(L => L.name) : null,
      version: typeof HB3_VERSION !== 'undefined' ? HB3_VERSION : null }));
    console.log(JSON.stringify(r)); await b.close(); })();`;
  const r = require('child_process').spawnSync(process.execPath, ['-e', src], { cwd: ROOT, encoding: 'utf8', timeout: 60000 });
  try { return JSON.parse(r.stdout.trim().split('\n').pop()); } catch (e) { return null; }
}
const G = fromGame();

// ── The report ──
const out = [];
out.push(`# HOMEBOUND 3: the report (${new Date().toISOString().slice(0, 10)})`, '');
out.push('## Time spent', '');
if (tl.length) {
  const own = tl.filter(r => /^scott$/i.test(r.sess)), ownM = own.reduce((t, r) => t + r.mins, 0), sess = tl.filter(r => !/^scott$/i.test(r.sess));
  out.push(`**${hm(tlTotal)}** of work logged in TIMELOG.md, over ${new Set(tl.map(r => r.date)).size} days: ` +
    `${hm(tlTotal - ownM)} measured in ${new Set(sess.map(r => r.sess)).size} sessions, and ${hm(ownM)} of Scott's own time outside them (his estimate).`, '');
  out.push('| Area | Time | Share |', '|---|---|---|');
  Object.entries(sum(tl, r => r.area, r => r.mins)).sort((a, b) => b[1] - a[1])
    .forEach(([a, m]) => out.push(`| ${a} | ${hm(m)} | ${Math.round(100 * m / tlTotal)}% |`));
  out.push('', '| Day | Time |', '|---|---|');
  Object.entries(sum(tl, r => r.date, r => r.mins)).sort().forEach(([d, m]) => out.push(`| ${d} | ${hm(m)} |`));
  out.push('');
} else out.push('Nothing in TIMELOG.md yet.', '');
const g = gitHours(GAP), lo = gitHours(45), hi = gitHours(90);
out.push(`Cross-check from the commit times alone: about ${Math.round(g.h)} hours (${Math.round(lo.h)} to ${Math.round(hi.h)} by how sittings are split), ` +
  `${ts.length} commits in ${g.n} sittings over ${days.size} days. Rougher than the log: it misses talk that committed nothing, and gives every short sitting half an hour.`, '');
out.push('## History', '', `- Commits: ${hist.all}, on ${hist.branches} branches`,
  `- Conversations that committed: ${hist.sessions}`, '');
out.push('## The story', '', `- Decisions recorded: ${decisions.length} (CHANGELOG.md): ${fmt(sum(decisions, r => whose(r[2] || ''), () => 1))}`,
  `- Words written in the .md files: ${n(words.reduce((s, w) => s + w.n, 0))} (${words.map(w => `${w.f} ${n(w.n)}`).join(' · ')})`, '');
if (G) {
  out.push('## The game', '');
  if (G.version) out.push(`- Version: ${G.version}`);
  if (G.levels) out.push(`- Levels: ${G.levels.length} (${G.levels.join(', ')})`);
  out.push('');
}
out.push('## Lines of code (non-blank)', '', '| Part | Files | Lines |', '|---|---|---|');
parts.forEach(x => out.push(`| ${x.p} | ${x.files.length} | ${n(x.n)} |`));
const code = parts[0].n + parts[1].n;
if (code) out.push('', `The engine is ${Math.round(100 * parts[0].n / code)}% of the game's code (tests and tools aside).`);
out.push('');
parts.forEach(x => { if (x.files.length) out.push(`- **${x.p}**: ${x.files.map(f => `${f.file} ${n(f.n)}`).join(' · ')}`); });
out.push('', '## Bugs', '');
out.push(`**${logged.filter(fixed).length}** fixed and logged as they happened, **${recovered.length}** recovered from history, ` +
  `**${logged.filter(r => !fixed(r)).length}** open.`, '');
const all = logged.concat(recovered);
out.push(`- Found by: ${fmt(sum(all, r => finder(r[1]), () => 1))}`);
out.push(`- Fixed in: ${fmt(sum(all.filter(fixed), r => r[2] || '?', () => 1))}`);
out.push(`- Where: ${fmt(sum(all.flatMap(r => (r[3] || '?').split(/,\s*/)), x => x, () => 1))}`);   // (a bug in two levels counts in each)
if (tlTotal && all.length) out.push(`- One bug for every ${hm(tlTotal / all.length)} of work`);
console.log(out.join('\n'));
