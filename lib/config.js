import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'data');
const FILE = path.join(DIR, 'config.json');
const PREFIX_RE = /^[^\s\p{L}\p{N}]{1,3}$/u; // 1 a 3 símbolos, sin letras ni números
const NUM_RE = /^\d{8,15}$/;
const GROUP_RE = /^[\d-]+@g\.us$/;

const defaults = () => ({ prefix: '/', admins: [], antilink: {} });
let state = defaults();

export function load() {
  try {
    const raw = JSON.parse(fs.readFileSync(FILE, 'utf8'));
    state = {
      prefix: PREFIX_RE.test(raw.prefix) ? raw.prefix : '/',
      admins: Array.isArray(raw.admins) ? raw.admins.filter((n) => NUM_RE.test(n)) : [],
      antilink: Object.fromEntries(
        Object.entries(raw.antilink || {}).filter(([k, v]) => GROUP_RE.test(k) && v === true)
      )
    };
  } catch {
    state = defaults();
  }
  return state;
}

function save() {
  fs.mkdirSync(DIR, { recursive: true, mode: 0o700 });
  const tmp = `${FILE}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(state, null, 2), { mode: 0o600 });
  fs.renameSync(tmp, FILE); // escritura atómica
}

export const get = () => state;

export function setPrefix(p) {
  if (!PREFIX_RE.test(p)) return false;
  state.prefix = p;
  save();
  return true;
}

export function addAdmin(n) {
  if (!NUM_RE.test(n) || state.admins.includes(n)) return false;
  state.admins.push(n);
  save();
  return true;
}

export function delAdmin(n) {
  const before = state.admins.length;
  state.admins = state.admins.filter((x) => x !== n);
  if (state.admins.length === before) return false;
  save();
  return true;
}

export function setAntilink(groupJid, on) {
  if (!GROUP_RE.test(groupJid)) return false;
  if (on) state.antilink[groupJid] = true;
  else delete state.antilink[groupJid];
  save();
  return true;
}
