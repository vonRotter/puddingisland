import { addStrings } from '../../core/i18n.js';

// The screenplay. The story is written in plain lines, English and Norwegian side by side (story1.js ...):
//
//   = quay.gull | seagull | måke            a name or another single text, by its key
//   @quay.gull.look socks !away             a block of lines; played when this is looked at and the flags fit
//   pip(shock): Hello! | Hei!               somebody says something, with a face (puppet.js MOODS)
//   *set socks                              something happens (CMDS, or doing() for what only one room can do)
//   ~quay.grum met                          a conversation: the lines after it open it
//   ? form met once: May I...? | Kan ...?  a line Pip may pick; what follows is the answer. once: gone when used. end: last one.
//
// Blocks with the same name: the first whose flags fit is used; several that fit are taken in turn. Names: room.thing.verb,
// with look, use, take, talk, go, or the id of a thing in the bag as the verb; thing.item (any room) and gen.item are next.
// Conditions: flag, !flag, has:item, !has:item, n:name>2. All of them must be true.

export const BLOCKS = new Map();
export const TALKS = new Map();

const both = (txt, where) => {
  const i = txt.indexOf(' | ');
  if (i < 0) throw new Error(`no Norwegian: ${where}: ${txt}`);
  return [txt.slice(0, i).trim(), txt.slice(i + 3).trim()];
};
const conds = (s) => s.split(/\s+/).filter((w) => w && !['once', 'end', 'quiet'].includes(w)).map((w) => w.replace(/^\?/, ''));

export function story(src) {
  const en = {}, no = {};
  let into = null, name = '', talk = null;
  const put = (key, txt) => { const [a, b] = both(txt, key); if (en[key] !== undefined) throw new Error(`twice: ${key}`); en[key] = a; no[key] = b; };
  for (const raw of src.split('\n')) {
    const l = raw.trim();
    if (!l || l.startsWith('//')) continue;
    let m;
    if (l[0] === '=') { const k = l.slice(1).trim(), i = k.indexOf(' | '); put(k.slice(0, i).trim(), k.slice(i + 3)); continue; }
    if (l[0] === '@' || l[0] === '~') {
      const [id] = l.slice(1).split(/\s+/), c = conds(l.slice(1 + id.length)), map = l[0] === '@' ? BLOCKS : TALKS;
      if (l[0] === '@') { if (!map.has(id)) map.set(id, []); const v = map.get(id); into = []; v.push({ c, lines: into }); name = `${id}~${v.length}`; talk = null; } else {
        if (!map.has(id)) map.set(id, { id, intros: [], options: [] });
        talk = map.get(id); into = []; talk.intros.push({ c, lines: into }); name = `${id}~${talk.intros.length}`;
      }
      continue;
    }
    if (l[0] === '?' && talk && (m = l.match(/^\?\s*(.+?):\s+(.*)$/))) {
      const w = m[1].split(/\s+/), id = w[0], key = `${talk.id}.o.${id}`;
      into = []; put(key, m[2]);
      talk.options.push({ id, key, c: conds(w.slice(1).join(' ')), once: w.includes('once'), end: w.includes('end'), quiet: w.includes('quiet'), lines: into });
      name = `${talk.id}.a.${id}`;
      continue;
    }
    if (!into) throw new Error(`line outside a block: ${l}`);
    if (l[0] === '*') { const [cmd, ...args] = l.slice(1).split(/\s+/); into.push({ cmd, args }); continue; }
    if ((m = l.match(/^([a-z]\w*)(?:\((\w+)\))?:\s+(.*)$/))) { const key = `${name}.${into.filter((x) => x.key).length + 1}`; put(key, m[3]); into.push({ who: m[1], mood: m[2], key }); continue; }
    throw new Error(`what is this: ${l}`);
  }
  addStrings({ en, no });
}

/** Are all of these true? */
export function holds(s, c) {
  return c.every((w) => {
    const not = w[0] === '!', k = not ? w.slice(1) : w;
    let v;
    if (k.startsWith('has:')) v = s.has(k.slice(4));
    else if (k.startsWith('n:')) { const [, n, op, x] = k.match(/^n:([\w.]+)([<>=])(\d+)$/), y = count(s, n); v = op === '>' ? y > +x : op === '<' ? y < +x : y === +x; } else v = !!s.flag(k);
    return v !== not;
  });
}
export const count = (s, name) => { const v = s.save.sets?.[name]; return v ? v.length : +s.flag(name) || 0; };

/** Is there something to say here now? */
export const has = (s, id) => !!BLOCKS.get(id)?.some((b) => holds(s, b.c));

/** The lines of a block now, or null. */
export function block(s, id) {
  const v = BLOCKS.get(id);
  if (!v) return null;
  const fit = v.filter((b) => holds(s, b.c));
  if (!fit.length) return null;
  // (the ones with the same flags as the first are told in turn)
  const same = fit.filter((b) => b.c.join() === fit[0].c.join());
  if (same.length === 1) return same[0].lines;
  const t = (s.turns ||= {}), n = (t[id] = (t[id] ?? -1) + 1);
  return same[n % same.length].lines;
}

const DO = new Map();
/** What only this story can do: doing({ name(s, ...args) {} }), a function or a script; *name in the screenplay. */
export const doing = (o) => { for (const k of Object.keys(o)) { if (DO.has(k)) throw new Error(`twice: *${k}`); DO.set(k, o[k]); } };

const isIter = (x) => x && typeof x.next === 'function';

doing({
  set: (s, f, v) => s.setFlag(f, v === undefined ? true : +v), clear: (s, f) => s.setFlag(f, false), add: (s, f, n = 1) => s.setFlag(f, (+s.flag(f) || 0) + +n),
  give: (s, i) => s.give(i), drop: (s, i) => s.drop(i), sfx: (s, n) => s.sfx(n), noise: (s, n) => s.noise(n), wait: (s, n) => s.wait(+n), face: (s, who, d) => s.face(who, +d),
  mood: (s, who, m) => s.actors[who]?.puppet?.mood(m), hop: (s, who, k = 1) => s.actors[who]?.puppet?.hop(+k), pose: (s, who, p) => { const q = s.actors[who]?.puppet; if (q) q.pose = p; },
  walk: (s, a, b) => (b === undefined ? s.walkTo(a) : s.walk(+a, +b)), room: (s, r, e) => s.goRoom(r, e), loud: (s, k = 1) => s.loud(+k), cam: (s, x, z) => s.shot(x === 'off' ? null : +x, +z),
  float: (s, key, who = 'pip') => { const a = s.actors[who]; if (a?.head) s.float(key, a.head(new s.V3())); },
  learn: (s, kind, id) => s.learn(kind, id), play: (s, id) => runBlock(s, id), talk: (s, id) => runTalk(s, id), collect: (s, set, id) => { s.collect(set, id); }, theory: (s, id) => { s.collect('theories', id); },
  goal: (s) => s.hint('adv.help', 10), chapter: (s, n) => s.nextChapter(+n), finish: (s) => s.toBeContinued(),
});

/** Runs lines; the result 'break' means: leave the conversation too. */
export function* runLines(s, lines) {
  for (const l of lines) {
    if (l.key) { yield s.say(l.who, l.key, null, { mood: l.mood }); continue; }
    if (l.cmd === 'break') return 'break';
    if (l.cmd === 'if') { if (!holds(s, l.args)) return undefined; continue; }
    const f = DO.get(l.cmd);
    if (!f) throw new Error(`*${l.cmd}?`);
    const r = f(s, ...l.args);
    if (isIter(r)) { if ((yield* r) === 'break') return 'break'; } else if (r?.type) yield r;
  }
  return undefined;
}
export function* runBlock(s, id) {
  const b = block(s, id);
  return b ? yield* runLines(s, b) : undefined;
}

/** A conversation: an opening, then Pip picks lines until one of them is the last. */
export function* runTalk(s, id) {
  const T = TALKS.get(id), used = new Set(s.flag(`said.${id}`) || []);
  const fit = T.intros.filter((b) => holds(s, b.c));
  if (fit.length && (yield* runLines(s, fit[0].lines)) === 'break') return;
  for (;;) {
    const opts = T.options.filter((o) => holds(s, o.c) && !(o.once && used.has(o.id)));
    if (!opts.length) return;
    const o = opts[yield s.choose(opts.map((x) => ({ text: x.key, used: used.has(x.id) && !x.end })))];
    if (!used.has(o.id)) { used.add(o.id); s.setFlag(`said.${id}`, [...used]); }
    if (!o.quiet) yield s.say('pip', o.key);
    if ((yield* runLines(s, o.lines)) === 'break' || o.end) return;
  }
}

/** For the tests: every *command, speaker, and face used in the screenplay, and the blocks that can never be reached. */
export function usedWords() {
  const cmds = new Set(), who = new Set(), moods = new Set(), learn = new Set();
  const read = (lines) => lines.forEach((l) => { if (l.key) { who.add(l.who); if (l.mood) moods.add(l.mood); } else { cmds.add(l.cmd); if (l.cmd === 'learn') learn.add(l.args.join('.')); } });
  for (const v of BLOCKS.values()) v.forEach((b) => read(b.lines));
  for (const t of TALKS.values()) { t.intros.forEach((b) => read(b.lines)); t.options.forEach((o) => read(o.lines)); }
  const dead = [];
  for (const [id, v] of [...BLOCKS, ...[...TALKS].map(([k, t]) => [k, t.intros])]) v.forEach((b, i) => { if (v.slice(0, i).some((a) => a.c.join() !== b.c.join() && a.c.every((w) => b.c.includes(w)))) dead.push(`${id} ${b.c}`); });
  return { dead, unknown: [...cmds].filter((c) => !DO.has(c) && c !== 'break' && c !== 'if'), who: [...who], moods: [...moods], learn: [...learn] };
}
