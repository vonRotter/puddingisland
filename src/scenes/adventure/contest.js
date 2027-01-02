import { t } from '../../core/i18n.js';
import { runBlock, holds } from './script.js';
import { triedContest } from './skip.js';
import * as P from './props.js';

// The straight-face contest: pick a face, a noise, and a hat. The other one has one of each that they cannot resist. After
// each try you hear how many of the three hit home; after TRIES wrong ones Pip laughs, and may try again. What was tried
// stays in Pip's notebook (flag notes.<rival>). Lists and winners: RIVALS; what Pip knows: save.acts (s.learn()).

export const TRIES = 5;

/** Every face, noise, and hat. Names: act.<kind>.<id> in the story files. */
export const ACTS = {
  face: { cod: 'cod', lick: 'lick', grump: 'grump', gums: 'gums', important: 'important', stone: 'stone', teeth: 'teeth' },
  noise: { squeak: 'squeak', blorp: 'blorp', horn: 'horn', mine: 'mine', rasp: 'rasp', hmm: 'hmm', drip: 'drip' },
  hat: { tiny: () => P.thimble(), bucket: () => P.bucketHat(), starfish: () => P.starfish(), sock: () => P.sockHat(), doily: () => P.doily(), lid: () => P.glassLid(0.3), cream: () => P.creamHat() },
  // the last contest: a whole town helps
  who: { mayor: 1, granny: 1, grum: 1, claw: 1, digby: 1, stan: 1 },
  does: { bow: 1, dance: 1, slip: 1, hush: 1, sneeze: 1 },
  wears: { gull: 1, wob: 1, pot: 1, pants: 1, cap: 1 },
};

// tell: says which of the three it was (the first one teaches the game)
export const RIVALS = {
  grum: { who: 'grum', rows: ['face', 'noise', 'hat'], want: { face: 'cod', noise: 'squeak', hat: 'tiny' }, tell: true },
  granny: { who: 'granny', rows: ['face', 'noise', 'hat'], want: { face: 'important', noise: 'rasp', hat: 'sock' } },
  flan: { who: 'flan', rows: ['who', 'does', 'wears'], want: { who: 'mayor', does: 'slip', wears: 'gull' }, stage: true },
};

export const known = (s, kind) => Object.keys(ACTS[kind]).filter((id) => (kind in (s.save.acts || {}) ? s.save.acts[kind].includes(id) : ['who', 'does', 'wears'].includes(kind)));

/** What the picker on the screen needs (engine.js draws it every frame). */
export function card(s, cmd) {
  const R = RIVALS[cmd.rival];
  return {
    rows: R.rows.map((k) => ({ label: t(`act.${k}`), value: t(`act.${k}.${cmd.pick[k]}`), n: cmd.lists[k].length })),
    index: cmd.index, go: t('act.go'), leave: t('act.leave'),
    left: TRIES - cmd.tries, tries: TRIES, title: t('act.title'), cheeks: t('act.cheeks'), notes: t('act.notes'),
    log: notes(s, cmd.rival).slice(-6).map((n) => ({ text: R.rows.map((k) => t(`act.${k}.${n[k]}`)).join(' · '), hits: n.hits, on: R.tell ? R.rows.map((k) => n[k] === R.want[k]) : null })),
  };
}
const notes = (s, r) => s.flag(`notes.${r}`) || [];

/** Show the pick: Pip (or the town) tries it on. */
export function preview(s, cmd, kind) {
  const id = cmd.pick[kind], R = RIVALS[cmd.rival];
  if (R.stage) { s.room.def.stage?.(s, cmd.pick, kind); return; }
  if (kind === 'face') s.pipChar.mood(ACTS.face[id]);
  else if (kind === 'hat') s.wear(ACTS.hat[id]());
  else if (kind === 'noise') s.noise(id);
}

export function* contest(s, rival) {
  const R = RIVALS[rival], lists = {}, pick = {};
  for (const k of R.rows) { lists[k] = known(s, k); pick[k] = lists[k][0]; }
  const last = notes(s, rival).at(-1);
  if (last) for (const k of R.rows) if (lists[k].includes(last[k])) pick[k] = last[k];
  const me = s.actors[R.who];
  // (Pip turns half towards the camera: the face is the whole point)
  s.face('pip', R.stage ? 0 : 0.4 * (Math.sign((me?.puppet?.group.position.x ?? 9) - s.pip.position.x) || 1));
  let tries = 0, won = false;
  s.contestOn = rival;
  while (tries < TRIES && !won) {
    s.pipChar.mood('calm');
    const r = yield { type: 'contest', rival, lists, pick, tries, index: 0 };
    if (!r) { s.endContest(); yield* runBlock(s, `contest.${rival}.leave`); return false; }
    // the act
    s.contestHide = true;
    if (R.stage) yield* s.room.def.act(s, pick);
    else {
      s.pipChar.mood('calm'); s.wear(null); yield s.wait(0.35);
      s.wear(ACTS.hat[pick.hat]()); s.sfx('pop'); s.pipChar.squash(0.75); yield s.wait(0.55);
      s.pipChar.mood(ACTS.face[pick.face]); s.sfx('select'); yield s.wait(0.7);
      s.noise(pick.noise); s.pipChar.hop(0.7); yield s.wait(1.1);
    }
    const hits = s.contestGiveUp ? 3 : R.rows.filter((k) => pick[k] === R.want[k]).length;
    tries++;
    s.setFlag(`notes.${rival}`, [...notes(s, rival), { ...pick, hits }].slice(-30));
    won = hits === 3;
    if (won) break;
    const face = me?.puppet;
    face?.mood(['stone', 'strain', 'strain'][hits], false);
    if (hits) { face?.squash(0.9); s.sfx(hits === 2 ? 'giggle' : 'snort'); }
    yield s.wait(0.5 + hits * 0.3);
    yield* runBlock(s, `contest.${rival}.${hits}`);
    if (R.tell) for (const k of R.rows) if (pick[k] === R.want[k]) yield* runBlock(s, `contest.${rival}.yes.${k}`);
    face?.mood(face.base);
    triedContest(s, rival);
    if (tries < TRIES && !R.stage) { s.pipChar.mood('strain'); yield s.wait(0.5); }
  }
  s.contestGiveUp = false;
  if (won) s.setFlag(`first.${rival}`, tries);
  else if (!R.stage) { s.pipChar.mood('laugh'); s.sfx('bigGiggle'); s.pipChar.hop(1); yield s.wait(1.1); }
  yield* runBlock(s, `contest.${rival}.${won ? 'won' : 'lost'}`);
  s.endContest();
  return won;
}
/** May this contest be tried (is there enough to choose from)? */
export const ready = (s, rival) => RIVALS[rival].rows.every((k) => known(s, k).includes(RIVALS[rival].want[k])) && holds(s, []);
