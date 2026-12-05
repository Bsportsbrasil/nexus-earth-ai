# NEXUS Earth AI — Cooperative Superintelligence Platform

Complete full-stack source code of **NEXUS Earth AI**, a modular Cooperative Superintelligence platform featuring **AURA** (multilingual voice & daily-learning companion across 11 languages), **Glass-Box mechanistic interpretability**, **Multi-Agent DAG consensus**, **hybrid 128D GraphRAG**, **3D Geospatial Earth intelligence**, **EU AI Act / LGPD XAI explainability passports**, **24/7 Autonomous Scientific Learning**, **Daily Global Tech Newsroom + SEO/GEO Engine**, and an **Owner-Only Master C2 Sovereign Console**.

---

## Core Architecture

- **Backend Runtime:** Node.js 22+ (ESM, zero-framework HTTP/WebSocket engine in `server.js` + 42 modular engines in `engine/`).
- **AURA Live Companion & Neural Voice (11 Languages):**
  - End-to-end multilingual UI + LLM + Gemini Neural TTS + Server-side STT (`/api/tts`, `/api/stt`, `/api/agents/converse`, `/api/agents/converse-stream`).
  - Multi-tenant memory isolation (`agentId::userId`) and inclusive neurodivergent (TEA) pedagogy.
  - **Language coverage, honestly:** the 11 inline dictionaries in `i18n.js` are complete (208 keys each, with a pt fallback) and the language selector, the chat prompts, STT/TTS and the AURA page all follow the language of the user's message. But only UI text that is wired to the engine translates - passages still hardcoded in Portuguese need per-passage wiring (`data-i18n`) in a future step. `locales/*.json` is NOT loaded at runtime (see `locales/README.md`).
- **Glass-Box Transparency & Governance:**
  - Multi-Agent DAG (`Planner → Critic → Executor → Verifier`), TransformerLens attention hooks, Shannon entropy telemetry, and SHA-256 Merkle XAI decision passports (EU AI Act Art. 13/14 & LGPD Art. 20).
  - LENNOX Sovereign Guardian + Master C2 Admin Console (`/admin.html`) with RBAC, WAF, Kill-Switch, and `chmod 600` credential vault.
- **Knowledge, Earth Geo & Autonomous Learning 24/7:**
  - Hybrid 128D dense + sparse GraphRAG grounded in Wikipedia REST, Crossref DOI, and Europe PMC.
  - NEXUS Earth Geo (`/earth`) with 3D satellite telemetry, solar estimation, distance/area math, and OGC KML/GeoJSON import/export.
  - Autonomous 24/7 Scientific Learning Daemon (Zero-PII redaction + anti-hallucination gate) and Daily Global Tech Newsroom (`/blog`, `/blog/rss.xml`, `/llms.txt`, `/sitemap.xml`, IndexNow).
- **Commercial Activation Layer:**
  - Official Pix & subscription checkout engine (Mercado Pago / Asaas webhooks), Mercado Livre verified offers showcase (`/ofertas`), B2B Solutions directory (`/projetos`), and 24/7 Telegram broadcaster.

---

## Quick Start (Local)

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env.local
# Edit .env.local with your GEMINI_API_KEY and a strong NEXUS_ADMIN_KEY

# 3. Start the server
npm start
# Open http://localhost:5173
```

## Verification & Automated Tests

```bash
# Run full 28-layer architecture suite + P0 security & 42/42 engine coverage suite
npm test

# Run workspace JavaScript syntax audit
node scripts/syntax_audit.cjs

# Run i18n key-coverage + language detection/persistence tests
npm run test:i18n
npm run test:i18n-persistence

# Run EVERYTHING (28 layers + P0 security + 42/42 engines + i18n coverage & persistence)
npm run test:all
```

## Production Deployment (Full-Stack Node.js 22)

NEXUS Earth AI runs as a full-stack stateful Node.js 22 server (`server.js` + WebSockets + 42 modular engines):
- **Official deploy: VPS (Ubuntu + PM2 + Nginx) or Docker (`Dockerfile` / `docker-compose.yml`).** Runs the full stack (`server.js` + all `/api/*` routes). Secrets come strictly from environment variables — see `.env.example`.
- **Render.com (`render.yaml` Blueprint included)** or **Railway / Fly.io (`npm start`)**.
- **Vercel / Netlify are static mirrors only.** `vercel.json` and `netlify.toml` serve static assets; they do not execute `server.js` unless `/api/*` is proxied to your Node.js backend.

## Required Environment

- `GEMINI_API_KEY` — required for AURA's natural neural voice and for `/api/gemini` and `/api/stt`. Without it, voice falls back to Google Translate TTS.
- `NEXUS_ADMIN_KEY` — strong, unique admin password. `NEXUS_AUTH_SECRET` and `NEXUS_VAULT_SECRET` must be set and distinct from each other and from `NEXUS_ADMIN_KEY`.
- `ASAAS_WEBHOOK_TOKEN` — must be set to a real secret; webhook verification fails closed when missing or invalid.
- `NEXUS_ENFORCE_PAYWALL=1` to enforce paid plans (default `0` = paywall off).
- `NEXUS_TEST_MODE` — never set to `1` in production; it disables rate limiting.

## Security Notice

- **Never commit `.env.local`, `data/*.enc`, or private keys to Git.**
- All Owner-Only endpoints (`/api/admin/*`, `/api/supervisor/*`, `/api/cloud/vault`, `/api/cloud/dispatch`, `/api/c2/human-teachings` mutations, `/api/swarm/*` mutations) require `Authorization: Bearer <NEXUS_ADMIN_KEY>`.
- `/api/gemini` requires an authenticated user session, Admin key, or client-supplied API key (`HTTP 401` otherwise).
- Sensitive deployment credentials for `scripts/deploy_vps.cjs` are read strictly from environment variables (`VPS_HOST`, `VPS_USER`, `VPS_PASSWORD`).
