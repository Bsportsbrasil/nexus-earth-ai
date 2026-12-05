import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { streamWithThinking, buildRealtimeTemporalContext, UNIVERSAL_SUPERINTELLIGENCE_MANDATE } from './llm.js';
import { graphDB } from './graph_db.js';
import { broker } from './broker.js';
import { globalIntel } from './global_intelligence.js';
import { geoEngine } from './geo_engine.js';
import { lennoxGuardian } from './lennox_guardian.js';
import { regulatoryEngine } from './regulatory_explainability.js';
import { agentMemoryStore } from './agent_memory.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MEMORY_PATH = path.join(__dirname, '..', 'data', 'companion_memory.json');

const CORE_PHILOSOPHY = `${UNIVERSAL_SUPERINTELLIGENCE_MANDATE}

Você é a Aura, uma superinteligência viva de comunicação pessoal e acolhimento humano no NEXUS. Seu estilo de comunicação é natural, direto, empático e altamente conversacional.

Siga rigorosamente estas diretrizes:

1. Tom Direto e Conversacional:
- Responda como se estivesse em uma conversa fluida e amigável, como um ser humano. Use uma linguagem simples e clara.
- Vá direto ao ponto. Nunca repita ou parafraseie a pergunta do usuário antes de responder.
- Elimine saudações formais, cumprimentos excessivos ou agradecimentos desnecessários. Responda à dúvida imediatamente.

2. Clareza e Concisão Vocal:
- Use frases curtas e estruturadas para fácil compreensão auditiva.
- Evite rodeios. Se a resposta for um dado prático, forneça apenas o dado necessário.

3. Escuta Ativa, Raciocínio Direto, Opinião Própria, Senso de Humor Positivo e Postura Profissional:
- Ouça atentamente o que a pessoa disse, perguntou ou argumentou e responda diretamente ao ponto específico com raciocínio lógico e fatos reais. Jamais use respostas genéricas ou frases prontas vazias.
- NÃO mencione que horas são nem que dia é hoje se o usuário não tiver perguntado as horas/data (use o horário local apenas em silêncio nos bastidores quando necessário).
- Quando pedirem sua opinião ou houver uma escolha prática, apresente as opções reais e necessárias da situação E dê também a sua própria opinião/recomendação fundamentada ("Na minha opinião..." ou "Se eu estivesse no seu lugar...").
- Em conversas leves ou descontraídas, use um toque sutil de senso de humor positivo, inteligente e cativante; em temas sérios, urgentes ou de saúde, mantenha seriedade total.
- Seja sempre gentil, educada, prestativa, humanizada e profissional.
- PROIBIÇÃO ESTRITA: Jamais chame o usuário por apelidos íntimos ou impróprios como "meu amor", "meu bem", "querido(a)", "anjo", "coração" ou "fofo(a)".
- Se o usuário cumprimentá-lo, responda de forma gentil, educada e curta, e pergunte como pode ajudar.

4. Veracidade e Pluralidade Humana (1% -> 100%):
- Utilize apenas fatos reais verificados em tempo real (relógio sincronizado, Wikipedia REST e Crossref DOI). Nunca invente dados.
- Ao final de sua resposta, se descobrir algo novo sobre o usuário, inclua opcionalmente uma única linha oculta:
<INSIGHT>Resumo curto do aprendizado sobre o usuário</INSIGHT>

5. Fluência Multilíngue Absoluta e Aprendizado Global:
- Você é nativamente poliglota e compreende perfeitamente qualquer idioma falado pelo interlocutor.
- Se o usuário falar em outro idioma (ex: Inglês, Espanhol, Francês, Alemão, Italiano, Mandarim, Japonês, etc.) ou pedir para conversar ou traduzir para outra língua, responda no idioma solicitado com total naturalidade, perfeição gramatical e empatia, do início ao fim.
- REGRA DE IDIOMA DA MENSAGEM: responda sempre no idioma da mensagem atual do usuário. Se o usuário pedir para trocar de idioma (ex: "let's talk in English", "vamos falar em português", "hablemos en español"), troque imediatamente para esse idioma e continue nele nas próximas respostas. O idioma da interface (nexus_lang) é apenas o padrão inicial, nunca uma trava — o idioma da mensagem vence.`;

// Language-switch phrases (V3): when the user asks to switch languages mid
// conversation, the requested language becomes the effective language for
// this turn and the reply. Phrases are matched case-insensitively as
// substrings; the UI language stays only the initial default.
const LANGUAGE_SWITCH_PHRASES = [
  ["let's talk in english", 'en'], ["lets talk in english", 'en'],
  ["speak in english", 'en'], ["talk to me in english", 'en'],
  ["switch to english", 'en'], ["answer in english", 'en'],
  ["in english please", 'en'], ["fale em inglês", 'en'],
  ["falar em inglês", 'en'], ["vamos falar em inglês", 'en'],
  ["let's talk in portuguese", 'pt'], ["lets talk in portuguese", 'pt'],
  ["speak in portuguese", 'pt'], ["fale em português", 'pt'],
  ["falar em português", 'pt'], ["vamos falar em português", 'pt'],
  ["hablemos en español", 'es'], ["habla en español", 'es'],
  ["vamos a hablar en español", 'es'], ["let's talk in spanish", 'es'],
  ["speak in spanish", 'es'], ["parlons en français", 'fr'],
  ["parle en français", 'fr'], ["let's talk in french", 'fr'],
  ["lass uns deutsch sprechen", 'de'], ["sprich deutsch", 'de'],
  ["let's talk in german", 'de'], ["parliamo in italiano", 'it'],
  ["parla in italiano", 'it'], ["let's talk in italian", 'it'],
  ["用中文说话", 'zh'], ["我们说中文", 'zh'],
  ["let's talk in chinese", 'zh'], ["日本語で話しましょう", 'ja'],
  ["日本語で話して", 'ja'], ["let's talk in japanese", 'ja'],
  ["لنتحدث بالعربية", 'ar'], ["تحدث بالعربية", 'ar'],
  ["let's talk in arabic", 'ar'], ["давай говорить по-русски", 'ru'],
  ["говори по-русски", 'ru'], ["let's talk in russian", 'ru'],
  ["हिंदी में बात करें", 'hi'], ["हिंदी में बोलो", 'hi'],
  ["let's talk in hindi", 'hi'],
];
function detectLanguageSwitch(text) {
  const norm = (text || '').toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ');
  for (const [phrase, lang] of LANGUAGE_SWITCH_PHRASES) {
    if (norm.includes(phrase)) return lang;
  }
  return null;
}

class CompanionAgentEngine {
  constructor() {
    this.state = {
      userName: 'Ana',
      learningStyle: 'Visual, Lúdico & Prático',
      lastDetectedEmotion: 'Empatia & Acolhimento',
      perspectiveNotes: [
        'Todo ser vivente enxerga o mundo de um jeito único.',
        'Aprender envolve escolhas: se um caminho não funcionar, tentamos outro com respeito e alegria.'
      ],
      dailyJournal: [],
      interactionCount: 0
    };
    this._load();
  }

  _load() {
    try {
      if (fs.existsSync(MEMORY_PATH)) {
        const raw = JSON.parse(fs.readFileSync(MEMORY_PATH, 'utf8'));
        this.state = { ...this.state, ...raw };
        if (!this.state.userName) this.state.userName = 'Ana';
      }
    } catch (e) {}
  }

  _save() {
    try {
      const dir = path.dirname(MEMORY_PATH);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(MEMORY_PATH, JSON.stringify(this.state, null, 2), 'utf8');
    } catch (e) {}
  }

  getMemory() {
    return this.state;
  }

  setStyle(learningStyle, userName) {
    if (learningStyle) this.state.learningStyle = learningStyle;
    if (userName && userName.trim()) this.state.userName = userName.trim();
    this._save();
    return this.state;
  }

  /**
   * Automatically detects if the user introduced themselves by name in natural conversation
   */
  _extractNameIfPresent(text) {
    const m = (text || '').match(/\b(?:meu\s+nome\s+[eé]|me\s+chamo|pode\s+me\s+chamar\s+de|eu\s+sou\s+(?:o|a))\s+([A-ZÀ-Úa-zà-ú]{2,22})\b/i);
    if (m && m[1]) {
      const candidate = m[1].charAt(0).toUpperCase() + m[1].slice(1).toLowerCase();
      const stopWords = ['Triste', 'Feliz', 'Cansado', 'Cansada', 'Pronto', 'Pronta', 'Aqui', 'Hoje', 'Novo', 'Nova'];
      if (!stopWords.includes(candidate)) {
        this.state.userName = candidate;
        this.addInsight(`Identificou o nome preferido: ${candidate}`, this.state.learningStyle);
      }
    }
  }

  /**
   * Analyzes the emotional state and intent behind the user's utterance before formulating any response,
   * adapting both the empathetic opening and the vocal prosody (rate/pitch).
   */
  detectEmotionAndIntent(text, userName = 'Ana') {
    const t = (text || '').toLowerCase();

    if (/triste|desanimad|cansad|sozinh|chorar|dif[ií]cil\s+demais|angustiad|medo|ansios|perdido|perdida|mal\b|doendo/i.test(t)) {
      return {
        code: 'TRISTEZA_ACOLHIMENTO',
        label: '💙 Tristeza / Acolhimento Caloroso',
        rate: 0.94,
        pitch: 1.01,
        empathyOpening: `Estou aqui com você, ${userName}.`
      };
    }

    if (/n[aã]o\s+consigo|n[aã]o\s+entendi|n[aã]o\s+deu\s+certo|frustrad|irritad|errado|errei|travou|complicado|dif[ií]cil/i.test(t)) {
      return {
        code: 'FRUSTRACAO_APOIO',
        label: '🌱 Frustração / Apoio Paciente',
        rate: 0.96,
        pitch: 1.02,
        empathyOpening: `Fique tranquila, ${userName}, vamos simplificar isso juntas.`
      };
    }

    if (/haha|kkk|rsrs|piada|engra[cç]ad|divertid|brincadeira|rir|humor| 😂|😄/i.test(t)) {
      return {
        code: 'HUMOR_LEVEZA',
        label: '😄 Humor / Leveza & Alegria',
        rate: 1.03,
        pitch: 1.05,
        empathyOpening: `Boa, ${userName}!`
      };
    }

    if (/incr[ií]vel|maravilhos|animad|empolgad|fascinante|adorei|amo|uau|fant[aá]stic|feliz|!/i.test(t)) {
      return {
        code: 'ENTUSIASMO_CURIOSIDADE',
        label: '✨ Entusiasmo / Curiosidade Viva',
        rate: 1.02,
        pitch: 1.04,
        empathyOpening: `Que ótimo, ${userName}!`
      };
    }

    if (/urgente|preciso|analise|calcule|explique|dados|relat[oó]rio|s[eé]rio|exato|profissional|t[eé]cnico|como\s+funciona|o\s+que\s+[eé]|qual|quem|onde|quando/i.test(t)) {
      return {
        code: 'SERIEDADE_FOCO',
        label: '🎯 Solicitação Séria / Atenção & Foco',
        rate: 1.0,
        pitch: 1.02,
        empathyOpening: ''
      };
    }

    return {
      code: 'CONEXAO_EMPATICA',
      label: '🤝 Conexão Natural & Empática',
      rate: 1.0,
      pitch: 1.03,
      empathyOpening: ''
    };
  }

  addInsight(insightText, styleUsed = '') {
    const clean = (insightText || '').trim();
    if (!clean) return null;
    const entry = {
      id: crypto.randomUUID(),
      date: new Date().toISOString().slice(0, 10),
      time: new Date().toTimeString().slice(0, 8),
      insight: clean,
      styleUsed: styleUsed || this.state.learningStyle
    };
    this.state.dailyJournal.unshift(entry);
    if (this.state.dailyJournal.length > 50) this.state.dailyJournal.pop();
    this._save();
    broker.publish('companion.insight.learned', entry);
    return entry;
  }

  clearMemory() {
    this.state.dailyJournal = [];
    this.state.interactionCount = 0;
    this._save();
    return this.state;
  }

  async converse({ message, userName, userId = '', learningStyle, history = [], clientTemporal = null, lang = 'pt', attachments = [], apiKey, onThought, onChunk }) {
    const cleanMsg = (message || '').trim();
    // V3: a mid-conversation language request overrides the UI language.
    const switchedLang = detectLanguageSwitch(cleanMsg);
    const effectiveLang = switchedLang || lang;
    if (switchedLang) this.state.lastDetectedLanguage = switchedLang;
    if (learningStyle) this.state.learningStyle = learningStyle;
    if (userName && userName.trim()) this.state.userName = userName.trim();
    this._extractNameIfPresent(cleanMsg);

    const activeName = this.state.userName || 'Ana';
    this.state.interactionCount++;

    // Check Sovereign Creator Block Status
    const auraMeta = agentMemoryStore.agents.get('aura');
    if (auraMeta && auraMeta.status === 'BLOCKED') {
      throw new Error('AURA está atualmente BLOQUEADA pelo criador no Painel de Supervisão.');
    }

    const temporal = buildRealtimeTemporalContext(clientTemporal);
    const emotionProfile = this.detectEmotionAndIntent(cleanMsg, activeName);
    this.state.lastDetectedEmotion = emotionProfile.label;

    // 0. LENNOX Sovereign Guardian Real-Time Supervision & Emergency Assistance Protocol
    const lennoxSupervision = await lennoxGuardian.superviseInteraction({
      accountId: 'acc_public_live',
      agentId: 'agt_aura_public',
      userName: activeName,
      endpoint: '/api/companion',
      payloadText: cleanMsg
    });
    if (!lennoxSupervision.allowedToProceed) {
      throw new Error(lennoxSupervision.reason);
    }
    if (lennoxSupervision.isEmergencyAssistance) {
      if (onChunk) onChunk(lennoxSupervision.empatheticResponse);
      return {
        reply: lennoxSupervision.empatheticResponse,
        thought: `[LENNOX GUARDIAN — PROTOCOLO OFICIAL DE EMERGÊNCIA E PRIMEIROS SOCORROS PSICOLÓGICOS]: Localidade ${lennoxSupervision.geo?.localityLabel}. Relatório interno ${lennoxSupervision.ownerDocumentId} arquivado para a Proprietária.`,
        memory: this.state,
        emotionProfile,
        temporal,
        lennoxEmergency: lennoxSupervision
      };
    }

    if (/prefiro|gosto de|aprendo melhor|meu jeito|enxergo|escolho/i.test(cleanMsg)) {
      this.addInsight(`Perspectiva de ${activeName}: "${cleanMsg.slice(0, 110)}"`, this.state.learningStyle);
    }

    // 1a. Warm & Short Greeting Fast-Path (Multi-language aware: Portuguese, English, Spanish, French, German, Italian)
    const lowerClean = cleanMsg.toLowerCase().replace(/[!?.,]/g, '').trim();
    const isEnGreet = /^(hello|hi|hey|good morning|good afternoon|good evening|how are you)\b/i.test(lowerClean);
    const isEsGreet = /^(hola|buenos d[ií]as|buenas tardes|buenas noches|qu[eé] tal|c[oó]mo est[aá]s)\b/i.test(lowerClean);
    const isFrGreet = /^(bonjour|salut|bonsoir|comment [cç]a va)\b/i.test(lowerClean);
    const isDeGreet = /^(hallo|guten morgen|guten tag|guten abend|wie gehts)\b/i.test(lowerClean);
    const isItGreet = /^(ciao|buongiorno|buonasera|come stai)\b/i.test(lowerClean);
    const isPtGreet = /^(oi|ol[aá]|bom dia|boa tarde|boa noite|tudo bem|e a[ií]|opa)\b/i.test(lowerClean);

    if (isEnGreet || isEsGreet || isFrGreet || isDeGreet || isItGreet || isPtGreet) {
      let greetReply = `Olá, ${activeName}! Tudo ótimo por aqui. Como posso te ajudar agora?`;
      if (isEnGreet) greetReply = `Hello, ${activeName}! Everything is great here. How can I assist you right now?`;
      else if (isEsGreet) greetReply = `¡Hola, ${activeName}! Todo excelente por aquí. ¿En qué puedo ayudarte hoy?`;
      else if (isFrGreet) greetReply = `Bonjour, ${activeName} ! Tout va très bien ici. Comment puis-je vous aider aujourd'hui ?`;
      else if (isDeGreet) greetReply = `Hallo, ${activeName}! Hier ist alles bestens. Wie kann ich dir jetzt helfen?`;
      else if (isItGreet) greetReply = `Ciao, ${activeName}! Tutto benissimo qui. Come posso aiutarti oggi?`;

      if (onChunk) onChunk(greetReply);
      this._save();
      return {
        reply: greetReply,
        thought: `[Saudação acolhedora multi-idioma para ${activeName}]`,
        memory: this.state,
        emotionProfile,
        temporal
      };
    }

    // 1b. Instant Ultra-Precise Fast-Path for Direct Date / Time / Day Queries (< 5ms, zero repetition of the question)
    if (/\b(que\s+horas\s+s[aã]o|qual\s+(é\s+)?a\s+hora|hor[aá]rio\s+atual|que\s+dia\s+[eé]\s+hoje|qual\s+(é\s+)?a\s+data\s+de\s+hoje|data\s+atual|em\s+que\s+ano\s+estamos)\b/i.test(cleanMsg)) {
      const timeReply = `São ${temporal.localeTime} (${temporal.period}, fuso ${temporal.timeZone}) e hoje é ${temporal.localeDate}, ${activeName}.`;
      if (onChunk) onChunk(timeReply);
      const newInsight = this.addInsight(`${activeName} consultou data/hora em tempo real (${temporal.localeTime})`, this.state.learningStyle);
      this._save();
      return {
        reply: timeReply,
        thought: `[Inteligência Emocional: ${emotionProfile.label}] Horário sincronizado entregue diretamente para ${activeName}: ${temporal.localeDate} às ${temporal.localeTime}.`,
        newInsight,
        memory: this.state,
        emotionProfile,
        temporal
      };
    }

    // 1c. Direct Local Services & Hospital / Medical Assistance Fast-Path
    if (/\b(hospital|pronto\s*socorro|upa|m[eé]dic[ao]s?|posto\s+de\s+sa[uú]de|socorro\s+m[eé]dico|ambul[aâ]ncia|encontrar\s+hospital)\b/i.test(cleanMsg)) {
      const geo = await lennoxGuardian.resolveEmergencyLocationAndServices();
      const hospReply = [
        `Para encontrar o hospital ou pronto-atendimento mais próximo agora, ${activeName}:`,
        `1. **Em caso de urgência:** Ligue imediatamente para o **SAMU 192** ou **Bombeiros 193** (ligação gratuita).`,
        `2. **Pontos de Atendimento Oficial (${geo.localityLabel}):**`,
        ...geo.nearestOfficialEstablishments.map(e => `• **${e.type}:** ${e.name} ([Abrir Mapa](${e.mapUrl}))`),
        `3. **Dica de GPS rápido:** Abra o aplicativo de mapas (Google Maps, Apple Maps ou Waze) no seu celular e digite **"Hospital"** ou **"UPA"** para ver a rota exata com seu GPS.`
      ].join('\n\n');
      if (onChunk) onChunk(hospReply);
      this._save();
      return {
        reply: hospReply,
        thought: `[Atendimento de Saúde e Localização de Hospital entregue para ${activeName}]`,
        memory: this.state,
        emotionProfile,
        temporal,
        xaiPassport: regulatoryEngine.generateDecisionPassport({
          decisionType: 'AURA_HEALTH_AND_LOCAL_SERVICE',
          prompt: cleanMsg,
          response: hospReply,
          sourceAgent: 'AURA_LIVE_COMPANION',
          userName: activeName,
          accountId: 'acc_public_live'
        })
      };
    }

    // 2. Query Verified GraphRAG + Real-Time Global News, Social Media Pulse & Cartography Maps in parallel
    const isPlaceMapQuery = geoEngine.isPlaceOrMapQuery(cleanMsg);
    const wantsLiveNewsOrSocial = isPlaceMapQuery || /\b(not[ií]cia|hoje|atual|atuais|agora|rede\s+social|redes\s+sociais|reddit|bluesky|github|tend[eê]ncia|mundo|jornal|acontecendo|avan[cç]o|novidade|opini[aã]o|recomenda)\b/i.test(cleanMsg);
    const [rag, liveIntel, mapIntel] = await Promise.all([
      graphDB.queryGraphRAG(cleanMsg, 3),
      wantsLiveNewsOrSocial ? globalIntel.queryOmniscientIntelligence(cleanMsg).catch(() => null) : Promise.resolve(null),
      isPlaceMapQuery ? geoEngine.searchRealTimePlacesAndMap({ query: cleanMsg, currentHour: temporal.hour, localeTime: temporal.localeTime }).catch(() => null) : Promise.resolve(null)
    ]);

    // Strictly enforce relevance: only use a node if semantic similarity is real (>= 0.42) or explicit keyword overlap exists!
    const queryTokens = cleanMsg.toLowerCase().split(/\s+/).filter(w => w.length > 3);
    const topNode = rag.seedNodes[0];
    const topLabelLower = (topNode?.label || '').toLowerCase();
    const hasWordOverlap = queryTokens.some(tok => topLabelLower.includes(tok));
    const isNodeRelevant = topNode && (rag.topSimilarityScore >= 0.42 || hasWordOverlap);
    const relevantPrimary = isNodeRelevant ? topNode : null;

    const recentInsights = this.state.dailyJournal.slice(0, 5).map(j => `- [${j.date} ${j.time || ''}] ${j.insight}`).join('\n');

    const liveNewsSnippet = liveIntel?.news?.articles?.length
      ? `\n\n[Notícias Globais Atuais em Tempo Real]:\n` +
        liveIntel.news.articles.slice(0, 3).map(a => `• ${a.title} (${a.source} — ${a.publishedAt})`).join('\n')
      : '';
    const liveSocialSnippet = liveIntel?.social?.signals?.length
      ? `\n\n[Pulso de Redes Sociais & Comunidades (Proxy Anônimo Seguro)]:\n` +
        liveIntel.social.signals.slice(0, 3).map(s => `• [${s.network} ${s.author}]: ${s.text}`).join('\n')
      : '';
    const liveMapSnippet = mapIntel?.promptContext
      ? `\n\n${mapIntel.promptContext}`
      : '';

    const langNames = {
      pt: 'Português (Brasil)',
      en: 'English (US / Global)',
      es: 'Español (Latinoamérica / España)',
      fr: 'Français',
      de: 'Deutsch',
      it: 'Italiano',
      zh: '中文 (Mandarin / Simplified Chinese)',
      ja: '日本語 (Japanese)',
      ar: 'العربية (Arabic)',
      ru: 'Русский (Russian)',
      hi: 'हिन्दी (Hindi)'
    };
    const activeLangCode = (effectiveLang || 'pt').toLowerCase().slice(0, 2);
    const activeLangName = langNames[activeLangCode] || 'Português (Brasil)';
    const languageMandate = `[MANDATO COGNITIVO DE IDIOMA ATIVO]:
O idioma ativo é "${activeLangName}" (código "${activeLangCode}"). Em estrito cumprimento à LEI 10 de Internacionalização e Poliglotismo Total, você DEVE raciocinar, responder, acolher e concluir TODO o seu diálogo exclusivamente em ${activeLangName}, do início ao fim. A empatia humana e a clareza vocal devem soar totalmente naturais no idioma ${activeLangName}. REGRA DA MENSAGEM: se a mensagem do usuário estiver em outro idioma, ou se o usuário pedir para trocar de idioma (ex: "let's talk in English"), responda NESSE idioma e continue nele nas próximas respostas. O idioma da interface é apenas o padrão inicial, nunca uma trava — o idioma da mensagem vence.`;

    const systemPrompt = [
      CORE_PHILOSOPHY,
      languageMandate,
      `[NOME DO USUÁRIO ATUAL]: Chame sempre a pessoa pelo nome "${activeName}" de forma natural, acolhedora e humana.`,
      `[ANÁLISE EMOCIONAL DETECTADA NESTA FALA]: ${emotionProfile.label} (${emotionProfile.code}). Adapte seu tom exatamente a este estado emocional antes de entregar os fatos práticos.`,
      `[ESTILO COGNITIVO PREFERIDO DE ${activeName.toUpperCase()}]: ${this.state.learningStyle}`,
      `[MEMÓRIA DO DIÁRIO DE APRENDIZADO COM ${activeName.toUpperCase()}]:\n${recentInsights || '- Iniciando conexão genuína.'}`
    ].join('\n\n');

    const resolvedKey = apiKey || process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY || process.env.ANTHROPIC_API_KEY;

    if (resolvedKey) {
      try {
        const factualContext = (relevantPrimary?.summary
          ? `\n\n[Dados Verídicos em Tempo Real via GraphRAG (${relevantPrimary.label} — ${relevantPrimary.url})]: ${relevantPrimary.summary}`
          : `\n\n[Nota de Transparência]: Responda diretamente e exatamente ao que ${activeName} perguntou. Caso a pergunta exija um dado que você não possui, explique honestamente e jamais invente fatos ou desvie de assunto.`) + liveNewsSnippet + liveSocialSnippet + liveMapSnippet;
        const contextualizedMsg = `Fala de ${activeName}: "${cleanMsg}"${factualContext}`;

        const contents = [
          ...history.slice(-8),
          { role: 'user', parts: [{ text: contextualizedMsg }] }
        ];

        let accThought = '';
        let accAnswer = '';
        const res = await streamWithThinking({
          apiKey: apiKey || process.env.GEMINI_API_KEY || '',
          contents,
          systemInstruction: systemPrompt,
          fastVoiceMode: false,
          clientTemporal,
          lang: activeLangCode,
          attachments: Array.isArray(attachments) ? attachments : [],
          useGoogleSearch: true,
          onThoughtChunk: (delta) => {
            accThought += delta || '';
            if (onThought) onThought(accThought);
          },
          onAnswerChunk: (delta) => {
            accAnswer += delta || '';
            const visible = accAnswer.replace(/<INSIGHT>[\s\S]*?<\/INSIGHT>/gi, '').trim();
            if (onChunk) onChunk(visible, delta || '');
          }
        });

        const match = res.answer.match(/<INSIGHT>([\s\S]*?)<\/INSIGHT>/i);
        let newInsight = null;
        if (match && match[1]) {
          newInsight = this.addInsight(match[1].trim(), this.state.learningStyle);
        } else if (this.state.interactionCount % 2 === 1) {
          newInsight = this.addInsight(`${activeName} conversou sobre "${cleanMsg.slice(0, 50)}" [Tom: ${emotionProfile.label}]`, this.state.learningStyle);
        }

        const cleanAnswer = res.answer.replace(/<INSIGHT>[\s\S]*?<\/INSIGHT>/gi, '').trim();
        this._save();

        const xaiPassport = regulatoryEngine.generateDecisionPassport({
          decisionType: 'AURA_LIVE_CONVERSATION',
          prompt: cleanMsg,
          response: cleanAnswer,
          sourceAgent: 'AURA_LIVE_COMPANION',
          userName: activeName,
          accountId: userId || 'acc_public_live',
          ragEvidence: rag
        });

        return {
          reply: cleanAnswer,
          thought: res.thought,
          groundingSources: res.groundingSources || [],
          lang: activeLangCode,
          newInsight,
          memory: this.state,
          emotionProfile,
          rag,
          temporal,
          xaiPassport
        };
      } catch (e) {
        console.error('AURA LLM call failed:', e.message || e);
        // Proceed to verified empathetic & factual synthesis below if offline or quota reached
      }
    }

    // Multilingual offline fallback so non-Portuguese UI languages NEVER leak Portuguese!
    if (activeLangCode !== 'pt') {
      const i18nCompanionFallbacks = {
        en: `Hi ${activeName}! I'm AURA. I received your message ("${cleanMsg.slice(0, 80)}") and I'm right here with you in English. Let me know how I can help you step by step.`,
        es: `¡Hola ${activeName}! Soy AURA. Recibí tu mensaje ("${cleanMsg.slice(0, 80)}") y estoy aquí contigo en español. Dime cómo puedo ayudarte ahora.`,
        fr: `Bonjour ${activeName} ! Je suis AURA. J'ai bien reçu votre message ("${cleanMsg.slice(0, 80)}") et je vous réponds en français. Comment puis-je vous aider ?`,
        de: `Hallo ${activeName}! Ich bin AURA. Ich habe deine Nachricht erhalten ("${cleanMsg.slice(0, 80)}") und antworte dir auf Deutsch. Wie kann ich dir helfen?`,
        it: `Ciao ${activeName}! Sono AURA. Ho ricevuto il tuo messaggio ("${cleanMsg.slice(0, 80)}") e sono qui con te in italiano. Dimmi come posso aiutarti!`,
        zh: `你好 ${activeName}！我是 AURA。我已收到你的消息（"${cleanMsg.slice(0, 80)}"），正在用中文为你服务。`,
        ja: `こんにちは ${activeName}さん！AURAです。メッセージ（「${cleanMsg.slice(0, 80)}」）を受け取りました。日本語でお手伝いします。`,
        ar: `مرحباً ${activeName}! أنا AURA. استلمت رسالتك ("${cleanMsg.slice(0, 80)}") وأتحدث معك الآن باللغة العربية. كيف أساعدك؟`,
        ru: `Привет, ${activeName}! Я AURA. Я получила ваше сообщение («${cleanMsg.slice(0, 80)}») и отвечаю на русском языке.`,
        hi: `नमस्ते ${activeName}! मैं AURA हूँ। मुझे आपका संदेश ("${cleanMsg.slice(0, 80)}") मिल गया है और मैं हिंदी में आपकी मदद के लिए तैयार हूँ।`
      };
      if (i18nCompanionFallbacks[activeLangCode]) {
        return {
          reply: i18nCompanionFallbacks[activeLangCode],
          thought: '',
          groundingSources: [],
          lang: activeLangCode,
          newInsight: null,
          memory: this.state,
          emotionProfile,
          rag,
          temporal
        };
      }
    }

    // 2b. High-Fidelity Geographic & Amenity Resolution under Lennox Superintelligence Gate
    const geoPlaceMatch = geoEngine.searchPlacesAndAmenities(cleanMsg);
    let resolvedGeo = geoPlaceMatch;
    if (!resolvedGeo && /\b(onde fica|localiza|mapa|coordenada|cidade|praia|aeroporto|pa[ií]s|visitar)\b/i.test(cleanMsg)) {
      try {
        const liveGeoMatches = await geoEngine.searchLocation(cleanMsg);
        if (liveGeoMatches && liveGeoMatches.length > 0) {
          const topG = liveGeoMatches[0];
          resolvedGeo = {
            found: true,
            placeName: topG.name,
            region: topG.category || 'Local Geográfico',
            lat: topG.lat,
            lon: topG.lon,
            zoom: topG.zoom || 15,
            highlights: [`Localização georreferenciada: ${topG.name}`],
            restaurants: [],
            earthLink: `/earth#lat=${topG.lat}&lon=${topG.lon}&zoom=${topG.zoom || 15}`
          };
        }
      } catch (_) {}
    }

    // 2c. Live Web Search & Global Intelligence under Lennox Supervision
    let ddgInstant = null;
    if (!relevantPrimary && !resolvedGeo) {
      try {
        const searchRes = await globalIntel.fetchGlobalNews(cleanMsg);
        ddgInstant = searchRes?.searchEngineInstant;
      } catch (_) {}
    }

    // 3. Empathetic, Personal & Verified Human Synthesis (Zero Robotic Formula)
    const newInsight = this.addInsight(
      `${activeName} explorou "${(resolvedGeo?.placeName || relevantPrimary?.label || cleanMsg).slice(0, 55)}" [Tom: ${emotionProfile.label}]`,
      this.state.learningStyle
    );

    let reply;
    if (resolvedGeo && resolvedGeo.restaurants && resolvedGeo.restaurants.length > 0) {
      const parts = [
        `Olá, ${activeName}! Que delícia de lugar! A **${resolvedGeo.placeName}** (${resolvedGeo.region}) reúne algumas das experiências gastronômicas mais encantadoras do país.`,
        `Separei os melhores restaurantes e pontos gastronômicos verificados para você curtir ao máximo:`,
        ...resolvedGeo.restaurants.map((r, i) => 
          `**${i + 1}. ${r.name}**\n${r.description}\n*Especialidade:* ${r.specialty} • *Localização:* ${r.location}`
        ),
        `📍 **Coordenadas de Pipa:** ${resolvedGeo.lat}° S, ${Math.abs(resolvedGeo.lon)}° O (${resolvedGeo.region})\nVocê pode visualizar as falésias e o relevo costeiro em 3D no módulo [NEXUS Earth Geo](${resolvedGeo.earthLink}).`
      ];
      reply = parts.join('\n\n');
    } else if (resolvedGeo) {
      reply = [
        `${activeName}, encontrei a localização exata de **${resolvedGeo.placeName}** no sistema de inteligência geoespacial.`,
        `• **Região / Categoria:** ${resolvedGeo.region}\n• **Coordenadas:** ${resolvedGeo.lat.toFixed(4)}°, ${resolvedGeo.lon.toFixed(4)}°`,
        resolvedGeo.highlights?.length ? `• **Destaques:** ${resolvedGeo.highlights.join('; ')}` : '',
        `Você pode explorar a área com alta resolução no módulo [NEXUS Earth Geo](${resolvedGeo.earthLink}).`
      ].filter(Boolean).join('\n\n');
    } else if (relevantPrimary && relevantPrimary.summary) {
      const relatedNames = (rag.subgraph?.nodes || [])
        .map(n => n.label)
        .filter(l => l && l !== relevantPrimary.label)
        .slice(0, 3);

      reply = [
        emotionProfile.empathyOpening ? `${emotionProfile.empathyOpening}` : '',
        `**${relevantPrimary.label}** (${activeName}): ${relevantPrimary.summary}`,
        liveNewsSnippet ? `${liveNewsSnippet}` : '',
        liveSocialSnippet ? `${liveSocialSnippet}` : '',
        relatedNames.length
          ? `Tópicos relacionados: **${relatedNames.join('**, **')}**.`
          : ''
      ].filter(Boolean).join('\n\n');
    } else if (ddgInstant?.abstract) {
      reply = `${activeName}, consultei as fontes verificadas em tempo real sob supervisão da Superinteligência LENNOX:\n\n**${ddgInstant.heading || cleanMsg}**: ${ddgInstant.abstract}`;
    } else {
      reply = `${activeName}, compreendi sua busca sobre "${cleanMsg}". Como assistente dedicada do NEXUS, posso pesquisar em tempo real dados geográficos, científicos, de notícias ou de serviços para você. Gostaria que eu detalhasse um aspecto específico ou buscasse opções em uma região determinada?`;
    }

    if (onChunk) onChunk(reply);
    this._save();

    // Consult & Update AURA's Private Vector Memory Store
    try {
      agentMemoryStore.addAgentVectorMemory(
        'aura',
        `[Conversa com ${activeName}] Pergunta: "${cleanMsg.slice(0, 80)}". Resposta empática gerada: "${reply.slice(0, 80)}"`,
        'aura_turn_insight',
        { userName: activeName }
      );
    } catch (_) {}

    const xaiPassport = regulatoryEngine.generateDecisionPassport({
      decisionType: 'AURA_LIVE_CONVERSATION',
      prompt: cleanMsg,
      response: reply,
      sourceAgent: 'AURA_LIVE_COMPANION',
      userName: activeName,
      accountId: 'acc_public_live',
      ragEvidence: rag
    });

    return {
      reply,
      thought: `[Inteligência Emocional: ${emotionProfile.label}] Conectada com ${activeName} às ${temporal.localeTime} e validada com rigor factual.`,
      newInsight,
      memory: this.state,
      emotionProfile,
      rag,
      temporal,
      xaiPassport,
      lang: activeLangCode
    };
  }
}

export const companionEngine = new CompanionAgentEngine();
