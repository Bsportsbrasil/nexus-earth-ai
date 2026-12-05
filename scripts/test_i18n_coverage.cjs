/**
 * test_i18n_coverage.cjs — i18n key-coverage test (V9).
 *
 * Fails (exit 1) when:
 *  - any of the 11 languages in i18n.js TRANSLATIONS has fewer keys than pt,
 *  - any key present in pt is missing in another language,
 *  - any key is duplicated inside one language block,
 *  - src/i18n/translations.js (Aura Intelligence page) is missing a language
 *    or has fewer keys than its pt block.
 *
 * Run: npm run test:i18n
 * Pure static analysis: i18n.js is parsed as text (it is a browser file and
 * is never imported), translations.js is imported (pure ESM export).
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const root = path.join(__dirname, '..');
const EXPECTED_LANGS = ['pt', 'en', 'es', 'fr', 'de', 'it', 'zh', 'ja', 'ar', 'ru', 'hi'];
let failures = 0;
function fail(msg) { failures++; console.error('FAIL:', msg); }
function ok(msg) { console.log('ok  :', msg); }

// ---- Minimal JS object parser: returns { keys: Map(key -> occurrences) } per level ----
function parseObject(text, i) {
  // text[i] === '{'. Returns { entries: Map, end: index after matching '}' }.
  const entries = new Map();
  const record = (k) => entries.set(k, (entries.get(k) || 0) + 1);
  i++; // skip '{'
  while (i < text.length) {
    i = skipWsComments(text, i);
    if (i >= text.length) break;
    if (text[i] === '}') return { entries, end: i + 1 };
    if (text[i] === ',') { i++; continue; }
    // key: identifier or string
    let key;
    if (text[i] === '"' || text[i] === "'" || text[i] === '`') {
      const s = readString(text, i);
      key = s.value; i = s.end;
    } else {
      const m = /^[A-Za-z_$][A-Za-z0-9_$]*/.exec(text.slice(i));
      if (!m) throw new Error(`Cannot parse key at offset ${i}: ${JSON.stringify(text.slice(i, i + 40))}`);
      key = m[0]; i += m[0].length;
    }
    record(key);
    i = skipWsComments(text, i);
    if (text[i] === ':') i++;
    i = skipWsComments(text, i);
    // value
    if (text[i] === '{') {
      const sub = parseObject(text, i);
      entries.set(key + '\0SUB', sub.entries); // keep sub-keys under a marker
      i = sub.end;
    } else if (text[i] === '"' || text[i] === "'" || text[i] === '`') {
      i = readString(text, i).end;
    } else {
      i = skipValue(text, i);
    }
  }
  throw new Error('Unterminated object literal');
}
function skipWsComments(text, i) {
  while (i < text.length) {
    const c = text[i];
    if (c === ' ' || c === '\t' || c === '\n' || c === '\r') { i++; continue; }
    if (text.startsWith('//', i)) { const nl = text.indexOf('\n', i); i = nl === -1 ? text.length : nl + 1; continue; }
    if (text.startsWith('/*', i)) { const end = text.indexOf('*/', i + 2); i = end === -1 ? text.length : end + 2; continue; }
    break;
  }
  return i;
}
function readString(text, i) {
  const q = text[i];
  let j = i + 1;
  let value = '';
  while (j < text.length) {
    const c = text[j];
    if (c === '\\') { value += text.slice(j, j + 2); j += 2; continue; }
    if (c === q) return { value, end: j + 1 };
    if (q !== '`' && c === '\n') throw new Error(`Unterminated string at offset ${i}`);
    value += c; j++;
  }
  throw new Error(`Unterminated string at offset ${i}`);
}
function skipValue(text, i) {
  // Skip a non-object, non-string value (number, boolean, identifier, array).
  let depth = 0;
  while (i < text.length) {
    const c = text[i];
    if (c === '"' || c === "'" || c === '`') { i = readString(text, i).end; continue; }
    if (c === '[' || c === '{') depth++;
    if (c === ']' || c === '}') {
      if (depth === 0) return i;
      depth--;
    }
    if (c === ',' && depth === 0) return i;
    i++;
  }
  return i;
}
function subKeys(entries, lang) {
  const sub = entries.get(lang + '\0SUB');
  return sub || new Map();
}

function checkDict(name, entries) {
  const langs = [...entries.keys()].filter((k) => !k.includes('\0'));
  const missingLangs = EXPECTED_LANGS.filter((l) => !langs.includes(l));
  if (missingLangs.length) fail(`${name}: missing language blocks: ${missingLangs.join(', ')}`);
  const ptKeys = subKeys(entries, 'pt');
  if (!ptKeys.size) { fail(`${name}: pt block has no keys`); return; }
  ok(`${name}: pt has ${ptKeys.size} keys`);
  for (const lang of EXPECTED_LANGS) {
    const keys = subKeys(entries, lang);
    if (!keys.size) { fail(`${name}: ${lang} block missing or empty`); continue; }
    const dups = [...keys.entries()].filter(([, n]) => n > 1).map(([k]) => k);
    if (dups.length) fail(`${name}: ${lang} has duplicated keys: ${dups.join(', ')}`);
    const missing = [...ptKeys.keys()].filter((k) => !keys.has(k));
    if (missing.length) fail(`${name}: ${lang} is missing ${missing.length} key(s) vs pt: ${missing.slice(0, 10).join(', ')}${missing.length > 10 ? '…' : ''}`);
    const extra = [...keys.keys()].filter((k) => !ptKeys.has(k));
    if (extra.length) fail(`${name}: ${lang} has ${extra.length} extra key(s) not in pt: ${extra.slice(0, 10).join(', ')}${extra.length > 10 ? '…' : ''}`);
    if (!missing.length && !dups.length && !extra.length) ok(`${name}: ${lang} matches pt (${keys.size} keys, 0 missing, 0 duplicates)`);
  }
}

async function main() {
  // 1. i18n.js (parsed as text — browser file, never imported)
  const i18nText = fs.readFileSync(path.join(root, 'i18n.js'), 'utf8');
  const m = /TRANSLATIONS\s*=\s*\{/.exec(i18nText);
  if (!m) { fail('i18n.js: TRANSLATIONS literal not found'); }
  else {
    const braceIdx = m.index + m[0].length - 1;
    const parsed = parseObject(i18nText, braceIdx);
    checkDict('i18n.js TRANSLATIONS', parsed.entries);
  }

  // 2. src/i18n/translations.js (pure ESM export — safe to import)
  try {
    const mod = await import(pathToFileURL(path.join(root, 'src', 'i18n', 'translations.js')).href);
    const dict = mod.TRANSLATIONS;
    if (!dict || typeof dict !== 'object') { fail('src/i18n/translations.js: no TRANSLATIONS export'); }
    else {
      const entries = new Map();
      for (const [lang, obj] of Object.entries(dict)) {
        entries.set(lang, 1);
        const sub = new Map();
        for (const k of Object.keys(obj)) sub.set(k, 1);
        entries.set(lang + '\0SUB', sub);
      }
      checkDict('src/i18n/translations.js', entries);
    }
  } catch (e) {
    fail(`src/i18n/translations.js: could not import (${e.message})`);
  }

  if (failures) { console.error(`\ntest_i18n_coverage: ${failures} failure(s)`); process.exit(1); }
  console.log('\ntest_i18n_coverage: PASS');
}

main().catch((e) => { console.error('ERROR:', e); process.exit(1); });
