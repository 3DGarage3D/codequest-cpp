// ============================================================================
// MOTOR PRINCIPAL DO CODEQUEST C/C++ (GAMIFICAÇÃO, NAVEGAÇÃO, CONFETES & SHARE)
// ============================================================================

(function () {
  const STORAGE_KEY = "codequest_cpp_prog1_v1";

  const RANKS = [
    { min: 0, title: "Iniciante de Código" },
    { min: 150, title: "Aprendiz de Lógica" },
    { min: 350, title: "Domador de Laços" },
    { min: 600, title: "Modularizador C" },
    { min: 900, title: "Mestre dos Vetores" },
    { min: 1250, title: "Arquiteto de Matrizes" },
    { min: 1600, title: "Lenda de Programação I" }
  ];

  const BADGES = [
    { id: "b_first", icon: "🚀", name: "Primeiro Passo", desc: "Ganhe seus primeiros pontos de XP na plataforma." },
    { id: "b_lab", icon: "🔬", name: "Cientista da RAM", desc: "Experimente pelo menos 3 laboratórios visuais." },
    { id: "b_streak5", icon: "🔥", name: "Combo Imparável", desc: "Acerte 5 missões ou questões seguidas sem errar." },
    { id: "b_w1w2", icon: "⚖️", name: "Base Blindada", desc: "Conclua todos os desafios de Operadores e Condicionais." },
    { id: "b_loops", icon: "🔁", name: "Senhor das Iterações", desc: "Conclua todos os desafios do Mundo 3 (Laços)." },
    { id: "b_funcs", icon: "🧩", name: "Mente Modular", desc: "Conclua todos os desafios do Mundo 4 (Funções)." },
    { id: "b_arrays", icon: "🏘️", name: "Carteiro da Memória", desc: "Domine os desafios de Vetores (Mundo 5)." },
    { id: "b_matrix", icon: "🏢", name: "Visão Bidimensional", desc: "Domine os desafios de Matrizes (Mundo 6)." },
    { id: "b_data", icon: "💾", name: "Engenheiro de Dados", desc: "Domine Structs e Manipulação de Arquivos (Mundos 7 e 8)." },
    { id: "b_arcade", icon: "🕹️", name: "Mestre do Arcade C", desc: "Vença qualquer jogo do Arcade C (Velha, 8-Puzzle ou Labirinto)." },
    { id: "b_arena", icon: "🏆", name: "Aprovado com Louvor", desc: "Faça 80% ou mais no Simulado Geral de Prova." }
  ];

  const defaultState = {
    playerName: "",
    xp: 0,
    streak: 0,
    completed: {},
    badges: {},
    freeMode: true,
    theme: "dark",
    currentView: "map", // "map" | "world" | "arena" | "arcade"
    currentWorldId: "w1",
    currentTab: "learn"
  };

  let state = loadState();
  let searchFilter = "";

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        ...defaultState,
        ...parsed,
        completed: parsed.completed || {},
        badges: parsed.badges || {}
      };
    } catch (e) {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  // ---------------- CONFETES NATIVOS EM CANVAS ----------------
  window.launchConfetti = function () {
    const canvas = document.getElementById("confettiCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#6366f1", "#06b6d4", "#10b981", "#f59e0b", "#f43f5e", "#a855f7"];
    const pieces = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 120,
      w: 6 + Math.random() * 6,
      h: 8 + Math.random() * 8,
      vx: (Math.random() - 0.5) * 5,
      vy: 3 + Math.random() * 4.5,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      frame++;
      if (frame < 110) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(tick);
  };

  // ---------------- REALCE DE SINTAXE C AUTOMÁTICO ----------------
  window.highlightCCodeString = function (escapedHtml) {
    // Protege strings e comentários em placeholders para não colorir palavras dentro deles
    const tokens = [];
    let s = escapedHtml.replace(/(\/\/[^\n]*|&quot;.*?&quot;|'[^']*')/g, (m) => {
      const idx = tokens.length;
      if (m.startsWith("//")) tokens.push(`<span class="cmt">${m}</span>`);
      else tokens.push(`<span class="str">${m}</span>`);
      return `@@TK_${idx}@@`;
    });

    // Diretivas de pré-processador (#include, #define)
    s = s.replace(/(#\w+(?:\s+&lt;[^&]+&gt;)?)/g, `<span class="pp">$1</span>`);

    // Palavras-chave C
    s = s.replace(/\b(int|float|double|char|void|if|else|switch|case|default|break|for|while|do|return|typedef|struct|FILE|NULL|EOF)\b/g, `<span class="kw">$1</span>`);

    // Funções padrão C
    s = s.replace(/\b(main|printf|scanf|fprintf|fscanf|fopen|fclose|fgetc|fputc|rand|srand|time|system)\b(?=\s*\()/g, `<span class="fn">$1</span>`);

    // Números
    s = s.replace(/\b(\d+(?:\.\d+)?)\b/g, `<span class="num">$1</span>`);

    // Restaura strings e comentários
    s = s.replace(/@@TK_(\d+)@@/g, (_, idx) => tokens[parseInt(idx, 10)]);
    return s;
  };

  window.highlightAllCode = function (root = document) {
    root.querySelectorAll("pre.code-block").forEach(pre => {
      if (pre.querySelector("input")) return; // Não reescreve blocos com inputs de preencher lacunas!
      const target = pre.querySelector("code") || pre;
      const raw = target.textContent;
      target.innerHTML = window.highlightCCodeString(escapeHtml(raw));
    });
  };

  // ---------------- SISTEMA DE RECOMPENSAS E TOASTS ----------------
  function showToast(msg, icon = "⚡") {
    const wrap = document.getElementById("toastContainer");
    if (!wrap) return;
    const div = document.createElement("div");
    div.className = "toast-item";
    div.innerHTML = `<span>${icon}</span><span>${msg}</span>`;
    wrap.appendChild(div);
    setTimeout(() => {
      div.style.opacity = "0";
      div.style.transition = "opacity 0.3s ease";
      setTimeout(() => div.remove(), 320);
    }, 3100);
  }

  function getRankTitle(xp) {
    let r = RANKS[0];
    for (let i = 0; i < RANKS.length; i++) {
      if (xp >= RANKS[i].min) r = RANKS[i];
    }
    return r.title;
  }

  window.awardOnce = function (itemId, xpAmount, label) {
    if (state.completed[itemId]) return false;
    const oldRank = getRankTitle(state.xp);
    state.completed[itemId] = true;
    state.xp += xpAmount;
    const newRank = getRankTitle(state.xp);
    showToast(`+${xpAmount} XP — ${label}`, "⚡");
    if (newRank !== oldRank) {
      showToast(`Subiu de Patente: ${newRank}!`, "🛡️");
      window.launchConfetti();
    }
    checkBadges();
    saveState();
    updateTopbarAndSidebar();
    return true;
  };

  function registerStreak(correct) {
    if (correct) {
      state.streak += 1;
      if (state.streak === 5) unlockBadge("b_streak5");
    } else {
      state.streak = 0;
    }
    saveState();
    updateTopbarAndSidebar();
  }

  function unlockBadge(badgeId) {
    if (state.badges[badgeId]) return;
    state.badges[badgeId] = true;
    const b = BADGES.find(x => x.id === badgeId);
    if (b) {
      showToast(`Nova Conquista: ${b.name}!`, b.icon);
      window.launchConfetti();
    }
  }

  function isWorldChallengesDone(wId) {
    const w = window.WORLDS_DATA.find(x => x.id === wId);
    if (!w) return false;
    return w.challenges.every(c => !!state.completed[c.id]);
  }

  function checkBadges() {
    if (state.xp > 0) unlockBadge("b_first");
    const simCount = Object.keys(state.completed).filter(k => k.startsWith("sim_")).length;
    if (simCount >= 3) unlockBadge("b_lab");
    if (isWorldChallengesDone("w1") && isWorldChallengesDone("w2")) unlockBadge("b_w1w2");
    if (isWorldChallengesDone("w3")) unlockBadge("b_loops");
    if (isWorldChallengesDone("w4")) unlockBadge("b_funcs");
    if (isWorldChallengesDone("w5")) unlockBadge("b_arrays");
    if (isWorldChallengesDone("w6")) unlockBadge("b_matrix");
    if (isWorldChallengesDone("w7") && isWorldChallengesDone("w8")) unlockBadge("b_data");
    if (state.completed["arcade_ttt_win"] || state.completed["arcade_8puzzle_win"] || state.completed["arcade_maze_win"]) {
      unlockBadge("b_arcade");
    }
  }

  // ---------------- CÁLCULO DE PROGRESSO ----------------
  function getWorldProgress(world) {
    const exList = window.EXERCISES_BY_WORLD[world.id] || [];
    const totalItems = 1 + 1 + world.challenges.length + exList.length;
    let done = 0;
    if (state.completed["read_" + world.id]) done++;
    if (state.completed["sim_" + world.id]) done++;
    world.challenges.forEach(c => { if (state.completed[c.id]) done++; });
    exList.forEach(ex => { if (state.completed[ex.id]) done++; });
    const pct = Math.round((done / totalItems) * 100);
    return { done, totalItems, pct };
  }

  function getGlobalProgressPct() {
    let sumDone = 0, sumTotal = 0;
    window.WORLDS_DATA.forEach(w => {
      const p = getWorldProgress(w);
      sumDone += p.done;
      sumTotal += p.totalItems;
    });
    return sumTotal ? Math.round((sumDone / sumTotal) * 100) : 0;
  }

  function isWorldUnlocked(index) {
    if (state.freeMode || index === 0) return true;
    const prevWorld = window.WORLDS_DATA[index - 1];
    return getWorldProgress(prevWorld).pct >= 40;
  }

  // ---------------- TOPBAR E SIDEBAR ----------------
  function updateTopbarAndSidebar() {
    let currentRank = RANKS[0];
    let nextRank = null;
    for (let i = 0; i < RANKS.length; i++) {
      if (state.xp >= RANKS[i].min) {
        currentRank = RANKS[i];
        nextRank = RANKS[i + 1] || null;
      }
    }

    document.getElementById("playerNameSmall").textContent = state.playerName ? state.playerName : "Patente";
    document.getElementById("playerRank").textContent = currentRank.title;
    document.getElementById("playerXP").textContent = `${state.xp} XP`;
    document.getElementById("playerStreak").textContent = state.streak;

    if (nextRank) {
      const span = nextRank.min - currentRank.min;
      const into = state.xp - currentRank.min;
      const pct = Math.min(100, Math.round((into / span) * 100));
      document.getElementById("xpNextLabel").textContent = `Próx: ${nextRank.min} XP`;
      document.getElementById("xpProgressFill").style.width = `${pct}%`;
    } else {
      document.getElementById("xpNextLabel").textContent = "Nível Máximo!";
      document.getElementById("xpProgressFill").style.width = "100%";
    }

    const badgeTotal = Object.keys(state.badges).length;
    document.getElementById("badgeCountLabel").textContent = `${badgeTotal}/${BADGES.length}`;

    document.documentElement.setAttribute("data-theme", state.theme);
    document.getElementById("btnThemeToggle").textContent = state.theme === "dark" ? "☀️" : "🌙";

    const freeBtn = document.getElementById("btnFreeMode");
    freeBtn.textContent = state.freeMode ? "🔓 Livre" : "🔒 Trilha";

    const q = searchFilter.trim().toLowerCase();
    const navEl = document.getElementById("worldNav");
    navEl.innerHTML = window.WORLDS_DATA.map((w, idx) => {
      if (q) {
        const hay = [w.title, w.subtitle, ...w.topics].join(" ").toLowerCase();
        if (!hay.includes(q)) return "";
      }
      const prog = getWorldProgress(w);
      const unlocked = isWorldUnlocked(idx);
      const isActive = state.currentView === "world" && state.currentWorldId === w.id;
      const isComp = prog.pct === 100;
      return `
        <button class="world-nav-item ${isActive ? "active" : ""} ${!unlocked ? "locked" : ""} ${isComp ? "completed" : ""}"
                data-wid="${w.id}" data-idx="${idx}">
          <div class="world-num-icon">${unlocked ? w.icon : "🔒"}</div>
          <div class="world-nav-info">
            <small>Mundo ${w.number}</small>
            <strong>${w.title}</strong>
          </div>
          <span class="world-mini-pct">${prog.pct}%</span>
        </button>
      `;
    }).join("");

    const globalPct = getGlobalProgressPct();
    document.getElementById("overallProgressText").textContent = `${globalPct}% da jornada concluída`;
    document.getElementById("overallBarFill").style.width = `${globalPct}%`;

    navEl.querySelectorAll(".world-nav-item").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.idx, 10);
        if (!isWorldUnlocked(idx)) {
          showToast("Alcance 40% no mundo anterior ou ative o Modo Livre!", "🔒");
          return;
        }
        openWorld(btn.dataset.wid, "learn");
      });
    });
  }

  // ---------------- NAVEGAÇÃO ----------------
  function openMap() {
    if (window.ARCADE_C) window.ARCADE_C.cleanupKeys();
    state.currentView = "map";
    saveState();
    updateTopbarAndSidebar();
    renderMapStage();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openWorld(worldId, tab = "learn") {
    if (window.ARCADE_C) window.ARCADE_C.cleanupKeys();
    state.currentView = "world";
    state.currentWorldId = worldId;
    state.currentTab = tab;
    saveState();
    updateTopbarAndSidebar();
    renderWorldStage();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openArena() {
    if (window.ARCADE_C) window.ARCADE_C.cleanupKeys();
    state.currentView = "arena";
    saveState();
    updateTopbarAndSidebar();
    renderArenaStage();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openArcade() {
    state.currentView = "arcade";
    saveState();
    updateTopbarAndSidebar();
    const stage = document.getElementById("mainStage");
    window.ARCADE_C.render(stage, openMap);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------------- MAPA GERAL ----------------
  function renderMapStage() {
    const stage = document.getElementById("mainStage");
    stage.innerHTML = `
      <section class="hero-banner">
        <div>
          <h2>Domine C/C++ Base de Forma Visual, Clara e Gamificada 🚀</h2>
          <p>
            Trilha interativa baseada nas apostilas, listas de exercícios (I a VIII) e provas de
            <strong>Programação I</strong>: comece pelas operações básicas, domine condicionais e laços, e avance até funções, vetores, matrizes, structs, arquivos e jogos reais em matriz!
          </p>
          <div class="hero-pills">
            <span class="tag-chip">✅ Padrão <code>stdio.h</code> (<code>printf</code> / <code>scanf</code>)</span>
            <span class="tag-chip">🔬 8 Simuladores Visuais de Memória</span>
            <span class="tag-chip">🕹️ Arcade: Velha, 8-Puzzle &amp; Labirinto</span>
            <span class="tag-chip">📲 Pronto para Celular e Computador</span>
          </div>
        </div>
        <div style="display:flex; flex-direction:column; gap:10px; min-width:220px">
          <button class="btn-primary" id="btnStartJourney">▶ Iniciar pelo Mundo 1</button>
          <button class="btn-secondary" id="btnHeroArcade">🕹️ Abrir Arcade C (Jogos)</button>
          <button class="btn-secondary" id="btnHeroArena">🎯 Fazer Simulado de Prova</button>
        </div>
      </section>

      <div class="worlds-grid" id="mapWorldsGrid">
        ${window.WORLDS_DATA.map((w, idx) => {
          const prog = getWorldProgress(w);
          const unlocked = isWorldUnlocked(idx);
          return `
            <article class="world-card ${!unlocked ? "locked" : ""}" data-wid="${w.id}" data-idx="${idx}">
              <div class="world-card-top">
                <div class="world-big-icon">${unlocked ? w.icon : "🔒"}</div>
                <span class="world-level-tag">Mundo ${w.number}</span>
              </div>
              <h3>${w.title}</h3>
              <p>${w.subtitle}</p>
              <div class="world-topics-chips">
                ${w.topics.map(t => `<code>${escapeHtml(t)}</code>`).join("")}
              </div>
              <div class="world-card-progress">
                <div class="world-card-progress-row">
                  <span>Progresso</span>
                  <strong>${prog.done}/${prog.totalItems} (${prog.pct}%)</strong>
                </div>
                <div class="overall-bar" style="margin:0">
                  <div class="overall-bar-fill" style="width:${prog.pct}%"></div>
                </div>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    `;

    stage.querySelector("#btnStartJourney").addEventListener("click", () => openWorld("w1", "learn"));
    stage.querySelector("#btnHeroArcade").addEventListener("click", openArcade);
    stage.querySelector("#btnHeroArena").addEventListener("click", openArena);
    stage.querySelectorAll(".world-card").forEach(card => {
      card.addEventListener("click", () => {
        const idx = parseInt(card.dataset.idx, 10);
        if (!isWorldUnlocked(idx)) {
          showToast("Alcance 40% no mundo anterior ou ative o Modo Livre!", "🔒");
          return;
        }
        openWorld(card.dataset.wid, "learn");
      });
    });
  }

  // ---------------- MUNDO ATIVO ----------------
  function renderWorldStage() {
    const worldIdx = window.WORLDS_DATA.findIndex(w => w.id === state.currentWorldId);
    const world = window.WORLDS_DATA[worldIdx] || window.WORLDS_DATA[0];
    const exList = window.EXERCISES_BY_WORLD[world.id] || [];
    const stage = document.getElementById("mainStage");

    const readDone = !!state.completed["read_" + world.id];
    const simDone = !!state.completed["sim_" + world.id];
    const chalDoneCount = world.challenges.filter(c => state.completed[c.id]).length;
    const exDoneCount = exList.filter(e => state.completed[e.id]).length;

    stage.innerHTML = `
      <div class="world-header-card">
        <div class="world-header-left">
          <div class="world-big-icon">${world.icon}</div>
          <div>
            <span class="world-level-tag">Mundo ${world.number} de ${window.WORLDS_DATA.length}</span>
            <h2>${world.title}</h2>
            <p>${world.subtitle}</p>
          </div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap">
          <button class="btn-secondary" id="btnBackToMap">🗺️ Mapa</button>
          ${worldIdx > 0 ? `<button class="btn-secondary" id="btnPrevWorld">← Mundo ${worldIdx}</button>` : ""}
          ${worldIdx < window.WORLDS_DATA.length - 1 ? `<button class="btn-primary" id="btnNextWorld">Mundo ${worldIdx + 2} →</button>` : ""}
        </div>
      </div>

      <div class="station-tabs">
        <button class="station-tab ${state.currentTab === "learn" ? "active" : ""}" data-tab="learn">
          📖 1. Aprender <span class="tab-check">${readDone ? "✓" : "+15 XP"}</span>
        </button>
        <button class="station-tab ${state.currentTab === "sim" ? "active" : ""}" data-tab="sim">
          🔬 2. Laboratório Visual <span class="tab-check">${simDone ? "✓" : "+25 XP"}</span>
        </button>
        <button class="station-tab ${state.currentTab === "challenges" ? "active" : ""}" data-tab="challenges">
          🎮 3. Missões &amp; Quiz <span class="tab-check">${chalDoneCount}/${world.challenges.length}</span>
        </button>
        <button class="station-tab ${state.currentTab === "exercises" ? "active" : ""}" data-tab="exercises">
          📋 4. Listas &amp; Provas <span class="tab-check">${exDoneCount}/${exList.length}</span>
        </button>
      </div>

      <div id="stationContent"></div>
    `;

    stage.querySelector("#btnBackToMap").addEventListener("click", openMap);
    const prevBtn = stage.querySelector("#btnPrevWorld");
    if (prevBtn) prevBtn.addEventListener("click", () => openWorld(window.WORLDS_DATA[worldIdx - 1].id, "learn"));
    const nextBtn = stage.querySelector("#btnNextWorld");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (!isWorldUnlocked(worldIdx + 1)) {
          showToast("Alcance 40% neste mundo primeiro ou ative o Modo Livre!", "🔒");
          return;
        }
        openWorld(window.WORLDS_DATA[worldIdx + 1].id, "learn");
      });
    }

    stage.querySelectorAll(".station-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        state.currentTab = btn.dataset.tab;
        saveState();
        renderWorldStage();
      });
    });

    const contentEl = stage.querySelector("#stationContent");
    if (state.currentTab === "learn") renderLearnTab(world, contentEl);
    else if (state.currentTab === "sim") {
      window.SIMULATORS.render(world.simId, contentEl, world.id);
      window.highlightAllCode(contentEl);
      contentEl.addEventListener("click", () => setTimeout(() => window.highlightAllCode(contentEl), 0));
      contentEl.addEventListener("change", () => setTimeout(() => window.highlightAllCode(contentEl), 0));
    } else if (state.currentTab === "challenges") renderChallengesTab(world, contentEl);
    else renderExercisesTab(world, exList, contentEl);
  }

  // ---------------- ABA 1: APRENDER ----------------
  function renderLearnTab(world, container) {
    const alreadyRead = !!state.completed["read_" + world.id];

    container.innerHTML = `
      <div class="analogy-callout">
        <strong>💡 Como visualizar na mente:</strong> ${world.analogy}
      </div>

      <div class="anatomy-panel">
        <h3>🔍 ${world.anatomy.title}</h3>
        <p class="anatomy-hint">👆 Clique em cada bloco colorido do código abaixo para entender exatamente a função de cada símbolo:</p>
        <div class="anatomy-code-bar" id="anatBar">
          ${world.anatomy.tokens.map((t, idx) => `
            <button class="anat-token ${idx === 0 ? "active" : ""}" data-idx="${idx}">${escapeHtml(t.code)}</button>
          `).join("")}
        </div>
        <div class="anatomy-explain-box" id="anatExplain">
          <h4>${escapeHtml(world.anatomy.tokens[0].label)}</h4>
          <p>${escapeHtml(world.anatomy.tokens[0].desc)}</p>
        </div>
      </div>

      <div class="concept-grid">
        ${world.concepts.map(c => `
          <div class="concept-card">
            <h3><span>${c.icon}</span> ${c.title}</h3>
            <p>${c.text}</p>
            <pre class="code-block"><code>${escapeHtml(c.code)}</code></pre>
          </div>
        `).join("")}
      </div>

      <div class="pitfalls-box">
        <h3>⚠️ Pegadinhas Clássicas de Prova (Cuidado!)</h3>
        <ul class="pitfalls-list">
          ${world.pitfalls.map(p => `<li>${p}</li>`).join("")}
        </ul>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px">
        <button class="${alreadyRead ? "btn-secondary" : "btn-success"}" id="btnMarkRead">
          ${alreadyRead ? "✓ Teoria Concluída" : "✅ Entendi a Base! Resgatar +15 XP"}
        </button>
        <button class="btn-primary" id="btnGoToSim">Ir para o Laboratório Visual →</button>
      </div>
    `;

    window.highlightAllCode(container);

    container.querySelectorAll(".anat-token").forEach(btn => {
      btn.addEventListener("click", () => {
        container.querySelectorAll(".anat-token").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const tk = world.anatomy.tokens[parseInt(btn.dataset.idx, 10)];
        container.querySelector("#anatExplain").innerHTML = `
          <h4>${escapeHtml(tk.label)}</h4>
          <p>${escapeHtml(tk.desc)}</p>
        `;
      });
    });

    container.querySelector("#btnMarkRead").addEventListener("click", () => {
      if (window.awardOnce("read_" + world.id, 15, `Teoria do Mundo ${world.number} dominada!`)) {
        renderWorldStage();
      }
    });

    container.querySelector("#btnGoToSim").addEventListener("click", () => {
      window.awardOnce("read_" + world.id, 15, `Teoria do Mundo ${world.number} dominada!`);
      state.currentTab = "sim";
      saveState();
      renderWorldStage();
    });
  }

  // ---------------- ABA 3: DESAFIOS ----------------
  function renderChallengesTab(world, container) {
    container.innerHTML = world.challenges.map(ch => {
      const solved = !!state.completed[ch.id];
      if (ch.type === "fill") {
        let htmlCode = escapeHtml(ch.codeTemplate).replace(/\{\{(\d+)\}\}/g, (_, n) => {
          const idx = parseInt(n, 10);
          const b = ch.blanks[idx];
          const val = solved ? escapeHtml(b.answer[0]) : "";
          return `<input type="text" class="code-blank-input" data-bidx="${idx}" value="${val}" placeholder="${escapeHtml(b.placeholder)}" style="width:${Math.max(58, b.answer[0].length * 14 + 24)}px" />`;
        });

        return `
          <div class="challenge-card ${solved ? "solved" : ""}" data-cid="${ch.id}">
            <div class="challenge-top">
              <strong>🛠️ ${ch.title}</strong>
              <span class="${solved ? "solved-tag" : "xp-tag"}">${solved ? "✓ Concluído" : `+${ch.xp} XP`}</span>
            </div>
            <p style="margin:0 0 10px; color:var(--text-secondary)">${escapeHtml(ch.prompt)}</p>
            <pre class="code-block"><code>${htmlCode}</code></pre>
            <div style="display:flex; gap:10px; margin-top:12px; flex-wrap:wrap">
              <button class="btn-primary btn-check-fill">✔ Verificar Código</button>
              <button class="btn-secondary btn-hint-fill">💡 Pedir Dica</button>
            </div>
            <div class="challenge-feedback"></div>
          </div>
        `;
      } else {
        return `
          <div class="challenge-card ${solved ? "solved" : ""}" data-cid="${ch.id}">
            <div class="challenge-top">
              <strong>🎯 ${ch.title}</strong>
              <span class="${solved ? "solved-tag" : "xp-tag"}">${solved ? "✓ Concluído" : `+${ch.xp} XP`}</span>
            </div>
            <p style="margin:0 0 10px; color:var(--text-secondary)">${escapeHtml(ch.prompt)}</p>
            <pre class="code-block"><code>${escapeHtml(ch.code)}</code></pre>
            <div class="quiz-options">
              ${ch.options.map((opt, oIdx) => `
                <button class="quiz-opt-btn ${solved && oIdx === ch.correctIndex ? "correct" : ""}" data-oidx="${oIdx}">
                  ${escapeHtml(opt)}
                </button>
              `).join("")}
            </div>
            <div class="challenge-feedback">
              ${solved ? `<div class="feedback-banner ok">✅ ${escapeHtml(ch.explanation)}</div>` : ""}
            </div>
          </div>
        `;
      }
    }).join("");

    window.highlightAllCode(container);

    container.querySelectorAll(".challenge-card").forEach(card => {
      const ch = world.challenges.find(x => x.id === card.dataset.cid);
      const fb = card.querySelector(".challenge-feedback");

      if (ch.type === "fill") {
        card.querySelector(".btn-hint-fill").addEventListener("click", () => {
          fb.innerHTML = `<div class="feedback-banner ok" style="border-color:var(--accent-cyan); color:var(--accent-cyan)">💡 Dica: ${escapeHtml(ch.hint)}</div>`;
        });

        card.querySelector(".btn-check-fill").addEventListener("click", () => {
          const inputs = card.querySelectorAll(".code-blank-input");
          let allOk = true;
          inputs.forEach(inp => {
            const bIdx = parseInt(inp.dataset.bidx, 10);
            const typed = inp.value.replace(/\s+/g, "");
            const validList = ch.blanks[bIdx].answer.map(a => a.replace(/\s+/g, ""));
            if (validList.includes(typed)) {
              inp.style.borderColor = "#10b981";
            } else {
              inp.style.borderColor = "#f43f5e";
              allOk = false;
            }
          });

          registerStreak(allOk);
          if (allOk) {
            window.awardOnce(ch.id, ch.xp, ch.title);
            card.classList.add("solved");
            fb.innerHTML = `<div class="feedback-banner ok">🎉 ${escapeHtml(ch.explanation)}</div>`;
            updateTabCounterOnly(world);
          } else {
            fb.innerHTML = `<div class="feedback-banner err">❌ Alguma lacuna ainda não está exata. Confira os campos em vermelho ou clique em Pedir Dica!</div>`;
          }
        });
      } else {
        card.querySelectorAll(".quiz-opt-btn").forEach(btn => {
          btn.addEventListener("click", () => {
            const chosen = parseInt(btn.dataset.oidx, 10);
            const ok = chosen === ch.correctIndex;
            card.querySelectorAll(".quiz-opt-btn").forEach(b => b.classList.remove("correct", "wrong"));
            btn.classList.add(ok ? "correct" : "wrong");
            registerStreak(ok);

            if (ok) {
              window.awardOnce(ch.id, ch.xp, ch.title);
              card.classList.add("solved");
              fb.innerHTML = `<div class="feedback-banner ok">✅ Correto! ${escapeHtml(ch.explanation)}</div>`;
              updateTabCounterOnly(world);
            } else {
              fb.innerHTML = `<div class="feedback-banner err">❌ Quase! Releia o código com calma (cuidado com as pegadinhas!) e tente outra opção.</div>`;
            }
          });
        });
      }
    });
  }

  function updateTabCounterOnly(world) {
    const tabs = document.querySelectorAll(".station-tab");
    if (tabs[2]) {
      const done = world.challenges.filter(c => state.completed[c.id]).length;
      tabs[2].querySelector(".tab-check").textContent = `${done}/${world.challenges.length}`;
    }
  }

  // ---------------- ABA 4: LISTAS & PROVAS ----------------
  function renderExercisesTab(world, exList, container) {
    container.innerHTML = `
      <div class="analogy-callout">
        <strong>📋 Treino Oficial no Compilador (Dev-C++ / Code::Blocks / OnlineGDB):</strong>
        Tente montar cada exercício abaixo sozinho primeiro usando a <em>Dica de Raciocínio</em>, depois confira o gabarito comentado e marque como resolvido para ganhar XP!
      </div>
      ${exList.map(ex => {
        const isDone = !!state.completed[ex.id];
        return `
          <div class="exercise-item ${isDone ? "done" : ""}" data-exid="${ex.id}">
            <div class="exercise-head">
              <div>
                <span class="exercise-source-badge">${escapeHtml(ex.source)}</span>
                <h3 style="margin:6px 0 4px; font-size:1.05rem">${escapeHtml(ex.title)}</h3>
              </div>
              <span class="${isDone ? "solved-tag" : "xp-tag"}">${isDone ? "✓ Resolvido" : "+20 XP"}</span>
            </div>
            <p style="margin:0; color:var(--text-secondary); font-size:0.92rem">${escapeHtml(ex.statement)}</p>

            <div class="exercise-actions">
              <button class="btn-secondary btn-ex-hint">💡 Ver Raciocínio</button>
              <button class="btn-secondary btn-ex-sol">👀 Ver Gabarito em C</button>
              <button class="btn-secondary btn-ex-copy">📋 Copiar Código</button>
              <button class="${isDone ? "btn-secondary" : "btn-success"} btn-ex-done">
                ${isDone ? "✓ Já Resolvido" : "✅ Marcar como Praticado (+20 XP)"}
              </button>
            </div>

            <div class="solution-drawer hidden ex-hint-box">
              <strong>🧭 Raciocínio Passo a Passo:</strong> ${escapeHtml(ex.hint)}
            </div>
            <div class="solution-drawer hidden ex-sol-box">
              <pre class="code-block"><code>${escapeHtml(ex.solution)}</code></pre>
            </div>
          </div>
        `;
      }).join("")}
    `;

    window.highlightAllCode(container);

    container.querySelectorAll(".exercise-item").forEach(item => {
      const ex = exList.find(e => e.id === item.dataset.exid);
      const hintBox = item.querySelector(".ex-hint-box");
      const solBox = item.querySelector(".ex-sol-box");

      item.querySelector(".btn-ex-hint").addEventListener("click", () => hintBox.classList.toggle("hidden"));
      item.querySelector(".btn-ex-sol").addEventListener("click", () => solBox.classList.toggle("hidden"));
      item.querySelector(".btn-ex-copy").addEventListener("click", () => {
        navigator.clipboard?.writeText(ex.solution);
        showToast("Código C copiado para a área de transferência!", "📋");
      });
      item.querySelector(".btn-ex-done").addEventListener("click", () => {
        if (window.awardOnce(ex.id, 20, ex.title)) {
          renderWorldStage();
        }
      });
    });
  }

  // ---------------- ARENA SIMULADO DE PROVA ----------------
  function renderArenaStage() {
    const stage = document.getElementById("mainStage");
    let answers = new Array(window.EXAM_ARENA_POOL.length).fill(null);

    stage.innerHTML = `
      <div class="world-header-card">
        <div>
          <span class="world-level-tag">Revisão Geral Integrada</span>
          <h2 style="margin:6px 0 4px">🎯 Simulado Oficial de Programação I</h2>
          <p style="margin:0; color:var(--text-secondary)">
            8 questões rápidas cobrindo desde <code>scanf/printf</code> e operadores até vetores, matrizes, funções e arquivos. Alcance 80%+ para ganhar a medalha <strong>Aprovado com Louvor</strong>!
          </p>
        </div>
        <button class="btn-secondary" id="btnExitArena">← Voltar ao Mapa</button>
      </div>

      <div id="arenaQuestionsWrap">
        ${window.EXAM_ARENA_POOL.map((item, qIdx) => `
          <div class="challenge-card" data-qidx="${qIdx}">
            <strong>Questão ${qIdx + 1} de ${window.EXAM_ARENA_POOL.length}</strong>
            <p style="margin:8px 0 12px">${escapeHtml(item.q)}</p>
            <div class="quiz-options">
              ${item.options.map((opt, oIdx) => `
                <button class="quiz-opt-btn" data-oidx="${oIdx}">${escapeHtml(opt)}</button>
              `).join("")}
            </div>
            <div class="arena-exp"></div>
          </div>
        `).join("")}
      </div>

      <div style="display:flex; gap:12px; align-items:center; flex-wrap:wrap">
        <button class="btn-primary" id="btnFinishArena">🏆 Corrigir Simulado Completo</button>
        <div id="arenaScoreBanner"></div>
      </div>
    `;

    stage.querySelector("#btnExitArena").addEventListener("click", openMap);

    stage.querySelectorAll(".challenge-card").forEach(card => {
      const qIdx = parseInt(card.dataset.qidx, 10);
      card.querySelectorAll(".quiz-opt-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          answers[qIdx] = parseInt(btn.dataset.oidx, 10);
          card.querySelectorAll(".quiz-opt-btn").forEach(b => {
            b.style.borderColor = "";
            b.style.background = "";
          });
          btn.style.borderColor = "var(--primary)";
          btn.style.background = "var(--primary-soft)";
        });
      });
    });

    stage.querySelector("#btnFinishArena").addEventListener("click", () => {
      let hits = 0;
      stage.querySelectorAll(".challenge-card").forEach(card => {
        const qIdx = parseInt(card.dataset.qidx, 10);
        const qObj = window.EXAM_ARENA_POOL[qIdx];
        const chosen = answers[qIdx];
        const expEl = card.querySelector(".arena-exp");

        card.querySelectorAll(".quiz-opt-btn").forEach((btn, idx) => {
          btn.classList.remove("correct", "wrong");
          if (idx === qObj.ans) btn.classList.add("correct");
          else if (idx === chosen) btn.classList.add("wrong");
        });

        if (chosen === qObj.ans) {
          hits++;
          expEl.innerHTML = `<div class="feedback-banner ok">✅ ${escapeHtml(qObj.exp)}</div>`;
        } else {
          expEl.innerHTML = `<div class="feedback-banner err">❌ ${escapeHtml(qObj.exp)}</div>`;
        }
      });

      const pct = Math.round((hits / window.EXAM_ARENA_POOL.length) * 100);
      const banner = stage.querySelector("#arenaScoreBanner");
      banner.innerHTML = `<span class="feedback-banner ${pct >= 75 ? "ok" : "err"}" style="display:inline-block; margin:0">
        Nota Final: ${hits}/${window.EXAM_ARENA_POOL.length} (${pct}%)
      </span>`;

      if (pct >= 80) {
        unlockBadge("b_arena");
        window.awardOnce("arena_master", 80, "Aprovado com Louvor no Simulado!");
        window.launchConfetti();
        saveState();
        updateTopbarAndSidebar();
      }
    });
  }

  // ---------------- MODAIS: CONQUISTAS & COMPARTILHAMENTO ----------------
  function renderBadgesModal() {
    const body = document.getElementById("badgesModalBody");
    body.innerHTML = `
      <div class="badges-grid">
        ${BADGES.map(b => `
          <div class="badge-card ${state.badges[b.id] ? "unlocked" : ""}">
            <div class="b-icon">${b.icon}</div>
            <h4>${escapeHtml(b.name)}</h4>
            <p>${escapeHtml(b.desc)}</p>
          </div>
        `).join("")}
      </div>
    `;
    document.getElementById("badgesModal").classList.remove("hidden");
  }

  function renderShareModal() {
    const body = document.getElementById("shareModalBody");
    const pct = getGlobalProgressPct();
    const rank = getRankTitle(state.xp);
    const badgeCount = Object.keys(state.badges).length;
    const shareUrl = window.location.href.startsWith("http")
      ? window.location.href
      : "(publique no GitHub Pages / Netlify / Vercel para gerar seu link https://)";

    body.innerHTML = `
      <div class="sim-controls-row">
        <div class="sim-input-group" style="flex:1">
          <label>Seu Nome no Cartão de Estudante</label>
          <input type="text" id="inpPlayerName" class="sim-input" placeholder="Ex.: Daniel" value="${escapeHtml(state.playerName || "")}" />
        </div>
        <button class="btn-secondary" id="btnSaveName" style="margin-top:18px">Salvar Nome</button>
      </div>

      <div class="player-share-card">
        <div style="display:flex; justify-content:space-between; align-items:center">
          <div>
            <small style="color:#94a3b8; text-transform:uppercase; letter-spacing:0.06em">CodeQuest C/C++ • Programação I</small>
            <h3 style="margin:4px 0 2px; font-size:1.3rem">${escapeHtml(state.playerName || "Estudante C/C++")}</h3>
            <span class="xp-tag">🛡️ ${escapeHtml(rank)}</span>
          </div>
          <div style="font-size:2.4rem">🚀</div>
        </div>
        <div class="player-share-stats">
          <div class="player-share-stat">
            <div style="font-size:1.25rem; font-weight:800; color:#fbbf24">${state.xp} XP</div>
            <small style="color:#cbd5e1">Experiência</small>
          </div>
          <div class="player-share-stat">
            <div style="font-size:1.25rem; font-weight:800; color:#38bdf8">${pct}%</div>
            <small style="color:#cbd5e1">Jornada</small>
          </div>
          <div class="player-share-stat">
            <div style="font-size:1.25rem; font-weight:800; color:#4ade80">${badgeCount}/${BADGES.length}</div>
            <small style="color:#cbd5e1">Medalhas</small>
          </div>
        </div>
      </div>

      <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:14px">
        <button class="btn-primary" id="btnNativeShare">📲 Compartilhar Site / Convidar Turma</button>
        <button class="btn-secondary" id="btnCopyShareText">📋 Copiar Mensagem para WhatsApp</button>
      </div>
      <p style="font-size:0.78rem; color:var(--text-secondary); margin:10px 0 0">
        🔗 Endereço atual: <code>${escapeHtml(shareUrl)}</code>
      </p>
    `;

    body.querySelector("#btnSaveName").addEventListener("click", () => {
      state.playerName = body.querySelector("#inpPlayerName").value.trim();
      saveState();
      updateTopbarAndSidebar();
      renderShareModal();
      showToast("Nome atualizado no seu perfil!", "🛡️");
    });

    const buildShareText = () => {
      const who = state.playerName ? `${state.playerName} já está na patente "${rank}" (${state.xp} XP)` : `Estou estudando na patente "${rank}" (${state.xp} XP)`;
      const linkPart = window.location.href.startsWith("http") ? `\n👉 Acesse aqui: ${window.location.href}` : "";
      return `🚀 CodeQuest C/C++ — Aprenda C/C++ Base jogando (Operadores, If/Else, Laços, Funções, Vetores, Matrizes, Structs e Arquivos)!\n⚡ ${who} com ${pct}% concluído.${linkPart}`;
    };

    body.querySelector("#btnNativeShare").addEventListener("click", async () => {
      const text = buildShareText();
      if (navigator.share && window.location.href.startsWith("http")) {
        try {
          await navigator.share({ title: "CodeQuest C/C++", text, url: window.location.href });
          return;
        } catch (e) {}
      }
      navigator.clipboard?.writeText(text);
      showToast("Convite copiado! Cole no WhatsApp ou Discord.", "📲");
    });

    body.querySelector("#btnCopyShareText").addEventListener("click", () => {
      navigator.clipboard?.writeText(buildShareText());
      showToast("Mensagem copiada para a área de transferência!", "📋");
    });

    document.getElementById("shareModal").classList.remove("hidden");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ---------------- INICIALIZAÇÃO ----------------
  function init() {
    document.getElementById("btnHomeLogo").addEventListener("click", openMap);
    document.getElementById("btnArcadeStage").addEventListener("click", openArcade);
    document.getElementById("btnExamArena").addEventListener("click", openArena);
    document.getElementById("btnCheatSheet").addEventListener("click", () => {
      const m = document.getElementById("cheatSheetModal");
      m.classList.remove("hidden");
      window.highlightAllCode(m);
    });
    document.getElementById("btnBadgesModal").addEventListener("click", renderBadgesModal);
    document.getElementById("btnShareModal").addEventListener("click", renderShareModal);
    document.getElementById("rankBadge").addEventListener("click", renderShareModal);

    document.getElementById("quickSearchInput").addEventListener("input", (e) => {
      searchFilter = e.target.value || "";
      updateTopbarAndSidebar();
    });

    document.getElementById("btnThemeToggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      updateTopbarAndSidebar();
    });

    document.getElementById("btnFreeMode").addEventListener("click", () => {
      state.freeMode = !state.freeMode;
      saveState();
      updateTopbarAndSidebar();
      if (state.currentView === "map") renderMapStage();
    });

    document.getElementById("btnResetProgress").addEventListener("click", () => {
      if (confirm("Tem certeza que deseja zerar seu XP, medalhas e exercícios concluídos?")) {
        localStorage.removeItem(STORAGE_KEY);
        state = { ...defaultState, completed: {}, badges: {} };
        updateTopbarAndSidebar();
        openMap();
        showToast("Progresso reiniciado com sucesso!", "↺");
      }
    });

    document.querySelectorAll(".btn-close-modal").forEach(btn => {
      btn.addEventListener("click", () => {
        document.getElementById(btn.dataset.close).classList.add("hidden");
      });
    });

    document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.classList.add("hidden");
      });
    });

    updateTopbarAndSidebar();
    if (state.currentView === "world") renderWorldStage();
    else if (state.currentView === "arena") renderArenaStage();
    else if (state.currentView === "arcade") openArcade();
    else renderMapStage();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
