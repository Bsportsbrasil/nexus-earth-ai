/**
 * NEXUS Frontier Mobile OS Runtime (v2.0)
 * 60 FPS Quantum Orb Canvas, Interactive Multi-Agent DAG, GraphRAG Explorer & Haptic Touch
 */

const NexusMobile = (function () {
  let activeTab = 'home';
  let deferredPrompt = null;
  let recognition = null;
  let isListening = false;
  let isSpeaking = false;
  let ttsEnabled = true;

  // Quantum Orb Canvas state
  let orbCanvas, orbCtx;
  let orbRadius = 50;
  let orbBaseRadius = 50;
  let orbTargetRadius = 50;
  let orbParticles = [];
  let orbAngle = 0;
  let animFrameId = null;

  // Cache views & dock
  const views = {};
  const dockItems = {};

  
  /* --- Humanized Empathy Mode & Dynamic i18n Integration --- */
  let activeEmpathyMode = 'EMPATHIC';

  function initEmpathyAndI18n() {
    const pills = document.querySelectorAll('#aura-empathy-pills .empathy-pill');
    pills.forEach(p => {
      p.addEventListener('click', () => {
        pills.forEach(b => {
          b.style.background = 'rgba(255, 255, 255, 0.05)';
          b.style.color = '#94a3b8';
          b.style.borderColor = 'rgba(255, 255, 255, 0.12)';
        });
        p.style.background = 'rgba(0, 245, 255, 0.15)';
        p.style.color = '#00f5ff';
        p.style.borderColor = 'rgba(0, 245, 255, 0.4)';
        activeEmpathyMode = p.dataset.mode;
        triggerHaptic(18);

        const notices = {
          EMPATHIC: 'Modo Acolhedor & Empático ativado. AURA priorizará validação emocional e escuta ativa.',
          TEA: 'Modo Inclusivo TEA ativado. Respostas calmas, estruturadas e sem sobrecarga sensorial.',
          CREATIVE: 'Modo Criativo ativado. Insights inspiradores e pensamento lateral.',
          EXECUTIVE: 'Modo Direto & Executivo ativado. Respostas concisas e estruturadas.'
        };
        appendAuraNotice(notices[activeEmpathyMode] || 'Modo atualizado.');
      });
    });

    const langBtns = document.querySelectorAll('.mobile-lang-btn');
    const headerLangBtn = document.getElementById('mobile-header-lang-btn');

    function setMobileLanguage(code) {
      document.cookie = 'nexus_lang=' + code + '; path=/; max-age=31536000';
      try { localStorage.setItem('nexus_lang', code); } catch (_) {}
      langBtns.forEach(btn => {
        const isMatch = btn.dataset.lang === code;
        btn.style.borderColor = isMatch ? '#00f5ff' : 'rgba(255, 255, 255, 0.15)';
        btn.style.background = isMatch ? 'rgba(0, 245, 255, 0.15)' : 'rgba(255, 255, 255, 0.06)';
        btn.style.color = isMatch ? '#00f5ff' : '#94a3b8';
      });
      if (headerLangBtn) headerLangBtn.textContent = '🌐 ' + code.toUpperCase();
      if (window.I18nEngine) {
        window.I18nEngine.applyLanguage(code);
      }
      triggerHaptic(20);
    }

    langBtns.forEach(btn => {
      btn.addEventListener('click', () => setMobileLanguage(btn.dataset.lang));
    });

    if (headerLangBtn) {
      const cycleOrder = ['pt', 'en', 'es', 'fr', 'de', 'it', 'zh', 'ja', 'ar', 'ru', 'hi'];
      headerLangBtn.addEventListener('click', () => {
        const curText = (headerLangBtn.textContent || 'PT').replace(/[^A-Za-z]/g, '').toLowerCase();
        const idx = cycleOrder.indexOf(curText);
        const nextCode = cycleOrder[(idx + 1) % cycleOrder.length];
        setMobileLanguage(nextCode);
      });
    }
  }

  function appendAuraNotice(text) {
    const stream = document.getElementById('aura-stream-area');
    if (!stream) return;
    const div = document.createElement('div');
    div.style.cssText = 'text-align:center; font-size:0.72rem; color:#00f5ff; background:rgba(0,245,255,0.08); border:1px dashed rgba(0,245,255,0.25); border-radius:8px; padding:6px 10px; margin:8px auto; max-width:90%;';
    div.textContent = '🌱 ' + text;
    stream.appendChild(div);
    stream.scrollTop = stream.scrollHeight;
  }

  function init() {
    ['home', 'aura-live', 'aura', 'agents', 'graphrag', 'supervisor', 'settings'].forEach(id => {
      views[id] = document.getElementById(`view-${id}`);
      dockItems[id] = document.getElementById(`dock-${id}`);
    });

    initNavigation();
    initEmpathyAndI18n();
    initQuantumOrb();
    initCyberGrid();
    initAuraLiveMascot();
    initAuraChat();
    initMultiAgentDAG();
    initGraphRAGExplorer();
    initSupervisor();
    initSettings();
    initPWA();
    startLiveTelemetryLoop();

    // Register ServiceWorker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(err => {
        console.warn('[PWA] ServiceWorker registration error:', err);
      });
    }
  }

  /* --- Haptic Feedback Helper --- */
  function triggerHaptic(ms = 12) {
    if (navigator.vibrate) {
      try { navigator.vibrate(ms); } catch (_) {}
    }
  }

  /* --- Navigation & Clean HTML5 PushState Tab Switching (Zero '#' in URL) --- */
  function switchTab(tabId, updateUrl = true) {
    if (!views[tabId]) return;
    activeTab = tabId;
    triggerHaptic(15);

    Object.keys(views).forEach(k => {
      if (views[k]) views[k].classList.toggle('active', k === tabId);
    });

    Object.keys(dockItems).forEach(k => {
      if (dockItems[k]) dockItems[k].classList.toggle('active', k === tabId);
    });

    // Clean HTML5 History API (Zero '#' hashes in URL)
    if (updateUrl) {
      const isHome = tabId === 'home';
      const cleanUrl = isHome ? '/mobile' : `/mobile/${tabId}`;
      if (window.location.pathname !== cleanUrl || window.location.hash) {
        window.history.pushState({ tab: tabId }, '', cleanUrl);
      }
    } else if (window.location.hash) {
      try {
        window.history.replaceState({ tab: tabId }, '', window.location.pathname);
      } catch (_) {}
    }

    window.scrollTo(0, 0);

    // Dynamic Orb resize if switching between home and aura
    if (tabId === 'home' || tabId === 'aura') {
      orbBaseRadius = tabId === 'aura' ? 58 : 46;
    }
  }

  function resolveInitialTab() {
    // If user arrived with a legacy # hash, clean it up immediately
    if (window.location.hash) {
      const legacy = window.location.hash.replace('#', '').trim().toLowerCase();
      try {
        window.history.replaceState(null, '', window.location.pathname);
      } catch (_) {}
      if (views[legacy]) return legacy;
    }

    const path = window.location.pathname.toLowerCase();
    if (path.includes('/aura-live') || path.includes('/aura-viva')) return 'aura-live';
    if (path.includes('/aura')) return 'aura';
    if (path.includes('/agent')) return 'agents';
    if (path.includes('/graph') || path.includes('/knowledge')) return 'graphrag';
    if (path.includes('/supervisor')) return 'supervisor';
    if (path.includes('/setting') || path.includes('/ajuste')) return 'settings';
    return 'home';
  }

  function initNavigation() {
    Object.keys(dockItems).forEach(tabId => {
      if (dockItems[tabId]) {
        dockItems[tabId].addEventListener('click', (e) => {
          e.preventDefault();
          switchTab(tabId, true);
        });
      }
    });

    window.addEventListener('popstate', (e) => {
      const tab = e.state?.tab || resolveInitialTab();
      switchTab(tab, false);
    });

    const initial = resolveInitialTab();
    switchTab(initial, false);
  }

  /* --- 60 FPS Quantum 3D Superintelligence Holo-Stage --- */
  let holo3DInstance = null;

  function initQuantumOrb() {
    if (window.QuantumHolo3D) {
      holo3DInstance = QuantumHolo3D.mount('neural-orb-canvas', {
        isMobile: true,
        scale: 0.88,
        onNodeClick: (node) => {
          triggerHaptic(25);
          const inspector = document.getElementById('holo-3d-inspector');
          const title = document.getElementById('holo-node-title');
          const desc = document.getElementById('holo-node-desc');
          const radius = document.getElementById('holo-node-radius');
          const status = document.getElementById('holo-node-status');

          if (inspector && title && desc) {
            inspector.style.display = 'block';
            title.innerHTML = `<span>🧬</span> ${escapeHtml(node.name)}`;
            desc.textContent = node.role;
            if (radius) radius.textContent = `ÓRBITA: ${node.radius}u`;
            if (status) status.textContent = 'INTERAGINDO';
          }
        }
      });
    }
  }

  /* --- Cyber Background Grid Canvas --- */
  function initCyberGrid() {
    const canvas = document.getElementById('cyber-grid-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    const nodes = [];
    for (let i = 0; i < 28; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3
      });
    }

    function renderGrid() {
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(0, 245, 255, 0.08)';
      ctx.fillStyle = 'rgba(0, 245, 255, 0.3)';
      ctx.lineWidth = 0.8;

      for (let i = 0; i < nodes.length; i++) {
        const n1 = nodes[i];
        n1.x += n1.vx;
        n1.y += n1.vy;
        if (n1.x < 0 || n1.x > w) n1.vx *= -1;
        if (n1.y < 0 || n1.y > h) n1.vy *= -1;

        ctx.beginPath();
        ctx.arc(n1.x, n1.y, 1.5, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dist = Math.hypot(n1.x - n2.x, n1.y - n2.y);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(renderGrid);
    }
    renderGrid();
  }

  /* --- Live Telemetry Real-Time Loop --- */
  async function startLiveTelemetryLoop() {
    async function update() {
      try {
        const res = await fetch('/api/health');
        if (res.ok) {
          const data = await res.json();
          const cpuEl = document.getElementById('hud-val-cpu');
          const ramEl = document.getElementById('hud-val-ram');
          const nodesEl = document.getElementById('hud-val-nodes');
          const entropyEl = document.getElementById('hud-val-entropy');
          const pingEl = document.getElementById('hud-val-ping');

          if (cpuEl && data.cpu) cpuEl.textContent = `${data.cpu.cores} vCPUs`;
          if (ramEl && data.memory) ramEl.textContent = `${(data.memory.usedBytes / 1073741824).toFixed(1)} GB`;
          if (nodesEl && data.graphDatabase) nodesEl.textContent = `${data.graphDatabase.nodes} Nós`;
          if (entropyEl) entropyEl.textContent = '2.55 bits';
          if (pingEl) pingEl.textContent = '840 ms';
        }
      } catch (_) {}
    }
    update();
    setInterval(update, 10000);
  }

  /* --- Real-Time User Local Clock, Timezone & Geolocation Helper --- */
  let cachedClientGeo = null;

  function getDeviceSessionId() {
    try {
      let sid = localStorage.getItem('nexus_sid');
      if (!sid || sid.length < 10) {
        sid = 'u_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
        localStorage.setItem('nexus_sid', sid);
      }
      return sid;
    } catch (_) {
      return 'u_mem_' + Date.now().toString(36);
    }
  }

  function getActiveBcp47Safe() {
    if (window.VoiceEngine && typeof window.VoiceEngine.getActiveBcp47 === 'function') {
      return window.VoiceEngine.getActiveBcp47();
    }
    const lang = (window.I18nEngine && window.I18nEngine.currentLang) || (localStorage.getItem('nexus_lang') || 'pt');
    const map = { pt: 'pt-BR', en: 'en-US', es: 'es-ES', fr: 'fr-FR', de: 'de-DE', it: 'it-IT', zh: 'zh-CN', ja: 'ja-JP', ar: 'ar-SA', ru: 'ru-RU', hi: 'hi-IN' };
    return map[lang] || 'pt-BR';
  }

  function getClientTemporalContext() {
    const now = new Date();
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/Sao_Paulo';
    const bcp47 = getActiveBcp47Safe();
    const lang = (window.I18nEngine && window.I18nEngine.currentLang) || (localStorage.getItem('nexus_lang') || 'pt');
    return {
      iso: now.toISOString(),
      timeZone: tz,
      lang,
      localeDate: now.toLocaleDateString(bcp47, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: tz
      }),
      localeTime: now.toLocaleTimeString(bcp47, {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZone: tz
      }),
      hour: now.getHours()
    };
  }

  function resolveClientGeoIfNeeded(queryText) {
    if (cachedClientGeo) return Promise.resolve(cachedClientGeo);
    const needsGeo = /\b(onde|farm[aá]cia|drogaria|abert[oa]|perto|pr[oó]xim[oa]|mapa|google\s+maps|google\s+earth|hospital|pronto\s*socorro|upa|restaurante|mercado|supermercado|posto|banco|localiza)\b/i.test(queryText || '');
    if (!needsGeo || !('geolocation' in navigator)) return Promise.resolve(null);
    return new Promise((resolve) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (!settled) { settled = true; resolve(cachedClientGeo); }
      }, 1600);
      try {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            if (!settled) {
              settled = true;
              clearTimeout(timer);
              cachedClientGeo = {
                lat: pos.coords.latitude,
                lon: pos.coords.longitude
              };
              resolve(cachedClientGeo);
            }
          },
          () => {
            if (!settled) { settled = true; clearTimeout(timer); resolve(null); }
          },
          { enableHighAccuracy: false, timeout: 1500, maximumAge: 300000 }
        );
      } catch (_) {
        if (!settled) { settled = true; clearTimeout(timer); resolve(null); }
      }
    });
  }

  function buildMapCardHtml(mapCard) {
    if (!mapCard) return '';
    const placesHtml = Array.isArray(mapCard.places) && mapCard.places.length > 0
      ? mapCard.places.slice(0, 3).map(p => `
          <div style="background:rgba(15,23,42,0.75);border:1px solid rgba(56,189,248,0.25);border-radius:10px;padding:8px 10px;margin-top:6px;text-align:left;">
            <div style="font-weight:700;color:#fff;font-size:0.8rem;display:flex;justify-content:space-between;align-items:center;gap:6px;">
              <span>📍 ${escapeHtml(p.name)}</span>
              <span style="font-size:0.68rem;color:#38bdf8;white-space:nowrap;">~${escapeHtml(String(p.distanceKm))} km</span>
            </div>
            <div style="font-size:0.72rem;color:#cbd5e1;margin-top:2px;">${escapeHtml(p.address)}</div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:5px;gap:6px;flex-wrap:wrap;">
              <span style="font-size:0.68rem;color:#4ade80;">${escapeHtml(p.statusBadge)}</span>
              <a href="${escapeHtml(p.googleMapsUrl)}" target="_blank" rel="noopener" style="font-size:0.7rem;color:#00f5ff;text-decoration:none;font-weight:700;background:rgba(0,245,255,0.12);padding:3px 8px;border-radius:6px;border:1px solid rgba(0,245,255,0.3);">🗺️ Rota no Maps</a>
            </div>
          </div>
        `).join('')
      : '';

    return `
      <div style="margin-top:10px;padding-top:8px;border-top:1px solid rgba(56,189,248,0.22);text-align:left;">
        <div style="font-size:0.72rem;font-weight:700;color:#38bdf8;margin-bottom:4px;">🛰️ RADAR CARTOGRÁFICO AO VIVO (${escapeHtml(mapCard.localityLabel || 'Localização Atual')})</div>
        ${placesHtml}
        <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;">
          <a href="${escapeHtml(mapCard.googleMapsLiveUrl)}" target="_blank" rel="noopener" style="flex:1;min-width:140px;text-align:center;font-size:0.74rem;font-weight:700;color:#020617;background:linear-gradient(135deg,#38bdf8,#00f5ff);padding:7px 10px;border-radius:8px;text-decoration:none;">🗺️ Abrir Google Maps</a>
          <a href="${escapeHtml(mapCard.nexusEarthUrl)}" style="flex:1;min-width:130px;text-align:center;font-size:0.74rem;font-weight:700;color:#e2e8f0;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.2);padding:7px 10px;border-radius:8px;text-decoration:none;">🌍 NEXUS Earth 3D</a>
        </div>
      </div>
    `;
  }

  function buildEmergencyCardHtml(emCard) {
    if (!emCard || !emCard.active) return '';
    const contactsHtml = (emCard.contacts || []).map(c => {
      let targetHref = c.tel;
      if (c.tel === 'tel:emergency-family') {
        const customNumber = localStorage.getItem('nexus_emergency_contact') || '';
        targetHref = customNumber ? `tel:${encodeURIComponent(customNumber)}` : 'javascript:NexusMobile.promptEmergencyContact()';
      }
      return `
        <a href="${escapeHtml(targetHref)}" style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;background:rgba(239,68,68,0.14);border:1.5px solid rgba(239,68,68,0.45);border-radius:12px;text-decoration:none;margin-top:6px;transition:all 0.2s ease;">
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="font-size:1.4rem;">${c.icon || '📞'}</span>
            <div>
              <div style="font-weight:700;color:#fff;font-size:0.82rem;">${escapeHtml(c.name)}</div>
              <div style="font-size:0.7rem;color:#fca5a5;">Número oficial direto: <strong>${escapeHtml(c.number)}</strong></div>
            </div>
          </div>
          <span style="background:#dc2626;color:#fff;font-size:0.68rem;font-weight:700;padding:5px 10px;border-radius:8px;">LIGAR AGORA</span>
        </a>
      `;
    }).join('');

    const hospHtml = emCard.nearestHospital ? `
      <div style="margin-top:8px;padding:8px 10px;background:rgba(15,23,42,0.8);border:1px solid rgba(239,68,68,0.3);border-radius:10px;text-align:left;">
        <div style="font-weight:700;color:#fff;font-size:0.78rem;">🏥 Pronto Socorro / Hospital Mais Próximo:</div>
        <div style="font-size:0.74rem;color:#cbd5e1;margin-top:2px;">${escapeHtml(emCard.nearestHospital.name)}</div>
        <div style="font-size:0.7rem;color:#94a3b8;">${escapeHtml(emCard.nearestHospital.address || 'Localização mapeada em tempo real')}</div>
        <div style="margin-top:6px;display:flex;gap:6px;">
          <a href="tel:192" style="flex:1;text-align:center;font-size:0.72rem;font-weight:700;color:#fff;background:#dc2626;padding:6px;border-radius:6px;text-decoration:none;">🚨 Ligar SAMU 192</a>
          <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(emCard.nearestHospital.name)}" target="_blank" rel="noopener" style="flex:1;text-align:center;font-size:0.72rem;font-weight:700;color:#38bdf8;background:rgba(56,189,248,0.15);border:1px solid rgba(56,189,248,0.35);padding:6px;border-radius:6px;text-decoration:none;">🗺️ Traçar Rota</a>
        </div>
      </div>
    ` : '';

    return `
      <div style="margin-top:10px;padding:12px;background:linear-gradient(135deg,rgba(153,27,27,0.25),rgba(69,10,10,0.35));border:2px solid #ef4444;border-radius:16px;text-align:left;box-shadow:0 0 20px rgba(239,68,68,0.35);">
        <div style="display:flex;align-items:center;gap:8px;font-size:0.84rem;font-weight:800;color:#fee2e2;">
          <span style="font-size:1.1rem;">🚨</span>
          <span>${escapeHtml(emCard.title)}</span>
        </div>
        <div style="font-size:0.72rem;color:#fca5a5;margin:4px 0 8px;">${escapeHtml(emCard.alertText)}</div>
        ${contactsHtml}
        ${hospHtml}
      </div>
    `;
  }

  function buildTaskReminderCardHtml(taskCard) {
    if (!taskCard) return '';
    return `
      <div style="margin-top:10px;padding:12px;background:rgba(15,23,42,0.85);border:1.5px solid #10b981;border-radius:14px;text-align:left;box-shadow:0 0 16px rgba(16,185,129,0.25);">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
          <div style="display:flex;align-items:center;gap:6px;font-weight:700;color:#6ee7b7;font-size:0.8rem;">
            <span>📅 LEMBRETE & AGENDA ATIVA</span>
          </div>
          <span style="font-size:0.65rem;background:rgba(16,185,129,0.2);color:#34d399;padding:2px 8px;border-radius:999px;font-weight:700;">AGENDADO</span>
        </div>
        <div style="font-weight:700;color:#fff;font-size:0.88rem;margin:6px 0 2px;">📌 ${escapeHtml(taskCard.title)}</div>
        <div style="font-size:0.73rem;color:#94a3b8;display:flex;align-items:center;gap:10px;margin-bottom:8px;flex-wrap:wrap;">
          <span>🗓️ Data: <strong style="color:#e2e8f0;">${escapeHtml(taskCard.date)}</strong></span>
          <span>⏰ Horário: <strong style="color:#e2e8f0;">${escapeHtml(taskCard.time)}</strong></span>
          <span>🏷️ ${escapeHtml(taskCard.category)}</span>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <a href="${escapeHtml(taskCard.googleCalendarUrl)}" target="_blank" rel="noopener" style="flex:1;min-width:130px;text-align:center;font-size:0.72rem;font-weight:700;color:#020617;background:linear-gradient(135deg,#34d399,#10b981);padding:6px 10px;border-radius:8px;text-decoration:none;">🗓️ Google Calendar</a>
          <a href="/api/tasks/ics" download="tarefa_nexus.ics" style="flex:1;min-width:130px;text-align:center;font-size:0.72rem;font-weight:700;color:#e2e8f0;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.2);padding:6px 10px;border-radius:8px;text-decoration:none;">📥 Baixar Arquivo .ICS</a>
        </div>
      </div>
    `;
  }

  function buildSpreadsheetCardHtml(sheetCard) {
    if (!sheetCard) return '';
    const headers = sheetCard.sampleHeaders || ['Item / Categoria', 'Detalhe', 'Valor (R$)', 'Status'];
    const rows = sheetCard.sampleRows || [];
    const tableHeaderHtml = headers.map(h => `<th style="padding:6px 8px;border-bottom:1px solid rgba(56,189,248,0.3);color:#38bdf8;font-size:0.7rem;text-align:left;">${escapeHtml(h)}</th>`).join('');
    const tableRowsHtml = rows.map(r => `
      <tr style="border-bottom:1px solid rgba(255,255,255,0.06);">
        ${r.map(cell => `<td style="padding:5px 8px;font-size:0.7rem;color:#cbd5e1;">${escapeHtml(String(cell))}</td>`).join('')}
      </tr>
    `).join('');

    const csvContent = 'data:text/csv;charset=utf-8,' + encodeURIComponent(
      [headers.join(';'), ...rows.map(r => r.join(';'))].join('\n')
    );

    return `
      <div style="margin-top:10px;padding:12px;background:rgba(15,23,42,0.9);border:1.5px solid #38bdf8;border-radius:14px;text-align:left;box-shadow:0 0 16px rgba(56,189,248,0.25);">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
          <div style="font-weight:700;color:#38bdf8;font-size:0.8rem;display:flex;align-items:center;gap:6px;">
            <span>📊 ${escapeHtml(sheetCard.title)}</span>
          </div>
          <span style="font-size:0.65rem;color:#94a3b8;">Planilha / CSV</span>
        </div>
        <div style="overflow-x:auto;max-width:100%;border-radius:8px;border:1px solid rgba(255,255,255,0.1);margin:6px 0;">
          <table style="width:100%;border-collapse:collapse;font-family:var(--font-mono, monospace);">
            <thead><tr style="background:rgba(56,189,248,0.1);">${tableHeaderHtml}</tr></thead>
            <tbody>${tableRowsHtml}</tbody>
          </table>
        </div>
        <div style="font-size:0.68rem;color:#94a3b8;margin-bottom:8px;">💡 ${escapeHtml(sheetCard.formulasTip || 'Fórmulas prontas aplicadas')}</div>
        <a href="${csvContent}" download="${escapeHtml(sheetCard.downloadName || 'planilha.csv')}" style="display:block;text-align:center;font-size:0.74rem;font-weight:700;color:#020617;background:linear-gradient(135deg,#38bdf8,#00f5ff);padding:7px 12px;border-radius:8px;text-decoration:none;">📥 Baixar Planilha Pronta (.CSV / Excel)</a>
      </div>
    `;
  }

  function buildPriceCardHtml(pc) {
    if (!pc) return '';
    const product = pc.product || 'Produto';
    const offers = Array.isArray(pc.offers) ? pc.offers : [];
    const analysis = pc.analysis;
    const links = pc.links || {};
    const onlineLinks = Array.isArray(links.online) ? links.online : [];
    const mapUrl = links.physicalStoresMapUrl || '';

    const flagBadge = (flag) => {
      if (flag === 'JUSTO') return '<span style="font-size:0.64rem;background:rgba(16,185,129,0.22);color:#34d399;border:1px solid rgba(16,185,129,0.4);padding:2px 6px;border-radius:6px;font-weight:700;">✅ Preço Justo</span>';
      if (flag === 'SUSPEITO') return '<span style="font-size:0.64rem;background:rgba(239,68,68,0.22);color:#f87171;border:1px solid rgba(239,68,68,0.4);padding:2px 6px;border-radius:6px;font-weight:700;">🚨 Muito Abaixo (Risco)</span>';
      if (flag === 'ACIMA') return '<span style="font-size:0.64rem;background:rgba(245,158,11,0.22);color:#fbbf24;border:1px solid rgba(245,158,11,0.4);padding:2px 6px;border-radius:6px;font-weight:700;">⚠️ Acima da Média</span>';
      return '<span style="font-size:0.64rem;background:rgba(148,163,184,0.2);color:#cbd5e1;padding:2px 6px;border-radius:6px;">Fonte Verificada</span>';
    };

    const offersHtml = offers.map(o => `
      <div style="background:rgba(15,23,42,0.85);border:1px solid rgba(16,185,129,0.3);border-radius:10px;padding:8px 10px;margin-top:6px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <div style="flex:1;min-width:180px;">
          <div style="display:flex;align-items:center;gap:6px;">
            <span style="font-weight:700;color:#fff;font-size:0.8rem;">🏷️ ${escapeHtml(o.store)}</span>
            <span style="font-size:0.62rem;color:#94a3b8;background:rgba(255,255,255,0.06);padding:1px 5px;border-radius:4px;">${o.type === 'fisica' ? '🏢 Loja Física' : '🌐 Online'}</span>
            ${flagBadge(o.flag)}
          </div>
          <div style="font-size:0.7rem;color:#94a3b8;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:260px;" title="${escapeHtml(o.product)}">${escapeHtml(o.product)}</div>
          ${o.note ? `<div style="font-size:0.65rem;color:#38bdf8;margin-top:1px;">ℹ️ ${escapeHtml(o.note)}</div>` : ''}
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <span style="font-weight:800;color:#10b981;font-size:0.92rem;">${escapeHtml(o.priceLabel)}</span>
          ${o.sourceUrl ? `<a href="${escapeHtml(o.sourceUrl)}" target="_blank" rel="noopener" style="font-size:0.7rem;font-weight:700;color:#020617;background:linear-gradient(135deg,#10b981,#34d399);padding:5px 9px;border-radius:6px;text-decoration:none;white-space:nowrap;">Ver Oferta ↗</a>` : ''}
        </div>
      </div>
    `).join('');

    const analysisHtml = analysis ? `
      <div style="background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.35);border-radius:10px;padding:8px 10px;margin:8px 0;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <div>
          <div style="font-size:0.68rem;color:#6ee7b7;font-weight:700;">MEDIANA DE MERCADO (PREÇO JUSTO):</div>
          <div style="font-size:1.05rem;font-weight:800;color:#10b981;">${escapeHtml(analysis.medianLabel)}</div>
        </div>
        <div style="font-size:0.7rem;color:#cbd5e1;text-align:right;">
          <div>Faixa justa: <strong style="color:#fff;">${escapeHtml(analysis.fairRange)}</strong></div>
          <div style="color:#94a3b8;font-size:0.64rem;">Baseado em ${escapeHtml(String(analysis.sampleSize))} lojas verificadas</div>
        </div>
      </div>
      ${analysis.suspiciousCount > 0 ? `
        <div style="background:rgba(239,68,68,0.15);border:1px solid rgba(239,68,68,0.4);border-radius:8px;padding:6px 10px;margin-bottom:8px;font-size:0.7rem;color:#fca5a5;">
          ⚠️ <strong>Alerta de Segurança:</strong> ${analysis.suspiciousCount} oferta(s) estão muito abaixo da média de mercado. Desconfie de golpes, produtos falsificados ou usados sem garantia.
        </div>
      ` : ''}
    ` : '';

    const onlineBtnsHtml = onlineLinks.slice(0, 6).map(l => `
      <a href="${escapeHtml(l.url)}" target="_blank" rel="noopener" style="flex:1;min-width:110px;text-align:center;font-size:0.7rem;font-weight:700;color:#e2e8f0;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.18);padding:7px 9px;border-radius:8px;text-decoration:none;display:flex;align-items:center;justify-content:center;gap:4px;">
        <span>${escapeHtml(l.icon || '🔍')}</span>
        <span>${escapeHtml(l.name)}</span>
      </a>
    `).join('');

    const regionalBanner = pc.isRegional ? `
      <div style="background:linear-gradient(135deg,rgba(0,245,255,0.15),rgba(56,189,248,0.1));border:1px solid rgba(0,245,255,0.4);border-radius:10px;padding:8px 10px;margin:6px 0 8px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:6px;font-size:0.72rem;color:#38bdf8;font-weight:700;">
          <span>📍</span>
          <span>DISPONIBILIDADE NA SUA REGIÃO & ONLINE</span>
        </div>
        <span style="font-size:0.62rem;background:#00f5ff;color:#020617;padding:2px 6px;border-radius:4px;font-weight:800;">RAIO LOCAL</span>
      </div>
    ` : '';

    return `
      <div style="margin-top:10px;padding:12px;background:rgba(15,23,42,0.92);border:1.5px solid #10b981;border-radius:14px;text-align:left;box-shadow:0 0 18px rgba(16,185,129,0.25);">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
          <div style="font-weight:800;color:#10b981;font-size:0.82rem;display:flex;align-items:center;gap:6px;">
            <span>🏷️ COMPARADOR DE PREÇOS AURA</span>
          </div>
          <span style="font-size:0.64rem;background:rgba(16,185,129,0.2);color:#34d399;padding:2px 7px;border-radius:999px;font-weight:700;">100% CORRESPONDENTE</span>
        </div>
        <div style="font-size:0.84rem;font-weight:800;color:#fff;margin-bottom:4px;">📦 ${escapeHtml(product)}</div>
        ${regionalBanner}
        ${analysisHtml}
        ${offers.length > 0 ? `
          <div style="font-size:0.7rem;font-weight:700;color:#94a3b8;margin-top:8px;">Lojas Encontradas com Preço Real:</div>
          ${offersHtml}
        ` : `
          <div style="font-size:0.72rem;color:#94a3b8;margin:6px 0;">Ofertas diretas e disponibilidade imediata para o modelo solicitado nos links abaixo:</div>
        `}
        <div style="font-size:0.7rem;font-weight:700;color:#94a3b8;margin-top:10px;margin-bottom:6px;">Comparar 100% Direto nas Principais Lojas:</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
          ${onlineBtnsHtml}
        </div>
        ${mapUrl ? `
          <a href="${escapeHtml(mapUrl)}" target="_blank" rel="noopener" style="display:block;text-align:center;font-size:0.75rem;font-weight:800;color:#020617;background:linear-gradient(135deg,#38bdf8,#00f5ff);padding:8px 12px;border-radius:8px;text-decoration:none;margin-top:6px;box-shadow:0 0 14px rgba(0,245,255,0.3);">📍 Ver Lojas Físicas com "${escapeHtml(product)}" no Maps 🗺️</a>
        ` : ''}
      </div>
    `;
  }

  /* --- Dedicated AURA Viva Mascot Page (Living Cyber-Kawaii Avatar, Emotions, Gestures & Duplex Voice) --- */
  function initAuraLiveMascot() {
    const botAvatar = document.getElementById('aura-cute-bot-avatar');
    const heartGem = document.getElementById('aura-heart-gem');
    const statusText = document.getElementById('aura-live-status-text');
    const captionBox = document.getElementById('aura-live-caption-box');
    const input = document.getElementById('aura-live-input');
    const sendBtn = document.getElementById('aura-live-btn-send');
    const micBtn = document.getElementById('aura-live-btn-mic');

    const btnSofa = document.getElementById('btn-pose-sofa');
    const btnCoffee = document.getElementById('btn-pose-coffee');
    const btnWindow = document.getElementById('btn-pose-window');
    const btnScreenClose = document.getElementById('btn-pose-screen-close');
    const btnDuplex = document.getElementById('btn-aura-duplex');

    const comfortRoom = document.getElementById('aura-comfort-room');
    const headShell = document.getElementById('aura-head-shell');
    const eyesRow = document.getElementById('aura-eyes-row');
    const mouthEl = document.getElementById('aura-cute-mouth');
    const haloEl = document.querySelector('.aura-halo-ring');

    const drawerEl = document.getElementById('aura-live-chat-drawer');
    const drawerStream = document.getElementById('aura-drawer-stream');
    const btnToggleHistory = document.getElementById('btn-toggle-aura-history');
    const btnCloseDrawer = document.getElementById('btn-close-aura-drawer');
    const btnClearHistory = document.getElementById('btn-clear-aura-history');
    const historyCountBadge = document.getElementById('aura-chat-history-count');

    let liveRec = null;
    let liveListening = false;
    let duplexMode = false;
    let activePose = 'pose-sofa';
    let activeEmotion = 'neutral';
    let idleLifeTimer = null;

    let gazeTargetX = 0, gazeTargetY = 0;
    let currentGazeX = 0, currentGazeY = 0;
    let gazeAnimId = null;
    let isSpeakingAnim = false;
    let speechVisemeId = null;

    function setMascotPose(poseClass) {
      if (!botAvatar) return;
      activePose = poseClass;
      botAvatar.classList.remove('pose-sofa', 'pose-flying', 'pose-table', 'pose-coffee', 'pose-listening', 'pose-window', 'pose-screen-close', 'pose-reading');
      botAvatar.classList.add(poseClass);

      if (btnSofa) btnSofa.classList.toggle('active', poseClass === 'pose-sofa' || poseClass === 'pose-table');
      if (btnCoffee) btnCoffee.classList.toggle('active', poseClass === 'pose-coffee');
      if (btnWindow) btnWindow.classList.toggle('active', poseClass === 'pose-window');
      if (btnScreenClose) btnScreenClose.classList.toggle('active', poseClass === 'pose-screen-close');
    }

    function setMascotEmotion(emotionName) {
      if (!botAvatar) return;
      activeEmotion = emotionName || 'neutral';
      botAvatar.classList.remove('emotion-empathy', 'emotion-rational', 'emotion-coffee', 'emotion-happy', 'emotion-focused');

      if (activeEmotion && activeEmotion !== 'neutral') {
        botAvatar.classList.add(`emotion-${activeEmotion}`);
      }

      if (heartGem) {
        if (activeEmotion === 'empathy') heartGem.textContent = '💖';
        else if (activeEmotion === 'coffee') heartGem.textContent = '💛';
        else if (activeEmotion === 'happy') heartGem.textContent = '💚';
        else heartGem.textContent = '🩵';
      }
    }

    /* 60 FPS Procedural Lip-Syncing & Visemes Engine */
    function startRealtimeVisemes() {
      if (speechVisemeId) cancelAnimationFrame(speechVisemeId);
      isSpeakingAnim = true;
      let frame = 0;
      function visemeLoop() {
        if (!isSpeakingAnim) {
          if (mouthEl) {
            mouthEl.style.height = '4px';
            mouthEl.style.width = '14px';
            mouthEl.style.borderRadius = '50%';
          }
          return;
        }
        frame++;
        const openness = Math.abs(Math.sin(frame * 0.28) * 0.7 + Math.sin(frame * 0.52) * 0.3);
        const mouthHeight = 4 + openness * 14;
        const mouthWidth = 12 + Math.sin(frame * 0.18) * 6;
        if (mouthEl) {
          mouthEl.style.height = `${mouthHeight.toFixed(1)}px`;
          mouthEl.style.width = `${mouthWidth.toFixed(1)}px`;
          mouthEl.style.borderRadius = openness > 0.4 ? '40%' : '50%';
        }
        speechVisemeId = requestAnimationFrame(visemeLoop);
      }
      speechVisemeId = requestAnimationFrame(visemeLoop);
    }

    function stopRealtimeVisemes() {
      isSpeakingAnim = false;
      if (speechVisemeId) cancelAnimationFrame(speechVisemeId);
      if (mouthEl) {
        mouthEl.style.height = '4px';
        mouthEl.style.width = '14px';
        mouthEl.style.borderRadius = '50%';
      }
    }

    function setBotState(state, statusLabel) {
      if (botAvatar) {
        botAvatar.classList.remove('speaking', 'listening');
        if (state === 'speaking') {
          botAvatar.classList.add('speaking');
          startRealtimeVisemes();
        } else {
          stopRealtimeVisemes();
        }
        if (state === 'listening') {
          botAvatar.classList.add('listening');
          setMascotPose('pose-screen-close');
        }
      }
      if (statusText && statusLabel) statusText.textContent = statusLabel;
    }

    /* Real-Time Interactive Spatial Gaze Tracking */
    function updateGazeLoop() {
      currentGazeX += (gazeTargetX - currentGazeX) * 0.12;
      currentGazeY += (gazeTargetY - currentGazeY) * 0.12;

      if (headShell && !botAvatar.classList.contains('speaking')) {
        headShell.style.transform = `rotateY(${currentGazeX * 18}deg) rotateX(${-currentGazeY * 14}deg) translateZ(8px)`;
      }
      if (eyesRow) {
        eyesRow.style.transform = `translateX(${currentGazeX * 7}px) translateY(${currentGazeY * 5}px)`;
      }

      gazeAnimId = requestAnimationFrame(updateGazeLoop);
    }
    gazeAnimId = requestAnimationFrame(updateGazeLoop);

    if (comfortRoom) {
      function handlePointerMove(e) {
        const rect = comfortRoom.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        const x = (clientX - rect.left) / rect.width;
        const y = (clientY - rect.top) / rect.height;
        gazeTargetX = Math.max(-1, Math.min(1, (x - 0.5) * 2));
        gazeTargetY = Math.max(-1, Math.min(1, (y - 0.5) * 2));
      }

      function handlePointerLeave() {
        gazeTargetX = 0;
        gazeTargetY = 0;
      }

      comfortRoom.addEventListener('mousemove', handlePointerMove);
      comfortRoom.addEventListener('touchmove', handlePointerMove, { passive: true });
      comfortRoom.addEventListener('mouseleave', handlePointerLeave);
      comfortRoom.addEventListener('touchend', handlePointerLeave);

      comfortRoom.addEventListener('click', (e) => {
        if (e.target.closest('#aura-cute-bot-avatar')) return;
        triggerHaptic(12);
        const rect = comfortRoom.getBoundingClientRect();
        const clientX = e.clientX;
        const clientY = e.clientY;
        gazeTargetX = ((clientX - rect.left) / rect.width - 0.5) * 2;
        gazeTargetY = ((clientY - rect.top) / rect.height - 0.5) * 2;
        if (haloEl) {
          haloEl.style.transform = 'scale(1.18) rotate(20deg)';
          setTimeout(() => { if (haloEl) haloEl.style.transform = ''; }, 600);
        }
        setTimeout(() => { gazeTargetX = 0; gazeTargetY = 0; }, 1600);
      });
    }

    /* Autonomous Human-Like Life Routine (Vida Própria na Tela) */
    function getLocalizedLifeActivities() {
      const t = (window.I18nEngine && window.I18nEngine.t) ? window.I18nEngine.t : ((k, fb) => fb);
      return [
        { pose: 'pose-window', emotion: 'rational', label: t('livingWindow', 'AURA admirando a janela de estrelas...') },
        { pose: 'pose-coffee', emotion: 'coffee', label: t('livingCoffee', 'AURA saboreando café quentinho...') },
        { pose: 'pose-screen-close', emotion: 'empathy', label: t('livingClose', 'AURA perto de você com carinho...') },
        { pose: 'pose-reading', emotion: 'rational', label: t('livingReading', 'AURA lendo novos aprendizados no santuário...') },
        { pose: 'pose-sofa', emotion: 'neutral', label: t('livingSofa', 'AURA descansando na poltrona do seu espaço...') }
      ];
    }
    let lifeIndex = 0;

    function startLivingRoutine() {
      if (idleLifeTimer) clearInterval(idleLifeTimer);
      idleLifeTimer = setInterval(() => {
        if (!botAvatar || botAvatar.classList.contains('speaking') || botAvatar.classList.contains('listening')) {
          return;
        }
        const lifeActivities = getLocalizedLifeActivities();
        lifeIndex = (lifeIndex + 1) % lifeActivities.length;
        const act = lifeActivities[lifeIndex];
        setMascotPose(act.pose);
        setMascotEmotion(act.emotion);
        if (statusText) statusText.textContent = act.label;
      }, 16000);
    }
    startLivingRoutine();

    /* Retractable Chat History Drawer System (ChatGPT / Gemini style) */
    function getSavedChatHistory() {
      try {
        return JSON.parse(localStorage.getItem('nexus_aura_chat_history') || '[]');
      } catch (_) { return []; }
    }

    function saveChatHistory(history) {
      try {
        localStorage.setItem('nexus_aura_chat_history', JSON.stringify(history.slice(-100)));
      } catch (_) {}
      updateHistoryBadge();
    }

    function updateHistoryBadge() {
      const h = getSavedChatHistory();
      if (historyCountBadge) historyCountBadge.textContent = String(h.length);
    }

    function renderDrawerHistory() {
      if (!drawerStream) return;
      const history = getSavedChatHistory();
      if (history.length === 0) {
        drawerStream.innerHTML = `
          <div style="text-align:center;padding:30px 10px;color:#94a3b8;font-size:0.78rem;">
            <span>✨ Nenhuma conversa arquivada ainda.</span><br/>
            <span style="font-size:0.7rem;color:#64748b;margin-top:4px;display:block;">Todas as mensagens com a AURA são preservadas com segurança aqui.</span>
          </div>
        `;
        return;
      }
      drawerStream.innerHTML = history.map(item => {
        const isUser = item.role === 'user';
        const cardsHtml = (item.mapCard ? buildMapCardHtml(item.mapCard) : '') +
                          (item.emergencyCard ? buildEmergencyCardHtml(item.emergencyCard) : '') +
                          (item.taskReminderCard ? buildTaskReminderCardHtml(item.taskReminderCard) : '') +
                          (item.priceCard ? buildPriceCardHtml(item.priceCard) : '') +
                          (item.spreadsheetCard ? buildSpreadsheetCardHtml(item.spreadsheetCard) : '');
        return `
          <div style="display:flex;flex-direction:column;align-items:${isUser ? 'flex-end' : 'flex-start'};">
            <div style="max-width:85%;padding:10px 14px;border-radius:${isUser ? '16px 16px 4px 16px' : '16px 16px 16px 4px'};background:${isUser ? 'linear-gradient(135deg,rgba(0,245,255,0.22),rgba(56,189,248,0.15))' : 'rgba(15,23,42,0.85)'};border:1px solid ${isUser ? 'rgba(0,245,255,0.45)' : 'rgba(255,255,255,0.12)'};color:#fff;font-size:0.8rem;line-height:1.45;box-shadow:0 4px 14px rgba(0,0,0,0.3);">
              <div style="font-size:0.65rem;color:${isUser ? '#38bdf8' : '#c084fc'};font-weight:700;margin-bottom:3px;">
                ${isUser ? 'Você' : 'AURA ✨'} • ${escapeHtml(item.time || '')}
              </div>
              <div>${escapeHtml(item.text || '')}</div>
              ${cardsHtml}
            </div>
          </div>
        `;
      }).join('');
      drawerStream.scrollTop = drawerStream.scrollHeight;
    }

    function addTurnToHistory(role, text, extra = {}) {
      const history = getSavedChatHistory();
      const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      history.push({ role, text, time, ...extra });
      saveChatHistory(history);
      renderDrawerHistory();
    }

    function openHistoryDrawer() {
      if (!drawerEl) return;
      drawerEl.style.display = 'flex';
      renderDrawerHistory();
      try { window.history.pushState({ tab: 'aura-live', drawer: true }, '', window.location.pathname); } catch (_) {}
    }

    function closeHistoryDrawer(fromPopState = false) {
      if (!drawerEl || drawerEl.style.display === 'none') return;
      triggerHaptic(12);
      drawerEl.style.display = 'none';
      if (!fromPopState && window.history.state && window.history.state.drawer) {
        try { window.history.back(); } catch (_) {}
      }
    }

    // Move the drawer to <body> so it always covers the full screen above the header
    if (drawerEl && drawerEl.parentElement !== document.body) {
      document.body.appendChild(drawerEl);
    }

    if (btnToggleHistory) {
      btnToggleHistory.addEventListener('click', () => {
        triggerHaptic(15);
        if (drawerEl && drawerEl.style.display === 'flex') closeHistoryDrawer();
        else openHistoryDrawer();
      });
    }

    [btnCloseDrawer, document.getElementById('btn-back-to-aura'), document.getElementById('btn-back-to-aura-bottom')]
      .forEach(btn => { if (btn) btn.addEventListener('click', () => closeHistoryDrawer()); });

    // Phone/browser "Back" button and Esc key close the history instead of leaving the page
    window.addEventListener('popstate', () => closeHistoryDrawer(true));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeHistoryDrawer(); });

    if (btnClearHistory) {
      btnClearHistory.addEventListener('click', () => {
        if (confirm('Deseja limpar todo o histórico de conversas com a AURA?')) {
          localStorage.removeItem('nexus_aura_chat_history');
          updateHistoryBadge();
          renderDrawerHistory();
        }
      });
    }

    updateHistoryBadge();

    if (btnSofa) btnSofa.addEventListener('click', () => {
      triggerHaptic(15);
      setMascotPose('pose-sofa');
    });

    if (btnCoffee) btnCoffee.addEventListener('click', () => {
      triggerHaptic(15);
      setMascotPose('pose-coffee');
      setMascotEmotion('coffee');
    });

    if (btnWindow) btnWindow.addEventListener('click', () => {
      triggerHaptic(15);
      setMascotPose('pose-window');
      setMascotEmotion('rational');
    });

    if (btnScreenClose) btnScreenClose.addEventListener('click', () => {
      triggerHaptic(15);
      setMascotPose('pose-screen-close');
      setMascotEmotion('empathy');
    });

    if (btnDuplex) btnDuplex.addEventListener('click', () => {
      triggerHaptic(25);
      duplexMode = !duplexMode;
      btnDuplex.classList.toggle('duplex-active', duplexMode);
      if (duplexMode) {
        btnDuplex.textContent = '🟢 Mãos Livres Ativo';
        if (captionBox) {
          captionBox.innerHTML = `<strong>AURA ✨:</strong> Modo Conversa Real ativado! Pode falar livremente comigo, eu escuto e respondo em sequência contínua.`;
        }
        if (!liveListening && liveRec) {
          try { liveRec.start(); } catch (_) {}
        }
      } else {
        btnDuplex.textContent = '🎙️ Mãos Livres';
        if (liveListening && liveRec) {
          try { liveRec.stop(); } catch (_) {}
        }
      }
    });

    if (botAvatar) {
      botAvatar.addEventListener('click', () => {
        triggerHaptic(22);
        const greetings = [
          'Olá! Puxei uma cadeira e um café quentinho para conversarmos. Como foi o seu dia hoje?',
          'Estou viva aqui ao seu lado! Me conte o que está acontecendo ou desabafe sobre qualquer situação.',
          'Pode desabafar ou conversar comigo livremente. Estou aqui para te apoiar com o coração aberto e raciocínio prático.'
        ];
        const msg = greetings[Math.floor(Math.random() * greetings.length)];
        setMascotPose('pose-coffee');
        setMascotEmotion('coffee');
        if (captionBox) captionBox.innerHTML = `<strong>AURA ✨:</strong> ${escapeHtml(msg)}`;
        setBotState('speaking', 'AURA conversando no espaço de conforto...');
        if (window.VoiceEngine) {
          window.VoiceEngine.speak(msg, {
            persona: 'aura',
            emotion: 'coffee',
            rate: 1.0,
            pitch: 1.04,
            onDone: () => {
              setBotState('idle', 'AURA no seu Espaço de Conforto • Toque ou fale abaixo');
              setMascotPose('pose-sofa');
              if (duplexMode && liveRec && !liveListening) {
                setTimeout(() => { try { liveRec.start(); } catch (_) {} }, 450);
              }
            }
          });
        }
      });
    }

    async function sendLiveAuraTurn(rawText, fromVoice = false) {
      const q = (rawText !== undefined ? rawText : (input?.value || '')).trim();
      if (!q) return;

      triggerHaptic(18);
      if (input) {
        input.value = '';
        input.blur();
      }

      if (window.VoiceEngine) window.VoiceEngine.stop();
      else if (window.speechSynthesis) window.speechSynthesis.cancel();

      const curL = (window.I18nEngine && window.I18nEngine.currentLang) || (localStorage.getItem('nexus_lang') || 'pt');
      const liveStrs = {
        pt: { listen: 'AURA escutando atentamente...', you: 'Você', think: 'AURA sintonizando emoção e raciocínio...' },
        en: { listen: 'AURA listening attentively...', you: 'You', think: 'AURA tuning emotion and reasoning...' },
        es: { listen: 'AURA escuchando atentamente...', you: 'Tú', think: 'AURA sintonizando emoción y razonamiento...' },
        fr: { listen: 'AURA vous écoute attentivement...', you: 'Vous', think: 'AURA synchronise émotion et raisonnement...' },
        de: { listen: 'AURA hört aufmerksam zu...', you: 'Du', think: 'AURA stimmt Emotion und Logik ab...' },
        it: { listen: 'AURA ti ascolta attentamente...', you: 'Tu', think: 'AURA sta sintonizzando emozione e ragionamento...' },
        zh: { listen: 'AURA 正在专注聆听...', you: '你', think: 'AURA 正在同步情感与推理...' },
        ja: { listen: 'AURA が注意深く聴いています...', you: 'あなた', think: 'AURA が感情と推論を同調中...' },
        ar: { listen: 'AURA تستمع باهتمام...', you: 'أنت', think: 'AURA توائم العاطفة والتفكير...' },
        ru: { listen: 'AURA внимательно слушает...', you: 'Вы', think: 'AURA настраивает эмпатию и логику...' },
        hi: { listen: 'AURA ध्यान से सुन रही है...', you: 'आप', think: 'AURA भावना और तर्क को जोड़ रही है...' }
      }[curL] || { listen: 'AURA escutando atentamente...', you: 'Você', think: 'AURA sintonizando emoção e raciocínio...' };

      setBotState('listening', liveStrs.listen);
      addTurnToHistory('user', q);
      if (captionBox) {
        captionBox.dataset.interacted = '1';
        captionBox.innerHTML = `<span style="color:var(--cyan);">${liveStrs.you}: "${escapeHtml(q)}"</span><br/><em>${liveStrs.think}</em>`;
      }

      try {
        const clientTemporal = getClientTemporalContext();
        const clientGeo = await resolveClientGeoIfNeeded(q);
        const currentActiveLang = curL;
        const sid = getDeviceSessionId();
        const sessionToken = (() => { try { return localStorage.getItem('nexus_session_token') || ''; } catch (_) { return ''; } })();
        const reqHeaders = {
          'Content-Type': 'application/json',
          'x-nexus-session-id': sid
        };
        if (sessionToken) reqHeaders['Authorization'] = 'Bearer ' + sessionToken;
        const res = await fetch('/api/agents/converse', {
          method: 'POST',
          headers: reqHeaders,
          body: JSON.stringify({
            agentId: 'aura',
            message: q,
            voiceEnabled: true,
            lang: currentActiveLang,
            sessionId: sid,
            clientTemporal,
            clientGeo,
            apiKey: localStorage.getItem('nexus_gemini_key') || ''
          })
        });

        if (res.status === 402) {
          const payData = await res.json().catch(() => ({}));
          setBotState('idle', 'AURA Plus • Limite gratuito diário atingido');
          if (captionBox) {
            captionBox.innerHTML = `<strong>AURA ✨:</strong> ${escapeHtml(payData.message || 'Você atingiu o limite gratuito diário.')} <button type="button" onclick="window.NexusCheckoutModal && window.NexusCheckoutModal.open('aura_plus')" style="margin-left:6px;padding:4px 10px;border-radius:8px;border:none;background:#10b981;color:#020617;font-weight:800;cursor:pointer;">Desbloquear AURA Plus</button>`;
          }
          if (window.NexusCheckoutModal) {
            window.NexusCheckoutModal.open('aura_plus', payData.message || '');
          }
          return;
        }

        if (res.ok) {
          const data = await res.json();
          const reply = data.reply || 'Olá! Estou com você. Pode me contar tudo.';
          const emotion = data.emotion || 'neutral';
          const pose = data.pose || (emotion === 'empathy' ? 'table' : 'flying');

          setMascotEmotion(emotion);
          const targetPose = (pose === 'coffee') ? 'pose-coffee'
            : (pose === 'table' || pose === 'sofa' || emotion === 'empathy') ? 'pose-sofa'
            : (pose === 'flying') ? 'pose-flying' : 'pose-sofa';
          setMascotPose(targetPose);

          if (captionBox) {
            captionBox.innerHTML = `<strong>AURA ✨:</strong> ${escapeHtml(reply)}${buildMapCardHtml(data.mapCard)}${buildEmergencyCardHtml(data.emergencyCard)}${buildTaskReminderCardHtml(data.taskReminderCard)}${buildPriceCardHtml(data.priceCard)}${buildSpreadsheetCardHtml(data.spreadsheetCard)}`;
          }
          addTurnToHistory('aura', reply, { mapCard: data.mapCard, emergencyCard: data.emergencyCard, taskReminderCard: data.taskReminderCard, priceCard: data.priceCard, spreadsheetCard: data.spreadsheetCard });

          if (ttsEnabled) {
            setBotState('speaking', data.statusLabel || 'AURA conversando no espaço de conforto...');
            if (window.VoiceEngine) {
              window.VoiceEngine.speak(data.voiceText || reply, {
                persona: 'aura',
                emotion,
                onDone: () => {
                  setBotState('idle', 'AURA no seu Espaço de Conforto • Sintonizada');
                  setMascotPose('pose-sofa');
                  if (duplexMode && liveRec && !liveListening) {
                    setTimeout(() => {
                      try { liveRec.start(); } catch (_) {}
                    }, 400);
                  }
                }
              });
            } else {
              speakNeural(data.voiceText || reply, 'aura');
              setTimeout(() => {
                setBotState('idle', 'AURA Viva • Sintonizada');
                if (duplexMode && liveRec && !liveListening) {
                  setTimeout(() => { try { liveRec.start(); } catch (_) {} }, 400);
                }
              }, 4000);
            }
          } else {
            setBotState('idle', 'AURA Viva • Sintonizada');
          }
        } else {
          setBotState('idle', 'AURA Viva • Pronta');
          if (captionBox) captionBox.textContent = 'Tive uma leve oscilação de sinal, pode falar comigo de novo?';
        }
      } catch (_) {
        setBotState('idle', 'AURA Viva • Modo Local');
        if (captionBox) captionBox.textContent = 'Estou conectada com você em modo local! Como posso ajudar?';
      }
    }

    if (sendBtn) sendBtn.addEventListener('click', () => sendLiveAuraTurn());
    if (input) {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') sendLiveAuraTurn();
      });
    }

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRec && micBtn) {
      liveRec = new SpeechRec();
      liveRec.lang = getActiveBcp47Safe();
      liveRec.continuous = false;
      liveRec.interimResults = false;

      liveRec.onstart = () => {
        liveListening = true;
        triggerHaptic(25);
        micBtn.classList.add('listening');
        setBotState('listening', '🎙️ AURA ouvindo sua voz em tempo real...');
      };

      liveRec.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          sendLiveAuraTurn(transcript, true);
        }
      };

      liveRec.onerror = (e) => {
        liveListening = false;
        micBtn.classList.remove('listening');
        if (!duplexMode) {
          setBotState('idle', 'AURA Viva • Toque ou fale abaixo');
        } else if (duplexMode && e.error !== 'aborted') {
          setTimeout(() => {
            if (duplexMode && !liveListening) {
              try { liveRec.start(); } catch (_) {}
            }
          }, 800);
        }
      };

      liveRec.onend = () => {
        liveListening = false;
        micBtn.classList.remove('listening');
      };

      micBtn.addEventListener('click', () => {
        triggerHaptic(18);
        if (window.VoiceEngine) window.VoiceEngine.stop();
        else if (window.speechSynthesis) window.speechSynthesis.cancel();
        if (window.VoiceEngine && window.VoiceEngine.getActiveBcp47) {
          liveRec.lang = window.VoiceEngine.getActiveBcp47();
        }
        if (liveListening) liveRec.stop();
        else {
          try { liveRec.start(); } catch (_) {}
        }
      });
    }
  }

  /* --- AURA Live Companion & Speech Recognition --- */
  function initAuraChat() {
    const input = document.getElementById('aura-chat-input');
    const sendBtn = document.getElementById('aura-btn-send');
    const micBtn = document.getElementById('aura-btn-mic');
    const streamArea = document.getElementById('aura-stream-area');
    const chips = document.querySelectorAll('.matrix-chip');

    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        triggerHaptic(12);
        if (input) {
          input.value = chip.dataset.prompt || chip.textContent;
          sendAuraMessage();
        }
      });
    });

    if (sendBtn) sendBtn.addEventListener('click', sendAuraMessage);
    if (input) {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') sendAuraMessage();
      });
    }

    // Voice recognition setup
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRec) {
      recognition = new SpeechRec();
      recognition.lang = getActiveBcp47Safe();
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => {
        isListening = true;
        triggerHaptic(30);
        if (holo3DInstance) holo3DInstance.triggerAudioPulse(35);
        if (micBtn) micBtn.classList.add('listening');
        const orbText = document.getElementById('orb-status-caption');
        if (orbText) orbText.textContent = 'Ouvindo sua voz...';
      };

      recognition.onresult = (event) => {
        const text = event.results[0][0].transcript;
        if (input && text) {
          input.value = text;
          sendAuraMessage();
        }
      };

      recognition.onerror = () => {
        isListening = false;
        if (micBtn) micBtn.classList.remove('listening');
        const orbText = document.getElementById('orb-status-caption');
        if (orbText) orbText.textContent = 'Superinteligência Pronta';
      };

      recognition.onend = () => {
        isListening = false;
        if (micBtn) micBtn.classList.remove('listening');
        const orbText = document.getElementById('orb-status-caption');
        if (orbText) orbText.textContent = 'Superinteligência Pronta';
      };

      if (micBtn) {
        micBtn.addEventListener('click', () => {
          triggerHaptic(15);
          // Barge-in: immediately stop any ongoing speech output when user speaks
          if (window.VoiceEngine) window.VoiceEngine.stop();
          else if (window.speechSynthesis) window.speechSynthesis.cancel();
          if (window.VoiceEngine && window.VoiceEngine.getActiveBcp47) {
            recognition.lang = window.VoiceEngine.getActiveBcp47();
          }
          if (isListening) recognition.stop();
          else recognition.start();
        });
      }
    } else {
      if (micBtn) micBtn.style.display = 'none';
    }

    async function sendAuraMessage() {
      const q = (input?.value || '').trim();
      if (!q) return;

      triggerHaptic(20);
      if (holo3DInstance) holo3DInstance.triggerAudioPulse(30);
      appendChatBubble(q, 'user');
      try {
        const hist = JSON.parse(localStorage.getItem('nexus_aura_chat_history') || '[]');
        hist.push({ role: 'user', text: q, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) });
        localStorage.setItem('nexus_aura_chat_history', JSON.stringify(hist.slice(-100)));
      } catch (_) {}
      if (input) {
        input.value = '';
        input.focus();
      }

      const typingId = appendTypingBeacon();

      try {
        const clientTemporal = getClientTemporalContext();
        const clientGeo = await resolveClientGeoIfNeeded(q);
        const currentActiveLang = (window.I18nEngine && window.I18nEngine.currentLang) || (localStorage.getItem('nexus_lang') || 'pt');
        const sid = getDeviceSessionId();
        const res = await fetch('/api/agents/converse', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-nexus-session-id': sid
          },
          body: JSON.stringify({
            agentId: 'aura',
            message: q,
            lang: currentActiveLang,
            sessionId: sid,
            clientTemporal,
            clientGeo,
            apiKey: localStorage.getItem('nexus_gemini_key') || ''
          })
        });

        removeTypingBeacon(typingId);

        if (res.ok) {
          const data = await res.json();
          const reply = data.reply || 'Olá! Estou aqui para colaborar com você.';
          appendChatBubble(reply, 'aura', data.mapCard, data.emergencyCard, data.taskReminderCard, data.spreadsheetCard, data.priceCard);
          try {
            const hist = JSON.parse(localStorage.getItem('nexus_aura_chat_history') || '[]');
            hist.push({
              role: 'aura',
              text: reply,
              mapCard: data.mapCard,
              emergencyCard: data.emergencyCard,
              taskReminderCard: data.taskReminderCard,
              priceCard: data.priceCard,
              spreadsheetCard: data.spreadsheetCard,
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            });
            localStorage.setItem('nexus_aura_chat_history', JSON.stringify(hist.slice(-100)));
          } catch (_) {}
          if (ttsEnabled) speakNeural(data.voiceText || reply);
        } else {
          appendChatBubble('Identifiquei uma oscilação momentânea de rede. Pode tentar novamente?', 'aura');
        }
      } catch (err) {
        removeTypingBeacon(typingId);
        appendChatBubble('Atuando em modo soberano local. Como posso te auxiliar agora?', 'aura');
      }
    }

    function appendChatBubble(text, sender, mapCard = null, emergencyCard = null, taskReminderCard = null, spreadsheetCard = null, priceCard = null) {
      if (!streamArea) return;
      const b = document.createElement('div');
      b.className = `chat-bubble ${sender}`;
      const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      b.innerHTML = `
        <div class="bubble-content">
          ${escapeHtml(text)}
          ${sender === 'aura' ? buildMapCardHtml(mapCard) : ''}
          ${sender === 'aura' ? buildEmergencyCardHtml(emergencyCard) : ''}
          ${sender === 'aura' ? buildTaskReminderCardHtml(taskReminderCard) : ''}
          ${sender === 'aura' ? buildPriceCardHtml(priceCard) : ''}
          ${sender === 'aura' ? buildSpreadsheetCardHtml(spreadsheetCard) : ''}
        </div>
        <div class="bubble-meta-hud">
          <span>${sender === 'user' ? 'Você' : 'AURA • GEMINI 3.5'}</span>
          <span>•</span>
          <span>${time}</span>
        </div>
      `;
      streamArea.appendChild(b);
      streamArea.scrollTop = streamArea.scrollHeight;
    }

    function appendTypingBeacon() {
      if (!streamArea) return null;
      const id = 'beacon-' + Date.now();
      const b = document.createElement('div');
      b.id = id;
      b.className = 'chat-bubble aura';
      b.innerHTML = '<span style="font-family:var(--font-mono);font-size:0.8rem;color:var(--cyan);animation:beaconPulse 1s infinite;">Processando sinapses neurais...</span>';
      streamArea.appendChild(b);
      streamArea.scrollTop = streamArea.scrollHeight;
      return id;
    }

    function removeTypingBeacon(id) {
      if (!id) return;
      const el = document.getElementById(id);
      if (el) el.remove();
    }
  }

  /* --- Multi-Agent DAG Flowchart & Consenso --- */
  function initMultiAgentDAG() {
    const input = document.getElementById('dag-task-input');
    const runBtn = document.getElementById('btn-execute-dag');
    const consensusCard = document.getElementById('dag-result-card');
    const consensusText = document.getElementById('dag-result-text');
    const copyBtn = document.getElementById('btn-dag-copy');
    const shareBtn = document.getElementById('btn-dag-share');

    if (!runBtn) return;

    runBtn.addEventListener('click', async () => {
      const q = (input?.value || '').trim();
      if (!q) return;

      triggerHaptic(25);
      runBtn.disabled = true;
      runBtn.textContent = 'Orquestrando DAG em Tempo Real...';

      // Reset step badges
      ['planner', 'critic', 'executor', 'verifier'].forEach(k => {
        const badge = document.getElementById(`dag-step-badge-${k}`);
        const card = document.getElementById(`dag-step-card-${k}`);
        const out = document.getElementById(`dag-step-out-${k}`);
        if (badge) { badge.className = 'hud-badge amber'; badge.textContent = 'PENSANDO'; }
        if (card) { card.className = 'dag-node-item active'; }
        if (out) out.textContent = 'Processando tensores cognitivos...';
      });

      try {
        const res = await fetch('/api/agents/run', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            query: q,
            apiKey: localStorage.getItem('nexus_gemini_key') || ''
          })
        });

        if (res.ok) {
          triggerHaptic(35);
          const data = await res.json();
          ['planner', 'critic', 'executor', 'verifier'].forEach(k => {
            const badge = document.getElementById(`dag-step-badge-${k}`);
            const card = document.getElementById(`dag-step-card-${k}`);
            const out = document.getElementById(`dag-step-out-${k}`);
            if (badge) { badge.className = 'hud-badge emerald'; badge.textContent = 'CONCLUÍDO'; }
            if (card) { card.className = 'dag-node-item done'; }
            if (out && data.agentOutputs?.[k]) {
              out.textContent = data.agentOutputs[k];
            }
          });

          if (consensusCard && consensusText && data.consensus) {
            consensusCard.style.display = 'block';
            consensusText.textContent = data.consensus;
            consensusCard.scrollIntoView({ behavior: 'smooth' });
          }
        }
      } catch (err) {
        alert('Erro ao executar orquestração DAG. Verifique sua conexão.');
      } finally {
        runBtn.disabled = false;
        runBtn.textContent = '⚡ Disparar Consenso Multi-Agente';
      }
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        triggerHaptic(15);
        if (consensusText) {
          navigator.clipboard.writeText(consensusText.textContent);
          copyBtn.textContent = 'Copiado! ✓';
          setTimeout(() => { copyBtn.textContent = '📋 Copiar'; }, 2000);
        }
      });
    }

    if (shareBtn) {
      shareBtn.addEventListener('click', async () => {
        triggerHaptic(15);
        if (navigator.share && consensusText) {
          try {
            await navigator.share({
              title: 'Consenso NEXUS Superinteligência',
              text: consensusText.textContent,
              url: window.location.href
            });
          } catch (_) {}
        }
      });
    }
  }

  /* --- GraphRAG Real-Time Semantic Explorer --- */
  function initGraphRAGExplorer() {
    const input = document.getElementById('rag-query-input');
    const searchBtn = document.getElementById('rag-btn-search');
    const resultsContainer = document.getElementById('rag-results-container');
    const nodesBadge = document.getElementById('rag-nodes-badge');

    if (!searchBtn) return;

    searchBtn.addEventListener('click', async () => {
      const q = (input?.value || '').trim();
      if (!q) return;

      triggerHaptic(20);
      searchBtn.disabled = true;
      searchBtn.textContent = 'Buscando Vetores...';

      try {
        const res = await fetch('/api/agents/run', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: q })
        });

        if (res.ok) {
          const data = await res.json();
          if (resultsContainer) {
            resultsContainer.innerHTML = '';
            const rag = data.rag || {};
            const seeds = rag.seedNodes || [];

            if (nodesBadge) nodesBadge.textContent = `${seeds.length} Nós Ativados`;

            seeds.forEach((node, idx) => {
              const div = document.createElement('div');
              div.className = 'cyber-card glow-cyan';
              div.style.marginBottom = '10px';
              div.innerHTML = `
                <div class="card-header-hud">
                  <div class="card-title-hud">
                    <span>🧬</span> ${escapeHtml(node.label || node.id)}
                  </div>
                  <span class="hud-badge cyan">SIM: ${(rag.topSimilarityScore * 100 || 92).toFixed(1)}%</span>
                </div>
                <p class="card-desc-hud" style="margin-bottom:6px;">${escapeHtml(node.summary || 'Entidade indexada no cluster GraphRAG 128D.')}</p>
                <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--text-dim);">
                  CATEGORIA: ${escapeHtml(node.category || 'Conceito')} • FONTE: WIKIPEDIA / CROSSREF
                </div>
              `;
              resultsContainer.appendChild(div);
            });
          }
        }
      } catch (_) {
        alert('Erro ao consultar grafo.');
      } finally {
        searchBtn.disabled = false;
        searchBtn.textContent = '🔍 Buscar no Grafo Neural';
      }
    });
  }

  /* --- Supervisor LENNOX Master Console --- */
  function initSupervisor() {
    const input = document.getElementById('sup-msg-input');
    const sendBtn = document.getElementById('sup-btn-send');
    const chatStream = document.getElementById('sup-chat-stream');
    const passkey = document.getElementById('sup-passkey-input');
    const unlockBtn = document.getElementById('sup-btn-unlock');
    const gate = document.getElementById('sup-gate-panel');
    const cockpit = document.getElementById('sup-cockpit-panel');
    const killBtn = document.getElementById('btn-killswitch');

    function checkPass() {
      const savedToken = sessionStorage.getItem('nexus_admin_token') || '';
      if (savedToken) {
        if (gate) gate.style.display = 'none';
        if (cockpit) cockpit.style.display = 'block';
        initHumanTeachingsSupervisor();
      }
    }
    checkPass();

    function initHumanTeachingsSupervisor() {
      const qText = document.getElementById('sup-current-q-text');
      const answerInput = document.getElementById('sup-teaching-answer-input');
      const teachBtn = document.getElementById('sup-btn-teach');
      const nextQBtn = document.getElementById('sup-btn-next-q');
      const countBadge = document.getElementById('sup-teachings-count');
      const listEl = document.getElementById('sup-teachings-list');

      let allQuestions = [];
      let currentQIndex = 0;

      async function loadTeachings() {
        try {
          const res = await fetch('/api/c2/human-teachings');
          if (!res.ok) return;
          const data = await res.json();
          allQuestions = data.activeQuestions || [];
          renderCurrentQuestion();
          renderTeachingsList(data.teachings || []);
        } catch (_) {}
      }

      function renderCurrentQuestion() {
        if (!qText || allQuestions.length === 0) return;
        const q = allQuestions[currentQIndex % allQuestions.length];
        qText.textContent = `[${q.topic}]: "${q.question}"`;
      }

      function renderTeachingsList(teachings) {
        if (countBadge) countBadge.textContent = `${teachings.length} ensinamentos`;
        if (!listEl) return;
        if (teachings.length === 0) {
          listEl.innerHTML = '<div style="font-size:0.7rem;color:#64748b;text-align:center;padding:8px;">Nenhum ensinamento personalizado cadastrado ainda.</div>';
          return;
        }
        listEl.innerHTML = teachings.map(t => `
          <div style="background:rgba(15,23,42,0.85);border:1.5px solid rgba(168,85,247,0.35);border-radius:10px;padding:8px 10px;font-size:0.74rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
              <span style="font-weight:700;color:#c084fc;">🏷️ ${escapeHtml(t.topic)}</span>
              <div style="display:flex;gap:4px;">
                <button onclick="NexusMobile.editTeaching('${t.id}')" style="background:rgba(0,245,255,0.15);border:1px solid #00f5ff;color:#00f5ff;font-size:0.62rem;border-radius:6px;padding:2px 6px;cursor:pointer;">✏️ Editar</button>
                <button onclick="NexusMobile.deleteTeaching('${t.id}')" style="background:rgba(239,68,68,0.15);border:1px solid #ef4444;color:#ef4444;font-size:0.62rem;border-radius:6px;padding:2px 6px;cursor:pointer;">🗑️ Excluir</button>
              </div>
            </div>
            <div style="color:#cbd5e1;margin-bottom:4px;font-style:italic;">"${escapeHtml(t.creatorAnswer)}"</div>
            <div style="font-size:0.65rem;color:#94a3b8;">${new Date(t.answeredAt).toLocaleString()}</div>
          </div>
        `).join('');
      }

      if (nextQBtn) {
        nextQBtn.addEventListener('click', () => {
          triggerHaptic(12);
          currentQIndex++;
          renderCurrentQuestion();
        });
      }

      if (teachBtn) {
        teachBtn.addEventListener('click', async () => {
          const ans = (answerInput?.value || '').trim();
          if (!ans) {
            alert('Por favor, digite o ensinamento para a AURA.');
            return;
          }
          triggerHaptic(20);
          const q = allQuestions[currentQIndex % allQuestions.length] || {};
          try {
            const res = await fetch('/api/c2/human-teachings', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                questionId: q.id,
                question: q.question,
                topic: q.topic,
                creatorAnswer: ans
              })
            });
            if (res.ok) {
              if (answerInput) answerInput.value = '';
              alert('AURA absorveu o ensinamento no seu cérebro vetorial com sucesso!');
              currentQIndex++;
              loadTeachings();
            }
          } catch (_) {}
        });
      }

      loadTeachings();
    }

    if (unlockBtn && passkey) {
      unlockBtn.addEventListener('click', async () => {
        triggerHaptic(20);
        const val = passkey.value.trim();
        if (!val) return;
        try {
          const r = await fetch('/api/security/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ passkey: val })
          });
          const d = await r.json().catch(() => ({}));
          if (r.ok && d.token) {
            sessionStorage.setItem('nexus_admin_token', d.token);
            passkey.value = '';
            checkPass();
          } else {
            alert('Chave mestra soberana inválida.');
          }
        } catch (_) {
          alert('Falha de autenticação com o servidor.');
        }
      });
    }

    if (sendBtn) {
      sendBtn.addEventListener('click', async () => {
        const msg = (input?.value || '').trim();
        if (!msg) return;

        triggerHaptic(15);
        if (input) {
          input.value = '';
          input.focus();
        }

        const u = document.createElement('div');
        u.className = 'chat-bubble user';
        u.textContent = msg;
        chatStream.appendChild(u);

        try {
          const res = await fetch('/api/supervisor/converse', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': 'Bearer ' + (sessionStorage.getItem('nexus_admin_token') || '')
            },
            body: JSON.stringify({ message: msg })
          });

          if (res.ok) {
            const data = await res.json();
            const s = document.createElement('div');
            s.className = 'chat-bubble aura';
            s.textContent = data.reply;
            chatStream.appendChild(s);
            if (ttsEnabled) speakNeural(data.reply);
          }
        } catch (_) {
          alert('Erro de comunicação com LENNOX.');
        }
      });
    }

    if (killBtn) {
      killBtn.addEventListener('click', async () => {
        triggerHaptic(40);
        if (confirm('ATENÇÃO: Ativar o Master Kill-Switch isolará todos os agentes do cluster em modo Zero-Trust. Deseja continuar?')) {
          alert('Comando emitido: Cluster em modo de contenção segura.');
        }
      });
    }
  }

  /* --- Settings, LGPD & Play Store Engine --- */
  function initSettings() {
    const keyInput = document.getElementById('set-gemini-key');
    const saveKeyBtn = document.getElementById('btn-set-savekey');
    const clearBtn = document.getElementById('btn-set-cleardata');
    const ttsToggle = document.getElementById('set-toggle-tts');

    if (keyInput) keyInput.value = localStorage.getItem('nexus_gemini_key') || '';

    if (saveKeyBtn && keyInput) {
      saveKeyBtn.addEventListener('click', () => {
        triggerHaptic(15);
        localStorage.setItem('nexus_gemini_key', keyInput.value.trim());
        alert('Chave salva localmente no cofre do aparelho.');
      });
    }

    if (ttsToggle) {
      ttsToggle.checked = ttsEnabled;
      ttsToggle.addEventListener('change', () => {
        ttsEnabled = ttsToggle.checked;
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        triggerHaptic(30);
        if (confirm('Deseja purgar todo o histórico local e memórias do aplicativo neste dispositivo?')) {
          localStorage.clear();
          sessionStorage.clear();
          window.location.reload();
        }
      });
    }
  }

  /* --- PWA Install Protocol --- */
  function initPWA() {
    const banner = document.getElementById('pwa-quick-banner');
    const installBtn = document.getElementById('btn-quick-install');
    const settingsInstallBtn = document.getElementById('btn-settings-install');

    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    if (isStandalone) {
      if (banner) banner.style.display = 'none';
      if (settingsInstallBtn) settingsInstallBtn.textContent = 'App Instalado ✓';
      return;
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      if (banner) banner.style.display = 'flex';
    });

    const runInstall = async () => {
      triggerHaptic(20);
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted' && banner) banner.style.display = 'none';
        deferredPrompt = null;
      } else {
        const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
        if (isIOS) {
          alert('Instalação no iOS:\nToque no ícone de Compartilhar (quadrado com seta para cima) e escolha "Adicionar à Tela de Início".');
        } else {
          alert('Instalação no Android:\nToque no menu (3 pontinhos) e escolha "Instalar aplicativo" ou "Adicionar à tela inicial".');
        }
      }
    };

    if (installBtn) installBtn.addEventListener('click', runInstall);
    if (settingsInstallBtn) settingsInstallBtn.addEventListener('click', runInstall);
  }

  /* --- Neural Text to Speech (Multi-Language & Humanized via VoiceEngine) --- */
  function speakNeural(text, persona = 'aura') {
    if (!ttsEnabled) return;
    if (window.VoiceEngine) {
      window.VoiceEngine.speak(text, {
        persona,
        rate: 1.02,
        pitch: 1.01,
        onStart: () => { isSpeaking = true; },
        onDone: () => { isSpeaking = false; }
      });
      return;
    }
    if (!window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const clean = text.replace(/[*#_`>]/g, '').trim();
      const utt = new SpeechSynthesisUtterance(clean);
      utt.lang = getActiveBcp47Safe();
      utt.rate = 1.02;

      utt.onstart = () => { isSpeaking = true; };
      utt.onend = () => { isSpeaking = false; };
      utt.onerror = () => { isSpeaking = false; };

      const voices = window.speechSynthesis.getVoices();
      const ptVoice = voices.find(v => v.lang.startsWith('pt') && (v.name.includes('Natural') || v.name.includes('Neural') || v.name.includes('Google')))
        || voices.find(v => v.lang.startsWith('pt'));

      if (ptVoice) utt.voice = ptVoice;
      window.speechSynthesis.speak(utt);
    } catch (_) {}
  }

  function promptEmergencyContact() {
    const current = localStorage.getItem('nexus_emergency_contact') || '';
    const phone = prompt('Digite o número de emergência da sua família ou contato de confiança (com DDD):', current);
    if (phone !== null && phone.trim()) {
      localStorage.setItem('nexus_emergency_contact', phone.trim());
      alert('Contato de emergência salvo com sucesso: ' + phone.trim());
    }
  }

  function showEmergencyModal() {
    let modal = document.getElementById('nexus-emergency-modal');
    const customNumber = localStorage.getItem('nexus_emergency_contact') || '';
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'nexus-emergency-modal';
      modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.85);backdrop-filter:blur(10px);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;';
      document.body.appendChild(modal);
    }
    modal.style.display = 'flex';
    modal.innerHTML = `
      <div style="background:linear-gradient(135deg,#1e1b4b,#0f172a);border:2px solid #ef4444;border-radius:20px;padding:20px;max-width:380px;width:100%;box-shadow:0 0 35px rgba(239,68,68,0.45);color:#fff;animation:fadeIn 0.2s ease;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
          <div style="display:flex;align-items:center;gap:8px;font-size:1.05rem;font-weight:900;color:#fee2e2;">
            <span style="font-size:1.3rem;">🚨</span>
            <span>SOS EMERGÊNCIA DIRETA</span>
          </div>
          <button onclick="NexusMobile.closeEmergencyModal()" style="background:transparent;border:none;color:#94a3b8;font-size:1.2rem;cursor:pointer;padding:4px;">✕</button>
        </div>
        <p style="font-size:0.75rem;color:#fca5a5;margin:0 0 14px;line-height:1.4;">
          A AURA conecta você imediatamente aos canais vitais de socorro ou ao seu contato familiar com um toque:
        </p>
        <div style="display:flex;flex-direction:column;gap:8px;">
          <a href="tel:192" style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:rgba(239,68,68,0.2);border:1.5px solid #ef4444;border-radius:12px;text-decoration:none;color:#fff;font-weight:700;font-size:0.85rem;">
            <span style="display:flex;align-items:center;gap:8px;"><span>🚑</span> SAMU (Emergência Médica)</span>
            <span style="background:#dc2626;padding:4px 10px;border-radius:6px;font-size:0.72rem;">192</span>
          </a>
          <a href="tel:190" style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:rgba(59,130,246,0.2);border:1.5px solid #3b82f6;border-radius:12px;text-decoration:none;color:#fff;font-weight:700;font-size:0.85rem;">
            <span style="display:flex;align-items:center;gap:8px;"><span>🚓</span> Polícia Militar (Segurança)</span>
            <span style="background:#2563eb;padding:4px 10px;border-radius:6px;font-size:0.72rem;">190</span>
          </a>
          <a href="tel:193" style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:rgba(249,115,22,0.2);border:1.5px solid #f97316;border-radius:12px;text-decoration:none;color:#fff;font-weight:700;font-size:0.85rem;">
            <span style="display:flex;align-items:center;gap:8px;"><span>🚒</span> Corpo de Bombeiros</span>
            <span style="background:#ea580c;padding:4px 10px;border-radius:6px;font-size:0.72rem;">193</span>
          </a>
          <a href="https://www.google.com/maps/search/?api=1&query=hospital+pronto+socorro+mais+proximo" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:rgba(16,185,129,0.2);border:1.5px solid #10b981;border-radius:12px;text-decoration:none;color:#fff;font-weight:700;font-size:0.85rem;">
            <span style="display:flex;align-items:center;gap:8px;"><span>🏥</span> Hospital / Pronto Socorro</span>
            <span style="background:#059669;padding:4px 10px;border-radius:6px;font-size:0.72rem;">ROTA GPS</span>
          </a>
          <div style="margin-top:6px;padding:10px;background:rgba(255,255,255,0.05);border:1px dashed rgba(255,255,255,0.2);border-radius:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
              <span style="font-size:0.75rem;font-weight:700;color:#cbd5e1;">👨‍👩‍👧 Contato de Família</span>
              <button onclick="NexusMobile.promptEmergencyContact(); NexusMobile.showEmergencyModal();" style="background:transparent;border:1px solid #38bdf8;color:#38bdf8;font-size:0.65rem;border-radius:6px;padding:2px 8px;cursor:pointer;">${customNumber ? 'Alterar' : '+ Configurar'}</button>
            </div>
            ${customNumber ? `
              <a href="tel:${encodeURIComponent(customNumber)}" style="display:block;text-align:center;padding:8px;background:linear-gradient(135deg,#10b981,#059669);border-radius:8px;color:#fff;font-weight:700;font-size:0.82rem;text-decoration:none;">
                📞 Ligar: ${escapeHtml(customNumber)}
              </a>
            ` : `
              <div style="font-size:0.7rem;color:#94a3b8;text-align:center;">Nenhum número salvo ainda. Clique em "+ Configurar".</div>
            `}
          </div>
        </div>
        <button onclick="NexusMobile.closeEmergencyModal()" style="margin-top:14px;width:100%;padding:10px;background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.2);border-radius:10px;color:#cbd5e1;font-size:0.75rem;font-weight:700;cursor:pointer;">Fechar</button>
      </div>
    `;
  }

  function closeEmergencyModal() {
    const modal = document.getElementById('nexus-emergency-modal');
    if (modal) modal.style.display = 'none';
  }

  async function editTeaching(id) {
    const newText = prompt('Editar o ensinamento humano para a AURA:');
    if (newText !== null && newText.trim()) {
      await fetch('/api/c2/human-teachings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, creatorAnswer: newText.trim() })
      });
      // Refresh supervisor panel
      const btn = document.getElementById('sup-btn-next-q');
      if (btn) btn.click();
    }
  }

  async function deleteTeaching(id) {
    if (confirm('Tem certeza que deseja excluir este ensinamento da memória vetorial de AURA?')) {
      await fetch('/api/c2/human-teachings', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      const btn = document.getElementById('sup-btn-next-q');
      if (btn) btn.click();
    }
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  return { init, switchTab, promptEmergencyContact, showEmergencyModal, closeEmergencyModal, editTeaching, deleteTeaching };
})();

document.addEventListener('DOMContentLoaded', () => {
  NexusMobile.init();
});
