# HOMEBOUND 3

The third HOMEBOUND: Barnes, in his gold helmet, and Moon, his son, on a blue planet that doesn't want to let go.

**Status: phase 3, level design. Levels 1 to 3 play from start to finish: 1 has had its art pass, 2's rough version is approved, and 3 is next for its art pass.** The story is being written (BIBLE.md).

## Playing it

Open `index.html` in a browser. No build step, no installs. Arrows or A/D to move, Up/W/Space to jump, Down to
crouch, Escape to pause, M for music on or off. On the title, Space or a click plays level 1 (Down, then Space, for the Playground), and T opens every level (test play, while the game is being made).

## Files

- `BIBLE.md`: the story's rules (a copy of Scott's doc; edit the doc, not this)
- `LEVELS.md`: the road, level by level: a working draft (phase 3)
- `LEVEL_01.md` to `LEVEL_06.md`: each level's design (one file per level, as each is designed)
- `reports/road.html`: LEVELS.md as a picture, drawn by `python3 tools/road.py` (page: `tools/road-template.html`)
- `NOTES.md`, `CHANGELOG.md`: options weighed, and every decision with its date
- `MEASURING.md`: how the game is measured and reported: time, decisions, bugs, the play log, the report
- `TIMELOG.md`: time spent, session by session; `BUGS.md`: every bug found and fixed
- `ENGINE.md`: **how it's built**, where the engine came from, what's open. Start here for code
- `index.html`: the page; loads the engine, then the game
- `engine/`: the engine, from HOMEBOUND 2 v1.0.1
- `game/`: this game: `hb3.js` (the wiring), `playground.js` (the test level), `lookbook.js`, `lookbook-garden.js`, `lookbook-frame.js`, `lookbook-areas.js`, `lookbook-panic.js`, `lookbook-life.js`, `lookbook-land.js`, `lookbook-sights.js` and `lookbook-ice.js` (the Visual Dictionary's spots, newest first), `study-seek.js`, `study-echo.js`, `study-grass.js`, `study-level1.js` and `study-lost-ground.js` (phase 3's level-design studies, at the Playground's very start), `score.js` (the music), `sound.js`, `telemetry.js` (the play log, off until HB3's sheet exists)
- `game/level-02.js`, `game/level-02-land.js`: level 2, on ground carried on from level 1's
- `game/level-03.js`, `game/level-03-land.js`, `game/level-03-run.js`, `game/level-03-night.js`, `game/level-03-art.js`, `game/level-03-dusk.js`: level 3, on ground carried on from level 2's, what its run is made of, the night by the lake, its art, and the sunset going into dusk as level 2 runs into it
- `game/level-04.js`, `game/level-04-land.js`, `game/level-04-logs.js` (its moving platforms, and Moon's calls), `game/level-04-art.js` (its water, its weed, and Immortal by day): level 4, Lake, on the same lake as level 3's end; `game/lake-art.js`: the Lakes' look, and the way the Field runs out into it behind level 3
- `game/score-ridge.js`: level 5's music and its sounds, all stone (the rest of the score's in `game/score.js`)
- `game/level-05-swim.js`: level 5's first pond, and the weed after him
- `game/level-05.js`, `game/level-05-land.js`, `game/level-05-art.js` (the ridge that breathes: its plates, its ledges, the way down), `game/level-05-stone.js` (its boulders, and the puzzle): level 5, on level 4's lake; test `tests/level05.js`
- `game/boots.js`: the boots, the same in every level that has them; `game/study-skim.js`: the skim, to try (on the title's menu); `game/study-blow.js`: level 6's puzzle rooms (the boulder, the door), first in the Playground (test `tests/blow.js`); `game/snowball.js`: level 7's snowball, and `game/study-step.js`: its first room, on the title's menu (test `tests/step.js`); `game/study-under.js`: its second (test `tests/under.js`); `game/study-squeeze.js`: its third (test `tests/squeeze.js`); `game/study-gully.js`: its fourth (test `tests/gully.js`)
- `LEVEL_07.md`: the handover for the next level. `tools/tour.js`, `tools/sheet.py`: pictures all along level 6, on one sheet.
- `game/level-06.js`, `game/level-06-land.js`, `game/level-06-art.js`: level 6, Rocks (test `tests/level06.js`); `game/score-rocks.js`: its music; `game/level-06-stone.js`: its slabs, doors and holes, painted; `game/mountain-art.js`: the mountains' look, the way the lake runs out into it, and the snow; `game/ride.js`: The Ride, at the end of it (test `tests/ride.js`); `game/blow.js`: how a giant's blow moves what's loose, for the level and the Playground both
- `game/jukebox.js`: the jukebox (J on the title)
- `game/level-01.js`: level 1; `game/field-art.js`: the Field's art, morning to dusk (L); `game/field-plants.js`: its plants' colours, eye-plant and boulders; `game/field-taken.js`: the Kestrel taken; `game/field-ridge.js`: the ridge; `game/field-kit.js`, `game/field-echo.js`, `game/field-seek.js` and `game/kestrel.js` (HB2's ship): its scenes, shared with the Playground
- `samples/`: the orchestra's recorded notes and percussion; `tools/samples.py` and `tools/drums.py` made them
- `tests/`: Playwright scripts that drive the game (`node tests/playground.js`)
- `tools/stats.js`: the report (`node tools/stats.js`); `tools/sheet-logger.gs`: the play log's receiving end; `reports/`: the reports kept at each milestone

## Credits

Recorded instruments: *VS Chamber Orchestra: Community Edition*, Versilian Studios (Sam Gossner, Simon Dalzell, Elan
Hickler), CC0. Piano: Simon Dalzell (Ivy Audio). Acoustic guitar: *tonejs-instruments*, Nicholaus Brosowsky, CC BY 3.0
(https://creativecommons.org/licenses/by/3.0/), cut and levelled: **the game's own credits must name it**.
