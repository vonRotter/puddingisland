// English / Norwegian (bokmål) text. t('key', { vars }) returns the current language.

const en = {
  'go': 'GO!',
  'lang.name': 'English',
  'footer.continue': 'press jump to continue',
  'color.0': 'Coral',
  'color.1': 'Sunny',
  'color.2': 'Mint',
  'color.3': 'Sky',
  'color.4': 'Grape',
  'color.5': 'Tangerine',
  'device.kb0': 'WASD',
  'device.kb1': 'Arrows',
  'device.kb2': 'IJKL',
  'device.kb3': 'Numpad',
  'device.gp': 'Pad {n}',
  'key.space': 'Space',
  'key.rshift': 'R-Shift',
  'key.rctrl': 'R-Ctrl',
  'key.numdec': 'Num .',
  'pad.up': 'D-pad ↑',
  'pad.down': 'D-pad ↓',
  'pad.leftRight': 'D-pad ←/→',
  'gamepad': 'Gamepad',
  'voice.none': 'This device has no English voice to read with',
  'voice.sample': 'Hi! This is how I sound now.',
  'pause.title': 'Paused',
  'pause.resume': 'Resume',
  'pause.hint': 'Stick up/down · [OK]: choose · [BACK] or Start: resume',
};

const no = {
  'go': 'KJØR!',
  'lang.name': 'Norsk',
  'footer.continue': 'trykk hopp for å fortsette',
  'color.0': 'Korall',
  'color.1': 'Solgul',
  'color.2': 'Mynte',
  'color.3': 'Himmel',
  'color.4': 'Drue',
  'color.5': 'Mandarin',
  'device.kb0': 'WASD',
  'device.kb1': 'Piler',
  'device.kb2': 'IJKL',
  'device.kb3': 'Talltastatur',
  'device.gp': 'Kontroll {n}',
  'key.space': 'Mellomrom',
  'key.rshift': 'H-Shift',
  'key.rctrl': 'H-Ctrl',
  'key.numdec': 'Num ,',
  'pad.up': 'Styrekryss ↑',
  'pad.down': 'Styrekryss ↓',
  'pad.leftRight': 'Styrekryss ←/→',
  'gamepad': 'Spillkontroll',
  'voice.none': 'Denne enheten har ingen norsk stemme å lese med',
  'voice.sample': 'Hei! Sånn høres jeg ut nå.',
  'pause.title': 'Pause',
  'pause.resume': 'Fortsett',
  'pause.hint': 'Pinne opp/ned · [OK]: velg · [BACK] eller Start: fortsett',
};

const DICTS = { en, no };
let lang = 'en';

export function setLang(l) {
  lang = DICTS[l] ? l : 'en';
  document.documentElement.lang = lang === 'no' ? 'nb' : 'en';
}

/** Every key each language has (built in and added with addStrings): tests/strings.test.mjs, the missing-string check. */
export function stringKeys() {
  return { en: Object.keys(en), no: Object.keys(no) };
}

/** A label that stands alone (a hotbar name, a shop row): its first letter capital. Item names are written small, as
 * they sit inside sentences ("5 wood, 3 stone"). */
export const cap = (s) => (s ? s.charAt(0).toLocaleUpperCase() + s.slice(1) : s);

export function getLang() {
  return lang;
}

export function t(key, vars) {
  let s = DICTS[lang][key] ?? en[key] ?? key;
  if (vars) s = s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? `{${k}}`));
  // a line that starts with an item's name ("{item}: thirsty!"): item names are written small, so the line's first letter is made capital
  if (vars && /^\{(item|shell|fish|crop|dish|gift)\}/.test(DICTS[lang][key] ?? en[key] ?? '')) s = cap(s);
  if (s.includes('[')) s = s.replace(BUTTON_TOKEN, (_, b) => buttonText(b.toLowerCase()));
  return s;
}

// Button names in text: strings write [A], [B] or [C], and t() swaps in what the current players
// actually press ("E", "R-Shift", "B", "○"...). main.js supplies the list for the joined players.
// Also: [OK] (what picks in a menu: E / A), [BACK] (Esc / B), [MENU] (Esc / Start), [BAG] (Tab / D-pad up), [JOURNAL]
// (F / D-pad down), [ITEMS] (1-9 / D-pad left/right), [TABS] ([ ] / LB/RB), [MAP] (M / View), [EMOTE] (G / Y) and [MODE] (R / RB): see
// input.js buttonLabel.
const BUTTON_TOKEN = /\[(A|B|C|OK|BACK|MENU|BAG|JOURNAL|ITEMS|TABS|MAP|EMOTE|MODE)\]/g;
let buttonSource = null;
export function setButtonSource(fn) { buttonSource = fn; }

const KEY_NAMES = { Space: 'key.space', ShiftRight: 'key.rshift', ControlRight: 'key.rctrl', NumpadDecimal: 'key.numdec' };
/** A keyboard code as players know it: KeyE -> "E", Numpad0 -> "Num 0", Space -> "Space"/"Mellomrom". */
export function keyName(code) {
  if (KEY_NAMES[code]) return t(KEY_NAMES[code]);
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Numpad')) return `Num ${code.slice(6)}`;
  return code;
}

/** Like t(), but [A]/[B]/[C] name only this player's buttons (for hints shown next to one player). */
let onlyDevice = null;
export function tFor(player, key, vars) {
  onlyDevice = player?.deviceId ?? null;
  try { return t(key, vars); } finally { onlyDevice = null; }
}

/** "E / B": the names of one button for everyone playing (or just one player inside tFor). */
export function buttonText(btn) {
  const list = buttonSource?.(btn, onlyDevice);
  return list?.length ? list.join(' / ') : btn.toUpperCase();
}

/**
 * Lets a game module bring its own text: call once at module top level.
 * addStrings({ en: { 'golf.title': 'Bean Golf' }, no: { 'golf.title': 'Bønnegolf' } })
 */
export function addStrings({ en: e = {}, no: n = {} }) {
  Object.assign(en, e);
  Object.assign(no, n);
}
