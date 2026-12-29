# Bugs

Every bug found and fixed, one row each, kept as we go. It feeds the report (`node tools/stats.js`; MEASURING.md
says how the game is measured). Carried from HOMEBOUND 2, where it began; here it starts on day one, not halfway.

## What counts

- **A bug** is the game doing something other than what was meant: what the bible, ENGINE.md or a test says, or
  what plainly should happen (a crash, a trap, a song that won't start, a hitch in the frame).
- **A trap is always a bug**, whatever caused it: Bible Rule #3 says the player can never get stuck.
- **Not a bug**: a change of mind, tuning that was always going to come from playtesting, or new work. Those go in
  CHANGELOG.md. A contradiction in the story is not a bug either: it goes to NOTES.md as a tension, for Scott.
- **Only once it got out**: a slip counts once it was committed or published to the Workbench. One caught while
  writing, before anyone else could see it, doesn't.
- **One bug, one row**, even when several are fixed in one commit. Several symptoms of one cause are one bug.

## How to log one

The row goes in **the same commit as the fix**, so `git blame` on the row finds the fix.

| Column | What goes in it |
|---|---|
| Date | The day it was fixed |
| Found by | `Scott` (playing it), `Claude` (spotted it), `a player` (the play log, or a tester's word), or `test: <script>` (a test failed) |
| Part | `engine`, `game`, `art`, `music` or `tests` (where the fix went; more than one: the main one). `art` for how something looks, whichever file it's in |
| Level | Where it showed: the level's number and name as `hb3.js` has them (`1 Kestrel`, `4 Lake`; two levels: `2 Grass, 3 Boots`), or `Playground`, `title`, `jukebox`, `menus`, or `all` (everywhere, or on a device: say which in the row) |
| What was wrong | One line, as a player would see it where possible |

A bug found and not yet fixed: put `open` in Date, and the day when it's fixed. An open bug that's a trap goes at
the top of the next session's work.

## The log

| Date | Found by | Part | Level | What was wrong |
|---|---|---|---|---|
| 2026-12-24 | Scott | art | 4 Lake | The water weed looked like a different plant when it snatched at him and when Immortal held it: those had their own drawing, thicker and spikier. All of it's one ribbon now |
| 2026-12-23 | Scott | art | 4 Lake | A hard-edged box of darker water around his legs as he swam: the water in front of him was tinted as a rectangle. It's now only over him, in his own shape |
| 2026-12-23 | Scott | art | 4 Lake | Loose strands of weed drawn over his boots, following him about, whenever the weed had brushed him |
| 2026-12-22 | Scott | game | 1 Kestrel | The crawl space hiding Moon's crumb looked open but Barnes couldn't get in (its mouth a pixel too low) |
| 2026-12-22 | Scott | game | 1 Kestrel | Barnes jittered skidding down the steep bank, as if he could climb it (now a cliff he can't) |
| 2026-12-22 | Scott | engine | all | Crawling, Barnes's head stuck too far forward in his helmet |
| 2026-12-22 | Scott | game | title | Pressing 1 on the title typed into the chat instead of starting the level (the game now keeps its own keys; Space starts level 1) |
| 2026-12-22 | Scott | game | 1 Kestrel | The cliff creeper vanished instead of drawing back |
| 2026-12-22 | Scott | music | all | No sound at all on the iPhone (the silent switch, and audio not resumed after an interruption) |
| 2026-12-21 | Claude | game | Playground | Lost Ground: holding forward after a hit caught Barnes for a moment where he'd been hit, and the ruler read 0 (c17a2c7; logged late) |
| 2026-12-22 | Scott | music | 1 Kestrel | The drum solo came in late, not as the creepers kicked up the dirt (6b8cd59; logged late; the solo has since been dropped) |
| 2026-12-22 | Scott | music | 1 Kestrel | On the phone the music's cues didn't fire as he went, and no drum solo in the chase (c701e3d; Scott confirmed it on 2026-12-23) |
| 2026-12-23 | Scott | game | 1 Kestrel | The end faded to black, then the level popped back into view (519e38a; logged late) |
| 2026-12-23 | Scott | game | 3 Boots | A hard upright line at the lake's edge, where the water was laid over the land (fb0882b; logged late) |
| 2026-12-23 | Claude | game | 3 Boots | A dark seam across the crown of the new root arches (9677bf3; logged late) |
| 2026-12-23 | Scott | game | 2 Grass, 3 Boots | No way on from the end of level 2 (or level 3): the end's clock was set again every frame, so its screen never came and no key worked |
| 2026-12-23 | Scott | game | 3 Boots | Jumping back up out of the pit, Barnes caught on the very edge of its left side, standing on thin air, and couldn't walk left onto the ground |
| 2026-12-23 | Scott | engine | all | On a phone he couldn't slide or skim: Down was under the same thumb as Left and Right, and he stops as soon as that thumb lifts (now an Action button on the other side) |
| 2026-12-24 | Scott | game | 4 Lake | It was slow to draw, and slower the deeper the water: at the last lake a frame took nearly twice as long as in level 1. The water was drawn a column at a time and the background was mostly empty picture (now painted once, and cut to size) |
| 2026-12-25 | Scott | engine | all | When the view drew back, the background stayed the size it was, so the willows and hills seemed to grow into giants |
| 2026-12-27 | Scott | game | 6 Rocks | The pool's current pulled right up to the edge of the first tipping slab, and the boulder was sat where he'd land, so unless a skim was perfect he was dragged off as he reached for it |
| 2026-12-28 | Scott | game | 6 Rocks | The sinking: coming down hard on the slab did nothing if the boulder was in the air at the time, about four times in ten, so the right answer looked wrong |
| 2026-12-28 | Claude | tests | 5 Ridge | Six of level 5's checks failed once The Step was in: its level and the test's own list of stones had the same short name. The game itself was never touched by it |

## Recovered from history

Bugs from before this log began (2026-12-20), rebuilt from the commit messages. Counted separately in the report
because they're a reconstruction, not a record. A "?" after the finder is a best reading: the history doesn't say.
The commit is in brackets.

| Date | Found by | Part | Level | What was wrong |
|---|---|---|---|---|
| 2026-12-20 | Claude | engine | all | At 60 Hz a quarter of the screen's refreshes held the picture and the next jumped two steps (about 1,670 hitches a minute): the frame loop, as inherited from HOMEBOUND 2 (053e274) |
| 2026-12-20 | Scott? | music | Playground | Repeated plucked notes clicked (each pick started at full volume; now it fades in over 2ms) (f517651) |
| 2026-12-24 | Scott | game | 4 Lake | On the bank between the first two waters, Moon called to the water behind him instead of the one ahead (from over half of it), so the log never came and there was no way on. The same between the second and third. The test only ever called from right at the edge |
| 2026-12-24 | Scott | game | 4 Lake | He snagged as soon as he started to skim in the first water: the weed heaped up just where his second bounce lands; and it drifted home while he walked back for another run-up, so every second try failed. The test only tried first goes |
| 2026-12-24 | Scott | game | 4 Lake | In Lake he could jump up through the long ledge from underneath, against the rule level 1 teaches (a platform is solid, and he bangs his head) |
| 2026-12-24 | Scott | game | 4 Lake | At the end of Lake the view closed in to the left of Barnes, then lurched over to him: the zoom and the move across were timed separately |
| 2026-12-24 | Claude | game | 3 Boots | The high road could be jumped up through from underneath, against the rule level 1 teaches |
| 2026-12-24 | Claude | art | 4 Lake | The weed that strikes was the same green as the weed that only sways, against the brighter rule |
| 2026-12-24 | Claude | art | 3 Boots | On the widest screens a hill had a faint seam where the lake first comes into sight: two pictures of it overlapped by 4 px |
| 2026-12-24 | Scott | game | jukebox | Lake was missing two of its parts, the open lake and the fight: the list is written by hand and had fallen behind |
| 2026-12-24 | Scott | game | 5 Reeds | At the end the view shot off to level 3 and stopped on a Snapper: Lake's closing camera move was still on, aiming at weed that is not in this level |
