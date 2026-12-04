window.WORLDS_DATA = [
  // =========================================================================
  // MUNDO 1 — BASE, VARIÁVEIS E OPERADORES
  // =========================================================================
  {
    id: "w1",
    number: 1,
    icon: "🧮",
    title: "Base, Variáveis & Operadores",
    subtitle: "Entrada/saída com printf e scanf, aritmética, resto %, incremento ++ e conversão (cast)",
    topics: ["stdio.h", "printf / scanf", "+ - * / %", "++ / --", "(float) cast", "&& || !"],
    simId: "sim-operators",
    analogy:
      "Pense na memória do computador como um armário cheio de <strong>caixinhas etiquetadas</strong>. Quando você escreve <code>int idade = 20;</code>, você cria uma caixinha chamada <code>idade</code> que só aceita números inteiros e guarda <code>20</code> lá dentro. Em C, o sinal <code>=</code> não é igualdade matemática: é uma <strong>seta para a esquerda</strong> que guarda o resultado da direita dentro da variável da esquerda!",
    anatomy: {
      title: "Anatomia Interativa: Entrada, Cálculo com Cast e Saída",
      tokens: [
        { code: "#include <stdio.h>", label: "Biblioteca Padrão de E/S", desc: "Importa as funções printf() (escrever na tela) e scanf() (ler do teclado). Sem ela, o programa não sabe conversar com o usuário." },
        { code: "int a, b;", label: "Declaração de Inteiros", desc: "Reserva duas caixinhas na memória chamadas 'a' e 'b' para guardar números inteiros (sem casas decimais)." },
        { code: "scanf(\"%d\", &a);", label: "Leitura com Endereço (&)", desc: "%d avisa que virá um inteiro; o '&' (e comercial) entrega o ENDEREÇO da caixinha 'a' para o scanf depositar o valor digitado." },
        { code: "float m = (float)a / b;", label: "Cast Explícito (float)", desc: "Se 'a' e 'b' são int, 15 / 4 daria 3 (corta os decimais!). O (float) converte 'a' temporariamente para real antes de dividir, gerando 3.75." },
        { code: "printf(\"%.2f\\n\", m);", label: "Saída Formatada", desc: "%.2f exibe um número float com exatamente 2 casas decimais, e \\n pula para a linha de baixo." }
      ]
    },
    concepts: [
      {
        icon: "📥",
        title: "1. Entrada e Saída: printf() e scanf()",
        text: "Todo programa segue o fluxo <strong>Entrada → Processamento → Saída</strong>. Usamos <code>printf</code> para mostrar mensagens/resultados e <code>scanf</code> para ler o teclado.",
        code: `#include <stdio.h>

int main() {
    int n;
    printf("Digite um numero inteiro: ");
    scanf("%d", &n); // NUNCA esqueça o &!
    printf("Quadrado = %d\\n", n * n);
    return 0;
}`
      },
      {
        icon: "➗",
        title: "2. Operadores Aritméticos (+, -, *, /, %)",
        text: "Além das 4 operações, o operador <strong>módulo <code>%</code></strong> devolve o <strong>resto da divisão inteira</strong> (só aceita operandos <code>int</code>). É perfeito para descobrir se um número é par (<code>n % 2 == 0</code>) ou separar horas/minutos/segundos!",
        code: `int resto = 17 % 5;   // 17 dividido por 5 dá 3 e SOBRA 2 -> resto = 2
int ehPar = (n % 2);  // Se der 0 é PAR; se der 1 é ÍMPAR
int horas = seg / 3600;
int restoSeg = seg % 3600;`
      },
      {
        icon: "⚡",
        title: "3. Incremento (++/--) e Atribuição Composta (+=)",
        text: "<code>n++</code> soma 1 em <code>n</code>. Sozinho na linha, <code>++n</code> e <code>n++</code> fazem o mesmo. Mas dentro de uma expressão: <strong>Pré-fixado (<code>++a</code>)</strong> incrementa ANTES de usar; <strong>Pós-fixado (<code>a++</code>)</strong> usa o valor antigo e incrementa DEPOIS!",
        code: `int a = 2, b;
b = a++; // Pós-fixado: b recebe 2, depois 'a' vira 3!

int x = 2, y;
y = ++x; // Pré-fixado: 'x' vira 3 primeiro, depois y recebe 3!

soma += 10; // Atribuição composta: equivale a soma = soma + 10;`
      },
      {
        icon: "⚖️",
        title: "4. Relacionais (==, !=, >) e Lógicos (&&, ||, !)",
        text: "Em C, toda comparação vale <strong><code>1</code> quando Verdadeira</strong> e <strong><code>0</code> quando Falsa</strong>. Combinamos testes com <code>&amp;&amp;</code> (E: ambos verdadeiros), <code>||</code> (OU: pelo menos um verdadeiro) e <code>!</code> (NÃO: inverte).",
        code: `int verdade = (15 < 20);  // Guarda 1
int falso   = (15 == 20); // Guarda 0

// Hierarquia: ! vem antes de &&, que vem antes de ||
// Para trocar valores entre A e B, usamos variável auxiliar:
aux = a;
a = b;
b = aux;`
      }
    ],
    pitfalls: [
      "Esquecer o <code>&amp;</code> no <code>scanf(\"%d\", &amp;num);</code> faz o programa travar ao digitar!",
      "Dividir dois inteiros (<code>int a = 15, b = 4; a / b</code>) resulta em <code>3</code> e perde o <code>.75</code> mesmo salvando num <code>float</code>! Use <code>(float)a / b</code>.",
      "Escrever <code>200 = num;</code> ou <code>(a * b)++;</code> dá erro de compilação: só variáveis recebem atribuição ou incremento.",
      "Confundir <code>=</code> (atribuição) com <code>==</code> (comparação de igualdade)."
    ],
    challenges: [
      {
        id: "w1-c1",
        type: "fill",
        title: "Missão 1.1 — Resto da Divisão e Leitura",
        xp: 25,
        prompt: "Complete o programa da Lista I para ler um número inteiro e imprimir o resto da divisão dele por 2:",
        codeTemplate: `#include <stdio.h>
int main() {
    int n, resto;
    scanf("%d", {{0}}n);
    resto = n {{1}} 2;
    printf("Resto: %d\\n", resto);
    return 0;
}`,
        blanks: [
          { answer: ["&"], placeholder: "?" },
          { answer: ["%"], placeholder: "op" }
        ],
        hint: "No scanf precisamos do operador de endereço antes da variável, e o resto da divisão inteira usa o símbolo de porcentagem.",
        explanation: "Perfeito! `&n` passa o endereço de `n` para o `scanf`, e `n % 2` calcula o resto da divisão inteira por 2."
      },
      {
        id: "w1-c2",
        type: "fill",
        title: "Missão 1.2 — Troca de Valores (Swap A ↔ B)",
        xp: 30,
        prompt: "Na questão 5 da Lista I, precisamos trocar os valores de A e B sem perder nenhum dos dois usando a variável `aux`:",
        codeTemplate: `int a = 10, b = 99, aux;
aux = {{0}};
a = {{1}};
b = {{2}};`,
        blanks: [
          { answer: ["a"], placeholder: "var" },
          { answer: ["b"], placeholder: "var" },
          { answer: ["aux"], placeholder: "var" }
        ],
        hint: "Pense em dois copos cheios: salve o conteúdo de `a` no copo vazio `aux`, passe `b` para `a`, e por fim passe `aux` para `b`.",
        explanation: "Clássico! Sem `aux`, fazer `a = b` apagaria o valor original de `a` para sempre."
      },
      {
        id: "w1-c3",
        type: "quiz",
        title: "Desafio de Prova 1.3 — Divisão Inteira vs Cast",
        xp: 25,
        prompt: "Qual será exatamente a saída impressa pelo código dos slides de Operadores abaixo?",
        code: `int a = 15, b = 4;
int r1 = a / b;
float r2 = (float)a / b;
printf("%d e %.2f", r1, r2);`,
        options: [
          "3.75 e 3.75",
          "3 e 3.00",
          "3 e 3.75",
          "4 e 3.75"
        ],
        correctIndex: 2,
        explanation: "Em `a / b`, ambos são `int`, então a parte decimal é truncada (`3`). Já em `(float)a / b`, o cast converte `a` para `15.0` antes da divisão, resultando em `3.75`!"
      },
      {
        id: "w1-c4",
        type: "quiz",
        title: "Desafio de Prova 1.4 — Pós-fixado vs Pré-fixado",
        xp: 30,
        prompt: "Analise o trecho exato da apostila de Operadores. Quais valores serão exibidos no printf?",
        code: `int a = 2, b;
b = a++;
printf("a=%d b=%d", a, b);`,
        options: [
          "a=3 b=2",
          "a=3 b=3",
          "a=2 b=2",
          "a=2 b=3"
        ],
        correctIndex: 0,
        explanation: "Como `a++` é pós-fixado, primeiro o valor atual de `a` (`2`) é entregue para `b`, e logo em seguida `a` é incrementado para `3`. Saída: `a=3 b=2`!"
      }
    ]
  },

  // =========================================================================
  // MUNDO 2 — ESTRUTURAS CONDICIONAIS (IF, IF/ELSE, SWITCH)
  // =========================================================================
  {
    id: "w2",
    number: 2,
    icon: "🔀",
    title: "Decisão: if, else & switch",
    subtitle: "Desvios condicionais simples, compostos, encadeados, intervalos e menus com switch-case",
    topics: ["if", "if / else", "else if", "&& / ||", "switch / case", "break"],
    simId: "sim-conditionals",
    analogy:
      "Até agora seu código era uma linha reta. As <strong>estruturas condicionais</strong> funcionam como uma <strong>bifurcação na estrada com um guarda de trânsito</strong>: se o teste dentro dos parênteses der verdadeiro (diferente de zero), você entra no bloco <code>{ ... }</code>; caso contrário, pula para o <code>else</code>!",
    anatomy: {
      title: "Anatomia Interativa: Decisão Encadeada e Intervalo Lógico",
      tokens: [
        { code: "if", label: "Palavra-chave SE", desc: "Inicia o teste condicional. Nunca coloque ponto e vírgula logo depois do parêntese do if!" },
        { code: "(num >= 5 && num <= 20)", label: "Condição Lógica Composta", desc: "Em C não existe '5 <= num <= 20'. Testamos as duas pontas separadas unidas pelo E lógico (&&)." },
        { code: "{ printf(\"Dentro!\"); }", label: "Bloco Verdadeiro", desc: "As chaves delimitam tudo que roda quando a condição é verdadeira. Se houver mais de 1 linha, as chaves são obrigatórias!" },
        { code: "else if (num < 0)", label: "SENÃO SE (Novo Teste)", desc: "Só é testado se o 'if' anterior deu FALSO. Permite classificar várias faixas (ex.: Baixa, Normal, Alta)." },
        { code: "else { printf(\"Fora!\"); }", label: "SENÃO (Caso Padrão)", desc: "Executa automaticamente quando TODAS as condições anteriores falharam. O 'else' puro nunca recebe parênteses com condição!" }
      ]
    },
    concepts: [
      {
        icon: "🚦",
        title: "1. Condicional Simples (if) e Composta (if / else)",
        text: "Usamos <code>if</code> sozinho quando queremos agir só em um caso (ex.: transformar negativo em positivo multiplicando por <code>-1</code>), e <code>if / else</code> quando há dois caminhos mutuamente exclusivos.",
        code: `// Lista II - Q1: Módulo de um número
if (num < 0) {
    num = num * -1;
}
printf("Modulo = %d\\n", num);`
      },
      {
        icon: "🪜",
        title: "2. Condicionais Encadeadas (else if)",
        text: "Nas provas (Classificação de Temperatura, Pressão ou Produção), você sempre encontra 3 ou mais faixas. O <code>else if</code> testa uma faixa por vez, de cima para baixo.",
        code: `// Avaliação I - Classificação de Temperatura
if (temp < 0) {
    printf("Temperatura critica baixa\\n");
} else if (temp <= 60) {
    printf("Temperatura normal\\n");
} else {
    printf("Temperatura critica alta\\n");
}`
      },
      {
        icon: "🎯",
        title: "3. Intervalos com && e Ano Bissexto",
        text: "Para testar se um valor está <strong>dentro de uma faixa</strong> (ex.: RPM entre 1000 e 3000), use <code>&amp;&amp;</code>. Para testar se está <strong>fora</strong>, use <code>||</code>.",
        code: `// Dentro da faixa segura [1000, 3000]:
if (rpm >= 1000 && rpm <= 3000) {
    printf("Faixa segura\\n");
}

// Lista II - Q6: Ano bissexto
if ((ano % 4 == 0 && ano % 100 != 0) || (ano % 400 == 0)) {
    printf("Ano bissexto!\\n");
}`
      },
      {
        icon: "🎛️",
        title: "4. Escolha Múltipla: switch / case / default",
        text: "Quando testamos igualdades exatas de um <code>int</code> ou <code>char</code> (menus, dias da semana 1 a 7), o <code>switch</code> deixa o código muito mais limpo que vários <code>if</code>s.",
        code: `switch (dia) {
    case 1: printf("Domingo\\n"); break;
    case 2: printf("Segunda\\n"); break;
    case 3: printf("Terca\\n");   break;
    // ... até 7
    default: printf("Valor invalido!\\n");
}`
      }
    ],
    pitfalls: [
      "Colocar ponto e vírgula após o <code>if</code>: <code>if (x > 0); { ... }</code> encerra o <code>if</code> vazio e executa o bloco sempre!",
      "Escrever <code>if (5 <= n <= 20)</code>: em C isso calcula <code>(5 <= n)</code> virando <code>0</code> ou <code>1</code>, e <code>0 <= 20</code> dá sempre verdadeiro! Sempre escreva <code>if (n >= 5 &amp;&amp; n <= 20)</code>.",
      "Esquecer o <code>break;</code> ao final de cada <code>case</code> no <code>switch</code>: o programa 'atropela' e executa todos os cases de baixo!",
      "Usar <code>float</code> ou faixas (<code>></code>, <code><</code>) no <code>switch</code>: o <code>switch</code> só aceita constantes inteiras ou caracteres (<code>'a'</code>, <code>1</code>)."
    ],
    challenges: [
      {
        id: "w2-c1",
        type: "fill",
        title: "Missão 2.1 — Verificar Intervalo [5, 20]",
        xp: 25,
        prompt: "Complete a questão 5 da Lista II para verificar se `n` está entre 5 e 20 (inclusive):",
        codeTemplate: `if (n {{0}} 5 {{1}} n <= 20) {
    printf("Esta no intervalo!\\n");
} else {
    printf("Fora do intervalo!\\n");
}`,
        blanks: [
          { answer: [">="], placeholder: "op" },
          { answer: ["&&"], placeholder: "lóg" }
        ],
        hint: "Precisamos que n seja maior ou igual a 5 E também menor ou igual a 20.",
        explanation: "Exato! `n >= 5 && n <= 20` garante que as duas condições sejam satisfeitas ao mesmo tempo."
      },
      {
        id: "w2-c2",
        type: "fill",
        title: "Missão 2.2 — Menu com switch / case",
        xp: 30,
        prompt: "Complete a estrutura `switch` para que cada opção pare no seu bloco e trate valores inválidos no final:",
        codeTemplate: `{{0}} (opcao) {
    case 1:
        printf("Novo Jogo\\n");
        {{1}};
    {{2}}:
        printf("Opcao invalida!\\n");
}`,
        blanks: [
          { answer: ["switch"], placeholder: "cmd" },
          { answer: ["break"], placeholder: "cmd" },
          { answer: ["default"], placeholder: "cmd" }
        ],
        hint: "A estrutura começa com `switch`, interrompe cada caso com `break` e usa `default` para opções não listadas.",
        explanation: "Mandou bem! `switch`, `break` e `default` formam o trio essencial de qualquer menu em C."
      },
      {
        id: "w2-c3",
        type: "quiz",
        title: "Desafio de Prova 2.3 — Pegadinha Clássica do IF",
        xp: 30,
        prompt: "Observe o código abaixo com muita atenção. O que será impresso na tela?",
        code: `int x = 0;
if (x = 5) {
    printf("Entrou no IF");
} else {
    printf("Entrou no ELSE");
}`,
        options: [
          "Entrou no ELSE, porque x vale 0",
          "Entrou no IF, porque (x = 5) atribui 5 a x, e 5 é considerado Verdadeiro",
          "Erro de compilação obrigatório",
          "Não imprime nada"
        ],
        correctIndex: 1,
        explanation: "Pegadinha clássica! `x = 5` tem apenas UM igual: ele ATRIBUI 5 em `x` e a expressão vale `5`. Em C, qualquer número diferente de zero é Verdadeiro! Para comparar, deve-se usar `x == 5`."
      }
    ]
  },

  // =========================================================================
  // MUNDO 3 — ESTRUTURAS DE REPETIÇÃO (WHILE, DO-WHILE, FOR)
  // =========================================================================
  {
    id: "w3",
    number: 3,
    icon: "🔁",
    title: "Repetição: while, do-while & for",
    subtitle: "Laços iterativos, contadores, acumuladores, validação com do-while e parada com break",
    topics: ["while", "do...while;", "for(i=0;...;i++)", "contadores", "acumuladores", "break"],
    simId: "sim-loops",
    analogy:
      "Nos slides da disciplina aprendemos a diferença entre <strong>Interativo</strong> (conversa com o usuário) e <strong>Iterativo</strong> (repete uma ação várias vezes). Um laço de repetição é como uma <strong>pista de atletismo</strong>: a variável contador <code>i</code> marca em qual volta estamos, a condição decide se damos mais uma volta, e o acumulador soma os tempos de cada volta!",
    anatomy: {
      title: "Anatomia Interativa: Os 3 Parâmetros do Laço FOR",
      tokens: [
        { code: "for (", label: "Início do Laço PARA", desc: "Ideal quando sabemos exatamente quantas repetições faremos (ex.: ler 10 números ou percorrer um vetor)." },
        { code: "i = 0;", label: "1º Valor Inicial", desc: "Executado UMA ÚNICA VEZ antes de começar o laço. Normalmente iniciamos o contador i em 0." },
        { code: "i < 10;", label: "2º Critério de Parada (Teste)", desc: "Testado ANTES de cada volta. Enquanto resultar Verdadeiro (1), o corpo do for executa. Quando der Falso (0), sai do laço." },
        { code: "i++", label: "3º Passo / Incremento", desc: "Executado automaticamente AO FINAL de cada volta (soma 1 em i). De i=0 até i=9 temos exatamente 10 voltas!" },
        { code: ") { soma += num; }", label: "Acumulador no Corpo", desc: "A cada repetição, acumula o novo valor dentro de 'soma' (que precisou ser inicializada com 0 antes do for!)." }
      ]
    },
    concepts: [
      {
        icon: "🔢",
        title: "1. Contadores vs Acumuladores",
        text: "Dois papéis fundamentais em quase todas as questões de prova: o <strong>Contador</strong> soma uma constante (<code>cont++</code>: quantas leituras deram sobrecarga?), já o <strong>Acumulador</strong> soma valores variáveis (<code>soma += leitura</code>: total para tirar a média!). Sempre inicie ambos com <code>0</code>!",
        code: `int contPares = 0; // Contador
int soma = 0;      // Acumulador
// Dentro do laço:
soma = soma + valor;
if (valor % 2 == 0) {
    contPares++;
}`
      },
      {
        icon: "🔄",
        title: "2. while (Teste no Início)",
        text: "Testa a condição <strong>antes</strong> de entrar. Se já começar falsa, não roda nenhuma vez! Perfeito para leituras com valor sentinela (ex.: <em>\"leia valores até digitar 0 ou negativo\"</em>).",
        code: `int conta = 0;       // 1. Inicialização antes
while (conta < 5) {  // 2. Teste no início
    printf("Conta = %d\\n", conta);
    conta++;         // 3. Incremento dentro!
}`
      },
      {
        icon: "🔂",
        title: "3. do...while (Teste no Final)",
        text: "Executa o bloco primeiro e só testa no final. Por isso, <strong>garante pelo menos 1 execução</strong>! É a estrutura oficial para menus (como no 8-Puzzle) e validação de entrada. Atenção ao <strong>ponto e vírgula <code>;</code></strong> obrigatório no fim!",
        code: `int op;
do {
    printf("1-Jogar | 2-Sair: ");
    scanf("%d", &op);
} while (op != 2); // <-- Ponto e vírgula aqui!`
      },
      {
        icon: "🛑",
        title: "4. for(1º; 2º; 3º) e Comando break",
        text: "O <code>for</code> reúne inicialização, teste e incremento numa única linha compacta. E o comando <code>break;</code> ejeta imediatamente do laço atual (muito usado com <code>while(1)</code>).",
        code: `// Tabuada (Lista III - Q4)
for (i = 1; i <= 10; i++) {
    printf("%d x %d = %d\\n", n, i, n * i);
}`
      }
    ],
    pitfalls: [
      "Esquecer <code>soma = 0;</code> antes de acumular: a variável nasce com 'lixo de memória' (ex.: <code>32764</code>) e estraga toda a conta!",
      "Esquecer o <code>conta++</code> dentro do <code>while</code>: cria um <strong>laço infinito</strong> que trava o programa!",
      "Esquecer o ponto e vírgula no final do <code>do { ... } while (condicao);</code>.",
      "Inicializar <code>maior = 0</code> quando o usuário pode digitar apenas números negativos (ex.: temperaturas <code>-10</code>, <code>-5</code>). Use o 1º valor lido (<code>if (i == 0 || val > maior)</code>)!"
    ],
    challenges: [
      {
        id: "w3-c1",
        type: "fill",
        title: "Missão 3.1 — Soma Acumulada com FOR",
        xp: 30,
        prompt: "Complete o exemplo dos slides de FOR para acumular a soma dos números de 0 até 5:",
        codeTemplate: `int i;
int acumulador = {{0}};
for (i = 0; i {{1}} 5; {{2}}) {
    acumulador = acumulador + i;
}`,
        blanks: [
          { answer: ["0"], placeholder: "val" },
          { answer: ["<="], placeholder: "op" },
          { answer: ["i++", "++i", "i=i+1", "i+=1"], placeholder: "inc" }
        ],
        hint: "O acumulador deve partir do zero, o teste deve incluir o 5 (`<=`), e `i` aumenta de 1 em 1.",
        explanation: "Excelente! `acumulador` soma `0 + 1 + 2 + 3 + 4 + 5 = 15`."
      },
      {
        id: "w3-c2",
        type: "fill",
        title: "Missão 3.2 — Estrutura do...while sem Erro de Sintaxe",
        xp: 25,
        prompt: "Complete o laço que pede um limite positivo N ao menos uma vez, repetindo enquanto N for menor ou igual a zero:",
        codeTemplate: `int n;
{{0}} {
    printf("Digite N positivo: ");
    scanf("%d", &n);
} {{1}} (n <= 0){{2}}`,
        blanks: [
          { answer: ["do"], placeholder: "cmd" },
          { answer: ["while"], placeholder: "cmd" },
          { answer: [";"], placeholder: "?" }
        ],
        hint: "Começa com `do`, fecha com `while` e termina com um símbolo que todo mundo esquece nos slides!",
        explanation: "Boa! O ponto e vírgula no final do `do { ... } while(...);` é cobrado direto em provas!"
      },
      {
        id: "w3-c3",
        type: "quiz",
        title: "Desafio de Prova 3.3 — while vs do-while",
        xp: 30,
        prompt: "Considere `int x = 10;`. Quantas vezes o `printf` executa em cada bloco abaixo?",
        code: `// Bloco A:
while (x < 5) {
    printf("A ");
    x++;
}

// Bloco B:
do {
    printf("B ");
    x++;
} while (x < 5);`,
        options: [
          "Bloco A: 0 vezes | Bloco B: 0 vezes",
          "Bloco A: 0 vezes | Bloco B: 1 vez",
          "Bloco A: 1 vez | Bloco B: 1 vez",
          "Bloco A: 5 vezes | Bloco B: 5 vezes"
        ],
        correctIndex: 1,
        explanation: "Como `x` vale 10, `x < 5` já nasce Falso! O `while` testa no início e executa 0 vezes. O `do...while` só testa no final, então imprime `B ` 1 vez antes de parar!"
      }
    ]
  },

  // =========================================================================
  // MUNDO 4 — FUNÇÕES E MODULARIZAÇÃO
  // =========================================================================
  {
    id: "w4",
    number: 4,
    icon: "🧩",
    title: "Funções & Modularização",
    subtitle: "Escopo local vs global, passagem de parâmetros, tipos de retorno e procedimentos void",
    topics: ["main()", "return", "void", "parâmetros", "var locais", "var globais"],
    simId: "sim-functions",
    analogy:
      "Imagine uma cozinha de restaurante: a função <code>main()</code> é o <strong>chef principal</strong> que comanda os pedidos. Em vez de fazer tudo sozinho, ele chama <strong>auxiliares especialistas</strong> (ex.: <code>calcMedia()</code>, <code>maiorTemp()</code>), entrega os ingredientes (<strong>parâmetros</strong>) e recebe o prato pronto de volta pelo <strong><code>return</code></strong>!",
    anatomy: {
      title: "Anatomia Interativa: Declaração e Chamada de Função",
      tokens: [
        { code: "float", label: "Tipo de Retorno", desc: "Indica qual tipo de dado a função vai devolver ao terminar (int, float, char). Se não devolver nada, usamos void." },
        { code: "calcMedia", label: "Nome da Função", desc: "Identificador usado na main() para chamar esta sub-rotina." },
        { code: "(float n1, float n2)", label: "Lista de Parâmetros", desc: "Variáveis locais que recebem cópias dos valores enviados pela main() na hora da chamada." },
        { code: "{ float m = (n1 + n2) / 2; }", label: "Corpo e Variável Local", desc: "'m' só existe aqui dentro! Quando a função acaba, 'm' desaparece da memória." },
        { code: "return m;", label: "Comando de Retorno", desc: "Encerra a função e envia o valor de 'm' de volta para quem a chamou (ex.: media = calcMedia(nota1, nota2);)." }
      ]
    },
    concepts: [
      {
        icon: "🏠",
        title: "1. Variáveis Locais vs Globais",
        text: "<strong>Variáveis Globais</strong> (declaradas fora de qualquer função) são visíveis no arquivo inteiro. Já <strong>Variáveis Locais</strong> (declaradas dentro de uma função) só existem dentro dela. <em>Atenção: nas Avaliações II e III é exigido usar apenas variáveis locais e passar dados por parâmetro!</em>",
        code: `// Abordagem limpa com variáveis locais (recomendada nas provas):
int soma(int a, int b) {
    int res = a + b; // 'res' é local de soma()
    return res;
}

int main() {
    int x = 4, y = 6; // 'x' e 'y' são locais da main()
    printf("Total = %d\\n", soma(x, y));
    return 0;
}`
      },
      {
        icon: "🎛️",
        title: "2. As 4 Formas de Escrever Funções (Slides 14-15)",
        text: "Uma função pode combinar ter ou não retorno (<code>int/float</code> vs <code>void</code>) com ter ou não parâmetros:",
        code: `// 1. Com retorno e com parâmetro (Mais usada nas provas!)
int soma(int a, int b) { return a + b; }

// 2. Com retorno e sem parâmetro (Ex.: ler entrada ou Dado())
int dado() { return (rand() % 6) + 1; }

// 3. Sem retorno (void = procedimento) e com parâmetro
void imprimeResultado(float r) { printf("Valor: %.2f\\n", r); }

// 4. Sem retorno e sem parâmetro (Ex.: mostrar cabeçalho)
void cabecalho() { printf("=== SISTEMA ===\\n"); }`
      },
      {
        icon: "📐",
        title: "3. Exemplo Clássico: Delta e Dado de 6 Faces",
        text: "Na Lista IV, criamos funções matemáticas como <code>delta(a, b, c)</code> e sorteios com <code>rand() % 6 + 1</code> (da biblioteca <code>&lt;stdlib.h&gt;</code>).",
        code: `float delta(float a, float b, float c) {
    return (b * b) - (4 * a * c);
}

int verificaPar(int n) {
    if (n % 2 == 0) return 1;
    else return 0;
}`
      }
    ],
    pitfalls: [
      "Escrever a função auxiliar DEPOIS da <code>main()</code> sem declarar o cabeçalho antes: em C, declare suas funções ACIMA da <code>main()</code>!",
      "Chamar uma função com retorno sem guardar nem imprimir o resultado: fazer apenas <code>soma(5, 3);</code> calcula <code>8</code> e joga fora!",
      "Na chamada da função dentro da <code>main</code>, colocar os tipos de novo: <code>r = soma(int x, int y);</code> é ERRO! Na chamada passe só os nomes: <code>r = soma(x, y);</code>."
    ],
    challenges: [
      {
        id: "w4-c1",
        type: "fill",
        title: "Missão 4.1 — Função Positivo, Negativo ou Zero (Lista IV - Q1)",
        xp: 30,
        prompt: "Complete a função que recebe um inteiro `v` e retorna `1` se positivo, `-1` se negativo e `0` se zero:",
        codeTemplate: `{{0}} sinal(int v) {
    if (v > 0) return {{1}};
    else if (v < 0) {{2}} -1;
    else return 0;
}`,
        blanks: [
          { answer: ["int"], placeholder: "tipo" },
          { answer: ["1"], placeholder: "val" },
          { answer: ["return"], placeholder: "cmd" }
        ],
        hint: "A função devolve números inteiros (`1`, `-1`, `0`), logo seu tipo é `int` e usamos `return`.",
        explanation: "Perfeito! A função encapsula toda a regra de decisão e devolve o código numérico para a `main()`."
      },
      {
        id: "w4-c2",
        type: "quiz",
        title: "Desafio de Prova 4.2 — Chamada e Escopo Local",
        xp: 30,
        prompt: "O que será impresso pelo código abaixo?",
        code: `int dobra(int x) {
    x = x * 2;
    return x;
}
int main() {
    int x = 5;
    int y = dobra(x);
    printf("x=%d y=%d", x, y);
    return 0;
}`,
        options: [
          "x=10 y=10",
          "x=5 y=10",
          "x=5 y=5",
          "Erro porque existem dois 'x'"
        ],
        correctIndex: 1,
        explanation: "Passagem por valor! O `x` da `main` (`5`) apenas envia uma CÓPIA do número 5 para o `x` local de `dobra()`. Dentro da `main`, `x` continua `5`, enquanto `y` recebe o retorno `10`!"
      }
    ]
  }
];
