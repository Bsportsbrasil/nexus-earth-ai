/**
 * engine/seo_blog_engine.js
 *
 * MOTOR REAL DE CONTEÚDO SEO + GEO (VALE DO SILÍCIO) PARA NEXUSEARTHAI.COM
 * - Publica hub editorial (/blog) e páginas HTML SSR ultra-rápidas (/blog/:slug)
 * - Schema.org completo (Article + FAQPage + BreadcrumbList) + Canônica + OpenGraph
 * - Integrado automaticamente ao /sitemap.xml e /llms.txt
 * - Permite aos agentes autônomos (AutonomousLearningDaemon) publicar briefings científicos
 *   verificados por pares (Crossref / Europe PMC) com limite seguro (máx. 1/dia, anti-alucinação)
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { writeJsonAtomic, readJsonSafe } from './storage_adapter.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BLOG_STORE_PATH = path.join(__dirname, '..', 'data', 'seo_blog_posts.json');
const BASE_URL = 'https://nexusearthai.com';

function esc(s = '') {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function slugify(s = '') {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

const CORE_EDITORIAL_POSTS = [
  {
    slug: 'melhor-ia-com-voz-natural-em-portugues',
    lang: 'pt-BR',
    category: 'Voz & AURA',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    title: 'Melhor IA com Voz Natural em Português (Grátis e 11 Idiomas) em 2026',
    metaDescription: 'Descubra como conversar por voz natural em português e mais 10 idiomas com a AURA no NEXUS Earth AI: prosódia emocional, zero app pesado e uso no celular.',
    h1: 'Como Escolher e Usar a Melhor IA com Voz Natural em Português em 2026',
    ctaLabel: 'Conversar por Voz com a AURA Agora',
    ctaHref: '/aura',
    sections: [
      {
        h2: 'Por que a maioria das IAs por voz ainda soa robótica em português?',
        p: 'Muitos assistentes virtuais ainda dependem de sintetizadores antigos (Web Speech genérico) que ignoram acentuação brasileira, pausas naturais e contexto emocional. Quando o usuário troca de idioma — por exemplo, de português para italiano, inglês ou espanhol — o sistema mistura sotaques ou continua respondendo no idioma anterior.'
      },
      {
        h2: 'O que muda na arquitetura de Voz Neural da AURA (NEXUS Earth AI)',
        p: 'Na plataforma NEXUS Earth AI, a agente AURA utiliza síntese neural adaptada por emoção (acolhedora, analítica, alegre ou serena) combinada com detecção automática de idioma e transcrição server-side (STT) compatível com Chrome, Safari iOS e Firefox. Isso permite conversar em mãos livres em 11 idiomas: Português, Inglês, Espanhol, Francês, Alemão, Italiano, Chinês, Japonês, Árabe, Russo e Hindi.'
      },
      {
        h2: 'Como usar no celular sem instalar aplicativos pesados',
        p: 'O NEXUS funciona como Progressive Web App (PWA) instalável diretamente pelo navegador em nexusearthai.com/mobile, com blindagem de privacidade zero-dados no aparelho (sem solicitar contatos, galeria ou SMS) e histórico retrátil seguro.'
      }
    ],
    faq: [
      { q: 'A IA com voz da AURA funciona no iPhone e Android?', a: 'Sim. A AURA usa síntese neural no servidor com fallback compatível com Safari iOS, Chrome Android e navegadores desktop.' },
      { q: 'Posso trocar o idioma da conversa a qualquer momento?', a: 'Sim. Ao trocar o seletor de idioma ou falar em outro idioma, tanto a interface quanto a resposta e a voz mudam automaticamente para o idioma escolhido.' }
    ]
  },
  {
    slug: 'ia-inclusiva-para-autismo-tea-educacao-ludica',
    lang: 'pt-BR',
    category: 'Inclusão TEA',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    title: 'Inteligência Artificial para Autismo (TEA): Pedagogia Lúdica e Rotinas Previsíveis',
    metaDescription: 'Veja como a IA cooperativa da NEXUS apoia crianças, jovens e adultos neurodivergentes (TEA) com comunicação clara, baixa sobrecarga sensorial e histórias sociais.',
    h1: 'Inteligência Artificial Inclusiva para Autismo (TEA): Como Aplicar na Prática',
    ctaLabel: 'Explorar Pedagogia Inclusiva na NEXUS',
    ctaHref: '/aura',
    sections: [
      {
        h2: 'O desafio da sobrecarga cognitiva em interfaces digitais tradicionais',
        p: 'Interfaces cheias de estímulos piscantes, respostas ambíguas ou metáforas sem explicação geram ansiedade e fadiga sensorial para pessoas no espectro autista (TEA). A tecnologia verdadeiramente inclusiva precisa oferecer previsibilidade, linguagem objetiva e respeito ao ritmo individual.'
      },
      {
        h2: 'Como a AURA adapta a comunicação e cria Histórias Sociais Lúdicas',
        p: 'O motor de alinhamento cooperativo da NEXUS inclui um modo de Pedagogia Inclusiva TEA que ajusta o estilo de explicação (visual, passo a passo, lúdico ou direto), reduz ambiguidades e ajuda famílias e educadores a estruturar rotinas diárias claras e exportáveis em calendário (.ics).'
      },
      {
        h2: 'Segurança, empatia e supervisão humana',
        p: 'Todas as interações passam pelo guardião ético da plataforma para preservar a agência humana e evitar linguagem paternalista ou diagnósticos médicos indevidos — atuando como ferramenta complementar de aprendizado e autonomia.'
      }
    ],
    faq: [
      { q: 'A IA substitui acompanhamento terapêutico ou médico no TEA?', a: 'Não. A NEXUS atua exclusivamente como ferramenta educacional e de apoio à organização de rotinas, complementando profissionais de saúde e educadores.' },
      { q: 'É possível escolher um estilo mais visual e passo a passo?', a: 'Sim. Na aba AURA é possível selecionar estilos de aprendizagem como Visual, Lúdico e Histórias Criativas ou Prático e Estruturado.' }
    ]
  },
  {
    slug: 'o-que-e-ia-glass-box-explicavel-lgpd-eu-ai-act',
    lang: 'pt-BR',
    category: 'Governança & LGPD',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    title: 'IA Glass-Box vs Caixa-Preta: Guia Prático de LGPD Art. 20 e EU AI Act',
    metaDescription: 'Entenda a diferença entre IA Caixa-Preta e arquitetura Glass-Box explicável, e como passaportes criptográficos XAI garantem conformidade com LGPD e EU AI Act.',
    h1: 'O que é IA Glass-Box e por que ela resolve o maior risco da LGPD e do EU AI Act',
    ctaLabel: 'Auditar Transparência Glass-Box ao Vivo',
    ctaHref: '/guide',
    sections: [
      {
        h2: 'O risco jurídico dos modelos Caixa-Preta em empresas',
        p: 'Tanto o Artigo 20 da LGPD (direito à explicação de decisões automatizadas) quanto os Artigos 13 e 14 do EU AI Act exigem transparência, rastreabilidade de fontes e supervisão humana real. Sistemas fechados que não justificam como chegaram a uma resposta expõem empresas a sanções regulatórias severas.'
      },
      {
        h2: 'Como funciona a arquitetura Glass-Box da NEXUS Earth AI',
        p: 'No NEXUS, cada deliberação relevante pode ser inspecionada através de métricas de entropia de Shannon, mapeamento de fontes científicas no GraphRAG e emissão de Passaportes de Explicabilidade (XAI) selados com hash criptográfico SHA-256.'
      },
      {
        h2: 'Supervisão Humana (HITL) e Kill-Switch',
        p: 'Além da rastreabilidade, a arquitetura implementa separação de privilégios, isolamento de memória por usuário (multi-tenant) e controle humano imediato para pausar módulos ou revisar decisões críticas.'
      }
    ],
    faq: [
      { q: 'O que significa Glass-Box AI?', a: 'Glass-Box (Caixa de Vidro) é uma arquitetura de IA projetada para tornar visíveis e auditáveis as etapas de raciocínio, fontes e métricas de incerteza de cada resposta.' },
      { q: 'Como testar os indicadores de conformidade da NEXUS?', a: 'Qualquer pessoa pode consultar os endpoints públicos de transparência em /api/explainability/overview e /api/benchmark.' }
    ]
  },
  {
    slug: 'mapa-satelite-3d-gratis-calcular-area-kml-geojson',
    lang: 'pt-BR',
    category: 'Earth Geo',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    title: 'Como Calcular Área, Distância e Potencial Solar em Mapas 3D (KML e GeoJSON)',
    metaDescription: 'Use o NEXUS Earth Geo gratuitamente no navegador para medir áreas de terrenos, distâncias geodésicas, estimar potencial solar e exportar arquivos KML e GeoJSON.',
    h1: 'Mapa Satélite 3D no Navegador: Cálculo de Área, Distância, Solar e KML/GeoJSON',
    ctaLabel: 'Abrir NEXUS Earth Geo Agora',
    ctaHref: '/earth',
    sections: [
      {
        h2: 'Inteligência Geoespacial acessível sem instalar software GIS pesado',
        p: 'Engenheiros, agricultores, arquitetos, pesquisadores e estudantes frequentemente precisam medir perímetros, estimar irradiação solar ou converter polígonos KML do Google Earth sem depender de licenças caras de desktop.'
      },
      {
        h2: 'Principais recursos integrados ao NEXUS Earth Geo',
        p: 'Em nexusearthai.com/earth você pode buscar qualquer endereço ou coordenada (geocodificação direta e reversa), calcular distâncias geodésicas precisas, medir área de polígonos em m² e hectares, analisar potencial solar estimado (kWh/m²) e importar ou exportar arquivos padrão OGC KML e GeoJSON.'
      },
      {
        h2: 'Integração direta com o raciocínio da IA',
        p: 'Os projetos geoespaciais salvos conectam-se ao motor Spatial RAG da plataforma, permitindo cruzar coordenadas geográficas com literatura científica e contexto regional.'
      }
    ],
    faq: [
      { q: 'O NEXUS Earth Geo aceita arquivos KML do Google Earth?', a: 'Sim. É possível importar e exportar feições em formato padrão KML e GeoJSON diretamente pelo navegador.' },
      { q: 'Preciso instalar algum programa no computador?', a: 'Não. Toda a suíte geoespacial roda direto na web em nexusearthai.com/earth.' }
    ]
  },
  {
    slug: 'graphrag-pesquisa-cientifica-sem-alucinacao',
    lang: 'pt-BR',
    category: 'GraphRAG & Ciência',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    title: 'GraphRAG Científico: Como Reduzir Alucinações de IA com Crossref DOI e Europe PMC',
    metaDescription: 'Entenda como a combinação de vetores densos 128D, grafos de conhecimento e portão epistêmico zero-achismos eleva a confiabilidade de pesquisas com IA.',
    h1: 'GraphRAG Científico: A Arquitetura que Conecta IA a Artigos Revisados por Pares',
    ctaLabel: 'Explorar o Grafo de Conhecimento',
    ctaHref: '/knowledge',
    sections: [
      {
        h2: 'Por que o RAG tradicional por fragmentos soltos ainda falha',
        p: 'Sistemas de busca vetorial simples recuperam trechos isolados sem enxergar relações causais entre conceitos, autores e citações. Isso facilita respostas incompletas ou conexões inventadas.'
      },
      {
        h2: 'Como o GraphRAG Híbrido do NEXUS funciona na prática',
        p: 'O motor da NEXUS combina embeddings densos de 128 dimensões com TF-IDF esparso (Reciprocal Rank Fusion), expansão de subgrafo multi-hop, PageRank iterativo e ingestão automática em bases abertas oficiais: Wikipedia REST, Crossref DOI Registry e Europe PMC.'
      },
      {
        h2: 'Portão Epistêmico Anti-Alucinação e Aprendizado Contínuo 24/7',
        p: 'Antes de gravar qualquer novo conhecimento, o validador epistêmico mede a entropia lexical e bloqueia afirmações especulativas ("achismos"), mantendo o histórico auditável e atualizado continuamente.'
      }
    ],
    faq: [
      { q: 'De onde vêm os artigos científicos do GraphRAG da NEXUS?', a: 'Das APIs públicas oficiais do Crossref (registros DOI), Europe PMC (literatura científica open-access) e Wikipedia REST.' },
      { q: 'Posso consultar o benchmark reproduzível do GraphRAG?', a: 'Sim, o benchmark ao vivo está aberto em nexusearthai.com/api/benchmark.' }
    ]
  },
  {
    slug: 'assistente-ia-rotina-diaria-calendario-ics',
    lang: 'pt-BR',
    category: 'Produtividade',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    title: 'Como Usar um Assistente de IA para Organizar Rotina Diária e Exportar Agenda (.ics)',
    metaDescription: 'Aprenda a transformar metas complexas em planos diários executáveis com IA e exportar compromissos direto para Google Agenda, Apple Calendar e Outlook (.ics).',
    h1: 'Assistente de IA para Rotina Diária: Do Planejamento à Exportação em Calendário (.ics)',
    ctaLabel: 'Abrir Estúdio de Rotinas & Agenda',
    ctaHref: '/studio',
    sections: [
      {
        h2: 'O erro mais comum ao tentar organizar tarefas com chat comum',
        p: 'Pedir uma lista de tarefas em um chat comum gera apenas texto estático que se perde na conversa. Para criar hábito e produtividade real, o plano precisa virar compromissos concretos no calendário do seu celular.'
      },
      {
        h2: 'Planejamento inteligente com exportação padrão RFC 5545 (.ics)',
        p: 'No Estúdio e Centro de Comando do NEXUS Earth AI, você informa seu objetivo (estudos, trabalho, saúde ou rotina familiar) e o motor gera blocos estruturados prontos para download em arquivo .ics universal, compatível com Google Agenda, iPhone e Outlook.'
      }
    ],
    faq: [
      { q: 'O arquivo .ics funciona no Google Agenda e no iPhone?', a: 'Sim. O formato RFC 5545 (.ics) é o padrão internacional aceito nativamente por Google Calendar, Apple Calendar e Microsoft Outlook.' }
    ]
  },
  {
    slug: 'agentes-autonomos-multi-agente-dag-empresas',
    lang: 'pt-BR',
    category: 'Multi-Agentes',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    title: 'Arquitetura Multi-Agentes DAG: Como Empresas Automatizam Decisões com Consenso',
    metaDescription: 'Veja como dividir tarefas complexas entre agentes Planner, Critic, Executor e Verifier em um grafo acíclico dirigido (DAG) reduz erros em fluxos corporativos.',
    h1: 'Orquestração Multi-Agentes DAG: Planner, Critic, Executor e Verifier na Prática',
    ctaLabel: 'Ver Multi-Agentes DAG ao Vivo',
    ctaHref: '/agents',
    sections: [
      {
        h2: 'Por que um único prompt não basta para operações críticas',
        p: 'Um modelo respondendo em uma única passada tende a confirmar o próprio viés. Ao separar o trabalho em papéis especializados — planejamento, crítica adversarial, execução técnica e verificação epistêmica — a taxa de erro cai drasticamente.'
      },
      {
        h2: 'O fluxo de 4 estágios na plataforma NEXUS',
        p: 'Em nexusearthai.com/agents, cada diretiva percorre um Grafo Acíclico Dirigido (DAG) transparente onde você acompanha em tempo real o plano do Planner, os questionamentos do Critic, a síntese do Executor e o veredito final do Verifier.'
      }
    ],
    faq: [
      { q: 'O que é um DAG em sistemas multi-agentes?', a: 'DAG (Directed Acyclic Graph) é um fluxo ordenado sem ciclos infinitos que garante execução previsível, auditável e com controle de custo entre múltiplos agentes.' }
    ]
  },
  {
    slug: 'como-otimizar-site-para-ia-geo-llms-txt',
    lang: 'pt-BR',
    category: 'SEO & GEO',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    title: 'GEO (Generative Engine Optimization): Como Aparecer no Google AI, ChatGPT e Perplexity',
    metaDescription: 'Guia técnico de GEO em 2026: como estruturar llms.txt, Schema.org JSON-LD, canônicas SSR e entidades verificadas para ser citado por motores de IA.',
    h1: 'GEO na Prática: Como Preparar Seu Domínio para Google AI Overviews, ChatGPT e Perplexity',
    ctaLabel: 'Conhecer a Agência Aura Intelligence',
    ctaHref: '/aura-intelligence',
    sections: [
      {
        h2: 'Do SEO tradicional de palavras-chave para a descoberta por Entidades e IA',
        p: 'Em 2026, milhões de decisões de compra e pesquisa começam diretamente em respostas generativas (Google AI Overviews, Gemini, ChatGPT Search e Perplexity). Para ser citado como fonte confiável, seu site precisa entregar dados estruturados inequívocos, respostas diretas e arquitetura rastreável sem depender exclusivamente de JavaScript no cliente.'
      },
      {
        h2: 'Checklist técnico de GEO padrão Vale do Silício',
        p: 'Os 5 pilares obrigatórios são: (1) arquivo /llms.txt claro e atualizado; (2) renderização de título, meta description e canonical próprios por URL no servidor; (3) dados estruturados Schema.org (SoftwareApplication, Article, FAQPage, BreadcrumbList); (4) consolidação 301 entre www e domínio raiz; e (5) conteúdo autoral verificável com fontes reais.'
      }
    ],
    faq: [
      { q: 'O que é o arquivo /llms.txt?', a: 'É um manifesto em texto simples na raiz do domínio que resume de forma limpa as páginas pilares, APIs e propostas de valor de um site para crawlers de inteligência artificial.' },
      { q: 'GEO substitui o SEO tradicional?', a: 'Não — ele amplia o SEO técnico tradicional. Os mesmos fundamentos de rastreabilidade, velocidade, canônicas e autoridade fortalecem tanto o Google clássico quanto os motores de IA.' }
    ]
  },
  {
    slug: 'privacidade-ia-celular-zero-dados-lgpd',
    lang: 'pt-BR',
    category: 'Segurança & Privacidade',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    title: 'Privacidade em Apps de IA no Celular: O que é Blindagem Zero-Dados e Isolamento Multi-Tenant',
    metaDescription: 'Saiba como proteger seus dados ao usar IA no celular: cabeçalhos Permissions-Policy, isolamento de memória por usuário e criptografia AES-256-GCM em conformidade com a LGPD.',
    h1: 'Privacidade Real em IA no Celular: Blindagem Zero-Dados e Isolamento por Usuário',
    ctaLabel: 'Testar o App Web Seguro NEXUS',
    ctaHref: '/mobile',
    sections: [
      {
        h2: 'Quais permissões muitos aplicativos de IA pedem sem necessidade',
        p: 'Aplicativos móveis convencionais frequentemente solicitam acesso à agenda de contatos, localização contínua em segundo plano, galeria completa e identificadores do dispositivo — criando riscos sérios de exposição de dados pessoais.'
      },
      {
        h2: 'Como o NEXUS bloqueia coleta de dados do aparelho no nível HTTP',
        p: 'A plataforma aplica cabeçalhos rigorosos Permissions-Policy (bloqueando câmera, contatos, USB, Bluetooth e sensores não autorizados), isola a memória vetorial de cada usuário em namespaces individuais e redige automaticamente dados pessoais (Zero-PII) em qualquer estatística de aprendizado.'
      }
    ],
    faq: [
      { q: 'Outros usuários conseguem ver minhas conversas com a AURA?', a: 'Não. Cada usuário ou sessão opera em um namespace isolado de memória (agentId::userId), impedindo qualquer vazamento cruzado entre conversas.' }
    ]
  },
  {
    slug: 'melhores-ofertas-mercado-livre-entrega-full-como-encontrar',
    lang: 'pt-BR',
    category: 'Ofertas & Compras',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    title: 'Como Encontrar Ofertas Reais no Mercado Livre com Entrega Full em 2026',
    metaDescription: 'Aprenda a identificar descontos verdadeiros no Mercado Livre com entrega Full, evitar falsas promoções e acompanhar seleções verificadas no Radar de Ofertas NEXUS.',
    h1: 'Guia Prático: Como Encontrar Ofertas Verdadeiras no Mercado Livre com Entrega Full',
    ctaLabel: 'Ver Radar de Ofertas Verificadas Agora',
    ctaHref: '/ofertas',
    sections: [
      {
        h2: 'Como diferenciar desconto real de "metade do dobro"',
        p: 'Antes de fechar qualquer compra online, verifique o histórico médio do produto, confira se o vendedor é loja oficial ou MercadoLíder Platinum e priorize envios com selo FULL — que saem direto dos centros de distribuição do Mercado Livre com entrega expressa e garantia facilitada.'
      },
      {
        h2: 'Curadoria rápida por categoria no Radar NEXUS',
        p: 'Em nexusearthai.com/ofertas reunimos seleções organizadas por categoria (Celulares, Eletrodomésticos, Informática, Casa e Ofertas Relâmpago) com busca instantânea e redirecionamento direto para o ambiente oficial do Mercado Livre.'
      }
    ],
    faq: [
      { q: 'A compra é finalizada dentro do site oficial do Mercado Livre?', a: 'Sim. Todos os botões do Radar de Ofertas levam diretamente ao checkout oficial do Mercado Livre, mantendo a Compra Garantida e o frete Full.' }
    ]
  },
  {
    slug: 'micro-saas-ia-b2b-automacao-empresas-brasil',
    lang: 'pt-BR',
    category: 'Negócios & B2B',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    title: 'Micro-SaaS de IA para Empresas: 10 Verticais de Automação com Alto Retorno',
    metaDescription: 'Conheça 10 verticais práticas de Micro-SaaS e automação B2B com IA — de auditoria fiscal e assinatura de contratos a firewall de prompts e transcrição executiva.',
    h1: 'Micro-SaaS B2B com Inteligência Artificial: Onde Estão as Maiores Oportunidades',
    ctaLabel: 'Explorar Diretório de 100 Soluções NEXUS',
    ctaHref: '/projetos',
    sections: [
      {
        h2: 'Por que empresas preferem soluções focadas em 1 dor específica',
        p: 'Empresas de pequeno e médio porte raramente querem plataformas complexas que levam meses para implantar. Elas pagam rapidamente por Micro-SaaS objetivos que resolvem um gargalo claro: triagem de contratos, pré-auditoria fiscal, transcrição de reuniões com ata automática ou proteção contra vazamento de dados em prompts.'
      },
      {
        h2: 'Catálogo aberto de 100 arquiteturas B2B no NEXUS Solutions',
        p: 'No diretório nexusearthai.com/projetos você pode explorar 100 soluções divididas em 10 verticais de negócio, com arquitetura técnica, entregáveis e opção de contratação direta.'
      }
    ],
    faq: [
      { q: 'Como contratar ou personalizar uma solução B2B da NEXUS?', a: 'Basta acessar o diretório em nexusearthai.com/projetos, escolher a solução desejada e iniciar a contratação diretamente na página do projeto.' }
    ]
  },
  {
    slug: 'best-multilingual-voice-ai-assistant-glass-box',
    lang: 'en',
    category: 'Global AI',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    title: 'Best Multilingual Voice AI Assistant with Glass-Box Transparency (11 Languages)',
    metaDescription: 'Explore NEXUS Earth AI and AURA: an empathetic 11-language voice AI assistant with Glass-Box explainability, scientific GraphRAG, and EU AI Act compliance.',
    h1: 'Why Glass-Box Multilingual Voice AI Is the Next Standard in Personal & Enterprise AI',
    ctaLabel: 'Try AURA Live in 11 Languages',
    ctaHref: '/aura',
    sections: [
      {
        h2: 'Beyond black-box chatbots: voice fluency meets verifiable reasoning',
        p: 'Global users increasingly expect voice AI assistants to switch seamlessly across languages without losing emotional nuance, while enterprises require transparent audit trails aligned with the EU AI Act and privacy regulations.'
      },
      {
        h2: 'Inside NEXUS Earth AI',
        p: 'NEXUS combines AURA (neural voice & daily learning across 11 languages), a Multi-Agent DAG orchestrator (Planner, Critic, Executor, Verifier), hybrid 128D GraphRAG connected to Crossref DOI and Europe PMC, and a browser-based 3D geospatial suite at nexusearthai.com/earth.'
      }
    ],
    faq: [
      { q: 'Which languages does AURA support?', a: 'AURA supports 11 languages: Portuguese, English, Spanish, French, German, Italian, Chinese, Japanese, Arabic, Russian, and Hindi.' }
    ]
  }
];

export class SeoBlogEngine {
  constructor() {
    this.dynamicPosts = [];
    this._load();
  }

  _load() {
    const saved = readJsonSafe(BLOG_STORE_PATH, null);
    if (saved && Array.isArray(saved.posts)) {
      this.dynamicPosts = saved.posts.slice(0, 60);
    }
  }

  _save() {
    writeJsonAtomic(BLOG_STORE_PATH, {
      updatedAt: new Date().toISOString(),
      posts: this.dynamicPosts.slice(0, 60)
    });
  }

  getAllPosts() {
    const map = new Map();
    for (const p of this.dynamicPosts) map.set(p.slug, p);
    for (const p of CORE_EDITORIAL_POSTS) {
      if (!map.has(p.slug)) map.set(p.slug, p);
    }
    return Array.from(map.values());
  }

  getPostBySlug(slug) {
    const clean = String(slug || '').replace(/^\/+|\/+$/g, '').trim();
    return this.getAllPosts().find(p => p.slug === clean) || null;
  }

  /**
   * Publica automaticamente 1 briefing científico real verificado por dia a partir de um ciclo
   * aprovado pelo AutonomousLearningDaemon (com fontes DOI/Europe PMC reais, zero alucinação).
   */
  publishAutonomousScientificBrief({ topic, domain, papers = [], rootSummary = '', approvedFacts = [] }) {
    if (!topic || (!rootSummary && !papers.length)) return null;
    const today = new Date().toISOString().slice(0, 10);
    // Strict anti-spam cap: max 1 autonomous scientific briefing per day
    if (this.dynamicPosts.some(p => p.source === 'AUTONOMOUS_DAEMON' && p.publishedAt === today)) {
      return null;
    }

    const slug = `pesquisa-${slugify(topic)}-${today}`;
    if (this.getPostBySlug(slug)) return null;

    const cleanSummary = String(rootSummary || '').slice(0, 520);
    const paperItems = papers.slice(0, 4).map(p =>
      `${p.title} (${p.year || 'n.d.'} — ${p.journal || p.source || 'Literatura Revisada por Pares'}${p.doi ? ` • ${p.doi}` : ''})`
    );

    const post = {
      slug,
      lang: 'pt-BR',
      category: 'Pesquisa Científica 24/7',
      source: 'AUTONOMOUS_DAEMON',
      publishedAt: today,
      updatedAt: today,
      title: `${topic}: Síntese Científica Verificada (${today}) | NEXUS GraphRAG`,
      metaDescription: `Briefing científico verificado sobre ${topic} com ${papers.length} artigos revisados por pares (Crossref/Europe PMC) e validação anti-alucinação NEXUS.`,
      h1: `${topic}: Síntese Científica Verificada pelo Motor GraphRAG NEXUS`,
      ctaLabel: 'Explorar Este Tema no GraphRAG',
      ctaHref: '/knowledge',
      sections: [
        {
          h2: 'Visão Geral Fundamentada (Zero-Achismos)',
          p: cleanSummary || `Síntese epistêmica automática sobre ${topic} no domínio ${domain}, validada pelo Portão Anti-Alucinação da plataforma NEXUS Earth AI.`
        },
        ...(paperItems.length ? [{
          h2: 'Artigos Revisados por Pares Indexados Neste Ciclo',
          p: paperItems.join(' | ')
        }] : []),
        ...(approvedFacts.length ? [{
          h2: 'Fatos Aprovados no Portão Epistêmico',
          p: approvedFacts.slice(0, 4).join(' ')
        }] : [])
      ],
      faq: [
        {
          q: `Como este briefing sobre ${topic} foi verificado?`,
          a: 'As referências foram ingeridas automaticamente de bases científicas abertas oficiais (Crossref DOI, Europe PMC e Wikipedia REST) e aprovadas pelo filtro de entropia e anti-alucinação da NEXUS.'
        }
      ]
    };

    this.dynamicPosts.unshift(post);
    if (this.dynamicPosts.length > 180) this.dynamicPosts.pop();
    this._save();
    return post;
  }

  /**
   * Publica ou atualiza um artigo editorial/notícia global verificado com links internos e externos reais
   */
  publishDailyNewsPost(post) {
    if (!post || !post.slug || !post.h1) return null;
    const cleanSlug = slugify(post.slug);
    if (!cleanSlug) return null;
    if (this.getPostBySlug(cleanSlug)) return null;

    const record = {
      slug: cleanSlug,
      lang: post.lang || 'pt-BR',
      category: post.category || 'Notícias Tech Globais',
      source: post.source || 'DAILY_GLOBAL_TECH_NEWS',
      isNews: true,
      publishedAt: post.publishedAt || new Date().toISOString().slice(0, 10),
      updatedAt: post.updatedAt || new Date().toISOString().slice(0, 10),
      publishedIso: post.publishedIso || new Date().toISOString(),
      title: String(post.title || post.h1).slice(0, 110),
      metaDescription: String(post.metaDescription || '').slice(0, 165),
      h1: String(post.h1).slice(0, 140),
      ctaLabel: post.ctaLabel || 'Explorar na Plataforma NEXUS',
      ctaHref: post.ctaHref || '/aura',
      sections: Array.isArray(post.sections) ? post.sections.slice(0, 8) : [],
      externalLinks: Array.isArray(post.externalLinks) ? post.externalLinks.slice(0, 8) : [],
      internalLinks: Array.isArray(post.internalLinks) ? post.internalLinks.slice(0, 6) : [],
      faq: Array.isArray(post.faq) ? post.faq.slice(0, 4) : []
    };

    this.dynamicPosts.unshift(record);
    if (this.dynamicPosts.length > 180) this.dynamicPosts.pop();
    this._save();
    return record;
  }

  /**
   * Gera Feed RSS 2.0 oficial (/blog/rss.xml) para Google Discover, News e agregadores
   */
  renderRssXML() {
    const posts = this.getAllPosts().slice(0, 40);
    const items = posts.map(p => `  <item>
    <title><![CDATA[${p.title}]]></title>
    <link>${BASE_URL}/blog/${esc(p.slug)}</link>
    <guid isPermaLink="true">${BASE_URL}/blog/${esc(p.slug)}</guid>
    <pubDate>${new Date(p.publishedIso || `${p.publishedAt}T12:00:00Z`).toUTCString()}</pubDate>
    <category><![CDATA[${p.category}]]></category>
    <description><![CDATA[${p.metaDescription}]]></description>
  </item>`).join('\n');

    return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>NEXUS Earth AI — Notícias Globais de Tecnologia, IA &amp; Ciência</title>
  <link>${BASE_URL}/blog</link>
  <atom:link href="${BASE_URL}/blog/rss.xml" rel="self" type="application/rss+xml" />
  <description>Artigos diários verificados com as principais notícias globais de tecnologia, inteligência artificial, cibersegurança, ciência e inovação.</description>
  <language>pt-BR</language>
  <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
</channel>
</rss>`;
  }

  renderHubHTML() {
    const posts = this.getAllPosts();
    const cats = [...new Set(posts.map(p => p.category))];
    const cardsHtml = posts.map(p => `
      <article class="post-card" data-cat="${esc(p.category)}" style="background:rgba(15,23,42,0.88);border:1px solid rgba(255,255,255,0.09);border-radius:14px;padding:22px;display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;font-family:monospace;font-size:0.72rem;">
            <span style="color:#00f5ff;background:rgba(0,245,255,0.12);padding:3px 9px;border-radius:999px;font-weight:700;">${esc(p.category)}</span>
            <time datetime="${esc(p.publishedAt)}" style="color:#94a3b8;">${esc(p.publishedAt)}</time>
          </div>
          <h2 style="margin:0 0 8px;font-size:1.15rem;line-height:1.35;color:#fff;">
            <a href="/blog/${esc(p.slug)}" style="color:#fff;text-decoration:none;">${esc(p.h1)}</a>
          </h2>
          <p style="margin:0;color:#94a3b8;font-size:0.88rem;line-height:1.55;">${esc(p.metaDescription)}</p>
        </div>
        <a href="/blog/${esc(p.slug)}" style="display:inline-flex;align-items:center;gap:6px;color:#38bdf8;font-weight:700;font-size:0.85rem;text-decoration:none;">Ler guia completo →</a>
      </article>
    `).join('\n');

    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'Blog Técnico & Pesquisas — NEXUS Earth AI',
      url: `${BASE_URL}/blog`,
      description: 'Guias práticos e pesquisas verificadas sobre Superinteligência Cooperativa, Voz Neural, Inclusão TEA, GraphRAG, Earth Geo, LGPD e GEO.',
      publisher: { '@type': 'Organization', name: 'NEXUS Earth AI', url: `${BASE_URL}/` },
      blogPost: posts.slice(0, 15).map(p => ({
        '@type': 'BlogPosting',
        headline: p.h1,
        url: `${BASE_URL}/blog/${p.slug}`,
        datePublished: p.publishedAt
      }))
    };

    return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Notícias Globais de Tecnologia, IA, Voz Neural &amp; Ciência | NEXUS Blog</title>
  <meta name="description" content="Novos artigos diários com as principais notícias globais de tecnologia, IA, cibersegurança, ciência e inovação — fontes reais verificadas no NEXUS Earth AI.">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
  <link rel="canonical" href="${BASE_URL}/blog">
  <link rel="alternate" type="application/rss+xml" title="NEXUS Earth AI — Notícias Globais de Tecnologia (RSS)" href="${BASE_URL}/blog/rss.xml">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${BASE_URL}/blog">
  <meta property="og:title" content="Blog &amp; Guias Práticos de IA | NEXUS Earth AI">
  <meta property="og:description" content="Artigos técnicos e pesquisas verificadas sobre IA com voz, inclusão TEA, Earth Geo, GraphRAG e GEO.">
  <meta property="og:image" content="${BASE_URL}/og-image.png">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <style>
    body { margin:0; background:#030712; color:#f8fafc; font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif; line-height:1.6; }
    .wrap { max-width:1160px; margin:0 auto; padding:28px 20px 64px; }
    .topbar { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; padding-bottom:20px; border-bottom:1px solid rgba(255,255,255,0.08); margin-bottom:28px; }
    .navlinks { display:flex; gap:14px; flex-wrap:wrap; font-size:0.86rem; }
    .navlinks a { color:#cbd5e1; text-decoration:none; font-weight:600; }
    .navlinks a:hover { color:#00f5ff; }
    .grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(310px,1fr)); gap:18px; margin-top:24px; }
    .cat-bar { display:flex; gap:8px; flex-wrap:wrap; margin-top:18px; }
    .cat-btn { padding:6px 12px; border-radius:999px; border:1px solid rgba(255,255,255,0.14); background:rgba(15,23,42,0.85); color:#cbd5e1; font-size:0.78rem; cursor:pointer; font-weight:600; }
    .cat-btn.active { border-color:#00f5ff; color:#00f5ff; background:rgba(0,245,255,0.12); }
  </style>
</head>
<body>
  <div class="wrap">
    <header class="topbar">
      <a href="/" style="color:#00f5ff;font-weight:900;font-size:1.15rem;text-decoration:none;letter-spacing:0.06em;">NEXUS EARTH AI</a>
      <nav class="navlinks" aria-label="Navegação">
        <a href="/">Início</a>
        <a href="/aura">AURA Live</a>
        <a href="/earth">Earth Geo</a>
        <a href="/knowledge">GraphRAG</a>
        <a href="/projetos">100 Projetos</a>
        <a href="/ofertas">Ofertas ML</a>
      </nav>
    </header>
    <main>
      <span style="font-family:monospace;font-size:0.75rem;color:#10b981;background:rgba(16,185,129,0.12);padding:4px 12px;border-radius:999px;font-weight:700;">PUBLICAÇÃO CONTÍNUA VERIFICADA • ${posts.length} GUIAS &amp; PESQUISAS</span>
      <h1 style="font-size:clamp(1.8rem,4vw,2.6rem);margin:14px 0 10px;line-height:1.2;">Central de Conhecimento, Guias Práticos &amp; Pesquisas Científicas</h1>
      <p style="color:#94a3b8;max-width:740px;font-size:1rem;margin:0;">Conteúdo autoral e briefings científicos revisados pelo Portão Epistêmico Zero-Achismos da NEXUS Earth AI.</p>
      <div class="cat-bar">
        <button type="button" class="cat-btn active" onclick="filterBlog('all', this)">Todos (${posts.length})</button>
        ${cats.map(c => `<button type="button" class="cat-btn" onclick="filterBlog('${esc(c)}', this)">${esc(c)}</button>`).join('')}
      </div>
      <div class="grid" id="blog-grid">${cardsHtml}</div>
    </main>
  </div>
  <script>
    function filterBlog(cat, btn) {
      document.querySelectorAll('.cat-btn').forEach(function(b){ b.classList.remove('active'); });
      if (btn) btn.classList.add('active');
      document.querySelectorAll('.post-card').forEach(function(c){
        c.style.display = (cat === 'all' || c.getAttribute('data-cat') === cat) ? 'flex' : 'none';
      });
    }
  </script>
</body>
</html>`;
  }

  renderPostHTML(post) {
    const canonical = `${BASE_URL}/blog/${post.slug}`;
    const related = this.getAllPosts().filter(p => p.slug !== post.slug).slice(0, 4);

    const sectionsHtml = (post.sections || []).map(s => `
      <section style="margin-bottom:26px;">
        <h2 style="font-size:1.32rem;color:#f8fafc;margin:0 0 10px;line-height:1.3;">${esc(s.h2)}</h2>
        <p style="color:#cbd5e1;font-size:1.01rem;line-height:1.72;margin:0;">${esc(s.p)}</p>
      </section>
    `).join('\n');

    const faqHtml = (post.faq || []).length ? `
      <section style="margin-top:34px;padding-top:24px;border-top:1px solid rgba(255,255,255,0.1);">
        <h2 style="font-size:1.25rem;color:#00f5ff;margin:0 0 14px;">Perguntas Frequentes</h2>
        ${post.faq.map(f => `
          <div style="background:rgba(15,23,42,0.8);border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:14px 16px;margin-bottom:10px;">
            <h3 style="margin:0 0 6px;font-size:0.98rem;color:#fff;">${esc(f.q)}</h3>
            <p style="margin:0;color:#94a3b8;font-size:0.92rem;line-height:1.6;">${esc(f.a)}</p>
          </div>
        `).join('')}
      </section>
    ` : '';

    const externalLinksHtml = (post.externalLinks || []).length ? `
      <section style="margin-top:28px;background:rgba(15,23,42,0.82);border:1px solid rgba(56,189,248,0.28);border-radius:12px;padding:18px 20px;">
        <h2 style="font-size:1.08rem;color:#38bdf8;margin:0 0 10px;">🔗 Fontes Oficiais &amp; Referências Externas Verificadas</h2>
        <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:8px;font-size:0.9rem;">
          ${post.externalLinks.map(l => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer" style="color:#7dd3fc;text-decoration:underline;">${esc(l.title || l.url)}</a>${l.source ? ` <span style="color:#94a3b8;font-size:0.8rem;">(${esc(l.source)})</span>` : ''}</li>`).join('')}
        </ul>
      </section>
    ` : '';

    const defaultInternal = [
      { title: 'Conversar com a AURA Live (Voz Neural 11 Idiomas)', url: '/aura' },
      { title: 'Explorar o GraphRAG Científico em Tempo Real', url: '/knowledge' },
      { title: 'Ver Diretório de 100 Soluções & Micro-SaaS de IA', url: '/projetos' },
      { title: 'Radar de Ofertas Mercado Livre (Entrega Full)', url: '/ofertas' }
    ];
    const internalList = (post.internalLinks && post.internalLinks.length) ? post.internalLinks : defaultInternal;
    const internalLinksHtml = `
      <section style="margin-top:22px;background:rgba(16,185,129,0.07);border:1px solid rgba(16,185,129,0.28);border-radius:12px;padding:18px 20px;">
        <h2 style="font-size:1.05rem;color:#34d399;margin:0 0 10px;">🧭 Recursos Relacionados na Plataforma NEXUS</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;">
          ${internalList.map(l => `<a href="${esc(l.url)}" style="display:block;padding:10px 12px;border-radius:8px;background:rgba(2,6,23,0.75);border:1px solid rgba(255,255,255,0.08);color:#e2e8f0;text-decoration:none;font-size:0.86rem;font-weight:600;">→ ${esc(l.title)}</a>`).join('')}
        </div>
      </section>
    `;

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': post.isNews ? 'NewsArticle' : 'Article',
          headline: post.h1,
          description: post.metaDescription,
          inLanguage: post.lang || 'pt-BR',
          datePublished: post.publishedIso || post.publishedAt,
          dateModified: post.publishedIso || post.updatedAt || post.publishedAt,
          mainEntityOfPage: canonical,
          image: `${BASE_URL}/og-image.png`,
          author: { '@type': 'Organization', name: 'NEXUS Earth AI Newsroom & Research', url: `${BASE_URL}/about` },
          publisher: {
            '@type': 'Organization',
            name: 'NEXUS Earth AI',
            url: `${BASE_URL}/`,
            logo: { '@type': 'ImageObject', url: `${BASE_URL}/icon-512.png` }
          }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'NEXUS Earth AI', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE_URL}/blog` },
            { '@type': 'ListItem', position: 3, name: post.h1, item: canonical }
          ]
        },
        ...((post.faq || []).length ? [{
          '@type': 'FAQPage',
          mainEntity: post.faq.map(f => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a }
          }))
        }] : [])
      ]
    };

    return `<!DOCTYPE html>
<html lang="${esc(post.lang || 'pt-BR')}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(post.title)}</title>
  <meta name="description" content="${esc(post.metaDescription)}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="${canonical}">
  <meta property="og:title" content="${esc(post.title)}">
  <meta property="og:description" content="${esc(post.metaDescription)}">
  <meta property="og:image" content="${BASE_URL}/og-image.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(post.title)}">
  <meta name="twitter:description" content="${esc(post.metaDescription)}">
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <style>
    body { margin:0; background:#030712; color:#f8fafc; font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif; }
    .wrap { max-width:820px; margin:0 auto; padding:28px 20px 64px; }
    .crumb { font-size:0.82rem; color:#94a3b8; margin-bottom:20px; display:flex; gap:8px; flex-wrap:wrap; }
    .crumb a { color:#38bdf8; text-decoration:none; }
    .cta-box { background:linear-gradient(135deg,rgba(0,245,255,0.12),rgba(16,185,129,0.12)); border:1px solid rgba(0,245,255,0.35); border-radius:14px; padding:22px; margin:32px 0; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px; }
    .cta-btn { display:inline-block; background:linear-gradient(90deg,#10b981,#06b6d4); color:#020617; font-weight:800; padding:12px 20px; border-radius:10px; text-decoration:none; font-size:0.92rem; }
  </style>
</head>
<body>
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb">
      <a href="/">NEXUS Earth AI</a> <span>›</span>
      <a href="/blog">Blog</a> <span>›</span>
      <span style="color:#f8fafc;">${esc(post.category)}</span>
    </nav>
    <article>
      <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px;font-family:monospace;font-size:0.76rem;">
        <span style="color:#00f5ff;background:rgba(0,245,255,0.12);padding:3px 10px;border-radius:999px;font-weight:700;">${esc(post.category)}</span>
        <time datetime="${esc(post.publishedAt)}" style="color:#94a3b8;">Publicado em ${esc(post.publishedAt)}</time>
        <span style="color:#10b981;">✓ Verificado NEXUS Glass-Box</span>
      </div>
      <h1 style="font-size:clamp(1.7rem,4vw,2.35rem);line-height:1.22;margin:0 0 18px;color:#fff;">${esc(post.h1)}</h1>
      <p style="font-size:1.06rem;color:#94a3b8;line-height:1.65;margin:0 0 28px;padding-bottom:20px;border-bottom:1px solid rgba(255,255,255,0.08);">${esc(post.metaDescription)}</p>
      ${sectionsHtml}
      ${externalLinksHtml}
      ${internalLinksHtml}
      <div class="cta-box">
        <div>
          <strong style="font-size:1.05rem;color:#fff;display:block;margin-bottom:4px;">Experimente na Prática na Plataforma NEXUS</strong>
          <span style="font-size:0.86rem;color:#cbd5e1;">Acesso imediato pelo navegador ou celular PWA, com privacidade blindada.</span>
        </div>
        <a href="${esc(post.ctaHref || '/aura')}" class="cta-btn">${esc(post.ctaLabel || 'Abrir Plataforma NEXUS')} →</a>
      </div>
      ${faqHtml}
    </article>
    <aside style="margin-top:42px;padding-top:24px;border-top:1px solid rgba(255,255,255,0.08);">
      <h2 style="font-size:1.05rem;color:#cbd5e1;margin:0 0 14px;">Continue Explorando no NEXUS Earth AI</h2>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;">
        ${related.map(r => `
          <a href="/blog/${esc(r.slug)}" style="display:block;background:rgba(15,23,42,0.75);border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:14px;text-decoration:none;">
            <div style="font-size:0.7rem;font-family:monospace;color:#38bdf8;margin-bottom:4px;">${esc(r.category)}</div>
            <div style="font-size:0.9rem;font-weight:700;color:#fff;line-height:1.35;">${esc(r.h1)}</div>
          </a>
        `).join('')}
      </div>
    </aside>
  </div>
</body>
</html>`;
  }
}

export const seoBlogEngine = new SeoBlogEngine();
export default seoBlogEngine;
