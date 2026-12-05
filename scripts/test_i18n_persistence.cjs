/**
 * test_i18n_persistence.cjs — language detection & persistence test (V9).
 *
 * Checks two things:
 *  1. serverI18n.detectLang() priority (engine/i18n_server.js):
 *     ?lang= query  >  nexus_lang cookie  >  Accept-Language header  >  pt.
 *  2. Static wiring that makes the saved language win on the client:
 *     - i18n.js detectUserLanguage() reads navigator.language before the 'pt' default;
 *     - the chosen language is persisted (localStorage nexus_lang);
 *     - app.js navigateTo() re-applies translateDom() on route change;
 *     - server.js /api/locales/* falls back to serverI18n.detectLang(req);
 *     - the companion agent applies mid-conversation language-switch phrases.
 *
 * Run: npm run test:i18n-persistence
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const root = path.join(__dirname, '..');
let failures = 0;
function fail(msg) { failures++; console.error('FAIL:', msg); }
function ok(msg) { console.log('ok  :', msg); }
function assertContains(file, needle, label) {
  const text = fs.readFileSync(path.join(root, file), 'utf8');
  if (text.includes(needle)) ok(label);
  else fail(`${label} — not found in ${file}: ${JSON.stringify(needle)}`);
}

async function main() {
  // ---- 1. detectLang priority (real code, mocked req objects) ----
  const mod = await import(pathToFileURL(path.join(root, 'engine', 'i18n_server.js')).href);
  const serverI18n = mod.serverI18n;
  const cases = [
    [{ url: '/api/locales/?lang=es', headers: {} }, 'es', 'query ?lang=es wins with no cookie/header'],
    [{ url: '/api/locales/?lang=ja', headers: { cookie: 'nexus_lang=es' } }, 'es', 'unsupported ?lang= falls back to cookie (supported langs are pt/en/es)'],
    [{ url: '/api/locales/?lang=en', headers: { cookie: 'nexus_lang=es' } }, 'en', 'query ?lang=en beats cookie es'],
    [{ url: '/api/locales/', headers: { cookie: 'nexus_lang=fr' } }, 'pt', 'unsupported cookie fr falls through to default pt'],
    [{ url: '/api/locales/', headers: { cookie: 'nexus_lang=en' } }, 'en', 'cookie nexus_lang=en wins over Accept-Language'],
    [{ url: '/api/locales/', headers: { 'accept-language': 'en-US,en;q=0.9' } }, 'en', 'Accept-Language en resolves to en'],
    [{ url: '/api/locales/', headers: { 'accept-language': 'es-ES,es;q=0.9' } }, 'es', 'Accept-Language es resolves to es'],
    [{ url: '/api/locales/', headers: {} }, 'pt', 'no signal resolves to default pt'],
    [null, 'pt', 'missing req resolves to default pt'],
  ];
  for (const [req, want, label] of cases) {
    let got;
    try { got = serverI18n.detectLang(req); } catch (e) { got = `THREW: ${e.message}`; }
    if (got === want) ok(`detectLang: ${label} -> ${got}`);
    else fail(`detectLang: ${label} -> got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);
  }

  // ---- 2. Static wiring ----
  assertContains('i18n.js', 'navigator.language', 'i18n.js detectUserLanguage reads navigator.language');
  assertContains('i18n.js', "setItem('nexus_lang'", 'i18n.js persists the chosen language in localStorage nexus_lang');
  assertContains('app.js', 'translateDom(document)', 'app.js navigateTo re-applies translateDom on route change');
  assertContains('server.js', 'serverI18n.detectLang(req)', 'server.js /api/locales/* falls back to serverI18n.detectLang(req)');
  assertContains('engine/companion_agent.js', 'LANGUAGE_SWITCH_PHRASES', 'companion agent has a language-switch phrase table');
  assertContains('engine/companion_agent.js', 'detectLanguageSwitch(cleanMsg)', 'companion agent applies the switch at the top of converse()');
  assertContains('companion_ui.js', "localStorage.setItem('nexus_lang', replyLangCode)", 'companion UI adopts the server reply language');

  if (failures) { console.error(`\ntest_i18n_persistence: ${failures} failure(s)`); process.exit(1); }
  console.log('\ntest_i18n_persistence: PASS');
}

main().catch((e) => { console.error('ERROR:', e); process.exit(1); });
