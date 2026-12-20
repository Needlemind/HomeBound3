# How HOMEBOUND 3 is measured

HOMEBOUND 2 started counting halfway through: its bug log began on day 7 and its history was rebuilt afterwards. This
game counts from the start. Three things are measured: **the making** (time, decisions, bugs), **the game** (its
levels and code), and **the play** (what players do). One report brings them together: `node tools/stats.js`.

## What's kept, and where

| Measure | Kept in | Written by | When |
|---|---|---|---|
| Time spent | `TIMELOG.md` | Claude, from the session's own record; Scott's own time from his estimate | Each session's last commit of the day |
| Decisions | `CHANGELOG.md` | Claude, in Scott's words | As each is made |
| Bugs | `BUGS.md` | Claude | In the same commit as the fix |
| What players do | The play log (`game/telemetry.js`), to HB3's Google Sheet | The game itself | As they play |
| The report | `reports/<date>.md` | `node tools/stats.js > reports/<date>.md` | At each milestone (below) |

## The making

**Time** (`TIMELOG.md`). One row per session per day: when it was worked, for how long, on what area, doing what.
Measured from the session's transcript, not guessed: every message and reply has a time; a gap of more than 30
minutes starts a new sitting; each sitting counts from its first event to its last, plus 5 minutes for reading and
typing before it. So it counts Scott's thinking between messages and Claude's working while he waits, and not a
session left open overnight. The commit times give a second figure in the report as a cross-check. It's rougher: it
misses talk that commits nothing, and gives every short sitting half an hour (so far it reads higher than the log).

**Areas**, so the report can say where the time goes: `story` (the bible, interviews, notes), `engine`, `music`,
`art` (the Visual Dictionary, sprites), `levels`, `testing` (playtests, the tests), `measuring` (this), `release`
(publishing, the Workbench), `planning` (kickoff, handoffs). Add one when a new kind of work starts; don't rename old
rows.

**Decisions** (`CHANGELOG.md`): one dated row each, and whose. The report counts them by whose.

**Bugs** (`BUGS.md`): what counts and how to log one are at its top. The report gives how many, who found them,
where they were fixed, which level they showed in, and one bug for every so many hours of work.

## The game

From the files and the running page: levels, the version, lines of code in `engine/`, `game/`, `tests/` and
`tools/` (not `samples/`, which is recorded sound), and words written in the `.md` files.

## The play

`game/telemetry.js` posts anonymous rows to a Google Sheet as people play (how it works is in the file's header; its
test is `tests/log.js`). **It's off until HB3's sheet exists** (`LOG_URL` is empty): Scott makes a new
Google Sheet, pastes `tools/sheet-logger.gs` into its Apps Script, deploys it as a web app, and the `/exec` address goes
into `LOG_URL`. Off in every test, and with `?nolog`. It can't post from a claude.ai artifact (the Workbench): players
whose play is to be logged need the game hosted elsewhere (GitHub Pages, as HOMEBOUND's was).

**Nothing personal, by design**: a random player code kept in the browser, a session code, the version, and the
game's own numbers. Nothing typed, no names. Keep it that way.

The questions it's there to answer, each tied to the bible:

| Question | Read from | Bible |
|---|---|---|
| Can anyone get stuck? | Quits after many restarts or resets in one place; trails that circle | Rule #3: no player traps |
| What does failing cost? | Resets and restarts per level, with why; active time lost to them | Rule #3: delay and retry, never death |
| Does it escalate evenly? | Active time and resets level by level: a steady rise, no spikes or dips | Section 5: everything escalates |
| How do Moon's levels play against Barnes's? | `who` on each level and clear | Section 3: they carry each other |
| Do players stop to look? | Views taken; idle time | Rule #6: the look felt every time |
| How many finish? | `complete` rows against players who began | |

**Rows** (sheet columns: received, player, session, version, t, event, level, stage, x, y, details): `session`,
`level` (begun: `how` on, chosen, test or replay; `who`; the game's own state), `clear` and `quit` (`secs` real
seconds, `active` seconds with idle time taken off, `restarts`, `resets`, `who`, `n` the game's counts), `restart`,
`reset` (`why`), `checkpoint`, `pause`, `hidden`, `idle`/`back`, `trail` (where he is every 4 seconds), `vista`,
`scene`, `hit`, `complete`. Test play rows are marked `test`. Bump `HB3_VERSION` with each build given to players.

**When a level is built**, it reports through `TL()` so the log can tell causes apart: `TL('reset', why)` when he's
put back (a fall, the planet's grab), `TL('count', name)` for anything frequent (counted into the clear), `TL('ev',
name, {...})` for a moment worth its own row, `TL('moved')` for a scripted move that carries him far. And `GAME.hero()`
says who's being played once Moon is playable; `GAME.logState()` sends the game's state (Moon's stage, powers held).

## Milestones: when to run the report

Run `node tools/stats.js > reports/<date>.md` and commit it at the end of each phase (the story, the Playground, the
Visual Dictionary, each level or act), before each build given to players, and at release. Kept reports show the
game's growth over time; the first, `reports/2026-12-20.md`, is the baseline.
