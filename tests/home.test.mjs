// The save and what Couch hears of: each chapter, the end of the story, and that a story with skipped puzzles is not won.
import { open, close, ready, sim, pause, pick, test, assert, done } from './helper.mjs';
import { openPudding } from './puddingbot.mjs';

const page = await open();
const told = () => page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('p.tess-1.island.from.puddingisland'))?.done || {}).sort().join());
const clear = () => page.evaluate(() => localStorage.removeItem('p.tess-1.island.from.puddingisland'));

await test('a save from the old story starts over, with no error', async () => {
  await openPudding(page, { scene: 3, room: 'back', done: true, done2: true, inventory: ['spoon', 'gull'], flags: { 's3.cured': 1 }, comebacks: ['sneeze'] });
  const r = await page.evaluate(() => { const e = window.game.current.engine; return [e.title.options.map((o) => o.id).join('/'), e.save.scene, e.save.inventory.includes('gull')].join(); });
  assert(r === 'new,1,false', r);
});

await test('a story left through the pause menu is there to continue after a reload, with what Pip carries', async () => {
  await openPudding(page);
  await page.evaluate(async () => { const { adv } = window; await adv.start('new'); await adv.act('barnacles', 'take'); });
  await page.evaluate(() => { window.game.current.engine.pip.position.set(1, 0, 0.8); });
  await pause(page);
  await pick(page, 'title');
  await page.waitForFunction(() => window.game.current !== window.adv.k && window.game.current.engine.mode === 'title');
  await page.reload();
  await ready(page);
  const r = await page.evaluate(() => { const e = window.game.current.engine; return [e.title.options.map((o) => o.id).join('/'), e.save.inventory.includes('barnacle'), e.save.pos[0]]; });
  assert(r.join() === 'continue/new,true,1', r.join());
  assert((await told()) === '', await told());
});

/** The whole story with the skip; skip: false forgets that it was help. */
const end = (skip) => page.evaluate(async (skip) => {
  const { adv } = window, { e } = adv;
  await adv.start('new');
  for (let i = 0; i < 40 && e.mode !== 'end' && adv.k.state === 'play'; i++) { const p = adv.story.currentPuzzle(e); if (!p) break; adv.story.skipPuzzle(e, p); if (!skip) delete e.save.helped; await adv.settle(); }
  await new Promise((r) => setTimeout(r, 50));
  return document.querySelector('#ui').innerText;
}, skip);

await test('the end with puzzles skipped: finished, and the card says what is left to win it', async () => {
  await openPudding(page);
  const say = await end(true);
  assert((await told()) === 'finished,scene1,scene2,scene3,scene4', await told());
  assert(/Puzzles skipped: \d+/.test(say) && /Theories about the parcel/.test(say), say);
});

await test('the end with every puzzle solved: beaten, and the title says so', async () => {
  await clear();
  await openPudding(page);
  const say = await end(false);
  assert((await told()) === 'beaten,finished,scene1,scene2,scene3,scene4', await told());
  assert(!/skipped/.test(say) && /no longer on trial/.test(say), say);
  const sv = await page.evaluate(() => window.game.roster.progress.adventure);
  await openPudding(page, sv);
  const r = await page.evaluate(async () => { const { adv } = window, sub = adv.e.titleSub(); await adv.start('continue'); return [sub, adv.e.room.id, adv.e.mode, adv.e.hotspots().length]; });
  assert(/412/.test(r[0]) && r[3] > 0, r.join());
});

/** The save as it is on the disk right now, opened again. */
const leaveAndReturn = async () => openPudding(page, await page.evaluate(() => JSON.parse(JSON.stringify(window.game.roster.progress.adventure))));

await test('left in the middle of a scene: the story goes on from before it, and a chapter starts again from its card', async () => {
  await openPudding(page);
  await page.evaluate(async () => {
    const { adv } = window, { e } = adv, { PUZZLES } = adv.story; await adv.start('new');
    for (let i = 0; i < 20 && e.save.scene < 2; i++) { const p = adv.story.currentPuzzle(e); adv.story.skipPuzzle(e, p); for (let k = 0; k < 9000 && e.script && e.save.scene < 2; k++) { const c = e.script.cmd; e.readInput = () => ({ x: 0, y: 0, a: c?.t > 1.3, sx: 0, sy: 0 }); adv.tick(); } }
    for (let k = 0; k < 60; k++) adv.tick(); // (the card, and no letters yet)
    if (PUZZLES.length < 5 || !e.script || e.has('letterA')) throw new Error(`not in the opening: ${e.save.scene} ${!!e.script} ${e.save.inventory}`);
  });
  await leaveAndReturn();
  const r = await page.evaluate(async () => { const { adv } = window, { e } = adv, opts = e.title.options.map((o) => o.id).join('/'); await adv.start('continue'); return [opts, e.save.scene, ['A', 'B', 'C'].every((x) => e.has(`letter${x}`)), e.save.intro === undefined, e.mode].join(); });
  assert(r === 'continue/new,2,true,true,play', r);
});

await test('left on the way to school: the last morning is there, to the end; a save that lost a letter gets it back', async () => {
  await openPudding(page);
  const stuck = await page.evaluate(() => { const e = window.game.current.engine, s = JSON.parse(JSON.stringify(e.save)); return { ...s, scene: 5, room: 'school', pos: [0, 0.8], flags: { ...s.flags, laughed: true, signed: true, 'mayor.whole': true } }; });
  await openPudding(page, stuck);
  const r = await page.evaluate(async () => { const { adv } = window; await adv.start('continue'); return [adv.e.mode, adv.k.state, !!window.game.roster.progress.adventure.done5].join(); });
  assert(r === 'end,results,true' || /^end,(?!play)/.test(r) && r.endsWith('true'), r);
  await openPudding(page, { ...stuck, scene: 2, room: 'square', flags: { 'letterA.done': true } });
  const got = await page.evaluate(() => window.game.current.engine.save.inventory.filter((i) => i.startsWith('letter')).sort().join());
  assert(got === 'letterB,letterC', got);
});

await test('after a scene the camera follows Pip again, and one push too many does not start a talk once more', async () => {
  await openPudding(page);
  const r = await page.evaluate(async () => {
    const { adv } = window, { e } = adv; await adv.start('new');
    e.run(function* far(s) { s.shot(4, 1.7); yield s.wait(0.5); }); await adv.settle(); const free = e.fixedShot === null;
    await adv.act('grum', 'look'); e.pointer = { ...e.toScreen(e.actors.grum.puppet.group.position) }; e.readInput = () => ({ x: 0, y: 0, a: true, sx: 0, sy: 0 }); const n = adv.said.length; adv.tick(); adv.tick(); const calm = adv.said.length === n && e.mode === 'play' && !e.walker;
    return [free, calm].join();
  });
  assert(r === 'true,true', r);
});

await test('no console errors', async () => { await sim(page, 0.2); assert(!page.errors.length, page.errors.join('\n')); });
await close(page);
done();
