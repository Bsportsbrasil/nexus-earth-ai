/**
 * NEXUS Sovereign Internationalization & Translation Engine (i18n)
 * Global Multi-Language System — browser language (navigator.language) + manual
 * selection via the global selector. No IP or country detection is performed.
 * 
 * Supported World Standard Languages:
 * - pt: Português (Brasil / Portugal)
 * - en: English (United States / UK / Global)
 * - es: Español (España / América Latina)
 * - fr: Français (France / Francophonie)
 * - de: Deutsch (Deutschland / DACH)
 * - it: Italiano (Italia)
 * - zh: 简体中文 (Chinese)
 * - ja: 日本語 (Japanese)
 * - ar: العربية (Arabic - RTL direction supported)
 * - ru: Русский (Russian)
 * - hi: हिन्दी (Hindi)
 */

const I18nEngine = (() => {
  const SUPPORTED_LANGS = {
    pt: { code: 'pt', label: 'PT', flag: '🇧🇷', native: 'Português', region: 'Brasil / Portugal', dir: 'ltr' },
    en: { code: 'en', label: 'EN', flag: '🇺🇸', native: 'English', region: 'Global / US / UK', dir: 'ltr' },
    es: { code: 'es', label: 'ES', flag: '🇪🇸', native: 'Español', region: 'España / LatAm', dir: 'ltr' },
    fr: { code: 'fr', label: 'FR', flag: '🇫🇷', native: 'Français', region: 'France / Canada', dir: 'ltr' },
    de: { code: 'de', label: 'DE', flag: '🇩🇪', native: 'Deutsch', region: 'Deutschland / DACH', dir: 'ltr' },
    it: { code: 'it', label: 'IT', flag: '🇮🇹', native: 'Italiano', region: 'Italia', dir: 'ltr' },
    zh: { code: 'zh', label: 'ZH', flag: '🇨🇳', native: '简体中文', region: 'China / Global', dir: 'ltr' },
    ja: { code: 'ja', label: 'JA', flag: '🇯🇵', native: '日本語', region: 'Japan', dir: 'ltr' },
    ar: { code: 'ar', label: 'AR', flag: '🇸🇦', native: 'العربية', region: 'Middle East (RTL)', dir: 'rtl' },
    ru: { code: 'ru', label: 'RU', flag: '🇷🇺', native: 'Русский', region: 'Eurasia', dir: 'ltr' },
    hi: { code: 'hi', label: 'HI', flag: '🇮🇳', native: 'हिन्दी', region: 'India', dir: 'ltr' }
  };

  function detectUserLanguage() {
    try {
      const saved = localStorage.getItem('nexus_lang');
      if (saved && SUPPORTED_LANGS[saved]) {
        return saved;
      }
    } catch (_) {}
    // Sem idioma salvo: usa o idioma do navegador (navigator.language) como
    // padrão inicial — sem detecção por IP ou por país. A escolha manual salva
    // em localStorage (verificada acima) sempre tem prioridade.
    try {
      const navLang = (typeof navigator !== 'undefined' && (navigator.language || (navigator.languages && navigator.languages[0]))) || '';
      const base = String(navLang).toLowerCase().slice(0, 2);
      if (base && SUPPORTED_LANGS[base]) return base;
    } catch (_) {}
    // O idioma soberano padrão em toda a plataforma, website e aplicativo é o Português (pt-BR).
    // O usuário pode alternar voluntariamente para outros idiomas a qualquer momento via seletor global.
    return 'pt';
  }

  let currentLang = detectUserLanguage();
  let _i18nInited = false; // C1: guarda contra init() duplo (i18n.js + app.js)

  const TRANSLATIONS = {
    pt: {
      langBtn: 'PT',
      langTitle: 'Selecionar Idioma Global',
      autoDetectedBadge: 'Escolha o idioma',
      poseSofa: "🛋️ Sofá",
      poseCoffee: "☕ Café",
      poseWindow: "🌌 Janela",
      poseClose: "✨ Perto de Você",
      poseDuplex: "🎙️ Mãos Livres",
      historyBtn: "💬 Histórico",
      clearBtn: "🗑️ Limpar",
      mascotSanctuary: "AURA Viva • No Santuário",
      livingWindow: "AURA admirando a janela de estrelas...",
      livingCoffee: "AURA saboreando café quentinho...",
      livingClose: "AURA perto de você com carinho...",
      livingReading: "AURA lendo novos aprendizados no santuário...",
      livingSofa: "AURA descansando na poltrona do seu espaço...",
      auraGreetingDefault: "Oi! Eu sou a <strong>AURA</strong> ✨ Estou viva aqui no meu santuário com você. Como foi o seu dia hoje? Fale comigo pelo microfone ou digite abaixo!",
      backToAura: "← Voltar para a AURA",
      dockHome: "Início",
      dockAuraLive: "AURA Viva",
      dockChat: "Chat",
      dockAgents: "Agentes",
      dockGraphrag: "GraphRAG",
      dockSettings: "Ajustes",
      navHome: 'Início',
      navAura: 'AURA Live',
      navCommand: 'Comando',
      navEarth: 'Earth Geo',
      navNeural: 'Neural',
      navAgents: 'Agentes',
      navSupervisor: 'Supervisor',
      navKnowledge: 'Conhecimento',
      navStudio: 'Estúdio',
      navProofs: 'Provas',
      navGuide: 'Guia',
      navArticles: 'Artigos',
      navFaq: 'FAQ',
      navAbout: 'Sobre Nós',
      navInstallApp: 'Instalar App',
      navSignIn: 'Entrar',
      navApiKey: 'Chave API',
      keyStatusDemo: 'MODO DEMO',
      keyStatusActive: 'GEMINI CLOUD ATIVO',
      keyStatusReady: 'GRAPHRAG PRONTO',
      heroBadge: 'Superinteligência Cooperativa Glass-Box • Arquitetura Aberta de Pesquisa',
      heroTitle1: 'Superinteligência Transparente.',
      heroTitle2: 'Alinhada à Pluralidade Humana.',
      heroDesc: 'O NEXUS une Interpretabilidade Mecanística (entropia de Shannon e tensores de atenção ao vivo), Consenso Multi-Agente DAG, GraphRAG Vetorial (Wikipedia + Crossref DOIs) e a AURA — uma agente de comunicação ao vivo altamente empática construída para a diversidade cognitiva e inclusão neurodivergente (TEA).',
      heroAuraBtn: '✨ Conversar com AURA Live',
      heroLaunchBtn: '⚡ Glass-Box Command Center',
      heroBenchBtn: '🏛️ Whitepaper & Benchmarks',
      statThreads: 'Hardware Threads',
      statFps: 'Render FPS',
      statCalls: 'Chamadas Reais de API',
      kpiNodes: 'Nós Verificados no GraphRAG',
      kpiEntropy: 'Entropia de Shannon H(a)',
      kpiAgency: 'Preservação de Agência Humana',
      kpiProtocol: 'Protocolo Ético & Inclusão TEA',
      hubTag: 'Arquitetura Desacoplada sob Demanda (Lazy-Loaded Modules)',
      hubTitle: 'Ecossistema Modular NEXUS',
      hubDesc: 'Selecione qualquer módulo especializado abaixo. Os motores gráficos pesados (Canvas 60 FPS e Grafo Vetorial SVG) são carregados e renderizados sob demanda exclusivamente quando você acessa sua rota dedicada.',
      cardAuraTitle: 'AURA Live & Pedagogia Inclusiva TEA',
      cardAuraDesc: 'Conversa contínua por voz (hands-free) com inteligência emocional que trata você pelo nome, Diário de Aprendizado Mútuo e Estúdio de Literatura Lúdica (Carol Gray) para TEA.',
      cardAuraCta: 'Acessar AURA & Inclusão TEA →',
      cardCommandTitle: 'Glass-Box Command Center & Chat',
      cardCommandDesc: 'Convergência operacional dos 3 pilares (Mapa de Atenção + GraphRAG, Debate Multi-Agente e Barramento MessageBroker) integrada ao Chat com Cadeia de Pensamento.',
      cardCommandCta: 'Abrir Command Center →',
      cardEarthTitle: 'NEXUS Earth & Mapeamento Planetário 3D',
      cardEarthDesc: 'Ambiente geoespacial com imagens de satélite 4K, KML/GeoJSON, régua geodésica, análise territorial e paridade total estilo Google Earth.',
      cardEarthCta: 'Abrir Earth Geo →',
      cardNeuralTitle: 'Interpretabilidade Mecanística (MLP)',
      cardNeuralDesc: 'Inspeção matemática em tempo real de propagação direta e reversa (a⁽ˡ⁾ = σ(W⁽ˡ⁾a⁽ˡ⁻¹⁾ + b⁽ˡ⁾)), Entropia de Shannon, norma L2 de gradientes e injetor de sinais.',
      cardNeuralCta: 'Inspecionar Rede Neural →',
      cardAgentsTitle: 'Raciocínio Multi-Agente (DAG)',
      cardAgentsDesc: 'Orquestração autônoma de 4 agentes especializados (Planner, Critic, Executor e Verifier) que decompõem, auditam e validam problemas complexos até o consenso.',
      cardAgentsCta: 'Executar Pipeline de Agentes →',
      cardKnowledgeTitle: 'GraphRAG & Wikipedia/DOI ao Vivo',
      cardKnowledgeDesc: 'Explorador interativo do Grafo de Conhecimento em tempo real conectado à Wikipedia REST API e artigos científicos Crossref DOI com expansão de subgrafos 1-Hop.',
      cardKnowledgeCta: 'Explorar Grafo de Conhecimento →',
      cardStudioTitle: 'Estúdio Multimodal & Automação (.ICS)',
      cardStudioDesc: 'Geração de sínteses visuais em SVG dinâmico, relatórios executivos em Markdown e agendamento de tarefas com exportação de calendário padrão RFC 5545 iCalendar.',
      cardStudioCta: 'Abrir Estúdio Criativo & Agenda →',
      cardProofsTitle: 'Provas Formais & Benchmarks Reproduzíveis',
      cardProofsDesc: 'Whitepaper matemático completo, exportação BibTeX acadêmica, suite de testes de ablação ao vivo com hash SHA-256 e métricas auditáveis em formato Prometheus.',
      cardProofsCta: 'Auditar Provas & Telemetria →',
      cardGuideTitle: 'Guia Educativo & Manual Técnico Sênior',
      cardGuideDesc: 'Manual completo e aprofundado com SEO técnico sênior, documentação 100% verídica de cada uma das funções da plataforma, arquitetura Glass-Box e conformidade regulatória.',
      cardGuideCta: 'Explorar Guia Técnico Oficial →',
      auraTag: 'AURA — Adaptive Understanding & Respectful Agent',
      auraTitle: 'Daily-Learning Companion & IA de Empatia Pluralista',
      auraDesc: 'Converse por voz ou texto exatamente como no Gemini Live. A AURA aprende diariamente com você de forma segura, divertida e educativa — compreendendo que todo ser vivente enxerga o mundo de um jeito único.',
      auraRole: 'AURA — Agente de Comunicação Viva',
      auraState: 'Pronta para conversar e aprender com você hoje',
      auraVoiceLive: '🎙️ Voz Ao Vivo',
      auraVoiceOn: '🔊 Voz ON',
      auraVoiceOff: '🔈 Voz Mudo',
      auraUserNameLabel: '👤 Seu Nome:',
      auraStyleLabel: '🧭 Meu Jeito:',
      auraEmotionBadge: '🤝 Tom: Empatia & Foco',
      auraInputPlaceholder: 'Converse com a AURA (ela aprende diariamente com seu jeito único)…',
      auraSendBtn: 'Enviar',
      auraJournalTitle: '📔 Diário de Aprendizado Mútuo (Memória Segura)',
      auraJournalClear: 'Limpar',
      auraPhilosophyStrong: '🤝 Princípio da Pluralidade Humana:',
      auraPhilosophyBody: 'Todo ser vivente compreende o mundo de forma única. Quando um método não funciona com 1%, outro caminho funciona — somos iguais em dignidade e diferentes no jeito de ser, com respeito e segurança para todos.',
      auraLearnedLabel: 'O que a AURA aprendeu com você',
      ccTag: 'Centro de Controle de IA Glass-Box',
      ccTitle: 'Convergência Cognitiva & Operacional Unificada',
      ccDesc: 'Ao contrário de chatbots de caixa-preta convencionais, envie uma única diretriz e visualize os 3 pilares operando simultaneamente: Inspeção de Tensores e GraphRAG, Consenso Multi-Agente DAG e Barramento MessageBroker.',
      earthTag: 'Geointeligência Soberana • Paridade Google Earth & IA Planetária',
      earthTitle: 'NEXUS Earth & Inteligência Geoespacial Soberana',
      earthDesc: 'Ambiente planetário de alta precisão inspirado no Google Earth Pro e Web: imagens de satélite 4K, geolocalização avançada, importação e exportação de arquivos KML/GeoJSON, régua geodésica e análise territorial por Superinteligência.',
      earthMenuFile: 'Arquivo ▾',
      earthMenuEdit: 'Editar ▾',
      earthMenuView: 'Visualizar ▾',
      earthMenuAdd: 'Adicionar ▾',
      earthMenuTools: 'Ferramentas ▾',
      earthMenuHelp: 'Ajuda ▾',
      neuralTag: 'Interpretabilidade Mecanística & Teoria da Informação',
      neuralTitle: 'Monitoramento de Tensores & Entropia de Shannon',
      neuralDesc: 'Inspeção viva camada a camada dos pesos de atenção e divergência de entropia em tempo real.',
      agentsTag: 'Consenso Multi-Agente & Orquestração LangGraph',
      agentsTitle: 'Grafo Multi-Agente Autônomo com Filas de Correio Duráveis',
      agentsDesc: 'Quatro personas cognitivas (Planner, Critic, Executor, Verifier) operando com verificação formal e barramento durável.',
      researchTag: 'Hub de Pesquisa Científica & GraphRAG HNSW',
      researchTitle: 'Base de Conhecimento Vetorial & Artigos Revisados por Pares',
      researchDesc: 'Indexação híbrida de vetores 128D, busca semântica e citações formais Crossref DOI.',
      assistantTag: 'Estúdio Multimodal & Síntese de Slides',
      assistantTitle: 'Estúdio Criativo e Documental',
      assistantDesc: 'Geração autônoma de apresentações vetoriais SVG, infográficos científicos e literatura inclusiva.',
      guideTag: 'Manual Oficial do Usuário & Governança',
      guideTitle: 'Manual de Instruções e Diretrizes da Plataforma',
      guideDesc: 'Passo a passo completo para utilizar com segurança todos os recursos e inteligências do NEXUS.',
      articlesTag: 'Biblioteca Científica & Artigos Técnicos Sênior',
      articlesTitle: 'Central de Artigos & Insights de Fronteira',
      articlesDesc: 'Publicações técnicas revisadas por pares documentando a arquitetura glass-box e conformidade ética.',
      faqTag: 'Central de Ajuda & Dúvidas Frequentes',
      faqTitle: 'Perguntas Frequentes (FAQ)',
      faqDesc: 'Tudo o que você precisa saber sobre privacidade, segurança, soberania e uso da plataforma.',
      aboutTag: 'Institucional • Manifesto Soberano',
      aboutTitle: 'Sobre o Ecossistema NEXUS',
      aboutDesc: 'O primeiro projeto de Superinteligência cooperativa, inclusiva e auditável do mundo.',
      faqQ1: 'Como o NEXUS protege meus dados e privacidade?',
      faqA1: 'Todos os seus dados são criptografados com padrão militar AES-256-GCM. Nenhum dado é compartilhado ou vendido a terceiros, em estrita conformidade com a LGPD e o EU AI Act.',
      faqQ2: 'O que é a Superinteligência Cooperativa Glass-Box?',
      faqA2: 'É uma arquitetura aberta e auditável onde você visualiza exatamente o raciocínio, os pesos de atenção e as fontes verificadas de cada resposta, sem caixas-pretas.',
      faqQ3: 'Como funciona a AURA Live?',
      faqA3: 'AURA é uma companheira empática de comunicação contínua por voz e texto, adaptada à diversidade cognitiva (TEA) e orientada por pedagogia empática.',
      faqQ4: 'O módulo Earth Geo substitui o Google Earth?',
      faqA4: 'O NEXUS Earth oferece paridade funcional completa com o Google Earth Pro e Web, permitindo importação e exportação de KML/GeoJSON, medições geodésicas e análise de satélite.',
      faqQ5: 'Como utilizar o Consenso Multi-Agente DAG?',
      faqA5: 'Basta enviar uma diretriz no painel de Agentes para que Planner, Critic, Executor e Verifier colaborem através de filas duráveis e cheguem a uma decisão consensual fundamentada.',
      faqQ6: 'Como a plataforma lida com termos e privacidade institucional?',
      faqA6: 'Seguimos os mais rigorosos padrões globais de transparência institucional, anonimização zero-trust e passaportes criptográficos rastreáveis por SHA-256.',
      mobileMenu: 'Menu',
      auraChipUniverse: '🌌 Universo de jeito divertido',
      auraChipPerspective: '🔄 Tentar por outro ângulo (1% → 100%)',
      auraChipDiversity: '🦋 Diversidade de olhares e respeito',
      auraChipPipa: '📍 Restaurantes na Praia de Pipa',
      auraLiveBtnStart: '🎙️ Iniciar Conversa Ao Vivo',
      auraLiveBtnStop: '🔴 Parar',
      auraListening: '🎙️ AURA ouvindo continuamente você agora (fale livremente)...',
      auraSpeaking: 'AURA respondendo com voz natural e acolhedora...',
      auraReady: 'Pronta para conversar e aprender com você hoje ✨',
      agentBtnRun: 'Executar Consenso Multi-Agente',
      agentAwaiting: 'Aguardando envio pelo MessageBroker…',
      agentConsensusTitle: 'Decisão Consensual Formal Verificada',
      adminTopTag: 'CONSOLE SOBERANO MASTER C2',
      adminChainBadge: 'AUDITORIA SHA-256 ÍNTEGRA',
      adminSupervisorBtn: 'Supervisor Supremo (/supervisor)',
      adminPublicBtn: 'Ver Plataforma Pública',
      adminLockBtn: 'Bloquear Console',
      adminGateTag: 'Soberania Técnica Absoluta',
      adminGateTitle: 'Master C2 Dashboard',
      adminGateDesc: 'Centro de Comando e Controle Soberano isolado da interface pública. Autentique-se com sua Chave Mestra (NEXUS_ADMIN_KEY) para comandar contas, RBAC, intervenção cognitiva de agentes, WAF, detecção de más intenções e o Master Kill-Switch.',
      adminGatePlaceholder: 'Chave Mestra de Administradora...',
      adminGateBtn: '🔐 Desbloquear Centro de Comando C2',
      adminSidebarHeader: 'MÓDULOS CORPORATIVOS',
      adminSidebarSub: 'Soberano C2 • v2.6 Enterprise',
      adminTabAccounts: '1. Contas, Clientes VIP & RBAC',
      adminTabAgents: '2. Governança & Kill-Switch',
      adminTabSandbox: '3. Isolamento & Guardrails (Sandbox)',
      adminTabWaf: '4. WAF, Radar & Backups',
      adminTabMlsecops: '5. MLSecOps & Anti-Poisoning',
      adminTabAudit: '6. Auditoria Imutável (SHA-256)',
      adminTabRegulatory: '7. Dossiês XAI (EU AI Act & LGPD)',
      adminTabDirectives: '8. Conselheiro de Diretrizes',
      adminTabLennox: '9. LENNOX — Guardião Soberano',
      adminTabSupervisor: '10. Supervisão Suprema (HITL)',
      adminTabOrganism: '11. Organismo Vivo (Mundo)',
      adminTabOverview: 'Visão Geral & Topologia',
      adminTabTenants: 'Gestão de Contas & Tenants',
      adminTabPentest: 'Pentest & Provas Formais',
      adminTabBackups: 'Backups AES-256',
      adminTabTelemetry: 'Telemetria & Joule',
      adminThreatTitle: '🚨 RADAR DE MÁS INTENÇÕES & WAF ATIVO:',
      adminThreatDesc: 'Monitorando todas as interações de usuários e agentes em tempo real...',
      adminThreatInspect: '🔍 Inspecionar Alertas',
      adminThreatSimulate: '🧪 Simular Ataque ao WAF',
      adminSecHeaderTag: 'Comando & Controle Soberano (Master C2) • Governança Zero-Trust',
      adminSecHeaderTitle: 'Centro de Comando e Controle Soberano',
      adminSecHeaderDesc: 'Autoridade final sobre todas as contas cadastradas, clientes VIP, agentes autônomos por usuário, intervenção cognitiva em tempo real, sandbox guardrails, WAF contra más intenções, MLSecOps e auditoria criptográfica imutável.',
      adminGroupAudit: 'AUDITORIA & CONFORMIDADE LEGAL',
      adminGroupDefense: 'DEFESA & BLINDAGEM COGNITIVA',
      adminGroupIdentity: 'IDENTIDADE & ACESSO',
      adminGroupSupervision: 'SUPERVISÃO EXECUTIVA & IA',
      pwaAppInstalled: '✅ App Instalado',
      pwaInstallApp: '📲 Instalar App',
    },

    en: {
      langBtn: 'EN',
      langTitle: 'Select Global Language',
      autoDetectedBadge: 'Choose your language',
      poseSofa: "🛋️ Couch",
      poseCoffee: "☕ Coffee",
      poseWindow: "🌌 Window",
      poseClose: "✨ Close to You",
      poseDuplex: "🎙️ Hands-Free",
      historyBtn: "💬 History",
      clearBtn: "🗑️ Clear",
      mascotSanctuary: "AURA Live • In Sanctuary",
      livingWindow: "AURA admiring the starry window...",
      livingCoffee: "AURA enjoying warm coffee...",
      livingClose: "AURA close to you with warmth...",
      livingReading: "AURA reading new learnings in the sanctuary...",
      livingSofa: "AURA resting on the armchair...",
      auraGreetingDefault: "Hi! I am <strong>AURA</strong> ✨ I am alive here in my sanctuary with you. How was your day? Speak with me using the microphone or type below!",
      backToAura: "← Back to AURA",
      dockHome: "Home",
      dockAuraLive: "AURA Live",
      dockChat: "Chat",
      dockAgents: "Agents",
      dockGraphrag: "GraphRAG",
      dockSettings: "Settings",
      navHome: 'Home',
      navAura: 'AURA Live',
      navCommand: 'Command',
      navEarth: 'Earth Geo',
      navNeural: 'Neural',
      navAgents: 'Agents',
      navSupervisor: 'Supervisor',
      navKnowledge: 'Knowledge',
      navStudio: 'Studio',
      navProofs: 'Proofs',
      navGuide: 'Guide',
      navArticles: 'Articles',
      navFaq: 'FAQ',
      navAbout: 'About Us',
      navInstallApp: 'Install App',
      navSignIn: 'Sign In',
      navApiKey: 'API Key',
      keyStatusDemo: 'DEMO MODE',
      keyStatusActive: 'GEMINI CLOUD ACTIVE',
      keyStatusReady: 'GRAPHRAG READY',
      heroBadge: 'Glass-Box Cooperative Superintelligence • Open Research Architecture',
      heroTitle1: 'Transparent Superintelligence.',
      heroTitle2: 'Aligned with Human Plurality.',
      heroDesc: 'NEXUS converges Mechanistic Interpretability (real-time Shannon entropy & attention tensors), Adversarial Multi-Agent DAG Consensus, Vector GraphRAG (Wikipedia + Crossref DOIs), and AURA — a highly empathetic live communication companion built for cognitive diversity and neurodivergent (TEA) inclusion.',
      heroAuraBtn: '✨ Talk to AURA Live',
      heroLaunchBtn: '⚡ Glass-Box Command Center',
      heroBenchBtn: '🏛️ Whitepaper & Benchmarks',
      statThreads: 'Hardware Threads',
      statFps: 'Render FPS',
      statCalls: 'Real API Calls',
      kpiNodes: 'Verified GraphRAG Nodes',
      kpiEntropy: 'Shannon Entropy H(a)',
      kpiAgency: 'Human Agency Preservation',
      kpiProtocol: 'Ethical Protocol & TEA Inclusion',
      hubTag: 'Decoupled On-Demand Architecture (Lazy-Loaded Modules)',
      hubTitle: 'NEXUS Modular Ecosystem',
      hubDesc: 'Select any specialized module below. Heavy visual engines (60 FPS Canvas and Vector SVG Graph) are loaded and rendered on-demand exclusively when you navigate to their dedicated route.',
      cardAuraTitle: 'AURA Live & TEA Inclusive Pedagogy',
      cardAuraDesc: 'Continuous hands-free voice dialogue with emotional intelligence addressing you by name, Mutual Learning Journal, and Carol Gray Social Story studio for TEA.',
      cardAuraCta: 'Access AURA & TEA Support →',
      cardCommandTitle: 'Glass-Box Command Center & Chat',
      cardCommandDesc: 'Operational convergence of the 3 foundational pillars (Attention Tensor + GraphRAG, Multi-Agent Debate, and MessageBroker Bus) paired with Chain-of-Thought Chat.',
      cardCommandCta: 'Open Command Center →',
      cardEarthTitle: 'NEXUS Earth & 3D Planetary Mapping',
      cardEarthDesc: 'Geospatial environment with 4K satellite imagery, KML/GeoJSON processing, geodesic ruler, territorial analysis, and full Google Earth parity.',
      cardEarthCta: 'Open Earth Geo →',
      cardNeuralTitle: 'Mechanistic Interpretability (MLP)',
      cardNeuralDesc: 'Real-time mathematical inspection of forward & backward propagation (a⁽ˡ⁾ = σ(W⁽ˡ⁾a⁽ˡ⁻¹⁾ + b⁽ˡ⁾)), Shannon Entropy, L2 gradient norm, and signal injection.',
      cardNeuralCta: 'Inspect Neural Network →',
      cardAgentsTitle: 'Multi-Agent Reasoning (DAG)',
      cardAgentsDesc: 'Autonomous orchestration of 4 specialized agents (Planner, Critic, Executor, and Verifier) that decompose, audit, and validate complex problems to consensus.',
      cardAgentsCta: 'Run Agent Pipeline →',
      cardKnowledgeTitle: 'GraphRAG & Live Wikipedia/DOI',
      cardKnowledgeDesc: 'Interactive real-time Knowledge Graph explorer grounded in live Wikipedia REST APIs and Crossref scientific DOIs with 1-Hop subgraph expansion.',
      cardKnowledgeCta: 'Explore Knowledge Graph →',
      cardStudioTitle: 'Multimodal Studio & Task Automation (.ICS)',
      cardStudioDesc: 'Dynamic SVG vector synthesis, Markdown executive report distillation, and calendar task automation exporting standard RFC 5545 iCalendar files.',
      cardStudioCta: 'Open Creative Studio & Agenda →',
      cardProofsTitle: 'Formal Proofs & Reproducible Benchmarks',
      cardProofsDesc: 'Complete mathematical whitepaper, academic BibTeX export, live ablation benchmark suite sealed with SHA-256 hashes, and Prometheus telemetry metrics.',
      cardProofsCta: 'Audit Proofs & Telemetry →',
      cardGuideTitle: 'Educational Guide & Senior Technical Manual',
      cardGuideDesc: 'In-depth senior technical manual with structured Schema.org JSON-LD SEO, 100% verified facts covering all platform modules, Glass-Box architecture and compliance.',
      cardGuideCta: 'Explore Official Technical Guide →',
      auraTag: 'AURA — Adaptive Understanding & Respectful Agent',
      auraTitle: 'Daily-Learning Companion & Pluralistic Empathy AI',
      auraDesc: 'Chat via live voice or text just like Gemini Live. AURA learns with you every day in a safe, fun, and educational manner — understanding that every living being perceives the world in a unique way.',
      auraRole: 'AURA — Live Communication Agent',
      auraState: 'Ready to converse and learn with you today',
      auraVoiceLive: '🎙️ Live Voice',
      auraVoiceOn: '🔊 Voice ON',
      auraVoiceOff: '🔈 Voice Muted',
      auraUserNameLabel: '👤 Your Name:',
      auraStyleLabel: '🧭 My Style:',
      auraEmotionBadge: '🤝 Tone: Empathy & Focus',
      auraInputPlaceholder: 'Talk to AURA (she learns every day from your unique way)…',
      auraSendBtn: 'Send',
      auraJournalTitle: '📔 Mutual Learning Journal (Encrypted Memory)',
      auraJournalClear: 'Clear',
      auraPhilosophyStrong: '🤝 Principle of Human Plurality:',
      auraPhilosophyBody: 'Every living being understands the world uniquely. When one method does not work for 1%, another pathway succeeds — we are equal in dignity and diverse in our way of being, with respect and safety for everyone.',
      auraLearnedLabel: 'What AURA has learned with you',
      ccTag: 'Glass-Box AI Control Center',
      ccTitle: 'Unified Cognitive & Operational Convergence',
      ccDesc: 'Unlike black-box chatbots, dispatch a directive below and watch all 3 pillars operate in parallel: Tensor & GraphRAG Inspection, Multi-Agent Consensus, and MessageBroker Bus.',
      earthTag: 'Sovereign Geospatial • Google Earth Parity & Planetary AI',
      earthTitle: 'NEXUS Earth & Sovereign Geospatial Intelligence',
      earthDesc: 'High-precision planetary environment inspired by Google Earth Pro and Web: 4K satellite imagery, advanced geolocation, KML/GeoJSON import and export, geodesic ruler, and territorial AI analysis.',
      earthMenuFile: 'File ▾',
      earthMenuEdit: 'Edit ▾',
      earthMenuView: 'View ▾',
      earthMenuAdd: 'Add ▾',
      earthMenuTools: 'Tools ▾',
      earthMenuHelp: 'Help ▾',
      adminTopTag: 'MASTER C2 SOVEREIGN CONSOLE',
      adminChainBadge: 'SHA-256 AUDIT INTACT',
      adminSupervisorBtn: 'Supreme Supervisor (/supervisor)',
      adminPublicBtn: 'View Public Platform',
      adminLockBtn: 'Lock Console',
      adminGateTag: 'Absolute Technical Sovereignty',
      adminGateTitle: 'Master C2 Dashboard',
      adminGateDesc: 'Sovereign Command & Control Center isolated from public interface. Authenticate with your Master Key (NEXUS_ADMIN_KEY) to govern accounts, RBAC, agent cognitive intervention, WAF, malicious intent detection, and the Master Kill-Switch.',
      adminGatePlaceholder: 'Administrator Master Key...',
      adminGateBtn: '🔐 Unlock C2 Command Center',
      adminSidebarHeader: 'CORPORATE MODULES',
      adminSidebarSub: 'Sovereign C2 • v2.0',
      adminTabAccounts: '1. Accounts, VIP Clients & RBAC',
      adminTabAgents: '2. Governance & Kill-Switch',
      adminTabSandbox: '3. Isolation & Guardrails (Sandbox)',
      adminTabWaf: '4. WAF, Radar & Backups',
      adminTabMlsecops: '5. MLSecOps & Anti-Poisoning',
      adminTabAudit: '6. Immutable Audit (SHA-256)',
      adminTabRegulatory: '7. XAI Dossiers (EU AI Act & LGPD)',
      adminTabDirectives: '8. Directives Advisor',
      adminTabLennox: '9. LENNOX — Sovereign Guardian',
      adminTabSupervisor: '10. Supreme Supervision (HITL)',
      adminTabOrganism: '11. Living Organism (World-Learner)',
      adminThreatTitle: '🚨 MALICIOUS INTENT RADAR & WAF ACTIVE:',
      adminThreatDesc: 'Monitoring all user and agent interactions in real-time...',
      adminThreatInspect: '🔍 Inspect Alerts',
      adminThreatSimulate: '🧪 Simulate WAF Attack',
      adminSecHeaderTag: 'Sovereign Command & Control (Master C2) • Zero-Trust Governance',
      adminSecHeaderTitle: 'Sovereign Command and Control Center',
      adminSecHeaderDesc: 'Final authority over all registered accounts, VIP clients, per-user autonomous agents, real-time cognitive intervention, sandbox guardrails, WAF against malicious intent, MLSecOps, and immutable cryptographic audit.',
      aboutDesc: 'The world’s first cooperative, inclusive and auditable Superintelligence project.',
      aboutTag: 'Institutional • Sovereign Manifesto',
      aboutTitle: 'About the NEXUS Ecosystem',
      adminGroupAudit: 'AUDIT & LEGAL COMPLIANCE',
      adminGroupDefense: 'DEFENSE & COGNITIVE SHIELDING',
      adminGroupIdentity: 'IDENTITY & ACCESS',
      adminGroupSupervision: 'EXECUTIVE SUPERVISION & AI',
      adminTabBackups: 'AES-256 Backups',
      adminTabOverview: 'Overview & Topology',
      adminTabPentest: 'Pentest & Formal Proofs',
      adminTabTelemetry: 'Telemetry & Joule',
      adminTabTenants: 'Account & Tenant Management',
      agentAwaiting: 'Waiting for dispatch via MessageBroker…',
      agentBtnRun: 'Run Multi-Agent Consensus',
      agentConsensusTitle: 'Verified Formal Consensual Decision',
      agentsDesc: 'Four cognitive personas (Planner, Critic, Executor, Verifier) operating with formal verification and a durable bus.',
      agentsTag: 'Multi-Agent Consensus & LangGraph Orchestration',
      agentsTitle: 'Autonomous Multi-Agent Graph with Durable Mail Queues',
      articlesDesc: 'Peer-reviewed technical publications documenting the glass-box architecture and ethical compliance.',
      articlesTag: 'Scientific Library & Senior Technical Articles',
      articlesTitle: 'Frontier Articles & Insights Hub',
      assistantDesc: 'Autonomous generation of vector SVG presentations, scientific infographics and inclusive literature.',
      assistantTag: 'Multimodal Studio & Slide Synthesis',
      assistantTitle: 'Creative and Documentary Studio',
      auraChipDiversity: '🦋 Diversity of perspectives and respect',
      auraChipPerspective: '🔄 Try another angle (1% → 100%)',
      auraChipPipa: '📍 Restaurants at Pipa Beach',
      auraChipUniverse: '🌌 Universe, the fun way',
      auraListening: '🎙️ AURA is continuously listening to you now (speak freely)...',
      auraLiveBtnStart: '🎙️ Start Live Conversation',
      auraLiveBtnStop: '🔴 Stop',
      auraReady: 'Ready to chat and learn with you today ✨',
      auraSpeaking: 'AURA is answering with a natural, welcoming voice...',
      faqA1: 'All your data is encrypted with military-grade AES-256-GCM. No data is shared or sold to third parties, in strict compliance with the LGPD and the EU AI Act.',
      faqA2: 'It is an open, auditable architecture where you see exactly the reasoning, attention weights and verified sources of every answer — no black boxes.',
      faqA3: 'AURA is an empathetic companion for continuous voice and text communication, adapted to cognitive diversity (ASD) and guided by empathetic pedagogy.',
      faqA4: 'NEXUS Earth offers full functional parity with Google Earth Pro and Web, supporting KML/GeoJSON import and export, geodetic measurements and satellite analysis.',
      faqA5: 'Just send a directive in the Agents panel and Planner, Critic, Executor and Verifier will collaborate through durable queues to reach a grounded consensual decision.',
      faqA6: 'We follow the strictest global standards of institutional transparency, zero-trust anonymization and SHA-256 traceable cryptographic passports.',
      faqDesc: 'Everything you need to know about privacy, security, sovereignty and using the platform.',
      faqQ1: 'How does NEXUS protect my data and privacy?',
      faqQ2: 'What is Cooperative Glass-Box Superintelligence?',
      faqQ3: 'How does AURA Live work?',
      faqQ4: 'Does the Earth Geo module replace Google Earth?',
      faqQ5: 'How do I use the Multi-Agent DAG Consensus?',
      faqQ6: 'How does the platform handle institutional terms and privacy?',
      faqTag: 'Help Center & Frequently Asked Questions',
      faqTitle: 'Frequently Asked Questions (FAQ)',
      guideDesc: 'A complete step-by-step guide to safely using all NEXUS features and intelligences.',
      guideTag: 'Official User Manual & Governance',
      guideTitle: 'Platform Instructions and Guidelines Manual',
      mobileMenu: 'Menu',
      neuralDesc: 'Live layer-by-layer inspection of attention weights and entropy divergence in real time.',
      neuralTag: 'Mechanistic Interpretability & Information Theory',
      neuralTitle: 'Tensor & Shannon Entropy Monitoring',
      pwaAppInstalled: '✅ App Installed',
      pwaInstallApp: '📲 Install App',
      researchDesc: 'Hybrid 128D vector indexing, semantic search and formal Crossref DOI citations.',
      researchTag: 'Scientific Research Hub & GraphRAG HNSW',
      researchTitle: 'Vector Knowledge Base & Peer-Reviewed Articles',
    },

    es: {
      langBtn: 'ES',
      langTitle: 'Seleccionar Idioma Global',
      autoDetectedBadge: 'Elige tu idioma',
      poseSofa: "🛋️ Sofá",
      poseCoffee: "☕ Café",
      poseWindow: "🌌 Ventana",
      poseClose: "✨ Cerca de Ti",
      poseDuplex: "🎙️ Manos Libres",
      historyBtn: "💬 Historial",
      clearBtn: "🗑️ Limpiar",
      mascotSanctuary: "AURA Viva • En el Santuario",
      livingWindow: "AURA admirando la ventana de estrellas...",
      livingCoffee: "AURA saboreando café caliente...",
      livingClose: "AURA cerca de ti con cariño...",
      livingReading: "AURA leyendo nuevos aprendizajes en el santuario...",
      livingSofa: "AURA descansando en el sillón de su espacio...",
      auraGreetingDefault: "¡Hola! Soy <strong>AURA</strong> ✨ Estoy viva aquí en mi santuario contigo. ¿Cómo estuvo tu día? ¡Habla conmigo por el micrófono o escribe abajo!",
      backToAura: "← Volver a AURA",
      dockHome: "Inicio",
      dockAuraLive: "AURA Viva",
      dockChat: "Chat",
      dockAgents: "Agentes",
      dockGraphrag: "GraphRAG",
      dockSettings: "Ajustes",
      navHome: 'Inicio',
      navAura: 'AURA Live',
      navCommand: 'Comando',
      navEarth: 'Earth Geo',
      navNeural: 'Neural',
      navAgents: 'Agentes',
      navSupervisor: 'Supervisor',
      navKnowledge: 'Conocimiento',
      navStudio: 'Estudio',
      navProofs: 'Pruebas',
      navGuide: 'Guía',
      navArticles: 'Artículos',
      navFaq: 'FAQ',
      navAbout: 'Sobre Nosotros',
      navInstallApp: 'Instalar App',
      navSignIn: 'Iniciar Sesión',
      navApiKey: 'Clave API',
      keyStatusDemo: 'MODO DEMO',
      keyStatusActive: 'GEMINI CLOUD ACTIVO',
      keyStatusReady: 'GRAPHRAG LISTO',
      heroBadge: 'Superinteligencia Cooperativa Glass-Box • Arquitectura de Investigación Abierta',
      heroTitle1: 'Superinteligencia Transparente.',
      heroTitle2: 'Alineada con la Pluralidad Humana.',
      heroDesc: 'NEXUS converge Interpretabilidad Mecanística (entropía de Shannon y tensores de atención en vivo), Consenso Multi-Agente DAG, GraphRAG Vectorial (Wikipedia + Crossref DOIs) y AURA — compañera de voz empática diseñada para la neurodiversidad (TEA).',
      heroAuraBtn: '✨ Conversar con AURA Live',
      heroLaunchBtn: '⚡ Glass-Box Command Center',
      heroBenchBtn: '🏛️ Whitepaper & Benchmarks',
      statThreads: 'Hilos de Hardware',
      statFps: 'FPS de Render',
      statCalls: 'Llamadas API Reales',
      kpiNodes: 'Nodos Verificados GraphRAG',
      kpiEntropy: 'Entropía de Shannon H(a)',
      kpiAgency: 'Preservación de Agencia Humana',
      kpiProtocol: 'Protocolo Ético & Inclusión TEA',
      hubTag: 'Arquitectura Desacoplada Bajo Demanda (Módulos Lazy-Loaded)',
      hubTitle: 'Ecosistema Modular NEXUS',
      hubDesc: 'Seleccione cualquier módulo especializado abajo. Los motores gráficos pesados se cargan y renderizan bajo demanda exclusivamente en su ruta dedicada.',
      cardAuraTitle: 'AURA Live & Pedagogía Inclusiva TEA',
      cardAuraDesc: 'Diálogo continuo por voz manos libres con inteligencia emocional, Diario de Aprendizaje Mutuo y Estudio de Historias Sociales para TEA.',
      cardAuraCta: 'Acceder a AURA & Apoyo TEA →',
      cardCommandTitle: 'Glass-Box Command Center & Chat',
      cardCommandDesc: 'Convergencia operativa de los 3 pilares con Chat de Cadena de Pensamiento integrado.',
      cardCommandCta: 'Abrir Command Center →',
      cardEarthTitle: 'NEXUS Earth & Mapeo Planetario 3D',
      cardEarthDesc: 'Entorno geoespacial con imágenes satelitales 4K, KML/GeoJSON, regla geodésica y paridad con Google Earth.',
      cardEarthCta: 'Abrir Earth Geo →',
      cardNeuralTitle: 'Interpretabilidad Mecanística (MLP)',
      cardNeuralDesc: 'Inspección matemática en tiempo real de propagación directa e inversa y entropía de Shannon.',
      cardNeuralCta: 'Inspeccionar Red Neuronal →',
      cardAgentsTitle: 'Razonamiento Multi-Agente (DAG)',
      cardAgentsDesc: 'Orquestación autónoma de 4 agentes especializados (Planner, Critic, Executor y Verifier) hasta el consenso.',
      cardAgentsCta: 'Ejecutar Pipeline de Agentes →',
      cardKnowledgeTitle: 'GraphRAG & Wikipedia/DOI en Vivo',
      cardKnowledgeDesc: 'Explorador interactivo del Grafo de Conocimiento conectado a Wikipedia REST y Crossref DOIs.',
      cardKnowledgeCta: 'Explorar Grafo de Conocimiento →',
      cardStudioTitle: 'Estudio Multimodal & Calendario (.ICS)',
      cardStudioDesc: 'Síntesis de diagramas SVG dinámicos, informes Markdown y exportación RFC 5545 iCalendar.',
      cardStudioCta: 'Abrir Estudio Creativo →',
      cardProofsTitle: 'Pruebas Formales & Benchmarks',
      cardProofsDesc: 'Whitepaper matemático completo, citas BibTeX académicas y suite de tests con hash SHA-256.',
      cardProofsCta: 'Auditar Pruebas y Métricas →',
      cardGuideTitle: 'Guía Educativa & Manual Técnico Senior',
      cardGuideDesc: 'Manual completo con 100% de verificación técnica, SEO estructurado Schema.org y fórmulas formales.',
      cardGuideCta: 'Explorar Guía Oficial →',
      auraTag: 'AURA — Adaptive Understanding & Respectful Agent',
      auraTitle: 'Daily-Learning Companion & IA de Empatía Pluralista',
      auraDesc: 'Conversa por voz o texto como en Gemini Live. AURA aprende contigo a diario con respeto y comprensión única.',
      auraRole: 'AURA — Agente de Comunicación Viva',
      auraState: 'Lista para conversar y aprender contigo hoy',
      auraVoiceLive: '🎙️ Voz en Vivo',
      auraVoiceOn: '🔊 Voz ON',
      auraVoiceOff: '🔈 Voz Silenciada',
      auraUserNameLabel: '👤 Tu Nombre:',
      auraStyleLabel: '🧭 Mi Estilo:',
      auraEmotionBadge: '🤝 Tono: Empatía & Enfoque',
      auraInputPlaceholder: 'Habla con AURA (aprende cada día de tu forma única)…',
      auraSendBtn: 'Enviar',
      auraJournalTitle: '📔 Diario de Aprendizaje Mutuo',
      auraJournalClear: 'Limpiar',
      auraPhilosophyStrong: '🤝 Principio de Pluralidad Humana:',
      auraPhilosophyBody: 'Cada ser viviente percibe el mundo de forma única. Cuando un método no funciona para el 1%, otro camino funciona — iguales en dignidad, diversos en nuestra forma de ser.',
      auraLearnedLabel: 'Lo que AURA ha aprendido contigo',
      ccTag: 'Centro de Control IA Glass-Box',
      ccTitle: 'Convergencia Cognitiva y Operacional',
      ccDesc: 'Envía una directriz y observa los tres pilares operando en paralelo con total transparencia.',
      earthTag: 'Geointeligencia Soberana • Paridad Google Earth',
      earthTitle: 'NEXUS Earth & Inteligencia Geoespacial Soberana',
      earthDesc: 'Entorno planetario de alta precisión con satélite 4K, geolocalización, soporte KML/GeoJSON y análisis territorial con IA.',
      earthMenuFile: 'Archivo ▾',
      earthMenuEdit: 'Editar ▾',
      earthMenuView: 'Ver ▾',
      earthMenuAdd: 'Añadir ▾',
      earthMenuTools: 'Herramientas ▾',
      earthMenuHelp: 'Ayuda ▾',
      adminTopTag: 'CONSOLA SOBERANA MASTER C2',
      adminChainBadge: 'AUDITORÍA SHA-256 ÍNTEGRA',
      adminSupervisorBtn: 'Supervisor Supremo (/supervisor)',
      adminPublicBtn: 'Ver Plataforma Pública',
      adminLockBtn: 'Bloquear Consola',
      adminGateTag: 'Soberanía Técnica Absoluta',
      adminGateTitle: 'Master C2 Dashboard',
      adminGateDesc: 'Centro de Comando y Control Soberano aislado de la interfaz pública. Autentíquese con su Clave Maestra (NEXUS_ADMIN_KEY) para gobernar cuentas, RBAC, intervención cognitiva de agentes, WAF, detección de malas intenciones y el Master Kill-Switch.',
      adminGatePlaceholder: 'Clave Maestra de Administradora...',
      adminGateBtn: '🔐 Desbloquear Centro de Comando C2',
      adminSidebarHeader: 'MÓDULOS CORPORATIVOS',
      adminSidebarSub: 'C2 Soberano • v2.6 Enterprise',
      adminTabAccounts: '1. Cuentas, Clientes VIP & RBAC',
      adminTabAgents: '2. Gobernanza & Kill-Switch',
      adminTabSandbox: '3. Aislamiento & Guardrails (Sandbox)',
      adminTabWaf: '4. WAF, Radar & Respaldos',
      adminTabMlsecops: '5. MLSecOps & Anti-Envenenamiento',
      adminTabAudit: '6. Auditoría Inmutable (SHA-256)',
      adminTabRegulatory: '7. Dossiers XAI (EU AI Act & LGPD)',
      adminTabDirectives: '8. Consejero de Directivas',
      adminTabLennox: '9. LENNOX — Guardián Soberano',
      adminTabSupervisor: '10. Supervisión Suprema (HITL)',
      adminTabOrganism: '11. Organismo Vivo (Mundo)',
      adminTabOverview: 'Visión General & Topología',
      adminTabTenants: 'Gestión de Cuentas & Tenants',
      adminTabPentest: 'Pentest & Pruebas Formales',
      adminTabBackups: 'Respaldos AES-256',
      adminTabTelemetry: 'Telemetría & Joule',
      adminThreatTitle: '🚨 RADAR DE MALAS INTENCIONES & WAF ACTIVO:',
      adminThreatDesc: 'Monitoreando todas las interacciones de usuarios y agentes en tiempo real...',
      adminThreatInspect: '🔍 Inspeccionar Alertas',
      adminThreatSimulate: '🧪 Simular Ataque al WAF',
      adminSecHeaderTag: 'Comando & Control Soberano (Master C2) • Gobernanza Zero-Trust',
      adminSecHeaderTitle: 'Centro de Comando y Control Soberano',
      adminSecHeaderDesc: 'Autoridad final sobre todas las cuentas registradas, clientes VIP, agentes autónomos por usuario, intervención cognitiva en tiempo real, sandbox guardrails, WAF contra malas intenciones, MLSecOps y auditoría criptográfica inmutable.',
      aboutDesc: 'El primer proyecto de Superinteligencia cooperativa, inclusiva y auditable del mundo.',
      aboutTag: 'Institucional • Manifiesto Soberano',
      aboutTitle: 'Sobre el Ecosistema NEXUS',
      adminGroupAudit: 'AUDITORÍA & CONFORMIDAD LEGAL',
      adminGroupDefense: 'DEFENSA & BLINDAJE COGNITIVO',
      adminGroupIdentity: 'IDENTIDAD & ACCESO',
      adminGroupSupervision: 'SUPERVISIÓN EJECUTIVA & IA',
      agentAwaiting: 'Esperando envío por MessageBroker…',
      agentBtnRun: 'Ejecutar Consenso Multi-Agente',
      agentConsensusTitle: 'Decisión Consensual Formal Verificada',
      agentsDesc: 'Cuatro personas cognitivas (Planner, Critic, Executor, Verifier) operando con verificación formal y un bus durable.',
      agentsTag: 'Consenso Multi-Agente y Orquestación LangGraph',
      agentsTitle: 'Grafo Multi-Agente Autónomo con Colas de Correo Durables',
      articlesDesc: 'Publicaciones técnicas revisadas por pares que documentan la arquitectura glass-box y el cumplimiento ético.',
      articlesTag: 'Biblioteca Científica y Artículos Técnicos Sénior',
      articlesTitle: 'Central de Artículos e Insights de Frontera',
      assistantDesc: 'Generación autónoma de presentaciones vectoriales SVG, infografías científicas y literatura inclusiva.',
      assistantTag: 'Estudio Multimodal y Síntesis de Diapositivas',
      assistantTitle: 'Estudio Creativo y Documental',
      auraChipDiversity: '🦋 Diversidad de miradas y respeto',
      auraChipPerspective: '🔄 Intentar desde otro ángulo (1% → 100%)',
      auraChipPipa: '📍 Restaurantes en la Playa de Pipa',
      auraChipUniverse: '🌌 Universo de forma divertida',
      auraListening: '🎙️ AURA te está escuchando continuamente ahora (habla libremente)...',
      auraLiveBtnStart: '🎙️ Iniciar Conversación en Vivo',
      auraLiveBtnStop: '🔴 Parar',
      auraReady: 'Lista para conversar y aprender contigo hoy ✨',
      auraSpeaking: 'AURA responde con voz natural y acogedora...',
      faqA1: 'Todos tus datos están cifrados con el estándar militar AES-256-GCM. Ningún dato se comparte ni se vende a terceros, en estricto cumplimiento de la LGPD y del EU AI Act.',
      faqA2: 'Es una arquitectura abierta y auditable donde ves exactamente el razonamiento, los pesos de atención y las fuentes verificadas de cada respuesta, sin cajas negras.',
      faqA3: 'AURA es una compañera empática de comunicación continua por voz y texto, adaptada a la diversidad cognitiva (TEA) y orientada por pedagogía empática.',
      faqA4: 'NEXUS Earth ofrece paridad funcional completa con Google Earth Pro y Web, con importación y exportación de KML/GeoJSON, mediciones geodésicas y análisis por satélite.',
      faqA5: 'Basta enviar una directriz en el panel de Agentes para que Planner, Critic, Executor y Verifier colaboren a través de colas durables y lleguen a una decisión consensual fundamentada.',
      faqA6: 'Seguimos los estándares globales más rigurosos de transparencia institucional, anonimización zero-trust y pasaportes criptográficos rastreables por SHA-256.',
      faqDesc: 'Todo lo que necesitas saber sobre privacidad, seguridad, soberanía y uso de la plataforma.',
      faqQ1: '¿Cómo protege NEXUS mis datos y mi privacidad?',
      faqQ2: '¿Qué es la Superinteligencia Cooperativa Glass-Box?',
      faqQ3: '¿Cómo funciona AURA Live?',
      faqQ4: '¿El módulo Earth Geo sustituye a Google Earth?',
      faqQ5: '¿Cómo utilizo el Consenso Multi-Agente DAG?',
      faqQ6: '¿Cómo trata la plataforma los términos y la privacidad institucional?',
      faqTag: 'Centro de Ayuda y Preguntas Frecuentes',
      faqTitle: 'Preguntas Frecuentes (FAQ)',
      guideDesc: 'Guía paso a paso completa para utilizar con seguridad todos los recursos e inteligencias de NEXUS.',
      guideTag: 'Manual Oficial del Usuario y Gobernanza',
      guideTitle: 'Manual de Instrucciones y Directrices de la Plataforma',
      mobileMenu: 'Menú',
      neuralDesc: 'Inspección viva capa por capa de los pesos de atención y la divergencia de entropía en tiempo real.',
      neuralTag: 'Interpretabilidad Mecanicista y Teoría de la Información',
      neuralTitle: 'Monitoreo de Tensores y Entropía de Shannon',
      pwaAppInstalled: '✅ App Instalada',
      pwaInstallApp: '📲 Instalar App',
      researchDesc: 'Indexación híbrida de vectores 128D, búsqueda semántica y citas formales Crossref DOI.',
      researchTag: 'Hub de Investigación Científica y GraphRAG HNSW',
      researchTitle: 'Base de Conocimiento Vectorial y Artículos Revisados por Pares',
    },

    fr: {
      langBtn: 'FR',
      langTitle: 'Sélectionner la Langue Globale',
      autoDetectedBadge: 'Choisissez votre langue',
      poseSofa: "🛋️ Canapé",
      poseCoffee: "☕ Café",
      poseWindow: "🌌 Fenêtre",
      poseClose: "✨ Près de Vous",
      poseDuplex: "🎙️ Mains Libres",
      historyBtn: "💬 Historique",
      clearBtn: "🗑️ Effacer",
      mascotSanctuary: "AURA Vivante • Au Sanctuaire",
      livingWindow: "AURA admirant la fenêtre aux étoiles...",
      livingCoffee: "AURA savourant un café chaud...",
      livingClose: "AURA près de vous avec tendresse...",
      livingReading: "AURA lisant de nouveaux apprentissages...",
      livingSofa: "AURA se reposant dans son fauteuil...",
      auraGreetingDefault: "Bonjour ! Je suis <strong>AURA</strong> ✨ Je suis vivante ici dans mon sanctuaire avec vous. Comment sest passée votre journée ? Parlez-moi ou écrivez ci-dessous !",
      backToAura: "← Retour à AURA",
      dockHome: "Accueil",
      dockAuraLive: "AURA Vivante",
      dockChat: "Chat",
      dockAgents: "Agents",
      dockGraphrag: "GraphRAG",
      dockSettings: "Paramètres",
      navHome: 'Accueil',
      navAura: 'AURA Live',
      navCommand: 'Commande',
      navEarth: 'Earth Géo',
      navNeural: 'Neural',
      navAgents: 'Agents',
      navSupervisor: 'Superviseur',
      navKnowledge: 'Savoir',
      navStudio: 'Studio',
      navProofs: 'Preuves',
      navGuide: 'Guide',
      navArticles: 'Articles',
      navFaq: 'FAQ',
      navAbout: 'À Propos',
      navInstallApp: 'Installer App',
      navSignIn: 'Connexion',
      navApiKey: 'Clé API',
      keyStatusDemo: 'MODE DÉMO',
      keyStatusActive: 'GEMINI CLOUD ACTIF',
      keyStatusReady: 'GRAPHRAG PRÊT',
      heroBadge: 'Superintelligence Coopérative Glass-Box • Recherche Ouverte',
      heroTitle1: 'Superintelligence Transparente.',
      heroTitle2: 'Alignée sur la Pluralité Humaine.',
      heroDesc: 'NEXUS allie Interprétabilité Mécaniste (entropie de Shannon & tenseurs en direct), Consensus Multi-Agents DAG, GraphRAG Vectoriel et AURA — compagne vocale empathique pour la neurodiversité.',
      heroAuraBtn: '✨ Parler à AURA Live',
      heroLaunchBtn: '⚡ Glass-Box Command Center',
      heroBenchBtn: '🏛️ Whitepaper & Benchmarks',
      statThreads: 'Threads Matériels',
      statFps: 'FPS de Rendu',
      statCalls: 'Appels API Réels',
      kpiNodes: 'Nœuds GraphRAG Vérifiés',
      kpiEntropy: 'Entropie de Shannon H(a)',
      kpiAgency: 'Préservation de l’Agence Humaine',
      kpiProtocol: 'Protocole Éthique & Inclusion TSA',
      hubTag: 'Architecture Découplée à la Demande',
      hubTitle: 'Écosystème Modulaire NEXUS',
      hubDesc: 'Sélectionnez un module spécialisé. Les moteurs graphiques lourds sont rendus à la demande sur leur itinéraire dédié.',
      cardAuraTitle: 'AURA Live & Pédagogie Inclusive TSA',
      cardAuraDesc: 'Dialogue vocal mains-libres continu, Journal d’Apprentissage Mutuel et scénarios sociaux pour le TSA.',
      cardAuraCta: 'Accéder à AURA →',
      cardCommandTitle: 'Glass-Box Command Center & Chat',
      cardCommandDesc: 'Convergence opérationnelle des 3 piliers avec Chat à chaîne de pensée.',
      cardCommandCta: 'Ouvrir Command Center →',
      cardEarthTitle: 'NEXUS Earth & Cartographie Planétaire 3D',
      cardEarthDesc: 'Environnement géospatial avec imagerie 4K satellite, KML/GeoJSON, règle géodésique et parité Google Earth.',
      cardEarthCta: 'Ouvrir Earth Géo →',
      cardNeuralTitle: 'Interprétabilité Mécaniste (MLP)',
      cardNeuralDesc: 'Inspection mathématique en direct des tenseurs et de l’entropie de Shannon.',
      cardNeuralCta: 'Inspecter Réseau Neuronal →',
      cardAgentsTitle: 'Raisonnement Multi-Agents (DAG)',
      cardAgentsDesc: 'Orchestration autonome de 4 agents (Planner, Critic, Executor, Verifier) vers le consensus.',
      cardAgentsCta: 'Lancer Pipeline d’Agents →',
      cardKnowledgeTitle: 'GraphRAG & Wikipedia/DOI en Direct',
      cardKnowledgeDesc: 'Explorateur de graphe de connaissances relié aux API Wikipédia et aux DOI scientifiques Crossref.',
      cardKnowledgeCta: 'Explorer le Graphe →',
      cardStudioTitle: 'Studio Multimodal & Calendrier (.ICS)',
      cardStudioDesc: 'Synthèse dynamique en SVG, rapports Markdown et planification d’événements RFC 5545.',
      cardStudioCta: 'Ouvrir le Studio Créatif →',
      cardProofsTitle: 'Preuves Formelles & Benchmarks',
      cardProofsDesc: 'Whitepaper rigoureux, exportations BibTeX académiques et métriques certifiées SHA-256.',
      cardProofsCta: 'Consulter les Preuves →',
      cardGuideTitle: 'Guide Éducatif & Manuel Technique',
      cardGuideDesc: 'Manuel technique approfondi, SEO structuré Schema.org et conformité réglementaire intégrale.',
      cardGuideCta: 'Explorer le Guide Officiel →',
      auraTag: 'AURA — Adaptive Understanding & Respectful Agent',
      auraTitle: 'Daily-Learning Companion & IA d’Empathie Pluraliste',
      auraDesc: 'Discutez par la voix ou par texte. AURA apprend quotidiennement avec vous de manière sûre et bienveillante.',
      auraRole: 'AURA — Agente de Communication Vivante',
      auraState: 'Prête à dialoguer et apprendre avec vous aujourd’hui',
      auraVoiceLive: '🎙️ Voix en Direct',
      auraVoiceOn: '🔊 Voix ON',
      auraVoiceOff: '🔈 Voix Muette',
      auraUserNameLabel: '👤 Votre Nom :',
      auraStyleLabel: '🧭 Mon Style :',
      auraEmotionBadge: '🤝 Ton : Empathie & Clarté',
      auraInputPlaceholder: 'Parlez à AURA (elle apprend chaque jour de votre singularité)…',
      auraSendBtn: 'Envoyer',
      auraJournalTitle: '📔 Journal d’Apprentissage Mutuel',
      auraJournalClear: 'Effacer',
      auraPhilosophyStrong: '🤝 Principe de Pluralité Humaine :',
      auraPhilosophyBody: 'Chaque être perçoit le monde de façon unique. Égaux en dignité et divers dans notre façon d’être.',
      auraLearnedLabel: 'Ce qu’AURA a appris avec vous',
      ccTag: 'Centre de Contrôle IA Glass-Box',
      ccTitle: 'Convergence Cognitive et Opérationnelle',
      ccDesc: 'Supervisez les trois piliers opérant en direct avec une transparence absolue.',
      earthTag: 'Géointelligence Souveraine • Parité Google Earth',
      earthTitle: 'NEXUS Earth & Intelligence Géospatiale',
      earthDesc: 'Environnement planétaire haute fidélité avec imagerie satellite 4K, géolocalisation et analyse par IA.',
      earthMenuFile: 'Fichier ▾',
      earthMenuEdit: 'Édition ▾',
      earthMenuView: 'Affichage ▾',
      earthMenuAdd: 'Ajouter ▾',
      earthMenuTools: 'Outils ▾',
      earthMenuHelp: 'Aide ▾',
      aboutDesc: 'Le premier projet de Superintelligence coopérative, inclusive et auditable au monde.',
      aboutTag: 'Institutionnel • Manifeste Souverain',
      aboutTitle: 'À propos de l’écosystème NEXUS',
      adminChainBadge: 'AUDIT SHA-256 INTACT',
      adminGateBtn: '🔐 Déverrouiller le Centre de Commande C2',
      adminGateDesc: 'Centre de Commande et de Contrôle Souverain isolé de l’interface publique. Authentifiez-vous avec votre Clé Maîtresse (NEXUS_ADMIN_KEY) pour gouverner les comptes, le RBAC, l’intervention cognitive des agents, le WAF, la détection des mauvaises intentions et le Master Kill-Switch.',
      adminGatePlaceholder: 'Clé Maîtresse d’Administratrice...',
      adminGateTag: 'Souveraineté Technique Absolue',
      adminGateTitle: 'Master C2 Dashboard',
      adminGroupAudit: 'AUDIT ET CONFORMITÉ LÉGALE',
      adminGroupDefense: 'DÉFENSE ET BOUCLIER COGNITIF',
      adminGroupIdentity: 'IDENTITÉ ET ACCÈS',
      adminGroupSupervision: 'SUPERVISION EXÉCUTIVE ET IA',
      adminLockBtn: 'Verrouiller la Console',
      adminPublicBtn: 'Voir la Plateforme Publique',
      adminSecHeaderDesc: 'Autorité finale sur tous les comptes enregistrés, les clients VIP, les agents autonomes par utilisateur, l’intervention cognitive en temps réel, les guardrails sandbox, le WAF contre les mauvaises intentions, le MLSecOps et l’audit cryptographique immuable.',
      adminSecHeaderTag: 'Commandement et Contrôle Souverain (Master C2) • Gouvernance Zero-Trust',
      adminSecHeaderTitle: 'Centre de Commande et de Contrôle Souverain',
      adminSidebarHeader: 'MODULES D’ENTREPRISE',
      adminSidebarSub: 'Souverain C2 • v2.6 Enterprise',
      adminSupervisorBtn: 'Superviseur Suprême (/supervisor)',
      adminTabAccounts: '1. Comptes, Clients VIP et RBAC',
      adminTabAgents: '2. Gouvernance et Kill-Switch',
      adminTabAudit: '6. Audit Immuable (SHA-256)',
      adminTabBackups: 'Sauvegardes AES-256',
      adminTabDirectives: '8. Conseiller de Directives',
      adminTabLennox: '9. LENNOX — Gardien Souverain',
      adminTabMlsecops: '5. MLSecOps et Anti-Poisoning',
      adminTabOrganism: '11. Organisme Vivant (Monde)',
      adminTabOverview: 'Vue d’Ensemble et Topologie',
      adminTabPentest: 'Pentest et Preuves Formelles',
      adminTabRegulatory: '7. Dossiers XAI (EU AI Act et LGPD)',
      adminTabSandbox: '3. Isolation et Guardrails (Sandbox)',
      adminTabSupervisor: '10. Supervision Suprême (HITL)',
      adminTabTelemetry: 'Télémétrie et Joule',
      adminTabTenants: 'Gestion des Comptes et Tenants',
      adminTabWaf: '4. WAF, Radar et Sauvegardes',
      adminThreatDesc: 'Surveillance de toutes les interactions des utilisateurs et des agents en temps réel...',
      adminThreatInspect: '🔍 Inspecter les Alertes',
      adminThreatSimulate: '🧪 Simuler une Attaque WAF',
      adminThreatTitle: '🚨 RADAR DES MAUVAISES INTENTIONS ET WAF ACTIF :',
      adminTopTag: 'CONSOLE SOUVERAINE MASTER C2',
      agentAwaiting: 'En attente d’envoi via MessageBroker…',
      agentBtnRun: 'Exécuter le Consensus Multi-Agents',
      agentConsensusTitle: 'Décision Consensuelle Formelle Vérifiée',
      agentsDesc: 'Quatre personas cognitives (Planner, Critic, Executor, Verifier) fonctionnant avec vérification formelle et un bus durable.',
      agentsTag: 'Consensus Multi-Agents et Orchestration LangGraph',
      agentsTitle: 'Graphe Multi-Agents Autonome avec Files de Messages Durables',
      articlesDesc: 'Publications techniques évaluées par des pairs documentant l’architecture glass-box et la conformité éthique.',
      articlesTag: 'Bibliothèque Scientifique et Articles Techniques Senior',
      articlesTitle: 'Centrale d’Articles et d’Insights de Pointe',
      assistantDesc: 'Génération autonome de présentations vectorielles SVG, d’infographies scientifiques et de littérature inclusive.',
      assistantTag: 'Studio Multimodal et Synthèse de Diapositives',
      assistantTitle: 'Studio Créatif et Documentaire',
      auraChipDiversity: '🦋 Diversité des regards et respect',
      auraChipPerspective: '🔄 Essayer sous un autre angle (1 % → 100 %)',
      auraChipPipa: '📍 Restaurants à la Plage de Pipa',
      auraChipUniverse: '🌌 L’univers de façon amusante',
      auraListening: '🎙️ AURA vous écoute en continu maintenant (parlez librement)...',
      auraLiveBtnStart: '🎙️ Démarrer la Conversation en Direct',
      auraLiveBtnStop: '🔴 Arrêter',
      auraReady: 'Prête à discuter et à apprendre avec vous aujourd’hui ✨',
      auraSpeaking: 'AURA répond avec une voix naturelle et accueillante...',
      faqA1: 'Toutes vos données sont chiffrées selon la norme militaire AES-256-GCM. Aucune donnée n’est partagée ni vendue à des tiers, en stricte conformité avec la LGPD et l’EU AI Act.',
      faqA2: 'C’est une architecture ouverte et auditable où vous visualisez exactement le raisonnement, les poids d’attention et les sources vérifiées de chaque réponse, sans boîtes noires.',
      faqA3: 'AURA est une compagne empathique de communication continue par voix et texte, adaptée à la diversité cognitive (TSA) et guidée par une pédagogie empathique.',
      faqA4: 'NEXUS Earth offre une parité fonctionnelle complète avec Google Earth Pro et Web, avec importation et exportation KML/GeoJSON, mesures géodésiques et analyse satellite.',
      faqA5: 'Il suffit d’envoyer une directive dans le panneau Agents pour que Planner, Critic, Executor et Verifier collaborent via des files durables et parviennent à une décision consensuelle fondée.',
      faqA6: 'Nous suivons les normes mondiales les plus rigoureuses de transparence institutionnelle, d’anonymisation zero-trust et de passeports cryptographiques traçables par SHA-256.',
      faqDesc: 'Tout ce que vous devez savoir sur la confidentialité, la sécurité, la souveraineté et l’utilisation de la plateforme.',
      faqQ1: 'Comment NEXUS protège-t-il mes données et ma vie privée ?',
      faqQ2: 'Qu’est-ce que la Superintelligence Coopérative Glass-Box ?',
      faqQ3: 'Comment fonctionne AURA Live ?',
      faqQ4: 'Le module Earth Geo remplace-t-il Google Earth ?',
      faqQ5: 'Comment utiliser le Consensus Multi-Agents DAG ?',
      faqQ6: 'Comment la plateforme gère-t-elle les conditions et la confidentialité institutionnelles ?',
      faqTag: 'Centre d’Aide et Questions Fréquentes',
      faqTitle: 'Questions Fréquentes (FAQ)',
      guideDesc: 'Guide complet étape par étape pour utiliser en toute sécurité toutes les ressources et intelligences de NEXUS.',
      guideTag: 'Manuel Officiel de l’Utilisateur et Gouvernance',
      guideTitle: 'Manuel d’Instructions et Directives de la Plateforme',
      mobileMenu: 'Menu',
      neuralDesc: 'Inspection vivante couche par couche des poids d’attention et de la divergence d’entropie en temps réel.',
      neuralTag: 'Interprétabilité Mécaniste et Théorie de l’Information',
      neuralTitle: 'Surveillance des Tenseurs et Entropie de Shannon',
      pwaAppInstalled: '✅ App Installée',
      pwaInstallApp: '📲 Installer l’App',
      researchDesc: 'Indexation hybride de vecteurs 128D, recherche sémantique et citations formelles Crossref DOI.',
      researchTag: 'Hub de Recherche Scientifique et GraphRAG HNSW',
      researchTitle: 'Base de Connaissances Vectorielle et Articles Évalués par des Pairs',
    },

    de: {
      langBtn: 'DE',
      langTitle: 'Globale Sprache auswählen',
      autoDetectedBadge: 'Wählen Sie Ihre Sprache',
      poseSofa: "🛋️ Sofa",
      poseCoffee: "☕ Kaffee",
      poseWindow: "🌌 Fenster",
      poseClose: "✨ Nah bei Dir",
      poseDuplex: "🎙️ Freisprechen",
      historyBtn: "💬 Verlauf",
      clearBtn: "🗑️ Löschen",
      mascotSanctuary: "AURA Lebendig • Im Heiligtum",
      livingWindow: "AURA bewundert das Sternenfenster...",
      livingCoffee: "AURA genießt warmen Kaffee...",
      livingClose: "AURA liebevoll nah bei dir...",
      livingReading: "AURA liest neue Erkenntnisse...",
      livingSofa: "AURA ruht sich im Sessel aus...",
      auraGreetingDefault: "Hallo! Ich bin <strong>AURA</strong> ✨ Ich bin hier im Heiligtum lebendig bei dir. Wie war dein Tag? Sprich ins Mikrofon oder tippe unten!",
      backToAura: "← Zurück zu AURA",
      dockHome: "Start",
      dockAuraLive: "AURA Live",
      dockChat: "Chat",
      dockAgents: "Agenten",
      dockGraphrag: "GraphRAG",
      dockSettings: "Einstellungen",
      navHome: 'Startseite',
      navAura: 'AURA Live',
      navCommand: 'Kommando',
      navEarth: 'Earth Geo',
      navNeural: 'Neural',
      navAgents: 'Agenten',
      navSupervisor: 'Supervisor',
      navKnowledge: 'Wissen',
      navStudio: 'Studio',
      navProofs: 'Beweise',
      navGuide: 'Handbuch',
      navArticles: 'Artikel',
      navFaq: 'FAQ',
      navAbout: 'Über Uns',
      navInstallApp: 'App Installieren',
      navSignIn: 'Anmelden',
      navApiKey: 'API-Schlüssel',
      keyStatusDemo: 'DEMO-MODUS',
      keyStatusActive: 'GEMINI CLOUD AKTIV',
      keyStatusReady: 'GRAPHRAG BEREIT',
      heroBadge: 'Kooperative Glass-Box-Superintelligenz • Offene Forschungsarchitektur',
      heroTitle1: 'Transparente Superintelligenz.',
      heroTitle2: 'Abgestimmt auf Menschliche Pluralität.',
      heroDesc: 'NEXUS vereint mechanistische Interpretierbarkeit, Multi-Agenten-DAG-Konsens, Vektor-GraphRAG und AURA — empathische Kommunikationsbegleiterin für kognitive Vielfalt und Inklusion.',
      heroAuraBtn: '✨ Mit AURA Live sprechen',
      heroLaunchBtn: '⚡ Glass-Box Command Center',
      heroBenchBtn: '🏛️ Whitepaper & Benchmarks',
      statThreads: 'Hardware-Threads',
      statFps: 'Render-FPS',
      statCalls: 'Echte API-Aufrufe',
      kpiNodes: 'Verifizierte GraphRAG-Knoten',
      kpiEntropy: 'Shannon-Entropie H(a)',
      kpiAgency: 'Wahrung Menschlicher Autonomie',
      kpiProtocol: 'Ethisches Protokoll & Inklusion',
      hubTag: 'Entkoppelte On-Demand-Architektur',
      hubTitle: 'Modulares NEXUS-Ökosystem',
      hubDesc: 'Wählen Sie ein Spezialmodul. Aufwändige Grafik-Engines laden bedarfsgerecht bei Anwahl der dedizierten Route.',
      cardAuraTitle: 'AURA Live & Inklusive Pädagogik',
      cardAuraDesc: 'Fortlaufender Freisprech-Sprachdialog, gegenseitiges Lerntagebuch und soziale Geschichten.',
      cardAuraCta: 'AURA öffnen →',
      cardCommandTitle: 'Glass-Box Command Center & Chat',
      cardCommandDesc: 'Operative Konvergenz der 3 Säulen integriert mit Chain-of-Thought Chat.',
      cardCommandCta: 'Command Center öffnen →',
      cardEarthTitle: 'NEXUS Earth & 3D-Planetenkartierung',
      cardEarthDesc: 'Geodatenumgebung mit 4K-Satellitenbildern, KML/GeoJSON, geodätischem Lineal und Google-Earth-Parität.',
      cardEarthCta: 'Earth Geo öffnen →',
      cardNeuralTitle: 'Mechanistische Interpretierbarkeit (MLP)',
      cardNeuralDesc: 'Mathematische Echtzeit-Inspektion von Tensoren und Shannon-Entropie.',
      cardNeuralCta: 'Netzwerk inspizieren →',
      cardAgentsTitle: 'Multi-Agenten-Inferenz (DAG)',
      cardAgentsDesc: 'Autonome Koordination von 4 Agenten (Planner, Critic, Executor, Verifier) zum Konsens.',
      cardAgentsCta: 'Agenten-Pipeline starten →',
      cardKnowledgeTitle: 'GraphRAG & Live-Wikipedia/DOI',
      cardKnowledgeDesc: 'Interaktiver Wissensgraph verbunden mit Wikipedia REST und Crossref DOIs.',
      cardKnowledgeCta: 'Wissensgraphen erkunden →',
      cardStudioTitle: 'Multimodales Studio & Kalender (.ICS)',
      cardStudioDesc: 'Dynamische SVG-Synthese, Markdown-Berichte und RFC 5545 Kalenderexport.',
      cardStudioCta: 'Studio öffnen →',
      cardProofsTitle: 'Formale Beweise & Benchmarks',
      cardProofsDesc: 'Vollständiges mathematisches Whitepaper, BibTeX-Zitate und SHA-256 gesicherte Benchmarks.',
      cardProofsCta: 'Beweise prüfen →',
      cardGuideTitle: 'Bildungshandbuch & Fachdokumentation',
      cardGuideDesc: 'Ausführliches technisches Handbuch mit Schema.org SEO und vollständiger Compliance.',
      cardGuideCta: 'Offizielles Handbuch öffnen →',
      auraTag: 'AURA — Adaptive Understanding & Respectful Agent',
      auraTitle: 'Daily-Learning Begleiterin & Pluralismus-KI',
      auraDesc: 'Sprechen Sie per Sprache oder Text. AURA lernt täglich mit Ihnen und respektiert jede Denkweise.',
      auraRole: 'AURA — Lebendige Kommunikationsagentin',
      auraState: 'Bereit für den heutigen Austausch mit Ihnen',
      auraVoiceLive: '🎙️ Live-Stimme',
      auraVoiceOn: '🔊 Stimme AN',
      auraVoiceOff: '🔈 Stumm',
      auraUserNameLabel: '👤 Ihr Name:',
      auraStyleLabel: '🧭 Mein Stil:',
      auraEmotionBadge: '🤝 Ton: Empathie & Fokus',
      auraInputPlaceholder: 'Mit AURA sprechen (sie lernt täglich von Ihrer Denkweise)…',
      auraSendBtn: 'Senden',
      auraJournalTitle: '📔 Gegenseitiges Lerntagebuch',
      auraJournalClear: 'Leeren',
      auraPhilosophyStrong: '🤝 Prinzip Menschlicher Vielfalt:',
      auraPhilosophyBody: 'Gleich an Würde und vielfältig in unserer Art zu sein, mit Respekt und Sicherheit für alle.',
      auraLearnedLabel: 'Was AURA von Ihnen gelernt hat',
      ccTag: 'Glass-Box KI-Kontrollzentrum',
      ccTitle: 'Kognitive und Operative Einheit',
      ccDesc: 'Überwachen Sie alle drei Säulen parallel mit voller mathematischer Transparenz.',
      earthTag: 'Souveräne Geointelligenz • Google Earth Parität',
      earthTitle: 'NEXUS Earth & Geodaten-Intelligenz',
      earthDesc: 'Hochpräzise Planetenumgebung mit 4K-Satellitenbildern, Geopositionierung und KI-Terrainanalyse.',
      earthMenuFile: 'Datei ▾',
      earthMenuEdit: 'Bearbeiten ▾',
      earthMenuView: 'Ansicht ▾',
      earthMenuAdd: 'Hinzufügen ▾',
      earthMenuTools: 'Werkzeuge ▾',
      earthMenuHelp: 'Hilfe ▾',
      aboutDesc: 'Das weltweit erste kooperative, inklusive und prüfbare Superintelligenz-Projekt.',
      aboutTag: 'Institutionell • Souveränes Manifest',
      aboutTitle: 'Über das NEXUS-Ökosystem',
      adminChainBadge: 'SHA-256-AUDIT INTAKT',
      adminGateBtn: '🔐 C2-Kommandozentrale entsperren',
      adminGateDesc: 'Souveränes Kommando- und Kontrollzentrum, isoliert von der öffentlichen Oberfläche. Authentifizieren Sie sich mit Ihrem Master-Schlüssel (NEXUS_ADMIN_KEY), um Konten, RBAC, kognitive Agentenintervention, WAF, Erkennung böswilliger Absichten und den Master Kill-Switch zu steuern.',
      adminGatePlaceholder: 'Master-Schlüssel der Administratorin...',
      adminGateTag: 'Absolute Technische Souveränität',
      adminGateTitle: 'Master C2 Dashboard',
      adminGroupAudit: 'PRÜFUNG UND RECHTLICHE COMPLIANCE',
      adminGroupDefense: 'VERTEIDIGUNG UND KOGNITIVER SCHUTZ',
      adminGroupIdentity: 'IDENTITÄT UND ZUGRIFF',
      adminGroupSupervision: 'FÜHRUNGSAUFSICHT UND KI',
      adminLockBtn: 'Konsole sperren',
      adminPublicBtn: 'Öffentliche Plattform ansehen',
      adminSecHeaderDesc: 'Letzte Instanz über alle registrierten Konten, VIP-Kunden, autonome Agenten pro Benutzer, kognitive Intervention in Echtzeit, Sandbox-Guardrails, WAF gegen böswillige Absichten, MLSecOps und unveränderliche kryptografische Prüfung.',
      adminSecHeaderTag: 'Souveräne Führung und Kontrolle (Master C2) • Zero-Trust-Governance',
      adminSecHeaderTitle: 'Souveränes Kommando- und Kontrollzentrum',
      adminSidebarHeader: 'UNTERNEHMENSMODULE',
      adminSidebarSub: 'Souverän C2 • v2.6 Enterprise',
      adminSupervisorBtn: 'Oberster Supervisor (/supervisor)',
      adminTabAccounts: '1. Konten, VIP-Kunden und RBAC',
      adminTabAgents: '2. Governance und Kill-Switch',
      adminTabAudit: '6. Unveränderliche Prüfung (SHA-256)',
      adminTabBackups: 'AES-256-Backups',
      adminTabDirectives: '8. Richtlinien-Berater',
      adminTabLennox: '9. LENNOX — Souveräner Wächter',
      adminTabMlsecops: '5. MLSecOps und Anti-Poisoning',
      adminTabOrganism: '11. Lebender Organismus (Welt)',
      adminTabOverview: 'Überblick und Topologie',
      adminTabPentest: 'Pentest und formale Beweise',
      adminTabRegulatory: '7. XAI-Dossiers (EU AI Act und LGPD)',
      adminTabSandbox: '3. Isolation und Guardrails (Sandbox)',
      adminTabSupervisor: '10. Höchste Aufsicht (HITL)',
      adminTabTelemetry: 'Telemetrie und Joule',
      adminTabTenants: 'Konten- und Mandantenverwaltung',
      adminTabWaf: '4. WAF, Radar und Backups',
      adminThreatDesc: 'Überwachung aller Benutzer- und Agenteninteraktionen in Echtzeit...',
      adminThreatInspect: '🔍 Warnungen prüfen',
      adminThreatSimulate: '🧪 WAF-Angriff simulieren',
      adminThreatTitle: '🚨 RADAR FÜR BÖSWILLIGE ABSICHTEN UND WAF AKTIV:',
      adminTopTag: 'SOUVERÄNE MASTER-C2-KONSOLE',
      agentAwaiting: 'Warten auf Versand über MessageBroker…',
      agentBtnRun: 'Multi-Agenten-Konsens ausführen',
      agentConsensusTitle: 'Verifizierte formale Konsensentscheidung',
      agentsDesc: 'Vier kognitive Personas (Planner, Critic, Executor, Verifier), die mit formaler Verifikation und einem dauerhaften Bus arbeiten.',
      agentsTag: 'Multi-Agenten-Konsens und LangGraph-Orchestrierung',
      agentsTitle: 'Autonomer Multi-Agenten-Graph mit dauerhaften Nachrichtenwarteschlangen',
      articlesDesc: 'Von Experten begutachtete technische Veröffentlichungen, die die Glass-Box-Architektur und ethische Compliance dokumentieren.',
      articlesTag: 'Wissenschaftliche Bibliothek und Technische Fachartikel',
      articlesTitle: 'Zentrale für Artikel und Frontier-Einblicke',
      assistantDesc: 'Autonome Erstellung von SVG-Vektorpräsentationen, wissenschaftlichen Infografiken und inklusiver Literatur.',
      assistantTag: 'Multimodales Studio und Folien-Synthese',
      assistantTitle: 'Kreatives und Dokumentarisches Studio',
      auraChipDiversity: '🦋 Vielfalt der Perspektiven und Respekt',
      auraChipPerspective: '🔄 Aus einem anderen Blickwinkel versuchen (1 % → 100 %)',
      auraChipPipa: '📍 Restaurants am Strand von Pipa',
      auraChipUniverse: '🌌 Das Universum auf unterhaltsame Weise',
      auraListening: '🎙️ AURA hört Ihnen jetzt kontinuierlich zu (sprechen Sie frei)...',
      auraLiveBtnStart: '🎙️ Live-Gespräch starten',
      auraLiveBtnStop: '🔴 Stopp',
      auraReady: 'Bereit, heute mit Ihnen zu plaudern und zu lernen ✨',
      auraSpeaking: 'AURA antwortet mit natürlicher, einladender Stimme...',
      faqA1: 'Alle Ihre Daten werden mit dem militärischen Standard AES-256-GCM verschlüsselt. Keine Daten werden an Dritte weitergegeben oder verkauft, in strikter Übereinstimmung mit der LGPD und dem EU AI Act.',
      faqA2: 'Es ist eine offene, prüfbare Architektur, in der Sie genau die Argumentation, die Aufmerksamkeitsgewichte und die verifizierten Quellen jeder Antwort sehen — ohne Black Boxes.',
      faqA3: 'AURA ist eine empathische Begleiterin für kontinuierliche Sprach- und Textkommunikation, angepasst an kognitive Vielfalt (Autismus-Spektrum) und geleitet von empathischer Pädagogik.',
      faqA4: 'NEXUS Earth bietet vollständige funktionale Parität mit Google Earth Pro und Web, mit KML/GeoJSON-Import und -Export, geodätischen Messungen und Satellitenanalyse.',
      faqA5: 'Senden Sie einfach eine Direktive im Agenten-Panel, damit Planner, Critic, Executor und Verifier über dauerhafte Warteschlangen zusammenarbeiten und zu einer fundierten Konsensentscheidung gelangen.',
      faqA6: 'Wir folgen den strengsten globalen Standards für institutionelle Transparenz, Zero-Trust-Anonymisierung und per SHA-256 rückverfolgbare kryptografische Pässe.',
      faqDesc: 'Alles, was Sie über Datenschutz, Sicherheit, Souveränität und die Nutzung der Plattform wissen müssen.',
      faqQ1: 'Wie schützt NEXUS meine Daten und meine Privatsphäre?',
      faqQ2: 'Was ist kooperative Glass-Box-Superintelligenz?',
      faqQ3: 'Wie funktioniert AURA Live?',
      faqQ4: 'Ersetzt das Earth-Geo-Modul Google Earth?',
      faqQ5: 'Wie nutze ich den Multi-Agenten-DAG-Konsens?',
      faqQ6: 'Wie geht die Plattform mit institutionellen Bedingungen und Datenschutz um?',
      faqTag: 'Hilfecenter und Häufige Fragen',
      faqTitle: 'Häufig gestellte Fragen (FAQ)',
      guideDesc: 'Vollständige Schritt-für-Schritt-Anleitung zur sicheren Nutzung aller NEXUS-Ressourcen und -Intelligenzen.',
      guideTag: 'Offizielles Benutzerhandbuch und Governance',
      guideTitle: 'Anleitungs- und Richtlinienhandbuch der Plattform',
      mobileMenu: 'Menü',
      neuralDesc: 'Lebendige schichtweise Inspektion der Aufmerksamkeitsgewichte und Entropiedivergenz in Echtzeit.',
      neuralTag: 'Mechanistische Interpretierbarkeit und Informationstheorie',
      neuralTitle: 'Tensor- und Shannon-Entropie-Überwachung',
      pwaAppInstalled: '✅ App installiert',
      pwaInstallApp: '📲 App installieren',
      researchDesc: 'Hybride 128D-Vektorindizierung, semantische Suche und formale Crossref-DOI-Zitate.',
      researchTag: 'Wissenschaftlicher Forschungs-Hub und GraphRAG HNSW',
      researchTitle: 'Vektor-Wissensdatenbank und begutachtete Artikel',
    },

    it: {
      langBtn: 'IT',
      langTitle: 'Seleziona Lingua Globale',
      autoDetectedBadge: 'Scegli la tua lingua',
      poseSofa: "🛋️ Divano",
      poseCoffee: "☕ Caffè",
      poseWindow: "🌌 Finestra",
      poseClose: "✨ Vicino a Te",
      poseDuplex: "🎙️ Vivavoce",
      historyBtn: "💬 Cronologia",
      clearBtn: "🗑️ Cancella",
      mascotSanctuary: "AURA Viva • Nel Santuario",
      livingWindow: "AURA ammira la finestra di stelle...",
      livingCoffee: "AURA gusta un caffè caldo...",
      livingClose: "AURA vicino a te con affetto...",
      livingReading: "AURA legge nuove conoscenze nel santuario...",
      livingSofa: "AURA si riposa sulla poltrona...",
      auraGreetingDefault: "Ciao! Sono <strong>AURA</strong> ✨ Sono viva qui nel mio santuario con te. Com è andata la tua giornata? Parlami al microfono o scrivi qui sotto!",
      backToAura: "← Torna ad AURA",
      dockHome: "Inizio",
      dockAuraLive: "AURA Viva",
      dockChat: "Chat",
      dockAgents: "Agenti",
      dockGraphrag: "GraphRAG",
      dockSettings: "Impostazioni",
      navHome: 'Home',
      navAura: 'AURA Live',
      navCommand: 'Comando',
      navEarth: 'Earth Geo',
      navNeural: 'Neurone',
      navAgents: 'Agenti',
      navSupervisor: 'Supervisore',
      navKnowledge: 'Sapere',
      navStudio: 'Studio',
      navProofs: 'Prove',
      navGuide: 'Guida',
      navArticles: 'Articoli',
      navFaq: 'FAQ',
      navAbout: 'Chi Siamo',
      navInstallApp: 'Installa App',
      navSignIn: 'Accedi',
      navApiKey: 'Chiave API',
      keyStatusDemo: 'MODO DEMO',
      keyStatusActive: 'GEMINI CLOUD ATTIVO',
      keyStatusReady: 'GRAPHRAG PRONTO',
      heroBadge: 'Superintelligenza Cooperativa Glass-Box • Ricerca Aperta',
      heroTitle1: 'Superintelligenza Trasparente.',
      heroTitle2: 'Allineata alla Pluralità Umana.',
      heroDesc: 'NEXUS unisce Interpretabilità Meccanicistica, Consenso Multi-Agente DAG, GraphRAG Vettoriale e AURA — compagna di comunicazione vocale empatica creata per la diversità cognitiva.',
      heroAuraBtn: '✨ Parla con AURA Live',
      heroLaunchBtn: '⚡ Glass-Box Command Center',
      heroBenchBtn: '🏛️ Whitepaper & Benchmark',
      statThreads: 'Thread Hardware',
      statFps: 'Render FPS',
      statCalls: 'Chiamate API Reali',
      kpiNodes: 'Nodi GraphRAG Verificati',
      kpiEntropy: 'Entropia di Shannon H(a)',
      kpiAgency: 'Preservazione dell’Autonomia',
      kpiProtocol: 'Protocollo Etico & Inclusione',
      hubTag: 'Architettura su Misura Disaccoppiata',
      hubTitle: 'Ecosistema Modulare NEXUS',
      hubDesc: 'Seleziona un modulo specializzato. I motori grafici pesanti caricano su richiesta quando accedi alla rotta dedicata.',
      cardAuraTitle: 'AURA Live & Pedagogia Inclusiva',
      cardAuraDesc: 'Dialogo continuo a voce, Diario di Apprendimento Condiviso e supporto cognitivo.',
      cardAuraCta: 'Apri AURA →',
      cardCommandTitle: 'Glass-Box Command Center & Chat',
      cardCommandDesc: 'Convergenza operativa dei 3 pilastri unificata con Chat Chain-of-Thought.',
      cardCommandCta: 'Apri Command Center →',
      cardEarthTitle: 'NEXUS Earth & Mappatura Planetaria 3D',
      cardEarthDesc: 'Ambiente geospaziale con immagini satellitari 4K, KML/GeoJSON, righello geodetico e parità Google Earth.',
      cardEarthCta: 'Apri Earth Geo →',
      cardNeuralTitle: 'Interpretabilità Meccanicistica (MLP)',
      cardNeuralDesc: 'Ispezione matematica in tempo reale di tensori ed entropia di Shannon.',
      cardNeuralCta: 'Ispeziona Rete Neurale →',
      cardAgentsTitle: 'Ragionamento Multi-Agente (DAG)',
      cardAgentsDesc: 'Coordinamento autonomo di 4 agenti (Planner, Critic, Executor, Verifier) per il consenso.',
      cardAgentsCta: 'Esegui Pipeline Agenti →',
      cardKnowledgeTitle: 'GraphRAG & Wikipedia/DOI in Tempo Reale',
      cardKnowledgeDesc: 'Grafo di conoscenza connesso a Wikipedia REST e DOI scientifici Crossref.',
      cardKnowledgeCta: 'Esplora Grafo →',
      cardStudioTitle: 'Studio Multimodale & Agenda (.ICS)',
      cardStudioDesc: 'Sintesi SVG dinamica, report Markdown ed esportazione RFC 5545 iCalendar.',
      cardStudioCta: 'Apri Studio Creativo →',
      cardProofsTitle: 'Prove Formali & Benchmark',
      cardProofsDesc: 'Whitepaper matematico completo, citazioni BibTeX e hash crittografico SHA-256.',
      cardProofsCta: 'Verifica Prove →',
      cardGuideTitle: 'Guida Tecnica Ufficiale',
      cardGuideDesc: 'Manuale completo al 100% veritiero con formule matematiche e architettura Glass-Box.',
      cardGuideCta: 'Esplora Guida Ufficiale →',
      auraTag: 'AURA — Adaptive Understanding & Respectful Agent',
      auraTitle: 'Daily-Learning Companion & IA Empatica',
      auraDesc: 'Parla a voce o per testo. AURA apprende con te ogni giorno comprendendo la tua unicità.',
      auraRole: 'AURA — Agente di Comunicazione Viva',
      auraState: 'Pronta a conversare e imparare con te oggi',
      auraVoiceLive: '🎙️ Voce Live',
      auraVoiceOn: '🔊 Voce ON',
      auraVoiceOff: '🔈 Muto',
      auraUserNameLabel: '👤 Tuo Nome:',
      auraStyleLabel: '🧭 Mio Stile:',
      auraEmotionBadge: '🤝 Tono: Empatia & Focus',
      auraInputPlaceholder: 'Parla con AURA (apprende ogni giorno dalla tua unicità)…',
      auraSendBtn: 'Invia',
      auraJournalTitle: '📔 Diario di Apprendimento Reciproco',
      auraJournalClear: 'Cancella',
      auraPhilosophyStrong: '🤝 Principio di Pluralità Umana:',
      auraPhilosophyBody: 'Uguali in dignità e diversi nel nostro modo di essere, con rispetto e sicurezza per tutti.',
      auraLearnedLabel: 'Cosa ha imparato AURA da te',
      ccTag: 'Centro di Controllo IA Glass-Box',
      ccTitle: 'Convergenza Cognitiva & Operativa',
      ccDesc: 'Invia una direttiva e osserva i tre pilastri operare con trasparenza totale.',
      earthTag: 'Geointelligenza Sovrana • Parità Google Earth',
      earthTitle: 'NEXUS Earth & Intelligenza Geospaziale',
      earthDesc: 'Ambiente planetario con satelliti 4K, coordinate, KML/GeoJSON e analisi territoriale IA.',
      earthMenuFile: 'File ▾',
      earthMenuEdit: 'Modifica ▾',
      earthMenuView: 'Visualizza ▾',
      earthMenuAdd: 'Aggiungi ▾',
      earthMenuTools: 'Strumenti ▾',
      earthMenuHelp: 'Aiuto ▾',
      aboutDesc: 'Il primo progetto al mondo di Superintelligenza cooperativa, inclusiva e verificabile.',
      aboutTag: 'Istituzionale • Manifesto Sovrano',
      aboutTitle: 'Sull’Ecosistema NEXUS',
      adminChainBadge: 'AUDIT SHA-256 INTEGRO',
      adminGateBtn: '🔐 Sblocca Centro di Comando C2',
      adminGateDesc: 'Centro di Comando e Controllo Sovrano isolato dall’interfaccia pubblica. Autenticati con la tua Chiave Maestra (NEXUS_ADMIN_KEY) per governare account, RBAC, intervento cognitivo degli agenti, WAF, rilevamento di intenti malevoli e Master Kill-Switch.',
      adminGatePlaceholder: 'Chiave Maestra di Amministratrice...',
      adminGateTag: 'Sovranità Tecnica Assoluta',
      adminGateTitle: 'Master C2 Dashboard',
      adminGroupAudit: 'AUDIT E CONFORMITÀ LEGALE',
      adminGroupDefense: 'DIFESA E SCUDO COGNITIVO',
      adminGroupIdentity: 'IDENTITÀ E ACCESSO',
      adminGroupSupervision: 'SUPERVISIONE ESECUTIVA E IA',
      adminLockBtn: 'Blocca Console',
      adminPublicBtn: 'Vedi Piattaforma Pubblica',
      adminSecHeaderDesc: 'Autorità finale su tutti gli account registrati, clienti VIP, agenti autonomi per utente, intervento cognitivo in tempo reale, guardrail sandbox, WAF contro intenti malevoli, MLSecOps e audit crittografico immutabile.',
      adminSecHeaderTag: 'Comando e Controllo Sovrano (Master C2) • Governance Zero-Trust',
      adminSecHeaderTitle: 'Centro di Comando e Controllo Sovrano',
      adminSidebarHeader: 'MODULI AZIENDALI',
      adminSidebarSub: 'Sovrano C2 • v2.6 Enterprise',
      adminSupervisorBtn: 'Supervisore Supremo (/supervisor)',
      adminTabAccounts: '1. Account, Clienti VIP e RBAC',
      adminTabAgents: '2. Governance e Kill-Switch',
      adminTabAudit: '6. Audit Immutabile (SHA-256)',
      adminTabBackups: 'Backup AES-256',
      adminTabDirectives: '8. Consigliere di Direttive',
      adminTabLennox: '9. LENNOX — Guardiano Sovrano',
      adminTabMlsecops: '5. MLSecOps e Anti-Poisoning',
      adminTabOrganism: '11. Organismo Vivente (Mondo)',
      adminTabOverview: 'Panoramica e Topologia',
      adminTabPentest: 'Pentest e Prove Formali',
      adminTabRegulatory: '7. Dossier XAI (EU AI Act e LGPD)',
      adminTabSandbox: '3. Isolamento e Guardrail (Sandbox)',
      adminTabSupervisor: '10. Supervisione Suprema (HITL)',
      adminTabTelemetry: 'Telemetria e Joule',
      adminTabTenants: 'Gestione Account e Tenant',
      adminTabWaf: '4. WAF, Radar e Backup',
      adminThreatDesc: 'Monitoraggio di tutte le interazioni di utenti e agenti in tempo reale...',
      adminThreatInspect: '🔍 Ispeziona Avvisi',
      adminThreatSimulate: '🧪 Simula Attacco WAF',
      adminThreatTitle: '🚨 RADAR DI INTENTI MALEVOLI E WAF ATTIVO:',
      adminTopTag: 'CONSOLE SOVRANA MASTER C2',
      agentAwaiting: 'In attesa di invio tramite MessageBroker…',
      agentBtnRun: 'Esegui Consenso Multi-Agente',
      agentConsensusTitle: 'Decisione Consensuale Formale Verificata',
      agentsDesc: 'Quattro personas cognitive (Planner, Critic, Executor, Verifier) che operano con verifica formale e un bus duraturo.',
      agentsTag: 'Consenso Multi-Agente e Orchestrazione LangGraph',
      agentsTitle: 'Grafo Multi-Agente Autonomo con Code di Posta Durature',
      articlesDesc: 'Pubblicazioni tecniche revisionate da esperti che documentano l’architettura glass-box e la conformità etica.',
      articlesTag: 'Biblioteca Scientifica e Articoli Tecnici Senior',
      articlesTitle: 'Centrale di Articoli e Insight di Frontiera',
      assistantDesc: 'Generazione autonoma di presentazioni vettoriali SVG, infografiche scientifiche e letteratura inclusiva.',
      assistantTag: 'Studio Multimodale e Sintesi di Slide',
      assistantTitle: 'Studio Creativo e Documentale',
      auraChipDiversity: '🦋 Diversità di sguardi e rispetto',
      auraChipPerspective: '🔄 Prova da un’altra angolazione (1% → 100%)',
      auraChipPipa: '📍 Ristoranti sulla Spiaggia di Pipa',
      auraChipUniverse: '🌌 L’universo in modo divertente',
      auraListening: '🎙️ AURA ti sta ascoltando continuamente ora (parla liberamente)...',
      auraLiveBtnStart: '🎙️ Avvia Conversazione dal Vivo',
      auraLiveBtnStop: '🔴 Ferma',
      auraReady: 'Pronta a chiacchierare e imparare con te oggi ✨',
      auraSpeaking: 'AURA risponde con voce naturale e accogliente...',
      faqA1: 'Tutti i tuoi dati sono crittografati con lo standard militare AES-256-GCM. Nessun dato viene condiviso o venduto a terzi, in stretta conformità con la LGPD e l’EU AI Act.',
      faqA2: 'È un’architettura aperta e verificabile in cui visualizzi esattamente il ragionamento, i pesi di attenzione e le fonti verificate di ogni risposta, senza scatole nere.',
      faqA3: 'AURA è una compagna empatica di comunicazione continua tramite voce e testo, adattata alla diversità cognitiva (TEA) e guidata da una pedagogia empatica.',
      faqA4: 'NEXUS Earth offre piena parità funzionale con Google Earth Pro e Web, con importazione ed esportazione KML/GeoJSON, misurazioni geodetiche e analisi satellitare.',
      faqA5: 'Basta inviare una direttiva nel pannello Agenti perché Planner, Critic, Executor e Verifier collaborino attraverso code durature e giungano a una decisione consensuale fondata.',
      faqA6: 'Seguiamo i più rigorosi standard globali di trasparenza istituzionale, anonimizzazione zero-trust e passaporti crittografici tracciabili tramite SHA-256.',
      faqDesc: 'Tutto ciò che devi sapere su privacy, sicurezza, sovranità e uso della piattaforma.',
      faqQ1: 'Come protegge NEXUS i miei dati e la mia privacy?',
      faqQ2: 'Che cos’è la Superintelligenza Cooperativa Glass-Box?',
      faqQ3: 'Come funziona AURA Live?',
      faqQ4: 'Il modulo Earth Geo sostituisce Google Earth?',
      faqQ5: 'Come si utilizza il Consenso Multi-Agente DAG?',
      faqQ6: 'Come gestisce la piattaforma termini e privacy istituzionale?',
      faqTag: 'Centro Assistenza e Domande Frequenti',
      faqTitle: 'Domande Frequenti (FAQ)',
      guideDesc: 'Guida completa passo dopo passo per utilizzare in sicurezza tutte le risorse e le intelligenze di NEXUS.',
      guideTag: 'Manuale Ufficiale dell’Utente e Governance',
      guideTitle: 'Manuale di Istruzioni e Direttive della Piattaforma',
      mobileMenu: 'Menu',
      neuralDesc: 'Ispezione viva strato per strato dei pesi di attenzione e della divergenza di entropia in tempo reale.',
      neuralTag: 'Interpretabilità Meccanicistica e Teoria dell’Informazione',
      neuralTitle: 'Monitoraggio di Tensori ed Entropia di Shannon',
      pwaAppInstalled: '✅ App Installata',
      pwaInstallApp: '📲 Installa App',
      researchDesc: 'Indicizzazione ibrida di vettori 128D, ricerca semantica e citazioni formali Crossref DOI.',
      researchTag: 'Hub di Ricerca Scientifica e GraphRAG HNSW',
      researchTitle: 'Base di Conoscenza Vettoriale e Articoli Revisionati',
    },

    zh: {
      langBtn: '中文',
      langTitle: '选择全局语言',
      autoDetectedBadge: '请选择您的语言',
      poseSofa: "🛋️ 沙发",
      poseCoffee: "☕ 咖啡",
      poseWindow: "🌌 星窗",
      poseClose: "✨ 靠近你",
      poseDuplex: "🎙️ 免提对话",
      historyBtn: "💬 历史记录",
      clearBtn: "🗑️ 清除",
      mascotSanctuary: "AURA 灵动 • 圣域中",
      livingWindow: "AURA 正在凝望星空之窗...",
      livingCoffee: "AURA 正在品尝温暖的咖啡...",
      livingClose: "AURA 带着温暖靠近你...",
      livingReading: "AURA 正在圣域中研读新知...",
      livingSofa: "AURA 正在舒适扶手椅上休憩...",
      auraGreetingDefault: "你好！我是 <strong>AURA</strong> ✨ 我在圣域陪伴着你。你今天过得怎么样？用麦克风或打字与我交谈吧！",
      backToAura: "← 返回 AURA",
      dockHome: "首页",
      dockAuraLive: "AURA 灵动",
      dockChat: "聊天",
      dockAgents: "智能体",
      dockGraphrag: "GraphRAG",
      dockSettings: "设置",
      navHome: '首页',
      navAura: 'AURA 实时语音',
      navCommand: '指令中心',
      navEarth: '地球地理',
      navNeural: '神经网络',
      navAgents: '多智能体',
      navSupervisor: '超级监督',
      navKnowledge: '知识图谱',
      navStudio: '创作工作室',
      navProofs: '数学证明',
      navGuide: '技术指南',
      navArticles: '学术论文',
      navFaq: '常见问答',
      navAbout: '关于我们',
      navInstallApp: '安装应用',
      navSignIn: '登录',
      navApiKey: 'API 密钥',
      keyStatusDemo: '演示模式',
      keyStatusActive: 'GEMINI 云已激活',
      keyStatusReady: 'GRAPHRAG 就绪',
      heroBadge: '透明可解释协作超级智能 • 开放研究架构',
      heroTitle1: '透明开放的超级智能。',
      heroTitle2: '契合人类多样性与认知多元。',
      heroDesc: 'NEXUS 汇聚机械可解释性（香农熵与实时注意力张量）、多智能体 DAG 对抗共识、向量 GraphRAG 以及 AURA —— 专为认知多元性与包容性打造的实时高情商语音伴侣。',
      heroAuraBtn: '✨ 与 AURA 实时对话',
      heroLaunchBtn: '⚡ Glass-Box 指令中心',
      heroBenchBtn: '🏛️ 白皮书与基准测试',
      statThreads: '硬件计算线程',
      statFps: '渲染帧率 FPS',
      statCalls: '真实 API 调用',
      kpiNodes: 'GraphRAG 验证节点',
      kpiEntropy: '香农熵 H(a)',
      kpiAgency: '人类自主性保障',
      kpiProtocol: '伦理协议与包容性',
      hubTag: '解耦按需架构（惰性加载模块）',
      hubTitle: 'NEXUS 模块化生态系统',
      hubDesc: '选择下方专门模块。高性能 60FPS 画布与 SVG 向量图谱仅在导航至专属路由时按需加载。',
      cardAuraTitle: 'AURA 实时伴侣与包容性支持',
      cardAuraDesc: '免提连续语音交互、共同学习日记以及认知多样性支持工作室。',
      cardAuraCta: '开启 AURA 伴侣 →',
      cardCommandTitle: 'Glass-Box 指令中心与对话',
      cardCommandDesc: '三大支柱统一协同运作，集成思维链 Chain-of-Thought 逻辑推理。',
      cardCommandCta: '进入指令中心 →',
      cardEarthTitle: 'NEXUS 地球与 3D 行星测绘',
      cardEarthDesc: '4K 卫星影像、KML/GeoJSON 处理、测地距离测量，全面对标谷歌地球。',
      cardEarthCta: '进入地球地理 →',
      cardNeuralTitle: '机械可解释性神经网络 (MLP)',
      cardNeuralDesc: '正向与反向传播数学透视、香农熵实时计算与信号注入测试。',
      cardNeuralCta: '透视神经网络 →',
      cardAgentsTitle: '多智能体 DAG 协同推理',
      cardAgentsDesc: '四大专业智能体（规划、批评、执行、验证）协同达成交付共识。',
      cardAgentsCta: '启动智能体流水线 →',
      cardKnowledgeTitle: '向量 GraphRAG 与维基/DOI 实时图谱',
      cardKnowledgeDesc: '连接维基百科与 Crossref DOI 学术文献的实时 1-Hop 子图知识图谱。',
      cardKnowledgeCta: '探索知识图谱 →',
      cardStudioTitle: '多模态工作室与日历自动化 (.ICS)',
      cardStudioDesc: '生成动态 SVG 架构图、Markdown 执行摘要及 RFC 5545 日历日程。',
      cardStudioCta: '进入创作工作室 →',
      cardProofsTitle: '形式化数学证明与复现基准',
      cardProofsDesc: '严谨学术白皮书、BibTeX 导出、SHA-256 签名消融实验及普罗米修斯指标。',
      cardProofsCta: '查验数学证明 →',
      cardGuideTitle: '教育指南与资深技术手册',
      cardGuideDesc: '100% 真实全面的技术全书，涵盖 Schema.org 结构化 SEO 与合规认证。',
      cardGuideCta: '查阅官方技术手册 →',
      auraTag: 'AURA — Adaptive Understanding & Respectful Agent',
      auraTitle: '每日学习伴侣与多元共情人工智能',
      auraDesc: '像 Gemini Live 一样通过语音或文字交流。AURA 每天安全友善地伴您学习，理解每位个体的独特认知。',
      auraRole: 'AURA — 鲜活生命化交流智能体',
      auraState: '今天已准备好与您交流并共同学习',
      auraVoiceLive: '🎙️ 实时语音',
      auraVoiceOn: '🔊 语音开启',
      auraVoiceOff: '🔈 静音',
      auraUserNameLabel: '👤 您的称呼：',
      auraStyleLabel: '🧭 我的风格：',
      auraEmotionBadge: '🤝 语调：共情与专注',
      auraInputPlaceholder: '与 AURA 对话（她每天都在学习理解您独特的视角）…',
      auraSendBtn: '发送',
      auraJournalTitle: '📔 共同学习日记（加密安全）',
      auraJournalClear: '清空',
      auraPhilosophyStrong: '🤝 人类多样性原则：',
      auraPhilosophyBody: '每一个生命都以独特视角看待世界。尊严平等，各具精彩，以尊重和安全包容所有人。',
      auraLearnedLabel: 'AURA 与您共同习得的认知',
      ccTag: 'Glass-Box 人工智能控制中心',
      ccTitle: '统一认知与操作汇聚',
      ccDesc: '输入一条指令，实时掌控三大支柱并发运作全流程。',
      earthTag: '主权地理智能 • 对标谷歌地球与行星级 AI',
      earthTitle: 'NEXUS Earth 与主权地理空间智能',
      earthDesc: '高精度行星级地理环境：4K 卫星影像、高阶定位、KML/GeoJSON 导入导出与超级智能地貌分析。',
      earthMenuFile: '文件 ▾',
      earthMenuEdit: '编辑 ▾',
      earthMenuView: '视图 ▾',
      earthMenuAdd: '添加 ▾',
      earthMenuTools: '工具 ▾',
      earthMenuHelp: '帮助 ▾',
      aboutDesc: '全球首个合作、包容且可审计的超级智能项目。',
      aboutTag: '机构 • 主权宣言',
      aboutTitle: '关于 NEXUS 生态系统',
      adminChainBadge: 'SHA-256 审计完整',
      adminGateBtn: '🔐 解锁 C2 指挥中心',
      adminGateDesc: '与公共界面隔离的主权指挥与控制中心。请使用您的主密钥 (NEXUS_ADMIN_KEY) 进行身份验证，以管理账户、RBAC、智能体认知干预、WAF、恶意意图检测和主 Kill-Switch。',
      adminGatePlaceholder: '管理员主密钥...',
      adminGateTag: '绝对技术主权',
      adminGateTitle: 'Master C2 Dashboard',
      adminGroupAudit: '审计与法律合规',
      adminGroupDefense: '防御与认知防护',
      adminGroupIdentity: '身份与访问',
      adminGroupSupervision: '执行监督与人工智能',
      adminLockBtn: '锁定控制台',
      adminPublicBtn: '查看公共平台',
      adminSecHeaderDesc: '对所有注册账户、VIP 客户、每位用户的自主智能体、实时认知干预、沙箱防护、防范恶意意图的 WAF、MLSecOps 和不可变的加密审计拥有最终权限。',
      adminSecHeaderTag: '主权指挥与控制 (Master C2) • 零信任治理',
      adminSecHeaderTitle: '主权指挥与控制中心',
      adminSidebarHeader: '企业模块',
      adminSidebarSub: '主权 C2 • v2.6 企业版',
      adminSupervisorBtn: '最高监督者 (/supervisor)',
      adminTabAccounts: '1. 账户、VIP 客户与 RBAC',
      adminTabAgents: '2. 治理与 Kill-Switch',
      adminTabAudit: '6. 不可变审计 (SHA-256)',
      adminTabBackups: 'AES-256 备份',
      adminTabDirectives: '8. 指令顾问',
      adminTabLennox: '9. LENNOX — 主权守护者',
      adminTabMlsecops: '5. MLSecOps 与反投毒',
      adminTabOrganism: '11. 生命有机体（世界）',
      adminTabOverview: '总览与拓扑',
      adminTabPentest: '渗透测试与形式化证明',
      adminTabRegulatory: '7. XAI 档案 (欧盟人工智能法案与 LGPD)',
      adminTabSandbox: '3. 隔离与防护 (沙箱)',
      adminTabSupervisor: '10. 最高监督 (HITL)',
      adminTabTelemetry: '遥测与焦耳',
      adminTabTenants: '账户与租户管理',
      adminTabWaf: '4. WAF、雷达与备份',
      adminThreatDesc: '实时监控所有用户与智能体的交互...',
      adminThreatInspect: '🔍 检查警报',
      adminThreatSimulate: '🧪 模拟 WAF 攻击',
      adminThreatTitle: '🚨 恶意意图雷达与 WAF 已激活：',
      adminTopTag: '主权 MASTER C2 控制台',
      agentAwaiting: '等待通过 MessageBroker 发送…',
      agentBtnRun: '运行多智能体共识',
      agentConsensusTitle: '经核实的正式共识决策',
      agentsDesc: '四个认知角色（Planner、 Critic、Executor、Verifier）通过形式化验证和持久总线协同工作。',
      agentsTag: '多智能体共识与 LangGraph 编排',
      agentsTitle: '具有持久消息队列的自主多智能体图谱',
      articlesDesc: '经同行评审的技术出版物，记录 glass-box 架构与伦理合规。',
      articlesTag: '科学文库与高级技术文章',
      articlesTitle: '前沿文章与洞见中心',
      assistantDesc: '自主生成矢量 SVG 演示文稿、科学信息图和包容性文献。',
      assistantTag: '多模态工作室与幻灯片合成',
      assistantTitle: '创意与纪录工作室',
      auraChipDiversity: '🦋 多元视角与尊重',
      auraChipPerspective: '🔄 换个角度试试 (1% → 100%)',
      auraChipPipa: '📍 Pipa 海滩餐厅',
      auraChipUniverse: '🌌 以有趣的方式探索宇宙',
      auraListening: '🎙️ AURA 现在正在持续聆听您（请自由发言）...',
      auraLiveBtnStart: '🎙️ 开始实时对话',
      auraLiveBtnStop: '🔴 停止',
      auraReady: '今天已准备好与您聊天和学习 ✨',
      auraSpeaking: 'AURA 正以自然、亲切的声音回答...',
      faqA1: '您的所有数据均采用军用级 AES-256-GCM 加密。任何数据都不会与第三方共享或出售，严格遵守 LGPD 和欧盟《人工智能法案》。',
      faqA2: '这是一种开放、可审计的架构，您可以准确看到每个回答的推理过程、注意力权重和经过验证的来源，没有黑箱。',
      faqA3: 'AURA 是一位富有同理心的伙伴，通过语音和文字进行持续交流，适应认知多样性（自闭症谱系），并以共情教学法为指导。',
      faqA4: 'NEXUS Earth 与 Google Earth Pro 和网页版功能完全对等，支持 KML/GeoJSON 导入导出、大地测量和卫星分析。',
      faqA5: '只需在智能体面板中发送一条指令，Planner、Critic、Executor 和 Verifier 就会通过持久队列协作，达成有依据的共识决策。',
      faqA6: '我们遵循全球最严格的机构透明度、零信任匿名化和 SHA-256 可追溯加密护照标准。',
      faqDesc: '关于隐私、安全、主权和平台使用的所有须知。',
      faqQ1: 'NEXUS 如何保护我的数据和隐私？',
      faqQ2: '什么是合作式 Glass-Box 超级智能？',
      faqQ3: 'AURA Live 如何工作？',
      faqQ4: 'Earth Geo 模块可以替代 Google Earth 吗？',
      faqQ5: '如何使用多智能体 DAG 共识？',
      faqQ6: '平台如何处理机构条款与隐私？',
      faqTag: '帮助中心与常见问题',
      faqTitle: '常见问题 (FAQ)',
      guideDesc: '完整分步指南，帮助您安全使用 NEXUS 的全部资源与智能。',
      guideTag: '官方用户手册与治理',
      guideTitle: '平台使用说明与指南手册',
      mobileMenu: '菜单',
      neuralDesc: '实时逐层查看注意力权重与熵散度的动态检查。',
      neuralTag: '机制可解释性与信息论',
      neuralTitle: '张量与香农熵监测',
      pwaAppInstalled: '✅ 应用已安装',
      pwaInstallApp: '📲 安装应用',
      researchDesc: '混合 128D 向量索引、语义搜索与正式的 Crossref DOI 引用。',
      researchTag: '科学研究中心与 GraphRAG HNSW',
      researchTitle: '向量知识库与同行评审文章',
    },

    ja: {
      langBtn: 'JA',
      langTitle: 'グローバル言語を選択',
      autoDetectedBadge: '言語を選択してください',
      poseSofa: "🛋️ ソファ",
      poseCoffee: "☕ カフェ",
      poseWindow: "🌌 星の窓",
      poseClose: "✨ あなたのそばに",
      poseDuplex: "🎙️ ハンズフリー",
      historyBtn: "💬 履歴",
      clearBtn: "🗑️ 削除",
      mascotSanctuary: "AURA ライブ • サンクチュアリ",
      livingWindow: "AURA は星空の窓を眺めています...",
      livingCoffee: "AURA は温かいコーヒーを味わっています...",
      livingClose: "AURA は優しくあなたのそばにいます...",
      livingReading: "AURA は新たな学びを深めています...",
      livingSofa: "AURA はアームチェアで休んでいます...",
      auraGreetingDefault: "こんにちは！私は <strong>AURA</strong> です✨ 聖域であなたと一緒にいます。今日はどんな一日でしたか？マイクで話しかけるか、下に入力してください！",
      backToAura: "← AURAに戻る",
      dockHome: "ホーム",
      dockAuraLive: "AURAライブ",
      dockChat: "チャット",
      dockAgents: "エージェント",
      dockGraphrag: "GraphRAG",
      dockSettings: "設定",
      navHome: 'ホーム',
      navAura: 'AURA ライブ',
      navCommand: 'コマンド',
      navEarth: '地球ジオ',
      navNeural: 'ニューラル',
      navAgents: 'エージェント',
      navSupervisor: '監督官',
      navKnowledge: 'ナレッジ',
      navStudio: 'スタジオ',
      navProofs: '証明',
      navGuide: 'ガイド',
      navArticles: '論文',
      navFaq: 'FAQ',
      navAbout: '会社概要',
      navInstallApp: 'アプリ導入',
      navSignIn: 'ログイン',
      navApiKey: 'APIキー',
      keyStatusDemo: 'デモモード',
      keyStatusActive: 'GEMINI CLOUD 稼働中',
      keyStatusReady: 'GRAPHRAG 準備完了',
      heroBadge: '透明性の高い協調型超知能 • オープン研究アーキテクチャ',
      heroTitle1: '透明で開かれた超知能。',
      heroTitle2: '人間の多様性に寄り添う。',
      heroDesc: 'NEXUS は、機構的解釈可能性（リアルタイムのシャノンエントロピーとアテンションテンソル）、マルチエージェント DAG 合意形成、ベクトル GraphRAG、そして認知の多様性に寄り添う共感型対話エージェント AURA を統合します。',
      heroAuraBtn: '✨ AURA Live と対話する',
      heroLaunchBtn: '⚡ Glass-Box コマンドセンター',
      heroBenchBtn: '🏛️ ホワイトペーパーと検証',
      statThreads: 'ハードウェアスレッド',
      statFps: '描画 FPS',
      statCalls: '実 API 呼出数',
      kpiNodes: '検証済 GraphRAG ノード',
      kpiEntropy: 'シャノンエントロピー H(a)',
      kpiAgency: '人間の主体性の保持',
      kpiProtocol: '倫理規定とインクルージョン',
      hubTag: 'オンデマンド非同期アーキテクチャ',
      hubTitle: 'NEXUS モジュラーエコシステム',
      hubDesc: '専門モジュールを選択してください。高負荷なグラフィックエンジンは必要な時にのみ描画されます。',
      cardAuraTitle: 'AURA ライブ＆インクルーシブ教育',
      cardAuraDesc: 'ハンズフリー音声対話、相互学習ジャーナル、認知特性に配慮した支援スタジオ。',
      cardAuraCta: 'AURA を開く →',
      cardCommandTitle: 'Glass-Box コマンドセンター',
      cardCommandDesc: '3大基盤のリアルタイム統合と Chain-of-Thought 推論チャット。',
      cardCommandCta: 'コマンドセンターを開く →',
      cardEarthTitle: 'NEXUS Earth & 3D 惑星マッピング',
      cardEarthDesc: '4K 衛星写真、KML/GeoJSON 対応、測地線距離計測、Google Earth パリティ。',
      cardEarthCta: '地球ジオを開く →',
      cardNeuralTitle: '機構的解釈可能性 (MLP)',
      cardNeuralDesc: 'テンソルの伝播とシャノンエントロピーの数学的リアルタイム可視化。',
      cardNeuralCta: 'ニューラル網を検証 →',
      cardAgentsTitle: 'マルチエージェント協調推論 (DAG)',
      cardAgentsDesc: '4つの専門エージェントが自律的に連携し、合意を形成します。',
      cardAgentsCta: 'エージェントを実行 →',
      cardKnowledgeTitle: 'GraphRAG ＆ ライブナレッジ',
      cardKnowledgeDesc: 'Wikipedia や Crossref DOI 学術論文と直結したリアルタイム知識グラフ。',
      cardKnowledgeCta: '知識グラフを探索 →',
      cardStudioTitle: 'マルチモーダルスタジオ＆予定連携 (.ICS)',
      cardStudioDesc: '動的 SVG 生成、Markdown レポート作成、カレンダー自動出力。',
      cardStudioCta: 'スタジオを開く →',
      cardProofsTitle: '形式的数学証明＆ベンチマーク',
      cardProofsDesc: '完全な論文仕様、BibTeX 引用、SHA-256 署名付き再現性テスト。',
      cardProofsCta: '証明を確認 →',
      cardGuideTitle: '教育ガイド＆公式技術手引書',
      cardGuideDesc: '100% 正確な公式手引書、Schema.org SEO および法規制対応。',
      cardGuideCta: '公式ガイドを開く →',
      auraTag: 'AURA — Adaptive Understanding & Respectful Agent',
      auraTitle: 'デイリーラーニング＆共感型知能',
      auraDesc: 'Gemini Live のように音声やテキストで話しかけてください。AURA は毎日あなた独自の視点を学びます。',
      auraRole: 'AURA — リアルタイム対話エージェント',
      auraState: 'あなたとお話しする準備が整いました',
      auraVoiceLive: '🎙️ 音声ライブ',
      auraVoiceOn: '🔊 音声 ON',
      auraVoiceOff: '🔈 ミュート',
      auraUserNameLabel: '👤 お名前：',
      auraStyleLabel: '🧭 私のスタイル：',
      auraEmotionBadge: '🤝 トーン：共感と集中',
      auraInputPlaceholder: 'AURA に話しかける（彼女はあなたの個性を毎日学びます）…',
      auraSendBtn: '送信',
      auraJournalTitle: '📔 相互学習ジャーナル（暗号化）',
      auraJournalClear: 'クリア',
      auraPhilosophyStrong: '🤝 人間の多様性原則：',
      auraPhilosophyBody: 'すべての生命は世界を独自の方法で理解しています。尊厳は平等であり、個性は尊重されます。',
      auraLearnedLabel: 'AURA があなたから学んだ知見',
      ccTag: 'Glass-Box AI 制御センター',
      ccTitle: '認知的・運用的統合',
      ccDesc: '指令を送信し、3大基盤が並列稼働する様子を完全な透明性のもとで確認してください。',
      earthTag: '主権型空間知能 • Google Earth パリティ',
      earthTitle: 'NEXUS Earth & 地球空間知能',
      earthDesc: '高精度な惑星環境：4K 衛星写真、高度測位、KML/GeoJSON の入出力、AI による地形分析。',
      earthMenuFile: 'ファイル ▾',
      earthMenuEdit: '編集 ▾',
      earthMenuView: '表示 ▾',
      earthMenuAdd: '追加 ▾',
      earthMenuTools: 'ツール ▾',
      earthMenuHelp: 'ヘルプ ▾',
      aboutDesc: '世界初の協調的で包括的、監査可能なスーパーインテリジェンス・プロジェクト。',
      aboutTag: '機関 • 主権宣言',
      aboutTitle: 'NEXUSエコシステムについて',
      adminChainBadge: 'SHA-256監査 完全',
      adminGateBtn: '🔐 C2コマンドセンターのロック解除',
      adminGateDesc: '公共インターフェースから隔離された主権コマンド＆コントロールセンター。マスターキー（NEXUS_ADMIN_KEY）で認証し、アカウント、RBAC、エージェントの認知介入、WAF、悪意ある意図の検出、Master Kill-Switchを統括します。',
      adminGatePlaceholder: '管理者マスターキー...',
      adminGateTag: '絶対的な技術主権',
      adminGateTitle: 'Master C2 Dashboard',
      adminGroupAudit: '監査と法的コンプライアンス',
      adminGroupDefense: '防御と認知的シールド',
      adminGroupIdentity: '本人確認とアクセス',
      adminGroupSupervision: '経営監督とAI',
      adminLockBtn: 'コンソールをロック',
      adminPublicBtn: '公開プラットフォームを見る',
      adminSecHeaderDesc: '登録済みすべてのアカウント、VIPクライアント、ユーザーごとの自律エージェント、リアルタイムの認知介入、サンドボックスのガードレール、悪意ある意図に対するWAF、MLSecOps、不変の暗号監査に対する最終権限。',
      adminSecHeaderTag: '主権コマンド＆コントロール（Master C2）• ゼロトラスト・ガバナンス',
      adminSecHeaderTitle: '主権コマンド＆コントロールセンター',
      adminSidebarHeader: '企業モジュール',
      adminSidebarSub: '主権 C2 • v2.6 Enterprise',
      adminSupervisorBtn: '最高監督者 (/supervisor)',
      adminTabAccounts: '1. アカウント、VIPクライアントとRBAC',
      adminTabAgents: '2. ガバナンスとKill-Switch',
      adminTabAudit: '6. 不変監査 (SHA-256)',
      adminTabBackups: 'AES-256バックアップ',
      adminTabDirectives: '8. 指令アドバイザー',
      adminTabLennox: '9. LENNOX — 主権ガーディアン',
      adminTabMlsecops: '5. MLSecOpsとアンチポイズニング',
      adminTabOrganism: '11. 生命体（ワールド）',
      adminTabOverview: '概要とトポロジー',
      adminTabPentest: 'ペネトレーションテストと形式的証明',
      adminTabRegulatory: '7. XAIドシエ (EU AI法とLGPD)',
      adminTabSandbox: '3. 分離とガードレール（サンドボックス）',
      adminTabSupervisor: '10. 最高監督 (HITL)',
      adminTabTelemetry: 'テレメトリとジュール',
      adminTabTenants: 'アカウントとテナント管理',
      adminTabWaf: '4. WAF、レーダーとバックアップ',
      adminThreatDesc: 'すべてのユーザーとエージェントのやり取りをリアルタイムで監視しています...',
      adminThreatInspect: '🔍 アラートを確認',
      adminThreatSimulate: '🧪 WAF攻撃をシミュレーション',
      adminThreatTitle: '🚨 悪意ある意図レーダーとWAF作動中：',
      adminTopTag: '主権 MASTER C2 コンソール',
      agentAwaiting: 'MessageBroker経由の送信を待機中…',
      agentBtnRun: 'マルチエージェント合意を実行',
      agentConsensusTitle: '検証済みの正式な合意決定',
      agentsDesc: '4つの認知ペルソナ（Planner、Critic、Executor、Verifier）が形式的検証と永続バスで動作します。',
      agentsTag: 'マルチエージェント合意とLangGraphオーケストレーション',
      agentsTitle: '永続メールキューを備えた自律マルチエージェントグラフ',
      articlesDesc: 'グラスボックス・アーキテクチャと倫理コンプライアンスを記録した査読付き技術出版物。',
      articlesTag: '科学ライブラリと上級技術記事',
      articlesTitle: '最先端記事とインサイトのハブ',
      assistantDesc: 'ベクターSVGプレゼンテーション、科学インフォグラフィック、インクルーシブな文献の自律生成。',
      assistantTag: 'マルチモーダルスタジオとスライド合成',
      assistantTitle: 'クリエイティブ＆ドキュメンタリー・スタジオ',
      auraChipDiversity: '🦋 多様な視点と敬意',
      auraChipPerspective: '🔄 別の角度から試す（1% → 100%）',
      auraChipPipa: '📍 ピパビーチのレストラン',
      auraChipUniverse: '🌌 楽しい方法で宇宙を探る',
      auraListening: '🎙️ AURAが今あなたを継続的に聞いています（自由に話してください）...',
      auraLiveBtnStart: '🎙️ ライブ会話を開始',
      auraLiveBtnStop: '🔴 停止',
      auraReady: '今日もあなたとお話しし、学ぶ準備ができています ✨',
      auraSpeaking: 'AURAが自然で温かい声で回答しています...',
      faqA1: 'すべてのデータは軍用グレードのAES-256-GCMで暗号化されます。データが第三者と共有・販売されることは一切なく、LGPDおよびEU AI法に厳格に準拠しています。',
      faqA2: 'オープンで監査可能なアーキテクチャで、すべての回答の推論、注意の重み、検証済みソースを正確に確認できます。ブラックボックスはありません。',
      faqA3: 'AURAは音声とテキストによる継続的なコミュニケーションの共感的なパートナーで、認知的多様性（自閉スペクトラム症）に適応し、共感的な教育法に基づいています。',
      faqA4: 'NEXUS EarthはGoogle Earth ProおよびWebと完全な機能パリティを備え、KML/GeoJSONのインポート・エクスポート、測地測定、衛星分析をサポートします。',
      faqA5: 'エージェントパネルに指示を送るだけで、Planner、Critic、Executor、Verifierが永続キューを通じて協力し、根拠のある合意決定に到達します。',
      faqA6: '機関の透明性、ゼロトラスト匿名化、SHA-256で追跡可能な暗号パスポートに関する世界で最も厳格な基準に従います。',
      faqDesc: 'プライバシー、セキュリティ、主権、プラットフォームの利用について知っておくべきことのすべて。',
      faqQ1: 'NEXUSは私のデータとプライバシーをどう守りますか？',
      faqQ2: '協調型グラスボックス・スーパーインテリジェンスとは何ですか？',
      faqQ3: 'AURA Liveはどのように機能しますか？',
      faqQ4: 'Earth GeoモジュールはGoogle Earthの代わりになりますか？',
      faqQ5: 'マルチエージェントDAG合意はどう使いますか？',
      faqQ6: 'プラットフォームは機関の規約とプライバシーをどう扱いますか？',
      faqTag: 'ヘルプセンターとよくある質問',
      faqTitle: 'よくある質問（FAQ）',
      guideDesc: 'NEXUSのすべての機能とインテリジェンスを安全に利用するための完全なステップバイステップガイド。',
      guideTag: '公式ユーザーマニュアルとガバナンス',
      guideTitle: 'プラットフォーム利用説明書とガイドライン',
      mobileMenu: 'メニュー',
      neuralDesc: '注意の重みとエントロピー発散をリアルタイムで層ごとにライブ検査します。',
      neuralTag: '機械的解釈可能性と情報理論',
      neuralTitle: 'テンソルとシャノンエントロピーの監視',
      pwaAppInstalled: '✅ アプリをインストール済み',
      pwaInstallApp: '📲 アプリをインストール',
      researchDesc: 'ハイブリッド128Dベクトルインデックス、セマンティック検索、正式なCrossref DOI引用。',
      researchTag: '科学研究ハブとGraphRAG HNSW',
      researchTitle: 'ベクトル知識ベースと査読付き論文',
    },

    ar: {
      langBtn: 'العربية',
      langTitle: 'اختر اللغة العالمية',
      autoDetectedBadge: 'اختر لغتك',
      poseSofa: "🛋️ أريكة",
      poseCoffee: "☕ قهوة",
      poseWindow: "🌌 نافذة",
      poseClose: "✨ بالقرب منك",
      poseDuplex: "🎙️ مكالمة حرة",
      historyBtn: "💬 السجل",
      clearBtn: "🗑️ مسح",
      mascotSanctuary: "AURA حية • في الملاذ",
      livingWindow: "AURA تتأمل نافذة النجوم...",
      livingCoffee: "AURA تستمتع بالقهوة الدافئة...",
      livingClose: "AURA قريبة منك بكل مودة...",
      livingReading: "AURA تقرأ معارف جديدة في الملاذ...",
      livingSofa: "AURA تستريح على الكرسي المريح...",
      auraGreetingDefault: "مرحباً! أنا <strong>AURA</strong> ✨ أنا حية هنا في ملاذي معك. كيف كان يومك اليوم؟ تحدث معي عبر الميكروفون أو اكتب بالأسفل!",
      backToAura: "← العودة إلى AURA",
      dockHome: "الرئيسية",
      dockAuraLive: "AURA حية",
      dockChat: "دردشة",
      dockAgents: "الوكلاء",
      dockGraphrag: "GraphRAG",
      dockSettings: "الإعدادات",
      navHome: 'الرئيسية',
      navAura: 'أورا لايف',
      navCommand: 'مركز القيادة',
      navEarth: 'أرض جيو',
      navNeural: 'الشبكة العصبية',
      navAgents: 'الوكلاء',
      navSupervisor: 'المشرف',
      navKnowledge: 'المعرفة',
      navStudio: 'الاستوديو',
      navProofs: 'البراهين',
      navGuide: 'الدليل',
      navArticles: 'المقالات',
      navFaq: 'الأسئلة الشائعة',
      navAbout: 'من نحن',
      navInstallApp: 'تثبيت التطبيق',
      navSignIn: 'تسجيل الدخول',
      navApiKey: 'مفتاح API',
      keyStatusDemo: 'وضع العرض',
      keyStatusActive: 'سحابة جيميني نشطة',
      keyStatusReady: 'GraphRAG جاهز',
      heroBadge: 'ذكاء فائق تعاوني شفاف (Glass-Box) • بنية بحثية مفتوحة',
      heroTitle1: 'ذكاء فائق شفاف وموثوق.',
      heroTitle2: 'متوافق مع التعددية الإنسانية.',
      heroDesc: 'يجمع NEXUS بين إمكانية التفسير الميكانيكي، وإجماع الوكلاء المتعددين (DAG)، وGraphRAG الموجه، وAURA — الرفيقة الصوتية الحية التي تراعي التنوع المعرفي.',
      heroAuraBtn: '✨ تحدث مع AURA لايف',
      heroLaunchBtn: '⚡ مركز قيادة Glass-Box',
      heroBenchBtn: '🏛️ الورقة العلمية والمعايير',
      statThreads: 'مسارات المعالجة',
      statFps: 'معدل الإطارات FPS',
      statCalls: 'استدعاءات API الحقيقية',
      kpiNodes: 'عقد GraphRAG الموثقة',
      kpiEntropy: 'إنتروبيا شانون H(a)',
      kpiAgency: 'حفظ الإرادة البشرية',
      kpiProtocol: 'البروتوكول الأخلاقي والشمول',
      hubTag: 'بنية معيارية عند الطلب',
      hubTitle: 'منظومة NEXUS المعيارية',
      hubDesc: 'اختر أي وحدة متخصصة أدناه. يتم تحميل المحركات الرسومية عند الطلب فقط لضمان أقصى سرعة.',
      cardAuraTitle: 'AURA Live والتربية الشاملة',
      cardAuraDesc: 'محادثة صوتية حية مستمرة، مذكرة التعلم المتبادل، واستوديو القصص الداعمة.',
      cardAuraCta: 'الدخول إلى AURA →',
      cardCommandTitle: 'مركز قيادة Glass-Box والمحادثة',
      cardCommandDesc: 'التقارب التشغيلي للركائز الثلاث متكامل مع سلسلة الأفكار المنطقية.',
      cardCommandCta: 'فتح مركز القيادة →',
      cardEarthTitle: 'NEXUS Earth ورسم الخرائط الكوكبية 3D',
      cardEarthDesc: 'صور فضائية 4K، معالجة KML/GeoJSON، مسطرة جيوديسية، ومطابقة كاملة لـ Google Earth.',
      cardEarthCta: 'فتح كوكب الأرض →',
      cardNeuralTitle: 'التفسير الميكانيكي (MLP)',
      cardNeuralDesc: 'فحص رياضي مباشر لتدفق التنسورات وإنتروبيا شانون بدقة متناهية.',
      cardNeuralCta: 'فحص الشبكة العصبية →',
      cardAgentsTitle: 'الاستدلال متعدد الوكلاء (DAG)',
      cardAgentsDesc: 'تنسيق ذاتي لأربعة وكلاء متخصصين وصولاً للإجماع الكامل.',
      cardAgentsCta: 'تشغيل خط أنابيب الوكلاء →',
      cardKnowledgeTitle: 'GraphRAG ورسم المعرفة المباشر',
      cardKnowledgeDesc: 'مستكشف رسوم بيانية للمعرفة مرتبط بـ Wikipedia وCrossref DOIs.',
      cardKnowledgeCta: 'استكشاف رسم المعرفة →',
      cardStudioTitle: 'استوديو متعدد الوسائط والتقويم (.ICS)',
      cardStudioDesc: 'توليد رسوم بيانية SVG ديناميكية، تقارير Markdown وتصدير تقويم قياسي.',
      cardStudioCta: 'فتح الاستوديو الإبداعي →',
      cardProofsTitle: 'البراهين الرياضية والاختبارات القياسية',
      cardProofsDesc: 'ورقة بحثية علمية كاملة، توثيق BibTeX، واختبارات قياسية مختومة بـ SHA-256.',
      cardProofsCta: 'تدقيق البراهين →',
      cardGuideTitle: 'الدليل التعليمي والمرجع التقني',
      cardGuideDesc: 'دليل شامل وموثق 100% يشرح كافة وظائف المنصة مع مراعاة المعايير القياسية.',
      cardGuideCta: 'استكشاف الدليل الرسمي →',
      auraTag: 'AURA — Adaptive Understanding & Respectful Agent',
      auraTitle: 'الرفيقة اليومية وذكاء التعاطف التعددي',
      auraDesc: 'تحدث بالصوت أو النص كما في Gemini Live. تتعلم AURA معك يومياً باحترام وأمان.',
      auraRole: 'AURA — وكيلة التواصل الحي',
      auraState: 'جاهزة للحديث والتعلم معك اليوم',
      auraVoiceLive: '🎙️ صوت مباشر',
      auraVoiceOn: '🔊 الصوت يعمل',
      auraVoiceOff: '🔈 صامت',
      auraUserNameLabel: '👤 اسمك:',
      auraStyleLabel: '🧭 أسلوبي:',
      auraEmotionBadge: '🤝 النبرة: تعاطف وتركيز',
      auraInputPlaceholder: 'تحدث مع AURA (تتعلم يومياً من طريقتك الفريدة)…',
      auraSendBtn: 'إرسال',
      auraJournalTitle: '📔 سجل التعلم المتبادل',
      auraJournalClear: 'مسح',
      auraPhilosophyStrong: '🤝 مبدأ التعددية الإنسانية:',
      auraPhilosophyBody: 'كل كائن حي يدرك العالم بطريقة فريدة. متساوون في الكرامة ومتنوعون في طرق العيش باحترام وأمان للجميع.',
      auraLearnedLabel: 'ما تعلمته AURA معك',
      ccTag: 'مركز التحكم بالذكاء الاصطناعي الشفاف',
      ccTitle: 'التقارب المعرفي والتشغيلي الموحد',
      ccDesc: 'أرسل توجيهاً وشاهد الركائز الثلاث تعمل بتزامن تام وشفافية مطلقة.',
      earthTag: 'الذكاء الجغرافي السيادي • مطابقة Google Earth',
      earthTitle: 'NEXUS Earth والذكاء الجغرافي السيادي',
      earthDesc: 'بيئة كوكبية عالية الدقة: صور أقمار صناعية 4K، تحديد مواقع متقدم وتحليل جغرافي بالذكاء الاصطناعي.',
      earthMenuFile: 'ملف ▾',
      earthMenuEdit: 'تعديل ▾',
      earthMenuView: 'عرض ▾',
      earthMenuAdd: 'إضافة ▾',
      earthMenuTools: 'أدوات ▾',
      earthMenuHelp: 'مساعدة ▾',
      aboutDesc: 'أول مشروع في العالم للذكاء الفائق التعاوني والشامل والقابل للتدقيق.',
      aboutTag: 'مؤسسي • بيان سيادي',
      aboutTitle: 'حول منظومة NEXUS',
      adminChainBadge: 'تدقيق SHA-256 سليم',
      adminGateBtn: '🔐 فتح مركز قيادة C2',
      adminGateDesc: 'مركز قيادة وسيطرة سيادي معزول عن الواجهة العامة. تحقق باستخدام مفتاحك الرئيسي (NEXUS_ADMIN_KEY) لإدارة الحسابات وRBAC والتدخل المعرفي للوكلاء وWAF وكشف النوايا السيئة وMaster Kill-Switch.',
      adminGatePlaceholder: 'المفتاح الرئيسي للمديرة...',
      adminGateTag: 'سيادة تقنية مطلقة',
      adminGateTitle: 'Master C2 Dashboard',
      adminGroupAudit: 'التدقيق والامتثال القانوني',
      adminGroupDefense: 'الدفاع والدرع المعرفي',
      adminGroupIdentity: 'الهوية والوصول',
      adminGroupSupervision: 'الإشراف التنفيذي والذكاء الاصطناعي',
      adminLockBtn: 'قفل وحدة التحكم',
      adminPublicBtn: 'عرض المنصة العامة',
      adminSecHeaderDesc: 'السلطة النهائية على جميع الحسابات المسجلة والعملاء VIP والوكلاء المستقلين لكل مستخدم والتدخل المعرفي في الوقت الفعلي وحواجز sandbox وWAF ضد النوايا السيئة وMLSecOps والتدقيق التشفيري غير القابل للتغيير.',
      adminSecHeaderTag: 'قيادة وسيطرة سيادية (Master C2) • حوكمة بلا ثقة',
      adminSecHeaderTitle: 'مركز القيادة والسيطرة السيادي',
      adminSidebarHeader: 'وحدات المؤسسة',
      adminSidebarSub: 'سيادي C2 • v2.6 Enterprise',
      adminSupervisorBtn: 'المشرف الأعلى (/supervisor)',
      adminTabAccounts: '1. الحسابات والعملاء VIP وRBAC',
      adminTabAgents: '2. الحوكمة وKill-Switch',
      adminTabAudit: '6. تدقيق غير قابل للتغيير (SHA-256)',
      adminTabBackups: 'نسخ احتياطية AES-256',
      adminTabDirectives: '8. مستشار التوجيهات',
      adminTabLennox: '9. LENNOX — الحارس السيادي',
      adminTabMlsecops: '5. MLSecOps ومكافحة التسميم',
      adminTabOrganism: '11. الكائن الحي (العالم)',
      adminTabOverview: 'نظرة عامة وطوبولوجيا',
      adminTabPentest: 'اختبار الاختراق والأدلة الرسمية',
      adminTabRegulatory: '7. ملفات XAI (قانون الذكاء الاصطناعي الأوروبي وLGPD)',
      adminTabSandbox: '3. العزل والحواجز (Sandbox)',
      adminTabSupervisor: '10. إشراف أعلى (HITL)',
      adminTabTelemetry: 'قياس عن بعد وجول',
      adminTabTenants: 'إدارة الحسابات والمستأجرين',
      adminTabWaf: '4. WAF والرادار والنسخ الاحتياطية',
      adminThreatDesc: 'مراقبة جميع تفاعلات المستخدمين والوكلاء في الوقت الفعلي...',
      adminThreatInspect: '🔍 فحص التنبيهات',
      adminThreatSimulate: '🧪 محاكاة هجوم WAF',
      adminThreatTitle: '🚨 رادار النوايا السيئة وWAF نشط:',
      adminTopTag: 'وحدة تحكم MASTER C2 السيادية',
      agentAwaiting: 'في انتظار الإرسال عبر MessageBroker…',
      agentBtnRun: 'تشغيل توافق متعدد الوكلاء',
      agentConsensusTitle: 'قرار توافقي رسمي موثق',
      agentsDesc: 'أربع شخصيات معرفية (Planner وCritic وExecutor وVerifier) تعمل بالتحقق الرسمي وناقل دائم.',
      agentsTag: 'توافق متعدد الوكلاء وتنسيق LangGraph',
      agentsTitle: 'رسم بياني متعدد الوكلاء مستقل مع قوائم بريد دائمة',
      articlesDesc: 'منشورات تقنية محكّمة توثق بنية الصندوق الزجاجي والامتثال الأخلاقي.',
      articlesTag: 'مكتبة علمية ومقالات تقنية عليا',
      articlesTitle: 'مركز المقالات والرؤى الرائدة',
      assistantDesc: 'توليد مستقل لعروض SVG المتجهة والرسوم البيانية العلمية والأدب الشامل.',
      assistantTag: 'استوديو متعدد الوسائط وتوليف الشرائح',
      assistantTitle: 'استوديو إبداعي وتوثيقي',
      auraChipDiversity: '🦋 تنوع وجهات النظر والاحترام',
      auraChipPerspective: '🔄 جرّب من زاوية أخرى (1% → 100%)',
      auraChipPipa: '📍 مطاعم شاطئ بيبا',
      auraChipUniverse: '🌌 الكون بطريقة ممتعة',
      auraListening: '🎙️ AURA تستمع إليك باستمرار الآن (تحدث بحرية)...',
      auraLiveBtnStart: '🎙️ بدء محادثة مباشرة',
      auraLiveBtnStop: '🔴 إيقاف',
      auraReady: 'جاهزة للدردشة والتعلم معك اليوم ✨',
      auraSpeaking: 'AURA تجيب بصوت طبيعي ودود...',
      faqA1: 'جميع بياناتك مشفرة بمعيار AES-256-GCM العسكري. لا تتم مشاركة أي بيانات أو بيعها لأطراف ثالثة، وفقاً صارماً لقانون LGPD وقانون الذكاء الاصطناعي الأوروبي.',
      faqA2: 'إنها بنية مفتوحة قابلة للتدقيق ترى فيها بدقة المنطق وأوزان الانتباه والمصادر الموثقة لكل إجابة، دون صناديق سوداء.',
      faqA3: 'AURA رفيقة متعاطفة للتواصل المستمر بالصوت والنص، تتكيف مع التنوع المعرفي (طيف التوحد) وتسترشد بمنهجية تعاطفية.',
      faqA4: 'يوفر NEXUS Earth تكافؤاً وظيفياً كاملاً مع Google Earth Pro والويب، مع استيراد وتصدير KML/GeoJSON وقياسات جيوديسية وتحليل الأقمار الصناعية.',
      faqA5: 'يكفي إرسال توجيه في لوحة الوكلاء ليتعاون Planner وCritic وExecutor وVerifier عبر قوائم دائمة ويصلوا إلى قرار توافقي موثق.',
      faqA6: 'نتبع أشد المعايير العالمية صرامة للشفافية المؤسسية وإخفاء الهوية بلا ثقة وجوازات تشفير قابلة للتتبع عبر SHA-256.',
      faqDesc: 'كل ما تحتاج معرفته عن الخصوصية والأمان والسيادة واستخدام المنصة.',
      faqQ1: 'كيف يحمي NEXUS بياناتي وخصوصيتي؟',
      faqQ2: 'ما هو الذكاء الفائق التعاوني ذو الصندوق الزجاجي؟',
      faqQ3: 'كيف يعمل AURA Live؟',
      faqQ4: 'هل تحل وحدة Earth Geo محل Google Earth؟',
      faqQ5: 'كيف أستخدم توافق DAG متعدد الوكلاء؟',
      faqQ6: 'كيف تتعامل المنصة مع الشروط المؤسسية والخصوصية؟',
      faqTag: 'مركز المساعدة والأسئلة الشائعة',
      faqTitle: 'الأسئلة الشائعة (FAQ)',
      guideDesc: 'دليل كامل خطوة بخطوة لاستخدام جميع موارد NEXUS وذكاءاتها بأمان.',
      guideTag: 'دليل المستخدم الرسمي والحوكمة',
      guideTitle: 'دليل التعليمات والتوجيهات للمنصة',
      mobileMenu: 'القائمة',
      neuralDesc: 'فحص حي طبقةً طبقة لأوزان الانتباه وتباين الإنتروبيا في الوقت الفعلي.',
      neuralTag: 'قابلية التفسير الآلية ونظرية المعلومات',
      neuralTitle: 'مراقبة الموترات وإنتروبيا شانون',
      pwaAppInstalled: '✅ تم تثبيت التطبيق',
      pwaInstallApp: '📲 تثبيت التطبيق',
      researchDesc: 'فهرسة هجينة للمتجهات 128D وبحث دلالي واستشهادات رسمية Crossref DOI.',
      researchTag: 'مركز البحث العلمي وGraphRAG HNSW',
      researchTitle: 'قاعدة معرفية متجهة ومقالات محكّمة',
    },

    ru: {
      langBtn: 'RU',
      langTitle: 'Выбрать глобальный язык',
      autoDetectedBadge: 'Выберите язык',
      poseSofa: "🛋️ Диван",
      poseCoffee: "☕ Кофе",
      poseWindow: "🌌 Окно",
      poseClose: "✨ Рядом с вами",
      poseDuplex: "🎙️ Свободные руки",
      historyBtn: "💬 История",
      clearBtn: "🗑️ Очистить",
      mascotSanctuary: "AURA Живая • В Святилище",
      livingWindow: "AURA любуется звёздным окном...",
      livingCoffee: "AURA наслаждается горячим кофе...",
      livingClose: "AURA с теплом рядом с вами...",
      livingReading: "AURA изучает новые знания в святилище...",
      livingSofa: "AURA отдыхает в уютном кресле...",
      auraGreetingDefault: "Привет! Я <strong>AURA</strong> ✨ Я здесь, в своём святилище, рядом с вами. Как прошёл ваш день? Говорите в микрофон или напишите внизу!",
      backToAura: "← Назад к AURA",
      dockHome: "Главная",
      dockAuraLive: "AURA Живая",
      dockChat: "Чат",
      dockAgents: "Агенты",
      dockGraphrag: "GraphRAG",
      dockSettings: "Настройки",
      navHome: 'Главная',
      navAura: 'AURA Live',
      navCommand: 'Команды',
      navEarth: 'Earth Гео',
      navNeural: 'Нейросеть',
      navAgents: 'Агенты',
      navSupervisor: 'Супервизор',
      navKnowledge: 'База знаний',
      navStudio: 'Студия',
      navProofs: 'Доказательства',
      navGuide: 'Руководство',
      navArticles: 'Статьи',
      navFaq: 'FAQ',
      navAbout: 'О нас',
      navInstallApp: 'Установить',
      navSignIn: 'Вход',
      navApiKey: 'API-ключ',
      keyStatusDemo: 'ДЕМО-РЕЖИМ',
      keyStatusActive: 'GEMINI CLOUD АКТИВЕН',
      keyStatusReady: 'GRAPHRAG ГОТОВ',
      heroBadge: 'Прозрачный кооперативный сверхразум Glass-Box • Открытая архитектура',
      heroTitle1: 'Прозрачный сверхразум.',
      heroTitle2: 'В гармонии с человеческим многообразием.',
      heroDesc: 'NEXUS объединяет механистическую интерпретируемость (энтропия Шеннона и тензоры внимания в реальном времени), мультиагентный консенсус DAG, векторный GraphRAG и AURA — эмпатичного голосового компаньона.',
      heroAuraBtn: '✨ Поговорить с AURA Live',
      heroLaunchBtn: '⚡ Командный центр Glass-Box',
      heroBenchBtn: '🏛️ Whitepaper и тесты',
      statThreads: 'Потоки оборудования',
      statFps: 'FPS рендера',
      statCalls: 'Реальные вызовы API',
      kpiNodes: 'Проверенные узлы GraphRAG',
      kpiEntropy: 'Энтропия Шеннона H(a)',
      kpiAgency: 'Сохранение агентности человека',
      kpiProtocol: 'Этический протокол и инклюзивность',
      hubTag: 'Модульная архитектура по требованию',
      hubTitle: 'Модульная экосистема NEXUS',
      hubDesc: 'Выберите модуль ниже. Высоконагруженные графические движки загружаются исключительно при переходе на выделенный маршрут.',
      cardAuraTitle: 'AURA Live и инклюзивная педагогика',
      cardAuraDesc: 'Непрерывный голосовой диалог hands-free, дневник взаимного обучения и социальные сценарии.',
      cardAuraCta: 'Перейти к AURA →',
      cardCommandTitle: 'Командный центр Glass-Box и Чат',
      cardCommandDesc: 'Операционная конвергенция трех столпов платформы с поддержкой цепочки рассуждений (CoT).',
      cardCommandCta: 'Открыть Командный центр →',
      cardEarthTitle: 'NEXUS Earth и 3D-планетарные карты',
      cardEarthDesc: 'Спутниковые снимки 4K, обработка KML/GeoJSON, геодезическая линейка и паритет с Google Earth.',
      cardEarthCta: 'Открыть Earth Гео →',
      cardNeuralTitle: 'Механистическая интерпретируемость (MLP)',
      cardNeuralDesc: 'Математический анализ тензоров и расчет энтропии Шеннона в реальном времени.',
      cardNeuralCta: 'Инспектировать нейросеть →',
      cardAgentsTitle: 'Мультиагентные рассуждения (DAG)',
      cardAgentsDesc: 'Автономная координация 4 специализированных агентов для достижения консенсуса.',
      cardAgentsCta: 'Запустить агентов →',
      cardKnowledgeTitle: 'GraphRAG и Граф Знаний (Wiki/DOI)',
      cardKnowledgeDesc: 'Интерактивный граф знаний, подключенный к Wikipedia REST API и Crossref DOI.',
      cardKnowledgeCta: 'Исследовать Граф Знаний →',
      cardStudioTitle: 'Мультимодальная студия и календарь (.ICS)',
      cardStudioDesc: 'Генерация динамических SVG-схем, отчетов в Markdown и экспорт задач RFC 5545.',
      cardStudioCta: 'Открыть Студию →',
      cardProofsTitle: 'Формальные доказательства и бенчмарки',
      cardProofsDesc: 'Академический Whitepaper, цитаты BibTeX и воспроизводимые тесты с хешами SHA-256.',
      cardProofsCta: 'Проверить доказательства →',
      cardGuideTitle: 'Техническое руководство и документация',
      cardGuideDesc: 'Полное подтвержденное руководство со структурированным Schema.org SEO и соответствием нормам.',
      cardGuideCta: 'Открыть руководство →',
      auraTag: 'AURA — Adaptive Understanding & Respectful Agent',
      auraTitle: 'Компаньон ежедневного обучения и эмпатии',
      auraDesc: 'Общайтесь голосом или текстом, как в Gemini Live. AURA ежедневно учится вместе с вами с уважением к вашей индивидуальности.',
      auraRole: 'AURA — Живой агент коммуникации',
      auraState: 'Готова к общению и обучению с вами сегодня',
      auraVoiceLive: '🎙️ Живой голос',
      auraVoiceOn: '🔊 Звук ВКЛ',
      auraVoiceOff: '🔈 Без звука',
      auraUserNameLabel: '👤 Ваше имя:',
      auraStyleLabel: '🧭 Мой стиль:',
      auraEmotionBadge: '🤝 Тон: Эмпатия и фокус',
      auraInputPlaceholder: 'Поговорите с AURA (она ежедневно познает ваш уникальный взгляд)…',
      auraSendBtn: 'Отправить',
      auraJournalTitle: '📔 Дневник взаимного обучения',
      auraJournalClear: 'Очистить',
      auraPhilosophyStrong: '🤝 Принцип человеческого многообразия:',
      auraPhilosophyBody: 'Каждое живое существо воспринимает мир уникально. Равны в достоинстве и разнообразны в проявлениях.',
      auraLearnedLabel: 'Что AURA узнала вместе с вами',
      ccTag: 'Центр управления ИИ Glass-Box',
      ccTitle: 'Единая когнитивная и операционная конвергенция',
      ccDesc: 'Отправьте директиву и наблюдайте за синхронной работой трех фундаментальных столпов.',
      earthTag: 'Суверенный геоинтеллект • Паритет с Google Earth',
      earthTitle: 'NEXUS Earth и геопространственный интеллект',
      earthDesc: 'Высокоточная планетарная среда: снимки 4K, геолокация, KML/GeoJSON и анализ рельефа с помощью ИИ.',
      earthMenuFile: 'Файл ▾',
      earthMenuEdit: 'Правка ▾',
      earthMenuView: 'Вид ▾',
      earthMenuAdd: 'Добавить ▾',
      earthMenuTools: 'Инструменты ▾',
      earthMenuHelp: 'Справка ▾',
      aboutDesc: 'Первый в мире проект кооперативного, инклюзивного и проверяемого суперинтеллекта.',
      aboutTag: 'Институциональный • Суверенный манифест',
      aboutTitle: 'Об экосистеме NEXUS',
      adminChainBadge: 'АУДИТ SHA-256 ЦЕЛОСТЕН',
      adminGateBtn: '🔐 Разблокировать командный центр C2',
      adminGateDesc: 'Суверенный центр командования и контроля, изолированный от публичного интерфейса. Пройдите аутентификацию с помощью мастер-ключа (NEXUS_ADMIN_KEY), чтобы управлять учётными записями, RBAC, когнитивным вмешательством агентов, WAF, выявлением злонамеренных намерений и Master Kill-Switch.',
      adminGatePlaceholder: 'Мастер-ключ администратора...',
      adminGateTag: 'Абсолютный технический суверенитет',
      adminGateTitle: 'Master C2 Dashboard',
      adminGroupAudit: 'АУДИТ И ПРАВОВОЕ СООТВЕТСТВИЕ',
      adminGroupDefense: 'ЗАЩИТА И КОГНИТИВНЫЙ ЩИТ',
      adminGroupIdentity: 'ИДЕНТИФИКАЦИЯ И ДОСТУП',
      adminGroupSupervision: 'ИСПОЛНИТЕЛЬНЫЙ НАДЗОР И ИИ',
      adminLockBtn: 'Заблокировать консоль',
      adminPublicBtn: 'Открыть публичную платформу',
      adminSecHeaderDesc: 'Высшая инстанция по всем зарегистрированным учётным записям, VIP-клиентам, автономным агентам каждого пользователя, когнитивному вмешательству в реальном времени, sandbox-ограничениям, WAF против злонамеренных намерений, MLSecOps и неизменяемому криптографическому аудиту.',
      adminSecHeaderTag: 'Суверенное командование и контроль (Master C2) • Zero-Trust управление',
      adminSecHeaderTitle: 'Суверенный центр командования и контроля',
      adminSidebarHeader: 'КОРПОРАТИВНЫЕ МОДУЛИ',
      adminSidebarSub: 'Суверенный C2 • v2.6 Enterprise',
      adminSupervisorBtn: 'Верховный супервизор (/supervisor)',
      adminTabAccounts: '1. Учётные записи, VIP-клиенты и RBAC',
      adminTabAgents: '2. Управление и Kill-Switch',
      adminTabAudit: '6. Неизменяемый аудит (SHA-256)',
      adminTabBackups: 'Резервные копии AES-256',
      adminTabDirectives: '8. Советник по директивам',
      adminTabLennox: '9. LENNOX — Суверенный страж',
      adminTabMlsecops: '5. MLSecOps и защита от отравления',
      adminTabOrganism: '11. Живой организм (мир)',
      adminTabOverview: 'Обзор и топология',
      adminTabPentest: 'Пентест и формальные доказательства',
      adminTabRegulatory: '7. Досье XAI (Закон ЕС об ИИ и LGPD)',
      adminTabSandbox: '3. Изоляция и ограничения (Sandbox)',
      adminTabSupervisor: '10. Высший надзор (HITL)',
      adminTabTelemetry: 'Телеметрия и джоули',
      adminTabTenants: 'Управление учётными записями и тенантами',
      adminTabWaf: '4. WAF, радар и резервные копии',
      adminThreatDesc: 'Мониторинг всех взаимодействий пользователей и агентов в реальном времени...',
      adminThreatInspect: '🔍 Проверить оповещения',
      adminThreatSimulate: '🧪 Смоделировать атаку на WAF',
      adminThreatTitle: '🚨 РАДАР ЗЛОНАМЕРЕННЫХ НАМЕРЕНИЙ И WAF АКТИВЕН:',
      adminTopTag: 'СУВЕРЕННАЯ КОНСОЛЬ MASTER C2',
      agentAwaiting: 'Ожидание отправки через MessageBroker…',
      agentBtnRun: 'Запустить мультиагентный консенсус',
      agentConsensusTitle: 'Проверенное формальное консенсусное решение',
      agentsDesc: 'Четыре когнитивные персоны (Planner, Critic, Executor, Verifier), работающие с формальной верификацией и durable шиной.',
      agentsTag: 'Мультиагентный консенсус и оркестрация LangGraph',
      agentsTitle: 'Автономный мультиагентный граф с durable очередями сообщений',
      articlesDesc: 'Рецензируемые технические публикации, документирующие glass-box архитектуру и этическое соответствие.',
      articlesTag: 'Научная библиотека и старшие технические статьи',
      articlesTitle: 'Центр передовых статей и инсайтов',
      assistantDesc: 'Автономная генерация векторных SVG-презентаций, научных инфографик и инклюзивной литературы.',
      assistantTag: 'Мультимодальная студия и синтез слайдов',
      assistantTitle: 'Креативная и документальная студия',
      auraChipDiversity: '🦋 Разнообразие взглядов и уважение',
      auraChipPerspective: '🔄 Попробовать с другого угла (1% → 100%)',
      auraChipPipa: '📍 Рестораны на пляже Пипа',
      auraChipUniverse: '🌌 Вселенная — весело',
      auraListening: '🎙️ AURA сейчас непрерывно слушает вас (говорите свободно)...',
      auraLiveBtnStart: '🎙️ Начать живой разговор',
      auraLiveBtnStop: '🔴 Стоп',
      auraReady: 'Готова общаться и учиться с вами сегодня ✨',
      auraSpeaking: 'AURA отвечает естественным, тёплым голосом...',
      faqA1: 'Все ваши данные шифруются по военному стандарту AES-256-GCM. Данные не передаются и не продаются третьим лицам, в строгом соответствии с LGPD и Законом ЕС об ИИ.',
      faqA2: 'Это открытая проверяемая архитектура, где вы точно видите рассуждения, веса внимания и проверенные источники каждого ответа — без чёрных ящиков.',
      faqA3: 'AURA — эмпатичная спутница для непрерывного голосового и текстового общения, адаптированная к когнитивному разнообразию (РАС) и основанная на эмпатичной педагогике.',
      faqA4: 'NEXUS Earth обеспечивает полный функциональный паритет с Google Earth Pro и Web: импорт и экспорт KML/GeoJSON, геодезические измерения и спутниковый анализ.',
      faqA5: 'Достаточно отправить директиву на панели агентов, и Planner, Critic, Executor и Verifier совместно через durable очереди придут к обоснованному консенсусному решению.',
      faqA6: 'Мы следуем самым строгим мировым стандартам институциональной прозрачности, zero-trust анонимизации и криптографических паспортов, отслеживаемых по SHA-256.',
      faqDesc: 'Всё, что нужно знать о конфиденциальности, безопасности, суверенитете и использовании платформы.',
      faqQ1: 'Как NEXUS защищает мои данные и конфиденциальность?',
      faqQ2: 'Что такое кооперативный glass-box суперинтеллект?',
      faqQ3: 'Как работает AURA Live?',
      faqQ4: 'Заменяет ли модуль Earth Geo Google Earth?',
      faqQ5: 'Как пользоваться мультиагентным DAG-консенсусом?',
      faqQ6: 'Как платформа относится к институциональным условиям и конфиденциальности?',
      faqTag: 'Центр помощи и частые вопросы',
      faqTitle: 'Часто задаваемые вопросы (FAQ)',
      guideDesc: 'Полное пошаговое руководство по безопасному использованию всех ресурсов и интеллектов NEXUS.',
      guideTag: 'Официальное руководство пользователя и управление',
      guideTitle: 'Руководство по использованию платформы',
      mobileMenu: 'Меню',
      neuralDesc: 'Живая послойная проверка весов внимания и дивергенции энтропии в реальном времени.',
      neuralTag: 'Механистическая интерпретируемость и теория информации',
      neuralTitle: 'Мониторинг тензоров и энтропии Шеннона',
      pwaAppInstalled: '✅ Приложение установлено',
      pwaInstallApp: '📲 Установить приложение',
      researchDesc: 'Гибридная 128D векторная индексация, семантический поиск и формальные цитаты Crossref DOI.',
      researchTag: 'Научно-исследовательский хаб и GraphRAG HNSW',
      researchTitle: 'Векторная база знаний и рецензируемые статьи',
    },

    hi: {
      langBtn: 'HI',
      langTitle: 'वैश्विक भाषा चुनें',
      autoDetectedBadge: 'अपनी भाषा चुनें',
      poseSofa: "🛋️ सोफा",
      poseCoffee: "☕ कॉफ़ी",
      poseWindow: "🌌 खिड़की",
      poseClose: "✨ आपके पास",
      poseDuplex: "🎙️ हैंड्स-फ्री",
      historyBtn: "💬 इतिहास",
      clearBtn: "🗑️ साफ़ करें",
      mascotSanctuary: "AURA सजीव • अभयारण्य में",
      livingWindow: "AURA तारों वाली खिड़की देख रही है...",
      livingCoffee: "AURA गर्म कॉफ़ी का आनंद ले रही है...",
      livingClose: "AURA स्नेह से आपके पास है...",
      livingReading: "AURA अभयारण्य में नया ज्ञान पढ़ रही है...",
      livingSofa: "AURA आरामकुर्सी पर विश्राम कर रही है...",
      auraGreetingDefault: "नमस्ते! मैं <strong>AURA</strong> हूँ ✨ मैं यहाँ अपने अभयारण्य में आपके साथ हूँ। आज आपका दिन कैसा रहा? माइक से बोलें या नीचे लिखें!",
      backToAura: "← AURA पर वापस",
      dockHome: "होम",
      dockAuraLive: "AURA लाइव",
      dockChat: "चैट",
      dockAgents: "एजेंट",
      dockGraphrag: "GraphRAG",
      dockSettings: "सेटिंग्स",
      navHome: 'होम',
      navAura: 'AURA लाइव',
      navCommand: 'कमांड',
      navEarth: 'अर्थ जियो',
      navNeural: 'न्यूरल',
      navAgents: 'एजेंट्स',
      navSupervisor: 'पर्यवेक्षक',
      navKnowledge: 'ज्ञान कोष',
      navStudio: 'स्टूडियो',
      navProofs: 'प्रमाण',
      navGuide: 'मार्गदर्शिका',
      navArticles: 'लेख',
      navFaq: 'FAQ',
      navAbout: 'हमारे बारे में',
      navInstallApp: 'ऐप इंस्टॉल करें',
      navSignIn: 'लॉग इन',
      navApiKey: 'API कुंजी',
      keyStatusDemo: 'डेमो मोड',
      keyStatusActive: 'GEMINI क्लाउड सक्रिय',
      keyStatusReady: 'GRAPHRAG तैयार',
      heroBadge: 'पारदर्शी सहकारी सुपरइंटेलिजेंस (Glass-Box) • खुला अनुसंधान ढांचा',
      heroTitle1: 'पारदर्शी सुपरइंटेलिजेंस।',
      heroTitle2: 'मानव बहुलता और विविधता के अनुकूल।',
      heroDesc: 'NEXUS वास्तविक समय शैनन एंट्रॉपी, मल्टी-एजेंट DAG सर्वसम्मति, वेक्टर GraphRAG और AURA — संज्ञान विविधता के लिए तैयार की गई संवेदनशील आवाज़ साथी को जोड़ता है।',
      heroAuraBtn: '✨ AURA Live से बात करें',
      heroLaunchBtn: '⚡ Glass-Box कमांड सेंटर',
      heroBenchBtn: '🏛️ श्वेतपत्र और मानक',
      statThreads: 'हार्डवेयर थ्रेड्स',
      statFps: 'रेंडर FPS',
      statCalls: 'वास्तविक API कॉल्स',
      kpiNodes: 'सत्यापित GraphRAG नोड्स',
      kpiEntropy: 'शैनन एंट्रॉपी H(a)',
      kpiAgency: 'मानव स्वायत्तता का संरक्षण',
      kpiProtocol: 'नैतिक प्रोटोकॉल और समावेश',
      hubTag: 'मांग पर आधारित मॉड्यूलर वास्तुकला',
      hubTitle: 'NEXUS मॉड्यूलर इकोसिस्टम',
      hubDesc: 'नीचे से कोई भी मॉड्यूल चुनें। उच्च क्षमता वाले ग्राफिक्स इंजन केवल समर्पित मार्ग पर जाने पर ही लोड होते हैं।',
      cardAuraTitle: 'AURA Live और समावेशी शिक्षा',
      cardAuraDesc: 'हैंड्स-फ्री निरंतर वॉयस संवाद, साझा सीखने की डायरी और न्यूरोडाइवर्सिटी सहायता।',
      cardAuraCta: 'AURA खोलें →',
      cardCommandTitle: 'Glass-Box कमांड सेंटर और चैट',
      cardCommandDesc: 'विचार श्रृंखला (CoT) चैट के साथ तीनों स्तंभों का एकीकृत संचालन।',
      cardCommandCta: 'कमांड सेंटर खोलें →',
      cardEarthTitle: 'NEXUS Earth और 3D ग्रहीय मानचित्रण',
      cardEarthDesc: '4K उपग्रह चित्र, KML/GeoJSON समर्थन, भूगणितीय पैमाना और Google Earth जैसी सुविधाएं।',
      cardEarthCta: 'अर्थ जियो खोलें →',
      cardNeuralTitle: 'क्रियाविधि व्याख्यात्मकता (MLP)',
      cardNeuralDesc: 'टेंसर प्रवाह और शैनन एंट्रॉपी का वास्तविक समय गणितीय निरीक्षण।',
      cardNeuralCta: 'न्यूरल नेटवर्क जांचें →',
      cardAgentsTitle: 'मल्टी-एजेंट तर्क (DAG)',
      cardAgentsDesc: 'सर्वसम्मति तक पहुँचने के लिए 4 विशेषज्ञ एजेंटों का स्वायत्त समन्वय।',
      cardAgentsCta: 'एजेंट पाइपलाइन चलाएं →',
      cardKnowledgeTitle: 'GraphRAG और लाइव ज्ञान ग्राफ',
      cardKnowledgeDesc: 'विकिपीडिया और Crossref DOI वैज्ञानिक संदर्भों से जुड़ा ज्ञान ग्राफ।',
      cardKnowledgeCta: 'ज्ञान ग्राफ देखें →',
      cardStudioTitle: 'मल्टीमॉडल स्टूडियो और कैलेंडर (.ICS)',
      cardStudioDesc: 'डायनामिक SVG आरेख, मार्कडाउन रिपोर्ट और RFC 5545 कैलेंडर कार्य।',
      cardStudioCta: 'स्टूडियो खोलें →',
      cardProofsTitle: 'औपचारिक प्रमाण और बेंचमार्क',
      cardProofsDesc: 'सम्पूर्ण गणितीय श्वेतपत्र, BibTeX संदर्भ और SHA-256 सत्यापित परीक्षण।',
      cardProofsCta: 'प्रमाण देखें →',
      cardGuideTitle: 'शैक्षणिक गाइड और तकनीकी मैनुअल',
      cardGuideDesc: '100% सत्यापित तथ्यों और संरचित Schema.org SEO के साथ आधिकारिक गाइड।',
      cardGuideCta: 'गाइड पढ़ें →',
      auraTag: 'AURA — Adaptive Understanding & Respectful Agent',
      auraTitle: 'दैनिक साथी और संवेदनशील AI',
      auraDesc: 'Gemini Live की तरह आवाज़ या टेक्स्ट से बात करें। AURA हर दिन आपके साथ सम्मान से सीखती है।',
      auraRole: 'AURA — सजीव संचार एजेंट',
      auraState: 'आज आपसे बात करने और सीखने के लिए तैयार',
      auraVoiceLive: '🎙️ लाइव आवाज़',
      auraVoiceOn: '🔊 आवाज़ चालू',
      auraVoiceOff: '🔈 म्यूट',
      auraUserNameLabel: '👤 आपका नाम:',
      auraStyleLabel: '🧭 मेरा अंदाज़:',
      auraEmotionBadge: '🤝 टोन: सहानुभूति और फोकस',
      auraInputPlaceholder: 'AURA से बात करें (वह हर दिन आपके अनूठे दृष्टिकोण से सीखती है)…',
      auraSendBtn: 'भेजें',
      auraJournalTitle: '📔 पारस्परिक सीखने की डायरी',
      auraJournalClear: 'साफ़ करें',
      auraPhilosophyStrong: '🤝 मानव बहुलता का सिद्धांत:',
      auraPhilosophyBody: 'हर प्राणी दुनिया को अपने अनूठे नज़रिए से समझता है। गरिमा में समान और विविधता में सुरक्षित।',
      auraLearnedLabel: 'AURA ने आपके साथ क्या सीखा',
      ccTag: 'Glass-Box AI नियंत्रण केंद्र',
      ccTitle: 'एकीकृत संज्ञानात्मक और परिचालन संगम',
      ccDesc: 'एक निर्देश भेजें और तीनों स्तंभों को पूर्ण पारदर्शिता के साथ एक साथ कार्य करते देखें।',
      earthTag: 'संप्रभु भू-स्थानिक बुद्धिमत्ता • Google Earth क्षमता',
      earthTitle: 'NEXUS Earth और ग्रहीय बुद्धिमत्ता',
      earthDesc: 'उच्च सटीकता वाला ग्रहीय परिवेश: 4K उपग्रह चित्र, उन्नत भौगोलिक स्थान और AI भूभाग विश्लेषण।',
      earthMenuFile: 'फ़ाइल ▾',
      earthMenuEdit: 'संपादित करें ▾',
      earthMenuView: 'देखें ▾',
      earthMenuAdd: 'जोड़ें ▾',
      earthMenuTools: 'उपकरण ▾',
      earthMenuHelp: 'मदद ▾',
      aboutDesc: 'दुनिया की पहली सहकारी, समावेशी और लेखापरीक्षा योग्य सुपरइंटेलिजेंस परियोजना।',
      aboutTag: 'संस्थागत • संप्रभु घोषणापत्र',
      aboutTitle: 'NEXUS पारिस्थितिकी तंत्र के बारे में',
      adminChainBadge: 'SHA-256 ऑडिट अक्षुण्ण',
      adminGateBtn: '🔐 C2 कमांड सेंटर अनलॉक करें',
      adminGateDesc: 'सार्वजनिक इंटरफ़ेस से अलग संप्रभु कमांड और नियंत्रण केंद्र। अपनी मास्टर कुंजी (NEXUS_ADMIN_KEY) से प्रमाणित करें और खातों, RBAC, एजेंट संज्ञानात्मक हस्तक्षेप, WAF, दुर्भावनापूर्ण इरादे का पता लगाने और Master Kill-Switch का संचालन करें।',
      adminGatePlaceholder: 'व्यवस्थापक मास्टर कुंजी...',
      adminGateTag: 'पूर्ण तकनीकी संप्रभुता',
      adminGateTitle: 'Master C2 Dashboard',
      adminGroupAudit: 'ऑडिट और कानूनी अनुपालन',
      adminGroupDefense: 'रक्षा और संज्ञानात्मक ढाल',
      adminGroupIdentity: 'पहचान और पहुँच',
      adminGroupSupervision: 'कार्यकारी पर्यवेक्षण और AI',
      adminLockBtn: 'कंसोल लॉक करें',
      adminPublicBtn: 'सार्वजनिक प्लेटफ़ॉर्म देखें',
      adminSecHeaderDesc: 'सभी पंजीकृत खातों, VIP ग्राहकों, प्रति उपयोगकर्ता स्वायत्त एजेंटों, वास्तविक समय संज्ञानात्मक हस्तक्षेप, सैंडबॉक्स गार्डरेल, दुर्भावनापूर्ण इरादे के विरुद्ध WAF, MLSecOps और अपरिवर्तनीय क्रिप्टोग्राफ़िक ऑडिट पर अंतिम अधिकार।',
      adminSecHeaderTag: 'संप्रभु कमांड और नियंत्रण (Master C2) • ज़ीरो-ट्रस्ट शासन',
      adminSecHeaderTitle: 'संप्रभु कमांड और नियंत्रण केंद्र',
      adminSidebarHeader: 'कॉर्पोरेट मॉड्यूल',
      adminSidebarSub: 'संप्रभु C2 • v2.6 Enterprise',
      adminSupervisorBtn: 'सर्वोच्च पर्यवेक्षक (/supervisor)',
      adminTabAccounts: '1. खाते, VIP ग्राहक और RBAC',
      adminTabAgents: '2. शासन और Kill-Switch',
      adminTabAudit: '6. अपरिवर्तनीय ऑडिट (SHA-256)',
      adminTabBackups: 'AES-256 बैकअप',
      adminTabDirectives: '8. निर्देश सलाहकार',
      adminTabLennox: '9. LENNOX — संप्रभु संरक्षक',
      adminTabMlsecops: '5. MLSecOps और एंटी-पॉइज़निंग',
      adminTabOrganism: '11. जीवित जीव (विश्व)',
      adminTabOverview: 'अवलोकन और टोपोलॉजी',
      adminTabPentest: 'पेनटेस्ट और औपचारिक प्रमाण',
      adminTabRegulatory: '7. XAI दस्तावेज़ (EU AI Act और LGPD)',
      adminTabSandbox: '3. अलगाव और गार्डरेल (Sandbox)',
      adminTabSupervisor: '10. सर्वोच्च पर्यवेक्षण (HITL)',
      adminTabTelemetry: 'टेलीमेट्री और जूल',
      adminTabTenants: 'खाता और टेनेंट प्रबंधन',
      adminTabWaf: '4. WAF, रडार और बैकअप',
      adminThreatDesc: 'सभी उपयोगकर्ताओं और एजेंटों की बातचीत की वास्तविक समय में निगरानी...',
      adminThreatInspect: '🔍 अलर्ट जाँचें',
      adminThreatSimulate: '🧪 WAF हमले का अनुकरण करें',
      adminThreatTitle: '🚨 दुर्भावनापूर्ण इरादे का रडार और WAF सक्रिय:',
      adminTopTag: 'संप्रभु MASTER C2 कंसोल',
      agentAwaiting: 'MessageBroker के माध्यम से भेजे जाने की प्रतीक्षा…',
      agentBtnRun: 'मल्टी-एजेंट सहमति चलाएँ',
      agentConsensusTitle: 'सत्यापित औपचारिक सहमति निर्णय',
      agentsDesc: 'चार संज्ञानात्मक व्यक्तित्व (Planner, Critic, Executor, Verifier) औपचारिक सत्यापन और स्थायी बस के साथ काम करते हैं।',
      agentsTag: 'मल्टी-एजेंट सहमति और LangGraph ऑर्केस्ट्रेशन',
      agentsTitle: 'स्थायी मेल कतारों वाला स्वायत्त मल्टी-एजेंट ग्राफ',
      articlesDesc: 'सहकर्मी-समीक्षित तकनीकी प्रकाशन जो glass-box वास्तुकला और नैतिक अनुपालन का दस्तावेज़ीकरण करते हैं।',
      articlesTag: 'वैज्ञानिक पुस्तकालय और वरिष्ठ तकनीकी लेख',
      articlesTitle: 'अग्रणी लेख और अंतर्दृष्टि केंद्र',
      assistantDesc: 'वेक्टर SVG प्रस्तुतियों, वैज्ञानिक इन्फोग्राफिक्स और समावेशी साहित्य का स्वायत्त निर्माण।',
      assistantTag: 'मल्टीमॉडल स्टूडियो और स्लाइड संश्लेषण',
      assistantTitle: 'रचनात्मक और वृत्तचित्र स्टूडियो',
      auraChipDiversity: '🦋 दृष्टिकोणों की विविधता और सम्मान',
      auraChipPerspective: '🔄 दूसरे कोण से आज़माएँ (1% → 100%)',
      auraChipPipa: '📍 पिपा बीच के रेस्तरां',
      auraChipUniverse: '🌌 मज़ेदार तरीके से ब्रह्मांड',
      auraListening: '🎙️ AURA अभी आपको लगातार सुन रही है (खुलकर बोलें)...',
      auraLiveBtnStart: '🎙️ लाइव बातचीत शुरू करें',
      auraLiveBtnStop: '🔴 रोकें',
      auraReady: 'आज आपसे बात करने और सीखने के लिए तैयार ✨',
      auraSpeaking: 'AURA प्राकृतिक, स्वागतपूर्ण आवाज़ में उत्तर दे रही है...',
      faqA1: 'आपका सारा डेटा सैन्य-ग्रेड AES-256-GCM से एन्क्रिप्ट किया जाता है। कोई डेटा तीसरे पक्ष के साथ साझा या बेचा नहीं जाता, LGPD और EU AI Act के सख्त अनुपालन में।',
      faqA2: 'यह एक खुली, लेखापरीक्षा योग्य वास्तुकला है जहाँ आप प्रत्येक उत्तर के तर्क, ध्यान भार और सत्यापित स्रोतों को ठीक से देख सकते हैं — कोई ब्लैक बॉक्स नहीं।',
      faqA3: 'AURA आवाज़ और पाठ के माध्यम से निरंतर संचार की एक सहानुभूतिपूर्ण साथी है, जो संज्ञानात्मक विविधता (ASD) के अनुकूल है और सहानुभूतिपूर्ण शिक्षाशास्त्र द्वारा निर्देशित है।',
      faqA4: 'NEXUS Earth Google Earth Pro और Web के साथ पूर्ण कार्यात्मक समानता प्रदान करता है, KML/GeoJSON आयात-निर्यात, भूगणितीय मापन और उपग्रह विश्लेषण सहित।',
      faqA5: 'एजेंट पैनल में एक निर्देश भेजें, और Planner, Critic, Executor और Verifier स्थायी कतारों के माध्यम से सहयोग करके एक आधारित सहमति निर्णय पर पहुँचेंगे।',
      faqA6: 'हम संस्थागत पारदर्शिता, ज़ीरो-ट्रस्ट गुमनामीकरण और SHA-256 द्वारा पता लगाने योग्य क्रिप्टोग्राफ़िक पासपोर्ट के सबसे सख्त वैश्विक मानकों का पालन करते हैं।',
      faqDesc: 'गोपनीयता, सुरक्षा, संप्रभुता और प्लेटफ़ॉर्म के उपयोग के बारे में वह सब कुछ जो आपको जानना चाहिए।',
      faqQ1: 'NEXUS मेरे डेटा और गोपनीयता की सुरक्षा कैसे करता है?',
      faqQ2: 'सहकारी Glass-Box सुपरइंटेलिजेंस क्या है?',
      faqQ3: 'AURA Live कैसे काम करती है?',
      faqQ4: 'क्या Earth Geo मॉड्यूल Google Earth की जगह लेता है?',
      faqQ5: 'मल्टी-एजेंट DAG सहमति का उपयोग कैसे करूँ?',
      faqQ6: 'प्लेटफ़ॉर्म संस्थागत शर्तों और गोपनीयता को कैसे संभालता है?',
      faqTag: 'सहायता केंद्र और अक्सर पूछे जाने वाले प्रश्न',
      faqTitle: 'अक्सर पूछे जाने वाले प्रश्न (FAQ)',
      guideDesc: 'NEXUS की सभी सुविधाओं और बुद्धिमत्ताओं का सुरक्षित उपयोग करने के लिए पूर्ण चरण-दर-चरण मार्गदर्शिका।',
      guideTag: 'आधिकारिक उपयोगकर्ता नियमावली और शासन',
      guideTitle: 'प्लेटफ़ॉर्म निर्देश और दिशानिर्देश नियमावली',
      mobileMenu: 'मेनू',
      neuralDesc: 'ध्यान भार और एंट्रॉपी विचलन का वास्तविक समय में परत-दर-परत जीवंत निरीक्षण।',
      neuralTag: 'यांत्रिक व्याख्यात्मकता और सूचना सिद्धांत',
      neuralTitle: 'टेंसर और शैनन एंट्रॉपी निगरानी',
      pwaAppInstalled: '✅ ऐप इंस्टॉल हो गया',
      pwaInstallApp: '📲 ऐप इंस्टॉल करें',
      researchDesc: 'हाइब्रिड 128D वेक्टर इंडेक्सिंग, अर्थगत खोज और औपचारिक Crossref DOI उद्धरण।',
      researchTag: 'वैज्ञानिक अनुसंधान केंद्र और GraphRAG HNSW',
      researchTitle: 'वेक्टर ज्ञान आधार और सहकर्मी-समीक्षित लेख',
    }
  };

  
  /**
   * Universal translation lookup function for dynamic scripts and templates
   */
  function t(key, defaultFallback = '') {
    const langDict = TRANSLATIONS[currentLang] || TRANSLATIONS['pt'] || {};
    if (langDict[key] !== undefined) return langDict[key];
    const enDict = TRANSLATIONS['en'] || {};
    if (enDict[key] !== undefined) return enDict[key];
    const ptDict = TRANSLATIONS['pt'] || {};
    if (ptDict[key] !== undefined) return ptDict[key];
    return defaultFallback !== undefined ? defaultFallback : key;
  }

  /**
   * Universal Declarative DOM Translation Engine
   * Automatically inspects any DOM root (document or dynamically mounted sub-tree)
   * and applies localized text, HTML, placeholder, title, and aria attributes.
   */
  // C3: dicionário com fallback idioma atual -> inglês -> português.
  // Uma chave ausente no idioma atual cai para en/pt em vez de sumir em silêncio.
  function dictWithFallback(lang) {
    return Object.assign({}, TRANSLATIONS['pt'] || {}, TRANSLATIONS['en'] || {}, TRANSLATIONS[lang] || {});
  }

  function translateDom(root = document) {
    if (!root) return;
    const currentDict = dictWithFallback(currentLang);

    // 1. Text content via [data-i18n]
    root.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (currentDict[key] !== undefined) {
        el.textContent = currentDict[key];
      }
    });

    // 2. HTML content via [data-i18n-html]
    root.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (currentDict[key] !== undefined) {
        el.innerHTML = currentDict[key];
      }
    });

    // 3. Placeholders via [data-i18n-placeholder]
    root.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (currentDict[key] !== undefined) {
        el.placeholder = currentDict[key];
      }
    });

    // 4. Tooltips via [data-i18n-title]
    root.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (currentDict[key] !== undefined) {
        el.title = currentDict[key];
      }
    });

    // 5. Accessibility via [data-i18n-aria]
    root.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      if (currentDict[key] !== undefined) {
        el.setAttribute('aria-label', currentDict[key]);
      }
    });
  }

  /**
   * Translates Admin Console (admin.html) elements
   */
  function applyAdminTranslations(tDict) {
    if (!tDict) return;
    const ptFallback = TRANSLATIONS['pt'] || {};
    const safeStr = (val, fb = '') => (typeof val === 'string' && val.trim() !== '') ? val : fb;

    const chainText = safeStr(tDict.adminChainBadge, safeStr(ptFallback.adminChainBadge, 'AUDITORIA SHA-256 ÍNTEGRA'));
    updateElementText('c2-chain-badge', chainText);
    
    // Top Bar buttons
    const supText = safeStr(tDict.adminSupervisorBtn, safeStr(ptFallback.adminSupervisorBtn, 'Supervisor Supremo (/supervisor)'));
    const supLink = document.getElementById('c2-supervisor-text');
    if (supLink) {
      supLink.textContent = supText;
    } else {
      const supA = document.querySelector('a[href="/supervisor"]');
      if (supA) {
        supA.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:4px"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>${supText}`;
      }
    }

    const pubLink = document.querySelector('a[href="/"]');
    if (pubLink && document.getElementById('security')) {
      pubLink.textContent = safeStr(tDict.adminPublicBtn, safeStr(ptFallback.adminPublicBtn, 'Ver Plataforma Pública'));
    }
    updateElementText('admin-logout-btn', safeStr(tDict.adminLockBtn, safeStr(ptFallback.adminLockBtn, 'Bloquear Console')));

    // Login Gate
    const gateTag = document.querySelector('#admin-auth-gate .section-tag');
    if (gateTag) gateTag.textContent = safeStr(tDict.adminGateTag, safeStr(ptFallback.adminGateTag, 'Soberania Técnica Absoluta'));
    const gateTitle = document.querySelector('#admin-auth-gate h2');
    if (gateTitle) gateTitle.textContent = safeStr(tDict.adminGateTitle, safeStr(ptFallback.adminGateTitle, 'Master C2 Dashboard'));
    const gateDesc = document.querySelector('#admin-auth-gate p');
    if (gateDesc) gateDesc.textContent = safeStr(tDict.adminGateDesc, safeStr(ptFallback.adminGateDesc, 'Centro de Comando e Controle Soberano isolado da interface pública.'));
    const passInp = document.getElementById('admin-pass-input');
    if (passInp) passInp.placeholder = safeStr(tDict.adminGatePlaceholder, safeStr(ptFallback.adminGatePlaceholder, 'Chave Mestra de Administradora...'));
    updateElementText('admin-login-btn', safeStr(tDict.adminGateBtn, safeStr(ptFallback.adminGateBtn, '🔐 Desbloquear Centro de Comando C2')));

    // Sidebar 10 Pillars
    const sidebarHeader = document.querySelector('.c2-sidebar-header-title');
    if (sidebarHeader) sidebarHeader.textContent = safeStr(tDict.adminSidebarHeader, safeStr(ptFallback.adminSidebarHeader, 'MÓDULOS CORPORATIVOS'));
    const sidebarSub = document.querySelector('.c2-sidebar-header-sub');
    if (sidebarSub) sidebarSub.textContent = safeStr(tDict.adminSidebarSub, safeStr(ptFallback.adminSidebarSub, 'Soberano C2 • v2.6 Enterprise'));

    const tabMap = {
      'tab-accounts': safeStr(tDict.adminTabAccounts, safeStr(ptFallback.adminTabAccounts, '1. Contas, Clientes VIP & RBAC')),
      'tab-agents': safeStr(tDict.adminTabAgents, safeStr(ptFallback.adminTabAgents, '2. Governança & Kill-Switch')),
      'tab-sandbox': safeStr(tDict.adminTabSandbox, safeStr(ptFallback.adminTabSandbox, '3. Isolamento & Guardrails (Sandbox)')),
      'tab-waf': safeStr(tDict.adminTabWaf, safeStr(ptFallback.adminTabWaf, '4. WAF, Radar & Backups')),
      'tab-mlsecops': safeStr(tDict.adminTabMlsecops, safeStr(ptFallback.adminTabMlsecops, '5. MLSecOps & Anti-Poisoning')),
      'tab-audit': safeStr(tDict.adminTabAudit, safeStr(ptFallback.adminTabAudit, '6. Auditoria Imutável (SHA-256)')),
      'tab-regulatory': safeStr(tDict.adminTabRegulatory, safeStr(ptFallback.adminTabRegulatory, '7. Dossiês XAI (EU AI Act & LGPD)')),
      'tab-directives': safeStr(tDict.adminTabDirectives, safeStr(ptFallback.adminTabDirectives, '8. Conselheiro de Diretrizes')),
      'tab-lennox': safeStr(tDict.adminTabLennox, safeStr(ptFallback.adminTabLennox, '9. LENNOX — Guardião Soberano')),
      'tab-supervisor': safeStr(tDict.adminTabSupervisor, safeStr(ptFallback.adminTabSupervisor, '10. Supervisão Suprema (HITL)')),
      'tab-organism': safeStr(tDict.adminTabOrganism, safeStr(ptFallback.adminTabOrganism, '11. Organismo Vivo (Mundo)')),
      // Aliases
      'pane-overview': safeStr(tDict.adminTabAccounts, safeStr(ptFallback.adminTabAccounts, '1. Contas, Clientes VIP & RBAC')),
      'pane-tenants': safeStr(tDict.adminTabAccounts, safeStr(ptFallback.adminTabAccounts, '1. Contas, Clientes VIP & RBAC')),
      'pane-agents': safeStr(tDict.adminTabAgents, safeStr(ptFallback.adminTabAgents, '2. Governança & Kill-Switch')),
      'pane-waf': safeStr(tDict.adminTabWaf, safeStr(ptFallback.adminTabWaf, '4. WAF, Radar & Backups')),
      'pane-pentest': safeStr(tDict.adminTabSandbox, safeStr(ptFallback.adminTabSandbox, '3. Isolamento & Guardrails (Sandbox)')),
      'pane-backups': safeStr(tDict.adminTabWaf, safeStr(ptFallback.adminTabWaf, '4. WAF, Radar & Backups')),
      'pane-telemetry': safeStr(tDict.adminTabMlsecops, safeStr(ptFallback.adminTabMlsecops, '5. MLSecOps & Anti-Poisoning')),
      'pane-audit': safeStr(tDict.adminTabAudit, safeStr(ptFallback.adminTabAudit, '6. Auditoria Imutável (SHA-256)')),
      'pane-lennox': safeStr(tDict.adminTabLennox, safeStr(ptFallback.adminTabLennox, '9. LENNOX — Guardião Soberano')),
      'pane-supervisor': safeStr(tDict.adminTabSupervisor, safeStr(ptFallback.adminTabSupervisor, '10. Supervisão Suprema (HITL)')),
      'pane-organism': safeStr(tDict.adminTabOrganism, safeStr(ptFallback.adminTabOrganism, '11. Organismo Vivo (Mundo)'))
    };

    document.querySelectorAll('.c2-enterprise-sidebar .c2-tab-btn').forEach(btn => {
      const tab = btn.getAttribute('data-tab');
      const label = tabMap[tab];
      if (typeof label === 'string' && label) {
        const span = btn.querySelector('.tab-text') || btn.querySelector('span:not(.tab-icon):not(.active-dot):not(.c2-sub-count)');
        if (span) span.textContent = label;
      }
    });

    // Sidebar Category Headings
    // C8: cabeçalhos de grupo do admin via dicionário (adminGroup*), com fallback pt.
    const groupTitles = document.querySelectorAll('.c2-nav-group-title');
    if (groupTitles && groupTitles.length >= 4) {
      groupTitles[0].textContent = safeStr(tDict.adminGroupIdentity, safeStr(ptFallback.adminGroupIdentity, 'IDENTIDADE & ACESSO'));
      groupTitles[1].textContent = safeStr(tDict.adminGroupDefense, safeStr(ptFallback.adminGroupDefense, 'DEFESA & BLINDAGEM COGNITIVA'));
      groupTitles[2].textContent = safeStr(tDict.adminGroupAudit, safeStr(ptFallback.adminGroupAudit, 'AUDITORIA & CONFORMIDADE LEGAL'));
      groupTitles[3].textContent = safeStr(tDict.adminGroupSupervision, safeStr(ptFallback.adminGroupSupervision, 'SUPERVISÃO EXECUTIVA & IA'));
    }

    // Threat Banner
    const threatTitle = document.querySelector('#c2-threat-banner strong');
    if (threatTitle) threatTitle.textContent = safeStr(tDict.adminThreatTitle, safeStr(ptFallback.adminThreatTitle, '🚨 RADAR DE MÁS INTENÇÕES & WAF ATIVO:'));
    const threatDesc = document.getElementById('c2-latest-threat-text');
    if (threatDesc && !threatDesc.getAttribute('data-has-custom-threat')) {
      threatDesc.textContent = safeStr(tDict.adminThreatDesc, safeStr(ptFallback.adminThreatDesc, 'Monitorando todas as interações de usuários e agentes em tempo real...'));
    }
    updateElementText('c2-sim-attack-btn', safeStr(tDict.adminThreatSimulate, safeStr(ptFallback.adminThreatSimulate, '🧪 Simular Ataque ao WAF')));
    updateElementText('c2-jump-threats-btn', safeStr(tDict.adminThreatInspect, safeStr(ptFallback.adminThreatInspect, '🔍 Inspecionar Alertas')));

    // Section Header
    const secTag = document.querySelector('#security .section-tag');
    if (secTag) secTag.textContent = safeStr(tDict.adminSecHeaderTag, safeStr(ptFallback.adminSecHeaderTag, 'Comando & Controle Soberano (Master C2) • Governança Zero-Trust'));
    const secTitle = document.querySelector('#security .section-title');
    if (secTitle) secTitle.textContent = safeStr(tDict.adminSecHeaderTitle, safeStr(ptFallback.adminSecHeaderTitle, 'Centro de Comando e Controle Soberano'));
    const secDesc = document.querySelector('#security .section-desc');
    if (secDesc) secDesc.textContent = safeStr(tDict.adminSecHeaderDesc, safeStr(ptFallback.adminSecHeaderDesc, 'Autoridade final sobre todas as contas cadastradas, clientes VIP, agentes autônomos por usuário, intervenção cognitiva em tempo real, sandbox guardrails, WAF contra más intenções, MLSecOps e auditoria criptográfica imutável.'));
  }

  function updateElementText(id, text) {
    const el = document.getElementById(id);
    if (el && typeof text === 'string') el.textContent = text;
  }

  function updateElementHtml(id, html) {
    const el = document.getElementById(id);
    if (el && typeof html === 'string') el.innerHTML = html;
  }

  function renderDropdownMenu() {
    const menu = document.getElementById('lang-dropdown-menu');
    if (!menu) return;

    const t = dictWithFallback(currentLang);
    let html = `
      <div class="lang-dropdown-header" style="font-size:0.72rem;color:var(--text-muted);padding:0.4rem 0.5rem;border-bottom:1px solid rgba(255,255,255,0.08);margin-bottom:0.35rem;display:flex;align-items:center;justify-content:space-between;">
        <span>🌐 ${t.autoDetectedBadge || 'Selecione o Idioma'}</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:2px;">
    `;

    for (const [key, langObj] of Object.entries(SUPPORTED_LANGS)) {
      const isSelected = key === currentLang;
      html += `
        <button class="lang-dropdown-item ${isSelected ? 'active' : ''}" data-lang-code="${key}" style="display:flex;align-items:center;justify-content:space-between;width:100%;padding:0.45rem 0.65rem;border:none;background:${isSelected ? 'rgba(0,245,255,0.18)' : 'transparent'};color:${isSelected ? 'var(--cyan)' : '#e2e8f0'};border-radius:6px;cursor:pointer;font-size:0.83rem;text-align:left;transition:all 0.15s ease;">
          <span style="display:flex;align-items:center;gap:0.5rem;">
            <span style="font-size:1.1rem;line-height:1;">${langObj.flag}</span>
            <strong style="font-weight:${isSelected ? '600' : '400'}">${langObj.native}</strong>
          </span>
          <span style="font-size:0.72rem;color:var(--text-muted);opacity:0.8;">${langObj.label}</span>
        </button>
      `;
    }

    html += `</div>`;
    menu.innerHTML = html;

    menu.querySelectorAll('.lang-dropdown-item').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const code = btn.getAttribute('data-lang-code');
        if (code && SUPPORTED_LANGS[code]) {
          applyLanguage(code);
          closeDropdown();
        }
      });
    });
  }

  function closeDropdown() {
    const menu = document.getElementById('lang-dropdown-menu');
    const btn = document.getElementById('lang-toggle-btn');
    if (menu) menu.style.display = 'none';
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  function toggleDropdown(e) {
    if (e) e.stopPropagation();
    const menu = document.getElementById('lang-dropdown-menu');
    const btn = document.getElementById('lang-toggle-btn');
    if (!menu) return;
    const isHidden = menu.style.display === 'none' || !menu.style.display;
    if (isHidden) {
      renderDropdownMenu();
      menu.style.display = 'block';
      if (btn) btn.setAttribute('aria-expanded', 'true');
    } else {
      closeDropdown();
    }
  }

  function applyLanguage(lang) {
    if (!SUPPORTED_LANGS[lang]) lang = 'en';
    currentLang = lang;
    try {
      localStorage.setItem('nexus_lang', currentLang);
    } catch (_) {}

    const langConfig = SUPPORTED_LANGS[currentLang];
    const t = dictWithFallback(currentLang);

    // Document HTML Lang & Direction (RTL support for Arabic, LTR for others)
    document.documentElement.lang = currentLang;
    document.documentElement.dir = langConfig.dir || 'ltr';

    // 1. Navbar Language Button
    const langBtn = document.getElementById('lang-toggle-btn');
    const langCodeEl = document.getElementById('current-lang-code');
    if (langCodeEl) {
      langCodeEl.textContent = `${langConfig.flag} ${langConfig.label}`;
    } else if (langBtn) {
      langBtn.innerHTML = `
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
        <span>${langConfig.flag} ${langConfig.label}</span>
      `;
    }
    if (langBtn) {
      langBtn.title = `${t.langTitle} • ${langConfig.native} (${langConfig.region})`;
    }

    // 2. Navigation Route Icons
    const ROUTE_ICONS = {
      home: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
      aura: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 3v3m0 12v3M3 12h3m12 0h3"/></svg>`,
      'command-center': `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
      earth: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
      neural: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="12" r="3"/><line x1="8.5" y1="7.5" x2="15.5" y2="10.5"/><line x1="8.5" y1="16.5" x2="15.5" y2="13.5"/></svg>`,
      agents: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><line x1="12" y1="7" x2="12" y2="11"/><line x1="8" y1="16" x2="8.01" y2="16"/><line x1="16" y1="16" x2="16.01" y2="16"/></svg>`,
      supervisor: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`,
      knowledge: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
      studio: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
      proofs: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
      guide: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
      articles: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
      faq: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
      about: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`
    };

    // 3. Navigation Bar & Mobile Drawer Links
    const navLinks = document.querySelectorAll('.nav-links .nav-link, #mobile-drawer .nav-link');
    navLinks.forEach(link => {
      const route = link.getAttribute('data-route-link');
      const icon = ROUTE_ICONS[route] || '';
      let text = '';
      if (route === 'home') text = t.navHome;
      else if (route === 'aura') text = t.navAura;
      else if (route === 'command-center') text = t.navCommand;
      else if (route === 'earth') text = t.navEarth;
      else if (route === 'neural') text = t.navNeural;
      else if (route === 'agents') text = t.navAgents;
      else if (route === 'supervisor') text = t.navSupervisor;
      else if (route === 'knowledge') text = t.navKnowledge;
      else if (route === 'studio') text = t.navStudio;
      else if (route === 'proofs') text = t.navProofs;
      else if (route === 'guide') text = t.navGuide;
      else if (route === 'articles') text = t.navArticles;
      else if (route === 'faq') text = t.navFaq;
      else if (route === 'about') text = t.navAbout;

      if (text) {
        const cleanText = text.replace(/^[^\w\s\u00C0-\u00FF\u0600-\u06FF\u4E00-\u9FFF\u3040-\u309F\u30A0-\u30FF\u0400-\u04FF\u0900-\u097F]+\s*/, '');
        link.innerHTML = `${icon}<span>${cleanText}</span>`;
      }
    });

    // 4. Action Buttons
    updateElementText('pwa-install-btn', t.navInstallApp);
    updateElementText('key-btn', t.navApiKey);
    const navAuthBtn = document.getElementById('nav-auth-btn');
    if (navAuthBtn && !navAuthBtn.textContent.includes('(') && !navAuthBtn.textContent.includes('🟢')) {
      navAuthBtn.textContent = t.navSignIn;
    }

    const keyStatus = document.getElementById('key-status');
    if (keyStatus) {
      if (keyStatus.classList.contains('demo')) keyStatus.textContent = t.keyStatusDemo;
      else if (keyStatus.classList.contains('live')) keyStatus.textContent = t.keyStatusActive;
    }

    // 5. Hero Section
    updateElementText('hero-badge-text', t.heroBadge);
    updateElementText('hero-title-1', t.heroTitle1);
    updateElementText('hero-title-2', t.heroTitle2);
    updateElementText('hero-desc-text', t.heroDesc);
    updateElementText('hero-aura-btn', t.heroAuraBtn);
    updateElementText('hero-launch-btn-text', t.heroLaunchBtn);
    updateElementText('hero-bench-btn', t.heroBenchBtn);

    // 6. KPI Strip
    const kpiCards = document.querySelectorAll('.exec-telemetry-strip .exec-kpi-card');
    if (kpiCards.length >= 4) {
      const spans = [t.kpiNodes, t.kpiEntropy, t.kpiAgency, t.kpiProtocol];
      kpiCards.forEach((card, idx) => {
        const s = card.querySelector('span');
        if (s && spans[idx]) s.textContent = spans[idx];
      });
    }

    // 7. Executive Modular Hub
    const execHeader = document.querySelector('#home-exec-dashboard .section-header');
    if (execHeader) {
      const tag = execHeader.querySelector('.section-tag');
      const title = execHeader.querySelector('.section-title');
      const desc = execHeader.querySelector('.section-desc');
      if (tag) tag.textContent = t.hubTag;
      if (title) title.textContent = t.hubTitle;
      if (desc) desc.textContent = t.hubDesc;
    }

    const cardsMap = {
      'aura': { title: t.cardAuraTitle, desc: t.cardAuraDesc, cta: t.cardAuraCta },
      'command-center': { title: t.cardCommandTitle, desc: t.cardCommandDesc, cta: t.cardCommandCta },
      'earth': { title: t.cardEarthTitle, desc: t.cardEarthDesc, cta: t.cardEarthCta },
      'neural': { title: t.cardNeuralTitle, desc: t.cardNeuralDesc, cta: t.cardNeuralCta },
      'agents': { title: t.cardAgentsTitle, desc: t.cardAgentsDesc, cta: t.cardAgentsCta },
      'knowledge': { title: t.cardKnowledgeTitle, desc: t.cardKnowledgeDesc, cta: t.cardKnowledgeCta },
      'studio': { title: t.cardStudioTitle, desc: t.cardStudioDesc, cta: t.cardStudioCta },
      'proofs': { title: t.cardProofsTitle, desc: t.cardProofsDesc, cta: t.cardProofsCta },
      'guide': { title: t.cardGuideTitle, desc: t.cardGuideDesc, cta: t.cardGuideCta }
    };

    document.querySelectorAll('.exec-module-card').forEach(card => {
      const route = card.getAttribute('data-goto-route');
      const d = cardsMap[route];
      if (d) {
        const titleEl = card.querySelector('.exec-card-title');
        const descEl = card.querySelector('.exec-card-desc');
        const ctaEl = card.querySelector('.exec-card-cta');
        if (titleEl) titleEl.textContent = d.title;
        if (descEl) descEl.textContent = d.desc;
        if (ctaEl) ctaEl.textContent = d.cta;
      }
    });

    // 8. AURA Live Interface
    const auraHeader = document.querySelector('#companion .section-header');
    if (auraHeader) {
      const tag = auraHeader.querySelector('.section-tag');
      const title = auraHeader.querySelector('.section-title');
      const desc = auraHeader.querySelector('.section-desc');
      if (tag) tag.textContent = t.auraTag;
      if (title) title.textContent = t.auraTitle;
      if (desc) desc.textContent = t.auraDesc;
    }

    const auraInput = document.getElementById('aura-input');
    if (auraInput) auraInput.placeholder = t.auraInputPlaceholder;
    updateElementText('aura-send-btn', t.auraSendBtn);
    updateElementText('aura-state-label', t.auraState);
    updateElementText('aura-emotion-badge', t.auraEmotionBadge);

    const banner = document.querySelector('.aura-philosophy-banner');
    if (banner) {
      banner.innerHTML = `<strong>${t.auraPhilosophyStrong}</strong><br/>${t.auraPhilosophyBody}`;
    }

    // 9. Command Center Section Header
    const ccHeader = document.querySelector('#command-center .section-header');
    if (ccHeader) {
      const tag = ccHeader.querySelector('.section-tag');
      const title = ccHeader.querySelector('.section-title');
      const desc = ccHeader.querySelector('.section-desc');
      if (tag) tag.textContent = t.ccTag;
      if (title) title.textContent = t.ccTitle;
      if (desc) desc.textContent = t.ccDesc;
    }

    // 10. Earth Geo Section & Menu Bar
    const earthSection = document.getElementById('earth');
    if (earthSection) {
      const earthTag = earthSection.querySelector('.section-tag');
      const earthTitle = earthSection.querySelector('.section-title');
      const earthDesc = earthSection.querySelector('.section-desc');
      if (earthTag) earthTag.textContent = t.earthTag;
      if (earthTitle) earthTitle.textContent = t.earthTitle;
      if (earthDesc) earthDesc.textContent = t.earthDesc;

      const menuButtons = earthSection.querySelectorAll('.earth-menu-btn');
      menuButtons.forEach(btn => {
        const m = btn.getAttribute('data-menu');
        if (m === 'file') btn.textContent = t.earthMenuFile;
        else if (m === 'edit') btn.textContent = t.earthMenuEdit;
        else if (m === 'view') btn.textContent = t.earthMenuView;
        else if (m === 'add') btn.textContent = t.earthMenuAdd;
        else if (m === 'tools') btn.textContent = t.earthMenuTools;
        else if (m === 'help') btn.textContent = t.earthMenuHelp;
      });
    }

    // Dispatch custom event for submodules (AURA, Earth, etc.)
    translateDom(document);
    applyAdminTranslations(t);
    applyMobileTranslations(t, currentLang);
    
    // Mobile Bottom Dock Labels
    const dockItems = document.querySelectorAll('.mobile-bottom-dock .dock-item');
    dockItems.forEach(item => {
      const route = item.getAttribute('data-route-link');
      const small = item.querySelector('small');
      if (small) {
        if (route === 'home') small.textContent = t.navHome || 'Home';
        else if (route === 'aura') small.textContent = t.navAura || 'AURA';
        else if (route === 'earth') small.textContent = t.navEarth || 'Earth';
        else if (route === 'command-center') small.textContent = t.navCommand || 'Comando';
        else if (item.id === 'dock-btn-menu') small.textContent = t.mobileMenu || 'Menu';
      }
    });

    applyDeepSectionTranslations(t);

    window.dispatchEvent(new CustomEvent('nexus:languageChanged', { 
      detail: { 
        lang: currentLang, 
        config: langConfig, 
        translations: t 
      } 
    }));
  }

  function init() {
    if (_i18nInited) return; // C1: segundo init() não religa o handler do seletor
    _i18nInited = true;
    const langBtn = document.getElementById('lang-toggle-btn');
    if (langBtn) {
      langBtn.addEventListener('click', toggleDropdown);
    }

    document.addEventListener('click', (e) => {
      const wrapper = document.querySelector('.lang-selector-container');
      if (wrapper && !wrapper.contains(e.target)) {
        closeDropdown();
      }
    });

    applyLanguage(currentLang);
  }

  
  
  function applyMobileTranslations(tDict, langCode) {
    if (!tDict) return;
    const ptFallback = TRANSLATIONS['pt'] || {};
    const safe = (val, fb = '') => (typeof val === 'string' && val.trim() !== '') ? val : fb;

    // 1. Posture & Action Pills in AURA Live HUD
    const btnSofa = document.getElementById('btn-pose-sofa');
    if (btnSofa) btnSofa.textContent = safe(tDict.poseSofa, ptFallback.poseSofa);

    const btnCoffee = document.getElementById('btn-pose-coffee');
    if (btnCoffee) btnCoffee.textContent = safe(tDict.poseCoffee, ptFallback.poseCoffee);

    const btnWindow = document.getElementById('btn-pose-window');
    if (btnWindow) btnWindow.textContent = safe(tDict.poseWindow, ptFallback.poseWindow);

    const btnClose = document.getElementById('btn-pose-screen-close');
    if (btnClose) btnClose.textContent = safe(tDict.poseClose, ptFallback.poseClose);

    const btnDuplex = document.getElementById('btn-aura-duplex');
    if (btnDuplex) btnDuplex.textContent = safe(tDict.poseDuplex, ptFallback.poseDuplex);

    // 2. History & Clear Buttons
    const btnHist = document.getElementById('btn-toggle-aura-history');
    if (btnHist) {
      const countEl = document.getElementById('aura-chat-history-count');
      const count = countEl ? countEl.textContent : '0';
      btnHist.innerHTML = '<span>' + safe(tDict.historyBtn, ptFallback.historyBtn) + '</span> <span id="aura-chat-history-count" style="background: rgba(56,189,248,0.25); font-weight: 700; padding: 1px 6px; border-radius: 8px; font-size: 0.65rem;">' + count + '</span>';
    }

    const btnClear = document.getElementById('btn-clear-aura-history');
    if (btnClear) btnClear.textContent = safe(tDict.clearBtn, ptFallback.clearBtn);

    const btnBack1 = document.getElementById('btn-back-to-aura');
    if (btnBack1) btnBack1.textContent = safe(tDict.backToAura, ptFallback.backToAura);

    const btnBack2 = document.getElementById('btn-back-to-aura-bottom');
    if (btnBack2) btnBack2.textContent = '✨ ' + safe(tDict.backToAura, ptFallback.backToAura).replace(/^←\s*/, '');

    // 3. Status text & initial caption
    const statusText = document.getElementById('aura-live-status-text');
    if (statusText && (!statusText.dataset.custom || statusText.dataset.custom === '0')) {
      statusText.textContent = safe(tDict.mascotSanctuary, ptFallback.mascotSanctuary);
    }

    const captionBox = document.getElementById('aura-live-caption-box');
    if (captionBox && (!captionBox.dataset.interacted || captionBox.dataset.interacted === '0')) {
      captionBox.innerHTML = safe(tDict.auraGreetingDefault, ptFallback.auraGreetingDefault);
    }

    // 4. Input placeholder
    const liveInput = document.getElementById('aura-live-input');
    if (liveInput) {
      liveInput.placeholder = safe(tDict.auraInputPlaceholder, ptFallback.auraInputPlaceholder);
    }

    // 5. Mobile Bottom Dock
    const dockHome = document.querySelector('#dock-home .dock-item-label');
    if (dockHome) dockHome.textContent = safe(tDict.dockHome, ptFallback.dockHome);

    const dockAuraLive = document.querySelector('#dock-aura-live .dock-item-label');
    if (dockAuraLive) dockAuraLive.textContent = safe(tDict.dockAuraLive, ptFallback.dockAuraLive);

    const dockChat = document.querySelector('#dock-aura .dock-item-label');
    if (dockChat) dockChat.textContent = safe(tDict.dockChat, ptFallback.dockChat);

    const dockAgents = document.querySelector('#dock-agents .dock-item-label');
    if (dockAgents) dockAgents.textContent = safe(tDict.dockAgents, ptFallback.dockAgents);

    const dockGraphrag = document.querySelector('#dock-graphrag .dock-item-label');
    if (dockGraphrag) dockGraphrag.textContent = safe(tDict.dockGraphrag, ptFallback.dockGraphrag);

    const dockSettings = document.querySelector('#dock-settings .dock-item-label');
    if (dockSettings) dockSettings.textContent = safe(tDict.dockSettings, ptFallback.dockSettings);
  }

  function applyDeepSectionTranslations(t) {
    if (!t) return;

    function updateSectionHeader(sectionId, tag, title, desc) {
      const sec = document.getElementById(sectionId);
      if (!sec) return;
      const h = sec.querySelector('.section-header');
      if (!h) return;
      const tagEl = h.querySelector('.section-tag');
      const titleEl = h.querySelector('.section-title');
      const descEl = h.querySelector('.section-desc');
      if (tagEl && tag) tagEl.textContent = tag;
      if (titleEl && title) titleEl.textContent = title;
      if (descEl && desc) descEl.textContent = desc;
    }

    // 11. Neural Network Section
    updateSectionHeader('neural', t.neuralTag, t.neuralTitle, t.neuralDesc);

    // 12. Multi-Agent DAG Section
    updateSectionHeader('agents', t.agentsTag, t.agentsTitle, t.agentsDesc);

    // 13. Research Hub & GraphRAG
    updateSectionHeader('research', t.researchTag, t.researchTitle, t.researchDesc);

    // 14. Assistant & Slide Studio
    updateSectionHeader('assistant', t.assistantTag, t.assistantTitle, t.assistantDesc);

    // 15. User Guide & Governance
    updateSectionHeader('guide', t.guideTag, t.guideTitle, t.guideDesc);

    // 16. Articles Central
    updateSectionHeader('articles', t.articlesTag, t.articlesTitle, t.articlesDesc);

    // 17. FAQ Central
    updateSectionHeader('faq', t.faqTag, t.faqTitle, t.faqDesc);

    // 18. About Manifesto
    updateSectionHeader('about', t.aboutTag, t.aboutTitle, t.aboutDesc);

    // Update FAQ Items (1 to 6)
    const faqSec = document.getElementById('faq');
    if (faqSec) {
      const faqItems = faqSec.querySelectorAll('.faq-item, details');
      const pairs = [
        { q: t.faqQ1, a: t.faqA1 },
        { q: t.faqQ2, a: t.faqA2 },
        { q: t.faqQ3, a: t.faqA3 },
        { q: t.faqQ4, a: t.faqA4 },
        { q: t.faqQ5, a: t.faqA5 },
        { q: t.faqQ6, a: t.faqA6 }
      ];
      faqItems.forEach((el, i) => {
        if (pairs[i]) {
          const sum = el.querySelector('summary, .faq-question');
          const ans = el.querySelector('.faq-answer, p');
          if (sum && pairs[i].q) sum.textContent = pairs[i].q;
          if (ans && pairs[i].a) ans.textContent = pairs[i].a;
        }
      });
    }
  }

  return {
    init,
    t,
    translateDom,
    applyLanguage,
    toggleDropdown,
    toggleLanguage: toggleDropdown,
    detectUserLanguage,
    get currentLang() { return currentLang; },
    get supportedLanguages() { return SUPPORTED_LANGS; }
  };
})();

window.I18nEngine = I18nEngine;

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => I18nEngine.init());
} else {
  I18nEngine.init();
}
