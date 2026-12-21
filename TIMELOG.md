# Time spent

How long HOMEBOUND 3 has taken to make, session by session. Read by `node tools/stats.js`; how it's measured is in
MEASURING.md.

## How a row is made

- **One row per session per day** (two if a day's sittings were in different areas), written by Claude in the session's last commit of the day (or the row extended if
  the session goes on).
- **Minutes** come from the session's own record, not memory: every message and reply has a time; a gap of more than
  30 minutes starts a new sitting; each sitting counts from its first event to its last, plus 5 minutes for reading
  and typing before it. Scott's thinking between messages counts; a session left open overnight doesn't.
- **Area**: `story`, `engine`, `music`, `art`, `levels`, `testing`, `measuring`, `release`, `planning` (MEASURING.md).
  A sitting that mixed two goes under the one that took most of it.
- **Scott's own time** (outside any session: writing in the bible's Claude Doc by hand, playing the game, thinking it
  through on paper) goes in as rows with Session `Scott`, from his own estimate (Scott's, 2026-12-20). Worked is
  left as `-` if he doesn't give times. He tells Claude at the start or end of a session ("45 minutes in the doc
  last night") and Claude adds the row. The report shows measured time and Scott's estimates apart, then the total.
- Two sessions running at once are each counted: this is the project's work, not anyone's clock.

## The log

| Date | Session | Worked (UTC) | Minutes | Area | What |
|---|---|---|---|---|---|
| 2026-12-16 | HB2 retrospective | 18:45–19:58 | 78 | planning | The HB2 retrospective turns to HB3: what HB3 may say, its story spine, the kickoff prompt (the HB2 part before 18:45, 38 minutes, left out) |
| 2026-12-16 | Story kickoff | 20:01–20:02, 20:38–20:40 | 13 | story | Phase 1 begins: the bible seeded from the kickoff; it moves to Scott's Claude Doc |
| 2026-12-17 | Story kickoff | 23:39–23:41 | 6 | story | The bible synced from Scott's restructured doc; decisions logged; tensions noted |
| 2026-12-18 | Story kickoff | 05:55–06:05, 10:05, 10:39–10:40, 17:55–18:14 | 50 | story | Final-level interview, rounds 1 to 3: the kite, no story text, the planet as villain |
| 2026-12-19 | Story kickoff | 10:50–11:53 | 67 | story | The planet's secret: Immortal, Barnes's powers, Moon's choice; character list and three acts synced |
| 2026-12-20 | Story kickoff | 06:45–06:58, 09:51, 19:07–20:03 | 84 | story | The ending: the tendrils, the kite as the moment, three releases; Moon's growth arc; his runaways; Jelly; the rules of failure |
| 2026-12-20 | Act 1 planet music | 12:01–12:04, 12:50–13:13 | 36 | engine | The engine copied from HB2 and its story taken out; the Playground; a smooth frame loop, measured |
| 2026-12-20 | Act 1 planet music | 14:22–15:29 | 72 | music | Terrain in tiles; the music engine, the orchestra's samples, a Playground test piece |
| 2026-12-20 | Act 1 planet music | 18:10–20:07, 22:41–23:07, 23:37–23:51 | 172 | music | Stereo pairs, guitar grit, hybrid drums: the music engine proven; the psychedelic episode; the palette signed off; the character themes; the planet's theme begun |
| 2026-12-20 | Measuring | 18:58–19:22 | 29 | measuring | This log, BUGS.md, the play log, the report, MEASURING.md; Scott's own time added |
| 2026-12-16 | Scott | - | 60 | story | Scott's own time outside sessions: the bible doc, thinking it through (his estimate: about an hour a day since the 16th) |
| 2026-12-17 | Scott | - | 60 | story | Scott's own time outside sessions: the bible doc, thinking it through (his estimate: about an hour a day since the 16th) |
| 2026-12-18 | Scott | - | 60 | story | Scott's own time outside sessions: the bible doc, thinking it through (his estimate: about an hour a day since the 16th) |
| 2026-12-19 | Scott | - | 60 | story | Scott's own time outside sessions: the bible doc, thinking it through (his estimate: about an hour a day since the 16th) |
| 2026-12-20 | Scott | - | 60 | music | Scott's own time outside sessions: listening to the music tests, mostly (his estimate) |
| 2026-12-21 | Story kickoff | 09:28–10:31, 11:27–11:34 | 80 | story | Gold Barnes; what a player must understand; Bible Rule #8 and the road of areas; the bible tidied; phase 1 signed off |
| 2026-12-21 | Story kickoff | 12:30–15:12 | 167 | art | Phase 2, the Visual Dictionary: the screen stays 320x200, Moon's blood orange, Immortal's gold and glow, the Colour Wall, the Lookbook, the Frame, Barnes's gold glass helmet, his panic, Planet Life (session still running) |
| 2026-12-21 | Act 1 planet music | 08:51–09:37, 10:13–10:35, 11:21–11:46, 12:50–13:13, 14:01–14:32 | 173 | music | The planet's act 1 and the darkness; the title as Barnes and Moon's duet; Barnes on the piano; the Playground pieces rebuilt to the themes; the acoustic guitars by hand; merged to main |
| 2026-12-21 | Measuring | 15:10–15:20 | 15 | measuring | Scott's hour moved to music; the sessions since yesterday evening measured and logged |
| 2026-12-21 | Scott | - | 30 | art | Scott's own time outside sessions: the Visual Dictionary doc, mostly, by Claude's reading (his estimate: 30 minutes) |
