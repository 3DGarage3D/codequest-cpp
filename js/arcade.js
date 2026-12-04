// ============================================================================
// ARCADE C — OS 3 PROJETOS PRÁTICOS DA DISCIPLINA JOGÁVEIS NO NAVEGADOR
// 1) Jogo da Velha 3x3 (Single vs Máquina rand() ou Multiplayer)
// 2) 8-Puzzle [W][A][S][D] (Prof. Fábiner — int tabuleiro[3][3], i_0, j_0)
// 3) Trabalho Final — Jogo Labirinto O -> X desviando de '#'
// ============================================================================

window.ARCADE_C = {
  currentGame: "ttt",
  keyHandler: null,

  cleanupKeys() {
    if (this.keyHandler) {
      window.removeEventListener("keydown", this.keyHandler);
      this.keyHandler = null;
    }
  },

  render(container, onBack) {
    this.cleanupKeys();

    container.innerHTML = `
      <div class="world-header-card">
        <div class="world-header-left">
          <div class="world-big-icon">🕹️</div>
          <div>
            <span class="world-level-tag">Aprender Jogando • Matrizes, Laços e Condicionais na Prática</span>
            <h2>Arcade C — Os Jogos Reais dos Materiais</h2>
            <p>Jogue os 3 projetos clássicos da disciplina pelo teclado ou celular enquanto acompanha as variáveis e a matriz em C mudando ao vivo!</p>
          </div>
        </div>
        <button class="btn-secondary" id="btnExitArcade">← Voltar ao Mapa</button>
      </div>

      <div class="arcade-tabs">
        <button class="station-tab ${this.currentGame === "ttt" ? "active" : ""}" data-game="ttt">
          ❌⭕ 1. Jogo da Velha 3x3
        </button>
        <button class="station-tab ${this.currentGame === "puzzle" ? "active" : ""}" data-game="puzzle">
          🧩 2. 8-Puzzle [W][A][S][D]
        </button>
        <button class="station-tab ${this.currentGame === "maze" ? "active" : ""}" data-game="maze">
          🧭 3. Labirinto (O → X)
        </button>
      </div>

      <div id="arcadeGameMount"></div>
    `;

    container.querySelector("#btnExitArcade").addEventListener("click", () => {
      this.cleanupKeys();
      onBack();
    });

    container.querySelectorAll(".arcade-tabs .station-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        this.currentGame = btn.dataset.game;
        this.render(container, onBack);
      });
    });

    const mount = container.querySelector("#arcadeGameMount");
    if (this.currentGame === "ttt") this.mountTicTacToe(mount);
    else if (this.currentGame === "puzzle") this.mount8Puzzle(mount);
    else this.mountMaze(mount);
  },

  // --------------------------------------------------------------------------
  // JOGO 1: JOGO DA VELHA (char tab[3][3], contador, verifica(), IA rand())
  // --------------------------------------------------------------------------
  mountTicTacToe(mount) {
    let tab = [
      [" ", " ", " "],
      [" ", " ", " "],
      [" ", " ", " "]
    ];
    let contador = 0;
    let vsCpu = true;
    let gameOver = false;
    let statusMsg = "Vez do Jogador 1 ('X') — contador = 0 (par)";
    let winRule = "// Nenhuma das 8 condições de verifica() bateu ainda";

    mount.innerHTML = `
      <div class="sim-container">
        <div class="sim-header">
          <div>
            <h3>❌⭕ Jogo da Velha — <code>char tabuleiro[3][3]</code></h3>
            <p>Baseado em <code>Jogo da Velha final questões.cpp</code> (inclui o Desafio Questão 07 contra a máquina com <code>rand()%3</code>!)</p>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap">
            <select id="tttMode" class="sim-select">
              <option value="cpu">1 - Single Player (vs Máquina rand())</option>
              <option value="2p">2 - Multi Player (Jogador 1 vs 2)</option>
            </select>
            <button class="btn-secondary" id="btnTttReset">↺ Reiniciar</button>
          </div>
        </div>

        <div class="sim-split">
          <div class="sim-visual-card" style="text-align:center">
            <div id="tttBanner" class="feedback-banner ok" style="margin-top:0; margin-bottom:12px"></div>
            <div class="arcade-board-ttt" id="tttGrid"></div>
          </div>

          <div class="sim-controls-card">
            <span class="terminal-title">🧠 Variáveis Globais / Estado em C</span>
            <div class="mem-boxes-row" id="tttMem"></div>
            <pre class="code-block" id="tttCode"></pre>
          </div>
        </div>
      </div>
    `;

    const checkWin = () => {
      for (let i = 0; i < 3; i++) {
        if (tab[i][0] !== " " && tab[i][0] === tab[i][1] && tab[i][1] === tab[i][2]) {
          winRule = `if (tab[${i}][0] == tab[${i}][1] && tab[${i}][1] == tab[${i}][2]) return 1; // Linha ${i}!`;
          return true;
        }
        if (tab[0][i] !== " " && tab[0][i] === tab[1][i] && tab[1][i] === tab[2][i]) {
          winRule = `if (tab[0][${i}] == tab[1][${i}] && tab[1][${i}] == tab[2][${i}]) return 1; // Coluna ${i}!`;
          return true;
        }
      }
      if (tab[0][0] !== " " && tab[0][0] === tab[1][1] && tab[1][1] === tab[2][2]) {
        winRule = `if (tab[0][0] == tab[1][1] && tab[1][1] == tab[2][2]) return 1; // Diagonal Principal!`;
        return true;
      }
      if (tab[0][2] !== " " && tab[0][2] === tab[1][1] && tab[1][1] === tab[2][0]) {
        winRule = `if (tab[0][2] == tab[1][1] && tab[1][1] == tab[2][0]) return 1; // Diagonal Secundária!`;
        return true;
      }
      return false;
    };

    const cpuPlay = () => {
      if (gameOver || contador >= 9) return;
      const livres = [];
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < 3; j++)
          if (tab[i][j] === " ") livres.push([i, j]);
      if (!livres.length) return;
      const [r, c] = livres[Math.floor(Math.random() * livres.length)];
      playAt(r, c, true);
    };

    const playAt = (r, c, fromCpu = false) => {
      if (gameOver || tab[r][c] !== " ") return;
      const mark = contador % 2 === 0 ? "X" : "O";
      tab[r][c] = mark;

      if (checkWin()) {
        gameOver = true;
        const winner = (contador % 2) + 1;
        statusMsg = `🏆 Jogador ${winner} ('${mark}') Venceu! verifica() retornou 1!`;
        if (winner === 1 && typeof window.awardOnce === "function") {
          window.awardOnce("arcade_ttt_win", 35, "Venceu no Jogo da Velha 3x3!");
          if (typeof window.launchConfetti === "function") window.launchConfetti();
        }
        draw();
        return;
      }

      contador++;
      if (contador === 9) {
        gameOver = true;
        statusMsg = "🤝 Jogo Empatou! (contador chegou a 9 sem vencedor)";
        draw();
        return;
      }

      const prox = (contador % 2) + 1;
      const proxMark = contador % 2 === 0 ? "X" : "O";
      statusMsg = `Vez do Jogador ${prox} ('${proxMark}') — contador = ${contador} (${contador % 2 === 0 ? "par" : "ímpar"})`;
      draw();

      if (vsCpu && !fromCpu && contador % 2 === 1 && !gameOver) {
        setTimeout(cpuPlay, 280);
      }
    };

    const draw = () => {
      mount.querySelector("#tttBanner").textContent = statusMsg;
      const grid = mount.querySelector("#tttGrid");
      let html = "";
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          const v = tab[i][j];
          const cls = v === "X" ? "x-mark" : (v === "O" ? "o-mark" : "");
          html += `
            <button class="ttt-cell ${cls}" data-i="${i}" data-j="${j}" ${gameOver || v !== " " ? "disabled" : ""}>
              <span>${v === " " ? "" : v}</span>
              <small style="font-size:0.65rem; color:var(--text-secondary); font-weight:500">[${i}][${j}]</small>
            </button>
          `;
        }
      }
      grid.innerHTML = html;

      grid.querySelectorAll(".ttt-cell").forEach(btn => {
        btn.addEventListener("click", () => {
          playAt(parseInt(btn.dataset.i, 10), parseInt(btn.dataset.j, 10));
        });
      });

      mount.querySelector("#tttMem").innerHTML = `
        <div class="mem-box highlight"><div class="mem-box-type">int</div><div class="mem-box-name">contador</div><div class="mem-box-val">${contador}</div></div>
        <div class="mem-box"><div class="mem-box-type">vez</div><div class="mem-box-name">contador%2+1</div><div class="mem-box-val">${Math.min(2, (contador % 2) + 1)}</div></div>
        <div class="mem-box"><div class="mem-box-type">int</div><div class="mem-box-name">verifica()</div><div class="mem-box-val">${gameOver && contador < 9 ? 1 : 0}</div></div>
      `;

      const matStr = tab.map(r => `  {'${r[0]}', '${r[1]}', '${r[2]}'}`).join(",\n");
      mount.querySelector("#tttCode").textContent =
`char tabuleiro[3][3] = {
${matStr}
};

// Verificação de vitória em C:
${winRule}`;
      if (typeof window.highlightAllCode === "function") window.highlightAllCode(mount);
    };

    const reset = () => {
      tab = [[" ", " ", " "], [" ", " ", " "], [" ", " ", " "]];
      contador = 0;
      gameOver = false;
      winRule = "// Nenhuma das 8 condições de verifica() bateu ainda";
      statusMsg = "Vez do Jogador 1 ('X') — contador = 0 (par)";
      draw();
    };

    mount.querySelector("#btnTttReset").addEventListener("click", reset);
    mount.querySelector("#tttMode").addEventListener("change", (e) => {
      vsCpu = e.target.value === "cpu";
      reset();
    });

    draw();
  },

  // --------------------------------------------------------------------------
  // JOGO 2: 8-PUZZLE [W][A][S][D] (8puzzle final exemplo.cpp)
  // --------------------------------------------------------------------------
  mount8Puzzle(mount) {
    let tab = [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 0]
    ];
    let i0 = 2, j0 = 2;
    let movimentos = 0;
    let solved = false;

    const findZero = () => {
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < 3; j++)
          if (tab[i][j] === 0) { i0 = i; j0 = j; }
    };

    // Aplica exatamente a lógica do Prof. Fábiner em 8puzzle final exemplo.cpp!
    const applyCmd = (cmd, countMove = true) => {
      findZero();
      let moved = false;
      if (cmd === "W" && i0 < 2) {
        const aux = tab[i0 + 1][j0];
        tab[i0 + 1][j0] = 0;
        tab[i0][j0] = aux;
        moved = true;
      } else if (cmd === "S" && i0 > 0) {
        const aux = tab[i0 - 1][j0];
        tab[i0 - 1][j0] = 0;
        tab[i0][j0] = aux;
        moved = true;
      } else if (cmd === "A" && j0 < 2) {
        const aux = tab[i0][j0 + 1];
        tab[i0][j0 + 1] = 0;
        tab[i0][j0] = aux;
        moved = true;
      } else if (cmd === "D" && j0 > 0) {
        const aux = tab[i0][j0 - 1];
        tab[i0][j0 - 1] = 0;
        tab[i0][j0] = aux;
        moved = true;
      }
      findZero();
      if (moved && countMove) {
        movimentos++;
        checkOrdered();
      }
      return moved;
    };

    const shuffle = (steps = 18) => {
      tab = [[1, 2, 3], [4, 5, 6], [7, 8, 0]];
      const dirs = ["W", "A", "S", "D"];
      let done = 0;
      while (done < steps) {
        if (applyCmd(dirs[Math.floor(Math.random() * 4)], false)) done++;
      }
      movimentos = 0;
      solved = false;
      draw();
    };

    const checkOrdered = () => {
      let l = 1;
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          if (i === 2 && j === 2) continue;
          if (tab[i][j] === l) l++;
        }
      }
      if (l === 9 && tab[2][2] === 0) {
        solved = true;
        if (typeof window.awardOnce === "function") {
          window.awardOnce("arcade_8puzzle_win", 50, "Resolveu o 8-Puzzle em C!");
        }
        if (typeof window.launchConfetti === "function") window.launchConfetti();
      }
    };

    mount.innerHTML = `
      <div class="sim-container">
        <div class="sim-header">
          <div>
            <h3>🧩 8-Puzzle — <code>int tabuleiro[3][3]</code> (<code>8puzzle final exemplo.cpp</code>)</h3>
            <p>Ordene de <code>[1]</code> a <code>[8]</code> deixando o espaço vazio <code>[ ]</code> no canto inferior direito! Clique nas peças vizinhas ou use <code>W A S D</code>.</p>
          </div>
          <div style="display:flex; gap:8px">
            <button class="btn-secondary" id="btnPuzEasy">🎲 Embaralhar Fácil</button>
            <button class="btn-secondary" id="btnPuzHard">🔥 Embaralhar Médio</button>
          </div>
        </div>

        <div class="sim-split">
          <div class="sim-visual-card" style="text-align:center">
            <div id="puzBanner" class="feedback-banner ok" style="margin-top:0; margin-bottom:12px"></div>
            <div class="arcade-board-ttt" id="puzGrid"></div>
            <div>
              <div class="wasd-pad">
                <span></span>
                <button class="wasd-btn" data-k="W">W</button>
                <span></span>
                <button class="wasd-btn" data-k="A">A</button>
                <button class="wasd-btn" data-k="S">S</button>
                <button class="wasd-btn" data-k="D">D</button>
              </div>
            </div>
          </div>

          <div class="sim-controls-card">
            <span class="terminal-title">🧠 Variáveis do Código do Prof. Fábiner</span>
            <div class="mem-boxes-row" id="puzMem"></div>
            <pre class="code-block" id="puzCode"></pre>
          </div>
        </div>
      </div>
    `;

    const draw = () => {
      const banner = mount.querySelector("#puzBanner");
      banner.textContent = solved
        ? `🎉 Ganhou em ${movimentos} movimentos!! testaOrdem() retornou 1!`
        : `Movimentos: ${movimentos} | Posição do vazio (0): i_0=${i0}, j_0=${j0}`;

      const grid = mount.querySelector("#puzGrid");
      let html = "";
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          const val = tab[i][j];
          html += `
            <button class="puzzle-tile ${val === 0 ? "empty-slot" : ""}" data-i="${i}" data-j="${j}">
              <span>${val === 0 ? "" : val}</span>
              <small style="font-size:0.62rem; color:var(--text-secondary)">[${i}][${j}]</small>
            </button>
          `;
        }
      }
      grid.innerHTML = html;

      // Clicar diretamente na peça vizinha do espaço vazio também move!
      grid.querySelectorAll(".puzzle-tile").forEach(tile => {
        tile.addEventListener("click", () => {
          const ti = parseInt(tile.dataset.i, 10);
          const tj = parseInt(tile.dataset.j, 10);
          if (ti === i0 + 1 && tj === j0) { applyCmd("W"); draw(); }
          else if (ti === i0 - 1 && tj === j0) { applyCmd("S"); draw(); }
          else if (ti === i0 && tj === j0 + 1) { applyCmd("A"); draw(); }
          else if (ti === i0 && tj === j0 - 1) { applyCmd("D"); draw(); }
        });
      });

      mount.querySelector("#puzMem").innerHTML = `
        <div class="mem-box highlight"><div class="mem-box-name">i_0</div><div class="mem-box-val">${i0}</div></div>
        <div class="mem-box highlight"><div class="mem-box-name">j_0</div><div class="mem-box-val">${j0}</div></div>
        <div class="mem-box"><div class="mem-box-name">movimentos</div><div class="mem-box-val">${movimentos}</div></div>
        <div class="mem-box"><div class="mem-box-name">testaOrdem()</div><div class="mem-box-val">${solved ? 1 : 0}</div></div>
      `;

      mount.querySelector("#puzCode").textContent =
`int tabuleiro[3][3] = {
  {${tab[0].join(", ")}},
  {${tab[1].join(", ")}},
  {${tab[2].join(", ")}}
};

// Troca com variável auxiliar 'aux' ao mover:
aux = tabuleiro[i_0][j_0]; // guarda e troca com 0!`;
      if (typeof window.highlightAllCode === "function") window.highlightAllCode(mount);
    };

    mount.querySelectorAll(".wasd-btn").forEach(b => {
      b.addEventListener("click", () => {
        applyCmd(b.dataset.k);
        draw();
      });
    });

    mount.querySelector("#btnPuzEasy").addEventListener("click", () => shuffle(8));
    mount.querySelector("#btnPuzHard").addEventListener("click", () => shuffle(26));

    this.keyHandler = (e) => {
      const k = e.key.toUpperCase();
      if (["W", "A", "S", "D"].includes(k)) {
        applyCmd(k);
        draw();
      }
    };
    window.addEventListener("keydown", this.keyHandler);

    shuffle(10);
  },

  // --------------------------------------------------------------------------
  // JOGO 3: LABIRINTO O -> X (Trabalho Final - Jogo Labirinto.pdf)
  // --------------------------------------------------------------------------
  mountMaze(mount) {
    const ROWS = 8, COLS = 10;
    let mapa = [];
    let pI = 0, pJ = 0;
    let state = "playing"; // "playing" | "won" | "lost"

    const generateSolvableMaze = () => {
      mapa = Array.from({ length: ROWS }, () => Array(COLS).fill(" "));
      // Cria um caminho garantido de (0,0) até (ROWS-1, COLS-1)
      const safe = new Set(["0,0", `${ROWS - 1},${COLS - 1}`]);
      let ci = 0, cj = 0;
      while (ci < ROWS - 1 || cj < COLS - 1) {
        if (ci === ROWS - 1) cj++;
        else if (cj === COLS - 1) ci++;
        else if (Math.random() < 0.5) ci++;
        else cj++;
        safe.add(`${ci},${cj}`);
      }
      // Preenche '#' aleatórios fora do caminho garantido
      for (let i = 0; i < ROWS; i++) {
        for (let j = 0; j < COLS; j++) {
          if (!safe.has(`${i},${j}`) && Math.random() < 0.34) {
            mapa[i][j] = "#";
          }
        }
      }
      pI = 0;
      pJ = 0;
      mapa[ROWS - 1][COLS - 1] = "X";
      state = "playing";
    };

    const movePlayer = (dir) => {
      if (state !== "playing") return;
      let ni = pI, nj = pJ;
      if (dir === "W") ni--;
      else if (dir === "S") ni++;
      else if (dir === "A") nj--;
      else if (dir === "D") nj++;

      if (ni < 0 || ni >= ROWS || nj < 0 || nj >= COLS) return;

      if (mapa[ni][nj] === "#") {
        pI = ni; pJ = nj;
        state = "lost";
      } else if (ni === ROWS - 1 && nj === COLS - 1) {
        pI = ni; pJ = nj;
        state = "won";
        if (typeof window.awardOnce === "function") {
          window.awardOnce("arcade_maze_win", 45, "Venceu o Trabalho Final do Labirinto!");
        }
        if (typeof window.launchConfetti === "function") window.launchConfetti();
      } else {
        pI = ni; pJ = nj;
      }
      draw();
    };

    mount.innerHTML = `
      <div class="sim-container">
        <div class="sim-header">
          <div>
            <h3>🧭 Trabalho Final — Jogo Labirinto (<code>O</code> até <code>X</code> desviando de <code>#</code>)</h3>
            <p>Use <code>W</code> (cima), <code>A</code> (esquerda), <code>S</code> (baixo) e <code>D</code> (direita). Se encostar num obstáculo <code>#</code>, fim de jogo!</p>
          </div>
          <button class="btn-primary" id="btnNewMaze">🔄 Gerar Novo Tabuleiro</button>
        </div>

        <div class="sim-split">
          <div class="sim-visual-card" style="text-align:center">
            <div id="mazeStatus" class="feedback-banner ok" style="margin-top:0; margin-bottom:12px"></div>
            <div class="maze-grid" id="mazeGrid" style="grid-template-columns: repeat(${COLS}, 30px);"></div>
            <div>
              <div class="wasd-pad">
                <span></span>
                <button class="wasd-btn" data-m="W">W</button>
                <span></span>
                <button class="wasd-btn" data-m="A">A</button>
                <button class="wasd-btn" data-m="S">S</button>
                <button class="wasd-btn" data-m="D">D</button>
              </div>
            </div>
          </div>

          <div class="sim-controls-card">
            <span class="terminal-title">🧠 Coordenadas na Matriz <code>area[${ROWS}][${COLS}]</code></span>
            <div class="mem-boxes-row" id="mazeMem"></div>
            <pre class="code-block" id="mazeCode"></pre>
          </div>
        </div>
      </div>
    `;

    const draw = () => {
      const stEl = mount.querySelector("#mazeStatus");
      if (state === "won") {
        stEl.className = "feedback-banner ok";
        stEl.textContent = "🏆 Voce venceu o jogo! ('O' alcançou 'X'!)";
      } else if (state === "lost") {
        stEl.className = "feedback-banner err";
        stEl.textContent = "💥 Voce perdeu o jogo! Bateu no obstáculo '#' — clique em Gerar Novo Tabuleiro.";
      } else {
        stEl.className = "feedback-banner ok";
        stEl.textContent = `Leve 'O' [${pI}][${pJ}] até 'X' [${ROWS - 1}][${COLS - 1}] sem tocar em '#'!`;
      }

      let html = "";
      for (let i = 0; i < ROWS; i++) {
        for (let j = 0; j < COLS; j++) {
          if (i === pI && j === pJ) {
            html += `<div class="maze-cell maze-player">${state === "lost" ? "💥" : "O"}</div>`;
          } else if (i === ROWS - 1 && j === COLS - 1) {
            html += `<div class="maze-cell maze-goal">X</div>`;
          } else if (mapa[i][j] === "#") {
            html += `<div class="maze-cell maze-wall">#</div>`;
          } else {
            html += `<div class="maze-cell maze-floor">·</div>`;
          }
        }
      }
      mount.querySelector("#mazeGrid").innerHTML = html;

      mount.querySelector("#mazeMem").innerHTML = `
        <div class="mem-box highlight"><div class="mem-box-name">linhaO</div><div class="mem-box-val">${pI}</div></div>
        <div class="mem-box highlight"><div class="mem-box-name">colO</div><div class="mem-box-val">${pJ}</div></div>
        <div class="mem-box"><div class="mem-box-name">destino X</div><div class="mem-box-val">[${ROWS - 1}][${COLS - 1}]</div></div>
      `;

      mount.querySelector("#mazeCode").textContent =
`// Lógica central do Trabalho Final do Labirinto:
if (area[novaLin][novaCol] == '#') {
    printf("Voce perdeu o jogo!\\n");
} else if (area[novaLin][novaCol] == 'X') {
    printf("Voce venceu o jogo!\\n");
} else {
    area[linO][colO] = ' ';
    area[novaLin][novaCol] = 'O';
}`;
      if (typeof window.highlightAllCode === "function") window.highlightAllCode(mount);
    };

    mount.querySelector("#btnNewMaze").addEventListener("click", () => {
      generateSolvableMaze();
      draw();
    });

    mount.querySelectorAll("[data-m]").forEach(b => {
      b.addEventListener("click", () => movePlayer(b.dataset.m));
    });

    this.keyHandler = (e) => {
      const k = e.key.toUpperCase();
      if (["W", "A", "S", "D"].includes(k)) {
        movePlayer(k);
      }
    };
    window.addEventListener("keydown", this.keyHandler);

    generateSolvableMaze();
    draw();
  }
};
