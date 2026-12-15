// ============================================================================
// MATÉRIA: GEOMETRIA ANALÍTICA — PLANOS, DISTÂNCIAS, CÔNICAS & SUPERFÍCIES
// Ementa: Aulas 13 (Plano), 14 (Distâncias), 15/16 (Parábola, Elipse, Hipérbole)
// e Superfícies Quádricas/Cilíndricas (Steinbruch & Winterle / Boulos / Venturi)
// ============================================================================

(function () {
  const { M, H, STEPS } = window.SQ;

  const fmtPlane = (a, b, c, d) => {
    const parts = [];
    const pushTerm = (coef, sym) => {
      if (coef === 0) return;
      const abs = Math.abs(coef);
      const num = sym && abs === 1 ? "" : abs;
      if (!parts.length) parts.push(`${coef < 0 ? "−" : ""}${num}${sym}`);
      else parts.push(`${coef < 0 ? "− " : "+ "}${num}${sym}`);
    };
    pushTerm(a, "x");
    pushTerm(b, "y");
    pushTerm(c, "z");
    pushTerm(d, "");
    return (parts.join(" ") || "0") + " = 0";
  };

  window.SQ.registerSubject({
    id: "ga-planos-conicas",
    icon: "🪐",
    title: "GA — Planos, Distâncias, Cônicas & Superfícies",
    subtitle: "Aulas 13 a 16+: Estudo do Plano, 5 Distâncias, Parábola, Elipse, Hipérbole e Quádricas",
    heroTitle: "Planos, Distâncias, Cônicas & Superfícies 🚀",
    description:
      "Guia visual e gamificado baseado na bibliografia oficial do IFSC (Steinbruch & Winterle, Camargo & Boulos, Santos & Ferreira e Jacir Venturi): domine ângulos e interseções de planos/retas, todas as 5 fórmulas de distância, Parábola, Elipse, Hipérbole e reconhecimento de Superfícies Quádricas!",

    formulaNote:
      "Dica de prova: repare na diferença crucial entre Ângulo Plano-Plano (usa COSSENO) e Ângulo Reta-Plano (usa SENO), e entre Elipse (a² = b² + c², onde 'a' é o maior) e Hipérbole (c² = a² + b², onde 'a²' fica no termo positivo)!",

    studyPlan: [
      "<b>20 min — Aula 13 (Planos: Ângulos e Interseções):</b> extraia sempre o vetor normal <code>n = (a, b, c)</code> do plano <code>ax + by + cz + d = 0</code> e o diretor <code>v</code> da reta. Treine interseção reta-plano (substituir <code>x(t), y(t), z(t)</code> no plano) e plano-plano (fazer <code>z = t</code>).",
      "<b>20 min — Aula 14 (As 5 Distâncias):</b> decore <code>d(P, r) = |AP × v| / |v|</code> e <code>d(P₀, π) = |ax₀+by₀+cz₀+d| / √(a²+b²+c²)</code>. As outras duas (plano-plano e reta-plano) viram <code>d(P₀, π)</code> se forem paralelos — ou dão <code>0</code> se não forem!",
      "<b>30 min — Aulas 15 e 16 (Cônicas):</b> compare lado a lado <b>Parábola</b> (1 variável ao quadrado, <code>(x−h)² = 4c(y−k)</code>), <b>Elipse</b> (soma = 1, <code>a² = b² + c²</code>, <code>e = c/a &lt; 1</code>) e <b>Hipérbole</b> (diferença = 1, <code>c² = a² + b²</code>, <code>e = c/a &gt; 1</code>, assíntotas) no <b>🔬 Laboratório de Cônicas</b>.",
      "<b>15 min — Superfícies Quádricas &amp; Simulado:</b> aprenda a regra dos sinais para bater o olho na equação em ℝ³ e nomear a superfície em 5 segundos, depois rode a <b>🎯 Prova Nova</b>!"
    ],

    // ========================================================================
    // TÓPICOS & FORMULÁRIO COMPLETO (AULAS 13, 14, 15, 16 + SUPERFÍCIES)
    // ========================================================================
    topics: [
      {
        icon: "📐",
        title: "13. Estudo do Plano: Ângulos e Interseções",
        questions: "Q1 (a, b), Q2 (a, b)",
        weight: "alto",
        summary: "Ângulo entre dois planos (cos), ângulo entre reta e plano (sen), interseção de dois planos e de reta com plano.",
        intuition:
          "Todo plano π: ax + by + cz + d = 0 entrega de bandeja seu vetor normal perpendicular n⃗ = (a, b, c), e toda reta r: X = A + t·v⃗ entrega seu vetor diretor v⃗!",
        formulas: [
          {
            name: "Ângulo entre Dois Planos (π₁ e π₂) — USA COSSENO",
            html: `cos θ = ${H.frac(`|${H.v("n")}₁ · ${H.v("n")}₂|`, `|${H.v("n")}₁| · |${H.v("n")}₂|`)} &nbsp;&nbsp;(0° ≤ θ ≤ 90°)`,
            note: "π₁ ⊥ π₂ ⇔ n₁ · n₂ = 0 &nbsp;|&nbsp; π₁ // π₂ ⇔ n₁ = k·n₂."
          },
          {
            name: "Ângulo entre Reta (v⃗) e Plano (n⃗) — USA SENO!",
            html: `<b>sen θ</b> = ${H.frac(`|${H.v("v")} · ${H.v("n")}|`, `|${H.v("v")}| · |${H.v("n")}|`)} &nbsp;&nbsp;(0° ≤ θ ≤ 90°)`,
            note: "Por que SENO? Porque n⃗ forma 90° com o plano! Reta paralela ao plano: v⃗ · n⃗ = 0 (θ = 0°)."
          },
          {
            name: "Interseção de Reta e Plano (r ∩ π)",
            html: `Substitua x(t), y(t), z(t) da reta em ax + by + cz + d = 0 → ache <b>t</b> → volte na reta!`,
            note: "• 1 valor de t ⇒ Ponto I(x,y,z) | • 0t = 0 ⇒ r contida em π | • 0t = k ≠ 0 ⇒ r paralela sem interseção."
          },
          {
            name: "Interseção de Dois Planos (π₁ ∩ π₂ = reta r)",
            html: `Escolha <b>z = t</b> e resolva o sistema 2×2 para x(t) e y(t) &nbsp;(ou ${H.v("v")}<sub>reta</sub> = ${H.v("n")}₁ × ${H.v("n")}₂)`,
            note: "Dois planos concorrentes sempre se cruzam em uma RETA!"
          }
        ],
        pitfalls: [
          "Usar <code>cos θ</code> no ângulo <b>Reta × Plano</b>: errado! Reta com Plano usa <b><code>sen θ</code></b> (se der <code>1/2</code>, o ângulo é <b>30°</b>, não 60°!).",
          "Esquecer o módulo <code>|...|</code> no numerador: o ângulo entre planos ou reta/plano é sempre agudo (<code>0° ≤ θ ≤ 90°</code>)."
        ]
      },
      {
        icon: "📏",
        title: "14. Distâncias (As 5 Fórmulas Completas)",
        questions: "Q3 (a, b), Q4 (a, b, c)",
        weight: "alto",
        summary: "Ponto-Ponto, Ponto-Reta, Ponto-Plano, Plano-Plano e Reta-Plano.",
        intuition:
          "Você só precisa memorizar 3 fórmulas reais (Ponto-Ponto, Ponto-Reta e Ponto-Plano), porque Plano-Plano e Reta-Plano se reduzem a Ponto-Plano (ou dão zero se não forem paralelos)!",
        formulas: [
          {
            name: "1) Distância entre Dois Pontos A e B",
            html: `d(A, B) = |<span class="vec">AB</span>| = √((x<sub>B</sub>−x<sub>A</sub>)² + (y<sub>B</sub>−y<sub>A</sub>)² + (z<sub>B</sub>−z<sub>A</sub>)²)`,
            note: "É simplesmente o módulo do vetor AB = B − A."
          },
          {
            name: "2) Distância de Ponto P a uma Reta r (A ∈ r, diretor v⃗)",
            html: `d(P, r) = ${H.frac(`|<span class="vec">AP</span> × ${H.v("v")}|`, `|${H.v("v")}|`)}`,
            note: "Geometria pura: área do paralelogramo |AP × v| dividida pela base |v| = altura!"
          },
          {
            name: "3) Distância de Ponto P₀(x₀, y₀, z₀) ao Plano π: ax + by + cz + d = 0",
            html: `d(P₀, π) = ${H.frac(`|a·x₀ + b·y₀ + c·z₀ + d|`, `√(a² + b² + c²)`)}`,
            note: "Atenção: passe TODOS os termos do plano para o mesmo lado (= 0) antes de ler 'd'!"
          },
          {
            name: "4) Distância entre Dois Planos & 5) Reta e Plano",
            html: `• Planos paralelos (mesmos a,b,c): d(π₁, π₂) = ${H.frac(`|d₁ − d₂|`, `√(a² + b² + c²)`)}; se concorrentes ⇒ <b>0</b><br>• Reta // Plano (${H.v("v")}·${H.v("n")} = 0): d(r, π) = d(A<sub>reta</sub>, π); se ${H.v("v")}·${H.v("n")} ≠ 0 ⇒ <b>0</b>`,
            note: "Em d(π₁, π₂), iguale a, b, c nos dois planos primeiro (ex.: divida π₂ por 2)!"
          }
        ],
        pitfalls: [
          "Aplicar <code>|d₁ − d₂| / √(a²+b²+c²)</code> sem igualar os coeficientes de x, y, z dos dois planos antes! Ex.: se π₁ tem <code>2x − y + 2z − 3 = 0</code> e π₂ tem <code>4x − 2y + 4z + 6 = 0</code>, divida π₂ por 2 primeiro!",
          "Esquecer de testar se os planos são paralelos ou se <code>v⃗ · n⃗ = 0</code>: se a reta fura o plano, a distância é <b>zero</b>!"
        ]
      },
      {
        icon: "🏹",
        title: "15. Cônicas — Parábola",
        questions: "Q5 (a, b)",
        weight: "alto",
        summary: "Lugar geométrico dos pontos equidistantes do Foco F e da reta Diretriz d: d(P, F) = d(P, d).",
        intuition:
          "Apenas UMA variável aparece ao quadrado! Quem NÃO está ao quadrado manda no eixo de simetria e no sinal da concavidade!",
        formulas: [
          {
            name: "Eixo Vertical (x ao quadrado, simetria // Oy)",
            html: `(x − h)² = 4c(y − k) &nbsp;&nbsp;<i>[no Steinbruch: 2p(y − k), onde c = p/2]</i>`,
            note: "• Vértice V(h, k) | • Se 4c > 0: abre p/ cima ∪; se 4c < 0: abre p/ baixo ∩ | • Foco F(h, k + c) e Diretriz: y = k − c."
          },
          {
            name: "Eixo Horizontal (y ao quadrado, simetria // Ox)",
            html: `(y − k)² = 4c(x − h) &nbsp;&nbsp;<i>[ou 2p(x − h), com c = p/2]</i>`,
            note: "• Vértice V(h, k) | • Se 4c > 0: abre p/ direita ⊂; se 4c < 0: abre p/ esquerda ⊃ | • Foco F(h + c, k) e Diretriz: x = h − c."
          }
        ],
        pitfalls: [
          "Cuidado com a notação do livro/aula: em <b>Steinbruch &amp; Winterle</b> aparece <code>x² = 2py</code>, onde <code>p</code> é a distância do foco à diretriz, então do vértice ao foco anda-se <b><code>p/2</code></b> (que é o nosso <code>c</code> em <code>4cy</code>, pois <code>4c = 2p ⇒ c = p/2</code>)!",
          "Ao completar quadrados em <code>x² − 4x − 8y + 20 = 0</code>, lembre de pôr o coeficiente de y em evidência: <code>(x−2)² = 8(y − 2)</code> (e não <code>8y − 16</code> sem fatorar, senão erra o k = 2!)."
        ]
      },
      {
        icon: "🥚",
        title: "16. Cônicas — Elipse",
        questions: "Q6 (a, b)",
        weight: "alto",
        summary: "Soma das distâncias aos dois focos é constante: d(P, F₁) + d(P, F₂) = 2a.",
        intuition:
          "Duas frações SOMADAS igualadas a 1! Como a > b sempre na elipse, o MAIOR denominador é sempre a² e define onde ficam os focos!",
        formulas: [
          {
            name: "Equações Reduzidas — Centro C(h, k)",
            html: `Focos // Ox: ${H.frac("(x − h)²", "a²")} + ${H.frac("(y − k)²", "b²")} = 1 &nbsp;&nbsp;|&nbsp;&nbsp; Focos // Oy: ${H.frac("(x − h)²", "b²")} + ${H.frac("(y − k)²", "a²")} = 1`,
            note: "Quem tem o MAIOR denominador embaixo (x ou y) ganha o a² e a direção dos focos!"
          },
          {
            name: "Relação Pitagórica & Excentricidade da Elipse",
            html: `<b>a² = b² + c²</b> &nbsp;&nbsp;|&nbsp;&nbsp; e = ${H.frac("c", "a")} &nbsp;(0 &lt; e &lt; 1)`,
            note: "• Eixo maior = 2a | • Eixo menor = 2b | • Distância focal = 2c | • Vértices a distância ±a e ±b do centro."
          }
        ],
        pitfalls: [
          "Se a equação vier como <code>9x² + 25y² = 225</code>, divida TUDO por <code>225</code> primeiro para aparecer <code>= 1</code> no lado direito!",
          "Achar que <code>a²</code> é sempre o primeiro denominador: errado! Em <code>x²/9 + y²/25 = 1</code>, <code>a² = 25</code> (está sob y, eixo maior vertical!)."
        ]
      },
      {
        icon: "🦋",
        title: "16+. Cônicas — Hipérbole",
        questions: "Q7 (a, b)",
        weight: "alto",
        summary: "Módulo da diferença das distâncias aos focos é constante: |d(P, F₁) − d(P, F₂)| = 2a.",
        intuition:
          "Duas frações SUBTRAÍDAS igualadas a 1! Na hipérbole quem manda NÃO é o tamanho, é o SINAL: a² mora SEMPRE na fração POSITIVA!",
        formulas: [
          {
            name: "Equações Reduzidas — Centro C(h, k)",
            html: `Focos // Ox (x positivo): ${H.frac("(x − h)²", "a²")} − ${H.frac("(y − k)²", "b²")} = 1 &nbsp;|&nbsp; Focos // Oy (y positivo): ${H.frac("(y − k)²", "a²")} − ${H.frac("(x − h)²", "b²")} = 1`,
            note: "a² é SEMPRE o denominador do termo positivo (mesmo que seja menor que b²)!"
          },
          {
            name: "Relação Pitagórica, Excentricidade e Assíntotas",
            html: `<b>c² = a² + b²</b> &nbsp;|&nbsp; e = ${H.frac("c", "a")} &gt; 1 &nbsp;|&nbsp; Assíntotas: y − k = ±${H.frac("b", "a")}(x − h) <i>(se x+)</i> ou ±${H.frac("a", "b")}(x − h) <i>(se y+)</i>`,
            note: "Macete infalível para as assíntotas sem decorar qual fração é b/a ou a/b: troque '= 1' por '= 0' na equação reduzida e isole y!"
          }
        ],
        pitfalls: [
          "Trocar a relação pitagórica: na Elipse o maior é <code>a</code> (<code>a² = b² + c²</code>); na Hipérbole o foco fica mais longe que o vértice, então o maior é <code>c</code> (<b><code>c² = a² + b²</code></b>)!"
        ]
      },
      {
        icon: "🌐",
        title: "Superfícies Quádricas e Cilíndricas em ℝ³",
        questions: "Q8 (a, b, c)",
        weight: "médio",
        summary: "Como bater o olho na equação em x, y, z e classificar a superfície (Steinbruch/Winterle & Venturi).",
        intuition:
          "Faça 3 perguntas em ordem: 1ª Falta alguma letra (x, y ou z)? ⇒ Cilindro! 2ª Tem letra sem quadrado (grau 1)? ⇒ Paraboloide! 3ª Todas ao quadrado? Conte os sinais negativos com '= 1' ou '= 0'!",
        formulas: [
          {
            name: "Todas ao quadrado (= 1 ou = 0)",
            html: `• 0 sinais (−) com = 1: ${H.frac("x²","a²")}+${H.frac("y²","b²")}+${H.frac("z²","c²")}=1 ⇒ <b>Elipsoide</b> (se a=b=c: <b>Esfera</b>)<br>• 1 sinal (−) com = 1: ${H.frac("x²","a²")}+${H.frac("y²","b²")}−${H.frac("z²","c²")}=1 ⇒ <b>Hiperboloide de 1 Folha</b><br>• 2 sinais (−) com = 1: −${H.frac("x²","a²")}−${H.frac("y²","b²")}+${H.frac("z²","c²")}=1 ⇒ <b>Hiperboloide de 2 Folhas</b><br>• 1 sinal (−) com = 0: ${H.frac("x²","a²")}+${H.frac("y²","b²")}−${H.frac("z²","c²")}=0 ⇒ <b>Cone Quádrico (Elíptico)</b>`,
            note: "1 sinal de menos = 1 folha; 2 sinais de menos = 2 folhas! Fácil demais de lembrar!"
          },
          {
            name: "Uma letra linear (grau 1) ou faltando letra",
            html: `• Linear = SOMA de quadrados (z = ${H.frac("x²","a²")} + ${H.frac("y²","b²")}) ⇒ <b>Paraboloide Elíptico</b> (tigela/antena)<br>• Linear = DIFERENÇA (z = ${H.frac("y²","b²")} − ${H.frac("x²","a²")}) ⇒ <b>Paraboloide Hiperbólico</b> (sela)<br>• Falta 1 variável em ℝ³ (ex.: x² + y² = 9 ou z = x²) ⇒ <b>Superfície Cilíndrica</b> (paralela ao eixo da letra que falta!)`,
            note: "Gire cada uma dessas superfícies em 3D na aba 🔬 Laboratório!"
          }
        ],
        pitfalls: [
          "Ver <code>x² + y² = 9</code> numa questão em <b>ℝ³</b> e responder 'circunferência': em 2D é circunferência, mas no espaço 3D (como <code>z</code> é livre) é um <b>Cilindro Circular Reto</b> de eixo <code>Oz</code>!"
        ]
      }
    ],

    // ========================================================================
    // 18 FLASHCARDS DE MEMORIZAÇÃO RÁPIDA
    // ========================================================================
    flashcards: [
      { topic: "Plano", front: "Qual é o vetor normal do plano π: 3x − 2y + 5z − 9 = 0?", back: "<b>n⃗ = (3, −2, 5)</b><br>(São diretamente os coeficientes de x, y e z!)" },
      { topic: "Ângulos", front: "Qual a diferença entre a fórmula do ângulo entre DOIS PLANOS e entre RETA E PLANO?", back: "• Dois planos: <b>cos θ</b> = |n₁ · n₂| / (|n₁||n₂|)<br>• Reta e plano: <b>sen θ</b> = |v · n| / (|v||n|)" },
      { topic: "Reta e Plano", front: "Qual a condição algébrica para uma reta de diretor v⃗ ser PARALELA a um plano de normal n⃗?", back: "<b>v⃗ · n⃗ = 0</b><br>(Se a reta é paralela ao plano, ela é perpendicular ao vetor normal do plano!)" },
      { topic: "Interseção", front: "Como achar o ponto de interseção entre uma reta paramétrica r e um plano ax + by + cz + d = 0?", back: "Substitua <b>x(t), y(t), z(t)</b> na equação do plano, isole <b>t</b> e substitua de volta nas equações da reta!" },
      { topic: "Interseção de Planos", front: "Como achar um vetor diretor da reta interseção de dois planos π₁ e π₂?", back: "<b>v⃗ = n⃗₁ × n⃗₂</b><br>(Ou escolha z = t no sistema das duas equações e isole x(t) e y(t))." },
      { topic: "Distâncias", front: "Qual a fórmula da distância de um ponto P a uma reta r (ponto A ∈ r, diretor v⃗)?", back: "<b>d(P, r) = |AP × v⃗| / |v⃗|</b>" },
      { topic: "Distâncias", front: "Qual a fórmula da distância de P₀(x₀, y₀, z₀) ao plano ax + by + cz + d = 0?", back: "<b>d(P₀, π) = |ax₀ + by₀ + cz₀ + d| / √(a² + b² + c²)</b>" },
      { topic: "Distância Plano-Plano", front: "Qual o cuidado obrigatório antes de usar d(π₁, π₂) = |d₁ − d₂| / √(a²+b²+c²)?", back: "1º Conferir se são paralelos (se não forem, d = 0);<br>2º <b>Igualar a, b, c</b> nas duas equações (dividindo ou multiplicando uma delas)!" },
      { topic: "Distância Reta-Plano", front: "Como calcular a distância entre uma reta r e um plano π?", back: "Teste <b>v⃗ · n⃗</b>:<br>• Se v⃗ · n⃗ ≠ 0, a reta corta o plano ⇒ <b>d = 0</b>!<br>• Se v⃗ · n⃗ = 0 (paralela), escolha o ponto A da reta e faça <b>d(A, π)</b>!" },
      { topic: "Parábola", front: "Na parábola (x − h)² = 4c(y − k) [ou 2p(y − k)], onde ficam o Vértice, o Foco e a Diretriz?", back: "• Vértice: <b>V(h, k)</b><br>• Foco: <b>F(h, k + c)</b> (onde c = p/2)<br>• Diretriz: reta <b>y = k − c</b>" },
      { topic: "Elipse", front: "Na Elipse, quem ganha o parâmetro a² e qual a relação entre a, b e c?", back: "• <b>a²</b> é sempre o <b>MAIOR denominador</b> (e indica o eixo dos focos).<br>• Relação: <b>a² = b² + c²</b> (a é o maior!).<br>• Excentricidade: <b>e = c/a &lt; 1</b>." },
      { topic: "Hipérbole", front: "Na Hipérbole, quem ganha o parâmetro a² e qual a relação entre a, b e c?", back: "• <b>a²</b> fica sempre na fração <b>POSITIVA</b>.<br>• Relação: <b>c² = a² + b²</b> (c é o maior!).<br>• Excentricidade: <b>e = c/a &gt; 1</b>." },
      { topic: "Hipérbole", front: "Qual o macete rápido para achar as assíntotas de qualquer hipérbole reduzida sem errar b/a vs a/b?", back: "Troque o <b>= 1</b> por <b>= 0</b> na equação reduzida e isole <b>y</b>!<br>Ex.: x²/9 − y²/16 = 0 ⇒ y²/16 = x²/9 ⇒ y = ±(4/3)x." },
      { topic: "Quádricas", front: "Como diferenciar Hiperboloide de 1 Folha, Hiperboloide de 2 Folhas e Cone Quádrico?", back: "Com x², y², z² todos presentes:<br>• <b>1 sinal (−)</b> e <b>= 1</b> ⇒ Hiperboloide de <b>1 Folha</b><br>• <b>2 sinais (−)</b> e <b>= 1</b> ⇒ Hiperboloide de <b>2 Folhas</b><br>• <b>1 sinal (−)</b> e <b>= 0</b> ⇒ <b>Cone Quádrico</b>" },
      { topic: "Quádricas", front: "Como diferenciar Paraboloide Elíptico de Paraboloide Hiperbólico (Sela)?", back: "Uma variável sem quadrado (ex.: z = ...):<br>• <b>Soma</b> de quadrados (z = x²/a² + y²/b²) ⇒ <b>Paraboloide Elíptico</b><br>• <b>Diferença</b> de quadrados (z = y²/b² − x²/a²) ⇒ <b>Paraboloide Hiperbólico (Sela)</b>" },
      { topic: "Superfícies", front: "Que superfície a equação x² + z² = 16 representa no espaço ℝ³?", back: "<b>Cilindro Circular Reto</b> de raio 4 ao longo do eixo <b>Oy</b> (pois falta a variável y, que fica livre!)." }
    ],

    // ========================================================================
    // CADERNO DE PROVA (QUESTÕES CLÁSSICAS STEINBRUCH / BOULOS / VENTURI)
    // ========================================================================
    exam: {
      badge: "Simulado Oficial • Aulas 13 a 16+ (Steinbruch / Boulos / Venturi)",
      title: "Avaliação — Planos, Distâncias, Cônicas e Superfícies",
      subtitle: "8 questões cobrindo 100% dos tópicos da ementa • Sem calculadora científica!",
      rules:
        "Mesmo padrão das provas de GA do IFSC: faça no papel sem calculadora científica, simplifique raízes/frações e confira cada item abaixo!",
      questions: [
        // -------------------- Q1: ÂNGULOS --------------------
        {
          id: "q1",
          number: "1",
          points: "1,5 pt",
          topic: "13. Ângulos (Plano-Plano e Reta-Plano)",
          statementHtml: `Calcule os ângulos pedidos (em graus, entre 0° e 90°):`,
          items: [
            {
              id: "a",
              label: "a)",
              xp: 20,
              promptHtml: `Ângulo entre os planos π₁: 2x − y + z − 5 = 0 e π₂: x + y + 2z + 3 = 0:`,
              answerHint: "Ex.: 60",
              answer: { type: "scalar", values: [60] },
              hints: [
                "Extraia os vetores normais n₁ = (2, −1, 1) e n₂ = (1, 1, 2).",
                "Entre dois planos usamos COSSENO: cos θ = |n₁ · n₂| / (|n₁| · |n₂|)."
              ],
              steps: [
                `Vetores normais: ${H.v("n")}₁ = (2, −1, 1) com |${H.v("n")}₁| = √(4 + 1 + 1) = √6, e ${H.v("n")}₂ = (1, 1, 2) com |${H.v("n")}₂| = √(1 + 1 + 4) = √6.`,
                `Produto escalar em módulo: |${H.v("n")}₁ · ${H.v("n")}₂| = |2(1) + (−1)(1) + 1(2)| = |2 − 1 + 2| = 3.`,
                `cos θ = ${H.frac("3", "√6 · √6")} = ${H.frac("3", "6")} = ${H.frac("1", "2")} ⇒ <b>θ = 60°</b>.`
              ],
              finalHtml: `60° (ou π/3 rad)`
            },
            {
              id: "b",
              label: "b)",
              xp: 25,
              promptHtml: `Ângulo entre a reta r: X = (1, 0, −2) + t(1, 1, 0) e o plano π: x − z + 4 = 0:`,
              answerHint: "Ex.: 30",
              answer: { type: "scalar", values: [30] },
              hints: [
                "Vetor diretor da reta: v = (1, 1, 0). Vetor normal do plano: n = (1, 0, −1).",
                "CUIDADO: entre Reta e Plano a fórmula é SEN θ = |v · n| / (|v| · |n|)!"
              ],
              steps: [
                `Da reta tiramos ${H.v("v")} = (1, 1, 0) ⇒ |${H.v("v")}| = √2. Do plano tiramos ${H.v("n")} = (1, 0, −1) ⇒ |${H.v("n")}| = √2.`,
                `|${H.v("v")} · ${H.v("n")}| = |1(1) + 1(0) + 0(−1)| = 1.`,
                `Entre reta e plano usamos <b>seno</b>: sen θ = ${H.frac("1", "√2 · √2")} = ${H.frac("1", "2")} ⇒ <b>θ = 30°</b>.`
              ],
              finalHtml: `30° (ou π/6 rad)`
            }
          ]
        },

        // -------------------- Q2: INTERSEÇÕES --------------------
        {
          id: "q2",
          number: "2",
          points: "1,5 pt",
          topic: "13. Interseções (Reta ∩ Plano e Plano ∩ Plano)",
          statementHtml: `Determine as interseções abaixo:`,
          items: [
            {
              id: "a",
              label: "a)",
              xp: 25,
              promptHtml: `Ponto de interseção da reta r: { x = 1 + 2t, y = −1 + t, z = 3 − t } com o plano π: 2x + y − z − 4 = 0:`,
              answerHint: "Ex.: (3, 0, 2)",
              answer: { type: "vector", values: [[3, 0, 2]] },
              hints: ["Substitua x, y e z em função de t dentro de 2x + y − z − 4 = 0, ache t e depois calcule (x, y, z)."],
              steps: [
                `Substituindo as paramétricas de r no plano π:<br>2(1 + 2t) + (−1 + t) − (3 − t) − 4 = 0`,
                `2 + 4t − 1 + t − 3 + t − 4 = 0 ⇒ 6t − 6 = 0 ⇒ <b>t = 1</b>.`,
                `Voltando nas equações de r com t = 1:<br>x = 1 + 2(1) = 3, &nbsp;y = −1 + 1 = 0, &nbsp;z = 3 − 1 = 2 ⇒ <b>I = (3, 0, 2)</b>.`
              ],
              finalHtml: `I = (3, 0, 2)`
            },
            {
              id: "b",
              label: "b)",
              xp: 25,
              promptHtml: `Um vetor diretor ${H.v("v")} da reta interseção dos planos π₁: x − y + 2z − 1 = 0 e π₂: 2x + y − z − 2 = 0:`,
              answerHint: "Ex.: (-1, 5, 3)",
              answer: { type: "vector", values: [[-1, 5, 3]], anyMultiple: true },
              hints: ["A reta interseção pertence aos dois planos, logo é perpendicular a n₁ = (1, −1, 2) e a n₂ = (2, 1, −1) ao mesmo tempo: faça v = n₁ × n₂!"],
              steps: [
                `Os vetores normais são ${H.v("n")}₁ = (1, −1, 2) e ${H.v("n")}₂ = (2, 1, −1).`,
                `O vetor diretor da reta interseção é ${H.v("v")} = ${H.v("n")}₁ × ${H.v("n")}₂:`,
                ...STEPS.cross([1, -1, 2], [2, 1, -1], "n₁", "n₂"),
                `Fazendo z = 0 no sistema (x − y = 1 e 2x + y = 2), somando obtemos 3x = 3 ⇒ x = 1, y = 0 ⇒ Ponto P₀(1, 0, 0). Equação da reta: X = (1, 0, 0) + t(−1, 5, 3).`
              ],
              finalHtml: `${H.v("v")} = (−1, 5, 3) &nbsp;(e reta r: x = 1 − t, y = 5t, z = 3t)`
            }
          ]
        },

        // -------------------- Q3: DISTÂNCIAS PONTO-PONTO E PONTO-RETA --------------------
        {
          id: "q3",
          number: "3",
          points: "1,2 pt",
          topic: "14. Distância Ponto-Ponto e Ponto-Reta",
          statementHtml: `Calcule as distâncias abaixo:`,
          items: [
            {
              id: "a",
              label: "a)",
              xp: 15,
              promptHtml: `Distância entre os pontos A(1, −2, 3) e B(3, 1, −3):`,
              answerHint: "Ex.: 7",
              answer: { type: "scalar", values: [7] },
              hints: ["AB = B − A = (2, 3, −6). Tire o módulo √(2² + 3² + (−6)²)."],
              steps: [
                `<span class="vec">AB</span> = B − A = (3−1, 1−(−2), −3−3) = (2, 3, −6).`,
                `d(A, B) = √(2² + 3² + (−6)²) = √(4 + 9 + 36) = √49 = <b>7 u.c.</b>`
              ],
              finalHtml: `7 u.c.`
            },
            {
              id: "b",
              label: "b)",
              xp: 25,
              promptHtml: `Distância do ponto P(2, 1, 3) à reta r: X = (1, 0, 1) + t(1, −1, 2):`,
              answerHint: "Ex.: √30/3 ou √(10/3)",
              answer: { type: "scalar", values: [Math.sqrt(30) / 3] },
              hints: ["Da reta temos A(1, 0, 1) e v = (1, −1, 2). Monte AP = P − A = (1, 1, 2) e use d(P, r) = |AP × v| / |v|."],
              steps: [
                `Ponto da reta A(1, 0, 1) e diretor ${H.v("v")} = (1, −1, 2) com |${H.v("v")}| = √(1 + 1 + 4) = √6.`,
                `<span class="vec">AP</span> = P − A = (2−1, 1−0, 3−1) = (1, 1, 2).`,
                ...STEPS.cross([1, 1, 2], [1, -1, 2], "AP", "v"),
                `|<span class="vec">AP</span> × ${H.v("v")}| = √(4² + 0² + (−2)²) = √20 = 2√5.`,
                `d(P, r) = ${H.frac("√20", "√6")} = √(${H.frac("10", "3")}) = <b>${H.frac("√30", "3")} u.c.</b>`
              ],
              finalHtml: `${H.frac("√30", "3")} u.c.`
            }
          ]
        },

        // -------------------- Q4: DISTÂNCIAS COM PLANOS --------------------
        {
          id: "q4",
          number: "4",
          points: "1,5 pt",
          topic: "14. Distâncias Ponto-Plano, Plano-Plano e Reta-Plano",
          statementHtml: `Calcule as distâncias envolvendo planos:`,
          items: [
            {
              id: "a",
              label: "a)",
              xp: 20,
              promptHtml: `Distância do ponto P₀(2, −1, 3) ao plano π: 2x − 2y + z + 3 = 0:`,
              answerHint: "Ex.: 4",
              answer: { type: "scalar", values: [4] },
              hints: ["Substitua (2, −1, 3) em |2x − 2y + z + 3| e divida por √(2² + (−2)² + 1²)."],
              steps: [
                `d(P₀, π) = ${H.frac("|2(2) − 2(−1) + 1(3) + 3|", "√(2² + (−2)² + 1²)")}`,
                `= ${H.frac("|4 + 2 + 3 + 3|", "√9")} = ${H.frac("12", "3")} = <b>4 u.c.</b>`
              ],
              finalHtml: `4 u.c.`
            },
            {
              id: "b",
              label: "b)",
              xp: 25,
              promptHtml: `Distância entre os planos π₁: 2x − y + 2z − 3 = 0 e π₂: 4x − 2y + 4z + 6 = 0:`,
              answerHint: "Ex.: 2",
              answer: { type: "scalar", values: [2] },
              hints: [
                "Veja que n₂ = (4, −2, 4) = 2·(2, −1, 2), logo são paralelos!",
                "Divida toda a equação de π₂ por 2 para ficar com os MESMOS (a, b, c) de π₁ antes de usar |d₁ − d₂| / √(a²+b²+c²)!"
              ],
              steps: [
                `Os vetores normais (2, −1, 2) e (4, −2, 4) são proporcionais ⇒ π₁ // π₂.`,
                `Dividindo π₂ por 2 para igualar os coeficientes: π₂: <b>2x − y + 2z + 3 = 0</b> (assim d₁ = −3 e d₂ = +3).`,
                `d(π₁, π₂) = ${H.frac("|−3 − 3|", "√(2² + (−1)² + 2²)")} = ${H.frac("6", "√9")} = ${H.frac("6", "3")} = <b>2 u.c.</b>`
              ],
              finalHtml: `2 u.c.`
            },
            {
              id: "c",
              label: "c)",
              xp: 25,
              promptHtml: `Distância entre a reta r: X = (1, 2, −1) + t(2, 1, −2) e o plano π: x + 2y + 2z − 8 = 0:`,
              answerHint: "Ex.: 5/3",
              answer: { type: "scalar", values: [5 / 3] },
              hints: [
                "1º Passo obrigatório: verifique se v · n = (2, 1, −2) · (1, 2, 2) dá zero!",
                "Como v · n = 0, a reta é paralela ao plano. Agora basta calcular a distância do ponto A(1, 2, −1) da reta até o plano π!"
              ],
              steps: [
                `Testando paralelismo: ${H.v("v")} · ${H.v("n")} = 2(1) + 1(2) + (−2)(2) = 2 + 2 − 4 = 0 ⇒ r é paralela a π!`,
                `Logo d(r, π) = d(A, π) usando A(1, 2, −1):`,
                `d(A, π) = ${H.frac("|1(1) + 2(2) + 2(−1) − 8|", "√(1² + 2² + 2²)")} = ${H.frac("|1 + 4 − 2 − 8|", "√9")} = ${H.frac("|−5|", "3")} = <b>${H.frac("5", "3")} u.c.</b>`
              ],
              finalHtml: `${H.frac("5", "3")} u.c.`
            }
          ]
        },

        // -------------------- Q5: PARÁBOLA --------------------
        {
          id: "q5",
          number: "5",
          points: "1,1 pt",
          topic: "15. Cônicas — Parábola",
          statementHtml: `Dada a parábola de equação geral <b>x² − 4x − 8y + 20 = 0</b>, determine:`,
          items: [
            {
              id: "a",
              label: "a)",
              xp: 20,
              promptHtml: `O vértice V(h, k):`,
              answerHint: "Ex.: (2, 2)",
              answer: { type: "vector", values: [[2, 2]] },
              hints: ["Complete o quadrado em x: x² − 4x + 4 = (x − 2)², passe 8y − 20 para o outro lado e coloque o 8 em evidência!"],
              steps: [
                `Isolando os termos em x: x² − 4x = 8y − 20.`,
                `Somando 4 dos dois lados para completar o quadrado: x² − 4x + 4 = 8y − 20 + 4 ⇒ (x − 2)² = 8y − 16.`,
                `Colocando 8 em evidência: <b>(x − 2)² = 8(y − 2)</b> ⇒ Vértice <b>V = (2, 2)</b>.`
              ],
              finalHtml: `V = (2, 2)`
            },
            {
              id: "b",
              label: "b)",
              xp: 25,
              promptHtml: `As coordenadas do foco F (sabendo que a diretriz é horizontal):`,
              answerHint: "Ex.: (2, 4)",
              answer: { type: "vector", values: [[2, 4]] },
              hints: ["Compare (x − 2)² = 8(y − 2) com (x − h)² = 4c(y − k) ⇒ 4c = 8 ⇒ c = 2 (concavidade para cima, soma c no y do vértice!)."],
              steps: [
                `Na forma padrão (x − h)² = 4c(y − k) [ou 2p(y − k)], temos 4c = 8 ⇒ <b>c = 2</b> (parâmetro p = 4, p/2 = 2).`,
                `Como x está ao quadrado e 4c > 0, o eixo é vertical e a concavidade abre para <b>cima (+y)</b>.`,
                `Foco: F = (h, k + c) = (2, 2 + 2) = <b>(2, 4)</b> &nbsp;(e a reta diretriz é y = k − c ⇒ <b>y = 0</b>).`
              ],
              finalHtml: `F = (2, 4) &nbsp;(e diretriz y = 0)`
            }
          ]
        },

        // -------------------- Q6: ELIPSE --------------------
        {
          id: "q6",
          number: "6",
          points: "1,1 pt",
          topic: "16. Cônicas — Elipse",
          statementHtml: `Dada a elipse de equação <b>9x² + 25y² = 225</b>, determine:`,
          items: [
            {
              id: "a",
              label: "a)",
              xp: 20,
              promptHtml: `Os valores de (a, b, c) (semieixo maior, semieixo menor e semidistância focal):`,
              answerHint: "Ex.: (5, 3, 4)",
              answer: { type: "vector", values: [[5, 3, 4]] },
              hints: ["Divida toda a equação por 225 para obter x²/25 + y²/9 = 1. Na elipse, a² = b² + c²!"],
              steps: [
                `Dividindo os dois lados por 225: ${H.frac("9x²", "225")} + ${H.frac("25y²", "225")} = 1 ⇒ <b>${H.frac("x²", "25")} + ${H.frac("y²", "9")} = 1</b>.`,
                `Na elipse, a² é o maior denominador: a² = 25 ⇒ <b>a = 5</b> (eixo maior em Ox), e b² = 9 ⇒ <b>b = 3</b>.`,
                `Pela relação da elipse a² = b² + c² ⇒ 25 = 9 + c² ⇒ c² = 16 ⇒ <b>c = 4</b>.`
              ],
              finalHtml: `(a, b, c) = (5, 3, 4) &nbsp;— Focos F₁(−4, 0) e F₂(4, 0)`
            },
            {
              id: "b",
              label: "b)",
              xp: 15,
              promptHtml: `A excentricidade <i>e</i> da elipse:`,
              answerHint: "Ex.: 4/5 ou 0,8",
              answer: { type: "scalar", values: [4 / 5] },
              hints: ["Excentricidade é sempre e = c / a (na elipse dá menor que 1)."],
              steps: [
                `e = ${H.frac("c", "a")} = <b>${H.frac("4", "5")} = 0,8</b> (menor que 1, confirmando ser uma elipse).`
              ],
              finalHtml: `e = ${H.frac("4", "5")} = 0,8`
            }
          ]
        },

        // -------------------- Q7: HIPÉRBOLE --------------------
        {
          id: "q7",
          number: "7",
          points: "1,1 pt",
          topic: "16+. Cônicas — Hipérbole",
          statementHtml: `Dada a hipérbole de equação reduzida <b>${H.frac("x²", "9")} − ${H.frac("y²", "16")} = 1</b>, determine:`,
          items: [
            {
              id: "a",
              label: "a)",
              xp: 20,
              promptHtml: `Os valores de (a, b, c):`,
              answerHint: "Ex.: (3, 4, 5)",
              answer: { type: "vector", values: [[3, 4, 5]] },
              hints: ["Na hipérbole, a² fica no termo POSITIVO (a² = 9 ⇒ a = 3), b² = 16 ⇒ b = 4, e c² = a² + b²!"],
              steps: [
                `O termo positivo é x²/9 ⇒ a² = 9 ⇒ <b>a = 3</b>; o termo negativo tem b² = 16 ⇒ <b>b = 4</b>.`,
                `Relação fundamental da hipérbole: c² = a² + b² = 9 + 16 = 25 ⇒ <b>c = 5</b>.`
              ],
              finalHtml: `(a, b, c) = (3, 4, 5) &nbsp;— Focos F₁(−5, 0) e F₂(5, 0)`
            },
            {
              id: "b",
              label: "b)",
              xp: 20,
              promptHtml: `As equações das retas assíntotas e a excentricidade:`,
              answer: {
                type: "choice",
                options: [
                  "y = ±(3/4)x  e  e = 5/4",
                  "y = ±(4/3)x  e  e = 5/3",
                  "y = ±(4/5)x  e  e = 3/5",
                  "y = ±(3/5)x  e  e = 5/3"
                ],
                correct: 1
              },
              hints: ["Trocando '= 1' por '= 0': x²/9 − y²/16 = 0 ⇒ y²/16 = x²/9 ⇒ y = ±(4/3)x, e e = c/a = 5/3!"],
              steps: [
                `Excentricidade: e = ${H.frac("c", "a")} = <b>${H.frac("5", "3")}</b> (&gt; 1).`,
                `Assíntotas (igualando a zero): ${H.frac("x²", "9")} − ${H.frac("y²", "16")} = 0 ⇒ ${H.frac("y²", "16")} = ${H.frac("x²", "9")} ⇒ <b>y = ±${H.frac("4", "3")}x</b>.`
              ],
              finalHtml: `y = ±${H.frac("4", "3")}x &nbsp;e&nbsp; e = ${H.frac("5", "3")}`
            }
          ]
        },

        // -------------------- Q8: SUPERFÍCIES QUÁDRICAS E CILÍNDRICAS --------------------
        {
          id: "q8",
          number: "8",
          points: "1,0 pt",
          topic: "Superfícies em ℝ³",
          statementHtml: `Classifique corretamente cada superfície no espaço ℝ³:`,
          items: [
            {
              id: "a",
              label: "a)",
              xp: 15,
              promptHtml: `Superfície ${H.frac("x²", "4")} + ${H.frac("y²", "9")} − ${H.frac("z²", "16")} = 1:`,
              answer: {
                type: "choice",
                options: [
                  "Elipsoide",
                  "Hiperboloide de uma folha",
                  "Hiperboloide de duas folhas",
                  "Cone quádrico"
                ],
                correct: 1
              },
              hints: ["Três variáveis ao quadrado igualadas a 1 com APENAS UM sinal negativo!"],
              steps: [
                `As 3 variáveis estão ao quadrado, o lado direito é 1 e há exatamente <b>1 sinal negativo</b> (−z²/16) ⇒ <b>Hiperboloide de uma folha</b> ao longo do eixo Oz.`
              ],
              finalHtml: `Hiperboloide de uma folha`
            },
            {
              id: "b",
              label: "b)",
              xp: 15,
              promptHtml: `Superfície z = ${H.frac("y²", "4")} − ${H.frac("x²", "9")}:`,
              answer: {
                type: "choice",
                options: [
                  "Paraboloide elíptico",
                  "Paraboloide hiperbólico (sela)",
                  "Hiperboloide de duas folhas",
                  "Cilindro hiperbólico"
                ],
                correct: 1
              },
              hints: ["A variável z aparece linear (grau 1) igualada à DIFERENÇA de dois quadrados!"],
              steps: [
                `Uma variável linear (z) igualada à <b>diferença</b> de dois quadrados ⇒ <b>Paraboloide hiperbólico</b> (superfície em formato de sela).`
              ],
              finalHtml: `Paraboloide hiperbólico (sela)`
            },
            {
              id: "c",
              label: "c)",
              xp: 15,
              promptHtml: `Superfície x² + z² = 25 considerada em ℝ³:`,
              answer: {
                type: "choice",
                options: [
                  "Esfera de raio 5",
                  "Circunferência apenas no plano",
                  "Cilindro circular reto de eixo Oy",
                  "Paraboloide circular"
                ],
                correct: 2
              },
              hints: ["Repare que a variável y NÃO aparece na equação — logo y pode assumir qualquer valor real!"],
              steps: [
                `Como falta a variável <b>y</b> em ℝ³, a circunferência x² + z² = 5² do plano xz se estende livremente paralelamente ao eixo Oy ⇒ <b>Cilindro circular reto de eixo Oy</b>.`
              ],
              finalHtml: `Cilindro circular reto de eixo Oy`
            }
          ]
        }
      ]
    },

    // ========================================================================
    // 8 GERADORES DE TREINO INFINITO (PLANOS, DISTÂNCIAS, CÔNICAS E SUPERFÍCIES)
    // ========================================================================
    generators: [
      {
        id: "g_pt_plane",
        title: "1. Distância Ponto a Plano (Aula 14)",
        make() {
          // Ternas pitagóricas 3D para √(a²+b²+c²) sair inteiro na mão! (1,2,2)->3, (2,3,6)->7, (1,4,8)->9, (0,3,4)->5
          const norms = [
            { n: [2, -2, 1], len: 3 },
            { n: [1, 2, -2], len: 3 },
            { n: [2, -3, 6], len: 7 },
            { n: [3, 0, -4], len: 5 },
            { n: [1, -4, 8], len: 9 }
          ];
          const pick = M.pick(norms);
          const P = M.rndVec(3, -3, 4);
          const d = M.rnd(-8, 8);
          const num = Math.abs(pick.n[0] * P[0] + pick.n[1] * P[1] + pick.n[2] * P[2] + d);
          const val = num / pick.len;
          return {
            promptHtml: `Calcule a distância do ponto P₀${H.tuple(P)} ao plano π: <b>${fmtPlane(pick.n[0], pick.n[1], pick.n[2], d)}</b>:`,
            answerHint: "Ex.: 4 ou 7/3",
            answer: { type: "scalar", values: [val] },
            hints: [`Use d(P₀, π) = |ax₀ + by₀ + cz₀ + d| / √(a² + b² + c²). Aqui o denominador dá exato: ${pick.len}!`],
            steps: [
              `Vetor normal ${H.v("n")} = ${H.tuple(pick.n)} ⇒ √(${pick.n.map(x => `${H.p(x)}²`).join(" + ")}) = <b>${pick.len}</b>.`,
              `Numerador: |${pick.n[0]}·${H.p(P[0])} + ${H.p(pick.n[1])}·${H.p(P[1])} + ${H.p(pick.n[2])}·${H.p(P[2])} + ${H.p(d)}| = <b>${num}</b>.`,
              `d(P₀, π) = <b>${H.fracNum(num, pick.len)} u.c.</b>`
            ],
            finalHtml: `${H.fracNum(num, pick.len)} u.c.`
          };
        }
      },
      {
        id: "g_line_plane_inter",
        title: "2. Interseção de Reta e Plano (Aula 13)",
        make() {
          const tAns = M.rnd(-3, 4);
          let n = [1, 1, 1], v = [1, 0, -1];
          while (M.dot(n, v) === 0) {
            n = M.rndVec(3, -3, 3);
            if (n.every(x => x === 0)) n = [2, 1, -1];
            v = M.rndVec(3, -3, 3);
            if (v.every(x => x === 0)) v = [1, 2, 1];
          }
          const A = M.rndVec(3, -3, 3);
          const I = M.add(A, M.scale(tAns, v));
          const d = -M.dot(n, I);
          return {
            promptHtml: `Determine o ponto I de interseção da reta r: X = ${H.tuple(A)} + t${H.tuple(v)} com o plano π: <b>${fmtPlane(n[0], n[1], n[2], d)}</b>:`,
            answerHint: "Ex.: (x, y, z)",
            answer: { type: "vector", values: [I] },
            hints: ["Escreva x = x₀ + v_x·t, y = y₀ + v_y·t, z = z₀ + v_z·t, substitua no plano para achar t e calcule I!"],
            steps: [
              `Paramétricas da reta: x = ${H.n(A[0])} + (${H.n(v[0])})t, &nbsp;y = ${H.n(A[1])} + (${H.n(v[1])})t, &nbsp;z = ${H.n(A[2])} + (${H.n(v[2])})t.`,
              `Substituindo em π: (${H.n(M.dot(n, A) + d)}) + (${H.n(M.dot(n, v))})t = 0 ⇒ <b>t = ${H.n(tAns)}</b>.`,
              `Substituindo t = ${H.n(tAns)} na reta: I = ${H.tuple(A)} + ${H.p(tAns)}·${H.tuple(v)} = <b>${H.tuple(I)}</b>.`
            ],
            finalHtml: `I = ${H.tuple(I)}`
          };
        }
      },
      {
        id: "g_angle_line_plane",
        title: "3. Ângulo Reta-Plano e Plano-Plano (Aula 13)",
        make() {
          const cases = [
            { kind: "rp", v: [1, 1, 0], n: [1, 0, -1], ans: 30, trig: "sen θ = 1/2" },
            { kind: "rp", v: [1, 0, 1], n: [1, 0, 1], ans: 90, trig: "sen θ = 1 (v // n)" },
            { kind: "rp", v: [1, -2, 1], n: [2, 1, 0], ans: 0, trig: "sen θ = 0 (reta // plano)" },
            { kind: "pp", n1: [2, -1, 1], n2: [1, 1, 2], ans: 60, trig: "cos θ = 1/2" },
            { kind: "pp", n1: [1, -2, 2], n2: [2, 2, 1], ans: 90, trig: "cos θ = 0 (perpendiculares)" },
            { kind: "pp", n1: [1, 1, 0], n2: [1, 0, 0], ans: 45, trig: "cos θ = √2/2" }
          ];
          const c = M.pick(cases);
          if (c.kind === "rp") {
            return {
              promptHtml: `Determine o ângulo (em graus, de 0° a 90°) entre a reta de vetor diretor ${H.v("v")} = ${H.tuple(c.v)} e o plano π: <b>${fmtPlane(c.n[0], c.n[1], c.n[2], -4)}</b>:`,
              answerHint: "Ex.: 30",
              answer: { type: "scalar", values: [c.ans] },
              hints: ["Atenção: Reta com Plano usa SENO! sen θ = |v · n| / (|v|·|n|)."],
              steps: [
                `Diretor ${H.v("v")} = ${H.tuple(c.v)} e normal ${H.v("n")} = ${H.tuple(c.n)}.`,
                `Calculando sen θ = ${H.frac(`|${H.v("v")} · ${H.v("n")}|`, `|${H.v("v")}|·|${H.v("n")}|`)} ⇒ <b>${c.trig}</b> ⇒ <b>θ = ${c.ans}°</b>.`
              ],
              finalHtml: `${c.ans}°`
            };
          }
          return {
            promptHtml: `Determine o ângulo (em graus, de 0° a 90°) entre os planos π₁: <b>${fmtPlane(c.n1[0], c.n1[1], c.n1[2], -2)}</b> e π₂: <b>${fmtPlane(c.n2[0], c.n2[1], c.n2[2], 5)}</b>:`,
            answerHint: "Ex.: 60",
            answer: { type: "scalar", values: [c.ans] },
            hints: ["Entre dois planos usamos COSSENO: cos θ = |n₁ · n₂| / (|n₁|·|n₂|)."],
            steps: [
              `Normais ${H.v("n")}₁ = ${H.tuple(c.n1)} e ${H.v("n")}₂ = ${H.tuple(c.n2)}.`,
              `Calculando cos θ = ${H.frac(`|${H.v("n")}₁ · ${H.v("n")}₂|`, `|${H.v("n")}₁|·|${H.v("n")}₂|`)} ⇒ <b>${c.trig}</b> ⇒ <b>θ = ${c.ans}°</b>.`
            ],
            finalHtml: `${c.ans}°`
          };
        }
      },
      {
        id: "g_parallel_planes",
        title: "4. Distância entre Dois Planos Paralelos (Aula 14)",
        make() {
          const norms = [{ n: [2, -1, 2], len: 3 }, { n: [3, -4, 0], len: 5 }, { n: [2, 3, -6], len: 7 }];
          const p = M.pick(norms);
          const mult = M.pick([2, 3]);
          const d1 = M.rnd(-6, -1), d2Base = M.rnd(1, 6);
          const d2Scaled = d2Base * mult;
          const dist = Math.abs(d1 - d2Base) / p.len;
          return {
            promptHtml: `Calcule a distância entre os planos paralelos π₁: <b>${fmtPlane(p.n[0], p.n[1], p.n[2], d1)}</b> e π₂: <b>${fmtPlane(p.n[0] * mult, p.n[1] * mult, p.n[2] * mult, d2Scaled)}</b>:`,
            answerHint: "Ex.: 2 ou 5/3",
            answer: { type: "scalar", values: [dist] },
            hints: [`Divida π₂ por ${mult} primeiro para igualar os coeficientes de x, y e z aos de π₁!`],
            steps: [
              `Dividindo π₂ por ${mult}: <b>${fmtPlane(p.n[0], p.n[1], p.n[2], d2Base)}</b> (agora d₁ = ${H.n(d1)} e d₂ = ${H.n(d2Base)}).`,
              `d(π₁, π₂) = ${H.frac(`|${H.n(d1)} − ${H.p(d2Base)}|`, `√(${p.n.map(x => `${H.p(x)}²`).join("+")})`)} = ${H.frac(`${Math.abs(d1 - d2Base)}`, `${p.len}`)} = <b>${H.fracNum(Math.abs(d1 - d2Base), p.len)} u.c.</b>`
            ],
            finalHtml: `${H.fracNum(Math.abs(d1 - d2Base), p.len)} u.c.`
          };
        }
      },
      {
        id: "g_parabola",
        title: "5. Parábola: Foco e Diretriz (Aula 15)",
        make() {
          const h = M.rnd(-3, 3), k = M.rnd(-3, 3), c = M.pick([-3, -2, -1, 1, 2, 3]);
          const vertical = Math.random() < 0.5;
          const foco = vertical ? [h, k + c] : [h + c, k];
          const eq = vertical
            ? `(x ${h < 0 ? "+ " + Math.abs(h) : h > 0 ? "− " + h : ""})² = ${4 * c}(y ${k < 0 ? "+ " + Math.abs(k) : k > 0 ? "− " + k : ""})`
            : `(y ${k < 0 ? "+ " + Math.abs(k) : k > 0 ? "− " + k : ""})² = ${4 * c}(x ${h < 0 ? "+ " + Math.abs(h) : h > 0 ? "− " + h : ""})`;
          return {
            promptHtml: `Determine as coordenadas do <b>foco F</b> da parábola <b>${eq}</b>:`,
            answerHint: "Ex.: (x, y)",
            answer: { type: "vector", values: [foco] },
            hints: [`Identifique o vértice V(${h}, ${k}) e note que 4c = ${4 * c} ⇒ c = ${c}. Some c na coordenada do eixo que NÃO está ao quadrado!`],
            steps: [
              `Vértice V = (${H.n(h)}, ${H.n(k)}) e 4c = ${H.n(4 * c)} ⇒ <b>c = ${H.n(c)}</b>.`,
              vertical
                ? `Como x está ao quadrado, o eixo é paralelo a Oy ⇒ F = (h, k + c) = (${H.n(h)}, ${H.n(k)} + ${H.p(c)}) = <b>${H.tuple(foco)}</b> (diretriz: y = ${H.n(k - c)}).`
                : `Como y está ao quadrado, o eixo é paralelo a Ox ⇒ F = (h + c, k) = (${H.n(h)} + ${H.p(c)}, ${H.n(k)}) = <b>${H.tuple(foco)}</b> (diretriz: x = ${H.n(h - c)}).`
            ],
            finalHtml: `F = ${H.tuple(foco)}`
          };
        }
      },
      {
        id: "g_ellipse",
        title: "6. Elipse: Semieixos e Excentricidade (Aula 16)",
        make() {
          // Ternas pitagóricas para a² = b² + c² dar inteiro: (5,3,4), (5,4,3), (10,6,8), (13,5,12), (17,8,15)
          const triples = [[5, 3, 4], [5, 4, 3], [10, 8, 6], [13, 12, 5]];
          const [a, b, c] = M.pick(triples);
          const horiz = Math.random() < 0.5;
          const dX = horiz ? a * a : b * b;
          const dY = horiz ? b * b : a * a;
          return {
            promptHtml: `Na elipse <b>${H.frac("x²", dX)} + ${H.frac("y²", dY)} = 1</b>, determine a excentricidade <i>e = c/a</i>:`,
            answerHint: "Ex.: 4/5 ou 0,8",
            answer: { type: "scalar", values: [c / a] },
            hints: ["Na elipse, a² é sempre o MAIOR denominador, e vale a² = b² + c²!"],
            steps: [
              `Maior denominador: a² = ${a * a} ⇒ <b>a = ${a}</b>; menor denominador: b² = ${b * b} ⇒ <b>b = ${b}</b>.`,
              `Relação da elipse: a² = b² + c² ⇒ ${a * a} = ${b * b} + c² ⇒ c² = ${c * c} ⇒ <b>c = ${c}</b>.`,
              `Excentricidade: e = ${H.frac("c", "a")} = <b>${H.fracNum(c, a)}</b>.`
            ],
            finalHtml: `e = ${H.fracNum(c, a)}`
          };
        }
      },
      {
        id: "g_hyperbola",
        title: "7. Hipérbole: Focos e Excentricidade (Aula 16+)",
        make() {
          // Ternas para c² = a² + b²: (3,4,5), (4,3,5), (6,8,10), (5,12,13)
          const triples = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [8, 6, 10]];
          const [a, b, c] = M.pick(triples);
          const xPos = Math.random() < 0.5;
          const eq = xPos
            ? `${H.frac("x²", a * a)} − ${H.frac("y²", b * b)} = 1`
            : `${H.frac("y²", a * a)} − ${H.frac("x²", b * b)} = 1`;
          return {
            promptHtml: `Na hipérbole <b>${eq}</b>, calcule a distância focal <b>2c</b>:`,
            answerHint: "Ex.: 10",
            answer: { type: "scalar", values: [2 * c] },
            hints: ["Na hipérbole vale c² = a² + b² (soma dos dois denominadores!). Depois multiplique c por 2 para obter a distância entre F₁ e F₂."],
            steps: [
              `Da fração positiva tiramos a² = ${a * a} (a = ${a}), e da negativa b² = ${b * b} (b = ${b}).`,
              `Na hipérbole: c² = a² + b² = ${a * a} + ${b * b} = ${c * c} ⇒ <b>c = ${c}</b>.`,
              `Distância focal = 2c = 2 · ${c} = <b>${2 * c}</b> (e excentricidade e = ${H.fracNum(c, a)}).`
            ],
            finalHtml: `2c = ${2 * c}`
          };
        }
      },
      {
        id: "g_quadrics",
        title: "8. Identificar Superfícies em ℝ³",
        make() {
          const pool = [
            { eq: `${H.frac("x²", 9)} + ${H.frac("y²", 4)} + ${H.frac("z²", 25)} = 1`, ans: 0, why: "Três quadrados positivos somados igualados a 1 ⇒ Elipsoide." },
            { eq: `${H.frac("x²", 4)} − ${H.frac("y²", 9)} + ${H.frac("z²", 16)} = 1`, ans: 1, why: "Três quadrados igualados a 1 com 1 sinal negativo ⇒ Hiperboloide de uma folha." },
            { eq: `−${H.frac("x²", 4)} − ${H.frac("y²", 9)} + ${H.frac("z²", 16)} = 1`, ans: 2, why: "Três quadrados igualados a 1 com 2 sinais negativos ⇒ Hiperboloide de duas folhas." },
            { eq: `${H.frac("x²", 4)} + ${H.frac("y²", 9)} − ${H.frac("z²", 16)} = 0`, ans: 3, why: "Três quadrados com 1 sinal negativo igualados a ZERO (= 0) ⇒ Cone quádrico." },
            { eq: `z = ${H.frac("x²", 4)} + ${H.frac("y²", 9)}`, ans: 4, why: "Variável linear z igualada à SOMA de dois quadrados ⇒ Paraboloide elíptico." },
            { eq: `z = ${H.frac("x²", 4)} − ${H.frac("y²", 9)}`, ans: 5, why: "Variável linear z igualada à DIFERENÇA de dois quadrados ⇒ Paraboloide hiperbólico (sela)." },
            { eq: `y² + z² = 36`, ans: 6, why: "Falta a variável x em ℝ³ ⇒ Superfície cilíndrica circular ao longo de Ox." }
          ];
          const opts = [
            "Elipsoide",
            "Hiperboloide de uma folha",
            "Hiperboloide de duas folhas",
            "Cone quádrico (elíptico)",
            "Paraboloide elíptico",
            "Paraboloide hiperbólico (sela)",
            "Superfície cilíndrica"
          ];
          const item = M.pick(pool);
          return {
            promptHtml: `Identifique a superfície representada em ℝ³ pela equação <b>${item.eq}</b>:`,
            answer: { type: "choice", options: opts, correct: item.ans },
            hints: ["Verifique: falta alguma variável? Tem variável de grau 1? Se todas estão ao quadrado, conte os sinais de menos e olhe se é = 1 ou = 0!"],
            steps: [item.why],
            finalHtml: opts[item.ans]
          };
        }
      }
    ],

    // ========================================================================
    // SIMULADO CRONOMETRADO (PROVA NOVA VALENDO 10,0 PONTOS)
    // ========================================================================
    simuladoNote:
      "8 questões inéditas cobrindo Planos (ângulos e interseções), Distâncias, Parábola, Elipse, Hipérbole e Superfícies Quádricas!",
    simulado: [
      { gen: "g_angle_line_plane", points: 1.2 },
      { gen: "g_line_plane_inter", points: 1.3 },
      { gen: "g_pt_plane", points: 1.2 },
      { gen: "g_parallel_planes", points: 1.3 },
      { gen: "g_parabola", points: 1.3 },
      { gen: "g_ellipse", points: 1.3 },
      { gen: "g_hyperbola", points: 1.4 },
      { gen: "g_quadrics", points: 1.0 }
    ],

    // ========================================================================
    // LABORATÓRIO VISUAL 3-EM-1: CÔNICAS 2D + PLANOS/DISTÂNCIAS + QUÁDRICAS 3D
    // ========================================================================
    lab: {
      render(stage, { M, H, STEPS, awardOnce }) {
        let tab = "conics"; // "conics" | "planes" | "quadrics"

        const renderShell = () => {
          stage.innerHTML = `
            <div class="row" style="margin-bottom:16px">
              <button class="btn ${tab === "conics" ? "primary" : ""}" id="tConics">🦋 Plotador Visual de Cônicas (Parábola, Elipse, Hipérbole)</button>
              <button class="btn ${tab === "planes" ? "primary" : ""}" id="tPlanes">📐 Calculadora de Planos, Interseções &amp; Distâncias</button>
              <button class="btn ${tab === "quadrics" ? "primary" : ""}" id="tQuad">🌐 Explorador 3D de Superfícies Quádricas</button>
            </div>
            <div id="labMount"></div>
          `;
          stage.querySelector("#tConics").onclick = () => { tab = "conics"; renderShell(); };
          stage.querySelector("#tPlanes").onclick = () => { tab = "planes"; renderShell(); };
          stage.querySelector("#tQuad").onclick = () => { tab = "quadrics"; renderShell(); };
          const m = stage.querySelector("#labMount");
          if (tab === "conics") renderConicsLab(m);
          else if (tab === "planes") renderPlanesLab(m);
          else renderQuadricsLab(m);
        };

        // --------------------------------------------------------------------
        // LAB 1: PLOTADOR INTERATIVO DE CÔNICAS EM CANVAS 2D
        // --------------------------------------------------------------------
        const renderConicsLab = (box) => {
          box.innerHTML = `
            <div class="lab-split">
              <div class="card" style="margin:0">
                <h3>🦋 Explorador Visual das 3 Cônicas</h3>
                <div class="row" style="margin-bottom:10px">
                  <select class="input" id="cType" style="min-width:160px">
                    <option value="ellipse">Elipse</option>
                    <option value="hyperbola">Hipérbole</option>
                    <option value="parabola">Parábola</option>
                  </select>
                  <select class="input" id="cAxis" style="min-width:170px">
                    <option value="h">Eixo Focal Horizontal (// Ox)</option>
                    <option value="v">Eixo Focal Vertical (// Oy)</option>
                  </select>
                </div>
                <div class="row" style="margin-bottom:10px">
                  <div><small class="muted">h (centro/vért x)</small><br><input type="number" class="input" id="cH" value="0" style="min-width:75px; width:82px" /></div>
                  <div><small class="muted">k (centro/vért y)</small><br><input type="number" class="input" id="cK" value="0" style="min-width:75px; width:82px" /></div>
                  <div id="wrapA"><small class="muted" id="lblA">a</small><br><input type="number" class="input" id="cA" value="5" step="0.5" style="min-width:75px; width:82px" /></div>
                  <div id="wrapB"><small class="muted">b</small><br><input type="number" class="input" id="cB" value="3" step="0.5" style="min-width:75px; width:82px" /></div>
                </div>
                <div id="conicSummary" class="steps"></div>
              </div>
              <div>
                <canvas class="plot3d" id="cvConic" width="600" height="440"></canvas>
              </div>
            </div>
          `;

          const cv = box.querySelector("#cvConic");
          const ctx = cv.getContext("2d");

          const update = () => {
            awardOnce("lab_conics_p3", 15, "Explorou o Laboratório de Cônicas");
            const type = box.querySelector("#cType").value;
            const axis = box.querySelector("#cAxis").value;
            const h = parseFloat(box.querySelector("#cH").value) || 0;
            const k = parseFloat(box.querySelector("#cK").value) || 0;
            let a = parseFloat(box.querySelector("#cA").value) || 2;
            let b = Math.max(0.5, Math.abs(parseFloat(box.querySelector("#cB").value) || 2));

            box.querySelector("#lblA").textContent = type === "parabola" ? "c (= p/2)" : "a";
            box.querySelector("#wrapB").style.display = type === "parabola" ? "none" : "";

            if (type !== "parabola") a = Math.max(0.5, Math.abs(a));
            if (type === "ellipse" && b > a) { const tmp = a; a = b; b = tmp; }
            if (type === "parabola" && a === 0) a = 1;

            // Escala automática centrada em (h, k)
            const span = Math.max(8, (type === "parabola" ? Math.abs(a) * 4 : Math.max(a, b) * 2.5));
            const scale = (Math.min(cv.width, cv.height) / 2) / span;
            const toScreen = (x, y) => [cv.width / 2 + (x - h) * scale, cv.height / 2 - (y - k) * scale];

            ctx.clearRect(0, 0, cv.width, cv.height);

            // Grade leve
            ctx.strokeStyle = "rgba(148,163,184,0.12)";
            ctx.lineWidth = 1;
            const minX = Math.floor(h - span - 2), maxX = Math.ceil(h + span + 2);
            const minY = Math.floor(k - span - 2), maxY = Math.ceil(k + span + 2);
            for (let gx = minX; gx <= maxX; gx++) {
              const [sx] = toScreen(gx, 0);
              ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, cv.height); ctx.stroke();
            }
            for (let gy = minY; gy <= maxY; gy++) {
              const [, sy] = toScreen(0, gy);
              ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(cv.width, sy); ctx.stroke();
            }

            // Eixos X e Y reais
            ctx.strokeStyle = "rgba(226,232,240,0.45)";
            ctx.lineWidth = 1.6;
            const [ox, oy] = toScreen(0, 0);
            ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(cv.width, oy); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(ox, 0); ctx.lineTo(ox, cv.height); ctx.stroke();

            const dotPt = (x, y, col, label) => {
              const [px, py] = toScreen(x, y);
              ctx.fillStyle = col;
              ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill();
              if (label) {
                ctx.fillStyle = "#f8fafc";
                ctx.font = "bold 12px Consolas, monospace";
                ctx.fillText(label, px + 7, py - 6);
              }
            };

            const summary = box.querySelector("#conicSummary");

            if (type === "ellipse") {
              const c = Math.sqrt(Math.max(0, a * a - b * b));
              const rx = axis === "h" ? a : b;
              const ry = axis === "h" ? b : a;
              ctx.strokeStyle = "#38bdf8";
              ctx.lineWidth = 2.6;
              ctx.beginPath();
              for (let t = 0; t <= Math.PI * 2 + 0.05; t += 0.04) {
                const [px, py] = toScreen(h + rx * Math.cos(t), k + ry * Math.sin(t));
                if (t === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
              }
              ctx.stroke();

              dotPt(h, k, "#94a3b8", `C(${h},${k})`);
              if (axis === "h") {
                dotPt(h - c, k, "#fbbf24", `F₁(${H.n(h - c)},${k})`);
                dotPt(h + c, k, "#fbbf24", `F₂(${H.n(h + c)},${k})`);
                dotPt(h - a, k, "#4ade80", "A₁"); dotPt(h + a, k, "#4ade80", "A₂");
              } else {
                dotPt(h, k - c, "#fbbf24", `F₁(${h},${H.n(k - c)})`);
                dotPt(h, k + c, "#fbbf24", `F₂(${h},${H.n(k + c)})`);
                dotPt(h, k - a, "#4ade80", "A₁"); dotPt(h, k + a, "#4ade80", "A₂");
              }

              summary.innerHTML = `
                <div class="step"><b>Equação reduzida:</b> ${H.frac(`(x − ${H.p(h)})²`, H.n(rx * rx))} + ${H.frac(`(y − ${H.p(k)})²`, H.n(ry * ry))} = 1</div>
                <div class="step"><b>Relação a² = b² + c²:</b> a = ${H.n(a)}, b = ${H.n(b)} ⇒ c = √(${H.n(a * a)} − ${H.n(b * b)}) = <b>${H.n(c)}</b></div>
                <div class="step"><b>Excentricidade:</b> e = c/a = <b>${H.n(c / a)}</b> (&lt; 1) &nbsp;|&nbsp; Eixo maior 2a = ${H.n(2 * a)}, menor 2b = ${H.n(2 * b)}</div>
              `;
            } else if (type === "hyperbola") {
              const c = Math.sqrt(a * a + b * b);
              // Assíntotas tracejadas
              const slope = axis === "h" ? b / a : a / b;
              ctx.save();
              ctx.strokeStyle = "rgba(244,63,94,0.55)";
              ctx.setLineDash([6, 5]);
              ctx.lineWidth = 1.5;
              [-1, 1].forEach(sgn => {
                const [x1, y1] = toScreen(h - span * 1.3, k + sgn * slope * (-span * 1.3));
                const [x2, y2] = toScreen(h + span * 1.3, k + sgn * slope * (span * 1.3));
                ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
              });
              ctx.restore();

              // Dois ramos da hipérbole usando sec/tan ou cosh/sinh
              ctx.strokeStyle = "#c084fc";
              ctx.lineWidth = 2.6;
              [-1, 1].forEach(branch => {
                ctx.beginPath();
                let first = true;
                for (let u = -2.2; u <= 2.2; u += 0.05) {
                  const ch = Math.cosh(u), sh = Math.sinh(u);
                  const x = axis === "h" ? h + branch * a * ch : h + b * sh;
                  const y = axis === "h" ? k + b * sh : k + branch * a * ch;
                  const [px, py] = toScreen(x, y);
                  if (first) { ctx.moveTo(px, py); first = false; } else ctx.lineTo(px, py);
                }
                ctx.stroke();
              });

              dotPt(h, k, "#94a3b8", `C(${h},${k})`);
              if (axis === "h") {
                dotPt(h - c, k, "#fbbf24", "F₁"); dotPt(h + c, k, "#fbbf24", "F₂");
                dotPt(h - a, k, "#4ade80", "A₁"); dotPt(h + a, k, "#4ade80", "A₂");
              } else {
                dotPt(h, k - c, "#fbbf24", "F₁"); dotPt(h, k + c, "#fbbf24", "F₂");
                dotPt(h, k - a, "#4ade80", "A₁"); dotPt(h, k + a, "#4ade80", "A₂");
              }

              summary.innerHTML = `
                <div class="step"><b>Equação reduzida:</b> ${axis === "h"
                  ? `${H.frac(`(x − ${H.p(h)})²`, H.n(a * a))} − ${H.frac(`(y − ${H.p(k)})²`, H.n(b * b))} = 1`
                  : `${H.frac(`(y − ${H.p(k)})²`, H.n(a * a))} − ${H.frac(`(x − ${H.p(h)})²`, H.n(b * b))} = 1`}</div>
                <div class="step"><b>Relação c² = a² + b²:</b> c = √(${H.n(a * a)} + ${H.n(b * b)}) = <b>${H.n(c)}</b> &nbsp;|&nbsp; e = c/a = <b>${H.n(c / a)}</b> (&gt; 1)</div>
                <div class="step"><b>Assíntotas (em vermelho tracejado):</b> y − ${H.p(k)} = ±${H.n(slope)}(x − ${H.p(h)})</div>
              `;
            } else {
              const c = a; // parâmetro focal c = p/2 (pode ser negativo!)
              // Diretriz
              ctx.save();
              ctx.strokeStyle = "#f43f5e";
              ctx.setLineDash([6, 4]);
              ctx.lineWidth = 1.8;
              if (axis === "v") {
                const [, dy] = toScreen(0, k - c);
                ctx.beginPath(); ctx.moveTo(0, dy); ctx.lineTo(cv.width, dy); ctx.stroke();
              } else {
                const [dx] = toScreen(h - c, 0);
                ctx.beginPath(); ctx.moveTo(dx, 0); ctx.lineTo(dx, cv.height); ctx.stroke();
              }
              ctx.restore();

              // Curva da parábola
              ctx.strokeStyle = "#4ade80";
              ctx.lineWidth = 2.6;
              ctx.beginPath();
              let first = true;
              for (let t = -span * 1.2; t <= span * 1.2; t += 0.1) {
                const x = axis === "v" ? h + t : h + (t * t) / (4 * c);
                const y = axis === "v" ? k + (t * t) / (4 * c) : k + t;
                const [px, py] = toScreen(x, y);
                if (first) { ctx.moveTo(px, py); first = false; } else ctx.lineTo(px, py);
              }
              ctx.stroke();

              dotPt(h, k, "#38bdf8", `V(${h},${k})`);
              if (axis === "v") dotPt(h, k + c, "#fbbf24", `F(${h},${H.n(k + c)})`);
              else dotPt(h + c, k, "#fbbf24", `F(${H.n(h + c)},${k})`);

              summary.innerHTML = `
                <div class="step"><b>Equação reduzida:</b> ${axis === "v"
                  ? `(x − ${H.p(h)})² = ${H.n(4 * c)}(y − ${H.p(k)})`
                  : `(y − ${H.p(k)})² = ${H.n(4 * c)}(x − ${H.p(h)})`} &nbsp;<i>(4c = 2p = ${H.n(4 * c)})</i></div>
                <div class="step"><b>Vértice:</b> V(${H.n(h)}, ${H.n(k)}) &nbsp;|&nbsp; <b>Foco:</b> F${axis === "v" ? `(${H.n(h)}, ${H.n(k + c)})` : `(${H.n(h + c)}, ${H.n(k)})`}</div>
                <div class="step"><b>Reta Diretriz (vermelho tracejado):</b> ${axis === "v" ? `y = ${H.n(k - c)}` : `x = ${H.n(h - c)}`}</div>
              `;
            }
          };

          ["cType", "cAxis", "cH", "cK", "cA", "cB"].forEach(id => {
            box.querySelector("#" + id).addEventListener("input", update);
            box.querySelector("#" + id).addEventListener("change", update);
          });
          update();
        };

        // --------------------------------------------------------------------
        // LAB 2: CALCULADORA COMPLETA DE PLANOS, ÂNGULOS, INTERSEÇÃO E DISTÂNCIAS
        // --------------------------------------------------------------------
        const renderPlanesLab = (box) => {
          box.innerHTML = `
            <div class="card">
              <h3>📐 Conferidor Completo — Planos, Retas, Ângulos e Distâncias</h3>
              <p class="muted" style="margin-top:0">Digite um ponto P₀, uma reta r (A + t·v⃗) e um plano π (a, b, c, d de ax+by+cz+d=0) para conferir todos os cálculos da sua lista!</p>
              <div class="row" style="margin-bottom:10px">
                <div><small class="muted">Ponto P₀(x₀,y₀,z₀)</small><br><input class="input" id="plP" value="2, -1, 3" style="min-width:140px" /></div>
                <div><small class="muted">Ponto A da reta r</small><br><input class="input" id="plA" value="1, -1, 3" style="min-width:140px" /></div>
                <div><small class="muted">Diretor v⃗ da reta r</small><br><input class="input" id="plV" value="2, 1, -1" style="min-width:140px" /></div>
                <div><small class="muted">Plano π: a, b, c, d</small><br><input class="input" id="plPi" value="2, -2, 1, 3" style="min-width:155px" /></div>
              </div>
              <button class="btn primary" id="btnPlRun">Calcular Distâncias, Ângulo e Interseção</button>
              <div id="plOut" class="steps" style="margin-top:14px"></div>
            </div>
          `;

          const calc = () => {
            const P = window.SQ.parseVector(box.querySelector("#plP").value);
            const A = window.SQ.parseVector(box.querySelector("#plA").value);
            const v = window.SQ.parseVector(box.querySelector("#plV").value);
            const pi = window.SQ.parseVector(box.querySelector("#plPi").value);
            const out = box.querySelector("#plOut");
            if (!P || !A || !v || !pi || P.length !== 3 || A.length !== 3 || v.length !== 3 || pi.length !== 4) {
              out.innerHTML = `<div class="feedback err">Preencha 3 coordenadas para P₀, A, v⃗ e 4 coeficientes (a, b, c, d) para o plano π!</div>`;
              return;
            }
            const n = [pi[0], pi[1], pi[2]], d = pi[3];
            const nNorm2 = M.norm2(n), vNorm2 = M.norm2(v);
            if (nNorm2 === 0 || vNorm2 === 0) {
              out.innerHTML = `<div class="feedback err">O vetor diretor v⃗ e o vetor normal (a,b,c) não podem ser nulos!</div>`;
              return;
            }

            // 1. d(P0, pi)
            const numP = Math.abs(M.dot(n, P) + d);
            // 2. d(P0, r)
            const AP = M.sub(P, A);
            const cr = M.cross(AP, v);
            // 3. Ângulo (r, pi)
            const vn = M.dot(v, n);
            const sinVal = Math.abs(vn) / (Math.sqrt(vNorm2) * Math.sqrt(nNorm2));
            const deg = (Math.asin(Math.min(1, sinVal)) * 180) / Math.PI;
            // 4. Interseção r ∩ pi e d(r, pi)
            let interHtml = "";
            if (Math.abs(vn) < 1e-9) {
              const numA = Math.abs(M.dot(n, A) + d);
              interHtml = numA === 0
                ? `v⃗ · n⃗ = 0 e A ∈ π ⇒ <b>Reta contida no plano π</b> (infinitos pontos, d(r, π) = 0).`
                : `v⃗ · n⃗ = 0 e A ∉ π ⇒ <b>Reta paralela ao plano</b> (sem interseção). Distância d(r, π) = d(A, π) = <b>${H.frac(H.n(numA), H.sqrt(nNorm2))} ≈ ${H.n(numA / Math.sqrt(nNorm2))}</b>.`;
            } else {
              const t = -(M.dot(n, A) + d) / vn;
              const I = M.add(A, M.scale(t, v));
              interHtml = `v⃗ · n⃗ = ${H.n(vn)} ≠ 0 ⇒ Reta corta o plano em t = ${H.n(t)} ⇒ <b>Ponto I = ${H.tuple(I)}</b> (logo d(r, π) = 0).`;
            }

            out.innerHTML = `
              <div class="step"><b>1. Distância Ponto-Plano d(P₀, π):</b> ${H.frac(`|${H.n(M.dot(n, P) + d)}|`, `√${nNorm2}`)} = <b>${H.frac(H.n(numP), H.sqrt(nNorm2))} ≈ ${H.n(numP / Math.sqrt(nNorm2))}</b></div>
              <div class="step"><b>2. Distância Ponto-Reta d(P₀, r):</b> AP = ${H.tuple(AP)}, AP × v⃗ = ${H.tuple(cr)} ⇒ ${H.frac(`√${M.norm2(cr)}`, `√${vNorm2}`)} ≈ <b>${H.n(Math.sqrt(M.norm2(cr) / vNorm2))}</b></div>
              <div class="step"><b>3. Ângulo entre Reta r e Plano π:</b> sen θ = ${H.frac(`|${H.n(vn)}|`, `√${vNorm2}·√${nNorm2}`)} ≈ ${H.n(sinVal)} ⇒ <b>θ ≈ ${H.n(deg)}°</b></div>
              <div class="step"><b>4. Interseção r ∩ π e Distância d(r, π):</b> ${interHtml}</div>
            `;
          };

          box.querySelector("#btnPlRun").onclick = () => {
            awardOnce("lab_planes_p3", 15, "Usou a Calculadora de Planos");
            calc();
          };
          calc();
        };

        // --------------------------------------------------------------------
        // LAB 3: VISUALIZADOR 3D WIREFRAME DAS SUPERFÍCIES QUÁDRICAS
        // --------------------------------------------------------------------
        const renderQuadricsLab = (box) => {
          const items = [
            { id: "ellipsoid", name: "Elipsoide", eq: "x²/9 + y²/4 + z²/4 = 1", rule: "3 quadrados positivos (= 1). Todos os cortes planos são elipses!" },
            { id: "hyp1", name: "Hiperboloide de 1 Folha", eq: "x²/2 + y²/2 − z²/4 = 1", rule: "3 quadrados, = 1 e APENAS 1 sinal negativo (−z²). Uma única peça contínua acinturada!" },
            { id: "hyp2", name: "Hiperboloide de 2 Folhas", eq: "−x²/2 − y²/2 + z²/2 = 1", rule: "3 quadrados, = 1 e 2 sinais negativos! Duas conchas separadas ao longo do eixo positivo (Oz)." },
            { id: "cone", name: "Cone Quádrico", eq: "x²/2 + y²/2 − z²/4 = 0", rule: "3 quadrados, 1 sinal negativo e igualado a ZERO (= 0)! Passa pela origem (0,0,0)." },
            { id: "par_el", name: "Paraboloide Elíptico", eq: "z = (x² + y²)/2 − 2", rule: "1 variável linear (z) = SOMA de dois quadrados. Formato de antena parabólica / tigela!" },
            { id: "saddle", name: "Paraboloide Hiperbólico (Sela)", eq: "z = (y² − x²)/3", rule: "1 variável linear (z) = DIFERENÇA de dois quadrados. Formato clássico de sela de cavalo!" },
            { id: "cyl", name: "Cilindro Circular em ℝ³", eq: "x² + y² = 4 (z livre)", rule: "FALTA a variável z na equação! A curva do plano xy se repete ao longo de todo o eixo Oz." }
          ];
          let sel = "hyp1", yaw = 0.65, pitch = 0.42;

          box.innerHTML = `
            <div class="lab-split">
              <div class="card" style="margin:0">
                <h3>🌐 Superfícies Quádricas em 3D</h3>
                <p class="muted" style="font-size:.86rem">Escolha uma superfície abaixo e arraste a malha 3D ao lado para girar e enxergar o formato geométrico!</p>
                <div style="display:grid; gap:7px; margin-bottom:12px" id="qBtns">
                  ${items.map(it => `<button class="btn small ${it.id === sel ? "primary" : ""}" style="text-align:left" data-q="${it.id}"><b>${it.name}</b> — <code>${it.eq}</code></button>`).join("")}
                </div>
                <div id="qInfo" class="callout" style="margin:0"></div>
              </div>
              <div>
                <canvas class="plot3d" id="cvQuad" width="600" height="440"></canvas>
              </div>
            </div>
          `;

          const cv = box.querySelector("#cvQuad");
          const ctx = cv.getContext("2d");

          const proj = (x, y, z) => {
            const cy = Math.cos(yaw), sy = Math.sin(yaw);
            const cp = Math.cos(pitch), sp = Math.sin(pitch);
            const rx = x * cy - y * sy;
            const ry = x * sy + y * cy;
            const sx = rx;
            const sy2 = z * cp - ry * sp;
            const sc = 46;
            return [cv.width / 2 + sx * sc, cv.height / 2 - sy2 * sc];
          };

          const drawPoly = (pts, col) => {
            ctx.strokeStyle = col;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            pts.forEach((p, idx) => {
              const [sx, sy] = proj(...p);
              if (idx === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
            });
            ctx.stroke();
          };

          const draw = () => {
            ctx.clearRect(0, 0, cv.width, cv.height);
            // Eixos
            drawPoly([[-4, 0, 0], [4, 0, 0]], "rgba(248,113,113,0.45)");
            drawPoly([[0, -4, 0], [0, 4, 0]], "rgba(74,222,128,0.45)");
            drawPoly([[0, 0, -3.5], [0, 0, 3.5]], "rgba(96,165,250,0.45)");

            const U = 24, V = 14;
            const curves = [];

            if (sel === "ellipsoid") {
              for (let i = 0; i <= V; i++) {
                const ph = -Math.PI / 2 + (Math.PI * i) / V;
                const row = [];
                for (let j = 0; j <= U; j++) {
                  const th = (2 * Math.PI * j) / U;
                  row.push([2.8 * Math.cos(ph) * Math.cos(th), 1.9 * Math.cos(ph) * Math.sin(th), 1.8 * Math.sin(ph)]);
                }
                curves.push(row);
              }
            } else if (sel === "hyp1") {
              for (let i = 0; i <= V; i++) {
                const u = -1.35 + (2.7 * i) / V;
                const r = 1.2 * Math.cosh(u), z = 1.6 * Math.sinh(u);
                const row = [];
                for (let j = 0; j <= U; j++) {
                  const th = (2 * Math.PI * j) / U;
                  row.push([r * Math.cos(th), r * Math.sin(th), z]);
                }
                curves.push(row);
              }
            } else if (sel === "hyp2") {
              [-1, 1].forEach(sgn => {
                for (let i = 0; i <= 8; i++) {
                  const u = (1.25 * i) / 8;
                  const r = 1.2 * Math.sinh(u), z = sgn * (1.0 + 1.3 * Math.cosh(u) - 1.0);
                  const row = [];
                  for (let j = 0; j <= U; j++) {
                    const th = (2 * Math.PI * j) / U;
                    row.push([r * Math.cos(th), r * Math.sin(th), z]);
                  }
                  curves.push(row);
                }
              });
            } else if (sel === "cone") {
              for (let i = 0; i <= V; i++) {
                const z = -2.6 + (5.2 * i) / V;
                const r = Math.abs(z) * 0.85;
                const row = [];
                for (let j = 0; j <= U; j++) {
                  const th = (2 * Math.PI * j) / U;
                  row.push([r * Math.cos(th), r * Math.sin(th), z]);
                }
                curves.push(row);
              }
            } else if (sel === "par_el") {
              for (let i = 1; i <= 12; i++) {
                const r = (2.4 * i) / 12;
                const z = -2 + 0.75 * r * r;
                const row = [];
                for (let j = 0; j <= U; j++) {
                  const th = (2 * Math.PI * j) / U;
                  row.push([r * Math.cos(th), r * Math.sin(th), z]);
                }
                curves.push(row);
              }
            } else if (sel === "saddle") {
              for (let i = -6; i <= 6; i++) {
                const x = i * 0.4;
                const row1 = [], row2 = [];
                for (let j = -6; j <= 6; j++) {
                  const y = j * 0.4;
                  row1.push([x, y, (y * y - x * x) * 0.35]);
                  row2.push([y, x, (x * x - y * y) * 0.35]);
                }
                curves.push(row1, row2);
              }
            } else {
              for (let i = 0; i <= 10; i++) {
                const z = -2.5 + (5.0 * i) / 10;
                const row = [];
                for (let j = 0; j <= U; j++) {
                  const th = (2 * Math.PI * j) / U;
                  row.push([1.8 * Math.cos(th), 1.8 * Math.sin(th), z]);
                }
                curves.push(row);
              }
            }

            curves.forEach(c => drawPoly(c, "rgba(56, 189, 248, 0.78)"));
            const info = items.find(x => x.id === sel);
            box.querySelector("#qInfo").innerHTML = `<b>🔍 Como reconhecer na prova:</b> ${info.rule}`;
          };

          box.querySelectorAll("[data-q]").forEach(b => b.onclick = () => {
            sel = b.dataset.q;
            awardOnce("lab_quad_p3", 15, "Explorou as Superfícies Quádricas 3D");
            box.querySelectorAll("[data-q]").forEach(x => x.classList.toggle("primary", x.dataset.q === sel));
            draw();
          });

          let drag = false, lx = 0, ly = 0;
          cv.addEventListener("mousedown", e => { drag = true; lx = e.clientX; ly = e.clientY; });
          window.addEventListener("mousemove", e => {
            if (!drag) return;
            yaw += (e.clientX - lx) * 0.01;
            pitch = Math.max(-1.3, Math.min(1.3, pitch + (e.clientY - ly) * 0.01));
            lx = e.clientX; ly = e.clientY;
            draw();
          });
          window.addEventListener("mouseup", () => { drag = false; });
          cv.addEventListener("touchstart", e => { drag = true; lx = e.touches[0].clientX; ly = e.touches[0].clientY; }, { passive: true });
          cv.addEventListener("touchmove", e => {
            if (!drag) return;
            yaw += (e.touches[0].clientX - lx) * 0.01;
            pitch = Math.max(-1.3, Math.min(1.3, pitch + (e.touches[0].clientY - ly) * 0.01));
            lx = e.touches[0].clientX; ly = e.touches[0].clientY;
            draw();
          }, { passive: true });
          cv.addEventListener("touchend", () => { drag = false; });

          draw();
        };

        renderShell();
      }
    }
  });
})();
