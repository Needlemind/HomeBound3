# Level 3: Boots

**The rough version is built (2026-12-23), for Scott to judge:** `game/level-03.js`, on ground carried on from level 2's (`game/level-03-land.js`). On the title, press 3, or play on from level 2. Its test: `tests/level03.js`. **Bold** is Decided; the rest is Claude's proposal.

**What the level is for:** wanting something badly, and being given it by someone you can't see.

Three things:
- **Moon** can't leave the jaws alone. **His tap opens them.** By the end it's what they do together.
- **Barnes** is **getting a little fed up with Moon's antics by this stage.** He has lost his ship, and nearly his son, and been hit by grass. He's short with him. Then he's given the boots, and he doesn't ask who by.
- **The player** fails, and wants to be faster. **The boots are the answer.**

**It's dusk, the same day. The level ends at the lake's edge, and then the night passes** (`LEVELS.md`: the night by the lake).

## The Snappers (Scott's rules, 2026-12-23)

1. **When Barnes stands still, Moon taps the nearest shut one, from either side, and it opens.** By himself, after a beat; no button.
2. **They never respond to Barnes,** whatever he's doing.
3. **The tap travels.** If Barnes runs, it goes ahead of him down the row and each opens just before he gets there, until a **Stop Point**, which only opens to a tap of its own. We choose where the Stop Points are.
4. **Each snaps shut behind him once he's clear,** never on him.

So nothing here can trap him: standing still is always enough. They sound like plants, not bells (Scott: "the snapper "ding" is a bit off putting, not plant-like enough"): wet leaves clapped together, and a hollow pod behind them. A Stop Point is bigger and older, on two stalks, crowned with thorns and bound shut with roots: a different shape, not just a different colour.

## The path (Scott)

**"The snappers force him down the path, the path itself tries to catch him out."** The puzzles come from the ground, never from the Snappers: boulders, ditches, ledges, drops, and one pit he can't clear on foot.

**"I want this level to be long, to be a sprint, to be something the player enjoys, that freedom at speed. They have to love the boots."** It should make the first two levels feel short, and that's the point.

## The level, part by part

**Scott, 2026-12-23: "Could the first half of the level be a bit more like level 1 & 2, grass and and eyeball planet (plus one vine-door)? Just to ease the transition from level to level... then we can have a single failure at the snappers without boots, gain the boots... and then really, really hammer it... should probably be downhill too, heading down to water level."**

| Part | What happens |
|---|---|
| 1. Dusk | Barnes walks on from the field. **Grass again**, one patch of it bright and striking |
| 2. **The eye-plant and the door** | One vine-door, shut. Its plant is behind him and above, along three ledges, with a strip of striking grass across the way to it. The view shows the door opening |
| 3. The first Snapper | More grass, then a new thing: shut jaws. He stops; Moon taps it; it opens |
| 4. The rows | Moon's tap runs on ahead for the first time. One Stop Point. Then a clear run |
| 5. **The pit** | Too wide to jump, even at a run. **He falls, once.** No Snapper is to blame |
| 6. **The boots** | He stays down there. Below |
| 7. The jump | The same pit, the same run-up, and he sails over it |
| 8. **The run** | **Downhill, and no Stop Points at all:** a clear stretch to feel it; boulders; ditches; a high road along ledges; drops; all of it at once; then the last long hill, faster still |
| 9. The lake | The ground runs out at the water. He skids to a stop. The boots go dark |
| 10. **The night** | `LEVELS.md`: Night at the lake |

## The moment he gets them

**Scott: "The moment he gets them should feel epic, as though something universally important has happened."**

1. He's fallen, and he sits down where he is, at the bottom of the pit. Moon has gone quiet, for once.
2. The music stops. So does the wind. Every flower turns, all at once, to look at the ground in front of him.
3. The view draws back and back, until Barnes is tiny under the whole sky.
4. On the far horizon, one point of gold. Then it comes, under the ground, along roots nobody knew were there, branching across the whole land towards him: the first gold light this planet has ever shown.
5. It reaches his feet. One beat of silence. Then his boots light, to **the first part of Immortal's own piece. Scott: "no drift, just beauty and oddness".** The stars come out, all of them, from the horizon up.
6. The light sinks back into the ground. Barnes looks at his boots. **He doesn't ask.** Moon isn't looking at the boots. He's looking at the horizon, where it came from.

It's the biggest thing that has happened in the game, and it happens to a tired man sat in a hole.

## Details worth protecting

- **Failing must be fair.** On foot the pit can't be cleared, so it must never look as if it could with one better jump: he falls visibly short.
- **Nobody waits long for the boots.** They come after the first fall, whatever the player does.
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

- **90 Snappers, one Stop Point,** and that's before the boots.
- **Someone who doesn't dawdle takes about three and a half minutes,** nearly two of it in the boots. Someone who keeps missing jumps loses about ten seconds.
- **From the pit to the water he drops nearly 900 pixels,** four and a half screens.
- **The pit:** 80 pixels across. At his fastest on foot a jump covers 56; in the boots, 97. A step on the near side to climb out by.
- **The boots:** a walk is 1.1 pixels a frame, a run 1.65. The boots build to 2.86 over three seconds, to 3.25 for anyone who keeps going, and faster again on the last hill. At that speed a jump pressed up to five frames late, after running off an edge, still counts.
- **They come at the first fall.** Or for a player who stands still for twenty seconds.
- **The moment is about 20 seconds,** and can be skipped only once it's been seen.
- **The night is about 20 seconds,** and can be skipped only once it's been seen (`game/level-03-night.js`).
- **Six crumbs.**
- **Music:** level 1's sketch, lent, with three parts of its own: `still` (near silence), `lure` (the start of Immortal's piece, in tune throughout, going round) and `night`.

## Not built yet

- Level 4, which the morning leads into. For now the level ends there.
- Its own music, and an art pass.
