window.WORLDS_DATA.push(
  // =========================================================================
  // MUNDO 5 — VETORES (ARRAYS UNIDIMENSIONAIS)
  // =========================================================================
  {
    id: "w5",
    number: 5,
    icon: "📦",
    title: "Vetores (Arrays 1D)",
    subtitle: "Variáveis indexadas homogêneas, percurso com laço for, ordem inversa, busca e filtragem",
    topics: ["int vet[10]", "índice 0 a N-1", "for + scanf", "ordem inversa", "pares/ímpares", "busca"],
    simId: "sim-vectors",
    analogy:
      "Nos slides da disciplina, o vetor é comparado a um <strong>Condomínio Residencial</strong>: <code>vetor</code> é o nome do condomínio, e lá dentro existem várias casas iguais numeradas do <strong>índice <code>0</code> até <code>tamanho - 1</code></strong>. Como o carteiro entrega ou recolhe cartas em todas as casas? Usando o contador <strong><code>i</code> dentro de um laço <code>for</code></strong>!",
    anatomy: {
      title: "Anatomia Interativa: Declaração e Leitura de um Vetor",
      tokens: [
        { code: "int", label: "Tipo Homogêneo", desc: "Todos os elementos do vetor terão obrigatoriamente este mesmo tipo (ex.: todos int, ou todos float)." },
        { code: "vetor[10];", label: "Nome e Tamanho [10]", desc: "Cria 10 posições seguidas na memória: os índices válidos vão de vetor[0] até vetor[9]. vetor[10] NÃO EXISTE!" },
        { code: "for (i = 0; i < 10; i++)", label: "O Carteiro 'i'", desc: "Faz o índice 'i' assumir 0, 1, 2... até 9, visitando cada gaveta do vetor sem repetir código." },
        { code: "scanf(\"%d\", &vetor[i]);", label: "Leitura na Posição [i]", desc: "Salva o número digitado exatamente na casa 'i' do condomínio. Não esqueça o '&' antes de vetor[i]!" },
        { code: "printf(\"[%d]\", vetor[i]);", label: "Escrita da Posição [i]", desc: "Mostra o conteúdo guardado na gaveta 'i' (no printf nunca usamos '&')." }
      ]
    },
    concepts: [
      {
        icon: "🏘️",
        title: "1. Regra de Ouro dos Índices: 0 até Tamanho - 1",
        text: "Um vetor <code>int vet[5];</code> tem 5 gavetas, mas como a contagem começa no <strong>zero</strong>, seus índices são <code>0, 1, 2, 3, 4</code>. Tanto para ler quanto para escrever um vetor inteiro, <strong>sempre usamos um laço <code>for</code></strong>!",
        code: `int i, vetor[5];

// 1. Preenchendo o vetor:
for (i = 0; i < 5; i++) {
    scanf("%d", &vetor[i]);
}

// 2. Exibindo na ordem original:
for (i = 0; i < 5; i++) {
    printf("%d ", vetor[i]);
}`
      },
      {
        icon: "⏪",
        title: "2. Ordem Inversa e Busca de Valor",
        text: "Para imprimir de trás para frente (Slide 26 e Lista V - Q3), comece <code>i</code> no último índice (<code>tamanho - 1</code>), repita enquanto <code>i >= 0</code> e faça <code>i--</code>!",
        code: `// Exibindo vetor[5] na ordem inversa (4, 3, 2, 1, 0):
for (i = 4; i >= 0; i--) {
    printf("%d ", vetor[i]);
}

// Buscando onde está o número 9 (Lista V - Q10):
int achou = 0;
for (i = 0; i < 4; i++) {
    if (vet[i] == 9) {
        printf("Valor 9 na posicao %d\\n", i);
        achou = 1;
    }
}
if (achou == 0) printf("Valor nao encontrado\\n");`
      },
      {
        icon: "⚖️",
        title: "3. Separando em vPar e vImpar + Maior/Menor",
        text: "Questão clássica de prova (<code>Respostas.c</code>): para separar valores em 2 vetores auxiliares sem deixar buracos, crie contadores próprios <code>iPar = 0</code> e <code>iImpar = 0</code>!",
        code: `int vPar[10], vImpar[10], iPar = 0, iImpar = 0;
for (i = 0; i < 10; i++) {
    scanf("%d", &num);
    if (num % 2 == 0) {
        vPar[iPar] = num;
        iPar++;
    } else {
        vImpar[iImpar] = num;
        iImpar++;
    }
}`
      }
    ],
    pitfalls: [
      "Escrever <code>for (i = 0; i <= 10; i++)</code> num <code>vetor[10]</code>: quando <code>i</code> valer <code>10</code>, você invade memória fora do vetor!",
      "Tentar imprimir o vetor inteiro de uma vez com <code>printf(\"%d\", vetor);</code>: isso imprime apenas o endereço de memória! Use um <code>for</code>.",
      "Na ordem inversa de <code>vetor[5]</code>, começar em <code>i = 5</code> em vez de <code>i = 4</code>."
    ],
    challenges: [
      {
        id: "w5-c1",
        type: "fill",
        title: "Missão 5.1 — Limites e Declaração (Slide 25 de Vetores)",
        xp: 25,
        prompt: "Complete o código para declarar um vetor inteiro `vet` de 10 posições e percorrê-lo corretamente do início ao fim:",
        codeTemplate: `int i, {{0}}[10];
for (i = {{1}}; i < {{2}}; i++) {
    scanf("%d", &vet[i]);
}`,
        blanks: [
          { answer: ["vet"], placeholder: "nome" },
          { answer: ["0"], placeholder: "ini" },
          { answer: ["10"], placeholder: "fim" }
        ],
        hint: "O nome pedido é `vet`, o primeiro índice é sempre `0` e `i < 10` faz `i` ir de `0` até `9`.",
        explanation: "Perfeito! Em um vetor de tamanho 10, os índices variam exatamente de `0` a `9` (`i < 10`)."
      },
      {
        id: "w5-c2",
        type: "fill",
        title: "Missão 5.2 — Imprimindo Vetor na Ordem Inversa",
        xp: 30,
        prompt: "Dado `int v[6]`, complete o laço `for` para imprimir do último elemento até o primeiro:",
        codeTemplate: `for (i = {{0}}; i {{1}} 0; {{2}}) {
    printf("[%d] ", v[i]);
}`,
        blanks: [
          { answer: ["5"], placeholder: "últ" },
          { answer: [">="], placeholder: "op" },
          { answer: ["i--", "--i", "i=i-1", "i-=1"], placeholder: "dec" }
        ],
        hint: "Se o tamanho é 6, o último índice é `5`, precisamos incluir o índice `0` (`>= 0`) e diminuir `i` a cada passo.",
        explanation: "Exato! `for (i = 5; i >= 0; i--)` percorre os índices `5, 4, 3, 2, 1, 0`."
      },
      {
        id: "w5-c3",
        type: "quiz",
        title: "Desafio de Prova 5.3 — Leitura Direta e Trajetória (Slide 24)",
        xp: 30,
        prompt: "Considere o vetor dos slides: `int v[10] = {4, 2, 1, 5, 9, 11, 65, 8, 7, 0};`. Quais valores estão em `v[4]`, `v[2]` e `v[9]`?",
        code: `// Índices:  0  1  2  3  4   5   6  7  8  9
int v[10] = {4, 2, 1, 5, 9, 11, 65, 8, 7, 0};`,
        options: [
          "v[4]=5, v[2]=2, v[9]=7",
          "v[4]=9, v[2]=1, v[9]=0",
          "v[4]=9, v[2]=2, v[9]=0",
          "v[4]=11, v[2]=1, v[9]=7"
        ],
        correctIndex: 1,
        explanation: "Contando a partir do zero: índice 0→4, 1→2, 2→1, 3→5, 4→9, ..., 9→0! Logo `v[4]=9`, `v[2]=1` e `v[9]=0`."
      }
    ]
  },

  // =========================================================================
  // MUNDO 6 — MATRIZES (ARRAYS BIDIMENSIONAIS)
  // =========================================================================
  {
    id: "w6",
    number: 6,
    icon: "🏢",
    title: "Matrizes (Arrays 2D)",
    subtitle: "Tabelas de linhas [i] e colunas [j], laços for aninhados, diagonais e tabuleiros",
    topics: ["int mat[L][C]", "for i / for j", "diagonal i==j", "soma por linha", "tabuleiros 3x3"],
    simId: "sim-matrices",
    analogy:
      "Se o vetor é uma rua de casas térreas, a <strong>Matriz</strong> é um <strong>Prédio de Apartamentos</strong> (Slide 7 de Matrizes)! O primeiro colchete <code>[i]</code> escolhe o <strong>andar (linha)</strong> e o segundo colchete <code>[j]</code> escolhe o <strong>apartamento (coluna)</strong>. Para visitar o prédio inteiro, usamos <strong>dois laços <code>for</code> aninhados</strong>!",
    anatomy: {
      title: "Anatomia Interativa: Percorrendo uma Matriz com Dois FOR",
      tokens: [
        { code: "int mat[3][4];", label: "3 Linhas x 4 Colunas", desc: "Cria uma tabela com 3 linhas (i de 0 a 2) e 4 colunas (j de 0 a 3), totalizando 3 x 4 = 12 células!" },
        { code: "for (i = 0; i < 3; i++) {", label: "FOR Externo (Linhas i)", desc: "Controla a linha atual. Para cada linha 'i', o laço interno vai varrer todas as colunas da esquerda para a direita." },
        { code: "for (j = 0; j < 4; j++) {", label: "FOR Interno (Colunas j)", desc: "Percorre as colunas 0, 1, 2 e 3 dentro da linha 'i' atual." },
        { code: "printf(\"[%d]\", mat[i][j]); }", label: "Acesso Coordenada [i][j]", desc: "Acessa exatamente o cruzamento da linha 'i' com a coluna 'j'." },
        { code: "printf(\"\\n\"); }", label: "Quebra ao Fim da Linha!", desc: "Fica FORA do for(j) e DENTRO do for(i): pula de linha só depois de imprimir todas as colunas daquela linha!" }
      ]
    },
    concepts: [
      {
        icon: "📐",
        title: "1. Leitura e Impressão Formatada como Tabela",
        text: "Para que a matriz apareça desenhada como tabela na tela (igual no Jogo da Velha, 8-Puzzle e Prova II), o segredo é colocar <code>printf(\"\\n\");</code> logo após fechar o <code>for</code> interno (<code>j</code>)!",
        code: `int mat[2][5], i, j;

for (i = 0; i < 2; i++) {
    for (j = 0; j < 5; j++) {
        scanf("%d", &mat[i][j]);
    }
}

for (i = 0; i < 2; i++) {
    for (j = 0; j < 5; j++) {
        printf("[%d]", mat[i][j]);
    }
    printf("\\n"); // Nova linha ao terminar as 5 colunas!
}`
      },
      {
        icon: "✖️",
        title: "2. Diagonal Principal e Diagonal Secundária (Lista VI - Q5 e Q6)",
        text: "Em uma matriz quadrada <code>N x N</code> (ex.: <code>5x5</code> ou <code>10x10</code>):<br>• <strong>Diagonal Principal:</strong> linha igual à coluna → <code>if (i == j)</code><br>• <strong>Diagonal Secundária:</strong> soma dos índices igual a <code>N - 1</code> → <code>if (i + j == N - 1)</code>",
        code: `// Imprimindo o 'X' das duas diagonais numa matriz 5x5:
for (i = 0; i < 5; i++) {
    for (j = 0; j < 5; j++) {
        if (i == j || i + j == 4)
            printf("[%d]", mat[i][j]);
        else
            printf("   ");
    }
    printf("\\n");
}`
      },
      {
        icon: "🏭",
        title: "3. Soma / Média de Cada Linha (Sensores e Máquinas — Prova II)",
        text: "Nas questões de sensores industriais (3 sensores x 4 períodos), queremos a média <strong>de cada linha</strong>. Para isso, zere <code>soma = 0;</code> <strong>dentro do <code>for(i)</code> antes do <code>for(j)</code></strong>!",
        code: `for (i = 0; i < 3; i++) {
    soma = 0; // Zera a soma ao começar cada novo sensor (linha)!
    for (j = 0; j < 4; j++) {
        soma += mat[i][j];
    }
    media[i] = soma / 4.0;
}`
      }
    ],
    pitfalls: [
      "Trocar <code>i</code> por <code>j</code> ou usar o limite errado no <code>for</code> interno (numa <code>mat[3][5]</code>, <code>i &lt; 3</code> e <code>j &lt; 5</code>).",
      "Ao calcular a média de cada linha, zerar <code>soma = 0</code> fora dos dois <code>for</code> em vez de zerar a cada nova linha <code>i</code>!",
      "Colocar <code>printf(\"\\n\")</code> dentro do <code>for(j)</code>: imprime tudo numa coluna vertical em vez de tabela!"
    ],
    challenges: [
      {
        id: "w6-c1",
        type: "fill",
        title: "Missão 6.1 — Declaração e Índices (Slide 12 de Matrizes)",
        xp: 25,
        prompt: "Complete para declarar uma matriz inteira `salario` com 5 linhas e 2 colunas e ler seus elementos:",
        codeTemplate: `int salario[{{0}}][{{1}}], i, j;
for (i = 0; i < 5; i++) {
    for (j = 0; j < 2; j++) {
        scanf("%d", &salario[{{2}}][{{3}}]);
    }
}`,
        blanks: [
          { answer: ["5"], placeholder: "L" },
          { answer: ["2"], placeholder: "C" },
          { answer: ["i"], placeholder: "lin" },
          { answer: ["j"], placeholder: "col" }
        ],
        hint: "Primeiro vem o número de linhas (`5`), depois colunas (`2`), e o acesso usa `[i][j]`.",
        explanation: "Certíssimo! `int salario[5][2]` guarda `5 x 2 = 10` inteiros acessados por `salario[i][j]`."
      },
      {
        id: "w6-c2",
        type: "fill",
        title: "Missão 6.2 — Elementos da Diagonal Principal (Lista VI - Q5)",
        xp: 30,
        prompt: "Em uma matriz `mat[10][10]`, qual condição dentro dos dois laços `for` identifica os elementos da Diagonal Principal?",
        codeTemplate: `if ({{0}} {{1}} {{2}}) {
    printf("%d ", mat[i][j]);
}`,
        blanks: [
          { answer: ["i"], placeholder: "?" },
          { answer: ["=="], placeholder: "op" },
          { answer: ["j"], placeholder: "?" }
        ],
        hint: "Na diagonal principal ((0,0), (1,1), (2,2)...), o índice da linha é igual ao índice da coluna!",
        explanation: "Na mosca! `i == j` filtra `(0,0), (1,1), (2,2)... (9,9)`."
      },
      {
        id: "w6-c3",
        type: "quiz",
        title: "Desafio de Prova 6.3 — Matriz Gerada por Cálculo (Slide 10)",
        xp: 30,
        prompt: "Se executarmos `mat[i][j] = i * j;` em uma matriz 5x5, qual valor estará guardado em `mat[2][3]` e em `mat[0][4]`?",
        code: `for (i = 0; i < 5; i++) {
    for (j = 0; j < 5; j++) {
        mat[i][j] = i * j;
    }
}`,
        options: [
          "mat[2][3] = 6 e mat[0][4] = 4",
          "mat[2][3] = 6 e mat[0][4] = 0",
          "mat[2][3] = 5 e mat[0][4] = 0",
          "mat[2][3] = 12 e mat[0][4] = 4"
        ],
        correctIndex: 1,
        explanation: "Em `mat[2][3]`, temos `2 * 3 = 6`. Em `mat[0][4]`, temos `0 * 4 = 0`! Toda a linha 0 e toda a coluna 0 ficam preenchidas com `0`."
      }
    ]
  },

  // =========================================================================
  // MUNDO 7 — REGISTROS (STRUCT) — LISTA VII & AVALIAÇÃO III
  // =========================================================================
  {
    id: "w7",
    number: 7,
    icon: "🗂️",
    title: "Registros (struct)",
    subtitle: "Estruturas heterogêneas, operador ponto (.) e seta (->), vetores e funções de struct",
    topics: ["struct", "typedef", "ponto (.)", "ponteiro (->)", "vetor de struct", "função struct"],
    simId: "sim-structs",
    analogy:
      "Vetores e matrizes só guardam dados do <strong>mesmo tipo</strong> (tudo <code>int</code> ou tudo <code>float</code>). Mas e para cadastrar uma <strong>Banda de Música</strong> (nome em texto, estilo em texto, nº de integrantes <code>int</code> e posição no ranking <code>int</code>) ou um <strong>Retângulo</strong>? A <code>struct</code> é uma <strong>Ficha Cadastral Sob Medida</strong> que agrupa variáveis diferentes dentro de um novo tipo criado por você!",
    anatomy: {
      title: "Anatomia Interativa: Criando e Usando uma Struct",
      tokens: [
        { code: "typedef struct {", label: "Definição de Registro", desc: "Inicia a criação de um novo molde (tipo composto) fora da main(), agrupando vários campos internos." },
        { code: "char nome[40]; int integrantes;", label: "Campos (Membros)", desc: "Variáveis internas heterogêneas: cada ficha criada terá seu próprio 'nome' e seu próprio 'integrantes'." },
        { code: "} Banda;", label: "Nome do Novo Tipo", desc: "Graças ao typedef, agora 'Banda' vira um tipo igual a int ou float! Podemos declarar: Banda favoritas[5];" },
        { code: "favoritas[i].integrantes", label: "Operador Ponto (.)", desc: "Usado em variáveis ou vetores normais de struct para acessar um campo específico lá dentro." },
        { code: "ptr->integrantes", label: "Operador Seta (->)", desc: "Usado quando temos um PONTEIRO para struct (Banda *ptr = &favoritas[i];), acessando o campo apontado (Lista VII - Q1)!" }
      ]
    },
    concepts: [
      {
        icon: "🎸",
        title: "1. Definindo uma Struct e Vetor de Structs (Lista VII)",
        text: "Declaramos a <code>struct</code> <strong>acima da <code>main()</code></strong> para que todas as funções conheçam esse novo tipo. Depois podemos criar uma variável simples ou um vetor inteiro de fichas!",
        code: `#include <stdio.h>

typedef struct {
    char nome[40];
    char estilo[30];
    int integrantes;
    int ranking;
} Banda;

int main() {
    Banda bandas[5]; // Vetor com 5 fichas completas!
    int i;
    for (i = 0; i < 5; i++) {
        scanf("%s", bandas[i].nome);
        scanf("%s", bandas[i].estilo);
        scanf("%d", &bandas[i].integrantes);
        scanf("%d", &bandas[i].ranking);
    }
    return 0;
}`
      },
      {
        icon: "🏹",
        title: "2. Operador Ponto (.) vs Operador Seta (->)",
        text: "Na Lista VII é pedido o uso do operador <code>-></code>: quando temos a variável direta usamos <strong>ponto <code>b.ranking</code></strong>; quando usamos um ponteiro para a estrutura (<code>Banda *p = &amp;b;</code>), acessamos os membros com <strong>seta <code>p->ranking</code></strong>!",
        code: `Banda b;
Banda *p = &b; // 'p' aponta para a struct 'b'

// Preenchendo via ponteiro com operador seta (->):
scanf("%s", p->nome);
scanf("%d", &p->integrantes);
printf("Banda: %s (%d membros)\\n", b.nome, b.integrantes);`
      },
      {
        icon: "📦",
        title: "3. Funções que Retornam Struct (Avaliação III - Q3)",
        text: "Uma função pode ter como tipo de retorno a própria <code>struct</code>! Veja o modelo exato cobrado na Avaliação III com <code>Retangulo leitura()</code>:",
        code: `typedef struct {
    float lado1;
    float lado2;
} Retangulo;

Retangulo leitura() {
    Retangulo r;
    printf("Digite lado 1 e lado 2: ");
    scanf("%f %f", &r.lado1, &r.lado2);
    return r; // Devolve o pacote completo para a main!
}`
      }
    ],
    pitfalls: [
      "Esquecer o ponto e vírgula ao fechar a declaração da <code>struct { ... };</code>!",
      "No <code>scanf</code> de um campo numérico da struct, esquecer o <code>&amp;</code>: escreva <code>&amp;r.lado1</code> (já para string <code>char nome[40]</code> não precisa de <code>&amp;</code>).",
      "Confundir <code>.</code> (variável comum de struct) com <code>-></code> (ponteiro para struct)."
    ],
    challenges: [
      {
        id: "w7-c1",
        type: "fill",
        title: "Missão 7.1 — Struct Retângulo (Avaliação III - Q3)",
        xp: 30,
        prompt: "Complete a definição da estrutura `Retangulo` e o acesso aos seus campos na função `leitura()`:",
        codeTemplate: `typedef {{0}} {
    float lado1;
    float lado2;
} Retangulo{{1}}

Retangulo leitura() {
    Retangulo r;
    scanf("%f", &r{{2}}lado1);
    scanf("%f", &r.lado2);
    return r;
}`,
        blanks: [
          { answer: ["struct"], placeholder: "cmd" },
          { answer: [";"], placeholder: "?" },
          { answer: ["."], placeholder: "op" }
        ],
        hint: "A palavra-chave é `struct`, a definição termina com `;`, e em uma variável comum `r` acessamos o membro com ponto `.`.",
        explanation: "Excelente! `typedef struct { ... } Retangulo;` seguido de `r.lado1` é o padrão exato da Avaliação III."
      },
      {
        id: "w7-c2",
        type: "quiz",
        title: "Desafio de Prova 7.2 — Ponteiro para Struct e Seta (->)",
        xp: 30,
        prompt: "Na Lista VII, criamos um ponteiro `Banda *ptr = &bandas[i];`. Como lemos o campo inteiro `ranking` usando `ptr`?",
        code: `Banda bandas[5];
Banda *ptr = &bandas[0];`,
        options: [
          "scanf(\"%d\", &ptr.ranking);",
          "scanf(\"%d\", &ptr->ranking);",
          "scanf(\"%d\", ptr.ranking);",
          "scanf(\"%d\", *ptr.ranking);"
        ],
        correctIndex: 1,
        explanation: "Quando `ptr` é ponteiro para struct, usamos `ptr->ranking` para chegar ao campo inteiro, e `&` na frente (`&ptr->ranking`) para passar o endereço desse inteiro ao `scanf`!"
      }
    ]
  },

  // =========================================================================
  // MUNDO 8 — MANIPULAÇÃO DE ARQUIVOS (FILE*) — LISTA VIII & AVALIAÇÃO III
  // =========================================================================
  {
    id: "w8",
    number: 8,
    icon: "💾",
    title: "Arquivos em Disco (FILE*)",
    subtitle: "Gravação e leitura permanente em TXT com fopen, fprintf, fscanf, fgetc e fclose",
    topics: ["FILE *arq", "fopen w/r/a", "arq == NULL", "fprintf", "fscanf / EOF", "fclose"],
    simId: "sim-files",
    analogy:
      "Variáveis, vetores e structs vivem na <strong>Memória RAM</strong>: fechou a janela preta do programa, tudo apaga! Para salvar dados de verdade no disco (<code>arq.txt</code>), usamos um <strong>canal de comunicação <code>FILE *arq</code></strong> em 3 passos obrigatórios: <strong>1. Abrir (<code>fopen</code>) → 2. Gravar/Ler (<code>fprintf</code> / <code>fscanf</code>) → 3. Fechar (<code>fclose</code>)</strong>!",
    anatomy: {
      title: "Anatomia Interativa: Ciclo Completo de Arquivo em C",
      tokens: [
        { code: "FILE *arq;", label: "Ponteiro de Arquivo", desc: "Variável especial da <stdio.h> que controla o arquivo aberto e sabe em qual posição da leitura/escrita estamos." },
        { code: "arq = fopen(\"dados.txt\", \"w\");", label: "Abertura e Modo", desc: "\"w\" (write) cria ou apaga e reescreve do zero; \"a\" (append) adiciona no final sem apagar; \"r\" (read) abre para leitura." },
        { code: "if (arq == NULL) return 1;", label: "Verificação de Segurança", desc: "Se o arquivo não existir no modo \"r\" ou der erro de disco, fopen devolve NULL. Testar evita travamentos!" },
        { code: "fprintf(arq, \"%d \", num);", label: "Gravação no Arquivo", desc: "Idêntico ao printf, mas o 1º parâmetro é 'arq': em vez de escrever na tela, escreve dentro do arquivo TXT!" },
        { code: "fclose(arq);", label: "Fechamento Obrigatório", desc: "Descarrega os dados pendentes no disco e libera o arquivo. Nunca abra o mesmo arquivo em outro modo sem fechar antes!" }
      ]
    },
    concepts: [
      {
        icon: "📝",
        title: "1. Os 3 Modos de Abertura: \"w\", \"a\" e \"r\"",
        text: "Na Avaliação III (Questão 3), você cria o arquivo (<code>\"w\"</code>), fecha, abre para adicionar mais um retângulo no final (<code>\"a\"</code>), fecha, e abre para ler tudo (<code>\"r\"</code>):",
        code: `FILE *arq;

// 1. Gravar do zero ("w" = write):
arq = fopen("numeros.txt", "w");
fprintf(arq, "%d %d %d\\n", 21, 34, 65);
fclose(arq);

// 2. Adicionar ao final sem apagar ("a" = append):
arq = fopen("numeros.txt", "a");
fprintf(arq, "%d\\n", 99);
fclose(arq);`
      },
      {
        icon: "📖",
        title: "2. Lendo Até o Fim do Arquivo (EOF)",
        text: "Quando não sabemos quantos itens existem no arquivo (Lista VIII - Q5 e Av. III - Q2), usamos <code>while (fscanf(arq, \"%d\", &amp;num) != EOF)</code> ou <code>(ch = fgetc(arq)) != EOF</code>! <code>EOF</code> significa <em>End Of File</em> (Fim do Arquivo).",
        code: `int leituraPares() {
    FILE *arq = fopen("numeros.txt", "r");
    int num, pares = 0;
    if (arq == NULL) return 0;

    while (fscanf(arq, "%d", &num) != EOF) {
        if (num % 2 == 0) {
            pares++;
        }
    }
    fclose(arq);
    return pares;
}`
      },
      {
        icon: "🔤",
        title: "3. Caractere por Caractere: fputc e fgetc (Lista VIII - Q1 e Q2)",
        text: "Para contar vogais/consoantes ou gravar letras até digitar <code>'0'</code>, usamos <code>fputc(c, arq)</code> (escreve 1 char) e <code>fgetc(arq)</code> (lê 1 char até retornar <code>EOF</code>).",
        code: `char c;
arq = fopen("arq.txt", "r");
while ((c = fgetc(arq)) != EOF) {
    printf("%c", c); // Mostra cada caractere na tela
}
fclose(arq);`
      }
    ],
    pitfalls: [
      "Abrir com <code>\"w\"</code> quando queria apenas acrescentar dados: o modo <code>\"w\"</code> <strong>apaga todo o conteúdo anterior</strong> do arquivo! Para acrescentar no fim, use <code>\"a\"</code>.",
      "Esquecer <code>fclose(arq);</code> antes de abrir o mesmo arquivo novamente para leitura (<code>\"r\"</code>): os dados podem ainda não ter sido salvos no disco!",
      "Trocar a ordem dos parâmetros: em <code>fprintf(arq, \"%d\", x)</code> e <code>fscanf(arq, \"%d\", &amp;x)</code>, o ponteiro <code>arq</code> vem SEMPRE em primeiro lugar!"
    ],
    challenges: [
      {
        id: "w8-c1",
        type: "fill",
        title: "Missão 8.1 — Gravando 5 Números em Arquivo (Avaliação III - Q1)",
        xp: 30,
        prompt: "Complete o código para criar `dados.txt` para escrita, gravar os 5 números separados por espaço e fechar o arquivo:",
        codeTemplate: `FILE *arq;
arq = {{0}}("dados.txt", "{{1}}");
for (i = 0; i < 5; i++) {
    scanf("%d", &num);
    {{2}}(arq, "%d ", num);
}
{{3}}(arq);`,
        blanks: [
          { answer: ["fopen"], placeholder: "fn" },
          { answer: ["w"], placeholder: "modo" },
          { answer: ["fprintf"], placeholder: "fn" },
          { answer: ["fclose"], placeholder: "fn" }
        ],
        hint: "Abrimos com `fopen` no modo `\"w\"`, escrevemos formatado com `fprintf` e encerramos com `fclose`.",
        explanation: "Perfeito! Esse é exatamente o gabarito da Questão 01 da Avaliação III."
      },
      {
        id: "w8-c2",
        type: "quiz",
        title: "Desafio de Prova 8.2 — Modos de Abertura (w vs a vs r)",
        xp: 30,
        prompt: "Na Questão 3 da Avaliação III, o arquivo já possui 2 retângulos gravados e fechado. Você precisa abrir o arquivo novamente para ADICIONAR um 3º retângulo no final sem perder os 2 primeiros. Qual chamada usar?",
        code: `// O arquivo "retangulos.txt" já existe com 2 registros.`,
        options: [
          "arq = fopen(\"retangulos.txt\", \"w\");",
          "arq = fopen(\"retangulos.txt\", \"r\");",
          "arq = fopen(\"retangulos.txt\", \"a\");",
          "arq = fprintf(\"retangulos.txt\", \"a\");"
        ],
        correctIndex: 2,
        explanation: "O modo `\"a\"` (append = anexar) posiciona a escrita no final do arquivo mantendo tudo que já estava gravado! O modo `\"w\"` apagaria os 2 primeiros retângulos."
      }
    ]
  }
);
