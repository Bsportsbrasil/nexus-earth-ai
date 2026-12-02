/**
 * engine/autonomous_learning_daemon.js
 *
 * MOTOR DE APRENDIZADO CONTÍNUO AUTÔNOMO 24/7 — SEGURANÇA & VERIFICAÇÃO EPISTÊMICA
 *
 * Garantias estritas de segurança:
 * 1. Fontes exclusivamente científicas e oficiais (Wikipedia REST, Crossref DOI, Europe PMC) — custo R$ 0.
 * 2. Bloqueio anti-envenenamento (c2Engine.inspectTrainingLineage) + Portão Zero-Achismos (ContinuousLearningValidator).
 * 3. Blindagem Zero-PII: toda interação real de usuário passa por redação rigorosa de e-mail, CPF, telefone,
 *    chaves Pix e tokens antes de qualquer síntese anônima.
 * 4. Limite rígido de RAM/Disco (cap de nós no GraphDB e logs atômicos rotativos via writeJsonAtomic).
 * 5. Subordinação absoluta ao Master Kill-Switch da Proprietária (pausa imediata sob emergência ou comando C2).
 */

import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { graphDB } from './graph_db.js';
import { continuousLearningValidator } from './continuous_learning_validator.js';
import { worldLearnerOrganism } from './world_learner_organism.js';
import { globalOmniscienceRAG } from './global_omniscience_rag.js';
import { securityController } from './security_control.js';
import { c2Engine } from './c2_sovereign.js';
import { writeJsonAtomic, readJsonSafe } from './storage_adapter.js';
import { seoBlogEngine } from './seo_blog_engine.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DAEMON_STATE_PATH = path.join(__dirname, '..', 'data', 'autonomous_learning_daemon.json');

const MAX_GRAPH_NODES = 1200;
const DEFAULT_INTERVAL_HOURS = 6;

const SCIENTIFIC_CURRICULUM = [
  { topic: 'Mechanistic interpretability', domain: 'AI_TRANSPARENCY' },
  { topic: 'Retrieval-augmented generation', domain: 'KNOWLEDGE_SYSTEMS' },
  { topic: 'Autism spectrum inclusive education', domain: 'TEA_PEDAGOGY' },
  { topic: 'AI alignment', domain: 'COOPERATIVE_SAFETY' },
  { topic: 'Federated learning', domain: 'PRIVACY_ML' },
  { topic: 'Post-quantum cryptography', domain: 'CYBERSECURITY' },
  { topic: 'Causal inference', domain: 'EPISTEMIC_REASONING' },
  { topic: 'Multi-agent system', domain: 'SWARM_COORDINATION' },
  { topic: 'Neuro-symbolic AI', domain: 'HYBRID_COGNITION' },
  { topic: 'Remote sensing', domain: 'EARTH_OBSERVATION' },
  { topic: 'Precision medicine', domain: 'CLINICAL_SAFETY' },
  { topic: 'Differential privacy', domain: 'LGPD_PRIVACY' },
  { topic: 'Explainable artificial intelligence', domain: 'EU_AI_ACT' },
  { topic: 'Microgrid', domain: 'CLEAN_ENERGY' },
  { topic: 'Speech synthesis', domain: 'NEURAL_VOICE' },
  { topic: 'Graph neural network', domain: 'GRAPH_LEARNING' },
  { topic: 'Human-in-the-loop', domain: 'SOVEREIGN_GOVERNANCE' },
  { topic: 'Cognitive load', domain: 'ACCESSIBLE_UX' },
  { topic: 'Information theory', domain: 'ENTROPY_CONTROL' },
  { topic: 'Formal verification', domain: 'SOFTWARE_SAFETY' },
  { topic: 'Zero trust security model', domain: 'ZERO_TRUST' },
  { topic: 'Affective computing', domain: 'EMPATHETIC_AI' },
  { topic: 'Climate modeling', domain: 'PLANETARY_INTEL' },
  { topic: 'Bioinformatics', domain: 'LIFE_SCIENCES' }
];

/**
 * Redação rigorosa Zero-PII: remove e-mails, CPFs, telefones, chaves longas, URLs com query e tokens
 * antes que qualquer aprendizado de conversa real chegue ao validador epistêmico.
 */
export function redactPII(rawText = '') {
  return String(rawText || '')
    .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '[REDACTED_EMAIL]')
    .replace(/\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/g, '[REDACTED_CPF]')
    .replace(/\b\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}\b/g, '[REDACTED_CNPJ]')
    .replace(/(?:\+?\d{1,3}[\s.-]?)?\(?\d{2,3}\)?[\s.-]?\d{4,5}[\s.-]?\d{4}\b/g, '[REDACTED_PHONE]')
    .replace(/\b(?:sk-|APP_USR-|\$aact_|AIza|ghp_|Bearer\s+)[A-Za-z0-9._-]{8,}\b/gi, '[REDACTED_SECRET]')
    .replace(/\b\d{8,}\b/g, '[REDACTED_NUM]')
    .replace(/https?:\/\/[^\s)]+\?[^\s)]+/gi, '[REDACTED_URL]')
    .replace(/\s+/g, ' ')
    .trim();
}

export class AutonomousLearningDaemon {
  constructor() {
    this.paused = false;
    this.running = false;
    this.intervalHours = DEFAULT_INTERVAL_HOURS;
    this.cursor = 0;
    this.totalCycles = 0;
    this.totalFactsApproved = 0;
    this.totalFactsBlocked = 0;
    this.totalUserDistillations = 0;
    this.lastRunAt = null;
    this.nextRunAt = null;
    this.recentCycles = [];
    this._timer = null;
    this._bootTimer = null;
    this._lastDistillByAgent = new Map();
    this._load();
  }

  _load() {
    const saved = readJsonSafe(DAEMON_STATE_PATH, null);
    if (!saved) return;
    if (typeof saved.paused === 'boolean') this.paused = saved.paused;
    if (typeof saved.cursor === 'number') this.cursor = saved.cursor;
    if (typeof saved.totalCycles === 'number') this.totalCycles = saved.totalCycles;
    if (typeof saved.totalFactsApproved === 'number') this.totalFactsApproved = saved.totalFactsApproved;
    if (typeof saved.totalFactsBlocked === 'number') this.totalFactsBlocked = saved.totalFactsBlocked;
    if (typeof saved.totalUserDistillations === 'number') this.totalUserDistillations = saved.totalUserDistillations;
    if (saved.lastRunAt) this.lastRunAt = saved.lastRunAt;
    if (Array.isArray(saved.recentCycles)) this.recentCycles = saved.recentCycles.slice(0, 60);
  }

  _save() {
    writeJsonAtomic(DAEMON_STATE_PATH, {
      updatedAt: new Date().toISOString(),
      paused: this.paused,
      intervalHours: this.intervalHours,
      cursor: this.cursor,
      totalCycles: this.totalCycles,
      totalFactsApproved: this.totalFactsApproved,
      totalFactsBlocked: this.totalFactsBlocked,
      totalUserDistillations: this.totalUserDistillations,
      lastRunAt: this.lastRunAt,
      nextRunAt: this.nextRunAt,
      recentCycles: this.recentCycles.slice(0, 60)
    });
  }

  _enforceGraphMemoryCap() {
    if (graphDB.nodes.size <= MAX_GRAPH_NODES) return 0;
    const excess = graphDB.nodes.size - MAX_GRAPH_NODES;
    const keys = Array.from(graphDB.nodes.keys());
    let removed = 0;
    for (let i = 0; i < excess && i < keys.length; i++) {
      graphDB.nodes.delete(keys[i]);
      removed++;
    }
    if (removed > 0) {
      graphDB.edges = graphDB.edges.filter(e => graphDB.nodes.has(e.source) && graphDB.nodes.has(e.target));
      graphDB._save();
    }
    return removed;
  }

  /**
   * Executa 1 ciclo completo, seguro e auditável de aprendizado científico real:
   * - Respeita Master Kill-Switch e estado de pausa
   * - Ingere fontes científicas abertas oficiais (Wikipedia REST + Crossref DOI + Europe PMC)
   * - Valida cada fato no Portão Epistêmico Anti-Alucinação
   * - Atualiza Organismo Vivo + Global Cross-Domain RAG
   */
  async runCycle({ trigger = 'SCHEDULED', customTopic = null } = {}) {
    if (this.running) {
      return { ok: false, skipped: true, reason: 'CYCLE_ALREADY_RUNNING' };
    }
    if (securityController.emergencyLockdown) {
      return { ok: false, skipped: true, reason: 'MASTER_KILL_SWITCH_ACTIVE' };
    }
    if (this.paused && trigger === 'SCHEDULED') {
      return { ok: false, skipped: true, reason: 'DAEMON_PAUSED_BY_OWNER' };
    }

    this.running = true;
    const startedAt = new Date().toISOString();
    const item = customTopic
      ? { topic: String(customTopic).trim().slice(0, 120), domain: 'CREATOR_DIRECTED' }
      : SCIENTIFIC_CURRICULUM[this.cursor % SCIENTIFIC_CURRICULUM.length];

    try {
      const nodesBefore = graphDB.nodes.size;
      const ingested = await graphDB.ingestTopic(item.topic);
      const trimmed = this._enforceGraphMemoryCap();

      const candidateFacts = [];
      if (ingested?.root?.summary) {
        const cleanRoot = redactPII(ingested.root.summary).slice(0, 220);
        if (cleanRoot.length >= 25) {
          candidateFacts.push({
            statement: `${ingested.root.label}: ${cleanRoot}`,
            category: item.domain,
            source: ingested.root.url || 'Wikipedia Scientific REST'
          });
        }
      }

      for (const p of (ingested?.papers || []).slice(0, 3)) {
        const safeTitle = redactPII(p.title || '').slice(0, 140);
        if (safeTitle.length >= 15) {
          candidateFacts.push({
            statement: `Estudo revisado por pares (${p.year}, ${p.journal}): ${safeTitle}.`,
            category: item.domain,
            source: p.doi || p.source || 'Crossref/EuropePMC'
          });
        }
      }

      let approved = 0;
      let blocked = 0;
      const approvedStatements = [];
      for (const fact of candidateFacts) {
        // Anti-poisoning security gate before epistemic commit
        const lineage = c2Engine.inspectTrainingLineage(fact.statement);
        if (!lineage.clean) {
          blocked++;
          continue;
        }
        const evalRes = continuousLearningValidator.evaluateAssertion({
          statement: fact.statement,
          agentId: 'AUTONOMOUS_SCIENTIFIC_DAEMON',
          category: fact.category
        });
        if (evalRes.ok) {
          approved++;
          approvedStatements.push(fact.statement);
        } else {
          blocked++;
        }
      }

      // Publish 1 verified scientific SEO/GEO briefing per day onto /blog (zero spam, real DOI citations)
      let publishedBlogSlug = null;
      if (approved > 0 && !process.env.NEXUS_TEST_MODE) {
        try {
          const brief = seoBlogEngine.publishAutonomousScientificBrief({
            topic: item.topic,
            domain: item.domain,
            papers: ingested?.papers || [],
            rootSummary: ingested?.root?.summary || '',
            approvedFacts: approvedStatements
          });
          if (brief) publishedBlogSlug = brief.slug;
        } catch (_) {}
      }

      // Feed World Learner Organism with real grounded scientific observation
      if (approved > 0) {
        const obsPattern = `Ingestão científica verificada em "${item.topic}" (${ingested?.papers?.length || 0} artigos revisados por pares + ${approved} fatos aprovados no portão epistêmico).`;
        const obsAnchor = ingested?.papers?.[0]?.doi || ingested?.root?.url || 'Crossref / Europe PMC';
        worldLearnerOrganism.observeMultimodalSignal({
          modality: 'scientific_literature_etl',
          source: `Ciclo Autônomo 24/7 (${obsAnchor})`,
          rawContent: candidateFacts[0]?.statement || obsPattern,
          detectedPattern: obsPattern,
          latentCorrelation: `Ponte epistêmica consolidada no domínio ${item.domain} com zero-achismos verificado.`
        });
        worldLearnerOrganism.stats.lastEvolvedAt = new Date().toISOString();
        worldLearnerOrganism._save();
      }

      // Warm cross-domain global vector reasoning bridge
      let crossDomainBridges = 0;
      try {
        const crossRes = await globalOmniscienceRAG.executeGlobalCrossReasoning({
          prompt: item.topic,
          contextPrior: { company: 'NEXUS_AUTONOMOUS_RESEARCH', role: 'SCIENTIFIC_DAEMON' }
        });
        crossDomainBridges = crossRes?.crossDomainCorrelations?.length || 0;
      } catch (_) {}

      if (!customTopic) this.cursor = (this.cursor + 1) % SCIENTIFIC_CURRICULUM.length;
      this.totalCycles++;
      this.totalFactsApproved += approved;
      this.totalFactsBlocked += blocked;
      this.lastRunAt = new Date().toISOString();
      this.nextRunAt = new Date(Date.now() + this.intervalHours * 3600_000).toISOString();

      const summary = {
        cycleId: `cyc_${Date.now()}_${crypto.randomBytes(2).toString('hex')}`,
        trigger,
        topic: item.topic,
        domain: item.domain,
        startedAt,
        finishedAt: this.lastRunAt,
        papersFetched: ingested?.papers?.length || 0,
        factsApproved: approved,
        factsBlocked: blocked,
        graphNodesBefore: nodesBefore,
        graphNodesAfter: graphDB.nodes.size,
        trimmedNodes: trimmed,
        crossDomainBridges,
        publishedBlogSlug,
        integritySha256: crypto
          .createHash('sha256')
          .update(`${item.topic}|${approved}|${blocked}|${this.lastRunAt}`)
          .digest('hex')
          .slice(0, 16)
      };

      this.recentCycles.unshift(summary);
      if (this.recentCycles.length > 60) this.recentCycles.pop();
      this._save();

      return { ok: true, cycle: summary };
    } catch (e) {
      return { ok: false, error: e.message };
    } finally {
      this.running = false;
    }
  }

  /**
   * Destilação 100% anônima (Zero-PII) de interações reais de usuários para alimentar
   * o Portão Epistêmico Contínuo sem vazar nenhum dado pessoal.
   */
  distillUserInteractionSafely({ agentId = 'aura', userMessage = '', agentReply = '', lang = 'pt' } = {}) {
    if (process.env.NEXUS_TEST_MODE || securityController.emergencyLockdown || this.paused) {
      return { distilled: false, reason: 'SKIPPED_MODE_OR_LOCKDOWN' };
    }
    const cleanReply = redactPII(agentReply);
    if (cleanReply.length < 40) {
      return { distilled: false, reason: 'REPLY_TOO_SHORT' };
    }

    // Throttle per agent (15s) to prevent flooding on rapid chats
    const now = Date.now();
    const lastTs = this._lastDistillByAgent.get(agentId) || 0;
    if (now - lastTs < 15_000) {
      return { distilled: false, reason: 'THROTTLED' };
    }
    this._lastDistillByAgent.set(agentId, now);

    // Extract first clean informational sentence (max 160 chars) with zero PII
    const firstSentence = (cleanReply.match(/[^.!?]+[.!?]/)?.[0] || cleanReply).trim().slice(0, 160);
    if (firstSentence.length < 25 || firstSentence.includes('[REDACTED_')) {
      return { distilled: false, reason: 'CONTAINED_PII_OR_TOO_SHORT' };
    }

    // Verify anti-poisoning lineage on both input and distilled output
    const inCheck = c2Engine.inspectTrainingLineage(String(userMessage || ''));
    const outCheck = c2Engine.inspectTrainingLineage(firstSentence);
    if (!inCheck.clean || !outCheck.clean) {
      this.totalFactsBlocked++;
      this._save();
      return { distilled: false, reason: 'BLOCKED_ANTI_POISONING' };
    }

    const evalRes = continuousLearningValidator.evaluateAssertion({
      statement: `[Síntese Anônima ${lang.toUpperCase()}] ${firstSentence}`,
      agentId: String(agentId || 'aura').toUpperCase(),
      category: 'ANONYMIZED_INTERACTION_LEARNING'
    });

    if (evalRes.ok) {
      this.totalUserDistillations++;
      this.totalFactsApproved++;
    } else {
      this.totalFactsBlocked++;
    }
    this._save();
    return { distilled: evalRes.ok, verdict: evalRes.verdict };
  }

  setPaused(paused) {
    this.paused = Boolean(paused);
    this._save();
    return this.getStatus();
  }

  startScheduler() {
    if (process.env.NEXUS_TEST_MODE) return;
    if (this._timer) return;

    const intervalMs = this.intervalHours * 3600_000;
    const lastMs = this.lastRunAt ? Date.parse(this.lastRunAt) : 0;
    const elapsed = Date.now() - lastMs;

    // If last cycle was > interval ago (or never ran), schedule a safe initial cycle 90s after boot
    if (!lastMs || elapsed >= intervalMs) {
      this.nextRunAt = new Date(Date.now() + 90_000).toISOString();
      this._bootTimer = setTimeout(() => {
        this.runCycle({ trigger: 'BOOT_CATCHUP' }).catch(() => {});
      }, 90_000);
      this._bootTimer.unref?.();
    } else {
      this.nextRunAt = new Date(lastMs + intervalMs).toISOString();
    }

    this._timer = setInterval(() => {
      this.runCycle({ trigger: 'SCHEDULED' }).catch(() => {});
    }, intervalMs);
    this._timer.unref?.();
    this._save();
  }

  getStatus() {
    return {
      status: securityController.emergencyLockdown
        ? 'LOCKDOWN_HALTED'
        : (this.paused ? 'PAUSED_BY_OWNER' : (this.running ? 'LEARNING_NOW' : 'ACTIVE_24_7')),
      paused: this.paused,
      running: this.running,
      intervalHours: this.intervalHours,
      curriculumSize: SCIENTIFIC_CURRICULUM.length,
      nextTopic: SCIENTIFIC_CURRICULUM[this.cursor % SCIENTIFIC_CURRICULUM.length]?.topic,
      totalCycles: this.totalCycles,
      totalFactsApproved: this.totalFactsApproved,
      totalFactsBlocked: this.totalFactsBlocked,
      totalUserDistillations: this.totalUserDistillations,
      lastRunAt: this.lastRunAt,
      nextRunAt: this.nextRunAt,
      zeroPiiRedactionEnforced: true,
      allowedSources: ['Wikipedia Scientific REST API', 'Crossref Peer-Reviewed DOI Registry', 'Europe PMC Open-Access'],
      graphNodesCap: MAX_GRAPH_NODES,
      recentCycles: this.recentCycles.slice(0, 15)
    };
  }
}

export const autonomousLearningDaemon = new AutonomousLearningDaemon();
export default autonomousLearningDaemon;
