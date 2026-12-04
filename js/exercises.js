// ============================================================================
// CADERNO DE EXERCÍCIOS REAIS DAS LISTAS I A VIII E AVALIAÇÕES I, II E III
// ============================================================================

window.EXERCISES_BY_WORLD = {
  w1: [
    {
      id: "ex-w1-1",
      source: "Lista I — Q1 e Q3",
      title: "Quadrado, Antecessor e Sucessor",
      statement: "Ler um número inteiro e apresentar o quadrado deste número (n*n), seu antecessor (n-1) e seu sucessor (n+1).",
      hint: "Entrada: 1 inteiro `n`. Processamento/Saída: calcule `n * n`, `n - 1` e `n + 1` direto nas variáveis ou no próprio `printf`.",
      solution: `#include <stdio.h>

int main() {
    int n;
    printf("Digite um numero inteiro: ");
    scanf("%d", &n);

    printf("Quadrado: %d\\n", n * n);
    printf("Antecessor: %d | Sucessor: %d\\n", n - 1, n + 1);
    return 0;
}`
    },
    {
      id: "ex-w1-2",
      source: "Lista I — Q5",
      title: "Troca de Valores entre A e B",
      statement: "Ler dois valores para as variáveis A e B e efetuar a troca de forma que A passe a possuir o valor de B e B passe a possuir o valor de A.",
      hint: "Use uma terceira variável `aux` para salvar o valor de `a` antes de sobrescrevê-lo com `b`.",
      solution: `#include <stdio.h>

int main() {
    int a, b, aux;
    printf("Digite A e B: ");
    scanf("%d %d", &a, &b);

    aux = a;
    a = b;
    b = aux;

    printf("Valores trocados -> A = %d, B = %d\\n", a, b);
    return 0;
}`
    },
    {
      id: "ex-w1-3",
      source: "Lista I — Q7",
      title: "Salário com Descontos (IR 8% + INSS 11% + VT 6%)",
      statement: "Pergunte quanto você ganha por hora e o número de horas trabalhadas no mês. Calcule o salário líquido descontando 8% IR + 11% INSS + 6% Vale Transporte (25% total).",
      hint: "Multiplique `valorHora * horas` para achar o bruto e multiplique por `0.75` (ou subtraia `bruto * 0.25`).",
      solution: `#include <stdio.h>

int main() {
    float valorHora, horas, bruto, liquido;
    printf("Valor por hora: ");
    scanf("%f", &valorHora);
    printf("Horas trabalhadas no mes: ");
    scanf("%f", &horas);

    bruto = valorHora * horas;
    liquido = bruto - (bruto * 0.25); // 8% + 11% + 6% = 25%

    printf("Salario Bruto: R$ %.2f\\n", bruto);
    printf("Salario Liquido: R$ %.2f\\n", liquido);
    return 0;
}`
    },
    {
      id: "ex-w1-4",
      source: "Lista I — Q9",
      title: "Conversão de Segundos em Horas, Minutos e Segundos",
      statement: "Receber um número inteiro de segundos do usuário e imprimir a quantidade correspondente em horas, minutos e segundos.",
      hint: "1 hora = 3600s. Divisão inteira `/` extrai a parte inteira e o operador `%` pega o que sobrou!",
      solution: `#include <stdio.h>

int main() {
    int totalSeg, horas, minutos, segundos;
    printf("Digite o total de segundos: ");
    scanf("%d", &totalSeg);

    horas = totalSeg / 3600;
    minutos = (totalSeg % 3600) / 60;
    segundos = totalSeg % 60;

    printf("%dh %dmin %ds\\n", horas, minutos, segundos);
    return 0;
}`
    }
  ],

  w2: [
    {
      id: "ex-w2-1",
      source: "Lista II — Q1 e Q4",
      title: "Módulo de um Número e Diferença do Maior pelo Menor",
      statement: "Ler dois valores inteiros e apresentar a diferença positiva do maior pelo menor (valor absoluto).",
      hint: "Compare `if (n1 > n2)` faça `n1 - n2`, senão faça `n2 - n1` (questão também cobrada na Avaliação I - Q1!).",
      solution: `#include <stdio.h>

int main() {
    int n1, n2, dif;
    printf("Digite dois valores: ");
    scanf("%d %d", &n1, &n2);

    if (n1 > n2) {
        dif = n1 - n2;
    } else {
        dif = n2 - n1;
    }

    printf("Diferenca do maior pelo menor: %d\\n", dif);
    return 0;
}`
    },
    {
      id: "ex-w2-2",
      source: "Lista II — Q7",
      title: "Maior e Menor entre 3 Números",
      statement: "Faça um algoritmo que leia 3 números e mostre o maior e o menor deles.",
      hint: "Inicie `maior = n1` e `menor = n1` e compare na sequência com `n2` e `n3` usando `if`s independentes.",
      solution: `#include <stdio.h>

int main() {
    int n1, n2, n3, maior, menor;
    printf("Digite 3 numeros: ");
    scanf("%d %d %d", &n1, &n2, &n3);

    maior = n1;
    menor = n1;

    if (n2 > maior) maior = n2;
    if (n3 > maior) maior = n3;

    if (n2 < menor) menor = n2;
    if (n3 < menor) menor = n3;

    printf("Maior = %d | Menor = %d\\n", maior, menor);
    return 0;
}`
    },
    {
      id: "ex-w2-3",
      source: "Lista II — Q9 e Q10",
      title: "Dia da Semana com switch-case",
      statement: "Leia um número de 1 a 7 e exiba o dia correspondente da semana (1-Domingo, 2-Segunda, etc.). Se digitar outro valor, exiba 'valor inválido'.",
      hint: "Use `switch(dia)` com `case 1:` até `case 7:`, sempre finalizando cada caso com `break;` e usando `default:`.",
      solution: `#include <stdio.h>

int main() {
    int dia;
    printf("Digite um numero (1 a 7): ");
    scanf("%d", &dia);

    switch (dia) {
        case 1: printf("Domingo\\n"); break;
        case 2: printf("Segunda-feira\\n"); break;
        case 3: printf("Terca-feira\\n"); break;
        case 4: printf("Quarta-feira\\n"); break;
        case 5: printf("Quinta-feira\\n"); break;
        case 6: printf("Sexta-feira\\n"); break;
        case 7: printf("Sabado\\n"); break;
        default: printf("Valor invalido!\\n");
    }
    return 0;
}`
    }
  ],

  w3: [
    {
      id: "ex-w3-1",
      source: "Lista III — Q5 e Avaliação I — Q3",
      title: "Contagem de Pares/Ímpares ou Faixa Segura em 10 Leituras",
      statement: "Repita 10 vezes a solicitação de um número para o usuário e conte quantos são pares e quantos são ímpares.",
      hint: "Use `for (i = 0; i < 10; i++)` e dois contadores zerados no início: `pares = 0` e `impares = 0`.",
      solution: `#include <stdio.h>

int main() {
    int i, num, pares = 0, impares = 0;

    for (i = 0; i < 10; i++) {
        printf("Digite o %do numero: ", i + 1);
        scanf("%d", &num);

        if (num % 2 == 0) {
            pares++;
        } else {
            impares++;
        }
    }

    printf("Pares: %d | Impares: %d\\n", pares, impares);
    return 0;
}`
    },
    {
      id: "ex-w3-2",
      source: "Lista III — Q6 e Q8",
      title: "Verificar Número Primo",
      statement: "Faça um algoritmo que identifique se um número inteiro digitado é primo ou não.",
      hint: "Conte quantos divisores exatos (`n % i == 0`) existem de `1` até `n`. Se tiver exatamente 2 divisores, é primo!",
      solution: `#include <stdio.h>

int main() {
    int n, i, divisores = 0;
    printf("Digite um numero inteiro: ");
    scanf("%d", &n);

    for (i = 1; i <= n; i++) {
        if (n % i == 0) {
            divisores++;
        }
    }

    if (divisores == 2) {
        printf("%d eh PRIMO!\\n", n);
    } else {
        printf("%d NAO eh primo.\\n", n);
    }
    return 0;
}`
    },
    {
      id: "ex-w3-3",
      source: "Avaliação I — Q5",
      title: "Monitoramento Industrial com Sentinela Negativo",
      statement: "Leia valores de pressão (float) até que seja digitado um valor negativo. Classifique em baixa (<30), normal (30..80) e alta (>80), mostrando quantidades, média geral e maior pressão.",
      hint: "Use `while(1)` com `if (p < 0) break;` logo após ler, para que o número negativo não entre na média!",
      solution: `#include <stdio.h>

int main() {
    float p, soma = 0, maior = 0;
    int baixa = 0, normal = 0, alta = 0, total = 0;

    while (1) {
        printf("Pressao (negativo encerra): ");
        scanf("%f", &p);
        if (p < 0) break;

        if (total == 0 || p > maior) maior = p;
        soma += p;
        total++;

        if (p < 30) baixa++;
        else if (p <= 80) normal++;
        else alta++;
    }

    if (total > 0) {
        printf("Baixas: %d | Normais: %d | Altas: %d\\n", baixa, normal, alta);
        printf("Media: %.2f | Maior: %.2f\\n", soma / total, maior);
    }
    return 0;
}`
    }
  ],

  w4: [
    {
      id: "ex-w4-1",
      source: "Lista IV — Q3",
      title: "Função Delta da Equação de 2º Grau",
      statement: "Crie uma função que receba três valores 'a', 'b' e 'c' e retorne o valor do delta (b² - 4ac).",
      hint: "Declare `float calcDelta(float a, float b, float c)` antes da `main()` e retorne `(b * b) - (4 * a * c)`.",
      solution: `#include <stdio.h>

float calcDelta(float a, float b, float c) {
    return (b * b) - (4 * a * c);
}

int main() {
    float a, b, c, d;
    printf("Digite os coeficientes a, b e c: ");
    scanf("%f %f %f", &a, &b, &c);

    d = calcDelta(a, b, c);
    printf("O valor de Delta eh: %.2f\\n", d);
    return 0;
}`
    },
    {
      id: "ex-w4-2",
      source: "Lista IV — Q4 e Q5",
      title: "Sorteio de Dado() 10.000 Vezes",
      statement: "Crie uma função Dado() que retorna de 1 a 6 e lance o dado 10 mil vezes contando quantas vezes cada face saiu.",
      hint: "Inclua `<stdlib.h>` e `<time.h>`, chame `srand(time(NULL));` uma única vez na `main` e acumule num vetor `cont[6]`!",
      solution: `#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int Dado() {
    return (rand() % 6) + 1;
}

int main() {
    int cont[6] = {0, 0, 0, 0, 0, 0};
    int i, face;
    srand(time(NULL));

    for (i = 0; i < 10000; i++) {
        face = Dado();
        cont[face - 1]++;
    }

    for (i = 0; i < 6; i++) {
        printf("Face %d saiu %d vezes (%.1f%%)\\n", i + 1, cont[i], cont[i] / 100.0);
    }
    return 0;
}`
    },
    {
      id: "ex-w4-3",
      source: "Correção Prova II (Respostas.c) — Q4 e Q5",
      title: "Funções potencia(num, expo), maiorNum() e menorNum()",
      statement: "Construa a função int potencia(int num, int expo) usando laço for e as funções maiorNum e menorNum recebendo dois parâmetros para comparar valores.",
      hint: "Em `potencia`, inicie `resul = 1` e multiplique `resul = resul * num` `expo` vezes dentro do `for`!",
      solution: `#include <stdio.h>

int potencia(int num, int expo) {
    int i, resul = 1;
    for (i = 0; i < expo; i++) {
        resul = num * resul;
    }
    return resul;
}

int maiorNum(int maior, int teste) {
    if (maior < teste) maior = teste;
    return maior;
}

int menorNum(int menor, int teste) {
    if (menor > teste) menor = teste;
    return menor;
}

int main() {
    int base, exp;
    printf("Base e expoente: ");
    scanf("%d %d", &base, &exp);
    printf("Potencia = %d\\n", potencia(base, exp));
    printf("Maior entre 12 e 45 = %d\\n", maiorNum(12, 45));
    printf("Menor entre 12 e 45 = %d\\n", menorNum(12, 45));
    return 0;
}`
    }
  ],

  w5: [
    {
      id: "ex-w5-1",
      source: "Avaliação II — Q1",
      title: "Análise de Temperatura (Vetor + Funções)",
      statement: "Leia 8 temperaturas reais em um vetor. Crie funções para calcular a média e encontrar a maior temperatura.",
      hint: "Percorra o vetor com `for(i=0; i<8; i++)` acumulando a soma e comparando cada item com a função `maiorTemp`.",
      solution: `#include <stdio.h>

float calcMedia(float somaTotal) {
    return somaTotal / 8.0;
}

float maiorTemp(float atualMaior, float candidata) {
    if (candidata > atualMaior) return candidata;
    return atualMaior;
}

int main() {
    float vet[8], soma = 0, media, maior;
    int i;

    for (i = 0; i < 8; i++) {
        printf("Digite a %da temperatura: ", i + 1);
        scanf("%f", &vet[i]);
        soma += vet[i];
        if (i == 0) maior = vet[0];
        else maior = maiorTemp(maior, vet[i]);
    }

    media = calcMedia(soma);
    printf("Media = %.2f | Maior = %.2f\\n", media, maior);
    return 0;
}`
    },
    {
      id: "ex-w5-2",
      source: "Lista V — Q7 e Respostas.c",
      title: "Intercalação de Dois Vetores",
      statement: "Leia dois vetores A e B com 5 elementos cada e gere um terceiro vetor C de 10 elementos com os valores intercalados.",
      hint: "Para cada índice `i` de `0` a `4`, preencha `C[2*i] = A[i]` (posições pares) e `C[2*i + 1] = B[i]` (posições ímpares)!",
      solution: `#include <stdio.h>

int main() {
    int A[5], B[5], C[10], i;

    for (i = 0; i < 5; i++) {
        printf("A[%d]: ", i);
        scanf("%d", &A[i]);
    }
    for (i = 0; i < 5; i++) {
        printf("B[%d]: ", i);
        scanf("%d", &B[i]);
    }

    for (i = 0; i < 5; i++) {
        C[i * 2]     = A[i];
        C[i * 2 + 1] = B[i];
    }

    printf("Vetor intercalado C:\\n");
    for (i = 0; i < 10; i++) printf("[%d] ", C[i]);
    printf("\\n");
    return 0;
}`
    }
  ],

  w6: [
    {
      id: "ex-w6-1",
      source: "Avaliação II — Q3",
      title: "Monitoramento de 3 Sensores x 4 Períodos (Matriz + Função)",
      statement: "Armazene leituras em uma matriz 3x4, calcule a média de cada sensor (linha) com função, exiba a matriz completa e o maior valor.",
      hint: "Zere `soma = 0` no início de cada linha `i` antes do `for(j = 0; j < 4; j++)`!",
      solution: `#include <stdio.h>

float calcMediaSensor(float somaLinha) {
    return somaLinha / 4.0;
}

int main() {
    int mat[3][4], i, j, maior;
    float media[3], soma;

    for (i = 0; i < 3; i++) {
        soma = 0;
        for (j = 0; j < 4; j++) {
            printf("Sensor %d - Periodo %d: ", i + 1, j + 1);
            scanf("%d", &mat[i][j]);
            soma += mat[i][j];
            if (i == 0 && j == 0) maior = mat[0][0];
            else if (mat[i][j] > maior) maior = mat[i][j];
        }
        media[i] = calcMediaSensor(soma);
    }

    printf("\\nMatriz Completa:\\n");
    for (i = 0; i < 3; i++) {
        for (j = 0; j < 4; j++) printf("[%3d]", mat[i][j]);
        printf(" -> Media Sensor %d: %.2f\\n", i + 1, media[i]);
    }
    printf("Maior leitura registrada: %d\\n", maior);
    return 0;
}`
    },
    {
      id: "ex-w6-2",
      source: "Lista VI — Q5 e Q6",
      title: "Diagonal Principal e Diagonal Secundária",
      statement: "Leia uma matriz quadrada 5x5 e imprima apenas os elementos da diagonal principal e da secundária formando um X na tela.",
      hint: "Em uma matriz `5x5`, a diagonal principal tem `i == j` e a secundária tem `i + j == 4`.",
      solution: `#include <stdio.h>

int main() {
    int mat[5][5], i, j;

    for (i = 0; i < 5; i++) {
        for (j = 0; j < 5; j++) {
            mat[i][j] = (i + 1) * 10 + (j + 1); // ou scanf("%d", &mat[i][j]);
        }
    }

    for (i = 0; i < 5; i++) {
        for (j = 0; j < 5; j++) {
            if (i == j || i + j == 4) printf("[%2d]", mat[i][j]);
            else                      printf("    ");
        }
        printf("\\n");
    }
    return 0;
}`
    },
    {
      id: "ex-w6-3",
      source: "Projeto Prático — Jogo da Velha 3x3",
      title: "Tabuleiro 3x3 em Matriz (inicializa, imprime e verifica vencedor)",
      statement: "Crie um tabuleiro char tab[3][3], inicialize com espaços ' ', imprima formatado com moldura e verifique as 8 condições de vitória (3 linhas, 3 colunas e 2 diagonais).",
      hint: "Use `for` duplo para preencher com `' '` e testar linhas/colunas; `contador % 2` alterna entre Jogador 1 ('X') e Jogador 2 ('O')!",
      solution: `#include <stdio.h>
#include <stdlib.h>

char tab[3][3];
int contador = 0;

void inicializa() {
    int i, j;
    for (i = 0; i < 3; i++)
        for (j = 0; j < 3; j++)
            tab[i][j] = ' ';
}

void imprime() {
    int i, j;
    system("cls");
    for (i = 0; i < 3; i++) {
        printf("+---+---+---+\\n|");
        for (j = 0; j < 3; j++) {
            printf(" %c |", tab[i][j]);
        }
        printf("\\n");
    }
    printf("+---+---+---+\\n");
}

int verifica() {
    int i;
    for (i = 0; i < 3; i++) {
        if (tab[i][0] != ' ' && tab[i][0] == tab[i][1] && tab[i][1] == tab[i][2]) return 1;
        if (tab[0][i] != ' ' && tab[0][i] == tab[1][i] && tab[1][i] == tab[2][i]) return 1;
    }
    if (tab[0][0] != ' ' && tab[0][0] == tab[1][1] && tab[1][1] == tab[2][2]) return 1;
    if (tab[0][2] != ' ' && tab[0][2] == tab[1][1] && tab[1][1] == tab[2][0]) return 1;
    return 0;
}

void joga() {
    int l, c;
    char peca = (contador % 2 == 0) ? 'X' : 'O';
    do {
        printf("Jogador %d (%c) - Linha e Coluna (0 a 2): ", (contador % 2) + 1, peca);
        scanf("%d %d", &l, &c);
    } while (l < 0 || l > 2 || c < 0 || c > 2 || tab[l][c] != ' ');
    tab[l][c] = peca;
}

int main() {
    inicializa();
    while (contador < 9) {
        imprime();
        joga();
        if (verifica() == 1) {
            imprime();
            printf("Jogador %d Venceu!\\n", (contador % 2) + 1);
            return 0;
        }
        contador++;
    }
    imprime();
    printf("Jogo Empatou!\\n");
    return 0;
}`
    }
  ],

  w7: [
    {
      id: "ex-w7-1",
      source: "Lista VII — Q0 e Q1",
      title: "Vetor de 5 Bandas Usando Ponteiro e Operador Seta (->)",
      statement: "Defina uma struct Banda (nome, tipo de música, nº de integrantes e ranking de 1 a 5). Preencha 5 bandas com laço usando o operador -> e exiba todas.",
      hint: "No laço `for`, aponte `Banda *p = &bandas[i];` e preencha `p->nome`, `p->estilo`, `&p->integrantes` e `&p->ranking`!",
      solution: `#include <stdio.h>

typedef struct {
    char nome[40];
    char estilo[30];
    int integrantes;
    int ranking;
} Banda;

int main() {
    Banda bandas[5];
    Banda *p;
    int i;

    for (i = 0; i < 5; i++) {
        p = &bandas[i];
        printf("\\n--- Banda %d ---\\n", i + 1);
        printf("Nome (sem espacos): ");
        scanf("%s", p->nome);
        printf("Estilo musical: ");
        scanf("%s", p->estilo);
        printf("Integrantes e Ranking (1-5): ");
        scanf("%d %d", &p->integrantes, &p->ranking);
    }

    printf("\\n=== SUAS 5 BANDAS ===\\n");
    for (i = 0; i < 5; i++) {
        printf("#%d - %s (%s) | %d membros\\n",
               bandas[i].ranking, bandas[i].nome, bandas[i].estilo, bandas[i].integrantes);
    }
    return 0;
}`
    },
    {
      id: "ex-w7-2",
      source: "Lista VIII — Q5 (Structs + Funções)",
      title: "Registro Pessoa (nome e idade) em Vetor",
      statement: "Crie um registro Pessoa com as variáveis nome e idade, preencha um vetor de pessoas usando função e mostre os dados na main.",
      hint: "Defina `typedef struct { char nome[40]; int idade; } Pessoa;` e passe o vetor para uma função `preenche(Pessoa v[], int qtd)`.",
      solution: `#include <stdio.h>

typedef struct {
    char nome[40];
    int idade;
} Pessoa;

void preenche(Pessoa v[], int qtd) {
    int i;
    for (i = 0; i < qtd; i++) {
        printf("Pessoa %d - Nome e Idade: ", i + 1);
        scanf("%s %d", v[i].nome, &v[i].idade);
    }
}

int main() {
    Pessoa turma[3];
    int i;
    preenche(turma, 3);

    printf("\\n=== PESSOAS CADASTRADAS ===\\n");
    for (i = 0; i < 3; i++) {
        printf("%s - %d anos\\n", turma[i].nome, turma[i].idade);
    }
    return 0;
}`
    }
  ],

  w8: [
    {
      id: "ex-w8-1",
      source: "Avaliação III — Q1 e Q2",
      title: "Gravar 5 Números em TXT e Contar Pares com int leitura()",
      statement: "Na main, crie um arquivo e salve 5 números separados por espaço. Depois chame int leitura() para abrir o arquivo, contar quantos pares existem e retornar para a main.",
      hint: "Feche o arquivo com `fclose(arq)` logo após gravar no modo `\"w\"`, antes de chamar `leitura()` que abrirá no modo `\"r\"`!",
      solution: `#include <stdio.h>

int leitura() {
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
}

int main() {
    FILE *arq = fopen("numeros.txt", "w");
    int i, n, qtdPares;
    if (arq == NULL) return 1;

    for (i = 0; i < 5; i++) {
        printf("Digite o %do numero: ", i + 1);
        scanf("%d", &n);
        fprintf(arq, "%d ", n);
    }
    fclose(arq);

    qtdPares = leitura();
    printf("Quantidade de pares no arquivo: %d\\n", qtdPares);
    return 0;
}`
    },
    {
      id: "ex-w8-2",
      source: "Avaliação III — Q3 e Q4",
      title: "Struct Retângulo + Arquivo (Modos w, a e r) + Vetor",
      statement: "Crie a struct Retangulo (lado1, lado2), grave 2 retângulos ('w'), feche, adicione um 3º no fim ('a'), feche, carregue os 3 num vetor ('r') e imprima na tela.",
      hint: "Siga rigorosamente cada fechamento `fclose(arq)` antes de reabrir o arquivo em outro modo!",
      solution: `#include <stdio.h>

typedef struct {
    float lado1;
    float lado2;
} Retangulo;

Retangulo leituraTeclado() {
    Retangulo r;
    printf("Digite lado1 e lado2: ");
    scanf("%f %f", &r.lado1, &r.lado2);
    return r;
}

void imprime(Retangulo vet[], int tam) {
    int i;
    for (i = 0; i < tam; i++) {
        printf("Retangulo %d: %.2f x %.2f\\n", i + 1, vet[i].lado1, vet[i].lado2);
    }
}

int main() {
    FILE *arq;
    Retangulo r, lista[3];
    int i, maioresQue10 = 0;

    // 1. Salva 2 retângulos ("w")
    arq = fopen("retangulos.txt", "w");
    for (i = 0; i < 2; i++) {
        r = leituraTeclado();
        fprintf(arq, "%f %f\\n", r.lado1, r.lado2);
    }
    fclose(arq);

    // 2. Adiciona 1 retângulo no final ("a")
    arq = fopen("retangulos.txt", "a");
    r = leituraTeclado();
    fprintf(arq, "%f %f\\n", r.lado1, r.lado2);
    fclose(arq);

    // 3. Lê do arquivo para vetor[3] ("r") e conta lados > 10
    arq = fopen("retangulos.txt", "r");
    for (i = 0; i < 3; i++) {
        fscanf(arq, "%f %f", &lista[i].lado1, &lista[i].lado2);
        if (lista[i].lado1 > 10 || lista[i].lado2 > 10) {
            maioresQue10++;
        }
    }
    fclose(arq);

    imprime(lista, 3);
    printf("Retangulos com algum lado > 10: %d\\n", maioresQue10);
    return 0;
}`
    }
  ]
};

// ============================================================================
// BANCO DO SIMULADO GERAL DE PROVA (ARENA)
// ============================================================================
window.EXAM_ARENA_POOL = [
  {
    q: "Qual formatador e sintaxe corretos usamos para ler um número float na variável `temp`?",
    options: ["scanf(\"%d\", temp);", "scanf(\"%f\", &temp);", "scanf(\"%.2f\", temp);", "printf(\"%f\", &temp);"],
    ans: 1,
    exp: "Para `float` no `scanf`, usamos `%f` (sem `.2`) e obrigatoriamente o operador de endereço `&temp`."
  },
  {
    q: "Qual é o resultado de `17 % 5` e de `15 / 4` (sendo todos int) em linguagem C?",
    options: ["3.4 e 3.75", "2 e 3.75", "2 e 3", "3 e 2"],
    ans: 2,
    exp: "17 dividido por 5 dá quociente 3 e resto 2 (`17 % 5 == 2`). E `15 / 4` entre inteiros descarta os decimais, resultando em `3`."
  },
  {
    q: "Como testamos corretamente se `rpm` está na faixa segura entre 1000 e 3000 (inclusive)?",
    options: ["if (1000 <= rpm <= 3000)", "if (rpm >= 1000 || rpm <= 3000)", "if (rpm >= 1000 && rpm <= 3000)", "if (rpm = 1000 && 3000)"],
    ans: 2,
    exp: "Para intervalos fechados usamos duas comparações unidas pelo E lógico `&&`."
  },
  {
    q: "Qual estrutura garante que o bloco de código será executado PELO MENOS UMA VEZ antes de testar a condição?",
    options: ["while", "for", "do { ... } while(cond);", "switch"],
    ans: 2,
    exp: "O `do...while` faz o teste apenas no final do laço (com `;`), executando ao menos 1 vez."
  },
  {
    q: "Em `int sensor[12];`, qual é o primeiro e o último índice válido deste vetor?",
    options: ["1 e 12", "0 e 12", "0 e 11", "1 e 11"],
    ans: 2,
    exp: "Todo vetor em C começa no índice `0` e vai até `tamanho - 1` (`11`)."
  },
  {
    q: "Em uma matriz quadrada `mat[5][5]`, qual condição seleciona os elementos da Diagonal Secundária?",
    options: ["i == j", "i + j == 5", "i + j == 4", "i * j == 5"],
    ans: 2,
    exp: "Na diagonal secundária de uma matriz `N x N`, a soma `i + j` vale sempre `N - 1` (`5 - 1 = 4`)."
  },
  {
    q: "Quando uma função é declarada como `void imprime()`, o que significa `void`?",
    options: ["Que ela não aceita variáveis locais", "Que ela é um procedimento sem valor de retorno", "Que ela retorna 0", "Que ela roda infinitamente"],
    ans: 1,
    exp: "`void` indica ausência de retorno: a função executa sua tarefa (ex.: imprimir o tabuleiro) sem devolver valor."
  },
  {
    q: "Ao abrir um arquivo existente com `fopen(\"dados.txt\", \"a\")`, o que acontece?",
    options: ["Apaga tudo e escreve do início", "Dá erro se o arquivo já existir", "Abre somente para leitura", "Mantém os dados existentes e adiciona novas gravações no final"],
    ans: 3,
    exp: "O modo `\"a\"` (append) preserva o conteúdo anterior e escreve no fim do arquivo."
  }
];
