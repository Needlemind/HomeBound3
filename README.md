# HOMEBOUND 3

The third HOMEBOUND: Barnes, in his gold helmet, and Moon, his son, on a blue planet that doesn't want to let go.

**Status: the engine is in, running the Playground.** The story is being written (BIBLE.md).

## Playing it

Open `index.html` in a browser. No build step, no installs. Arrows or A/D to move, Up/W/Space to jump, Down to
crouch, Escape to pause. T on the title opens every level (test play, while the game is being made).

## Files

- `BIBLE.md`: the story's rules (a copy of Scott's doc; edit the doc, not this)
- `NOTES.md`, `CHANGELOG.md`: options weighed, and every decision with its date
- `ENGINE.md`: **how it's built**, where the engine came from, what's open. Start here for code
- `index.html`: the page; loads the engine, then the game
- `engine/`: the engine, from HOMEBOUND 2 v1.0.1
- `game/`: this game: `hb3.js` (the wiring), `playground.js` (the test level), `sound.js` (silent for now)
- `tests/`: Playwright scripts that drive the game (`node tests/playground.js`)
