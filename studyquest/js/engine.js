// ============================================================================
// STUDYQUEST — MOTOR GENÉRICO DE ESTUDO GAMIFICADO PARA QUALQUER MATÉRIA
// Cada matéria é um arquivo em /subjects que chama SQ.registerSubject({...})
// ============================================================================

window.SQ = (function () {
  const subjects = [];

  // ------------------------------------------------------------------------
  // HELPERS DE MATEMÁTICA (usados pelas matérias de exatas)
  // ------------------------------------------------------------------------
  const M = {
    dot: (a, b) => a.reduce((s, x, i) => s + x * b[i], 0),
    cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
    add: (a, b) => a.map((x, i) => x + b[i]),
    sub: (a, b) => a.map((x, i) => x - b[i]),
    scale: (k, a) => a.map(x => k * x),
    norm2: a => a.reduce((s, x) => s + x * x, 0),
    norm: a => Math.sqrt(a.reduce((s, x) => s + x * x, 0)),
    mixed: (u, v, w) => M.dot(M.cross(u, v), w),
    gcd: (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a || 1; },
    rnd: (min, max) => Math.floor(Math.random() * (max - min + 1)) + min,
    rndNZ: (min, max) => { let x = 0; while (x === 0) x = M.rnd(min, max); return x; },
    rndVec: (n = 3, min = -4, max = 4) => Array.from({ length: n }, () => M.rnd(min, max)),
    pick: arr => arr[Math.floor(Math.random() * arr.length)],
    // √n = k√r
    simplifySqrt: n => {
      let k = 1, r = n;
      for (let f = 2; f * f <= r; f++) {
        while (r % (f * f) === 0) { r /= f * f; k *= f; }
      }
      return { k, r };
    }
  };

  // ------------------------------------------------------------------------
  // HELPERS DE FORMATAÇÃO (HTML de fórmulas sem bibliotecas externas)
  // ------------------------------------------------------------------------
  const H = {
    n: x => {
      if (Number.isInteger(x)) return x < 0 ? `−${Math.abs(x)}` : `${x}`;
      const s = (Math.round(x * 1000) / 1000).toString().replace(".", ",");
      return x < 0 ? `−${s.replace("-", "")}` : s;
    },
    p: x => (x < 0 ? `(${H.n(x)})` : H.n(x)),
    v: name => `<span class="vec">${name}</span>`,
    tuple: arr => `(${arr.map(H.n).join(", ")})`,
    frac: (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`,
    // fração reduzida num/den
    fracNum: (num, den) => {
      if (den < 0) { num = -num; den = -den; }
      const g = M.gcd(num, den);
      num /= g; den /= g;
      if (den === 1) return H.n(num);
      const sign = num < 0 ? "−" : "";
      return `${sign}${H.frac(Math.abs(num), den)}`;
    },
    // k√r formatado
    sqrt: n => {
      if (n === 0) return "0";
      const { k, r } = M.simplifySqrt(n);
      if (r === 1) return `${k}`;
      return `${k === 1 ? "" : k}√${r}`;
    },
    // (√n)/d simplificado, ex.: área do triângulo ½√n
    sqrtOver: (n, d) => {
      if (n === 0) return "0";
      const { k, r } = M.simplifySqrt(n);
      const g = M.gcd(k, d);
      const kk = k / g, dd = d / g;
      const top = r === 1 ? `${kk}` : `${kk === 1 ? "" : kk}√${r}`;
      return dd === 1 ? top : H.frac(top, dd);
    },
    det: (rows, highlight = []) => {
      const cols = rows[0].length;
      const cells = rows.flatMap((r, i) => r.map((c, j) => {
        const hl = highlight.some(([a, b]) => a === i && b === j) ? "hl" : "";
        return `<span class="${hl}">${typeof c === "number" ? H.n(c) : c}</span>`;
      }));
      return `<span class="det c${cols}">${cells.join("")}</span>`;
    }
  };

  // ------------------------------------------------------------------------
  // PASSOS AUTOMÁTICOS (resolução detalhada com os números reais)
  // ------------------------------------------------------------------------
  const STEPS = {
    dot(u, v, nu = "u", nv = "v") {
      const terms = u.map((x, i) => `${H.p(x)}·${H.p(v[i])}`).join(" + ");
      const prods = u.map((x, i) => x * v[i]);
      const r = M.dot(u, v);
      return [
        `${H.v(nu)} · ${H.v(nv)} = x₁x₂ + y₁y₂${u.length === 3 ? " + z₁z₂" : ""} (multiplica coordenada com coordenada e soma)`,
        `= ${terms}`,
        `= ${prods.map(H.p).join(" + ")} = <b>${H.n(r)}</b>`
      ];
    },
    cross(u, v, nu = "u", nv = "v") {
      const c = M.cross(u, v);
      return [
        `Monte o determinante com <b>i, j, k</b> na 1ª linha, ${H.v(nu)} na 2ª e ${H.v(nv)} na 3ª:<br>${H.v(nu)} × ${H.v(nv)} = ${H.det([["<b>i</b>", "<b>j</b>", "<b>k</b>"], u, v])}`,
        `Expanda pela 1ª linha (atenção ao <b>sinal de menos no j</b>):<br>
         = <b>i</b>·${H.det([[u[1], u[2]], [v[1], v[2]]])} − <b>j</b>·${H.det([[u[0], u[2]], [v[0], v[2]]])} + <b>k</b>·${H.det([[u[0], u[1]], [v[0], v[1]]])}`,
        `= <b>i</b>[${H.p(u[1])}·${H.p(v[2])} − ${H.p(u[2])}·${H.p(v[1])}] − <b>j</b>[${H.p(u[0])}·${H.p(v[2])} − ${H.p(u[2])}·${H.p(v[0])}] + <b>k</b>[${H.p(u[0])}·${H.p(v[1])} − ${H.p(u[1])}·${H.p(v[0])}]`,
        `= ${H.n(c[0])}<b>i</b> ${c[1] <= 0 ? "−" : "+"} ${H.n(Math.abs(c[1]))}<b>j</b> ${c[2] < 0 ? "−" : "+"} ${H.n(Math.abs(c[2]))}<b>k</b> = <b>${H.tuple(c)}</b>`
      ];
    },
    norm(a, label) {
      const n2 = M.norm2(a);
      return [
        `|${label}| = √(${a.map(x => `${H.p(x)}²`).join(" + ")}) = √(${a.map(x => x * x).join(" + ")}) = √${n2}`,
        `Simplificando a raiz: √${n2} = <b>${H.sqrt(n2)}</b>${Number.isInteger(Math.sqrt(n2)) ? "" : ` ≈ ${H.n(Math.sqrt(n2))}`}`
      ];
    },
    mixed(u, v, w, nu = "u", nv = "v", nw = "w") {
      const r = M.mixed(u, v, w);
      const a = u[0] * (v[1] * w[2] - v[2] * w[1]);
      const b = u[1] * (v[0] * w[2] - v[2] * w[0]);
      const c = u[2] * (v[0] * w[1] - v[1] * w[0]);
      return [
        `O produto misto é o determinante 3×3 com os três vetores nas linhas:<br>(${H.v(nu)}, ${H.v(nv)}, ${H.v(nw)}) = ${H.det([u, v, w])}`,
        `Expanda pela 1ª linha:<br>= ${H.p(u[0])}·${H.det([[v[1], v[2]], [w[1], w[2]]])} − ${H.p(u[1])}·${H.det([[v[0], v[2]], [w[0], w[2]]])} + ${H.p(u[2])}·${H.det([[v[0], v[1]], [w[0], w[1]]])}`,
        `= ${H.p(u[0])}·(${H.n(v[1] * w[2] - v[2] * w[1])}) − ${H.p(u[1])}·(${H.n(v[0] * w[2] - v[2] * w[0])}) + ${H.p(u[2])}·(${H.n(v[0] * w[1] - v[1] * w[0])})`,
        `= ${H.n(a)} ${-b < 0 ? "−" : "+"} ${H.n(Math.abs(b))} ${c < 0 ? "−" : "+"} ${H.n(Math.abs(c))} = <b>${H.n(r)}</b>`
      ];
    }
  };

  // ------------------------------------------------------------------------
  // CORREÇÃO DE RESPOSTAS DIGITADAS (aceita 3√6, sqrt(54), 1/2, 7.35, vetores)
  // ------------------------------------------------------------------------
  function stripTrailingUnit(s) {
    return s.replace(/(?<=\d|\)|°)(?:u\.?[avc]\.?|rad\/s|kvar|mvar|var|kva|mva|va|kw|mw|ms|mv|kv|ma|ka|kohms?|ohms?|k[ωΩ]|[uµμnp]f|mf|mh|hz|[ωΩvwasfh]|graus|°)+$/i, "");
  }

  function parseScalar(raw) {
    if (raw === undefined || raw === null) return NaN;
    let s = String(raw).trim().toLowerCase()
      .replace(/−/g, "-").replace(/×/g, "*").replace(/·/g, "*").replace(/\s+/g, "")
      .replace(/raiz/g, "√").replace(/sqrt/g, "√");
    s = stripTrailingUnit(s).replace(/graus|°|u\.?[avc]\.?$/g, "");
    if (!s) return NaN;
    s = s.replace(/,/g, ".");
    // √(expr) -> Math.sqrt(expr) e √num -> Math.sqrt(num), sem engolir ')' externo!
    s = s.replace(/√\(([^()]+)\)/g, "(Math.sqrt($1))");
    s = s.replace(/√(\d+(?:\.\d+)?)/g, "(Math.sqrt($1))");
    s = s.replace(/(\d|\))\(/g, "$1*(").replace(/\)(\d)/g, ")*$1");
    if (!/^[0-9+\-*/().Mathsqrt]*$/.test(s)) return NaN;
    try {
      const val = Function(`"use strict"; return (${s});`)();
      return typeof val === "number" && isFinite(val) ? val : NaN;
    } catch (e) {
      return NaN;
    }
  }

  function parsePhasor(raw) {
    if (raw === undefined || raw === null) return null;
    let s = String(raw).trim()
      .replace(/−/g, "-").replace(/,/g, ".").replace(/\s+/g, "")
      .replace(/\/_/g, "∠");
    if (!s) return null;
    // Remove unidade elétrica apenas do final (ex.: V, mA, kVA, Ω, S, mS)
    s = stripTrailingUnit(s.replace(/graus|°$/i, ""));
    if (!s) return null;
    // Remove parênteses externos opcionais ex.: (3+j4)
    if (s.startsWith("(") && s.endsWith(")")) s = s.slice(1, -1);

    // 1) Forma polar: mag ∠ ang | mag < ang | mag @ ang | mag | ang
    const polarMatch = s.match(/^(.+?)[∠<@|](.+)$/);
    if (polarMatch) {
      const mag = parseScalar(polarMatch[1]);
      const deg = parseScalar(polarMatch[2]);
      if (isNaN(mag) || isNaN(deg)) return null;
      return mag < 0 ? { mag: -mag, deg: deg + 180 } : { mag, deg };
    }

    // 2) Forma retangular: a + jb, a - bj, jX, -jX, ou real puro
    if (/[ji]/i.test(s)) {
      let rest = s;
      let im = 0, foundIm = false;
      // j antes do número (ex.: +j4, -j12.5, j) ou número antes de j/i (ex.: +4j, -12i)
      rest = rest.replace(/([+-]?)(?:([ji])(\d+(?:\.\d+)?|\.\d+)?|(\d+(?:\.\d+)?|\.\d+)([ji]))/gi, (_, sign, jiBefore, numAfter, numBefore, jiAfter) => {
        foundIm = true;
        const sgn = sign === "-" ? -1 : 1;
        const num = numAfter ?? numBefore;
        im += sgn * (num ? parseFloat(num) : 1);
        return "";
      });
      if (!foundIm) return null;
      const re = rest ? parseScalar(rest) : 0;
      if (isNaN(re) || isNaN(im)) return null;
      return { mag: Math.hypot(re, im), deg: (Math.atan2(im, re) * 180) / Math.PI };
    }

    // 3) Real puro (ângulo 0° ou 180°)
    const realVal = parseScalar(s);
    if (isNaN(realVal)) return null;
    return realVal < 0 ? { mag: -realVal, deg: 180 } : { mag: realVal, deg: 0 };
  }

  function parseVector(raw) {
    let s = String(raw).trim().replace(/[()[\]{}<>]/g, "").replace(/−/g, "-");
    if (!s) return null;
    let parts;
    if (s.includes(";")) parts = s.split(";");
    else parts = s.split(",");
    // tenta também separar "5i + j + k"
    if (/[ijk]/i.test(s) && !s.includes(";")) {
      const comp = { i: 0, j: 0, k: 0 };
      const re = /([+-]?[^ijk+-]*)([ijk])/gi;
      let m, ok = false;
      const clean = s.replace(/\s+/g, "");
      while ((m = re.exec(clean))) {
        ok = true;
        const coef = m[1] === "" || m[1] === "+" ? 1 : m[1] === "-" ? -1 : parseScalar(m[1]);
        comp[m[2].toLowerCase()] += coef;
      }
      if (ok) return [comp.i, comp.j, comp.k];
    }
    const nums = parts.map(parseScalar);
    return nums.some(isNaN) ? null : nums;
  }

  // answer: { type: "scalar"|"vector"|"phasor"|"choice"|"text", values: [...], anySign, tol }
  function checkAnswer(answer, raw) {
    const tol = answer.tol ?? 0.011;
    if (answer.type === "scalar") {
      const x = parseScalar(raw);
      if (isNaN(x)) return { ok: false, parsed: false };
      return { ok: answer.values.some(v => Math.abs(v - x) <= tol * Math.max(1, Math.abs(v))), parsed: true };
    }
    if (answer.type === "phasor") {
      const p = parsePhasor(raw);
      if (!p) return { ok: false, parsed: false };
      const targets = answer.values || [{ mag: answer.mag, deg: answer.deg }];
      const magTol = answer.magTol ?? 0.025;
      const degTol = answer.degTol ?? 0.75;
      const ok = targets.some(t => {
        const magOk = Math.abs(p.mag - t.mag) <= magTol * Math.max(1, Math.abs(t.mag));
        if (Math.abs(t.mag) < 1e-9) return magOk;
        const diffDeg = Math.abs(((((p.deg - t.deg + 180) % 360) + 360) % 360) - 180);
        return magOk && diffDeg <= degTol;
      });
      return { ok, parsed: true };
    }
    if (answer.type === "vector") {
      const rawVec = parseVector(raw);
      if (!rawVec) return { ok: false, parsed: false };
      const ok = answer.values.some(target => {
        const vec = (target.length === 2 && rawVec.length === 3 && Math.abs(rawVec[2]) < 1e-9)
          ? [rawVec[0], rawVec[1]]
          : rawVec;
        if (target.length !== vec.length) return false;
        const same = target.every((t, i) => Math.abs(t - vec[i]) <= tol * Math.max(1, Math.abs(t)));
        const neg = answer.anySign && target.every((t, i) => Math.abs(-t - vec[i]) <= tol * Math.max(1, Math.abs(t)));
        const multiple = answer.anyMultiple && isParallel(target, vec);
        return same || neg || multiple;
      });
      return { ok, parsed: true };
    }
    if (answer.type === "text") {
      const norm = s => String(s).trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return { ok: answer.values.some(v => norm(v) === norm(raw)), parsed: true };
    }
    if (answer.type === "choice") {
      if (raw === "" || raw === null || raw === undefined) return { ok: false, parsed: false };
      return { ok: Number(raw) === Number(answer.correct), parsed: true };
    }
    return { ok: false, parsed: false };
  }

  function isParallel(a, b) {
    if (b.every(x => Math.abs(x) < 1e-9)) return false;
    const c = a.length === 3 ? M.cross(a, b) : [0, 0, a[0] * b[1] - a[1] * b[0]];
    return c.every(x => Math.abs(x) < 1e-6);
  }

  // ------------------------------------------------------------------------
  // ESTADO / GAMIFICAÇÃO
  // ------------------------------------------------------------------------
  const RANKS = [
    { min: 0, title: "Calouro" },
    { min: 100, title: "Estudante Focado" },
    { min: 250, title: "Resolvedor" },
    { min: 450, title: "Monitor da Turma" },
    { min: 700, title: "Mestre da Prova" },
    { min: 1000, title: "Lenda do Semestre" }
  ];

  let subject = null;
  let state = null;
  let view = "home";
  const globalPrefs = JSON.parse(localStorage.getItem("sq_prefs") || '{"theme":"dark"}');

  function storageKey() { return "sq_state_" + subject.id; }
  function load() {
    try { state = JSON.parse(localStorage.getItem(storageKey())) || null; } catch (e) { state = null; }
    state = Object.assign({ xp: 0, streak: 0, bestStreak: 0, done: {}, flashKnown: {}, trainCount: 0, simBest: null }, state || {});
  }
  function save() { localStorage.setItem(storageKey(), JSON.stringify(state)); }
  function savePrefs() { localStorage.setItem("sq_prefs", JSON.stringify(globalPrefs)); }

  function toast(msg) {
    const box = document.getElementById("toasts");
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = msg;
    box.appendChild(el);
    setTimeout(() => { el.style.opacity = "0"; el.style.transition = "opacity .3s"; setTimeout(() => el.remove(), 300); }, 2600);
  }

  function rankOf(xp) {
    let r = RANKS[0], next = null;
    RANKS.forEach((x, i) => { if (xp >= x.min) { r = x; next = RANKS[i + 1] || null; } });
    return { r, next };
  }

  function addXP(amount, label) {
    const before = rankOf(state.xp).r.title;
    state.xp += amount;
    const after = rankOf(state.xp).r.title;
    toast(`⚡ +${amount} XP — ${label}`);
    if (before !== after) toast(`🛡️ Nova patente: <b>${after}</b>!`);
    save();
    renderTopbar();
  }

  function awardOnce(id, amount, label) {
    if (state.done[id]) return false;
    state.done[id] = true;
    addXP(amount, label);
    return true;
  }

  function streak(ok) {
    if (ok) {
      state.streak++;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      if (state.streak > 0 && state.streak % 5 === 0) toast(`🔥 Combo de ${state.streak} acertos seguidos!`);
    } else state.streak = 0;
    save();
    renderTopbar();
  }

  // ------------------------------------------------------------------------
  // RENDERIZAÇÃO
  // ------------------------------------------------------------------------
  const TABS = [
    { id: "home", label: "🗺️ Plano de Estudo" },
    { id: "formulas", label: "📐 Formulário" },
    { id: "flash", label: "🃏 Flashcards" },
    { id: "exam", label: "📝 Prova Antiga" },
    { id: "hpprime", label: "🧮 HP Prime" },
    { id: "train", label: "♾️ Treino Infinito" },
    { id: "sim", label: "🎯 Prova Nova" },
    { id: "lab", label: "🔬 Laboratório" },
    { id: "creator", label: "➕ Nova Matéria" }
  ];

  function renderTopbar() {
    const { r, next } = rankOf(state.xp);
    document.getElementById("rankName").textContent = r.title;
    document.getElementById("xpText").textContent = `${state.xp} XP`;
    document.getElementById("streakText").textContent = state.streak;
    const pct = next ? Math.round(((state.xp - r.min) / (next.min - r.min)) * 100) : 100;
    document.getElementById("xpFill").style.width = pct + "%";
    document.getElementById("subjectTitle").textContent = subject.title;
    document.getElementById("subjectSub").textContent = subject.subtitle;
    document.getElementById("subjectIcon").textContent = subject.icon;
    document.documentElement.setAttribute("data-theme", globalPrefs.theme);
    document.getElementById("themeBtn").textContent = globalPrefs.theme === "dark" ? "☀️" : "🌙";
  }

  function renderTabs() {
    const tabs = document.getElementById("tabs");
    const available = TABS.filter(t => {
      if (t.id === "hpprime" && !subject.hpPrimeGuide) return false;
      if (t.id === "lab" && !subject.lab) return false;
      if ((t.id === "train" || t.id === "sim") && !(subject.generators && subject.generators.length)) return false;
      return true;
    });
    tabs.innerHTML = available.map(t => `<button class="tab ${view === t.id ? "active" : ""}" data-v="${t.id}">${t.label}</button>`).join("");
    tabs.querySelectorAll(".tab").forEach(b => b.addEventListener("click", () => go(b.dataset.v)));
  }

  function go(v) {
    view = v;
    renderTabs();
    const stage = document.getElementById("stage");
    stage.innerHTML = "";
    ({ home: viewHome, formulas: viewFormulas, flash: viewFlash, exam: viewExam, hpprime: viewHpPrime, train: viewTrain, sim: viewSim, lab: viewLab, creator: viewCreator })[v](stage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function examProgress() {
    const items = subject.exam.questions.flatMap(q => q.items.map(it => `exam_${q.id}_${it.id}`));
    const done = items.filter(id => state.done[id]).length;
    return { done, total: items.length, pct: items.length ? Math.round((done / items.length) * 100) : 0 };
  }

  // ---------- HOME ----------
  function viewHome(stage) {
    const prog = examProgress();
    const flashTotal = subject.flashcards.length;
    const flashKnown = Object.keys(state.flashKnown).filter(k => state.flashKnown[k]).length;
    const switcherHtml = subjects.length > 1 ? `
      <div class="card" style="padding:14px 18px; margin-bottom:16px">
        <div class="spread">
          <span class="muted" style="font-size:.85rem"><b>📚 Módulos disponíveis:</b> clique para alternar de prova/conteúdo</span>
          <div class="row">
            ${subjects.map(s => `
              <button class="btn small ${s.id === subject.id ? "primary" : ""}" data-sub="${s.id}">
                ${s.icon} ${s.title}
              </button>
            `).join("")}
          </div>
        </div>
      </div>` : "";
    stage.innerHTML = switcherHtml + `
      <section class="hero">
        <div>
          <span class="chip amber">${subject.exam.badge || "Revisão para a prova"}</span>
          <h2 style="margin-top:8px">${subject.heroTitle}</h2>
          <p>${subject.description}</p>
        </div>
        <div class="row" style="flex-direction:column; align-items:stretch; min-width:230px">
          <button class="btn primary" data-go="exam">📝 Refazer a Prova Antiga</button>
          ${subject.hpPrimeGuide ? `<button class="btn" data-go="hpprime">🧮 Guia &amp; Resoluções na HP Prime</button>` : ""}
          <button class="btn" data-go="train">♾️ Treinar com questões novas</button>
          <button class="btn" data-go="sim">🎯 Fazer uma Prova Nova</button>
        </div>
      </section>

      <div class="grid" style="margin-bottom:18px">
        <div class="card">
          <h3>📝 Prova antiga</h3>
          <div class="spread"><span class="muted">${prog.done}/${prog.total} itens resolvidos</span><b>${prog.pct}%</b></div>
          <div class="progress" style="margin-top:6px"><div style="width:${prog.pct}%"></div></div>
        </div>
        <div class="card">
          <h3>🃏 Fórmulas memorizadas</h3>
          <div class="spread"><span class="muted">${flashKnown}/${flashTotal} flashcards</span><b>${flashTotal ? Math.round(flashKnown / flashTotal * 100) : 0}%</b></div>
          <div class="progress" style="margin-top:6px"><div style="width:${flashTotal ? flashKnown / flashTotal * 100 : 0}%"></div></div>
        </div>
        <div class="card">
          <h3>♾️ Treino & Prova Nova</h3>
          <div class="muted">${state.trainCount} questões de treino acertadas</div>
          <div class="muted">Melhor nota na Prova Nova: <b>${state.simBest === null ? "—" : state.simBest + "%"}</b></div>
          <div class="muted">Maior combo: <b>${state.bestStreak}</b> 🔥</div>
        </div>
      </div>

      ${subject.exam.rules ? `<div class="callout warn"><b>⚠️ Regras da prova:</b> ${subject.exam.rules}</div>` : ""}

      <div class="card">
        <h3>🧭 O que cai e onde focar (ordem sugerida de estudo)</h3>
        <table class="plan">
          <thead><tr><th>#</th><th>Assunto</th><th>Questões da prova antiga</th><th>Peso</th></tr></thead>
          <tbody>
            ${subject.topics.map((t, i) => `
              <tr>
                <td>${i + 1}</td>
                <td><b>${t.icon} ${t.title}</b><br><span class="muted">${t.summary}</span></td>
                <td>${t.questions || "—"}</td>
                <td><span class="chip ${t.weight === "alto" ? "rose" : t.weight === "médio" ? "amber" : ""}">${t.weight || ""}</span></td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>

      ${subject.studyPlan ? `
      <div class="card">
        <h3>⏱️ Roteiro para hoje</h3>
        <ol style="margin:0; padding-left:20px; display:grid; gap:6px">${subject.studyPlan.map(s => `<li>${s}</li>`).join("")}</ol>
      </div>` : ""}
    `;
    stage.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => go(b.dataset.go)));
    stage.querySelectorAll("[data-sub]").forEach(b => b.addEventListener("click", () => {
      location.search = "?materia=" + b.dataset.sub;
    }));
  }

  // ---------- FORMULÁRIO ----------
  function viewFormulas(stage) {
    stage.innerHTML = `
      <div class="callout"><b>📐 Formulário completo.</b> ${subject.formulaNote || "Tudo que você precisa saber de cabeça, organizado por assunto."}</div>
      ${subject.topics.map(t => `
        <div class="card">
          <div class="spread"><h3>${t.icon} ${t.title}</h3>${t.questions ? `<span class="chip">Cai em: ${t.questions}</span>` : ""}</div>
          ${t.intuition ? `<p class="muted" style="margin:4px 0 10px">💡 ${t.intuition}</p>` : ""}
          <div class="grid">
            ${(t.formulas || []).map(f => `
              <div>
                <b>${f.name}</b>
                <div class="formula-box">${f.html}</div>
                ${f.note ? `<div class="muted" style="font-size:.85rem">${f.note}</div>` : ""}
              </div>`).join("")}
          </div>
          ${t.pitfalls ? `<div class="callout warn" style="margin:12px 0 0"><b>Pegadinhas:</b><ul style="margin:6px 0 0; padding-left:18px">${t.pitfalls.map(p => `<li>${p}</li>`).join("")}</ul></div>` : ""}
        </div>`).join("")}
    `;
  }

  // ---------- FLASHCARDS ----------
  function viewFlash(stage) {
    const cards = subject.flashcards;
    let queue = cards.map((c, i) => i).filter(i => !state.flashKnown[i]);
    if (!queue.length) queue = cards.map((c, i) => i);
    let pos = 0;

    const draw = () => {
      const idx = queue[pos % queue.length];
      const c = cards[idx];
      const known = Object.keys(state.flashKnown).filter(k => state.flashKnown[k]).length;
      stage.innerHTML = `
        <div class="spread" style="margin-bottom:14px">
          <div><h3 style="margin:0">🃏 Flashcards de fórmulas</h3><span class="muted">Clique no cartão para virar. Responda de cabeça antes!</span></div>
          <span class="chip green">${known}/${cards.length} dominadas</span>
        </div>
        <div class="flash-wrap">
          <div class="flash" id="flash">
            <div class="flash-face"><span class="chip">${c.topic || "Fórmula"}</span><h3>${c.front}</h3><span class="muted">👆 toque para ver a resposta</span></div>
            <div class="flash-face back"><div style="font-size:1.15rem">${c.back}</div></div>
          </div>
          <div class="row" style="justify-content:center; margin-top:18px">
            <button class="btn" id="fNo">😅 Ainda não sei</button>
            <button class="btn success" id="fYes">✅ Já sei de cabeça</button>
          </div>
          <p class="muted" style="text-align:center; font-size:.82rem">Cartões que você não sabe voltam para a fila até você acertar.</p>
        </div>
      `;
      const flash = stage.querySelector("#flash");
      flash.addEventListener("click", () => flash.classList.toggle("flipped"));
      stage.querySelector("#fYes").addEventListener("click", () => {
        if (!state.flashKnown[idx]) { state.flashKnown[idx] = true; addXP(5, "Fórmula memorizada"); }
        queue.splice(pos % queue.length, 1);
        if (!queue.length) {
          save();
          toast("🏆 Você dominou todas as fórmulas!");
          queue = cards.map((c, i) => i);
        }
        save();
        draw();
      });
      stage.querySelector("#fNo").addEventListener("click", () => {
        state.flashKnown[idx] = false;
        save();
        pos++;
        draw();
      });
    };
    draw();
  }

  // ---------- COMPONENTE HP PRIME ----------
  function escAttr(s) {
    return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function fmtHpKey(k) {
    const low = k.toLowerCase();
    const cls = low.includes("shift") ? "shift"
      : low.includes("alpha") ? "alpha"
      : low.includes("enter") ? "enter"
      : /apps|toolbox|home|linear/.test(low) ? "app" : "";
    return `<kbd class="hp-kbd ${cls}">${k}</kbd>`;
  }

  function renderHpPrimeBox(hp) {
    if (!hp) return "";
    return `
      <div class="hp-panel">
        <div class="hp-head">
          <b>🧮 Resolução na HP Prime</b>
          <span class="chip">${hp.mode || "Modo Home (Graus • Complexo a+b*i)"}</span>
        </div>
        ${(hp.steps || []).map((st, idx) => `
          <div class="hp-step">
            <div><b class="n" style="color:var(--cyan)">Etapa ${idx + 1}:</b> ${st.label}</div>
            ${st.keys && st.keys.length ? `<div class="hp-keys"><span class="muted" style="font-size:.78rem">Teclas:</span> ${st.keys.map(fmtHpKey).join("")}</div>` : ""}
            ${st.input || st.output ? `
              <div class="hp-screen">
                ${st.input ? `<div class="hp-in"><span>${st.input}</span><button type="button" class="btn small hp-copy" data-copy="${escAttr(st.input)}">📋 Copiar</button></div>` : ""}
                ${st.output ? `<div class="hp-out">${st.output}</div>` : ""}
              </div>` : ""}
            ${st.note ? `<div class="muted" style="font-size:.83rem">💡 ${st.note}</div>` : ""}
          </div>
        `).join("")}
        ${hp.tip ? `<div class="muted" style="font-size:.84rem"><b>Dica HP Prime:</b> ${hp.tip}</div>` : ""}
      </div>
    `;
  }

  function bindHpCopy(root) {
    root.querySelectorAll(".hp-copy").forEach(btn => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", () => {
        const txt = btn.dataset.copy || "";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(() => toast("📋 Expressão copiada para a HP Prime!")).catch(() => toast("📋 " + txt));
        } else {
          toast("📋 " + txt);
        }
      });
    });
  }

  // ---------- COMPONENTE DE QUESTÃO (prova antiga, treino, simulado) ----------
  function questionItem(container, item, opts) {
    // item: { label, promptHtml, answer, answerHint, hints[], steps[], finalHtml, note, hpPrime }
    const id = opts.id;
    const solved = opts.solvedFlag;
    const hpBtn = item.hpPrime ? `<button class="btn" data-a="hpprime">🧮 Na HP Prime</button>` : "";
    const wrap = document.createElement("div");
    wrap.className = "card" + (solved ? " solved" : "");
    wrap.innerHTML = `
      <div class="spread">
        <div><b>${item.label || ""}</b> ${item.promptHtml}</div>
        ${opts.xp ? `<span class="chip ${solved ? "green" : "amber"}">${solved ? "✓ resolvido" : "+" + opts.xp + " XP"}</span>` : ""}
      </div>
      ${item.note ? `<div class="callout warn" style="margin:10px 0 0">${item.note}</div>` : ""}
      ${item.answer && item.answer.type === "choice" ? `
        <div class="grid" style="margin-top:12px; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:8px">
          ${item.answer.options.map((op, oi) => `<button class="btn" style="text-align:left" data-choice="${oi}">${op}</button>`).join("")}
        </div>
        <div class="row" style="margin-top:10px">
          ${item.hints && item.hints.length ? `<button class="btn small" data-a="hint">💡 Dica</button>` : ""}
          <button class="btn small" data-a="step">👣 Próximo passo</button>
          <button class="btn small" data-a="all">📖 Resolução completa</button>
          ${item.hpPrime ? `<button class="btn small" data-a="hpprime">🧮 Na HP Prime</button>` : ""}
        </div>` : item.answer ? `
        <div class="row" style="margin-top:12px">
          <input class="input" placeholder="${item.answerHint || "Sua resposta"}" />
          ${item.answer.type === "phasor" ? `<button type="button" class="btn small" data-insert-angle title="Inserir símbolo de ângulo (∠)">∠</button>` : ""}
          <button class="btn primary" data-a="check">Conferir</button>
          ${item.hints && item.hints.length ? `<button class="btn" data-a="hint">💡 Dica</button>` : ""}
          <button class="btn" data-a="step">👣 Próximo passo</button>
          <button class="btn" data-a="all">📖 Resolução completa</button>
          ${hpBtn}
        </div>` : `
        <div class="row" style="margin-top:12px">
          <button class="btn" data-a="step">👣 Próximo passo</button>
          <button class="btn" data-a="all">📖 Resolução completa</button>
          ${hpBtn}
          ${opts.xp ? `<button class="btn success" data-a="selfok">✅ Fiz no papel e acertei</button>` : ""}
        </div>`}
      <div class="fb"></div>
      <div class="steps"></div>
      <div class="hp-slot" style="display:none"></div>
    `;
    container.appendChild(wrap);

    const input = wrap.querySelector("input");
    const fb = wrap.querySelector(".fb");
    const stepsBox = wrap.querySelector(".steps");
    const hpSlot = wrap.querySelector(".hp-slot");
    let shown = 0, hintIdx = 0, usedHelp = false;
    const allSteps = [...(item.steps || []), ...(item.finalHtml ? [`<div class="final-inner">✅ <b>Resposta:</b> ${item.finalHtml}</div>`] : [])];

    const showStep = () => {
      if (shown >= allSteps.length) return;
      usedHelp = true;
      const el = document.createElement("div");
      const isFinal = item.finalHtml && shown === allSteps.length - 1;
      el.className = "step" + (isFinal ? " final" : "");
      el.innerHTML = isFinal ? allSteps[shown] : `<b class="n">Passo ${shown + 1}.</b> ${allSteps[shown]}`;
      stepsBox.appendChild(el);
      shown++;
    };

    const markSolved = (label) => {
      wrap.classList.add("solved");
      const chip = wrap.querySelector(".chip");
      if (chip) { chip.className = "chip green"; chip.textContent = "✓ resolvido"; }
      if (opts.onSolved) opts.onSolved(usedHelp, label);
    };

    wrap.querySelectorAll("[data-insert-angle]").forEach(aBtn => aBtn.addEventListener("click", () => {
      if (!input) return;
      const pos = input.selectionStart ?? input.value.length;
      const end = input.selectionEnd ?? pos;
      input.value = input.value.slice(0, pos) + "∠" + input.value.slice(end);
      input.focus();
      input.setSelectionRange(pos + 1, pos + 1);
    }));

    wrap.querySelectorAll("[data-choice]").forEach(cBtn => cBtn.addEventListener("click", () => {
      const res = checkAnswer(item.answer, cBtn.dataset.choice);
      streak(res.ok);
      wrap.querySelectorAll("[data-choice]").forEach(b => b.classList.remove("primary", "success"));
      if (res.ok) {
        cBtn.classList.add("success");
        fb.innerHTML = `<div class="feedback ok">🎉 Correto!${usedHelp ? " (com ajuda)" : " Sem ajuda!"}</div>`;
        markSolved();
      } else {
        fb.innerHTML = `<div class="feedback err">❌ Não é essa opção. Veja uma dica ou o próximo passo!</div>`;
      }
    }));

    wrap.querySelectorAll("[data-a]").forEach(btn => btn.addEventListener("click", () => {
      const a = btn.dataset.a;
      if (a === "step") showStep();
      if (a === "all") { while (shown < allSteps.length) showStep(); }
      if (a === "hpprime" && item.hpPrime) {
        if (hpSlot.style.display === "none") {
          if (!hpSlot.innerHTML) {
            hpSlot.innerHTML = renderHpPrimeBox(item.hpPrime);
            bindHpCopy(hpSlot);
          }
          hpSlot.style.display = "";
          btn.classList.add("primary");
        } else {
          hpSlot.style.display = "none";
          btn.classList.remove("primary");
        }
      }
      if (a === "hint") {
        usedHelp = true;
        fb.innerHTML = `<div class="feedback info">💡 ${item.hints[Math.min(hintIdx, item.hints.length - 1)]}</div>`;
        hintIdx++;
      }
      if (a === "selfok") markSolved();
      if (a === "check") {
        const res = checkAnswer(item.answer, input.value);
        if (!res.parsed) {
          fb.innerHTML = `<div class="feedback err">Não entendi o formato. ${item.answerHint ? "Ex.: " + item.answerHint : ""}</div>`;
          input.className = "input err";
          return;
        }
        streak(res.ok);
        if (res.ok) {
          input.className = "input ok";
          fb.innerHTML = `<div class="feedback ok">🎉 Correto!${usedHelp ? " (com ajuda — tente a próxima sozinho!)" : " Mandou bem, sem ajuda!"}</div>`;
          markSolved();
          if (opts.revealOnCorrect) { while (shown < allSteps.length) showStep(); }
        } else {
          input.className = "input err";
          fb.innerHTML = `<div class="feedback err">❌ Ainda não. Confira as contas ou peça o próximo passo.</div>`;
        }
      }
    }));
    if (opts.preSolved) { while (shown < allSteps.length) showStep(); }
    return wrap;
  }

  // ---------- PROVA ANTIGA ----------
  function viewExam(stage) {
    const ex = subject.exam;
    stage.innerHTML = `
      <div class="hero" style="padding:18px 22px">
        <div>
          <h2 style="font-size:1.3rem">📝 ${ex.title}</h2>
          <p>${ex.subtitle || ""}</p>
        </div>
        <span class="chip green">${examProgress().done}/${examProgress().total} itens</span>
      </div>
      <div class="callout"><b>Como estudar aqui:</b> resolva no papel primeiro (sem calculadora científica, como na prova!), digite o resultado e confira. Travou? Peça <b>um passo de cada vez</b> em vez de abrir a resolução inteira.</div>
      <div id="qs"></div>
    `;
    const qs = stage.querySelector("#qs");
    ex.questions.forEach(q => {
      const head = document.createElement("div");
      head.style.margin = "26px 0 10px";
      head.innerHTML = `
        <div class="spread">
          <h3 style="margin:0">Questão ${q.number} <span class="chip amber">${q.points}</span> ${q.topic ? `<span class="chip">${q.topic}</span>` : ""}</h3>
        </div>
        <div style="margin-top:8px">${q.statementHtml}</div>
      `;
      qs.appendChild(head);
      q.items.forEach(it => {
        const id = `exam_${q.id}_${it.id}`;
        questionItem(qs, it, {
          id,
          xp: it.xp || 20,
          solvedFlag: !!state.done[id],
          onSolved: (usedHelp) => {
            const xp = usedHelp ? Math.ceil((it.xp || 20) / 2) : (it.xp || 20);
            awardOnce(id, xp, `Questão ${q.number}${it.label ? " " + it.label : ""}`);
          }
        });
      });
    });
  }

  // ---------- GUIA DEDICADO HP PRIME ----------
  function viewHpPrime(stage) {
    const g = subject.hpPrimeGuide;
    if (!g) return;
    const filters = g.filters || [{ id: "all", label: "Todas as Questões" }];
    let activeFilter = filters[0].id;

    const renderList = () => {
      const f = filters.find(x => x.id === activeFilter) || filters[0];
      const qs = (subject.exam?.questions || []).filter(q => !f.qIds || f.qIds.includes(q.id));
      const box = stage.querySelector("#hpQuestionsList");
      box.innerHTML = qs.map(q => `
        <div class="card">
          <div class="spread" style="margin-bottom:8px">
            <h3 style="margin:0">Questão ${q.number} <span class="chip amber">${q.points}</span> ${q.topic ? `<span class="chip">${q.topic}</span>` : ""}</h3>
          </div>
          <div class="muted" style="font-size:.9rem; margin-bottom:10px">${q.statementHtml}</div>
          ${q.items.map(it => `
            <div style="margin-top:14px; padding-top:12px; border-top:1px solid var(--border)">
              <div><b>${it.label || ""}</b> ${it.promptHtml}</div>
              ${it.hpPrime ? renderHpPrimeBox(it.hpPrime) : `<div class="muted" style="margin-top:6px">Resolução manual disponível na aba Prova Antiga.</div>`}
            </div>
          `).join("")}
        </div>
      `).join("");
      bindHpCopy(box);
    };

    stage.innerHTML = `
      <div class="hero" style="padding:20px 24px">
        <div>
          <span class="chip amber">Calculadora Gráfica CAS</span>
          <h2 style="margin-top:8px">🧮 ${g.title || "HP Prime — Resolução Completa de Cada Questão"}</h2>
          <p>${g.subtitle || ""}</p>
        </div>
        <button class="btn primary" id="hpBackExam">📝 Ir para Prova &amp; Treinar</button>
      </div>

      ${g.setup ? `
      <div class="card">
        <h3>⚙️ 1. Configuração Obrigatória antes da Prova (<code>Shift</code> + <code>Home</code>)</h3>
        <div class="grid" style="margin-top:10px">
          ${g.setup.map(s => `
            <div class="hp-step">
              <b>${s.title}</b>
              <div class="muted" style="font-size:.88rem">${s.detail}</div>
            </div>
          `).join("")}
        </div>
      </div>` : ""}

      ${g.shortcuts ? `
      <div class="card">
        <h3>⌨️ 2. Teclas Reais da HP Prime para Circuitos Elétricos</h3>
        <table class="plan" style="margin-top:8px">
          <thead><tr><th>O que você quer</th><th>Teclas na HP Prime</th><th>Como usar / Exemplo</th></tr></thead>
          <tbody>
            ${g.shortcuts.map(sc => `
              <tr>
                <td><b>${sc.action}</b></td>
                <td><div class="hp-keys">${sc.keys.map(fmtHpKey).join("")}</div></td>
                <td class="muted">${sc.example}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>` : ""}

      ${g.recipes ? `
      <div class="card">
        <h3>⚡ 3. Receitas Prontas por Tipo de Conta</h3>
        <div class="grid" style="margin-top:10px">
          ${g.recipes.map(r => `
            <div class="hp-step">
              <b>${r.title}</b>
              <div class="muted" style="font-size:.86rem">${r.desc}</div>
              <div class="hp-screen">
                <div class="hp-in"><span>${r.expr}</span><button type="button" class="btn small hp-copy" data-copy="${escAttr(r.expr)}">📋 Copiar</button></div>
                ${r.note ? `<div class="hp-out" style="font-size:.78rem; color:#94a3b8; font-weight:400">${r.note}</div>` : ""}
              </div>
            </div>
          `).join("")}
        </div>
      </div>` : ""}

      <div class="card">
        <div class="spread">
          <div>
            <h3 style="margin:0">📝 4. Passo a Passo na HP Prime — Todas as Questões (Q1–Q12)</h3>
            <span class="muted">Cada questão abaixo mostra exatamente o que digitar no visor da HP Prime, as teclas e o resultado esperado.</span>
          </div>
        </div>
        <div class="row" style="margin-top:12px" id="hpFilters">
          ${filters.map(f => `<button class="btn small ${f.id === activeFilter ? "primary" : ""}" data-hf="${f.id}">${f.label}</button>`).join("")}
        </div>
      </div>

      <div id="hpQuestionsList"></div>
    `;

    stage.querySelector("#hpBackExam").onclick = () => go("exam");
    bindHpCopy(stage);
    stage.querySelectorAll("[data-hf]").forEach(b => b.addEventListener("click", () => {
      activeFilter = b.dataset.hf;
      stage.querySelectorAll("[data-hf]").forEach(x => x.className = "btn small" + (x.dataset.hf === activeFilter ? " primary" : ""));
      renderList();
    }));
    renderList();
  }

  // ---------- TREINO INFINITO ----------
  function viewTrain(stage) {
    const gens = subject.generators || [];
    let current = gens[0]?.id;
    const draw = () => {
      stage.innerHTML = `
        <div class="callout"><b>♾️ Treino infinito:</b> questões do mesmo tipo da prova, com <b>números novos a cada clique</b> e resolução passo a passo gerada na hora. Ótimo para fixar o método.</div>
        <div class="row" style="margin-bottom:14px">
          ${gens.map(g => `<button class="btn small ${g.id === current ? "primary" : ""}" data-g="${g.id}">${g.title}</button>`).join("")}
        </div>
        <div id="trainBox"></div>
        <div class="row"><button class="btn primary" id="newQ">🎲 Gerar outra questão deste tipo</button></div>
      `;
      stage.querySelectorAll("[data-g]").forEach(b => b.addEventListener("click", () => { current = b.dataset.g; draw(); }));
      const gen = gens.find(g => g.id === current);
      const q = gen.make();
      questionItem(stage.querySelector("#trainBox"), q, {
        id: "train",
        xp: 10,
        solvedFlag: false,
        onSolved: (usedHelp) => {
          state.trainCount++;
          addXP(usedHelp ? 5 : 10, gen.title);
        }
      });
      stage.querySelector("#newQ").addEventListener("click", draw);
    };
    draw();
  }

  // ---------- PROVA NOVA (SIMULADO GERADO) ----------
  function viewSim(stage) {
    const blueprint = subject.simulado || [];
    let questions = [];
    let started = false, timerId = null, seconds = 0, finished = false;

    const intro = () => {
      stage.innerHTML = `
        <div class="hero">
          <div>
            <h2>🎯 Prova Nova (gerada na hora)</h2>
            <p>${subject.simuladoNote || "Mesma estrutura da prova antiga, com números diferentes. Responda tudo e só depois corrija — como no dia da prova."}</p>
          </div>
          <button class="btn primary" id="start">▶ Começar agora</button>
        </div>
      `;
      stage.querySelector("#start").addEventListener("click", start);
    };

    const start = () => {
      questions = blueprint.map(b => {
        const gen = subject.generators.find(g => g.id === b.gen);
        return { ...gen.make(), points: b.points, title: gen.title };
      });
      started = true;
      finished = false;
      seconds = 0;
      clearInterval(timerId);
      timerId = setInterval(() => {
        seconds++;
        const t = stage.querySelector(".timer");
        if (t) t.textContent = fmtTime(seconds);
        if (!document.body.contains(stage) || view !== "sim") clearInterval(timerId);
      }, 1000);
      draw();
    };

    const fmtTime = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

    const draw = () => {
      stage.innerHTML = `
        <div class="card spread" style="position:sticky; top:118px; z-index:5">
          <div><b>🎯 Prova Nova</b> <span class="muted">— ${questions.length} questões</span></div>
          <div class="row"><span class="timer">${fmtTime(seconds)}</span><button class="btn primary" id="finish">🏁 Entregar e corrigir</button></div>
        </div>
        <div id="simQs"></div>
      `;
      const box = stage.querySelector("#simQs");
      questions.forEach((q, i) => {
        const el = document.createElement("div");
        el.className = "card";
        const controlHtml = q.answer && q.answer.type === "choice"
          ? `<input type="hidden" class="sim-ans" data-i="${i}" value="" />
             <div class="grid" style="grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:8px">
               ${q.answer.options.map((op, oi) => `<button class="btn sim-choice" style="text-align:left" data-oi="${oi}">${op}</button>`).join("")}
             </div>`
          : `<div class="row" style="gap:6px">
               <input class="input sim-ans" data-i="${i}" placeholder="${q.answerHint || "Sua resposta"}" />
               ${q.answer && q.answer.type === "phasor" ? `<button type="button" class="btn small sim-angle" title="Inserir símbolo de ângulo (∠)">∠</button>` : ""}
             </div>`;
        el.innerHTML = `
          <div class="spread"><b>Questão ${i + 1}</b><span class="chip amber">${q.points} pt</span></div>
          <div style="margin:8px 0">${q.promptHtml}</div>
          ${controlHtml}
          <div class="fb"></div>
          <div class="steps"></div>
        `;
        el.querySelectorAll(".sim-choice").forEach(cb => cb.addEventListener("click", () => {
          if (finished) return;
          el.querySelector(".sim-ans").value = cb.dataset.oi;
          el.querySelectorAll(".sim-choice").forEach(x => x.classList.remove("primary"));
          cb.classList.add("primary");
        }));
        el.querySelectorAll(".sim-angle").forEach(ab => ab.addEventListener("click", () => {
          const inp = el.querySelector(".sim-ans");
          if (!inp || inp.disabled) return;
          const pos = inp.selectionStart ?? inp.value.length;
          const end = inp.selectionEnd ?? pos;
          inp.value = inp.value.slice(0, pos) + "∠" + inp.value.slice(end);
          inp.focus();
          inp.setSelectionRange(pos + 1, pos + 1);
        }));
        box.appendChild(el);
      });
      stage.querySelector("#finish").addEventListener("click", finish);
    };

    const finish = () => {
      if (finished) return;
      finished = true;
      clearInterval(timerId);
      let got = 0, total = 0;
      stage.querySelectorAll("#simQs .card").forEach((card, i) => {
        const q = questions[i];
        total += q.points;
        const input = card.querySelector(".sim-ans");
        const res = checkAnswer(q.answer, input.value);
        input.disabled = true;
        card.querySelectorAll(".sim-choice").forEach(cb => { cb.disabled = true; });
        if (res.ok) { got += q.points; input.className = "input ok"; }
        else input.className = "input err";
        card.querySelector(".fb").innerHTML = res.ok
          ? `<div class="feedback ok">✅ Correto</div>`
          : `<div class="feedback err">❌ ${input.value ? "Incorreto" : "Em branco"} — veja a resolução abaixo</div>`;
        const steps = card.querySelector(".steps");
        steps.innerHTML = [...(q.steps || []).map((s, k) => `<div class="step"><b class="n">Passo ${k + 1}.</b> ${s}</div>`),
          `<div class="step final">✅ <b>Resposta:</b> ${q.finalHtml}</div>`].join("");
        if (res.ok) steps.style.display = "none";
        if (res.ok) {
          const btn = document.createElement("button");
          btn.className = "btn small";
          btn.textContent = "Ver resolução";
          btn.onclick = () => { steps.style.display = ""; btn.remove(); };
          card.querySelector(".fb").appendChild(btn);
        }
        if (q.hpPrime) {
          const hpSlot = document.createElement("div");
          hpSlot.style.display = "none";
          card.appendChild(hpSlot);
          const hpBtn = document.createElement("button");
          hpBtn.className = "btn small";
          hpBtn.textContent = "🧮 Ver na HP Prime";
          hpBtn.onclick = () => {
            if (hpSlot.style.display === "none") {
              if (!hpSlot.innerHTML) {
                hpSlot.innerHTML = renderHpPrimeBox(q.hpPrime);
                bindHpCopy(hpSlot);
              }
              hpSlot.style.display = "";
              hpBtn.classList.add("primary");
            } else {
              hpSlot.style.display = "none";
              hpBtn.classList.remove("primary");
            }
          };
          card.querySelector(".fb").appendChild(hpBtn);
        }
      });
      const pct = Math.round((got / total) * 100);
      if (state.simBest === null || pct > state.simBest) state.simBest = pct;
      addXP(Math.round(pct / 2), `Prova Nova: ${pct}%`);
      const head = stage.querySelector(".card");
      head.innerHTML = `
        <div><b>Resultado: ${Math.round(got * 100) / 100} / ${Math.round(total * 100) / 100} pontos (${pct}%)</b> <span class="muted">em ${fmtTime(seconds)}</span></div>
        <div class="row"><span class="chip ${pct >= 70 ? "green" : pct >= 50 ? "amber" : "rose"}">${pct >= 70 ? "Pronto para a prova! 🚀" : pct >= 50 ? "Quase lá — revise os erros" : "Revise o formulário e treine mais"}</span>
        <button class="btn primary" id="again">🔁 Gerar outra prova</button></div>
      `;
      head.querySelector("#again").addEventListener("click", start);
    };

    intro();
  }

  // ---------- LABORATÓRIO (fornecido pela matéria) ----------
  function viewLab(stage) {
    subject.lab.render(stage, { M, H, STEPS, addXP, awardOnce, toast });
  }

  // ---------- CRIADOR UNIVERSAL DE MATÉRIAS ----------
  function loadCustomSubjects() {
    try {
      const list = JSON.parse(localStorage.getItem("sq_custom_subjects") || "[]");
      list.forEach(cs => {
        if (!subjects.some(s => s.id === cs.id)) subjects.push(cs);
      });
    } catch (e) {}
  }

  function viewCreator(stage) {
    const customList = JSON.parse(localStorage.getItem("sq_custom_subjects") || "[]");
    stage.innerHTML = `
      <div class="hero">
        <div>
          <h2>➕ Criar Estudo para Qualquer Matéria</h2>
          <p>Transforme qualquer prova antiga, lista ou resumo (Cálculo, Física, Circuitos, Álgebra...) em um guia gamificado com flashcards e questões passo a passo — ou exporte em JSON para mandar aos colegas!</p>
        </div>
      </div>

      <div class="card">
        <h3>1. Dados da Matéria / Prova</h3>
        <div class="row" style="margin-bottom:12px">
          <input class="input" id="crIcon" value="⚡" style="min-width:64px; width:74px; text-align:center" title="Emoji" />
          <input class="input" id="crTitle" placeholder="Ex.: Física I — Prova 2 (Dinâmica)" style="flex:1" />
          <input class="input" id="crSub" placeholder="Subtítulo / Tópicos principais" style="flex:1" />
        </div>

        <h3>2. Fórmulas &amp; Resumos (1 por linha: <code>Assunto | Nome da Fórmula | Fórmula</code>)</h3>
        <textarea class="input" id="crFormulas" placeholder="Leis de Newton | 2ª Lei | F_res = m · a&#10;Energia | Energia Cinética | E_c = (m · v²) / 2"></textarea>

        <h3 style="margin-top:14px">3. Flashcards (1 por linha: <code>Pergunta na frente | Resposta no verso</code>)</h3>
        <textarea class="input" id="crFlash" placeholder="Quando o trabalho de uma força é nulo? | Quando a força é perpendicular ao deslocamento (90°) ou não há deslocamento.&#10;Qual a unidade de Potência no SI? | Watt (W = J/s)"></textarea>

        <h3 style="margin-top:14px">4. Questões da Prova Antiga (1 por linha: <code>Enunciado | Resposta numérica ou texto | Passo 1 ; Passo 2 ; Passo 3</code>)</h3>
        <textarea class="input" id="crQuestions" placeholder="Um bloco de 4 kg sofre força resultante de 20 N. Qual sua aceleração (m/s²)? | 5 | Pela 2ª Lei de Newton: F = m·a ; 20 = 4·a ⇒ a = 20/4 = 5 m/s²"></textarea>

        <div class="row" style="margin-top:14px">
          <button class="btn primary" id="crSave">💾 Criar e Abrir Matéria</button>
          <button class="btn" id="crImportBtn">📂 Importar JSON</button>
          <input type="file" id="crFile" accept=".json" style="display:none" />
        </div>
      </div>

      ${customList.length ? `
        <div class="card">
          <h3>📚 Suas Matérias Criadas neste Navegador</h3>
          <div style="display:grid; gap:10px">
            ${customList.map(c => `
              <div class="spread" style="background:var(--elevated); padding:10px 14px; border-radius:8px">
                <b>${c.icon} ${c.title}</b>
                <div class="row">
                  <button class="btn small primary" data-open="${c.id}">Abrir</button>
                  <button class="btn small" data-exp="${c.id}">⬇️ Exportar JSON</button>
                  <button class="btn small" data-del="${c.id}">🗑️ Excluir</button>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      ` : ""}
    `;

    stage.querySelector("#crSave").onclick = () => {
      const title = stage.querySelector("#crTitle").value.trim();
      if (!title) return alert("Digite o nome da matéria!");
      const icon = stage.querySelector("#crIcon").value.trim() || "📘";
      const subtitle = stage.querySelector("#crSub").value.trim() || "Revisão personalizada";
      const id = "custom-" + Date.now();

      const topicMap = {};
      stage.querySelector("#crFormulas").value.split("\n").map(l => l.trim()).filter(Boolean).forEach(line => {
        const [top = "Geral", name = "Fórmula", html = ""] = line.split("|").map(x => x.trim());
        if (!topicMap[top]) topicMap[top] = { icon: "📌", title: top, summary: "", weight: "alto", formulas: [] };
        topicMap[top].formulas.push({ name, html: html || name });
      });
      const topics = Object.values(topicMap);
      if (!topics.length) topics.push({ icon: "📌", title: "Resumo Geral", summary: subtitle, weight: "alto", formulas: [] });

      const flashcards = stage.querySelector("#crFlash").value.split("\n").map(l => l.trim()).filter(Boolean).map(line => {
        const [front, back = ""] = line.split("|").map(x => x.trim());
        return { topic: title, front, back: back || front };
      });
      if (!flashcards.length) flashcards.push({ topic: title, front: "Adicione seus flashcards!", back: "Use o criador para cadastrar." });

      const questions = stage.querySelector("#crQuestions").value.split("\n").map(l => l.trim()).filter(Boolean).map((line, idx) => {
        const [enun, ansRaw = "", stepsRaw = ""] = line.split("|").map(x => x.trim());
        const numVal = parseScalar(ansRaw);
        const ansObj = !ansRaw ? null : (!isNaN(numVal) ? { type: "scalar", values: [numVal] } : { type: "text", values: [ansRaw] });
        const steps = stepsRaw ? stepsRaw.split(";").map(s => s.trim()).filter(Boolean) : [];
        return {
          id: "q" + (idx + 1),
          number: String(idx + 1),
          points: "1,0 pt",
          topic: "Prova Antiga",
          statementHtml: enun,
          items: [{ id: "u", label: "", xp: 20, promptHtml: "Sua resposta:", answer: ansObj, steps, finalHtml: ansRaw || "Concluído" }]
        };
      });

      const newSub = {
        id, icon, title, subtitle,
        heroTitle: `${title} — Estudo Gamificado 🚀`,
        description: subtitle,
        topics, flashcards,
        exam: { badge: "Prova Personalizada", title, subtitle, questions }
      };

      const saved = JSON.parse(localStorage.getItem("sq_custom_subjects") || "[]");
      saved.push(newSub);
      localStorage.setItem("sq_custom_subjects", JSON.stringify(saved));
      location.search = "?materia=" + id;
    };

    stage.querySelector("#crImportBtn").onclick = () => stage.querySelector("#crFile").click();
    stage.querySelector("#crFile").onchange = (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const obj = JSON.parse(reader.result);
          if (!obj.id || !obj.title) throw new Error("JSON inválido");
          const saved = JSON.parse(localStorage.getItem("sq_custom_subjects") || "[]").filter(x => x.id !== obj.id);
          saved.push(obj);
          localStorage.setItem("sq_custom_subjects", JSON.stringify(saved));
          location.search = "?materia=" + obj.id;
        } catch (err) { alert("Arquivo JSON inválido!"); }
      };
      reader.readAsText(f);
    };

    stage.querySelectorAll("[data-open]").forEach(b => b.onclick = () => { location.search = "?materia=" + b.dataset.open; });
    stage.querySelectorAll("[data-exp]").forEach(b => b.onclick = () => {
      const item = customList.find(x => x.id === b.dataset.exp);
      const blob = new Blob([JSON.stringify(item, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = item.id + ".json";
      a.click();
    });
    stage.querySelectorAll("[data-del]").forEach(b => b.onclick = () => {
      if (!confirm("Excluir esta matéria personalizada?")) return;
      const rest = customList.filter(x => x.id !== b.dataset.del);
      localStorage.setItem("sq_custom_subjects", JSON.stringify(rest));
      location.search = "";
    });
  }

  // ------------------------------------------------------------------------
  // INICIALIZAÇÃO
  // ------------------------------------------------------------------------
  function start() {
    loadCustomSubjects();
    const params = new URLSearchParams(location.search);
    const wanted = params.get("materia") || localStorage.getItem("sq_last_subject");
    subject = subjects.find(s => s.id === wanted) || subjects[0];
    localStorage.setItem("sq_last_subject", subject.id);
    load();

    const sel = document.getElementById("subjectSelect");
    if (subjects.length > 1) {
      sel.style.display = "";
      sel.innerHTML = subjects.map(s => `<option value="${s.id}" ${s.id === subject.id ? "selected" : ""}>${s.icon} ${s.title}</option>`).join("");
      sel.onchange = () => { location.search = "?materia=" + sel.value; };
    }

    document.getElementById("brand").onclick = () => go("home");
    document.getElementById("themeBtn").onclick = () => {
      globalPrefs.theme = globalPrefs.theme === "dark" ? "light" : "dark";
      savePrefs();
      renderTopbar();
    };
    document.getElementById("resetBtn").onclick = () => {
      if (confirm("Zerar o progresso desta matéria?")) {
        localStorage.removeItem(storageKey());
        load();
        renderTopbar();
        go("home");
      }
    };
    document.title = `${subject.title} — StudyQuest`;
    renderTopbar();
    go("home");
  }

  return {
    registerSubject: s => subjects.push(s),
    start,
    M, H, STEPS,
    checkAnswer, parseScalar, parseVector, parsePhasor
  };
})();

document.addEventListener("DOMContentLoaded", () => SQ.start());
