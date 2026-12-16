// ============================================================================
// MATÉRIA: CIRCUITOS ELÉTRICOS I — IFSC CÂMPUS CHAPECÓ (PROF. RAFAEL PIPPI)
// Ementa completa: CC (Série, Paralelo, Misto, Conversão de Fontes,
// Superposição, Malhas, Nós, Thévenin/Norton), Senoides & Fasores RMS,
// Impedância/Admitância CA (Irwin & Nilsson), Potência CA & Correção de FP
// (ANEEL REN 1000 / Irwin) e Sistemas Polifásicos / Trifásicos (Y, Δ e Neutro).
// ============================================================================

(function () {
  const { M, H } = window.SQ;

  // Helpers de números complexos locais (autocontidos para geradores e lab)
  const C = {
    c: (re, im = 0) => ({ re, im }),
    polar: (mag, deg) => {
      const r = (deg * Math.PI) / 180;
      return { re: mag * Math.cos(r), im: mag * Math.sin(r) };
    },
    add: (a, b) => ({ re: a.re + b.re, im: a.im + b.im }),
    sub: (a, b) => ({ re: a.re - b.re, im: a.im - b.im }),
    mul: (a, b) => ({ re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re }),
    div: (a, b) => {
      const d = b.re * b.re + b.im * b.im;
      return { re: (a.re * b.re + a.im * b.im) / d, im: (a.im * b.re - a.re * b.im) / d };
    },
    conj: a => ({ re: a.re, im: -a.im }),
    inv: a => C.div({ re: 1, im: 0 }, a),
    par: (...zs) => C.inv(zs.map(C.inv).reduce(C.add)),
    mag: a => Math.hypot(a.re, a.im),
    deg: a => (Math.atan2(a.im, a.re) * 180) / Math.PI
  };

  const rnd2 = x => Math.round(x * 100) / 100;
  const fNum = (x, d = 2) => {
    const v = Math.round(x * Math.pow(10, d)) / Math.pow(10, d);
    return H.n(Object.is(v, -0) ? 0 : v);
  };
  const fPol = (z, unit = "", d = 2) => {
    const m = C.mag(z);
    const a = C.deg(z);
    return `<b>${fNum(m, d)}∠${fNum(a, d)}°${unit ? " " + unit : ""}</b>`;
  };
  const fRect = (z, unit = "", d = 2) => {
    const s = z.im < 0 ? "−" : "+";
    return `${fNum(z.re, d)} ${s} j${fNum(Math.abs(z.im), d)}${unit ? " " + unit : ""}`;
  };

  // Pequeno wrapper para diagramas SVG inline dentro das questões
  const svgBox = (w, h, inner) =>
    `<div style="margin:10px 0; overflow-x:auto"><svg viewBox="0 0 ${w} ${h}" width="${Math.min(w, 540)}" height="auto" style="max-width:100%; background:#0d1428; border:1px solid #2b3a67; border-radius:10px; display:block">${inner}</svg></div>`;

  window.SQ.registerSubject({
    id: "circuitos-eletricos-1",
    icon: "⚡",
    title: "Circuitos Elétricos I — CC, CA & Trifásico",
    subtitle: "IFSC Chapecó (Prof. Rafael Pippi) • CC, Thévenin, Fasores CA, Potência e Trifásico",
    heroTitle: "Circuitos Elétricos I — Do CC ao Trifásico ⚡",
    description:
      "Revisão completa e interativa baseada em todas as 15 aulas e listas de exercícios (Boylestad, Irwin e Nilsson) do Prof. Rafael Pippi: circuitos mistos, superposição, malhas, nós, Thévenin/Norton, impedância/admitância em fasores RMS, triângulo de potências, correção ANEEL (0,92) e sistemas trifásicos Y/Δ!",

    formulaNote:
      "Regra de ouro das aulas do Prof. Rafael Pippi: nos exercícios de CA, Potência e Trifásico, os fasores são expressos em <b>valor eficaz (RMS)</b>. Portanto <code>Ṡ = V̇ · İ*</code> (sem fator 1/2!) e <code>v(t) = √2·V<sub>rms</sub>·sen(ωt + θ)</code>.",

    studyPlan: [
      "<b>20 min — Bloco CC (Aulas 01 a 07):</b> revise divisores de tensão/corrente, conversão de fontes (<code>E = R·I</code>), superposição (anular tensão = curto <code>0 V</code>, anular corrente = aberto <code>0 A</code>), montagem de malhas/nós e o par <b>Thévenin &amp; Norton</b>.",
      "<b>25 min — Senoides, Fasores e Impedância Z / Admitância Y (Aulas 08 a 11a):</b> domine <code>X<sub>L</sub> = ωL</code> (<code>+jX<sub>L</sub></code>), <code>X<sub>C</sub> = 1/(ωC)</code> (<code>−jX<sub>C</sub></code>) e soma de ramos em paralelo via admitância <code>Y = 1/Z = G ± jB</code>.",
      "<b>25 min — Potência CA e Correção de FP (Aulas 12, 13 e 13a):</b> monte o triângulo <code>(P, Q, S)</code>, lembre do <b>conjugado İ*</b> em <code>Ṡ = V̇·İ*</code> e calcule o capacitor para elevar FP para <code>0,92</code> (ANEEL REN 1000): <code>Q<sub>cap</sub> = P(tan φ₁ − tan φ₂)</code>.",
      "<b>20 min — Trifásico Y/Δ e Laboratório (Aulas 14 e 15):</b> decore <code>V<sub>L</sub> = √3·V<sub>F</sub>∠+30°</code> no Estrela (Y) e <code>I<sub>L</sub> = √3·I<sub>F</sub>∠−30°</code> no Delta (Δ), mais <code>P<sub>3φ</sub> = √3·V<sub>L</sub>·I<sub>L</sub>·cos φ</code>. Teste no <b>🔬 Laboratório</b> e feche com a <b>🎯 Prova Nova</b>!"
    ],

    // ========================================================================
    // 1. FORMULÁRIO COMPLETO (TODAS AS 15 AULAS)
    // ========================================================================
    topics: [
      {
        icon: "🔌",
        title: "Aulas 01–03: Circuitos CC Série, Paralelo e Mistos",
        questions: "Q1 (a, b)",
        weight: "médio",
        summary: "Leis de Ohm e Kirchhoff (LTK/LCK), associação R_eq, divisores de tensão e corrente e potência CC.",
        intuition:
          "Em série a corrente é a mesma em todos os resistores; em paralelo a tensão é a mesma em todos os ramos. Reduza sempre de fora para dentro (do extremo oposto à fonte) para achar R_eq!",
        formulas: [
          {
            name: "Lei de Ohm & Potência CC",
            html: `V = R · I &nbsp;|&nbsp; P = V · I = R · I² = ${H.frac("V²", "R")} &nbsp;[W]`,
            note: "Condutância G = 1/R [S]. Em paralelo, condutâncias somam: G_eq = G₁ + G₂ + ..."
          },
          {
            name: "Associação Série vs Paralelo",
            html: `Série: R<sub>eq</sub> = R₁ + R₂ + ... &nbsp;|&nbsp; Paralelo (2R): R<sub>eq</sub> = ${H.frac("R₁ · R₂", "R₁ + R₂")}`,
            note: "Para N resistores iguais em paralelo: R_eq = R / N."
          },
          {
            name: "Divisor de Tensão (Série)",
            html: `V<sub>x</sub> = E · ${H.frac("R<sub>x</sub>", "R<sub>total</sub>")}`,
            note: "A maior resistência fica com a maior fatia da tensão."
          },
          {
            name: "Divisor de Corrente (2 Ramos em Paralelo)",
            html: `I₁ = I<sub>T</sub> · ${H.frac("R₂", "R₁ + R₂")} &nbsp;&nbsp;(atenção: vai o resistor OPOSTO!)`,
            note: "A maior corrente passa sempre pelo caminho de MENOR resistência."
          }
        ],
        pitfalls: [
          "No divisor de corrente entre <b>2 resistores</b>, <code>I₁</code> leva <b>R₂</b> no numerador (o resistor oposto), não <code>R₁</code>!",
          "Em um divisor de corrente com <b>3 ou mais ramos</b> em paralelo, calcule primeiro <code>R_eq</code> total, ache a tensão <code>V = I_T · R_eq</code> e depois faça <code>I_k = V / R_k</code>."
        ]
      },
      {
        icon: "🔄",
        title: "Aulas 04–05: Conversão de Fontes & Superposição",
        questions: "Q2 (a, b)",
        weight: "alto",
        summary: "Equivalência fonte de tensão ↔ fonte de corrente, fontes de corrente em paralelo e remoção de fontes.",
        intuition:
          "Uma fonte de tensão real (E em série com R_s) é indistinguível nos terminais externos de uma fonte de corrente (I = E/R_s em paralelo com R_p = R_s). Na superposição, somam-se efeitos individuais de cada fonte.",
        formulas: [
          {
            name: "Conversão de Fontes (Boylestad Cap. 8)",
            html: `I = ${H.frac("E", "R<sub>s</sub>")} &nbsp;↔&nbsp; E = I · R<sub>p</sub> &nbsp;&nbsp;(R<sub>s</sub> = R<sub>p</sub>)`,
            note: "Fontes de corrente em paralelo somam-se algebricamente (mesmo sentido soma, oposto subtrai). Fontes de corrente de valores diferentes NUNCA podem ficar em série!"
          },
          {
            name: "Remoção de Fontes Independentes (Superposição)",
            html: `Fonte de Tensão → <b>Curto-circuito (0 V)</b> &nbsp;|&nbsp; Fonte de Corrente → <b>Circuito Aberto (0 A)</b>`,
            note: "Analise 1 circuito para cada fonte independente e faça a soma algébrica (respeitando o sentido da corrente ou polaridade da tensão)."
          }
        ],
        pitfalls: [
          "<b>Não use superposição diretamente para Potência!</b> Potência é quadrática (<code>P = I²R</code>): primeiro some as correntes (ou tensões) parciais <code>I = I' + I''</code>, só depois calcule <code>P = I²R</code>.",
          "Nunca desligue uma fonte de tensão abrindo o fio (o certo é substituí-la por um fio fechado = curto-circuito) nem feche em curto uma fonte de corrente (o certo é abrir o ramo)."
        ]
      },
      {
        icon: "🕸️",
        title: "Aula 06: Análise por Malhas (LTK) e Tensões nos Nós (LCK)",
        questions: "Q3 (a, b)",
        weight: "alto",
        summary: "Equações sistemáticas de malha com Regra de Cramer e equações nodais em relação ao nó de referência (terra).",
        intuition:
          "Malhas usa LTK (∑V = 0 em cada janela) e resolve correntes de malha; Nós usa LCK (∑I_saindo = 0 em cada nó) e resolve tensões nodais em relação ao terra.",
        formulas: [
          {
            name: "Regra Geral das Malhas (LTK)",
            html: `∑ V<sub>malha</sub> = 0 &nbsp;⇒&nbsp; R<sub>própria</sub>·I<sub>k</sub> − ∑ R<sub>mútua</sub>·I<sub>viz</sub> = ∑ E<sub>elev</sub>`,
            note: "No resistor compartilhado entre Malha I e Malha II: I_ramo = I₁ − I₂ (no sentido de I₁)."
          },
          {
            name: "Regra de Cramer (Sistema 2×2)",
            html: `I₁ = ${H.frac("Δ₁", "Δ")}, &nbsp; I₂ = ${H.frac("Δ₂", "Δ")} &nbsp;&nbsp;onde Δ = det(matriz R)`,
            note: "Se Δ₁/Δ der negativo, significa apenas que o sentido real da corrente é o inverso do arbitrado."
          },
          {
            name: "Método dos Nós (LCK)",
            html: `∑ I<sub>saindo do nó</sub> = 0 &nbsp;⇒&nbsp; ${H.frac("V₁ − E − V<sub>viz</sub>", "R")} + ... = 0`,
            note: "Fonte de corrente entrando no nó entra na soma saindo com sinal negativo (−I)."
          }
        ],
        pitfalls: [
          "Ao percorrer um resistor compartilhado na Malha I, a queda de tensão é <code>−R·(I₁ − I₂)</code>; na Malha II é <code>−R·(I₂ − I₁)</code>.",
          "Ao escrever a LCK no nó <code>V₁</code>, se houver uma fonte <code>E</code> apontando <code>+</code> para cima em série com <code>R</code>, a corrente saindo por esse ramo é <code>(V₁ − E)/R</code> (sinal de <code>−E</code>!)."
        ]
      },
      {
        icon: "🧰",
        title: "Aula 07: Teoremas de Thévenin e Norton",
        questions: "Q4 (a, b, c)",
        weight: "alto",
        summary: "Substituição de qualquer rede linear de 2 terminais por (E_Th em série com R_Th) ou (I_N em paralelo com R_N).",
        intuition:
          "Retire a carga R_L dos terminais a–b. Tudo que sobra à esquerda vira uma única bateria E_Th com resistor interno R_Th — permitindo testar qualquer valor de carga R_L sem refazer o circuito!",
        formulas: [
          {
            name: "As 4 Etapas de Thévenin",
            html: `1) Remover carga a–b &nbsp;→&nbsp; 2) Anular fontes e achar <b>R<sub>Th</sub></b> &nbsp;→&nbsp; 3) Achar <b>E<sub>Th</sub> = V<sub>ab aberto</sub></b> &nbsp;→&nbsp; 4) Reconectar R<sub>L</sub>`,
            note: "Corrente na carga depois: I_L = E_Th / (R_Th + R_L)."
          },
          {
            name: "Teorema de Norton & Correlação",
            html: `R<sub>N</sub> = R<sub>Th</sub> &nbsp;|&nbsp; I<sub>N</sub> = I<sub>curto a-b</sub> &nbsp;|&nbsp; <b>E<sub>Th</sub> = R<sub>N</sub> · I<sub>N</sub></b>`,
            note: "Fonte de tensão em série com R_Th equivale à fonte de corrente I_N em paralelo com R_N."
          },
          {
            name: "Máxima Transferência de Potência",
            html: `R<sub>L</sub> = R<sub>Th</sub> &nbsp;⇒&nbsp; P<sub>máx</sub> = ${H.frac("E<sub>Th</sub>²", "4 · R<sub>Th</sub>")}`,
            note: "Eficiência na máxima transferência de potência é de exatamente 50%."
          }
        ],
        pitfalls: [
          "Para medir/calcular <code>E_Th</code>, os terminais <code>a–b</code> estão <b>abertos</b> (logo não passa corrente em resistores pendurados em série apenas com o terminal aberto!).",
          "Para calcular <code>I_N</code>, fecha-se um <b>curto-circuito</b> entre <code>a</code> e <code>b</code> — qualquer resistor em paralelo direto com esse curto fica com tensão zero (corrente zero nele!)."
        ]
      },
      {
        icon: "〰️",
        title: "Aulas 08–09: Senoides, RMS e Fasores (Cap. 13–14)",
        questions: "Q5 (a)",
        weight: "alto",
        summary: "Conversão domínio do tempo ↔ domínio fasorial em valores eficazes (RMS) e álgebra de números complexos.",
        intuition:
          "No domínio da frequência todos os sinais têm o mesmo ω: só guardamos o tamanho (módulo RMS) e a fase (ângulo em graus), transformando equações diferenciais em álgebra!",
        formulas: [
          {
            name: "Notação Temporal ↔ Fasorial (Convenção IFSC)",
            html: `v(t) = V<sub>m</sub>·sen(ωt ± φ) &nbsp;↔&nbsp; <b>V̇ = ${H.frac("V<sub>m</sub>", "√2")} ∠ ±φ</b> &nbsp;[V<sub>rms</sub>]`,
            note: "Em 60 Hz (rede brasileira): ω = 2πf = 2π·60 ≈ 377 rad/s. Valor RMS = V_m / √2 ≈ 0,7071 · V_m."
          },
          {
            name: "Polar ↔ Retangular",
            html: `Retangular: A = x + jy &nbsp;|&nbsp; Polar: |A| = √(x² + y²), &nbsp;θ = atan(y/x)<br>Volta: x = |A|cos θ, &nbsp;y = |A|sen θ`,
            note: "Dica de ouro: SOMA e SUBTRAÇÃO sempre na Retangular; MULTIPLICAÇÃO e DIVISÃO sempre na Polar!"
          },
          {
            name: "Regra Prática de Cosseno ↔ Seno",
            html: `cos(α) = sen(α + 90°) &nbsp;|&nbsp; −sen(α) = sen(α ± 180°)`,
            note: "Nos slides do Boylestad a referência é SENO; em exercícios do Nilsson/Irwin com cos, some +90° se for comparar com seno, ou mantenha todos na mesma referência!"
          }
        ],
        pitfalls: [
          "Nunca esqueça de dividir a amplitude de pico <code>V_m</code> por <code>√2</code> ao passar da equação <code>v(t) = V_m·sen(...)</code> para o fasor RMS usado pelo professor!",
          "Cuidado com o quadrante em <code>atan(y/x)</code> quando <code>x &lt; 0</code> (2º ou 3º quadrantes): a calculadora retorna ângulo entre −90° e +90°, e você precisa somar/subtrair 180°."
        ]
      },
      {
        icon: "🧲",
        title: "Aulas 10–11a: Impedância Z e Admitância Y em CA (Cap. 15)",
        questions: "Q5 (b), Q6, Q7",
        weight: "alto",
        summary: "Resposta R, L, C em CA, circuitos série/paralelo/mistos em fasores (Irwin e Nilsson).",
        intuition:
          "Impedância Z é a oposição complexa total [Ω]: parte real R dissipa calor; parte imaginária ±jX troca energia (indutor atrasa a corrente em 90°, capacitor adianta a corrente em 90°). Para paralelo com vários ramos, Admitância Y = 1/Z torna tudo soma!",
        formulas: [
          {
            name: "Elementos Básicos R, L e C",
            html: `Z<sub>R</sub> = R∠0° = R<br>Z<sub>L</sub> = +jX<sub>L</sub> = X<sub>L</sub>∠+90°, &nbsp;X<sub>L</sub> = ωL = 2πfL<br>Z<sub>C</sub> = −jX<sub>C</sub> = X<sub>C</sub>∠−90°, &nbsp;X<sub>C</sub> = ${H.frac("1", "ωC")} = ${H.frac("1", "2πfC")}`,
            note: "Em CC (f = 0): indutor = curto (X_L=0), capacitor = aberto (X_C→∞). Em f muito alta: inverte!"
          },
          {
            name: "Impedância em Série & Paralelo",
            html: `Série: Z<sub>T</sub> = Z₁ + Z₂ + ... = R + j(X<sub>L</sub> − X<sub>C</sub>)<br>Paralelo (2 ramos): Z<sub>eq</sub> = ${H.frac("Z₁ · Z₂", "Z₁ + Z₂")}`,
            note: "Lei de Ohm fasorial: V̇ = Ż · İ."
          },
          {
            name: "Admitância Y = 1/Z = G ± jB [Siemens, S]",
            html: `Y<sub>T</sub> = Y₁ + Y₂ + ... &nbsp;|&nbsp; Y<sub>R</sub> = ${H.frac("1", "R")}∠0°<br>Y<sub>L</sub> = −j${H.frac("1", "X<sub>L</sub>")} = B<sub>L</sub>∠−90° &nbsp;|&nbsp; Y<sub>C</sub> = +j${H.frac("1", "X<sub>C</sub>")} = B<sub>C</sub>∠+90°`,
            note: "Atenção ao sinal invertido de B: indutor tem Z positiva (+jX_L), mas susceptância Y_L NEGATIVA (−jB_L)!"
          }
        ],
        pitfalls: [
          "Confundir sinal da susceptância: em <code>Z</code>, indutor é <code>+jX_L</code> e capacitor é <code>−jX_C</code>; já em <code>Y = 1/Z</code>, indutor é <code>−j/X_L</code> e capacitor é <code>+j/X_C</code>!",
          "Em CC (ou frequência baixa), verifique sempre os prefixos: <code>mH = 10⁻³</code>, <code>µF = 10⁻⁶</code>, <code>nF = 10⁻⁹</code>, <code>mA = 10⁻³ A</code>, <code>mS = 10⁻³ S</code>."
        ]
      },
      {
        icon: "📊",
        title: "Aulas 12–13a: Potência CA & Correção de FP (Cap. 19)",
        questions: "Q8, Q9, Q10",
        weight: "alto",
        summary: "Potências Ativa (P), Reativa (Q), Aparente (S), conjugado İ*, soma de cargas, ANEEL 0,92 e cálculo de C.",
        intuition:
          "P [W] gera trabalho/calor (R). Q [VAr] fica indo e voltando entre fonte e campos L/C. S [VA] é o total que dimensiona cabos e transformadores. Corrigir o FP com capacitor reduz Q total e derruba a corrente na linha sem alterar P!",
        formulas: [
          {
            name: "Triângulo de Potências & Potência Complexa",
            html: `<b>Ṡ = V̇ · İ* = P + jQ</b> &nbsp;(usando V e I em RMS!)<br>P = V·I·cos φ = I²R &nbsp;[W] &nbsp;|&nbsp; Q = V·I·sen φ = I²X &nbsp;[VAr]<br>S = V·I = √(P² + Q²) &nbsp;[VA] &nbsp;|&nbsp; φ = θ<sub>V</sub> − θ<sub>I</sub>`,
            note: "Por que conjugado İ*? Porque φ da impedância é θ_V − θ_I! Assim cargas indutivas dão Q > 0 (+jQ) e capacitivas Q < 0 (−jQ)."
          },
          {
            name: "Fator de Potência (FP) & Norma ANEEL REN 1000",
            html: `FP = cos φ = ${H.frac("P", "S")} &nbsp;&nbsp;(0 ≤ FP ≤ 1)<br>ANEEL: <b>FP ≥ 0,92</b> (indutivo 6h–24h; capacitivo 0h–6h)`,
            note: "FP atrasado = carga indutiva (I atrasada da V, Q_L > 0). FP adiantado = carga capacitiva (Q_C < 0)."
          },
          {
            name: "Soma de Cargas (NUNCA some os S diretamente!)",
            html: `P<sub>T</sub> = ∑ P<sub>k</sub> &nbsp;|&nbsp; Q<sub>T</sub> = ∑ Q<sub>k</sub> &nbsp;|&nbsp; S<sub>T</sub> = √(P<sub>T</sub>² + Q<sub>T</sub>²)`,
            note: "Sempre some P com P e Q com Q (respeitando sinal +indutivo / −capacitivo), só depois tire a hipotenusa S_T!"
          },
          {
            name: "Correção do Fator de Potência (Banco de Capacitores)",
            html: `Q<sub>cap</sub> = Q₁ − Q₂ = P·(tan φ₁ − tan φ₂)<br>X<sub>C</sub> = ${H.frac("V<sub>rms</sub>²", "Q<sub>cap</sub>")} &nbsp;⇒&nbsp; <b>C = ${H.frac("Q<sub>cap</sub>", "2π · f · V<sub>rms</sub>²")}</b> &nbsp;[F]`,
            note: "Na correção paralela ideal, P₁ = P₂ (a potência ativa útil da máquina não muda!)."
          }
        ],
        pitfalls: [
          "<b>NUNCA some potências aparentes escalarmente:</b> <code>S_T ≠ S₁ + S₂</code> (a menos que tenham exatamente o mesmo ângulo <code>φ</code>).",
          "Esquecer o conjugado <code>İ*</code> invertendo o sinal da potência reativa <code>Q</code> (fazendo carga indutiva parecer capacitiva).",
          "Para rendimento de motor em HP: <code>1 HP = 746 W</code> (ou 745,7 W) na saída mecânica, logo <code>P_entrada = P_saída / η</code>."
        ]
      },
      {
        icon: "🔺",
        title: "Aulas 14–15: Circuitos Polifásicos / Trifásicos (Cap. 22)",
        questions: "Q11, Q12",
        weight: "alto",
        summary: "Sequência de fase ABC/ACB, ligações Estrela (Y) e Triângulo (Δ), neutro desequilibrado, Δ↔Y e potência 3φ.",
        intuition:
          "Três fases defasadas de 120° entregam potência constante e cancelam a corrente do neutro quando equilibradas (e_AN + e_BN + e_CN = 0). Todo cálculo trifásico equilibrado se resume a resolver 1 fase e multiplicar por √3 ou 3!",
        formulas: [
          {
            name: "Sequência de Fase (Sentido Anti-horário)",
            html: `Positiva / Direta (ABC): V<sub>AN</sub> = V∠0°, V<sub>BN</sub> = V∠−120°, V<sub>CN</sub> = V∠+120°<br>Negativa / Inversa (ACB): troca B e C (V<sub>BN</sub> = +120°, V<sub>CN</sub> = −120°)`,
            note: "B–A–C equivale ciclicamente a A–C–B, portanto é sequência negativa!"
          },
          {
            name: "Ligação Estrela (Y)",
            html: `I<sub>L</sub> = I<sub>F</sub> &nbsp;|&nbsp; V<sub>L</sub> = √3 · V<sub>F</sub><br>Fasorial (ABC): <b>V̇<sub>ab</sub> = √3 · V̇<sub>an</sub> ∠+30°</b>`,
            note: "Ex.: 220 V de fase × √3 ≈ 380 V de linha (127 V × √3 ≈ 220 V). Em sistema equilibrado: İ_N = İ_A + İ_B + İ_C = 0."
          },
          {
            name: "Ligação Triângulo / Delta (Δ)",
            html: `V<sub>L</sub> = V<sub>F</sub> &nbsp;|&nbsp; I<sub>L</sub> = √3 · I<sub>F</sub><br>Fasorial (ABC): <b>İ<sub>a</sub> = √3 · İ<sub>ab</sub> ∠−30°</b>`,
            note: "Não existe fio neutro no Delta. Transformação equilibrada: Z_Δ = 3 · Z_Y (Z_Y = Z_Δ / 3)."
          },
          {
            name: "Potência Trifásica Equilibrada",
            html: `P<sub>3φ</sub> = 3·P<sub>1φ</sub> = <b>√3 · V<sub>L</sub> · I<sub>L</sub> · cos φ</b> &nbsp;[W]<br>Q<sub>3φ</sub> = √3 · V<sub>L</sub> · I<sub>L</sub> · sen φ &nbsp;[VAr] &nbsp;|&nbsp; S<sub>3φ</sub> = √3 · V<sub>L</sub> · I<sub>L</sub> &nbsp;[VA]`,
            note: "Vale TANTO para ligação Estrela (Y) quanto para Delta (Δ)! Cuidado: φ é SEMPRE o ângulo entre tensão de FASE e corrente de FASE (ângulo da impedância Z_φ)."
          }
        ],
        pitfalls: [
          "Usar <code>+30°</code> para corrente no Delta ou <code>−30°</code> para tensão no Y: em sequência positiva, no <b>Y</b> a tensão de linha está <b>+30° adiantada</b> da de fase; no <b>Δ</b> a corrente de linha está <b>−30° atrasada</b> da de fase!",
          "Em <code>P_3φ = √3·V_L·I_L·cos φ</code>, o ângulo <code>φ</code> NÃO é a diferença entre V_ab e I_a, e sim o ângulo da impedância de fase <code>Z_φ</code>!"
        ]
      }
    ],

    // ========================================================================
    // GUIA DEDICADO HP PRIME (CONFIGURAÇÃO, ATALHOS, RECEITAS E FILTROS)
    // ========================================================================
    hpPrimeGuide: {
      title: "HP Prime — Guia Prático & Resolução de Cada Questão",
      subtitle: "Teclas exatas, configurações corretas e passo a passo no visor para resolver toda a prova de Circuitos Elétricos I na HP Prime sem errar sinal ou modo.",
      setup: [
        {
          title: "1. Ângulo em Graus (Degrees)",
          detail: "Pressione <code>Shift</code> + <code>Home</code> (Settings) e garanta que <b>Angle Measure</b> esteja em <b>Degrees</b>. Se ficar em Radians, todo fasor <code>(r, ∠θ)</code> e <code>ACOS/TAN</code> sairá errado!"
        },
        {
          title: "2. Trabalhe no modo Home",
          detail: "Para cálculos numéricos com fasores, prefira a tela <b>Home</b> (tecla <code>Home</code>). Nela você alterna qualquer resultado complexo entre Polar e Retangular com 1 toque."
        },
        {
          title: "3. Formato Complexo & Casas Decimais",
          detail: "Em <b>Home Settings</b> (<code>Shift</code> + <code>Home</code>), deixe <b>Complex</b> habilitado (<code>a+b*i</code>) e <b>Number Format</b> em <code>Standard</code> ou <code>Fixed 4</code>."
        }
      ],
      shortcuts: [
        { action: "Símbolo de ângulo ∠ (entrada Polar)", keys: ["Shift", "×"], example: "Digite <code>(10, ∠30)</code> — sempre entre parênteses com vírgula!" },
        { action: "Converter Polar ↔ Retangular", keys: ["↑ / tocar", "Shift", "×"], example: "Selecione o resultado no histórico da Home e aperte <code>Shift</code> + <code>×</code>." },
        { action: "Unidade imaginária i (= j)", keys: ["Shift", "2"], example: "Em Circuitos escrevemos <code>j</code>, mas na HP Prime digite <code>i</code>: ex. <code>3+4*i</code>." },
        { action: "Notação de Engenharia (m, µ, n, k)", keys: ["EEX"], example: "40 mH → <code>40E-3</code> | 100 µF → <code>100E-6</code> | 31,25 nF → <code>31.25E-9</code>." },
        { action: "Número π", keys: ["Shift", "3"], example: "Para reatâncias: <code>2*π*60*L</code>." },
        { action: "Conjugado İ* (para Potência Ṡ)", keys: ["Toolbox", "Math", "Complex", "CONJ"], example: "<code>(100, ∠0)*CONJ((20, ∠-53.13))</code>." },
        { action: "Salvar em variável (Sto▶)", keys: ["Shift", "EEX"], example: "Salve <code>Z_eq</code> em <code>Z</code> ou <code>V_T</code> em <code>V</code> para não arredondar no meio!" },
        { action: "Sistemas de Malhas / Nós", keys: ["Apps", "Linear Solver"], example: "Preencha matriz 2×2 ou 3×3 diretamente, ou na Home use <code>A^-1*B</code>." }
      ],
      recipes: [
        { title: "Paralelo de R ou Impedâncias Z", desc: "Funciona para CC e para fasores complexos em CA:", expr: "(Z1^-1 + Z2^-1)^-1", note: "No teclado: digite x^-1 com a tecla x⁻¹!" },
        { title: "Malhas 2×2 direto na Home", desc: "Resolve R·I = E sem sair da tela Home:", expr: "[[-6,4],[4,-5]]^-1*[[-2],[6]]", note: "Ou use Apps → Linear Solver (visual)." },
        { title: "Fasor Polar (V_rms ∠ φ)", desc: "Sintaxe padrão com vírgula e parênteses:", expr: "(50, ∠0)/(3+4*i)", note: "Depois aperte Shift + × no resultado para ver 10∠-53.13!" },
        { title: "Potência Complexa Ṡ = V̇·İ*", desc: "Nunca esqueça CONJ na corrente!", expr: "V*CONJ(I)", note: "P = parte real, Q = parte imaginária; Shift + × dá |S|∠φ." },
        { title: "Capacitor de FP (60 Hz) em 1 linha", desc: "Resultado sai diretamente em µF:", expr: "(P*(TAN(ACOS(fp1))-TAN(ACOS(fp2)))/(2*π*60*V^2))*1E6", note: "Ex. ANEEL: fp2 = 0.92; P em Watts (ex.: 64000)." },
        { title: "Trifásico Equilibrado (P_3φ)", desc: "Mesma fórmula para Estrela (Y) e Delta (Δ):", expr: "√(3)*VL*IL*COS(φ)", note: "Y: V_F = V_L/√3 (atrasa 30°). Δ: I_L = √3·I_F (atrasa 30°)." }
      ],
      filters: [
        { id: "all", label: "📚 Todas (Q1–Q12)" },
        { id: "cc", label: "🔌 CC & Teoremas (Q1–Q4)", qIds: ["q1", "q2", "q3", "q4"] },
        { id: "ca", label: "〰️ CA & Lista 11a (Q5–Q7)", qIds: ["q5", "q6", "q7"] },
        { id: "pot", label: "📊 Potência & Lista 13a (Q8–Q10)", qIds: ["q8", "q9", "q10"] },
        { id: "tri", label: "🔺 Trifásico (Q11–Q12)", qIds: ["q11", "q12"] }
      ]
    },

    // ========================================================================
    // 2. FLASHCARDS (20 CARTÕES DE MEMORIZAÇÃO)
    // ========================================================================
    flashcards: [
      { topic: "Divisores (CC)", front: "Fórmula do Divisor de Corrente para 2 ramos em paralelo (I₁ em R₁ ∥ R₂)", back: "<b>I₁ = I<sub>T</sub> · R₂ / (R₁ + R₂)</b><br><span class='muted'>Vai o resistor OPOSTO no numerador!</span>" },
      { topic: "Conversão de Fontes", front: "Como converter Fonte de Tensão (E em série com R_s) em Fonte de Corrente equivalente?", back: "<b>I = E / R<sub>s</sub></b> em paralelo com <b>R<sub>p</sub> = R<sub>s</sub></b>.<br><span class='muted'>Vale apenas para os terminais externos!</span>" },
      { topic: "Superposição", front: "Na Superposição, como anular uma fonte de tensão independente e uma fonte de corrente independente?", back: "• Fonte de Tensão → <b>Curto-circuito (0 V)</b><br>• Fonte de Corrente → <b>Circuito Aberto (0 A)</b>" },
      { topic: "Superposição", front: "Posso calcular a potência total em um resistor somando P₁ + P₂ obtidas de cada fonte na Superposição?", back: "<b>NÃO!</b> Potência não é linear (<code>P = I²R</code>).<br>Some primeiro as correntes (ou tensões) parciais <code>I = I' + I''</code>, depois faça <code>P = I²R</code>." },
      { topic: "Thévenin & Norton", front: "Qual a relação entre E_Th, R_Th (R_N) e I_N, e qual condição garante Máxima Transferência de Potência?", back: "<b>R<sub>N</sub> = R<sub>Th</sub></b> e <b>E<sub>Th</sub> = R<sub>N</sub> · I<sub>N</sub></b>.<br>Máxima transferência para a carga: <b>R<sub>L</sub> = R<sub>Th</sub></b>." },
      { topic: "Senoides & RMS", front: "Pela convenção do Prof. Pippi, como passar v(t) = V_m·sen(ωt ± φ) para notação fasorial?", back: "<b>V̇ = (V<sub>m</sub> / √2) ∠ ±φ [V<sub>rms</sub>]</b><br><span class='muted'>Em 60 Hz, ω = 2π·60 ≈ 377 rad/s.</span>" },
      { topic: "Reatâncias", front: "Fórmulas das reatâncias Indutiva (X_L) e Capacitiva (X_C) e suas impedâncias complexas", back: "• Indutor: <b>X<sub>L</sub> = ωL</b> ⇒ <b>Z<sub>L</sub> = +jX<sub>L</sub> = X<sub>L</sub>∠+90°</b><br>• Capacitor: <b>X<sub>C</sub> = 1/(ωC)</b> ⇒ <b>Z<sub>C</sub> = −jX<sub>C</sub> = X<sub>C</sub>∠−90°</b>" },
      { topic: "Comportamento em f", front: "Como um indutor ideal e um capacitor ideal se comportam em CC (f = 0 Hz) e em frequências altíssimas (f → ∞)?", back: "• <b>f = 0 Hz (CC):</b> Indutor = <b>Curto</b> (X_L=0); Capacitor = <b>Aberto</b> (X_C→∞)<br>• <b>f → ∞:</b> Indutor = <b>Aberto</b>; Capacitor = <b>Curto</b>" },
      { topic: "Fase R, L, C", front: "Em regime senoidal, quem está adiantado e quem está atrasado no Indutor e no Capacitor?", back: "• <b>Indutor:</b> Corrente <b>ATRASADA de 90°</b> em relação à tensão (Z = +90°)<br>• <b>Capacitor:</b> Corrente <b>ADIANTADA de 90°</b> em relação à tensão (Z = −90°)" },
      { topic: "Admitância", front: "O que é Admitância Y = G ± jB [Siemens] e quais os sinais de Y_L e Y_C?", back: "<b>Y = 1/Z</b>. Em paralelo: <b>Y<sub>T</sub> = Y₁ + Y₂ + ...</b><br>• Y<sub>R</sub> = 1/R &nbsp;|&nbsp; Y<sub>L</sub> = <b>−j/X<sub>L</sub></b> &nbsp;|&nbsp; Y<sub>C</sub> = <b>+j/X<sub>C</sub></b> (sinais inversos aos de Z!)" },
      { topic: "Potência CA", front: "Fórmula da Potência Complexa Ṡ usando fasores V̇ e İ em RMS (e por que tem asterisco?)", back: "<b>Ṡ = V̇ · İ* = P + jQ</b> [VA]<br><span class='muted'>O conjugado İ* inverte θ_I para que φ = θ_V − θ_I, mantendo Q &gt; 0 em cargas indutivas!</span>" },
      { topic: "Potências P, Q, S", front: "Unidades e significado de P, Q e S no Triângulo de Potências", back: "• <b>P [W]</b> = V·I·cos φ (Potência Ativa — trabalho/calor)<br>• <b>Q [VAr]</b> = V·I·sen φ (Potência Reativa — campo L/C)<br>• <b>S [VA]</b> = V·I = √(P²+Q²) (Potência Aparente)" },
      { topic: "Fator de Potência", front: "Qual o Fator de Potência mínimo exigido pela ANEEL (REN 1000/2021) e em quais horários?", back: "<b>FP ≥ 0,92</b> (ângulo máximo ±23°):<br>• <b>6h às 24h:</b> FP indutivo ≥ 0,92<br>• <b>0h às 6h:</b> FP capacitivo ≥ 0,92" },
      { topic: "Correção de FP", front: "Fórmulas para Q_cap e Capacitância C necessárias para elevar o FP de cos φ₁ para cos φ₂", back: "<b>Q<sub>cap</sub> = P·(tan φ₁ − tan φ₂)</b><br><b>C = Q<sub>cap</sub> / (2π · f · V<sub>rms</sub>²)</b>" },
      { topic: "Soma de Cargas", front: "Posso somar S_T = S₁ + S₂ diretamente ao associar duas cargas com FPs diferentes?", back: "<b>NÃO!</b> Some os catetos separadamente:<br><b>P<sub>T</sub> = ∑P</b> e <b>Q<sub>T</sub> = ∑Q</b> (Q_L positivo, Q_C negativo), depois <b>S<sub>T</sub> = √(P<sub>T</sub>² + Q<sub>T</sub>²)</b>." },
      { topic: "Trifásico Sequência", front: "Sequência Positiva (ABC) vs Negativa (ACB) — e como classificar B–A–C?", back: "• <b>Positiva (ABC):</b> 0°, −120°, +120°<br>• <b>Negativa (ACB):</b> B e C trocados (0°, +120°, −120°)<br>B–A–C lendo ciclicamente dá A–C–B → <b>Negativa</b>!" },
      { topic: "Trifásico Y", front: "Relações entre grandezas de Linha e de Fase na ligação Estrela (Y) (módulo e ângulo)", back: "• Correntes: <b>I<sub>L</sub> = I<sub>F</sub></b><br>• Tensões: <b>V<sub>L</sub> = √3 · V<sub>F</sub></b> e (ABC) <b>V̇<sub>L</sub> = √3·V̇<sub>F</sub>∠+30°</b>" },
      { topic: "Trifásico Δ", front: "Relações entre grandezas de Linha e de Fase na ligação Triângulo / Delta (Δ)", back: "• Tensões: <b>V<sub>L</sub> = V<sub>F</sub></b> (não tem neutro)<br>• Correntes: <b>I<sub>L</sub> = √3 · I<sub>F</sub></b> e (ABC) <b>İ<sub>L</sub> = √3·İ<sub>F</sub>∠−30°</b>" },
      { topic: "Transformação Δ↔Y", front: "Relação entre impedâncias equilibradas ligadas em Delta (Z_Δ) e em Estrela (Z_Y)", back: "<b>Z<sub>Δ</sub> = 3 · Z<sub>Y</sub></b> &nbsp;↔&nbsp; <b>Z<sub>Y</sub> = Z<sub>Δ</sub> / 3</b>" },
      { topic: "Potência Trifásica", front: "Fórmulas gerais de P_3φ, Q_3φ e S_3φ em função das grandezas de LINHA (valem para Y e Δ)", back: "• <b>P<sub>3φ</sub> = √3 · V<sub>L</sub> · I<sub>L</sub> · cos φ</b> [W]<br>• <b>Q<sub>3φ</sub> = √3 · V<sub>L</sub> · I<sub>L</sub> · sen φ</b> [VAr]<br>• <b>S<sub>3φ</sub> = √3 · V<sub>L</sub> · I<sub>L</sub></b> [VA]" }
    ],

    // ========================================================================
    // 3. QUESTÕES RESOLVIDAS PASSO A PASSO (AULAS + LISTAS IRWIN/NILSSON/BOYLESTAD)
    // ========================================================================
    exam: {
      badge: "Material Completo IFSC Chapecó (Aulas 01–15 + Listas 11a & 13a)",
      title: "Listas & Exercícios Clássicos — CC, CA, Potência e Trifásico",
      subtitle: "Exemplos resolvidos das aulas do Prof. Rafael Pippi + listas do Boylestad, Irwin e Nilsson com gabarito conferido.",
      rules:
        "Para fasores, você pode digitar em polar usando o botão <code>∠</code> ou <code>&lt;</code> (ex.: <code>44∠-34,26</code> ou <code>1,5&lt;36,87</code>) ou até em forma retangular (ex.: <code>1,2+j0,9</code>)! Nas grandezas com unidade (<code>mA</code>, <code>µF</code>, <code>kVAr</code>, <code>W</code>), responda na unidade pedida no item.",
      questions: [
        // ----- Q1: CC MISTO & DIVISORES -----
        {
          id: "q1",
          number: "1",
          points: "CC Base (Aulas 01–03)",
          topic: "Circuito CC Misto & Divisores",
          statementHtml: `Considere o circuito CC misto abaixo: uma fonte <b>E = 36 V</b> alimenta o resistor série <b>R₁ = 4 Ω</b> conectado ao paralelo de <b>R₂ = 12 Ω</b> com <b>R₃ = 6 Ω</b>.
            ${svgBox(430, 155, `
              <line x1="60" y1="30" x2="120" y2="30" stroke="#93c5fd" stroke-width="2.5"/>
              <rect x="120" y="18" width="60" height="24" rx="4" fill="#1e293b" stroke="#60a5fa" stroke-width="2"/>
              <text x="150" y="34" fill="#e2e8f0" font-size="12" text-anchor="middle">R₁ = 4Ω</text>
              <line x1="180" y1="30" x2="360" y2="30" stroke="#93c5fd" stroke-width="2.5"/>
              <line x1="60" y1="130" x2="360" y2="130" stroke="#93c5fd" stroke-width="2.5"/>
              <line x1="60" y1="30" x2="60" y2="62" stroke="#93c5fd" stroke-width="2.5"/>
              <line x1="60" y1="98" x2="60" y2="130" stroke="#93c5fd" stroke-width="2.5"/>
              <circle cx="60" cy="80" r="18" fill="#172554" stroke="#fbbf24" stroke-width="2"/>
              <text x="60" y="75" fill="#fbbf24" font-size="11" text-anchor="middle">+</text>
              <text x="60" y="92" fill="#fbbf24" font-size="12" text-anchor="middle">−</text>
              <text x="26" y="84" fill="#fbbf24" font-size="12" font-weight="bold">36 V</text>
              <line x1="250" y1="30" x2="250" y2="55" stroke="#93c5fd" stroke-width="2.5"/>
              <rect x="234" y="55" width="32" height="48" rx="4" fill="#1e293b" stroke="#34d399" stroke-width="2"/>
              <text x="250" y="83" fill="#34d399" font-size="11" text-anchor="middle">12Ω</text>
              <line x1="250" y1="103" x2="250" y2="130" stroke="#93c5fd" stroke-width="2.5"/>
              <line x1="360" y1="30" x2="360" y2="55" stroke="#93c5fd" stroke-width="2.5"/>
              <rect x="344" y="55" width="32" height="48" rx="4" fill="#1e293b" stroke="#f472b6" stroke-width="2"/>
              <text x="360" y="83" fill="#f472b6" font-size="11" text-anchor="middle">6Ω</text>
              <line x1="360" y1="103" x2="360" y2="130" stroke="#93c5fd" stroke-width="2.5"/>
              <text x="220" y="84" fill="#94a3b8" font-size="11" text-anchor="end">R₂</text>
              <text x="392" y="84" fill="#94a3b8" font-size="11">R₃</text>
            `)}`,
          items: [
            {
              id: "a",
              label: "a)",
              xp: 15,
              promptHtml: "Determine a <b>resistência equivalente R<sub>eq</sub></b> vista pela fonte (em Ω) e a <b>corrente total I<sub>T</sub></b> fornecida pela fonte (informe <b>I<sub>T</sub> em A</b>).",
              answerHint: "Ex.: 4,5 A",
              answer: { type: "scalar", values: [4.5], tol: 0.02 },
              hints: ["Primeiro reduza R₂ ∥ R₃ = (12·6)/(12+6), depois some com R₁ = 4 Ω."],
              steps: [
                `Paralelo R<sub>2∥3</sub> = ${H.frac("12 · 6", "12 + 6")} = ${H.frac("72", "18")} = <b>4 Ω</b>`,
                `Série com R₁: R<sub>eq</sub> = 4 + 4 = <b>8 Ω</b>`,
                `Corrente total: I<sub>T</sub> = ${H.frac("E", "R<sub>eq</sub>")} = ${H.frac("36", "8")} = <b>4,5 A</b>`
              ],
              finalHtml: "R<sub>eq</sub> = 8 Ω e I<sub>T</sub> = <b>4,5 A</b>",
              hpPrime: {
                mode: "Modo Home",
                steps: [
                  {
                    label: "Calcular R_eq em uma única expressão usando inversos (x⁻¹)",
                    keys: ["4", "+", "(", "12", "x⁻¹", "+", "6", "x⁻¹", ")", "x⁻¹", "ENTER"],
                    input: "4+(12^-1+6^-1)^-1",
                    output: "8"
                  },
                  {
                    label: "Dividir a tensão E = 36 V pela resposta anterior (Ans)",
                    keys: ["36", "÷", "Shift", "ENTER", "ENTER"],
                    input: "36/Ans",
                    output: "4.5"
                  }
                ],
                tip: "Usar (R₂^-1 + R₃^-1)^-1 evita erro de precedência e funciona tanto para resistores em CC quanto para impedâncias em CA!"
              }
            },
            {
              id: "b",
              label: "b)",
              xp: 15,
              promptHtml: "Usando o divisor de corrente, calcule a <b>corrente I₃</b> que desce pelo resistor <b>R₃ = 6 Ω</b> (em A).",
              answerHint: "Ex.: 3",
              answer: { type: "scalar", values: [3], tol: 0.02 },
              hints: ["No divisor de corrente entre 2 ramos, no numerador vai o resistor OPOSTO (R₂ = 12 Ω)!"],
              steps: [
                `I₃ = I<sub>T</sub> · ${H.frac("R₂", "R₂ + R₃")} = 4,5 · ${H.frac("12", "12 + 6")} = 4,5 · ${H.frac("12", "18")} = 4,5 · ${H.frac("2", "3")} = <b>3 A</b>`,
                `Conferência rápida (LCK): I₂ = 4,5 − 3 = 1,5 A e V<sub>paralelo</sub> = 12·1,5 = 6·3 = 18 V. Bate!`
              ],
              finalHtml: "I₃ = <b>3 A</b>",
              hpPrime: {
                mode: "Modo Home",
                steps: [
                  {
                    label: "Aplicar o divisor de corrente com R₂ (resistor oposto) no numerador",
                    keys: ["4.5", "×", "12", "÷", "(", "12", "+", "6", ")", "ENTER"],
                    input: "4.5*(12/(12+6))",
                    output: "3"
                  }
                ],
                tip: "Se I_T acabou de ser calculado no item (a), basta digitar Ans*(12/(12+6))."
              }
            }
          ]
        },

        // ----- Q2: CONVERSÃO DE FONTES & SUPERPOSIÇÃO -----
        {
          id: "q2",
          number: "2",
          points: "CC Teoremas (Aulas 04–05)",
          topic: "Conversão de Fontes & Superposição",
          statementHtml: `Resolva os dois clássicos das Aulas 04 e 05:`,
          items: [
            {
              id: "a",
              label: "a) [Aula 04 pág. 8]",
              xp: 15,
              promptHtml: "Uma fonte de tensão <b>E = 6 V</b> em série com <b>R<sub>s</sub> = 2 Ω</b> é convertida em uma fonte de corrente equivalente e conectada a uma carga <b>R<sub>L</sub> = 4 Ω</b>. Qual o valor da <b>corrente da fonte convertida</b> (em A) e qual a <b>corrente I<sub>L</sub></b> na carga (em A)? Informe <b>I<sub>L</sub></b>:",
              answerHint: "Ex.: 1",
              answer: { type: "scalar", values: [1], tol: 0.02 },
              hints: ["I_fonte = E/R_s = 6/2 = 3 A em paralelo com R_p = 2 Ω. Depois aplique divisor de corrente em 4 Ω."],
              steps: [
                `Fonte convertida: I = ${H.frac("6 V", "2 Ω")} = <b>3 A</b> em paralelo com R<sub>p</sub> = <b>2 Ω</b>`,
                `Divisor de corrente para R<sub>L</sub> = 4 Ω: I<sub>L</sub> = 3 · ${H.frac("2", "2 + 4")} = 3 · ${H.frac("2", "6")} = <b>1 A</b>`
              ],
              finalHtml: "Fonte convertida = 3 A (∥ 2 Ω) ⇒ I<sub>L</sub> = <b>1 A</b>",
              hpPrime: {
                mode: "Modo Home",
                steps: [
                  {
                    label: "Calcular a fonte de corrente equivalente I = E / R_s",
                    keys: ["6", "÷", "2", "ENTER"],
                    input: "6/2",
                    output: "3"
                  },
                  {
                    label: "Aplicar divisor de corrente para a carga R_L = 4 Ω",
                    keys: ["Ans", "×", "(", "2", "÷", "(", "2", "+", "4", ")", ")", "ENTER"],
                    input: "Ans*(2/(2+4))",
                    output: "1"
                  }
                ]
              }
            },
            {
              id: "b",
              label: "b) [Aula 05 — Ex. 9.2 Boylestad]",
              xp: 25,
              promptHtml: `Pelo <b>Teorema da Superposição</b>, determine a corrente <b>I₃</b> (para a direita) no resistor <b>R₃ = 4 Ω</b> do circuito: <b>E₁ = 54 V</b> à esquerda ligado a <b>R₁ = 24 Ω</b>; nó central com <b>R₂ = 12 Ω</b> descendo ao terra; e ramo direito inferior com <b>R₃ = 4 Ω</b> em série com a fonte <b>E₂ = 48 V</b> (+ no topo/direita ligando no topo via fio, ou seja: E₁=54V positivo em cima e E₂=48V positivo em cima alimentando o nó superior através de R₃ no retorno pelo terra).
              ${svgBox(450, 145, `
                <line x1="65" y1="30" x2="385" y2="30" stroke="#93c5fd" stroke-width="2.5"/>
                <rect x="130" y="18" width="56" height="24" rx="4" fill="#1e293b" stroke="#60a5fa" stroke-width="2"/>
                <text x="158" y="34" fill="#e2e8f0" font-size="11" text-anchor="middle">R₁=24Ω</text>
                <line x1="65" y1="30" x2="65" y2="62" stroke="#93c5fd" stroke-width="2.5"/>
                <line x1="65" y1="98" x2="65" y2="122" stroke="#93c5fd" stroke-width="2.5"/>
                <circle cx="65" cy="80" r="18" fill="#172554" stroke="#fbbf24" stroke-width="2"/>
                <text x="65" y="75" fill="#fbbf24" font-size="11" text-anchor="middle">+</text>
                <text x="65" y="92" fill="#fbbf24" font-size="12" text-anchor="middle">−</text>
                <text x="26" y="84" fill="#fbbf24" font-size="11" font-weight="bold">54V</text>
                <line x1="255" y1="30" x2="255" y2="55" stroke="#93c5fd" stroke-width="2.5"/>
                <rect x="237" y="55" width="36" height="44" rx="4" fill="#1e293b" stroke="#34d399" stroke-width="2"/>
                <text x="255" y="81" fill="#34d399" font-size="11" text-anchor="middle">12Ω</text>
                <line x1="255" y1="99" x2="255" y2="122" stroke="#93c5fd" stroke-width="2.5"/>
                <line x1="385" y1="30" x2="385" y2="62" stroke="#93c5fd" stroke-width="2.5"/>
                <line x1="385" y1="98" x2="385" y2="122" stroke="#93c5fd" stroke-width="2.5"/>
                <circle cx="385" cy="80" r="18" fill="#172554" stroke="#fbbf24" stroke-width="2"/>
                <text x="385" y="75" fill="#fbbf24" font-size="11" text-anchor="middle">+</text>
                <text x="385" y="92" fill="#fbbf24" font-size="12" text-anchor="middle">−</text>
                <text x="415" y="84" fill="#fbbf24" font-size="11" font-weight="bold">48V</text>
                <line x1="65" y1="122" x2="290" y2="122" stroke="#93c5fd" stroke-width="2.5"/>
                <rect x="290" y="110" width="54" height="24" rx="4" fill="#1e293b" stroke="#f472b6" stroke-width="2"/>
                <text x="317" y="126" fill="#f472b6" font-size="11" text-anchor="middle">R₃=4Ω</text>
                <line x1="344" y1="122" x2="385" y2="122" stroke="#93c5fd" stroke-width="2.5"/>
                <text x="317" y="102" fill="#38bdf8" font-size="11" text-anchor="middle">I₃ →</text>
              `)} Qual o módulo líquido de <b>I₃</b> (em A, apontando para a direita)?`,
              answerHint: "Ex.: 2,5",
              answer: { type: "scalar", values: [2.5], tol: 0.02 },
              hints: [
                "1) Anule E₂ (curto-circuito): E₁ vê 24 Ω em série com (12 Ω ∥ 4 Ω = 3 Ω), dando I_T1 = 2 A.",
                "2) Anule E₁ (curto-circuito): E₂ vê 4 Ω em série com (24 Ω ∥ 12 Ω = 8 Ω), dando I_T2 = 4 A para a direita em R₃."
              ],
              steps: [
                `<b>Efeito só de E₁ = 54 V (E₂ em curto):</b> R<sub>eq1</sub> = 24 + (12 ∥ 4) = 24 + 3 = 27 Ω ⇒ I<sub>T1</sub> = 54/27 = 2 A.<br>Pelo divisor de corrente, passa em R₃: I₃' = 2 · ${H.frac("12", "12 + 4")} = <b>1,5 A (← esquerda)</b>`,
                `<b>Efeito só de E₂ = 48 V (E₁ em curto):</b> R<sub>eq2</sub> = 4 + (24 ∥ 12) = 4 + 8 = 12 Ω.<br>Toda a corrente de E₂ retorna por R₃: I₃'' = 48/12 = <b>4 A (→ direita)</b>`,
                `<b>Soma algébrica (sentidos opostos):</b> I₃ = I₃'' − I₃' = 4 − 1,5 = <b>2,5 A (→ direita)</b>`
              ],
              finalHtml: "I₃ = <b>2,5 A</b> (para a direita)",
              hpPrime: {
                mode: "Modo Home",
                steps: [
                  {
                    label: "Parcela 1 (só E₁ = 54 V): calcule I₃' e salve em A (← esquerda)",
                    keys: ["(", "54", "÷", "(", "24", "+", "(", "12", "x⁻¹", "+", "4", "x⁻¹", ")", "x⁻¹", ")", ")", "×", "(", "12", "÷", "16", ")", "Shift", "EEX", "Alpha", "A", "ENTER"],
                    input: "(54/(24+(12^-1+4^-1)^-1))*(12/16)▶A",
                    output: "1.5"
                  },
                  {
                    label: "Parcela 2 (só E₂ = 48 V) já subtraindo A (sentidos opostos)",
                    keys: ["48", "÷", "(", "4", "+", "(", "24", "x⁻¹", "+", "12", "x⁻¹", ")", "x⁻¹", ")", "-", "Alpha", "A", "ENTER"],
                    input: "48/(4+(24^-1+12^-1)^-1)-A",
                    output: "2.5"
                  }
                ],
                tip: "Você também pode conferir a soma total montando o sistema de 2 malhas no Apps → Linear Solver!"
              }
            }
          ]
        },

        // ----- Q3: MALHAS & NÓS -----
        {
          id: "q3",
          number: "3",
          points: "CC Sistemático (Aula 06)",
          topic: "Correntes de Malha & Tensões nos Nós",
          statementHtml: "Pratique os dois métodos sistemáticos da Aula 06 (Boylestad Cap. 8):",
          items: [
            {
              id: "a",
              label: "a) [Malhas — Aula 06 pág. 2]",
              xp: 20,
              promptHtml: "Duas malhas possuem fonte <b>E₁ = 2 V</b> (+ para cima) com <b>R₁ = 2 Ω</b> na esquerda, resistor central compartilhado <b>R₃ = 4 Ω</b>, e <b>R₂ = 1 Ω</b> com fonte <b>E₂ = 6 V</b> (+ para cima) na direita. Adotando <b>I₁</b> e <b>I₂</b> no sentido <b>horário</b>, calcule a corrente que desce pelo resistor central <b>R₃ = 4 Ω</b> (em A).",
              answerHint: "Ex.: 1",
              answer: { type: "scalar", values: [1], tol: 0.02 },
              hints: [
                "Equações no slide: Malha I: +2 − 2I₁ − 4(I₁ − I₂) = 0 ⇒ −6I₁ + 4I₂ = −2. Malha II: −6 − 4(I₂ − I₁) − 1I₂ = 0 ⇒ 4I₁ − 5I₂ = 6."
              ],
              steps: [
                `Montando a LTK nas duas malhas (sentido horário):<br>• Malha I: −6I₁ + 4I₂ = −2<br>• Malha II: +4I₁ − 5I₂ = 6`,
                `Determinante: Δ = (−6)(−5) − (4)(4) = 30 − 16 = <b>14</b>`,
                `I₁ = ${H.frac("(−2)(−5) − 4·6", "14")} = ${H.frac("−14", "14")} = <b>−1 A</b> &nbsp;|&nbsp; I₂ = ${H.frac("(−6)·6 − (−2)·4", "14")} = ${H.frac("−28", "14")} = <b>−2 A</b>`,
                `Corrente descendo em R₃ = 4 Ω: I<sub>4Ω</sub> = I₁ − I₂ = −1 − (−2) = <b>1 A (para baixo)</b>`
              ],
              finalHtml: "I₁ = −1 A, I₂ = −2 A ⇒ I<sub>4Ω</sub> = <b>1 A</b>",
              hpPrime: {
                mode: "Linear Solver ou Home (Matrizes)",
                steps: [
                  {
                    label: "Opção A (mais rápida na prova): abrir Linear Solver para sistema 2×2",
                    keys: ["Apps", "Linear Solver", "2x2"],
                    note: "Linha 1: [-6]·x + [4]·y = [-2] | Linha 2: [4]·x + [-5]·y = [6]. Leia x = I₁ = -1 e y = I₂ = -2."
                  },
                  {
                    label: "Opção B (direto na tela Home por inversão matricial A⁻¹·B)",
                    keys: ["Shift", "5", "[-6,4],[4,-5]", "x⁻¹", "×", "[[-2],[6]]", "ENTER"],
                    input: "[[-6,4],[4,-5]]^-1*[[-2],[6]]",
                    output: "[[-1], [-2]]"
                  },
                  {
                    label: "Calcular a corrente descendo no resistor central R₃ = 4 Ω (I₁ − I₂)",
                    keys: ["-1", "-", "(", "-2", ")", "ENTER"],
                    input: "-1-(-2)",
                    output: "1"
                  }
                ],
                tip: "Shift + 5 abre o criador de matrizes [ ] direto na Home!"
              }
            },
            {
              id: "b",
              label: "b) [Nós — Ex. 8.19 Boylestad / Aula 06 pág. 6]",
              xp: 20,
              promptHtml: "Um nó superior único <b>V₁</b> conecta três ramos ao terra: (1) fonte de tensão <b>E = 24 V</b> (+ em cima) em série com <b>R₁ = 6 Ω</b>; (2) resistor central <b>R₂ = 12 Ω</b>; (3) fonte de corrente de <b>I = 1 A</b> apontando <b>para cima</b> (entrando em V₁). Calcule a tensão nodal <b>V₁</b> (em V).",
              answerHint: "Ex.: 20",
              answer: { type: "scalar", values: [20], tol: 0.02 },
              hints: ["LCK saindo do nó V₁: (V₁ − 24)/6 + V₁/12 + (−1) = 0."],
              steps: [
                `Pela LCK (∑ I<sub>saindo</sub> = 0): ${H.frac("V₁ − 24", "6")} + ${H.frac("V₁", "12")} − 1 = 0`,
                `Multiplicando tudo por 12 (MMC): 2·(V₁ − 24) + V₁ − 12 = 0 ⇒ 2V₁ − 48 + V₁ = 12`,
                `3V₁ = 60 ⇒ V₁ = <b>20 V</b>`
              ],
              finalHtml: "V₁ = <b>20 V</b> &nbsp;(i₁ = −0,67 A, i₂ = 1,67 A, i₃ = −1 A)",
              hpPrime: {
                mode: "Modo Home ou CAS (Solve)",
                steps: [
                  {
                    label: "Direto pela forma padrão nodal V₁·(1/6 + 1/12) = 24/6 + 1 na Home",
                    keys: ["(", "24", "÷", "6", "+", "1", ")", "÷", "(", "6", "x⁻¹", "+", "12", "x⁻¹", ")", "ENTER"],
                    input: "(24/6+1)/(6^-1+12^-1)",
                    output: "20"
                  },
                  {
                    label: "Ou no modo CAS usando SOLVE (escreva a equação literal!)",
                    keys: ["CAS", "Toolbox", "CAS", "Solve"],
                    input: "solve((V-24)/6+V/12-1=0,V)",
                    output: "{20}"
                  }
                ]
              }
            }
          ]
        },

        // ----- Q4: THÉVENIN E NORTON -----
        {
          id: "q4",
          number: "4",
          points: "CC Teoremas (Aula 07)",
          topic: "Thévenin & Norton",
          statementHtml: `Para o circuito do <b>Exemplo 9.6 / 9.11 (Aula 07)</b>: fonte <b>E₁ = 9 V</b> (+ em cima) ligada em série com <b>R₁ = 3 Ω</b> até o nó <b>a</b>; entre os nós <b>a</b> e <b>b</b> (terra) há um resistor paralelo <b>R₂ = 6 Ω</b> e, após eles, conectaremos uma carga variável R<sub>L</sub>.`,
          items: [
            {
              id: "a",
              label: "a)",
              xp: 15,
              promptHtml: "Calcule a resistência equivalente de Thévenin/Norton <b>R<sub>Th</sub> = R<sub>N</sub></b> vista nos terminais <b>a–b</b> (em Ω).",
              answerHint: "Ex.: 2",
              answer: { type: "scalar", values: [2], tol: 0.02 },
              hints: ["Anule E₁ (curto-circuito no ramo esquerdo). Agora R₁ = 3 Ω e R₂ = 6 Ω ficam em paralelo vistos de a–b!"],
              steps: [
                `Remova R<sub>L</sub> e anule E₁ = 9 V substituindo por um curto-circuito.`,
                `Visto de a–b: R<sub>Th</sub> = R₁ ∥ R₂ = ${H.frac("3 · 6", "3 + 6")} = ${H.frac("18", "9")} = <b>2 Ω</b>`
              ],
              finalHtml: "R<sub>Th</sub> = R<sub>N</sub> = <b>2 Ω</b>",
              hpPrime: {
                mode: "Modo Home",
                steps: [
                  {
                    label: "Com E₁ anulada (curto), faça R₁ ∥ R₂ pelos inversos",
                    keys: ["(", "3", "x⁻¹", "+", "6", "x⁻¹", ")", "x⁻¹", "ENTER"],
                    input: "(3^-1+6^-1)^-1",
                    output: "2"
                  }
                ]
              }
            },
            {
              id: "b",
              label: "b)",
              xp: 15,
              promptHtml: "Calcule a tensão de Thévenin <b>E<sub>Th</sub> = V<sub>ab aberto</sub></b> (em V).",
              answerHint: "Ex.: 6",
              answer: { type: "scalar", values: [6], tol: 0.02 },
              hints: ["Sem carga, E₁ forma um divisor de tensão simples sobre R₁ = 3 Ω e R₂ = 6 Ω."],
              steps: [
                `Com a–b aberto, toda a tensão E<sub>Th</sub> está sobre R₂ = 6 Ω:`,
                `E<sub>Th</sub> = 9 · ${H.frac("6", "3 + 6")} = ${H.frac("54", "9")} = <b>6 V</b>`
              ],
              finalHtml: "E<sub>Th</sub> = <b>6 V</b>",
              hpPrime: {
                mode: "Modo Home",
                steps: [
                  {
                    label: "Divisor de tensão aberto sobre R₂ = 6 Ω",
                    keys: ["9", "×", "6", "÷", "(", "3", "+", "6", ")", "ENTER"],
                    input: "9*(6/(3+6))",
                    output: "6"
                  }
                ]
              }
            },
            {
              id: "c",
              label: "c)",
              xp: 15,
              promptHtml: "Determine a <b>corrente de Norton I<sub>N</sub></b> (em A) e verifique a equivalência <code>E<sub>Th</sub> = R<sub>N</sub>·I<sub>N</sub></code>.",
              answerHint: "Ex.: 3",
              answer: { type: "scalar", values: [3], tol: 0.02 },
              hints: ["Com a–b em curto-circuito, toda a corrente de E₁ desvia de R₂ (I₂ = 0) e desce pelo curto!"],
              steps: [
                `Curto-circuitando a–b, a tensão sobre R₂ cai a zero (I<sub>R2</sub> = 0), logo toda corrente passa por R₁:`,
                `I<sub>N</sub> = ${H.frac("E₁", "R₁")} = ${H.frac("9 V", "3 Ω")} = <b>3 A</b>`,
                `Correlação: E<sub>Th</sub> = R<sub>N</sub> · I<sub>N</sub> = 2 · 3 = 6 V ✓`
              ],
              finalHtml: "I<sub>N</sub> = <b>3 A</b>",
              hpPrime: {
                mode: "Modo Home",
                steps: [
                  {
                    label: "Com a-b em curto, I_N = E₁ / R₁ (ou E_Th / R_Th)",
                    keys: ["9", "÷", "3", "ENTER"],
                    input: "9/3",
                    output: "3"
                  }
                ]
              }
            }
          ]
        },

        // ----- Q5: FASORES RMS & RLC SÉRIE (AULAS 09 E 10) -----
        {
          id: "q5",
          number: "5",
          points: "CA Base (Aulas 09–10)",
          topic: "Fasores RMS & RLC Série",
          statementHtml: "Domine a convenção RMS das aulas do Prof. Rafael Pippi e o circuito RLC série:",
          items: [
            {
              id: "a",
              label: "a) [Aula 09 pág. 19]",
              xp: 15,
              promptHtml: "Converta a onda temporal <code>i(t) = 14,14 · sen(377t + 30°) A</code> para a <b>forma fasorial RMS</b> utilizada em aula.",
              answerHint: "Ex.: 10∠30",
              answer: { type: "phasor", values: [{ mag: 10, deg: 30 }] },
              hints: ["Divida o valor de pico I_m = 14,14 por √2 ≈ 1,4142 e mantenha o ângulo +30°!"],
              steps: [
                `Valor eficaz (RMS): I<sub>rms</sub> = ${H.frac("I<sub>m</sub>", "√2")} = ${H.frac("14,14", "1,4142")} = <b>10 A</b>`,
                `Mantém a fase φ = +30° e frequência f = 377/(2π) = 60 Hz.`
              ],
              finalHtml: "İ = <b>10∠30° A</b>",
              hpPrime: {
                mode: "Modo Home (Angle: Degrees)",
                steps: [
                  {
                    label: "Converter valor de pico para RMS (dividir por √2)",
                    keys: ["14.14", "÷", "Shift", "x²", "2", "ENTER"],
                    input: "14.14/√(2)",
                    output: "9.9985 ≈ 10"
                  },
                  {
                    label: "Montar o fasor polar em módulo e ângulo",
                    keys: ["(", "10", ",", "Shift", "×", "30", ")", "ENTER"],
                    input: "(10, ∠30)",
                    output: "(10, ∠30)"
                  }
                ]
              }
            },
            {
              id: "b",
              label: "b) [Aula 10 pág. 18 — RLC Série]",
              xp: 20,
              promptHtml: "Uma fonte <b>E<sub>rms</sub> = 50∠0° V</b> alimenta em série um resistor <b>R = 3 Ω</b>, uma reatância indutiva <b>X<sub>L</sub> = 7 Ω</b> e uma reatância capacitiva <b>X<sub>C</sub> = 3 Ω</b>. Calcule o fasor da corrente <b>İ</b> (em A).",
              answerHint: "Ex.: 10∠-53,13",
              answer: { type: "phasor", values: [{ mag: 10, deg: -53.13 }] },
              hints: ["Z = R + j(X_L − X_C) = 3 + j(7 − 3) = 3 + j4 = 5∠53,13° Ω. Depois İ = Ė / Ż."],
              steps: [
                `Impedância total: Z = 3 + j(7 − 3) = <b>3 + j4 Ω</b>`,
                `Forma polar: |Z| = √(3² + 4²) = 5 Ω, φ = atan(4/3) = +53,13° ⇒ Ż = <b>5∠53,13° Ω</b>`,
                `Corrente: İ = ${H.frac("50∠0°", "5∠53,13°")} = <b>10∠−53,13° A</b>`
              ],
              finalHtml: "İ = <b>10∠−53,13° A</b> &nbsp;(V̇<sub>R</sub> = 30∠−53,13° V, V̇<sub>L</sub> = 70∠36,87° V, V̇<sub>C</sub> = 30∠−143,13° V)",
              hpPrime: {
                mode: "Modo Home (Degrees)",
                steps: [
                  {
                    label: "Dividir direto V̇ por Z = R + (X_L − X_C)·i (use Shift+2 para i)",
                    keys: ["(", "50", ",", "Shift", "×", "0", ")", "÷", "(", "3", "+", "(", "7", "-", "3", ")", "Shift", "2", ")", "ENTER"],
                    input: "(50, ∠0)/(3+(7-3)*i)",
                    output: "6-8*i"
                  },
                  {
                    label: "Converter o resultado da pilha para Polar na hora",
                    keys: ["↑", "Shift", "×"],
                    output: "(10, ∠-53.1301)",
                    note: "Basta selecionar o resultado 6-8*i no histórico e apertar Shift + ×!"
                  }
                ],
                tip: "Você não precisa converter Z para polar antes: a HP Prime divide Polar por Retangular diretamente!"
              }
            }
          ]
        },

        // ----- Q6: LISTA 11a — IRWIN (7.25, 7.29, 7.31) -----
        {
          id: "q6",
          number: "6",
          points: "Lista 11a — Irwin",
          topic: "Circuitos CA (Irwin 7.25, 7.29, 7.31)",
          statementHtml: "Exercícios oficiais da lista <b>CI1 - 11a (Irwin)</b> em regime permanente senoidal:",
          items: [
            {
              id: "a",
              label: "a) [Irwin 7.25]",
              xp: 20,
              promptHtml: "Uma fonte de corrente <b>İ<sub>F</sub> = 10∠30° A</b> (em ω = <b>377 rad/s</b>) alimenta em paralelo <b>R = 1 Ω</b> e <b>C = 100 µF</b>. Determine a corrente fasorial no resistor <b>İ<sub>R</sub></b> (em A).",
              answerHint: "Ex.: 9,99∠27,84",
              answer: { type: "phasor", values: [{ mag: 9.993, deg: 27.84 }] },
              hints: [
                "X_C = 1/(ωC) = 1/(377 · 100×10⁻⁶) ≈ 26,53 Ω ⇒ Z_C = −j26,53 Ω.",
                "Use Y_eq = 1/1 + j/26,53 = 1 + j0,0377 S ou divisor de corrente İ_R = İ_F · Z_C / (R + Z_C)."
              ],
              steps: [
                `Reatância capacitiva: X<sub>C</sub> = ${H.frac("1", "377 · 100×10⁻⁶")} = <b>26,53 Ω</b> ⇒ Y<sub>C</sub> = +j0,0377 S`,
                `Admitância total: Y<sub>T</sub> = 1 + j0,0377 = <b>1,0007∠+2,16° S</b> ⇒ Z<sub>T</sub> = 0,9993∠−2,16° Ω`,
                `Tensão comum: V̇ = İ<sub>F</sub> · Z<sub>T</sub> = (10∠30°)(0,9993∠−2,16°) = 9,993∠27,84° V`,
                `Corrente em R = 1 Ω: İ<sub>R</sub> = V̇ / 1 = <b>9,99∠27,84° A</b> &nbsp;(e İ<sub>C</sub> = 0,376∠117,84° A)`
              ],
              finalHtml: "İ<sub>R</sub> = <b>9,99∠27,84° A</b>",
              hpPrime: {
                mode: "Modo Home (Degrees)",
                steps: [
                  {
                    label: "Calcular a impedância do capacitor Z_C = -i/(ω·C) usando EEX para 100 µF",
                    keys: ["-", "Shift", "2", "÷", "(", "377", "×", "100", "EEX", "-", "6", ")", "ENTER"],
                    input: "-i/(377*100E-6)",
                    output: "-26.5252*i"
                  },
                  {
                    label: "Aplicar divisor de corrente direto com Z_C = Ans",
                    keys: ["(", "10", ",", "Shift", "×", "30", ")", "×", "Ans", "÷", "(", "1", "+", "Ans", ")", "ENTER"],
                    input: "(10, ∠30)*Ans/(1+Ans)",
                    output: "8.8362+4.6669*i"
                  },
                  {
                    label: "Alternar o resultado para forma Polar",
                    keys: ["↑", "Shift", "×"],
                    output: "(9.9929, ∠27.8442)"
                  }
                ]
              }
            },
            {
              id: "b",
              label: "b) [Irwin 7.29]",
              xp: 20,
              promptHtml: "Na Fig. P7.30 (Irwin 7.29), uma fonte de corrente <b>5∠30° A</b> alimenta em paralelo o resistor de <b>15 Ω</b> e o ramo composto por <b>1 Ω</b> em série com <b>−j12 Ω</b>. Determine o fasor <b>V̇<sub>o</sub></b> (tensão sobre o capacitor de −j12 Ω, em V).",
              note: "Observação: no gabarito impresso da lista está escrito <code>V_S = 45∠−23,13° A</code> (erro de digitação da unidade A em vez de V), mas o valor fasorial é exatamente 45∠−23,13°.",
              answerHint: "Ex.: 45∠-23,13",
              answer: { type: "phasor", values: [{ mag: 45, deg: -23.13 }] },
              hints: ["Divisor de corrente: İ_ramo = 5∠30° · 15 / (15 + 1 − j12) = 5∠30° · 15 / (16 − j12). Depois V̇_o = İ_ramo · (−j12)."],
              steps: [
                `Pelo divisor de corrente no ramo direito (1 − j12 Ω):<br>İ<sub>ramo</sub> = 5∠30° · ${H.frac("15", "15 + 1 − j12")} = 5∠30° · ${H.frac("15", "16 − j12")}`,
                `Convertendo 16 − j12 Ω para polar: √(16² + 12²) = 20 Ω, θ = atan(−12/16) = −36,87° ⇒ <b>20∠−36,87° Ω</b>`,
                `V̇<sub>o</sub> = İ<sub>ramo</sub> · (−j12) = 5∠30° · ${H.frac("15", "20∠−36,87°")} · 12∠−90° = <b>45∠−23,13° V</b>`
              ],
              finalHtml: "V̇<sub>o</sub> = <b>45∠−23,13° V</b>",
              hpPrime: {
                mode: "Modo Home (Degrees)",
                steps: [
                  {
                    label: "Calcular V̇_o em uma única linha (divisor de corrente × -12*i)",
                    keys: ["(", "5", ",", "Shift", "×", "30", ")", "×", "(", "15", "÷", "(", "16", "-", "12", "Shift", "2", ")", ")", "×", "(", "-", "12", "Shift", "2", ")", "ENTER"],
                    input: "(5, ∠30)*(15/(16-12*i))*(-12*i)",
                    output: "41.382-17.678*i"
                  },
                  {
                    label: "Converter o resultado para Polar",
                    keys: ["↑", "Shift", "×"],
                    output: "(45, ∠-23.1301)"
                  }
                ]
              }
            },
            {
              id: "c",
              label: "c) [Irwin 7.31]",
              xp: 20,
              promptHtml: "Na Fig. P7.31 (Irwin 7.31), uma fonte de tensão <b>2∠60° V</b> está em série com <b>1 Ω</b> e alimenta o paralelo de <b>+j2 Ω</b> com <b>−j3 Ω</b>, onde está medida a tensão <b>V̇<sub>o</sub></b>. Determine <b>V̇<sub>o</sub></b> (em V).",
              answerHint: "Ex.: 1,97∠69,46",
              answer: { type: "phasor", values: [{ mag: 1.973, deg: 69.46 }] },
              hints: ["Primeiro faça Z_p = (+j2) ∥ (−j3) = (2·3)/(j2 − j3) = +j6 Ω! Depois use divisor de tensão entre Z_p = +j6 Ω e R = 1 Ω."],
              steps: [
                `Paralelo das duas reatâncias: Z<sub>p</sub> = ${H.frac("(+j2)(−j3)", "+j2 − j3")} = ${H.frac("6", "−j")} = <b>+j6 Ω = 6∠90° Ω</b>`,
                `Divisor de tensão: V̇<sub>o</sub> = 2∠60° · ${H.frac("j6", "1 + j6")}`,
                `Em polar: 1 + j6 = √37∠atan(6) = <b>6,0828∠80,54° Ω</b>`,
                `V̇<sub>o</sub> = ${H.frac("(2∠60°)(6∠90°)", "6,0828∠80,54°")} = <b>1,97∠69,46° V</b>`
              ],
              finalHtml: "V̇<sub>o</sub> = <b>1,97∠69,46° V</b>",
              hpPrime: {
                mode: "Modo Home (Degrees)",
                steps: [
                  {
                    label: "Calcular a impedância paralela Z_p = (2i) ∥ (-3i)",
                    keys: ["(", "(", "2", "Shift", "2", ")", "x⁻¹", "+", "(", "-3", "Shift", "2", ")", "x⁻¹", ")", "x⁻¹", "ENTER"],
                    input: "((2*i)^-1+(-3*i)^-1)^-1",
                    output: "6*i"
                  },
                  {
                    label: "Aplicar divisor de tensão V̇_o = (2, ∠60) * Ans / (1 + Ans)",
                    keys: ["(", "2", ",", "Shift", "×", "60", ")", "×", "Ans", "÷", "(", "1", "+", "Ans", ")", "ENTER"],
                    input: "(2, ∠60)*Ans/(1+Ans)",
                    output: "0.6921+1.8474*i"
                  },
                  {
                    label: "Converter para Polar",
                    keys: ["↑", "Shift", "×"],
                    output: "(1.9728, ∠69.4614)"
                  }
                ]
              }
            }
          ]
        },

        // ----- Q7: LISTA 11a — NILSSON (9.24, 9.25, 9.28) -----
        {
          id: "q7",
          number: "7",
          points: "Lista 11a — Nilsson",
          topic: "Impedância & Admitância (Nilsson 9.24, 9.25, 9.28)",
          statementHtml: "Exercícios clássicos da lista <b>CI1 - 11a (Nilsson)</b> — domínio fasorial e regime permanente:",
          items: [
            {
              id: "a",
              label: "a) [Nilsson 9.24]",
              xp: 25,
              promptHtml: `Calcule a admitância equivalente <b>Y<sub>ab</sub></b> (em <b>Siemens, S</b>) da rede da Fig. P9.24: série de entrada <b>(13,6 − j12,8) Ω</b> conectada ao paralelo de 4 ramos verticais: <b>(6 − j2) Ω</b>, <b>(4 + j12) Ω</b>, <b>5 Ω</b> e <b>+j10 Ω</b>.`,
              answerHint: "Ex.: 0,05∠36,87",
              answer: { type: "phasor", values: [{ mag: 0.05, deg: 36.87 }], magTol: 0.04 },
              hints: [
                "Converta cada um dos 4 ramos em paralelo para admitância: Y₁ = 1/(6−j2), Y₂ = 1/(4+j12), Y₃ = 1/5, Y₄ = 1/(j10).",
                "Some Y_p = 0,375 − j0,125 S ⇒ inverta Z_p = 2,4 + j0,8 Ω ⇒ some (13,6 − j12,8) Ω ⇒ inverta para achar Y_ab!"
              ],
              steps: [
                `Admitâncias dos 4 ramos em paralelo:<br>• Y₁ = 1/(6 − j2) = (6 + j2)/40 = <b>0,15 + j0,05 S</b><br>• Y₂ = 1/(4 + j12) = (4 − j12)/160 = <b>0,025 − j0,075 S</b><br>• Y₃ = 1/5 = <b>0,20 S</b> &nbsp;|&nbsp; Y₄ = 1/(j10) = <b>−j0,10 S</b>`,
                `Soma paralela: Y<sub>p</sub> = (0,15+0,025+0,20) + j(0,05−0,075−0,10) = <b>0,375 − j0,125 S</b>`,
                `Impedância do bloco paralelo: Z<sub>p</sub> = 1 / (0,375 − j0,125) = <b>2,4 + j0,8 Ω</b>`,
                `Somando a série de entrada: Z<sub>ab</sub> = (13,6 − j12,8) + (2,4 + j0,8) = 16 − j12 Ω = <b>20∠−36,87° Ω</b>`,
                `Logo: Y<sub>ab</sub> = 1 / Z<sub>ab</sub> = <b>0,05∠36,87° S</b> &nbsp;(ou 50∠36,87° mS = 0,04 + j0,03 S)`
              ],
              finalHtml: "Y<sub>ab</sub> = <b>0,05∠36,87° S</b> = 50∠36,87° mS (0,04 + j0,03 S)",
              hpPrime: {
                mode: "Modo Home (Degrees)",
                steps: [
                  {
                    label: "Calcular a impedância equivalente do bloco paralelo Z_p direto pelos inversos",
                    keys: ["(", "1/(6-2i)", "+", "1/(4+12i)", "+", "1/5", "+", "1/(10i)", ")", "x⁻¹", "ENTER"],
                    input: "(1/(6-2*i)+1/(4+12*i)+1/5+1/(10*i))^-1",
                    output: "2.4+0.8*i"
                  },
                  {
                    label: "Somar a impedância série de entrada (13.6 - 12.8*i) e inverter para achar Y_ab = 1/Z_ab",
                    keys: ["(", "(", "13.6", "-", "12.8", "Shift", "2", ")", "+", "Ans", ")", "x⁻¹", "ENTER"],
                    input: "((13.6-12.8*i)+Ans)^-1",
                    output: "0.04+0.03*i"
                  },
                  {
                    label: "Alternar para Polar no histórico",
                    keys: ["↑", "Shift", "×"],
                    output: "(0.05, ∠36.8699)",
                    note: "Em milisiemens (mS): multiplique por 1000 → 50∠36,87° mS."
                  }
                ],
                tip: "Sem a HP Prime essa questão levaria 5 minutos de racionalização; com inversos complexos saem os 4 ramos em 15 segundos!"
              }
            },
            {
              id: "b",
              label: "b) [Nilsson 9.25]",
              xp: 20,
              promptHtml: "Na Fig. P9.25, uma fonte <b>v<sub>s</sub> = 750∠0° mV</b> (com ω = <b>5000 rad/s</b>) alimenta em série <b>R = 400 Ω</b>, <b>L = 40 mH</b> e <b>C = 0,4 µF</b>. Determine o fasor da corrente <b>İ<sub>o</sub></b> em <b>mA</b>.",
              answerHint: "Ex.: 1,5∠36,87",
              answer: { type: "phasor", values: [{ mag: 1.5, deg: 36.87 }] },
              hints: ["X_L = 5000 · 40×10⁻³ = 200 Ω; X_C = 1 / (5000 · 0,4×10⁻⁶) = 500 Ω. Logo Z = 400 + j(200 − 500) = 400 − j300 Ω."],
              steps: [
                `Reatâncias em ω = 5000 rad/s:<br>• X<sub>L</sub> = 5000 · 40×10⁻³ = <b>200 Ω</b><br>• X<sub>C</sub> = ${H.frac("1", "5000 · 0,4×10⁻⁶")} = <b>500 Ω</b>`,
                `Impedância série: Z = 400 + j(200 − 500) = 400 − j300 Ω = <b>500∠−36,87° Ω</b>`,
                `Corrente: İ<sub>o</sub> = ${H.frac("750∠0° mV", "500∠−36,87° Ω")} = <b>1,5∠+36,87° mA</b>`
              ],
              finalHtml: "İ<sub>o</sub> = <b>1,5∠36,87° mA</b> &nbsp;[i<sub>o</sub>(t) = 1,5·cos(5000t + 36,87°) mA]",
              hpPrime: {
                mode: "Modo Home (Degrees)",
                steps: [
                  {
                    label: "Montar Z = R + (ωL − 1/(ωC))*i usando EEX diretamente na divisão por 750 mV",
                    keys: ["(", "750", ",", "Shift", "×", "0", ")", "÷", "(", "400+((5000*40E-3)-(1/(5000*0.4E-6)))*i", ")", "ENTER"],
                    input: "750/(400+(5000*40E-3-1/(5000*0.4E-6))*i)",
                    output: "1.2+0.9*i"
                  },
                  {
                    label: "Converter para Polar (já sai em mA porque 750 estava em mV!)",
                    keys: ["↑", "Shift", "×"],
                    output: "(1.5, ∠36.8699)"
                  }
                ]
              }
            },
            {
              id: "c",
              label: "c) [Nilsson 9.28]",
              xp: 20,
              promptHtml: "Na Fig. P9.28, <b>v<sub>g</sub> = 64∠0° V</b> (com ω = <b>5000 rad/s</b>) está em série com um capacitor <b>C = 31,25 nF</b> ligado ao paralelo de <b>R = 2 kΩ</b> com <b>L = 500 mH</b>, onde se mede a tensão de saída <b>V̇<sub>o</sub></b> (em V).",
              answerHint: "Ex.: 17,97∠115,99",
              answer: { type: "phasor", values: [{ mag: 17.977, deg: 115.99 }] },
              hints: ["X_C = 1/(5000 · 31,25×10⁻⁹) = 6400 Ω; X_L = 5000 · 0,5 = 2500 Ω. Ache Z_p = 2000 ∥ j2500 e faça divisor de tensão!"],
              steps: [
                `Reatâncias em ω = 5000 rad/s:<br>• X<sub>C</sub> = ${H.frac("1", "5000 · 31,25×10⁻⁹")} = <b>6400 Ω</b> (Z<sub>C</sub> = −j6400 Ω)<br>• X<sub>L</sub> = 5000 · 0,5 = <b>2500 Ω</b> (Z<sub>L</sub> = +j2500 Ω)`,
                `Paralelo R ∥ Z<sub>L</sub>: Z<sub>p</sub> = ${H.frac("2000 · j2500", "2000 + j2500")} = <b>1219,51 + j975,61 Ω</b> (= 1561,74∠38,66° Ω)`,
                `Impedância total: Z<sub>T</sub> = −j6400 + (1219,51 + j975,61) = 1219,51 − j5424,39 Ω = <b>5559,78∠−77,33° Ω</b>`,
                `Divisor de tensão: V̇<sub>o</sub> = 64∠0° · ${H.frac("1561,74∠38,66°", "5559,78∠−77,33°")} = <b>17,97∠+115,98° V</b>`
              ],
              finalHtml: "V̇<sub>o</sub> = <b>17,97∠115,98° V</b>",
              hpPrime: {
                mode: "Modo Home (Degrees)",
                steps: [
                  {
                    label: "Calcular Z_p = 2 kΩ ∥ jωL e salvar em Z (use 2E3 e 500E-3)",
                    keys: ["(", "2E3^-1", "+", "(5000*500E-3*i)^-1", ")", "x⁻¹", "Shift", "EEX", "Z", "ENTER"],
                    input: "(2E3^-1+(5000*500E-3*i)^-1)^-1▶Z",
                    output: "1219.51+975.61*i"
                  },
                  {
                    label: "Calcular Z_C = -i/(ωC) e fazer o divisor de tensão 64*Z/(Z+Z_C)",
                    keys: ["64", "×", "Z", "÷", "(", "Z", "-", "i/(5000*31.25E-9)", ")", "ENTER"],
                    input: "64*Z/(Z-i/(5000*31.25E-9))",
                    output: "-7.8778+16.1596*i"
                  },
                  {
                    label: "Alternar o resultado para Polar",
                    keys: ["↑", "Shift", "×"],
                    output: "(17.9775, ∠115.986)"
                  }
                ]
              }
            }
          ]
        },

        // ----- Q8: LISTA 13a — IRWIN 9.4 (POTÊNCIA COMPLEXA) -----
        {
          id: "q8",
          number: "8",
          points: "Lista 13a — Potência (Irwin 9.4)",
          topic: "Potência Complexa & Absorvida por Elemento",
          statementHtml: `Na rede da <b>Fig. P9.4 (Lista CI1 - 13a)</b>, uma fonte de corrente <b>İ<sub>F</sub> = 6∠0° A (RMS)</b> alimenta em paralelo dois ramos: Ramo 1 com <b>2 Ω + j2 Ω</b> e Ramo 2 com <b>2 Ω − j1 Ω</b>.
            ${svgBox(410, 145, `
              <line x1="65" y1="30" x2="345" y2="30" stroke="#93c5fd" stroke-width="2.5"/>
              <line x1="65" y1="125" x2="345" y2="125" stroke="#93c5fd" stroke-width="2.5"/>
              <line x1="65" y1="30" x2="65" y2="57" stroke="#93c5fd" stroke-width="2.5"/>
              <line x1="65" y1="97" x2="65" y2="125" stroke="#93c5fd" stroke-width="2.5"/>
              <circle cx="65" cy="77" r="20" fill="#172554" stroke="#fbbf24" stroke-width="2"/>
              <line x1="65" y1="89" x2="65" y2="66" stroke="#fbbf24" stroke-width="2.2"/>
              <polygon points="65,61 60,70 70,70" fill="#fbbf24"/>
              <text x="20" y="81" fill="#fbbf24" font-size="11" font-weight="bold">6∠0° A</text>
              <line x1="215" y1="30" x2="215" y2="125" stroke="#34d399" stroke-width="2.5"/>
              <rect x="195" y="48" width="40" height="58" rx="5" fill="#1e293b" stroke="#34d399" stroke-width="2"/>
              <text x="215" y="72" fill="#34d399" font-size="11" text-anchor="middle">2 Ω</text>
              <text x="215" y="92" fill="#34d399" font-size="11" text-anchor="middle">+j2 Ω</text>
              <line x1="345" y1="30" x2="345" y2="125" stroke="#f472b6" stroke-width="2.5"/>
              <rect x="325" y="48" width="40" height="58" rx="5" fill="#1e293b" stroke="#f472b6" stroke-width="2"/>
              <text x="345" y="72" fill="#f472b6" font-size="11" text-anchor="middle">2 Ω</text>
              <text x="345" y="92" fill="#f472b6" font-size="11" text-anchor="middle">−j1 Ω</text>
            `)}`,
          items: [
            {
              id: "a",
              label: "a)",
              xp: 20,
              promptHtml: "Calcule o fasor da <b>potência complexa fornecida pela fonte Ṡ<sub>FONTE</sub></b> (em VA).",
              note: "Convenção da disciplina: fasores dados como valores RMS, logo <code>Ṡ = V̇<sub>T</sub> · İ*</code>.",
              answerHint: "Ex.: 55,22∠4,40",
              answer: { type: "phasor", values: [{ mag: 55.22, deg: 4.4 }] },
              hints: ["Calcule Z_eq = (2+j2) ∥ (2−j1). Ache V̇_T = 6∠0° · Z_eq e aplique Ṡ = V̇_T · (6∠0°)*."],
              steps: [
                `Impedância equivalente: Z<sub>eq</sub> = ${H.frac("(2 + j2)(2 − j1)", "(2 + j2) + (2 − j1)")} = ${H.frac("6 + j2", "4 + j1")} = ${H.frac("(6+j2)(4−j1)", "17")} = <b>1,5294 + j0,1176 Ω</b>`,
                `Tensão nos terminais: V̇<sub>T</sub> = 6∠0° · Z<sub>eq</sub> = 9,1765 + j0,7059 V = <b>9,2036∠4,40° V</b>`,
                `Potência complexa fornecida: Ṡ<sub>FONTE</sub> = V̇<sub>T</sub> · İ* = (9,2036∠4,40°) · (6∠0°) = <b>55,22∠4,40° VA</b>`
              ],
              finalHtml: "Ṡ<sub>FONTE</sub> = <b>55,22∠4,40° VA</b> &nbsp;(P<sub>total</sub> = 55,06 W, Q<sub>total</sub> = +4,24 VAr)",
              hpPrime: {
                mode: "Modo Home (Degrees)",
                steps: [
                  {
                    label: "Calcular a tensão V̇_T = İ · Z_eq e armazenar em V",
                    keys: ["6", "×", "(", "(2+2*i)^-1", "+", "(2-1*i)^-1", ")", "x⁻¹", "Shift", "EEX", "V", "ENTER"],
                    input: "6*((2+2*i)^-1+(2-1*i)^-1)^-1▶V",
                    output: "9.1765+0.7059*i"
                  },
                  {
                    label: "Aplicar Ṡ = V · CONJ(İ) usando Toolbox → Math → Complex → CONJ",
                    keys: ["V", "×", "Toolbox", "CONJ", "(6)", "ENTER"],
                    input: "V*CONJ(6)",
                    output: "55.0588+4.2353*i",
                    note: "Como İ = 6∠0° é real, CONJ(6) = 6; com outro ângulo, use CONJ((6, ∠θ))!"
                  },
                  {
                    label: "Alternar para Polar (|S|∠φ)",
                    keys: ["↑", "Shift", "×"],
                    output: "(55.2215, ∠4.3987)"
                  }
                ]
              }
            },
            {
              id: "b",
              label: "b)",
              xp: 20,
              promptHtml: "Determine a <b>potência ativa média absorvida pelo resistor de 2 Ω do ramo indutivo (2 + j2 Ω)</b> (em W).",
              note: "Atenção ao detalhe: os dois resistores de 2 Ω absorvem <b>21,18 W</b> (ramo indutivo 2+j2) e <b>33,88 W</b> (ramo capacitivo 2−j1), cuja soma fecha 55,06 W! No gabarito da lista os rótulos esquerda/direita foram trocados.",
              answerHint: "Ex.: 21,18",
              answer: { type: "scalar", values: [21.18], tol: 0.02 },
              hints: ["Ache I₁ = V̇_T / (2 + j2) e faça P = |I₁|² · R. E lembre: indutor e capacitor ideais absorvem P_L = P_C = 0 W!"],
              steps: [
                `Corrente no ramo (2 + j2 Ω): |İ₁| = ${H.frac("|V̇<sub>T</sub>|", "|2 + j2|")} = ${H.frac("9,2036", "√8")} = <b>3,2540 A</b>`,
                `Potência média em R = 2 Ω (ramo 2+j2): P = |İ₁|² · 2 = (3,2540)² · 2 = <b>21,18 W</b>`,
                `No outro ramo (2 − j1 Ω): |İ₂| = 9,2036/√5 = 4,116 A ⇒ P = (4,116)²·2 = <b>33,88 W</b>. Soma = 55,06 W ✓`
              ],
              finalHtml: "P<sub>2Ω (ramo 2+j2)</sub> = <b>21,18 W</b> &nbsp;|&nbsp; P<sub>2Ω (ramo 2−j1)</sub> = 33,88 W &nbsp;|&nbsp; P<sub>L</sub> = P<sub>C</sub> = 0 W",
              hpPrime: {
                mode: "Modo Home (usando V salvo)",
                steps: [
                  {
                    label: "Calcular P = ABS(V / (2+2i))² · 2 (ABS pega o módulo da corrente fasorial)",
                    keys: ["Toolbox", "ABS", "(V/(2+2*i))", "^2", "×", "2", "ENTER"],
                    input: "ABS(V/(2+2*i))^2*2",
                    output: "21.1765",
                    note: "Para o resistor de 2 Ω do ramo (2 - 1*i): faça ABS(V/(2-i))^2*2 = 33.8824 W!"
                  }
                ]
              }
            }
          ]
        },

        // ----- Q9: LISTA 13a — IRWIN 9.50, 9.51 & 9.56 -----
        {
          id: "q9",
          number: "9",
          points: "Lista 13a — Potência & Linha",
          topic: "Tensão na Fonte com Impedância de Linha (Irwin 9.50–9.56)",
          statementHtml: "Problemas clássicos de alimentação de cargas industriais através de linhas de transmissão com impedância <code>R + jX</code>:",
          items: [
            {
              id: "a",
              label: "a) [Irwin 9.50]",
              xp: 25,
              promptHtml: "Uma linha de impedância <b>Z<sub>linha</sub> = 0,08 + j0,2 Ω</b> alimenta duas cargas em paralelo sob <b>V̇<sub>carga</sub> = 220∠0° V<sub>rms</sub></b>: Carga 1 de <b>40 kW</b> (FP = <b>0,8 atrasado</b>) e Carga 2 de <b>30 kW</b> (FP = <b>0,707 atrasado</b>). Determine o fasor da <b>tensão na fonte V̇<sub>F</sub></b> (em V).",
              answerHint: "Ex.: 302,9∠7,93",
              answer: { type: "phasor", values: [{ mag: 302.9, deg: 7.93 }] },
              hints: [
                "Calcule Q₁ = P₁·tan(acos(0,8)) = 30 kVAr e Q₂ = P₂·tan(acos(0,707)) ≈ 30 kVAr.",
                "Logo Ṡ_carga = 70 + j60 kVA. Ache İ = (Ṡ_carga / 220∠0°)* e faça V̇_F = 220∠0° + İ · (0,08 + j0,2)."
              ],
              steps: [
                `Cargas totais: P<sub>T</sub> = 40 + 30 = <b>70 kW</b>.<br>• Q₁ = 40·tan(acos 0,8) = 40·0,75 = <b>30 kVAr</b><br>• Q₂ = 30·tan(acos 0,707) ≈ <b>30 kVAr</b> ⇒ Q<sub>T</sub> = <b>60 kVAr</b>`,
                `Potência complexa nas cargas: Ṡ = 70.000 + j60.000 VA`,
                `Corrente na linha: İ = (Ṡ / V̇<sub>carga</sub>)* = ${H.frac("70000 − j60000", "220∠0°")} = <b>318,18 − j272,73 A</b>`,
                `Tensão na fonte: V̇<sub>F</sub> = 220∠0° + (318,18 − j272,73)(0,08 + j0,2) = 300,00 + j41,82 = <b>302,9∠7,93° V</b>`
              ],
              finalHtml: "V̇<sub>F</sub> = <b>302,9∠7,93° V</b>",
              hpPrime: {
                mode: "Modo Home (Degrees)",
                steps: [
                  {
                    label: "Montar S_T = P_T + i·Q_T diretamente usando TAN(ACOS(fp)) e salvar em S",
                    keys: ["(40E3+30E3)", "+", "(40E3*TAN(ACOS(0.8))+30E3*TAN(ACOS(0.707)))*i", "Shift", "EEX", "S", "ENTER"],
                    input: "70000+(40000*TAN(ACOS(0.8))+30000*TAN(ACOS(0.707)))*i▶S",
                    output: "70000+60017.16*i"
                  },
                  {
                    label: "Calcular İ = CONJ(S / 220) e V̇_F = 220 + İ · (0.08 + 0.2*i)",
                    keys: ["220", "+", "Toolbox", "CONJ", "(S/220)", "×", "(0.08+0.2*i)", "ENTER"],
                    input: "220+CONJ(S/220)*(0.08+0.2*i)",
                    output: "300.0082+41.8149*i"
                  },
                  {
                    label: "Converter V̇_F para Polar",
                    keys: ["↑", "Shift", "×"],
                    output: "(302.9083, ∠7.935)"
                  }
                ]
              }
            },
            {
              id: "b",
              label: "b) [Irwin 9.51 + 9.56]",
              xp: 25,
              promptHtml: "No problema <b>P9.51 / P9.56</b>, a última carga consome <b>P₂ = 18 kW</b> com <b>FP = 0,8 em atraso</b> sob <b>220∠0° V<sub>rms</sub></b>. Calcule a <b>potência reativa do capacitor Q<sub>C</sub></b> (em <b>kVAr</b>) que se deve pôr em paralelo com essa carga para elevar seu FP para <b>0,9 em atraso</b>.",
              answerHint: "Ex.: 4,78",
              answer: { type: "scalar", values: [4.78], tol: 0.02 },
              hints: ["Q_C = P₂ · (tan(acos 0,8) − tan(acos 0,9))."],
              steps: [
                `Ângulos: φ₁ = acos(0,8) = <b>36,87°</b> (tan φ₁ = 0,75) &nbsp;|&nbsp; φ₂ = acos(0,9) = <b>25,84°</b> (tan φ₂ = 0,4843)`,
                `Reativo inicial: Q₁ = 18 · 0,75 = <b>13,50 kVAr</b>`,
                `Reativo final desejado: Q₂ = 18 · 0,4843 = <b>8,72 kVAr</b>`,
                `Banco capacitivo necessário: Q<sub>C</sub> = Q₁ − Q₂ = 13,50 − 8,72 = <b>4,78 kVAr</b>`
              ],
              finalHtml: "Q<sub>C</sub> = <b>4,78 kVAr</b> &nbsp;(e na P9.51 completa: V̇<sub>F</sub> ≈ 281,7∠8,49° V, FP<sub>entrada</sub> = 0,756)",
              hpPrime: {
                mode: "Modo Home (Angle: Degrees)",
                steps: [
                  {
                    label: "Aplicar Q_C = P*(TAN(ACOS(fp1)) - TAN(ACOS(fp2))) direto em kW/kVAr",
                    keys: ["18", "×", "(", "TAN", "(", "ACOS", "(0.8))", "-", "TAN", "(", "ACOS", "(0.9)))", "ENTER"],
                    input: "18*(TAN(ACOS(0.8))-TAN(ACOS(0.9)))",
                    output: "4.7822"
                  }
                ],
                tip: "Digite P = 18 (em kW) para receber Q_C = 4.7822 direto em kVAr!"
              }
            }
          ]
        },

        // ----- Q10: LISTA 13a — IRWIN 9.58 & 9.59 (DIMENSIONAMENTO DE C) -----
        {
          id: "q10",
          number: "10",
          points: "Lista 13a — ANEEL & Capacitores",
          topic: "Dimensionamento de Banco de Capacitores (μF)",
          statementHtml: "Cálculo direto da capacitância <b>C em µF</b> para correção de fator de potência em redes de <b>220 V<sub>rms</sub> / 60 Hz</b>:",
          items: [
            {
              id: "a",
              label: "a) [Irwin 9.58]",
              xp: 20,
              promptHtml: "Uma planta industrial consome <b>60 kW</b> com <b>FP = 0,5 em atraso</b> de uma linha de <b>220 V<sub>rms</sub></b> a <b>60 Hz</b>. Determine a capacitância <b>C</b> (em <b>µF</b>) a colocar em paralelo para elevar o FP para <b>0,9 em atraso</b>.",
              answerHint: "Ex.: 4102,6",
              answer: { type: "scalar", values: [4102.9, 4102.6], tol: 0.02 },
              hints: ["Q_C = P·(tan(acos 0,5) − tan(acos 0,9)). Depois C = Q_C / (2π·60·220²)."],
              steps: [
                `φ₁ = acos(0,5) = 60° (tan = √3 = 1,7321) &nbsp;|&nbsp; φ₂ = acos(0,9) = 25,84° (tan = 0,4843)`,
                `Q<sub>C</sub> = 60.000 · (1,7321 − 0,4843) = <b>74.868 VAr</b>`,
                `C = ${H.frac("74.868", "2π · 60 · 220²")} = ${H.frac("74.868", "18.246.370")} = 0,004103 F = <b>4102,9 µF</b>`
              ],
              finalHtml: "C ≈ <b>4102,6 µF</b>",
              hpPrime: {
                mode: "Modo Home (Angle: Degrees)",
                steps: [
                  {
                    label: "Calcular Q_cap em VAr e converter para µF na segunda linha (use Shift+3 para π e EEX)",
                    keys: ["60E3", "×", "(TAN(ACOS(0.5))-TAN(ACOS(0.9)))", "ENTER"],
                    input: "60E3*(TAN(ACOS(0.5))-TAN(ACOS(0.9)))",
                    output: "74864.26"
                  },
                  {
                    label: "Dividir por (2*π*60*220²) e multiplicar por 1E6 para sair em µF",
                    keys: ["(", "Ans", "÷", "(2*π*60*220^2)", ")", "×", "1E6", "ENTER"],
                    input: "(Ans/(2*π*60*220^2))*1E6",
                    output: "4102.96"
                  }
                ]
              }
            },
            {
              id: "b",
              label: "b) [Irwin 9.59 — Meta ANEEL 0,92!]",
              xp: 20,
              promptHtml: "Uma pequena planta com motores consome <b>64 kW</b> com <b>FP = 0,68 em atraso</b> em <b>220 V<sub>rms</sub> / 60 Hz</b>. Para atender à norma (elevando para <b>FP = 0,92 em atraso</b>), qual o valor da capacitância <b>C</b> necessária (em <b>µF</b>)?",
              answerHint: "Ex.: 2287,7",
              answer: { type: "scalar", values: [2287.8, 2287.7], tol: 0.02 },
              hints: ["φ₁ = acos(0,68) = 47,16° (tan = 1,0783); φ₂ = acos(0,92) = 23,07° (tan = 0,4260)."],
              steps: [
                `φ₁ = acos(0,68) = 47,16° (tan = 1,0783) &nbsp;|&nbsp; φ₂ = acos(0,92) = 23,07° (tan = 0,4260)`,
                `Q<sub>C</sub> = 64.000 · (1,0783 − 0,4260) = <b>41.745 VAr</b>`,
                `C = ${H.frac("41.745", "2π · 60 · 220²")} = 0,0022878 F = <b>2287,8 µF</b>`
              ],
              finalHtml: "C ≈ <b>2287,7 µF</b>",
              hpPrime: {
                mode: "Modo Home (Angle: Degrees)",
                steps: [
                  {
                    label: "Fórmula direta em 1 linha saindo já em µF (meta ANEEL = 0.92)",
                    keys: ["(64E3*(TAN(ACOS(0.68))-TAN(ACOS(0.92)))/(2*π*60*220^2))*1E6", "ENTER"],
                    input: "(64E3*(TAN(ACOS(0.68))-TAN(ACOS(0.92)))/(2*π*60*220^2))*1E6",
                    output: "2287.86"
                  }
                ],
                tip: "Dica de prova: aperte ↑ na pilha para reutilizar essa linha nas outras questões de correção de FP, só trocando P, fp1, fp2 e V!"
              }
            }
          ]
        },

        // ----- Q11: TRIFÁSICO Y, DELTA E NEUTRO DESEQUILIBRADO -----
        {
          id: "q11",
          number: "11",
          points: "Trifásico (Aulas 14–15)",
          topic: "Sistemas Trifásicos Y, Δ & Neutro",
          statementHtml: "Exercícios práticos das Aulas 14 e 15 sobre sequência de fase, cargas em Estrela/Delta e sistema desequilibrado:",
          items: [
            {
              id: "a",
              label: "a) [Aula 14 pág. 29–30 — Neutro Desequilibrado]",
              xp: 15,
              promptHtml: "Em um sistema estrela (Y) desequilibrado a 4 fios, as correntes medidas nas fases são <b>İ<sub>A</sub> = 3∠0° A</b>, <b>İ<sub>B</sub> = 2∠−120° A</b> e <b>İ<sub>C</sub> = 1∠+120° A</b>. Calcule o fasor da corrente de retorno no neutro <b>İ<sub>N</sub></b> (em A).",
              answerHint: "Ex.: 1,73∠-30",
              answer: { type: "phasor", values: [{ mag: 1.732, deg: -30 }] },
              hints: ["Converta os 3 fasores para a forma retangular e some: İ_N = İ_A + İ_B + İ_C!"],
              steps: [
                `Em retangular:<br>• İ<sub>A</sub> = 3 + j0<br>• İ<sub>B</sub> = 2·cos(−120°) + j2·sen(−120°) = −1 − j1,732<br>• İ<sub>C</sub> = 1·cos(120°) + j1·sen(120°) = −0,5 + j0,866`,
                `Soma no neutro: İ<sub>N</sub> = (3 − 1 − 0,5) + j(0 − 1,732 + 0,866) = <b>1,5 − j0,866 A</b>`,
                `Passando para polar: √(1,5² + 0,866²) = <b>1,73 A</b>, θ = atan(−0,866/1,5) = <b>−30°</b>`
              ],
              finalHtml: "İ<sub>N</sub> = <b>1,73∠−30° A</b>",
              hpPrime: {
                mode: "Modo Home (Degrees)",
                steps: [
                  {
                    label: "Somar os 3 fasores polares diretamente entre parênteses (r, ∠θ)",
                    keys: ["(3, ∠0)", "+", "(2, ∠-120)", "+", "(1, ∠120)", "ENTER"],
                    input: "(3, ∠0)+(2, ∠-120)+(1, ∠120)",
                    output: "1.5-0.8660*i"
                  },
                  {
                    label: "Alternar o resultado para Polar no histórico",
                    keys: ["↑", "Shift", "×"],
                    output: "(1.7321, ∠-30)"
                  }
                ]
              }
            },
            {
              id: "b",
              label: "b) [Aula 15 pág. 2 — Carga em Estrela]",
              xp: 15,
              promptHtml: "Um gerador simétrico de sequência positiva (V̇<sub>ab</sub> = 380∠0° V) alimenta uma carga equilibrada ligada em <b>Estrela (Y)</b> com <b>Z<sub>c</sub> = 5∠50° Ω</b> por fase. Determine o fasor da corrente de linha <b>İ<sub>an</sub></b> (em A).",
              answerHint: "Ex.: 44∠-80",
              answer: { type: "phasor", values: [{ mag: 44, deg: -80 }], magTol: 0.025 },
              hints: ["Primeiro ache a tensão de fase V̇_an = (V_L / √3) ∠ (0° − 30°) ≈ 220∠−30° V. Depois İ_an = V̇_an / Z_c."],
              steps: [
                `No Y: V<sub>fase</sub> = ${H.frac("380", "√3")} ≈ <b>219,4 V</b> (no slide o professor adota 220 V) e atrasa 30° em relação à linha:`,
                `V̇<sub>an</sub> = <b>220∠−30° V</b>`,
                `Corrente de fase (= linha no Y): İ<sub>an</sub> = ${H.frac("220∠−30°", "5∠50°")} = <b>44∠−80° A</b>`
              ],
              finalHtml: "İ<sub>an</sub> = <b>44∠−80° A</b> &nbsp;(İ<sub>bn</sub> = 44∠−200° A, İ<sub>cn</sub> = 44∠40° A)",
              hpPrime: {
                mode: "Modo Home (Degrees)",
                steps: [
                  {
                    label: "Passar V̇_ab de linha para fase (divide por √3 e gira -30°), e dividir por Z_c = (5, ∠50)",
                    keys: ["(", "380", "÷", "√(3)", ")", "×", "(1, ∠-30)", "÷", "(5, ∠50)", "ENTER"],
                    input: "((380/√(3)), ∠-30)/(5, ∠50)",
                    output: "7.619-43.212*i",
                    note: "Se usar 220 V arredondado como no slide: (220, ∠-30)/(5, ∠50)."
                  },
                  {
                    label: "Alternar para Polar (≈ 43.88∠-80° ou 44∠-80° com V_F = 220 V)",
                    keys: ["↑", "Shift", "×"],
                    output: "(43.8786, ∠-80)"
                  }
                ]
              }
            },
            {
              id: "c",
              label: "c) [Aula 15 pág. 10 — Carga em Delta]",
              xp: 20,
              promptHtml: "Agora a mesma impedância equilibrada <b>Z<sub>c</sub> = 5∠50° Ω</b> por fase está ligada em <b>Triângulo (Δ)</b> a uma rede de linha <b>V̇<sub>ab</sub> = 220∠0° V</b> (sequência ABC). Calcule o fasor da <b>corrente de linha İ<sub>a</sub></b> (em A).",
              answerHint: "Ex.: 76,2∠-80",
              answer: { type: "phasor", values: [{ mag: 76.21, deg: -80 }] },
              hints: ["No Δ, V_fase = V_linha = 220∠0° V ⇒ ache İ_ab = V̇_ab / Z_c = 44∠−50° A. Depois İ_a = √3 · İ_ab ∠−30°!"],
              steps: [
                `No Δ, a tensão na fase é a própria tensão de linha: V̇<sub>ab</sub> = 220∠0° V`,
                `Corrente de fase: İ<sub>ab</sub> = ${H.frac("220∠0°", "5∠50°")} = <b>44∠−50° A</b>`,
                `Corrente de linha (multiplica por √3 e atrasa 30°):<br>İ<sub>a</sub> = √3 · (44∠−50°) ∠−30° = <b>76,2∠−80° A</b>`
              ],
              finalHtml: "İ<sub>a</sub> = <b>76,2∠−80° A</b> &nbsp;(İ<sub>b</sub> = 76,2∠−200° A, İ<sub>c</sub> = 76,2∠40° A)",
              hpPrime: {
                mode: "Modo Home (Degrees)",
                steps: [
                  {
                    label: "Calcular İ_ab = (220, ∠0)/(5, ∠50) e já multiplicar por (√3, ∠-30) para virar corrente de linha İ_a",
                    keys: ["(", "(220, ∠0)", "÷", "(5, ∠50)", ")", "×", "(√(3), ∠-30)", "ENTER"],
                    input: "((220, ∠0)/(5, ∠50))*(√(3), ∠-30)",
                    output: "13.234-75.052*i"
                  },
                  {
                    label: "Alternar para Polar no histórico",
                    keys: ["↑", "Shift", "×"],
                    output: "(76.2102, ∠-80)"
                  }
                ]
              }
            }
          ]
        },

        // ----- Q12: POTÊNCIA TRIFÁSICA (AULA 15 PÁGS 16–19) -----
        {
          id: "q12",
          number: "12",
          points: "Potência Trifásica (Aula 15)",
          topic: "Potência Ativa, Reativa, Aparente & FP em 3φ",
          statementHtml: "No exercício clássico do Boylestad (Cap. 22, Aula 15 págs. 16–19), uma linha trifásica com tensão de linha <b>V<sub>L</sub> = 173,2 V</b> alimenta uma carga equilibrada em <b>Estrela (Y)</b> onde cada ramo possui <b>R = 3 Ω</b> em série com <b>X<sub>L</sub> = 4 Ω</b>.",
          items: [
            {
              id: "a",
              label: "a)",
              xp: 15,
              promptHtml: "Calcule a <b>Potência Ativa trifásica total P<sub>3φ</sub></b> (em <b>W</b>).",
              answerHint: "Ex.: 3600",
              answer: { type: "scalar", values: [3600], tol: 0.02 },
              hints: ["V_fase = 173,2 / √3 = 100 V. Z_fase = 3 + j4 = 5∠53,13° Ω ⇒ I_fase = I_L = 100/5 = 20 A. P_3φ = √3·V_L·I_L·cos(53,13°)."],
              steps: [
                `Tensão de fase: V<sub>F</sub> = ${H.frac("173,2", "√3")} = <b>100 V</b>`,
                `Impedância por fase: Z<sub>F</sub> = 3 + j4 = <b>5∠53,13° Ω</b> ⇒ I<sub>F</sub> = I<sub>L</sub> = ${H.frac("100", "5")} = <b>20 A</b>`,
                `Potência por fase: P<sub>1φ</sub> = V<sub>F</sub>·I<sub>F</sub>·cos(53,13°) = 100·20·0,6 = 1200 W`,
                `Potência trifásica: P<sub>3φ</sub> = 3·P<sub>1φ</sub> = √3·173,2·20·0,6 = <b>3600 W</b>`
              ],
              finalHtml: "P<sub>3φ</sub> = <b>3600 W</b>",
              hpPrime: {
                mode: "Modo Home (Degrees)",
                steps: [
                  {
                    label: "Achar I_L = (V_L / √3) / |Z| e o ângulo φ = ARG(3+4i) salvando S_3φ complexa",
                    keys: ["3", "×", "(", "(173.2/√(3))", "×", "CONJ((173.2/√(3))/(3+4*i))", ")", "ENTER"],
                    input: "3*(173.2/√(3))*CONJ((173.2/√(3))/(3+4*i))",
                    output: "3599.79+4799.72*i",
                    note: "A parte real é P_3φ = 3600 W e a imaginária é Q_3φ = 4800 VAr!"
                  }
                ]
              }
            },
            {
              id: "b",
              label: "b)",
              xp: 15,
              promptHtml: "Calcule a <b>Potência Reativa trifásica Q<sub>3φ</sub></b> (em <b>VAr</b>), sabendo que S<sub>3φ</sub> = 6000 VA.",
              answerHint: "Ex.: 4800",
              answer: { type: "scalar", values: [4800], tol: 0.02 },
              hints: ["Q_3φ = √3·V_L·I_L·sen(53,13°) = √(6000² − 3600²)."],
              steps: [
                `sen(53,13°) = 4/5 = 0,8`,
                `Q<sub>3φ</sub> = √3 · 173,2 · 20 · 0,8 = 3 · (100 · 20 · 0,8) = <b>4800 VAr (indutivo)</b>`,
                `Fator de potência: FP = P/S = 3600/6000 = <b>0,6 indutivo</b>`
              ],
              finalHtml: "Q<sub>3φ</sub> = <b>4800 VAr</b> &nbsp;|&nbsp; S<sub>3φ</sub> = 6000 VA &nbsp;|&nbsp; FP = 0,6 atrasado",
              hpPrime: {
                mode: "Modo Home (Degrees)",
                steps: [
                  {
                    label: "Usando diretamente Q_3φ = √3 · V_L · I_L · SIN(ARG(3+4i))",
                    keys: ["Shift", "x²", "3", "×", "173.2", "×", "20", "×", "SIN(ARG(3+4*i))", "ENTER"],
                    input: "√(3)*173.2*20*SIN(ARG(3+4*i))",
                    output: "4799.86 ≈ 4800",
                    note: "Se acabou de rodar o item (a) na Home, basta ler a parte imaginária IM(Ans) e ↑ Shift + × para ver S_3φ = 6000∠53.13° VA!"
                  }
                ]
              }
            }
          ]
        }
      ]
    },

    // ========================================================================
    // 4. GERADORES INFINITOS (8 TIPOS COBRINDO TODA A DISCIPLINA)
    // ========================================================================
    generators: [
      {
        id: "cc-misto",
        title: "🔌 CC Misto & Divisor",
        make() {
          // R2 e R3 em paralelo escolhidos para R_p inteiro
          const pairs = [
            [6, 3, 2], [12, 4, 3], [12, 6, 4], [10, 15, 6], [12, 12, 6], [18, 9, 6], [20, 30, 12]
          ];
          const [r2, r3, rp] = M.pick(pairs);
          const r1 = M.pick([2, 3, 4, 5, 6, 8]);
          const req = r1 + rp;
          const it = M.rnd(2, 6);
          const e = it * req;
          const vPar = it * rp;
          const i3 = vPar / r3;
          return {
            label: "[Gerado — CC Misto]",
            promptHtml: `Uma fonte <b>E = ${e} V</b> está ligada em série com <b>R₁ = ${r1} Ω</b> e alimenta o paralelo de <b>R₂ = ${r2} Ω</b> com <b>R₃ = ${r3} Ω</b>. Calcule a <b>corrente I₃</b> que passa por R₃ (em A).`,
            answerHint: "Ex.: 2 ou 2,5",
            answer: { type: "scalar", values: [i3], tol: 0.02 },
            hints: [`Reduza R₂∥R₃ = (${r2}·${r3})/(${r2}+${r3}) = ${rp} Ω e some R₁ = ${r1} Ω para achar I_T.`],
            steps: [
              `Paralelo: R<sub>2∥3</sub> = ${H.frac(`${r2}·${r3}`, `${r2}+${r3}`)} = <b>${rp} Ω</b>`,
              `Resistência total: R<sub>eq</sub> = ${r1} + ${rp} = <b>${req} Ω</b> ⇒ I<sub>T</sub> = ${e}/${req} = <b>${it} A</b>`,
              `Tensão no paralelo: V<sub>p</sub> = ${it} · ${rp} = ${vPar} V ⇒ I₃ = ${vPar}/${r3} = <b>${fNum(i3)} A</b>`
            ],
            finalHtml: `I₃ = <b>${fNum(i3)} A</b>`,
            hpPrime: {
              mode: "Modo Home",
              steps: [
                {
                  label: "Calcular R_eq e I_T usando inversos (x⁻¹)",
                  keys: [String(r1), "+", "(", String(r2), "x⁻¹", "+", String(r3), "x⁻¹", ")", "x⁻¹", "ENTER"],
                  input: `${r1}+(${r2}^-1+${r3}^-1)^-1`,
                  output: `${req}`
                },
                {
                  label: "Aplicar I₃ = (E / Ans) · R₂ / (R₂ + R₃)",
                  keys: ["(", String(e), "÷", "Ans", ")", "×", String(r2), "÷", "(", String(r2), "+", String(r3), ")", "ENTER"],
                  input: `(${e}/Ans)*(${r2}/(${r2}+${r3}))`,
                  output: `${rnd2(i3)}`
                }
              ]
            }
          };
        }
      },
      {
        id: "cc-malhas",
        title: "🕸️ Análise de Malhas (2×2)",
        make() {
          // Escolhe I1, I2 inteiros primeiro e gera E1, E2 limpos!
          const r1 = M.rnd(1, 4), r3 = M.rnd(2, 6), r2 = M.rnd(1, 4);
          const i1 = M.pick([-3, -2, -1, 1, 2, 3]);
          let i2 = M.pick([-3, -2, -1, 1, 2, 3]);
          if (i1 === i2) i2 = -i1;
          // Malha I: +E1 - r1*i1 - r3*(i1 - i2) = 0  => E1 = (r1+r3)*i1 - r3*i2
          // Malha II: -E2 - r3*(i2 - i1) - r2*i2 = 0 => E2 = r3*i1 - (r2+r3)*i2
          const e1 = (r1 + r3) * i1 - r3 * i2;
          const e2 = r3 * i1 - (r2 + r3) * i2;
          const iCentral = i1 - i2;
          const a11 = -(r1 + r3), a12 = r3, b1 = -e1;
          const a21 = r3, a22 = -(r2 + r3), b2 = e2;
          const det = a11 * a22 - a12 * a21;
          return {
            label: "[Gerado — Malhas]",
            promptHtml: `Em um circuito de 2 malhas (correntes horárias I₁ e I₂): a Malha I tem fonte <b>E₁ = ${H.n(e1)} V</b> (+ para cima) e resistor <b>R₁ = ${r1} Ω</b>; o ramo central tem resistor <b>R₃ = ${r3} Ω</b>; a Malha II tem <b>R₂ = ${r2} Ω</b> e fonte <b>E₂ = ${H.n(e2)} V</b> (+ para cima). Calcule a corrente que <b>desce</b> no resistor central R₃ (<code>I<sub>R3</sub> = I₁ − I₂</code>, em A, com sinal).`,
            answerHint: "Ex.: 3 ou -2",
            answer: { type: "scalar", values: [iCentral], tol: 0.02 },
            hints: [`Equações: (${a11})I₁ + (${a12})I₂ = ${b1} e (${a21})I₁ + (${a22})I₂ = ${b2}. Resolva por Cramer.`],
            steps: [
              `LTK Malha I: ${H.n(e1)} − ${r1}I₁ − ${r3}(I₁ − I₂) = 0 ⇒ <b>${H.n(a11)}I₁ + ${r3}I₂ = ${H.n(b1)}</b>`,
              `LTK Malha II: −(${H.n(e2)}) − ${r3}(I₂ − I₁) − ${r2}I₂ = 0 ⇒ <b>${r3}I₁ ${H.n(a22)}I₂ = ${H.n(b2)}</b>`,
              `Cramer (Δ = ${det}): I₁ = <b>${H.n(i1)} A</b>, I₂ = <b>${H.n(i2)} A</b>`,
              `I<sub>R3</sub> = I₁ − I₂ = ${H.n(i1)} − (${H.n(i2)}) = <b>${H.n(iCentral)} A</b>`
            ],
            finalHtml: `I<sub>R3</sub> = <b>${H.n(iCentral)} A</b>`,
            hpPrime: {
              mode: "Linear Solver ou Home (Matrizes)",
              steps: [
                {
                  label: "Resolver as 2 malhas na Home via A⁻¹·B",
                  keys: ["Shift", "5", "Matriz", "x⁻¹", "×", "Vetor", "ENTER"],
                  input: `[[${a11},${a12}],[${a21},${a22}]]^-1*[[${b1}],[${b2}]]`,
                  output: `[[${i1}], [${i2}]]`,
                  note: "Ou preencha no Apps → Linear Solver (2×2)."
                },
                {
                  label: "Fazer I_R3 = I₁ − I₂",
                  keys: [String(i1), "-", "(", String(i2), ")", "ENTER"],
                  input: `${i1}-(${i2})`,
                  output: `${iCentral}`
                }
              ]
            }
          };
        }
      },
      {
        id: "cc-thevenin",
        title: "🧰 Thévenin & Carga",
        make() {
          const pairs = [[6, 3, 2], [12, 4, 3], [12, 6, 4], [10, 15, 6], [20, 5, 4]];
          const [r1, r2, rth] = M.pick(pairs);
          const k = M.rnd(1, 3);
          const eth = k * (r2 === 3 ? 3 : r2 === 4 ? 4 : r2 === 6 ? 6 : 5);
          const e1 = Math.round((eth * (r1 + r2)) / r2);
          const rl = M.pick([1, 2, 3, 4, 6, 8]);
          const il = eth / (rth + rl);
          return {
            label: "[Gerado — Thévenin]",
            promptHtml: `Uma fonte <b>E₁ = ${e1} V</b> alimenta em série <b>R₁ = ${r1} Ω</b> e, em paralelo com os terminais de saída <b>a–b</b>, está o resistor <b>R₂ = ${r2} Ω</b>. Usando o equivalente de Thévenin, calcule a <b>corrente I<sub>L</sub></b> (em A) quando conectamos uma carga <b>R<sub>L</sub> = ${rl} Ω</b> em <b>a–b</b>.`,
            answerHint: "Ex.: 1,5",
            answer: { type: "scalar", values: [il], tol: 0.02 },
            hints: [`R_Th = R₁ ∥ R₂ = ${rth} Ω e E_Th = E₁ · R₂/(R₁ + R₂) = ${eth} V. Depois I_L = E_Th / (R_Th + R_L).`],
            steps: [
              `R<sub>Th</sub> = ${r1} ∥ ${r2} = <b>${rth} Ω</b>`,
              `E<sub>Th</sub> = ${e1} · ${H.frac(r2, r1 + r2)} = <b>${fNum(eth)} V</b>`,
              `Conectando R<sub>L</sub> = ${rl} Ω: I<sub>L</sub> = ${H.frac(fNum(eth), `${rth} + ${rl}`)} = <b>${fNum(il)} A</b>`
            ],
            finalHtml: `R<sub>Th</sub> = ${rth} Ω, E<sub>Th</sub> = ${fNum(eth)} V ⇒ I<sub>L</sub> = <b>${fNum(il)} A</b>`,
            hpPrime: {
              mode: "Modo Home",
              steps: [
                {
                  label: "Calcular R_Th = R₁ ∥ R₂ e salvar em R",
                  keys: ["(", String(r1), "x⁻¹", "+", String(r2), "x⁻¹", ")", "x⁻¹", "Shift", "EEX", "R", "ENTER"],
                  input: `(${r1}^-1+${r2}^-1)^-1▶R`,
                  output: `${rth}`
                },
                {
                  label: "Calcular E_Th e dividir por (R + R_L) em 1 linha",
                  keys: ["(", String(e1), "×", String(r2), "÷", "(", String(r1), "+", String(r2), ")", ")", "÷", "(", "R", "+", String(rl), ")", "ENTER"],
                  input: `(${e1}*${r2}/(${r1}+${r2}))/(R+${rl})`,
                  output: `${rnd2(il)}`
                }
              ]
            }
          };
        }
      },
      {
        id: "ca-rlc-fasor",
        title: "〰️ RLC Série em CA (Fasor)",
        make() {
          const tri = M.pick([
            { r: 3, x: 4, z: 5, ang: 53.13 },
            { r: 4, x: 3, z: 5, ang: 36.87 },
            { r: 6, x: 8, z: 10, ang: 53.13 },
            { r: 8, x: 6, z: 10, ang: 36.87 },
            { r: 5, x: 12, z: 13, ang: 67.38 }
          ]);
          const indDom = M.rnd(0, 1) === 1;
          const xcBase = M.rnd(2, 6);
          const xl = indDom ? xcBase + tri.x : xcBase;
          const xc = indDom ? xcBase : xcBase + tri.x;
          const xNet = xl - xc;
          const zAng = indDom ? tri.ang : -tri.ang;
          const iMag = M.rnd(2, 10);
          const vMag = iMag * tri.z;
          const vAng = M.pick([0, 30, -30, 45]);
          const iAng = vAng - zAng;
          return {
            label: "[Gerado — RLC CA]",
            promptHtml: `Em um circuito RLC série alimentado por <b>V̇ = ${vMag}∠${H.n(vAng)}° V</b>, têm-se <b>R = ${tri.r} Ω</b>, <b>X<sub>L</sub> = ${xl} Ω</b> e <b>X<sub>C</sub> = ${xc} Ω</b>. Determine o fasor da corrente <b>İ</b> (em A).`,
            answerHint: "Ex.: 4∠-23,13",
            answer: { type: "phasor", values: [{ mag: iMag, deg: iAng }] },
            hints: [`Z = ${tri.r} ${xNet >= 0 ? "+" : "−"} j${Math.abs(xNet)} = ${tri.z}∠${H.n(zAng)}° Ω. Depois divida V̇ por Ż.`],
            steps: [
              `Z = ${tri.r} + j(${xl} − ${xc}) = <b>${tri.r} ${xNet >= 0 ? "+" : "−"} j${Math.abs(xNet)} Ω</b>`,
              `Forma polar: |Z| = √(${tri.r}² + ${Math.abs(xNet)}²) = <b>${tri.z} Ω</b>, φ = <b>${H.n(zAng)}°</b>`,
              `İ = ${H.frac(`${vMag}∠${H.n(vAng)}°`, `${tri.z}∠${H.n(zAng)}°`)} = <b>${iMag}∠${H.n(iAng)}° A</b>`
            ],
            finalHtml: `İ = <b>${iMag}∠${H.n(iAng)}° A</b>`,
            hpPrime: {
              mode: "Modo Home (Degrees)",
              steps: [
                {
                  label: "Dividir V̇ por Z = R + (X_L − X_C)*i",
                  keys: ["(", String(vMag), ",", "Shift", "×", String(vAng), ")", "÷", "(", String(tri.r), "+", "(", String(xl), "-", String(xc), ")", "Shift", "2", ")", "ENTER"],
                  input: `(${vMag}, ∠${vAng})/(${tri.r}+(${xl}-${xc})*i)`,
                  output: `${rnd2(iMag * Math.cos((iAng * Math.PI) / 180))}${iMag * Math.sin((iAng * Math.PI) / 180) >= 0 ? "+" : ""}${rnd2(iMag * Math.sin((iAng * Math.PI) / 180))}*i`
                },
                {
                  label: "Alternar para Polar no histórico",
                  keys: ["↑", "Shift", "×"],
                  output: `(${iMag}, ∠${rnd2(iAng)})`
                }
              ]
            }
          };
        }
      },
      {
        id: "ca-admitancia",
        title: "🧲 Admitância & Paralelo CA",
        make() {
          const cases = [
            { r: 5, xl: 10, xc: 5, g: 0.2, bl: -0.1, bc: 0.2 },      // Y = 0.2 + j0.1
            { r: 4, xl: 5, xc: 10, g: 0.25, bl: -0.2, bc: 0.1 },    // Y = 0.25 - j0.1
            { r: 10, xl: 4, xc: 8, g: 0.1, bl: -0.25, bc: 0.125 },   // Y = 0.1 - j0.125
            { r: 2, xl: 4, xc: 2, g: 0.5, bl: -0.25, bc: 0.5 },     // Y = 0.5 + j0.25
            { r: 3.33, xl: 2.5, xc: 0, g: 0.3, bl: -0.4, bc: 0 }    // Y = 0.3 - j0.4 = 0.5∠-53.13°
          ];
          const k = M.pick(cases);
          const yC = C.c(k.g, k.bl + k.bc);
          const v = M.pick([10, 20, 40, 100]);
          const iTot = C.mul(C.c(v, 0), yC);
          return {
            label: "[Gerado — Paralelo CA]",
            promptHtml: k.xc
              ? `Uma fonte <b>V̇ = ${v}∠0° V</b> alimenta em paralelo <b>R = ${fNum(k.r)} Ω</b>, <b>X<sub>L</sub> = ${fNum(k.xl)} Ω</b> e <b>X<sub>C</sub> = ${fNum(k.xc)} Ω</b>. Determine o fasor da <b>corrente total İ<sub>T</sub></b> fornecida pela fonte (em A).`
              : `Uma fonte <b>V̇ = ${v}∠0° V</b> alimenta em paralelo <b>R = ${fNum(k.r)} Ω</b> e <b>X<sub>L</sub> = ${fNum(k.xl)} Ω</b>. Determine o fasor da <b>corrente total İ<sub>T</sub></b> fornecida pela fonte (em A).`,
            answerHint: "Ex.: 10∠-53,13",
            answer: { type: "phasor", values: [{ mag: C.mag(iTot), deg: C.deg(iTot) }], magTol: 0.03 },
            hints: [`Calcule Y_T = 1/R − j/X_L ${k.xc ? "+ j/X_C" : ""} em Siemens, depois faça İ_T = V̇ · Y_T!`],
            steps: [
              `Admitâncias individuais:<br>• Y<sub>R</sub> = 1/${fNum(k.r)} = ${fNum(k.g)} S<br>• Y<sub>L</sub> = −j/${fNum(k.xl)} = −j${fNum(Math.abs(k.bl), 3)} S${k.xc ? `<br>• Y<sub>C</sub> = +j/${fNum(k.xc)} = +j${fNum(k.bc, 3)} S` : ""}`,
              `Admitância total: Y<sub>T</sub> = ${fRect(yC, "S", 3)} = ${fPol(yC, "S")}`,
              `Corrente total: İ<sub>T</sub> = ${v}∠0° · Y<sub>T</sub> = ${fPol(iTot, "A")}`
            ],
            finalHtml: `İ<sub>T</sub> = ${fPol(iTot, "A")} &nbsp;(${fRect(iTot, "A")})`,
            hpPrime: {
              mode: "Modo Home (Degrees)",
              steps: [
                {
                  label: "Somar admitâncias Y = 1/R + 1/(XL·i) + ... e multiplicar por V̇",
                  keys: ["(", String(v), ",", "Shift", "×", "0", ")", "×", "(", "1/R - i/XL ...", ")", "ENTER"],
                  input: k.xc ? `${v}*(1/${k.r}-i/${k.xl}+i/${k.xc})` : `${v}*(1/${k.r}-i/${k.xl})`,
                  output: `${rnd2(iTot.re)}${iTot.im >= 0 ? "+" : ""}${rnd2(iTot.im)}*i`
                },
                {
                  label: "Alternar para Polar",
                  keys: ["↑", "Shift", "×"],
                  output: `(${rnd2(C.mag(iTot))}, ∠${rnd2(C.deg(iTot))})`
                }
              ]
            }
          };
        }
      },
      {
        id: "ca-potencia",
        title: "📊 Potência Complexa Ṡ (V̇·İ*)",
        make() {
          const vMag = M.pick([100, 120, 127, 220]);
          const vAng = M.pick([0, 15, 30]);
          const iMag = M.pick([4, 5, 8, 10, 12]);
          const phi = M.pick([30, 36.87, 45, 53.13, -36.87, -45]);
          const iAng = vAng - phi;
          const V = C.polar(vMag, vAng);
          const I = C.polar(iMag, iAng);
          const S = C.mul(V, C.conj(I));
          return {
            label: "[Gerado — Potência CA]",
            promptHtml: `Uma carga monofásica recebe tensão <b>V̇ = ${vMag}∠${H.n(vAng)}° V<sub>rms</sub></b> e drena corrente <b>İ = ${iMag}∠${H.n(iAng)}° A<sub>rms</sub></b>. Determine o fasor da <b>Potência Complexa Ṡ</b> absorvida pela carga (em <b>VA</b>).`,
            answerHint: "Ex.: 1200∠36,87",
            answer: { type: "phasor", values: [{ mag: C.mag(S), deg: C.deg(S) }] },
            hints: [`Lembre-se do CONJUGADO: Ṡ = V̇ · İ*, ou seja, inverta o sinal do ângulo da corrente: θ_S = θ_V − θ_I.`],
            steps: [
              `Conjugado da corrente: İ* = ${iMag}∠${H.n(-iAng)}° A`,
              `Potência complexa: Ṡ = (${vMag}∠${H.n(vAng)}°) · (${iMag}∠${H.n(-iAng)}°) = <b>${fNum(C.mag(S))}∠${fNum(C.deg(S))}° VA</b>`,
              `Componentes: P = ${fNum(S.re)} W, Q = ${fNum(S.im)} VAr (${S.im >= 0 ? "indutivo" : "capacitivo"}), FP = ${fNum(Math.cos((phi * Math.PI) / 180), 3)}`
            ],
            finalHtml: `Ṡ = <b>${fNum(C.mag(S))}∠${fNum(C.deg(S))}° VA</b> &nbsp;(${fRect(S, "VA")})`,
            hpPrime: {
              mode: "Modo Home (Degrees)",
              steps: [
                {
                  label: "Multiplicar V̇ por CONJ(İ) usando Toolbox → Math → Complex → CONJ",
                  keys: ["(", String(vMag), ",", "Shift", "×", String(vAng), ")", "×", "Toolbox", "CONJ", "(", String(iMag), ",", "Shift", "×", String(iAng), ")", "ENTER"],
                  input: `(${vMag}, ∠${vAng})*CONJ((${iMag}, ∠${iAng}))`,
                  output: `${rnd2(S.re)}${S.im >= 0 ? "+" : ""}${rnd2(S.im)}*i`
                },
                {
                  label: "Alternar para Polar no histórico",
                  keys: ["↑", "Shift", "×"],
                  output: `(${rnd2(C.mag(S))}, ∠${rnd2(C.deg(S))})`
                }
              ]
            }
          };
        }
      },
      {
        id: "ca-correcao-fp",
        title: "🔋 Correção de FP (ANEEL 0,92)",
        make() {
          const pKw = M.pick([20, 30, 40, 50, 60, 80]);
          const fp1 = M.pick([0.6, 0.65, 0.7, 0.75, 0.8]);
          const fp2 = M.pick([0.92, 0.95]);
          const p = pKw * 1000;
          const phi1 = Math.acos(fp1);
          const phi2 = Math.acos(fp2);
          const q1 = p * Math.tan(phi1);
          const q2 = p * Math.tan(phi2);
          const qCap = (q1 - q2) / 1000;
          const v = 220;
          const cUf = ((q1 - q2) / (2 * Math.PI * 60 * v * v)) * 1e6;
          return {
            label: "[Gerado — Correção de FP]",
            promptHtml: `Uma instalação consome <b>P = ${pKw} kW</b> com fator de potência <b>FP₁ = ${fNum(fp1)} em atraso</b> em <b>220 V<sub>rms</sub> / 60 Hz</b>. Calcule a potência reativa capacitiva <b>Q<sub>cap</sub></b> necessária (em <b>kVAr</b>) para corrigir o fator de potência para <b>FP₂ = ${fNum(fp2)} em atraso</b>.`,
            answerHint: "Ex.: 24,5",
            answer: { type: "scalar", values: [qCap], tol: 0.025 },
            hints: [`Q₁ = P·tan(acos ${fNum(fp1)}), Q₂ = P·tan(acos ${fNum(fp2)}), e Q_cap = Q₁ − Q₂.`],
            steps: [
              `Ângulos: φ₁ = acos(${fNum(fp1)}) = ${fNum((phi1 * 180) / Math.PI)}° &nbsp;|&nbsp; φ₂ = acos(${fNum(fp2)}) = ${fNum((phi2 * 180) / Math.PI)}°`,
              `Reativo inicial: Q₁ = ${pKw}·tan(φ₁) = <b>${fNum(q1 / 1000)} kVAr</b>`,
              `Reativo final: Q₂ = ${pKw}·tan(φ₂) = <b>${fNum(q2 / 1000)} kVAr</b>`,
              `Banco capacitivo: Q<sub>cap</sub> = ${fNum(q1 / 1000)} − ${fNum(q2 / 1000)} = <b>${fNum(qCap)} kVAr</b> &nbsp;(C ≈ ${fNum(cUf, 1)} µF)`
            ],
            finalHtml: `Q<sub>cap</sub> = <b>${fNum(qCap)} kVAr</b> &nbsp;(C ≈ ${fNum(cUf, 1)} µF)`,
            hpPrime: {
              mode: "Modo Home (Angle: Degrees)",
              steps: [
                {
                  label: "Calcular Q_cap direto em kVAr com TAN(ACOS(fp))",
                  keys: [String(pKw), "×", "(TAN(ACOS(", String(fp1), "))-TAN(ACOS(", String(fp2), ")))", "ENTER"],
                  input: `${pKw}*(TAN(ACOS(${fp1}))-TAN(ACOS(${fp2})))`,
                  output: `${rnd2(qCap)}`
                },
                {
                  label: "Se quiser também o capacitor C em µF (220 V / 60 Hz):",
                  keys: ["Ans*1E3/(2*π*60*220^2)*1E6", "ENTER"],
                  input: `(Ans*1E3/(2*π*60*220^2))*1E6`,
                  output: `${rnd2(cUf)} µF`
                }
              ]
            }
          };
        }
      },
      {
        id: "trifasico-potencia",
        title: "🔺 Trifásico Y/Δ & Potência 3φ",
        make() {
          const isY = M.rnd(0, 1) === 1;
          const vl = isY ? M.pick([220, 380, 440]) : M.pick([220, 380]);
          const z = M.pick([
            { r: 3, x: 4, m: 5, ang: 53.13, fp: 0.6 },
            { r: 4, x: 3, m: 5, ang: 36.87, fp: 0.8 },
            { r: 8, x: 6, m: 10, ang: 36.87, fp: 0.8 },
            { r: 6, x: 8, m: 10, ang: 53.13, fp: 0.6 }
          ]);
          const vf = isY ? vl / Math.sqrt(3) : vl;
          const iF = vf / z.m;
          const iL = isY ? iF : iF * Math.sqrt(3);
          const p3 = Math.sqrt(3) * vl * iL * z.fp;
          return {
            label: "[Gerado — Trifásico]",
            promptHtml: `Um sistema trifásico equilibrado com tensão de linha <b>V<sub>L</sub> = ${vl} V</b> alimenta uma carga ligada em <b>${isY ? "Estrela (Y)" : "Triângulo (Δ)"}</b> com impedância por fase <b>Z<sub>c</sub> = ${z.r} + j${z.x} Ω</b> (= ${z.m}∠${fNum(z.ang)}° Ω). Calcule a <b>Potência Ativa trifásica total P<sub>3φ</sub></b> (em <b>W</b>).`,
            answerHint: "Ex.: 17328",
            answer: { type: "scalar", values: [p3], tol: 0.025 },
            hints: [
              isY
                ? `Em Y: V_F = V_L/√3, I_L = I_F = V_F/|Z_c| e P_3φ = √3·V_L·I_L·cos(${fNum(z.ang)}°).`
                : `Em Δ: V_F = V_L, I_F = V_L/|Z_c|, I_L = √3·I_F e P_3φ = √3·V_L·I_L·cos(${fNum(z.ang)}°).`
            ],
            steps: [
              isY
                ? `Ligação Y: V<sub>F</sub> = ${vl}/√3 = <b>${fNum(vf)} V</b> ⇒ I<sub>F</sub> = I<sub>L</sub> = ${fNum(vf)}/${z.m} = <b>${fNum(iL)} A</b>`
                : `Ligação Δ: V<sub>F</sub> = ${vl} V ⇒ I<sub>F</sub> = ${vl}/${z.m} = <b>${fNum(iF)} A</b> ⇒ I<sub>L</sub> = √3·${fNum(iF)} = <b>${fNum(iL)} A</b>`,
              `Fator de potência da impedância: cos(${fNum(z.ang)}°) = ${z.r}/${z.m} = <b>${fNum(z.fp)}</b>`,
              `Potência trifásica: P<sub>3φ</sub> = √3 · ${vl} · ${fNum(iL)} · ${fNum(z.fp)} = <b>${fNum(p3, 1)} W</b>`
            ],
            finalHtml: `P<sub>3φ</sub> = <b>${fNum(p3, 1)} W</b>`,
            hpPrime: {
              mode: "Modo Home (Degrees)",
              steps: [
                {
                  label: isY
                    ? `Calcular I_L = (V_L / √3) / |Z| e multiplicar por √3 · V_L · cos(φ)`
                    : `Calcular I_F = V_L / |Z|, I_L = √3·I_F e depois P_3φ`,
                  keys: ["Shift", "x²", "3", "×", String(vl), "×", "IL", "×", "COS", "(", String(z.ang), ")", "ENTER"],
                  input: isY
                    ? `3*((${vl}/√(3))*CONJ((${vl}/√(3))/(${z.r}+${z.x}*i)))`
                    : `3*(${vl}*CONJ(${vl}/(${z.r}+${z.x}*i)))`,
                  output: `${rnd2(p3)}+${rnd2(p3 * (z.x / z.r))}*i`,
                  note: "A parte real (RE) é P_3φ e a parte imaginária (IM) já te dá Q_3φ!"
                }
              ]
            }
          };
        }
      }
    ],

    simuladoNote: "Simulado completo de Circuitos Elétricos I (10,0 pontos): 8 questões inéditas cobrindo CC, Teoremas, CA Fasorial, Potência, Correção ANEEL e Trifásico.",
    simulado: [
      { gen: "cc-misto", points: 1.0 },
      { gen: "cc-malhas", points: 1.5 },
      { gen: "cc-thevenin", points: 1.25 },
      { gen: "ca-rlc-fasor", points: 1.25 },
      { gen: "ca-admitancia", points: 1.25 },
      { gen: "ca-potencia", points: 1.25 },
      { gen: "ca-correcao-fp", points: 1.25 },
      { gen: "trifasico-potencia", points: 1.25 }
    ],

    // ========================================================================
    // 5. LABORATÓRIO INTERATIVO 3-EM-1 (FASORES, TRIÂNGULO FP, TRIFÁSICO)
    // ========================================================================
    lab: {
      render(stage, ctx) {
        let mode = "phasor";
        let awarded = false;

        stage.innerHTML = `
          <div class="callout">
            <b>🔬 Laboratório Interativo de Circuitos Elétricos I:</b> alterne entre os 3 simuladores visuais para enxergar exatamente como os fasores giram, como o capacitor encolhe o triângulo de potências e como surge a corrente de neutro no sistema trifásico!
          </div>
          <div class="row" style="margin-bottom:14px">
            <button class="btn small primary" data-m="phasor">〰️ Fasores &amp; Ondas RLC (Série/Paralelo)</button>
            <button class="btn small" data-m="power">📊 Triângulo de Potências &amp; Banco ANEEL</button>
            <button class="btn small" data-m="three">🔺 Sistema Trifásico (Y/Δ + Neutro)</button>
          </div>
          <div id="labBody"></div>
        `;

        const markInteract = () => {
          if (!awarded) {
            awarded = true;
            ctx.awardOnce("lab_circuitos", 15, "Explorou o Laboratório de Circuitos");
          }
        };

        const renderMode = () => {
          stage.querySelectorAll("[data-m]").forEach(b => {
            b.className = "btn small" + (b.dataset.m === mode ? " primary" : "");
          });
          const body = stage.querySelector("#labBody");
          if (mode === "phasor") renderPhasorLab(body);
          else if (mode === "power") renderPowerLab(body);
          else renderThreeLab(body);
        };

        stage.querySelectorAll("[data-m]").forEach(b => {
          b.onclick = () => { mode = b.dataset.m; renderMode(); };
        });

        // ---------- MODO 1: FASORES & ONDAS RLC ----------
        function renderPhasorLab(body) {
          body.innerHTML = `
            <div class="lab-wrap">
              <div class="card" style="margin:0">
                <h3 style="margin-top:0">🎛️ Parâmetros do Circuito CA</h3>
                <div class="row" style="margin-bottom:10px">
                  <label class="muted">Topologia:</label>
                  <select class="input" id="pTopo" style="min-width:140px">
                    <option value="series">RLC Série</option>
                    <option value="parallel">RLC Paralelo</option>
                  </select>
                </div>
                <div style="display:grid; gap:10px">
                  <label>V<sub>rms</sub> (V): <b id="pVv">100</b>
                    <input type="range" id="pV" min="10" max="240" step="5" value="100" style="width:100%" />
                  </label>
                  <label>Frequência f (Hz): <b id="pFv">60</b>
                    <input type="range" id="pF" min="10" max="200" step="5" value="60" style="width:100%" />
                  </label>
                  <label>Resistor R (Ω): <b id="pRv">30</b>
                    <input type="range" id="pR" min="5" max="150" step="1" value="30" style="width:100%" />
                  </label>
                  <label>Indutor L (mH): <b id="pLv">160</b>
                    <input type="range" id="pL" min="10" max="400" step="5" value="160" style="width:100%" />
                  </label>
                  <label>Capacitor C (µF): <b id="pCv">130</b>
                    <input type="range" id="pC" min="10" max="500" step="5" value="130" style="width:100%" />
                  </label>
                </div>
                <div class="row" style="margin-top:10px">
                  <button class="btn small" id="pPreset1">Aula 10 (50V / R=3, X<sub>L</sub>=7, X<sub>C</sub>=3)</button>
                  <button class="btn small" id="pPreset2">Ressonância</button>
                </div>
                <div id="pReadout" class="step" style="margin-top:12px"></div>
              </div>
              <div class="card" style="margin:0">
                <div class="spread"><h3 style="margin:0">📐 Diagrama Fasorial &amp; Senoides</h3><span class="chip">V̇ referência 0°</span></div>
                <canvas id="pCanvas" width="560" height="400" class="plot" style="margin-top:10px"></canvas>
              </div>
            </div>
          `;

          const get = id => body.querySelector("#" + id);
          const draw = () => {
            const topo = get("pTopo").value;
            const V = +get("pV").value, f = +get("pF").value, R = +get("pR").value, LmH = +get("pL").value, CuF = +get("pC").value;
            get("pVv").textContent = V; get("pFv").textContent = f; get("pRv").textContent = R; get("pLv").textContent = LmH; get("pCv").textContent = CuF;
            const w = 2 * Math.PI * f;
            const XL = w * (LmH * 1e-3);
            const XC = 1 / (w * (CuF * 1e-6));

            let Z, Y, I, compA, compB, compC, labels;
            if (topo === "series") {
              Z = C.c(R, XL - XC);
              I = C.div(C.c(V, 0), Z);
              compA = C.mul(I, C.c(R, 0));     // VR
              compB = C.mul(I, C.c(0, XL));    // VL
              compC = C.mul(I, C.c(0, -XC));   // VC
              labels = ["V̇R", "V̇L", "V̇C"];
            } else {
              Y = C.c(1 / R, 1 / XC - 1 / XL);
              Z = C.inv(Y);
              I = C.mul(C.c(V, 0), Y);
              compA = C.c(V / R, 0);          // IR
              compB = C.c(0, -V / XL);        // IL
              compC = C.c(0, V / XC);         // IC
              labels = ["İ_R", "İ_L", "İ_C"];
            }

            const iMag = C.mag(I), iAng = C.deg(I);
            const phi = -iAng;
            const nat = Math.abs(phi) < 0.8 ? "Ressoado / Resistivo" : phi > 0 ? "Indutivo (I atrasada)" : "Capacitivo (I adiantada)";
            get("pReadout").innerHTML = `
              <b>X<sub>L</sub> = ${fNum(XL, 2)} Ω</b> &nbsp;|&nbsp; <b>X<sub>C</sub> = ${fNum(XC, 2)} Ω</b><br>
              <b>Z<sub>eq</sub></b> = ${fRect(Z, "Ω", 2)} = ${fPol(Z, "Ω", 2)}<br>
              <b>İ<sub>total</sub></b> = ${fPol(I, "A", 2)} &nbsp;(${nat})<br>
              <b>${labels[0]}:</b> ${fPol(compA)} &nbsp;|&nbsp; <b>${labels[1]}:</b> ${fPol(compB)} &nbsp;|&nbsp; <b>${labels[2]}:</b> ${fPol(compC)}
            `;

            const cv = get("pCanvas"), cx = cv.getContext("2d");
            const W = cv.width, Hh = cv.height;
            cx.clearRect(0, 0, W, Hh);

            // Esquerda: Fasores
            const ox = 140, oy = 185, rad = 112;
            cx.strokeStyle = "#2b3a67"; cx.lineWidth = 1;
            cx.beginPath(); cx.arc(ox, oy, rad, 0, Math.PI * 2); cx.stroke();
            cx.beginPath(); cx.moveTo(ox - rad - 15, oy); cx.lineTo(ox + rad + 15, oy); cx.moveTo(ox, oy - rad - 15); cx.lineTo(ox, oy + rad + 15); cx.stroke();

            const drawArrow = (vec, maxVal, color, lbl) => {
              const len = Math.min(rad, (C.mag(vec) / Math.max(1e-6, maxVal)) * rad * 0.92);
              const a = Math.atan2(vec.im, vec.re);
              const x2 = ox + len * Math.cos(a), y2 = oy - len * Math.sin(a);
              cx.strokeStyle = color; cx.fillStyle = color; cx.lineWidth = 3;
              cx.beginPath(); cx.moveTo(ox, oy); cx.lineTo(x2, y2); cx.stroke();
              const angH = Math.atan2(y2 - oy, x2 - ox);
              cx.beginPath();
              cx.moveTo(x2, y2);
              cx.lineTo(x2 - 9 * Math.cos(angH - 0.35), y2 - 9 * Math.sin(angH - 0.35));
              cx.lineTo(x2 - 9 * Math.cos(angH + 0.35), y2 - 9 * Math.sin(angH + 0.35));
              cx.closePath(); cx.fill();
              cx.font = "bold 12px sans-serif";
              cx.fillText(lbl, x2 + 6, y2 - 4);
            };

            const maxV = topo === "series" ? Math.max(V, C.mag(compA), C.mag(compB), C.mag(compC)) : Math.max(iMag, C.mag(compA), C.mag(compB), C.mag(compC));
            drawArrow(C.c(V, 0), V, "#38bdf8", "V̇");
            drawArrow(I, topo === "series" ? iMag * 1.15 : maxV, "#fbbf24", "İ");
            drawArrow(compB, maxV, "#34d399", labels[1]);
            drawArrow(compC, maxV, "#f472b6", labels[2]);

            // Direita: Senoides v(t) e i(t) em 1 ciclo (0..360°)
            const gx = 295, gy = 185, gw = 240, gh = 110;
            cx.strokeStyle = "#334155"; cx.lineWidth = 1;
            cx.beginPath(); cx.moveTo(gx, gy); cx.lineTo(gx + gw, gy); cx.moveTo(gx, gy - gh); cx.lineTo(gx, gy + gh); cx.stroke();
            cx.fillStyle = "#94a3b8"; cx.font = "11px sans-serif";
            cx.fillText("v(t) [azul] e i(t) [amarelo] — 1 ciclo", gx + 6, 30);

            const plotWave = (ampNorm, degPhase, color) => {
              cx.strokeStyle = color; cx.lineWidth = 2.5;
              cx.beginPath();
              for (let px = 0; px <= gw; px++) {
                const wt = (px / gw) * Math.PI * 2;
                const y = gy - ampNorm * (gh * 0.85) * Math.sin(wt + (degPhase * Math.PI) / 180);
                if (px === 0) cx.moveTo(gx + px, y);
                else cx.lineTo(gx + px, y);
              }
              cx.stroke();
            };
            plotWave(1, 0, "#38bdf8");
            plotWave(0.65, iAng, "#fbbf24");
          };

          ["pTopo", "pV", "pF", "pR", "pL", "pC"].forEach(id => get(id).addEventListener("input", () => { markInteract(); draw(); }));
          get("pPreset1").onclick = () => {
            get("pTopo").value = "series"; get("pV").value = 50; get("pF").value = 60; get("pR").value = 30; get("pL").value = 185; get("pC").value = 90;
            markInteract(); draw();
          };
          get("pPreset2").onclick = () => {
            get("pF").value = 100; get("pL").value = 100; get("pC").value = 25;
            markInteract(); draw();
          };
          draw();
        }

        // ---------- MODO 2: TRIÂNGULO DE POTÊNCIAS & ANEEL ----------
        function renderPowerLab(body) {
          body.innerHTML = `
            <div class="lab-wrap">
              <div class="card" style="margin:0">
                <h3 style="margin-top:0">🔋 Banco de Capacitores (P constante)</h3>
                <div style="display:grid; gap:10px">
                  <label>Potência Ativa P (kW): <b id="qPv">64</b>
                    <input type="range" id="qP" min="10" max="150" step="2" value="64" style="width:100%" />
                  </label>
                  <label>FP₁ inicial (atrasado): <b id="qFp1v">0,68</b>
                    <input type="range" id="qFp1" min="0.45" max="0.90" step="0.01" value="0.68" style="width:100%" />
                  </label>
                  <label>FP₂ desejado (atrasado): <b id="qFp2v">0,92</b>
                    <input type="range" id="qFp2" min="0.75" max="0.99" step="0.01" value="0.92" style="width:100%" />
                  </label>
                  <label>Tensão V<sub>rms</sub> (V, 60 Hz): <b id="qVv">220</b>
                    <input type="range" id="qV" min="127" max="440" step="1" value="220" style="width:100%" />
                  </label>
                </div>
                <div class="row" style="margin-top:10px">
                  <button class="btn small" id="qAneel">⚡ Meta ANEEL (0,92)</button>
                  <button class="btn small" id="qEx959">Irwin 9.59 (64kW / 0,68→0,92)</button>
                </div>
                <div id="qReadout" class="step" style="margin-top:12px"></div>
              </div>
              <div class="card" style="margin:0">
                <div class="spread"><h3 style="margin:0">📐 Triângulo Antes → Depois</h3><span class="chip amber">Q<sub>cap</sub> = Q₁ − Q₂</span></div>
                <canvas id="qCanvas" width="560" height="390" class="plot" style="margin-top:10px"></canvas>
              </div>
            </div>
          `;
          const get = id => body.querySelector("#" + id);
          const draw = () => {
            const P = +get("qP").value;
            const fp1 = +get("qFp1").value;
            const fp2 = Math.max(fp1, +get("qFp2").value);
            const V = +get("qV").value;
            get("qPv").textContent = P; get("qFp1v").textContent = fNum(fp1); get("qFp2v").textContent = fNum(fp2); get("qVv").textContent = V;

            const phi1 = Math.acos(fp1), phi2 = Math.acos(fp2);
            const S1 = P / fp1, S2 = P / fp2;
            const Q1 = P * Math.tan(phi1), Q2 = P * Math.tan(phi2);
            const Qcap = Q1 - Q2;
            const CuF = ((Qcap * 1000) / (2 * Math.PI * 60 * V * V)) * 1e6;
            const I1 = (S1 * 1000) / V, I2 = (S2 * 1000) / V;
            const redPct = ((I1 - I2) / I1) * 100;

            get("qReadout").innerHTML = `
              <b>Antes:</b> S₁ = ${fNum(S1)} kVA | Q₁ = ${fNum(Q1)} kVAr | φ₁ = ${fNum((phi1 * 180) / Math.PI)}° | I₁ = ${fNum(I1)} A<br>
              <b>Depois:</b> S₂ = ${fNum(S2)} kVA | Q₂ = ${fNum(Q2)} kVAr | φ₂ = ${fNum((phi2 * 180) / Math.PI)}° | I₂ = ${fNum(I2)} A<br>
              <b>Banco Capacitivo:</b> Q<sub>cap</sub> = <b>${fNum(Qcap)} kVAr</b> ⇒ <b>C = ${fNum(CuF, 1)} µF</b><br>
              <b>Ganho na linha:</b> corrente caiu <b>${fNum(redPct, 1)}%</b>!
            `;

            const cv = get("qCanvas"), cx = cv.getContext("2d");
            const W = cv.width, Hh = cv.height;
            cx.clearRect(0, 0, W, Hh);

            const ox = 55, oy = Hh - 45;
            const scaleX = (W - 150) / Math.max(P, 1);
            const scaleY = (Hh - 90) / Math.max(Q1, P * 0.8, 1);
            const sc = Math.min(scaleX, scaleY);
            const px = ox + P * sc;
            const q1y = oy - Q1 * sc;
            const q2y = oy - Q2 * sc;

            // Triângulo antes (vermelho/rosa)
            cx.strokeStyle = "#fb7185"; cx.lineWidth = 3;
            cx.beginPath(); cx.moveTo(ox, oy); cx.lineTo(px, oy); cx.lineTo(px, q1y); cx.closePath(); cx.stroke();
            // Triângulo depois (verde)
            cx.strokeStyle = "#34d399"; cx.lineWidth = 3;
            cx.beginPath(); cx.moveTo(ox, oy); cx.lineTo(px, oy); cx.lineTo(px, q2y); cx.closePath(); cx.stroke();
            // Seta Q_cap (amarelo)
            cx.strokeStyle = "#fbbf24"; cx.lineWidth = 4;
            cx.beginPath(); cx.moveTo(px + 20, q1y); cx.lineTo(px + 20, q2y); cx.stroke();

            cx.font = "bold 12px sans-serif";
            cx.fillStyle = "#e2e8f0"; cx.fillText(`P = ${P} kW`, (ox + px) / 2 - 25, oy + 20);
            cx.fillStyle = "#fb7185"; cx.fillText(`S₁ = ${fNum(S1)} kVA`, (ox + px) / 2 - 60, (oy + q1y) / 2 - 12);
            cx.fillStyle = "#34d399"; cx.fillText(`S₂ = ${fNum(S2)} kVA`, (ox + px) / 2 - 10, (oy + q2y) / 2 + 16);
            cx.fillStyle = "#fbbf24"; cx.fillText(`Qcap = ${fNum(Qcap)} kVAr`, px + 28, (q1y + q2y) / 2 + 4);
          };

          ["qP", "qFp1", "qFp2", "qV"].forEach(id => get(id).addEventListener("input", () => { markInteract(); draw(); }));
          get("qAneel").onclick = () => { get("qFp2").value = 0.92; markInteract(); draw(); };
          get("qEx959").onclick = () => { get("qP").value = 64; get("qFp1").value = 0.68; get("qFp2").value = 0.92; get("qV").value = 220; markInteract(); draw(); };
          draw();
        }

        // ---------- MODO 3: TRIFÁSICO Y / DELTA & NEUTRO ----------
        function renderThreeLab(body) {
          body.innerHTML = `
            <div class="lab-wrap">
              <div class="card" style="margin:0">
                <h3 style="margin-top:0">🔺 Sistema Trifásico (Y / Δ)</h3>
                <div class="row" style="margin-bottom:10px">
                  <select class="input" id="tSeq" style="min-width:140px">
                    <option value="ABC">Sequência Positiva (ABC)</option>
                    <option value="ACB">Sequência Negativa (ACB)</option>
                  </select>
                </div>
                <div style="display:grid; gap:10px">
                  <label>Corrente I<sub>A</sub> (A): <b id="tIav">3</b>
                    <input type="range" id="tIa" min="0" max="10" step="0.5" value="3" style="width:100%" />
                  </label>
                  <label>Corrente I<sub>B</sub> (A): <b id="tIbv">2</b>
                    <input type="range" id="tIb" min="0" max="10" step="0.5" value="2" style="width:100%" />
                  </label>
                  <label>Corrente I<sub>C</sub> (A): <b id="tIcv">1</b>
                    <input type="range" id="tIc" min="0" max="10" step="0.5" value="1" style="width:100%" />
                  </label>
                  <label>Ângulo da carga φ (°): <b id="tPhiv">0</b>
                    <input type="range" id="tPhi" min="-60" max="60" step="5" value="0" style="width:100%" />
                  </label>
                </div>
                <div class="row" style="margin-top:10px">
                  <button class="btn small" id="tBal">Equilibrado (I<sub>N</sub> = 0)</button>
                  <button class="btn small" id="tAula14">Aula 14 (3A, 2A, 1A)</button>
                </div>
                <div id="tReadout" class="step" style="margin-top:12px"></div>
              </div>
              <div class="card" style="margin:0">
                <div class="spread"><h3 style="margin:0">📐 Diagrama Fasorial + Neutro İ<sub>N</sub></h3><span class="chip">İ<sub>N</sub> = İ<sub>A</sub> + İ<sub>B</sub> + İ<sub>C</sub></span></div>
                <canvas id="tCanvas" width="560" height="390" class="plot" style="margin-top:10px"></canvas>
              </div>
            </div>
          `;
          const get = id => body.querySelector("#" + id);
          const draw = () => {
            const seq = get("tSeq").value;
            const ia = +get("tIa").value, ib = +get("tIb").value, ic = +get("tIc").value, phi = +get("tPhi").value;
            get("tIav").textContent = ia; get("tIbv").textContent = ib; get("tIcv").textContent = ic; get("tPhiv").textContent = phi;

            const aA = -phi;
            const aB = (seq === "ABC" ? -120 : 120) - phi;
            const aC = (seq === "ABC" ? 120 : -120) - phi;
            const VA = C.polar(ia, aA), VB = C.polar(ib, aB), VC = C.polar(ic, aC);
            const IN = C.add(C.add(VA, VB), VC);

            get("tReadout").innerHTML = `
              <b>İ<sub>A</sub></b> = ${fPol(VA, "A")} &nbsp;|&nbsp; <b>İ<sub>B</sub></b> = ${fPol(VB, "A")}<br>
              <b>İ<sub>C</sub></b> = ${fPol(VC, "A")}<br>
              <b>Corrente no Neutro İ<sub>N</sub></b> = <b>${fPol(IN, "A")}</b><br>
              <span class="muted">Em Y equilibrado (V<sub>an</sub> = 220∠0°): V<sub>ab</sub> = √3·220∠(0° ${seq === "ABC" ? "+ 30°" : "− 30°"}) = 380∠${seq === "ABC" ? "+30°" : "−30°"} V</span>
            `;

            const cv = get("tCanvas"), cx = cv.getContext("2d");
            const W = cv.width, Hh = cv.height;
            cx.clearRect(0, 0, W, Hh);

            // Esquerda: fasores originais; Direita: polígono de soma vetorial İ_A + İ_B + İ_C = İ_N
            const drawAt = (ox, oy, rad, drawSum) => {
              cx.strokeStyle = "#2b3a67"; cx.lineWidth = 1;
              cx.beginPath(); cx.arc(ox, oy, rad, 0, Math.PI * 2); cx.stroke();
              cx.beginPath(); cx.moveTo(ox - rad - 10, oy); cx.lineTo(ox + rad + 10, oy); cx.moveTo(ox, oy - rad - 10); cx.lineTo(ox, oy + rad + 10); cx.stroke();
              const maxM = Math.max(ia, ib, ic, C.mag(IN), 1);
              const sc = (rad * 0.85) / maxM;
              const seg = (x1, y1, vec, color, lbl) => {
                const x2 = x1 + vec.re * sc, y2 = y1 - vec.im * sc;
                cx.strokeStyle = color; cx.fillStyle = color; cx.lineWidth = 3;
                cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x2, y2); cx.stroke();
                const a = Math.atan2(y2 - y1, x2 - x1);
                cx.beginPath(); cx.moveTo(x2, y2); cx.lineTo(x2 - 8 * Math.cos(a - 0.35), y2 - 8 * Math.sin(a - 0.35)); cx.lineTo(x2 - 8 * Math.cos(a + 0.35), y2 - 8 * Math.sin(a + 0.35)); cx.closePath(); cx.fill();
                if (lbl) { cx.font = "bold 12px sans-serif"; cx.fillText(lbl, x2 + 5, y2 - 4); }
                return [x2, y2];
              };
              if (!drawSum) {
                seg(ox, oy, VA, "#38bdf8", "İA");
                seg(ox, oy, VB, "#34d399", "İB");
                seg(ox, oy, VC, "#f472b6", "İC");
                seg(ox, oy, IN, "#fbbf24", "İN");
              } else {
                const [x1, y1] = seg(ox, oy, VA, "#38bdf8", "İA");
                const [x2, y2] = seg(x1, y1, VB, "#34d399", "İB");
                seg(x2, y2, VC, "#f472b6", "İC");
                seg(ox, oy, IN, "#fbbf24", "İN");
              }
            };

            cx.fillStyle = "#94a3b8"; cx.font = "bold 12px sans-serif";
            cx.fillText("Estrela dos Fasores", 75, 28);
            cx.fillText("Soma Poligonal (İN)", 350, 28);
            drawAt(140, 200, 115, false);
            drawAt(410, 200, 115, true);
          };

          ["tSeq", "tIa", "tIb", "tIc", "tPhi"].forEach(id => get(id).addEventListener("input", () => { markInteract(); draw(); }));
          get("tBal").onclick = () => { get("tIa").value = 3; get("tIb").value = 3; get("tIc").value = 3; markInteract(); draw(); };
          get("tAula14").onclick = () => { get("tIa").value = 3; get("tIb").value = 2; get("tIc").value = 1; get("tPhi").value = 0; markInteract(); draw(); };
          draw();
        }

        renderMode();
      }
    }
  });
})();
