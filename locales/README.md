# `locales/` - NOT loaded at runtime

The JSON files in this directory (`en.json`, `es.json`, `pt.json`) are
**orphaned**: nothing in the app loads them. There is no `fetch()` of these
files anywhere, and their nested schema (`nav.home`) does not match the flat
keys (`navHome`) used by the UI.

The canonical translation source is the inline `TRANSLATIONS` dictionary in
`i18n.js` (11 languages, 208 keys each). The server-side helper
`engine/i18n_server.js` loads these JSONs only for its own `getLocaleDict()`
endpoint (`/api/locales/*`), which is a secondary dictionary - the UI does
not depend on it.

Do not edit these files expecting the UI to change. If the locale files are
ever reactivated, their schema must first be aligned with `i18n.js` and a
loader must be wired in - that is a separate, future step.
