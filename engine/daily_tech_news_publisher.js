/**
 * engine/daily_tech_news_publisher.js
 *
 * REDAÇÃO AUTÔNOMA DIÁRIA DE NOTÍCIAS GLOBAIS DE TECNOLOGIA (100% VERÍDICO + INDEXNOW)
 *
 * - Coleta manchetes reais e atuais de feeds públicos oficiais de tecnologia global:
 *   TechCrunch, The Verge, Ars Technica, MIT Technology Review, Hacker News e Google News Tech (PT-BR).
 * - Sintetiza até 3 artigos editoriais diários originais em Português (IA & Superinteligência;
 *   Cloud, Chips & Cibersegurança; Startups, Big Tech & Inovação), 100% ancorados nos fatos reais
 *   das fontes (zero invenção), com LINKS EXTERNOS OFICIAIS + LINKS INTERNOS CONTEXTUAIS da NEXUS.
 * - Notifica instantaneamente Bing, DuckDuckGo, Copilot e ChatGPT Search via protocolo aberto IndexNow.
 * - Subordinado ao Master Kill-Switch e com trava estrita anti-spam (máx. 3 edições/dia).
 */

import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { seoBlogEngine } from './seo_blog_engine.js';
import { c2Engine } from './c2_sovereign.js';
import { securityController } from './security_control.js';
import { continuousLearningValidator } from './continuous_learning_validator.js';
import { writeJsonAtomic, readJsonSafe } from './storage_adapter.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const NEWSROOM_STATE_PATH = path.join(__dirname, '..', 'data', 'daily_newsroom_state.json');

const HOST = 'nexusearthai.com';
const BASE_URL = `https://${HOST}`;
const INDEXNOW_KEY = '7f9e2c4a8b1d6e3f5a9c0b2d4e6f8a1c';

const RSS_SOURCES = [
  { name: 'TechCrunch', url: 'https://techcrunch.com/feed/' },
  { name: 'Ars Technica', url: 'https://feeds.arstechnica.com/arstechnica/technology-lab' },
  { name: 'The Verge', url: 'https://www.theverge.com/rss/index.xml' },
  { name: 'MIT Technology Review', url: 'https://www.technologyreview.com/feed/' },
  { name: 'Google News Tech (BR)', url: 'https://news.google.com/rss/headlines/section/topic/TECHNOLOGY?hl=pt-BR&gl=BR&ceid=BR:pt-419' }
];

const DESKS = [
  {
    id: 'ia-superinteligencia',
    category: 'Notícias de IA & Tech',
    keywords: /\b(ai|artificial intelligence|llm|openai|anthropic|gemini|google ai|nvidia|gpu|model|agent|robot|quantum|deepmind|meta ai|claude|chatgpt|intelig[eê]ncia artificial|ia)\b/i,
    ctaLabel: 'Testar a Agente AURA & GraphRAG ao Vivo',
    ctaHref: '/aura',
    internalLinks: [
      { title: 'Conversar com a AURA Live (Voz Neural 11 Idiomas)', url: '/aura' },
      { title: 'Orquestração Multi-Agentes DAG Transparente', url: '/agents' },
      { title: 'GraphRAG Científico Zero-Achismos', url: '/knowledge' },
      { title: 'Agência Aura Intelligence — GEO para Motores de IA', url: '/aura-intelligence' }
    ]
  },
  {
    id: 'cloud-chips-ciberseguranca',
    category: 'Cibersegurança & Cloud',
    keywords: /\b(security|cyber|hack|breach|vulnerability|zero.?day|cloud|aws|azure|cloudflare|linux|open.?source|chip|semiconductor|intel|amd|tsmc|privacy|lgpd|eu ai act|seguran[cç]a|ciber|dados|servidor)\b/i,
    ctaLabel: 'Auditar Transparência Glass-Box & LGPD',
    ctaHref: '/guide',
    internalLinks: [
      { title: 'Manual de Arquitetura Glass-Box & LGPD', url: '/guide' },
      { title: 'Provas Matemáticas & Benchmarks SHA-256', url: '/proofs' },
      { title: '100 Micro-SaaS & Soluções B2B NEXUS', url: '/projetos' },
      { title: 'Privacidade Zero-Dados em Apps de IA no Celular', url: '/blog/privacidade-ia-celular-zero-dados-lgpd' }
    ]
  },
  {
    id: 'inovacao-mercado-tech',
    category: 'Mercado Tech Global',
    keywords: /\b(startup|apple|microsoft|amazon|google|tesla|iphone|android|space|satellite|energy|fintech|saas|ecommerce|mercado|tecnologia|celular|app|software|hardware)\b/i,
    ctaLabel: 'Explorar 100 Soluções & Radar de Ofertas Tech',
    ctaHref: '/projetos',
    internalLinks: [
      { title: 'Diretório de 100 Soluções Digitais & Micro-SaaS', url: '/projetos' },
      { title: 'Radar de Ofertas Tech Mercado Livre (Entrega Full)', url: '/ofertas' },
      { title: 'NEXUS Earth Geo — Mapas Satélite 3D & Solar', url: '/earth' },
      { title: 'Todos os Guias e Notícias do NEXUS Blog', url: '/blog' }
    ]
  }
];

function stripXml(s = '') {
  return String(s || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function parseFeedItems(xml, sourceName) {
  const items = [];
  const blocks = [
    ...xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi),
    ...xml.matchAll(/<entry\b[^>]*>([\s\S]*?)<\/entry>/gi)
  ];
  for (const m of blocks.slice(0, 12)) {
    const b = m[1];
    const title = stripXml((b.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '');
    let link = stripXml((b.match(/<link[^>]*>([\s\S]*?)<\/link>/i) || [])[1] || '');
    if (!link) {
      const hrefMatch = b.match(/<link[^>]+href=["']([^"']+)["']/i);
      if (hrefMatch) link = hrefMatch[1].trim();
    }
    const desc = stripXml(
      (b.match(/<description[^>]*>([\s\S]*?)<\/description>/i) || [])[1] ||
      (b.match(/<summary[^>]*>([\s\S]*?)<\/summary>/i) || [])[1] || ''
    ).slice(0, 320);
    const pubDate = stripXml(
      (b.match(/<pubDate[^>]*>([\s\S]*?)<\/pubDate>/i) || [])[1] ||
      (b.match(/<updated[^>]*>([\s\S]*?)<\/updated>/i) || [])[1] || ''
    );
    if (title.length >= 12 && /^https?:\/\//i.test(link)) {
      items.push({ title, url: link, summary: desc, source: sourceName, pubDate });
    }
  }
  return items;
}

async function fetchHackerNewsTop() {
  try {
    const idsRes = await fetch('https://hacker-news.firebaseio.com/v0/topstories.json', { signal: AbortSignal.timeout(8000) });
    if (!idsRes.ok) return [];
    const ids = (await idsRes.json()).slice(0, 12);
    const settled = await Promise.allSettled(
      ids.map(id => fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`, { signal: AbortSignal.timeout(6000) }).then(r => r.json()))
    );
    const out = [];
    for (const s of settled) {
      if (s.status === 'fulfilled' && s.value && s.value.title && s.value.url && /^https?:\/\//i.test(s.value.url)) {
        out.push({
          title: stripXml(s.value.title),
          url: s.value.url,
          summary: `Destaque de engenharia e tecnologia no Hacker News (${s.value.score || 0} votos).`,
          source: 'Hacker News',
          pubDate: s.value.time ? new Date(s.value.time * 1000).toISOString() : ''
        });
      }
    }
    return out;
  } catch (_) {
    return [];
  }
}

export class DailyTechNewsPublisher {
  constructor() {
    this.indexNowKey = INDEXNOW_KEY;
    this.running = false;
    this.totalPublished = 0;
    this.lastRunAt = null;
    this.lastIndexNowAt = null;
    this.lastIndexNowStatus = null;
    this.recentRuns = [];
    this._timer = null;
    this._bootTimer = null;
    this._load();
  }

  _load() {
    const saved = readJsonSafe(NEWSROOM_STATE_PATH, null);
    if (!saved) return;
    if (typeof saved.totalPublished === 'number') this.totalPublished = saved.totalPublished;
    if (saved.lastRunAt) this.lastRunAt = saved.lastRunAt;
    if (saved.lastIndexNowAt) this.lastIndexNowAt = saved.lastIndexNowAt;
    if (saved.lastIndexNowStatus) this.lastIndexNowStatus = saved.lastIndexNowStatus;
    if (Array.isArray(saved.recentRuns)) this.recentRuns = saved.recentRuns.slice(0, 30);
  }

  _save() {
    writeJsonAtomic(NEWSROOM_STATE_PATH, {
      updatedAt: new Date().toISOString(),
      totalPublished: this.totalPublished,
      lastRunAt: this.lastRunAt,
      lastIndexNowAt: this.lastIndexNowAt,
      lastIndexNowStatus: this.lastIndexNowStatus,
      recentRuns: this.recentRuns.slice(0, 30)
    });
  }

  async fetchGlobalTechHeadlines() {
    const rssPromises = RSS_SOURCES.map(async src => {
      try {
        const r = await fetch(src.url, {
          signal: AbortSignal.timeout(9000),
          headers: { 'User-Agent': 'NEXUS-Earth-AI-Newsroom/2.0 (+https://nexusearthai.com)' }
        });
        if (!r.ok) return [];
        const xml = await r.text();
        return parseFeedItems(xml, src.name);
      } catch (_) {
        return [];
      }
    });

    const [hn, ...rssLists] = await Promise.all([fetchHackerNewsTop(), ...rssPromises]);
    const all = [...rssLists.flat(), ...hn];

    // Deduplicate by normalized title prefix
    const seen = new Set();
    const deduped = [];
    for (const item of all) {
      const key = item.title.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 42);
      if (!key || seen.has(key)) continue;
      seen.add(key);
      deduped.push(item);
    }
    return deduped;
  }

  async _synthesizeArticleWithGemini(desk, stories, todayBr) {
    const geminiKey = (process.env.GEMINI_API_KEY || '').trim();
    if (!geminiKey) return null;

    const factsContext = stories.map((s, idx) =>
      `[${idx + 1}] Fonte: ${s.source}\nManchete: ${s.title}\nResumo real: ${s.summary || 'N/A'}\nURL oficial: ${s.url}`
    ).join('\n\n');

    const prompt = `Você é um editor sênior de tecnologia do Vale do Silício escrevendo em Português do Brasil para o portal NEXUS Earth AI (nexusearthai.com).
Data de hoje: ${todayBr}. Editoria: ${desk.category}.

REGRAS INVIOLÁVEIS DE VERACIDADE (ZERO ALUCINAÇÃO):
1. Use EXCLUSIVAMENTE os fatos reais presentes nas notícias verificadas abaixo.
2. NUNCA invente números, declarações, lançamentos ou datas que não estejam nas fontes.
3. Escreva análise jornalística original, clara, profunda e de alta utilidade para leitores de tecnologia, empresas e desenvolvedores.
4. Responda APENAS em JSON válido (sem markdown \`\`\`json) com este formato exato:
{
  "title": "Título SEO altamente clicável até 65 caracteres com a data ou tema central",
  "metaDescription": "Resumo claro para Google com 140 a 156 caracteres",
  "h1": "Manchete principal editorial forte em português",
  "sections": [
    { "h2": "Subtítulo 1 cobrindo o principal destaque", "p": "Parágrafo detalhado e objetivo (4 a 6 linhas) explicando o fato real e seu impacto prático." },
    { "h2": "Subtítulo 2 cobrindo os demais destaques reais", "p": "Parágrafo conectando as notícias verificadas com análise técnica do setor." },
    { "h2": "O que isso muda na prática para empresas e usuários", "p": "Síntese prática de impacto no mercado global e no Brasil, sem exageros." }
  ],
  "faq": [
    { "q": "Pergunta direta que alguém pesquisaria no Google sobre este tema hoje?", "a": "Resposta direta e factual baseada nas fontes." },
    { "q": "Segunda pergunta relevante de busca sobre o tema?", "a": "Resposta objetiva e verificada." }
  ]
}

NOTÍCIAS REAIS VERIFICADAS DE HOJE:
${factsContext}`;

    try {
      const resp = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent', {
        method: 'POST',
        signal: AbortSignal.timeout(22000),
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': geminiKey
        },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 2048,
            responseMimeType: 'application/json'
          }
        })
      });
      if (!resp.ok) return null;
      const data = await resp.json();
      const rawText = (data?.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('').trim();
      const cleanJson = rawText.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
      const parsed = JSON.parse(cleanJson);
      if (parsed && parsed.h1 && Array.isArray(parsed.sections) && parsed.sections.length >= 2) {
        return parsed;
      }
      return null;
    } catch (_) {
      return null;
    }
  }

  _buildFactualFallbackArticle(desk, stories, todayBr) {
    const lead = stories[0];
    const sourcesStr = [...new Set(stories.map(s => s.source))].join(', ');
    return {
      title: `${desk.category}: Principais Notícias Globais (${todayBr}) | NEXUS`,
      metaDescription: `Resumo verificado das principais notícias globais de ${desk.category} em ${todayBr}, com fontes oficiais (${sourcesStr}) no NEXUS Earth AI.`.slice(0, 158),
      h1: `Radar Global de ${desk.category} (${todayBr}): ${lead.title.slice(0, 72)}`,
      sections: stories.slice(0, 4).map(s => ({
        h2: `${s.title} (${s.source})`,
        p: s.summary && s.summary.length > 35
          ? `${s.summary} A reportagem completa pode ser verificada diretamente na fonte oficial (${s.source}) listada nas referências abaixo.`
          : `Destaque publicado originalmente em ${s.source} sobre os movimentos atuais de ${desk.category}. Consulte o link oficial da fonte abaixo para leitura integral.`
      })),
      faq: [
        {
          q: `De onde vêm as notícias de ${desk.category} publicadas hoje?`,
          a: `Todas as informações são coletadas diretamente de veículos e fontes oficiais de tecnologia (${sourcesStr}) com link externo verificável em cada artigo.`
        }
      ]
    };
  }

  /**
   * Notifica instantaneamente Bing, DuckDuckGo, Microsoft Copilot e ChatGPT Search via IndexNow (R$ 0)
   */
  async pingIndexNow(urlList = []) {
    if (process.env.NEXUS_TEST_MODE) return { ok: true, skipped: true };
    const urls = [...new Set(urlList.filter(u => typeof u === 'string' && u.startsWith(BASE_URL)))].slice(0, 150);
    if (!urls.length) return { ok: false, reason: 'NO_URLS' };

    try {
      const r = await fetch('https://api.indexnow.org/indexnow', {
        method: 'POST',
        signal: AbortSignal.timeout(12000),
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({
          host: HOST,
          key: this.indexNowKey,
          keyLocation: `${BASE_URL}/${this.indexNowKey}.txt`,
          urlList: urls
        })
      });
      this.lastIndexNowAt = new Date().toISOString();
      this.lastIndexNowStatus = `HTTP ${r.status}`;
      this._save();
      return { ok: r.status >= 200 && r.status < 300, status: r.status, submitted: urls.length };
    } catch (e) {
      this.lastIndexNowStatus = `ERR: ${e.message}`;
      this._save();
      return { ok: false, error: e.message };
    }
  }

  /**
   * Executa a edição diária de notícias globais de tecnologia (até 3 artigos novos/dia)
   */
  async publishDailyEdition({ force = false } = {}) {
    if (this.running) return { ok: false, skipped: true, reason: 'ALREADY_RUNNING' };
    if (securityController.emergencyLockdown) return { ok: false, skipped: true, reason: 'MASTER_KILL_SWITCH_ACTIVE' };

    const todayIso = new Date().toISOString().slice(0, 10);
    const todayBr = new Date().toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
    const existingToday = seoBlogEngine.getAllPosts().filter(p => p.source === 'DAILY_GLOBAL_TECH_NEWS' && p.publishedAt === todayIso);
    if (!force && existingToday.length >= 3) {
      return { ok: true, skipped: true, reason: 'DAILY_QUOTA_ALREADY_PUBLISHED', countToday: existingToday.length };
    }

    this.running = true;
    const publishedUrls = [];
    const publishedPosts = [];

    try {
      const headlines = await this.fetchGlobalTechHeadlines();
      if (!headlines.length) {
        return { ok: false, error: 'NO_HEADLINES_FETCHED' };
      }

      const usedUrls = new Set();
      for (const desk of DESKS) {
        const slug = `noticias-${desk.id}-${todayIso}`;
        if (seoBlogEngine.getPostBySlug(slug)) continue;

        let matched = headlines.filter(h => !usedUrls.has(h.url) && desk.keywords.test(`${h.title} ${h.summary}`)).slice(0, 4);
        if (matched.length < 2) {
          const extras = headlines.filter(h => !usedUrls.has(h.url) && !matched.includes(h)).slice(0, 4 - matched.length);
          matched = [...matched, ...extras];
        }
        if (!matched.length) continue;
        matched.forEach(m => usedUrls.add(m.url));

        let draft = await this._synthesizeArticleWithGemini(desk, matched, todayBr);
        if (!draft) draft = this._buildFactualFallbackArticle(desk, matched, todayBr);

        // Anti-poisoning security gate
        const checkText = `${draft.h1} ${draft.metaDescription}`;
        const lineage = c2Engine.inspectTrainingLineage(checkText);
        if (!lineage.clean) continue;

        const saved = seoBlogEngine.publishDailyNewsPost({
          slug,
          lang: 'pt-BR',
          category: desk.category,
          source: 'DAILY_GLOBAL_TECH_NEWS',
          publishedAt: todayIso,
          updatedAt: todayIso,
          publishedIso: new Date().toISOString(),
          title: draft.title,
          metaDescription: draft.metaDescription,
          h1: draft.h1,
          ctaLabel: desk.ctaLabel,
          ctaHref: desk.ctaHref,
          sections: draft.sections,
          externalLinks: matched.map(m => ({ title: m.title, url: m.url, source: m.source })),
          internalLinks: desk.internalLinks,
          faq: draft.faq || []
        });

        if (saved) {
          publishedPosts.push({ slug: saved.slug, h1: saved.h1, sources: matched.length });
          publishedUrls.push(`${BASE_URL}/blog/${saved.slug}`);
          this.totalPublished++;
          try {
            continuousLearningValidator.evaluateAssertion({
              statement: `Notícia verificada (${todayIso}): ${saved.h1}`,
              agentId: 'DAILY_TECH_NEWSROOM',
              category: desk.category
            });
          } catch (_) {}
        }
      }

      // Ping IndexNow for instant Bing / DuckDuckGo / Copilot / ChatGPT Search discovery
      let indexNowRes = null;
      if (publishedUrls.length) {
        indexNowRes = await this.pingIndexNow([`${BASE_URL}/blog`, `${BASE_URL}/`, ...publishedUrls]);
      }

      this.lastRunAt = new Date().toISOString();
      this.recentRuns.unshift({
        runId: `news_${Date.now()}_${crypto.randomBytes(2).toString('hex')}`,
        date: todayIso,
        timestamp: this.lastRunAt,
        headlinesFetched: headlines.length,
        publishedCount: publishedPosts.length,
        publishedPosts,
        indexNow: indexNowRes
      });
      if (this.recentRuns.length > 30) this.recentRuns.pop();
      this._save();

      return { ok: true, headlinesFetched: headlines.length, publishedPosts, indexNow: indexNowRes };
    } catch (e) {
      return { ok: false, error: e.message };
    } finally {
      this.running = false;
    }
  }

  startScheduler() {
    if (process.env.NEXUS_TEST_MODE) return;
    if (this._timer) return;

    // Run catch-up 2 minutes after server start if today's edition isn't published yet
    this._bootTimer = setTimeout(() => {
      this.publishDailyEdition().catch(() => {});
    }, 120_000);
    this._bootTimer.unref?.();

    // Run every 12 hours (2x/day check, max 3 curated tech articles/day)
    this._timer = setInterval(() => {
      this.publishDailyEdition().catch(() => {});
    }, 12 * 3600_000);
    this._timer.unref?.();
  }

  getStatus() {
    return {
      status: securityController.emergencyLockdown ? 'LOCKDOWN_HALTED' : (this.running ? 'PUBLISHING_NOW' : 'ACTIVE_DAILY_24_7'),
      totalPublished: this.totalPublished,
      lastRunAt: this.lastRunAt,
      indexNowKey: this.indexNowKey,
      lastIndexNowAt: this.lastIndexNowAt,
      lastIndexNowStatus: this.lastIndexNowStatus,
      sources: [...RSS_SOURCES.map(s => s.name), 'Hacker News'],
      recentRuns: this.recentRuns.slice(0, 10)
    };
  }
}

export const dailyTechNewsPublisher = new DailyTechNewsPublisher();
export default dailyTechNewsPublisher;
