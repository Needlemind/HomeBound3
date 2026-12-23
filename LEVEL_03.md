# Level 3: Boots

**The rough version is built (2026-12-23), for Scott to judge:** `game/level-03.js`, on ground carried on from level 2's (`game/level-03-land.js`). On the title, press 3, or play on from level 2. Its test: `tests/level03.js`. **Bold** is Decided; the rest is Claude's proposal.

**What the level is for:** wanting something badly, and being given it by someone you can't see.

Three things:
- **Moon** can't leave the jaws alone. **His tap opens them.** By the end it's what they do together.
- **Barnes** is **getting a little fed up with Moon's antics by this stage.** He has lost his ship, and nearly his son, and been hit by grass. He's short with him. Then he's given the boots, and he doesn't ask who by.
- **The player** fails, and fails again, and wants to be faster. **The boots are the answer.**

**It's dusk, the same day. The level ends at the lake's edge, and then the night passes** (`LEVELS.md`: the night by the lake).

## The Snappers (Scott's rules, 2026-12-23)

1. **When Barnes stands still, Moon taps the nearest shut one, from either side, and it opens.** By himself, after a beat; no button.
2. **They never respond to Barnes,** whatever he's doing.
3. **The tap travels.** If Barnes runs, it goes ahead of him down the row and each opens just before he gets there, until a **Stop Point**, which only opens to a tap of its own. We choose where the Stop Points are.
4. **Each snaps shut behind him once he's clear,** never on him.

So nothing here can trap him: standing still is always enough. Each opens a note higher than the last, so a row is a run up the scale. A Stop Point is bigger and older, on two stalks, crowned with thorns and bound shut with roots: a different shape, not just a different colour.

## The path (Scott)

**"The snappers force him down the path, the path itself tries to catch him out."** The puzzles come from the ground, never from the Snappers: boulders, ditches, ledges, drops, and one pit he can't clear on foot.

**"I want this level to be long, to be a sprint, to be something the player enjoys, that freedom at speed. They have to love the boots."** It should make the first two levels feel short, and that's the point.

## The level, part by part

| Part | What happens |
|---|---|
| 1. Dusk | Barnes walks on from the field. The first Snapper is shut. He stops; Moon taps it; Barnes holds a hand up |
| 2. The rows | Moon's tap runs on ahead for the first time. A few boulders and a small ditch. Two Stop Points |
| 3. **The pit** | Too wide to jump, even at a run. **He falls well short, climbs out, tries again.** No Snapper is to blame |
| 4. **The boots** | The third time, he stays down there. Below |
| 5. The jump | The same pit, the same run-up, and he sails over it |
| 6. The long run | A clear stretch to feel it; then boulders; then ditches; a Stop Point; a high road along ledges, over ditches he'd otherwise have to jump; a hill, and drops off the far side; the last Stop Point |
| 7. The last run | No Stop Points. Downhill, flat out, all the way |
| 8. The lake | The ground runs out. He skids to a stop at black water. The boots go dark. Night |

## The moment he gets them

**Scott: "The moment he gets them should feel epic, as though something universally important has happened."**

1. He's fallen again, and this time he sits down where he is, at the bottom of the pit. Moon has gone quiet, for once.
2. The music stops. So does the wind. Every flower turns, all at once, to look at the ground in front of him.
3. The view draws back and back, until Barnes is tiny under the whole sky.
4. On the far horizon, one point of gold. Then it comes, under the ground, along roots nobody knew were there, branching across the whole land towards him: the first gold light this planet has ever shown.
5. It reaches his feet. One beat of silence. Then his boots light, and Immortal's theme, only ever heard as two far notes until now, arrives with everything behind it. The stars come out, all of them, from the horizon up.
6. The light sinks back into the ground. Barnes looks at his boots. **He doesn't ask.** Moon isn't looking at the boots. He's looking at the horizon, where it came from.

It's the biggest thing that has happened in the game, and it happens to a tired man sat in a hole.

## Details worth protecting

- **Failing must be fair.** On foot the pit can't be cleared, so it must never look as if it could with one better jump: he falls visibly short.
- **Nobody waits long for the boots.** They come after the third failure, whatever the player does.
- **The planet doesn't attack him here.** In level 6 the Snappers open by themselves, just before they strike: the same betrayal as the grass.
- **Without Moon, Snappers are a much harder threat.** "And that's good, too." (Scott)
- **Moon sees where the light came from.** It's the start of his being called away, and nobody remarks on it.

## Scott's answers (2026-12-23)

- "That's right, it's a gauntlet that Moon's prodding kicks off."
- "Yep, you got it. It's a try fail cycle until the boots provide the answer. The moment he gets them should feel epic, as though something universally important has happened."
- "Agreed, he is getting a little fed up with Moon's antics by this stage."

- "Agree on all three, build the rough version of level 3": too slow is shut out, never hit; the boots have no button, he builds up speed the longer he runs, and stopping loses it; the moment is huge and silent, the sky answers, and the noise is the run that follows.

- "The snappers force him down the path, the path itself tries to catch him out", and Moon taps by himself (the first version, in which the rows snapped shut ahead of Barnes, is retired: it could trap him).

## As built

- **116 Snappers, four Stop Points:** two before the boots, two after, none on the last run.
- **Someone who doesn't dawdle takes about three and a half minutes,** 1 min 50 of it in the boots, at 93% of full speed. Someone who keeps missing jumps loses about ten seconds.
- **The pit:** 80 pixels across. At his fastest on foot a jump covers 56; in the boots, 97. A step on the near side to climb out by.
- **The boots:** a walk is 1.1 pixels a frame, a run 1.65. The boots build to 2.86 over three seconds, and to 3.25 for anyone who keeps going. At that speed a jump pressed up to five frames late, after running off an edge, still counts.
- **They come at the third fall.** Or after one, for a player who stands still for twenty seconds.
- **The moment is about 19 seconds,** and can be skipped only once it's been seen.
- **Music:** level 1's sketch, lent. `still` (near silence) and `given` (Immortal's tune, slow, on horn and bells with voices under it) are new. Her tune still ends a step short of home: that's kept for later in the story.

## Not built yet

- The night by the lake. For now the level ends at the water, with something moving a long way out.
- Its own music, and an art pass.
