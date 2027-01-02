import { t } from '../../core/i18n.js';
import { struggle, overcame, markSkipped } from '../../core/assist.js';
import { holds } from './script.js';

// The puzzles in story order, and three things made from them:
//   the rulebook   looked at, it opens at the rule that fits the next puzzle; the same one again: a clearer rule (rule.<id>.1 ...)
//   Help me play   after many tries that do nothing, the game offers to solve the next puzzle: Pip has a brilliant idea and does
//                  the right thing (the real lines play). Something missing turns up in the bag.
//   tests          can play the whole story from this list.
// Solved with help: counted in the save (helped): the story is finished, but not won (adventure.js tellHome).
//
// A puzzle: ready (conditions, see script.js), do: [[room, thing, verb or thing from the bag, lines to pick ...], ...], flags: set first.

export const PUZZLES = [];
export const puzzles = (...l) => PUZZLES.push(...l);

/** The puzzles that can be worked on now. */
export const open = (s) => PUZZLES.filter((p) => p.ch === s.save.scene && holds(s, p.ready.split(' ')));
export const currentPuzzle = (s) => open(s)[0] || null;

/** The rule for now: the next puzzle that is possible in this room, and a clearer rule each time. */
export function rule(s) {
  const l = open(s);
  if (!l.length) return 'rule.none';
  const seen = (s.save.rules ||= {}), here = l.filter((p) => p.do[0][0] === s.room.id), from = here.length ? here : l;
  const has = (p, n) => t(`rule.${p.id}.${n}`) !== `rule.${p.id}.${n}`;
  const p = from.find((x) => x.id === s.lastRule) || from[0], n = (seen[p.id] || 0) + 1;
  if (has(p, n)) { seen[p.id] = n; s.lastRule = p.id; return `rule.${p.id}.${n}`; }
  // (everything said about this one: on to the next that has something left, or the last rule again)
  const q = from.find((x) => has(x, (seen[x.id] || 0) + 1));
  if (q) { s.lastRule = q.id; seen[q.id] = (seen[q.id] || 0) + 1; return `rule.${q.id}.${seen[q.id]}`; }
  s.lastRule = from[(from.indexOf(p) + 1) % from.length].id;
  return `rule.${s.lastRule}.${seen[s.lastRule]}`;
}

/** A thing used where it does nothing: a try at the current puzzle. s: the engine. */
export function triedPuzzle(s) {
  const pz = currentPuzzle(s);
  if (!pz || s.mode === 'title') return;
  struggle(s.host, s.host.players[0], 'any', `adv.${pz.id}`, { skip: () => skipPuzzle(s, pz), speed: false });
}

/** A try in a contest; the skip makes the other one laugh at whatever comes next. */
export function triedContest(s, rival) {
  struggle(s.host, s.host.players[0], 'any', `adv.contest.${rival}`, { skip: () => { s.contestGiveUp = true; helped(s, `contest.${rival}`); }, speed: false });
}

const helped = (s, id) => {
  s.save.helped = (s.save.helped || 0) + 1;
  markSkipped(s.game.roster.progress, 'adventure', id);
  s.game.roster.save();
};

/** The skip: Pip goes there and does it (the real lines). */
export function skipPuzzle(s, pz) {
  if (!holds(s, pz.ready.split(' '))) return;
  helped(s, pz.id);
  overcame(s.host, `adv.${pz.id}`);
  if (pz.contest) s.contestGiveUp = true;
  s.run(function* solveItself(e) {
    yield e.say('narr', 'adv.skip.idea');
    for (const f of pz.flags || []) e.setFlag(f);
    for (const k of pz.acts || []) e.learn(...k);
    for (const [room, thing, what, ...picks] of pz.do) {
      const verbs = ['use', 'take', 'talk', 'go', 'look'], need = verbs.includes(what) ? [] : what.split('+'), item = need[0];
      if (need.some((i) => !e.has(i))) { need.forEach((i) => !e.has(i) && e.give(i)); yield e.say('pip', 'adv.skip.pocket'); }
      if (room === 'bag') { yield* e.toIter((x) => x.combineScript(...need)); continue; }
      if (e.room.id !== room) yield e.goRoom(room, 'start');
      const h = e.hotspots().find((x) => x.id === thing);
      if (!h) continue;
      const w = e.walkTo(thing);
      if (w) yield w;
      e.faceHotspot(h);
      e.autoPick = [...picks];
      const it = e.toIter(e.handlerFor(h, item ? 'useOn' : what, item), { hs: h, verb: what, item });
      if (it) yield* it;
      e.autoPick = null;
    }
  });
}

// A story could once be saved in the middle of a scene, and go on with something missing. [chapter, thing, when it should be there]
const LOST = [
  [2, 'letterA', '!letterA.done'], [2, 'letterB', '!letterB.done'], [2, 'letterC', '!gullon !key.got'], [2, 'coin', 'coin.got !wob.free'], [2, 'key', 'key.got !read.register'],
  [4, 'candle', '!smell.done'], [4, 'wax', '!sock.stuck'], [5, 'wob', '!mayor.whole'],
];
/** Put back what such a save has lost. save: engine.save. */
export function mendSave(save) {
  const s = { save, flag: (f) => save.flags[f], has: (i) => save.inventory.includes(i) };
  for (const [ch, item, when] of LOST) if (save.scene === ch && !s.has(item) && holds(s, when.split(' '))) save.inventory.push(item);
  if (save.scene === 4) save.flags.ch4 = true;
}
