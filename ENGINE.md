# The engine

How HOMEBOUND 3 is built, for whoever works on the code next. The bible (BIBLE.md) is the story's authority and
says nothing about code; this is the code's. Where the two disagree, the bible wins and this changes.

## Where it came from

- `engine/` was copied whole from **HOMEBOUND 2 v1.0.1** (repository `Needlemind/HomeBound2`, commit `24d017d`),
  which had it from **HOMEBOUND v1.0.6** (`Needlemind/Homebound`, commit `183eb24`). Its first commit here is that
  copy, unchanged, so every change since can be read against it.
- **The games don't share code** (Scott's, 2026-12-20, as HB2 chose before). HOMEBOUND 2 is finished and stays as it
  is; this copy is free to change in any way HOMEBOUND 3 needs, with no duty to keep HB2 playing. The cost: a bug in
  code both copied gets fixed in both, if HB2 is still being fixed.
- HB2's `ARCHITECTURE.md` describes every part in full, with the worked examples of its levels. It is the reference
  for anything this note leaves short.

## The shape of it

- **No build step and no libraries.** `index.html` loads plain `<script>` files in a fixed order: `engine/` first,
  then `game/`. They share globals, so the order matters.
- **No asset files, but the orchestra.** Every sprite, background and sound effect is made in code. Backgrounds and
  terrain are painted once per level into offscreen canvases (`build()` in a level's `LEVELS` entry), then copied to
  the screen. The one exception is the music's recorded instruments (`samples/`, about 3MB), which are packed as
  `.js` files so the game still runs straight from the files on disk, with no server.
- **320×200, scaled up with crisp pixels** (`VW`, `VH`, `SCALE` in `engine/core.js`). Text is a built-in pixel font
  (`px`, `pxc`, `pxs`, `textW`).
- **60 frames a second, one loop**: `loop()` → `update()` → `draw()`. Time is counted in frames (`frame`).
- **The engine never asks which level it is in.** Each level carries a behaviour, `L.play`, a set of optional hooks
  the frame calls at fixed points; game-wide hooks live on `GAME`; powers plug in through `defineAbility()`.

## Files

### `engine/`
| File | What it does |
|---|---|
| `lighting.js` (time of day) | `LEVEL.lit()` gives the light he stands in; `litSprite(cv, L)` a sprite as that light has it, made once and kept; `castShadow` his shadow. (And `LEVEL.pose()` can give him a pose of its own, by name, for a moment he's part of) |
| `paint.js` | Painting helpers: `ramp` (a clean band of a palette, never dithered), seeded randomness (`rng`, `hash2`, `noise2`), the `Pix` pixel buffer |
| `terrain.js` | **Terrain in tiles**: `tiledTerrain(L, paint)` paints a level's terrain 256px at a time as the camera comes near, ahead of it a tile a frame, and lets far tiles go (40 at most, 10MB). `paint(T, x0, y0, x1, y1)` must paint from the place alone (`hash2`, not `rng`). A plain canvas still works |
| `glow.js` | **Glow** (the Visual Dictionary's entry): `glow(x, y, {size, colour, intensity, pulse}, phase)`, the one way anything gives off light: added to what's behind ('lighter'), never painted. Pulse 0 (still) to 1 (very quick); `glowLevel(G, phase)` is its breath now |
| `level.js` | `newLevel()` and the builders `solid`, `plat`, `wall`, `orbRow`; `WW`, `WH`, `LEVEL`; `TL()`, the safe hook into a play log (does nothing without one) |
| `hero.js` | The spaceman, drawn in code: 26×31 frames, poses for standing, running, jumping, falling, hanging, diving, sinking, crouching, crawling and carrying (`c_`). A pose's `head: [dx, dy]` shifts the helmet. `buildHeroSprites(pack)` dresses him |
| `core.js` | Screen and font, `plot`/`line`, the state (`P`, `frame`, `camX`…), `LEVELS`/`GAME`/`MODES`, `loadLevel`, `reset`, `beginLevel`, `startAt`, `advance`, toasts, particles, rain, `update()`, `draw()`, the loop |
| `abilities.js` | `defineAbility()` and the hooks a power can answer (listed at its top) |
| `save.js` | `SAVE` (localStorage under `GAME.id`), the furthest level reached, and `PROGRESS`: `gainPower`, `hasPower`, `areaState` |
| `player.js` | Collisions (`step`), walking, running, jumping, crouching and hiding (`L.hides`, `isHidden()`), slopes, wading, and **floating** where it's too deep to stand (`GAME.floats`, how deep his feet hang; HB3 has no underwater levels), **swimming** once he's afloat and moving (`GAME.swim`, his speed as a share of a walk; `P.swim`, how far into it he is, 0 to 1; poses `tread0-3`, `swimUp`, `swim0-3` in `hero.js`) (`movePlayer`), `drawPlayer`, `playerFrame`. **Sliding**: Down at speed, in a level with `LEVEL.slide = {from, keep, min, max, roll, stop}`. **Skimming** over water, sliding into it at speed: `LEVEL.skim = {from, keep, hop, grav, stop, leap}` (needs `LEVEL.slide`; `play.onSkim`, `play.skimOn`) |
| `pads.js` | The phone's buttons, their look and where they sit, upright and sideways: Left, Right, Jump, Action, music. Made by the engine, so a new game's page needs only its canvas. Loaded first  On its side they lie over the game's bottom corners, a little see-through, and fade to a ghost while a level's `play.watching()` says there's only a scene to watch . Round, 64 to 82 points across by the phone's size, Jump 14% bigger; each catches a press 8 points outside its edge; the thumb can slide between Left and Right; music sits at the top, away from play. Sizes and look are explained at the top of the file |
| `core.js`, the wide view | On a computer, or a phone on its side, a level fills the screen: the view is as wide as the screen's shape allows (320 to 520 game pixels, always 200 high), so more of the world is seen and nothing is stretched. Title, menus, upright phones and tall windows stay 320. So **never keep `VW` from load time**, and a scene that sets `camX` by hand takes `viewSpare()` off it. `tests/wide.js`; and `WIDE=1068` (a widescreen) or `WIDE=1560` (the widest) before a level's test plays it that wide |
| `input.js` | Keys (`K`), the touch pads, the wheel, locking a phone's page to the game, an Action button (`#bA`: Down, held, under the thumb that isn't running), or a tap-to-crouch Down (`#bD`): a page can have either |
| `water.js` | A level's water (`L.water`): the dark below, the surface line, air pockets, reflections, bubbles, its colours (`L.waterLook`) |
| `ground.js` | **Ground that does something**, for any level: `LEVEL.springs = [{x, y, up, half}]` throw him into the air; `LEVEL.footing` is how many pixels of him an edge needs to hold him (fewer, and he slips off); `LEVEL.gives = [{x, y, w, c}]` are pieces of ledge that hold for a moment, then fall, and come back once he's away. The level draws them, and can answer with `onSpring(s)`, `onGive(g)`, `onGone(g)` |
| `lighting.js` | Darkness and the head torch |
| `depth.js` | Depth: `depthLayer(z, fn)` softens, hazes and paces a layer for its distance; focus pulls; baked blurs. Costs nothing in a level without `LEVEL.depth` |
| `view.js` | **The view drawing back**: `viewTo(z, {frames, wait, x, y, at, sky})` draws the view back until his plane is `z` of its size (0.2 at most), `viewHome(frames)` brings it home, and the game goes on being played meanwhile. It's the real level, not a picture of it, and any level can ask for it. What's far off keeps its size. While the world is drawn, `VW`, `VH`, `camX` and `camY` are the wider view's, so a level that draws with them needs nothing new. `viewPoint(x, y)`: where a place is on the screen. In the field's levels, Z tries it |
| `vistas.js` | Views: stand still on a spot and the camera drifts out, bars close in, the music ducks. Each spot can carry `lines`; HB3 shows no story text, so its spots carry none (`lines: []`) |
| `menus.js` | Password screen and list, pause menu, the level select (with test starts), menu headings, the hint arrow. `FRM` holds the Frame's colours (Visual Dictionary: Frame): Barnes's silver and bronze for every menu and the toast; Immortal's gold and white, with her deep gold edge, for the hint arrow |
| `bridges.js` | Scenes between levels |
| `music.js` | **The music** (`MUSIC`): instruments, recorded and made, pieces in sections, changes on the beat or bar, stingers, leitmotifs. See The music, below |

### `game/`
| File | What it is |
|---|---|
| `sound.js` | `SND`, answered by the music: a level's song, its sections following him through the level (`LEVEL.music`), stingers for effects the score names. Other sound effects and rain are still silent |
| `score.js` | **The score**: the instruments, the characters' themes, the stingers and the small sounds, the title piece, the morning piece levels 1 to 3 share for now, Immortal's and the planet's sketches, the Playground's test piece, and where each section plays |
| `playground.js` | **The Playground** (Bible Rule #5): one stretch for each thing the engine does: ground, ledges, a crawlway, a hiding place, a pool, a view, the way on. Painted in tiles (`pgPaint`). Placeholder colours until the Visual Dictionary |
| `telemetry.js` | **The play log** (MEASURING.md): `TELE`, anonymous rows to HB3's Google Sheet, fed by `TL()`; off until `LOG_URL` is set, in tests, and with `?nolog`. Loaded before `hb3.js`. `GAME.hero()` and `GAME.logState()`, if the game sets them, say who's played and the game's state |
| `lookbook.js` | **The Lookbook**: the Visual Dictionary's spots, at the Playground's start, newest first (Panic, the Area Strip, the Frame Room, the Garden, the Colour Wall, the Glow Bench, the Scale Line), so the latest is found first; the Playground's own run follows at `PG_O`. So far the Scale Line, the Glow Bench (each glow over the field's green and the planet's dark wood) and the Colour Wall (a board per family, a character from another family before each). The Scale Line: Moon at three sizes (studies drawn in code, blood orange), Barnes, and Immortal's bell as added light (`'lighter'`: translucent gold painted over dark blue goes olive). Studies, not the art |
| `lookbook-garden.js` | **The Garden of Moods**: the planet's living language, one station each, set off by walking past: watching rocks and plants (early, late), the reaching vine's three stages (the grab is real knockback: `P.push`, and he flashes pale), the pit where Immortal's gold root catches him and puts him back (`PG.play.hold` while it lifts him), prodding, and Moon alone dimming when hit. Over a field backdrop, so the dark wood reads |
| `lookbook-frame.js` | **The Frame Room**: the Frame over the verdant field. Three pads: stand on LEVEL CARD and the level's name fades in over the view in Immortal's gold and white (her deep gold edge under the letters, a white sweep, light behind); a study, until the game has a level card. HINT ARROW shows the game's own arrow beside HB2's; stand on PAUSE MENU and the game's own pause menu shows. |
| `lookbook-areas.js` | **The Area Strip**: the seven areas side by side, in order, a panel each (ground colour, sky and distance, a near thing or two), the sky deepening from the first to inky blue-black at the last, so the drift shows. First sketches. |
| `lookbook-life.js` | **Planet Life**, a ladder per plant family (Turners, Snappers, Creepers, Puffers, Blades, Airborne), each in its four stages (Watching, Warning, Striking, Hunting) on the backdrop of the area it belongs to: each plant shows its tell, then its strike, with knockback; every tell plays the planet's one shared sound (`plTell()`, the score's `tell` stinger); Hunting creepers wrap his legs and hold him; a Striking or Hunting puffer's spores slow him through the `speed()` hook. |
| `lookbook-ice.js` | **The Ice Forest**, the first spot: a still, snow-buried forest under a slate sky. Blue-black firs lie under heavy lumps of snow, with far crystal spires, a rock arch and glass trunks in the background. The glass redwoods carry snow, and the biggest stands in front of him, cut off by the top of the screen. A low sun from the left lays every shadow long to the right, his included. The far layers and the snowfield are painted once. |
| `lookbook-sights.js` | The next three spots: **the entrance** (one crisp granite rock beside one soft gold glow: the look in one line), **the Stone giants** (two granite giants fighting in the background, bigger than the screen, hazed, slower than his ground) and **the Kite** (Moon spread thin as a sail over the Frozen Sea, Barnes hanging below on one of Moon's tentacles). |
| `lookbook-land.js` | **Planet Life**, the rest of the planet, and the ladders' layout: Rocks (each stage in its area's stone), then every stone in every size (pebble, small, medium, large, boulder; field stone to obsidian), twisting to keep him in sight; Trees (bush, broadleaf, the lashing bush, the obsidian glass redwoods, which refract what's behind them as a real glass rod does: each column a ray traced through a cylinder by Snell's law, so the world behind shows flipped and narrowed, and one stands in front of him so he's seen in it; each row's rays and its skin (smoke, dark rims, hard stripes of light) are worked out once for each width), then the kinds of tree; Roots; Fungi and moss; Crystals (they catch light, never give it); Water weed (it slows him through the `speed()` hook). Nothing here is solid: these are looks, not abilities. |
| `lookbook-panic.js` | **Panic**, on the player himself: baby Moon rides along, drifts up out of sight, and Barnes panics (his breath fogs the visor from his mouth, a soft cloud spreading up and back across the glass; each breath adds fog and the glass clears steadily, so faster breathing, with panic and when running, means more fog; standing, he searches left and right; running, 6% faster through the level's `speed()` hook) until Moon comes back and it clears. The music ducks out as the panic grows (`MUSIC.duck`), his breathing is heard in the helmet (filtered noise on `MUSIC.context`, in time with the fog's breaths), and the camera hangs on him, unsteady, through the level's `camX()` hook. |
| `boots.js` | **The boots**, the same in every level that has them (3 to 8, and from 14): how they build speed, their glow and trail, and the figures for the slide and the skim (`BOOTS`). A level calls `bootsStart`, `bootsTick` and `bootsDraw` |
| `study-skim.js` | **The Skim**, a test (not on the title's menu now: `skimGo()`): four stretches of water, the last too deep to stand in |
| `snowball.js` | **The snowball** (`snowKit(L, o)`): it grows on fresh snow, rolls down slopes, can be stood on, and never traps him |
| `study-step.js` | **The Step**, level 7's first room, on the title (7) |
| `study-under.js` | **What's Under It**, level 7's second room; and the list of its rooms so far (`SEVEN`), which run on one into the next |
| `study-squeeze.js` | **The Squeeze**, level 7's third room |
| `study-gully.js` | **The Gully**, level 7's fourth room: the Creepers' first strike |
| `ride.js` | **The Ride**, the end of level 6: `rideKit(L, o)`, a loose slab, down the mountain, steered by where he stands on it; and `RIDE`, its figures and the way down |
| `score-rocks.js` | **Level 6's music**: the Ridge's tune, going cold in seven parts (`F1.musicNow`, in `level-06.js`, says when). Needs `score-ridge.js` first, for its sounds |
| `level-06-stone.js` | Level 6's loose things and doors, painted: `l6Slab`, `l6Lean` (tips a picture without turning its pixels), `l6Set` (lets one down into the ground), `l6Roots` |
| `mountain-art.js` | **The mountains' look** (level 6), and the way the lake turns into it: `mtCold(x)`, how cold it is there, 0 to 1; `mtLand(x)` and `mtSnow(x)`, how far the ground's gone over to snow, and how deep it is; `mtLight(c, g)`, the light for both; the ranges, and where each begins (`mtGap`); the snow on the ground (`F1.frost`), the flakes, and what's close in front (`MT_NEAR`) |
| `study-blow.js` | **A blow moves everything loose** (level 6), plain, first in the Playground: a heavy boulder, on slabs that tip |
| `blow.js` | `blowKit(L, K, o)`: **a blow on a steady beat, and what it moves**. Boulders, slabs that tip, doors a boulder can hold open, and a see-saw, that throws him, or that he throws a boulder with. A sluice gate, and a boulder he can race. Level 6 and the Playground share it |
| `jukebox.js` | The jukebox (J on the title): every song and its parts |
| `level-0N….js`, `field-….js` | The levels and the Field's art: README.md lists them, `LEVEL_0N.md` explains them |
| `hb3.js` | The wiring: `LEVELS` (levels 1 to 3 and the Playground), `GAME` (`id: 'homebound3'`, the way on, the end card, the title's menu), start-up |

## How a frame runs, and where the game plugs in

`update()`, in order (bold: where the level or the game gets a say):
1. The play log ticks; rain is set.
2. Full-screen modes (`MODES`: scenes, bridges), then title, password and level select, run instead and return.
3. Particles and toasts, then the level's **`tick()`** (runs after the level ends too: endings play out here), then **`GAME.tick()`**.
4. Level over: stop. **`hold()`** true also stops the frame (scenes, respawns).
5. He moves: the level's **`move()`**, or the engine's `movePlayer()`, which asks the level for **`speed`**,
   **`onIce`**, **`wind`**, **`downTaken`**, **`beforeStep`**, and every ability in turn. **`grace`** (default 0) is
   how many frames after running off an edge a jump still counts: for levels played at speed.
6. The camera follows (**`camX()`**, **`camY()`**; views pull it out), then **`camera()`** has the last word.
7. The level's own world: **`update()`**; true stops the frame.
8. **`GAME.goal()`**: reaching the way on.

`draw()`, back to front: `preDraw` → `drawBackground` → water (back) → terrain (or `drawTerrain`) → in world space
`GAME.drawPickups`, particles, `drawWorld`, abilities' `drawBack`, the player, `drawFront`, view marks,
`drawWorldFront` → in screen space `drawFG`, `drawLight`, `drawGlow`, water (front), `drawWeather`,
`GAME.drawBanners`, the guide arrow (`GAME.guide()`), `GAME.drawHUD`, the level's `drawHUD`, the toast,
`drawCaption`, the view's bars, the pause button, `drawOverlay`, the pause menu, `drawTop`, `GAME.drawTop`, and once
the level is over, `GAME.drawEnd(t)`.

Other level hooks: `start(L)`, `key(e)`, `restart()`, `final`, `hideHUD()`, `hidePlayer()`, `hideToast()`,
`hidePauseBtn()`, `endDelay()`, `jumpLabel()`, `onSpring(s)`, `onGive(g)`, `onGone(g)`, `onSkim(x, speed, bounces)`, `skimOn(on)`. Game hooks: `id`, `titleSong`, `plannedLevels`, `testPlay`,
`opening()`, `newRun(n)`, `onBeginLevel(n)`, `onReset()`, `onPlayerReset()`, `drawTitle(t)` (**required**),
`menuBackdrop(t)`, `menuBars(t)`, `titleKey(e)`, `titleTap(p)`, `password(word)`, `morePasswords(i, rows)`,
`heroSprites()`, `vistaHint`, `floats`. A `LEVELS` entry: `L`, `num`, `name`, `hint`, `password`, `song`, `bridge`, `vistas`,
`build()`, `noJukebox`, `testStarts`.

What the engine needs from the game: `LEVELS` with one level or more, `GAME.drawTitle`, and an `SND` with `start`,
`sfx`, `setSong`, `rain`, `duck` and `toggleMusic`.

Key globals: `P` (the player), `K` (keys held), `LEVEL`, `CUR` (its `LEVELS` entry), `lv`, `mode`, `paused`,
`gameover`, `win`, `frame`, `camX`/`camY`.

## The music

Scott's brief (2026-12-20): sweeping and cinematic, leaving the Amiga behind; nearest inspiration *Tubular Bells II*.
His choices: a **hybrid** sound (recorded orchestra and made instruments together), and music that **changes on the
beat**, with **stingers** and **leitmotifs**. Not intensity layers.

What the score is for (Scott's, 2026-12-20): **each character is a theme that evolves as they do** through the story.
Barnes, Moon, Immortal and the planet each sound distinct, even where their stories rhyme; the planet's sound is its
own, as far from Moon's as Barnes's is from Immortal's. The music **ebbs and flows**: moments of pure adrenaline and
moments of pure, almost silent calm. A way to get there, offered by Claude and agreed: each character an instrumental
world as well as a theme (Barnes the orchestra and the electric guitar; Moon lighter, younger sounds; the planet the
least human ones), and the finale the first time everything plays together.

**Instruments.** Recorded: piano, harp, violins, cello, horns, flute, glockenspiel, tubular bells, timpani (struck and
rolled), from *VS Chamber Orchestra: Community Edition* (CC0), in `samples/` (made by `tools/samples.py`). Its
percussion is a kit, `samples/perc.js` (made by `tools/drums.py`): marching snare and rimshot, tenor drums, a giant
drum, bass drum, crash cymbals, a cymbal swell, shaker. A kit's drums are note numbers, played as recorded: the take
nearest the velocity's strength, a different take each hit, and softer than its recording a little darker. A few notes
of each are recorded; the rest are repitched from the nearest, and held notes loop. The acoustic guitar of level 1's morning piece is recorded too (`samples/acoustic.js`, by
`tools/guitar.py`; CC BY 3.0, see the README's credits), and darker the softer it's played (`touch`). Made in code: a plucked string
(acoustic guitar, its sound worked out from physics), an electric lead guitar with sustain (and `grit`, a tight distortion beside its smooth one), voices on *ah* or *oo*, a
bass, a pad, and the pulse under the kit: a kick and hi-hats. And **the synth set**: an analogue polysynth (brass,
strings, quick plucks, by its envelopes; `lite` for one oscillator), FM (an electric piano; bells), a drawbar organ
with a rotating speaker, a mono bass that glides between notes that touch, a drone, and a scrape (dry ticks of noise: wood on stone). All play through one hall reverb, a gentle compressor and a soft ceiling (nothing clips).

**Pieces** are in sections that loop, each with its own key and mode if it wants. Notes are `[beat, pitch, length,
velocity]`. A track can set its own `pan`, `late` (seconds) and `detune` (cents): Oldfield's two players, one
in each ear, on the same part or a harmony of it, are two tracks a few ms and cents apart. The game asks for a section; it changes **on the next bar line** (or beat, or the section's end) and the
notes still sounding fade, not cut. **Stingers** are short phrases written in scale degrees, so they play in the key
of whatever's playing, on its next beat. **Leitmotifs** are themes in degrees too: `MUSIC.theme('barnes', {key,
mode})` gives the notes in any key, for any track; a stinger can quote one. The header of `engine/music.js` has the
full notation.

**Arpeggios**: `MUSIC.arp(notes, {rate, pattern, octaves})` turns held chords into running notes, for any
instrument. **Strumming**: `MUSIC.strum(chords, shapes, hand,
{vel, seed})` plays chord shapes as a hand does, strokes crossing the strings, each ringing till it's struck again. **Calm**: a section's `sting` (0..1) sets how loud stingers play in it, so a near-silent section keeps its
stingers near-silent.

**Small sounds**: `MUSIC.tap(instrument, velocity, note, length)` plays one note at once, off the beat, for something that must sound the moment it
happens (a footfall, a leaf, a bounce on water). A stinger waits for the beat; a tap doesn't.

**Time** is the audio clock's, not the frames': notes are queued 0.2s ahead, so a slow frame never makes the music
stumble, and the frame never waits for the music (scheduling takes about 0.05ms every 25ms on average, under 5ms
at its worst). `MUSIC.spectrum(bins)` says how loud it is just now, low to high, and `MUSIC.seconds(piece, section)` how long a section lasts. `MUSIC.render(seconds, script)` plays the same music into a buffer, for tests and demos.

**The Playground test piece** (`game/score.js`): D major, 7/8, two acoustic guitars throughout, played as a person would
(`scPicked`, `scStrummed`: a hand's looseness in time and touch): one fingerpicked, left, one strummed, right. *dawn* (the fingerpicked guitar alone, a pad under it) grows into *walk* (bass, harp, the strummed guitar, a shaker,
then Barnes's theme on the piano, left, the cello shadowing it, with a soft kick) on the ground and ledges; *under* (B
minor, hushed) in the crawlway and the hollow, a low harp chord when he hides; *water* (strings, voices, Moon's theme
on the flute, right, a second flute a third below it) in the pool, a harp ripple when he goes in; *view* (Barnes's
theme on the piano in octaves, the cello under it, bells, timpani, voices, then two electric guitars with his theme,
double-tracked; the drums at full weight, a snare roll and a cymbal swell landing as the guitars come in) at the view,
where Moon's theme answers once on the flute. The way on: bells and horns. Each theme sits at or above what's around
it (the view's piano a little under the full band, which plays his theme with it). It's a test of the engine, not
the game's music.

**The synth-led version** (`playgroundSynth`, V in the Playground switches between the two at the next bar, from the
same section): a synth pluck for the figure, an arpeggiator and the mono bass in *walk*, Barnes's theme on the FM
electric piano (polysynth brass his shadow); *under* is near-silence (a drone, a bell now and then, 20dB and more
below the view); organ, a climbing arpeggio and Moon's theme on the real flute in *water* (an FM bell a third below);
two arpeggios, the electric piano with Barnes's theme, fast organ, the drums and guitars at the view. Cost: the busiest
moment renders at 1.6 times real time on the test machine's slow CPU.

**Immortal's pull, the psychedelic episode** (`immortal`; Scott's, 2026-12-20). Near the middle of the story Moon goes
through something bad that presents as bright, drug-like colour. Prog rock leads, the sixties woven through, and the
music shows the bad before it's understood. Five movements, each running on into the next: *lure* (72bpm, 4/4, E
dorian: a drone, a tanpura, the sitar with Immortal's theme, tabla, tape-darkened strings and flute; gorgeous, and
already a little out of true), *rush* (132bpm, 5/4: Hammond, gliding bass, drums and congas, the sitar circling the
head, the Moog with her theme, then fuzz guitar with wah and voices), *turn* (the drift rises through it: the harmony
slides down a semitone every two bars over a held E, echoes pile up, sounds run backwards), *collapse* (the tape stops)
and *after* (60bpm, near-silence, until the game moves on). Immortal's theme here is its lure form: sinuous, ending on
the note below home, unresolved. Her true theme comes later.

What it added to the engine: a section can have its own `bpm` and `beats` (movements); an instrument's `fx`: `lowpass`,
`wah`, `phaser`, `flanger`, `tape` (wavering pitch), `echo` (tape echo) and `pan` (sweeping side to side); `reverse:
true` plays its recordings backwards, timed so the strike lands as the note ends; **drift**, `MUSIC.drift(k, seconds)`
(0 true, 1 badly wrong: the whole mix wavers and sags in pitch, notes go a little flat, each by its own amount, and
echoes build), which a section can set as it starts (`drift`, `driftOver`); and `tapeStop` (seconds), the tape slowing
to a halt, its echoes dying with it. New instruments: a sitar (a buzzing plucked string, with sympathetic strings
ringing under it) and tabla, made in code; congas and bongos, recorded, in the kit (60 to 64). In the Playground: I
plays it (and I again goes back), `[` and `]` move the drift down or up a quarter, 1 to 5 jump to a movement at the
next bar. Each movement sets its own drift as it starts, so the keys are for exploring it. Cost: the *rush* renders at
1.5 times real time, about the synth version's view.

**The planet's theme** (`planet`; Scott's, 2026-12-20; act 1 sketched). Clear blue ice, awakened, not by choice.
What does a planet think? A million things kept in balance. So its music is cycles: short figures 3, 4, 5 and 7
beats long, each going round on its own, drifting in and out of step; when all of them land together, that's a
thought, and the notes they land on spell its theme. Its sounds stay near nature: struck and sung ice, wind, water
drops, a frozen lake singing (all made in code from how the real things work), with harp, glockenspiel and bells. F
lydian, but act 1 has no B at all (F G A C D E: open and harmonious). B is Immortal's note (her theme opens on it), and we don't know her
yet; it arrives with her in act 2, the next step in the planet's chain of fifths (F C G D A E, then B), a note its
world never had. The theme rises in fifths (F C G D), holds the D, falls to A and lands on a high C. Its arc: indifference (act
1), obsession (act 2: one cycle fixed on Immortal, butting at her note; it should make you wince, not laugh; and
under it the fear of losing the mind she gives it), letting go (act 3: the cycles land together and stay; the theme
whole, resolved on F). The psychedelic palette belongs to the planet (its senses, flooding Moon); the lure's melody
stays Immortal's. L in the Playground plays the sketch. A piece can say where its cycles land together (see
`plCycle` in `game/score.js`).

**The darkness** (`darkness`; Scott's, 2026-12-21: the last level of act 1). The planet's act 1 is the game's
opening, cold but slightly cosy; this takes it and lets the darkness in. *dusk*: its bright notes cloud over one by one
(A, E, D each go flat: F lydian into F minor) and its cycles keep turning, but the thought never comes (one lands a
beat late). *quarrel*: Barnes's theme (cello, then piano, left) and Moon's (flute, right, quicker each time) argue over
the planet's cycles and a quickening heartbeat on the timpani, the planet a little out of true under them. *gone*:
Moon's theme breaks off after three notes; Barnes calls twice on the piano, the second further off, and nothing answers;
the cycles stop one by one. *alone*: only wind, nearer now, until the game moves on. Still no B. N in the Playground.

**Who plays whom** (Scott's, 2026-12-21). Each theme must be learned early, plainly, before it's varied. Barnes is the
piano (the cello his shadow), in the left ear; Moon is the flute, in the right. They don't swap. The title introduces
them: Barnes's theme whole on the piano, then Moon's answering on the flute: the duet the darkness turns into a quarrel.
The game opens with both of them in a verdant field, no threat from the planet yet: their themes play there
unhindered, Barnes a little hesitant, Moon rushing off (not far).

**Credits.** The recorded instruments are from *VS Chamber Orchestra: Community Edition* by Versilian Studios (Sam
Gossner, Simon Dalzell, Elan Hickler), released CC0; its piano is Simon Dalzell's (Ivy Audio). CC0 asks nothing, but
they ask to be credited, and the game's credits should name them.

## Changed since the copy

- **HOMEBOUND 2's story taken out** (2026-12-20): the heavenly voice and the old voice (`vistas.js`), since HB3
  puts no story voice on screen; the Garden's carrying poses (`hero.js`).
- **Terrain in tiles** (2026-12-20, Scott's go-ahead): `engine/terrain.js`, above. A level larger than HB2's Lost City
  (16000×4800, 293MB as one canvas) runs in 10MB at most, its worst frame 6ms while the camera climbs fast. The
  Playground is painted in tiles, the same picture as painted whole, pixel for pixel. `paint.js`'s `hex()` now reads
  each colour once (painting reads the same few thousands of times).
- **Optimised** (2026-12-20, Scott's: the base engine smooth before it's changed). Measured first, on HB2's twelve
  levels and the Playground (headless Chromium, the canvas flushed every frame so each frame pays its own cost):
  `update()` costs under 0.2ms a frame, and the engine's own drawing little. The heavy frames (16 to 20ms) were HB2's
  level art, painted dot by dot every frame; none of it came across. What changed:
  - **The frame loop** (`core.js` `loop()`): a refresh within 3ms of a 60th of a second counts as exactly one update,
    within 1ms of a 120th as half, and nothing is drawn unless something was updated. Before, at 60 Hz a quarter of
    refreshes held the picture and the next jumped two steps (about 1,700 hitches a minute); now none. At 120 Hz
    half the draws repainted an unchanged picture; now none. Other rates (50, 75, 144, 30 Hz) keep real time.
    `tests/loop.js` checks every display.
  - **Text** (`px`, `pxs`, `textW`): each letter parsed once (`glyph()`), and on whole pixels each row's lit run drawn
    as one rectangle: about a third less time a line.
  - **Water's surface** (`water.js`): drawn in runs of one colour and height, not pixel by pixel.
  - All three proved by parity: the Playground identical in every scenario, and the same text and water changes on a
    copy of HOMEBOUND 2: its twelve levels identical too.
  - The Playground's own sky, painted once instead of every frame: its frame from 7.2ms to 1.0ms.

## Painting levels so they stay smooth

What the measuring showed, as a rule for every level: **paint once, copy every frame.** Anything that doesn't change
from frame to frame (skies, far scenery, glows that only drift) is painted into a canvas when the level is built, or
the first time it's needed, and copied with `drawImage`. A loop of `fillRect` or `plot` over the screen every frame
is where HB2's slow levels spent their time (the Lost City's glow, the Garden's bokeh). Depth's baked layers
(`depthLayer(z, fn, {baked: true})`) do this for pictures that blur.

## Left behind in HOMEBOUND 2, on purpose

Borrow from there when a level needs it; never copy HB2's `game/` whole.
- **The sound**: the synthesiser and sequencer (`game/audio.js`), the songs (`game/score.js`). HB3 wants a
  sweeping, cinematic sound, not the Amiga's, and has its own (`engine/music.js`). HB2's sound effects are the
  place to start when HB3's are made.
- **The level kit** (`game/kit.js`): shoals, weed to hide in, footsteps by ground, spouts, stones and sockets, the
  seal and seesaw puzzles. Patterns worth taking one at a time, when a level needs one.

- **The tests' tools**: `parity.js` (before and after a change that should alter nothing, frame for frame) and
  `reach.js` (every move from every spot: where a player can get stuck). Both are the next tests to bring across.
- Jelly, her chute (the worked example of an ability: `game/jelly.js`), the title, the jukebox, the cards.

## Still open

The order of work after this (from the engine breakdown, 2026-12-20):
1. **Two playable bodies.** Moon is playable in a couple of levels (Scott's, 2026-12-20), so the engine must carry a
   second character: his own sprite, size, physics and abilities. Today everything assumes one player, `P`, drawn
   as the spaceman. The biggest change, and the one the story leans on. Prove it in the Playground first.
2. **The tether**: the kite, Barnes steering and Moon flying. Then **enemy families**. Each in the Playground first.
3. **The screen: keep 320×200 or grow it.** Open (Scott's: HB3 should feel like an evolution while the code stays
   efficient). A larger canvas touches every piece of art and the menus; depth already reaches past pixel art
   (Bible Rule #7) without it.
4. **The sound.** The music engine is in (The music, below). Still to do: the real themes and each level's music,
   sound effects (silent but for the stingers), rain.
5. **The gold helmet** (bible section 3): the helmet's colours in `hero.js`'s palette.
6. **Pickups and score**: the engine still keeps `orbs`, `score`, `unlocked` and `nagAt`, HOMEBOUND 1's. Take them out
   once nothing needs them.

## Testing

`tests/` holds Playwright scripts that load the real game in headless Chromium and drive its frames directly.
- `playground.js`: the title draws; each stretch of the Playground works (ledges up and dropped through; the crawlway
  stops him standing and lets him through crouched; hidden in the hollow; wet in the pool; the view taken and given
  back; the way on reached); random play throws nothing. Run it after any code change: `node tests/playground.js`.
  Passing: every line `PASS`, the last `[]`.

- `parity.js`: for a change that should alter nothing (a tidy-up, an optimisation): record before, record after,
  compare. `node tests/parity.js tests/out/before.json` on the old code, `.../after.json` on the new, then
  `node tests/parity.js --compare tests/out/before.json tests/out/after.json`. Passing: `ALL SCENARIOS IDENTICAL`.
  It plays the Playground's stretches, the title, the password screen, the level select, the pause menu and the
  end, and keeps a trace of the state and a hash of the screen. Add scenarios as levels and mechanics arrive.
- `loop.js`: the frame loop against displays at 60 Hz, a little off it, with a jittery clock, 120, 144, 75, 50 and
  30 Hz. Run it after any change to `loop()`. Passing: every line `PASS`.

- `terrain.js`: tiled terrain: the Playground in tiles the same picture as painted whole at 300 camera places; a level
  bigger than the Lost City walked and climbed through, its tiles under the limit and every frame under 16.7ms.
  Run it after any change to `engine/terrain.js`. Passing: every line `PASS`.

- `view.js`: the view drawing back (`engine/view.js`), in every level: out, walked about in, to somewhere else, and
  home, with nothing left behind. Run it after any change to `engine/view.js` or to `draw()`. Passing: every line
  `PASS`, the last `[]`.

- `music.js`: the music. **Only when it's needed** (Scott, 2026-12-23: "Why would you need to test that every time on
  music that hasn't changed?"): new or changed music, check that piece; a shared instrument, the pieces that use it; the
  music engine, everything, once; anything else, not at all. Offline: every recorded instrument loads; leitmotifs come out right in any key; section
  changes land on bar lines; stingers start on a beat, in key; no clipping or clicks; wide in stereo; the drums play where they're written
  (none underground), every hit on the beat; the piece builds. In the game:
  the sections follow him through the Playground and hiding brings its stinger. Writes `tests/out/music.wav` to
  listen to. Passing: every line `PASS`, the last `[]`.

- `touch.js`: phones, upright and sideways, with two real fingers: the buttons, the slide, the skim, the eye-plant. Run it after anything new to press. Keys can hide a move that thumbs can't make
- `jukebox.js`: the jukebox (`game/jukebox.js`), by key and by touch, listening in real time: about 40 seconds. Run it after any
  change to the jukebox, or to a section's name or length. Passing: every line `PASS`, the last `[]`.

- `level01.js`, `level02.js`, `level03.js`: each level, played start to finish by a bot, and everything in it that matters. Run a level's after any change to
  it, and all three after a change to the engine's movement. Passing: every line `PASS`, the last `[]`.

- `ride.js`: The Ride: that every kind of player gets down, that playing it well is faster, and that the slab waits. Run it after any change to its figures
- `skim.js`: the skim, floating, and the boots on water (`engine/player.js`, `game/boots.js`): what it crosses, that he's never under, that he can always get
  out. Passing: every line `PASS`, the last `[]`.

- `log.js`: the play log (`game/telemetry.js`, MEASURING.md): off in tests, with `?nolog` and with no address; its
  rows, posted to a stand-in (nothing reaches a sheet), checked one by one, and nothing personal in them. Run it after
  any change to the play log or to what it reads (`mode`, `CUR`, `P`, `frame`, `gameover`, `paused`, `testRun`,
  `VIS`, `K`). Passing: every line `PASS`, the last `[]`.

Screenshots and traces go to `tests/out/`, which git ignores.

## Stone (added for level 5)

- Two made instruments in `engine/music.js`: `stone` (a slab, struck; `sub: true` for a boulder, `body` for more of what a phone can play) and `grind` (rock rubbed on rock; `sung` for how much of it's a note).
- `SND.hit(name, how hard, which)`: one sound, at once. What it sounds like is in the score (`SCORE_HITS`). Levels never call `MUSIC` for a note.
- A section can say `quick: true`: changes into it and out of it come on the next beat, whatever its piece says (the Ridge's chase).
- A piece can say `whole: true` (its sections only change on a bar line) and `breath: true` (a level can move in time with it: `SND.bar()`, 0 to 1 through the bar).
- `stone` and `grind` can be `tuned: true`: they ring true, and can carry a tune.
- `LEVEL.top`: how high the camera can go, if there's more to a level than its top edge (less than 0).
- When the view draws back, the engine draws the background back with it, just as much, in every level. A level's `drawBackground` only has to cover `viewBox()` (left, top, right, bottom), which is more than the screen then. `viewFar(fn)` is for what's too far off to shrink: the stars. `tests/view.js` checks every level: the same size as his plane, no jump as it starts, nothing left bare.
