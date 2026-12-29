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
| 2026-12-21 | Story kickoff | 15:12–16:08 | 61 | story | Glass redwoods' refraction, the fog wording, Planet Life reviewed, phase 2's gaps closed |
| 2026-12-21 | Story kickoff | 16:38–16:56 | 23 | planning | The Ice Forest study; phase 2 signed off; the phase 3 brief and handoff |
| 2026-12-21 | Phase 3 level design | 17:09–17:10 | 6 | planning | Phase 3 begins: the brief read |
| 2026-12-21 | Phase 3 level design | 18:41–18:48, 22:32–23:49 | 94 | levels | The planet's last attack, Moon the catcher, the cap on lost ground; the road drafted level by level (LEVELS.md), area pacing |
| 2026-12-21 | Measuring | 15:20–15:25 | 5 | measuring | Merged into main |
| 2026-12-22 | Phase 3 level design | 08:16–09:37, 11:20–11:48, 17:38–17:40 | 126 | levels | Level 1 designed, built rough and playable; a reason to go on, the through-line for all 19 levels; hide and seek with the buds; the chase |
| 2026-12-22 | Phase 3 level design | 12:41–14:05, 18:45–19:18 | 128 | testing | Scott playing level 1 over and over (the buds, the eye-plants, the crawl, the bank), then on his phone (no sound, the music cues, the drum solo) |
| 2026-12-22 | Phase 3 level design | 14:05–15:20 | 75 | art | Level 1's art pass: one day from morning to dusk, no dithering, the world behind hazed, lit by the hour (one version rolled back) |
| 2026-12-22 | Phase 3 level design | 15:20–16:00, 16:31–16:41 | 55 | music | Level 1's morning music: tubular bells, a wetter harp, a recorded guitar in chords; strumming in the music engine (session still running) |
| 2026-12-22 | Measuring | 19:18–19:30 | 17 | measuring | The sessions since yesterday afternoon measured; the playtest's bugs logged |
| 2026-12-22 | Phase 3 level design | 19:18–19:29, 22:37–22:51 | 28 | music | Level 1's drums timed to the chase; then the drum solo dropped for a bigger score under it |
| 2026-12-22 | Phase 3 level design | 20:14–20:21 | 11 | testing | Merged to main; Scott's playtest: the drums come in late |
| 2026-12-23 | Phase 3 level design | 05:23–05:34 | 15 | music | Level 1's chase music: a pulse racing |
| 2026-12-23 | Phase 3 level design | 05:34–06:09, 08:16–10:06, 10:32–11:03, 12:41–13:05, 15:48–16:06 | 229 | levels | Level 1 rebuilt as the Kestrel's pursuit; level 2 (Moon slips off, the blades, the tunnel); level names; level 3, Boots, drafted, built and rebuilt as a long sprint with more variety; level 4, the Lake, begun |
| 2026-12-23 | Phase 3 level design | 06:09–06:21 | 12 | planning | The road brought up to date; level 2's rough build planned |
| 2026-12-23 | Phase 3 level design | 10:06–10:32, 14:17–14:58 | 67 | engine | The view drawing back, in the engine for any level; floating, springs and giving ground; the engine and its docs kept in step |
| 2026-12-23 | Phase 3 level design | 11:03–11:43 | 40 | testing | Scott playing level 3: the way in, the lake's edge, the timelapse, the jukebox, the Snappers' sound |
| 2026-12-23 | Phase 3 level design | 13:41–14:17 | 41 | story | Immortal's first appearance, far off at the night by the lake; why she stops short (the bible) |
| 2026-12-23 | Phase 3 level design | 14:59–15:48 | 49 | art | Level 3's art: the Stop Snapper's look and place, the root arches, the dusk; the pit's edge fixed; level 3 approved |
| 2026-12-23 | Measuring | 19:03–19:15 | 17 | measuring | Phase 3's time since yesterday evening measured and logged |
| 2026-12-23 | Phase 3 level design | 19:19, 20:08–20:12 | 14 | engine | Scott tries Lake on a phone: the Action button, and a test played with two fingers |
| 2026-12-23 | Phase 3 level design | 21:22–21:42 | 25 | engine | Phones: the buttons moved into the engine and redesigned; a level fills the screen, on sideways phones and computers |
| 2026-12-23 | Phase 3 level design | 21:56–22:25 | 34 | story | Lake: the weed, Immortal holding it back and what it costs her; he swims with his boots; two glitches round his legs fixed |
| 2026-12-24 | Phase 3 level design | 05:42–05:48 | 11 | story | Lake: the weed takes hold of Barnes and Immortal frees him; the water weed drawn as one plant |
| 2026-12-24 | Phase 3 level design | 05:49–05:59 | 15 | art | The Lakes' own look: a drowned valley of slate stacks, opened onto by the night |
| 2026-12-24 | Phase 3 level design | 06:05–06:25 | 25 | art | The lake arrives behind level 3's run; swaying willows, uneven slate; Lake four times quicker to draw |
| 2026-12-24 | Phase 3 level design | 09:33–10:23 | 55 | story | Lake rebuilt twice: first around the weed hearing Moon, then simplified to one new thing a pond, with the weed only in the last |
| 2026-12-24 | Phase 3 level design | 10:24–11:42 | 78 | art | Lake: one-move camera at the end; level 3's high road solid; art pass on the water, the weed and Immortal by day |
| 2026-12-24 | Phase 3 level design | 16:59–17:05 | 5 | art | Lake's two logs |
| 2026-12-24 | Phase 3 level design | 17:05–17:23 | 23 | levels | Lake finished and merged; the jukebox caught up; Reeds designed |
| 2026-12-24 | Phase 3 level design | 18:25–18:30 | 9 | levels | Lake finished and merged; the jukebox caught up; Reeds designed |
| 2026-12-24 | Phase 3 level design | 21:00–21:12 | 17 | levels | Level 5, Reeds: the rough version, start to finish |
| 2026-12-24 | Phase 3 level design | 21:24–22:04 | 45 | levels | Reeds: its first version judged, then thought out again and rebuilt |
| 2026-12-24 | Phase 3 level design | 22:12–22:30 | 23 | levels | Level 5 thought out again: Ridge, a mountain that breathes; the rough version |
| 2026-12-24 | Phase 3 level design | 22:54–23:02 | 13 | music | The Ridge's own music, all stone; every level's notes moved into the score |
| 2026-12-24 | Phase 3 level design | 23:09–23:20 | 16 | levels | The Ridge's boulder puzzle; its music heavier, lower, with an echo |
| 2026-12-25 | Phase 3 level design | 05:45–05:59 | 19 | levels | The Ridge: riding the boulder; its tune and heartbeat; the Lakes' background draws back |
| 2026-12-25 | Phase 3 level design | 08:35–08:43 | 13 | engine | The background draws back with the level, in the engine |
| 2026-12-25 | Phase 3 level design | 09:28–09:31 | 8 | levels | The Ridge: one zoom, for the launch |
| 2026-12-25 | Phase 3 level design | 09:32–09:39 | 12 | art | The Ridge's art pass: rock, boulders, the push |
| 2026-12-25 | Phase 3 level design | 12:47–12:58 | 16 | levels | The Ridge's swim: one pond, the weed at his heels, and its music |
| 2026-12-25 | Phase 3 level design | 15:04–15:08 | 9 | levels | The Ridge's music brought down; level 14's hunt written into the plan |
| 2026-12-24 | Measuring | 21:49–21:58, 23:13–23:15 | 21 | measuring | Christmas Eve's update; the bug log tidied (one name for each level); the naming rule sent to the Phase 3 chat |
| 2026-12-25 | Phase 3 level design | 16:40–16:48 | 13 | planning | The Ridge approved and merged into `main`; level 6's interview begun |
| 2026-12-25 | Phase 3 level design | 17:10–17:26 | 21 | levels | Level 6, working name Teeth: designed, and the rough version built |
| 2026-12-26 | Phase 3 level design | 05:59–06:02 | 7 | levels | Level 6 begun again from its puzzles: three plain rooms in the Playground |
| 2026-12-26 | Phase 3 level design | 08:44–08:46 | 7 | planning | 18 levels: the third lake level cut, every document renumbered, level 6 designed again as the start of the mountains |
| 2026-12-26 | Phase 3 level design | 08:57–08:58 | 6 | levels | Level 6's boulder room, in the Playground |
| 2026-12-26 | Phase 3 level design | 09:28–09:28 | 7 | levels | The boulder room's first step made plainer |
| 2026-12-27 | Phase 3 level design | 05:40–05:41 | 6 | levels | Level 6 cut to four puzzles; The Door built in the Playground |
| 2026-12-27 | Phase 3 level design | 05:48–05:50 | 7 | levels | The Door made simpler |
| 2026-12-27 | Phase 3 level design | 05:53–06:06 | 18 | levels | Level 6 roughed out, start to finish |
| 2026-12-27 | Phase 3 level design | 21:08–21:09 | 6 | levels | Level 6: the pool's current fixed |
| 2026-12-27 | Phase 3 level design | 21:19–21:25 | 11 | levels | Level 6: The Ride, as a test |
| 2026-12-27 | Phase 3 level design | 21:28–21:39 | 16 | levels | Level 6: The Ride in; The See-saw, in the Playground |
| 2026-12-27 | Phase 3 level design | 21:48–21:53 | 10 | levels | Level 6: The See-saw and The Sinking in |
| 2026-12-27 | Phase 3 level design | 21:59–22:06 | 12 | levels | Level 6: the big one, made again |
| 2026-12-28 | Phase 3 level design | 06:25–06:43 | 23 | levels | Level 6: the art pass |
| 2026-12-28 | Phase 3 level design | 06:43–06:49 | 11 | music | Level 6: its music, a first go |
| 2026-12-28 | Phase 3 level design | 08:15–08:24 | 14 | levels | Level 6: nothing looks made; the ground matches level 5 till the snow |
| 2026-12-28 | Phase 3 level design | 08:33–08:38 | 10 | levels | Level 6: the sinking shows what to do |
| 2026-12-28 | Phase 3 level design | 11:12–11:18 | 11 | levels | Level 6 works; the handover for level 7 |
| 2026-12-28 | Level 7 design | 11:23–11:34 | 16 | planning | Level 7's plan critiqued: the snowball, not the sling (too like HB2); the road redrawn from the real roadmap |
| 2026-12-28 | Level 7 design | 11:34–11:51, 17:38–17:45, 21:05–21:21 | 35 | levels | The Step built in the Playground; after Scott played it, the second snowball dropped for a deceptive use; What's Under It built, The Drop gone |
| 2026-12-29 | Measuring | 06:23–06:35 | 17 | measuring | 25 to 28 Dec checked: Phase 3 logs itself; the level 7 chat measured and logged |
| 2026-12-29 | Level 7 design | 06:28, 09:13–09:24, 14:20–14:24, 21:57–22:39 | 77 | levels | What's Under It works: its plant jiggles, and the ball chases him to the door; The Squeeze built in the Playground, then changed so the ball always fits; The Gully; then level 7 built as one level, with the warring mountains |
