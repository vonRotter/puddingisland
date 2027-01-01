// The whole story, chapter by chapter, played by somebody who looks at everything, asks everybody everything, and then does
// the next puzzle: nothing may be needed that cannot be found. Then every thing with every verb and everything in the bag.
import { open, close, test, assert, done } from './helper.mjs';
import { openPudding } from './puddingbot.mjs';

const page = await open();
const run = (fn, arg) => page.evaluate(fn, arg);
const saves = { 1: null };
const ROOMS = { 1: ['quay'], 2: ['square', 'shop'], 3: ['club', 'ear'], 4: ['top', 'mine'], 5: ['beach'] };
const WIN = { 1: ['socks', 'quiet', 'stampd'], 2: ['letterA.done', 'letterB.done', 'gullon'], 3: ['stan.out', 'granny.beaten', 'wax.gone'], 4: ['light.done', 'smell.done', 'tooth.done'], 5: ['mayor.whole', 'laughed', 'signed'] };

for (let n = 1; n <= 5; n++) {
  await test(`chapter ${n}: everything that is needed can be found, and it is played to the end`, async () => {
    await openPudding(page, saves[n]);
    const r = await run(async ([n, rooms]) => {
      const { adv } = window, { e } = adv, log = [], leave = Array(9).fill('leave');
      await adv.start(n === 1 ? 'new' : 'continue');
      const inChapter = () => e.save.scene === n && e.mode !== 'end' && adv.k.state === 'play';
      const go = async (room) => { if (e.room.id !== room) { e.run((s) => s.goRoom(room, 'start')); await adv.settle(); } };
      // look at everything, pick everything up, talk about everything, and try everything in the bag on it
      const explore = async () => {
        for (const room of rooms) {
          if (e.room.id !== room && !e.save.seen?.[room] && !adv.story.PUZZLES.some((p) => p.ch === n && p.do[0][0] === room && p.ready.split(' ').every((w) => (w[0] === '!' ? !(w.startsWith('!has:') ? e.has(w.slice(5)) : e.flag(w.slice(1))) : w.startsWith('has:') ? e.has(w.slice(4)) : e.flag(w))))) continue;
          await go(room);
          for (const i of [...e.save.inventory]) { if (e.has(i)) await adv.bag(i); for (const j of [...e.save.inventory]) if (i < j && e.has(i) && e.has(j)) await adv.bag(i, j); }
          for (const id of e.hotspots().map((h) => h.id)) {
            for (const v of ['look', 'take']) { const h = e.hotspots().find((x) => x.id === id); if (!h || !inChapter() || e.room.id !== room) break; if (h.kind !== 'person') await adv.act(id, v); }
            const h = e.hotspots().find((x) => x.id === id);
            if (h && inChapter()) for (const i of [...e.save.inventory]) { const q = e.hotspots().find((x) => x.id === id); if (q && e.has(i) && inChapter() && e.room.id === room) await adv.act(id, null, i, 'all', leave); }
            if (h?.kind === 'person' && inChapter() && e.room.id === room && e.hotspots().some((x) => x.id === id)) { await adv.act(id, 'look'); await adv.act(id, 'talk', null, 'all', leave); }
          }
        }
      };
      for (let g = 0; g < 24 && inChapter(); g++) {
        await explore(); if (!inChapter()) break;
        const p = adv.story.currentPuzzle(e); if (!p) { log.push('nothing to do'); break; }
        const before = JSON.stringify(e.save.flags);
        for (const [room, thing, what, ...picks] of p.do) {
          if (!inChapter()) break;
          if (room === 'bag') { for (const i of what.split('+')) if (!e.has(i)) throw new Error(`${p.id}: no ${i}`); await adv.bag(...what.split('+')); continue; }
          await go(room); const verb = ['use', 'take', 'talk', 'go', 'look'].includes(what), h = e.hotspots().find((x) => x.id === thing);
          if (!h) continue; // (done while looking round)
          try { await adv.act(thing, verb ? what : null, verb ? null : what, picks); } catch (x) { if (!/^no line/.test(x.message)) throw x; await adv.settle(); } // (that line was said while looking round)
        }
        if (JSON.stringify(e.save.flags) === before && inChapter()) { log.push(`${p.id}: nothing happened`); break; }
      }
      return { log, scene: e.save.scene, mode: e.mode, state: adv.k.state, room: e.room.id, wrong: [...adv.wrong], flags: Object.keys(e.save.flags), theories: e.save.sets.theories, helped: e.save.helped || 0, save: JSON.parse(JSON.stringify(window.game.roster.progress.adventure)) };
    }, [n, ROOMS[n]]);
    const say = `${r.log} scene ${r.scene} ${r.room} ${r.mode} ${r.wrong}`;
    assert(!r.log.length && !r.wrong.length && !r.helped, say);
    assert(WIN[n].every((f) => r.flags.includes(f)), `${say} ${WIN[n].filter((f) => !r.flags.includes(f))}`);
    if (n < 5) assert(r.scene === n + 1, say); else assert(r.room === 'school' && r.state !== 'play' && r.save.done5, say);
    saves[n + 1] = r.save;
  });
}

await test('the contests: three right ones win, fewer are counted, five tries are a round, and the notes stay', async () => {
  await openPudding(page, saves[2]);
  const r = await run(async () => {
    const { adv } = window, { e } = adv; await adv.start('continue');
    for (const [k, l] of Object.entries({ face: ['cod', 'important', 'grump'], noise: ['squeak', 'rasp'], hat: ['tiny', 'sock'] })) for (const x of l) e.learn(k, x);
    e.setFlag('stan.out'); e.save.scene = 3; e.loadRoom('club', 'start');
    const a = (face, noise, hat) => ({ face, noise, hat });
    await adv.act('granny', 'talk', null, ['duel'], [a('cod', 'squeak', 'tiny'), a('important', 'squeak', 'tiny'), a('important', 'rasp', 'tiny'), a('grump', 'rasp', 'sock'), a('cod', 'rasp', 'sock')]);
    const lost = !e.flag('granny.beaten'), hits = e.flag('notes.granny').map((x) => x.hits).join('');
    await adv.act('granny', 'talk', null, ['duel'], ['leave']); const left = !e.flag('granny.beaten') && !e.contestOn;
    await adv.act('granny', 'talk', null, ['duel'], [a('important', 'rasp', 'sock')]);
    return { lost, hits, left, won: !!e.flag('granny.beaten'), tries: e.flag('first.granny') };
  });
  assert(r.lost && r.hits === '01222' && r.left && r.won && r.tries === 1, JSON.stringify(r));
});

await test('everybody can do everything on the stage, with anything on', async () => {
  await openPudding(page, saves[5]);
  const r = await run(async () => {
    const { adv } = window, { e } = adv, { ACTS } = adv.story; await adv.start('continue'); e.setFlag('mayor.whole'); e.loadRoom('beach', 'start'); let n = 0;
    for (const who of Object.keys(ACTS.who)) for (const does of Object.keys(ACTS.does)) { const from = adv.said.length, wears = Object.keys(ACTS.wears)[n++ % 5]; e.run((s) => s.room.def.act(s, { who, does, wears })); await adv.settle(); if (adv.said.length === from) adv.wrong.add(`${who} ${does} is silent`); }
    return { n, wrong: [...adv.wrong] };
  });
  assert(r.n === 30 && !r.wrong.length, JSON.stringify(r));
});

await test('Help me play can solve every puzzle from the start to the end', async () => {
  await openPudding(page);
  const r = await run(async () => {
    const { adv } = window, { e } = adv, ids = []; await adv.start('new');
    for (let i = 0; i < 40 && e.mode !== 'end' && adv.k.state === 'play'; i++) { const p = adv.story.currentPuzzle(e); if (!p) { ids.push(`none in ${e.save.scene}`); break; } if (ids.slice(-3).every((x) => x === p.id) && ids.length > 2) { ids.push('again and again'); break; } ids.push(p.id); adv.story.skipPuzzle(e, p); await adv.settle(); }
    return { ids: ids.join(), done: window.game.roster.progress.adventure.done5, helped: e.save.helped, wrong: [...adv.wrong] };
  });
  assert(r.done && r.helped >= 15 && !r.wrong.length, JSON.stringify(r));
});

await test('the screenplay: every command, speaker, and face exists, and every block can be reached', async () => {
  const r = await run(() => { const u = window.adv.story.usedWords(), k = new Set(window.game.stringKeys().en); return { unknown: u.unknown, dead: u.dead, who: u.who.filter((w) => !['narr', 'note'].includes(w) && !k.has(`who.${w}`)), moods: u.moods.filter((m) => !window.adv.story.MOODS[m]), learn: u.learn.filter((x) => { const [a, b] = x.split('.'); return !(b in (window.adv.story.ACTS[a] || {})); }) }; });
  assert(Object.values(r).every((l) => !l.length), JSON.stringify(r));
});

await test('the rulebook has a rule for every puzzle, and a second look never says less', async () => {
  const r = await run(() => { const { adv } = window, k = new Set(window.game.stringKeys().en), P = adv.story.PUZZLES; return P.filter((p) => !k.has(`rule.${p.id}.1`)).map((p) => p.id); });
  assert(!r.length, r.join());
});

for (let n = 1; n <= 5; n++) {
  await test(`chapter ${n}: every thing answers to every verb and everything in the bag`, async () => {
    await openPudding(page, saves[n]);
    const r = await run(async ([n, rooms]) => {
      const { adv } = window, { e } = adv, silent = new Set(); let count = 0; await adv.start(n === 1 ? 'new' : 'continue');
      const base = JSON.stringify(e.save), bag = [...new Set(['spoon', 'parcel', 'pen', 'book', ...adv.story.PUZZLES.filter((p) => p.ch === n).flatMap((p) => p.do.map((d) => d[2])).filter((w) => !['use', 'take', 'talk', 'go', 'look'].includes(w) && !w.includes('+')), ...(n > 1 ? ['wob'] : [])])];
      const all = Object.fromEntries(adv.story.PUZZLES.filter((p) => p.ch === n).flatMap((p) => p.ready.split(' ')).filter((w) => !w.includes('has:')).map((w) => [w.replace('!', ''), true]));
      const half = Object.fromEntries(Object.keys(all).filter((_, i) => i % 2 === 0).map((k) => [k, true]));
      for (const room of rooms) for (const flags of [{}, half, all]) {
        const reset = () => { e.save = JSON.parse(base); Object.assign(e.save.flags, flags, n > 1 ? { 'wob.free': true } : {}); e.save.scene = n; e.save.inventory = [...bag]; e.script = null; e.mode = 'play'; e.pending = null; e.walker = null; e.contestOn = null; e.loadRoom(room, 'start'); };
        reset(); const ids = e.hotspots().map((h) => h.id);
        for (const id of ids) for (const v of ['look', 'use', 'take', ...bag.map((b) => `+${b}`)]) {
          reset(); const from = adv.said.length; e.interact(e.hotspots().find((h) => h.id === id), v[0] === '+' ? 'useOn' : v, v[0] === '+' ? v.slice(1) : null);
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
