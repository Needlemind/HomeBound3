# HOMEBOUND 3: brief for phase 3 (Level design)

**Starting level 7? Read `LEVEL_07.md` instead.** (2026-12-28.) This one's from before any level was built: its rules hold, but its open questions are settled, and there are 18 levels.

A handover from the chat that ran phases 1 and 2, for the chat that runs phase 3. Read this first, then the files
it points to. Written 2026-12-21.

## Who and how

- **Scott** owns the game. He is a writer and designer. He wants a **critical friend**: someone who pushes back on
  weak ideas, says what's missing and offers better options, not someone who agrees.
- **Interview, don't assume.** Ask a few questions at a time, each with options and your recommendation first.
  Decisions are Scott's. Until he picks, an idea is Proposed.
- **Keep Scott's words verbatim** when recording his decisions; quote him.
- **Phases:** 1 Story (signed off), 2 Visual library (signed off), **3 Level design (now)**, 4 Art pass,
  5 Polish. Scott: "Don't start anything from a later phase, even a small part of it, until I say the phase
  before is done." (Changed by Scott, 2026-12-22: the first level of each area gets its art pass before the next level is built.) So otherwise phase 3 builds no final art (phase 4) and does no polish (phase 5). Studies and blockouts are fine.
- Commit in small slices. Open no PRs unless asked. Put no model names in commits or code.
- Scott on the music tests: tests/music.js (about 15 minutes) "don't need to be run every time... it slows
  everything down". Run it only when the music changes.
- **HB2** (Needlemind/HomeBound2) is reference only. Scott: "Don't copy its `game/` folder, and don't carry its
  design forward unless I say so."

## Where things are

| What | Where |
|---|---|
| The story (the rules) | Scott's Claude Doc **HOMEBOUND 3: the bible**: https://claude.ai/artifact/GChjKZ6tKhCumBwxnqsk39. Repo copy `BIBLE.md` (doc rev 3490). Its sections change only by Scott's hand (Bible Rule #1). |
| The look (the rules) | Scott's Claude Doc **HOMEBOUND 3: the Visual Dictionary**: https://claude.ai/artifact/YJDgnUZmhNi5ra6tNea7mE (slug fd72c2b2-4b0c-4608-95b5-9d0f37bf57b5). Repo copy `VISUAL_DICTIONARY.md` (doc rev 827). Every entry is Decided. Once Scott decides a change, make it in the doc directly: "Don't just suggest the change, make the change." |
| Every decision, dated | `CHANGELOG.md` (newest first: Date, Decision, Whose) |
| Interviews, options weighed, what each phase carried forward | `NOTES.md`, especially "Phase 1 signed off" and "Phase 2 signed off" at the end |
| How the game is built | `ENGINE.md` (start here for code); `README.md` lists every file |
| Measuring: time, bugs, the play log | `MEASURING.md`, `TIMELOG.md`, `BUGS.md`. Another chat keeps these and pushes to main. |
| The Playground (play it in the browser) | Artifact "HOMEBOUND 3 Playground": https://claude.ai/artifact/2jTqhAfaREyTAcVSfDzf2G (slug 0e06eadd-ba24-401e-90d1-02969332e049). Say "updated", never "published". |

**Syncing a doc to the repo.** Export the doc as markdown with the Claude Docs read tool, using payload
`{"export":{"format":"markdown"}}`. Then run `python3 tools/sync_doc.py <file> <rev> <date> bible|dictionary`.

**Editing a doc.** Use the Claude Docs update tool with engine "prose" and an `insert`, `replace` or `delete` op. Pass
`"suggest":true` when Scott should see a change before it goes in.

## The game in brief

Barnes, in his gold helmet, and his son Moon, a small blood-orange space jelly, are on a blue planet that doesn't want
to let go. Immortal, an ancient gold jelly, is trapped under the ice. Her call pulls Moon away, and she lends
Barnes powers. The planet is alive and learning: "There's no magic in this game, everything is alive" (Rule #8).

The road runs through the field; the lake; the moving mountains, with stone giants fighting, and inside them;
the glass river, where Barnes and Moon split; the Frozen Sea (Moon); and the Ice Forest and the Cliff (Barnes).
They reunite there, then the final level carries them by kite over the Frozen Sea to Immortal. BIBLE.md section 9
has the act-by-act road.

## Rules the levels must keep (all Decided; the sources have the full wording)

- **Failure:** knockback, never death. There are no bottomless pits. Every fall lands somewhere he can climb back
  from, and Immortal's roots lift him back ("a kind of reset, but it's in game and not a fade to black"). No resets
  and no air-loss levels. Checkpoints are save points and test jumps, never respawns. When Moon is on his own,
  failure only slows him for a while. (NOTES: "the rules of failure".)
- **Planet Life's pace, family by family** (changed 2026-12-21): each family is harmless at its first meeting and strikes
  at a later one, the gap varied. Blades strike first, in level 2. Hunting waits for areas 6–7.
  - One Hunting move per family.
  - Only Crystals and Snappers ever block a path.
  - Every family has a tell, so a player always gets a warning. Plants darken from green to the planet's
    blue-black. Blue never means damage (Scott, 2026-12-23): what attacks is brighter, and Barnes flashes pale when
    he's hit, in every level.
- **Areas:** several levels per area, on a believable route. Mundane at first, twisting more as the game goes.
- **No in-world writing.** Level cards, the hint arrow and menus stay.
- **Moon's growth:** baby in act 1, riding the pack, with three runaways. Child in act 2, with his own levels:
  hops, then climbs and glows. Teen in act 3: follows Barnes, flies, and builds to the kite.
- **Panic** (the third runaway) is shown, not told: fog, the music cut to his breathing, the camera hanging on him.
- **The Ice Forest** is drawn calm. Its twist is the planet's Hunting moves placed inside that calm, which is
  level design's job.
- **The Stone giants** are background only. **The final level** opens black and alone, with Jelly's vision, and
  ends with the player catching Moon.

## Open, to settle early in phase 3

1. **The planet's last attack**, open since phase 1.
2. **The cap on ground lost** to one knockback or fall. Scott: "Knockback can't push him back forever: level
   design's job." Tune the figure in the Playground.
3. Each level's story, which Scott said he will write into the bible as levels are designed.
4. How many levels per area, and which of Barnes's powers (golden wings, sword of flame, speed boots) are lent
   where. Order matters: if the wings come before the kite, the kite is pointless.

## Code you'll need

- Plain JS, no build. Open `index.html`. Test with Playwright: `node tests/playground.js`, `tests/terrain.js` and
  `tests/loop.js` each time; `tests/music.js` only when the music changes. Chromium is preinstalled.
- **Engine:** VW 320 × VH 200 at SCALE 3. Barnes stands 22 px tall. Levels are built with
  `newLevel`, `solid` and `plat` (see `game/playground.js`). Hooks on `PG.play` (`tick`, `speed`, `camX`/`camY`,
  `drawBackground`, `drawWorld`, `drawWorldFront`) chain from file to file.
- **The Playground's spots:**
  - The Visual Dictionary spots (`game/lookbook*.js`) come first, newest first. Their start positions are the
    `LB_*` constants in `game/lookbook.js`.
  - The Playground's own run follows at `PG_O` (`game/playground.js`).
  - Adding a spot means shifting those constants.
- Planet Life's families, ladders and helpers are in `game/lookbook-life.js` and `game/lookbook-land.js`. Level
  design can reuse them.
- **Updating the Playground artifact:**
  - It is shared with the music chat (branch claude/modest-darwin-7kubfx).
  - Merge that branch first, so the music isn't lost.
  - Then publish only the changed files, in patch mode.
- **Git:** develop on your own branch, and keep `main` in step. Before pushing to main, run
  `git fetch origin main && git merge --no-edit FETCH_HEAD`, because another chat pushes the time log there.
