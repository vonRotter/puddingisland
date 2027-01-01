# Pudding Island

*One parcel. One island. Sign here, please.*

Pip the bean is on trial with the Sea Post, and the first parcel is addressed to an island. Not to somebody on it: to the
island itself, and the island has to sign for it. A comic point-and-click story in five chapters, with nine places, a seagull
in woollen socks, a club for people who do not laugh, and a contest in keeping a straight face. English and Norwegian
(bokmål), with optional read-aloud.

It is one of the games a child can start from the living room in [Couch](https://vonrotter.github.io/couch/), by playing
with the toy ship. It can also be opened on its own.

Address: **https://vonrotter.github.io/puddingisland/** (GitHub Actions deploys `dist` on every push to `main`; Pages must
use **Settings, Pages, Source: GitHub Actions**).

## Controls

| | Keyboard | Gamepad (Xbox names) | Mouse |
|---|---|---|---|
| Point | WASD or arrows | Left stick | Move |
| Do, talk, pick up, walk | Space / Enter | A | Left click |
| Look | E / right Shift | B | Right click |
| Bag | Q / right Ctrl | X | Click a thing in the bag |
| Pause | Esc | Start | |

The first other device that is pressed takes over. The pause menu has "Help me play", sound, read-aloud, language, the
title, and the way back to Couch.

## Development

```
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
npm test         # every test in headless Chromium; npm test -- story for one file
```

- `src/main.js` starts the game. `src/scenes/adventure.js` and `src/scenes/adventure/` are the game (its first lines say
  what is where).
- `src/core/shell.js` is what stands round it: drawing, input, the pause menu, saving. `src/core/couch.js` is the link
  with Couch. The rest of `src/core/` are the shared basics. They came from Couch and are this game's own copy now.
- `docs/STORY.md` is the whole story (it gives everything away), and `docs/DESIGN.md` says how the game is put together.
- `tests/story.test.mjs` plays the whole story with only what a player can find, and `tests/things.test.mjs` tries every verb
  and everything in the bag on every thing.

## The link with Couch

Both sites are on the same origin, so they share the browser's storage.

- Couch opens `?profile=<id>&name=<name>&return=<url>&lang=en|no`. The child's name, colour, hat, read-aloud, and help
  settings are read from Couch's profile list. The only things written there are read-aloud and the help settings.
- The save is `p.<id>.puddingisland` (`puddingisland` for a guest).
- `p.<id>.island.from.puddingisland` = `{ v: 1, done: { <event>: <ms> } }` tells Couch what is done, each event once:
  `scene1` to `scene4` (chapters), `finished` (the story is over), `beaten` (over, and no puzzle or contest was skipped with help).
- `p.<id>.time.puddingisland` = `{ v: 1, days: { 'YYYY-MM-DD': seconds } }`, for the parents' page.
