# Level 6: Rocks

**The puzzles are approved** (Scott, 2026-12-28, of the last of them: "It's working"), **and he's played it through on his phone with its art and music in: "It works. Let's crack on with the next level."** Code: `game/level-06.js`, `level-06-land.js`, `level-06-art.js`, `mountain-art.js` (the mountains' look, and the way there), and `game/blow.js` (how a blow works, shared with the Playground's rooms). Test: `tests/level06.js`. The name's Scott's: "The level title should be ROCKS". It replaces the third lake level, which was cut on 2026-12-26 (Scott: "I also wonder if we don't need another lake level. What we actually need is the start of the mountains"). That one, "Teeth", and its puzzle rooms are in git, at `828575f`.

## What's agreed (Scott, 2026-12-26)

- **It's for playing first.** "We've become too story obsessed, and forgotten this is meant to be played."
- **It brings back what he's learnt.** At least two old skills working together, and one new thing (`LEVELS.md`, "What he's learnt comes back").
- **The new thing: a blow moves everything that's loose.** The stone giants fight in the background, and each blow shakes the path. At first it's a danger. Then the player learns to use it. Each blow is seen and heard coming, so it's always fair.
- **A few minutes of being properly stuck,** on the biggest puzzle. (Agreed for the old version. Carried over.)

## The level, as built (2026-12-27)

Scott, on the last of the Playground rooms: "That's it, now let's build the actual level. Rough it out for me, and we can fix it there and then go for an art pass".

It climbs all the way to the brow, and then it's down the far side. The blow comes once a bar of the music (230 frames, just under four seconds), all the way through, and louder the higher he gets.

| | What's there | What it takes |
|---|---|---|
| The first boulder | By itself on the path. It leaps on the blow | Nothing. He sees the rule before he needs it |
| 1 Step | As in the Playground | One move |
| 2 The See-saw | The boulder comes down by itself, over and over, on one end of a long slab. A gap, and a ledge past it | Standing on the other end. No sending, no climbing |
| 3 The door | As in the Playground | Moon on a bud (2); one move |
| 4 The pool | A hill to run down, and water too wide to jump, with the current against him till he's halfway, and then with him (the Lake's rule) | The skim (4) |
| 4 The Sinking | A deep basin, walled in. A spring runs into it, and out by a hole in the floor. The boulder's on the near end of a long slab; there's a rock by the far end | The see-saw the other way about: he jumps off the rock, down on to the end that's up, and it's the boulder that's flung, into the hole. The water rises, and him with it |
| 5 The big one | **Down:** a basin, a sluice gate in the wall, the bud that works it, one boulder, and a hole. **Up:** on a shelf, a slab with a boulder on it, and a see-saw a good run away | Moon on a bud (2), where the boulder goes (Step), the hole and the water (The Sinking); then a boulder sent over his own head, and a sprint (3) to beat it to the see-saw |
| The brow | The giants, close. The view draws back (the only time). Moon's down off his father's back and out on the end of a slab, to watch. A blow cracks it; the next breaks it loose | Nothing. Step on, and stand |
| The Ride | Down the far side, on the slab | His weight tips it, as it's tipped every slab in the level |

**The big one, down in the basin.** Everything The Door taught says the boulder goes on the bud, as Moon can't stay on one. Here that's the wrong answer, and it shows him so: the gate flies up, the water pours in, along the floor, and straight down the hole; and the bud's on a hump, so the next blow has the boulder off again. The boulder's for the hole. Then Moon's few seconds on the bud are enough, because what comes in stays in; and once there's a little of it, the gate floats. It's the one place in the level where it's Moon who does it.

**And up on the shelf.** Step's move sends the boulder over his head, on to the near end of a see-saw. He's got to be on the far end when it lands. It goes high and slow (two seconds), so he can be a third of a second late in setting off, and still be there first. Miss, and it comes back on the next blow, for another go.

**No traps:** the boulders never leave their places; the pool takes him back to the side he skims from, or on to the far side; the basin's boulder is always there to be flung, and once it has been, the water's up for good; the same in the big one, and any water Moon's let in stays, however little; the race's boulder always comes back; a door that a boulder's opened stays open.

**Claude's, for Scott to judge:** the big one, all of it; the current in the pool; Moon watching from the slab.

## What changes next (agreed by Scott, 2026-12-27)

Having played it: "The blocks on the pivoting ledges, I do like them, but we play the same trick multiple times (move stone right, stand on stone for final high jump) can we be a bit more inventive here? And that last run of boulders boucing on the ground, I just run under them and get to the end of the level. No real idea what the challenge is intended to be here? It's an anti-climax, that's for sure". And, to all three below: "Yes to all three, build The Ride first".

1. **The Ride takes the place of the run.** One blow too many breaks loose the slab they're standing on, and it goes down the mountain with them on it. It finishes the level's idea: first a boulder's loose, and then it's the ground under him. **He always survives it; playing it well makes it faster and smoother.** Scott, having tried it by itself: "Put The Ride into level 6, build The See-saw next". **In the level** (`game/ride.js`, `tests/ride.js`). It goes down into a valley well below the lake, and dry.
2. **The See-saw takes the place of Thrown.** He's been getting out of the boulder's way; here he lets it land on the other end of his slab, and it flings him over a gap. Scott, of the one in the Playground: "Yes, put The See-saw into level 6". **In the level.** The boulder's on a shelf that leans, so it comes down on the slab's near end by itself, every second blow, for ever: nothing's sent anywhere, and nothing's climbed. Three pebbles on the far end are flung first, and land on the ledge, so he sees what it does, and where to. How far out he stands is how far he goes: the last third of it's enough. Short, he's in a dip he can climb back out of.
3. **The Sinking takes the place of the pool's puzzle.** Everywhere else he wants to keep the boulder; here he gets rid of it. Straight into the level, at Scott's word: "just pop it into level 6, don't worry about playground". Scott: "The Sinking works". **In the level.** It was going to be knocked into the water and the pool would rise. But "send the boulder into a hole" is The Door again, so it's the see-saw turned about instead: last time the boulder threw him, and now he throws the boulder. It's told by the water: a spring runs in, and it all goes down the hole. A hop on the end of the slab only makes the boulder jump, and that's the hint: come down from higher. The view holds the whole basin.
4. **The big one's made again, last**, out of those. Step and The Door stay as they are. Scott: "The Sinking works, now rebuild the big one". **In the level.** Scott: "It's working" (how it goes is above). While it's being judged, the title has a way straight to it.

**The Ride, as built.** One idea: **where he stands tips it**, as with every slab in the level.

| He | It |
|---|---|
| goes forward | goes faster; but its nose is down, and a rock stops it and pitches him forward |
| goes back | lifts its nose, and rides over a rock with a kick |
| is level with the ground as it lands (off a ledge, or after a blow) | is off again faster. On one end, it's slowed |
| jumps | goes on beneath him: that's how he's over a trunk |
| jumps right on the blow | comes up with him, high |

Moon's at the front, having the time of his life. If Barnes is swept off, Moon digs his heels in and it waits, on the screen; run on ahead of it, and it comes and gets him. Test players: a good one's down in 37 seconds without a knock; a late one 42; one who only leans forward 52; one who stands still 85.

## The art pass (2026-12-28)

Scott: "This is where we leave the lake behind and move on to the mountain scenery. Water obviously plays a key part, so the background needs to reflect that, but we're definitely moving on to snowy territory. / The background needs to smoothly transition, so we start in one place and end up somewhere else. / The foreground needs to foreshadow the cold to come". And, while it was being made: "Don't forget depth when constructing this level".

- **The place** is the head of the lake: water between cliffs, with falls coming down to it off the snow. Firs stand where the willows did, and there's ice on the water.
- **The way there.** Nothing fades. Each range of the lake runs out, and the mountains' begins past it, the farthest first, as he travels. The farthest peaks of all, and the giants, come up over the horizon as he climbs. It opens on exactly the picture level 5 ends on (tested).
- **One number, how cold it is,** runs from 0 where he starts, to 0.6 on the brow, to 1 at the bottom of the Ride. The light, the water and the far things follow it (`mtCold`, in `game/mountain-art.js`). The ground has its own (`mtLand`, below).
- **The cold to come,** in the order he meets it: ice at the water's edge; icicles; a few flakes; then snow in patches, and at last nothing but snow. The flowers thin out.
- **Depth.** Eight distances: the far peaks, the giants, four ranges, rocks in the water just behind the path, and the tops of firs and snowy rocks close in front, out of focus. Nothing in front ever crosses a puzzle or the Ride (tested).
- The basins have rock behind them now, not the lake. The Ride's trunks are fallen firs.
- No breath on the cold air: his helmet's sealed.

### Second go: nothing made, and the ground (2026-12-28)

Scott: "visually the tilting levels need to look natural, right now they appear man made - in fact that goes for all of the bits in this level that have been introduced. Also the scenery (the ground and the grass, etc...) needs to visually match the previous level until it transitions to snow covered, then it can have its own look".

- **The slabs and see-saws** are slices of the Ridge's own rock, come away: thick in the middle, broken at the ends, turf on top, roots hanging out. Each lies across a boulder that's sunk in the ground.
- **The rock** of every wall, ledge and basin is the Ridge's as well: carved, in folded beds. The shelf is an outcrop with a narrow waist.
- **The doors** are roots, as they are in level 2 wherever there's an eye-plant. The first is a curtain of them in a cleft of the rock. The sluice is a cave stopped with a knot of them.
- **The holes** are sinkholes; the spring's a crack; an eye-plant sits in its own roots, not on a plate.
- **The Ride:** the slab's the same rock under snow. The trees have snapped, with splinters, and so have their stumps. The rocks are boulders with snow on.
- **The ground** is level 5's, to the pixel, until just before the top of the first basin. Then the snow comes in patches. From the top of the big one it's snow, all of it (tested: `cold`).
- What's painted moved nothing: how it plays is as it was. Code: `game/level-06-stone.js`.

### The sinking, taught (2026-12-28)

Scott, of the sinking: "Got stuck here". And: "By stuck, I mean I don't now how to get the boulder onto the hole". Nothing in the room said.

- **It shows him.** Each blow shakes a stone loose. It drops on the end of the slab that's up, and the boulder hops towards the hole, and back. A stone isn't heavy enough. He is. (None falls while he's under it.)
- **That end of the slab's** bare, pale rock, where they've been landing.
- **The hole** has the whole surface turning round it, and going in, so it can be seen from across the basin.
- **It's forgiving.** Coming down off the rock at all does it, stepped or jumped, at any moment of the beat. Before, stepping off never did, and a jump failed about four times in ten, whenever the boulder was in the air (`BUGS.md`).
- The arrow, if he stands still, points to the rock; and from the rock, to the end of the slab. Tested: `taught`, `sink`.

## The music (2026-12-28)

Scott: "the music needs to turn cold alongside the level". A first go, waiting for his verdict: `game/score-rocks.js`. It's the mountain's tune still, over the same heartbeat, and a bar is still exactly one blow. It cools in seven steps, where the scenery does:

| Where | Part | What's changed |
|---|---|---|
| The start | The last of the lake | Warm: the cave singing, low, as the Ridge ended |
| From Step | Frost | The tune, struck. Two far notes of ice |
| From the pool | Ice | The chords go hollow. A long, thin note, like a bow on ice; the cave's nearly gone |
| The big one | Snow | The bright note in the tune has dropped, so it's sadder. The heaviest part |
| The brow | The brow | The tune on the ice itself, drawn right out |
| The Ride | The Ride | Twice the pace |
| The end | Snowed over | The heart, further off; four notes; wind |

The low end never leaves (he'd had "too twinkly" of the Ridge's first go). It isn't the darker version of the tune: that's kept for the giants' battle.

## The puzzles: four (agreed by Scott, 2026-12-26)

"Yes to four puzzles, build The Door next". (It was six. The falling stones are dropped, as there was nothing to work out; the pool joins the water.)

| | The problem | What they already know | Where it's got to |
|---|---|---|---|
| 1 | **The boulder:** get it where he can climb it, or be thrown by it | A boulder as a step, and the launch (5) | Tried in the Playground: "it was satisfying to do" (Scott, of Step). In the level |
| 2 | **The door:** its bud lifts it slowly, and every blow shakes Moon off before there's room. The boulder's heavier | Moon on a bud, holding a door (2); the boulder, from puzzle 1 | Made simpler, and then: "That's it" (Scott). In the level |
| 3 | **The water:** the skim, and then the boulder down the hole | The skim (4); the see-saw, from just before | In the level (The Sinking) |
| 4 | **The big one:** all of it at once | All of it, and the sprint (3) | Made again, in the level |

Then the reward: down and away, flat out. In the level.

**What every room's held to** (from what made Step work): the goal's in sight; the first thing he tries does something he can see; it shows what it's about to do; one new idea.

## The boulder room, as built (2026-12-26)

Scott: "Steady beat, and yes, build the boulder room first".

- **The blow** comes every four seconds. Far off, a great block goes slowly up, and comes down on the beat; the ground rumbles first, and the boulder shivers.
- **The boulder** can't be pushed. On level ground a blow throws it straight up and it comes down where it was. On a tipping slab it goes over to the next one, that way.
- **The slabs** rock under Barnes's weight. So he stands where he wants it to go, and it comes right over his head. Then he has till the next blow to get round the far side of it, or he sends it back.
- **Step:** the ledge is too high to jump to, but not from on top of the boulder. (Scott, on the first version: "I like what I'm seeing with the tilting platforms and boulder and background smash. But I don't understand how I solve that first step". The ledge had been off the screen, the first blow did nothing, and it took two moves. Now it's one move, the first blow always sends the boulder somewhere, it leans the way it'll go, and an arrow marks each way on.)
- **Thrown:** the ledge is too high for that as well. He has to be on it when the blow comes (the Ridge's launch).
- **Across:** both, over water.
- If it comes down on him it's the usual knock. It can't leave its slabs, so nobody's stuck.

Claude's, for him to judge: the tipping slabs, four seconds, and riding it.

## The door, as built (second go, 2026-12-27)

Scott, on the first: "I'm not sure how to work out the door (I like the idea, but not how it works in practice) - can we simplify that challenge?" It had asked for the boulder to prop the door itself, and then to be sent on to a ledge: too many moves, and two new ideas at once.

- **One idea:** Moon can't stay on the bud long enough. Something heavier could.
- Moon sits on the bud, and the door starts up, slowly. A blow shakes him off, and it drops, long before there's room to get under, even crawling.
- The bud's in a hollow the boulder fits. Sent there, on a blow, the boulder presses the bud and stays put, so the door goes up and stays up. That's one move, the one from Step.
- The boulder, the bud, the door and the way on are all in sight together. No ledge, and no second bud.
- Moon shows what the bud does, but a player who guesses can send the boulder without asking him.

Kept back for the big one, perhaps: the boulder stopping a door as it comes down.

## The three things

- **Moon** sees giants fight, and wants to stay and watch.
- **Barnes** hurries him on.
- **The player** puts what he's learnt together.

Rocks strike here for the first time. It starts where the Ridge ends, with the mountain breathing out behind them.
