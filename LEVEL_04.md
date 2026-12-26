# Level 4: Lake

**The third rough version is built (2026-12-24), for Scott to judge:** `game/level-04.js`, `game/level-04-logs.js` (the logs, and Moon's calls), on ground carried on from level 3's (`game/level-04-land.js`). On the title, press 4, or play on from level 3. Its test: `tests/level04.js`. **Bold** is Decided; the rest is Claude's proposal.

**Why there's a third version.** The second choked every pond with weed that went to wherever Moon called from. Scott: "It's all too complicated. We need to remove the weed until the last pond, to give the player time to learn the rules without the threat. So a simple skim in pond 1, learn how the moving platforms work in pond 2, etc... build it up gradually."

**Why there's a second version.** Scott, of the first: "Level 4 feels more like a playground though. A tech demo for skimming. We need to up the puzzle aspect, and the story. What's the point of this level?" And: "the shallow pond that he has to walk slowly through, that needs to go. It brings nothing to the level."

**What the level is for:** **Moon wants something for himself, for the first time, and his father thinks it's a game. The search is what gets them into trouble.** ("Let's try it and see.") It's still **a breath** after the sprint: nothing hurts, and there's no timer.

Three things:
- **Moon** **is looking for her.** He calls to the water at every pond, from his father's back. Nothing answers, till the last.
- **Barnes** thinks they're playing. He has his own reason to cross: bubbles, coming up where the Kestrel was dragged under. Father and son cross the same lake for different reasons, and neither notices.
- **The player** learns the lake, one thing at a time; then sees a planet fighting itself, and doesn't know who the gold one is.

## The fight

**The weed's after him, bolder at every water. In the last one it gets him, and Immortal makes it let go. Barnes never knows.** (Scott: "it would work better if the creeper vines actually get Barnes, and he has to be freed by Immortal".) It replaces two earlier versions: the player taking the weed for her, which nobody did, and her holding it off before it reached him.

- **Now it has a cause.** Out in the open lake Moon gets up on his father's back and calls as loudly as he can. Every ribbon in the lake turns to where the call came from, and that's the two of them. He's called all morning and nothing's come; now something does.
- **It builds, all in the last water:** it's their first sight of it. It follows him, and snatches at him: it stops and points (its tell), it lunges, and it closes on nothing.
- **It has him.** In the open lake, in sight of the far bank, all of it comes up behind him, higher than he is, and takes him, out of the skim if he's skimming. It goes round his chest and his legs. The music turns to level 1's chase.
- **He can't get out of it.** He can pull, and it pulls harder. Moon, thrown clear, hauls at him from in front. It never hurts him or takes him under, and it's under three seconds: the player has to believe it, not be stuck in it.
- **She makes it let go.** One gold tendril comes up out of the deep behind him, goes round the weed, and tightens till it opens. His boots flare and he's off. He was facing the bank all along: he thinks he kicked free. Whatever the player does, or doesn't, she comes. **She's finally answered him**, and there's a far-off call as she does.
- **Moon sees her.** He stops hauling, and stares past his father.
- **Her theme plays, bright, on flute and bells. No sitar.** It's the first time it's been heard in a major key.
- **He called, she came, and it cost her.** Moon is the innocent cause of it, and that's part of what makes him leave in level 9. On the bank he gets his breath, looking ahead. Behind him the weed turns on her, winds round her and drags her under. Moon has gone to the water's edge for another look at her, and sees the light go out. He calls. Barnes looks round, and there's only water.
- That's why she isn't in level 5, and why level 5 can ask the question this level sets up: it's got him again, Moon calls, and nobody comes. She's next seen in level 7, which has to be bigger.

## The water

- **He floats to his waist, and the current carries him gently back to the bank he left.** "The lake says no, but it never traps him."
- Past two thirds of the way over, it takes him on to the far bank instead: nearly there counts. (In the third water it's further, or he could fall off the ledge and be carried over.)
- It holds on to him through a jump as well, or he could hop across and skip every puzzle.
- Petals on the surface drift the way the water's going, so it can be read before he gets in.
- **He swims with his boots:** leaning forward, legs straight out behind, the boots kicking up white foam with their gold light under it. Still, he bobs upright. It's half as quick again as wading, and the current still beats him: swimming flat out he gets about a sixth of the way.
- Nothing in this level hurts him.

## The four waters

**One new thing in each, and nothing after him until the last.**

| Water | What's new | What he does |
|---|---|---|
| 1. The shore | The skim | A run-up from the last hill of level 3, and Down at the water. Moon has just shown it with a stone |
| 2. The log | A moving platform | No room for a run-up. A log goes over and back by itself, and waits at each side. Get on, ride, get off |
| 3. The ledge | Both together, and the first lily pad | The log only goes as far as a floating stone. Up onto the stone, up onto the long ledge, run along it, off the end and skim. A lily pad bounces him on |
| 4. The open lake | The weed | The whole of the last hill, and three lily pads. Then Moon calls |

- **The ledges are solid.** He gets onto each from beside it, and bangs his head underneath, as in level 1.
- Down, or ACTION, doesn't drop him through a log. He can climb onto one out of the water.
- **Gone:** weed that chokes the ponds, Moon calling from the bank with ACTION, the log he called for, and him going over the lilies first. The last could still be a good idea for level 5.
- **Gone since the first version:** the shallows (Scott's call), the drifting water, the long root, and the eye-plant's hill.

## As built

- **No cut from the night.** The morning at the end of level 3 is this level's morning: he, Moon and the view are where they were. (Scott's rule: a fade means time has passed, and here the night has just shown it passing.) Level 3 has no end screen any more.
- Words come up only for someone who's stuck at the first water, and only for the buttons: RUN, AND HOLD DOWN AT THE WATER (on a phone, ACTION).
- Six crumbs.
- The test's player, who knows the answers, takes a little under two minutes. Someone working them out will take longer.
- Its music is level 1's, lent, except her theme in the fight.

## How it looks

Scott: "The background doesn't read as 'new area'... Can we please give Lakes a more unique look?" It was level 1's hills in level 1's light. Now (`game/lake-art.js`), for him to judge:

- **A drowned valley.** Stacks of slate standing out of still water, with their reflections; weeping trees; reeds along every bank; mist on the water. Pearl, lilac and rose above, slate and jade below.
- **He travels to it.** The first version had the dawn come up on a new place. Scott: "it's as though Barnes changes location even though he hasn't moved. It's unrealistic." So the lake now arrives behind level 3's run (`LEVEL_03.md`), and the night changes only the light.
- **The weeping trees move,** a little, each strand just behind the one beside it (Scott: "just a gentle bit of movement").
- **The slate's beds are uneven:** thick and thin, leaning, stopping part of the way across (Scott, of the first ones: "a little too regular and not natural").
- **Some of the stacks look like figures.** Shoulders and a head, never moving: a first hint of the stone giants.
- It's one look for all the Lake levels (4 and 5), painted once.

## Not built yet

- Its art: the log, the lily pads and the water he swims in are placeholders, and the weed, the fight and the background are a first pass. The weed's variation (Visual Dictionary: subtle variation in every type).
- The rest of its own music.
- A better picture of the Kestrel's wake: for now, only bubbles at the far side of each water.

## The art pass

Scott, 2026-12-24: "I want to focus on the water, the water creeper, and making sure Immortals tentacle visually matches the one seen at the end of level 3". Built the same day, in `game/level-04-art.js`. **Approved (Scott, 2026-12-24): "That's superb".**

- **The water** is cut through, so you see into it: pale green at the top, blue and dim at the bottom, drowned rocks further off, sunlight slanting down and wandering over the bottom, specks hanging, and a top that's never quite still. Level 3's morning shows the same water, so nothing changes between the levels.
- **On the top:** petals in place of white dashes, and lily pads that are leaves, with stalks and a flower.
- **The weed** is a barbed ribbon that turns over as it goes. One drawing for all of it: growing, following, snatching, holding him, and dragging her under.
- What strikes (the knot that follows, and the fight) is a shade brighter than what only sways: the brighter rule.
- **Immortal** is drawn by the same code in both levels (`herArm`, `game/level-03-night.js`). By day there's a patch of night under her shape, so her light has something to show against, and the morning dims while she's there.
- **The logs** ("Give the log more character") are two old trees. The first is a willow, not long fallen: roots still on it, and one branch in leaf that hangs back as it goes and shivers when Barnes lands. The second's been in the water for years: hollow, silvered, with moss, shelf fungus and toadstools. Each bobs on its own, settles under his feet, and pushes the water ahead of it. The toadstools aren't red: that's Moon's.
- **Not touched:** the ledges, the banks, the background.
