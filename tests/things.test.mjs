// Every thing in every chapter answers to every verb and to everything in the bag, before, halfway through, and after the puzzles.
import { open, close, test, assert, done } from './helper.mjs';
import { openPudding } from './puddingbot.mjs';

const page = await open();
const run = (fn, arg) => page.evaluate(fn, arg);
const ROOMS = { 1: ['quay'], 2: ['square', 'shop'], 3: ['club', 'ear'], 4: ['top', 'mine'], 5: ['beach'] };

for (let n = 1; n <= 5; n++) {
  await test(`chapter ${n}: every thing answers to every verb and everything in the bag`, async () => {
    await openPudding(page);
    const r = await run(async ([n, rooms]) => {
      const { adv } = window, { e } = adv, silent = new Set(); let count = 0; await adv.start('new');
      const base = JSON.stringify(e.save), bag = [...new Set(['spoon', 'parcel', 'pen', 'book', ...adv.story.PUZZLES.filter((p) => p.ch === n).flatMap((p) => p.do.map((d) => d[2])).filter((w) => !['use', 'take', 'talk', 'go', 'look'].includes(w) && !w.includes('+')), ...(n > 1 ? ['wob'] : [])])];
      const all = Object.fromEntries(adv.story.PUZZLES.filter((p) => p.ch === n).flatMap((p) => p.ready.split(' ')).filter((w) => !w.includes('has:')).map((w) => [w.replace('!', ''), true]));
      const half = Object.fromEntries(Object.keys(all).filter((_, i) => i % 2 === 0).map((k) => [k, true]));
      for (const room of rooms) for (const flags of [{}, half, all]) {
        const reset = () => { e.save = JSON.parse(base); Object.assign(e.save.flags, flags, n > 1 ? { 'wob.free': true } : {}); e.save.scene = n; e.save.inventory = [...bag]; e.script = null; e.mode = 'play'; e.pending = null; e.walker = null; e.contestOn = null; e.loadRoom(room, 'start'); };
        reset(); const ids = e.hotspots().map((h) => h.id);
        for (const id of ids) for (const v of ['look', 'use', 'take', ...bag.map((b) => `+${b}`)]) {
          reset(); const from = adv.said.length, h = e.hotspots().find((x) => x.id === id), st = e.standFor(h); if (st) { e.pip.position.x = st[0]; e.pip.position.z = st[1]; }
          e.interact(h, v[0] === '+' ? 'useOn' : v, v[0] === '+' ? v.slice(1) : null);
          for (let i = 0; i < 600 && (e.mode === 'script' || e.walker); i++) { if (e.script?.cmd?.type === 'choose' || adv.said.length > from) break; adv.tick(); }
          if (adv.said.length === from && e.mode !== 'script' && e.room.id === room) silent.add(`${room} ${id} ${v}`);
          if (++count % 10 === 0) await new Promise((q) => setTimeout(q, 0));
        }
      }
      return { count, silent: [...silent], wrong: [...adv.wrong] };
    }, [n, ROOMS[n]]);
    assert(r.count > 150 && !r.silent.length && !r.wrong.length, JSON.stringify(r).slice(0, 1500));
  });
}

await test('no console errors', async () => assert(!page.errors.length, page.errors.slice(0, 3).join('\n')));
await close(page);
done();
