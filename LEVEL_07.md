# Level 7

## As built, the whole level (2026-12-29. Waits for Scott's verdict)

"Ok, enough of the playground business (that menu screen looks awful now). Let's just actually build the level, and don't forget the warring mountains in the background, I am most intrigued as to how you're going to represent that?" (Scott)

One level on real ground, from where Rocks leaves him: `game/level-07.js`, `game/level-07-land.js`, `game/level-07-art.js`; test `tests/level07.js`. LEVEL 7 on the title (7 on a keyboard). Everything here that isn't in quotes is Claude's, for Scott to judge. The Playground rooms described further down are now in it, unchanged as puzzles; their own files are gone (git has them).

1 The Step, 2 What's Under It, 3 The Squeeze, 4 The Gully, as below. Then:

- **5, The Pool.** Under a hanging tongue of ice, so he can't leap. The water's 714 across, and a skim doesn't reach. A rock stands just under the surface near the start, and lumps fall off the ice on to it, sit there, and break up. A big ball (30 or more) glides out and lodges on it; a skim carries him to it, and it flings him on, right across. A small one melts, and another drops. The current brings him back, so nobody's stuck.
- **6, The Edge.** A ravine, and the mountains on the far side of it. Moon hops down, pushes a little snowball off the edge, nearly goes with it, and laughs. Barnes shakes his head: no. He holds him tighter, and Moon's quiet from then on. And Moon was right. A small ball breaks up on the way down, and only brings a little snow. A big one (34 or more) rolls all the way, growing, to the foot of the mountain; there's a silence; and all its snow comes down, and fills the ravine level. If he's down in it, it lifts him out.
- **The end.** That mountain was holding its own against the other. Bare, it comes over. A giant gold tendril comes up out of the snow, and holds it. Barnes walks on, and doesn't look round. Moon does.

**The warring mountains.** Not creatures: "It has to feel like the planet moving, not a creature." Each is one great piece of rock, drawn a few rows at a time, so it can lean, slowly, and the lean starts at the foot and reaches the top last. One leans on the other; snow comes off where they meet; they grind; the other gives, then heaves from underneath, and drops. The thud's heard most of a second late. They look like any far range till one of them moves, and there's more of them the higher he climbs. It takes 21 seconds to go round.

**Evening** comes as he goes along: morning at the start, rose and violet at the edge.

**Not in yet:** its own music (it borrows level 6's), and a proper art pass on the foreground. Ball wear on bare rock, and bursting when dropped, were never needed.

---

# The handover (2026-12-28), and the rooms as they were first built


For the chat that designs level 7. Written 2026-12-28, the day Scott finished level 6 on his phone: "It works. Let's crack on with the next level." (Nothing was built then.)

## Decided (Scott, 2026-12-28)

He was offered three ideas for the one new thing (the Sling, the Dare, the Snowball), and asked whether the Creepers could be the only thing that strikes, and whether the path breaking behind him could go. His answer: "1. Sling is too much like HB2 (it had a form of sling). I prefer the snowball, feels like a continuation of what we've started in HB3. 2. Yes. 3. Yes."

- **The one new thing: the snowball.** He rolls it, and it grows as it goes. The question's always how big.
- **Only the Creepers strike.** The Airborne's first strike moves to a later level, still to be chosen (14 is proposed).
- **The path doesn't break behind him.**

Where this disagrees with the handover below, this is right.

## The rooms (Claude's sketch. Scott, 2026-12-28, asked if he was happy with them and whether to build the first: "Yes, build The Step in the Playground")

The rule: it grows on fresh snow and leaves a bare track, wears down on bare rock, and bursts if it's dropped. A laden fir always drops another, and the snow fills in again, so he can't run out.

| | Problem | Answer | Old skills |
|---|---|---|---|
| 1 Step | A ledge too high, even off the ball | Roll it away from the ledge first, to grow it | A boulder as a step (5) |
| 2 What's Under It | The Step again, but the biggest ball leaves him short. A door of roots under the ledge, and no eye-plant to be seen | The ball's a shovel: the plant's under the snow, up the bank. Uncover it, and Moon opens the door | Moon on an eye-plant (1, 2) |
| 3 The Squeeze | A low gap, and a high ledge past it. The ball he needs over there is on this side | He sends the ball through the gap, a snug fit; slides through after it; and grows it on the far side, where the snow's deep | The slide (3); a boulder as a step (5) |
| 4 The Gully | A crack too wide but at a full sprint, and Creepers all the way to it: the first strike. Each knock breaks his run | Take a big ball in. They steal it, and squabble over it; and while they've got it, sprint, and leap | Reading a strike (2); the sprint (3) |
| 5 The Pool | Water too wide to skim | Send the ball in first, and skim to it | The skim, and landing on what floats (4) |

The Drop (a see-saw, and two ledges) is gone: "Yes, build What's Under It and drop The Drop" (Scott, 2026-12-28). The ending isn't settled, and mustn't be a second Ride.

### 1, The Step, as built (Scott, 2026-12-28: "I like the snowball trick, you don't need the second snowball to turn up. The idea is clear from the first one. This is great. Now let's find a sneakily deceptive way to make use of it")

On the title, THE STEP, LEVEL 7 (7 on a keyboard): `game/study-step.js`; how the ball works is `game/snowball.js`; test `tests/step.js`. Plain drawing, not the level's art.

- He pushes the ball by walking into it. It rolls down slopes by itself, and whoever stands below it holds it. He can hop over it, and stand on it.
- The ledge is 93 pixels above the ball's side of it, and he jumps 72. The ball starts 16 across, and stops growing at 46. About 30 gets him up; Moon cheers at 34.
- Nothing else shows him: the lump that used to roll down the bank is gone.
- The rest is as the rule above says, but for two things not in yet: wearing down on bare rock, and bursting when it's dropped. This room doesn't need them.

### 2, What's Under It, as built (Scott, 2026-12-29: "It does land though you may want to give it a little animated jiggle, to catch the unsuspecting players’ eye. Also perhaps making the rolling snowball more of an Indiana jones style threat? That could be fun." Of the leaf-tips and Moon's lean: "Just right." Is it a yes, and build The Squeeze next: "Yes please." The jiggle and the chase wait for his verdict)

On the title, THE SECOND ROOM, LEVEL 7 (its name would give it away); and The Step runs straight on into it. `game/study-under.js`, test `tests/under.js`. Plain drawing, not the level's art.

- The same bank, ball and ledge as The Step, on purpose. The ledge is higher: from the biggest ball he's 15 pixels short.
- The plant's far enough up the bank that a ball big enough for The Step hasn't uncovered it.
- Fair, because: the ball strips the snow as it goes; a door has always meant an eye-plant; there's a hump in the snow with leaf-tips showing; and he starts above it, so Moon ducks and leans to it as he goes by. Moon doesn't cheer the ball here.
- Uncovered, it stands up on its stalk and looks at him, and stays up if the snow comes back. When Moon's pressed it, the view goes to the door to watch it open, and it stays open.
- **It jiggles:** it shakes the snow off as it comes up, and gives a wriggle every couple of seconds till it's pressed.
- **The chase:** once the view's been to the door and back, the great ball he's made shakes, and comes down the bank after him. It's a run to the door, a few seconds long, and it bursts on the rock behind him. If he keeps running it's always just behind; caught, he's bowled over once (44 pixels), it goes on by, and nothing's lost. If he's already let the ball past him to the bottom, there's no chase. Kept short, so the ending still has room to be bigger.

### 3, The Squeeze, as built (Scott was asked if it works now, if the chase in the second room is right, and, "if it's a yes to both", whether to build The Gully. 2026-12-29: "Yes, build The Gully with The Theft in it". Taken as a yes to both)

On the title, THE SQUEEZE, LEVEL 7; and the second room runs straight on into it. `game/study-squeeze.js`, test `tests/squeeze.js`. Plain drawing, not the level's art.

- **The ball always fits.** Scott, 2026-12-29: "The snowball should not be allowed to get too big to fit through the squeeze. That's a fundamental flaw in what is otherwise a fun twist in the snowball theme." (As first built, a ball rolled down deep snow got too big and burst on the rock, and he had to clear the snow with a slide first. Gone.)
- There's only a dusting of snow on this side, so the ball comes to the gap a snug fit, however it's rolled about, and goes through. It grows again as soon as it's past.
- The gap's too low for him to stand in: he slides after it, or crawls.
- Past the gap the snow's deep, and there's The Step's high ledge: there he grows it, and climbs.
- He can go through the gap both ways, so if he goes first he can come back for the ball. The ball, once through, stays through.
- Sliding or crawling still takes the snow off where he goes. Nothing depends on it now.

### 4, The Gully, as built (waits for his verdict)

Scott, 2026-12-29: "Yes, build The Gully with The Theft in it". On the title, THE GULLY, LEVEL 7; and The Squeeze runs straight on into it. `game/study-gully.js`, test `tests/gully.js`. Plain drawing, not the level's art.

- **The lie:** the first three shrink from him, as they have since level 1. The first in the gully draws back too, and this time it's winding up. Drawing back is their tell from here on, with the planet's sound, and a brighter brown. After it, the first three aren't afraid of him any more either: they lean at him.
- **They can't throw him back out.** BIBLE.md: 48 pixels at most, then nothing touches him for a second and a half. So what a knock costs him is his run. (The sketch had them shove him back out; that would have broken the rule.) Step back when one winds up, and it misses.
- **The crack** at the far end needs a full sprint. Without the ball he never gets the speed. There's a step up out of it, and they leave him be down there.
- **What it looks like he should do:** fill the crack with a snowball.
- **The Theft:** the ball's no sooner in than they have it off him, all ten, up over his head, and squabble over it. While they've got it, they haven't got him.
- **How big:** a ball rolled straight in is crushed before he's there. Taken up the bank first, it gives him the time, and two seconds and more to spare. Moon cheers when it's big enough.
- The leap can be made from anywhere in the last 31 pixels. (At full tilt the boots carry him a little further: only here, so far.)
- Over, they drop it and come after him, and fall short.
- Another ball always drops off the fir, and the snow comes back.

**To settle in the rough level:** he has the boots by level 7 (LEVELS.md), but only The Squeeze has them so far. With them on in the second room he could slide over the buried plant, and a slide takes the snow off. So there the plant has to be too deep for a slide, or lie where he can't get up speed.

## What the level has to do

| | | Whose |
|---|---|---|
| **Where** | Mountains, up 2. It starts exactly where level 6 leaves him ("We start exactly where the previous level ends") | Scott |
| **Leads to** | Level 8, the shelter: one quiet level, a warm still night, nothing strikes, and Moon's second runaway | Scott |
| **Her** | Immortal's back, and stronger: a giant gold tendril holds up a mountainside. The player sees it, Barnes doesn't (BIBLE.md, how she comes into view) | Scott |
| **The planet** | Creepers strike for the first time, after six levels of acting scared of him. So do the Airborne | proposed |
| **Moon** | Nearly falls, and laughs | proposed |
| **Barnes** | Frightened, holds on tighter, says no to him for the first time. He's wrong to, and it's the first real reason Moon has to go | Claude's; Scott to judge |
| **The player** | Chooses a route while the path breaks behind him | proposed |
| **Must have** | One new thing, and at least two old skills that only work together | Scott |

## What's wrong with that, to settle first

1. **There's no new thing to play yet.** "Long climbs" isn't one. Creepers, Airborne and a breaking path are three, and the rule is one.
2. **A path that breaks behind him** was level 3's last run.
3. **He's at the bottom.** The Ride ends in a dry, snowy valley, lower than the lake. "Higher" needs a reason, and a climb that isn't level 5's.
4. **The time of day.** Levels 4 to 6 are one morning. Level 8 is night. So level 7 has to get him there, travelling, not by a fade while he stands.
5. **Two families were skipped.** LEVELS.md has Roots and Puffers first met in level 6. Neither's in it. Roots are due to strike in 9 and Puffers in 14, and every family's met harmless first.
6. **Her tendril mustn't solve his puzzle.** If the player has to use it, Barnes has seen it.
7. Still owed, "only once level 6 works", and now it does: one small earlier-skill moment each in Lake and in Ridge.

## What six levels have taught

Most of these cost a rebuild.

- **Puzzle first, story second.** "We've become too story obsessed, and forgotten this is meant to be played." Three levels were thrown away or remade because they'd nothing to work out: "just a repeat of the previous level", "a tech demo for skimming", "no challenge, no puzzle".
- **The room has to tell him what to do, without words.** The commonest thing he says is that he didn't know: Lake's log, Ridge's last crack, level 6's Step, Door and Sinking. He'd even solved the Sinking the day before. So each room acts out its own answer, over and over, and stops just short of doing it (a stone lands on the see-saw; the boulder hops towards the hole).
- **Each puzzle asks for a different move.** "We play the same trick multiple times... can we be a bit more inventive here?"
- **The end is the hardest and the best.** "It's an anti-climax." The Ride fixed that.
- **The right answer always works.** The Sinking ignored a good jump four times in ten. Test with a clumsy player, at every moment of the beat, as well as a perfect one.
- **Nothing pushes him away from the answer.** "Moon pushing against me made me feel I shouldn't go that way."
- **Few zooms,** and the camera never hunts.
- **It looks natural.** Rock, roots and splintered wood; no straight edges. The ground starts as the last level's, to the pixel, and only changes as he travels.
- **The music's its own score file,** heavy, low and tuneful, and it changes with the place.

## How to work

1. **Agree the idea in words.** One new thing, then 4 or 5 rooms. For each room, one line each: what he sees, the first thing he'll try and what that does, the answer, how the room shows it, and which old skills it needs. Say which room is weakest.
2. **Build one room,** the one everything depends on, in the Playground. Scott plays it. Then the next.
3. **Then the level,** rough. Then the ending. Then art, then music, each on his word.
4. Before showing him a room: could someone who's never seen it, or has forgotten, solve it from what's on the screen? If it needs explaining in the chat, it isn't finished.

Tell him about worries only if they're genuine: "bugs or inconsistencies in logic or story or contradictions to the official documentation".

## Where to start in the code

- Levels 1 to 6 share one ground, `F1`; each has a `-land.js` that carries on from the last. Copy the shape of `level-06-land.js`, `level-06.js` and `level-06-art.js`. ENGINE.md says how it fits together.
- Reuse: `blow.js` (loose boulders, slabs, see-saws, doors, sluices), `ride.js`, `level-06-stone.js` (`l6Slab`, `l6Set`, `l6Roots`), `level-05-art.js` (the carved rock), `mountain-art.js` (snow, ranges, light), `level-05-stone.js` (the breath).
- Look before showing him: `node tools/tour.js` takes pictures all along level 6, and `tools/sheet.py` puts them on one sheet. Copy them for level 7.
- Tests: `node tests/level06.js [part]` is the pattern (each part a short, played proof). Run two or three suites at once at most. `tests/music.js` only when the music changes.
- Phones first: he plays on one. Test at `WIDE=1560` as well as the usual width.
