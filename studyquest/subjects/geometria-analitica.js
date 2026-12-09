// ============================================================================
// MATÉRIA: GEOMETRIA ANALÍTICA — PROVA II (IFSC CHAPECÓ • PROFA. MARINA GEREMIA)
// Cobre 100% da Prova Antiga + Formulário + Flashcards + 8 Geradores + Lab 3D
// ============================================================================

(function () {
  const { M, H, STEPS } = window.SQ;

  const u1 = [3, -1, 1], v1 = [1, 2, 0], w1 = [2, 0, -1];
  const u1_plus_3v1 = M.add(u1, M.scale(3, v1)); // (6, 5, 1)
  const w1_minus_2u1 = M.sub(w1, M.scale(2, u1)); // (-4, 2, -3)

  window.SQ.registerSubject({
    id: "ga-prova2",
    icon: "📐",
    title: "Geometria Analítica — Prova II",
    subtitle: "Vetores, Produto Escalar, Vetorial, Misto, Áreas, Volumes e Gráfico 3D",
    heroTitle: "Revisão Intensiva — Prova II de Geometria Analítica 🚀",
    description:
      "Baseado 100% na Prova II da Profa. Marina Geremia (IFSC — Eng. de Controle e Automação): domine cada fórmula, refaça todas as 9 questões passo a passo, treine com números novos sem calculadora científica e teste-se em uma Prova Nova cronometrada!",

    formulaNote:
      "Na prova NÃO entra calculadora científica (apenas 4 operações) e as fórmulas gerais precisam estar na ponta da língua! Deixe raízes indicadas e simplificadas (ex.: √54 = 3√6).",

    studyPlan: [
      "<b>15 min — Formulário &amp; Flashcards:</b> decore as 6 chaves: <code>u·v = 0</code> (ortogonal), determinante <code>i, j, k</code> (vetorial = área), determinante 3×3 (misto = volume), área do triângulo <code>|AB×AC|/2</code>, volume do tetraedro <code>|(AB,AC,AD)|/6</code> e altura <code>h = |(AB,AC,AD)| / |base×base|</code>.",
      "<b>45 min — Prova Antiga (Questões 1 a 9):</b> faça no papel com lápis, digite sua resposta em cada item e só abra <i>Próximo passo</i> se travar.",
      "<b>25 min — Treino Infinito:</b> gere 2 ou 3 questões extras dos temas que valem mais pontos (Tetraedro, Vetor Ortogonal com Módulo, Achar α/m).",
      "<b>30 min — Prova Nova Cronometrada:</b> simule a prova real do zero sem olhar consulta e confira sua nota!"
    ],

    // ========================================================================
    // TÓPICOS & FORMULÁRIO COMPLETO
    // ========================================================================
    topics: [
      {
        icon: "🧭",
        title: "1. Vetores, Pontos, Operações e Módulo",
        questions: "Q1b, Q3, Q4, Q7, Q8 (a, b, c, d)",
        weight: "alto",
        summary: "Vetor definido por dois pontos (B − A), soma, multiplicação por escalar, equações vetoriais e norma |u|.",
        intuition: "Para ir do ponto A até o ponto B fazemos SEMPRE 'Fim menos Início': AB = B − A (e BA = A − B = −AB).",
        formulas: [
          {
            name: "Vetor entre dois pontos",
            html: `<span class="vec">AB</span> = B − A = (x<sub>B</sub> − x<sub>A</sub>, y<sub>B</sub> − y<sub>A</sub>, z<sub>B</sub> − z<sub>A</sub>)`,
            note: "Atenção à ordem! AB = B − A, enquanto BA = A − B."
          },
          {
            name: "Módulo (Norma / Comprimento)",
            html: `|${H.v("u")}| = √(x² + y² + z²) &nbsp; (em 2D: √(x² + y²))`,
            note: "O módulo é SEMPRE ≥ 0! Nunca existe vetor com módulo negativo."
          },
          {
            name: "Versor (vetor unitário de módulo 1)",
            html: `û = ${H.frac(H.v("u"), `|${H.v("u")}|`)} &nbsp;&nbsp; e vetor de módulo k: &nbsp; ±k · ${H.frac(H.v("u"), `|${H.v("u")}|`)}`,
            note: "Para ter módulo k > 0 na direção de u, divida u por |u| e multiplique por k."
          },
          {
            name: "Pontos nos Eixos Coordenados",
            html: `P ∈ Ox ⇒ (x, 0, 0) &nbsp;|&nbsp; P ∈ Oy ⇒ (0, y, 0) &nbsp;|&nbsp; P ∈ Oz ⇒ (0, 0, z)`,
            note: "Caiu na Q4: 'ponto C do eixo Oy' significa imediatamente C = (0, y, 0)!"
          }
        ],
        pitfalls: [
          "Fazer <code>A − B</code> quando o enunciado pede <code>AB</code> (lembre: <b>AB = B − A</b>!).",
          "Esquecer que <code>(−3)² = +9</code> dentro da raiz do módulo (todo quadrado de número real é positivo!).",
          "Cair na pegadinha de 'vetor de módulo −5' (Q6d): comprimento negativo <b>não existe</b>!"
        ]
      },
      {
        icon: "⚡",
        title: "2. Produto Escalar e Ortogonalidade (90°)",
        questions: "Q1a, Q1b, Q2, Q3",
        weight: "alto",
        summary: "Multiplica coordenada a coordenada e soma. O resultado é um NÚMERO (escalar). Testa ângulo reto (90°)!",
        intuition: "Viu as palavras 'ortogonais', 'perpendiculares' ou 'triângulo retângulo em A'? Pense automático: Produto Escalar = 0!",
        formulas: [
          {
            name: "Produto Escalar (u · v)",
            html: `${H.v("u")} · ${H.v("v")} = x₁x₂ + y₁y₂ + z₁z₂`,
            note: "Resultado é um NÚMERO real (pode ser positivo, zero ou negativo)."
          },
          {
            name: "Condição de Ortogonalidade (90°)",
            html: `${H.v("u")} ⊥ ${H.v("v")} &nbsp;⇔&nbsp; ${H.v("u")} · ${H.v("v")} = 0`,
            note: "Usado na Q2 para achar α."
          },
          {
            name: "Triângulo ABC Retângulo no Vértice A",
            html: `Â = 90° &nbsp;⇔&nbsp; <span class="vec">AB</span> · <span class="vec">AC</span> = 0`,
            note: "Ambos os vetores partem do vértice do ângulo reto (A)! Usado na Q3."
          }
        ],
        pitfalls: [
          "Confundir o resultado do produto escalar: ele devolve um <b>número</b> (ex.: <code>1</code> ou <code>−17</code>), NUNCA um vetor!",
          "No triângulo retângulo em A (Q3), testar <code>AB · BC = 0</code> em vez de <code>AB · AC = 0</code>. Os dois vetores têm que sair de <b>A</b>!"
        ]
      },
      {
        icon: "✖️",
        title: "3. Produto Vetorial, Vetor Ortogonal e Áreas",
        questions: "Q1c, Q1d, Q4, Q6 (a, b, c, d), Q7b",
        weight: "alto",
        summary: "Determinante simbólico com i, j, k. Devolve um VETOR simultaneamente ortogonal a u e v, cujo módulo dá a área!",
        intuition: "Precisa de um vetor perpendicular a DOIS vetores ao mesmo tempo (Q6) ou precisa da ÁREA de paralelogramo/triângulo (Q4, Q7b)? É Produto Vetorial u × v!",
        formulas: [
          {
            name: "Produto Vetorial (u × v)",
            html: `${H.v("u")} × ${H.v("v")} = ${H.det([["<b>i</b>", "<b>j</b>", "<b>k</b>"], ["x₁", "y₁", "z₁"], ["x₂", "y₂", "z₂"]])}`,
            note: "Resultado é um VETOR ortogonal tanto a u quanto a v! Confira fazendo (u×v)·u = 0 e (u×v)·v = 0."
          },
          {
            name: "Área do Paralelogramo e do Triângulo",
            html: `A<sub>paralelogramo</sub> = |${H.v("u")} × ${H.v("v")}| &nbsp;&nbsp;|&nbsp;&nbsp; A<sub>△ABC</sub> = ${H.frac(`|<span class="vec">AB</span> × <span class="vec">AC</span>|`, "2")}`,
            note: "O triângulo é metade do paralelogramo! Na Q4, A_△ = 15 ⇒ |AB × AC| = 30."
          }
        ],
        pitfalls: [
          "<b>Sinal da componente j:</b> na expansão por cofatores, o termo do meio (<b>j</b>) tem sinal <b>NEGATIVO (−j)</b>! Confira sempre no fim se <code>(u×v)·u = 0</code>.",
          "Esquecer de dividir por 2 na área do triângulo!"
        ]
      },
      {
        icon: "📦",
        title: "4. Produto Misto, Volumes e Altura do Tetraedro",
        questions: "Q1e, Q5, Q7 (a, b)",
        weight: "alto",
        summary: "Determinante 3×3 com três vetores. Seu módulo calcula volumes de paralelepípedos, cubos e tetraedros!",
        intuition: "Volume no espaço 3D = Produto Misto! Paralelepípedo/cubo usa o módulo puro; Tetraedro divide por 6.",
        formulas: [
          {
            name: "Produto Misto (u, v, w) = (u × v) · w",
            html: `(${H.v("u")}, ${H.v("v")}, ${H.v("w")}) = ${H.det([["x₁", "y₁", "z₁"], ["x₂", "y₂", "z₂"], ["x₃", "y₃", "z₃"]])}`,
            note: "Dica: se você já calculou u × v (como na Q1c), basta fazer (u × v) · w em 10 segundos!"
          },
          {
            name: "Volume do Paralelepípedo / Cubo",
            html: `V<sub>paralelepípedo</sub> = |(${H.v("u")}, ${H.v("v")}, ${H.v("w")})|`,
            note: "Volume é sempre positivo: tire o módulo (valor absoluto) do determinante! (Q5)"
          },
          {
            name: "Volume do Tetraedro ABCD",
            html: `V<sub>tetraedro</sub> = ${H.frac(`|(<span class="vec">AB</span>, <span class="vec">AC</span>, <span class="vec">AD</span>)|`, "6")}`,
            note: "Escolha um vértice origem (ex.: A) e monte os 3 vetores que saem dele: AB, AC, AD. (Q7a)"
          },
          {
            name: "Altura do Tetraedro relativa ao vértice C",
            html: `h<sub>C</sub> = ${H.frac(`3 · V<sub>tetraedro</sub>`, `A<sub>△ABD</sub>`)} = ${H.frac(`|(<span class="vec">AB</span>, <span class="vec">AC</span>, <span class="vec">AD</span>)|`, `|<span class="vec">AB</span> × <span class="vec">AD</span>|`)}`,
            note: "Como V = (1/3)·A_base·h, se a altura parte de C, a base oposta é o triângulo ABD! (Q7b)"
          }
        ],
        pitfalls: [
          "Deixar volume negativo (esqueceu as barras de módulo <code>|...|</code>).",
          "Na altura relativa ao vértice <b>C</b> (Q7b), usar a base errada! Se a altura sai de <b>C</b>, a base oposta é formada pelos <b>outros três pontos (A, B, D)</b>, logo divide por <code>|AB × AD|</code>!"
        ]
      },
      {
        icon: "📈",
        title: "5. Representação Gráfica de Pontos em ℝ³",
        questions: "Q9",
        weight: "médio",
        summary: "Como desenhar pontos P(x, y, z) no papel com régua usando os eixos Ox, Oy e Oz.",
        intuition: "Desenhe uma 'caixinha' (paralelepípedo) tracejada caminhando 1º no eixo x, 2º paralelo ao eixo y, e 3º subindo/descendo paralelo ao eixo z!",
        formulas: [
          {
            name: "Roteiro de 3 passos com a régua no papel",
            html: `1º Marque <b>x</b> no eixo Ox (frente = +, trás = −)<br>2º A partir dali, ande paralelo a Oy o valor de <b>y</b> (direita = +, esquerda = −) → chão P₀(x, y, 0)<br>3º A partir de P₀, suba (<b>z &gt; 0</b>) ou desça (<b>z &lt; 0</b>) verticalmente paralelo a Oz!`,
            note: "Veja todos os 5 pontos da Q9 desenhados na aba 🔬 Laboratório!"
          }
        ],
        pitfalls: [
          "Quando uma coordenada é <code>0</code> (ex.: <code>B(−2, 0, 2)</code> ou <code>D(−2, −3, 0)</code>), o ponto mora exatamente em cima de um dos planos coordenados (<code>xz</code> ou <code>xy</code>) — mais fácil ainda de desenhar!"
        ]
      }
    ],

    // ========================================================================
    // FLASHCARDS DE MEMORIZAÇÃO RÁPIDA
    // ========================================================================
    flashcards: [
      { topic: "Vetores", front: "Como calcular o vetor AB dados os pontos A e B?", back: "<b>AB = B − A</b> (sempre Fim menos Início!).<br>E atenção: BA = A − B = −AB." },
      { topic: "Eixos", front: "Como escrever um ponto genérico C que pertence ao eixo Oy?", back: "<b>C = (0, y, 0)</b><br>(No eixo Ox: (x,0,0); no eixo Oz: (0,0,z))." },
      { topic: "Ortogonalidade", front: "Qual é a condição para dois vetores a e b serem ortogonais (90°)?", back: "<b>a · b = 0</b><br>(O produto escalar entre eles tem que dar zero!)" },
      { topic: "Triângulo Retângulo", front: "Como impor que o triângulo ABC seja retângulo no vértice A?", back: "<b>AB · AC = 0</b><br>(Os dois vetores saem do vértice A do ângulo de 90°!)" },
      { topic: "Produto Vetorial", front: "Como encontrar um vetor simultaneamente ortogonal a u e a v?", back: "Calcule o <b>produto vetorial u × v</b> (determinante com i, j, k na 1ª linha). Qualquer múltiplo k(u × v) com k ≠ 0 também é ortogonal!" },
      { topic: "Teste Rápido", front: "Como conferir em 5 segundos na prova se você não errou sinal em w = u × v?", back: "Faça de cabeça <b>w · u</b> e <b>w · v</b>.<br>Os dois TÊM que dar <b>0</b>! Se não derem, revise o sinal do <b>−j</b>." },
      { topic: "Versor e Módulo", front: "Como achar um vetor na direção de w mas com módulo igual a k (k > 0)?", back: "<b>± k · (w / |w|)</b><br>Divide pelo módulo atual (vira tamanho 1) e multiplica por k!" },
      { topic: "Pegadinha", front: "Existe vetor ortogonal a u e v com módulo igual a −5?", back: "<b>NÃO EXISTE!</b><br>Módulo é comprimento (raiz quadrada de soma de quadrados), portanto é sempre <b>≥ 0</b>." },
      { topic: "Áreas", front: "Qual a fórmula da área do triângulo ABC em 3D?", back: "<b>Área = |AB × AC| / 2</b><br>(Metade do módulo do produto vetorial!)" },
      { topic: "Produto Misto", front: "Se você já calculou u × v, qual o jeito mais rápido de achar o produto misto (u, v, w)?", back: "<b>(u, v, w) = (u × v) · w</b><br>Basta fazer o produto escalar do vetor u×v com w!" },
      { topic: "Volumes", front: "Qual o volume do paralelepípedo (ou cubo) determinado por u, v, w?", back: "<b>V = |(u, v, w)|</b><br>(Módulo do produto misto — sempre positivo!)" },
      { topic: "Tetraedro", front: "Qual a fórmula do volume do tetraedro de vértices A, B, C, D?", back: "<b>V = |(AB, AC, AD)| / 6</b><br>(Um sexto do módulo do produto misto dos 3 vetores que saem de A!)" },
      { topic: "Altura do Tetraedro", front: "Qual a fórmula da altura do tetraedro ABCD relativa ao vértice C?", back: "<b>h<sub>C</sub> = |(AB, AC, AD)| / |AB × AD|</b><br>(Ou h<sub>C</sub> = 3·V / Área<sub>△ABD</sub> — a base oposta a C é o triângulo ABD!)" },
      { topic: "Raízes sem Calculadora", front: "Como simplificar √54 e √27 na mão (sem calculadora científica)?", back: "Fatore buscando quadrados perfeitos:<br>• 54 = 9 × 6 ⇒ <b>√54 = 3√6</b><br>• 27 = 9 × 3 ⇒ <b>√27 = 3√3</b>" }
    ],

    // ========================================================================
    // PROVA ANTIGA COMPLETA (QUESTÕES 1 A 9 — TODOS OS ITENS)
    // ========================================================================
    exam: {
      badge: "Prova Oficial Antiga • Profa. Marina Geremia",
      title: "Prova II — Geometria Analítica (IFSC Chapecó)",
      subtitle: "Duração: 2h • Calculadora apenas de 4 operações • Sem consulta — resolva item por item!",
      rules:
        "Permitido apenas lápis, caneta, borracha, régua e calculadora de 4 operações (sem calculadora científica e sem consulta). Fórmulas não dadas no enunciado devem ser sabidas pelo estudante!",
      questions: [
        // -------------------- QUESTÃO 1 --------------------
        {
          id: "q1",
          number: "1",
          points: "2,0 pts",
          topic: "Escalar, Vetorial e Misto",
          statementHtml: `Dados os vetores ${H.v("u")} = (3, −1, 1), ${H.v("v")} = (1, 2, 0) e ${H.v("w")} = (2, 0, −1). Calcule:`,
          items: [
            {
              id: "a",
              label: "a)",
              xp: 15,
              promptHtml: `${H.v("u")} · ${H.v("v")}`,
              answerHint: "Ex.: 1",
              answer: { type: "scalar", values: [1] },
              hints: ["Multiplique coordenada a coordenada: x₁x₂ + y₁y₂ + z₁z₂."],
              steps: STEPS.dot(u1, v1, "u", "v"),
              finalHtml: `1`
            },
            {
              id: "b",
              label: "b)",
              xp: 20,
              promptHtml: `(${H.v("u")} + 3${H.v("v")}) · (${H.v("w")} − 2${H.v("u")})`,
              answerHint: "Ex.: -17",
              answer: { type: "scalar", values: [-17] },
              hints: [
                "Primeiro descubra os dois vetores dentro dos parênteses: A = u + 3v e B = w − 2u.",
                "u + 3v = (3, −1, 1) + (3, 6, 0) = (6, 5, 1) e w − 2u = (2, 0, −1) − (6, −2, 2) = (−4, 2, −3)."
              ],
              steps: [
                `Calcule o 1º parêntese: 3${H.v("v")} = 3·(1, 2, 0) = (3, 6, 0) ⇒ ${H.v("u")} + 3${H.v("v")} = (3+3, −1+6, 1+0) = <b>(6, 5, 1)</b>`,
                `Calcule o 2º parêntese: 2${H.v("u")} = 2·(3, −1, 1) = (6, −2, 2) ⇒ ${H.v("w")} − 2${H.v("u")} = (2−6, 0−(−2), −1−2) = <b>(−4, 2, −3)</b>`,
                ...STEPS.dot(u1_plus_3v1, w1_minus_2u1, "A", "B")
              ],
              finalHtml: `−17`
            },
            {
              id: "c",
              label: "c)",
              xp: 25,
              promptHtml: `${H.v("u")} × ${H.v("v")}`,
              answerHint: "Ex.: (-2, 1, 7)",
              answer: { type: "vector", values: [[-2, 1, 7]] },
              hints: [
                "Monte o determinante 3×3 com i, j, k na 1ª linha, (3, −1, 1) na 2ª e (1, 2, 0) na 3ª.",
                "Não esqueça do sinal negativo na frente do cofator de j! Depois confira se o resultado multiplicado escalarmente por (1, 2, 0) dá zero."
              ],
              steps: [
                ...STEPS.cross(u1, v1, "u", "v"),
                `<i>Prova real rápida:</i> (−2, 1, 7)·(1, 2, 0) = −2 + 2 + 0 = 0 ✓ e (−2, 1, 7)·(3, −1, 1) = −6 − 1 + 7 = 0 ✓!`
              ],
              finalHtml: `(−2, 1, 7) &nbsp;ou&nbsp; −2<b>i</b> + <b>j</b> + 7<b>k</b>`
            },
            {
              id: "d",
              label: "d)",
              xp: 15,
              promptHtml: `|${H.v("u")} × ${H.v("v")}|`,
              answerHint: "Ex.: 3√6 ou sqrt(54)",
              answer: { type: "scalar", values: [Math.sqrt(54)] },
              hints: ["Use o vetor (−2, 1, 7) encontrado no item c) e tire a norma √(x² + y² + z²). Fatore 54 = 9 · 6!"],
              steps: [
                `Aproveitando o item c), temos ${H.v("u")} × ${H.v("v")} = (−2, 1, 7).`,
                ...STEPS.norm([-2, 1, 7], `${H.v("u")} × ${H.v("v")}`)
              ],
              finalHtml: `√54 = 3√6`
            },
            {
              id: "e",
              label: "e)",
              xp: 20,
              promptHtml: `(${H.v("u")}, ${H.v("v")}, ${H.v("w")})`,
              answerHint: "Ex.: -11",
              answer: { type: "scalar", values: [-11] },
              hints: ["Atalho de ouro: como (u, v, w) = (u × v) · w e você já tem u × v = (−2, 1, 7) do item c), basta fazer (−2, 1, 7) · (2, 0, −1)!"],
              steps: [
                `<b>Atalho usando o item c):</b> (${H.v("u")}, ${H.v("v")}, ${H.v("w")}) = (${H.v("u")} × ${H.v("v")}) · ${H.v("w")} = (−2, 1, 7) · (2, 0, −1) = (−2)(2) + (1)(0) + (7)(−1) = −4 + 0 − 7 = <b>−11</b>.`,
                ...STEPS.mixed(u1, v1, w1, "u", "v", "w")
              ],
              finalHtml: `−11`
            }
          ]
        },

        // -------------------- QUESTÃO 2 --------------------
        {
          id: "q2",
          number: "2",
          points: "1,0 pt",
          topic: "Ortogonalidade",
          statementHtml: `Qual deve ser o valor de α para que os vetores ${H.v("a")} = α<b>i</b> + 2<b>j</b> − 4<b>k</b> e ${H.v("b")} = 2<b>i</b> + (1 − 2α)<b>j</b> + 3<b>k</b> sejam ortogonais?`,
          items: [
            {
              id: "u",
              label: "",
              xp: 25,
              promptHtml: `Determine α:`,
              answerHint: "Ex.: -5",
              answer: { type: "scalar", values: [-5] },
              hints: [
                "Escreva na forma de coordenadas: a = (α, 2, −4) e b = (2, 1 − 2α, 3).",
                "Vetores ortogonais ⇔ a · b = 0. Monte a equação do 1º grau em α!"
              ],
              steps: [
                `Passando para coordenadas: ${H.v("a")} = (α, 2, −4) e ${H.v("b")} = (2, 1 − 2α, 3).`,
                `Condição de ortogonalidade: ${H.v("a")} · ${H.v("b")} = 0`,
                `α·(2) + 2·(1 − 2α) + (−4)·(3) = 0`,
                `2α + 2 − 4α − 12 = 0 ⇒ −2α − 10 = 0 ⇒ −2α = 10 ⇒ α = −5.`
              ],
              finalHtml: `α = −5`
            }
          ]
        },

        // -------------------- QUESTÃO 3 --------------------
        {
          id: "q3",
          number: "3",
          points: "1,0 pt",
          topic: "Triângulo Retângulo",
          statementHtml: `Dados os pontos A(m, 1, 0), B(m − 1, 2m, 2) e C(1, 3, −1), determine <i>m</i> de modo que o triângulo ABC seja retângulo em A.`,
          items: [
            {
              id: "u",
              label: "",
              xp: 30,
              promptHtml: `Valor de m:`,
              answerHint: "Ex.: 1",
              answer: { type: "scalar", values: [1] },
              hints: [
                "Se o triângulo é retângulo em A, o ângulo de 90° fica em A! Logo os vetores AB e AC são perpendiculares: AB · AC = 0.",
                "Calcule AB = B − A (repare que o 'm' da 1ª coordenada corta!) e AC = C − A."
              ],
              steps: [
                `Como o ângulo reto está no vértice <b>A</b>, devemos ter <span class="vec">AB</span> ⊥ <span class="vec">AC</span>, ou seja, <span class="vec">AB</span> · <span class="vec">AC</span> = 0.`,
                `<span class="vec">AB</span> = B − A = ((m − 1) − m, 2m − 1, 2 − 0) = <b>(−1, 2m − 1, 2)</b>`,
                `<span class="vec">AC</span> = C − A = (1 − m, 3 − 1, −1 − 0) = <b>(1 − m, 2, −1)</b>`,
                `Fazendo o produto escalar igual a zero:<br>(−1)(1 − m) + (2m − 1)(2) + (2)(−1) = 0`,
                `−1 + m + 4m − 2 − 2 = 0 ⇒ 5m − 5 = 0 ⇒ 5m = 5 ⇒ <b>m = 1</b>.`
              ],
              finalHtml: `m = 1`
            }
          ]
        },

        // -------------------- QUESTÃO 4 --------------------
        {
          id: "q4",
          number: "4",
          points: "1,1 pt",
          topic: "Área de Triângulo + Eixo Oy",
          statementHtml: `Dados os pontos A(2, 1, −1) e B(0, 2, 1), determine o ponto C do eixo <i>Oy</i> de modo que a área do triângulo ABC seja 15 u.a.`,
          items: [
            {
              id: "u",
              label: "",
              xp: 35,
              promptHtml: `Coordenada y do ponto C(0, y, 0) (aceita qualquer uma das duas raízes):`,
              note:
                "<b>Observação importante desta questão:</b> Com área = <code>15</code>, o discriminante dá <code>Δ = 28656 = 144·199</code>, gerando <code>y = (7 ± 3√199)/4</code> (deixe em forma de raiz na prova, pois não há calculadora científica!). Curiosidade: se na digitação da prova era para ser <code>1,5 u.a.</code>, a equação vira <code>2y² − 7y + 5 = 0</code> com raízes exatas <code>y = 1</code> e <code>y = 5/2</code>!",
              answerHint: "Ex.: (7+3√199)/4 ou (7-3√199)/4",
              answer: {
                type: "scalar",
                values: [(7 + 3 * Math.sqrt(199)) / 4, (7 - 3 * Math.sqrt(199)) / 4]
              },
              hints: [
                "Como C pertence ao eixo Oy, suas coordenadas x e z valem zero: C = (0, y, 0)!",
                "Monte AB = B − A = (−2, 1, 2) e AC = C − A = (−2, y − 1, 1), calcule AB × AC e aplique |AB × AC| / 2 = 15 (isto é, |AB × AC|² = 900)."
              ],
              steps: [
                `Como C ∈ eixo Oy, temos <b>C = (0, y, 0)</b>.`,
                `<span class="vec">AB</span> = B − A = (0−2, 2−1, 1−(−1)) = <b>(−2, 1, 2)</b><br><span class="vec">AC</span> = C − A = (0−2, y−1, 0−(−1)) = <b>(−2, y − 1, 1)</b>`,
                `Produto vetorial:<br><span class="vec">AB</span> × <span class="vec">AC</span> = ${H.det([["<b>i</b>", "<b>j</b>", "<b>k</b>"], [-2, 1, 2], [-2, "y−1", 1]])} = (1 − 2(y−1))<b>i</b> − (−2 − (−4))<b>j</b> + (−2(y−1) − (−2))<b>k</b> = <b>(3 − 2y, −2, 4 − 2y)</b>`,
                `Área = ${H.frac(`|<span class="vec">AB</span> × <span class="vec">AC</span>|`, "2")} = 15 ⇒ |<span class="vec">AB</span> × <span class="vec">AC</span>| = 30 ⇒ |<span class="vec">AB</span> × <span class="vec">AC</span>|² = 900`,
                `(3 − 2y)² + (−2)² + (4 − 2y)² = 900 ⇒ (9 − 12y + 4y²) + 4 + (16 − 16y + 4y²) = 900`,
                `8y² − 28y + 29 = 900 ⇒ 8y² − 28y − 871 = 0`,
                `Bhaskara: Δ = (−28)² − 4·(8)·(−871) = 784 + 27872 = 28656 = 144 × 199 ⇒ √Δ = 12√199`,
                `y = ${H.frac("28 ± 12√199", "16")} = <b>${H.frac("7 ± 3√199", "4")}</b>.`
              ],
              finalHtml: `C₁ = (0, ${H.frac("7 + 3√199", "4")}, 0) &nbsp;ou&nbsp; C₂ = (0, ${H.frac("7 − 3√199", "4")}, 0)`
            }
          ]
        },

        // -------------------- QUESTÃO 5 --------------------
        {
          id: "q5",
          number: "5",
          points: "1,0 pt",
          topic: "Volume com Produto Misto",
          statementHtml: `Qual o volume do cubo <i>(paralelepípedo reto)</i> formado pelos vetores <b>i</b>, −<b>j</b> e 2<b>k</b>?`,
          items: [
            {
              id: "u",
              label: "",
              xp: 20,
              promptHtml: `Volume (em u.v.):`,
              answerHint: "Ex.: 2",
              answer: { type: "scalar", values: [2] },
              hints: ["Escreva os três vetores em coordenadas: (1, 0, 0), (0, −1, 0) e (0, 0, 2). O volume é o módulo do determinante 3×3!"],
              steps: [
                `Os vetores são ${H.v("u")} = <b>i</b> = (1, 0, 0), ${H.v("v")} = −<b>j</b> = (0, −1, 0) e ${H.v("w")} = 2<b>k</b> = (0, 0, 2).`,
                `Produto misto: (${H.v("u")}, ${H.v("v")}, ${H.v("w")}) = ${H.det([[1, 0, 0], [0, -1, 0], [0, 0, 2]])} = 1 · (−1) · 2 = −2 (matriz diagonal: basta multiplicar a diagonal principal!).`,
                `Volume = |(${H.v("u")}, ${H.v("v")}, ${H.v("w")})| = |−2| = <b>2 u.v.</b>`
              ],
              finalHtml: `2 u.v.`
            }
          ]
        },

        // -------------------- QUESTÃO 6 --------------------
        {
          id: "q6",
          number: "6",
          points: "1,2 pt",
          topic: "Vetor Ortogonal & Versor",
          statementHtml: `Sejam os vetores ${H.v("u")} = (1, −1, −4) e ${H.v("v")} = (0, 1, −1). Determine um vetor, caso exista, que seja:`,
          items: [
            {
              id: "a",
              label: "a)",
              xp: 20,
              promptHtml: `Ortogonal a ${H.v("u")} e ${H.v("v")}:`,
              answerHint: "Ex.: (5, 1, 1)",
              answer: { type: "vector", values: [[5, 1, 1]], anyMultiple: true },
              hints: ["Todo vetor múltiplo não nulo de u × v é ortogonal simultaneamente a u e a v!"],
              steps: [
                ...STEPS.cross([1, -1, -4], [0, 1, -1], "u", "v"),
                `<i>Conferência:</i> (5, 1, 1)·(1, −1, −4) = 5 − 1 − 4 = 0 ✓ e (5, 1, 1)·(0, 1, −1) = 0 + 1 − 1 = 0 ✓!`
              ],
              finalHtml: `(5, 1, 1) &nbsp;(ou qualquer múltiplo k·(5, 1, 1) com k ≠ 0)`
            },
            {
              id: "b",
              label: "b)",
              xp: 20,
              promptHtml: `Ortogonal a ${H.v("u")} e ${H.v("v")} e módulo 1:`,
              answerHint: "Ex.: (5√3/9, √3/9, √3/9) ou (5/√27, 1/√27, 1/√27)",
              answer: {
                type: "vector",
                values: [[5 / Math.sqrt(27), 1 / Math.sqrt(27), 1 / Math.sqrt(27)]],
                anySign: true
              },
              hints: ["Calcule o módulo de w = (5, 1, 1) → |w| = √27 = 3√3, e divida cada coordenada por 3√3!"],
              steps: [
                `Seja ${H.v("w")} = ${H.v("u")} × ${H.v("v")} = (5, 1, 1). Seu módulo é |${H.v("w")}| = √(5² + 1² + 1²) = √(25 + 1 + 1) = √27 = <b>3√3</b>.`,
                `Para ter módulo 1 (versor), dividimos ${H.v("w")} por |${H.v("w")}|:<br>± ${H.frac("(5, 1, 1)", "3√3")}`,
                `Racionalizando (multiplicando em cima e embaixo por √3, pois 3√3 · √3 = 9):<br>± (${H.frac("5√3", "9")}, ${H.frac("√3", "9")}, ${H.frac("√3", "9")}).`
              ],
              finalHtml: `± (${H.frac("5√3", "9")}, ${H.frac("√3", "9")}, ${H.frac("√3", "9")})`
            },
            {
              id: "c",
              label: "c)",
              xp: 20,
              promptHtml: `Ortogonal a ${H.v("u")} e ${H.v("v")} e módulo 3:`,
              answerHint: "Ex.: (5√3/3, √3/3, √3/3)",
              answer: {
                type: "vector",
                values: [[(5 * Math.sqrt(3)) / 3, Math.sqrt(3) / 3, Math.sqrt(3) / 3]],
                anySign: true
              },
              hints: ["Basta multiplicar o vetor unitário (de módulo 1) do item b) por 3!"],
              steps: [
                `Multiplicando o versor do item b) por 3:<br>± 3 · ${H.frac("(5, 1, 1)", "3√3")} = ± ${H.frac("(5, 1, 1)", "√3")}`,
                `Racionalizando por √3:<br>± (${H.frac("5√3", "3")}, ${H.frac("√3", "3")}, ${H.frac("√3", "3")}).`
              ],
              finalHtml: `± (${H.frac("5√3", "3")}, ${H.frac("√3", "3")}, ${H.frac("√3", "3")})`
            },
            {
              id: "d",
              label: "d)",
              xp: 15,
              promptHtml: `Ortogonal a ${H.v("u")} e ${H.v("v")} e módulo −5 (digite <code>nao existe</code> se não existir):`,
              answerHint: "Ex.: nao existe",
              answer: { type: "text", values: ["nao existe", "não existe", "inexistente", "nenhum", "impossivel"] },
              hints: ["Qual é o menor valor possível para o módulo (comprimento) de um vetor?"],
              steps: [
                `O módulo de qualquer vetor é definido por |${H.v("w")}| = √(x² + y² + z²) ≥ 0.`,
                `Como comprimento nunca pode ser negativo, <b>não existe</b> vetor com módulo −5!`
              ],
              finalHtml: `Não existe (o módulo de um vetor é sempre ≥ 0).`
            }
          ]
        },

        // -------------------- QUESTÃO 7 --------------------
        {
          id: "q7",
          number: "7",
          points: "1,2 pt",
          topic: "Tetraedro: Volume e Altura",
          statementHtml: `Sejam A(1, 2, −1), B(5, 0, 1), C(2, −1, 1) e D(6, 1, −3) vértices de um tetraedro. Determine:`,
          items: [
            {
              id: "a",
              label: "a)",
              xp: 30,
              promptHtml: `O volume do tetraedro:`,
              answerHint: "Ex.: 6",
              answer: { type: "scalar", values: [6] },
              hints: [
                "Monte os 3 vetores que partem de A: AB = B − A, AC = C − A e AD = D − A.",
                "Calcule o produto misto (AB, AC, AD) pelo determinante 3×3 e aplique V = |(AB, AC, AD)| / 6!"
              ],
              steps: [
                `Fixando a origem em A(1, 2, −1):<br>• <span class="vec">AB</span> = B − A = (5−1, 0−2, 1−(−1)) = <b>(4, −2, 2)</b><br>• <span class="vec">AC</span> = C − A = (2−1, −1−2, 1−(−1)) = <b>(1, −3, 2)</b><br>• <span class="vec">AD</span> = D − A = (6−1, 1−2, −3−(−1)) = <b>(5, −1, −2)</b>`,
                ...STEPS.mixed([4, -2, 2], [1, -3, 2], [5, -1, -2], "AB", "AC", "AD"),
                `Volume do tetraedro: V = ${H.frac("|36|", "6")} = ${H.frac("36", "6")} = <b>6 u.v.</b>`
              ],
              finalHtml: `6 u.v.`
            },
            {
              id: "b",
              label: "b)",
              xp: 35,
              promptHtml: `A altura do tetraedro relativa ao vértice C:`,
              answerHint: "Ex.: 6/√11 ou 6√11/11",
              answer: { type: "scalar", values: [6 / Math.sqrt(11)] },
              hints: [
                "Se a altura sai do vértice C, a face da base oposta é o triângulo formado pelos OUTROS três pontos: A, B e D!",
                "Use h_C = |(AB, AC, AD)| / |AB × AD|. Você já sabe que |(AB, AC, AD)| = 36 do item a)!"
              ],
              steps: [
                `A altura relativa a <b>C</b> cai perpendicularmente sobre a base oposta <b>△ABD</b>. Pela fórmula: h<sub>C</sub> = ${H.frac(`|(<span class="vec">AB</span>, <span class="vec">AC</span>, <span class="vec">AD</span>)|`, `|<span class="vec">AB</span> × <span class="vec">AD</span>|`)}.`,
                `Calculando o produto vetorial da base <span class="vec">AB</span> = (4, −2, 2) com <span class="vec">AD</span> = (5, −1, −2):`,
                ...STEPS.cross([4, -2, 2], [5, -1, -2], "AB", "AD"),
                `Módulo da base (dica para fazer sem calculadora: coloque o 6 em evidência! (6, 18, 6) = 6·(1, 3, 1)):<br>|<span class="vec">AB</span> × <span class="vec">AD</span>| = 6 · √(1² + 3² + 1²) = <b>6√11</b>.`,
                `Substituindo na altura: h<sub>C</sub> = ${H.frac("36", "6√11")} = ${H.frac("6", "√11")} = <b>${H.frac("6√11", "11")} u.c.</b>`
              ],
              finalHtml: `${H.frac("6", "√11")} = ${H.frac("6√11", "11")} u.c.`
            }
          ]
        },

        // -------------------- QUESTÃO 8 --------------------
        {
          id: "q8",
          number: "8",
          points: "1,0 pt",
          topic: "Operações e Equação Vetorial em ℝ²",
          statementHtml: `Dados os vetores ${H.v("u")} = 2<b>i</b> − 3<b>j</b> e ${H.v("v")} = −2<b>i</b> + <b>j</b> e os pontos A(3, −1) e B(−1, 2). Calcule:`,
          items: [
            {
              id: "a",
              label: "a)",
              xp: 25,
              promptHtml: `Determine ${H.v("x")} tal que 3${H.v("x")} − (2${H.v("v")} − ${H.v("u")}) = ${H.frac("1", "3")}${H.v("x")} − 2(${H.v("u")} − 2${H.v("v")}):`,
              note:
                "<b>Nota sobre a impressão da prova:</b> no PDF original faltou o símbolo <code>x⃗</code> ao lado de <code>1/3</code> (não existe soma/subtração de escalar <code>1/3</code> com vetor!). Com <code>(1/3)x⃗</code> (isto é, <code>x⃗/3</code>), isole <code>x⃗</code> normalmente como numa equação do 1º grau.",
              answerHint: "Ex.: (-27/4, 45/8) ou (-6.75, 5.625)",
              answer: { type: "vector", values: [[-27 / 4, 45 / 8]] },
              hints: [
                "Isole x ANTES de substituir coordenadas! Passe (1/3)x para a esquerda e −(2v − u) para a direita.",
                "3x − (1/3)x = (8/3)x, e do outro lado: (2v − u) − 2u + 4v = −3u + 6v."
              ],
              steps: [
                `Em coordenadas 2D: ${H.v("u")} = (2, −3) e ${H.v("v")} = (−2, 1).`,
                `Isolando ${H.v("x")} algebricamente:<br>3${H.v("x")} − ${H.frac("1", "3")}${H.v("x")} = (2${H.v("v")} − ${H.v("u")}) − 2(${H.v("u")} − 2${H.v("v")})`,
                `${H.frac("8", "3")}${H.v("x")} = 2${H.v("v")} − ${H.v("u")} − 2${H.v("u")} + 4${H.v("v")} = −3${H.v("u")} + 6${H.v("v")}`,
                `Calculando −3${H.v("u")} + 6${H.v("v")} = −3(2, −3) + 6(−2, 1) = (−6, 9) + (−12, 6) = <b>(−18, 15)</b>.`,
                `${H.v("x")} = ${H.frac("3", "8")} · (−18, 15) = (${H.frac("−54", "8")}, ${H.frac("45", "8")}) = <b>(${H.frac("−27", "4")}, ${H.frac("45", "8")})</b>.`
              ],
              finalHtml: `${H.v("x")} = (${H.frac("−27", "4")}, ${H.frac("45", "8")})`
            },
            {
              id: "b",
              label: "b)",
              xp: 15,
              promptHtml: `<span class="vec">AB</span> − 2${H.v("u")}`,
              answerHint: "Ex.: (-8, 9)",
              answer: { type: "vector", values: [[-8, 9]] },
              hints: ["AB = B − A = (−1 − 3, 2 − (−1)) = (−4, 3). Depois subtraia 2u = (4, −6)."],
              steps: [
                `<span class="vec">AB</span> = B − A = (−1 − 3, 2 − (−1)) = <b>(−4, 3)</b>`,
                `2${H.v("u")} = 2·(2, −3) = <b>(4, −6)</b>`,
                `<span class="vec">AB</span> − 2${H.v("u")} = (−4 − 4, 3 − (−6)) = <b>(−8, 9)</b>.`
              ],
              finalHtml: `(−8, 9) &nbsp;ou&nbsp; −8<b>i</b> + 9<b>j</b>`
            },
            {
              id: "c",
              label: "c)",
              xp: 15,
              promptHtml: `|<span class="vec">BA</span> + 3${H.v("v")}|`,
              answerHint: "Ex.: 2",
              answer: { type: "scalar", values: [2] },
              hints: ["Atenção: agora é BA = A − B = (4, −3)! Some com 3v = (−6, 3) e tire o módulo."],
              steps: [
                `<span class="vec">BA</span> = A − B = (3 − (−1), −1 − 2) = <b>(4, −3)</b>`,
                `3${H.v("v")} = 3·(−2, 1) = <b>(−6, 3)</b>`,
                `<span class="vec">BA</span> + 3${H.v("v")} = (4 + (−6), −3 + 3) = <b>(−2, 0)</b>`,
                `|<span class="vec">BA</span> + 3${H.v("v")}| = √((−2)² + 0²) = √4 = <b>2</b>.`
              ],
              finalHtml: `2`
            },
            {
              id: "d",
              label: "d)",
              xp: 15,
              promptHtml: `|${H.v("u")} + ${H.v("v")}|`,
              answerHint: "Ex.: 2",
              answer: { type: "scalar", values: [2] },
              hints: ["Some u + v = (2 + (−2), −3 + 1) e calcule √(x² + y²)."],
              steps: [
                `${H.v("u")} + ${H.v("v")} = (2 − 2, −3 + 1) = <b>(0, −2)</b>`,
                `|${H.v("u")} + ${H.v("v")}| = √(0² + (−2)²) = √4 = <b>2</b>.`
              ],
              finalHtml: `2`
            }
          ]
        },

        // -------------------- QUESTÃO 9 --------------------
        {
          id: "q9",
          number: "9",
          points: "0,5 pt",
          topic: "Gráfico de Pontos 3D",
          statementHtml: `Represente graficamente os pontos A(2, 1, 3), B(−2, 0, 2), C(0, 2, 6), D(−2, −3, 0) e E(−2, 1, −3).`,
          items: [
            {
              id: "u",
              label: "",
              xp: 20,
              promptHtml: `Desenhe no papel com régua seguindo os 5 passos abaixo e confira o desenho 3D interativo na aba <b>🔬 Laboratório</b>!`,
              steps: [
                `<b>Prepare os eixos com régua:</b> trace <b>Oz</b> na vertical (para cima +), <b>Oy</b> na horizontal (para a direita +) e <b>Ox</b> inclinado ~45° para baixo/esquerda (para frente +; prolongue pontilhado para trás/direita como −x, para esquerda como −y e para baixo como −z).`,
                `<b>A(2, 1, 3):</b> ande +2 em Ox (frente), trace paralela a Oy andando +1 para a direita → chão (2, 1, 0); a partir dali, suba <b>+3</b> paralelo a Oz!`,
                `<b>B(−2, 0, 2):</b> y = 0 (está no plano xz!). Ande −2 em Ox (para trás), não ande nada em y, e suba <b>+2</b> paralelo a Oz.`,
                `<b>C(0, 2, 6):</b> x = 0 (está no plano yz!). Ande +2 em Oy (direita) e suba <b>+6</b> na vertical paralelo a Oz.`,
                `<b>D(−2, −3, 0):</b> z = 0 (está no chão xy!). Ande −2 em Ox (trás) e −3 paralelo a Oy (esquerda). Não sobe nem desce!`,
                `<b>E(−2, 1, −3):</b> ande −2 em Ox (trás), +1 paralelo a Oy (direita) → chão (−2, 1, 0); a partir dali, <b>desça 3 unidades</b> verticalmente (−z)!`
              ],
              finalHtml: `Os 5 pontos estão plotados com suas linhas tracejadas de construção na aba <b>🔬 Laboratório → Aba Pontos 3D (Q9)</b>!`
            }
          ]
        }
      ]
    },

    // ========================================================================
    // 8 GERADORES DE TREINO INFINITO (NÚMEROS LIMPOS SEM CALCULADORA CIENTÍFICA!)
    // ========================================================================
    generators: [
      {
        id: "g_dot_comb",
        title: "1. Produto Escalar & Combinação (Q1a/b)",
        make() {
          const u = M.rndVec(3, -3, 4), v = M.rndVec(3, -3, 4), w = M.rndVec(3, -3, 4);
          const k1 = M.rnd(2, 3), k2 = M.rnd(2, 3);
          const A = M.add(u, M.scale(k1, v));
          const B = M.sub(w, M.scale(k2, u));
          const res = M.dot(A, B);
          return {
            promptHtml: `Dados ${H.v("u")} = ${H.tuple(u)}, ${H.v("v")} = ${H.tuple(v)} e ${H.v("w")} = ${H.tuple(w)}, calcule (${H.v("u")} + ${k1}${H.v("v")}) · (${H.v("w")} − ${k2}${H.v("u")}):`,
            answerHint: "Número inteiro",
            answer: { type: "scalar", values: [res] },
            hints: [`Calcule primeiro A = u + ${k1}v e B = w − ${k2}u, depois faça A · B.`],
            steps: [
              `${H.v("u")} + ${k1}${H.v("v")} = ${H.tuple(u)} + ${H.tuple(M.scale(k1, v))} = <b>${H.tuple(A)}</b>`,
              `${H.v("w")} − ${k2}${H.v("u")} = ${H.tuple(w)} − ${H.tuple(M.scale(k2, u))} = <b>${H.tuple(B)}</b>`,
              ...STEPS.dot(A, B, "A", "B")
            ],
            finalHtml: `${H.n(res)}`
          };
        }
      },
      {
        id: "g_cross_norm",
        title: "2. Produto Vetorial u × v (Q1c/6a)",
        make() {
          let u = [0, 0, 0], v = [0, 0, 0], c = [0, 0, 0];
          while (M.norm2(c) === 0) {
            u = M.rndVec(3, -4, 4);
            v = M.rndVec(3, -4, 4);
            c = M.cross(u, v);
          }
          return {
            promptHtml: `Dados ${H.v("u")} = ${H.tuple(u)} e ${H.v("v")} = ${H.tuple(v)}, calcule o produto vetorial ${H.v("u")} × ${H.v("v")}:`,
            answerHint: "Ex.: (a, b, c)",
            answer: { type: "vector", values: [c] },
            hints: ["Monte o determinante com i, j, k na 1ª linha e lembre do sinal negativo em j! Confira depois se (u×v)·u = 0."],
            steps: STEPS.cross(u, v, "u", "v"),
            finalHtml: `${H.tuple(c)}`
          };
        }
      },
      {
        id: "g_ortho_alpha",
        title: "3. Achar α para Ortogonalidade (Q2)",
        make() {
          const alpha = M.rndNZ(-6, 6);
          const p = M.rndNZ(-3, 4), q = M.rndNZ(-3, 3), r = M.rndNZ(-4, 4), s = M.rndNZ(-3, 3);
          // Queremos a = (α, p, r) e b = (s, k - q*α, t) com a·b = 0 em alpha:
          // s*alpha + p*(k - q*alpha) + r*t = 0, com coef de alpha = s - p*q != 0
          let sCoef = s;
          if (sCoef - p * q === 0) sCoef += 1;
          const t = M.rndNZ(-3, 3);
          // Escolhemos p=1 ou 2 para k sair inteiro: se p=2, fazemos sCoef par ou ajustamos r*t
          const pClean = 1;
          const coefAlpha = sCoef - pClean * q || 2;
          const sFinal = coefAlpha + pClean * q;
          const k = -(sFinal * alpha - q * alpha + r * t);
          return {
            promptHtml: `Qual deve ser o valor de α para que ${H.v("a")} = (α, 1, ${H.n(r)}) e ${H.v("b")} = (${H.n(sFinal)}, ${H.n(k)} ${q < 0 ? "+ " + Math.abs(q) : "− " + q}α, ${H.n(t)}) sejam ortogonais?`,
            answerHint: "Ex.: -3",
            answer: { type: "scalar", values: [alpha] },
            hints: ["Impomos a · b = 0: multiplique coordenada a coordenada e resolva para α."],
            steps: [
              `Condição de ortogonalidade: ${H.v("a")} · ${H.v("b")} = 0`,
              `${H.p(sFinal)}α + 1·(${H.n(k)} ${q < 0 ? "+ " + Math.abs(q) : "− " + q}α) + ${H.p(r)}·${H.p(t)} = 0`,
              `${H.n(sFinal - q)}α + (${H.n(k + r * t)}) = 0 ⇒ ${H.n(sFinal - q)}α = ${H.n(-(k + r * t))} ⇒ <b>α = ${H.n(alpha)}</b>.`
            ],
            finalHtml: `α = ${H.n(alpha)}`
          };
        }
      },
      {
        id: "g_right_tri",
        title: "4. Triângulo Retângulo em A — achar m (Q3)",
        make() {
          const mAns = M.rnd(-4, 5);
          // Fazemos AB = (-1, 2m - a, b) e AC = (c, d, e) com (-1)*c + (2*mAns - a)*d + b*e = 0 (linear em m!)
          const a = M.rnd(0, 3), b = M.rndNZ(-3, 3), d = M.rndNZ(1, 3), e = M.rndNZ(-3, 3);
          const c = (2 * mAns - a) * d + b * e; // assim -c + (2m-a)d + be = 0 em m = mAns!
          // A = (m, a, 0), B = (m - 1, 2m, b), C = (m + c? não, se A=(0,a,0) não teria m; para A=(m,a,0) e C=(m_fixo?):
          // Se A=(1, a, 0), B=(0, 2m, b), C=(1+c, a+d, e) -> AB = (-1, 2m-a, b) e AC = (c, d, e)! Super limpo e linear!
          const A = [1, a, 0], C = [1 + c, a + d, e];
          return {
            promptHtml: `Dados A(1, ${H.n(a)}, 0), B(0, 2m, ${H.n(b)}) e C(${H.n(C[0])}, ${H.n(C[1])}, ${H.n(C[2])}), determine <i>m</i> para que o triângulo ABC seja retângulo em A:`,
            answerHint: "Ex.: 2",
            answer: { type: "scalar", values: [mAns] },
            hints: ["Triângulo retângulo em A ⇔ AB · AC = 0!"],
            steps: [
              `<span class="vec">AB</span> = B − A = (−1, 2m − ${H.p(a)}, ${H.n(b)})`,
              `<span class="vec">AC</span> = C − A = (${H.n(c)}, ${H.n(d)}, ${H.n(e)})`,
              `Impondo <span class="vec">AB</span> · <span class="vec">AC</span> = 0:<br>(−1)·${H.p(c)} + (2m − ${H.p(a)})·${H.p(d)} + ${H.p(b)}·${H.p(e)} = 0`,
              `${H.n(2 * d)}m + (${H.n(-c - a * d + b * e)}) = 0 ⇒ <b>m = ${H.n(mAns)}</b>.`
            ],
            finalHtml: `m = ${H.n(mAns)}`
          };
        }
      },
      {
        id: "g_tri_area",
        title: "5. Área de Triângulo ABC em 3D (Q4)",
        make() {
          let A, B, C, cr, n2 = 0;
          while (n2 === 0) {
            A = M.rndVec(3, -2, 3);
            B = M.rndVec(3, -2, 3);
            C = M.rndVec(3, -2, 3);
            cr = M.cross(M.sub(B, A), M.sub(C, A));
            n2 = M.norm2(cr);
          }
          const AB = M.sub(B, A), AC = M.sub(C, A);
          return {
            promptHtml: `Calcule a área do triângulo de vértices A${H.tuple(A)}, B${H.tuple(B)} e C${H.tuple(C)}:`,
            answerHint: "Ex.: √14/2 ou 3√2/2",
            answer: { type: "scalar", values: [Math.sqrt(n2) / 2] },
            hints: ["Calcule AB = B − A, AC = C − A, faça o produto vetorial AB × AC e divida o módulo por 2!"],
            steps: [
              `<span class="vec">AB</span> = B − A = <b>${H.tuple(AB)}</b> e <span class="vec">AC</span> = C − A = <b>${H.tuple(AC)}</b>`,
              ...STEPS.cross(AB, AC, "AB", "AC"),
              `|<span class="vec">AB</span> × <span class="vec">AC</span>| = √(${cr.map(x => `${H.p(x)}²`).join(" + ")}) = √${n2} = ${H.sqrt(n2)}`,
              `Área = ${H.frac(`|<span class="vec">AB</span> × <span class="vec">AC</span>|`, "2")} = <b>${H.sqrtOver(n2, 2)} u.a.</b>`
            ],
            finalHtml: `${H.sqrtOver(n2, 2)} u.a.`
          };
        }
      },
      {
        id: "g_ortho_mod",
        title: "6. Vetor Ortogonal com Módulo k (Q6b/c)",
        make() {
          // Escolhe u, v cujo u×v tenha norma inteira (ternas pitagóricas 3D: (1,2,2)->3, (2,3,6)->7, (1,4,8)->9, (0,3,4)->5)!
          const pairs = [
            { u: [2, -1, 0], v: [0, 2, -2], k: 6 }, // u×v = (2,4,4), |w|=6!
            { u: [1, 0, -2], v: [0, 1, -1], k: 3 }, // u×v = (2,1,1)? norm sqrt(6). Let's check:
            { u: [1, -2, 1], v: [2, -1, -1], k: 5 },
            { u: [0, 1, 0], v: [4, 0, -3], k: 10 }, // u×v = (-3,0,-4), |w|=5!
            { u: [1, 1, 0], v: [1, -1, 1], k: 3 }   // u×v = (1,-1,-2)
          ];
          const p = M.pick(pairs);
          const w = M.cross(p.u, p.v);
          const nw = M.norm(w);
          const ans = M.scale(p.k / nw, w);
          const n2 = M.norm2(w);
          return {
            promptHtml: `Determine um vetor simultaneamente ortogonal a ${H.v("u")} = ${H.tuple(p.u)} e ${H.v("v")} = ${H.tuple(p.v)} que tenha <b>módulo ${p.k}</b>:`,
            answerHint: "Ex.: (a, b, c)",
            answer: { type: "vector", values: [ans], anySign: true },
            hints: [`Ache w = u × v, calcule |w| = √${n2} = ${H.sqrt(n2)} e faça ± ${p.k} · w / |w|.`],
            steps: [
              ...STEPS.cross(p.u, p.v, "u", "v"),
              `Módulo de ${H.v("w")} = ${H.tuple(w)}: |${H.v("w")}| = √${n2} = <b>${H.sqrt(n2)}</b>`,
              `Multiplicando o versor por ${p.k}: ± ${p.k} · ${H.frac(H.tuple(w), H.sqrt(n2))}`
            ],
            finalHtml: Number.isInteger(nw)
              ? `± (${w.map(c => H.fracNum(c * p.k, nw)).join(", ")})`
              : `± ${H.frac(`${p.k} · ${H.tuple(w)}`, H.sqrt(n2))}`
          };
        }
      },
      {
        id: "g_tetra_vol",
        title: "7. Volume do Tetraedro ABCD (Q7a)",
        make() {
          let A, B, C, D, AB, AC, AD, mx = 0;
          while (mx === 0 || mx % 6 !== 0) {
            A = M.rndVec(3, -2, 2);
            B = M.rndVec(3, -3, 3);
            C = M.rndVec(3, -3, 3);
            D = M.rndVec(3, -3, 3);
            AB = M.sub(B, A); AC = M.sub(C, A); AD = M.sub(D, A);
            mx = M.mixed(AB, AC, AD);
          }
          const vol = Math.abs(mx) / 6;
          return {
            promptHtml: `Calcule o volume do tetraedro de vértices A${H.tuple(A)}, B${H.tuple(B)}, C${H.tuple(C)} e D${H.tuple(D)}:`,
            answerHint: "Ex.: 4",
            answer: { type: "scalar", values: [vol] },
            hints: ["Monte AB = B − A, AC = C − A e AD = D − A, calcule o determinante 3×3 e divida o módulo por 6!"],
            steps: [
              `<span class="vec">AB</span> = ${H.tuple(AB)}, &nbsp;<span class="vec">AC</span> = ${H.tuple(AC)}, &nbsp;<span class="vec">AD</span> = ${H.tuple(AD)}`,
              ...STEPS.mixed(AB, AC, AD, "AB", "AC", "AD"),
              `Volume: V = ${H.frac(`|${H.n(mx)}|`, "6")} = <b>${H.n(vol)} u.v.</b>`
            ],
            finalHtml: `${H.n(vol)} u.v.`
          };
        }
      },
      {
        id: "g_2d_ops",
        title: "8. Operações e Módulo em ℝ² (Q8)",
        make() {
          const A = M.rndVec(2, -4, 4), B = M.rndVec(2, -4, 4), v = M.rndVec(2, -3, 3);
          const k = M.rnd(2, 3);
          const BA = M.sub(A, B);
          const resVec = M.add(BA, M.scale(k, v));
          const n2 = M.norm2(resVec);
          return {
            promptHtml: `Dados os pontos A${H.tuple(A)} e B${H.tuple(B)} e o vetor ${H.v("v")} = ${H.tuple(v)}, calcule |<span class="vec">BA</span> + ${k}${H.v("v")}|:`,
            answerHint: "Ex.: 5 ou √13",
            answer: { type: "scalar", values: [Math.sqrt(n2)] },
            hints: ["Cuidado: BA = A − B! Some com " + k + "v e tire a raiz da soma dos quadrados."],
            steps: [
              `<span class="vec">BA</span> = A − B = (${H.n(A[0])} − ${H.p(B[0])}, ${H.n(A[1])} − ${H.p(B[1])}) = <b>${H.tuple(BA)}</b>`,
              `<span class="vec">BA</span> + ${k}${H.v("v")} = ${H.tuple(BA)} + ${H.tuple(M.scale(k, v))} = <b>${H.tuple(resVec)}</b>`,
              ...STEPS.norm(resVec, `BA + ${k}v`)
            ],
            finalHtml: `${H.sqrt(n2)}`
          };
        }
      }
    ],

    // ========================================================================
    // BLUEPRINT DA PROVA NOVA (SIMULADO CRONOMETRADO DE 4,5 PONTOS / ESCALA 10)
    // ========================================================================
    simuladoNote:
      "8 questões inéditas espelhando a estrutura exata da Prova II da Profa. Marina Geremia (valendo 10,0 pontos). Pegue papel, lápis e borracha!",
    simulado: [
      { gen: "g_dot_comb", points: 1.5 },
      { gen: "g_cross_norm", points: 1.5 },
      { gen: "g_ortho_alpha", points: 1.0 },
      { gen: "g_right_tri", points: 1.0 },
      { gen: "g_tri_area", points: 1.5 },
      { gen: "g_ortho_mod", points: 1.2 },
      { gen: "g_tetra_vol", points: 1.3 },
      { gen: "g_2d_ops", points: 1.0 }
    ],

    // ========================================================================
    // LABORATÓRIO 3D INTERATIVO + CONFERIDOR PASSO A PASSO
    // ========================================================================
    lab: {
      render(stage, { M, H, STEPS, awardOnce }) {
        let mode = "q9"; // "q9" | "calc"
        let rotYaw = -0.62, rotPitch = 0.36;

        const q9Points = [
          { name: "A", p: [2, 1, 3], color: "#38bdf8" },
          { name: "B", p: [-2, 0, 2], color: "#fbbf24" },
          { name: "C", p: [0, 2, 6], color: "#4ade80" },
          { name: "D", p: [-2, -3, 0], color: "#f472b6" },
          { name: "E", p: [-2, 1, -3], color: "#c084fc" }
        ];
        let activePt = "ALL";

        const renderShell = () => {
          stage.innerHTML = `
            <div class="row" style="margin-bottom:16px">
              <button class="btn ${mode === "q9" ? "primary" : ""}" id="tabQ9">📈 Visualizador 3D de Pontos (Questão 9)</button>
              <button class="btn ${mode === "calc" ? "primary" : ""}" id="tabCalc">🧮 Calculadora Vetorial Passo a Passo (Conferir Caderno)</button>
            </div>
            <div id="labBody"></div>
          `;
          stage.querySelector("#tabQ9").onclick = () => { mode = "q9"; renderShell(); };
          stage.querySelector("#tabCalc").onclick = () => { mode = "calc"; renderShell(); };
          if (mode === "q9") renderPlot3D(stage.querySelector("#labBody"));
          else renderCalc(stage.querySelector("#labBody"));
        };

        // ---- ABA 1: VISUALIZADOR 3D ESTILO PAPEL (QUESTÃO 9 + PONTOS EXTRAS) ----
        const renderPlot3D = (box) => {
          box.innerHTML = `
            <div class="lab-split">
              <div class="card" style="margin:0">
                <h3>📈 Pontos da Questão 9 em ℝ³</h3>
                <p class="muted" style="font-size:.86rem">Arraste o gráfico 3D ao lado para girar ou clique em um ponto para destacar a <b>caixinha tracejada</b> que você desenha com a régua na prova!</p>
                <div class="row" style="margin:10px 0">
                  <button class="btn small ${activePt === "ALL" ? "primary" : ""}" data-pt="ALL">Todos</button>
                  ${q9Points.map(pt => `<button class="btn small ${activePt === pt.name ? "primary" : ""}" data-pt="${pt.name}" style="border-color:${pt.color}">${pt.name}${H.tuple(pt.p)}</button>`).join("")}
                </div>
                <button class="btn small" id="btnPaperAngle">📐 Ângulo padrão da folha de papel</button>

                <hr style="border:none; border-top:1px solid var(--border); margin:16px 0">
                <b>Testar outro ponto P(x, y, z):</b>
                <div class="row" style="margin-top:8px">
                  <input class="input" id="customPt" value="3, -2, 4" style="min-width:140px" />
                  <button class="btn" id="btnAddPt">+ Plotar P</button>
                </div>
                <div id="ptRuleBox" class="callout" style="margin-top:14px; margin-bottom:0; font-size:.86rem"></div>
              </div>

              <div>
                <canvas class="plot3d" id="cv3d" width="640" height="440"></canvas>
              </div>
            </div>
          `;

          const canvas = box.querySelector("#cv3d");
          const ctx = canvas.getContext("2d");

          // Projeção 3D onde (x = frente/esquerda, y = direita, z = cima) igual ao quadro da aula!
          const project = (x, y, z) => {
            // Converte coordenadas de aula (Ox frente, Oy direita, Oz cima) para câmera
            // No ângulo padrão de papel: Ox aponta para baixo-esquerda (-cos45, +sin45), Oy para direita (+1, 0), Oz para cima (0, -1)
            const cy = Math.cos(rotYaw), sy = Math.sin(rotYaw);
            const cp = Math.cos(rotPitch), sp = Math.sin(rotPitch);
            const rx = y * cy + x * sy;
            const ry = -x * cy + y * sy;
            const sx = rx;
            const sy2 = z * cp - ry * sp;
            const scale = 30;
            return [canvas.width / 2 + sx * scale, canvas.height / 2 + 30 - sy2 * scale];
          };

          const drawLine = (p1, p2, color, width = 1.5, dash = []) => {
            const [x1, y1] = project(...p1);
            const [x2, y2] = project(...p2);
            ctx.save();
            ctx.strokeStyle = color;
            ctx.lineWidth = width;
            ctx.setLineDash(dash);
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
            ctx.restore();
          };

          const drawScene = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Eixos negativos tracejados e positivos contínuos
            drawLine([-6, 0, 0], [0, 0, 0], "rgba(248,113,113,0.35)", 1.3, [4, 4]);
            drawLine([0, 0, 0], [6, 0, 0], "#f87171", 2.2);
            drawLine([0, -6, 0], [0, 0, 0], "rgba(74,222,128,0.35)", 1.3, [4, 4]);
            drawLine([0, 0, 0], [0, 6, 0], "#4ade80", 2.2);
            drawLine([0, 0, -5], [0, 0, 0], "rgba(96,165,250,0.35)", 1.3, [4, 4]);
            drawLine([0, 0, 0], [0, 0, 7], "#60a5fa", 2.2);

            // Marcações de escala nos eixos
            ctx.fillStyle = "#94a3b8";
            ctx.font = "11px Consolas, monospace";
            for (let t = -5; t <= 6; t++) {
              if (t === 0) continue;
              const [px, py] = project(t, 0, 0);
              ctx.fillRect(px - 1.5, py - 1.5, 3, 3);
              const [qy, qy2] = project(0, t, 0);
              ctx.fillRect(qy - 1.5, qy2 - 1.5, 3, 3);
              const [rz, rz2] = project(0, 0, t);
              ctx.fillRect(rz - 1.5, rz2 - 1.5, 3, 3);
            }

            // Rótulos dos eixos
            const lbl = (p, txt, col) => {
              const [lx, ly] = project(...p);
              ctx.fillStyle = col;
              ctx.font = "bold 14px Segoe UI, sans-serif";
              ctx.fillText(txt, lx + 6, ly + 4);
            };
            lbl([6.3, 0, 0], "+x", "#f87171");
            lbl([0, 6.3, 0], "+y", "#4ade80");
            lbl([0, 0, 7.2], "+z", "#60a5fa");

            const list = activePt === "ALL" ? q9Points : q9Points.filter(x => x.name === activePt);
            list.forEach(pt => {
              const [x, y, z] = pt.p;
              // Caminho tracejado de construção no papel: (0,0,0)->(x,0,0)->(x,y,0) & (0,y,0)->(x,y,0) & (x,y,0)->(x,y,z)
              drawLine([x, 0, 0], [x, y, 0], pt.color, 1.3, [5, 4]);
              drawLine([0, y, 0], [x, y, 0], pt.color, 1.3, [5, 4]);
              drawLine([x, y, 0], [x, y, z], pt.color, 1.8, [4, 3]);

              // Ponto no chão (x, y, 0)
              const [gx, gy] = project(x, y, 0);
              ctx.fillStyle = "rgba(255,255,255,0.45)";
              ctx.beginPath(); ctx.arc(gx, gy, 3, 0, Math.PI * 2); ctx.fill();

              // Ponto final (x, y, z)
              const [ sx, sy ] = project(x, y, z);
              ctx.fillStyle = pt.color;
              ctx.beginPath(); ctx.arc(sx, sy, 6, 0, Math.PI * 2); ctx.fill();
              ctx.fillStyle = "#ffffff";
              ctx.font = "bold 13px Consolas, monospace";
              ctx.fillText(`${pt.name}(${x},${y},${z})`, sx + 9, sy - 6);
            });
          };

          const updateExplain = () => {
            const boxRule = box.querySelector("#ptRuleBox");
            if (activePt === "ALL") {
              boxRule.innerHTML = `<b>Dica para a Questão 9:</b> clique em <b>A, B, C, D</b> ou <b>E</b> acima para ver isoladamente as linhas tracejadas que você deve puxar com a régua!`;
            } else {
              const pt = q9Points.find(p => p.name === activePt);
              const [x, y, z] = pt.p;
              boxRule.innerHTML = `<b>Como desenhar ${pt.name}${H.tuple(pt.p)}:</b><br>
                1. Marque <b>x = ${H.n(x)}</b> no eixo Ox (${x > 0 ? "para frente" : x < 0 ? "para trás" : "na origem"});<br>
                2. Puxe tracejado paralelo a Oy andando <b>y = ${H.n(y)}</b> (${y > 0 ? "direita" : y < 0 ? "esquerda" : "zero"}) até o chão (${H.n(x)}, ${H.n(y)}, 0);<br>
                3. Na vertical (paralelo a Oz), ${z > 0 ? `<b>suba ${z}</b>` : z < 0 ? `<b>desça ${Math.abs(z)}</b>` : "<b>fique no chão (z = 0)</b>"}!`;
            }
          };

          box.querySelectorAll("[data-pt]").forEach(b => b.onclick = () => {
            activePt = b.dataset.pt;
            awardOnce("lab_3d", 15, "Explorou o Gráfico 3D");
            renderPlot3D(box);
          });

          box.querySelector("#btnPaperAngle").onclick = () => {
            rotYaw = -0.62; rotPitch = 0.36; drawScene();
          };

          box.querySelector("#btnAddPt").onclick = () => {
            const v = window.SQ.parseVector(box.querySelector("#customPt").value);
            if (!v || v.length !== 3) return alert("Digite 3 coordenadas separadas por vírgula, ex.: 3, -2, 4");
            const existing = q9Points.find(p => p.name === "P");
            if (existing) existing.p = v;
            else q9Points.push({ name: "P", p: v, color: "#facc15" });
            activePt = "P";
            renderPlot3D(box);
          };

          // Rotação com mouse / touch
          let dragging = false, lx = 0, ly = 0;
          const down = (x, y) => { dragging = true; lx = x; ly = y; };
          const move = (x, y) => {
            if (!dragging) return;
            rotYaw += (x - lx) * 0.01;
            rotPitch = Math.max(-1.2, Math.min(1.2, rotPitch + (y - ly) * 0.01));
            lx = x; ly = y;
            drawScene();
          };
          canvas.addEventListener("mousedown", e => down(e.clientX, e.clientY));
          window.addEventListener("mousemove", e => move(e.clientX, e.clientY));
          window.addEventListener("mouseup", () => { dragging = false; });
          canvas.addEventListener("touchstart", e => { const t = e.touches[0]; down(t.clientX, t.clientY); }, { passive: true });
          canvas.addEventListener("touchmove", e => { const t = e.touches[0]; move(t.clientX, t.clientY); }, { passive: true });
          canvas.addEventListener("touchend", () => { dragging = false; });

          updateExplain();
          drawScene();
        };

        // ---- ABA 2: CALCULADORA VETORIAL PASSO A PASSO ----
        const renderCalc = (box) => {
          box.innerHTML = `
            <div class="card">
              <h3>🧮 Conferidor Passo a Passo de Vetores em ℝ³</h3>
              <p class="muted" style="margin-top:0">Inventou um exercício no caderno? Digite três vetores e veja na hora <b>u · v</b>, <b>u × v</b>, <b>|u × v|</b>, área do triângulo, produto misto <b>(u, v, w)</b> e volume do tetraedro com todos os passos!</p>
              <div class="row">
                <div><label class="muted">u =</label> <input class="input" id="cu" value="3, -1, 1" style="min-width:130px" /></div>
                <div><label class="muted">v =</label> <input class="input" id="cv" value="1, 2, 0" style="min-width:130px" /></div>
                <div><label class="muted">w =</label> <input class="input" id="cw" value="2, 0, -1" style="min-width:130px" /></div>
                <button class="btn primary" id="btnCalcGo">Calcular tudo</button>
              </div>
              <div id="calcOut" class="steps" style="margin-top:16px"></div>
            </div>
          `;
          const run = () => {
            const u = window.SQ.parseVector(box.querySelector("#cu").value);
            const v = window.SQ.parseVector(box.querySelector("#cv").value);
            const w = window.SQ.parseVector(box.querySelector("#cw").value);
            const out = box.querySelector("#calcOut");
            if (!u || !v || !w || u.length !== 3 || v.length !== 3 || w.length !== 3) {
              out.innerHTML = `<div class="feedback err">Digite 3 coordenadas em cada vetor (ex.: 3, -1, 1).</div>`;
              return;
            }
            const cr = M.cross(u, v);
            const n2 = M.norm2(cr);
            const mx = M.mixed(u, v, w);
            out.innerHTML = [
              `<div class="step"><b>1. Produto Escalar u · v:</b><br>${STEPS.dot(u, v).join("<br>")}</div>`,
              `<div class="step"><b>2. Produto Vetorial u × v:</b><br>${STEPS.cross(u, v).join("<br>")}</div>`,
              `<div class="step"><b>3. Módulo e Áreas:</b><br>|${H.v("u")} × ${H.v("v")}| = √${n2} = <b>${H.sqrt(n2)}</b> (Área paralelogramo) &nbsp;|&nbsp; Área triângulo = <b>${H.sqrtOver(n2, 2)}</b></div>`,
              `<div class="step"><b>4. Produto Misto e Volumes:</b><br>${STEPS.mixed(u, v, w).join("<br>")}<br>Volume paralelepípedo = <b>${Math.abs(mx)}</b> &nbsp;|&nbsp; Volume tetraedro = <b>${H.fracNum(Math.abs(mx), 6)}</b></div>`
            ].join("");
          };
          box.querySelector("#btnCalcGo").onclick = () => {
            awardOnce("lab_calc", 15, "Usou o Conferidor Vetorial");
            run();
          };
          run();
        };

        renderShell();
      }
    }
  });
})();
