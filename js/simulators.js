// ============================================================================
// SIMULADORES VISUAIS INTERATIVOS PARA OS 8 MUNDOS (PADRÃO C / stdio.h)
// ============================================================================

window.SIMULATORS = {
  render(simId, container, worldId) {
    const fn = this[simId];
    if (typeof fn === "function") {
      fn.call(this, container, worldId);
    } else {
      container.innerHTML = "<p>Simulador não encontrado.</p>";
    }
  },

  rewardOnce(worldId, label) {
    if (typeof window.awardOnce === "function") {
      window.awardOnce("sim_" + worldId, 25, "🔬 " + label);
    }
  },

  // --------------------------------------------------------------------------
  // 1. SIMULADOR DE OPERADORES, DIVISÃO/CAST, ++ E TROCA DE VARIÁVEIS
  // --------------------------------------------------------------------------
  "sim-operators"(container, worldId) {
    container.innerHTML = `
      <div class="sim-container">
        <div class="sim-header">
          <div>
            <h3>🔬 Bancada de Memória: Operadores, Cast &amp; Incremento</h3>
            <p>Altere os valores de <code>a</code> e <code>b</code> e veja na hora o que acontece na memória RAM e no <code>printf</code>!</p>
          </div>
          <span class="xp-tag">+25 XP ao testar</span>
        </div>

        <div class="sim-split">
          <div class="sim-controls-card">
            <div class="sim-controls-row">
              <div class="sim-input-group">
                <label>int a =</label>
                <input type="number" id="opA" class="sim-input" value="15" style="width:95px" />
              </div>
              <div class="sim-input-group">
                <label>int b =</label>
                <input type="number" id="opB" class="sim-input" value="4" style="width:95px" />
              </div>
              <div class="sim-input-group">
                <label>Experimento</label>
                <select id="opMode" class="sim-select">
                  <option value="arith">1. Aritmética + Divisão Inteira vs (float)</option>
                  <option value="inc">2. Pós-fixado (b = a++) vs Pré-fixado (b = ++a)</option>
                  <option value="swap">3. Troca de Valores (A ↔ B com aux)</option>
                  <option value="time">4. Segundos → Horas, Minutos e Segundos (% e /)</option>
                </select>
              </div>
            </div>

            <button class="btn-primary" id="btnRunOp">▶ Executar na Memória</button>

            <pre class="code-block" id="opCodePreview" style="margin-top:14px"></pre>
          </div>

          <div class="sim-visual-card">
            <span class="terminal-title">🧠 Estado das Caixinhas na Memória RAM</span>
            <div class="mem-boxes-row" id="opMemBoxes"></div>

            <span class="terminal-title" style="margin-top:14px">🖥️ Tela do Console (Saída do printf)</span>
            <div class="terminal-output" id="opConsole"></div>
          </div>
        </div>
      </div>
    `;

    const elA = container.querySelector("#opA");
    const elB = container.querySelector("#opB");
    const elMode = container.querySelector("#opMode");
    const elCode = container.querySelector("#opCodePreview");
    const elMem = container.querySelector("#opMemBoxes");
    const elOut = container.querySelector("#opConsole");

    const run = (triggeredByUser) => {
      let a = parseInt(elA.value, 10) || 0;
      let b = parseInt(elB.value, 10) || 0;
      const mode = elMode.value;

      if (triggeredByUser) this.rewardOnce(worldId, "Laboratório de Operadores concluído!");

      if (mode === "arith") {
        const divInt = b !== 0 ? Math.trunc(a / b) : "ERRO (/0)";
        const resto = b !== 0 ? (a % b) : "ERRO";
        const divFloat = b !== 0 ? (a / b).toFixed(2) : "ERRO";

        elCode.textContent =
`#include <stdio.h>
int main() {
    int a = ${a}, b = ${b};
    int soma = a + b;
    int divInteira = a / b;          // Corta os decimais!
    int resto = a % b;               // Sobras da divisão inteira
    float divReal = (float)a / b;    // Cast preserva decimais!

    printf("Soma=%d | Mult=%d\\n", soma, a * b);
    printf("Sem cast (int): %d | Resto (%%): %d\\n", divInteira, resto);
    printf("Com cast (float): %.2f\\n", divReal);
    return 0;
}`;
        elMem.innerHTML = `
          <div class="mem-box"><div class="mem-box-type">int</div><div class="mem-box-name">a</div><div class="mem-box-val">${a}</div></div>
          <div class="mem-box"><div class="mem-box-type">int</div><div class="mem-box-name">b</div><div class="mem-box-val">${b}</div></div>
          <div class="mem-box"><div class="mem-box-type">int</div><div class="mem-box-name">a / b</div><div class="mem-box-val">${divInt}</div></div>
          <div class="mem-box highlight"><div class="mem-box-type">int</div><div class="mem-box-name">a % b</div><div class="mem-box-val">${resto}</div></div>
          <div class="mem-box highlight"><div class="mem-box-type">float</div><div class="mem-box-name">(float)a/b</div><div class="mem-box-val">${divFloat}</div></div>
        `;
        elOut.textContent = b === 0
          ? "⚠️ Erro: Divisão por zero não existe! Altere 'b' para um valor diferente de 0."
          : `Soma=${a + b} | Mult=${a * b}\nSem cast (int): ${divInt} | Resto (%): ${resto}\nCom cast (float): ${divFloat}`;
      } else if (mode === "inc") {
        const posB = a;
        const posA = a + 1;
        const preA = a + 1;
        const preB = a + 1;
        elCode.textContent =
`// Caso 1: PÓS-FIXADO (usa 'a' primeiro, incrementa depois)
int a1 = ${a}, b1;
b1 = a1++; // b1 recebe ${posB}, e a1 vira ${posA}

// Caso 2: PRÉ-FIXADO (incrementa 'a' primeiro, usa depois)
int a2 = ${a}, b2;
b2 = ++a2; // a2 vira ${preA}, e b2 recebe ${preB}`;
        elMem.innerHTML = `
          <div class="mem-box"><div class="mem-box-type">pós (a++)</div><div class="mem-box-name">a1 final</div><div class="mem-box-val">${posA}</div></div>
          <div class="mem-box highlight"><div class="mem-box-type">pós (a++)</div><div class="mem-box-name">b1 recebeu</div><div class="mem-box-val">${posB}</div></div>
          <div class="mem-box"><div class="mem-box-type">pré (++a)</div><div class="mem-box-name">a2 final</div><div class="mem-box-val">${preA}</div></div>
          <div class="mem-box highlight"><div class="mem-box-type">pré (++a)</div><div class="mem-box-name">b2 recebeu</div><div class="mem-box-val">${preB}</div></div>
        `;
        elOut.textContent = `Pós-fixado (b = a++): a=${posA} e b=${posB}\nPré-fixado (b = ++a): a=${preA} e b=${preB}`;
      } else if (mode === "swap") {
        const aux = a;
        elCode.textContent =
`int a = ${a}, b = ${b}, aux;
aux = a; // 1º Guarda ${a} em aux
a = b;   // 2º Copia ${b} para dentro de a
b = aux; // 3º Copia ${aux} (de aux) para dentro de b
printf("Trocados: a=%d, b=%d\\n", a, b);`;
        elMem.innerHTML = `
          <div class="mem-box"><div class="mem-box-type">int</div><div class="mem-box-name">aux</div><div class="mem-box-val">${aux}</div></div>
          <div class="mem-box highlight"><div class="mem-box-type">int</div><div class="mem-box-name">a (novo)</div><div class="mem-box-val">${b}</div></div>
          <div class="mem-box highlight"><div class="mem-box-type">int</div><div class="mem-box-name">b (novo)</div><div class="mem-box-val">${a}</div></div>
        `;
        elOut.textContent = `Antes:    a=${a}, b=${b}\nTrocados: a=${b}, b=${a}`;
      } else {
        const total = Math.max(0, a);
        const h = Math.trunc(total / 3600);
        const m = Math.trunc((total % 3600) / 60);
        const s = total % 60;
        elCode.textContent =
`// Lista I - Q9 (usando 'a' como total de segundos = ${total}s)
int segTotal = ${total};
int horas   = segTotal / 3600;
int minutos = (segTotal % 3600) / 60;
int segs    = segTotal % 60;
printf("%dh %dmin %ds\\n", horas, minutos, segs);`;
        elMem.innerHTML = `
          <div class="mem-box"><div class="mem-box-type">int</div><div class="mem-box-name">segTotal</div><div class="mem-box-val">${total}</div></div>
          <div class="mem-box highlight"><div class="mem-box-type">int</div><div class="mem-box-name">horas</div><div class="mem-box-val">${h}</div></div>
          <div class="mem-box highlight"><div class="mem-box-type">int</div><div class="mem-box-name">minutos</div><div class="mem-box-val">${m}</div></div>
          <div class="mem-box highlight"><div class="mem-box-type">int</div><div class="mem-box-name">segs</div><div class="mem-box-val">${s}</div></div>
        `;
        elOut.textContent = `${total} segundos equivalem a: ${h}h ${m}min ${s}s`;
      }
    };

    container.querySelector("#btnRunOp").addEventListener("click", () => run(true));
    elMode.addEventListener("change", () => run(true));
    run(false);
  },

  // --------------------------------------------------------------------------
  // 2. SIMULADOR DE ESTRUTURAS CONDICIONAIS (IF / ELSE IF / SWITCH)
  // --------------------------------------------------------------------------
  "sim-conditionals"(container, worldId) {
    container.innerHTML = `
      <div class="sim-container">
        <div class="sim-header">
          <div>
            <h3>🔬 Rastreador de Decisão: Qual Caminho o <code>if / else</code> Segue?</h3>
            <p>Teste valores de sensores industriais (Prova I) ou dias da semana (<code>switch</code>) e veja qual ramo acende em Verde (1) ou Vermelho (0)!</p>
          </div>
          <span class="xp-tag">+25 XP ao testar</span>
        </div>

        <div class="sim-split">
          <div class="sim-controls-card">
            <div class="sim-controls-row">
              <div class="sim-input-group">
                <label>Cenário das Apostilas/Provas</label>
                <select id="condScenario" class="sim-select">
                  <option value="temp">Avaliação I: Sensor de Temperatura (&lt;0, 0..60, &gt;60)</option>
                  <option value="range">Lista II: Intervalo [5, 20] com &amp;&amp;</option>
                  <option value="switch">Lista II: Dia da Semana (1 a 7) com switch-case</option>
                </select>
              </div>
              <div class="sim-input-group">
                <label>Valor de Entrada</label>
                <input type="number" id="condVal" class="sim-input" value="45" style="width:110px" />
              </div>
            </div>
            <button class="btn-primary" id="btnRunCond">🚦 Testar Condições</button>
            <div id="condTraceLines" class="code-block" style="margin-top:14px"></div>
          </div>

          <div class="sim-visual-card">
            <span class="terminal-title">🧭 Avaliação Booleana Passo a Passo (1 = Verdadeiro, 0 = Falso)</span>
            <div id="condStepsVisual" style="display:grid; gap:8px; margin:10px 0"></div>

            <span class="terminal-title" style="margin-top:14px">🖥️ Saída no Console</span>
            <div class="terminal-output" id="condConsole"></div>
          </div>
        </div>
      </div>
    `;

    const elScen = container.querySelector("#condScenario");
    const elVal = container.querySelector("#condVal");
    const elTrace = container.querySelector("#condTraceLines");
    const elVis = container.querySelector("#condStepsVisual");
    const elOut = container.querySelector("#condConsole");

    const evaluate = (userClicked) => {
      if (userClicked) this.rewardOnce(worldId, "Rastreador Condicional explorado!");
      const v = parseFloat(elVal.value) || 0;
      const scen = elScen.value;

      if (scen === "temp") {
        const c1 = v < 0;
        const c2 = !c1 && v <= 60;
        const out = c1 ? "Temperatura critica baixa" : (c2 ? "Temperatura normal" : "Temperatura critica alta");

        elTrace.innerHTML = [
          `<div class="trace-code-line">float temp = ${v};</div>`,
          `<div class="trace-code-line ${c1 ? "current-line" : ""}">if (temp < 0)  // (${v} < 0) -> ${c1 ? "1 (VERDADEIRO)" : "0 (FALSO)"}</div>`,
          `<div class="trace-code-line ${c1 ? "current-line" : ""}">    printf("Temperatura critica baixa\\n");</div>`,
          `<div class="trace-code-line ${c2 ? "current-line" : ""}">else if (temp <= 60) // ${c1 ? "(nem testou!)" : `(${v} <= 60) -> ${c2 ? "1 (VERDADEIRO)" : "0 (FALSO)"}`}</div>`,
          `<div class="trace-code-line ${c2 ? "current-line" : ""}">    printf("Temperatura normal\\n");</div>`,
          `<div class="trace-code-line ${!c1 && !c2 ? "current-line" : ""}">else</div>`,
          `<div class="trace-code-line ${!c1 && !c2 ? "current-line" : ""}">    printf("Temperatura critica alta\\n");</div>`
        ].join("");

        elVis.innerHTML = `
          <div class="feedback-banner ${c1 ? "ok" : "err"}">1º Teste <code>temp &lt; 0</code>: ${c1 ? "✅ 1 (Verdadeiro) — Entra no IF e ignora o resto!" : "❌ 0 (Falso) — Pula para o else if"}</div>
          <div class="feedback-banner ${c1 ? "" : (c2 ? "ok" : "err")}">2º Teste <code>temp &lt;= 60</code>: ${c1 ? "⏭️ Ignorado (o IF anterior já ganhou)" : (c2 ? "✅ 1 (Verdadeiro) — Entra no ELSE IF!" : "❌ 0 (Falso) — Cai no ELSE final!")}</div>
        `;
        elOut.textContent = out;
      } else if (scen === "range") {
        const n = Math.trunc(v);
        const p1 = n >= 5;
        const p2 = n <= 20;
        const both = p1 && p2;
        elTrace.innerHTML = [
          `<div class="trace-code-line">int n = ${n};</div>`,
          `<div class="trace-code-line ${both ? "current-line" : ""}">if (n >= 5 && n <= 20) // (${p1 ? 1 : 0} && ${p2 ? 1 : 0}) -> ${both ? 1 : 0}</div>`,
          `<div class="trace-code-line ${both ? "current-line" : ""}">    printf("Esta no intervalo entre 5 e 20.\\n");</div>`,
          `<div class="trace-code-line ${!both ? "current-line" : ""}">else</div>`,
          `<div class="trace-code-line ${!both ? "current-line" : ""}">    printf("Fora do intervalo.\\n");</div>`
        ].join("");
        elVis.innerHTML = `
          <div class="feedback-banner ${p1 ? "ok" : "err"}">Parte Esquerda <code>n &gt;= 5</code> (${n} &gt;= 5): <strong>${p1 ? "1 (Verdadeiro)" : "0 (Falso)"}</strong></div>
          <div class="feedback-banner ${p2 ? "ok" : "err"}">Parte Direita <code>n &lt;= 20</code> (${n} &lt;= 20): <strong>${p2 ? "1 (Verdadeiro)" : "0 (Falso)"}</strong></div>
          <div class="feedback-banner ${both ? "ok" : "err"}">Resultado <code>&amp;&amp;</code> (E Lógico): <strong>${both ? "1 — Ambos verdadeiros!" : "0 — Basta um falso para dar Falso!"}</strong></div>
        `;
        elOut.textContent = both ? "O numero esta no intervalo entre 5 e 20." : "O numero esta fora do intervalo.";
      } else {
        const d = Math.trunc(v);
        const dias = { 1: "Domingo", 2: "Segunda-feira", 3: "Terca-feira", 4: "Quarta-feira", 5: "Quinta-feira", 6: "Sexta-feira", 7: "Sabado" };
        const res = dias[d] || "Valor invalido!";
        elTrace.innerHTML = [
          `<div class="trace-code-line">int dia = ${d};</div>`,
          `<div class="trace-code-line current-line">switch (dia) {</div>`,
          ...[1, 2, 3, 4, 5, 6, 7].map(k =>
            `<div class="trace-code-line ${d === k ? "current-line" : ""}">    case ${k}: printf("${dias[k]}\\n"); break;</div>`
          ),
          `<div class="trace-code-line ${!dias[d] ? "current-line" : ""}">    default: printf("Valor invalido!\\n");</div>`,
          `<div class="trace-code-line">}</div>`
        ].join("");
        elVis.innerHTML = dias[d]
          ? `<div class="feedback-banner ok">🎯 Salto direto para <code>case ${d}:</code> e saída limpa pelo <code>break;</code>!</div>`
          : `<div class="feedback-banner err">⚠️ Nenhum <code>case</code> bateu com <code>${d}</code> → caiu no bloco <code>default:</code>!</div>`;
        elOut.textContent = res;
      }
    };

    container.querySelector("#btnRunCond").addEventListener("click", () => evaluate(true));
    elScen.addEventListener("change", () => {
      if (elScen.value === "switch") elVal.value = 3;
      else if (elScen.value === "range") elVal.value = 12;
      else elVal.value = 45;
      evaluate(true);
    });
    evaluate(false);
  },

  // --------------------------------------------------------------------------
  // 3. SIMULADOR PASSO A PASSO DE LAÇOS (FOR, WHILE, DO-WHILE)
  // --------------------------------------------------------------------------
  "sim-loops"(container, worldId) {
    container.innerHTML = `
      <div class="sim-container">
        <div class="sim-header">
          <div>
            <h3>🔬 Animador de Laços: Contador <code>i</code>, Acumulador <code>soma</code> &amp; <code>while</code> vs <code>do-while</code></h3>
            <p>Clique em <strong>Próximo Passo</strong> para assistir cada volta do laço atualizando a memória!</p>
          </div>
          <span class="xp-tag">+25 XP ao simular</span>
        </div>

        <div class="sim-split">
          <div class="sim-controls-card">
            <div class="sim-controls-row">
              <div class="sim-input-group">
                <label>Tipo de Laço</label>
                <select id="loopType" class="sim-select">
                  <option value="for">for (i = 1; i &lt;= limite; i++)</option>
                  <option value="while">while (i &lt;= limite)</option>
                  <option value="dowhile">do { ... } while (i &lt;= limite);</option>
                </select>
              </div>
              <div class="sim-input-group">
                <label>Valor Inicial de i</label>
                <input type="number" id="loopStart" class="sim-input" value="1" style="width:80px" />
              </div>
              <div class="sim-input-group">
                <label>Limite (i &lt;= N)</label>
                <input type="number" id="loopLimit" class="sim-input" value="5" style="width:80px" />
              </div>
            </div>
            <p style="font-size:0.8rem; color:var(--text-secondary); margin:0 0 10px">
              💡 <em>Dica de ouro:</em> coloque <strong>Valor Inicial = 10</strong> e <strong>Limite = 5</strong> e alterne entre <code>while</code> e <code>do-while</code> para ver a diferença!
            </p>
            <div style="display:flex; gap:8px; flex-wrap:wrap">
              <button class="btn-primary" id="btnLoopStep">⏭️ Próxima Volta</button>
              <button class="btn-secondary" id="btnLoopAll">⏩ Rodar Tudo</button>
              <button class="btn-secondary" id="btnLoopReset">↺ Reiniciar</button>
            </div>
            <pre class="code-block" id="loopCodeBox" style="margin-top:14px"></pre>
          </div>

          <div class="sim-visual-card">
            <span class="terminal-title">🧠 Variáveis de Controle na Memória</span>
            <div class="mem-boxes-row" id="loopMemBoxes"></div>
            <div id="loopStatusMsg" class="feedback-banner ok" style="margin-top:8px"></div>

            <span class="terminal-title" style="margin-top:14px">🖥️ Console (Saída acumulada)</span>
            <div class="terminal-output" id="loopConsole"></div>
          </div>
        </div>
      </div>
    `;

    let state = { i: 1, limit: 5, soma: 0, voltas: 0, finished: false, logs: [], started: false };

    const reset = () => {
      const s = parseInt(container.querySelector("#loopStart").value, 10) || 0;
      const lim = Math.min(20, parseInt(container.querySelector("#loopLimit").value, 10) || 0);
      state = { i: s, limit: lim, soma: 0, voltas: 0, finished: false, logs: [], started: false };
      renderView("Pronto para iniciar! Clique em 'Próxima Volta'.");
    };

    const step = () => {
      this.rewardOnce(worldId, "Simulador de Repetição dominado!");
      if (state.finished) return;
      const type = container.querySelector("#loopType").value;

      if (type === "dowhile") {
        // Executa o corpo antes de testar se ainda não começou, ou testa após cada volta
        state.voltas++;
        state.soma += state.i;
        state.logs.push(`Volta ${state.voltas}: i=${state.i} -> soma acumulada = ${state.soma}`);
        state.i++;
        const cond = state.i <= state.limit;
        if (!cond || state.voltas >= 25) {
          state.finished = true;
          renderView(`Fim do do-while! Teste no final (${state.i} <= ${state.limit}) deu FALSO (0). Executou ${state.voltas} vez(es).`);
        } else {
          renderView(`Executou corpo e testou no fim (${state.i} <= ${state.limit}) -> VERDADEIRO (1)!`);
        }
      } else {
        // for e while testam no início
        if (state.i <= state.limit && state.voltas < 25) {
          state.voltas++;
          state.soma += state.i;
          state.logs.push(`Volta ${state.voltas}: i=${state.i} -> soma acumulada = ${state.soma}`);
          const prevI = state.i;
          state.i++;
          renderView(`Teste (${prevI} <= ${state.limit}) deu VERDADEIRO! Somou ${prevI} e incrementou i para ${state.i}.`);
        } else {
          state.finished = true;
          renderView(`Laço encerrado! Teste no início (${state.i} <= ${state.limit}) deu FALSO (0). Total de voltas: ${state.voltas}.`);
        }
      }
    };

    const renderView = (msg) => {
      const type = container.querySelector("#loopType").value;
      const startVal = parseInt(container.querySelector("#loopStart").value, 10) || 0;
      const codeMap = {
        for: `int i, soma = 0;\nfor (i = ${startVal}; i <= ${state.limit}; i++) {\n    soma = soma + i;\n    printf("i=%d soma=%d\\n", i, soma);\n}`,
        while: `int i = ${startVal}, soma = 0;\nwhile (i <= ${state.limit}) {\n    soma = soma + i;\n    printf("i=%d soma=%d\\n", i, soma);\n    i++;\n}`,
        dowhile: `int i = ${startVal}, soma = 0;\ndo {\n    soma = soma + i;\n    printf("i=%d soma=%d\\n", i, soma);\n    i++;\n} while (i <= ${state.limit}); // Roda ao menos 1x!`
      };
      container.querySelector("#loopCodeBox").textContent = codeMap[type];
      container.querySelector("#loopMemBoxes").innerHTML = `
        <div class="mem-box highlight"><div class="mem-box-type">contador</div><div class="mem-box-name">i</div><div class="mem-box-val">${state.i}</div></div>
        <div class="mem-box highlight"><div class="mem-box-type">acumulador</div><div class="mem-box-name">soma</div><div class="mem-box-val">${state.soma}</div></div>
        <div class="mem-box"><div class="mem-box-type">execuções</div><div class="mem-box-name">voltas</div><div class="mem-box-val">${state.voltas}</div></div>
      `;
      const msgEl = container.querySelector("#loopStatusMsg");
      msgEl.className = "feedback-banner " + (state.finished ? "err" : "ok");
      msgEl.textContent = msg;
      container.querySelector("#loopConsole").textContent =
        state.logs.length ? state.logs.join("\n") : "(nenhuma linha impressa ainda)";
    };

    container.querySelector("#btnLoopStep").addEventListener("click", step);
    container.querySelector("#btnLoopAll").addEventListener("click", () => {
      while (!state.finished) step();
    });
    container.querySelector("#btnLoopReset").addEventListener("click", reset);
    container.querySelector("#loopType").addEventListener("change", reset);
    container.querySelector("#loopStart").addEventListener("change", reset);
    container.querySelector("#loopLimit").addEventListener("change", reset);
    reset();
  },

  // --------------------------------------------------------------------------
  // 4. SIMULADOR DE FUNÇÕES (ESCOPO MAIN <-> FUNÇÃO, PARÂMETROS E RETURN)
  // --------------------------------------------------------------------------
  "sim-functions"(container, worldId) {
    container.innerHTML = `
      <div class="sim-container">
        <div class="sim-header">
          <div>
            <h3>🔬 Viagem dos Dados: <code>main()</code> ↔ Função Auxiliar</h3>
            <p>Veja como os parâmetros saem da <code>main()</code> como cópias, entram nas variáveis locais da função e voltam pelo <code>return</code>!</p>
          </div>
          <span class="xp-tag">+25 XP ao simular</span>
        </div>

        <div class="sim-split">
          <div class="sim-controls-card">
            <div class="sim-controls-row">
              <div class="sim-input-group">
                <label>Função da Lista / Prova</label>
                <select id="fnSelect" class="sim-select">
                  <option value="pot">Respostas.c: int potencia(int base, int expo)</option>
                  <option value="delta">Lista IV: float delta(float a, float b, float c)</option>
                  <option value="dado">Lista IV: Simular 1.000 lançamentos de Dado()</option>
                </select>
              </div>
              <div class="sim-input-group">
                <label> Arg 1</label>
                <input type="number" id="fnA" class="sim-input" value="3" style="width:78px" />
              </div>
              <div class="sim-input-group">
                <label>Arg 2</label>
                <input type="number" id="fnB" class="sim-input" value="4" style="width:78px" />
              </div>
              <div class="sim-input-group">
                <label>Arg 3 (c)</label>
                <input type="number" id="fnC" class="sim-input" value="1" style="width:78px" />
              </div>
            </div>
            <button class="btn-primary" id="btnCallFn">📞 Chamar Função a partir da main()</button>
            <pre class="code-block" id="fnCodeView" style="margin-top:14px"></pre>
          </div>

          <div class="sim-visual-card">
            <span class="terminal-title">📦 Escopos Separados na Memória (Variáveis Locais)</span>
            <div id="fnScopesBox" style="display:grid; gap:12px; margin-top:8px"></div>
            <span class="terminal-title" style="margin-top:14px">🖥️ Console</span>
            <div class="terminal-output" id="fnConsole"></div>
          </div>
        </div>
      </div>
    `;

    const runFn = (clicked) => {
      if (clicked) this.rewardOnce(worldId, "Simulador de Funções explorado!");
      const mode = container.querySelector("#fnSelect").value;
      const a = parseFloat(container.querySelector("#fnA").value) || 0;
      const b = parseFloat(container.querySelector("#fnB").value) || 0;
      const c = parseFloat(container.querySelector("#fnC").value) || 0;
      const codeEl = container.querySelector("#fnCodeView");
      const scopesEl = container.querySelector("#fnScopesBox");
      const outEl = container.querySelector("#fnConsole");

      if (mode === "pot") {
        const base = Math.trunc(a);
        const expo = Math.max(0, Math.min(12, Math.trunc(b)));
        let res = 1;
        for (let i = 0; i < expo; i++) res *= base;
        codeEl.textContent =
`int potencia(int num, int expo) {
    int i, resul = 1;
    for (i = 0; i < expo; i++) {
        resul = num * resul;
    }
    return resul; // Devolve ${res}
}
int main() {
    int resultado = potencia(${base}, ${expo});
    printf("Potencia = %d\\n", resultado);
}`;
        scopesEl.innerHTML = `
          <div class="concept-card" style="padding:12px">
            <strong>🏠 Escopo Local de <code>main()</code></strong>
            <div class="mem-boxes-row">
              <div class="mem-box"><div class="mem-box-name">arg 1</div><div class="mem-box-val">${base}</div></div>
              <div class="mem-box"><div class="mem-box-name">arg 2</div><div class="mem-box-val">${expo}</div></div>
              <div class="mem-box highlight"><div class="mem-box-name">resultado</div><div class="mem-box-val">${res}</div></div>
            </div>
          </div>
          <div class="concept-card" style="padding:12px; border-color:var(--accent-cyan)">
            <strong>⚙️ Escopo Local de <code>potencia(num, expo)</code></strong>
            <div class="mem-boxes-row">
              <div class="mem-box"><div class="mem-box-name">num</div><div class="mem-box-val">${base}</div></div>
              <div class="mem-box"><div class="mem-box-name">expo</div><div class="mem-box-val">${expo}</div></div>
              <div class="mem-box highlight"><div class="mem-box-name">return</div><div class="mem-box-val">${res}</div></div>
            </div>
          </div>
        `;
        outEl.textContent = `Potencia = ${res}`;
      } else if (mode === "delta") {
        const d = (b * b) - (4 * a * c);
        codeEl.textContent =
`float delta(float a, float b, float c) {
    return (b * b) - (4 * a * c);
}
int main() {
    float d = delta(${a}, ${b}, ${c});
    printf("Delta = %.2f\\n", d);
}`;
        scopesEl.innerHTML = `
          <div class="concept-card" style="padding:12px; border-color:var(--accent-cyan)">
            <strong>⚙️ Escopo Local de <code>delta(a, b, c)</code></strong>
            <div class="mem-boxes-row">
              <div class="mem-box"><div class="mem-box-name">b²</div><div class="mem-box-val">${(b * b).toFixed(1)}</div></div>
              <div class="mem-box"><div class="mem-box-name">4*a*c</div><div class="mem-box-val">${(4 * a * c).toFixed(1)}</div></div>
              <div class="mem-box highlight"><div class="mem-box-name">return</div><div class="mem-box-val">${d.toFixed(2)}</div></div>
            </div>
          </div>
        `;
        outEl.textContent = `Delta = ${d.toFixed(2)} (${d > 0 ? "2 raízes reais" : d === 0 ? "1 raiz real" : "sem raízes reais"})`;
      } else {
        const counts = [0, 0, 0, 0, 0, 0];
        for (let i = 0; i < 1000; i++) counts[Math.floor(Math.random() * 6)]++;
        codeEl.textContent =
`// Lista IV - Q4 e Q5: Função Dado() chamada em repetição!
int Dado() {
    return (rand() % 6) + 1;
}`;
        scopesEl.innerHTML = `
          <div class="mem-boxes-row">
            ${counts.map((qtd, idx) => `
              <div class="mem-box highlight">
                <div class="mem-box-type">Face ${idx + 1}</div>
                <div class="mem-box-val">${qtd}</div>
                <div class="mem-box-name">${(qtd / 10).toFixed(1)}%</div>
              </div>
            `).join("")}
          </div>
        `;
        outEl.textContent = "Sorteio de 1.000 lançamentos concluído! Repare como cada face fica perto de ~16.7%.";
      }
    };

    container.querySelector("#btnCallFn").addEventListener("click", () => runFn(true));
    container.querySelector("#fnSelect").addEventListener("change", () => runFn(true));
    runFn(false);
  },

  // --------------------------------------------------------------------------
  // 5. SIMULADOR DE VETORES (CONDOMÍNIO, ORDEM INVERSA, PAR/ÍMPAR, BUSCA)
  // --------------------------------------------------------------------------
  "sim-vectors"(container, worldId) {
    let vet = [4, 21, 9, 8, 12, 7, 9, 30];

    container.innerHTML = `
      <div class="sim-container">
        <div class="sim-header">
          <div>
            <h3>🔬 Condomínio da Memória: <code>int vet[8]</code></h3>
            <p>Clique em qualquer posição para editar o valor ou execute as operações clássicas da Lista V e da Prova II!</p>
          </div>
          <span class="xp-tag">+25 XP ao interagir</span>
        </div>

        <div class="sim-controls-row">
          <button class="btn-primary" id="btnVetScan">🚶 Percorrer (Ordem Original)</button>
          <button class="btn-secondary" id="btnVetRev">⏪ Ordem Inversa (i=7 até 0)</button>
          <button class="btn-secondary" id="btnVetParity">⚖️ Separar vPar e vImpar</button>
          <button class="btn-secondary" id="btnVetFind9">🔍 Buscar valor 9 (Lista V - Q10)</button>
          <button class="btn-secondary" id="btnVetMinMax">🏆 Achar Menor e Maior</button>
          <button class="btn-secondary" id="btnVetRand">🎲 Sortear Valores</button>
        </div>

        <div class="sim-visual-card" style="margin-top:12px">
          <span class="terminal-title">🏘️ Estrutura na Memória RAM (Clique em uma casa para mudar seu valor)</span>
          <div class="array-strip" id="vetStrip"></div>

          <div class="sim-split" style="margin-top:14px">
            <pre class="code-block" id="vetCode" style="margin:0"></pre>
            <div class="terminal-output" id="vetOut" style="margin:0"></div>
          </div>
        </div>
      </div>
    `;

    const stripEl = container.querySelector("#vetStrip");
    const codeEl = container.querySelector("#vetCode");
    const outEl = container.querySelector("#vetOut");

    const drawStrip = (activeIdx = -1, mode = "") => {
      stripEl.innerHTML = vet.map((val, idx) => {
        let cls = "array-cell";
        if (idx === activeIdx) cls += " active-ptr";
        if (mode === "parity") cls += (val % 2 === 0 ? " match-even" : " match-odd");
        if (mode === "find9" && val === 9) cls += " active-ptr";
        return `
          <div class="${cls}" data-idx="${idx}" title="Clique para alterar vet[${idx}]">
            <div class="array-cell-val">${val}</div>
            <div class="array-cell-idx">vet[${idx}]</div>
          </div>
        `;
      }).join("");

      stripEl.querySelectorAll(".array-cell").forEach(cell => {
        cell.addEventListener("click", () => {
          const idx = parseInt(cell.dataset.idx, 10);
          const novo = prompt(`Novo valor inteiro para vet[${idx}]:`, vet[idx]);
          if (novo !== null && novo.trim() !== "" && !isNaN(parseInt(novo, 10))) {
            vet[idx] = parseInt(novo, 10);
            this.rewardOnce(worldId, "Condomínio de Vetores explorado!");
            drawStrip(idx);
            outEl.textContent = `vet[${idx}] atualizado para ${vet[idx]}!`;
          }
        });
      });
    };

    container.querySelector("#btnVetScan").addEventListener("click", () => {
      this.rewardOnce(worldId, "Condomínio de Vetores explorado!");
      drawStrip();
      codeEl.textContent =
`for (i = 0; i < 8; i++) {
    printf("[%d] ", vet[i]);
}`;
      outEl.textContent = "Ordem original:\n" + vet.map(v => `[${v}]`).join(" ");
    });

    container.querySelector("#btnVetRev").addEventListener("click", () => {
      this.rewardOnce(worldId, "Condomínio de Vetores explorado!");
      drawStrip(7);
      codeEl.textContent =
`// Slide 26: começa em tamanho-1 (7) até 0!
for (i = 7; i >= 0; i--) {
    printf("[%d] ", vet[i]);
}`;
      outEl.textContent = "Ordem inversa:\n" + [...vet].reverse().map(v => `[${v}]`).join(" ");
    });

    container.querySelector("#btnVetParity").addEventListener("click", () => {
      this.rewardOnce(worldId, "Condomínio de Vetores explorado!");
      drawStrip(-1, "parity");
      const pares = vet.filter(x => x % 2 === 0);
      const impares = vet.filter(x => x % 2 !== 0);
      codeEl.textContent =
`// Verde = vPar | Roxo = vImpar (Respostas.c Q1)
if (vet[i] % 2 == 0) vPar[iPar++] = vet[i];
else                 vImpar[iImpar++] = vet[i];`;
      outEl.textContent =
        `vPar (${pares.length}):   ${pares.map(x => `[${x}]`).join(" ")}\n` +
        `vImpar (${impares.length}): ${impares.map(x => `[${x}]`).join(" ")}`;
    });

    container.querySelector("#btnVetFind9").addEventListener("click", () => {
      this.rewardOnce(worldId, "Condomínio de Vetores explorado!");
      drawStrip(-1, "find9");
      const pos = [];
      vet.forEach((v, i) => { if (v === 9) pos.push(i); });
      codeEl.textContent =
`for (i = 0; i < 8; i++) {
    if (vet[i] == 9) printf("Posicao %d\\n", i);
}`;
      outEl.textContent = pos.length
        ? `Valor 9 encontrado nos índices: ${pos.map(p => `vet[${p}]`).join(", ")}`
        : "Valor 9 não foi encontrado no vetor!";
    });

    container.querySelector("#btnVetMinMax").addEventListener("click", () => {
      this.rewardOnce(worldId, "Condomínio de Vetores explorado!");
      let menor = vet[0], maior = vet[0], iMen = 0, iMai = 0;
      vet.forEach((v, i) => {
        if (v < menor) { menor = v; iMen = i; }
        if (v > maior) { maior = v; iMai = i; }
      });
      drawStrip(iMai);
      codeEl.textContent =
`int menor = vet[0], maior = vet[0];
for (i = 1; i < 8; i++) {
    if (vet[i] < menor) menor = vet[i];
    if (vet[i] > maior) maior = vet[i];
}`;
      outEl.textContent = `Menor valor = ${menor} (em vet[${iMen}])\nMaior valor = ${maior} (em vet[${iMai}])`;
    });

    container.querySelector("#btnVetRand").addEventListener("click", () => {
      vet = Array.from({ length: 8 }, () => Math.floor(Math.random() * 40) + 1);
      drawStrip();
      outEl.textContent = "Novos valores sorteados para vet[0..7]!";
    });

    drawStrip();
    codeEl.textContent = `int vet[8] = {${vet.join(", ")}};\n// Clique nos botões acima ou nas células!`;
    outEl.textContent = "Pronto! Escolha uma operação para visualizar o comportamento do vetor.";
  },

  // --------------------------------------------------------------------------
  // 6. SIMULADOR DE MATRIZES (PRÉDIO 4x4, DIAGONAIS E MÉDIA POR LINHA)
  // --------------------------------------------------------------------------
  "sim-matrices"(container, worldId) {
    let mat = [
      [10, 20, 30, 40],
      [15, 25, 35, 45],
      [50, 60, 70, 80],
      [12, 18, 24, 90]
    ];

    container.innerHTML = `
      <div class="sim-container">
        <div class="sim-header">
          <div>
            <h3>🏢 Prédio Bidimensional: <code>int mat[4][4]</code></h3>
            <p>Passe o mouse ou clique nas células para ver <code>mat[i][j]</code>, acenda as diagonais e calcule médias por linha!</p>
          </div>
          <span class="xp-tag">+25 XP ao interagir</span>
        </div>

        <div class="sim-controls-row">
          <button class="btn-primary" id="btnMatDiagMain">↘️ Diagonal Principal (i == j)</button>
          <button class="btn-secondary" id="btnMatDiagSec">↙️ Diagonal Secundária (i + j == 3)</button>
          <button class="btn-secondary" id="btnMatDiagX">✖️ Formar X (Lista VI - Q6)</button>
          <button class="btn-secondary" id="btnMatRowAvg">📊 Média por Linha (Prova II)</button>
          <button class="btn-secondary" id="btnMatMult">🔢 Preencher i * j (Slide 10)</button>
        </div>

        <div class="sim-split" style="margin-top:12px">
          <div class="sim-visual-card" style="text-align:center">
            <span class="terminal-title">Índice i = Linha (Andar) | Índice j = Coluna (Apto)</span>
            <div class="matrix-grid" id="matGrid" style="grid-template-columns: repeat(4, 64px);"></div>
            <div id="matHoverInfo" style="font-size:0.84rem; color:var(--accent-cyan); margin-top:8px; font-family:monospace">
              Passe o mouse sobre uma célula!
            </div>
          </div>

          <div class="sim-controls-card">
            <pre class="code-block" id="matCode" style="margin-top:0"></pre>
            <div class="terminal-output" id="matOut"></div>
          </div>
        </div>
      </div>
    `;

    const gridEl = container.querySelector("#matGrid");
    const hoverEl = container.querySelector("#matHoverInfo");
    const codeEl = container.querySelector("#matCode");
    const outEl = container.querySelector("#matOut");

    const drawGrid = (highlightMode = "") => {
      let html = "";
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
          let cls = "matrix-cell";
          const isMain = i === j;
          const isSec = i + j === 3;
          if (highlightMode === "main" && isMain) cls += " diag-main";
          else if (highlightMode === "sec" && isSec) cls += " diag-sec";
          else if (highlightMode === "x") {
            if (isMain && isSec) cls += " diag-both";
            else if (isMain) cls += " diag-main";
            else if (isSec) cls += " diag-sec";
          }
          html += `
            <div class="${cls}" data-i="${i}" data-j="${j}" style="width:64px; height:58px">
              <span class="m-val">${mat[i][j]}</span>
              <span class="m-coord">[${i}][${j}]</span>
            </div>
          `;
        }
      }
      gridEl.innerHTML = html;

      gridEl.querySelectorAll(".matrix-cell").forEach(cell => {
        const i = parseInt(cell.dataset.i, 10);
        const j = parseInt(cell.dataset.j, 10);
        cell.addEventListener("mouseenter", () => {
          hoverEl.textContent = `Linha i=${i}, Coluna j=${j}  →  mat[${i}][${j}] = ${mat[i][j]}`;
        });
        cell.addEventListener("click", () => {
          const nv = prompt(`Novo valor para mat[${i}][${j}]:`, mat[i][j]);
          if (nv !== null && nv.trim() !== "" && !isNaN(parseInt(nv, 10))) {
            mat[i][j] = parseInt(nv, 10);
            this.rewardOnce(worldId, "Simulador de Matrizes explorado!");
            drawGrid(highlightMode);
          }
        });
      });
    };

    container.querySelector("#btnMatDiagMain").addEventListener("click", () => {
      this.rewardOnce(worldId, "Simulador de Matrizes explorado!");
      drawGrid("main");
      const vals = [0, 1, 2, 3].map(k => mat[k][k]);
      codeEl.textContent =
`for (i = 0; i < 4; i++)
    for (j = 0; j < 4; j++)
        if (i == j) printf("[%d] ", mat[i][j]);`;
      outEl.textContent = `Diagonal Principal (i == j):\n${vals.map(v => `[${v}]`).join(" ")}`;
    });

    container.querySelector("#btnMatDiagSec").addEventListener("click", () => {
      this.rewardOnce(worldId, "Simulador de Matrizes explorado!");
      drawGrid("sec");
      const vals = [0, 1, 2, 3].map(i => mat[i][3 - i]);
      codeEl.textContent =
`for (i = 0; i < 4; i++)
    for (j = 0; j < 4; j++)
        if (i + j == 3) printf("[%d] ", mat[i][j]);`;
      outEl.textContent = `Diagonal Secundária (i + j == 3):\n${vals.map(v => `[${v}]`).join(" ")}`;
    });

    container.querySelector("#btnMatDiagX").addEventListener("click", () => {
      this.rewardOnce(worldId, "Simulador de Matrizes explorado!");
      drawGrid("x");
      let txt = "";
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
          txt += (i === j || i + j === 3) ? `[${String(mat[i][j]).padStart(2, " ")}]` : "    ";
        }
        txt += "\n";
      }
      codeEl.textContent =
`// Lista VI - Q6: Imprimindo o X das duas diagonais
if (i == j || i + j == 3) printf("[%2d]", mat[i][j]);
else                      printf("    ");`;
      outEl.textContent = txt;
    });

    container.querySelector("#btnMatRowAvg").addEventListener("click", () => {
      this.rewardOnce(worldId, "Simulador de Matrizes explorado!");
      drawGrid();
      const lines = mat.map((row, idx) => {
        const sum = row.reduce((a, b) => a + b, 0);
        return `Sensor/Linha ${idx}: soma=${sum} -> media=${(sum / 4).toFixed(2)}`;
      });
      codeEl.textContent =
`// Avaliação II - Q3: Média de cada linha!
for (i = 0; i < 4; i++) {
    soma = 0; // Zera a cada nova linha!
    for (j = 0; j < 4; j++) soma += mat[i][j];
    printf("Linha %d: %.2f\\n", i, soma / 4.0);
}`;
      outEl.textContent = lines.join("\n");
    });

    container.querySelector("#btnMatMult").addEventListener("click", () => {
      this.rewardOnce(worldId, "Simulador de Matrizes explorado!");
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) mat[i][j] = i * j;
      drawGrid();
      codeEl.textContent = `// Slide 10 de Matrizes:\nmat[i][j] = i * j;`;
      outEl.textContent = mat.map(r => r.map(x => `[${x}]`).join("")).join("\n");
    });

    drawGrid();
    codeEl.textContent = `int mat[4][4];\n// Clique nos botões acima para inspecionar a matriz!`;
    outEl.textContent = mat.map(r => r.map(x => `[${x}]`).join("")).join("\n");
  },

  // --------------------------------------------------------------------------
  // 7. SIMULADOR DE STRUCTS (CADASTRO DE BANDAS — LISTA VII)
  // --------------------------------------------------------------------------
  "sim-structs"(container, worldId) {
    let bandas = [
      { nome: "Queen", estilo: "Rock", integrantes: 4, ranking: 1 },
      { nome: "DaftPunk", estilo: "Eletronica", integrantes: 2, ranking: 2 }
    ];

    container.innerHTML = `
      <div class="sim-container">
        <div class="sim-header">
          <div>
            <h3>🗂️ Construtor de Fichas Heterogêneas: <code>Banda bandas[5]</code> (Lista VII)</h3>
            <p>Adicione registros combinando <code>char[]</code> e <code>int</code> na mesma variável e compare o acesso por <code>.</code> e por ponteiro <code>-&gt;</code>!</p>
          </div>
          <span class="xp-tag">+25 XP ao cadastrar</span>
        </div>

        <div class="sim-split">
          <div class="sim-controls-card">
            <div class="sim-controls-row">
              <div class="sim-input-group">
                <label>nome (char[40])</label>
                <input type="text" id="stNome" class="sim-input" value="LegiaoUrbana" style="width:135px" />
              </div>
              <div class="sim-input-group">
                <label>estilo (char[30])</label>
                <input type="text" id="stEstilo" class="sim-input" value="RockBR" style="width:110px" />
              </div>
              <div class="sim-input-group">
                <label>integrantes (int)</label>
                <input type="number" id="stInt" class="sim-input" value="4" style="width:90px" />
              </div>
              <div class="sim-input-group">
                <label>ranking (1-5)</label>
                <input type="number" id="stRank" class="sim-input" value="3" style="width:80px" />
              </div>
            </div>
            <button class="btn-primary" id="btnAddStruct">➕ Gravar na Próxima Posição do Vetor de Struct</button>
            <pre class="code-block" id="stCode" style="margin-top:14px"></pre>
          </div>

          <div class="sim-visual-card">
            <span class="terminal-title">🗂️ Vetor de Registros na Memória (Heterogêneo)</span>
            <div id="stCards" style="display:grid; gap:10px; margin-top:8px"></div>
          </div>
        </div>
      </div>
    `;

    const renderStructs = () => {
      const idx = bandas.length - 1;
      const last = bandas[idx];
      container.querySelector("#stCode").textContent =
`// Acesso direto por variável (ponto .):
bandas[${idx}].integrantes = ${last.integrantes};

// Acesso via ponteiro (seta -> cobrada na Lista VII):
Banda *ptr = &bandas[${idx}];
ptr->ranking = ${last.ranking};
printf("#%d %s (%s) - %d membros\\n",
       ptr->ranking, ptr->nome, ptr->estilo, ptr->integrantes);`;

      container.querySelector("#stCards").innerHTML = bandas.map((b, i) => `
        <div class="concept-card" style="padding:12px; border-color:var(--border-strong)">
          <div style="display:flex; justify-content:space-between; margin-bottom:6px">
            <strong style="font-family:monospace; color:var(--accent-cyan)">bandas[${i}]</strong>
            <span class="xp-tag">Ranking #${b.ranking}</span>
          </div>
          <div style="font-family:monospace; font-size:0.84rem; display:grid; grid-template-columns:1fr 1fr; gap:4px">
            <span>.nome = "${b.nome}"</span>
            <span>.estilo = "${b.estilo}"</span>
            <span>.integrantes = ${b.integrantes}</span>
            <span>.ranking = ${b.ranking}</span>
          </div>
        </div>
      `).join("");
    };

    container.querySelector("#btnAddStruct").addEventListener("click", () => {
      this.rewardOnce(worldId, "Construtor de Structs utilizado!");
      if (bandas.length >= 5) bandas.shift();
      bandas.push({
        nome: (container.querySelector("#stNome").value || "SemNome").replace(/\s+/g, "_"),
        estilo: (container.querySelector("#stEstilo").value || "Pop").replace(/\s+/g, "_"),
        integrantes: parseInt(container.querySelector("#stInt").value, 10) || 1,
        ranking: parseInt(container.querySelector("#stRank").value, 10) || (bandas.length + 1)
      });
      renderStructs();
    });

    renderStructs();
  },

  // --------------------------------------------------------------------------
  // 8. SIMULADOR DE ARQUIVOS EM DISCO (RAM <-> HD: W, A, R)
  // --------------------------------------------------------------------------
  "sim-files"(container, worldId) {
    let diskLines = ["21 34 65 233 21"];

    container.innerHTML = `
      <div class="sim-container">
        <div class="sim-header">
          <div>
            <h3>💾 Simulador RAM ↔ Disco Rígido: <code>fopen("dados.txt", modo)</code></h3>
            <p>Veja na prática por que <code>"w"</code> apaga e recria o arquivo, <code>"a"</code> adiciona ao final e <code>"r"</code> lê e conta os pares (Avaliação III)!</p>
          </div>
          <span class="xp-tag">+25 XP ao operar arquivo</span>
        </div>

        <div class="sim-split">
          <div class="sim-controls-card">
            <div class="sim-controls-row">
              <div class="sim-input-group">
                <label>Modo do fopen()</label>
                <select id="fileMode" class="sim-select">
                  <option value="w">"w" — Write (Cria / Sobrescreve do zero!)</option>
                  <option value="a">"a" — Append (Adiciona no final do arquivo)</option>
                  <option value="r">"r" — Read (Ler números e contar pares - Av. III)</option>
                </select>
              </div>
              <div class="sim-input-group">
                <label>Dados para fprintf</label>
                <input type="text" id="fileData" class="sim-input" value="10 42 77" style="width:155px" />
              </div>
            </div>
            <button class="btn-primary" id="btnExecFile">⚡ Executar fopen → operação → fclose</button>
            <pre class="code-block" id="fileCode" style="margin-top:14px"></pre>
          </div>

          <div class="sim-visual-card">
            <span class="terminal-title">💽 Arquivo Físico no Disco: <code>dados.txt</code></span>
            <div class="code-block" id="diskContent" style="min-height:82px; color:#fbbf24; border-color:rgba(251,191,36,0.35)"></div>

            <span class="terminal-title" style="margin-top:14px">🖥️ Saída na main() / Console</span>
            <div class="terminal-output" id="fileOut"></div>
          </div>
        </div>
      </div>
    `;

    const updateDiskView = () => {
      container.querySelector("#diskContent").textContent =
        diskLines.length ? diskLines.join("\n") : "(arquivo vazio)";
    };

    const exec = (clicked) => {
      if (clicked) this.rewardOnce(worldId, "Simulador de Arquivos dominado!");
      const mode = container.querySelector("#fileMode").value;
      const payload = container.querySelector("#fileData").value.trim() || "0";
      const codeEl = container.querySelector("#fileCode");
      const outEl = container.querySelector("#fileOut");

      if (mode === "w") {
        diskLines = [payload];
        codeEl.textContent =
`FILE *arq = fopen("dados.txt", "w"); // Apaga conteúdo antigo!
if (arq == NULL) return 1;
fprintf(arq, "%s\\n", "${payload}");
fclose(arq);`;
        outEl.textContent = `Modo "w": O conteúdo anterior foi apagado e "${payload}" foi gravado com sucesso!`;
      } else if (mode === "a") {
        diskLines.push(payload);
        codeEl.textContent =
`FILE *arq = fopen("dados.txt", "a"); // Mantém tudo e vai pro fim!
if (arq == NULL) return 1;
fprintf(arq, "%s\\n", "${payload}");
fclose(arq);`;
        outEl.textContent = `Modo "a": Linha "${payload}" adicionada no final de dados.txt sem perder os dados anteriores!`;
      } else {
        const allNums = diskLines.join(" ").split(/\s+/).filter(Boolean).map(Number).filter(n => !isNaN(n));
        const pares = allNums.filter(n => n % 2 === 0);
        codeEl.textContent =
`// Avaliação III - Questão 02: int leitura()
FILE *arq = fopen("dados.txt", "r");
int num, qtdPares = 0;
while (fscanf(arq, "%d", &num) != EOF) {
    if (num % 2 == 0) qtdPares++;
}
fclose(arq);`;
        outEl.textContent =
          `Lidos de dados.txt: ${allNums.join(", ") || "(nenhum número)"}\n` +
          `Quantidade de pares retornada para a main(): ${pares.length} (${pares.join(", ") || "nenhum"})`;
      }
      updateDiskView();
    };

    container.querySelector("#btnExecFile").addEventListener("click", () => exec(true));
    updateDiskView();
    container.querySelector("#fileCode").textContent =
      `// Escolha "w", "a" ou "r" e clique em Executar para ver o efeito em dados.txt!`;
    container.querySelector("#fileOut").textContent =
      `dados.txt iniciou com os 5 números da Avaliação III: 21 34 65 233 21`;
  }
};
