import * as THREE from 'three';
import { MiniGame } from '../core/minigame.js';
import { t } from '../core/i18n.js';
import { addLights } from '../core/world.js';
import './adventure/strings.js';
import './adventure/strings2.js';
import './adventure/strings3.js';
import { AdventureEngine } from './adventure/engine.js';
import { ROOMS, START_ROOM, intro } from './adventure/rooms.js';
import { startScene2 } from './adventure/scene2.js';
import { startScene3 } from './adventure/scene3.js';

// The Secret of Pudding Island: a Monkey Island style point-and-click adventure.
// Pip, a small bean with a wooden spoon and a lot of confidence, wants to be a pirate.
//
// Point with the stick (any player) or the mouse. [A] / left click does the smart action on what
// is under the pointer (talk to people, pick up loose things, use objects, walk on empty ground),
// [B] / right click looks, [C] opens the inventory: pick an item, then [A] on something uses it there.
//
// The engine lives in adventure/engine.js, rooms and puzzles in adventure/rooms.js, dialog trees in
// adventure/dialog.js, Tickle Fencing in adventure/duel.js, items in adventure/items.js and all
// text in adventure/strings.js. Progress: game.roster.progress.adventure (per profile, core/couch.js saveKey).
// Scene 2 ("All Hands on Deck": the ship, the town square and Granny's Pudding Parlor) lives in
// adventure/scene2.js with its text in adventure/strings2.js; Continue after scene 1 starts it.
// Scene 3 ("The Back": the beach behind the island, the cave and the secret) ends the story: adventure/scene3.js,
// models in props3.js, text in strings3.js.

export class AdventureScene extends MiniGame {
  constructor(game, opts = {}) {
    super(game, opts);
    this.lights = addLights(this.scene, { size: 14, target: new THREE.Vector3(-1, 0, 0), dir: new THREE.Vector3(0.45, 1, 0.9) });
    this.engine = new AdventureEngine(this, { rooms: ROOMS, start: START_ROOM, intro, scenes: { 2: { start: startScene2 }, 3: { start: startScene3 } } });
    // No countdown: the title card (Continue / New game) is the intro.
    this.state = 'play';
    this.playStart = 0;
    game.audio.playMusic('adventure');
  }

  update(dt) {
    if (this.updateResults(dt)) return;
    this.engine.update(dt);
  }

  resize(w, h) {
    super.resize(w, h);
    this.engine?.frame();
  }

  onLanguage() {
    this.engine.onLanguage();
  }

  /** End of a scene: "To be continued..." (or "The End"), then the results card and the title, where Continue goes on. */
  completeScene(n = 1) {
    const e = this.engine;
    const sfx = n >= 2 ? String(n) : '';
    e.save[`done${sfx}`] = true;
    if (n === 1) e.persist();
    else {
      // Next time, start at the ship's wheel (scene 2) or back on the beach with the Big Pudding (scene 3)
      e.save.room = n === 2 ? 'deck' : 'back';
      e.save.pos = n === 2 ? [-1.25, -0.6] : [1.3, 2.1];
      e.writeSave();
    }
    this.tellHome(n);
    e.ui.hideTbc();
    const helped = n >= 3 ? e.save.helped || 0 : 0;
    this.finish({
      title: t(n >= 3 ? 'adv.theEnd' : 'adv.tbc'),
      subtitle: t(`adv.tbcSub${sfx}`) + (helped ? ` ${t('adv.helped', { n: helped })}` : ''),
      rows: this.players.map((p, i) => ({
        css: p.css, name: i === 0 ? `${p.name} (Pip)` : p.name, value: t(`adv.resValue${sfx}`), detail: t(`adv.resDetail${sfx}`), crown: i === 0,
      })),
    });
  }

  /** What Couch may know of (core/couch.js). beaten: the whole story, with every puzzle and duel solved by the player. */
  tellHome(n) {
    this.game.tell(n >= 3 ? 'finished' : `scene${n}`);
    if (n >= 3 && !this.engine.save.helped) this.game.tell('beaten');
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
