# Level 3: Boots

**The rough version is built (2026-12-23), for Scott to judge:** `game/level-03.js`, on ground carried on from level 2's (`game/level-03-land.js`). On the title, press 3, or play on from level 2. Its test: `tests/level03.js`. **Bold** is Decided; the rest is Claude's proposal.

**What the level is for:** wanting something badly, and being given it by someone you can't see.

Three things:
- **Moon** can't leave the jaws alone. **His prodding sets off the gauntlet.** By the end it's what they do together.
- **Barnes** is **getting a little fed up with Moon's antics by this stage.** He has lost his ship, and nearly his son, and been hit by grass. He's short with him. Then he's given the boots, and he doesn't ask who by.
- **The player** fails, and fails again, and wants to be faster. **The boots are the answer.**

**It's dusk, the same day. The level ends at the lake's edge, and then the night passes** (`LEVELS.md`: the night by the lake).

## The gauntlet (Scott: "it's a gauntlet that Moon's prodding kicks off")

- A row of Snappers across the way. Left alone, they open and close slowly, like breathing, and he could walk between them.
- **Moon prods the first one.** The tell: every jaw in the row opens wide and holds still. Then they snap shut, one after another, running away ahead of him.
- A shut jaw is a gate. **Too slow, and he's shut out, not hit: the last jaws close in his face.** One never shuts on him: if he's in it, it waits until he's through.
- The jaws behind him open again; the ones ahead stay shut until he has gone back past the first. Then **they slowly open, and Moon leans out for another go.**
- Each jaw shuts a note higher than the last, so a row is a run up the scale.

## The level, part by part

| Part | What happens |
|---|---|
| 1. Dusk | Barnes walks on from the field, not looking back at it. Moon's bored. The first stars |
| 2. One jaw | Moon leans out and prods it. It snaps at them both. Moon's thrilled. Barnes holds a hand up: stop |
| 3. A short row | He prods it again. Four jaws, and Barnes can just outrun them on foot. So the player learns the rule, and that it can be won |
| 4. **Try, and fail** | A long row, and it's quicker than he is. **He fails, and tries again, and fails.** Each time he gets nearly to the end. Each time Moon's delighted and Barnes is less so |
| 5. **The boots** | Below |
| 6. The run | The same row, from the same place, and this time he goes through it like it's nothing |
| 7. Together | Barnes leans over so Moon can reach. They set them off on purpose now: longer rows, slopes, gaps to jump at full speed. The last purely happy stretch before the lake |
| 8. The lake | The ground runs out. He skids to a stop at black water. The boots go dark. Night |

## The moment he gets them

**Scott: "The moment he gets them should feel epic, as though something universally important has happened."**

1. He's failed again, and he's sat down. Moon has gone quiet, for once.
2. The music stops. So does the wind. Every jaw stops in mid-breath, open. Every flower turns, all at once, to look at the ground in front of him.
3. The view draws back and back, until Barnes is tiny under the whole sky.
4. On the far horizon, one point of gold. Then it comes, under the ground, along roots nobody knew were there, branching across the whole land towards him: the first gold light this planet has ever shown.
5. It reaches his feet. One beat of silence. Then his boots light, and Immortal's theme, only ever heard as two far notes until now, arrives with everything behind it. The stars come out, all of them, from the horizon up.
6. The light sinks back into the ground. Barnes looks at his boots. **He doesn't ask.** Moon isn't looking at the boots. He's looking at the horizon, where it came from.

It's the biggest thing that has happened in the game, and it happens to a tired man sat on the grass.

## Details worth protecting

- **Failing must feel close, never cheap.** The long row can't be beaten on foot, so it must never look as if it could with one better jump: he's simply not fast enough, and he can see that.
- **Nobody waits long for the boots.** They come after the third failure, whatever the player does.
- **The planet doesn't attack him here.** The jaws strike by themselves for the first time in level 6. In this level it's always Moon's fault.
- **Moon sees where the light came from.** It's the start of his being called away, and nobody remarks on it.

## Scott's answers (2026-12-23)

- "That's right, it's a gauntlet that Moon's prodding kicks off."
- "Yep, you got it. It's a try fail cycle until the boots provide the answer. The moment he gets them should feel epic, as though something universally important has happened."
- "Agreed, he is getting a little fed up with Moon's antics by this stage."

- "Agree on all three, build the rough version of level 3": too slow is shut out, never hit; the boots have no button, he builds up speed the longer he runs, and stopping loses it; the moment is huge and silent, the sky answers, and the noise is the run that follows.

## As built

| Row | Jaws | On foot | In the boots |
|---|---|---|---|
| One | 1 | Barnes holds a hand up: stop. It opens, and they go on | |
| Short | 4 | Won, with about half a second in hand | |
| **Long** | 10 | **Can't be won.** He gets to the 8th or 9th, at a run | Won, from a standing start |
| Lean | 10 | | Barnes bends so that Moon can reach. Downhill, then up |
| Leap | 7 | | A ditch in it, too wide for an ordinary jump |
| Leaps | 9 | | Two ditches |
| Last | 15 | | Downhill, all the way to the lake |

- **The boots:** a walk is 1.1 pixels a frame, a run 1.65, and the boots build to 2.86 over three seconds. Gold at his heels, more of it the faster he goes. The view looks further ahead.
- **After the moment, the jaws ahead are still shut,** so the only way is back to the start of the row, and running back is where the player finds out what the boots do.
- **They come after the third failure.** Or after one, for a player who stands still for twenty seconds.
- **The moment is about 19 seconds,** and can be skipped only once it's been seen.
- **Music:** level 1's sketch, lent. `still` (near silence) and `given` (Immortal's tune, slow, on horn and bells with voices under it) are new. Her tune still ends a step short of home: that's kept for later in the story.
- **Someone who doesn't dawdle takes about two minutes.**

## Not built yet

- The night by the lake. For now the level ends at the water, with something moving a long way out.
- Its own music, and an art pass.
