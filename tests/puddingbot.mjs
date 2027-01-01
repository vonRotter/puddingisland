// Plays Pudding Island in the page: window.adv drives the engine the way a player does (point at a thing, a verb or a thing
// from the bag, pick a line), and speech is clicked away.
export async function openPudding(page, save = null) {
  await page.evaluate((sv) => {
    const g = window.game;
    window.old = g.current;
    if (sv) g.roster.progress.adventure = sv; else delete g.roster.progress.adventure;
    window.old.engine.mode = 'title'; // (its own save is not wanted any more)
    g.goHub(); // (its title, with that save)
  }, save);
  await page.waitForFunction(() => window.game.current?.key === 'adventure' && window.game.current !== window.old && !window.game.switching, null, { timeout: 60000 });
  await page.evaluate(() => {
    const g = window.game, k = g.current, e = k.engine;
    g.ui.wipe = (fn) => { fn?.(); return Promise.resolve(); };
    if (!window.__draw) k.render = () => {}; // (nothing is drawn: many times faster)
    const said = [];
    const say = e.startSay.bind(e);
    const wrong = new Set(); // (said by somebody who is not there, or a text that does not exist)
    e.startSay = (c) => { said.push(`${c.who}:${c.key}`); if (!e.actors[c.who]) wrong.add(`${c.who} is not in ${e.room.id} (${c.key})`); const r = say(c); if (c.text === c.key) wrong.add(`no text ${c.key}`); return r; };
    let press = false;
    e.readInput = () => ({ x: 0, y: 0, a: press, b: false, c: false, sx: 0, sy: 0, click: false, right: false });
    const tick = () => { k.time += 1 / 30; for (const l of [...(k.timers || [])]) { l.t -= 1 / 30; if (l.t <= 0) { k.timers.splice(k.timers.indexOf(l), 1); l.fn(); } } k.update(1 / 30); };
    // Until the script is over. picks: lines to say, by their id, in order (then "bye", or the first that is left).
    // 'all': every line that is left, one after the other.
    // acts: what to do in a contest, one { face, noise, hat } after the other (then the winning one)
    const settle = async (picks = [], acts = []) => {
      const all = picks === 'all'; picks = all ? [] : [...picks]; acts = [...acts];
      for (let i = 0; i < 60000; i++) {
        const c = e.script?.cmd;
        press = false;
        if (e.mode === 'end' ? k.state !== 'play' : e.mode !== 'script' && !e.walker && !e.pending) return true;
        if (c?.type === 'choose' && c.t > 0.2) {
          const ids = c.options.map((o) => o.text.split('.').pop());
          let j = picks.length ? ids.indexOf(picks[0]) : -1;
          if (j >= 0) picks.shift(); else if (picks.length) throw new Error(`no line ${picks[0]} in ${ids}`); else { j = all ? c.options.findIndex((o, k) => !o.used && !ids[k].startsWith('bye')) : -1; if (j < 0) j = ids.findIndex((x) => x.startsWith('bye')); }
          c.index = Math.max(0, j); press = true;
        } else if (c?.type === 'contest' && c.t > 0.3) {
          const a = acts.shift() || window.adv.rivals[c.rival].want;
          if (a === 'leave') c.index = Object.keys(c.lists).length + 1;
          else { for (const r of Object.keys(c.lists)) { if (!c.lists[r].includes(a[r])) throw new Error(`Pip does not know ${r} ${a[r]}: ${c.lists[r]}`); c.pick[r] = a[r]; } c.index = Object.keys(c.lists).length; }
          press = true;
        } else if (c?.type === 'say' && c.t > 0.31) press = true;
        else if (c?.type === 'card' && c.t > 1.3) press = true;
        tick();
        if (i % 60 === 0 || c?.type === 'room') await new Promise((r) => setTimeout(r, 0));
      }
      throw new Error(`stuck: ${e.mode} ${JSON.stringify(e.script?.cmd?.type)} ${said.at(-1)}`);
    };
    const act = async (id, verb, item, picks = [], acts = []) => {
      const h = e.hotspots().find((x) => x.id === id);
      if (!h) throw new Error(`no ${id} in ${e.room.id}`);
      if (item && !e.has(item)) throw new Error(`no ${item} in the bag`);
      const n = said.length;
      e.interact(h, item ? 'useOn' : verb || e.verbFor(h), item);
      await settle(picks, acts);
      return said.slice(n);
    };
    const bag = async (a, b) => { const n = said.length; if (b) e.combineItems(a, b); else e.lookItem(a); await settle(); return said.slice(n); };
    window.adv = { e, k, said, wrong, settle, act, bag, tick,
      start: async (which) => { e.updateTitle({ sy: 0, a: false }); e.time = 1; e.title.index = e.title.options.findIndex((o) => o.id === which); e.updateTitle({ sy: 0, a: true }); await new Promise((r) => setTimeout(r, 30)); e.ui.setTitle(null); await settle(); },
      flag: (f) => !!e.flag(f), items: () => [...e.save.inventory].sort().join() };
  });
  await page.evaluate(() => { const st = window.game.current.story; window.adv.story = st; window.adv.rivals = st.RIVALS; });
}
