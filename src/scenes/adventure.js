import * as THREE from 'three';
import { MiniGame } from '../core/minigame.js';
import { t } from '../core/i18n.js';
import { addLights } from '../core/world.js';
import './adventure/strings.js';
import { AdventureEngine } from './adventure/engine.js';
import { ROOMS, CHAPTERS } from './adventure/rooms.js';
import { count, usedWords } from './adventure/script.js';
import { PUZZLES, currentPuzzle, skipPuzzle } from './adventure/skip.js';
import { MOODS } from './adventure/puppet.js';
import { RIVALS, ACTS } from './adventure/contest.js';

// Pudding Island: a comic point-and-click story in five chapters. Pip is on trial with the Sea Post, and the first parcel is
// addressed to an island. docs/STORY.md has the whole story, who is who, and how the puzzles go.
//
// Point with the stick or the mouse. [A] / left click does the obvious thing with what is under the pointer (talk, pick up,
// use, walk), [B] / right click looks, [C] opens the bag: pick a thing, then [A] on something uses it there.
//
//   adventure/engine.js   rooms, the pointer, walking, the bag, scripts, saving     adventure/look.js     materials, sky, sea, lens
//   adventure/script.js   the screenplay format                                     adventure/puppet.js   the people and their faces
//   adventure/story1..5.js   the lines, both languages                              adventure/room1..5.js the places and what happens there
//   adventure/contest.js  the straight-face contest                                 adventure/skip.js     puzzles, rulebook hints, skipping

export class AdventureScene extends MiniGame {
  constructor(game, opts = {}) {
    super(game, opts);
    this.lights = addLights(this.scene, { size: 12, target: new THREE.Vector3(), dir: new THREE.Vector3(0.45, 1, 0.9) });
    this.lights.sun.shadow.normalBias = 0.035;
    this.engine = new AdventureEngine(this, { rooms: ROOMS, start: CHAPTERS[1].room, chapters: CHAPTERS });
    this.story = { PUZZLES, RIVALS, ACTS, ROOMS, MOODS, currentPuzzle, skipPuzzle, usedWords }; // (for the tests)
    this.state = 'play'; // (no countdown: the title is the start)
    this.playStart = 0;
    game.audio.playMusic('isl.morning');
  }

  update(dt) {
    if (this.updateResults(dt)) return;
    this.engine.update(dt);
  }

  render(renderer) { this.engine.lens.render(renderer, this.scene, this.camera); }

  resize(w, h) {
    super.resize(w, h);
    this.engine?.frame();
  }

  onLanguage() { this.engine.onLanguage(); }

  /** The very end: the card with what Pip found on the way. */
  completeStory() {
    const e = this.engine, helped = e.save.helped || 0;
    e.save.done5 = true;
    e.writeSave();
    this.tellHome(5);
    e.ui.hideTbc();
    this.finish({
      title: t('adv.theEnd'),
      subtitle: helped ? t('adv.helped', { n: helped }) : t('adv.tbcSub'),
      rows: this.players.slice(0, 1).map((p) => ({ css: p.css, name: 'Pip', value: t('adv.resValue'), detail: t('adv.resDetail', { n: count(e, 'theories') }), crown: true })),
    });
  }

  /** What Couch may know of (core/couch.js). beaten: the whole story, with every puzzle and contest solved by the player. */
  tellHome(n) {
    this.game.tell(n >= 5 ? 'finished' : `scene${n}`);
    if (n >= 5 && !this.engine.save.helped) this.game.tell('beaten');
  }

  /** Write the save now (the page is closing, or the child goes home). */
  saveNow() {
    if (this.state === 'play' && this.engine.mode === 'play') this.engine.persist();
  }

  dispose() {
    this.saveNow();
    this.engine.dispose();
    super.dispose();
  }
}
