# Pudding Island: how it plays

A comic point-and-click story in five chapters and nine places. docs/STORY.md has the story, the people, and the puzzles.

- **Pointing.** The stick or the mouse moves the pointer. A does the obvious thing (talk, take, use, walk), B looks, and C opens
  the bag: pick something, then use it on anything in sight, or on something else in the bag.
- **The screenplay** is written as plain text, English and Norwegian on the same line (`story1..5.js`); `script.js` explains the
  format and reads it. What happens on stage is code, one `*command` for each (`room1..5.js`). A new line needs no code.
- **Everything answers.** Every thing has an answer to every verb and to everything in the bag. `tests/things.test.mjs` tries
  them all, at three points in each chapter.
- **Nothing is hidden.** `tests/story.test.mjs` looks at everything, asks everybody everything, and may only use what that
  finds. If a puzzle needs something that cannot be found that way, the test stops.
- **The contest** (`contest.js`): a face, a noise, and a thing for the head. Each try tells how many of the three hit home, and
  the tries are written down. Losing costs nothing and teaches something. The last one is a show for an island.
- **Help.** The rulebook in the bag gives the rule that fits the next puzzle, and a clearer one on the second look. With
  "Help me play" on, a puzzle can be solved for the player; then the story is finished, but not won.
- **Saving** is automatic. Saves from the old three-scene story start over.
- **The look** (`look.js`): things are made of cake, glaze, clay, wool, and jelly, drawn with small procedural bumps, and the
  ground of every place breathes in and out every six seconds. That is a clue.
