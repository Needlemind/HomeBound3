# Level 5: Ridge

**The rough version is built (2026-12-24), for Scott to judge:** `game/level-05.js`, `game/level-05-art.js`, on `game/level-05-land.js`. On the title, press 5, or play on from level 4. Its test: `tests/level05.js`.

Two versions called Reeds came first, and both were thrown away. Of the second, Scott said: "the water reeds really aren't working as a game mechanic here, are they? They gone from threat to convenient object to tap (a bit like the eyeball plants)." What to keep in mind from them: **once the player can switch a threat off with a button, it isn't a threat.**

His idea, in his words: "We start exactly where the previous level ends, we get through the first pond (let's swim through it, chased by water creepers, they get close but we always escape. Just) and find that the land elevates sharply. We have platforms to climb. Barnes and Moon don't realise what they're doing is climbing the body of a mountain giant". And then: "Let's get the breathing stone giant mountain thing working first (remember, there are no animals on this world, whatever the mountain is, it's natural not creature shaped."

**Not built yet: the swim, and the weed after him.** The mountain comes first, as he asked.

## The point

**What they're climbing is alive.** Nobody says so. The player works it out with their feet.

- **Moon** has been quiet since the lake. He puts himself flat to the ground, and listens. There's a slow thud in it. He thinks it's her.
- **Barnes** wants the view, and a sight of the ship. The ground's a bit shaky, that's all.
- **The player** learns to climb by its breathing.

It never wakes (Scott: "we don't see these things fighting and moving in anger until we're in the mountains").

## What it is

Rock: plates of it, one against the next, with moss and trees on. No face, no limbs, no shape of anything. The one thing that gives it away is that it moves.

## The rule

**It breathes, and the breath goes up it like a swell, plate by plate.** So the step up to the next plate is always changing. Ride the swell up, and jump while the next one's still low. Air comes out of the cracks as a plate goes down. There's no button for any of it.

| Part | What's asked of him |
|---|---|
| The foot | Nothing. It hardly stirs |
| The flank | Each step's too high, till it isn't. He can go about a quarter of the time |
| The wall | Three ledges, out over a drop. Miss, and he's back at the bottom of them |
| The shoulder | The same as the flank; but it breathes deeper, and there's less room |
| The sigh | The last step's always too high. It holds its breath, and the music winds up tight (it used to stop. Scott: "it just felt as though the music stopped for no reason"). Then it lets go a great one, and lifts him up to the top. It comes round again if he misses it |
| The top | The view draws back. Moon listens |
| The way down | **Nothing new** (Scott: "coming down off this mountain thing uses skills we already have"): run, slide, leap off the edges, jump two lips, and skim the water at the bottom |

**No traps.** Nothing hurts him. Every step comes back within reach on every breath. Fallen off, he's a few steps down.

## Its music

Scott: "stone-heavy music, mountain giant specific theme. Something that doesn't sound instrumentally like anything else, but fits within the Planets general, natural vibe."

Everything in it's stone, and wind: slabs struck, boulders dropped, pebbles, scree, and rock rubbed on rock till it sings. It's the planet's own theme, low and slow, with the planet's cycles going round out of step, and no B (that's Immortal's note). **One bar's one breath.** Whichever plate he's on, a big boulder falls on a strong beat just as the next step comes within reach, so he can climb it by ear.

It's all in the score, `game/score-ridge.js`. The level only says what's happened.

## The end

On the far bank he walks on. Moon looks back. The view goes back up the whole mountainside, and all of it breathes out, and sinks. Then Moon goes after his father. In level 6, one of the mountains moves.

## For Scott to judge

- Its music, below: written and measured, but nobody's listened to it but the tests.
- **The puzzle.** Scott: "we need a puzzle to solve here, as challenge to the player beyond the raising and lowering levels (which I do really like)". Claude's proposal, not agreed and not built: a loose boulder. Roll it along as a step; get it across from plate to plate when they're level; and last, jam it in the crack so the mountain can't breathe out. That's why it holds its breath, and the sigh's what blows the stone out, with him on top.
- How long it takes a person. The test, which knows when to jump, takes a minute and twenty seconds.
