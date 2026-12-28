# Pudding Island: how it plays

Written while the game was part of Couch, and moved here with it. File names may be from before the move.

**The Secret of Pudding Island** (solo island; a Monkey Island-style point-and-click adventure in
three scenes). Pip, a small bean with a wooden spoon and a lot of confidence, wants to be a pirate.
Scene 1, The Dock: a seagull for a hat and pet, and Tickle Fencing against Harbor Master Grumbleton.
Scene 2, All Hands on Deck: raise the half-sunk ship, find a sail and recruit a crew, in any order;
lose to Granny Grumbleton, learn her comebacks from her giggly pupil, then beat her.
Scene 3, The Back: a ship that only sails sideways goes round, so it lands on the back of the same island,
and something in there rumbles. A captain who cannot stop laughing sits in front of the way in, Granny's scarf
hangs over the edge, and behind a door that says KNOCK the secret finally comes out. The last Tickle Fencing
duel can be lost: its four comebacks are things people on the beach tell you, or that you can see for yourself.
Finishing the whole story sends a small Big Pudding to the trophy shelf. Move the pointer
with the stick (or the mouse): A does the obvious thing (talk, take, use, walk), B looks, and C opens
the inventory to use an item on something. Dialog choices, speech bubbles read aloud, progress saved
per profile; the title card offers Continue or New game. Rooms, characters, items and dialog are data
in `scenes/adventure/` (`scene2.js`, `scene3.js`), so more islands can be added without changing the engine.
`tests/games/pudding.test.mjs` plays the whole story from the dock to The End (player in `puddingbot.mjs`), and
tries every verb and item on everything in scene 3.
