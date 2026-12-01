import { mathDepthSupplement } from "./booklet-math-depth";
import { enemEditorial } from "./booklet-enem-editorial";
import { englishEditorial } from "./booklet-english-editorial";
import { geographyEditorial } from "./booklet-geography-editorial";
import { historyEditorial } from "./booklet-history-editorial";
import { portugueseCompletionEditorial } from "./booklet-portuguese-completion";
import { anatomyEditorial } from "./booklet-anatomy-editorial";
/**
 * Textos editoriais complementares que aprofundam a apostila além dos
 * cartões curtos usados pelo banco de exercícios.
 * Apenas conteúdos com revisão específica são incluídos aqui.
 */
export type DeepChapter={
 theory:string[];
 worked:string[];
 warnings:string[];
 check:string[];
};
const pct:Record<string,DeepChapter>={
 "conceito de porcentagem":{
  theory:[
   "Uma porcentagem é uma razão com base 100. A expressão 35% indica 35 partes de um conjunto dividido em 100 partes equivalentes: 35/100. Essa representação facilita comparar quantidades distintas desde que a referência seja identificada. Dizer que 20% de uma turma faltou não informa quantos estudantes faltaram até que se saiba o total de alunos.",
   "Três elementos precisam aparecer em qualquer situação: a base, também chamada valor total ou referência (100%); a taxa percentual, que informa a proporção; e a parte, que é o resultado da aplicação da taxa. A relação fundamental é parte = base x (taxa/100). Quando um desses elementos é desconhecido, podemos reorganizar a igualdade.",
   "Porcentagens podem ultrapassar 100%: uma meta atingida em 125% equivale a uma vez e um quarto da meta original. Taxas negativas aparecem em contextos de variação, mas não significam que uma quantidade física de objetos passou a ser negativa."
  ],
  worked:[
   "Problema: uma biblioteca possui 240 livros de literatura, e 15% deles são de poesia. Quantos livros de poesia existem?",
   "Passo 1 - Identifique a base: 240 livros representam 100%. Passo 2 - Transforme a taxa: 15% = 15/100 = 0,15. Passo 3 - Calcule: 240 x 0,15 = 36. Portanto, 36 livros são de poesia. Verificação: 10% de 240 = 24 e 5% = 12; a soma confirma 36.",
   "Outra leitura possível: 15% significa 15 de cada 100. A multiplicação permite adaptar a proporção a qualquer total sem arredondar a quantidade antes do fim."
  ],
  warnings:["Confundir 15% com o número 15 faz o resultado ficar cem vezes maior. Identifique também a grandeza de referência: 15% de 240 e 15% de 24 são valores diferentes."],
  check:["Explique, sem fórmula, o significado de 40%. Identifique qual número representa 100% em um desconto de 10% aplicado a um produto de R$ 80."]
 },
 "porcentagem e frações":{
  theory:[
   "Uma taxa percentual é uma fração de denominador 100. Assim, 50% corresponde a 50/100 = 1/2; 25% equivale a 1/4; 75% é 3/4. A conversão não altera o valor: troca apenas a maneira de representá-lo.",
   "Para simplificar uma fração, dividimos numerador e denominador pelo mesmo divisor comum diferente de zero. Em 20/100, ambos podem ser divididos por 20, resultando em 1/5. A fração simplificada costuma facilitar cálculos mentais e estimativas.",
   "O raciocínio inverso também é possível: para transformar 3/8 em porcentagem, calcule 3 dividido por 8 = 0,375 e depois multiplique por 100. O resultado é 37,5%. Nem toda fração produz uma porcentagem inteira."
  ],
  worked:[
   "Problema: três quartos de uma turma participaram de uma atividade. Qual porcentagem da turma participou?",
   "Passo 1 - Escreva a fração: 3/4. Passo 2 - Busque denominador 100: 3/4 = 75/100, pois multiplicamos numerador e denominador por 25. Passo 3 - Leia a razão: 75%. Se havia 28 estudantes, então 3/4 x 28 = 21 participantes."
  ],
  warnings:["Nunca multiplique apenas o numerador ou apenas o denominador ao criar frações equivalentes. Isso altera a razão."],
  check:["Registre 12,5% como fração simplificada. Transforme 2/5 em porcentagem e explique os passos."]
 },
 "porcentagem e decimais":{
  theory:[
   "A notação decimal é útil porque permite calcular percentuais por multiplicação. Para passar de porcentagem a decimal, divida por 100: 8% = 0,08; 12% = 0,12; 125% = 1,25. Para voltar ao formato percentual, multiplique por 100.",
   "Quando a taxa é inferior a 1%, a posição da vírgula merece atenção. Por exemplo, 0,5% = 0,005, enquanto 5% = 0,05: a primeira taxa é dez vezes menor. Essa distinção é importante em juros, erros de medida e probabilidades.",
   "A escrita decimal usa vírgula na convenção brasileira, mas muitos aplicativos e linguagens de programação usam ponto como separador decimal. O valor matemático é o mesmo; a notação depende da ferramenta."
  ],
  worked:[
   "Problema: uma empresa destina 2,5% de R$ 1.600 a um fundo. Quanto representa essa parcela?",
   "Passo 1 - Divida 2,5 por 100 e obtenha 0,025. Passo 2 - Multiplique 1.600 por 0,025. O resultado é R$ 40. Verifique usando 1% = R$ 16 e 1,5% = R$ 24; a soma é R$ 40."
  ],
  warnings:["0,25 corresponde a 25%, não a 0,25%. Sempre declare se um número está em forma decimal ou percentual."],
  check:["Explique por que 0,8% é 0,008. Transforme 1,2 em porcentagem e interprete uma taxa acima de 100%."]
 },
 "cálculo de porcentagens":{
  theory:[
   "Para descobrir uma parcela percentual de uma quantidade, multiplique a base pela taxa expressa em decimal: parcela = base x percentual/100. É a mesma ideia de uma fração da quantidade total, agora escrita como taxa.",
   "O resultado deve acompanhar a unidade da base. Se calculamos 18% de R$ 500, a resposta está em reais; se calculamos 18% de 500 estudantes, a resposta está em estudantes. Quando o contexto exige números inteiros, avalie a forma de arredondamento e não omita a unidade.",
   "Há estratégias de cálculo mental: 10% corresponde a um décimo, 1% a um centésimo e 5% à metade de 10%. Para calcular 17%, podemos somar 10% + 5% + 2%, desde que todas as partes sejam calculadas sobre a mesma base."
  ],
  worked:[
   "Problema: uma escola comprou 350 materiais e reservou 12% para reposição. Quantos itens foram reservados?",
   "Passo 1 - A base é 350. Passo 2 - Calcule 350 x 0,12 = 42. Passo 3 - Confirme: 10% de 350 são 35 e 2% são 7; 35 + 7 = 42. Logo, foram reservados 42 itens.",
   "A decomposição é útil para revisar multiplicações, mas não modifica a definição da operação."
  ],
  warnings:["Evite aplicar uma taxa sobre um subtotal quando o enunciado se refere ao total original. Leia qual base está sendo considerada."],
  check:["Calcule 18% de 250 por dois métodos. Compare as respostas e identifique a unidade."]
 },
 "descobrir a taxa percentual":{
  theory:[
   "Quando conhecemos a parte e o total, calculamos a taxa por meio da razão parte/total. Em seguida, multiplicamos por 100 para expressar essa relação como porcentagem. A operação responde à pergunta: que fração do todo corresponde à parte observada?",
   "É indispensável que parte e total tenham unidades compatíveis. Não faz sentido dividir a quantidade de alunos pelo valor em reais de um pagamento para obter uma porcentagem de presença. Também é preciso identificar o grupo de referência: 20 de 50 pessoas correspondem a 40%, mas 20 de 80 correspondem a 25%.",
   "O resultado pode ser superior a 100% quando a parte medida excede a referência; por exemplo, uma produção de 120 unidades em relação a uma meta de 100 representa 120% da meta."
  ],
  worked:[
   "Problema: 18 de 60 estudantes entregaram uma tarefa antes do prazo. Que percentual isso representa?",
   "Passo 1 - Parte = 18; total = 60. Passo 2 - Divida 18 por 60 e obtenha 0,3. Passo 3 - Multiplique 0,3 x 100 = 30%. Verificação: 30% de 60 = 18, exatamente a parte informada."
  ],
  warnings:["Na divisão, mantenha a ordem parte/total. Invertê-la geralmente produz uma porcentagem incompatível com a pergunta."],
  check:["Uma pesquisa recebeu 45 respostas de 150 convites. Determine a taxa de participação e comprove o resultado."]
 },
 "descobrir o valor total":{
  theory:[
   "Quando o enunciado informa uma parcela e a taxa que essa parcela representa, mas não o total, use a equação parte = taxa decimal x total. Isolando o total, obtemos total = parte/taxa decimal, desde que a taxa seja diferente de zero.",
   "Essa operação é diferente de aumentar a parte em determinado percentual. Se R$ 30 equivalem a 15% de um orçamento, o orçamento não é R$ 30 mais 15%: a quantia de R$ 30 já representa uma parte do todo desconhecido.",
   "A resposta costuma ser maior que a parcela quando a taxa está entre 0% e 100%. Essa propriedade é um teste rápido de plausibilidade, embora não substitua a resolução."
  ],
  worked:[
   "Problema: R$ 48 representam 12% do valor de uma compra. Qual é o valor total?",
   "Passo 1 - Escreva 48 = 0,12 x total. Passo 2 - Divida ambos os lados por 0,12: total = 48/0,12 = 400. Passo 3 - Confira: 12% de R$ 400 são R$ 48. Portanto, o valor total é R$ 400."
  ],
  warnings:["Não use uma taxa zero como divisor. Se a parcela e a taxa forem ambas zero, os dados não determinam um total único."],
  check:["R$ 75 representam 25% de um salário. Qual é o valor de referência? Faça a verificação."]
 },
 "descontos simples":{
  theory:[
   "Um desconto percentual reduz o valor original em certa proporção. Primeiro, calcule o valor descontado: desconto = preço original x taxa decimal. Em seguida, subtraia do preço original. Alternativamente, multiplique diretamente pelo fator (1 - taxa decimal).",
   "A base do cálculo é o preço antes do desconto. Essa referência importa porque uma redução de 20% sobre R$ 150 não equivale a retirar R$ 20. O resultado depende do preço inicial.",
   "Descontos sucessivos exigem outra análise: quando há duas reduções, a segunda taxa incide sobre o preço já reduzido, não sobre o valor inicial. O capítulo sobre descontos sucessivos detalha esse caso."
  ],
  worked:[
   "Problema: um livro custa R$ 120 e recebe 15% de desconto.",
   "Etapa 1 - Valor do desconto: 120 x 0,15 = R$ 18. Etapa 2 - Preço final: 120 - 18 = R$ 102. Pelo método do fator: 120 x 0,85 = R$ 102. Os dois caminhos levam à mesma resposta."
  ],
  warnings:["Não confunda o valor do desconto com o preço final. No exemplo, R$ 18 é a redução, enquanto R$ 102 é o preço após a redução."],
  check:["Explique como obter o preço final de R$ 260 com desconto de 5% sem fazer duas operações separadas."]
 },
 "acréscimos simples":{
  theory:[
   "Um acréscimo percentual aumenta o valor de referência. O adicional corresponde à base multiplicada pela taxa; o novo valor é a soma da base com esse adicional. Também é possível usar o fator multiplicativo (1 + taxa decimal).",
   "A relação entre fator e taxa permite fazer o raciocínio inverso: se o valor final é 1,08 vez o inicial, houve aumento de 8%. Essa forma é comum em reajustes de preço e crescimento de quantidades.",
   "Taxas sobre bases distintas não devem ser comparadas apenas pelo percentual. Um aumento de 10% aplicado a R$ 200 corresponde a R$ 20, enquanto o mesmo percentual sobre R$ 500 corresponde a R$ 50."
  ],
  worked:[
   "Problema: uma mensalidade de R$ 250 sofre reajuste de 8%.",
   "Etapa 1 - Taxa decimal: 8/100 = 0,08. Etapa 2 - Adicional: 250 x 0,08 = R$ 20. Etapa 3 - Valor final: R$ 270. Pelo fator: 250 x 1,08 = R$ 270."
  ],
  warnings:["Aplicar o fator 0,08 fornece somente o acréscimo, não o preço total. Para obter o valor reajustado diretamente, o fator correto é 1,08."],
  check:["Calcule um aumento de 6% sobre R$ 400 e diferencie o adicional do total atualizado."]
 },
 "aumentos sucessivos":{
  theory:[
   "Em aumentos sucessivos, cada taxa é aplicada ao valor resultante da etapa anterior. Por isso, a variação total não é a soma direta dos percentuais, exceto em situações particulares. A ferramenta correta é multiplicar os fatores de cada etapa.",
   "Se um preço sobe 10% e depois 10%, os fatores são 1,10 e 1,10. O fator conjunto é 1,21, que representa aumento acumulado de 21%, não 20%. O segundo aumento incide sobre uma base já maior.",
   "Quando as taxas são diferentes, o mesmo princípio vale: aumento de 5% seguido de aumento de 8% resulta em fator 1,05 x 1,08 = 1,134; a variação acumulada é 13,4%."
  ],
  worked:[
   "Problema: um serviço custa R$ 200 e sofre aumentos de 5% e 10%.",
   "Etapa 1 - Após 5%, o preço fica 200 x 1,05 = R$ 210. Etapa 2 - Após 10% sobre R$ 210, chega a 210 x 1,10 = R$ 231. Fator conjunto: 1,05 x 1,10 = 1,155. A variação total foi de 15,5%."
  ],
  warnings:["Somar 5% + 10% e aplicar 15% ao valor original resultaria em R$ 230, resposta incorreta para reajustes sequenciais."],
  check:["Mostre por que três aumentos de 10% não equivalem a aumento total de 30%."]
 },
 "descontos sucessivos":{
  theory:[
   "Quando há dois ou mais descontos, cada percentual reduz o valor já atualizado. O fator de um desconto de 10% é 0,90; o fator de 20% é 0,80. O fator combinado desses descontos é 0,90 x 0,80 = 0,72, ou seja, preço final equivalente a 72% do original.",
   "A redução acumulada, nesse caso, é 1 - 0,72 = 0,28 = 28%. Somar 10% e 20% e anunciar desconto de 30% seria incorreto, porque o segundo desconto incide sobre um preço menor.",
   "Uma situação importante: desconto de 20% seguido de aumento de 20% não restaura o preço inicial. Os fatores 0,80 e 1,20 produzem 0,96, isto é, 96% do valor original."
  ],
  worked:[
   "Problema: uma compra de R$ 500 recebe desconto de 12% e, no caixa, outro desconto de 5%.",
   "Etapa 1 - Primeiro desconto: 500 x 0,88 = R$ 440. Etapa 2 - Segundo desconto: 440 x 0,95 = R$ 418. Fator conjunto: 0,88 x 0,95 = 0,836. A redução acumulada foi de 16,4%, e o valor final é R$ 418."
  ],
  warnings:["Não desconte ambas as taxas diretamente sobre o valor original. Se uma oferta informa duas reduções, confirme a ordem e a base de incidência."],
  check:["Calcule o preço final após descontos consecutivos de 10% e 15% sobre R$ 200. Compare com um desconto único de 25%."]
 }
};
const cell:Record<string,DeepChapter>={
 "membrana plasmática":{
  theory:[
   "A membrana plasmática delimita a célula e controla a interação com o meio. Seu arranjo básico é uma bicamada de fosfolipídios, na qual regiões hidrofílicas se voltam para ambientes aquosos e regiões hidrofóbicas ficam voltadas para o interior da bicamada.",
   "Proteínas de membrana participam do transporte, da recepção de sinais e do reconhecimento celular. A seletividade não significa que a membrana seja totalmente impermeável: moléculas atravessam por diferentes mecanismos, dependendo de tamanho, carga e solubilidade."
  ],
  worked:["Ao comparar oxigênio e glicose, observe que o oxigênio pode atravessar a bicamada por difusão simples, enquanto a passagem de glicose frequentemente depende de transportadores específicos. O mecanismo depende do tipo celular."],
  warnings:["A membrana não é uma parede rígida. O modelo de mosaico fluido descreve sua organização dinâmica, com lipídios e proteínas que podem apresentar mobilidade."],
  check:["Liste duas funções da membrana além de delimitar a célula e relacione cada função a uma proteína possível."]
 },
 "citoplasma e organelas":{
  theory:[
   "O citoplasma compreende o citosol e as estruturas nele presentes. Em células eucarióticas, muitas funções ocorrem em compartimentos especializados, o que favorece a organização de reações químicas.",
   "Mitocôndrias participam de etapas da produção de ATP; ribossomos sintetizam proteínas; o retículo endoplasmático rugoso participa da produção e do processamento inicial de muitas proteínas; o complexo golgiense modifica, classifica e encaminha materiais."
  ],
  worked:["Uma célula que secreta grande quantidade de proteínas tende a possuir sistemas de síntese e transporte celular intensamente ativos. A sequência de participação de ribossomos, retículo endoplasmático e complexo golgiense ajuda a entender o processo."],
  warnings:["Nenhuma organela deve ser estudada isoladamente: uma atividade celular depende da integração de diversas estruturas."],
  check:["Descreva como a célula pode sintetizar e encaminhar uma proteína para secreção."]
 },
 "núcleo e dna":{
  theory:[
   "Em células eucarióticas, o núcleo contém grande parte do DNA. O envelope nuclear é formado por duas membranas e possui poros que regulam o trânsito de diferentes moléculas entre núcleo e citoplasma.",
   "O DNA armazena informação genética. A expressão gênica envolve processos como transcrição e tradução, pelos quais a informação é utilizada para produzir moléculas funcionais, incluindo proteínas."
  ],
  worked:["Durante a transcrição, uma sequência de DNA pode servir de molde para a síntese de RNA. Esse RNA pode participar da produção de proteínas no citoplasma."],
  warnings:["Nem todo DNA das células eucarióticas fica no núcleo: mitocôndrias e, em células fotossintetizantes, cloroplastos também podem conter material genético."],
  check:["Explique a diferença entre armazenar informação genética e utilizar essa informação para produzir proteínas."]
 }
};
const fractions:Record<string,DeepChapter>={
 "conceito de fração":{
 theory:["Uma fração a/b, com b diferente de zero, representa o quociente de a por b. Quando descreve partes de um inteiro, o denominador indica em quantas partes iguais o inteiro foi dividido e o numerador indica quantas foram consideradas.","A mesma fração pode representar uma medida, uma divisão ou uma razão. Por exemplo, 3/4 de litro é uma medida, enquanto dividir três pizzas igualmente entre quatro pessoas produz três quartos de pizza para cada pessoa.","Frações maiores que um representam mais de uma unidade. A interpretação depende da unidade de referência, que deve permanecer constante durante a comparação."],
 worked:["Divida duas barras iguais de chocolate em quatro partes cada. Cinco pedaços representam 5/4 de uma barra, isto é, uma barra inteira e mais um quarto.","Para verificar, divida 5 por 4: o quociente é 1,25, equivalente a uma unidade mais 0,25."],
 warnings:["Partes de tamanhos diferentes não podem ser contadas como se fossem frações iguais do inteiro."],
 check:["Represente 7/4 como número misto e explique qual é a unidade de referência."]
 },
 "frações equivalentes":{
 theory:["Duas frações são equivalentes quando representam o mesmo número racional. Multiplicar ou dividir numerador e denominador pelo mesmo número não nulo preserva o quociente.","Para verificar a equivalência entre a/b e c/d, com denominadores não nulos, compare os produtos a x d e b x c. A igualdade desses produtos é condição necessária e suficiente.","A equivalência permite escrever frações com denominadores comuns, simplificar resultados e comparar medidas sem alterar seu valor."],
 worked:["Compare 6/8 e 9/12. Os produtos cruzados são 6 x 12 = 72 e 8 x 9 = 72. Logo, são equivalentes.","Simplificando ambas, obtemos 3/4. Em uma reta numérica, ocupam exatamente o mesmo ponto."],
 warnings:["Somar o mesmo número ao numerador e ao denominador geralmente altera a fração."],
 check:["Verifique se 14/21 e 10/15 são equivalentes por dois métodos."]
 },
 "simplificação de frações":{
 theory:["Simplificar uma fração significa encontrar uma representação equivalente com numerador e denominador menores em valor absoluto. Para isso, dividimos ambos por um divisor comum positivo maior que um.","Uma fração é irredutível quando o máximo divisor comum entre os valores absolutos de numerador e denominador é um. Podemos chegar a essa forma em etapas ou dividir diretamente pelo máximo divisor comum.","A simplificação não é arredondamento: o valor permanece exatamente igual. Em resultados de operações, a forma irredutível facilita a interpretação."],
 worked:["Simplifique 42/56. O máximo divisor comum é 14. Dividindo os dois termos por 14, encontramos 3/4.","Verificação: 42 x 4 = 168 e 56 x 3 = 168. A igualdade confirma que não houve alteração de valor."],
 warnings:["Nunca divida somente um dos termos. O denominador não pode ser zero."],
 check:["Simplifique 84/126 e justifique por que o resultado é irredutível."]
 }
};
Object.assign(fractions,{
  "adição e subtração de frações": {
    "theory": [
      "Para somar ou subtrair frações, as parcelas precisam representar partes da mesma unidade e ter denominadores iguais. Quando os denominadores diferem, encontre um múltiplo comum e reescreva cada parcela como fração equivalente.",
      "O mínimo múltiplo comum reduz o tamanho dos números intermediários. Depois de igualar denominadores, opere somente os numeradores e simplifique o resultado."
    ],
    "worked": [
      "Calcule 2/3 + 1/4: o MMC de 3 e 4 é 12. Assim, 8/12 + 3/12 = 11/12. Para 2/3 − 1/4, obtenha 5/12."
    ],
    "warnings": [
      "Não some denominadores: 1/2 + 1/2 = 1, e não 2/4."
    ],
    "check": [
      "Calcule 5/6 − 1/4. Resposta: 10/12 − 3/12 = 7/12."
    ]
  },
  "multiplicação de frações": {
    "theory": [
      "Multiplicar frações significa aplicar uma proporção a outra quantidade. O produto de a/b por c/d é ac/bd, com denominadores não nulos.",
      "É possível simplificar fatores do numerador com fatores do denominador antes de multiplicar. Essa simplificação preserva o valor e facilita a conta."
    ],
    "worked": [
      "Calcule 3/4 de 2/5 de litro: 3/4 × 2/5 = 6/20 = 3/10 de litro."
    ],
    "warnings": [
      "Não é necessário igualar denominadores para multiplicar."
    ],
    "check": [
      "Calcule 7/9 × 3/14. Resposta: 1/6."
    ]
  },
  "divisão de frações": {
    "theory": [
      "Dividir por uma fração não nula equivale a multiplicar pelo seu inverso. O inverso de c/d é d/c, desde que c e d sejam diferentes de zero.",
      "A divisão pode indicar quantas porções de determinado tamanho cabem em uma quantidade. O resultado pode superar o dividendo quando o divisor positivo é menor que um."
    ],
    "worked": [
      "Quantas porções de 1/8 de litro cabem em 3/4 de litro? 3/4 ÷ 1/8 = 3/4 × 8 = 6 porções."
    ],
    "warnings": [
      "Inverta apenas o divisor. Divisão por zero não é definida."
    ],
    "check": [
      "Calcule 5/6 ÷ 10/9. Resposta: 5/6 × 9/10 = 3/4."
    ]
  },
  "comparação de frações": {
    "theory": [
      "Frações com denominadores positivos podem ser comparadas por produtos cruzados ou por denominadores comuns. Para denominadores iguais, basta comparar numeradores.",
      "A reta numérica oferece interpretação geométrica: o número mais à direita é maior. Para numeradores positivos iguais, o maior denominador representa uma fração menor."
    ],
    "worked": [
      "Compare 5/8 e 2/3: 5 × 3 = 15 e 2 × 8 = 16. Portanto, 5/8 é menor que 2/3."
    ],
    "warnings": [
      "Comparar apenas numeradores quando os denominadores diferem pode produzir conclusões erradas."
    ],
    "check": [
      "Ordene 1/2, 3/4 e 2/3. Resposta: 1/2, 2/3, 3/4."
    ]
  }
});
const equations:Record<string,DeepChapter>={
  "equação do primeiro grau": {
    "theory": [
      "Uma equação do primeiro grau em uma incógnita pode ser escrita como ax + b = 0, com a diferente de zero. Resolver significa encontrar o valor que torna a igualdade verdadeira.",
      "Aplicar a mesma operação aos dois membros preserva a igualdade. Isolando x, obtemos x = −b/a."
    ],
    "worked": [
      "Resolva 3x + 7 = 22. Subtraia 7 dos dois membros: 3x = 15. Divida por 3: x = 5. Confira: 3 × 5 + 7 = 22."
    ],
    "warnings": [
      "Ao dividir uma igualdade, o divisor deve ser diferente de zero."
    ],
    "check": [
      "Resolva 4x − 9 = 19. Resposta: x = 7."
    ]
  },
  "equação do segundo grau": {
    "theory": [
      "Uma equação quadrática tem forma ax² + bx + c = 0, com a diferente de zero. O discriminante Δ = b² − 4ac determina a quantidade de raízes reais.",
      "Quando Δ é positivo, existem duas raízes reais distintas; quando é zero, existe uma raiz real dupla. Se negativo, não existem raízes reais. A fórmula é x = (−b ± √Δ)/(2a)."
    ],
    "worked": [
      "Para x² − 5x + 6 = 0, Δ = 25 − 24 = 1. As raízes são (5 + 1)/2 = 3 e (5 − 1)/2 = 2. A fatoração (x − 2)(x − 3) confirma ambas."
    ],
    "warnings": [
      "Identifique os coeficientes com seus sinais e não esqueça o denominador 2a."
    ],
    "check": [
      "Resolva x² − 9 = 0. Resposta: x = 3 ou x = −3."
    ]
  }
};
const schoolEditorial=[
  {
    "subject": "Matemática",
    "title": "função afim",
    "chapter": {
      "theory": [
        "Uma função afim associa a cada x o valor ax+b. O coeficiente a representa a variação de y por unidade de x; b é a interseção com o eixo vertical."
      ],
      "worked": [
        "Para f(x)=2x+3, f(4)=11. O zero é obtido por 2x+3=0, portanto x=−1,5."
      ],
      "warnings": [
        "Não confunda o zero da função com o coeficiente linear."
      ],
      "check": [
        "Determine o zero de f(x)=3x−12. Resposta: 4."
      ]
    }
  },
  {
    "subject": "Física",
    "title": "lei de ohm",
    "chapter": {
      "theory": [
        "Em um resistor ôhmico mantido em condições físicas constantes, a diferença de potencial é proporcional à corrente: U=RI. A resistência é expressa em ohms."
      ],
      "worked": [
        "Um resistor de 20 Ω submetido a 10 V conduz 10/20=0,5 A. A potência dissipada é UI=5 W."
      ],
      "warnings": [
        "A relação linear não descreve todos os componentes elétricos."
      ],
      "check": [
        "Calcule a corrente em 30 Ω sob 12 V. Resposta: 0,4 A."
      ]
    }
  },
  {
    "subject": "Química",
    "title": "estrutura atômica",
    "chapter": {
      "theory": [
        "O número atômico Z corresponde ao número de prótons. O número de massa A é a soma de prótons e nêutrons. Em um átomo neutro, o número de elétrons é igual a Z."
      ],
      "worked": [
        "Um átomo com Z=17 e A=35 possui 17 prótons, 18 nêutrons e 17 elétrons quando neutro."
      ],
      "warnings": [
        "Não confunda número de massa com massa atômica média da tabela periódica."
      ],
      "check": [
        "Determine os nêutrons para Z=6 e A=14. Resposta: 8."
      ]
    }
  },
  {
    "subject": "Biologia",
    "title": "primeira lei de mendel",
    "chapter": {
      "theory": [
        "Os dois alelos de um gene segregam durante a formação dos gametas. Em um cruzamento monohíbrido com dominância completa, o genótipo heterozigoto apresenta o fenótipo dominante."
      ],
      "worked": [
        "No cruzamento Aa × Aa, os genótipos esperados são AA, Aa, Aa e aa. A proporção genotípica é 1:2:1 e a fenotípica é 3:1 sob dominância completa."
      ],
      "warnings": [
        "Dominância não significa maior frequência populacional."
      ],
      "check": [
        "Em Aa × aa, qual a probabilidade de aa? Resposta: 50%."
      ]
    }
  },
  {
    "subject": "Português",
    "title": "interpretação de texto",
    "chapter": {
      "theory": [
        "Interpretar um texto envolve distinguir informações explícitas de inferências sustentadas por pistas linguísticas. O contexto, a finalidade comunicativa e os conectivos orientam a leitura."
      ],
      "worked": [
        "Na frase 'Embora estivesse cansado, continuou estudando', embora introduz concessão: o cansaço não impediu a ação."
      ],
      "warnings": [
        "Não atribua ao autor opiniões que não encontram apoio no texto."
      ],
      "check": [
        "Identifique a relação em 'Estudou, portanto aprendeu'. Resposta: conclusão."
      ]
    }
  }
];
schoolEditorial.push(...[
  {
    "subject": "Matemática",
    "title": "função quadrática",
    "chapter": {
      "theory": [
        "A função quadrática f(x)=ax²+bx+c, com a≠0, tem gráfico parabólico. O sinal de a determina a concavidade; o discriminante determina as interseções reais com o eixo horizontal. O vértice tem abscissa −b/(2a)."
      ],
      "worked": [
        "Para f(x)=x²−6x+5, o vértice ocorre em x=3 e y=−4. As raízes são 1 e 5."
      ],
      "warnings": [
        "O vértice não é necessariamente uma raiz."
      ],
      "check": [
        "Encontre o mínimo de x²−4x+7. Resposta: 3."
      ]
    }
  },
  {
    "subject": "Matemática",
    "title": "função exponencial",
    "chapter": {
      "theory": [
        "Uma função exponencial f(x)=a^x tem base positiva diferente de 1. É crescente quando a>1 e decrescente quando 0<a<1. Seu domínio real é todo R e seus valores são positivos."
      ],
      "worked": [
        "Uma população inicial de 200 que dobra a cada período é P(t)=200·2^t. Após três períodos há 1600 indivíduos."
      ],
      "warnings": [
        "Crescimento exponencial não significa crescimento por incremento constante."
      ],
      "check": [
        "Resolva 3^x=81. Resposta: 4."
      ]
    }
  },
  {
    "subject": "Matemática",
    "title": "logaritmos",
    "chapter": {
      "theory": [
        "O logaritmo log_a(b) é o expoente ao qual a base a deve ser elevada para obter b. Exige a>0, a≠1 e b>0. O logaritmo de um produto é a soma dos logaritmos dos fatores positivos."
      ],
      "worked": [
        "log₂(32)=5 porque 2⁵=32. Para log₂(8·4), somamos 3+2=5."
      ],
      "warnings": [
        "O logaritmo de uma soma não é a soma dos logaritmos."
      ],
      "check": [
        "Calcule log₃(1/9). Resposta: −2."
      ]
    }
  },
  {
    "subject": "Matemática",
    "title": "progressão aritmética",
    "chapter": {
      "theory": [
        "Uma PA possui diferença constante r entre termos consecutivos. O termo geral é a_n=a_1+(n−1)r e a soma dos n primeiros termos é n(a_1+a_n)/2."
      ],
      "worked": [
        "Na PA 4,7,10,..., o décimo termo é 31 e a soma dos dez primeiros é 175."
      ],
      "warnings": [
        "O primeiro termo corresponde a n=1, não n=0."
      ],
      "check": [
        "Determine o oitavo termo da PA 2,7,12,... Resposta: 37."
      ]
    }
  },
  {
    "subject": "Matemática",
    "title": "progressão geométrica",
    "chapter": {
      "theory": [
        "Uma PG é definida pela multiplicação de cada termo por uma razão constante q. O termo geral é a_n=a_1 q^(n−1). Para q≠1, a soma finita é a_1(q^n−1)/(q−1)."
      ],
      "worked": [
        "Na PG 3,6,12,..., o quinto termo é 48 e a soma dos cinco primeiros é 93."
      ],
      "warnings": [
        "A razão é multiplicativa, não uma diferença."
      ],
      "check": [
        "Calcule o sexto termo de 2,6,18,... Resposta: 486."
      ]
    }
  },
  {
    "subject": "Matemática",
    "title": "teorema de pitágoras",
    "chapter": {
      "theory": [
        "Em um triângulo retângulo, a soma dos quadrados dos catetos é igual ao quadrado da hipotenusa. A hipotenusa fica oposta ao ângulo reto."
      ],
      "worked": [
        "Com catetos de 9 e 12 cm, a hipotenusa mede √(81+144)=15 cm."
      ],
      "warnings": [
        "Não aplique diretamente o teorema a triângulos sem ângulo reto."
      ],
      "check": [
        "Uma hipotenusa de 13 cm e um cateto de 5 cm determinam outro cateto de 12 cm."
      ]
    }
  },
  {
    "subject": "Matemática",
    "title": "probabilidade",
    "chapter": {
      "theory": [
        "Em um espaço amostral finito equiprovável, a probabilidade de um evento é a razão entre resultados favoráveis e possíveis. O complemento tem probabilidade 1−P(A)."
      ],
      "worked": [
        "Em dois lançamentos independentes de moeda justa, a chance de pelo menos uma cara é 1−1/4=3/4."
      ],
      "warnings": [
        "Não suponha equiprobabilidade sem justificar."
      ],
      "check": [
        "Em um dado justo, qual a chance de obter número maior que 4? Resposta: 1/3."
      ]
    }
  },
  {
    "subject": "Matemática",
    "title": "média mediana e moda",
    "chapter": {
      "theory": [
        "A média aritmética é a soma dos valores dividida pela quantidade. A mediana ocupa o centro dos dados ordenados, ou é a média dos dois centrais quando a quantidade é par. A moda é o valor de maior frequência."
      ],
      "worked": [
        "Para 2,3,3,8,14, a média é 6, a mediana é 3 e a moda é 3."
      ],
      "warnings": [
        "Ordene os dados antes de calcular a mediana."
      ],
      "check": [
        "Para 1,4,7,12, determine a mediana. Resposta: 5,5."
      ]
    }
  }
]);
schoolEditorial.push(...[
  {
    "subject": "Matemática",
    "title": "áreas de figuras planas",
    "chapter": {
      "theory": [
        "A área mede a extensão de uma superfície em unidades quadradas. Retângulos têm área bh, triângulos bh/2 e círculos πr²."
      ],
      "worked": [
        "Um terreno triangular de base 12 m e altura perpendicular 8 m tem área 48 m²."
      ],
      "warnings": [
        "Não confunda perímetro com área."
      ],
      "check": [
        "Área de círculo de raio 3: 9π."
      ]
    }
  },
  {
    "subject": "Matemática",
    "title": "geometria espacial",
    "chapter": {
      "theory": [
        "O volume de um prisma é a área da base multiplicada pela altura perpendicular. Pirâmides com mesma base e altura têm um terço desse volume."
      ],
      "worked": [
        "Uma caixa de 4 por 5 por 6 cm tem volume 120 cm³."
      ],
      "warnings": [
        "Converta todas as medidas para a mesma unidade."
      ],
      "check": [
        "Volume de cubo de aresta 5: 125 cm³."
      ]
    }
  },
  {
    "subject": "Matemática",
    "title": "razões trigonométricas",
    "chapter": {
      "theory": [
        "No triângulo retângulo, seno é cateto oposto sobre hipotenusa, cosseno é adjacente sobre hipotenusa e tangente é oposto sobre adjacente."
      ],
      "worked": [
        "Uma escada de 10 m inclinada a 30° em relação ao solo alcança 10 sen 30° = 5 m de altura."
      ],
      "warnings": [
        "Identifique os catetos em relação ao ângulo escolhido."
      ],
      "check": [
        "Se tan θ=3/4 e o adjacente mede 8, o oposto mede 6."
      ]
    }
  },
  {
    "subject": "Matemática",
    "title": "análise combinatória",
    "chapter": {
      "theory": [
        "O princípio multiplicativo conta escolhas sucessivas multiplicando o número de opções disponíveis em cada etapa. Permutações de n elementos distintos totalizam n!."
      ],
      "worked": [
        "Com 4 camisetas e 3 calças há 12 combinações de roupas."
      ],
      "warnings": [
        "Verifique se a ordem importa e se a repetição é permitida."
      ],
      "check": [
        "Quantas filas de 5 pessoas distintas? 120."
      ]
    }
  },
  {
    "subject": "Matemática",
    "title": "combinação simples",
    "chapter": {
      "theory": [
        "Escolher k elementos entre n distintos sem considerar a ordem produz C(n,k)=n!/[k!(n−k)!]."
      ],
      "worked": [
        "Uma comissão de 3 entre 5 pessoas pode ser formada de 5!/(3!2!)=10 maneiras."
      ],
      "warnings": [
        "Não conte a mesma comissão em ordens diferentes."
      ],
      "check": [
        "Escolha 2 entre 8: 28 maneiras."
      ]
    }
  },
  {
    "subject": "Matemática",
    "title": "variância e desvio padrão",
    "chapter": {
      "theory": [
        "A variância populacional é a média dos quadrados dos desvios em relação à média. O desvio padrão é sua raiz quadrada e tem a mesma unidade dos dados."
      ],
      "worked": [
        "Para 2,4,6, a média é 4, a variância populacional é 8/3 e o desvio padrão é √(8/3)."
      ],
      "warnings": [
        "A variância amostral usual divide por n−1, não n."
      ],
      "check": [
        "Dados 5,5,5: desvio padrão zero."
      ]
    }
  },
  {
    "subject": "Matemática",
    "title": "juros compostos",
    "chapter": {
      "theory": [
        "O montante de um capital C aplicado a uma taxa i por período durante n períodos é M=C(1+i)^n. Os juros acumulados são M−C."
      ],
      "worked": [
        "R$1000 a 10% por período durante dois períodos resultam em R$1210."
      ],
      "warnings": [
        "Taxa e prazo precisam usar a mesma unidade temporal."
      ],
      "check": [
        "R$200 a 5% por dois períodos: R$220,50."
      ]
    }
  },
  {
    "subject": "Matemática",
    "title": "sistemas de equações",
    "chapter": {
      "theory": [
        "Resolver um sistema significa encontrar valores que satisfazem simultaneamente todas as equações. Substituição e eliminação são métodos algébricos úteis."
      ],
      "worked": [
        "Para x+y=10 e x−y=2, somando obtemos 2x=12; logo x=6 e y=4."
      ],
      "warnings": [
        "Confira a solução em todas as equações."
      ],
      "check": [
        "Resolva x+y=7 e x−y=1: x=4, y=3."
      ]
    }
  }
]);
schoolEditorial.push(...[
  {
    "subject": "Física",
    "title": "potência elétrica",
    "chapter": {
      "theory": [
        "Potência elétrica é a energia transferida por unidade de tempo. Em corrente contínua, P=UI; em resistores ôhmicos também P=RI² e P=U²/R."
      ],
      "worked": [
        "Um aparelho de 1200 W ligado por meia hora consome 0,6 kWh."
      ],
      "warnings": [
        "Não confunda potência em watts com energia em watt-hora."
      ],
      "check": [
        "Um aparelho de 500 W ligado por 2 h consome 1 kWh."
      ]
    }
  },
  {
    "subject": "Física",
    "title": "associação de resistores",
    "chapter": {
      "theory": [
        "Em série, a corrente é comum e as resistências somam. Em paralelo, a tensão é comum e os inversos das resistências somam."
      ],
      "worked": [
        "Resistores de 6 Ω e 3 Ω em paralelo equivalem a 2 Ω; em série, a 9 Ω."
      ],
      "warnings": [
        "A resistência equivalente de resistores positivos em paralelo é menor que a menor resistência individual."
      ],
      "check": [
        "Dois resistores de 8 Ω em paralelo equivalem a 4 Ω."
      ]
    }
  },
  {
    "subject": "Física",
    "title": "calorimetria",
    "chapter": {
      "theory": [
        "Calor sensível altera a temperatura sem mudança de fase, segundo Q=mcΔT quando o calor específico é constante. Calor latente é Q=mL durante a mudança de fase."
      ],
      "worked": [
        "Aquecer 200 g de água em 10 °C, com c=1 cal/(g·°C), requer 2000 cal."
      ],
      "warnings": [
        "Não use calor sensível para descrever uma mudança de fase isotérmica."
      ],
      "check": [
        "100 g de água aquecidos em 5 °C absorvem 500 cal."
      ]
    }
  },
  {
    "subject": "Física",
    "title": "refração da luz",
    "chapter": {
      "theory": [
        "A refração decorre da mudança de velocidade da luz entre meios. A lei de Snell relaciona índices e ângulos medidos a partir da normal: n₁ sen θ₁=n₂ sen θ₂."
      ],
      "worked": [
        "Da região de índice 1 para índice 1,5, com incidência de 30°, sen θ₂=1/3, portanto θ₂≈19,5°."
      ],
      "warnings": [
        "Meça os ângulos a partir da normal, não da superfície."
      ],
      "check": [
        "Na incidência normal, o ângulo refratado é zero."
      ]
    }
  },
  {
    "subject": "Física",
    "title": "ondas",
    "chapter": {
      "theory": [
        "A frequência indica oscilações por segundo, o comprimento de onda é a distância entre pontos consecutivos de mesma fase e a velocidade é v=λf."
      ],
      "worked": [
        "Uma onda de 5 Hz com comprimento de 2 m propaga-se a 10 m/s."
      ],
      "warnings": [
        "A frequência não muda na passagem entre meios estacionários."
      ],
      "check": [
        "Para v=340 m/s e f=170 Hz, λ=2 m."
      ]
    }
  },
  {
    "subject": "Química",
    "title": "ligações químicas",
    "chapter": {
      "theory": [
        "Ligações iônicas envolvem atração entre íons de cargas opostas; covalentes envolvem compartilhamento de elétrons. Ligações metálicas apresentam elétrons deslocalizados."
      ],
      "worked": [
        "NaCl forma uma rede iônica; H₂ apresenta ligação covalente entre átomos de hidrogênio."
      ],
      "warnings": [
        "Compostos iônicos sólidos normalmente não conduzem corrente como quando fundidos."
      ],
      "check": [
        "Classifique a ligação em Cl₂: covalente."
      ]
    }
  },
  {
    "subject": "Química",
    "title": "estequiometria",
    "chapter": {
      "theory": [
        "Os coeficientes de uma equação balanceada expressam proporções molares. Converta massas em mols usando n=m/M antes de aplicar a proporção."
      ],
      "worked": [
        "Em 2H₂+O₂→2H₂O, 4 mol de H₂ consomem 2 mol de O₂ e produzem 4 mol de água, se houver reagente suficiente."
      ],
      "warnings": [
        "Não altere índices das fórmulas para balancear."
      ],
      "check": [
        "Para 3 mol de O₂, são necessários 6 mol de H₂."
      ]
    }
  },
  {
    "subject": "Química",
    "title": "soluções e concentração",
    "chapter": {
      "theory": [
        "A concentração em massa é C=m/V; a concentração molar é n/V, normalmente com volume em litros. Na diluição sem perda de soluto, C₁V₁=C₂V₂."
      ],
      "worked": [
        "Diluindo 100 mL de solução 2 mol/L até 400 mL, obtemos 0,5 mol/L."
      ],
      "warnings": [
        "Volume final não é necessariamente o volume de solvente adicionado."
      ],
      "check": [
        "10 g de soluto em 0,5 L de solução: 20 g/L."
      ]
    }
  },
  {
    "subject": "Química",
    "title": "ácidos e bases",
    "chapter": {
      "theory": [
        "Segundo Brønsted-Lowry, ácidos doam prótons e bases os recebem. Em soluções aquosas diluídas, pH≈−log₁₀[H₃O⁺]. A neutralidade da água pura corresponde a pH 7 a 25 °C."
      ],
      "worked": [
        "Uma solução com [H₃O⁺]=10⁻³ mol/L tem pH aproximadamente 3."
      ],
      "warnings": [
        "Força de um ácido não equivale à sua concentração."
      ],
      "check": [
        "Para [H₃O⁺]=10⁻⁵ mol/L, pH≈5."
      ]
    }
  },
  {
    "subject": "Química",
    "title": "termoquímica",
    "chapter": {
      "theory": [
        "A variação de entalpia a pressão constante corresponde ao calor trocado pelo sistema quando há apenas trabalho de expansão. Reações exotérmicas têm ΔH negativo; endotérmicas, positivo."
      ],
      "worked": [
        "Se uma reação libera 100 kJ por mol, dois mols na mesma proporção liberam 200 kJ."
      ],
      "warnings": [
        "Ao inverter uma reação, inverta o sinal de ΔH."
      ],
      "check": [
        "Se ΔH=+50 kJ, a reação é endotérmica."
      ]
    }
  }
]);
schoolEditorial.push(...[
  {
    "subject": "Biologia",
    "title": "fotossíntese",
    "chapter": {
      "theory": [
        "A fotossíntese converte energia luminosa em energia química. Nas plantas, as reações luminosas nos tilacoides produzem ATP e NADPH; o ciclo de Calvin utiliza esses produtos na fixação de carbono."
      ],
      "worked": [
        "Uma planta iluminada utiliza CO₂ e água na produção de compostos orgânicos; o oxigênio liberado provém da água."
      ],
      "warnings": [
        "Plantas também realizam respiração celular."
      ],
      "check": [
        "Onde ocorre o ciclo de Calvin? No estroma do cloroplasto."
      ]
    }
  },
  {
    "subject": "Biologia",
    "title": "respiração celular",
    "chapter": {
      "theory": [
        "A glicólise ocorre no citosol e converte glicose em piruvato. Em células eucarióticas aeróbias, etapas mitocondriais oxidam derivados do piruvato e produzem ATP por fosforilação oxidativa."
      ],
      "worked": [
        "Na cadeia respiratória aeróbia, o oxigênio atua como aceptor final de elétrons, contribuindo para a formação de água."
      ],
      "warnings": [
        "Não confunda respiração celular com ventilação pulmonar."
      ],
      "check": [
        "Onde ocorre a glicólise? No citosol."
      ]
    }
  },
  {
    "subject": "Biologia",
    "title": "mitose e meiose",
    "chapter": {
      "theory": [
        "A mitose conserva o número cromossômico das células-filhas. A meiose inclui duas divisões após uma replicação do DNA e reduz a ploidia, favorecendo a variabilidade genética."
      ],
      "worked": [
        "Uma célula diploide humana com 46 cromossomos pode originar células haploides com 23 cromossomos por meiose."
      ],
      "warnings": [
        "A duplicação do DNA não duplica imediatamente o número de cromossomos contado pelos centrômeros."
      ],
      "check": [
        "Em qual divisão meiótica se separam os homólogos? Meiose I."
      ]
    }
  },
  {
    "subject": "Biologia",
    "title": "cadeias alimentares",
    "chapter": {
      "theory": [
        "Produtores incorporam energia ao sistema por autotrofia; consumidores obtêm matéria e energia pela alimentação. Decompositores participam da reciclagem de nutrientes. A energia disponível tende a diminuir entre níveis tróficos."
      ],
      "worked": [
        "Na cadeia capim → gafanhoto → sapo, o gafanhoto é consumidor primário e o sapo é secundário."
      ],
      "warnings": [
        "Energia flui; matéria circula."
      ],
      "check": [
        "Qual o nível trófico do capim? Produtor."
      ]
    }
  },
  {
    "subject": "Biologia",
    "title": "seleção natural",
    "chapter": {
      "theory": [
        "A seleção natural resulta de diferenças hereditárias no sucesso reprodutivo em determinado ambiente. Ao longo das gerações, frequências de variantes podem mudar na população."
      ],
      "worked": [
        "Em uma população bacteriana com variantes resistentes, um antibiótico pode favorecer a reprodução relativa das resistentes sobreviventes."
      ],
      "warnings": [
        "Indivíduos não evoluem por necessidade; populações mudam ao longo das gerações."
      ],
      "check": [
        "A seleção natural exige variação hereditária? Sim, para produzir resposta evolutiva."
      ]
    }
  },
  {
    "subject": "Geografia",
    "title": "urbanização",
    "chapter": {
      "theory": [
        "Urbanização é o aumento da participação da população urbana na população total. Pode envolver migração, crescimento demográfico e reclassificação territorial. Infraestrutura e acesso a serviços são dimensões centrais da análise urbana."
      ],
      "worked": [
        "Uma cidade que cresce rapidamente sem expansão proporcional do saneamento pode apresentar maior desigualdade no acesso a serviços."
      ],
      "warnings": [
        "Crescimento absoluto da população urbana não é necessariamente aumento da taxa de urbanização."
      ],
      "check": [
        "Se 80 de 100 habitantes vivem em áreas urbanas, a taxa é 80%."
      ]
    }
  },
  {
    "subject": "Geografia",
    "title": "globalização",
    "chapter": {
      "theory": [
        "A globalização intensifica fluxos de mercadorias, capitais, informações e pessoas. Redes logísticas e digitais conectam territórios de maneira desigual, formando cadeias produtivas internacionais."
      ],
      "worked": [
        "Um celular pode ser projetado em um país, utilizar componentes de outros e ser montado em um terceiro."
      ],
      "warnings": [
        "Integração econômica não implica distribuição igualitária de benefícios."
      ],
      "check": [
        "Cite uma infraestrutura facilitadora: redes de telecomunicações."
      ]
    }
  },
  {
    "subject": "Geografia",
    "title": "cartografia e escalas",
    "chapter": {
      "theory": [
        "A escala expressa a relação entre distância no mapa e distância real em unidades iguais. Em 1:100.000, uma unidade no mapa representa 100.000 unidades no terreno."
      ],
      "worked": [
        "Em um mapa 1:50.000, 4 cm representam 200.000 cm, ou 2 km."
      ],
      "warnings": [
        "Escalas com denominadores menores representam áreas com maior detalhamento, em condições comparáveis."
      ],
      "check": [
        "Em 1:200.000, 3 cm representam 6 km."
      ]
    }
  },
  {
    "subject": "Geografia",
    "title": "dinâmica demográfica",
    "chapter": {
      "theory": [
        "O crescimento populacional resulta do saldo natural, nascimentos menos mortes, e do saldo migratório, entradas menos saídas. A estrutura etária ajuda a interpretar demandas por educação, trabalho e saúde."
      ],
      "worked": [
        "Com 120 nascimentos, 80 mortes, 30 entradas e 20 saídas, a população cresce em 50 pessoas."
      ],
      "warnings": [
        "Taxa de natalidade e número absoluto de nascimentos são medidas diferentes."
      ],
      "check": [
        "Se nascimentos e mortes se igualam e o saldo migratório é zero, o crescimento é zero."
      ]
    }
  },
  {
    "subject": "Geografia",
    "title": "recursos hídricos",
    "chapter": {
      "theory": [
        "Uma bacia hidrográfica reúne áreas que drenam para um sistema fluvial comum. Relevo, cobertura vegetal, solos e uso da terra influenciam infiltração e escoamento superficial."
      ],
      "worked": [
        "A impermeabilização urbana pode reduzir a infiltração e acelerar o escoamento, aumentando o risco de alagamentos."
      ],
      "warnings": [
        "Disponibilidade de água não equivale automaticamente a acesso à água potável."
      ],
      "check": [
        "Cite uma medida de redução do escoamento urbano: ampliar superfícies permeáveis."
      ]
    }
  }
]);
schoolEditorial.push(...[
  {
    "subject": "Português",
    "title": "concordância verbal",
    "chapter": {
      "theory": [
        "O verbo concorda em pessoa e número com o sujeito. Verbos impessoais, como haver no sentido de existir, permanecem na terceira pessoa do singular."
      ],
      "worked": [
        "Em 'Existem problemas', problemas é sujeito plural. Em 'Há problemas', haver é impessoal."
      ],
      "warnings": [
        "Não flexione haver existencial no plural."
      ],
      "check": [
        "Corrija 'Haviam dúvidas': Havia dúvidas."
      ]
    }
  },
  {
    "subject": "Português",
    "title": "crase",
    "chapter": {
      "theory": [
        "A crase indica a fusão da preposição a com o artigo feminino a ou determinados demonstrativos. A regência do termo anterior e a presença do artigo determinam sua ocorrência."
      ],
      "worked": [
        "Em 'Fui à escola', ir exige a preposição a e escola admite o artigo a."
      ],
      "warnings": [
        "Não use crase automaticamente antes de palavras femininas."
      ],
      "check": [
        "Complete 'Entreguei o livro ___ professora': à."
      ]
    }
  },
  {
    "subject": "Português",
    "title": "figuras de linguagem",
    "chapter": {
      "theory": [
        "Metáfora estabelece uma associação por semelhança implícita; metonímia substitui um termo por outro associado; hipérbole intensifica expressivamente uma ideia."
      ],
      "worked": [
        "Em 'A vida é uma viagem', há metáfora. Em 'Li Machado de Assis', há metonímia pelo uso do autor em lugar da obra."
      ],
      "warnings": [
        "Considere o contexto antes de classificar a expressão."
      ],
      "check": [
        "Em 'Chorei rios de lágrimas', predomina hipérbole."
      ]
    }
  },
  {
    "subject": "Português",
    "title": "coesão e coerência",
    "chapter": {
      "theory": [
        "Coesão reúne mecanismos linguísticos que conectam partes do texto, como pronomes e conectivos. Coerência diz respeito à construção de sentido compatível com o contexto e a organização das ideias."
      ],
      "worked": [
        "Em 'Ana estudou. Por isso, passou', o conectivo estabelece uma relação de consequência."
      ],
      "warnings": [
        "Um texto pode conter conectivos e ainda apresentar contradições."
      ],
      "check": [
        "Qual a relação expressa por 'contudo'? Oposição."
      ]
    }
  },
  {
    "subject": "História",
    "title": "revolução industrial",
    "chapter": {
      "theory": [
        "A industrialização iniciada na Grã-Bretanha no século XVIII envolveu mecanização, expansão fabril e transformações no trabalho. A urbanização e a formação de novas relações entre capital e trabalho acompanharam esse processo."
      ],
      "worked": [
        "A mecanização têxtil ampliou a produção e alterou a organização do trabalho, antes frequentemente doméstico."
      ],
      "warnings": [
        "Não trate a industrialização como processo simultâneo em todos os países."
      ],
      "check": [
        "Cite uma transformação social: expansão do trabalho assalariado fabril."
      ]
    }
  },
  {
    "subject": "História",
    "title": "revolução francesa",
    "chapter": {
      "theory": [
        "A Revolução Francesa iniciada em 1789 ocorreu em meio a crise fiscal, desigualdades jurídicas e conflitos políticos. Questionou privilégios do Antigo Regime e passou por diferentes fases institucionais."
      ],
      "worked": [
        "A Declaração dos Direitos do Homem e do Cidadão de 1789 afirmou princípios de liberdade e igualdade jurídica, embora sua aplicação histórica fosse limitada."
      ],
      "warnings": [
        "Não confunda o início da Revolução com a proclamação da República em 1792."
      ],
      "check": [
        "Em que ano começou a Revolução Francesa? 1789."
      ]
    }
  },
  {
    "subject": "História",
    "title": "brasil colonial",
    "chapter": {
      "theory": [
        "A colonização portuguesa articulou exploração econômica, ocupação territorial e administração metropolitana. A escravização indígena e africana marcou profundamente a sociedade colonial, que também apresentou resistências e diversidades regionais."
      ],
      "worked": [
        "A economia açucareira nordestina combinou grandes propriedades, produção exportadora e trabalho escravizado."
      ],
      "warnings": [
        "Não reduza toda a economia colonial à produção de açúcar."
      ],
      "check": [
        "Cite uma atividade econômica colonial além do açúcar: mineração."
      ]
    }
  },
  {
    "subject": "História",
    "title": "independência do brasil",
    "chapter": {
      "theory": [
        "A independência proclamada em 1822 relacionou-se à transferência da corte portuguesa em 1808 e às tensões com as Cortes de Lisboa. A separação política foi acompanhada por conflitos em diferentes províncias."
      ],
      "worked": [
        "A independência na Bahia consolidou-se militarmente em 2 de julho de 1823."
      ],
      "warnings": [
        "A independência não aboliu a escravidão nem eliminou desigualdades sociais."
      ],
      "check": [
        "Qual regime político foi estabelecido após a independência? Monarquia."
      ]
    }
  },
  {
    "subject": "História",
    "title": "era vargas",
    "chapter": {
      "theory": [
        "O período de 1930 a 1945 compreendeu Governo Provisório, Governo Constitucional e Estado Novo. A centralização política, a legislação trabalhista e a industrialização coexistiram com práticas autoritárias, sobretudo na ditadura instaurada em 1937."
      ],
      "worked": [
        "A CLT foi promulgada em 1943, consolidando normas trabalhistas."
      ],
      "warnings": [
        "Não confunda esse período com o mandato presidencial de 1951 a 1954."
      ],
      "check": [
        "Em que ano começou o Estado Novo? 1937."
      ]
    }
  },
  {
    "subject": "Inglês",
    "title": "simple present",
    "chapter": {
      "theory": [
        "O simple present expressa hábitos, fatos gerais e estados. Na terceira pessoa singular, verbos afirmativos geralmente recebem -s ou -es. Perguntas e negativas empregam do ou does, salvo construções como as do verbo be."
      ],
      "worked": [
        "She studies every day. Does she study every day? She does not study on Sundays."
      ],
      "warnings": [
        "Após does, use o verbo principal na forma base."
      ],
      "check": [
        "Complete 'He ___ English every day' (study): studies."
      ]
    }
  },
  {
    "subject": "Inglês",
    "title": "simple past",
    "chapter": {
      "theory": [
        "O simple past descreve ações ou estados situados no passado. Verbos regulares geralmente recebem -ed; irregulares têm formas próprias. Did introduz perguntas e negativas com o verbo principal na forma base."
      ],
      "worked": [
        "They went home yesterday. Did they go home yesterday?"
      ],
      "warnings": [
        "Não use went depois de did."
      ],
      "check": [
        "Complete 'She ___ a book yesterday' (buy): bought."
      ]
    }
  },
  {
    "subject": "Inglês",
    "title": "present perfect",
    "chapter": {
      "theory": [
        "O present perfect combina have ou has com o particípio passado. Pode expressar experiências, resultados presentes e situações iniciadas no passado que continuam relevantes."
      ],
      "worked": [
        "I have lived here since 2020 indica uma situação que começou em 2020 e continua até o presente."
      ],
      "warnings": [
        "Since indica ponto inicial; for indica duração."
      ],
      "check": [
        "Complete 'She ___ finished her work': has."
      ]
    }
  },
  {
    "subject": "Inglês",
    "title": "modal verbs",
    "chapter": {
      "theory": [
        "Verbos modais como can, must, should e may expressam capacidade, obrigação, conselho ou possibilidade. Normalmente são seguidos pela forma base do verbo sem to."
      ],
      "worked": [
        "You should study expressa conselho; You must study expressa obrigação."
      ],
      "warnings": [
        "Não acrescente -s ao modal na terceira pessoa."
      ],
      "check": [
        "Traduza 'She can swim': Ela sabe ou consegue nadar."
      ]
    }
  },
  {
    "subject": "Inglês",
    "title": "reading comprehension",
    "chapter": {
      "theory": [
        "Skimming identifica a ideia geral; scanning localiza informações específicas. Cognatos, conectivos e contexto ajudam a inferir significados sem traduzir cada palavra."
      ],
      "worked": [
        "Em 'Although it rained, the match continued', although sinaliza contraste entre chuva e continuidade da partida."
      ],
      "warnings": [
        "Cuidado com falsos cognatos: actually significa na verdade."
      ],
      "check": [
        "Qual técnica é adequada para localizar uma data? Scanning."
      ]
    }
  }
]);
const geometryEditorial:Record<string,DeepChapter>={
  "Pontos, retas e planos": {
    "theory": [
      "Na geometria euclidiana, ponto, reta e plano são conceitos primitivos: não são definidos a partir de objetos mais simples. Um ponto não possui dimensão, uma reta possui uma dimensão e um plano possui duas. Marcas feitas com lápis são representações físicas desses objetos ideais, e não os próprios objetos.",
      "Dois pontos distintos determinam uma única reta. Três pontos não colineares determinam um único plano. Se dois pontos de uma reta pertencem a um plano, toda a reta pertence a esse plano. Essas propriedades permitem construir figuras e justificar relações de incidência sem depender da aparência de um desenho.",
      "Retas coplanares distintas podem ser paralelas ou concorrentes. No espaço, também existem retas reversas, que não se encontram e não pertencem a um mesmo plano. A distinção é importante ao interpretar estruturas tridimensionais, pois duas retas que parecem cruzar em uma fotografia podem estar em profundidades diferentes."
    ],
    "worked": [
      "Considere os vértices A, B e C de um triângulo não degenerado. A e B determinam a reta AB; A e C determinam outra reta, AC. Ambas pertencem ao plano determinado pelos três vértices e se encontram em A.",
      "Em uma caixa retangular, duas arestas opostas de uma mesma face são paralelas. Uma aresta vertical e uma aresta horizontal de outra face podem ser reversas, desde que não compartilhem vértice nem plano."
    ],
    "warnings": [
      "Não confunda uma reta ilimitada com o segmento desenhado no papel. Três pontos colineares não determinam um plano único."
    ],
    "check": [
      "Explique por que dois pontos distintos determinam uma reta, mas não determinam um plano único."
    ]
  },
  "Segmentos e semirretas": {
    "theory": [
      "Um segmento AB é a parte da reta compreendida entre os pontos A e B, incluindo ambas as extremidades. Seu comprimento é uma grandeza não negativa, medida em unidades como centímetros ou metros. Trocar a ordem dos extremos não altera o segmento nem seu comprimento.",
      "Uma semirreta AB começa em A, passa por B e continua indefinidamente nessa direção. A semirreta BA tem outra origem e direção oposta. Duas semirretas de mesma origem e sentidos opostos formam uma reta completa. Essa distinção fundamenta a definição geométrica de ângulo.",
      "Se C está entre A e B, vale a adição de segmentos: AB = AC + CB. O ponto médio divide um segmento em duas partes de igual comprimento. Em uma reta numérica, a distância entre coordenadas a e b é o valor absoluto de b menos a, independentemente da ordem."
    ],
    "worked": [
      "Em uma régua, A está na posição 2 cm, B na posição 11 cm e C na posição 5 cm. Calculamos AB = 11 − 2 = 9 cm, AC = 5 − 2 = 3 cm e CB = 11 − 5 = 6 cm. A soma 3 + 6 confirma o comprimento total.",
      "O ponto médio de AB tem coordenada (2 + 11)/2 = 6,5 cm. A distância de cada extremo ao ponto médio é 4,5 cm."
    ],
    "warnings": [
      "A semirreta não possui comprimento finito. Não confunda coordenada de um ponto com distância entre dois pontos."
    ],
    "check": [
      "Determine o ponto médio de um segmento cujas extremidades estão nas coordenadas −4 e 8."
    ]
  },
  "Ângulos e medidas": {
    "theory": [
      "Um ângulo é determinado por duas semirretas com origem comum, chamada vértice. Sua medida descreve a abertura entre os lados, não o comprimento das semirretas desenhadas. Uma volta completa corresponde a 360 graus ou 2π radianos; meia volta corresponde a 180 graus ou π radianos.",
      "Ângulos agudos medem mais de zero e menos de 90 graus; retos medem 90 graus; obtusos ficam entre 90 e 180 graus; rasos medem 180 graus. Dois ângulos são complementares quando somam 90 graus e suplementares quando somam 180 graus. Ângulos opostos pelo vértice possuem medidas iguais.",
      "A conversão entre graus e radianos usa a relação 180° = π radianos. Multiplicar uma medida em graus por π/180 fornece radianos. A medida em radianos relaciona o comprimento de um arco ao raio da circunferência, sendo particularmente útil na trigonometria."
    ],
    "worked": [
      "Duas retas concorrentes formam um ângulo de 65°. O ângulo adjacente suplementar mede 180° − 65° = 115°. O ângulo oposto ao primeiro mede 65°, e o quarto mede 115°. A soma das quatro medidas é 360°.",
      "Para converter 60° em radianos, calculamos 60π/180 = π/3. Em uma circunferência de raio 6 cm, o arco correspondente mede 6π/3 = 2π cm."
    ],
    "warnings": [
      "Não confunda complementar com suplementar. Verifique se a calculadora está em graus ou radianos antes de calcular funções trigonométricas."
    ],
    "check": [
      "Calcule o suplemento de 38° e converta 90° em radianos."
    ]
  },
  "Triângulos": {
    "theory": [
      "Um triângulo é um polígono formado por três vértices não colineares e três segmentos. Na geometria plana euclidiana, seus ângulos internos somam 180 graus. Essa propriedade pode ser demonstrada traçando por um vértice uma reta paralela ao lado oposto e identificando ângulos alternos internos.",
      "Quanto aos lados, triângulos podem ser equiláteros, isósceles ou escalenos. Quanto aos ângulos, podem ser acutângulos, retângulos ou obtusângulos. A desigualdade triangular exige que cada lado seja menor que a soma dos outros dois; caso contrário, os segmentos não fecham uma figura triangular não degenerada.",
      "A área é metade do produto de uma base pela altura perpendicular correspondente. Em triângulos retângulos, o teorema de Pitágoras relaciona os catetos e a hipotenusa. A semelhança permite determinar comprimentos por proporcionalidade quando os ângulos correspondentes são iguais."
    ],
    "worked": [
      "Um triângulo possui ângulos de 40° e 60°. O terceiro mede 180° − 40° − 60° = 80°. Como todos são menores que 90°, o triângulo é acutângulo.",
      "Um triângulo retângulo tem catetos de 6 e 8 cm. A hipotenusa mede √(36 + 64) = 10 cm. Sua área é 6 × 8 / 2 = 24 cm². Os lados satisfazem a desigualdade triangular, pois 6 + 8 > 10."
    ],
    "warnings": [
      "A altura não é necessariamente um lado do triângulo. Pitágoras só se aplica diretamente a triângulos retângulos."
    ],
    "check": [
      "Verifique se segmentos de 3, 4 e 8 cm podem formar um triângulo. Justifique."
    ]
  },
  "Quadriláteros": {
    "theory": [
      "Quadriláteros simples possuem quatro lados e quatro vértices. Uma diagonal interna de um quadrilátero convexo o divide em dois triângulos, demonstrando que a soma dos ângulos internos é 360 graus. As propriedades particulares dependem do paralelismo, da igualdade de lados e das medidas angulares.",
      "Paralelogramos possuem dois pares de lados opostos paralelos. Retângulos são paralelogramos com quatro ângulos retos; losangos possuem quatro lados iguais; quadrados satisfazem simultaneamente as propriedades de retângulo e losango. As diagonais de um paralelogramo se cortam ao meio, mas não são necessariamente iguais nem perpendiculares.",
      "A área de um paralelogramo é base vezes altura perpendicular. A área do trapézio é a média das bases paralelas multiplicada pela altura. Para losangos, metade do produto das diagonais fornece a área. Essas fórmulas expressam decomposições ou rearranjos de figuras, e não apenas regras de memorização."
    ],
    "worked": [
      "Um trapézio possui bases de 12 e 8 cm e altura de 5 cm. Sua área é (12 + 8) × 5 / 2 = 50 cm². A média das bases é 10 cm, equivalente à base de um retângulo de mesma altura e área.",
      "Um retângulo de lados 6 e 8 cm tem área de 48 cm², perímetro de 28 cm e diagonal de 10 cm pelo teorema de Pitágoras. As unidades distinguem comprimento de área."
    ],
    "warnings": [
      "Nem todo losango é quadrado. A altura de um trapézio não deve ser confundida com o comprimento de seu lado inclinado."
    ],
    "check": [
      "Calcule a área de um losango cujas diagonais medem 10 e 14 cm."
    ]
  },
"Polígonos": {
  "theory": [
    "Um polígono simples é delimitado por uma sequência fechada de segmentos que se encontram apenas em extremidades consecutivas. Os encontros são vértices e os segmentos são lados. Uma diagonal liga dois vértices não consecutivos. Polígonos convexos contêm todo segmento que liga dois de seus pontos; os côncavos não satisfazem essa propriedade.",
    "Em um polígono convexo de n lados, traçar diagonais a partir de um vértice produz n − 2 triângulos. Portanto, a soma dos ângulos internos é (n − 2) × 180°. Cada vértice possui n − 3 diagonais possíveis; dividindo a contagem total por dois, obtemos n(n − 3)/2 diagonais.",
    "Um polígono regular tem lados e ângulos internos iguais. Cada ângulo interno mede (n − 2) × 180°/n. Ao percorrer o contorno de um polígono convexo, os ângulos externos de giro somam 360°, de modo que cada giro de um polígono regular mede 360°/n."
  ],
  "worked": [
    "Um hexágono convexo tem 6 − 2 = 4 triângulos na decomposição, logo seus ângulos internos somam 720°. Se regular, cada ângulo mede 120° e cada giro externo mede 60°.",
    "Um octógono possui 8 × 5/2 = 20 diagonais. A divisão por dois evita contar a mesma diagonal a partir de ambas as extremidades."
  ],
  "warnings": [
    "Não confunda número de diagonais a partir de um vértice com o total. Lados iguais, isoladamente, não garantem regularidade."
  ],
  "check": [
    "Calcule a soma dos ângulos internos de um decágono convexo: (10 − 2) × 180° = 1440°."
  ]
},
"Perímetro": {
  "theory": [
    "O perímetro mede o comprimento total do contorno de uma figura plana. Em polígonos, é obtido pela soma dos comprimentos dos lados externos, todos expressos na mesma unidade. Em figuras compostas, segmentos compartilhados entre partes internas não pertencem ao contorno exterior.",
    "Em um retângulo de dimensões a e b, o perímetro é 2(a + b); em um polígono regular de n lados de comprimento l, é n × l. Quando todas as dimensões lineares são multiplicadas por um fator k positivo, o perímetro também é multiplicado por k.",
    "Perímetro e área descrevem grandezas diferentes. Figuras de mesmo perímetro podem ter áreas distintas. Em problemas de cercamento, acabamento ou molduras, é necessário identificar se há aberturas, bordas internas ou trechos que não receberão material."
  ],
  "worked": [
    "Um terreno retangular de 12 m por 8 m tem perímetro 2(12 + 8) = 40 m. Se houver um portão de 3 m sem cerca, serão necessários 37 m de cerca.",
    "Dois retângulos de dimensões 2 × 8 e 4 × 6 têm perímetro 20, mas áreas 16 e 24 unidades quadradas, respectivamente."
  ],
  "warnings": [
    "Não multiplique base por altura para calcular perímetro. Converta centímetros e metros antes de somar."
  ],
  "check": [
    "Um hexágono regular de lado 4,5 cm possui perímetro 6 × 4,5 = 27 cm."
  ]
},
"Área de quadrados": {
  "theory": [
    "A área mede a extensão de uma região plana. Um quadrado de lado l pode ser decomposto em unidades quadradas; por isso sua área é l². Se o lado for expresso em centímetros, a área será expressa em centímetros quadrados, não em centímetros.",
    "A diagonal d divide o quadrado em dois triângulos retângulos congruentes. Pelo teorema de Pitágoras, d² = 2l², portanto a área também pode ser calculada por d²/2. Quando a área é conhecida, o lado é sua raiz quadrada positiva.",
    "Uma ampliação de fator k multiplica a área por k². A conversão de unidades segue o mesmo princípio: como um metro equivale a cem centímetros, um metro quadrado equivale a dez mil centímetros quadrados. Essa diferença é essencial em cálculos de revestimento."
  ],
  "worked": [
    "Uma placa quadrada de lado 30 cm tem área 900 cm², ou 0,09 m². Para cobrir 9 m² sem perdas, são necessárias 9/0,09 = 100 placas.",
    "Um quadrado de diagonal 10 cm tem área 100/2 = 50 cm² e lado √50 = 5√2 cm."
  ],
  "warnings": [
    "Dobrar o lado quadruplica a área. Não use a diagonal como se fosse o lado."
  ],
  "check": [
    "Um quadrado de área 81 m² tem lado √81 = 9 m e perímetro 36 m."
  ]
},
"Área de retângulos": {
  "theory": [
    "Um retângulo possui quatro ângulos retos e lados opostos de mesmo comprimento. Sua área corresponde ao produto de duas dimensões perpendiculares, base e altura. A fórmula pode ser interpretada como a quantidade de unidades quadradas organizadas em linhas e colunas.",
    "Para calcular áreas compostas, podemos dividir uma região em retângulos sem sobreposição e somar suas áreas, ou subtrair recortes de um retângulo maior. A escolha depende das medidas disponíveis e deve evitar contar uma mesma região duas vezes.",
    "Se apenas uma dimensão dobra, a área dobra; se ambas dobram, a área quadruplica. Em aplicações de pintura e revestimento, é necessário distinguir área geométrica, quantidade de material e perdas, que dependem do rendimento e do processo de instalação."
  ],
  "worked": [
    "Uma parede de 5 m por 3 m contém uma porta de 0,8 m por 2 m. A área a pintar é 15 − 1,6 = 13,4 m².",
    "Uma sala de 4,5 m por 3,2 m tem área 14,4 m². Com margem de compra de 10%, são necessários 15,84 m² de revestimento, antes de arredondar para embalagens inteiras."
  ],
  "warnings": [
    "Use dimensões perpendiculares e unidades compatíveis. Não confunda margem de material com área física."
  ],
  "check": [
    "Um retângulo de área 48 cm² e base 8 cm tem altura 48/8 = 6 cm."
  ]
},
"Área de triângulos": {
  "theory": [
    "A área de um triângulo é metade do produto de uma base pela altura perpendicular correspondente. Dois triângulos congruentes podem formar um paralelogramo de mesma base e altura, justificando a divisão por dois. Qualquer lado pode ser escolhido como base.",
    "A altura é a distância perpendicular entre o vértice oposto e a reta que contém a base. Em triângulos obtusângulos, o pé de algumas alturas fica fora da figura. Triângulos com mesma base e mesma altura têm áreas iguais, ainda que apresentem formas diferentes.",
    "Quando são conhecidos os três lados a, b e c de um triângulo não degenerado, a fórmula de Heron fornece a área √[s(s − a)(s − b)(s − c)], em que s = (a + b + c)/2. Quando dois lados e o ângulo entre eles são conhecidos, a área é ab sen(θ)/2."
  ],
  "worked": [
    "Um triângulo de base 12 cm e altura 7 cm tem área 12 × 7/2 = 42 cm². Deslocar o vértice paralelamente à base sem alterar a altura mantém essa área.",
    "Para lados 5, 5 e 6 cm, o semiperímetro é 8 cm. Pela fórmula de Heron, a área é √(8 × 3 × 3 × 2) = 12 cm²."
  ],
  "warnings": [
    "Não utilize um lado inclinado como altura sem verificar perpendicularidade. Na fórmula trigonométrica, use o ângulo compreendido entre os lados."
  ],
  "check": [
    "Um triângulo de área 30 cm² e base 10 cm tem altura 2 × 30/10 = 6 cm."
  ]
},
"Circunferência e círculo": {
  "theory": [
    "A circunferência é o conjunto dos pontos do plano situados a uma distância fixa r de um centro O. O círculo inclui a circunferência e sua região interior. O diâmetro passa pelo centro e mede 2r; uma corda une dois pontos da circunferência.",
    "O comprimento da circunferência é C = 2πr e a área do círculo é A = πr². O número π representa a razão constante entre comprimento e diâmetro. Se o raio dobra, o comprimento dobra e a área quadruplica.",
    "Um setor circular de ângulo central θ em graus ocupa a fração θ/360 da área total. O arco correspondente possui essa mesma fração do comprimento da circunferência. Essas relações permitem calcular regiões de discos e trajetórias curvas."
  ],
  "worked": [
    "Para raio 6 cm, C = 12π cm e A = 36π cm². Um setor de 60° tem área 36π/6 = 6π cm².",
    "Uma roda de diâmetro 70 cm percorre 70π cm por volta sem deslizamento; em dez voltas percorre 7π m."
  ],
  "warnings": [
    "Não confunda raio com diâmetro nem comprimento com área."
  ],
  "check": [
    "Determine a área de um círculo de diâmetro 10 cm: π × 5² = 25π cm²."
  ]
},
"Teorema de Pitágoras": {
  "theory": [
    "Em um triângulo retângulo, a hipotenusa é o lado oposto ao ângulo reto e os outros lados são catetos. O teorema afirma que a² + b² = c², com c representando a hipotenusa. Geometricamente, a soma das áreas dos quadrados construídos sobre os catetos iguala a área do quadrado sobre a hipotenusa.",
    "A recíproca também vale: se três comprimentos positivos formam um triângulo e o quadrado do maior lado é igual à soma dos quadrados dos outros dois, o triângulo é retângulo. Para encontrar um cateto, isolamos seu quadrado por subtração e tomamos a raiz positiva.",
    "O teorema permite calcular diagonais de retângulos, distâncias cartesianas e alturas em figuras decompostas em triângulos retângulos. É necessário identificar a perpendicularidade antes de aplicar a relação."
  ],
  "worked": [
    "Uma escada de 5 m apoiada a 3 m da parede alcança altura √(25 − 9) = 4 m, supondo parede perpendicular ao chão.",
    "Um retângulo de lados 9 e 12 cm tem diagonal √(81 + 144) = 15 cm."
  ],
  "warnings": [
    "Não some os catetos diretamente nem aplique a fórmula a qualquer triângulo."
  ],
  "check": [
    "Verifique os lados 7, 24 e 25: 49 + 576 = 625, portanto formam um triângulo retângulo."
  ]
},
"Semelhança de triângulos": {
  "theory": [
    "Triângulos semelhantes possuem ângulos correspondentes iguais e lados correspondentes proporcionais. A razão de semelhança k é o quociente entre comprimentos correspondentes, mantendo a mesma ordem em todas as comparações.",
    "Os critérios AA, LAL e LLL permitem demonstrar semelhança: dois ângulos correspondentes iguais; dois pares de lados proporcionais com ângulo compreendido igual; ou três pares de lados proporcionais. Congruência é o caso particular em que k = 1.",
    "Perímetros variam na razão k e áreas na razão k². A semelhança fundamenta medições indiretas de alturas, mapas e ampliações, desde que as hipóteses geométricas sejam satisfeitas."
  ],
  "worked": [
    "Triângulos de lados 3, 4, 5 e 6, 8, 10 são semelhantes por LLL, com k = 2; a área do maior é quatro vezes a do menor.",
    "Uma haste vertical de 1,5 m projeta sombra de 2 m. No mesmo instante, em terreno horizontal, uma árvore projeta sombra de 12 m. Pela semelhança, h/12 = 1,5/2, logo h = 9 m."
  ],
  "warnings": [
    "Não compare lados não correspondentes. A razão entre áreas não é a razão linear."
  ],
  "check": [
    "Se k = 3 e a área inicial é 8 cm², a nova área é 9 × 8 = 72 cm²."
  ]
},
"Escala geométrica": {
  "theory": [
    "Escala é a razão entre uma distância representada e a distância real correspondente, expressas na mesma unidade. Na escala 1:n, uma unidade no desenho corresponde a n unidades reais. Escalas maiores que 1 representam ampliações.",
    "Para recuperar a medida real, multiplique a medida desenhada por n; para produzir o desenho, divida a medida real por n. A escala gráfica permanece proporcional quando o desenho e sua barra são redimensionados juntos, ao contrário da indicação numérica original.",
    "Áreas e volumes variam com o quadrado e o cubo do fator linear, respectivamente. Em mapas, a escala pode sofrer distorções associadas à projeção; em plantas geométricas idealizadas, utiliza-se a razão uniforme indicada."
  ],
  "worked": [
    "Na escala 1:200, 4 cm representam 800 cm = 8 m. Uma sala real de 6 m aparece com 600/200 = 3 cm.",
    "Uma maquete em escala 1:10 possui área de base 25 cm²; a base real mede 2500 cm², ou 0,25 m²."
  ],
  "warnings": [
    "Converta unidades antes de aplicar a razão. Não use o fator linear diretamente para áreas."
  ],
  "check": [
    "Na escala 1:50 000, 6 cm representam 300 000 cm = 3 km."
  ]
},
"Sólidos geométricos": {
  "theory": [
    "Sólidos geométricos ocupam espaço tridimensional. Poliedros possuem faces poligonais planas, arestas e vértices; cilindros, cones e esferas apresentam superfícies curvas. Prismas têm duas bases poligonais congruentes e paralelas; pirâmides têm uma base e faces laterais triangulares que convergem para um vértice.",
    "Para poliedros convexos, a relação de Euler estabelece V − E + F = 2, em que V é o número de vértices, E o de arestas e F o de faces. A planificação de um poliedro organiza suas faces no plano sem alterar suas dimensões.",
    "Área superficial mede a extensão da fronteira do sólido em unidades quadradas, enquanto volume mede o espaço ocupado em unidades cúbicas. Prismas e cilindros têm volume igual à área da base vezes a altura perpendicular; pirâmides e cones têm um terço desse produto."
  ],
  "worked": [
    "Um cubo tem 8 vértices, 12 arestas e 6 faces: 8 − 12 + 6 = 2. Com aresta 3 cm, sua área total é 54 cm² e seu volume é 27 cm³.",
    "Uma pirâmide com base de área 30 cm² e altura 9 cm tem volume 30 × 9/3 = 90 cm³."
  ],
  "warnings": [
    "Não aplique a relação de Euler de poliedros convexos diretamente a qualquer superfície curva."
  ],
  "check": [
    "Um prisma triangular tem 6 vértices, 9 arestas e 5 faces: 6 − 9 + 5 = 2."
  ]
},
"Volume de paralelepípedos": {
  "theory": [
    "Um paralelepípedo retângulo possui três pares de faces retangulares opostas e dimensões mutuamente perpendiculares a, b e c. Seu volume é abc, pois cada camada de altura unitária contém uma quantidade de unidades cúbicas igual à área da base.",
    "Em um paralelepípedo oblíquo, o volume continua sendo área da base vezes altura perpendicular, mas o comprimento da aresta inclinada não substitui essa altura. Para o bloco retangular, a área superficial é 2(ab + ac + bc).",
    "Um litro corresponde a um decímetro cúbico, e um metro cúbico corresponde a mil litros. Em recipientes, a capacidade depende das dimensões internas; a espessura das paredes pode tornar o volume externo diferente do volume útil."
  ],
  "worked": [
    "Um reservatório interno de 80 cm × 50 cm × 40 cm possui 160 000 cm³ = 160 L de capacidade geométrica.",
    "Uma caixa de 3 × 4 × 5 cm possui volume 60 cm³ e área superficial 2(12 + 15 + 20) = 94 cm²."
  ],
  "warnings": [
    "Não misture unidades lineares nem use dimensões externas para calcular capacidade interna."
  ],
  "check": [
    "Uma caixa de base 24 cm² e volume 120 cm³ tem altura 120/24 = 5 cm."
  ]
},
"Volume de cilindros": {
  "theory": [
    "Um cilindro circular reto possui duas bases circulares congruentes e paralelas. Sua altura h é a distância perpendicular entre os planos das bases. Como a área de cada seção paralela à base é πr², o volume é V = πr²h.",
    "A superfície lateral de um cilindro reto, quando planificada, forma um retângulo de largura 2πr e altura h. Assim, sua área lateral é 2πrh e a área total de um cilindro fechado é 2πrh + 2πr².",
    "Mantendo a altura constante, duplicar o raio quadruplica o volume. Mantendo o raio constante, duplicar a altura duplica o volume. Em recipientes cilíndricos verticais, o volume do líquido é proporcional à altura preenchida, considerando seção interna constante."
  ],
  "worked": [
    "Um cilindro de raio 4 cm e altura 10 cm possui volume 160π cm³, aproximadamente 503 cm³.",
    "Um tanque com diâmetro interno de 1 m e altura útil de 2 m possui volume π × 0,5² × 2 = 0,5π m³, aproximadamente 1571 L."
  ],
  "warnings": [
    "Use o raio, não o diâmetro, na fórmula. Diferencie área lateral de volume."
  ],
  "check": [
    "Com raio 3 cm e volume 45π cm³, a altura é 45π/(9π) = 5 cm."
  ]
},
"Coordenadas cartesianas": {
  "theory": [
    "O plano cartesiano é formado por dois eixos perpendiculares orientados, x e y, que se encontram na origem. Um ponto é representado pelo par ordenado (x,y). Os quadrantes I, II, III e IV apresentam respectivamente sinais (+,+), (−,+), (−,−) e (+,−).",
    "A distância entre A(x₁,y₁) e B(x₂,y₂) é √[(x₂−x₁)² + (y₂−y₁)²], obtida pelo teorema de Pitágoras. O ponto médio tem coordenadas ((x₁+x₂)/2,(y₁+y₂)/2), calculadas pela média de cada componente.",
    "A inclinação de uma reta não vertical é a razão entre a variação vertical e a horizontal: m = (y₂−y₁)/(x₂−x₁). Retas verticais não possuem coeficiente angular finito. Essas relações conectam geometria, funções e interpretação de gráficos."
  ],
  "worked": [
    "Para A(−2,1) e B(4,9), a distância é √(36 + 64) = 10 e o ponto médio é (1,5).",
    "A reta pelos pontos (1,2) e (3,8) tem inclinação (8−2)/(3−1) = 3 e equação y = 3x − 1."
  ],
  "warnings": [
    "A ordem das coordenadas importa. Pontos sobre os eixos não pertencem a quadrantes."
  ],
  "check": [
    "Calcule a distância de (0,0) a (5,12): √(25 + 144) = 13."
  ]
}
};
const functionsEditorial:Record<string,DeepChapter>={
  "Relações entre grandezas": {
    "theory": [
      "Uma relação entre conjuntos A e B é um conjunto de pares ordenados (x,y), com x em A e y em B. Uma função de A em B exige que cada elemento de A esteja associado a exatamente um elemento de B. Entradas diferentes podem compartilhar a mesma saída.",
      "Grandezas diretamente proporcionais obedecem a y=kx, com razão constante para x diferente de zero. Grandezas inversamente proporcionais obedecem a y=k/x, com produto constante. Nem toda relação funcional apresenta proporcionalidade.",
      "A escolha das variáveis depende do fenômeno: a variável independente representa a entrada e a dependente representa a resposta. Uma tabela, um gráfico ou uma expressão algébrica podem representar a mesma função, desde que respeitem seu domínio."
    ],
    "worked": [
      "Se cada caderno custa R$ 7, o custo de n cadernos é C(n)=7n, com n inteiro não negativo. Cinco cadernos custam R$ 35.",
      "Uma tarefa de 24 horas de trabalho, dividida idealmente entre n trabalhadores igualmente produtivos, exige t(n)=24/n horas. Para seis trabalhadores, t=4 horas."
    ],
    "warnings": [
      "Uma relação que associa duas saídas distintas à mesma entrada não é função dessa entrada."
    ],
    "check": [
      "Os pares (1,3), (2,3), (3,5) definem função no domínio {1,2,3}, pois cada entrada tem uma única saída."
    ]
  },
  "Domínio e imagem": {
    "theory": [
      "O domínio contém as entradas permitidas de uma função; o contradomínio é o conjunto declarado de possíveis destinos e a imagem contém somente as saídas efetivamente atingidas. A imagem é subconjunto do contradomínio.",
      "Em funções reais definidas por expressões, denominadores não podem ser nulos e radicandos de raízes de índice par devem ser não negativos. Argumentos de logaritmos reais devem ser estritamente positivos. Restrições simultâneas devem ser intersectadas.",
      "O contexto pode restringir ainda mais o domínio matemático. Quantidades de objetos são inteiras não negativas, enquanto tempos e comprimentos podem assumir valores reais não negativos. A imagem depende tanto da expressão quanto do domínio escolhido."
    ],
    "worked": [
      "Para f(x)=√(x−3), o domínio real é [3,+∞) e a imagem é [0,+∞), pois x−3 deve ser não negativo.",
      "Para g(x)=1/(x−2), o domínio exclui 2 e a imagem exclui 0, já que nenhum numerador igual a 1 produz quociente nulo."
    ],
    "warnings": [
      "Não confunda imagem com contradomínio. Não exclua zero de um radicando de raiz quadrada."
    ],
    "check": [
      "Para f(x)=x² no domínio {−2,−1,0,1}, a imagem é {0,1,4}."
    ]
  },
  "Notação f(x)": {
    "theory": [
      "A expressão f(x) designa a saída da função f para a entrada x, e não uma multiplicação entre f e x. A letra usada para representar a entrada é arbitrária: f(t) pode descrever a mesma regra quando t pertence ao domínio.",
      "Para avaliar uma função, substitua todas as ocorrências da variável pelo valor indicado, utilizando parênteses quando a entrada for negativa ou uma expressão composta. A ordem das operações permanece válida após a substituição.",
      "Uma equação como f(x)=k solicita as entradas que produzem a saída k. Pode ter nenhuma, uma ou várias soluções. Já a avaliação f(k) solicita uma única saída, desde que k pertença ao domínio."
    ],
    "worked": [
      "Se f(x)=2x²−3x+1, então f(−2)=2(4)+6+1=15.",
      "Para g(x)=3x−4, g(a+1)=3(a+1)−4=3a−1. Resolver g(x)=8 fornece 3x=12, logo x=4."
    ],
    "warnings": [
      "Não interprete f(x+h) como f(x)+f(h) sem demonstrar essa propriedade."
    ],
    "check": [
      "Se f(x)=x²+2, calcule f(−3): 9+2=11."
    ]
  },
  "Tabelas de valores": {
    "theory": [
      "Uma tabela de função associa entradas às respectivas saídas e permite organizar cálculos, identificar padrões e construir pontos de um gráfico. Cada linha deve respeitar a mesma regra funcional e as unidades das grandezas.",
      "Quando as entradas estão igualmente espaçadas, diferenças constantes entre saídas são compatíveis com uma função afim. Diferenças de segunda ordem constantes e não nulas são compatíveis com uma função quadrática. Esses padrões sugerem modelos, mas uma tabela finita não determina uma função única sem hipóteses adicionais.",
      "Em aplicações, valores observados podem apresentar arredondamento ou erro experimental. A interpolação estima valores entre observações, enquanto a extrapolação estima fora do intervalo observado e exige maior cautela."
    ],
    "worked": [
      "Para f(x)=2x+1 e entradas −1,0,1,2, as saídas são −1,1,3,5. A diferença constante é 2 por unidade de entrada.",
      "Para g(x)=x² e entradas 0,1,2,3, as saídas são 0,1,4,9. As primeiras diferenças são 1,3,5 e as segundas são 2,2."
    ],
    "warnings": [
      "Não conclua que um padrão observado em poucos pontos vale para todas as entradas sem justificar o modelo."
    ],
    "check": [
      "Para f(x)=4x−2, as saídas em x=0,1,2 são −2,2,6."
    ]
  },
  "Plano cartesiano": {
    "theory": [
      "O gráfico de uma função real é o conjunto dos pontos (x,f(x)) para x pertencente ao domínio. O eixo horizontal representa a entrada e o vertical representa a saída. A escala de cada eixo deve ser interpretada antes de comparar valores.",
      "O teste da reta vertical verifica se uma curva representa uma função de x: nenhuma reta vertical pode interceptar o gráfico em mais de um ponto. Interseções com o eixo horizontal representam zeros da função; a interseção com o eixo vertical existe quando zero pertence ao domínio.",
      "O gráfico pode ser discreto, contínuo ou apresentar descontinuidades. Não se deve ligar pontos de um domínio discreto como se todas as entradas intermediárias fossem permitidas. Em funções definidas por partes, pontos abertos e fechados distinguem extremos excluídos e incluídos."
    ],
    "worked": [
      "Para f(x)=2x−4, os pontos (0,−4) e (2,0) determinam a reta; a raiz é 2.",
      "A circunferência x²+y²=4 não representa uma única função de x, pois x=0 corresponde a y=2 e y=−2."
    ],
    "warnings": [
      "Não confunda a escala gráfica com o valor numérico nem suponha continuidade sem verificar o domínio."
    ],
    "check": [
      "O ponto (3,7) pertence a y=2x+1, pois 2×3+1=7."
    ]
  },
  "Função constante": {
    "theory": [
      "Uma função constante associa a mesma saída c a todas as entradas de seu domínio: f(x)=c. Seu gráfico, quando o domínio é o conjunto dos reais, é uma reta horizontal. Em domínios discretos, o gráfico consiste apenas nos pontos permitidos.",
      "A imagem de uma função constante com domínio não vazio é o conjunto unitário {c}. Sua taxa de variação entre quaisquer entradas distintas é zero. Se c=0, todas as entradas são raízes; caso contrário, não existe raiz.",
      "Modelos constantes descrevem valores independentes da variável analisada, como uma tarifa fixa sem cobrança por consumo. A adequação do modelo depende das condições do problema, pois uma grandeza constante em certo intervalo pode variar fora dele."
    ],
    "worked": [
      "Uma assinatura custa R$ 35 por mês independentemente do número de acessos permitidos. A função do custo em relação aos acessos é C(n)=35.",
      "Para f(x)=−4, temos f(−10)=f(0)=f(20)=−4. A imagem é {−4} e não há raiz."
    ],
    "warnings": [
      "Não confunda saída constante com entrada constante. Uma função constante não é estritamente crescente nem estritamente decrescente."
    ],
    "check": [
      "Determine a imagem de f(x)=8 para x real: {8}."
    ]
  },
  "Função linear": {
    "theory": [
      "Na terminologia escolar brasileira, a função linear tem forma f(x)=ax, com a real. Quando a é diferente de zero, representa proporcionalidade direta entre entrada e saída. Seu gráfico no domínio real passa pela origem.",
      "O coeficiente a representa a taxa de variação constante. Para x diferente de zero, f(x)/x=a. Se a é positivo, a função é estritamente crescente; se negativo, é estritamente decrescente; se zero, coincide com a função nula.",
      "A propriedade f(kx)=kf(x) permite interpretar mudanças de escala. Em aplicações, as unidades do coeficiente correspondem à unidade da saída dividida pela unidade da entrada, como reais por quilograma."
    ],
    "worked": [
      "Um produto custa R$ 12/kg. C(m)=12m, portanto 2,5 kg custam R$ 30.",
      "Se f(4)=−12 e f é linear, a=−12/4=−3. Logo f(7)=−21."
    ],
    "warnings": [
      "Uma cobrança inicial não nula impede que o modelo seja linear nesse sentido estrito."
    ],
    "check": [
      "Se f(x)=5x, qual entrada produz 45? x=45/5=9."
    ]
  },
  "Função afim": {
    "theory": [
      "A função afim possui expressão f(x)=ax+b, com coeficientes reais. O coeficiente a indica a taxa de variação e b indica a saída em x=0, quando zero pertence ao domínio. Para domínio real, o gráfico é uma reta.",
      "Dados dois pontos com abscissas distintas, calculamos a pela razão entre diferenças de ordenadas e abscissas. Depois substituímos um dos pontos em y=ax+b para determinar b. Se a=0, a função é constante.",
      "Modelos afins descrevem situações com valor inicial e acréscimo constante por unidade. A expressão deve ser interpretada dentro do domínio pertinente: uma quantidade vendida pode ser inteira e não negativa, mesmo quando a reta matemática se estende indefinidamente."
    ],
    "worked": [
      "Uma corrida custa R$ 8 fixos mais R$ 2,50/km. C(d)=8+2,5d; para 6 km, C=23 reais.",
      "A reta passa por (2,7) e (5,16). Temos a=(16−7)/(5−2)=3 e b=7−6=1, logo f(x)=3x+1."
    ],
    "warnings": [
      "Não interprete b como taxa de variação. Verifique se a cobrança realmente cresce de modo constante."
    ],
    "check": [
      "Para f(x)=−2x+9, calcule f(3): −6+9=3."
    ]
  },
  "Coeficiente angular": {
    "theory": [
      "O coeficiente angular de uma reta não vertical é m=Δy/Δx, com Δx diferente de zero. Ele expressa a variação vertical por unidade de deslocamento horizontal e é constante ao longo da reta.",
      "Em y=ax+b, o coeficiente angular é a. Se a é positivo, a reta sobe da esquerda para a direita; se negativo, desce; se zero, é horizontal. Em eixos ortonormais, a inclinação em relação ao sentido positivo de x satisfaz m=tan(θ), para retas não verticais.",
      "Retas paralelas não verticais possuem coeficientes angulares iguais. Duas retas não verticais perpendiculares possuem produto dos coeficientes igual a −1. Uma reta vertical é perpendicular a uma horizontal, embora seu coeficiente angular não seja definido."
    ],
    "worked": [
      "Entre (−1,2) e (3,10), m=(10−2)/(3−(−1))=8/4=2.",
      "Uma reta perpendicular a y=4x+1 tem coeficiente −1/4. Se passa pela origem, sua equação é y=−x/4."
    ],
    "warnings": [
      "Mantenha a mesma ordem na subtração das coordenadas. Não atribua coeficiente zero a uma reta vertical."
    ],
    "check": [
      "Calcule a inclinação entre (2,5) e (6,−3): (−3−5)/(6−2)=−2."
    ]
  },
  "Raiz da função afim": {
    "theory": [
      "A raiz ou zero de uma função é uma entrada do domínio cuja saída vale zero. Para f(x)=ax+b com a diferente de zero, resolvemos ax+b=0 e obtemos x=−b/a.",
      "Graficamente, a raiz corresponde à abscissa da interseção com o eixo horizontal. A ordenada dessa interseção é zero. Se a=0 e b diferente de zero, não há raiz; se ambos são zero, todas as entradas são raízes.",
      "Em modelos econômicos, a raiz pode representar o ponto de equilíbrio de uma função lucro. Em outros contextos, pode indicar o instante em que uma quantidade se anula. A solução algébrica precisa pertencer ao domínio para ter significado aplicado."
    ],
    "worked": [
      "Para f(x)=3x−12, temos 3x=12 e x=4. A substituição confirma f(4)=0.",
      "Uma empresa tem lucro L(q)=15q−300 reais. O equilíbrio ocorre em q=20 unidades; abaixo disso, o modelo prevê prejuízo."
    ],
    "warnings": [
      "Não confunda a raiz com b. Não divida por a quando a=0."
    ],
    "check": [
      "Determine a raiz de f(x)=−5x+20: x=4."
    ]
  },
  "Crescimento e decrescimento": {
    "theory": [
      "Uma função é estritamente crescente em um intervalo quando x₁<x₂ implica f(x₁)<f(x₂). É estritamente decrescente quando x₁<x₂ implica f(x₁)>f(x₂). As definições não estritas admitem igualdade entre saídas.",
      "Para f(x)=ax+b, a diferença f(x₂)−f(x₁)=a(x₂−x₁) determina a monotonicidade. Como x₂−x₁ é positivo, o sinal de a determina o sinal da diferença: positivo indica crescimento estrito e negativo indica decrescimento estrito.",
      "Funções não afins podem apresentar diferentes comportamentos em intervalos distintos. Uma parábola com concavidade para cima decresce até seu vértice e cresce depois dele. O sinal da saída não determina se a função cresce ou decresce."
    ],
    "worked": [
      "Para f(x)=−3x+8, aumentar x de 1 para 4 reduz a saída de 5 para −4, uma variação de −9.",
      "A função g(x)=x² decresce em (−∞,0] e cresce em [0,+∞). Assim, g não é estritamente crescente em todo o domínio real."
    ],
    "warnings": [
      "Uma função pode ser crescente mesmo com valores negativos. Uma função constante não é estritamente monótona."
    ],
    "check": [
      "Classifique f(x)=7−2x: estritamente decrescente, pois a=−2."
    ]
  },
  "Função quadrática": {
    "theory": [
      "Uma função quadrática tem expressão f(x)=ax²+bx+c, com a diferente de zero. Seu gráfico é uma parábola cuja concavidade depende do sinal de a: para cima quando positivo e para baixo quando negativo. O coeficiente c determina a interseção com o eixo vertical.",
      "A forma canônica f(x)=a(x−h)²+k evidencia o vértice (h,k) e o eixo de simetria x=h. Completando o quadrado, obtemos h=−b/(2a) e k=f(h). A imagem é limitada inferiormente ou superiormente conforme a concavidade.",
      "Modelos quadráticos aparecem em áreas de retângulos com perímetro fixo e trajetórias idealizadas sob aceleração constante. O domínio físico deve ser analisado separadamente do domínio algébrico, que é o conjunto dos reais."
    ],
    "worked": [
      "Para f(x)=x²−6x+5, completamos o quadrado: (x−3)²−4. O vértice é (3,−4) e a imagem é [−4,+∞).",
      "Um retângulo de perímetro 20 m tem lados x e 10−x. Sua área é A(x)=−x²+10x, máxima em x=5, quando A=25 m²."
    ],
    "warnings": [
      "Se a=0, a expressão não é quadrática. Não confunda concavidade com sinal da função."
    ],
    "check": [
      "Para f(x)=−2x²+8, a concavidade é para baixo e o máximo é 8 em x=0."
    ]
  },
  "Vértice da parábola": {
    "theory": [
      "O vértice é o ponto de mudança de monotonicidade da parábola. Para f(x)=ax²+bx+c, sua abscissa é h=−b/(2a) e sua ordenada é k=f(h). O eixo de simetria é a reta vertical x=h.",
      "A forma f(x)=a(x−h)²+k demonstra que k é mínimo quando a>0 e máximo quando a<0, pois o quadrado nunca é negativo. Também podemos calcular k=−Δ/(4a), com Δ=b²−4ac.",
      "Em otimização aplicada, o vértice só fornece o extremo procurado se pertencer ao domínio admissível. Em um intervalo fechado, compare também os extremos do intervalo; para entradas inteiras, examine os inteiros admissíveis próximos ao vértice."
    ],
    "worked": [
      "Para f(x)=−x²+6x+2, h=3 e k=−9+18+2=11. O máximo é 11.",
      "Para f(x)=x²−8x+20 restrita a [0,3], o vértice x=4 está fora do domínio. A função decresce nesse intervalo e o mínimo ocorre em x=3, com valor 5."
    ],
    "warnings": [
      "Não troque as coordenadas do vértice nem esqueça o sinal negativo em −b/(2a)."
    ],
    "check": [
      "Determine o vértice de f(x)=2x²−8x+1: h=2 e k=−7."
    ]
  },
  "Zeros da função quadrática": {
    "theory": [
      "Os zeros de f(x)=ax²+bx+c são as soluções reais de ax²+bx+c=0. O discriminante Δ=b²−4ac determina quantas raízes reais distintas existem: duas se positivo, uma se zero e nenhuma se negativo.",
      "A fórmula resolutiva é x=(−b±√Δ)/(2a), quando Δ é não negativo. Fatoração e extração de raízes podem simplificar casos particulares. Quando existem duas raízes reais, a forma fatorada é a(x−x₁)(x−x₂).",
      "As raízes delimitam intervalos de sinal: com duas raízes distintas, a função tem o sinal de a fora do intervalo entre elas e sinal oposto dentro. Uma raiz dupla toca o eixo horizontal sem mudança de sinal."
    ],
    "worked": [
      "Para x²−5x+6=0, Δ=25−24=1. As raízes são (5±1)/2, isto é, 2 e 3.",
      "Para x²+4x+4=0, Δ=0 e x=−2. A expressão (x+2)² confirma que a função nunca é negativa."
    ],
    "warnings": [
      "Divida todo o numerador por 2a. Discriminante negativo não significa que a função não exista."
    ],
    "check": [
      "Resolva 2x²−8=0: x²=4, portanto x=−2 ou x=2."
    ]
  },
  "Função exponencial": {
    "theory": [
      "A função exponencial básica é f(x)=aˣ, com a>0 e a diferente de 1. Seu domínio é real e sua imagem é o conjunto dos reais positivos. O gráfico passa por (0,1) e possui assíntota horizontal y=0.",
      "Quando a>1, a função cresce estritamente; quando 0<a<1, decresce estritamente. Em intervalos unitários, a saída é multiplicada por a. Isso distingue crescimento exponencial de crescimento afim, que acrescenta uma quantidade constante.",
      "Um modelo N(t)=N₀aᵗ representa evolução multiplicativa com valor inicial N₀ positivo. Uma taxa percentual constante por período corresponde ao fator 1+r no crescimento ou 1−r no decaimento, com r escrito na forma decimal."
    ],
    "worked": [
      "Um capital de R$ 1000 cresce 2% por período, sem aportes: C(n)=1000(1,02)ⁿ. Após dois períodos, C=1040,40 reais.",
      "Uma quantidade inicial de 80 unidades cai pela metade a cada hora: N(t)=80(1/2)ᵗ. Após três horas, restam 10 unidades."
    ],
    "warnings": [
      "Não confunda taxa percentual com fator multiplicativo. Uma exponencial básica nunca atinge zero em tempo finito."
    ],
    "check": [
      "Calcule 200(1,1)²: 242."
    ]
  },
  "Função logarítmica": {
    "theory": [
      "O logaritmo logₐ(x) é o expoente y que satisfaz aʸ=x, com a>0, a diferente de 1 e x>0. A função logarítmica é inversa da exponencial de mesma base; seu domínio é positivo e sua imagem é real.",
      "As propriedades logₐ(uv)=logₐ(u)+logₐ(v), logₐ(u/v)=logₐ(u)−logₐ(v) e logₐ(uᵏ)=k logₐ(u) valem para argumentos positivos. A mudança de base permite calcular logₐ(x)=log_b(x)/log_b(a), com base b válida.",
      "O gráfico passa por (1,0) e possui assíntota vertical x=0. Cresce para a>1 e decresce para 0<a<1. Logaritmos são úteis para resolver equações exponenciais e representar grandezas que variam em várias ordens de magnitude."
    ],
    "worked": [
      "log₂(32)=5, pois 2⁵=32. Já log₂(1/8)=−3, pois 2⁻³=1/8.",
      "Para resolver 3ˣ=20, aplicamos logaritmos: x=log(20)/log(3), aproximadamente 2,73."
    ],
    "warnings": [
      "Não distribua logaritmo sobre uma soma. Verifique a positividade dos argumentos antes de resolver."
    ],
    "check": [
      "Resolva log₃(x−1)=2: x−1=9, logo x=10, que satisfaz o domínio."
    ]
  },
  "Interpretação de gráficos": {
    "theory": [
      "Interpretar um gráfico exige identificar variáveis, unidades, escalas e domínio representado. A altura de um ponto informa a saída, enquanto a inclinação descreve a variação da saída em relação à entrada. Essas informações não são equivalentes.",
      "A taxa média de variação entre dois pontos é Δy/Δx. Em um gráfico de posição versus tempo, essa razão representa velocidade média; em um gráfico de custo versus quantidade, representa custo adicional médio por unidade.",
      "Interseções, máximos, mínimos e intervalos de crescimento ajudam a interpretar fenômenos. Uma escala truncada pode exagerar diferenças visuais, e uma escala logarítmica transforma razões iguais em espaçamentos iguais. Observe sempre a legenda antes de concluir."
    ],
    "worked": [
      "Uma posição passa de 20 m a 80 m entre t=2 s e t=8 s. A velocidade média é (80−20)/(8−2)=10 m/s.",
      "Duas tarifas C₁(x)=20+2x e C₂(x)=10+4x se cruzam quando 20+2x=10+4x, isto é, x=5. Acima de cinco unidades, C₁ é menor."
    ],
    "warnings": [
      "Não confunda inclinação com altura. Um gráfico crescente não prova causalidade entre variáveis."
    ],
    "check": [
      "Se y passa de 12 a 6 enquanto x passa de 1 a 4, a taxa média é (6−12)/3=−2."
    ]
  },
  "Modelagem de problemas": {
    "theory": [
      "Modelar um problema consiste em selecionar variáveis, explicitar hipóteses e construir uma relação matemática que represente o fenômeno. Identifique unidades, valores iniciais, restrições e a pergunta antes de escolher a expressão.",
      "Uma taxa aditiva constante sugere modelo afim; um fator multiplicativo constante sugere exponencial; produtos de grandezas lineares podem produzir modelos quadráticos. A escolha deve ser justificada pelo mecanismo ou pelos dados, não apenas pela aparência de alguns pontos.",
      "Depois de resolver o modelo, interprete a resposta no contexto e verifique sua plausibilidade. Modelos têm limites: extrapolar além dos dados, ignorar restrições físicas ou tratar estimativas como certezas pode gerar conclusões incorretas."
    ],
    "worked": [
      "Uma fábrica tem custo fixo de R$ 500 e custo variável de R$ 8 por unidade, vendida a R$ 18. O lucro é L(q)=10q−500; o equilíbrio ocorre em 50 unidades.",
      "Uma população inicial de 400 cresce 5% ao ano sob hipótese de taxa constante. P(t)=400(1,05)ᵗ; após dois anos, o modelo prevê 441 indivíduos."
    ],
    "warnings": [
      "Não arredonde prematuramente. Declare hipóteses e não extrapole sem avaliar sua validade."
    ],
    "check": [
      "Uma conta tem tarifa fixa de R$ 12 e R$ 3 por unidade. Para 9 unidades, C(9)=12+27=39 reais."
    ]
  }
};
const operationsEditorial:Record<string,DeepChapter>={
  "Números naturais": {
    "theory": [
      "Os números naturais representam contagens e posições em sequências. Adotamos a convenção N={0,1,2,...}. Cada natural possui um sucessor obtido pela adição de uma unidade; somente zero não possui antecessor natural.",
      "O sistema decimal é posicional: cada algarismo contribui conforme sua posição, multiplicado por uma potência de dez. Assim, 4072 representa 4 milhares, 0 centenas, 7 dezenas e 2 unidades.",
      "A ordem dos naturais permite comparar quantidades na reta numérica. A adição e a multiplicação de naturais produzem naturais, mas a subtração e a divisão nem sempre permanecem nesse conjunto."
    ],
    "worked": [
      "O número 3058 é 3000+50+8; o zero preserva a posição das centenas.",
      "Entre 98 e 102 existem três naturais: 99, 100 e 101."
    ],
    "warnings": [
      "Não confunda algarismo com número. A inclusão do zero depende da convenção adotada."
    ],
    "check": [
      "Decomponha 6204: 6000+200+4."
    ]
  },
  "Adição": {
    "theory": [
      "A adição combina parcelas em uma soma. Nos naturais, pode representar reunião de grupos disjuntos ou acréscimo de quantidade. Na reta numérica, adicionar um natural corresponde a deslocar-se para a direita.",
      "A adição é comutativa e associativa: a+b=b+a e (a+b)+c=a+(b+c). Zero é o elemento neutro. Essas propriedades permitem reorganizar parcelas para facilitar cálculos mentais.",
      "No algoritmo decimal, alinham-se unidades, dezenas e centenas. Quando uma coluna totaliza dez ou mais, reagrupam-se dez unidades daquela ordem em uma unidade da ordem seguinte."
    ],
    "worked": [
      "48+37: unidades 8+7=15; registramos 5 e transportamos uma dezena. Dezenas 4+3+1=8. Resultado 85.",
      "198+47=200+45=245, compensando o acréscimo de dois na primeira parcela."
    ],
    "warnings": [
      "Alinhe as ordens decimais e não esqueça os reagrupamentos."
    ],
    "check": [
      "Calcule 275+168: 443."
    ]
  },
  "Subtração": {
    "theory": [
      "A subtração calcula diferença, retirada ou complemento. Em a−b=c, a é o minuendo, b o subtraendo e c a diferença. A relação inversa é c+b=a.",
      "A subtração não é comutativa nem associativa. Nos naturais, a diferença permanece natural somente quando o minuendo é maior ou igual ao subtraendo. Nos inteiros, resultados negativos são permitidos.",
      "No algoritmo decimal, quando uma ordem do minuendo não possui unidades suficientes, troca-se uma unidade da ordem superior por dez da ordem inferior. O valor total do minuendo permanece inalterado."
    ],
    "worked": [
      "502−178: reagrupamos uma centena em dez dezenas e uma dezena em dez unidades. Calculamos 12−8=4, 9−7=2 e 4−1=3, obtendo 324.",
      "Para 1000−397, calculamos 1000−400+3=603. A verificação é 603+397=1000."
    ],
    "warnings": [
      "Não subtraia sempre o menor algarismo do maior em cada coluna."
    ],
    "check": [
      "Calcule 804−269: 535; confira 535+269=804."
    ]
  },
  "Multiplicação": {
    "theory": [
      "A multiplicação de naturais representa grupos de mesma quantidade e pode ser visualizada por arranjos retangulares. Em a×b=c, a e b são fatores e c é o produto.",
      "A multiplicação é comutativa, associativa e distributiva em relação à adição. A identidade é 1 e qualquer número multiplicado por zero resulta em zero. A distributividade fundamenta a decomposição de fatores.",
      "No algoritmo decimal, cada algarismo de um fator gera um produto parcial ponderado pela sua posição. Multiplicar por uma dezena equivale a multiplicar por dez; os produtos parciais são então somados."
    ],
    "worked": [
      "24×13=24×(10+3)=240+72=312.",
      "Uma caixa contém 18 pacotes de 12 peças. O total é 18×12=216 peças."
    ],
    "warnings": [
      "Não some fatores no lugar de multiplicá-los. Respeite o valor posicional dos produtos parciais."
    ],
    "check": [
      "Calcule 36×25: 36×100/4=900."
    ]
  },
  "Divisão exata": {
    "theory": [
      "A divisão exata de naturais reparte uma quantidade em grupos iguais sem sobra. Também pode determinar quantos grupos de tamanho conhecido cabem em uma quantidade. Em a÷b=q, com b positivo, vale a=bq.",
      "A divisão é inversa da multiplicação, mas não é comutativa. Dividir por 1 preserva o número; dividir zero por um número não nulo resulta em zero. A divisão por zero não é definida.",
      "Para verificar uma divisão exata, multiplique divisor e quociente. Em situações contextualizadas, identifique se a resposta representa quantidade por grupo ou número de grupos, pois a unidade depende da pergunta."
    ],
    "worked": [
      "Distribuir 144 lápis entre 12 alunos fornece 144÷12=12 lápis por aluno.",
      "Com 144 lápis em caixas de 8, são necessárias 144÷8=18 caixas. A verificação é 18×8=144."
    ],
    "warnings": [
      "Não inverta dividendo e divisor. Não divida por zero."
    ],
    "check": [
      "Calcule 225÷15: 15, pois 15×15=225."
    ]
  },
  "Divisão com resto": {
    "theory": [
      "Na divisão euclidiana de um natural a por um natural positivo b, existem quociente q e resto r únicos tais que a=bq+r e 0≤r<b. O quociente informa quantos grupos completos cabem no dividendo.",
      "O resto deve ser estritamente menor que o divisor; caso contrário, ainda seria possível formar outro grupo completo. Quando r=0, a divisão é exata e b é divisor de a.",
      "A interpretação do resto depende do problema. Para contar caixas completas, usa-se o quociente; para acomodar todos os objetos, acrescenta-se uma caixa quando há resto; para calcular sobras, usa-se diretamente r."
    ],
    "worked": [
      "83÷7 fornece q=11 e r=6, pois 7×11+6=83.",
      "Para transportar 83 pessoas em veículos de sete lugares, são necessários 12 veículos, embora o quociente inteiro seja 11."
    ],
    "warnings": [
      "Não aceite resto igual ou maior que o divisor. Não arredonde automaticamente sem interpretar o contexto."
    ],
    "check": [
      "Determine quociente e resto de 157÷12: q=13 e r=1."
    ]
  },
  "Ordem das operações": {
    "theory": [
      "Expressões numéricas seguem uma hierarquia para que a mesma escrita tenha interpretação consistente. Resolvem-se agrupamentos, depois potências e raízes, multiplicações e divisões, e finalmente adições e subtrações.",
      "Operações de mesma prioridade, como multiplicação e divisão, são executadas da esquerda para a direita na notação usual. Parênteses modificam a ordem e barras de fração agrupam numerador e denominador.",
      "O sinal negativo antes de uma potência merece atenção: −3² significa −(3²), enquanto (−3)² eleva a base negativa ao quadrado. A escrita explícita dos agrupamentos evita ambiguidades."
    ],
    "worked": [
      "18÷3×2=6×2=12; não se calcula 3×2 primeiro.",
      "5+2(7−3)²=5+2×16=37."
    ],
    "warnings": [
      "Multiplicação não tem prioridade sobre divisão. Não ignore parênteses ou barras de fração."
    ],
    "check": [
      "Calcule 24÷(2+4)+3²: 4+9=13."
    ]
  },
  "Números inteiros": {
    "theory": [
      "O conjunto dos inteiros Z reúne naturais, seus opostos negativos e zero. Na reta numérica, números à esquerda são menores que números à direita. O oposto de a é −a e a soma de ambos é zero.",
      "O módulo |a| representa a distância de a à origem, sendo sempre não negativo. Dois inteiros opostos têm o mesmo módulo, mas ocupam posições diferentes, exceto zero.",
      "Inteiros descrevem saldos, temperaturas e deslocamentos orientados. A adição, subtração e multiplicação são fechadas em Z, mas a divisão de inteiros nem sempre resulta em inteiro."
    ],
    "worked": [
      "Uma temperatura de −4 °C sobe 9 °C e chega a 5 °C.",
      "Um saldo de −80 reais recebe 120 reais: −80+120=40 reais."
    ],
    "warnings": [
      "Entre negativos, o maior módulo corresponde ao menor número."
    ],
    "check": [
      "Ordene −7, 2, 0, −3: −7, −3, 0, 2."
    ]
  },
  "Soma com sinais": {
    "theory": [
      "Somar um inteiro positivo desloca a posição para a direita na reta numérica; somar um negativo desloca para a esquerda. O zero não altera a posição.",
      "Parcelas de mesmo sinal têm módulos somados e conservam o sinal. Para sinais diferentes, subtraímos o menor módulo do maior e usamos o sinal da parcela de maior módulo. Módulos iguais com sinais opostos resultam em zero.",
      "Subtrair um inteiro equivale a somar seu oposto: a−b=a+(−b). A propriedade associativa permite agrupar parcelas positivas e negativas separadamente para simplificar expressões."
    ],
    "worked": [
      "−12+7=−5, pois 12−7=5 e o maior módulo é negativo.",
      "−8−(−13)=−8+13=5; subtrair uma dívida pode representar aumento de saldo."
    ],
    "warnings": [
      "Não aplique a regra de sinais da multiplicação à adição."
    ],
    "check": [
      "Calcule −15+6−(−4): −15+6+4=−5."
    ]
  },
  "Multiplicação com sinais": {
    "theory": [
      "O produto de dois inteiros não nulos é positivo quando os sinais são iguais e negativo quando são diferentes. O módulo do produto é o produto dos módulos dos fatores.",
      "A distributividade justifica a regra: 0=(−a)(b−b)=(−a)b+(−a)(−b), portanto o segundo produto é o oposto do primeiro. Para vários fatores não nulos, uma quantidade par de negativos produz sinal positivo e uma quantidade ímpar produz sinal negativo.",
      "A divisão exata de inteiros não nulos segue a mesma regra de sinais. Se algum fator for zero, o produto é zero independentemente dos demais sinais; divisão por zero continua indefinida."
    ],
    "worked": [
      "(−6)×3=−18; (−6)×(−3)=18.",
      "(−2)×(−3)×(−4)=6×(−4)=−24."
    ],
    "warnings": [
      "Conte os fatores negativos, não os símbolos de subtração presentes em outras operações."
    ],
    "check": [
      "Calcule (−48)÷(−6)×(−2): 8×(−2)=−16."
    ]
  },
  "Potenciação": {
    "theory": [
      "Para expoente natural positivo n, a potência aⁿ representa o produto de n fatores iguais a a. A base indica o fator repetido e o expoente indica quantas vezes ele aparece. Para a não nulo, a⁰=1.",
      "Potências de mesma base são multiplicadas somando expoentes e divididas subtraindo expoentes, desde que a base seja não nula na divisão. Na potência de potência, multiplicamos os expoentes: (aᵐ)ⁿ=aᵐⁿ.",
      "Expoentes inteiros negativos representam recíprocos: a⁻ⁿ=1/aⁿ para a não nulo. Bases negativas entre parênteses produzem resultados positivos com expoentes pares e negativos com expoentes ímpares."
    ],
    "worked": [
      "2³×2⁴=2⁷=128.",
      "(−3)²=9, mas −3²=−9. Além disso, 2⁻³=1/8."
    ],
    "warnings": [
      "Não some expoentes em uma soma de potências. Não trate 0⁰ como regra universal."
    ],
    "check": [
      "Simplifique (5²)³÷5⁴: 5⁶÷5⁴=5²=25."
    ]
  },
  "Radiciação": {
    "theory": [
      "A raiz quadrada principal √a de um real não negativo a é o único real não negativo cujo quadrado é a. A raiz cúbica existe para todo real e preserva o sinal do radicando.",
      "Para índices pares, o radicando real deve ser não negativo; para índices ímpares, pode ser negativo. A identidade √(a²)=|a| vale para todo real a, pois a raiz principal não pode ser negativa.",
      "Radicais podem ser simplificados extraindo fatores que são potências perfeitas. Para a e b não negativos, √(ab)=√a√b. A raiz de uma soma, em geral, não é a soma das raízes."
    ],
    "worked": [
      "√72=√(36×2)=6√2.",
      "√(−5)²=5, enquanto a raiz cúbica de −27 é −3."
    ],
    "warnings": [
      "Diferencie √49=7 da equação x²=49, que possui soluções −7 e 7."
    ],
    "check": [
      "Simplifique √98: √(49×2)=7√2."
    ]
  },
  "Múltiplos e divisores": {
    "theory": [
      "Um inteiro m é múltiplo de um inteiro positivo d quando m=dk para algum inteiro k. Nesse caso, d divide m sem resto. Todo inteiro positivo divide zero, mas zero não é divisor de um número positivo.",
      "Critérios de divisibilidade simplificam testes: por 2, último algarismo par; por 3 ou 9, soma dos algarismos divisível por 3 ou 9; por 5, final 0 ou 5; por 10, final 0.",
      "O máximo divisor comum (MDC) é o maior divisor positivo comum a dois inteiros positivos. O mínimo múltiplo comum (MMC) é o menor múltiplo positivo comum. Ambos podem ser calculados por fatoração prima, usando respectivamente os menores e maiores expoentes dos fatores."
    ],
    "worked": [
      "Divisores positivos de 18: 1,2,3,6,9,18. Os múltiplos positivos iniciais de 18 são 18,36,54.",
      "12=2²×3 e 18=2×3²; MDC=2×3=6 e MMC=2²×3²=36."
    ],
    "warnings": [
      "Não confunda a lista finita de divisores positivos com a lista infinita de múltiplos."
    ],
    "check": [
      "Calcule MDC e MMC de 8 e 12: MDC=4 e MMC=24."
    ]
  },
  "Números primos": {
    "theory": [
      "Um número primo é um natural maior que 1 com exatamente dois divisores positivos distintos: 1 e ele próprio. Números maiores que 1 que não são primos são compostos. Zero e um não pertencem a nenhuma dessas duas classes.",
      "O número 2 é o único primo par, pois qualquer par maior que 2 possui o divisor adicional 2. Para testar se n>1 é primo, basta verificar divisibilidade pelos primos menores ou iguais a √n: qualquer fatoração composta possui pelo menos um fator nessa faixa.",
      "O teorema fundamental da aritmética afirma que todo inteiro maior que 1 admite fatoração em primos única, desconsiderando a ordem. Essa decomposição auxilia no cálculo de MDC, MMC e simplificação de frações."
    ],
    "worked": [
      "Para testar 29, verificamos 2,3,5, pois √29 está entre 5 e 6. Nenhum divide 29; portanto é primo.",
      "84=2×42=2²×21=2²×3×7."
    ],
    "warnings": [
      "O número 1 não é primo. Ser ímpar não garante primalidade."
    ],
    "check": [
      "Classifique 91: composto, pois 91=7×13."
    ]
  },
  "Frações e operações": {
    "theory": [
      "Uma fração a/b, com b diferente de zero, representa o quociente entre numerador e denominador. Frações equivalentes representam o mesmo número racional: multiplicar ou dividir ambos os termos pelo mesmo inteiro não nulo preserva seu valor.",
      "Para adicionar ou subtrair frações, converta-as para um denominador comum, preferencialmente o MMC dos denominadores positivos. Na multiplicação, multiplique numeradores e denominadores; na divisão por fração não nula, multiplique pelo seu inverso.",
      "A simplificação utiliza divisores comuns do numerador e denominador. Em problemas de partes de uma quantidade, multiplicar pela fração permite calcular a parcela, desde que a unidade de referência seja identificada."
    ],
    "worked": [
      "2/3+3/4=8/12+9/12=17/12.",
      "5/6÷10/9=5/6×9/10=45/60=3/4."
    ],
    "warnings": [
      "Não some denominadores. Não inverta a primeira fração em uma divisão."
    ],
    "check": [
      "Calcule 7/8−1/6: 21/24−4/24=17/24."
    ]
  },
  "Decimais": {
    "theory": [
      "A representação decimal utiliza potências de dez: a primeira casa após a vírgula representa décimos, a segunda centésimos e a terceira milésimos. Zeros acrescentados ao final da parte decimal não alteram o valor.",
      "Na adição e subtração, alinhe as vírgulas para combinar ordens equivalentes. Na multiplicação, multiplique como inteiros e recoloque a vírgula considerando a soma das casas decimais dos fatores.",
      "Na divisão por decimal não nulo, multiplique dividendo e divisor pela mesma potência de dez até tornar o divisor inteiro. Decimais finitos podem ser escritos como frações com denominador potência de dez; dízimas periódicas também são racionais."
    ],
    "worked": [
      "12,4−3,85=12,40−3,85=8,55.",
      "2,4×0,35=0,84; 4,2÷0,06=420÷6=70."
    ],
    "warnings": [
      "Não alinhe apenas os últimos algarismos na soma. Preserve a precisão até o arredondamento final."
    ],
    "check": [
      "Calcule 3,75÷0,5: 37,5÷5=7,5."
    ]
  },
  "Razão e proporção": {
    "theory": [
      "Razão é o quociente entre duas grandezas, com denominador não nulo. Quando possuem a mesma dimensão, converta-as para unidades compatíveis antes de comparar; grandezas diferentes podem produzir uma taxa, como quilômetros por hora.",
      "Uma proporção é uma igualdade entre razões a/b=c/d, com b e d não nulos. Multiplicando por bd, obtemos ad=bc. Essa propriedade permite determinar termos desconhecidos sem alterar a igualdade.",
      "Na proporcionalidade direta, y=kx e a razão y/x é constante para x não nulo. Na inversa, y=k/x e o produto xy é constante. Nem toda relação crescente ou decrescente é proporcional."
    ],
    "worked": [
      "Uma mistura usa 2 partes de concentrado para 5 de água. Para 21 litros, cada parte vale 3 L: 6 L de concentrado e 15 L de água.",
      "Se 4/7=x/21, então 7x=84 e x=12."
    ],
    "warnings": [
      "Mantenha a ordem das grandezas nas razões. Não confunda razão parte-parte com parte-total."
    ],
    "check": [
      "Divida R$ 240 na razão 3:5: cada parte vale 30 reais; as parcelas são R$ 90 e R$ 150."
    ]
  },
  "Regra de três simples": {
    "theory": [
      "A regra de três simples determina um valor desconhecido a partir de três valores conhecidos de duas grandezas proporcionais. Antes de calcular, identifique as unidades e verifique se a proporcionalidade é direta ou inversa.",
      "Na relação direta, multiplicar uma grandeza por um fator multiplica a outra pelo mesmo fator. Na inversa, multiplicar uma por um fator divide a outra por ele. A taxa unitária ou o produto constante permitem resolver sem decorar disposições de setas.",
      "O método depende da validade das hipóteses: preço unitário constante, produtividade uniforme ou velocidade constante, por exemplo. Tarifas fixas, descontos progressivos e mudanças de produtividade podem invalidar a proporcionalidade."
    ],
    "worked": [
      "Se 3 kg custam R$ 24 a preço constante, cada kg custa R$ 8; 5 kg custam R$ 40.",
      "Se quatro máquinas idênticas realizam um serviço em seis horas, oito máquinas levam três horas, supondo produtividade constante e trabalho divisível: 4×6=8×3."
    ],
    "warnings": [
      "Não aplique regra de três direta a uma relação inversa nem a uma tarifa com parcela fixa."
    ],
    "check": [
      "Se 6 litros cobrem 48 m², 10 litros cobrem 80 m², mantendo o rendimento de 8 m²/L."
    ]
  },
  "Expressões numéricas": {
    "theory": [
      "Uma expressão numérica combina números, operações e agrupamentos. Resolva agrupamentos internos primeiro, depois potências e raízes, multiplicações e divisões, e finalmente adições e subtrações. Operações de mesma prioridade são avaliadas da esquerda para a direita.",
      "Barras de fração agrupam integralmente numerador e denominador. Sinais negativos podem representar números negativos ou operações de subtração; parênteses distinguem essas funções quando necessário.",
      "A distributividade permite transformar expressões preservando seu valor, como a(b+c)=ab+ac. Para conferir resultados, estime a ordem de grandeza e refaça o cálculo por uma decomposição equivalente quando possível."
    ],
    "worked": [
      "(18−6)÷3+2³=12÷3+8=12.",
      "4[3−(2−5)]−6÷2=4(3+3)−3=21."
    ],
    "warnings": [
      "Não distribua potência sobre soma. Não execute adição antes de multiplicação sem agrupamento."
    ],
    "check": [
      "Calcule 30−2(4+3)²÷7: 30−98÷7=16."
    ]
  },
  "Problemas do cotidiano": {
    "theory": [
      "A resolução de problemas começa pela identificação da pergunta, dos dados relevantes e das unidades. Diferencie quantidades iniciais, alterações e valores finais. Represente relações por desenhos, tabelas ou expressões antes de operar.",
      "Escolha a operação pelo significado: adição reúne quantidades, subtração compara ou retira, multiplicação combina grupos iguais e divisão reparte ou determina quantos grupos cabem. Problemas de várias etapas exigem resultados intermediários identificados.",
      "Verifique se a resposta é plausível, se respeita as unidades e se atende à pergunta. Em situações com objetos indivisíveis, interprete restos e arredondamentos conforme o contexto. Em cálculos monetários, mantenha precisão intermediária e arredonde ao centavo quando apropriado."
    ],
    "worked": [
      "Uma compra de três produtos de R$ 18,50 e dois de R$ 7,25 custa 55,50+14,50=R$ 70. Pagando R$ 100, o troco é R$ 30.",
      "Uma escola precisa acomodar 137 alunos em salas de 30 lugares. Como 137=30×4+17, são necessárias cinco salas."
    ],
    "warnings": [
      "Não escolha operações apenas por palavras-chave. Confira se o arredondamento atende à restrição real."
    ],
    "check": [
      "Cinco caixas com 24 unidades cada, menos 17 unidades usadas, deixam 5×24−17=103 unidades."
    ]
  }
};
const algebraEditorial:Record<string,DeepChapter>={
  "Expressões algébricas": {
    "theory": [
      "Expressões algébricas combinam números, letras e operações para representar quantidades. Diferentemente de uma equação, uma expressão não afirma igualdade nem exige encontrar uma incógnita.",
      "O valor numérico é obtido substituindo as letras pelos valores indicados e respeitando a ordem das operações. Use parênteses ao substituir números negativos.",
      "Expressões equivalentes produzem o mesmo resultado em todo domínio comum. A distributividade e a reunião de termos semelhantes permitem simplificar sem alterar esse valor."
    ],
    "worked": [
      "Para x=−2, 3x²−x=12+2=14.",
      "O perímetro de um retângulo de lados x e x+3 é 2x+2(x+3)=4x+6."
    ],
    "warnings": [
      "Não confunda 3x² com (3x)²."
    ],
    "check": [
      "Para a=4, calcule 2a²−3a: 32−12=20."
    ]
  },
  "Variáveis e constantes": {
    "theory": [
      "Uma variável representa um valor que pode mudar dentro de um conjunto permitido. Uma constante possui valor fixo no contexto considerado. A mesma letra pode desempenhar papéis diferentes em problemas distintos.",
      "Parâmetros são valores mantidos fixos ao analisar uma expressão, mas que podem variar entre modelos. Em y=ax+b, x é entrada, y é saída e a e b são parâmetros.",
      "Identificar o papel de cada símbolo ajuda a interpretar unidades e restrições. Uma variável que conta pessoas, por exemplo, não admite valores fracionários ou negativos."
    ],
    "worked": [
      "Em C(q)=5q+20, q é quantidade variável, 5 é custo unitário e 20 é custo fixo.",
      "Em A=πr², π é constante e r é variável não negativa."
    ],
    "warnings": [
      "Não suponha que toda letra seja incógnita a resolver."
    ],
    "check": [
      "Em P=4l, l é o lado variável e 4 é o coeficiente constante."
    ]
  },
  "Termos e coeficientes": {
    "theory": [
      "Um termo algébrico é uma parcela de uma expressão aditiva. Em um monômio, o coeficiente numérico multiplica a parte literal, formada por variáveis e suas potências.",
      "O sinal pertence ao coeficiente: em −7x², o coeficiente é −7 e a parte literal é x². Quando nenhum número aparece antes da letra, o coeficiente é 1 ou −1 conforme o sinal.",
      "O grau de um monômio não nulo é a soma dos expoentes das variáveis. Uma constante não nula tem grau zero. Em polinômios, o grau é o maior grau dos termos após simplificação."
    ],
    "worked": [
      "Em 5x²−3x+8, os coeficientes são 5, −3 e 8.",
      "O monômio −4a²b³ tem coeficiente −4 e grau 5."
    ],
    "warnings": [
      "Não omita o sinal do coeficiente nem some coeficientes ao calcular o grau."
    ],
    "check": [
      "Em −xy², o coeficiente é −1 e o grau é 3."
    ]
  },
  "Termos semelhantes": {
    "theory": [
      "Termos semelhantes têm exatamente a mesma parte literal, incluindo os expoentes de cada variável. A ordem dos fatores não altera essa parte, pois a multiplicação é comutativa.",
      "Somar termos semelhantes equivale a colocar a parte literal em evidência: ax+bx=(a+b)x. Termos não semelhantes não podem ser reunidos por simples adição de coeficientes.",
      "A simplificação deve considerar sinais e agrupamentos. Quando a soma dos coeficientes é zero, o termo desaparece. Isso pode reduzir o grau de um polinômio."
    ],
    "worked": [
      "7x²−3x²+2x=4x²+2x.",
      "3ab−5ba+2a=−2ab+2a."
    ],
    "warnings": [
      "x e x² não são termos semelhantes; x+x=2x, não x²."
    ],
    "check": [
      "Simplifique 8y−3y+2y²−y²: 5y+y²."
    ]
  },
  "Propriedade distributiva": {
    "theory": [
      "A distributividade estabelece a(b+c)=ab+ac e a(b−c)=ab−ac. Cada parcela dentro do agrupamento deve ser multiplicada pelo fator externo.",
      "Quando o fator externo é negativo, todos os sinais são tratados pelas regras de multiplicação. A propriedade também funciona no sentido inverso, permitindo fatorar uma soma com fator comum.",
      "Para multiplicar dois binômios, distribua cada termo de um sobre todos os termos do outro e depois reúna termos semelhantes. Essa operação fundamenta produtos notáveis e resolução de equações."
    ],
    "worked": [
      "−3(2x−5)=−6x+15.",
      "(x+2)(x+4)=x²+4x+2x+8=x²+6x+8."
    ],
    "warnings": [
      "Não multiplique somente o primeiro termo do parêntese."
    ],
    "check": [
      "Simplifique 2(3x−1)−(x+4): 6x−2−x−4=5x−6."
    ]
  },
  "Potências algébricas": {
    "theory": [
      "Potências de uma variável com expoente natural representam multiplicações repetidas. Para bases iguais, a multiplicação soma expoentes: xᵐxⁿ=xᵐ⁺ⁿ.",
      "A potência de uma potência multiplica expoentes. A potência de um produto distribui-se sobre seus fatores: (ab)ⁿ=aⁿbⁿ. Na divisão de potências de mesma base, subtraem-se expoentes, exigindo base não nula.",
      "Expoentes negativos indicam recíprocos, portanto introduzem restrições de domínio. A potência de uma soma não se distribui sobre as parcelas: é necessário expandir o produto ou utilizar identidades."
    ],
    "worked": [
      "(2x³)²=4x⁶.",
      "x⁷/x³=x⁴ para x diferente de zero; a expressão original não admite x=0."
    ],
    "warnings": [
      "Não confunda (x²)³=x⁶ com x²+x³."
    ],
    "check": [
      "Simplifique (3a²b)²: 9a⁴b²."
    ]
  },
  "Equações do primeiro grau": {
    "theory": [
      "Uma equação é uma igualdade que contém incógnitas. Uma solução é um valor do domínio que torna a igualdade verdadeira. Uma equação do primeiro grau em uma incógnita pode ser reduzida à forma ax+b=0, com a diferente de zero.",
      "Somar ou subtrair a mesma quantidade nos dois membros preserva a igualdade. Multiplicar ou dividir ambos os membros pelo mesmo número não nulo também preserva o conjunto de soluções. Essas operações justificam o isolamento da incógnita.",
      "Após reunir os termos semelhantes, a solução de ax+b=0 é x=−b/a. Se o coeficiente da incógnita se anular durante a simplificação, examine a igualdade restante: uma identidade admite todo o domínio, enquanto uma contradição não admite solução."
    ],
    "worked": [
      "Resolva 5x−7=18: somando 7, obtemos 5x=25; dividindo por 5, x=5. Verificação: 25−7=18.",
      "Para 3x+2=x+10, subtraímos x e 2 dos dois membros: 2x=8, portanto x=4."
    ],
    "warnings": [
      "Não altere apenas um membro da igualdade. Confira a solução na expressão original."
    ],
    "check": [
      "Resolva 7x−9=26: 7x=35, logo x=5."
    ]
  },
  "Equações com multiplicação": {
    "theory": [
      "Em uma equação ax=b, o coeficiente a multiplica a incógnita. Se a é diferente de zero, dividir os dois membros por a fornece a solução única x=b/a.",
      "Quando a=0, a equação se reduz a 0=b. Se b=0, qualquer valor do domínio satisfaz a igualdade; se b é diferente de zero, não há solução. Essa distinção evita divisões inválidas.",
      "Coeficientes podem ser negativos, decimais ou fracionários. Dividir por uma fração não nula equivale a multiplicar pelo seu inverso. Em aplicações, confira também se a solução respeita as unidades e restrições do problema."
    ],
    "worked": [
      "−4x=28 implica x=28/(−4)=−7; o produto original confirma 28.",
      "(3/5)x=12 implica x=12×5/3=20."
    ],
    "warnings": [
      "Não divida por zero nem ignore o sinal do coeficiente."
    ],
    "check": [
      "Resolva 0,25x=9: x=9÷0,25=36."
    ]
  },
  "Equações com parênteses": {
    "theory": [
      "Parênteses agrupam termos e podem indicar multiplicação por um fator externo. A distributividade permite remover o agrupamento multiplicando cada parcela pelo fator correspondente.",
      "Um sinal negativo antes de parênteses equivale à multiplicação por −1, alterando o sinal de todos os termos internos. Em agrupamentos aninhados, simplifique cuidadosamente do interior para o exterior.",
      "Depois de expandir os agrupamentos, reúna termos semelhantes e aplique operações equivalentes nos dois membros. A substituição na equação original verifica se a expansão e o isolamento foram corretos."
    ],
    "worked": [
      "3(x−2)=15: 3x−6=15, então 3x=21 e x=7.",
      "2(x+4)−(x−3)=18: 2x+8−x+3=18, logo x+11=18 e x=7."
    ],
    "warnings": [
      "Distribua o fator sobre todos os termos e preserve os sinais."
    ],
    "check": [
      "Resolva 4(x−1)=2(x+3): 4x−4=2x+6, então x=5."
    ]
  },
  "Equações com frações": {
    "theory": [
      "Equações com denominadores numéricos não nulos podem ser simplificadas multiplicando ambos os membros pelo mínimo múltiplo comum dos denominadores. Isso elimina as frações sem modificar as soluções.",
      "Quando uma incógnita aparece no denominador, determine primeiro os valores proibidos. Multiplicar pela expressão denominadora é válido somente no domínio em que ela não se anula.",
      "Após eliminar denominadores, resolva a equação resultante e confira cada candidato na expressão original. Uma solução algébrica que viola uma restrição de domínio deve ser descartada."
    ],
    "worked": [
      "x/3+x/4=7: multiplicando por 12, temos 4x+3x=84, logo x=12.",
      "2/(x−1)=1, com x diferente de 1. Multiplicando por x−1, obtemos 2=x−1 e x=3, valor admissível."
    ],
    "warnings": [
      "Multiplique todos os termos pelo denominador comum e nunca aceite denominador nulo."
    ],
    "check": [
      "Resolva (x−2)/5=3: x−2=15, portanto x=17."
    ]
  },
  "Inequações": {
    "theory": [
      "Uma inequação compara expressões por desigualdades estritas ou não estritas. Sua solução geralmente é um conjunto de valores, representável por intervalos ou pela reta numérica.",
      "Somar ou subtrair a mesma expressão nos dois membros preserva o sentido da desigualdade. Multiplicar ou dividir por número positivo também preserva o sentido; por número negativo, inverte-o.",
      "Em desigualdades estritas, o ponto de fronteira é excluído; nas não estritas, pode ser incluído. Quando o domínio é discreto, como uma contagem de objetos, selecione apenas os valores admissíveis do intervalo obtido."
    ],
    "worked": [
      "−3x+2>11 implica −3x>9 e, dividindo por −3, x<−3.",
      "Um orçamento de R$ 100 com taxa fixa de R$ 20 e custo de R$ 12 por item exige 20+12n≤100. Logo n≤80/12 e podem ser comprados até seis itens."
    ],
    "warnings": [
      "Inverta o sinal apenas ao multiplicar ou dividir por valor negativo, não ao somar ou subtrair."
    ],
    "check": [
      "Resolva 5−2x≤11: −2x≤6, portanto x≥−3."
    ]
  },
  "Sistemas lineares": {
    "theory": [
      "Um sistema linear reúne equações de primeiro grau que devem ser satisfeitas simultaneamente. Para duas incógnitas, uma solução é um par ordenado que satisfaz todas as equações.",
      "Na substituição, isolamos uma incógnita em uma equação e substituímos sua expressão na outra. Na eliminação, somamos equações ou múltiplos delas para cancelar uma incógnita. Ambos os métodos preservam as soluções quando aplicados corretamente.",
      "Geometricamente, duas equações lineares não degeneradas representam retas: retas concorrentes têm uma solução, paralelas distintas não têm solução e coincidentes têm infinitas soluções. A classificação pode ser confirmada pela igualdade ou contradição obtida na eliminação."
    ],
    "worked": [
      "x+y=12 e x−y=4: somando, 2x=16, logo x=8 e y=4. Ambos satisfazem as equações.",
      "2x+y=11 e x−y=1: somando, 3x=12, então x=4 e y=3."
    ],
    "warnings": [
      "Não verifique apenas uma equação. Ao multiplicar uma equação, multiplique todos os seus termos."
    ],
    "check": [
      "Resolva x+y=9 e 2x−y=3: 3x=12, logo x=4 e y=5."
    ]
  },
  "Produtos notáveis": {
    "theory": [
      "Produtos notáveis são identidades algébricas que permitem expandir produtos recorrentes. O quadrado da soma é (a+b)²=a²+2ab+b², obtido distribuindo os dois fatores iguais.",
      "O quadrado da diferença é (a−b)²=a²−2ab+b². O produto da soma pela diferença é (a+b)(a−b)=a²−b², pois os termos mistos se cancelam.",
      "Essas identidades valem para números reais e expressões algébricas em seu domínio. Também facilitam cálculo mental, fatoração e transformação de equações."
    ],
    "worked": [
      "(2x+3)²=4x²+12x+9.",
      "98²=(100−2)²=10000−400+4=9604."
    ],
    "warnings": [
      "Não omita o termo misto 2ab no quadrado de um binômio."
    ],
    "check": [
      "Expanda (3x−2)²: 9x²−12x+4."
    ]
  },
  "Fatoração por evidência": {
    "theory": [
      "Fatorar consiste em escrever uma expressão como produto de fatores. Na fatoração por evidência, identificamos um fator comum a todos os termos e aplicamos a distributividade no sentido inverso.",
      "Para monômios com coeficientes inteiros, podemos extrair o máximo divisor comum dos módulos dos coeficientes e as variáveis comuns com seus menores expoentes. Dividimos cada termo pelo fator extraído para obter o conteúdo dos parênteses.",
      "A fatoração pode simplificar frações algébricas e resolver equações por meio da propriedade do produto nulo. Ao cancelar fatores em frações, mantenha as restrições do denominador original."
    ],
    "worked": [
      "12x³−18x²=6x²(2x−3).",
      "x²+5x=x(x+5); se o produto vale zero, x=0 ou x=−5."
    ],
    "warnings": [
      "O fator extraído deve dividir todos os termos. Confira expandindo o produto."
    ],
    "check": [
      "Fatore 15a²b−10ab²: 5ab(3a−2b)."
    ]
  },
  "Diferença de quadrados": {
    "theory": [
      "A identidade a²−b²=(a−b)(a+b) resulta da distributividade: os produtos cruzados ab e −ab se anulam. Ela permite transformar uma diferença de quadrados em dois fatores conjugados.",
      "Para aplicar a identidade, reconheça os quadrados de cada termo, incluindo seus coeficientes e expoentes. Uma soma de quadrados não admite essa mesma fatoração sobre os reais.",
      "A fatoração auxilia na resolução de equações e na simplificação de quocientes. Se houver fator comum adicional, extraia-o primeiro e verifique se os fatores restantes podem ser decompostos novamente."
    ],
    "worked": [
      "9x²−25=(3x−5)(3x+5).",
      "(x²−16)/(x−4)=x+4, somente para x diferente de 4."
    ],
    "warnings": [
      "Não confunda a²−b² com (a−b)²."
    ],
    "check": [
      "Fatore 4x²−36: 4(x−3)(x+3)."
    ]
  },
  "Equação do segundo grau": {
    "theory": [
      "Uma equação quadrática pode ser escrita como ax²+bx+c=0, com a diferente de zero. Seus coeficientes incluem os sinais dos termos e podem ser nulos, exceto a.",
      "A fatoração resolve equações quando é possível escrever o polinômio como produto de fatores lineares. Completando o quadrado, obtemos (2ax+b)²=b²−4ac, o que conduz à fórmula x=(−b±√Δ)/(2a) para Δ não negativo.",
      "Equações incompletas podem ser resolvidas diretamente: se c=0, coloque x em evidência; se b=0, isole x² e examine o sinal do resultado. Verifique as raízes e eventuais restrições do problema original."
    ],
    "worked": [
      "2x²−7x+3=0: Δ=49−24=25; x=(7±5)/4, logo x=3 ou x=1/2.",
      "3x²−12x=0: 3x(x−4)=0, portanto x=0 ou x=4."
    ],
    "warnings": [
      "Não divida a equação por x sem considerar a possibilidade x=0."
    ],
    "check": [
      "Resolva x²−8x+15=0: (x−3)(x−5)=0, raízes 3 e 5."
    ]
  },
  "Discriminante": {
    "theory": [
      "O discriminante de ax²+bx+c=0 é Δ=b²−4ac. Ele determina a existência e a quantidade de raízes reais distintas porque aparece sob a raiz quadrada na fórmula resolutiva.",
      "Se Δ>0, existem duas raízes reais distintas; se Δ=0, existe uma raiz real dupla; se Δ<0, não existem raízes reais. No conjunto complexo, o último caso admite duas raízes complexas conjugadas para coeficientes reais.",
      "No gráfico da função quadrática correspondente, o discriminante indica se a parábola cruza, toca ou não intercepta o eixo horizontal. A ordenada do vértice é −Δ/(4a), relacionando a posição do extremo ao discriminante."
    ],
    "worked": [
      "Para 2x²−4x+2=0, Δ=16−16=0 e a raiz dupla é x=1.",
      "Para x²+2x+5=0, Δ=4−20=−16; não há raízes reais."
    ],
    "warnings": [
      "Calcule b² com o sinal de b entre parênteses e preserve o sinal de ac."
    ],
    "check": [
      "Classifique 3x²−5x−2=0: Δ=25+24=49, portanto duas raízes reais distintas."
    ]
  },
  "Problemas com equações": {
    "theory": [
      "A modelagem por equações começa definindo uma incógnita, sua unidade e seu domínio. Traduza as relações do enunciado em expressões e estabeleça uma igualdade que represente a condição solicitada.",
      "Problemas de soma, diferença e taxas constantes frequentemente geram equações lineares. Relações envolvendo produtos de incógnitas, áreas ou quadrados podem gerar equações quadráticas. A escolha depende das relações matemáticas, não de palavras isoladas.",
      "Resolva a equação e interprete cada candidato no contexto. Comprimentos devem ser positivos, contagens devem ser inteiras não negativas e denominadores não podem ser nulos. Substitua a resposta nas condições originais para confirmar sua validade."
    ],
    "worked": [
      "O dobro de um número mais 9 é 35: 2x+9=35, então x=13. Conferência: 26+9=35.",
      "Um retângulo tem largura x, comprimento x+3 e área 40 m². x²+3x−40=0=(x+8)(x−5). A largura é 5 m e o comprimento 8 m; descartamos −8 por ser comprimento negativo."
    ],
    "warnings": [
      "Não aceite automaticamente todas as raízes algébricas em problemas contextualizados."
    ],
    "check": [
      "Dois inteiros consecutivos somam 51: x+(x+1)=51, logo são 25 e 26."
    ]
  }
};
const highSchoolEditorial:Record<string,Record<string,DeepChapter>>={
  "Conjuntos numéricos": {
    "Conceitos e fundamentos": {
      "theory": [
        "Os naturais N representam contagens; adotamos a inclusão de zero. Os inteiros Z acrescentam os opostos negativos dos naturais e permitem representar saldos e temperaturas abaixo de zero.",
        "Os racionais Q são quocientes de inteiros com denominador não nulo. Incluem inteiros, decimais finitos e dízimas periódicas. Os irracionais não admitem essa representação fracionária.",
        "Os reais R reúnem racionais e irracionais e correspondem aos pontos da reta real. Classificar um número exige observar seu valor, não apenas a aparência de sua escrita."
      ],
      "worked": [
        "−8 pertence a Z, Q e R, pois −8=−8/1.",
        "√16=4 é natural, enquanto √2 é irracional."
      ],
      "warnings": [
        "Nem todo radical é irracional; simplifique antes de classificar."
      ],
      "check": [
        "Classifique 0,125: racional, pois 0,125=1/8."
      ]
    },
    "Inclusão entre conjuntos": {
      "theory": [
        "A cadeia N⊂Z⊂Q⊂R indica inclusão própria: cada conjunto está contido no seguinte, mas não coincide com ele. Os irracionais são os reais que não pertencem a Q.",
        "O símbolo de pertinência relaciona elemento e conjunto; o de inclusão relaciona conjuntos. Assim, 3 pertence a N, enquanto N está contido em Z.",
        "A classificação mais específica identifica o menor conjunto da cadeia que contém o número. A união de racionais e irracionais é R e sua interseção é vazia."
      ],
      "worked": [
        "−5 pertence a Z, Q e R, mas não a N.",
        "3/2 pertence a Q e R, mas não a Z."
      ],
      "warnings": [
        "Não confunda pertinência de um número com inclusão entre conjuntos."
      ],
      "check": [
        "Todo inteiro é racional? Sim, pois n=n/1."
      ]
    },
    "Dízimas e irracionais": {
      "theory": [
        "Um racional possui expansão decimal finita ou eventualmente periódica. Uma dízima periódica pode ser convertida em fração usando uma potência de dez para alinhar os períodos e subtrair as igualdades.",
        "Uma fração irredutível tem expansão decimal finita exatamente quando seu denominador positivo contém apenas fatores primos 2 e 5. Outros fatores produzem expansão eventualmente periódica.",
        "Irracionais possuem expansão decimal infinita não periódica. Aproximações decimais de π ou √2 são racionais, mas não são iguais aos números originais."
      ],
      "worked": [
        "Se x=0,272727..., então 100x−x=27, logo x=27/99=3/11.",
        "7/40=0,175 é finito, pois 40=2³×5."
      ],
      "warnings": [
        "Uma expansão infinita não é necessariamente irracional: verifique a periodicidade."
      ],
      "check": [
        "Converta 0,1666...: 10x−x=1,5, logo x=1/6."
      ]
    },
    "Intervalos reais": {
      "theory": [
        "Intervalos representam subconjuntos contínuos da reta real.",
        "Colchetes fechados incluem extremos; parênteses excluem extremos. Infinito nunca é incluído como extremo.",
        "Interseções de intervalos correspondem aos pontos comuns; uniões reúnem todos os pontos."
      ],
      "worked": [
        "[2,5) inclui 2 e exclui 5.",
        "x>3 corresponde a (3,+∞)."
      ],
      "warnings": [
        "Não use colchete fechado no infinito."
      ],
      "check": [
        "−2≤x<4 corresponde a [−2,4)."
      ]
    },
    "União e interseção": {
      "theory": [
        "A união A∪B contém elementos de pelo menos um conjunto.",
        "A interseção A∩B contém somente elementos comuns. Conjuntos disjuntos têm interseção vazia.",
        "Para conjuntos finitos, |A∪B|=|A|+|B|−|A∩B|, evitando dupla contagem."
      ],
      "worked": [
        "{1,2}∪{2,3}={1,2,3}.",
        "{1,2}∩{2,3}={2}."
      ],
      "warnings": [
        "Não conte duas vezes elementos compartilhados."
      ],
      "check": [
        "[0,4]∩[2,6]=[2,4]."
      ]
    },
    "Números naturais e sucessores": {
      "theory": [
        "Os naturais representam contagens; neste material incluem zero.",
        "O sucessor de n é n+1. Todo natural possui sucessor, mas zero não possui antecessor natural.",
        "A ordem dos naturais permite comparar quantidades e construir sequências por incrementos inteiros."
      ],
      "worked": [
        "O sucessor de 19 é 20.",
        "O antecessor natural de 7 é 6."
      ],
      "warnings": [
        "Não inclua −1 entre os naturais."
      ],
      "check": [
        "Sucessor de 999: 1000."
      ]
    },
    "Inteiros e reta numérica": {
      "theory": [
        "Os inteiros incluem naturais e seus opostos negativos.",
        "Na reta numérica, números à direita são maiores. O zero separa positivos e negativos.",
        "A diferença entre posições mede deslocamento orientado; seu módulo mede distância."
      ],
      "worked": [
        "−7<−2.",
        "De −3 a 5 há distância 8."
      ],
      "warnings": [
        "Entre negativos, maior módulo significa menor número."
      ],
      "check": [
        "Ordene −4,2,−1: −4,−1,2."
      ]
    },
    "Módulo e oposto": {
      "theory": [
        "O módulo |x| mede a distância de x até zero e nunca é negativo.",
        "O oposto de x é −x; ambos somam zero e possuem módulos iguais.",
        "A distância entre a e b é |a−b|. A equação |x|=k tem duas soluções quando k>0."
      ],
      "worked": [
        "|−8|=8.",
        "O oposto de −6 é 6."
      ],
      "warnings": [
        "Não confunda módulo com oposto."
      ],
      "check": [
        "|x|=4 implica x=4 ou x=−4."
      ]
    },
    "Frações equivalentes": {
      "theory": [
        "Frações equivalentes representam o mesmo racional, apesar de numeradores e denominadores diferentes.",
        "Multiplicar ou dividir ambos os termos por um mesmo número não nulo preserva o valor.",
        "Com denominadores não nulos, a/b=c/d se e somente se ad=bc."
      ],
      "worked": [
        "2/3=8/12.",
        "18/24=3/4."
      ],
      "warnings": [
        "Não some o mesmo número ao numerador e denominador para obter equivalência."
      ],
      "check": [
        "Simplifique 21/35: 3/5."
      ]
    },
    "Dízimas periódicas": {
      "theory": [
        "Dízimas periódicas possuem um bloco de algarismos que se repete indefinidamente e representam números racionais.",
        "Para obter a fração geratriz, multiplique por potências de dez e subtraia expressões alinhando as partes periódicas.",
        "Quando existe anteperíodo, elimine a parte repetitiva usando duas potências adequadas."
      ],
      "worked": [
        "x=0,333…: 10x−x=3, logo x=1/3.",
        "x=0,1666…: 100x−10x=15, logo x=1/6."
      ],
      "warnings": [
        "Não trate uma dízima infinita como decimal truncado."
      ],
      "check": [
        "0,272727…=27/99=3/11."
      ]
    },
    "Irracionais e raízes": {
      "theory": [
        "Irracionais são reais que não podem ser escritos como razão de inteiros com denominador não nulo.",
        "Sua expansão decimal é infinita e não periódica. Raízes quadradas de inteiros positivos não quadrados perfeitos são irracionais.",
        "Nem toda raiz é irracional: raízes exatas podem ser inteiras ou racionais."
      ],
      "worked": [
        "√2 é irracional.",
        "√49=7 é racional."
      ],
      "warnings": [
        "Não classifique toda expressão com radical como irracional."
      ],
      "check": [
        "√81 é racional; √10 é irracional."
      ]
    },
    "Inclusão de conjuntos": {
      "theory": [
        "A cadeia N⊂Z⊂Q⊂R indica inclusão própria: cada conjunto está contido no seguinte, mas não coincide com ele. Os irracionais são os reais que não pertencem a Q.",
        "O símbolo de pertinência relaciona elemento e conjunto; o de inclusão relaciona conjuntos. Assim, 3 pertence a N, enquanto N está contido em Z.",
        "A classificação mais específica identifica o menor conjunto da cadeia que contém o número. A união de racionais e irracionais é R e sua interseção é vazia."
      ],
      "worked": [
        "−5 pertence a Z, Q e R, mas não a N.",
        "3/2 pertence a Q e R, mas não a Z."
      ],
      "warnings": [
        "Não confunda pertinência de um número com inclusão entre conjuntos."
      ],
      "check": [
        "Todo inteiro é racional? Sim, pois n=n/1."
      ]
    },
    "Intervalos abertos e fechados": {
      "theory": [
        "Intervalos representam subconjuntos contínuos da reta real.",
        "Colchetes fechados incluem extremos; parênteses excluem extremos. Infinito nunca é incluído como extremo.",
        "Interseções de intervalos correspondem aos pontos comuns; uniões reúnem todos os pontos."
      ],
      "worked": [
        "[2,5) inclui 2 e exclui 5.",
        "x>3 corresponde a (3,+∞)."
      ],
      "warnings": [
        "Não use colchete fechado no infinito."
      ],
      "check": [
        "−2≤x<4 corresponde a [−2,4)."
      ]
    }
  },
  "Potenciação e radiciação": {
    "Conceitos e fundamentos": {
      "theory": [
        "Potências com expoente inteiro positivo representam produtos de fatores iguais. Para base não nula, o expoente zero resulta em 1 e expoentes negativos representam recíprocos.",
        "A radiciação inverte a potenciação sob restrições de domínio. Raízes reais de índice par exigem radicando não negativo; raízes de índice ímpar admitem qualquer real.",
        "Expoentes racionais relacionam raízes e potências: para a positivo, a^(m/n) é a raiz de índice n de aᵐ. Essa escrita permite aplicar propriedades de potências ao cálculo de radicais."
      ],
      "worked": [
        "16^(3/4)=2³=8.",
        "27^(−2/3)=1/3²=1/9."
      ],
      "warnings": [
        "A raiz principal de índice par não é negativa."
      ],
      "check": [
        "Calcule 81^(1/2): 9."
      ]
    },
    "Produto de potências": {
      "theory": [
        "Para potências de mesma base positiva e expoentes reais, o produto é obtido somando os expoentes. Para expoentes inteiros, a propriedade também vale para bases negativas não nulas.",
        "A divisão de potências de mesma base subtrai expoentes, desde que o denominador exista e seja não nulo. A potência de potência multiplica expoentes nas condições em que as expressões são definidas.",
        "Quando as bases são diferentes, não se somam expoentes indiscriminadamente. Se os expoentes forem iguais e as operações estiverem definidas, podemos reunir os fatores em uma potência do produto."
      ],
      "worked": [
        "2⁵×2⁻²=2³=8.",
        "3⁴×2⁴=6⁴=1296."
      ],
      "warnings": [
        "A soma a²+a³ não é igual a a⁵."
      ],
      "check": [
        "Simplifique 5⁷÷5³: 5⁴=625."
      ]
    },
    "Raiz e potência": {
      "theory": [
        "A raiz quadrada principal de a≥0 é o único número não negativo cujo quadrado é a. Por isso, √(x²)=|x| para qualquer real x.",
        "Para raízes de índice ímpar, a operação inversa preserva o sinal: a raiz cúbica de x³ é x. A diferença entre índices pares e ímpares decorre da simetria das potências pares.",
        "Simplificar radicais exige extrair potências perfeitas. Em produtos de radicandos não negativos, podemos separar a raiz em fatores e reunir radicais semelhantes por seus coeficientes."
      ],
      "worked": [
        "√(−9)²=9.",
        "√48+√27=4√3+3√3=7√3."
      ],
      "warnings": [
        "Não confunda √(x²) com x quando x é negativo."
      ],
      "check": [
        "Simplifique √(16x²): 4|x|."
      ]
    },
    "Expoente negativo": {
      "theory": [
        "Para base não nula, a⁻ⁿ=1/aⁿ.",
        "O expoente negativo representa inversão multiplicativa, não mudança de sinal da base.",
        "A regra decorre de aⁿa⁻ⁿ=a⁰=1 e vale também para bases fracionárias não nulas."
      ],
      "worked": [
        "2⁻³=1/8.",
        "(2/3)⁻²=9/4."
      ],
      "warnings": [
        "Zero não admite expoente inteiro negativo."
      ],
      "check": [
        "5⁻²=1/25."
      ]
    },
    "Simplificação de radicais": {
      "theory": [
        "Simplificar um radical consiste em extrair fatores que sejam potências perfeitas do índice.",
        "Para raízes quadradas reais, √(ab)=√a√b quando a,b≥0.",
        "A identidade √(x²)=|x| exige módulo quando o sinal de x é desconhecido."
      ],
      "worked": [
        "√72=6√2.",
        "√50=5√2."
      ],
      "warnings": [
        "Não distribua raiz sobre uma soma."
      ],
      "check": [
        "√108=6√3."
      ]
    },
    "Potências com expoente zero": {
      "theory": [
        "Toda base não nula elevada a zero resulta em um.",
        "A regra decorre do quociente aⁿ/aⁿ=a⁰=1.",
        "O caso 0⁰ não deve ser tratado como regra universal; seu significado depende do contexto matemático."
      ],
      "worked": [
        "7⁰=1.",
        "(−3)⁰=1."
      ],
      "warnings": [
        "Não confunda a⁰ com zero."
      ],
      "check": [
        "(2/5)⁰=1."
      ]
    },
    "Quociente de potências": {
      "theory": [
        "Na divisão de potências de mesma base não nula, subtraia os expoentes.",
        "A regra aᵐ/aⁿ=aᵐ⁻ⁿ decorre do cancelamento de fatores comuns.",
        "Quando a diferença é negativa, escreva o resultado como recíproco de uma potência positiva."
      ],
      "worked": [
        "3⁵/3²=27.",
        "2²/2⁵=1/8."
      ],
      "warnings": [
        "Não divida os expoentes."
      ],
      "check": [
        "5⁷/5⁴=125."
      ]
    },
    "Potência de potência": {
      "theory": [
        "Ao elevar uma potência a outra potência inteira, multiplique os expoentes.",
        "A identidade (aᵐ)ⁿ=aᵐⁿ decorre da repetição de fatores.",
        "Para expoentes negativos, a base deve ser não nula. Parênteses definem qual expressão recebe o expoente."
      ],
      "worked": [
        "(2³)²=64.",
        "(x²)³=x⁶."
      ],
      "warnings": [
        "Não some expoentes em potência de potência."
      ],
      "check": [
        "(3²)³=729."
      ]
    },
    "Raiz cúbica e índices": {
      "theory": [
        "A raiz de índice n procura um número cuja potência n reproduza o radicando.",
        "Índices ímpares admitem radicandos negativos nos reais. Índices pares exigem radicando não negativo para a raiz real principal.",
        "A raiz principal de índice par é não negativa; a raiz de índice ímpar preserva o sinal do radicando."
      ],
      "worked": [
        "∛(−27)=−3.",
        "⁴√16=2."
      ],
      "warnings": [
        "Não atribua dois valores à raiz principal."
      ],
      "check": [
        "∛125=5."
      ]
    },
    "Operações com radicais semelhantes": {
      "theory": [
        "Radicais semelhantes possuem o mesmo índice e radicando após simplificação.",
        "Some ou subtraia seus coeficientes, mantendo a parte radical.",
        "Radicais diferentes podem tornar-se semelhantes após extração de fatores perfeitos."
      ],
      "worked": [
        "3√2+5√2=8√2.",
        "√8+√18=2√2+3√2=5√2."
      ],
      "warnings": [
        "√2+√3 não é √5."
      ],
      "check": [
        "√12−√3=√3."
      ]
    },
    "Racionalização simples": {
      "theory": [
        "Racionalizar um denominador consiste em obter uma expressão equivalente sem radical no denominador.",
        "Para a/√b com b>0, multiplique numerador e denominador por √b.",
        "Quando o denominador é uma soma de dois termos com radical, o conjugado pode eliminar o radical pelo produto da soma pela diferença."
      ],
      "worked": [
        "3/√2=3√2/2.",
        "1/(√3+1)=(√3−1)/2."
      ],
      "warnings": [
        "Multiplique numerador e denominador pelo mesmo fator não nulo."
      ],
      "check": [
        "2/√5=2√5/5."
      ]
    },
    "Produto de potências da mesma base": {
      "theory": [
        "Para potências de mesma base positiva e expoentes reais, o produto é obtido somando os expoentes. Para expoentes inteiros, a propriedade também vale para bases negativas não nulas.",
        "A divisão de potências de mesma base subtrai expoentes, desde que o denominador exista e seja não nulo. A potência de potência multiplica expoentes nas condições em que as expressões são definidas.",
        "Quando as bases são diferentes, não se somam expoentes indiscriminadamente. Se os expoentes forem iguais e as operações estiverem definidas, podemos reunir os fatores em uma potência do produto."
      ],
      "worked": [
        "2⁵×2⁻²=2³=8.",
        "3⁴×2⁴=6⁴=1296."
      ],
      "warnings": [
        "A soma a²+a³ não é igual a a⁵."
      ],
      "check": [
        "Simplifique 5⁷÷5³: 5⁴=625."
      ]
    },
    "Expoentes negativos": {
      "theory": [
        "Para base não nula, a⁻ⁿ=1/aⁿ.",
        "O expoente negativo representa inversão multiplicativa, não mudança de sinal da base.",
        "A regra decorre de aⁿa⁻ⁿ=a⁰=1 e vale também para bases fracionárias não nulas."
      ],
      "worked": [
        "2⁻³=1/8.",
        "(2/3)⁻²=9/4."
      ],
      "warnings": [
        "Zero não admite expoente inteiro negativo."
      ],
      "check": [
        "5⁻²=1/25."
      ]
    }
  },
  "Produtos notáveis e fatoração": {
    "Conceitos e fundamentos": {
      "theory": [
        "Produtos notáveis são identidades obtidas pela distributividade. O quadrado da soma inclui os quadrados das parcelas e duas vezes seu produto.",
        "Fatoração transforma uma soma em produto, permitindo reconhecer fatores comuns e identidades. A expansão do produto recupera a expressão original e serve como verificação.",
        "A escolha da técnica depende da estrutura: fator comum, trinômio quadrado perfeito ou diferença de quadrados. Fatorar pode facilitar a resolução de equações pelo produto nulo."
      ],
      "worked": [
        "(2x+5)²=4x²+20x+25.",
        "x²+10x+25=(x+5)²."
      ],
      "warnings": [
        "Não omita o termo misto."
      ],
      "check": [
        "Fatore x²+8x+16: (x+4)²."
      ]
    },
    "Quadrado da diferença": {
      "theory": [
        "A identidade (a−b)²=a²−2ab+b² decorre de multiplicar (a−b) por si mesmo. Os dois produtos cruzados são negativos e o último produto é positivo.",
        "A identidade permite expandir expressões e reconhecer trinômios quadrados perfeitos. Para fatorar, confira se o termo central corresponde a menos duas vezes o produto das bases dos quadrados extremos.",
        "Em cálculo mental, podemos escrever um número próximo de uma potência de dez como diferença. Isso reduz a multiplicação a quadrados simples e uma correção."
      ],
      "worked": [
        "(3x−4)²=9x²−24x+16.",
        "97²=(100−3)²=10000−600+9=9409."
      ],
      "warnings": [
        "O último termo é +b², não −b²."
      ],
      "check": [
        "Fatore 4x²−12x+9: (2x−3)²."
      ]
    },
    "Diferença de quadrados": {
      "theory": [
        "A identidade a²−b²=(a−b)(a+b) resulta do cancelamento dos termos cruzados. Os fatores são conjugados e sua multiplicação recupera a diferença original.",
        "Identifique quadrados perfeitos nos coeficientes e expoentes. Quando houver fator comum, extraia-o primeiro; depois examine se a diferença restante também admite fatoração.",
        "Em equações, o produto nulo permite encontrar raízes. Em frações algébricas, o cancelamento de fatores não elimina as restrições do domínio original."
      ],
      "worked": [
        "25x²−49=(5x−7)(5x+7).",
        "(x²−9)/(x+3)=x−3 para x diferente de −3."
      ],
      "warnings": [
        "A soma de quadrados não segue essa identidade."
      ],
      "check": [
        "Fatore x⁴−16: (x²+4)(x−2)(x+2)."
      ]
    },
    "Fator comum em evidência": {
      "theory": [
        "Fatorar por evidência consiste em extrair um fator presente em todos os termos.",
        "Identifique o máximo divisor comum dos coeficientes e a menor potência comum de cada variável.",
        "A distributividade permite verificar a fatoração expandindo o produto."
      ],
      "worked": [
        "6x²+9x=3x(2x+3).",
        "12ab−8a=4a(3b−2)."
      ],
      "warnings": [
        "Não extraia fatores ausentes em algum termo."
      ],
      "check": [
        "15x²−10x=5x(3x−2)."
      ]
    },
    "Quadrado da soma": {
      "theory": [
        "O quadrado da soma é (a+b)²=a²+2ab+b².",
        "O termo misto surge dos dois produtos ab na distributividade.",
        "A identidade também permite cálculo mental e reconhecimento de trinômios quadrados perfeitos."
      ],
      "worked": [
        "(x+5)²=x²+10x+25.",
        "31²=(30+1)²=961."
      ],
      "warnings": [
        "Não omita o termo 2ab."
      ],
      "check": [
        "(2x+3)²=4x²+12x+9."
      ]
    },
    "Produto da soma pela diferença": {
      "theory": [
        "O produto (a+b)(a−b) resulta em a²−b².",
        "Os termos cruzados cancelam-se porque possuem sinais opostos.",
        "A identidade inversa permite fatorar diferenças de quadrados."
      ],
      "worked": [
        "(x+7)(x−7)=x²−49.",
        "49×51=50²−1=2499."
      ],
      "warnings": [
        "Não aplique a identidade à soma de quadrados."
      ],
      "check": [
        "(3x+2)(3x−2)=9x²−4."
      ]
    },
    "Fatoração por agrupamento": {
      "theory": [
        "Agrupe termos de modo que cada grupo possua um fator comum.",
        "Extraia os fatores de cada grupo e procure uma expressão comum entre os resultados.",
        "A expansão do produto final deve recuperar todos os termos originais."
      ],
      "worked": [
        "ax+ay+bx+by=(a+b)(x+y).",
        "x³+2x²+3x+6=(x²+3)(x+2)."
      ],
      "warnings": [
        "Observe os sinais ao extrair fatores negativos."
      ],
      "check": [
        "xy+2x+3y+6=(x+3)(y+2)."
      ]
    },
    "Trinômio quadrado perfeito": {
      "theory": [
        "Um trinômio quadrado perfeito possui forma a²±2ab+b².",
        "Verifique se os extremos são quadrados e se o termo central é o dobro do produto das respectivas raízes.",
        "A fatoração resulta em (a±b)² e pode revelar uma raiz dupla."
      ],
      "worked": [
        "x²+8x+16=(x+4)².",
        "9x²−12x+4=(3x−2)²."
      ],
      "warnings": [
        "Ter extremos quadrados não basta."
      ],
      "check": [
        "x²−14x+49=(x−7)²."
      ]
    },
    "Trinômio de segundo grau": {
      "theory": [
        "Para fatorar ax²+bx+c, encontre as raízes r₁ e r₂ quando existirem no conjunto considerado.",
        "A forma fatorada é a(x−r₁)(x−r₂). Para polinômios mônicos, procure números cuja soma seja −b e produto c.",
        "Se o discriminante for negativo, não há fatoração em fatores lineares reais."
      ],
      "worked": [
        "x²−7x+12=(x−3)(x−4).",
        "2x²−6x+4=2(x−1)(x−2)."
      ],
      "warnings": [
        "Preserve o coeficiente líder."
      ],
      "check": [
        "x²+x−6=(x+3)(x−2)."
      ]
    }
  },
  "Equações e inequações": {
    "Conceitos e fundamentos": {
      "theory": [
        "Equações estabelecem igualdades entre expressões; inequações estabelecem relações de ordem. Resolver significa determinar todos os valores admissíveis que satisfazem a relação.",
        "Operações equivalentes preservam soluções. Na igualdade, somar a mesma expressão ou multiplicar por constante não nula preserva a equivalência; na desigualdade, multiplicar por constante negativa inverte a ordem.",
        "O domínio deve ser definido antes da resolução. Equações podem ter solução única, várias soluções ou nenhuma; inequações frequentemente descrevem intervalos."
      ],
      "worked": [
        "2x+3=11 implica x=4.",
        "2x+3≤11 implica x≤4."
      ],
      "warnings": [
        "Não confunda uma solução pontual com um intervalo."
      ],
      "check": [
        "Resolva 3x−6>9: x>5."
      ]
    },
    "Equação do primeiro grau": {
      "theory": [
        "A forma ax+b=c, com a não nulo, admite solução única x=(c−b)/a. A fórmula resulta de operações equivalentes nos dois membros.",
        "Quando existem incógnitas nos dois membros, reúna seus coeficientes antes de dividir. Se o coeficiente resultante for zero, examine se a igualdade restante é identidade ou contradição.",
        "A substituição da solução na equação original verifica o resultado e permite detectar erros de sinal ou distribuição."
      ],
      "worked": [
        "5x−7=18: 5x=25, x=5.",
        "3(x−2)=x+8: 2x=14, x=7."
      ],
      "warnings": [
        "Não divida por coeficiente nulo."
      ],
      "check": [
        "Resolva 4x+9=2x−3: x=−6."
      ]
    },
    "Inequação e sinal": {
      "theory": [
        "A ordem dos números reais é preservada ao adicionar a mesma quantidade a ambos os membros. Multiplicar por um número negativo troca a ordem, pois transforma cada valor em seu oposto escalado.",
        "Para resolver uma inequação linear, reúna os termos da incógnita, isole-a e inverta o sinal somente se dividir por coeficiente negativo.",
        "Desigualdades estritas excluem a fronteira; desigualdades não estritas incluem-na quando pertence ao domínio. Testar um valor de cada lado ajuda a verificar a solução."
      ],
      "worked": [
        "−2x≥8 implica x≤−4.",
        "7−3x<1 implica −3x<−6, logo x>2."
      ],
      "warnings": [
        "Não inverta a desigualdade ao simplesmente subtrair um termo."
      ],
      "check": [
        "Resolva −5x+10≤0: x≥2."
      ]
    },
    "Equação com parênteses": {
      "theory": [
        "A distributividade elimina parênteses multiplicando cada termo pelo fator externo.",
        "Reúna termos semelhantes e aplique operações equivalentes aos dois membros.",
        "Verifique a solução substituindo-a na equação original."
      ],
      "worked": [
        "2(x+3)=14 implica x=4.",
        "3(x−2)=x+4 implica x=5."
      ],
      "warnings": [
        "Distribua também sinais negativos."
      ],
      "check": [
        "4(x−1)=12 implica x=4."
      ]
    },
    "Inequação com número negativo": {
      "theory": [
        "Multiplicar ou dividir uma desigualdade por número negativo inverte seu sentido.",
        "Somar ou subtrair o mesmo número em ambos os membros preserva o sentido.",
        "Represente a solução por intervalo ou reta numérica, respeitando extremos abertos e fechados."
      ],
      "worked": [
        "−2x>6 implica x<−3.",
        "−3x≤9 implica x≥−3."
      ],
      "warnings": [
        "Não inverta o sinal ao apenas somar um negativo."
      ],
      "check": [
        "−5x<10 implica x>−2."
      ]
    },
    "Equações com frações": {
      "theory": [
        "Identifique denominadores e restrições de domínio antes de eliminar frações.",
        "Multiplique ambos os membros pelo mínimo múltiplo comum dos denominadores constantes.",
        "Quando há denominadores variáveis, verifique as soluções na expressão original para excluir valores proibidos."
      ],
      "worked": [
        "x/3+x/2=5 implica 5x=30 e x=6.",
        "(x−1)/4=2 implica x=9."
      ],
      "warnings": [
        "Multiplique todos os termos pelo denominador comum."
      ],
      "check": [
        "x/2−x/5=3 implica x=10."
      ]
    },
    "Equações do segundo grau": {
      "theory": [
        "Uma equação quadrática tem forma ax²+bx+c=0 com a≠0.",
        "O discriminante Δ=b²−4ac determina as raízes reais pela fórmula x=(−b±√Δ)/(2a).",
        "Fatoração e completamento de quadrados são métodos alternativos; confirme as raízes por substituição."
      ],
      "worked": [
        "x²−5x+6=0 tem raízes 2 e 3.",
        "2x²−8=0 tem raízes ±2."
      ],
      "warnings": [
        "Não esqueça os dois sinais da raiz."
      ],
      "check": [
        "x²−9x+20=0: x=4 ou 5."
      ]
    },
    "Discriminante e número de raízes": {
      "theory": [
        "O discriminante de uma quadrática real é Δ=b²−4ac.",
        "Se Δ>0 há duas raízes reais distintas; se Δ=0 há uma raiz real dupla; se Δ<0 não há raízes reais.",
        "Geometricamente, o discriminante indica quantas interseções a parábola possui com o eixo horizontal."
      ],
      "worked": [
        "x²−4x+4 tem Δ=0.",
        "x²+2x+5 tem Δ=−16."
      ],
      "warnings": [
        "Não confunda ausência de raízes reais com ausência de raízes complexas."
      ],
      "check": [
        "x²−6x+5 tem Δ=16 e duas raízes reais."
      ]
    },
    "Sistemas de inequações": {
      "theory": [
        "Um sistema de inequações exige que todas as condições sejam satisfeitas simultaneamente.",
        "Resolva cada desigualdade separadamente e encontre a interseção dos conjuntos solução.",
        "Se não houver pontos comuns, a solução é vazia. Extremos devem respeitar todas as condições."
      ],
      "worked": [
        "x>1 e x≤4 resulta em (1,4].",
        "x<0 e x≥2 resulta no conjunto vazio."
      ],
      "warnings": [
        "Não use união quando as condições são simultâneas."
      ],
      "check": [
        "x≥−2 e x<3: [−2,3)."
      ]
    },
    "Inequação produto": {
      "theory": [
        "Uma inequação produto compara o produto de fatores com zero.",
        "Determine os zeros dos fatores e divida a reta em intervalos. Analise o sinal de cada fator em cada intervalo.",
        "Inclua os zeros somente quando a desigualdade admite igualdade; respeite restrições de domínio."
      ],
      "worked": [
        "(x−2)(x+1)>0: x<−1 ou x>2.",
        "(x−3)(x+2)≤0: −2≤x≤3."
      ],
      "warnings": [
        "Não divida por fator de sinal desconhecido."
      ],
      "check": [
        "x(x−4)<0: 0<x<4."
      ]
    },
    "Equações de primeiro grau": {
      "theory": [
        "A forma ax+b=c, com a não nulo, admite solução única x=(c−b)/a. A fórmula resulta de operações equivalentes nos dois membros.",
        "Quando existem incógnitas nos dois membros, reúna seus coeficientes antes de dividir. Se o coeficiente resultante for zero, examine se a igualdade restante é identidade ou contradição.",
        "A substituição da solução na equação original verifica o resultado e permite detectar erros de sinal ou distribuição."
      ],
      "worked": [
        "5x−7=18: 5x=25, x=5.",
        "3(x−2)=x+8: 2x=14, x=7."
      ],
      "warnings": [
        "Não divida por coeficiente nulo."
      ],
      "check": [
        "Resolva 4x+9=2x−3: x=−6."
      ]
    },
    "Equações com parênteses": {
      "theory": [
        "A distributividade elimina parênteses multiplicando cada termo pelo fator externo.",
        "Reúna termos semelhantes e aplique operações equivalentes aos dois membros.",
        "Verifique a solução substituindo-a na equação original."
      ],
      "worked": [
        "2(x+3)=14 implica x=4.",
        "3(x−2)=x+4 implica x=5."
      ],
      "warnings": [
        "Distribua também sinais negativos."
      ],
      "check": [
        "4(x−1)=12 implica x=4."
      ]
    },
    "Inequações de primeiro grau": {
      "theory": [
        "A ordem dos números reais é preservada ao adicionar a mesma quantidade a ambos os membros. Multiplicar por um número negativo troca a ordem, pois transforma cada valor em seu oposto escalado.",
        "Para resolver uma inequação linear, reúna os termos da incógnita, isole-a e inverta o sinal somente se dividir por coeficiente negativo.",
        "Desigualdades estritas excluem a fronteira; desigualdades não estritas incluem-na quando pertence ao domínio. Testar um valor de cada lado ajuda a verificar a solução."
      ],
      "worked": [
        "−2x≥8 implica x≤−4.",
        "7−3x<1 implica −3x<−6, logo x>2."
      ],
      "warnings": [
        "Não inverta a desigualdade ao simplesmente subtrair um termo."
      ],
      "check": [
        "Resolva −5x+10≤0: x≥2."
      ]
    }
  },
  "Função afim": {
    "Conceitos e fundamentos": {
      "theory": [
        "Uma função afim tem expressão f(x)=ax+b. O coeficiente a representa a variação por unidade de x e b representa o valor da função em x=0.",
        "Seu gráfico é uma reta no plano cartesiano. Dois pontos com abscissas distintas determinam a reta; quando a=0, a função é constante.",
        "O domínio depende do contexto. Uma tarifa pode admitir apenas distâncias não negativas, mesmo quando a expressão algébrica está definida para todos os reais."
      ],
      "worked": [
        "f(x)=3x−2 fornece f(4)=10.",
        "A reta f(x)=2x+1 passa por (0,1) e (2,5)."
      ],
      "warnings": [
        "Não confunda o intercepto b com a raiz da função."
      ],
      "check": [
        "Para f(x)=−4x+9, calcule f(2): 1."
      ]
    },
    "Coeficiente angular": {
      "theory": [
        "O coeficiente angular a mede a razão entre a variação vertical e a horizontal: a=(y₂−y₁)/(x₂−x₁), para abscissas distintas.",
        "Se a>0, a função é crescente; se a<0, decrescente; se a=0, constante. O módulo de a indica a intensidade da variação nas unidades escolhidas.",
        "Em modelos físicos ou econômicos, a possui unidades de saída por unidade de entrada. Interpretar essa taxa permite comparar modelos e estimar mudanças."
      ],
      "worked": [
        "Entre (1,3) e (4,9), a=(9−3)/(4−1)=2.",
        "f(x)=−2x+5 diminui seis unidades quando x aumenta três."
      ],
      "warnings": [
        "Use a mesma ordem dos pontos no numerador e denominador."
      ],
      "check": [
        "Determine a inclinação entre (2,8) e (6,0): −2."
      ]
    },
    "Zero da função afim": {
      "theory": [
        "O zero é uma entrada para a qual f(x)=0. Para a não nulo, ax+b=0 fornece x=−b/a.",
        "Graficamente, o zero é a abscissa da interseção com o eixo horizontal. O intercepto vertical é (0,b), um conceito diferente.",
        "Se a=0 e b não nulo, não há zero; se a=b=0, todo valor do domínio é zero. Em aplicações, uma raiz fora do domínio não representa solução válida."
      ],
      "worked": [
        "f(x)=3x−12 tem zero x=4.",
        "Um saldo S(t)=120−15t zera em t=8 períodos."
      ],
      "warnings": [
        "Não use b/a sem o sinal negativo."
      ],
      "check": [
        "Encontre o zero de f(x)=−5x+20: 4."
      ]
    },
    "Modelagem com função afim": {
      "theory": [
        "Modelos afins representam uma quantidade inicial acrescida de uma taxa constante por unidade. Identifique a entrada, a saída, suas unidades e a parcela fixa.",
        "A taxa pode ser determinada a partir de duas observações e o intercepto encontrado substituindo um ponto na expressão. A validade depende de a taxa permanecer constante no intervalo analisado.",
        "Compare modelos por igualdade de custos e interprete o ponto de equilíbrio. Não extrapole automaticamente para regiões onde tarifas, capacidades ou condições mudam."
      ],
      "worked": [
        "Uma corrida de R$ 4 fixos e R$ 3/km custa C(6)=4+18=R$ 22.",
        "Planos A=20+2x e B=8+5x empatam quando 12=3x, isto é, x=4."
      ],
      "warnings": [
        "Não trate uma tarifa com parcela fixa como proporcionalidade direta."
      ],
      "check": [
        "C(x)=15+4x; para orçamento de R$ 55, o máximo é x=10 unidades."
      ]
    },
    "Intercepto no eixo vertical": {
      "theory": [
        "Para f(x)=ax+b, o intercepto vertical é o ponto (0,b).",
        "O coeficiente b representa o valor inicial quando a variável independente vale zero.",
        "Em modelos contextualizados, interprete b apenas quando x=0 pertence ao domínio relevante."
      ],
      "worked": [
        "f(x)=3x−5 intercepta em (0,−5).",
        "Uma tarifa 8+2x possui valor inicial 8."
      ],
      "warnings": [
        "Não confunda intercepto vertical com raiz."
      ],
      "check": [
        "f(x)=−2x+7 intercepta em (0,7)."
      ]
    },
    "Plano cartesiano e pares ordenados": {
      "theory": [
        "Um par ordenado (x,y) identifica um ponto por suas coordenadas horizontal e vertical.",
        "O gráfico de uma função contém pontos (x,f(x)) para valores de x em seu domínio.",
        "Uma função afim definida nos reais tem gráfico retilíneo, determinado por dois pontos distintos."
      ],
      "worked": [
        "f(x)=2x+1 contém (0,1) e (2,5).",
        "O ponto (−1,3) pertence ao segundo quadrante."
      ],
      "warnings": [
        "Não troque a ordem das coordenadas."
      ],
      "check": [
        "Para f(x)=x−4, o ponto com x=6 é (6,2)."
      ]
    },
    "Construção do gráfico": {
      "theory": [
        "Para construir o gráfico de uma função afim, calcule dois pares ordenados com abscissas distintas.",
        "Marque os pontos usando escalas coerentes e trace a reta quando o domínio for real.",
        "O sinal do coeficiente angular determina se a reta cresce, decresce ou é horizontal."
      ],
      "worked": [
        "f(x)=2x−4 passa por (0,−4) e (2,0).",
        "f(x)=−x+3 passa por (0,3) e (3,0)."
      ],
      "warnings": [
        "Não prolongue um modelo além de seu domínio contextual sem justificativa."
      ],
      "check": [
        "f(x)=3x+2: pontos (0,2) e (1,5)."
      ]
    },
    "Taxa de variação entre pontos": {
      "theory": [
        "A taxa de variação entre dois pontos de abscissas distintas é (y₂−y₁)/(x₂−x₁).",
        "Em uma função afim, essa razão é constante e coincide com o coeficiente angular.",
        "A unidade da taxa é a unidade da variável dependente dividida pela unidade da independente."
      ],
      "worked": [
        "Entre (1,4) e (3,10), a taxa é 3.",
        "Entre (0,8) e (4,0), a taxa é −2."
      ],
      "warnings": [
        "Mantenha a mesma ordem das diferenças."
      ],
      "check": [
        "Entre (2,5) e (6,13), a taxa é 2."
      ]
    },
    "Determinação da lei da função": {
      "theory": [
        "Dois pontos com abscissas distintas determinam uma única função afim.",
        "Calcule a=(y₂−y₁)/(x₂−x₁) e substitua um ponto em b=y−ax.",
        "Verifique a lei encontrada utilizando o segundo ponto."
      ],
      "worked": [
        "(1,5) e (3,9): a=2, b=3, f(x)=2x+3.",
        "(0,7) e (2,1): f(x)=−3x+7."
      ],
      "warnings": [
        "Não suponha b=0 sem evidência."
      ],
      "check": [
        "(2,8) e (4,14): f(x)=3x+2."
      ]
    },
    "Função afim no cotidiano": {
      "theory": [
        "Modelos afins descrevem situações com valor inicial fixo e variação constante por unidade.",
        "Identifique a variável independente, o custo fixo e a taxa unitária, mantendo unidades coerentes.",
        "O domínio pode ser restrito a valores não negativos ou inteiros conforme o contexto."
      ],
      "worked": [
        "Táxi com bandeirada 6 e R$ 3/km: C(x)=6+3x; 4 km custam R$ 18.",
        "Saldo de 100 com retirada de 10 por dia: S(t)=100−10t, para 0≤t≤10."
      ],
      "warnings": [
        "Não extrapole um modelo além das condições que o justificam."
      ],
      "check": [
        "Plano de R$ 20 mais R$ 2 por uso: 15 usos custam R$ 50."
      ]
    },
    "Interseção entre duas retas": {
      "theory": [
        "A interseção de gráficos afins ocorre quando f(x)=g(x).",
        "Iguale as expressões, resolva a equação e substitua a abscissa em uma das funções para encontrar a ordenada.",
        "Retas com coeficientes angulares iguais são paralelas distintas ou coincidentes, conforme seus interceptos."
      ],
      "worked": [
        "2x+1=x+4 implica x=3 e y=7.",
        "3x−2=−x+6 implica x=2 e y=4."
      ],
      "warnings": [
        "Não informe apenas x quando o problema pede o ponto."
      ],
      "check": [
        "x+5=2x+1: interseção (4,9)."
      ]
    },
    "Taxa de variação": {
      "theory": [
        "O coeficiente angular a mede a razão entre a variação vertical e a horizontal: a=(y₂−y₁)/(x₂−x₁), para abscissas distintas.",
        "Se a>0, a função é crescente; se a<0, decrescente; se a=0, constante. O módulo de a indica a intensidade da variação nas unidades escolhidas.",
        "Em modelos físicos ou econômicos, a possui unidades de saída por unidade de entrada. Interpretar essa taxa permite comparar modelos e estimar mudanças."
      ],
      "worked": [
        "Entre (1,3) e (4,9), a=(9−3)/(4−1)=2.",
        "f(x)=−2x+5 diminui seis unidades quando x aumenta três."
      ],
      "warnings": [
        "Use a mesma ordem dos pontos no numerador e denominador."
      ],
      "check": [
        "Determine a inclinação entre (2,8) e (6,0): −2."
      ]
    },
    "Coeficiente linear": {
      "theory": [
        "Para f(x)=ax+b, o intercepto vertical é o ponto (0,b).",
        "O coeficiente b representa o valor inicial quando a variável independente vale zero.",
        "Em modelos contextualizados, interprete b apenas quando x=0 pertence ao domínio relevante."
      ],
      "worked": [
        "f(x)=3x−5 intercepta em (0,−5).",
        "Uma tarifa 8+2x possui valor inicial 8."
      ],
      "warnings": [
        "Não confunda intercepto vertical com raiz."
      ],
      "check": [
        "f(x)=−2x+7 intercepta em (0,7)."
      ]
    },
    "Raiz da função afim": {
      "theory": [
        "O zero é uma entrada para a qual f(x)=0. Para a não nulo, ax+b=0 fornece x=−b/a.",
        "Graficamente, o zero é a abscissa da interseção com o eixo horizontal. O intercepto vertical é (0,b), um conceito diferente.",
        "Se a=0 e b não nulo, não há zero; se a=b=0, todo valor do domínio é zero. Em aplicações, uma raiz fora do domínio não representa solução válida."
      ],
      "worked": [
        "f(x)=3x−12 tem zero x=4.",
        "Um saldo S(t)=120−15t zera em t=8 períodos."
      ],
      "warnings": [
        "Não use b/a sem o sinal negativo."
      ],
      "check": [
        "Encontre o zero de f(x)=−5x+20: 4."
      ]
    }
  },
  "Função quadrática": {
    "Conceitos e fundamentos": {
      "theory": [
        "A função quadrática f(x)=ax²+bx+c exige a diferente de zero. Seu gráfico é uma parábola e c é a ordenada da interseção com o eixo vertical.",
        "As raízes são os valores de x que anulam a função. Podem ser obtidas por fatoração ou pela fórmula quadrática, dependendo dos coeficientes.",
        "O vértice representa um extremo global no domínio real e o eixo de simetria passa por sua abscissa. Esses elementos ajudam a interpretar gráficos e problemas de otimização."
      ],
      "worked": [
        "f(x)=x²−9 tem raízes −3 e 3.",
        "f(x)=(x−2)²+1 tem mínimo 1 em x=2."
      ],
      "warnings": [
        "Uma expressão com a=0 não é quadrática."
      ],
      "check": [
        "Determine as raízes de x²−25: −5 e 5."
      ]
    },
    "Concavidade e coeficiente a": {
      "theory": [
        "O sinal do coeficiente a determina a abertura da parábola: positivo para cima, negativo para baixo. O módulo de a controla sua escala vertical em relação à forma básica.",
        "Escrever f(x)=a(x−h)²+k evidencia o vértice (h,k). Como o quadrado é não negativo, o sinal de a determina se k é mínimo ou máximo.",
        "A concavidade não determina sozinha a existência de raízes. A posição do vértice em relação ao eixo horizontal também é necessária."
      ],
      "worked": [
        "f(x)=−2(x−3)²+8 tem máximo 8 em x=3.",
        "f(x)=3x²+2 tem concavidade para cima e nenhuma raiz real."
      ],
      "warnings": [
        "Não deduza a concavidade pelo sinal de b ou c."
      ],
      "check": [
        "Classifique f(x)=−x²+6x−2: concavidade para baixo."
      ]
    },
    "Discriminante e raízes": {
      "theory": [
        "O discriminante Δ=b²−4ac surge ao completar o quadrado na equação ax²+bx+c=0. Para Δ≥0, as raízes são (−b±√Δ)/(2a).",
        "Δ positivo indica duas raízes reais distintas; zero indica uma raiz dupla; negativo indica ausência de raízes reais. Graficamente, isso corresponde a cruzar, tocar ou não interceptar o eixo horizontal.",
        "A fatoração a(x−r₁)(x−r₂) é possível sobre os reais quando existem raízes reais. A soma das raízes é −b/a e o produto é c/a, contando multiplicidades."
      ],
      "worked": [
        "x²−5x+6: Δ=1, raízes 2 e 3.",
        "2x²+4x+5: Δ=16−40=−24, sem raízes reais."
      ],
      "warnings": [
        "Inclua o sinal de b ao calcular b² e use 2a como denominador completo."
      ],
      "check": [
        "Para x²−6x+9, Δ=0 e a raiz dupla é 3."
      ]
    },
    "Vértice da parábola": {
      "theory": [
        "A abscissa do vértice é h=−b/(2a), obtida completando o quadrado ou pela simetria das raízes quando reais. A ordenada é k=f(h)=−Δ/(4a).",
        "O vértice fornece mínimo se a>0 e máximo se a<0. Em domínio restrito, também é necessário comparar os extremos admissíveis do intervalo.",
        "Em otimização, interprete as unidades de h e k. Quando a entrada deve ser inteira, compare os inteiros admissíveis próximos do vértice."
      ],
      "worked": [
        "f(x)=x²−6x+5 tem vértice (3,−4).",
        "L(x)=−2x²+40x−50 tem máximo em x=10, com L(10)=150."
      ],
      "warnings": [
        "Não confunda a abscissa do vértice com o valor máximo ou mínimo."
      ],
      "check": [
        "Encontre o vértice de x²+4x+7: (−2,3)."
      ]
    },
    "Raízes por fatoração": {
      "theory": [
        "Os zeros de uma função quadrática são os valores de x para os quais f(x)=0.",
        "Quando a expressão está fatorada, a propriedade do produto nulo permite igualar cada fator a zero.",
        "O coeficiente líder não nulo não altera as raízes da forma a(x−r)(x−s)."
      ],
      "worked": [
        "x²−5x+6=(x−2)(x−3): raízes 2 e 3.",
        "2x²−8=2(x−2)(x+2): raízes ±2."
      ],
      "warnings": [
        "Não iguale a zero fatores constantes não nulos."
      ],
      "check": [
        "x²−7x+10=0: raízes 2 e 5."
      ]
    },
    "Valor máximo": {
      "theory": [
        "Uma parábola com coeficiente a negativo possui máximo global no domínio real.",
        "A abscissa do vértice é −b/(2a); substitua esse valor na função para obter o máximo.",
        "Em domínio restrito, compare o vértice, quando admissível, com os extremos incluídos."
      ],
      "worked": [
        "f(x)=−x²+6x tem máximo 9 em x=3.",
        "f(x)=−2(x−4)²+7 tem máximo 7."
      ],
      "warnings": [
        "Não confunda abscissa do vértice com valor máximo."
      ],
      "check": [
        "f(x)=−x²+8x−3: máximo 13."
      ]
    },
    "Coeficientes da função quadrática": {
      "theory": [
        "Na expressão ax²+bx+c, a deve ser diferente de zero.",
        "O sinal de a determina a concavidade, e c indica a interseção com o eixo vertical.",
        "Os coeficientes a e b determinam conjuntamente a abscissa do vértice, enquanto o discriminante depende dos três coeficientes."
      ],
      "worked": [
        "Em 2x²−3x+5, a=2,b=−3,c=5.",
        "Em −x²+4, a=−1,b=0,c=4."
      ],
      "warnings": [
        "Inclua o sinal ao identificar coeficientes."
      ],
      "check": [
        "Em 7x−3x², a=−3,b=7,c=0."
      ]
    },
    "Valor numérico de uma função quadrática": {
      "theory": [
        "Calcular f(t) exige substituir x por t em todos os termos da expressão.",
        "Use parênteses ao substituir valores negativos e execute potências antes das multiplicações.",
        "O resultado fornece a ordenada do ponto do gráfico correspondente à abscissa t."
      ],
      "worked": [
        "f(x)=2x²−3x+1: f(2)=3.",
        "f(x)=x²+2x: f(−3)=3."
      ],
      "warnings": [
        "Não interprete (−3)² como −9."
      ],
      "check": [
        "f(x)=3x²−2: f(−2)=10."
      ]
    },
    "Fórmula resolutiva de Bhaskara": {
      "theory": [
        "A fórmula x=(−b±√Δ)/(2a), com Δ=b²−4ac, resolve equações quadráticas.",
        "Organize a equação na forma ax²+bx+c=0 antes de identificar coeficientes.",
        "Para Δ não negativo, calcule separadamente os sinais positivo e negativo; quando Δ=0 os resultados coincidem."
      ],
      "worked": [
        "x²−3x+2=0: Δ=1, raízes 1 e 2.",
        "2x²+x−3=0: Δ=25, raízes 1 e −3/2."
      ],
      "warnings": [
        "O denominador 2a divide todo o numerador."
      ],
      "check": [
        "x²+2x−8=0: raízes 2 e −4."
      ]
    },
    "Discriminante e interseções com eixo x": {
      "theory": [
        "As interseções com o eixo x correspondem às raízes reais de f(x)=0.",
        "Δ positivo indica duas interseções; Δ zero indica tangência; Δ negativo indica ausência de interseções reais.",
        "A concavidade e o discriminante, em conjunto, permitem determinar o sinal da função em intervalos."
      ],
      "worked": [
        "x²−4 cruza o eixo em −2 e 2.",
        "(x−3)² toca o eixo em 3."
      ],
      "warnings": [
        "Não confunda interseção com eixo x e intercepto vertical."
      ],
      "check": [
        "x²+1 não intercepta o eixo x."
      ]
    },
    "Máximo e mínimo": {
      "theory": [
        "O vértice de uma parábola representa mínimo quando a>0 e máximo quando a<0.",
        "A forma a(x−h)²+k evidencia o vértice (h,k), pois o quadrado é não negativo.",
        "Em intervalos fechados e limitados, compare os valores nos extremos e no vértice se estiver no intervalo."
      ],
      "worked": [
        "(x−2)²+5 tem mínimo 5.",
        "−(x+1)²+4 tem máximo 4."
      ],
      "warnings": [
        "Não atribua máximo global a parábola de concavidade positiva."
      ],
      "check": [
        "2(x−3)²−8 tem mínimo −8."
      ]
    },
    "Eixo de simetria": {
      "theory": [
        "A reta vertical x=−b/(2a) é o eixo de simetria da parábola.",
        "Pontos equidistantes dessa reta possuem a mesma ordenada.",
        "Quando existem duas raízes reais, a abscissa do vértice é a média aritmética delas."
      ],
      "worked": [
        "x²−6x+5 tem eixo x=3.",
        "Para raízes −2 e 8, o eixo é x=3."
      ],
      "warnings": [
        "O eixo é uma reta vertical, não um ponto."
      ],
      "check": [
        "f(x)=2x²+8x: eixo x=−2."
      ]
    },
    "Sinal da função quadrática": {
      "theory": [
        "Com duas raízes distintas, o sinal externo ao intervalo entre raízes coincide com o sinal de a.",
        "No intervalo interno, o sinal é oposto ao de a. Nas raízes, a função vale zero.",
        "Com raiz dupla, o sinal não muda ao atravessá-la; sem raízes reais, o sinal coincide sempre com a."
      ],
      "worked": [
        "x²−9 é negativo para −3<x<3.",
        "−x²+4 é positivo para −2<x<2."
      ],
      "warnings": [
        "Inclua raízes apenas quando a desigualdade admite igualdade."
      ],
      "check": [
        "x²−4x≤0: 0≤x≤4."
      ]
    },
    "Problemas de área com parábolas": {
      "theory": [
        "Restrições de perímetro podem expressar um lado de um retângulo em função do outro.",
        "O produto dos lados gera uma função quadrática cuja concavidade frequentemente é negativa.",
        "Determine o domínio de comprimentos positivos e verifique se o vértice pertence a ele antes de interpretar a área máxima."
      ],
      "worked": [
        "Perímetro 20: A(x)=x(10−x), máximo 25 em x=5.",
        "Com soma dos lados 12, A(x)=12x−x², máximo 36."
      ],
      "warnings": [
        "Não aceite comprimentos negativos."
      ],
      "check": [
        "Perímetro 32: área máxima 64, lados 8 e 8."
      ]
    }
  },
  "Razões e proporções": {
    "Conceitos e fundamentos": {
      "theory": [
        "Razão compara quantidades por divisão, com denominador não nulo. Grandezas de mesma dimensão devem ser expressas em unidades compatíveis.",
        "Proporção é igualdade entre razões. Em a/b=c/d, com denominadores não nulos, a multiplicação cruzada fornece ad=bc.",
        "Proporcionalidade direta mantém constante o quociente entre grandezas; inversa mantém constante o produto. A escolha depende da relação real entre as variáveis."
      ],
      "worked": [
        "3 cadernos por R$ 15 equivalem a R$ 5 por unidade; sete custam R$ 35.",
        "2/5=x/20 implica x=8."
      ],
      "warnings": [
        "Não confunda razão entre partes com razão entre parte e total."
      ],
      "check": [
        "Divida 180 na razão 2:7: 40 e 140."
      ]
    },
    "Proporcionalidade direta": {
      "theory": [
        "Duas grandezas são diretamente proporcionais quando y=kx, com constante k. Para entradas não nulas, y/x permanece constante.",
        "O gráfico é uma reta que passa pela origem. Dobrar a entrada dobra a saída; uma parcela fixa não nula impede proporcionalidade direta.",
        "A taxa unitária permite resolver problemas sem memorizar a regra de três. Verifique se preço, rendimento ou velocidade permanecem constantes."
      ],
      "worked": [
        "4 unidades custam R$ 20; sete custam 7×5=R$ 35.",
        "A 60 km/h constantes, 2,5 horas correspondem a 150 km."
      ],
      "warnings": [
        "Uma relação crescente não é necessariamente diretamente proporcional."
      ],
      "check": [
        "Se 8 kg custam R$ 56, 11 kg custam R$ 77."
      ]
    },
    "Proporcionalidade inversa": {
      "theory": [
        "Na proporcionalidade inversa, y=k/x, com x não nulo. O produto xy é constante e multiplicar x por um fator divide y pelo mesmo fator.",
        "Em problemas de trabalho, a relação pressupõe produtividade individual constante, tarefa divisível e ausência de interferência entre trabalhadores.",
        "O gráfico não é uma reta: para grandezas positivas, é um ramo de hipérbole. Uma relação decrescente só é inversamente proporcional quando o produto permanece constante."
      ],
      "worked": [
        "3 máquinas levam 12 horas; seis máquinas levam 36/6=6 horas.",
        "Para percorrer 240 km, a 80 km/h são necessárias três horas; a 60 km/h, quatro horas."
      ],
      "warnings": [
        "Não aplique proporcionalidade inversa sem verificar as hipóteses."
      ],
      "check": [
        "Cinco trabalhadores levam 12 dias; oito levam 60/8=7,5 dias nas mesmas condições."
      ]
    },
    "Escalas em mapas": {
      "theory": [
        "Escala é a razão entre comprimento representado e comprimento real na mesma unidade.",
        "Na escala 1:n, uma unidade no mapa corresponde a n unidades reais.",
        "Converta as unidades antes de calcular a razão ou interpretar distâncias."
      ],
      "worked": [
        "Em 1:100000, 3 cm representam 3 km.",
        "Em 1:50000, 2 km correspondem a 4 cm."
      ],
      "warnings": [
        "Não misture centímetros e quilômetros sem conversão."
      ],
      "check": [
        "Em 1:200000, 5 cm representam 10 km."
      ]
    },
    "Regra de três inversa": {
      "theory": [
        "Grandezas inversamente proporcionais possuem produto constante.",
        "Se uma grandeza dobra, a outra cai à metade, desde que as condições permaneçam constantes.",
        "Modele a situação pela igualdade dos produtos e verifique a plausibilidade do resultado."
      ],
      "worked": [
        "4 trabalhadores fazem tarefa em 6 dias; 8 fazem em 3 dias, com produtividade igual.",
        "60 km/h por 4 h corresponde a 80 km/h por 3 h na mesma distância."
      ],
      "warnings": [
        "Não aplique proporcionalidade inversa sem verificar a hipótese."
      ],
      "check": [
        "6 máquinas em 10 h; 12 máquinas em 5 h."
      ]
    },
    "Razão entre grandezas": {
      "theory": [
        "Uma razão compara duas quantidades por divisão, com denominador não nulo.",
        "Razões entre grandezas de mesma natureza podem ser adimensionais após conversão de unidades.",
        "Razões entre grandezas diferentes possuem unidades compostas, como km/h ou R$/kg."
      ],
      "worked": [
        "12 alunos em 30 representam razão 2/5.",
        "R$ 24 por 3 kg corresponde a R$ 8/kg."
      ],
      "warnings": [
        "A ordem da comparação altera a razão."
      ],
      "check": [
        "18 para 24 simplifica para 3/4."
      ]
    },
    "Proporções e produto cruzado": {
      "theory": [
        "Uma proporção é uma igualdade entre duas razões.",
        "Para denominadores não nulos, a/b=c/d equivale a ad=bc.",
        "O produto cruzado permite determinar incógnitas, mas as restrições dos denominadores devem ser preservadas."
      ],
      "worked": [
        "x/6=4/3 implica x=8.",
        "5/8=15/24, pois 120=120."
      ],
      "warnings": [
        "Não use produto cruzado em expressões que não constituem igualdade de razões."
      ],
      "check": [
        "7/x=14/10 implica x=5."
      ]
    },
    "Regra de três simples direta": {
      "theory": [
        "Na proporcionalidade direta, o quociente entre as grandezas é constante.",
        "Organize os pares correspondentes e escreva uma igualdade de razões na mesma ordem.",
        "A solução deve aumentar quando a grandeza de referência aumenta, para constantes positivas."
      ],
      "worked": [
        "3 kg custam R$ 21; 5 kg custam R$ 35.",
        "4 litros cobrem 20 m²; 7 litros cobrem 35 m²."
      ],
      "warnings": [
        "Não suponha proporcionalidade quando existe tarifa fixa adicional."
      ],
      "check": [
        "6 unidades custam R$ 42; 9 custam R$ 63."
      ]
    },
    "Regra de três composta": {
      "theory": [
        "A regra de três composta relaciona uma incógnita a duas ou mais grandezas.",
        "Classifique cada relação como direta ou inversa mantendo as demais constantes.",
        "Multiplique os fatores de variação adequados, invertendo aqueles que representam relações inversas."
      ],
      "worked": [
        "4 máquinas produzem 120 peças em 3 h; 6 máquinas em 5 h produzem 300 peças.",
        "6 pessoas concluem 120 unidades em 4 dias; 3 pessoas concluem 180 em 12 dias, com produtividade constante."
      ],
      "warnings": [
        "Não inverta todas as razões indiscriminadamente."
      ],
      "check": [
        "2 máquinas em 3 h fazem 60 peças; 4 máquinas em 6 h fazem 240."
      ]
    },
    "Divisão proporcional": {
      "theory": [
        "Dividir um total diretamente em proporção a pesos positivos exige somar os pesos.",
        "Cada parcela é o total multiplicado pela razão entre seu peso e a soma dos pesos.",
        "Na divisão inversamente proporcional, use os recíprocos dos pesos e normalize sua soma."
      ],
      "worked": [
        "R$ 500 na razão 2:3 resulta em R$ 200 e R$ 300.",
        "R$ 600 inversamente a 2 e 4 resulta em R$ 400 e R$ 200."
      ],
      "warnings": [
        "Não divida pelo peso individual sem normalizar."
      ],
      "check": [
        "Divida 840 na razão 3:4: 360 e 480."
      ]
    },
    "Densidade e velocidade média": {
      "theory": [
        "Densidade de massa é a razão entre massa e volume; velocidade escalar média é a distância percorrida dividida pelo tempo total.",
        "As unidades devem ser compatíveis, como kg/m³ e km/h.",
        "Em percursos com velocidades diferentes, calcule a distância total e o tempo total, em vez de simplesmente tirar a média das velocidades."
      ],
      "worked": [
        "600 g em 200 cm³ correspondem a 3 g/cm³.",
        "150 km em 3 h correspondem a 50 km/h."
      ],
      "warnings": [
        "Não confunda velocidade escalar média com velocidade vetorial média."
      ],
      "check": [
        "240 km em 4 h: velocidade escalar média 60 km/h."
      ]
    },
    "Grandezas diretamente proporcionais": {
      "theory": [
        "Duas grandezas são diretamente proporcionais quando y=kx, com constante k. Para entradas não nulas, y/x permanece constante.",
        "O gráfico é uma reta que passa pela origem. Dobrar a entrada dobra a saída; uma parcela fixa não nula impede proporcionalidade direta.",
        "A taxa unitária permite resolver problemas sem memorizar a regra de três. Verifique se preço, rendimento ou velocidade permanecem constantes."
      ],
      "worked": [
        "4 unidades custam R$ 20; sete custam 7×5=R$ 35.",
        "A 60 km/h constantes, 2,5 horas correspondem a 150 km."
      ],
      "warnings": [
        "Uma relação crescente não é necessariamente diretamente proporcional."
      ],
      "check": [
        "Se 8 kg custam R$ 56, 11 kg custam R$ 77."
      ]
    },
    "Grandezas inversamente proporcionais": {
      "theory": [
        "Na proporcionalidade inversa, y=k/x, com x não nulo. O produto xy é constante e multiplicar x por um fator divide y pelo mesmo fator.",
        "Em problemas de trabalho, a relação pressupõe produtividade individual constante, tarefa divisível e ausência de interferência entre trabalhadores.",
        "O gráfico não é uma reta: para grandezas positivas, é um ramo de hipérbole. Uma relação decrescente só é inversamente proporcional quando o produto permanece constante."
      ],
      "worked": [
        "3 máquinas levam 12 horas; seis máquinas levam 36/6=6 horas.",
        "Para percorrer 240 km, a 80 km/h são necessárias três horas; a 60 km/h, quatro horas."
      ],
      "warnings": [
        "Não aplique proporcionalidade inversa sem verificar as hipóteses."
      ],
      "check": [
        "Cinco trabalhadores levam 12 dias; oito levam 60/8=7,5 dias nas mesmas condições."
      ]
    },
    "Regra de três simples inversa": {
      "theory": [
        "Grandezas inversamente proporcionais possuem produto constante.",
        "Se uma grandeza dobra, a outra cai à metade, desde que as condições permaneçam constantes.",
        "Modele a situação pela igualdade dos produtos e verifique a plausibilidade do resultado."
      ],
      "worked": [
        "4 trabalhadores fazem tarefa em 6 dias; 8 fazem em 3 dias, com produtividade igual.",
        "60 km/h por 4 h corresponde a 80 km/h por 3 h na mesma distância."
      ],
      "warnings": [
        "Não aplique proporcionalidade inversa sem verificar a hipótese."
      ],
      "check": [
        "6 máquinas em 10 h; 12 máquinas em 5 h."
      ]
    },
    "Escalas cartográficas": {
      "theory": [
        "Escala é a razão entre comprimento representado e comprimento real na mesma unidade.",
        "Na escala 1:n, uma unidade no mapa corresponde a n unidades reais.",
        "Converta as unidades antes de calcular a razão ou interpretar distâncias."
      ],
      "worked": [
        "Em 1:100000, 3 cm representam 3 km.",
        "Em 1:50000, 2 km correspondem a 4 cm."
      ],
      "warnings": [
        "Não misture centímetros e quilômetros sem conversão."
      ],
      "check": [
        "Em 1:200000, 5 cm representam 10 km."
      ]
    }
  },
  "Funções exponenciais e logarítmicas": {
    "Conceitos e fundamentos": {
      "theory": [
        "A função exponencial f(x)=aˣ possui base positiva diferente de 1 e expoente variável. Seu domínio é real e sua imagem é o conjunto dos reais positivos.",
        "A função logarítmica é sua inversa: logₐb=c equivale a aᶜ=b, com argumento positivo. Os gráficos são simétricos em relação à reta y=x.",
        "Esses modelos descrevem mudanças multiplicativas e permitem recuperar o tempo ou expoente necessário para atingir determinado valor."
      ],
      "worked": [
        "2⁵=32 equivale a log₂32=5.",
        "Se 3ˣ=1/9, então x=−2."
      ],
      "warnings": [
        "Não confunda função exponencial com potência de variável na base."
      ],
      "check": [
        "Resolva 5ˣ=125: x=3."
      ]
    },
    "Crescimento exponencial": {
      "theory": [
        "Para a>1, a função aˣ cresce; para 0<a<1, decresce. Em intervalos iguais de entrada, os valores são multiplicados pelo mesmo fator.",
        "Um modelo P(t)=P₀aᵗ representa quantidade inicial P₀ e fator por período a. Uma taxa de crescimento i corresponde a a=1+i; uma redução de taxa d corresponde a a=1−d.",
        "O crescimento exponencial difere do linear: os acréscimos absolutos variam, embora a taxa relativa permaneça constante. Modelos reais podem perder validade quando surgem limites de recursos."
      ],
      "worked": [
        "Uma população inicial de 500 cresce 20% por período: P(3)=500×1,2³=864.",
        "Uma quantidade de 80 reduz à metade por período: após três períodos restam 10."
      ],
      "warnings": [
        "Não some taxas sucessivas como se incidissem sempre sobre a base inicial."
      ],
      "check": [
        "Calcule 200×1,1²: 242."
      ]
    },
    "Logaritmo como expoente": {
      "theory": [
        "O logaritmo logₐb é o expoente que transforma a base a no argumento b. Exige a>0, a diferente de 1 e b>0.",
        "As propriedades logₐ(uv)=logₐu+logₐv e logₐ(u/v)=logₐu−logₐv decorrem das propriedades exponenciais, para argumentos positivos.",
        "A mudança de base permite calcular logₐb=ln(b)/ln(a). Em equações logarítmicas, determine o domínio antes de transformar as expressões."
      ],
      "worked": [
        "log₃81=4, pois 3⁴=81.",
        "log₂(x−1)=3 implica x−1=8 e x=9, admissível pois x>1."
      ],
      "warnings": [
        "O logaritmo de uma soma não é a soma dos logaritmos."
      ],
      "check": [
        "Calcule log₅(1/25): −2."
      ]
    },
    "Equações exponenciais": {
      "theory": [
        "Uma equação exponencial contém a incógnita no expoente. Para bases positivas diferentes de um, a função exponencial é injetiva.",
        "Quando os dois membros podem ser escritos com a mesma base, iguale os expoentes. Caso contrário, logaritmos podem isolar a incógnita.",
        "Verifique as soluções na expressão original, especialmente quando houver substituições ou somas de potências."
      ],
      "worked": [
        "2ˣ=32 implica x=5.",
        "3^(2x−1)=27 implica 2x−1=3 e x=2."
      ],
      "warnings": [
        "Não iguale expoentes de bases diferentes."
      ],
      "check": [
        "5^(x+1)=125: x=2."
      ]
    },
    "Propriedade do produto dos logaritmos": {
      "theory": [
        "Para a>0, a≠1 e u,v positivos, logₐ(uv)=logₐu+logₐv.",
        "A identidade decorre da multiplicação de potências de mesma base, cujos expoentes se somam.",
        "Ela permite decompor produtos ou reunir somas de logaritmos, preservando as restrições de domínio."
      ],
      "worked": [
        "log₂(8×4)=3+2=5.",
        "log₁₀2+log₁₀5=log₁₀10=1."
      ],
      "warnings": [
        "Não distribua logaritmo sobre uma soma."
      ],
      "check": [
        "log₃9+log₃27=5."
      ]
    },
    "Potências de base positiva": {
      "theory": [
        "Para a>0, a potência aˣ está definida para todo x real e possui valor positivo.",
        "Se a>1, a função é crescente; se 0<a<1, é decrescente. A base um produz função constante.",
        "Expoentes racionais relacionam potências e raízes; expoentes negativos representam recíprocos."
      ],
      "worked": [
        "4^(1/2)=2.",
        "(1/2)⁻³=8."
      ],
      "warnings": [
        "Uma exponencial de base positiva nunca assume valor zero."
      ],
      "check": [
        "27^(2/3)=9."
      ]
    },
    "Decaimento exponencial": {
      "theory": [
        "O modelo y=C·aᵗ, com C>0 e 0<a<1, representa decaimento exponencial.",
        "Uma redução percentual constante r por período corresponde ao fator a=1−r, com 0<r<1.",
        "A meia-vida é o intervalo necessário para reduzir o valor à metade; após n meias-vidas resta C/2ⁿ."
      ],
      "worked": [
        "1000 com redução de 20% por período resulta em 640 após dois períodos.",
        "80 unidades após três meias-vidas tornam-se 10."
      ],
      "warnings": [
        "Não subtraia sempre a mesma quantidade em um decaimento percentual."
      ],
      "check": [
        "500 com redução de 10% por dois períodos: 405."
      ]
    },
    "Equações exponenciais por substituição": {
      "theory": [
        "Expressões com potências relacionadas podem ser convertidas em equações algébricas por substituição.",
        "Se t=aˣ, então a^(2x)=t² e t>0. Resolva a equação em t antes de recuperar x.",
        "Descarte raízes não positivas de t e confirme as soluções obtidas na equação original."
      ],
      "worked": [
        "4ˣ−5·2ˣ+4=0: t²−5t+4=0, t=1 ou 4; x=0 ou 2.",
        "9ˣ−10·3ˣ+9=0: t=1 ou 9; x=0 ou 2."
      ],
      "warnings": [
        "Não aceite t negativo quando t representa uma potência positiva."
      ],
      "check": [
        "4ˣ−3·2ˣ+2=0: x=0 ou 1."
      ]
    },
    "Definição de logaritmo": {
      "theory": [
        "O logaritmo logₐb é o expoente x que satisfaz aˣ=b, com a>0, a≠1 e b>0.",
        "A função logarítmica é inversa da exponencial de mesma base. Seu domínio é o conjunto dos reais positivos.",
        "As identidades logₐ1=0 e logₐa=1 decorrem diretamente da definição."
      ],
      "worked": [
        "log₂32=5.",
        "log₃(1/9)=−2."
      ],
      "warnings": [
        "Não calcule logaritmo real de argumento negativo ou zero."
      ],
      "check": [
        "log₅125=3."
      ]
    },
    "Logaritmo do quociente": {
      "theory": [
        "Para argumentos positivos, logₐ(u/v)=logₐu−logₐv.",
        "A propriedade decorre da divisão de potências de mesma base, que subtrai expoentes.",
        "Ao decompor um quociente em logaritmos separados, ambos os argumentos precisam ser positivos."
      ],
      "worked": [
        "log₂(32/4)=5−2=3.",
        "log₃81−log₃9=4−2=2."
      ],
      "warnings": [
        "Não divida os valores dos logaritmos."
      ],
      "check": [
        "log₅(125/5)=2."
      ]
    },
    "Logaritmo da potência": {
      "theory": [
        "Para u>0, logₐ(uʳ)=r logₐu, com base válida e expoente real r.",
        "A propriedade decorre da potência de potência e permite transformar expoentes em fatores.",
        "A identidade é útil para resolver equações exponenciais, mas não elimina as restrições de domínio."
      ],
      "worked": [
        "log₂(8²)=2·3=6.",
        "log₁₀√1000=1,5."
      ],
      "warnings": [
        "Não eleve o logaritmo à potência no lugar de multiplicá-lo."
      ],
      "check": [
        "log₃(27⁴)=12."
      ]
    },
    "Mudança de base": {
      "theory": [
        "A identidade logₐb=log꜀b/log꜀a permite utilizar qualquer base c positiva diferente de um.",
        "O denominador não é zero porque a≠1. A fórmula decorre da aplicação de logaritmo à igualdade aˣ=b.",
        "Calculadoras com logaritmo decimal ou natural podem avaliar logaritmos de outras bases por essa relação."
      ],
      "worked": [
        "log₄8=log₂8/log₂4=3/2.",
        "log₉3=1/2."
      ],
      "warnings": [
        "Não inverta numerador e denominador."
      ],
      "check": [
        "log₈4=2/3."
      ]
    },
    "Equações logarítmicas": {
      "theory": [
        "Equações logarítmicas exigem argumentos positivos e bases válidas.",
        "Determine o domínio antes de combinar logaritmos ou converter a equação para forma exponencial.",
        "Ao resolver a equação algébrica resultante, descarte candidatos que violem as restrições iniciais."
      ],
      "worked": [
        "log₂(x−1)=3 implica x=9.",
        "log₃x+log₃(x−2)=1 implica x(x−2)=3; somente x=3 satisfaz o domínio."
      ],
      "warnings": [
        "Não aceite raízes que tornem argumentos não positivos."
      ],
      "check": [
        "log₅(x+2)=2: x=23."
      ]
    },
    "Equações exponenciais com mesma base": {
      "theory": [
        "Uma equação exponencial contém a incógnita no expoente. Para bases positivas diferentes de um, a função exponencial é injetiva.",
        "Quando os dois membros podem ser escritos com a mesma base, iguale os expoentes. Caso contrário, logaritmos podem isolar a incógnita.",
        "Verifique as soluções na expressão original, especialmente quando houver substituições ou somas de potências."
      ],
      "worked": [
        "2ˣ=32 implica x=5.",
        "3^(2x−1)=27 implica 2x−1=3 e x=2."
      ],
      "warnings": [
        "Não iguale expoentes de bases diferentes."
      ],
      "check": [
        "5^(x+1)=125: x=2."
      ]
    }
  },
  "Progressões PA e PG": {
    "Conceitos e fundamentos": {
      "theory": [
        "Uma sequência é uma lista ordenada de termos indexados. Na progressão aritmética, a diferença entre termos consecutivos é constante; na geométrica, cada termo é obtido multiplicando o anterior por uma razão fixa.",
        "A PA representa mudanças aditivas e seu termo geral é a₁+(n−1)r. A PG representa mudanças multiplicativas e seu termo geral é a₁q^(n−1).",
        "Identificar o padrão exige verificar mais de um par de termos. Uma sequência constante não nula pode ser simultaneamente PA de razão zero e PG de razão um."
      ],
      "worked": [
        "4,7,10,13 é PA de razão 3.",
        "3,6,12,24 é PG de razão 2."
      ],
      "warnings": [
        "Não confunda diferença constante com quociente constante."
      ],
      "check": [
        "Classifique 81,27,9,3: PG de razão 1/3."
      ]
    },
    "Termo geral da PA": {
      "theory": [
        "Em uma PA, cada termo é obtido adicionando a razão r ao anterior. Após n−1 incrementos, temos aₙ=a₁+(n−1)r.",
        "A razão pode ser positiva, negativa ou nula. Para dois termos conhecidos, r=(aⱼ−aᵢ)/(j−i), quando os índices são distintos.",
        "A soma dos n primeiros termos é Sₙ=n(a₁+aₙ)/2, pois os pares de termos equidistantes dos extremos têm a mesma soma."
      ],
      "worked": [
        "Na PA 2,5,8,..., a₆=2+5×3=17.",
        "A soma dos dez primeiros termos de 1,3,5,... é 10(1+19)/2=100."
      ],
      "warnings": [
        "Use n−1 incrementos, não n."
      ],
      "check": [
        "Na PA de primeiro termo 12 e razão −2, a₇=0."
      ]
    },
    "Termo geral da PG": {
      "theory": [
        "Em uma PG, cada termo é o anterior multiplicado por q. Assim, aₙ=a₁q^(n−1). Para termos anteriores não nulos, q é o quociente entre consecutivos.",
        "Razões positivas maiores que um ampliam o módulo dos termos; entre zero e um, reduzem-no. Razões negativas alternam sinais quando os termos são não nulos.",
        "Para q diferente de 1, a soma finita é Sₙ=a₁(1−qⁿ)/(1−q). Se |q|<1, a soma infinita converge para a₁/(1−q)."
      ],
      "worked": [
        "Na PG 3,6,12,..., a₅=3×2⁴=48.",
        "A soma 8+4+2+1 é 8(1−(1/2)⁴)/(1−1/2)=15."
      ],
      "warnings": [
        "Não aplique a fórmula da soma infinita quando |q|≥1."
      ],
      "check": [
        "Na PG de primeiro termo 5 e razão 3, a₄=135."
      ]
    },
    "Soma dos termos da PA": {
      "theory": [
        "A soma dos n primeiros termos de uma PA é Sₙ=n(a₁+aₙ)/2.",
        "A fórmula decorre do pareamento dos termos extremos, cuja soma permanece constante.",
        "Quando o último termo não é conhecido, calcule aₙ=a₁+(n−1)r antes de aplicar a soma."
      ],
      "worked": [
        "2+4+6+8+10=5(2+10)/2=30.",
        "PA com a₁=3,r=4,n=6: a₆=23 e S₆=78."
      ],
      "warnings": [
        "Não confunda número de termos com número de intervalos."
      ],
      "check": [
        "Some os dez primeiros naturais positivos: 55."
      ]
    },
    "Identificando uma PA": {
      "theory": [
        "Uma progressão aritmética possui diferença constante entre termos consecutivos.",
        "A razão r pode ser positiva, negativa ou nula. O termo geral é aₙ=a₁+(n−1)r.",
        "Para verificar uma sequência finita, compare todas as diferenças consecutivas, não apenas a primeira."
      ],
      "worked": [
        "3,7,11,15 é PA de razão 4.",
        "9,6,3,0 é PA de razão −3."
      ],
      "warnings": [
        "Não confunda diferença constante com quociente constante."
      ],
      "check": [
        "5,8,11,14: razão 3."
      ]
    },
    "PA decrescente": {
      "theory": [
        "Uma PA é estritamente decrescente quando sua razão é negativa.",
        "Cada termo é obtido adicionando a razão ao anterior, portanto os valores diminuem por uma quantidade fixa.",
        "O termo geral permite localizar quando a sequência atinge ou ultrapassa determinado limite."
      ],
      "worked": [
        "20,17,14,11 tem razão −3.",
        "Com a₁=50,r=−5, a₈=15."
      ],
      "warnings": [
        "Não use o módulo da razão na fórmula do termo geral."
      ],
      "check": [
        "a₁=30,r=−4: a₆=10."
      ]
    },
    "Identificando uma PG": {
      "theory": [
        "Uma progressão geométrica satisfaz aₙ₊₁=q·aₙ para uma razão constante q.",
        "Quando os termos anteriores são não nulos, a razão pode ser encontrada pelo quociente de termos consecutivos.",
        "Razões negativas alternam sinais; razões entre zero e um reduzem o módulo dos termos não nulos."
      ],
      "worked": [
        "2,6,18,54 tem q=3.",
        "8,−4,2,−1 tem q=−1/2."
      ],
      "warnings": [
        "Não divida por um termo nulo para determinar a razão."
      ],
      "check": [
        "81,27,9,3: q=1/3."
      ]
    },
    "Soma finita da PG": {
      "theory": [
        "Para q≠1, a soma dos n primeiros termos é Sₙ=a₁(1−qⁿ)/(1−q).",
        "A fórmula resulta da subtração entre a soma original e a soma multiplicada por q.",
        "Quando q=1, todos os termos são iguais e Sₙ=na₁."
      ],
      "worked": [
        "2+6+18+54=2(1−3⁴)/(1−3)=80.",
        "5+5+5+5=20."
      ],
      "warnings": [
        "Não aplique a fórmula com denominador zero quando q=1."
      ],
      "check": [
        "1+2+4+8+16=31."
      ]
    },
    "Soma de PG infinita": {
      "theory": [
        "Uma PG infinita não trivial possui soma convergente quando |q|<1.",
        "Nesse caso, qⁿ tende a zero e a soma é S=a₁/(1−q).",
        "A convergência significa que as somas parciais se aproximam de um limite, não que exista um último termo."
      ],
      "worked": [
        "1+1/2+1/4+…=2.",
        "3−1,5+0,75−…=3/(1+0,5)=2."
      ],
      "warnings": [
        "Não use a fórmula de soma infinita para |q|≥1."
      ],
      "check": [
        "4+2+1+…=8."
      ]
    },
    "Interpolação aritmética": {
      "theory": [
        "Interpolar k meios aritméticos entre A e B significa construir uma PA com k+2 termos.",
        "Existem k+1 intervalos iguais, portanto r=(B−A)/(k+1).",
        "Calcule os termos intermediários adicionando sucessivamente a razão ao extremo inicial."
      ],
      "worked": [
        "Entre 2 e 14, inserir dois meios: r=4, termos 6 e 10.",
        "Entre 20 e 5, inserir dois meios: r=−5, termos 15 e 10."
      ],
      "warnings": [
        "Não divida a diferença apenas pelo número de meios."
      ],
      "check": [
        "Entre 4 e 20, três meios: 8,12,16."
      ]
    },
    "Progressões em situações reais": {
      "theory": [
        "Uma PA modela mudanças absolutas constantes; uma PG modela mudanças multiplicativas constantes.",
        "Identifique o instante inicial e a convenção de índices antes de escolher a fórmula.",
        "Diferencie o valor em determinado período da soma acumulada dos valores ao longo dos períodos."
      ],
      "worked": [
        "Economizar R$ 100 no primeiro mês e aumentar R$ 20 por mês: sexto aporte R$ 200.",
        "Uma população inicial de 500 que dobra a cada período chega a 4000 após três períodos."
      ],
      "warnings": [
        "Não modele crescimento percentual constante por PA."
      ],
      "check": [
        "Aportes de R$ 50,60,70,80 totalizam R$ 260."
      ]
    }
  },
  "Trigonometria": {
    "Conceitos e fundamentos": {
      "theory": [
        "A trigonometria relaciona ângulos e comprimentos. Em triângulos retângulos, as razões trigonométricas dependem do ângulo agudo escolhido, e não do tamanho absoluto do triângulo.",
        "Seno é cateto oposto dividido pela hipotenusa; cosseno é cateto adjacente dividido pela hipotenusa; tangente é cateto oposto dividido pelo adjacente.",
        "A semelhança de triângulos justifica a constância dessas razões. O teorema de Pitágoras fornece a identidade sen²θ+cos²θ=1."
      ],
      "worked": [
        "Com catetos 3 e 4 e hipotenusa 5, para o ângulo oposto a 3, senθ=3/5.",
        "Se cosθ=4/5 e θ é agudo, senθ=3/5."
      ],
      "warnings": [
        "Identifique os catetos em relação ao ângulo indicado."
      ],
      "check": [
        "Se senθ=5/13 e θ é agudo, cosθ=12/13."
      ]
    },
    "Teorema de Pitágoras": {
      "theory": [
        "Em um triângulo retângulo, a hipotenusa c é o lado oposto ao ângulo de 90°. Os catetos a e b satisfazem a²+b²=c².",
        "A relação permite determinar qualquer lado quando os outros dois são conhecidos. Para encontrar um cateto, subtraia seu quadrado correspondente do quadrado da hipotenusa.",
        "A recíproca também vale: se os comprimentos positivos de um triângulo satisfazem essa igualdade com o maior lado como c, o triângulo é retângulo."
      ],
      "worked": [
        "Catetos 5 e 12: c=√169=13.",
        "Hipotenusa 10 e cateto 6: outro cateto=√(100−36)=8."
      ],
      "warnings": [
        "Não aplique Pitágoras diretamente a triângulos não retângulos."
      ],
      "check": [
        "Diagonal de retângulo 9 por 12: √225=15."
      ]
    },
    "Razões seno, cosseno e tangente": {
      "theory": [
        "Para um ângulo agudo θ, seno e cosseno comparam catetos com a hipotenusa; tangente compara os dois catetos. As razões são adimensionais quando os lados usam a mesma unidade.",
        "A relação tgθ=senθ/cosθ vale quando o cosseno não é zero. A escolha da razão depende dos lados conhecidos e daquele que se deseja calcular.",
        "Em problemas de altura e distância, represente a situação por um triângulo retângulo e identifique a linha horizontal, a vertical e a linha de visão."
      ],
      "worked": [
        "Catetos oposto 6 e adjacente 8: tgθ=3/4.",
        "Uma escada de 10 m com ângulo de 30° com o chão alcança 10×sen30°=5 m de altura."
      ],
      "warnings": [
        "Não use a hipotenusa no denominador da tangente."
      ],
      "check": [
        "Se tgθ=2/3 e o cateto adjacente mede 12, o oposto mede 8."
      ]
    },
    "Ângulos notáveis": {
      "theory": [
        "Os valores de 30° e 60° podem ser deduzidos dividindo um triângulo equilátero ao meio, formando catetos de comprimentos 1 e √3 e hipotenusa 2.",
        "Para 45°, um triângulo retângulo isósceles com catetos unitários possui hipotenusa √2. Assim, seno e cosseno valem √2/2 e tangente vale 1.",
        "Para 30°, seno=1/2, cosseno=√3/2 e tangente=√3/3. Para 60°, seno=√3/2, cosseno=1/2 e tangente=√3."
      ],
      "worked": [
        "Uma rampa de 12 m inclinada a 30° sobe 6 m.",
        "Uma sombra de 8 m com elevação solar de 45° corresponde a altura de 8 m."
      ],
      "warnings": [
        "Confira se a calculadora está configurada em graus quando o ângulo estiver em graus."
      ],
      "check": [
        "Calcule a projeção horizontal de um segmento de 10 m inclinado a 60°: 5 m."
      ]
    },
    "Cosseno de 60 graus": {
      "theory": [
        "O cosseno relaciona cateto adjacente e hipotenusa em um triângulo retângulo.",
        "Ao dividir um triângulo equilátero de lado 2 pela altura, obtém-se um triângulo retângulo com hipotenusa 2 e cateto adjacente ao ângulo de 60° igual a 1.",
        "Portanto cos 60°=1/2, independentemente da escala do triângulo."
      ],
      "worked": [
        "Hipotenusa 12 e ângulo 60°: adjacente 6.",
        "Adjacente 4 e ângulo 60°: hipotenusa 8."
      ],
      "warnings": [
        "Não confunda cosseno com seno de 60°."
      ],
      "check": [
        "Hipotenusa 18: adjacente 9."
      ]
    },
    "Seno de 45 graus": {
      "theory": [
        "O seno é a razão entre cateto oposto e hipotenusa.",
        "Em um triângulo retângulo isósceles, os catetos iguais de comprimento a produzem hipotenusa a√2.",
        "Assim sen 45°=1/√2=√2/2, igual ao cosseno desse ângulo."
      ],
      "worked": [
        "Hipotenusa 10: oposto 5√2.",
        "Catetos 3: hipotenusa 3√2."
      ],
      "warnings": [
        "Não use 1/2 como seno de 45°."
      ],
      "check": [
        "Hipotenusa 8: oposto 4√2."
      ]
    },
    "Identificação dos catetos": {
      "theory": [
        "A hipotenusa é o lado oposto ao ângulo reto e é o maior lado.",
        "Em relação a um ângulo agudo escolhido, o cateto oposto não toca esse ângulo; o adjacente toca o ângulo e não é a hipotenusa.",
        "Ao trocar o ângulo agudo de referência, os papéis dos catetos se invertem."
      ],
      "worked": [
        "Em triângulo 3,4,5, a hipotenusa é 5.",
        "Se o ângulo escolhido é oposto ao lado 3, seu adjacente é 4."
      ],
      "warnings": [
        "Não identifique catetos pela orientação do desenho."
      ],
      "check": [
        "Se o ângulo é oposto ao lado 4, adjacente 3."
      ]
    },
    "Seno no triângulo retângulo": {
      "theory": [
        "Para ângulo agudo θ, sen θ=cateto oposto/hipotenusa.",
        "Triângulos semelhantes preservam essa razão, permitindo determinar lados desconhecidos.",
        "Isole o comprimento procurado e mantenha as unidades coerentes; o seno de ângulo agudo está entre zero e um."
      ],
      "worked": [
        "Hipotenusa 20 e θ=30°: oposto 10.",
        "Oposto 6 e hipotenusa 10: sen θ=0,6."
      ],
      "warnings": [
        "Não use o cateto adjacente no numerador."
      ],
      "check": [
        "Hipotenusa 14 e θ=30°: oposto 7."
      ]
    },
    "Cosseno no triângulo retângulo": {
      "theory": [
        "Para ângulo agudo θ, cos θ=cateto adjacente/hipotenusa.",
        "A razão permite calcular projeções horizontais ou verticais conforme o ângulo de referência.",
        "O cosseno depende do ângulo, não do tamanho do triângulo; use semelhança para justificar a relação."
      ],
      "worked": [
        "Hipotenusa 16 e θ=60°: adjacente 8.",
        "Adjacente 12 e hipotenusa 13: cos θ=12/13."
      ],
      "warnings": [
        "Não inclua a hipotenusa entre os catetos."
      ],
      "check": [
        "Hipotenusa 24 e θ=60°: adjacente 12."
      ]
    },
    "Tangente no triângulo retângulo": {
      "theory": [
        "A tangente de um ângulo agudo é a razão entre cateto oposto e adjacente.",
        "Também vale tg θ=sen θ/cos θ quando o cosseno não é zero.",
        "Em problemas de altura e distância horizontal, a tangente permite determinar a altura sem conhecer a hipotenusa."
      ],
      "worked": [
        "Distância 10 e ângulo 45°: altura 10.",
        "Oposto 6 e adjacente 8: tg θ=3/4."
      ],
      "warnings": [
        "Não divida pela hipotenusa ao calcular tangente."
      ],
      "check": [
        "Distância 12 e ângulo 45°: altura 12."
      ]
    },
    "Graus e radianos": {
      "theory": [
        "Uma volta completa corresponde a 360° ou 2π radianos.",
        "Um radiano é o ângulo central que subtende arco de comprimento igual ao raio.",
        "Converta graus em radianos multiplicando por π/180; converta radianos em graus multiplicando por 180/π."
      ],
      "worked": [
        "60°=π/3 rad.",
        "3π/4 rad=135°."
      ],
      "warnings": [
        "Não misture unidades na fórmula do arco s=rθ, que exige radianos."
      ],
      "check": [
        "150°=5π/6 rad."
      ]
    },
    "Sinais por quadrante": {
      "theory": [
        "No círculo unitário, cosseno é a coordenada horizontal e seno é a vertical.",
        "No primeiro quadrante ambos são positivos; no segundo apenas seno; no terceiro ambos negativos; no quarto apenas cosseno.",
        "A tangente é o quociente seno/cosseno e é positiva quando ambos têm o mesmo sinal."
      ],
      "worked": [
        "sen 120°>0 e cos 120°<0.",
        "tg 225°>0."
      ],
      "warnings": [
        "Nos eixos, analise zeros e indefinições separadamente."
      ],
      "check": [
        "Em 300°, seno negativo e cosseno positivo."
      ]
    },
    "Relação fundamental": {
      "theory": [
        "A identidade sen²θ+cos²θ=1 decorre da equação do círculo unitário.",
        "Conhecendo uma razão, calcule o módulo da outra pela raiz quadrada e determine o sinal pelo quadrante.",
        "A identidade vale para todo ângulo real e auxilia na simplificação de expressões trigonométricas."
      ],
      "worked": [
        "sen θ=3/5 no primeiro quadrante: cos θ=4/5.",
        "cos θ=−1/2 no segundo quadrante: sen θ=√3/2."
      ],
      "warnings": [
        "Não escolha automaticamente a raiz positiva sem verificar o quadrante."
      ],
      "check": [
        "cos θ=3/5 no quarto quadrante: sen θ=−4/5."
      ]
    },
    "Lei dos senos": {
      "theory": [
        "Em um triângulo, a/sen A=b/sen B=c/sen C, com cada lado oposto ao ângulo correspondente.",
        "A relação permite resolver triângulos não retângulos quando há pares de lados e ângulos opostos conhecidos.",
        "No caso de dois lados e um ângulo não compreendido, pode haver zero, uma ou duas soluções; verifique a soma dos ângulos."
      ],
      "worked": [
        "a=10,A=30°,B=90°: b=20.",
        "a=6,A=30°,B=60°: b=6√3."
      ],
      "warnings": [
        "Não associe um lado ao ângulo adjacente."
      ],
      "check": [
        "a=8,A=30°,B=90°: b=16."
      ]
    },
    "Lei dos cossenos": {
      "theory": [
        "A lei dos cossenos estabelece c²=a²+b²−2ab cos C, onde C é o ângulo entre a e b.",
        "Ela generaliza Pitágoras, pois cos 90°=0.",
        "Pode determinar um lado a partir de dois lados e do ângulo compreendido, ou um ângulo a partir dos três lados."
      ],
      "worked": [
        "a=b=5,C=60°: c=5.",
        "a=3,b=4,C=90°: c=5."
      ],
      "warnings": [
        "Use o ângulo oposto ao lado calculado."
      ],
      "check": [
        "a=b=4,C=120°: c=4√3."
      ]
    },
    "Ângulos de 30, 45 e 60 graus": {
      "theory": [
        "Os valores de 30° e 60° podem ser deduzidos dividindo um triângulo equilátero ao meio, formando catetos de comprimentos 1 e √3 e hipotenusa 2.",
        "Para 45°, um triângulo retângulo isósceles com catetos unitários possui hipotenusa √2. Assim, seno e cosseno valem √2/2 e tangente vale 1.",
        "Para 30°, seno=1/2, cosseno=√3/2 e tangente=√3/3. Para 60°, seno=√3/2, cosseno=1/2 e tangente=√3."
      ],
      "worked": [
        "Uma rampa de 12 m inclinada a 30° sobe 6 m.",
        "Uma sombra de 8 m com elevação solar de 45° corresponde a altura de 8 m."
      ],
      "warnings": [
        "Confira se a calculadora está configurada em graus quando o ângulo estiver em graus."
      ],
      "check": [
        "Calcule a projeção horizontal de um segmento de 10 m inclinado a 60°: 5 m."
      ]
    }
  },
  "Matrizes e determinantes": {
    "Conceitos e fundamentos": {
      "theory": [
        "Matrizes são tabelas retangulares de elementos organizados em linhas e colunas. Sua ordem m×n informa primeiro o número de linhas e depois o de colunas.",
        "Matrizes quadradas possuem igual número de linhas e colunas. O determinante associa um escalar a uma matriz quadrada e permite investigar sua invertibilidade.",
        "Operações matriciais obedecem a restrições dimensionais: a soma exige ordens iguais, enquanto o produto exige compatibilidade entre colunas do primeiro fator e linhas do segundo."
      ],
      "worked": [
        "Uma tabela de três produtos e quatro meses pode ser representada por matriz 3×4.",
        "A matriz identidade 2×2 tem diagonal principal 1,1 e demais elementos zero."
      ],
      "warnings": [
        "Não confunda matriz com seu determinante, que é um número."
      ],
      "check": [
        "Uma matriz com 4 linhas e 2 colunas tem ordem 4×2 e oito elementos."
      ]
    },
    "Ordem e elementos de uma matriz": {
      "theory": [
        "O elemento aᵢⱼ ocupa a linha i e a coluna j. Os índices permitem identificar posições independentemente dos valores armazenados.",
        "Uma matriz linha tem uma linha; uma matriz coluna tem uma coluna. A transposição troca linhas por colunas e transforma uma matriz m×n em n×m.",
        "Em matrizes quadradas, a diagonal principal reúne elementos com i=j. A diagonal secundária reúne aqueles com i+j=n+1."
      ],
      "worked": [
        "Em [[2,7],[4,9]], a₂₁=4.",
        "A transposta de [[1,2,3],[4,5,6]] é [[1,4],[2,5],[3,6]]."
      ],
      "warnings": [
        "Não troque os índices de linha e coluna."
      ],
      "check": [
        "Em [[3,8],[6,1]], a₁₂=8."
      ]
    },
    "Adição de matrizes": {
      "theory": [
        "A soma de matrizes de mesma ordem é definida elemento a elemento: cᵢⱼ=aᵢⱼ+bᵢⱼ. A matriz resultante mantém a ordem dos operandos.",
        "A adição é comutativa e associativa; a matriz nula é seu elemento neutro. A subtração equivale à soma da matriz oposta.",
        "A multiplicação por escalar altera cada elemento pelo mesmo fator e distribui-se sobre a adição. Essas operações permitem combinar tabelas de dados compatíveis."
      ],
      "worked": [
        "[[1,2],[3,4]]+[[5,6],[7,8]]=[[6,8],[10,12]].",
        "2[[1,−2],[0,3]]=[[2,−4],[0,6]]."
      ],
      "warnings": [
        "Não some matrizes de ordens diferentes."
      ],
      "check": [
        "[[2,3],[1,0]]−[[1,1],[4,2]]=[[1,2],[−3,−2]]."
      ]
    },
    "Determinante de ordem dois": {
      "theory": [
        "Para uma matriz quadrada [[a,b],[c,d]], o determinante é ad−bc. O resultado pode ser positivo, negativo ou zero.",
        "Determinante não nulo indica que a matriz possui inversa e que o sistema linear associado tem solução única para qualquer vetor de termos independentes.",
        "Geometricamente, o módulo do determinante representa o fator de escala de áreas da transformação linear. Determinante zero indica perda de dimensão."
      ],
      "worked": [
        "det([[3,2],[1,4]])=12−2=10.",
        "det([[2,4],[1,2]])=4−4=0; a matriz não é invertível."
      ],
      "warnings": [
        "Subtraia o produto da diagonal secundária, não some."
      ],
      "check": [
        "det([[5,2],[3,4]])=20−6=14."
      ]
    },
    "Multiplicação por escalar": {
      "theory": [
        "Multiplicar uma matriz por um escalar significa multiplicar cada elemento pelo mesmo número.",
        "A ordem da matriz permanece inalterada.",
        "A operação é distributiva em relação à soma de matrizes e de escalares."
      ],
      "worked": [
        "2[[1,−3],[0,4]]=[[2,−6],[0,8]].",
        "−3[2,−1]=[−6,3]."
      ],
      "warnings": [
        "Não multiplique apenas a diagonal."
      ],
      "check": [
        "3[1,2,−4]=[3,6,−12]."
      ]
    },
    "Determinante nulo": {
      "theory": [
        "Uma matriz quadrada com determinante zero é singular e não possui inversa.",
        "Em ordem dois, linhas proporcionais produzem determinante zero.",
        "Um sistema quadrado com determinante nulo pode não ter solução ou possuir infinitas soluções; examine a compatibilidade."
      ],
      "worked": [
        "det[[1,2],[2,4]]=0.",
        "det[[3,0],[0,0]]=0."
      ],
      "warnings": [
        "Determinante zero não implica automaticamente ausência de solução."
      ],
      "check": [
        "det[[2,6],[1,3]]=0."
      ]
    },
    "Matriz identidade": {
      "theory": [
        "A matriz identidade Iₙ é quadrada, com uns na diagonal principal e zeros fora dela.",
        "Ela atua como elemento neutro da multiplicação matricial quando as dimensões são compatíveis.",
        "Seu determinante é um e sua inversa é ela própria."
      ],
      "worked": [
        "I₂=[[1,0],[0,1]].",
        "Para A=[[2,3],[4,5]], AI₂=A."
      ],
      "warnings": [
        "Não confunda identidade com matriz de todos os elementos iguais a um."
      ],
      "check": [
        "det I₃=1."
      ]
    },
    "Produto de matrizes": {
      "theory": [
        "O produto AB existe quando o número de colunas de A é igual ao número de linhas de B.",
        "Cada elemento do produto é a soma dos produtos entre elementos da linha de A e da coluna de B.",
        "O produto de matrizes geralmente não é comutativo; a ordem do resultado depende das dimensões externas."
      ],
      "worked": [
        "[2,3]·[[4],[5]]=23.",
        "Uma matriz 2×3 multiplicada por 3×4 gera matriz 2×4."
      ],
      "warnings": [
        "Não multiplique elementos de mesma posição como regra geral."
      ],
      "check": [
        "[1,−2]·[[3],[4]]=−5."
      ]
    },
    "Determinante de matriz 3 por 3": {
      "theory": [
        "O determinante de ordem três pode ser calculado por expansão de cofatores ou regra de Sarrus.",
        "Na expansão pela primeira linha, os sinais são alternados +,−,+ e cada elemento multiplica seu menor de ordem dois.",
        "Matrizes triangulares possuem determinante igual ao produto da diagonal principal."
      ],
      "worked": [
        "det[[2,1,0],[0,3,4],[0,0,5]]=30.",
        "det[[1,2,0],[0,1,0],[0,0,2]]=2."
      ],
      "warnings": [
        "A regra de Sarrus não se estende diretamente à ordem quatro."
      ],
      "check": [
        "det da diagonal (2,−3,4)=−24."
      ]
    },
    "Matriz inversa 2 por 2": {
      "theory": [
        "Uma matriz A de ordem dois possui inversa se det A≠0.",
        "Para A=[[a,b],[c,d]], A⁻¹=(1/det A)[[d,−b],[−c,a]].",
        "Verifique o resultado multiplicando A pela inversa e obtendo a identidade."
      ],
      "worked": [
        "A=[[2,0],[0,3]]: inversa [[1/2,0],[0,1/3]].",
        "A=[[1,2],[0,1]]: inversa [[1,−2],[0,1]]."
      ],
      "warnings": [
        "Não divida cada elemento da matriz original pelo determinante sem ajustar posições e sinais."
      ],
      "check": [
        "Inversa de [[4,0],[0,2]]: [[1/4,0],[0,1/2]]."
      ]
    },
    "Sistemas por matrizes": {
      "theory": [
        "Um sistema linear pode ser escrito como AX=B, com A matriz de coeficientes, X vetor de incógnitas e B vetor de constantes.",
        "Se A é quadrada e invertível, X=A⁻¹B fornece a solução única.",
        "Quando A é singular ou não quadrada, utilize escalonamento para analisar as soluções."
      ],
      "worked": [
        "2x=6 e 3y=12: A diagonal (2,3), solução (3,4).",
        "x+y=5 e x−y=1: solução (3,2), confirmada em ambas as linhas."
      ],
      "warnings": [
        "Não aplique inversa a matriz singular."
      ],
      "check": [
        "x+y=7 e x−y=3: x=5,y=2."
      ]
    },
    "Ordem de uma matriz": {
      "theory": [
        "O elemento aᵢⱼ ocupa a linha i e a coluna j. Os índices permitem identificar posições independentemente dos valores armazenados.",
        "Uma matriz linha tem uma linha; uma matriz coluna tem uma coluna. A transposição troca linhas por colunas e transforma uma matriz m×n em n×m.",
        "Em matrizes quadradas, a diagonal principal reúne elementos com i=j. A diagonal secundária reúne aqueles com i+j=n+1."
      ],
      "worked": [
        "Em [[2,7],[4,9]], a₂₁=4.",
        "A transposta de [[1,2,3],[4,5,6]] é [[1,4],[2,5],[3,6]]."
      ],
      "warnings": [
        "Não troque os índices de linha e coluna."
      ],
      "check": [
        "Em [[3,8],[6,1]], a₁₂=8."
      ]
    },
    "Determinante de matriz 2 por 2": {
      "theory": [
        "Para uma matriz quadrada [[a,b],[c,d]], o determinante é ad−bc. O resultado pode ser positivo, negativo ou zero.",
        "Determinante não nulo indica que a matriz possui inversa e que o sistema linear associado tem solução única para qualquer vetor de termos independentes.",
        "Geometricamente, o módulo do determinante representa o fator de escala de áreas da transformação linear. Determinante zero indica perda de dimensão."
      ],
      "worked": [
        "det([[3,2],[1,4]])=12−2=10.",
        "det([[2,4],[1,2]])=4−4=0; a matriz não é invertível."
      ],
      "warnings": [
        "Subtraia o produto da diagonal secundária, não some."
      ],
      "check": [
        "det([[5,2],[3,4]])=20−6=14."
      ]
    }
  },
  "Sistemas lineares": {
    "Conceitos e fundamentos": {
      "theory": [
        "Um sistema linear reúne equações que devem ser satisfeitas simultaneamente. Cada solução atribui valores às incógnitas de modo que todas as igualdades sejam verdadeiras.",
        "Substituição e eliminação são métodos equivalentes quando preservam o conjunto de soluções. Podemos trocar equações, multiplicá-las por constantes não nulas e adicionar múltiplos de uma a outra.",
        "Sistemas de duas equações em duas incógnitas podem ser interpretados como interseções de retas, desde que cada equação represente uma reta."
      ],
      "worked": [
        "x+y=7 e x−y=1 dão x=4 e y=3.",
        "y=2x e x+y=12 dão x=4 e y=8."
      ],
      "warnings": [
        "Uma solução precisa satisfazer todas as equações."
      ],
      "check": [
        "x+y=10 e x−y=4 dão x=7 e y=3."
      ]
    },
    "Método da adição": {
      "theory": [
        "A eliminação consiste em combinar equações para cancelar uma incógnita. Quando os coeficientes são opostos, basta somar as equações.",
        "Se os coeficientes não forem opostos, multiplique uma ou ambas as equações por constantes adequadas. Todos os termos, inclusive o independente, devem receber o mesmo fator.",
        "Resolva a equação reduzida e substitua o resultado em uma equação original. Verifique o par encontrado nas duas igualdades."
      ],
      "worked": [
        "x+y=11 e x−y=5: 2x=16, x=8, y=3.",
        "2x+3y=13 e x−y=4: multiplicando a segunda por 3 e somando, 5x=25, x=5, y=1."
      ],
      "warnings": [
        "Não multiplique somente o coeficiente que deseja eliminar."
      ],
      "check": [
        "3x+y=14 e x−y=2: 4x=16, x=4, y=2."
      ]
    },
    "Classificação de sistemas": {
      "theory": [
        "Um sistema possível determinado tem solução única; um possível indeterminado possui infinitas soluções; um impossível não possui solução.",
        "Para duas retas, a solução única ocorre quando elas se cruzam, infinitas soluções quando coincidem e nenhuma quando são paralelas distintas.",
        "Na eliminação, uma igualdade como 0=0 indica redundância; uma contradição como 0=3 indica incompatibilidade. Para classificar sistemas maiores, considere todas as equações restantes."
      ],
      "worked": [
        "x+y=2 e 2x+2y=4 representam a mesma reta.",
        "x+y=2 e x+y=5 são incompatíveis."
      ],
      "warnings": [
        "Determinante zero não implica automaticamente ausência de solução."
      ],
      "check": [
        "Classifique x−y=1 e 2x−2y=2: infinitas soluções."
      ]
    },
    "Método da substituição": {
      "theory": [
        "Isole uma incógnita em uma das equações e substitua sua expressão na outra.",
        "Resolva a equação resultante e recupere a incógnita eliminada. Prefira isolar uma variável cujo coeficiente seja um ou menos um para evitar frações desnecessárias.",
        "Confirme o par encontrado nas duas equações originais; identidades e contradições indicam casos sem solução única."
      ],
      "worked": [
        "x+y=7, x=2y: 3y=7, logo y=7/3 e x=14/3.",
        "x+y=8, x−y=2: y=8−x, então 2x=10, x=5 e y=3."
      ],
      "warnings": [
        "Não substitua apenas parte de uma expressão sem usar parênteses."
      ],
      "check": [
        "x=3y, x+y=12: x=9,y=3."
      ]
    },
    "Equações com duas incógnitas": {
      "theory": [
        "Uma equação linear ax+by=c com pelo menos um coeficiente não nulo representa uma reta no plano.",
        "Uma única equação geralmente admite infinitos pares ordenados; escolha uma variável livre e determine a outra.",
        "Duas equações independentes podem determinar um único par, desde que suas retas se cruzem."
      ],
      "worked": [
        "x+y=5 admite (2,3) e (0,5).",
        "2x−y=4 implica y=2x−4; para x=3, y=2."
      ],
      "warnings": [
        "Não suponha que uma equação com duas incógnitas tenha solução única."
      ],
      "check": [
        "Em 3x+y=10, para x=2 temos y=4."
      ]
    },
    "Interpretação gráfica": {
      "theory": [
        "Cada equação linear não degenerada em duas incógnitas corresponde a uma reta.",
        "Retas concorrentes representam solução única; paralelas distintas representam sistema impossível; coincidentes representam infinitas soluções.",
        "O ponto de interseção satisfaz simultaneamente as duas equações, podendo ser confirmado algebricamente."
      ],
      "worked": [
        "y=x+1 e y=−x+5 cruzam em (2,3).",
        "y=2x+1 e y=2x−4 são paralelas distintas."
      ],
      "warnings": [
        "Não confunda interceptos individuais com solução do sistema."
      ],
      "check": [
        "y=x e y=4−x: interseção (2,2)."
      ]
    },
    "Determinante e solução única": {
      "theory": [
        "Para um sistema quadrado de ordem dois, o determinante dos coeficientes é ad−bc.",
        "Se o determinante é não nulo, a matriz é invertível e o sistema possui solução única para qualquer vetor de constantes.",
        "Se o determinante é zero, examine a compatibilidade por escalonamento; pode haver infinitas soluções ou nenhuma."
      ],
      "worked": [
        "x+y=3, x−y=1: determinante −2, solução (2,1).",
        "x+y=3, 2x+2y=6: determinante zero e infinitas soluções."
      ],
      "warnings": [
        "Não conclua que determinante zero significa necessariamente sistema impossível."
      ],
      "check": [
        "Coeficientes [[2,1],[1,3]]: determinante 5, solução única."
      ]
    },
    "Regra de Cramer": {
      "theory": [
        "A regra de Cramer resolve sistemas quadrados com determinante principal não nulo.",
        "Para cada incógnita, substitua a coluna correspondente pelo vetor de constantes e divida o determinante obtido pelo principal.",
        "O método exige manter a ordem das colunas e não se aplica diretamente quando o determinante principal é zero."
      ],
      "worked": [
        "x+y=5, x−y=1: D=−2,Dx=−6,Dy=−4; x=3,y=2.",
        "2x+y=7,x+y=4: D=1,Dx=3,Dy=1; x=3,y=1."
      ],
      "warnings": [
        "Não substitua linhas em vez de colunas."
      ],
      "check": [
        "x+y=9,x−y=3: x=6,y=3."
      ]
    },
    "Problemas de preços": {
      "theory": [
        "Defina incógnitas para os preços unitários e traduza cada compra em uma equação linear.",
        "Use unidades monetárias consistentes e resolva o sistema por adição ou substituição.",
        "Verifique se os valores são não negativos e se reproduzem os totais informados."
      ],
      "worked": [
        "2x+y=11,x+y=7: x=4,y=3.",
        "x+2y=13,2x+y=14: x=5,y=4."
      ],
      "warnings": [
        "Não confunda quantidade comprada com preço unitário."
      ],
      "check": [
        "2x+y=16,x+y=10: x=6,y=4."
      ]
    },
    "Sistemas com três incógnitas": {
      "theory": [
        "Um sistema de três incógnitas pode ser resolvido por eliminação sucessiva de variáveis.",
        "Operações elementares preservam o conjunto solução: trocar equações, multiplicar por constante não nula e adicionar múltiplos de outra equação.",
        "Após obter forma escalonada, faça substituição regressiva e examine linhas contraditórias ou variáveis livres."
      ],
      "worked": [
        "x+y+z=6,y+z=5,z=3: x=1,y=2,z=3.",
        "x+y+z=9,x+y=5,x=2: y=3,z=4."
      ],
      "warnings": [
        "Não descarte uma equação sem verificar se é redundante."
      ],
      "check": [
        "x+y+z=12,y+z=9,z=4: x=3,y=5,z=4."
      ]
    }
  },
  "Análise combinatória": {
    "Conceitos e fundamentos": {
      "theory": [
        "A análise combinatória conta possibilidades sem enumerá-las individualmente. O princípio multiplicativo aplica-se a escolhas sucessivas com quantidades fixas de opções em cada etapa.",
        "O princípio aditivo soma quantidades de casos mutuamente exclusivos. Se houver sobreposição, é necessário descontar a interseção para evitar contagem dupla.",
        "A escolha da técnica depende de repetição, ordem e quantidade de elementos selecionados. Permutações ordenam todos os elementos; combinações selecionam subconjuntos sem ordem."
      ],
      "worked": [
        "Três camisetas e duas calças formam 3×2=6 conjuntos.",
        "Escolher um item de dois grupos disjuntos de 4 e 5 itens oferece 9 possibilidades."
      ],
      "warnings": [
        "Não some escolhas sucessivas que precisam ocorrer juntas."
      ],
      "check": [
        "Quatro entradas e três pratos principais formam 12 refeições."
      ]
    },
    "Permutações simples": {
      "theory": [
        "Uma permutação simples ordena todos os n elementos distintos, sem repetição. Existem n escolhas para a primeira posição, n−1 para a segunda e assim sucessivamente.",
        "O produto dessas quantidades é n!, com 0!=1. A fórmula pressupõe elementos distinguíveis; se houver repetições indistinguíveis, é necessário dividir pelos fatoriais das multiplicidades.",
        "Restrições de posição podem ser tratadas fixando elementos ou agrupando elementos que precisam ficar juntos, antes de contar as ordenações restantes."
      ],
      "worked": [
        "Quatro livros distintos podem ser ordenados de 4!=24 formas.",
        "Cinco pessoas em fila, com uma pessoa específica na primeira posição: 4!=24 formas."
      ],
      "warnings": [
        "Não use n! quando apenas parte dos elementos é selecionada."
      ],
      "check": [
        "Seis objetos distintos podem ser ordenados de 720 formas."
      ]
    },
    "Combinações sem ordem": {
      "theory": [
        "Uma combinação seleciona k elementos dentre n distintos, sem considerar ordem nem permitir repetição. Sua quantidade é C(n,k)=n!/[k!(n−k)!].",
        "O denominador k! elimina as diferentes ordenações do mesmo grupo. A simetria C(n,k)=C(n,n−k) corresponde a escolher participantes ou escolher os excluídos.",
        "Quando existem categorias ou restrições, conte as escolhas de cada categoria e combine casos disjuntos. Se os papéis forem distintos, a ordem ou atribuição de funções passa a importar."
      ],
      "worked": [
        "C(5,2)=5×4/2=10 duplas.",
        "Escolher dois alunos dentre quatro e um professor dentre três dá C(4,2)×3=18 grupos."
      ],
      "warnings": [
        "Uma dupla sem funções não distingue AB de BA."
      ],
      "check": [
        "C(8,3)=8×7×6/6=56."
      ]
    },
    "Arranjos e ordem": {
      "theory": [
        "Arranjos simples selecionam p elementos distintos entre n, considerando a ordem.",
        "A fórmula A(n,p)=n!/(n−p)! decorre das escolhas sucessivas sem reposição.",
        "Use arranjos quando trocar posições produz resultado diferente, como em classificações ou códigos sem repetição."
      ],
      "worked": [
        "A(5,2)=5×4=20.",
        "Escolher presidente e vice entre 6 pessoas: 6×5=30."
      ],
      "warnings": [
        "Não divida por p! quando a ordem importa."
      ],
      "check": [
        "A(7,3)=210."
      ]
    },
    "Combinações simples": {
      "theory": [
        "Combinações simples selecionam p elementos distintos entre n sem considerar a ordem.",
        "A fórmula C(n,p)=n!/[p!(n−p)!] elimina as p! ordenações de cada grupo.",
        "A simetria C(n,p)=C(n,n−p) decorre da correspondência entre escolhidos e não escolhidos."
      ],
      "worked": [
        "C(5,2)=10.",
        "C(8,3)=56."
      ],
      "warnings": [
        "Não conte diferentes ordenações do mesmo grupo como resultados distintos."
      ],
      "check": [
        "C(6,2)=15."
      ]
    },
    "Princípio fundamental da contagem": {
      "theory": [
        "Quando uma escolha ocorre em etapas sucessivas, multiplique o número de possibilidades de cada etapa se essas quantidades forem constantes.",
        "Se o número de opções depende de escolhas anteriores, separe os casos ou use uma árvore para somar os produtos de cada ramo.",
        "O princípio fundamenta as fórmulas de arranjos, permutações e combinações."
      ],
      "worked": [
        "3 camisetas e 4 calças formam 12 conjuntos.",
        "Código de dois algarismos com repetição permitida: 10×10=100."
      ],
      "warnings": [
        "Não some opções de etapas que devem ocorrer juntas."
      ],
      "check": [
        "4 entradas e 5 pratos principais: 20 pares."
      ]
    },
    "Diagrama de árvore": {
      "theory": [
        "Um diagrama de árvore representa escolhas sucessivas por ramos.",
        "Cada caminho completo corresponde a um resultado; a contagem de folhas fornece o total de resultados possíveis.",
        "A árvore é especialmente útil quando restrições alteram o número de opções entre etapas."
      ],
      "worked": [
        "Duas moedas: CC,CK,KC,KK, quatro resultados.",
        "Escolher duas letras distintas de A,B,C: três ramos iniciais com dois finais, seis resultados."
      ],
      "warnings": [
        "Não conte nós intermediários como resultados completos."
      ],
      "check": [
        "Três moedas possuem oito resultados ordenados."
      ]
    },
    "Fatorial": {
      "theory": [
        "Para inteiro positivo n, n! é o produto de todos os inteiros de 1 até n.",
        "Define-se 0!=1, coerente com o produto vazio e com as fórmulas combinatórias.",
        "A relação n!=n(n−1)! permite simplificar quocientes sem calcular produtos enormes."
      ],
      "worked": [
        "5!=120.",
        "8!/6!=8×7=56."
      ],
      "warnings": [
        "Não confunda n! com n elevado a n."
      ],
      "check": [
        "7!/5!=42."
      ]
    },
    "Permutação com repetição": {
      "theory": [
        "Quando n objetos incluem grupos indistinguíveis de tamanhos n₁,n₂,…, o número de ordenações distintas é n!/(n₁!n₂!…).",
        "O denominador elimina as trocas internas de objetos idênticos que não alteram o resultado.",
        "Identifique todas as multiplicidades antes de aplicar a fórmula."
      ],
      "worked": [
        "ARARA: 5!/(3!2!)=10.",
        "BANANA: 6!/(3!2!)=60."
      ],
      "warnings": [
        "Não divida por multiplicidades simples em vez de seus fatoriais."
      ],
      "check": [
        "MAMA: 4!/(2!2!)=6."
      ]
    },
    "Distinguindo arranjo e combinação": {
      "theory": [
        "A decisão entre arranjo e combinação depende de a ordem alterar ou não o resultado.",
        "Cargos diferentes ou posições numeradas normalmente exigem arranjos; grupos sem funções distintas exigem combinações.",
        "Para seleção sem reposição, A(n,p)=C(n,p)·p!, pois cada grupo possui p! ordenações."
      ],
      "worked": [
        "Entre 5 pessoas, presidente e vice: 20 possibilidades.",
        "Entre 5 pessoas, dupla sem cargos: 10 possibilidades."
      ],
      "warnings": [
        "Não escolha a fórmula apenas pela palavra selecionar."
      ],
      "check": [
        "Entre 7 pessoas, comissão de três: 35; três cargos distintos: 210."
      ]
    },
    "Contagem com restrições": {
      "theory": [
        "Restrições podem ser tratadas fixando posições, separando casos disjuntos ou contando o complemento.",
        "Quando objetos devem ficar juntos, trate-os como um bloco e multiplique pelas ordenações internas permitidas.",
        "Quando casos se sobrepõem, evite dupla contagem por inclusão-exclusão."
      ],
      "worked": [
        "Quatro pessoas distintas com A e B juntas: 3!×2!=12.",
        "Números de três algarismos distintos: 9×9×8=648."
      ],
      "warnings": [
        "Não some casos sobrepostos sem descontar interseções."
      ],
      "check": [
        "Quatro pessoas com A e B separadas: 24−12=12."
      ]
    },
    "Anagramas e aplicações": {
      "theory": [
        "Anagramas são ordenações das letras de uma palavra, considerando letras iguais indistinguíveis.",
        "Conte o total de letras e suas multiplicidades para aplicar a permutação com repetição.",
        "Restrições de início, fim ou proximidade podem ser resolvidas fixando letras ou formando blocos."
      ],
      "worked": [
        "CASA: 4!/2!=12.",
        "LIVRO começando por L: 4!=24."
      ],
      "warnings": [
        "Não trate ocorrências da mesma letra como objetos diferentes."
      ],
      "check": [
        "OVO possui 3!/2!=3 anagramas."
      ]
    },
    "Permutação simples": {
      "theory": [
        "Uma permutação simples ordena todos os n elementos distintos, sem repetição. Existem n escolhas para a primeira posição, n−1 para a segunda e assim sucessivamente.",
        "O produto dessas quantidades é n!, com 0!=1. A fórmula pressupõe elementos distinguíveis; se houver repetições indistinguíveis, é necessário dividir pelos fatoriais das multiplicidades.",
        "Restrições de posição podem ser tratadas fixando elementos ou agrupando elementos que precisam ficar juntos, antes de contar as ordenações restantes."
      ],
      "worked": [
        "Quatro livros distintos podem ser ordenados de 4!=24 formas.",
        "Cinco pessoas em fila, com uma pessoa específica na primeira posição: 4!=24 formas."
      ],
      "warnings": [
        "Não use n! quando apenas parte dos elementos é selecionada."
      ],
      "check": [
        "Seis objetos distintos podem ser ordenados de 720 formas."
      ]
    },
    "Arranjos simples": {
      "theory": [
        "Arranjos simples selecionam p elementos distintos entre n, considerando a ordem.",
        "A fórmula A(n,p)=n!/(n−p)! decorre das escolhas sucessivas sem reposição.",
        "Use arranjos quando trocar posições produz resultado diferente, como em classificações ou códigos sem repetição."
      ],
      "worked": [
        "A(5,2)=5×4=20.",
        "Escolher presidente e vice entre 6 pessoas: 6×5=30."
      ],
      "warnings": [
        "Não divida por p! quando a ordem importa."
      ],
      "check": [
        "A(7,3)=210."
      ]
    }
  },
  "Probabilidade": {
    "Conceitos e fundamentos": {
      "theory": [
        "Probabilidade quantifica a chance de ocorrência de eventos em um modelo aleatório. Seus valores variam de zero a um, e a probabilidade do espaço amostral é um.",
        "Em um espaço finito equiprovável, a probabilidade de um evento é a razão entre casos favoráveis e possíveis. Sem equiprobabilidade, é preciso considerar os pesos dos resultados.",
        "Eventos disjuntos não ocorrem simultaneamente. Para eventos gerais, P(A∪B)=P(A)+P(B)−P(A∩B), evitando contar a interseção duas vezes."
      ],
      "worked": [
        "Em dado honesto, P(número maior que 4)=2/6=1/3.",
        "Em urna com três bolas vermelhas e duas azuis, retirada uniforme dá P(vermelha)=3/5."
      ],
      "warnings": [
        "Não suponha equiprobabilidade apenas porque há dois resultados possíveis."
      ],
      "check": [
        "Em dado honesto, P(múltiplo de 3)=2/6=1/3."
      ]
    },
    "Espaço amostral e eventos": {
      "theory": [
        "O espaço amostral Ω contém todos os resultados possíveis de um experimento. Um evento é um subconjunto de Ω, definido por uma condição.",
        "O evento impossível é vazio e o evento certo é o espaço inteiro. A interseção representa ocorrência conjunta; a união representa ocorrência de pelo menos um evento.",
        "Ao construir espaços amostrais compostos, considere se os resultados são ordenados e se são equiprováveis. Resultados agregados podem possuir probabilidades diferentes."
      ],
      "worked": [
        "Dois lançamentos de moeda: Ω={CC,CK,KC,KK}; exatamente uma cara ocorre em dois dos quatro resultados.",
        "Em dado honesto, A={2,4,6} e B={4,5,6}; A∩B={4,6}."
      ],
      "warnings": [
        "As somas de dois dados não são equiprováveis."
      ],
      "check": [
        "Em dado honesto, P(A∩B) para os eventos anteriores é 1/3."
      ]
    },
    "Evento complementar": {
      "theory": [
        "O complemento Aᶜ reúne todos os resultados do espaço amostral que não pertencem a A. Os eventos A e Aᶜ são disjuntos e sua união é Ω.",
        "Como as probabilidades de eventos disjuntos se somam, P(Aᶜ)=1−P(A). Essa regra é especialmente útil para calcular eventos como pelo menos um sucesso.",
        "Em experimentos repetidos independentes, a chance de pelo menos um sucesso é um menos a chance de todos os ensaios falharem. A independência deve ser justificada antes de multiplicar."
      ],
      "worked": [
        "Se P(A)=0,25, então P(Aᶜ)=0,75.",
        "Em três moedas honestas independentes, P(pelo menos uma cara)=1−(1/2)³=7/8."
      ],
      "warnings": [
        "O complemento de pelo menos um é nenhum, não exatamente um."
      ],
      "check": [
        "Se a chance de falha é 0,08, a chance de não falhar é 0,92."
      ]
    },
    "Eventos independentes": {
      "theory": [
        "Eventos A e B são independentes quando P(A∩B)=P(A)P(B). Se P(B)>0, isso equivale a P(A|B)=P(A).",
        "A independência não é o mesmo que exclusão mútua: eventos disjuntos de probabilidade positiva não são independentes.",
        "Em retiradas sem reposição, as probabilidades geralmente mudam após cada retirada. Nesses casos, use P(A∩B)=P(A)P(B|A)."
      ],
      "worked": [
        "Duas moedas honestas independentes: P(duas coroas)=1/4.",
        "Urna com três vermelhas e duas azuis, sem reposição: P(duas vermelhas)=3/5×2/4=3/10."
      ],
      "warnings": [
        "Não multiplique probabilidades marginais sem verificar independência."
      ],
      "check": [
        "Dois dados independentes: P(dois seis)=1/36."
      ]
    },
    "Probabilidade de união": {
      "theory": [
        "A união de eventos representa a ocorrência de pelo menos um deles.",
        "P(A∪B)=P(A)+P(B)−P(A∩B), pois a interseção seria contada duas vezes.",
        "Para eventos mutuamente exclusivos, a interseção é vazia e basta somar as probabilidades."
      ],
      "worked": [
        "Se P(A)=0,4, P(B)=0,5 e P(A∩B)=0,2, a união vale 0,7.",
        "Em um dado, obter número par ou maior que 4 corresponde a {2,4,5,6}: 4/6."
      ],
      "warnings": [
        "Não some probabilidades sem verificar sobreposição."
      ],
      "check": [
        "P(A)=0,3, P(B)=0,6, interseção 0,1: união 0,8."
      ]
    },
    "Probabilidade condicional": {
      "theory": [
        "A probabilidade condicional P(A|B) mede a chance de A sabendo que B ocorreu.",
        "Para P(B)>0, P(A|B)=P(A∩B)/P(B). O evento B restringe o espaço amostral.",
        "A ordem importa: P(A|B) geralmente difere de P(B|A)."
      ],
      "worked": [
        "Em um dado, sabendo que saiu par, a chance de sair 6 é 1/3.",
        "Se a interseção vale 0,2 e P(B)=0,5, P(A|B)=0,4."
      ],
      "warnings": [
        "Não divida pela probabilidade do evento errado."
      ],
      "check": [
        "Interseção 0,12 e P(B)=0,4: P(A|B)=0,3."
      ]
    },
    "Probabilidade clássica": {
      "theory": [
        "Em um espaço amostral finito equiprovável, a probabilidade é a razão entre casos favoráveis e possíveis.",
        "A equiprobabilidade deve ser justificada pelo modelo; resultados diferentes nem sempre têm a mesma chance.",
        "Conte resultados elementares sem duplicações e expresse a resposta como fração, decimal ou percentual."
      ],
      "worked": [
        "Dado justo: obter múltiplo de 3 tem probabilidade 2/6=1/3.",
        "Baralho comum de 52 cartas: obter ás tem probabilidade 4/52=1/13."
      ],
      "warnings": [
        "Não suponha que as somas de dois dados sejam equiprováveis."
      ],
      "check": [
        "Moeda justa: cara tem probabilidade 1/2."
      ]
    },
    "Interseção de eventos independentes": {
      "theory": [
        "A interseção representa a ocorrência simultânea de dois eventos.",
        "Se A e B são independentes, P(A∩B)=P(A)P(B).",
        "Sem independência, utilize P(A∩B)=P(A)P(B|A) quando P(A)>0."
      ],
      "worked": [
        "Duas moedas justas independentes: duas caras têm chance 1/4.",
        "Eventos independentes de probabilidades 0,3 e 0,5 têm interseção 0,15."
      ],
      "warnings": [
        "Não multiplique probabilidades marginais sem justificar independência."
      ],
      "check": [
        "Eventos independentes com chances 0,2 e 0,4: interseção 0,08."
      ]
    },
    "Eventos independentes e dependentes": {
      "theory": [
        "Eventos são independentes quando a ocorrência de um não altera a probabilidade do outro.",
        "Em retiradas sem reposição, as probabilidades geralmente mudam após cada retirada; com reposição e sorteios independentes, permanecem constantes.",
        "Independência não significa exclusão mútua: eventos exclusivos com probabilidades positivas são dependentes."
      ],
      "worked": [
        "Urna com 3 bolas vermelhas e 2 azuis: duas vermelhas sem reposição têm chance 3/5×2/4=3/10.",
        "Com reposição, duas vermelhas têm chance 9/25."
      ],
      "warnings": [
        "Não confunda independência com impossibilidade de ocorrerem juntos."
      ],
      "check": [
        "Duas azuis sem reposição na mesma urna: 2/5×1/4=1/10."
      ]
    },
    "Distribuição binomial básica": {
      "theory": [
        "A distribuição binomial conta sucessos em n tentativas independentes com probabilidade constante p.",
        "A probabilidade de exatamente k sucessos é C(n,k)pᵏ(1−p)ⁿ⁻ᵏ.",
        "O fator combinatório conta as posições possíveis dos sucessos; a média da distribuição é np."
      ],
      "worked": [
        "Três moedas justas: exatamente duas caras têm chance 3/8.",
        "Duas tentativas com p=0,2: nenhum sucesso tem chance 0,8²=0,64."
      ],
      "warnings": [
        "Não aplique o modelo quando a probabilidade muda entre tentativas."
      ],
      "check": [
        "Quatro moedas justas: exatamente uma cara tem chance 4/16=1/4."
      ]
    },
    "Probabilidade e porcentagem": {
      "theory": [
        "Probabilidades variam de zero a um e podem ser expressas em porcentagem multiplicando por 100.",
        "A probabilidade complementar é 1−p, ou 100% menos a porcentagem original.",
        "Diferencie variação percentual relativa de diferença em pontos percentuais."
      ],
      "worked": [
        "3/20=0,15=15%.",
        "Uma chance que passa de 20% a 30% aumenta 10 pontos percentuais, ou 50% relativamente."
      ],
      "warnings": [
        "Não interprete 0,05 como 0,05%."
      ],
      "check": [
        "Chance de sucesso 72%: chance de insucesso 28%."
      ]
    },
    "Espaço amostral e evento": {
      "theory": [
        "O espaço amostral Ω contém todos os resultados possíveis de um experimento. Um evento é um subconjunto de Ω, definido por uma condição.",
        "O evento impossível é vazio e o evento certo é o espaço inteiro. A interseção representa ocorrência conjunta; a união representa ocorrência de pelo menos um evento.",
        "Ao construir espaços amostrais compostos, considere se os resultados são ordenados e se são equiprováveis. Resultados agregados podem possuir probabilidades diferentes."
      ],
      "worked": [
        "Dois lançamentos de moeda: Ω={CC,CK,KC,KK}; exatamente uma cara ocorre em dois dos quatro resultados.",
        "Em dado honesto, A={2,4,6} e B={4,5,6}; A∩B={4,6}."
      ],
      "warnings": [
        "As somas de dois dados não são equiprováveis."
      ],
      "check": [
        "Em dado honesto, P(A∩B) para os eventos anteriores é 1/3."
      ]
    },
    "União de eventos": {
      "theory": [
        "A união de eventos representa a ocorrência de pelo menos um deles.",
        "P(A∪B)=P(A)+P(B)−P(A∩B), pois a interseção seria contada duas vezes.",
        "Para eventos mutuamente exclusivos, a interseção é vazia e basta somar as probabilidades."
      ],
      "worked": [
        "Se P(A)=0,4, P(B)=0,5 e P(A∩B)=0,2, a união vale 0,7.",
        "Em um dado, obter número par ou maior que 4 corresponde a {2,4,5,6}: 4/6."
      ],
      "warnings": [
        "Não some probabilidades sem verificar sobreposição."
      ],
      "check": [
        "P(A)=0,3, P(B)=0,6, interseção 0,1: união 0,8."
      ]
    }
  },
  "Geometria espacial": {
    "Conceitos e fundamentos": {
      "theory": [
        "A geometria espacial estuda sólidos tridimensionais. Poliedros possuem faces poligonais; cilindros, cones e esferas apresentam superfícies curvas.",
        "Área superficial mede a extensão da superfície em unidades quadradas, enquanto volume mede o espaço ocupado em unidades cúbicas. São grandezas diferentes.",
        "Em sólidos semelhantes, multiplicar comprimentos por k multiplica áreas por k² e volumes por k³. Essa relação explica o efeito de mudanças de escala."
      ],
      "worked": [
        "Um cubo de aresta 3 cm possui área 54 cm² e volume 27 cm³.",
        "Dobrar todas as dimensões de uma caixa multiplica seu volume por oito."
      ],
      "warnings": [
        "Não use unidades quadradas para volumes."
      ],
      "check": [
        "Um cubo de aresta 5 cm possui volume 125 cm³."
      ]
    },
    "Volume de prismas": {
      "theory": [
        "Um prisma possui duas bases congruentes e paralelas. Seu volume é V=A_bh, em que h é a distância perpendicular entre os planos das bases.",
        "A fórmula decorre da constância da área das seções paralelas à base. Ela vale também para prismas oblíquos, desde que se utilize a altura perpendicular.",
        "Calcule a área da base conforme sua forma e converta todas as medidas para unidades compatíveis antes de multiplicar."
      ],
      "worked": [
        "Base triangular de área 15 cm² e altura 8 cm: V=120 cm³.",
        "Caixa de 2×3×5 cm: V=30 cm³."
      ],
      "warnings": [
        "Não confunda a aresta lateral de um prisma oblíquo com sua altura."
      ],
      "check": [
        "Base de 24 cm² e altura 7 cm: V=168 cm³."
      ]
    },
    "Volume de cilindros": {
      "theory": [
        "Um cilindro circular possui bases circulares congruentes e paralelas. Sua área de base é πr² e seu volume é πr²h, com altura perpendicular h.",
        "O raio é metade do diâmetro. Como o raio aparece ao quadrado, dobrá-lo mantendo a altura multiplica o volume por quatro.",
        "Em problemas de capacidade, 1 cm³ corresponde a 1 mL e 1 dm³ a 1 L. Mantenha π na resposta exata e aproxime somente quando necessário."
      ],
      "worked": [
        "Raio 3 cm e altura 2 cm: V=18π cm³.",
        "Diâmetro 10 cm e altura 20 cm: V=500π cm³, aproximadamente 1,57 L."
      ],
      "warnings": [
        "Não substitua o raio pelo diâmetro."
      ],
      "check": [
        "Raio 4 cm e altura 5 cm: V=80π cm³."
      ]
    },
    "Volume de pirâmides": {
      "theory": [
        "Uma pirâmide possui base poligonal e faces laterais triangulares que se encontram em um vértice. A altura é a distância perpendicular do vértice ao plano da base.",
        "Seu volume é V=A_bh/3, um terço do volume de um prisma com a mesma área de base e altura. Seções paralelas à base diminuem quadraticamente com a distância ao vértice.",
        "Para bases quadradas, use A_b=l²; para bases triangulares, use metade do produto entre base e altura do triângulo. A altura da base não é a altura espacial da pirâmide."
      ],
      "worked": [
        "Base de 12 cm² e altura 9 cm: V=36 cm³.",
        "Base quadrada de lado 6 cm e altura 10 cm: V=36×10/3=120 cm³."
      ],
      "warnings": [
        "Não use a altura inclinada da face lateral no lugar da altura perpendicular."
      ],
      "check": [
        "Base de 30 cm² e altura 12 cm: V=120 cm³."
      ]
    },
    "Área total do cubo": {
      "theory": [
        "Um cubo possui seis faces quadradas congruentes de aresta a.",
        "A área de cada face é a²; a área total é 6a².",
        "A área mede superfície em unidades quadradas e varia com o quadrado da escala linear."
      ],
      "worked": [
        "Aresta 4 cm: área total 96 cm².",
        "Área total 150 cm²: aresta 5 cm."
      ],
      "warnings": [
        "Não confunda área total com volume a³."
      ],
      "check": [
        "Aresta 7 cm: área total 294 cm²."
      ]
    },
    "Volume do cone": {
      "theory": [
        "O volume de um cone é V=πr²h/3, com h perpendicular ao plano da base.",
        "Um cone possui um terço do volume de um cilindro de mesma base e altura.",
        "Se o problema fornecer diâmetro, divida por dois para obter o raio."
      ],
      "worked": [
        "r=3,h=4: V=12π.",
        "r=2,h=9: V=12π."
      ],
      "warnings": [
        "Não substitua altura pela geratriz."
      ],
      "check": [
        "r=5,h=6: V=50π."
      ]
    },
    "Prismas e elementos": {
      "theory": [
        "Prismas possuem duas bases poligonais congruentes e paralelas, ligadas por faces laterais.",
        "Um prisma de base com n lados tem 2n vértices, 3n arestas e n+2 faces.",
        "Seu volume é a área da base multiplicada pela distância perpendicular entre as bases."
      ],
      "worked": [
        "Prisma triangular: 6 vértices, 9 arestas, 5 faces.",
        "Base de área 12 e altura 5: volume 60."
      ],
      "warnings": [
        "Não use a aresta lateral como altura em prisma oblíquo."
      ],
      "check": [
        "Prisma pentagonal: 10 vértices, 15 arestas e 7 faces."
      ]
    },
    "Pirâmides e volume": {
      "theory": [
        "Uma pirâmide possui base poligonal e faces triangulares que convergem em um vértice.",
        "Seu volume é V=Ab·h/3, com altura perpendicular à base.",
        "O fator um terço diferencia a pirâmide do prisma de mesma base e altura."
      ],
      "worked": [
        "Base quadrada de lado 6 e altura 9: volume 108.",
        "Base de área 24 e altura 5: volume 40."
      ],
      "warnings": [
        "Não confunda apótema lateral com altura."
      ],
      "check": [
        "Base de área 30 e altura 12: volume 120."
      ]
    },
    "Cilindros e volume": {
      "theory": [
        "O cilindro circular possui bases circulares congruentes e paralelas.",
        "Seu volume é V=πr²h, onde h é a distância perpendicular entre as bases.",
        "A capacidade pode ser obtida convertendo unidades cúbicas em litros."
      ],
      "worked": [
        "r=3,h=10: V=90π.",
        "Diâmetro 8 e altura 5: V=80π."
      ],
      "warnings": [
        "Não utilize o diâmetro diretamente como raio."
      ],
      "check": [
        "r=2,h=7: V=28π."
      ]
    },
    "Esferas e volume": {
      "theory": [
        "Uma esfera é o sólido formado pelos pontos cuja distância ao centro não supera o raio.",
        "Seu volume é V=4πr³/3; sua área superficial é 4πr².",
        "Ao dobrar o raio, o volume aumenta oito vezes e a área aumenta quatro vezes."
      ],
      "worked": [
        "r=3: V=36π.",
        "r=6: V=288π."
      ],
      "warnings": [
        "Não confunda as fórmulas de área e volume."
      ],
      "check": [
        "r=2: V=32π/3."
      ]
    },
    "Área lateral do cilindro": {
      "theory": [
        "Ao planificar a superfície lateral de um cilindro circular reto, obtém-se um retângulo.",
        "A largura desse retângulo é a circunferência da base, 2πr, e sua altura é h.",
        "A área lateral é 2πrh; a área total inclui também as duas bases, resultando em 2πrh+2πr²."
      ],
      "worked": [
        "r=3,h=5: área lateral 30π.",
        "r=2,h=4: área total 24π."
      ],
      "warnings": [
        "Não inclua as bases quando se pede apenas área lateral."
      ],
      "check": [
        "r=4,h=6: área lateral 48π."
      ]
    },
    "Relação de Euler": {
      "theory": [
        "Para poliedros convexos, V−A+F=2, com V vértices, A arestas e F faces.",
        "A identidade permite encontrar um elemento desconhecido quando os outros dois são conhecidos.",
        "A relação também vale para poliedros com superfície topologicamente equivalente à esfera; não é universal para sólidos com furos."
      ],
      "worked": [
        "Cubo: 8−12+6=2.",
        "Tetraedro: 4−6+4=2."
      ],
      "warnings": [
        "Não aplique diretamente a cilindros ou esferas, que não são poliedros."
      ],
      "check": [
        "Poliedro convexo com 10 vértices e 7 faces: 15 arestas."
      ]
    },
    "Conversão de volume e capacidade": {
      "theory": [
        "Unidades cúbicas convertem-se pelo cubo do fator de conversão linear.",
        "Um decímetro cúbico equivale a um litro; um centímetro cúbico equivale a um mililitro.",
        "Um metro cúbico contém 1000 litros. Diferencie capacidade interna e volume externo de recipientes."
      ],
      "worked": [
        "2500 cm³=2,5 L.",
        "0,8 m³=800 L."
      ],
      "warnings": [
        "Não converta unidades cúbicas usando apenas o fator linear."
      ],
      "check": [
        "3,2 dm³=3,2 L."
      ]
    },
    "Cones e volume": {
      "theory": [
        "O volume de um cone é V=πr²h/3, com h perpendicular ao plano da base.",
        "Um cone possui um terço do volume de um cilindro de mesma base e altura.",
        "Se o problema fornecer diâmetro, divida por dois para obter o raio."
      ],
      "worked": [
        "r=3,h=4: V=12π.",
        "r=2,h=9: V=12π."
      ],
      "warnings": [
        "Não substitua altura pela geratriz."
      ],
      "check": [
        "r=5,h=6: V=50π."
      ]
    },
    "Área total de um cubo": {
      "theory": [
        "Um cubo possui seis faces quadradas congruentes de aresta a.",
        "A área de cada face é a²; a área total é 6a².",
        "A área mede superfície em unidades quadradas e varia com o quadrado da escala linear."
      ],
      "worked": [
        "Aresta 4 cm: área total 96 cm².",
        "Área total 150 cm²: aresta 5 cm."
      ],
      "warnings": [
        "Não confunda área total com volume a³."
      ],
      "check": [
        "Aresta 7 cm: área total 294 cm²."
      ]
    }
  },
  "Geometria analítica": {
    "Conceitos e fundamentos": {
      "theory": [
        "A geometria analítica representa objetos geométricos por coordenadas e equações. Um ponto no plano é identificado por um par ordenado (x,y).",
        "Distâncias, pontos médios e inclinações podem ser calculados algebricamente. A distância euclidiana decorre do teorema de Pitágoras aplicado às diferenças de coordenadas.",
        "Retas e circunferências são conjuntos de pontos que satisfazem equações específicas. A interpretação geométrica permite conferir resultados algébricos."
      ],
      "worked": [
        "A distância entre (0,0) e (3,4) é 5.",
        "A reta y=2x+1 contém (2,5)."
      ],
      "warnings": [
        "Não troque a ordem das coordenadas."
      ],
      "check": [
        "O ponto médio de (2,4) e (6,8) é (4,6)."
      ]
    },
    "Plano cartesiano e quadrantes": {
      "theory": [
        "Os eixos x e y são perpendiculares e se cruzam na origem. A abscissa mede deslocamento horizontal e a ordenada mede deslocamento vertical.",
        "Os quadrantes I, II, III e IV correspondem respectivamente aos sinais (+,+), (−,+), (−,−) e (+,−). Pontos sobre os eixos não pertencem a quadrantes.",
        "Refletir um ponto no eixo x troca o sinal de y; refletir no eixo y troca o sinal de x. A reflexão na origem troca ambos."
      ],
      "worked": [
        "(−3,5) está no segundo quadrante.",
        "O reflexo de (4,−2) no eixo x é (4,2)."
      ],
      "warnings": [
        "Pontos com coordenada zero estão sobre eixos."
      ],
      "check": [
        "(−2,−7) pertence ao terceiro quadrante."
      ]
    },
    "Distância entre dois pontos": {
      "theory": [
        "A distância entre A(x₁,y₁) e B(x₂,y₂) é √[(x₂−x₁)²+(y₂−y₁)²]. As diferenças são os catetos de um triângulo retângulo.",
        "A distância é não negativa e independe da ordem dos pontos. Se uma coordenada coincide, reduz-se ao módulo da diferença da outra.",
        "Em aplicações, as coordenadas devem utilizar escalas compatíveis. A fórmula mede distância em linha reta, não necessariamente o percurso por ruas."
      ],
      "worked": [
        "A(1,2), B(4,6): d=√(9+16)=5.",
        "A(−2,3), B(−2,−4): d=7."
      ],
      "warnings": [
        "Não some diferenças sem elevá-las ao quadrado."
      ],
      "check": [
        "Entre (−1,−2) e (2,2), d=5."
      ]
    },
    "Ponto médio de um segmento": {
      "theory": [
        "O ponto médio divide um segmento em duas partes de mesmo comprimento. Suas coordenadas são as médias aritméticas das coordenadas dos extremos.",
        "Para A(x₁,y₁) e B(x₂,y₂), M=((x₁+x₂)/2,(y₁+y₂)/2). A fórmula corresponde a percorrer metade do vetor de A até B.",
        "Se um extremo e o ponto médio forem conhecidos, o outro extremo é B=2M−A, calculado coordenada a coordenada."
      ],
      "worked": [
        "A(−2,4), B(6,0): M=(2,2).",
        "A(1,3), M(4,5): B=(7,7)."
      ],
      "warnings": [
        "Calcule a média de cada coordenada separadamente."
      ],
      "check": [
        "O ponto médio de (−4,2) e (8,6) é (2,4)."
      ]
    },
    "Coeficiente angular da reta": {
      "theory": [
        "A inclinação de uma reta não vertical é m=(y₂−y₁)/(x₂−x₁). Ela mede a variação vertical por unidade horizontal.",
        "Inclinação positiva indica crescimento; negativa indica decrescimento; zero indica reta horizontal. Uma reta vertical não possui coeficiente angular finito.",
        "Retas não verticais paralelas têm a mesma inclinação. Para retas perpendiculares com inclinações finitas, o produto das inclinações é −1."
      ],
      "worked": [
        "Entre (1,2) e (3,8), m=6/2=3.",
        "Entre (2,5) e (6,1), m=−4/4=−1."
      ],
      "warnings": [
        "Não divida por zero ao calcular inclinação de reta vertical."
      ],
      "check": [
        "Entre (0,3) e (4,11), m=2."
      ]
    },
    "Equação reduzida da reta": {
      "theory": [
        "A equação reduzida y=mx+b representa uma reta não vertical. O coeficiente m indica inclinação e b indica a interseção com o eixo y.",
        "Conhecendo um ponto e a inclinação, use y−y₀=m(x−x₀) e reorganize para obter a forma reduzida.",
        "Para determinar a reta por dois pontos com abscissas diferentes, calcule m e substitua um dos pontos para encontrar b."
      ],
      "worked": [
        "Reta de inclinação 2 passando por (3,7): y=2x+1.",
        "Pontos (0,4) e (2,0): y=−2x+4."
      ],
      "warnings": [
        "Retas verticais têm forma x=k, não y=mx+b."
      ],
      "check": [
        "Reta de inclinação −3 passando por (1,2): y=−3x+5."
      ]
    },
    "Equação geral da reta": {
      "theory": [
        "A forma geral Ax+By+C=0 representa uma reta quando A e B não são simultaneamente nulos.",
        "Se B≠0, a forma reduzida é y=−(A/B)x−C/B. Se B=0, a reta é vertical e x=−C/A.",
        "Multiplicar todos os coeficientes por uma constante não nula produz uma equação equivalente da mesma reta."
      ],
      "worked": [
        "2x+3y−6=0 equivale a y=−2x/3+2.",
        "x−4=0 representa uma reta vertical."
      ],
      "warnings": [
        "Não permita A=B=0 na equação de uma reta."
      ],
      "check": [
        "Converta y=4x−7: 4x−y−7=0."
      ]
    },
    "Retas paralelas e perpendiculares": {
      "theory": [
        "Retas paralelas distintas não se interceptam e têm a mesma direção. Na forma reduzida, possuem inclinações iguais e interceptos diferentes.",
        "Retas perpendiculares formam ângulo de 90°. Quando ambas têm inclinação finita, m₁m₂=−1. Uma reta horizontal é perpendicular a uma vertical.",
        "Na forma geral, vetores normais proporcionais indicam direções paralelas; produto escalar nulo entre vetores normais indica perpendicularidade."
      ],
      "worked": [
        "y=2x+1 e y=2x−3 são paralelas distintas.",
        "y=3x e y=−x/3+2 são perpendiculares."
      ],
      "warnings": [
        "Inclinações iguais e interceptos iguais indicam retas coincidentes."
      ],
      "check": [
        "Uma reta perpendicular a y=−2x+4 tem inclinação 1/2."
      ]
    },
    "Distância de ponto a reta": {
      "theory": [
        "A distância de P(x₀,y₀) à reta Ax+By+C=0 é |Ax₀+By₀+C|/√(A²+B²).",
        "A distância corresponde ao comprimento do segmento perpendicular à reta. O denominador normaliza o vetor normal (A,B).",
        "Se o numerador é zero, o ponto pertence à reta. O módulo garante distância não negativa, independentemente do lado da reta."
      ],
      "worked": [
        "De (0,0) à reta 3x+4y−10=0: d=10/5=2.",
        "De (2,3) à reta x−2=0: d=0."
      ],
      "warnings": [
        "Não omita o módulo nem a raiz do denominador."
      ],
      "check": [
        "De (1,2) à reta 3x+4y−1=0: d=10/5=2."
      ]
    },
    "Equação da circunferência": {
      "theory": [
        "Uma circunferência reúne pontos cuja distância a um centro fixo é igual ao raio positivo r. Para centro (a,b), sua equação é (x−a)²+(y−b)²=r².",
        "A equação expandida pode ser convertida à forma reduzida completando quadrados. Os sinais dentro dos parênteses são opostos aos das coordenadas do centro.",
        "O raio é a raiz positiva do lado direito. Um valor negativo após completar quadrados não representa circunferência real."
      ],
      "worked": [
        "Centro (2,−3), raio 4: (x−2)²+(y+3)²=16.",
        "x²+y²−6x+4y−3=0 equivale a (x−3)²+(y+2)²=16."
      ],
      "warnings": [
        "Não confunda raio com raio ao quadrado."
      ],
      "check": [
        "Em (x+1)²+(y−5)²=9, centro (−1,5), raio 3."
      ]
    },
    "Posição relativa de ponto e circunferência": {
      "theory": [
        "Compare a distância d do ponto ao centro com o raio r. Se d<r, o ponto é interno; se d=r, pertence à circunferência; se d>r, é externo.",
        "É possível comparar diretamente d² com r², evitando calcular raízes. Isso preserva a ordem porque ambos os valores são não negativos.",
        "A circunferência é apenas a fronteira; o círculo inclui a região interna. A distinção importa ao interpretar desigualdades."
      ],
      "worked": [
        "Centro (0,0), raio 5: (3,4) pertence à circunferência.",
        "Para o mesmo centro e raio, (1,2) é interno pois 5<25."
      ],
      "warnings": [
        "Compare distâncias ao centro, não à origem quando o centro é deslocado."
      ],
      "check": [
        "Centro (1,1), raio 2: (4,1) é externo, pois d=3."
      ]
    },
    "Ponto médio": {
      "theory": [
        "O ponto médio divide um segmento em duas partes de mesmo comprimento. Suas coordenadas são as médias aritméticas das coordenadas dos extremos.",
        "Para A(x₁,y₁) e B(x₂,y₂), M=((x₁+x₂)/2,(y₁+y₂)/2). A fórmula corresponde a percorrer metade do vetor de A até B.",
        "Se um extremo e o ponto médio forem conhecidos, o outro extremo é B=2M−A, calculado coordenada a coordenada."
      ],
      "worked": [
        "A(−2,4), B(6,0): M=(2,2).",
        "A(1,3), M(4,5): B=(7,7)."
      ],
      "warnings": [
        "Calcule a média de cada coordenada separadamente."
      ],
      "check": [
        "O ponto médio de (−4,2) e (8,6) é (2,4)."
      ]
    },
    "Distância entre pontos": {
      "theory": [
        "A distância entre A(x₁,y₁) e B(x₂,y₂) é √[(x₂−x₁)²+(y₂−y₁)²]. As diferenças são os catetos de um triângulo retângulo.",
        "A distância é não negativa e independe da ordem dos pontos. Se uma coordenada coincide, reduz-se ao módulo da diferença da outra.",
        "Em aplicações, as coordenadas devem utilizar escalas compatíveis. A fórmula mede distância em linha reta, não necessariamente o percurso por ruas."
      ],
      "worked": [
        "A(1,2), B(4,6): d=√(9+16)=5.",
        "A(−2,3), B(−2,−4): d=7."
      ],
      "warnings": [
        "Não some diferenças sem elevá-las ao quadrado."
      ],
      "check": [
        "Entre (−1,−2) e (2,2), d=5."
      ]
    }
  },
  "Números complexos": {
    "Conceitos e fundamentos": {
      "theory": [
        "Os números complexos ampliam os reais introduzindo a unidade imaginária i, definida por i²=−1. Cada complexo possui forma a+bi, com a e b reais.",
        "A parte real é a e a parte imaginária é b. Os reais correspondem aos complexos com b=0, enquanto os imaginários puros não nulos possuem a=0.",
        "As operações preservam as propriedades algébricas usuais, respeitando i²=−1. Essa extensão permite resolver equações quadráticas sem raízes reais."
      ],
      "worked": [
        "x²+4=0 possui soluções ±2i.",
        "(2+i)+(3−4i)=5−3i."
      ],
      "warnings": [
        "A parte imaginária é o coeficiente de i, não o termo inteiro bi."
      ],
      "check": [
        "Resolva x²+25=0: x=±5i."
      ]
    },
    "Unidade imaginária": {
      "theory": [
        "A unidade i satisfaz i²=−1 e não pertence aos reais. Ela permite representar soluções de equações que exigem quadrados negativos.",
        "Para r positivo, as soluções de z²=−r são ±√r i. A raiz principal complexa de −r é √r i.",
        "A multiplicação por i corresponde geometricamente a uma rotação de 90° no sentido anti-horário no plano complexo."
      ],
      "worked": [
        "i×i=−1.",
        "As soluções de z²=−49 são ±7i."
      ],
      "warnings": [
        "Não aplique indiscriminadamente a propriedade √a√b=√(ab) a radicandos negativos."
      ],
      "check": [
        "Calcule (3i)²: −9."
      ]
    },
    "Potências de i": {
      "theory": [
        "As potências inteiras não negativas de i repetem um ciclo de quatro: 1,i,−1,−i. Isso ocorre porque i⁴=1.",
        "Para calcular iⁿ, divida n por quatro e utilize o resto como expoente. A periodicidade também vale para expoentes inteiros negativos, pois i é não nulo.",
        "Em expressões com várias potências, reduza cada expoente antes de reunir as partes reais e imaginárias."
      ],
      "worked": [
        "i²³=i³=−i.",
        "i¹⁰+i¹¹=−1−i."
      ],
      "warnings": [
        "O resto zero corresponde a 1, não a zero."
      ],
      "check": [
        "Calcule i¹⁰²: −1."
      ]
    },
    "Parte real e imaginária": {
      "theory": [
        "Na forma a+bi, Re(z)=a e Im(z)=b. Ambos são números reais e determinam unicamente o complexo.",
        "Para identificar as partes, simplifique potências de i e reúna termos reais e imaginários. Um termo ausente possui coeficiente zero.",
        "No plano complexo, a parte real é a coordenada horizontal e a imaginária é a vertical."
      ],
      "worked": [
        "Para z=−3+7i, Re(z)=−3 e Im(z)=7.",
        "Para z=4i, Re(z)=0 e Im(z)=4."
      ],
      "warnings": [
        "Im(z) não inclui o símbolo i."
      ],
      "check": [
        "Para z=2−5i, Re(z)=2 e Im(z)=−5."
      ]
    },
    "Igualdade de números complexos": {
      "theory": [
        "Dois complexos a+bi e c+di são iguais exatamente quando a=c e b=d. A unicidade da representação permite comparar coeficientes.",
        "Equações complexas podem ser convertidas em sistemas reais separando partes reais e imaginárias. Isso é útil quando os coeficientes contêm incógnitas reais.",
        "Antes de comparar, reduza produtos e potências de i à forma algébrica padrão."
      ],
      "worked": [
        "x+2i=3+yi implica x=3 e y=2.",
        "(x+1)+(2y−1)i=5+7i implica x=4 e y=4."
      ],
      "warnings": [
        "Não iguale apenas os módulos dos complexos."
      ],
      "check": [
        "Se 2x+yi=8−3i, x=4 e y=−3."
      ]
    },
    "Soma e subtração": {
      "theory": [
        "A soma de complexos reúne separadamente partes reais e imaginárias: (a+bi)+(c+di)=(a+c)+(b+d)i.",
        "A subtração equivale a somar o oposto, portanto é necessário distribuir o sinal negativo pelos dois termos do segundo complexo.",
        "Geometricamente, a soma corresponde à adição de vetores no plano complexo; a diferença representa o vetor entre os pontos."
      ],
      "worked": [
        "(3+2i)+(−1+5i)=2+7i.",
        "(4−3i)−(2+6i)=2−9i."
      ],
      "warnings": [
        "Distribua o sinal negativo também à parte imaginária."
      ],
      "check": [
        "(7+i)−(3−2i)=4+3i."
      ]
    },
    "Multiplicação de complexos": {
      "theory": [
        "A multiplicação utiliza a distributividade e i²=−1. Assim, (a+bi)(c+di)=(ac−bd)+(ad+bc)i.",
        "O produto de um complexo pelo conjugado é real não negativo: (a+bi)(a−bi)=a²+b².",
        "Na interpretação polar, multiplicar complexos não nulos multiplica seus módulos e soma seus argumentos, explicando rotações e mudanças de escala."
      ],
      "worked": [
        "(2+3i)(1−i)=5+i.",
        "(3+2i)(3−2i)=13."
      ],
      "warnings": [
        "O produto bi×di é −bd, não +bd."
      ],
      "check": [
        "(1+2i)(3+i)=1+7i."
      ]
    },
    "Conjugado de complexo": {
      "theory": [
        "O conjugado de z=a+bi é z̄=a−bi. Ele preserva a parte real e inverte o sinal da imaginária.",
        "O produto zz̄=a²+b² é real e não negativo. A soma z+z̄=2a permite recuperar a parte real.",
        "Geometricamente, a conjugação reflete o ponto no eixo real. Ela preserva o módulo e transforma o argumento em seu oposto módulo 2π."
      ],
      "worked": [
        "O conjugado de 4−3i é 4+3i.",
        "(2+5i)(2−5i)=29."
      ],
      "warnings": [
        "Não inverta o sinal da parte real ao conjugar."
      ],
      "check": [
        "O conjugado de −7+2i é −7−2i."
      ]
    },
    "Divisão de complexos": {
      "theory": [
        "Para dividir por c+di não nulo, multiplique numerador e denominador pelo conjugado c−di. O denominador torna-se c²+d².",
        "Expanda o numerador usando i²=−1 e divida separadamente os coeficientes reais e imaginários pelo denominador real.",
        "A divisão é indefinida quando c=d=0. Na forma polar, divide-se o módulo e subtraem-se os argumentos."
      ],
      "worked": [
        "(3+i)/(1−i)=(2+4i)/2=1+2i.",
        "1/(2+i)=(2−i)/5."
      ],
      "warnings": [
        "Multiplique ambos os membros da fração pelo conjugado do denominador."
      ],
      "check": [
        "(4+2i)/(1+i)=3−i."
      ]
    },
    "Módulo de um complexo": {
      "theory": [
        "O módulo de z=a+bi é |z|=√(a²+b²), a distância entre seu ponto e a origem.",
        "O módulo é sempre não negativo e só é zero quando z=0. Complexos conjugados possuem o mesmo módulo.",
        "A propriedade |zw|=|z||w| permite calcular módulos de produtos sem expandir. A desigualdade triangular estabelece |z+w|≤|z|+|w|."
      ],
      "worked": [
        "|3−4i|=5.",
        "|2i|=2 e |(3−4i)2i|=10."
      ],
      "warnings": [
        "Não confunda módulo com soma das partes."
      ],
      "check": [
        "|−5+12i|=13."
      ]
    },
    "Plano de Argand-Gauss": {
      "theory": [
        "O plano de Argand-Gauss representa a+bi pelo ponto (a,b). O eixo horizontal representa os reais e o vertical os imaginários puros.",
        "O módulo é a distância à origem e o argumento é o ângulo orientado do eixo real positivo até o vetor do complexo não nulo.",
        "Conjugação reflete no eixo real; multiplicação por i gira o vetor 90° no sentido anti-horário. A origem não possui argumento definido."
      ],
      "worked": [
        "−2+3i está no segundo quadrante.",
        "Multiplicar 2+i por i produz −1+2i."
      ],
      "warnings": [
        "Considere o quadrante ao determinar o argumento."
      ],
      "check": [
        "−3−4i está no terceiro quadrante e possui módulo 5."
      ]
    },
    "Forma trigonométrica": {
      "theory": [
        "Um complexo não nulo pode ser escrito z=r(cosθ+i senθ), com r=|z| e θ um argumento. Argumentos que diferem por múltiplos de 2π representam o mesmo número.",
        "Para converter a forma algébrica, calcule r e determine cosθ=a/r e senθ=b/r, respeitando o quadrante.",
        "A fórmula de De Moivre estabelece zⁿ=rⁿ(cos nθ+i sen nθ) para expoentes inteiros. Ela facilita potências e a obtenção de raízes complexas."
      ],
      "worked": [
        "1+i=√2(cos45°+i sen45°).",
        "[2(cos30°+i sen30°)]³=8i."
      ],
      "warnings": [
        "Não multiplique o módulo pelo expoente; ele deve ser elevado à potência."
      ],
      "check": [
        "Escreva −2i na forma trigonométrica: 2(cos270°+i sen270°)."
      ]
    },
    "Produto de complexos": {
      "theory": [
        "A multiplicação utiliza a distributividade e i²=−1. Assim, (a+bi)(c+di)=(ac−bd)+(ad+bc)i.",
        "O produto de um complexo pelo conjugado é real não negativo: (a+bi)(a−bi)=a²+b².",
        "Na interpretação polar, multiplicar complexos não nulos multiplica seus módulos e soma seus argumentos, explicando rotações e mudanças de escala."
      ],
      "worked": [
        "(2+3i)(1−i)=5+i.",
        "(3+2i)(3−2i)=13."
      ],
      "warnings": [
        "O produto bi×di é −bd, não +bd."
      ],
      "check": [
        "(1+2i)(3+i)=1+7i."
      ]
    },
    "Conjugado complexo": {
      "theory": [
        "O conjugado de z=a+bi é z̄=a−bi. Ele preserva a parte real e inverte o sinal da imaginária.",
        "O produto zz̄=a²+b² é real e não negativo. A soma z+z̄=2a permite recuperar a parte real.",
        "Geometricamente, a conjugação reflete o ponto no eixo real. Ela preserva o módulo e transforma o argumento em seu oposto módulo 2π."
      ],
      "worked": [
        "O conjugado de 4−3i é 4+3i.",
        "(2+5i)(2−5i)=29."
      ],
      "warnings": [
        "Não inverta o sinal da parte real ao conjugar."
      ],
      "check": [
        "O conjugado de −7+2i é −7−2i."
      ]
    }
  },
  "Polinômios": {
    "Conceitos e fundamentos": {
      "theory": [
        "Um polinômio em x é uma soma finita de termos aₖxᵏ, com expoentes inteiros não negativos. Os coeficientes podem pertencer aos reais ou complexos.",
        "O grau de um polinômio não nulo é o maior expoente com coeficiente não nulo. A forma reduzida reúne termos semelhantes e elimina coeficientes nulos.",
        "Polinômios permitem modelar relações algébricas, estudar raízes e construir funções contínuas. Expressões com expoentes negativos ou variáveis no denominador não são polinômios em geral."
      ],
      "worked": [
        "3x³−2x+1 tem grau 3.",
        "x²+2x²−3x²+4 reduz-se à constante 4."
      ],
      "warnings": [
        "Determine o grau somente após reduzir termos semelhantes."
      ],
      "check": [
        "Classifique 2x⁴−7x+3: polinômio de grau 4."
      ]
    },
    "Termos e grau de polinômios": {
      "theory": [
        "Cada termo de um polinômio possui coeficiente e expoente inteiro não negativo. O termo independente corresponde ao expoente zero.",
        "O coeficiente líder acompanha a maior potência não nula. Constantes não nulas têm grau zero; o polinômio nulo não possui grau finito usual.",
        "No produto de polinômios não nulos sobre os reais, os graus se somam. Na soma, o grau pode diminuir se os termos líderes se cancelarem."
      ],
      "worked": [
        "−4x⁵+2x²−8 tem grau 5 e coeficiente líder −4.",
        "(x³+1)+(−x³+x)=x+1, grau 1."
      ],
      "warnings": [
        "Não atribua grau zero ao polinômio nulo sem explicitar uma convenção."
      ],
      "check": [
        "Qual o grau de (x²+1)(x³−2)? 5."
      ]
    },
    "Valor numérico de polinômio": {
      "theory": [
        "Avaliar P(x) em x=a significa substituir todas as ocorrências de x por a e executar as operações na ordem correta.",
        "O método de Horner reescreve o polinômio em forma aninhada, reduzindo multiplicações. Ele também auxilia na divisão por fatores lineares.",
        "Um valor a é raiz exatamente quando P(a)=0. Avaliar candidatos permite verificar raízes, mas não demonstra que todas foram encontradas."
      ],
      "worked": [
        "P(x)=2x²−3x+1: P(−2)=8+6+1=15.",
        "P(x)=x³−4x+1: P(2)=8−8+1=1."
      ],
      "warnings": [
        "Use parênteses ao substituir números negativos em potências."
      ],
      "check": [
        "P(x)=x²−5x+6; P(3)=0."
      ]
    },
    "Adição e subtração": {
      "theory": [
        "A adição reúne coeficientes de termos com o mesmo expoente. Termos de graus diferentes permanecem separados.",
        "Na subtração, distribua o sinal negativo por todos os termos do segundo polinômio. Ordenar os termos por grau ajuda a evitar omissões.",
        "O grau da soma não excede o maior grau dos operandos, quando a soma não é nula. O cancelamento de termos líderes pode reduzir o grau."
      ],
      "worked": [
        "(2x²+3x)+(x²−5x+4)=3x²−2x+4.",
        "(x³+2x−1)−(x³−x+2)=3x−3."
      ],
      "warnings": [
        "Não some expoentes ao adicionar termos semelhantes."
      ],
      "check": [
        "(4x²−x+2)−(x²+3x−1)=3x²−4x+3."
      ]
    },
    "Multiplicação de polinômios": {
      "theory": [
        "A multiplicação aplica a distributividade a cada par de termos. Multiplique coeficientes e some expoentes das potências de mesma base.",
        "Depois de expandir, reúna termos semelhantes. Identidades como quadrado da soma e diferença de quadrados aceleram produtos específicos.",
        "Para polinômios não nulos com coeficientes reais, o grau do produto é a soma dos graus, pois o produto dos coeficientes líderes não é zero."
      ],
      "worked": [
        "(x+2)(x−3)=x²−x−6.",
        "(2x−1)(x²+x+3)=2x³+x²+5x−3."
      ],
      "warnings": [
        "Não esqueça os produtos cruzados."
      ],
      "check": [
        "(x−4)(x+4)=x²−16."
      ]
    },
    "Divisão por monômio": {
      "theory": [
        "Dividir um polinômio por um monômio não nulo equivale a dividir cada termo pelo monômio, nos pontos em que o divisor não se anula.",
        "Divida os coeficientes e subtraia os expoentes da mesma variável. Se algum expoente resultante for negativo, o quociente termo a termo não será um polinômio.",
        "Quando o divisor contém x, preserve a restrição x≠0 da expressão original mesmo se a simplificação eliminar o denominador."
      ],
      "worked": [
        "(12x³−6x²)/(3x)=4x²−2x, para x≠0.",
        "(8x⁴+4x²)/(4x²)=2x²+1, para x≠0."
      ],
      "warnings": [
        "Não cancele termos isolados em uma soma sem dividir todos os termos."
      ],
      "check": [
        "(15x³−10x²)/(5x)=3x²−2x, x≠0."
      ]
    },
    "Divisão euclidiana": {
      "theory": [
        "Dados P e D não nulo, existem quociente Q e resto R únicos tais que P=DQ+R, com R nulo ou de grau menor que D.",
        "Na divisão longa, divida o termo líder do dividendo pelo termo líder do divisor, multiplique e subtraia. Repita até que o grau do resto seja menor.",
        "A identidade P=DQ+R verifica o resultado. Quando R=0, D é fator de P."
      ],
      "worked": [
        "(x²+3x+2) dividido por x+1 dá Q=x+2 e R=0.",
        "x²+1=(x−1)(x+1)+2; quociente x+1, resto 2."
      ],
      "warnings": [
        "Não encerre a divisão enquanto o resto não nulo tiver grau igual ou maior que o divisor."
      ],
      "check": [
        "Divida x²+2x+5 por x+2: Q=x, R=5."
      ]
    },
    "Teorema do resto": {
      "theory": [
        "Ao dividir P(x) por x−a, o resto é uma constante, pois seu grau deve ser inferior a um.",
        "Da identidade P(x)=(x−a)Q(x)+R, substituindo x=a obtemos P(a)=R. Assim, basta avaliar o polinômio para determinar o resto.",
        "O teorema evita executar a divisão completa quando somente o resto é solicitado. Para divisor linear bx+c, com b não nulo, avalie em −c/b."
      ],
      "worked": [
        "P(x)=x³−2x+4 dividido por x−2 tem resto P(2)=8.",
        "P(x)=2x²+1 dividido por x+3 tem resto P(−3)=19."
      ],
      "warnings": [
        "Para divisor x+a, avalie em −a, não em a."
      ],
      "check": [
        "Resto de x³+2x−1 por x−1: 2."
      ]
    },
    "Teorema do fator": {
      "theory": [
        "O fator x−a divide P(x) exatamente quando P(a)=0. Essa equivalência decorre do teorema do resto.",
        "Uma raiz conhecida permite reduzir o grau do polinômio por divisão exata. O quociente pode ser analisado para encontrar outras raízes.",
        "Sobre os reais, fatores quadráticos irredutíveis podem permanecer sem raízes reais. Sobre os complexos, todo polinômio não constante se decompõe em fatores lineares."
      ],
      "worked": [
        "P(x)=x²−5x+6 tem P(2)=0, logo x−2 é fator.",
        "x³−4x=x(x−2)(x+2), com raízes 0,2,−2."
      ],
      "warnings": [
        "Não confunda raiz a com fator x+a."
      ],
      "check": [
        "x−3 é fator de x²−9? Sim, pois P(3)=0."
      ]
    },
    "Raízes e multiplicidade": {
      "theory": [
        "Uma raiz a tem multiplicidade m quando (x−a)ᵐ divide P, mas (x−a)ᵐ⁺¹ não divide. A multiplicidade registra quantas vezes o fator aparece.",
        "Em polinômios reais, raízes de multiplicidade ímpar produzem mudança de sinal local; raízes de multiplicidade par não produzem essa mudança.",
        "Um polinômio não nulo de grau n possui no máximo n raízes distintas e exatamente n raízes complexas contando multiplicidades, se n≥1."
      ],
      "worked": [
        "(x−2)³(x+1) tem raiz 2 tripla e −1 simples.",
        "(x−4)² é não negativo e toca o eixo x em 4."
      ],
      "warnings": [
        "Não conte uma raiz dupla como duas raízes distintas."
      ],
      "check": [
        "Em x²(x−3)⁴, zero tem multiplicidade 2 e 3 tem multiplicidade 4."
      ]
    },
    "Relações entre coeficientes e raízes": {
      "theory": [
        "Para ax²+bx+c, a≠0, a fatoração a(x−r₁)(x−r₂) permite comparar coeficientes e obter r₁+r₂=−b/a e r₁r₂=c/a.",
        "Para um cúbico ax³+bx²+cx+d, a soma das raízes é −b/a, a soma dos produtos aos pares é c/a e o produto das três é −d/a.",
        "Essas relações de Viète valem contando multiplicidades e incluindo raízes complexas. Elas permitem construir polinômios a partir de raízes e verificar soluções."
      ],
      "worked": [
        "Em 2x²−10x+12, soma das raízes=5 e produto=6; raízes 2 e 3.",
        "Raízes 1,2,3 geram o polinômio mônico x³−6x²+11x−6."
      ],
      "warnings": [
        "Divida os coeficientes pelo coeficiente líder e preserve os sinais alternados."
      ],
      "check": [
        "Construa um quadrático mônico com raízes −2 e 5: x²−3x−10."
      ]
    },
    "Grau de um polinômio": {
      "theory": [
        "Cada termo de um polinômio possui coeficiente e expoente inteiro não negativo. O termo independente corresponde ao expoente zero.",
        "O coeficiente líder acompanha a maior potência não nula. Constantes não nulas têm grau zero; o polinômio nulo não possui grau finito usual.",
        "No produto de polinômios não nulos sobre os reais, os graus se somam. Na soma, o grau pode diminuir se os termos líderes se cancelarem."
      ],
      "worked": [
        "−4x⁵+2x²−8 tem grau 5 e coeficiente líder −4.",
        "(x³+1)+(−x³+x)=x+1, grau 1."
      ],
      "warnings": [
        "Não atribua grau zero ao polinômio nulo sem explicitar uma convenção."
      ],
      "check": [
        "Qual o grau de (x²+1)(x³−2)? 5."
      ]
    },
    "Valor numérico": {
      "theory": [
        "Avaliar P(x) em x=a significa substituir todas as ocorrências de x por a e executar as operações na ordem correta.",
        "O método de Horner reescreve o polinômio em forma aninhada, reduzindo multiplicações. Ele também auxilia na divisão por fatores lineares.",
        "Um valor a é raiz exatamente quando P(a)=0. Avaliar candidatos permite verificar raízes, mas não demonstra que todas foram encontradas."
      ],
      "worked": [
        "P(x)=2x²−3x+1: P(−2)=8+6+1=15.",
        "P(x)=x³−4x+1: P(2)=8−8+1=1."
      ],
      "warnings": [
        "Use parênteses ao substituir números negativos em potências."
      ],
      "check": [
        "P(x)=x²−5x+6; P(3)=0."
      ]
    },
    "Adição de polinômios": {
      "theory": [
        "A adição reúne coeficientes de termos com o mesmo expoente. Termos de graus diferentes permanecem separados.",
        "Na subtração, distribua o sinal negativo por todos os termos do segundo polinômio. Ordenar os termos por grau ajuda a evitar omissões.",
        "O grau da soma não excede o maior grau dos operandos, quando a soma não é nula. O cancelamento de termos líderes pode reduzir o grau."
      ],
      "worked": [
        "(2x²+3x)+(x²−5x+4)=3x²−2x+4.",
        "(x³+2x−1)−(x³−x+2)=3x−3."
      ],
      "warnings": [
        "Não some expoentes ao adicionar termos semelhantes."
      ],
      "check": [
        "(4x²−x+2)−(x²+3x−1)=3x²−4x+3."
      ]
    }
  },
  "Estatística": {
    "Conceitos e fundamentos": {
      "theory": [
        "A estatística organiza, resume e interpreta dados. A estatística descritiva caracteriza observações disponíveis, enquanto a inferencial utiliza amostras para estudar populações sob hipóteses explícitas.",
        "A escolha de uma medida depende do tipo de variável e da distribuição. Médias descrevem centros, mas podem ocultar diferenças importantes na dispersão.",
        "Uma análise responsável identifica a origem dos dados, o tamanho da amostra e as limitações da coleta antes de formular conclusões."
      ],
      "worked": [
        "As notas 4,6,8 têm média 6.",
        "Os conjuntos 5,5,5 e 1,5,9 têm média igual, mas dispersões diferentes."
      ],
      "warnings": [
        "Não interprete associação estatística como prova de causalidade."
      ],
      "check": [
        "Qual conjunto é mais disperso: 2,4,6 ou 4,4,4? O primeiro."
      ]
    },
    "População e amostra": {
      "theory": [
        "População é o conjunto de unidades sobre o qual se deseja obter informação. Amostra é um subconjunto observado dessa população.",
        "Um censo procura observar todas as unidades. Uma amostra probabilística utiliza um mecanismo aleatório conhecido, permitindo avaliar a incerteza da estimação.",
        "A representatividade depende do desenho amostral, da cobertura e das perdas de resposta. Uma amostra grande não elimina automaticamente vieses de seleção."
      ],
      "worked": [
        "Em escola de 800 alunos, entrevistar 80 selecionados aleatoriamente constitui amostragem.",
        "Consultar somente alunos de uma turma pode enviesar uma pesquisa sobre toda a escola."
      ],
      "warnings": [
        "Não confunda tamanho da amostra com representatividade."
      ],
      "check": [
        "Pesquisa com 120 de 2000 funcionários: população 2000, amostra 120."
      ]
    },
    "Variáveis qualitativas e quantitativas": {
      "theory": [
        "Variáveis qualitativas descrevem categorias; podem ser nominais, sem ordem natural, ou ordinais, com categorias ordenadas.",
        "Variáveis quantitativas expressam magnitudes numéricas. As discretas assumem valores contáveis, enquanto as contínuas podem assumir valores em intervalos.",
        "A classificação depende do significado da variável, não apenas de sua codificação. Códigos numéricos de categorias não tornam essas categorias quantitativas."
      ],
      "worked": [
        "Tipo sanguíneo é qualitativa nominal; nível de satisfação é ordinal.",
        "Número de filhos é quantitativa discreta; altura é contínua."
      ],
      "warnings": [
        "Não calcule média de códigos nominais como se fossem medidas."
      ],
      "check": [
        "Classifique massa corporal: quantitativa contínua."
      ]
    },
    "Frequência absoluta e relativa": {
      "theory": [
        "Frequência absoluta é a quantidade de observações em uma categoria ou classe. A soma das frequências absolutas corresponde ao total n.",
        "Frequência relativa é f/n, podendo ser expressa como fração, decimal ou percentual. As frequências relativas somam um, salvo diferenças de arredondamento.",
        "Frequência acumulada soma frequências até determinada classe ordenada. Ela permite localizar percentis e identificar proporções abaixo de limites."
      ],
      "worked": [
        "Em 40 respostas, 12 positivas representam 12/40=30%.",
        "Frequências 5,8,7 geram acumuladas 5,13,20."
      ],
      "warnings": [
        "Use o total de observações pertinente como denominador."
      ],
      "check": [
        "18 de 60 respostas equivalem a 30%."
      ]
    },
    "Média aritmética": {
      "theory": [
        "A média aritmética é a soma dos valores dividida pela quantidade de observações. Ela representa o ponto de equilíbrio numérico do conjunto.",
        "A média utiliza todos os valores e é sensível a observações extremas. Adicionar uma constante a todos os dados desloca a média pela mesma constante.",
        "Quando dados são agrupados por valores e frequências, a média é a soma dos produtos valor×frequência dividida pela frequência total."
      ],
      "worked": [
        "A média de 4,7,10 é 21/3=7.",
        "Valores 2 e 8 com frequências 3 e 1 dão média (6+8)/4=3,5."
      ],
      "warnings": [
        "Não divida pelo número de valores distintos quando há frequências."
      ],
      "check": [
        "Média de 5,6,9,12: 8."
      ]
    },
    "Média ponderada": {
      "theory": [
        "A média ponderada atribui pesos a cada valor e calcula Σ(wᵢxᵢ)/Σwᵢ. Os pesos devem representar a importância ou frequência definida no problema.",
        "Se todos os pesos são iguais e positivos, a média ponderada coincide com a aritmética. Multiplicar todos os pesos pelo mesmo fator positivo não altera o resultado.",
        "Ao combinar médias de grupos, utilize seus tamanhos como pesos quando o objetivo for obter a média de todas as observações."
      ],
      "worked": [
        "Notas 6 e 9 com pesos 2 e 3: (12+27)/5=7,8.",
        "Turmas de 10 e 30 alunos com médias 8 e 6: média geral 6,5."
      ],
      "warnings": [
        "Não faça média simples de médias de grupos com tamanhos diferentes."
      ],
      "check": [
        "Notas 7 e 10 com pesos 3 e 1: 7,75."
      ]
    },
    "Mediana": {
      "theory": [
        "A mediana divide os dados ordenados em duas metades. Para quantidade ímpar, é o valor central; para quantidade par, é a média dos dois valores centrais em dados quantitativos.",
        "A mediana é menos sensível a extremos que a média, sendo útil em distribuições assimétricas, como rendas.",
        "Em tabelas de frequência, localize as posições centrais usando frequências acumuladas, sem precisar listar todas as observações."
      ],
      "worked": [
        "Em 2,4,9, a mediana é 4.",
        "Em 1,3,7,20, a mediana é (3+7)/2=5."
      ],
      "warnings": [
        "Ordene os dados antes de identificar as posições centrais."
      ],
      "check": [
        "Mediana de 8,2,5,10,3: 5."
      ]
    },
    "Moda": {
      "theory": [
        "A moda é o valor ou categoria com maior frequência. Pode ser usada tanto para dados quantitativos quanto qualitativos.",
        "Uma distribuição pode ter uma moda ou várias modas empatadas. Quando todas as frequências são iguais, costuma-se descrevê-la como sem moda destacada.",
        "A moda identifica a ocorrência mais comum, mas não necessariamente o centro numérico da distribuição. Em dados contínuos agrupados, identifica-se a classe modal."
      ],
      "worked": [
        "Em 2,3,3,8, a moda é 3.",
        "Em 1,1,4,4,7, as modas são 1 e 4."
      ],
      "warnings": [
        "Não confunda maior frequência com maior valor observado."
      ],
      "check": [
        "Moda de 5,5,9,10,10,10: 10."
      ]
    },
    "Mediana e moda": {
      "theory": [
        "Mediana e moda descrevem aspectos diferentes da distribuição: posição central e frequência máxima, respectivamente.",
        "A mediana exige uma ordenação significativa; a moda pode ser identificada mesmo em categorias nominais. Para dados quantitativos pares, a mediana pode não ser um valor observado.",
        "Comparar média, mediana e moda ajuda a compreender assimetrias e concentrações, mas não substitui a inspeção da distribuição completa."
      ],
      "worked": [
        "Em 1,2,2,9, mediana=2 e moda=2.",
        "Em 1,1,4,8, mediana=2,5 e moda=1."
      ],
      "warnings": [
        "Não suponha que mediana e moda sejam sempre iguais."
      ],
      "check": [
        "Em 2,2,5,7,9, mediana=5 e moda=2."
      ]
    },
    "Amplitude total": {
      "theory": [
        "A amplitude total é a diferença entre o maior e o menor valor observado. Ela expressa a extensão do intervalo dos dados na unidade original.",
        "Por depender somente dos extremos, a amplitude é sensível a valores atípicos e não descreve como as observações se distribuem internamente.",
        "Para comparar dispersões, considere também variância, desvio padrão ou amplitude interquartil, conforme o objetivo e a distribuição."
      ],
      "worked": [
        "Em 3,5,12, amplitude=12−3=9.",
        "Em −4,0,6, amplitude=6−(−4)=10."
      ],
      "warnings": [
        "Não some os extremos para calcular amplitude."
      ],
      "check": [
        "Amplitude de 12,18,21,30: 18."
      ]
    },
    "Variância populacional": {
      "theory": [
        "A variância populacional é a média dos quadrados dos desvios em relação à média: σ²=Σ(xᵢ−μ)²/N.",
        "Elevar os desvios ao quadrado impede cancelamentos e atribui maior peso a desvios grandes. A variância é não negativa e vale zero quando todos os valores coincidem.",
        "A variância populacional utiliza N no denominador. A variância amostral usual para estimar a variância populacional utiliza n−1, sob condições apropriadas."
      ],
      "worked": [
        "Para 2,4,6, média 4 e variância populacional (4+0+4)/3=8/3.",
        "Para 3,3,3, variância zero."
      ],
      "warnings": [
        "Não misture denominadores populacional e amostral."
      ],
      "check": [
        "Variância populacional de 1,3: 1."
      ]
    },
    "Desvio padrão": {
      "theory": [
        "O desvio padrão populacional é a raiz quadrada da variância. Ele expressa dispersão na mesma unidade dos dados originais.",
        "Um desvio padrão maior indica maior dispersão quadrática em torno da média, quando as unidades e contextos são comparáveis.",
        "Somar uma constante a todos os dados não altera o desvio padrão. Multiplicar os dados por k multiplica o desvio padrão por |k|."
      ],
      "worked": [
        "Se a variância é 9 cm², o desvio padrão é 3 cm.",
        "Para 2,4, o desvio padrão populacional é 1."
      ],
      "warnings": [
        "Não interprete o desvio padrão como distância máxima à média."
      ],
      "check": [
        "Se todos os dados são multiplicados por 3 e σ=2, o novo σ=6."
      ]
    },
    "Leitura de gráficos": {
      "theory": [
        "Gráficos de barras comparam categorias, histogramas representam distribuições quantitativas agrupadas e gráficos de linhas evidenciam mudanças em uma sequência ordenada.",
        "Leia títulos, unidades, escalas, legendas e fontes antes de interpretar tendências. Eixos truncados podem exagerar diferenças visuais.",
        "Em histogramas com classes de larguras diferentes, a área das barras deve representar frequência, utilizando densidade de frequência na altura."
      ],
      "worked": [
        "Uma série que passa de 80 para 100 cresce 25%.",
        "Barras com valores 20 e 30 representam diferença absoluta de 10 e aumento relativo de 50%."
      ],
      "warnings": [
        "Não compare alturas sem conferir a escala e a unidade."
      ],
      "check": [
        "Uma taxa cai de 40% para 30%: queda de 10 pontos percentuais, ou 25% em termos relativos."
      ]
    },
    "Frequência relativa": {
      "theory": [
        "Frequência absoluta é a quantidade de observações em uma categoria ou classe. A soma das frequências absolutas corresponde ao total n.",
        "Frequência relativa é f/n, podendo ser expressa como fração, decimal ou percentual. As frequências relativas somam um, salvo diferenças de arredondamento.",
        "Frequência acumulada soma frequências até determinada classe ordenada. Ela permite localizar percentis e identificar proporções abaixo de limites."
      ],
      "worked": [
        "Em 40 respostas, 12 positivas representam 12/40=30%.",
        "Frequências 5,8,7 geram acumuladas 5,13,20."
      ],
      "warnings": [
        "Use o total de observações pertinente como denominador."
      ],
      "check": [
        "18 de 60 respostas equivalem a 30%."
      ]
    },
    "Amplitude e interpretação": {
      "theory": [
        "A amplitude total é a diferença entre o maior e o menor valor observado. Ela expressa a extensão do intervalo dos dados na unidade original.",
        "Por depender somente dos extremos, a amplitude é sensível a valores atípicos e não descreve como as observações se distribuem internamente.",
        "Para comparar dispersões, considere também variância, desvio padrão ou amplitude interquartil, conforme o objetivo e a distribuição."
      ],
      "worked": [
        "Em 3,5,12, amplitude=12−3=9.",
        "Em −4,0,6, amplitude=6−(−4)=10."
      ],
      "warnings": [
        "Não some os extremos para calcular amplitude."
      ],
      "check": [
        "Amplitude de 12,18,21,30: 18."
      ]
    }
  },
  "Matemática financeira": {
    "Conceitos e fundamentos": {
      "theory": [
        "A matemática financeira estuda a evolução do dinheiro ao longo do tempo. Capital é o valor inicial, juros são a remuneração ou custo do capital e montante é a soma do capital com os juros.",
        "Taxas percentuais devem ser convertidas em fatores decimais e associadas a um período. Uma taxa mensal não pode ser aplicada diretamente a um prazo expresso em anos sem compatibilização.",
        "A comparação de propostas exige considerar o regime de capitalização, os fluxos de pagamento, as tarifas e o poder de compra. Valores nominais iguais em datas diferentes não são necessariamente equivalentes."
      ],
      "worked": [
        "R$ 1000 com acréscimo de 8% resulta em R$ 1080.",
        "R$ 500 com desconto de 12% resulta em R$ 440."
      ],
      "warnings": [
        "Não confunda taxa percentual com fator multiplicativo."
      ],
      "check": [
        "Aumente R$ 250 em 6%: R$ 265."
      ]
    },
    "Capital, taxa e tempo": {
      "theory": [
        "Capital C representa o principal aplicado ou emprestado. A taxa i expressa a remuneração por unidade de capital em determinado período, e n representa a quantidade de períodos.",
        "Para aplicar uma fórmula financeira, taxa e prazo precisam estar na mesma unidade temporal. A conversão de taxas depende do regime de capitalização adotado.",
        "O montante M representa o valor acumulado ao final do prazo, enquanto J=M−C representa os juros. Identificar essas variáveis evita substituir valores em posições incorretas."
      ],
      "worked": [
        "Uma taxa de 2% ao mês corresponde a i=0,02 para cálculos mensais.",
        "Capital de R$ 800 e montante de R$ 920 implicam juros de R$ 120."
      ],
      "warnings": [
        "Não use 2 no lugar de 0,02 para representar 2%."
      ],
      "check": [
        "C=R$ 1500 e M=R$ 1680: J=R$ 180."
      ]
    },
    "Juros simples": {
      "theory": [
        "No regime simples, os juros de cada período incidem exclusivamente sobre o capital inicial. Por isso, os acréscimos absolutos são constantes.",
        "A expressão J=Cin calcula os juros acumulados quando a taxa e o prazo estão em unidades compatíveis. O montante é C+J.",
        "A evolução do montante é linear em relação ao prazo. Para descobrir uma variável desconhecida, reorganize a fórmula, verificando se o denominador é não nulo."
      ],
      "worked": [
        "R$ 2000 a 2% ao mês por cinco meses: J=2000×0,02×5=R$ 200.",
        "J=R$ 90 sobre R$ 1000 em três meses implica i=90/3000=3% ao mês."
      ],
      "warnings": [
        "Não capitalize os juros de períodos anteriores no regime simples."
      ],
      "check": [
        "R$ 1200 a 1,5% ao mês por quatro meses gera R$ 72 de juros."
      ]
    },
    "Montante nos juros simples": {
      "theory": [
        "O montante simples é M=C(1+in). O fator 1+in representa o capital inicial acrescido da proporção total de juros.",
        "Conhecendo montante, taxa e prazo, o capital inicial pode ser recuperado por C=M/(1+in), desde que o fator seja não nulo.",
        "O montante não é sinônimo de juros: inclui o principal. Em problemas de dívida ou investimento, identifique se a pergunta solicita o valor acumulado ou somente o acréscimo."
      ],
      "worked": [
        "R$ 1500 a 2% por seis períodos: M=1500×1,12=R$ 1680.",
        "M=R$ 1320 a 1% por dez períodos implica C=1320/1,10=R$ 1200."
      ],
      "warnings": [
        "Não apresente apenas Cin quando o problema solicita montante."
      ],
      "check": [
        "R$ 800 a 3% por cinco períodos: M=R$ 920."
      ]
    },
    "Juros compostos": {
      "theory": [
        "Nos juros compostos, cada período remunera o saldo acumulado, incluindo juros anteriores. A evolução é multiplicativa e o montante é M=C(1+i)ⁿ.",
        "O fator 1+i é aplicado repetidamente. Para taxa positiva constante, os acréscimos absolutos aumentam ao longo do tempo, embora a taxa relativa permaneça igual.",
        "O capital inicial é M/(1+i)ⁿ. Para descobrir o prazo em um modelo com taxa positiva, pode-se utilizar n=log(M/C)/log(1+i)."
      ],
      "worked": [
        "R$ 1000 a 10% por dois períodos: M=1000×1,1²=R$ 1210.",
        "R$ 2000 a 5% por três períodos: M=R$ 2315,25."
      ],
      "warnings": [
        "Não substitua a potência por multiplicação entre taxa e prazo."
      ],
      "check": [
        "R$ 500 a 20% por dois períodos resulta em R$ 720."
      ]
    },
    "Comparação entre juros simples e compostos": {
      "theory": [
        "Juros simples produzem montante C(1+in), enquanto juros compostos produzem C(1+i)ⁿ. Ambos coincidem após um período quando capital e taxa são iguais.",
        "Para capital positivo, taxa positiva e número inteiro de períodos maior que um, o montante composto supera o simples porque incorpora juros sobre juros.",
        "A comparação deve usar o mesmo capital, prazo e unidade de taxa. Em operações reais, custos adicionais e pagamentos intermediários também influenciam o resultado."
      ],
      "worked": [
        "R$ 1000 a 10% por três períodos: simples R$ 1300; composto R$ 1331.",
        "R$ 2000 a 5% por dois períodos: simples R$ 2200; composto R$ 2205."
      ],
      "warnings": [
        "Não compare taxas de períodos diferentes sem convertê-las."
      ],
      "check": [
        "R$ 1000 a 20% por dois períodos: diferença entre montantes composto e simples de R$ 40."
      ]
    },
    "Taxas equivalentes": {
      "theory": [
        "Taxas compostas são equivalentes quando produzem o mesmo fator de acumulação no mesmo intervalo. Uma taxa mensal i corresponde à taxa anual efetiva (1+i)¹²−1.",
        "A conversão inversa de uma taxa anual efetiva j para mensal é (1+j)^(1/12)−1. A divisão direta por doze não fornece equivalência composta em geral.",
        "No regime simples, taxas proporcionais são equivalentes para o mesmo prazo. Diferencie taxa nominal, efetiva e periodicidade de capitalização antes de comparar contratos."
      ],
      "worked": [
        "1% ao mês equivale a aproximadamente 12,68% ao ano em juros compostos.",
        "21% ao ano equivale a 10% ao semestre, pois 1,1²=1,21."
      ],
      "warnings": [
        "Não trate 12% ao ano efetivos como exatamente 1% ao mês composto."
      ],
      "check": [
        "10% ao semestre equivale a 21% ao ano composto."
      ]
    },
    "Desconto percentual": {
      "theory": [
        "Um desconto de taxa d sobre preço P produz preço final P(1−d). O valor economizado é Pd.",
        "Descontos sucessivos incidem sobre preços já reduzidos, portanto seus fatores são multiplicados. Dois descontos de 10% produzem fator 0,9²=0,81.",
        "Para recuperar o preço original a partir do preço descontado, divida pelo fator 1−d, quando positivo. Acrescentar a mesma porcentagem não desfaz o desconto."
      ],
      "worked": [
        "R$ 400 com 15% de desconto custa R$ 340.",
        "R$ 200 com descontos de 20% e 10% custa 200×0,8×0,9=R$ 144."
      ],
      "warnings": [
        "Não some descontos sucessivos como se incidissem sobre a mesma base."
      ],
      "check": [
        "Preço final R$ 240 após desconto de 20%: original R$ 300."
      ]
    },
    "Aumento percentual": {
      "theory": [
        "Um aumento de taxa i transforma um valor V em V(1+i). A diferença absoluta é Vi.",
        "Para calcular a taxa de aumento entre valores inicial e final, use (final−inicial)/inicial, com valor inicial positivo.",
        "Aumentos e reduções percentuais de mesma magnitude não se anulam, pois a base de cálculo muda após a primeira operação."
      ],
      "worked": [
        "R$ 80 com aumento de 25% resulta em R$ 100.",
        "De R$ 150 para R$ 180, o aumento é 30/150=20%."
      ],
      "warnings": [
        "Calcule a variação relativa sobre o valor inicial."
      ],
      "check": [
        "De R$ 400 para R$ 460: aumento de 15%."
      ]
    },
    "Acréscimos sucessivos": {
      "theory": [
        "Acréscimos sucessivos são calculados multiplicando os fatores correspondentes a cada etapa. Para taxas i₁ e i₂, o fator total é (1+i₁)(1+i₂).",
        "A taxa acumulada é o fator total menos um. O procedimento também permite combinar aumentos e reduções utilizando fatores menores que um para descontos.",
        "Quando todas as taxas são iguais, a multiplicação repetida pode ser expressa como potência. Essa estrutura é a mesma utilizada na capitalização composta."
      ],
      "worked": [
        "Aumentos de 10% e 20% produzem 1,1×1,2=1,32, ou 32%.",
        "Aumento de 25% seguido de redução de 20% produz 1,25×0,8=1."
      ],
      "warnings": [
        "Não some taxas sucessivas sem considerar os produtos entre elas."
      ],
      "check": [
        "Dois aumentos de 5% produzem aumento acumulado de 10,25%."
      ]
    },
    "Comparação de descontos": {
      "theory": [
        "Compare descontos pelo preço final para a mesma mercadoria e condições de pagamento. Uma porcentagem maior não garante menor preço se os valores iniciais forem diferentes.",
        "Descontos em reais podem ser convertidos em taxas dividindo a economia pelo preço original. Descontos percentuais são convertidos em reais multiplicando a taxa pelo preço.",
        "Quando existem cupons sucessivos, frete ou taxas adicionais, calcule o custo total efetivo. Restrições de uso podem alterar qual proposta é mais vantajosa."
      ],
      "worked": [
        "Produto de R$ 200 com 15% de desconto custa R$ 170; outro de R$ 180 com 5% custa R$ 171.",
        "R$ 300 com desconto fixo de R$ 45 equivale a 15%."
      ],
      "warnings": [
        "Não compare somente os percentuais anunciados."
      ],
      "check": [
        "R$ 250 com 20% ou R$ 220 com 10%: a segunda opção custa menos, R$ 198 contra R$ 200."
      ]
    },
    "Inflação e poder de compra": {
      "theory": [
        "Inflação é a elevação do nível geral de preços medida por um índice referente a determinada cesta e período. Ela reduz o poder de compra de uma quantia nominal constante.",
        "A taxa real de retorno é calculada por (1+taxa nominal)/(1+inflação)−1, utilizando taxas do mesmo intervalo.",
        "A diferença entre taxa nominal e inflação é apenas uma aproximação da taxa real. A inflação acumulada em vários períodos é obtida pela multiplicação dos fatores de preços."
      ],
      "worked": [
        "Retorno nominal de 10% e inflação de 5% produzem retorno real de aproximadamente 4,76%.",
        "Com inflação de 20%, uma cesta de R$ 100 passa a custar R$ 120."
      ],
      "warnings": [
        "Não confunda aumento nominal com ganho real de poder de compra."
      ],
      "check": [
        "Retorno nominal de 5% e inflação de 5%: retorno real zero."
      ]
    },
    "Planejamento financeiro": {
      "theory": [
        "Um orçamento registra receitas, despesas e compromissos por período. O saldo disponível é a diferença entre entradas e saídas, considerando também obrigações futuras.",
        "Metas financeiras devem especificar valor, prazo e aportes possíveis. Projeções com rendimentos precisam explicitar hipóteses, custos e riscos, sem tratar retorno incerto como garantido.",
        "Comparar compras à vista e parceladas exige considerar o custo total, as datas dos pagamentos e a disponibilidade de caixa. Uma reserva para imprevistos reduz a necessidade de crédito emergencial."
      ],
      "worked": [
        "Receita de R$ 3000 e despesas de R$ 2400 deixam saldo mensal de R$ 600.",
        "Para acumular R$ 3600 em doze meses sem rendimento, são necessários aportes de R$ 300 mensais."
      ],
      "warnings": [
        "Não considere limite de crédito como renda disponível."
      ],
      "check": [
        "Receita de R$ 4200, despesas de R$ 3500 e aporte de R$ 400: saldo restante de R$ 300."
      ]
    },
    "Juros simples e montante": {
      "theory": [
        "No regime simples, os juros de cada período incidem exclusivamente sobre o capital inicial. Por isso, os acréscimos absolutos são constantes.",
        "A expressão J=Cin calcula os juros acumulados quando a taxa e o prazo estão em unidades compatíveis. O montante é C+J.",
        "O montante simples é M=C(1+in). O fator 1+in representa o capital inicial acrescido da proporção total de juros."
      ],
      "worked": [
        "R$ 2000 a 2% ao mês por cinco meses: J=2000×0,02×5=R$ 200.",
        "R$ 1500 a 2% por seis períodos: M=1500×1,12=R$ 1680."
      ],
      "warnings": [
        "Diferencie juros acumulados e montante final."
      ],
      "check": [
        "R$ 1000 a 2% por três meses: juros R$ 60 e montante R$ 1060."
      ]
    }
  }
};
const portugueseEditorial:Record<string,Record<string,DeepChapter>>={
  "Ortografia": {
    "Letras, fonemas e grafia": {
      "theory": [
        "A ortografia estabelece convenções para representar palavras na escrita. Fonemas distinguem significados, mas não correspondem necessariamente a uma única letra: o som /z/ aparece em casa, exame e zelo.",
        "A família lexical ajuda a reconhecer regularidades: belo e beleza compartilham uma base, embora a formação do substantivo acrescente o sufixo -eza. A pronúncia regional não altera por si só a grafia normativa.",
        "Na revisão, identifique a palavra pelo sentido, compare formas da mesma família e consulte um dicionário quando a regra não for suficiente. Esse procedimento é especialmente útil para homófonos."
      ],
      "worked": [
        "Em 'O exame foi marcado', escrevemos exame com X, apesar do som /z/.",
        "Em 'A sessão começou', sessão significa reunião; seção indica divisão e cessão indica transferência."
      ],
      "warnings": [
        "Não deduza a grafia exclusivamente pela pronúncia."
      ],
      "check": [
        "Complete: 'A ___ de direitos foi assinada'. Resposta: cessão, pois indica transferência."
      ]
    },
    "S, SS, C, Ç e Z": {
      "theory": [
        "Entre vogais, um S costuma representar /z/, enquanto SS representa /s/. A posição das letras é decisiva para distinguir palavras como casa e caça.",
        "O C antes de E ou I pode representar /s/; antes de A, O ou U, usa-se Ç para representar esse som em palavras que exigem essa grafia. Cedilha não inicia palavras.",
        "Sufixos também oferecem pistas: -ez e -eza formam substantivos abstratos como timidez e beleza; -oso e -osa aparecem em adjetivos como cuidadoso."
      ],
      "worked": [
        "Passar mantém SS entre vogais para representar /s/.",
        "Açúcar exige Ç antes de U; em açucareiro, a mesma base preserva a cedilha."
      ],
      "warnings": [
        "Não aplique a regra do S intervocálico a todas as palavras com som /z/."
      ],
      "check": [
        "Escolha entre riqueza e riquesa. Resposta: riqueza, formada com -eza."
      ]
    },
    "Uso de G e J": {
      "theory": [
        "G antes de E e I pode representar o mesmo fonema que J. A grafia depende da história e da formação das palavras.",
        "Substantivos terminados em -agem normalmente usam G, como garagem e paisagem. Formas do verbo viajar mantêm J, inclusive no presente do subjuntivo.",
        "Observe a classe gramatical para distinguir palavras de som semelhante: viagem é substantivo; viajem é forma verbal. A posição sintática esclarece a escolha."
      ],
      "worked": [
        "'A viagem terminou': o artigo indica substantivo.",
        "'Espero que eles viajem': a oração exige verbo no subjuntivo."
      ],
      "warnings": [
        "Não troque J por G automaticamente antes de E."
      ],
      "check": [
        "Complete: 'Que vocês ___ com segurança'. Resposta: viajem, forma de viajar."
      ]
    },
    "X e CH": {
      "theory": [
        "X e CH podem representar o mesmo fonema, mas a letra X também apresenta outros valores sonoros, como em exame e táxi.",
        "Há tendências ortográficas, como X após ditongo em caixa e peixe, mas existem exceções e palavras cuja grafia depende de tradição lexical.",
        "A comparação com palavras da mesma família e a consulta ao dicionário são estratégias mais seguras do que criar regras absolutas."
      ],
      "worked": [
        "Chuva e chuveiro preservam CH.",
        "Peixe e peixaria preservam X."
      ],
      "warnings": [
        "Não generalize tendências como se não houvesse exceções."
      ],
      "check": [
        "Qual grafia é correta: enxada ou enchada? Resposta: enxada."
      ]
    },
    "H, dígrafos e letra muda": {
      "theory": [
        "O H inicial em palavras portuguesas como homem e hoje não representa fonema independente.",
        "Nos dígrafos CH, LH e NH, duas letras representam um fonema consonantal. Isso diferencia dígrafos de encontros consonantais, nos quais os sons permanecem distintos.",
        "A grafia com H pode decorrer da tradição ortográfica; não se deve eliminar uma letra apenas por ela não possuir som isolado."
      ],
      "worked": [
        "Hoje tem quatro letras e, na análise escolar usual, três fonemas.",
        "Chave contém CH como dígrafo; prato contém PR como encontro consonantal."
      ],
      "warnings": [
        "Não conte automaticamente cada letra como um fonema."
      ],
      "check": [
        "Identifique o dígrafo de ninho. Resposta: NH."
      ]
    },
    "R, RR e posição na palavra": {
      "theory": [
        "A representação dos sons de R depende da posição na palavra e das variedades de pronúncia.",
        "Entre vogais, RR representa o chamado R forte, enquanto R simples costuma representar o R fraco. No início da palavra, um único R representa o forte.",
        "Após certas consoantes, como em honra, o R pode ter valor forte sem duplicação. A grafia segue a posição e a estrutura da palavra."
      ],
      "worked": [
        "Caro e carro distinguem significados pela oposição entre R e RR.",
        "Rato inicia com R simples, embora o som seja forte."
      ],
      "warnings": [
        "Não escreva RR no início de palavra."
      ],
      "check": [
        "Complete: 'O veículo é um ___'. Resposta: carro."
      ]
    },
    "Por que, porque, por quê e porquê": {
      "theory": [
        "Por que aparece em interrogativas diretas e indiretas quando equivale a por qual motivo. Também pode combinar preposição e pronome relativo, como em caminhos por que passei.",
        "Porque introduz explicação ou causa. Por quê recebe acento quando o quê é tônico no fim de uma unidade interrogativa, antes de pausa.",
        "Porquê é substantivo e admite determinantes e plural: o porquê, os porquês. A escolha depende da função sintática, não apenas da presença de interrogação."
      ],
      "worked": [
        "'Não sei por que saiu': interrogativa indireta.",
        "'Explique o porquê da ausência': substantivo determinado pelo artigo."
      ],
      "warnings": [
        "Não use porque em toda frase sem ponto de interrogação."
      ],
      "check": [
        "Complete: 'Você faltou ___?' Resposta: por quê."
      ]
    },
    "Mal e mau; mas e mais": {
      "theory": [
        "Mau é adjetivo e costuma opor-se a bom, concordando com o substantivo. Mal pode funcionar como advérbio, substantivo ou conjunção temporal, conforme o contexto.",
        "Mas é conjunção adversativa e introduz contraste; mais pode indicar quantidade, intensidade ou comparação.",
        "A substituição por bom, bem ou porém ajuda a reconhecer a função da palavra sem depender apenas do som."
      ],
      "worked": [
        "'Má decisão' é o feminino de mau; 'decidiu mal' modifica o verbo.",
        "'Estudou mais, mas não terminou': quantidade e contraste aparecem juntos."
      ],
      "warnings": [
        "Não trate mal e mau como variantes ortográficas."
      ],
      "check": [
        "Complete: 'O ___ planejamento fez a equipe trabalhar ___'. Resposta: mau, mal."
      ]
    },
    "Revisão de texto real": {
      "theory": [
        "A revisão ortográfica começa pela compreensão da mensagem e pela identificação de palavras cuja grafia pode gerar dúvida.",
        "Uma segunda leitura deve verificar classes gramaticais, homófonos e famílias lexicais. A correção automática não distingue sempre palavras válidas usadas em contexto inadequado.",
        "Registre a forma original, a correção e sua justificativa. Isso transforma a revisão em aprendizagem e evita alterações desnecessárias de estilo."
      ],
      "worked": [
        "'Espero que eles viagem cedo' torna-se 'Espero que eles viajem cedo', pois a palavra é verbo.",
        "'O aluno passou mau' torna-se 'O aluno passou mal', pois mal se opõe a bem."
      ],
      "warnings": [
        "Não substitua palavras corretas apenas por preferência estilística."
      ],
      "check": [
        "Revise 'Quero mas tempo'. Resposta: Quero mais tempo; mais indica quantidade."
      ]
    },
    "Desafio integrado de ortografia": {
      "theory": [
        "Questões integradas exigem aplicar simultaneamente regras de grafia e interpretação sintática.",
        "Leia a frase inteira antes de julgar palavras isoladas. Identifique verbos, substantivos, relações de causa e oposição e possíveis homófonos.",
        "Justifique cada correção com uma regra ou com a função da palavra. Quando não houver regra produtiva, confirme a grafia em fonte lexical confiável."
      ],
      "worked": [
        "'Não sei por que ele passou mal': interrogativa indireta e advérbio.",
        "'A viagem foi boa, mas cansativa': substantivo com G e conjunção adversativa."
      ],
      "warnings": [
        "Não considere correta uma alternativa apenas porque uma das palavras está bem escrita."
      ],
      "check": [
        "Corrija 'Não sei porque eles viagem tanto'. Resposta: Não sei por que eles viajam tanto."
      ]
    }
  },
  "Acentuação gráfica": {
    "Sílaba tônica": {
      "theory": [
        "A tonicidade é a proeminência de uma sílaba na pronúncia. Em palavras com várias sílabas, a posição dessa proeminência permite classificá-las em oxítonas, paroxítonas e proparoxítonas.",
        "O acento gráfico é uma convenção escrita, não uma representação obrigatória de toda sílaba tônica. Papel e casa têm tonicidade definida, embora não apresentem acento gráfico.",
        "Para classificar uma palavra, pronuncie-a naturalmente, separe suas sílabas e conte a posição tônica a partir do final. Só depois aplique a regra ortográfica."
      ],
      "worked": [
        "Ca-fé: última sílaba tônica, oxítona.",
        "Ca-dei-ra: penúltima sílaba tônica, paroxítona."
      ],
      "warnings": [
        "Não confunda ausência de acento gráfico com ausência de tonicidade."
      ],
      "check": [
        "Classifique médico e jardim. Resposta: proparoxítona e oxítona, respectivamente."
      ]
    },
    "Oxítonas": {
      "theory": [
        "Oxítonas apresentam tonicidade na última sílaba. Acentuam-se as terminadas em a, e, o, seguidas ou não de s, e em em ou ens.",
        "Outras regras também podem justificar acentos em oxítonas, como os ditongos abertos e determinados hiatos. Por isso, a terminação não deve ser examinada isoladamente.",
        "O acento agudo ou circunflexo pode distinguir timbres vocálicos, como em café e avô. A escolha depende da pronúncia lexical consagrada."
      ],
      "worked": [
        "Sofá recebe acento por terminar em a tônico.",
        "Também recebe acento por ser oxítona terminada em em; papel não recebe pela regra geral."
      ],
      "warnings": [
        "Não acentue toda oxítona automaticamente."
      ],
      "check": [
        "Corrija 'jaca, cafe, amor'. Resposta: jaca, café, amor."
      ]
    },
    "Paroxítonas": {
      "theory": [
        "Paroxítonas apresentam a penúltima sílaba tônica e constituem um padrão frequente no português.",
        "Acentuam-se, entre outras, as terminadas em l, n, r, x, ps, i(s), us, um, uns, ã(s), ão(s) e ditongos, observadas as regras específicas.",
        "A classificação depende da pronúncia e da divisão silábica. Compare palavras semelhantes para perceber como a terminação modifica a necessidade do acento."
      ],
      "worked": [
        "Fácil termina em l e recebe acento; casa termina em a e não recebe.",
        "Tórax termina em x; júri termina em i."
      ],
      "warnings": [
        "Não transfira mecanicamente a regra das oxítonas para as paroxítonas."
      ],
      "check": [
        "Justifique o acento de açúcar. Resposta: paroxítona terminada em r."
      ]
    },
    "Proparoxítonas": {
      "theory": [
        "Proparoxítonas têm a antepenúltima sílaba tônica. Todas recebem acento gráfico na norma ortográfica.",
        "O acento pode ser agudo ou circunflexo conforme o timbre da vogal. Música e lâmpada exemplificam essas duas possibilidades.",
        "A posição do acento pode alterar a classe ou o significado de uma palavra. A leitura contextual ajuda a distinguir formas como público e publico."
      ],
      "worked": [
        "Mú-si-ca: tonicidade na antepenúltima sílaba.",
        "Pú-bli-co é substantivo ou adjetivo; pu-bli-co pode ser verbo."
      ],
      "warnings": [
        "Não classifique a palavra apenas pela quantidade de sílabas."
      ],
      "check": [
        "Acentue 'matematica'. Resposta: matemática, proparoxítona."
      ]
    },
    "Monossílabos tônicos": {
      "theory": [
        "Monossílabos tônicos possuem autonomia prosódica, ao contrário de muitos artigos, preposições e pronomes átonos.",
        "Acentuam-se os monossílabos tônicos terminados em a, e, o, com ou sem s, além dos casos de ditongos abertos previstos na norma.",
        "A função sintática ajuda a distinguir formas de grafia semelhante, como de, preposição, e dê, forma verbal."
      ],
      "worked": [
        "Pá, pé e pó recebem acento.",
        "'Espero que ele dê notícias': dê é forma do verbo dar; de em 'casa de pedra' é preposição."
      ],
      "warnings": [
        "Não acentue todos os monossílabos tônicos: sol e mar não recebem acento."
      ],
      "check": [
        "Complete 'Ele tem ___ no chão'. Resposta: pé."
      ]
    },
    "Ditongos abertos": {
      "theory": [
        "Ditongos abertos éi, éu e ói recebem acento em oxítonas e monossílabos tônicos, como herói, chapéu e céu.",
        "O Acordo Ortográfico eliminou o acento dos ditongos abertos ei e oi em paroxítonas, como ideia e jiboia.",
        "A posição da sílaba tônica é decisiva: a mesma sequência de letras pode receber tratamento diferente em palavras distintas."
      ],
      "worked": [
        "Herói é oxítona e conserva o acento; heroico é paroxítona e não o recebe.",
        "Anéis recebe acento; assembleia não."
      ],
      "warnings": [
        "Não elimine o acento de herói por analogia com heroico."
      ],
      "check": [
        "Corrija 'idéia e chapéu'. Resposta: ideia e chapéu."
      ]
    },
    "Hiatos com I e U": {
      "theory": [
        "Hiato ocorre quando vogais adjacentes pertencem a sílabas diferentes. I e U tônicos recebem acento em certas condições quando precedidos de vogal.",
        "A regra geral exige que i ou u forme sílaba sozinho ou acompanhado de s. Há exceções, como antes de nh e em determinadas paroxítonas após ditongo.",
        "A divisão silábica permite distinguir hiato de ditongo e evita aplicar a regra a vogais que não estão em posição tônica."
      ],
      "worked": [
        "Sa-ú-de e pa-ís recebem acento.",
        "Ra-i-nha não recebe acento antes de nh; feiura não recebe pela regra atual após ditongo."
      ],
      "warnings": [
        "Não acentue todo encontro de vogais."
      ],
      "check": [
        "Corrija 'saida'. Resposta: saída, i tônico em hiato."
      ]
    },
    "Acentos diferenciais": {
      "theory": [
        "Acentos diferenciais distinguem determinadas formas que teriam a mesma grafia. Pôde indica passado e pode indica presente; pôr é verbo e por é preposição.",
        "Também se mantém a distinção de número em tem/têm e vem/vêm, incluindo formas derivadas conforme suas regras próprias.",
        "O Acordo Ortográfico suprimiu diversos acentos antigos, como o de pára. O contexto passa a distinguir essas formas."
      ],
      "worked": [
        "Ontem ela pôde viajar; hoje ela pode viajar.",
        "Ele tem livros; eles têm livros."
      ],
      "warnings": [
        "Não restaure acentos diferenciais abolidos."
      ],
      "check": [
        "Complete 'Eles ___ cedo todos os dias'. Resposta: vêm, plural de vem."
      ]
    },
    "Revisão após o Acordo Ortográfico": {
      "theory": [
        "O Acordo Ortográfico modificou regras específicas de acentuação, sem eliminar a necessidade de distinguir tonicidade e estrutura silábica.",
        "Entre as mudanças estão a retirada do acento em ditongos abertos de paroxítonas e em sequências como oo e ee de certas formas verbais.",
        "Na revisão de materiais antigos, compare a grafia com a norma vigente e preserve os acentos que continuam obrigatórios, como em pôde e herói."
      ],
      "worked": [
        "Vôo passou a voo; crêem passou a creem.",
        "Idéia passou a ideia, mas céu permanece céu."
      ],
      "warnings": [
        "Não retire indiscriminadamente todos os acentos de textos antigos."
      ],
      "check": [
        "Atualize 'assembléia, enjôo, herói'. Resposta: assembleia, enjoo, herói."
      ]
    },
    "Desafio integrado de acentuação": {
      "theory": [
        "Uma análise integrada começa pela identificação da sílaba tônica e da divisão silábica.",
        "Em seguida, examine terminações, ditongos, hiatos e possíveis acentos diferenciais. Justifique cada grafia com a regra pertinente.",
        "A comparação entre palavras próximas permite verificar se a regra foi compreendida em vez de apenas memorizada. Revise também a função gramatical quando houver formas homógrafas."
      ],
      "worked": [
        "Médico é proparoxítona; país recebe acento por hiato; herói por ditongo aberto em oxítona.",
        "Fácil é paroxítona terminada em l; café é oxítona terminada em e."
      ],
      "warnings": [
        "Não atribua a mesma justificativa a todas as palavras acentuadas."
      ],
      "check": [
        "Justifique lâmpada, saúde e avó. Resposta: proparoxítona, hiato com u tônico e oxítona terminada em o."
      ]
    }
  },
  "Fonética e fonologia": {
    "Fonema e letra": {
      "theory": [
        "Fonemas são unidades contrastivas do sistema sonoro. A troca de /p/ por /b/ distingue pato de bato, demonstrando que a oposição sonora pode alterar o significado.",
        "Letras são unidades gráficas. A correspondência entre grafia e fonema não é biunívoca: CH representa um fonema, enquanto X pode representar dois em táxi.",
        "Para analisar uma palavra, identifique sua pronúncia e compare os segmentos sonoros com a grafia, considerando as convenções da análise escolar e a variação regional."
      ],
      "worked": [
        "Chave possui cinco letras e quatro fonemas na análise usual.",
        "Táxi possui quatro letras e cinco fonemas, pois X representa /ks/."
      ],
      "warnings": [
        "Não conte letras como se fossem necessariamente sons independentes."
      ],
      "check": [
        "Quantas letras e fonemas há em massa? Resposta: cinco letras e quatro fonemas."
      ]
    },
    "Dígrafos consonantais": {
      "theory": [
        "Dígrafo consonantal é a sequência de duas letras que representa um único fonema consonantal. CH, LH e NH são exemplos frequentes.",
        "RR e SS também funcionam como dígrafos entre vogais. QU e GU são dígrafos quando o U não é pronunciado, como em queijo e guerra.",
        "A análise depende da realização sonora, e não apenas da presença de duas letras consecutivas. Em palavras como água, o U é pronunciado."
      ],
      "worked": [
        "Chuva contém CH; palha contém LH.",
        "Queijo contém QU com U não pronunciado; quase não apresenta esse dígrafo."
      ],
      "warnings": [
        "Não classifique todo QU ou GU como dígrafo."
      ],
      "check": [
        "Identifique os dígrafos em 'guerra'. Resposta: GU e RR."
      ]
    },
    "Encontros consonantais": {
      "theory": [
        "Encontro consonantal é a sequência de dois ou mais fonemas consonantais. Cada consoante conserva seu valor sonoro na análise.",
        "Os encontros podem ocorrer na mesma sílaba, como PR em prato, ou em sílabas diferentes, como RT em carta.",
        "A distinção entre encontro e dígrafo exige observar se há dois sons ou apenas um. A separação silábica também ajuda a compreender a estrutura."
      ],
      "worked": [
        "Pra-to apresenta PR na mesma sílaba.",
        "Car-ta apresenta R e T em sílabas distintas."
      ],
      "warnings": [
        "Não confunda NH com encontro consonantal."
      ],
      "check": [
        "Classifique BR em braço e CH em chão. Resposta: encontro consonantal e dígrafo."
      ]
    },
    "Vogais e semivogais": {
      "theory": [
        "Vogais constituem o núcleo silábico. Semivogais acompanham uma vogal na mesma sílaba, com menor proeminência.",
        "Os sons representados por I e U podem funcionar como vogais ou semivogais, dependendo da estrutura silábica. Outras letras também podem representar sons semivocálicos.",
        "A identificação deve partir da pronúncia e da divisão silábica. Em pai, A é núcleo e I funciona como semivogal; em país, I é núcleo de outra sílaba."
      ],
      "worked": [
        "Em mau, A é vogal e U é semivogal.",
        "Em ba-ú, A e U são núcleos de sílabas diferentes."
      ],
      "warnings": [
        "Não atribua função fixa às letras I e U."
      ],
      "check": [
        "Identifique a semivogal em céu. Resposta: U."
      ]
    },
    "Ditongo crescente e decrescente": {
      "theory": [
        "Ditongo é o encontro de uma vogal e uma semivogal na mesma sílaba. Pode ser oral ou nasal.",
        "No ditongo decrescente, a vogal antecede a semivogal, como em pai. No crescente, a semivogal antecede a vogal, como na análise escolar de água.",
        "Algumas sequências crescentes admitem variação de pronúncia e análise silábica. Em exercícios, observe a convenção adotada e a realização proposta."
      ],
      "worked": [
        "Pai apresenta ditongo decrescente.",
        "Água apresenta ditongo crescente na análise escolar usual."
      ],
      "warnings": [
        "Não confunda sequência de letras vocálicas com ditongo obrigatório."
      ],
      "check": [
        "Classifique o ditongo de céu. Resposta: decrescente."
      ]
    },
    "Hiato": {
      "theory": [
        "Hiato é a sequência de sons vocálicos que pertencem a sílabas diferentes, cada qual com seu núcleo.",
        "A divisão silábica distingue hiato de ditongo: saída possui sa-í-da, enquanto caixa possui cai-xa.",
        "A acentuação de I e U tônicos em hiato depende de regras específicas e exceções. A presença de hiato não implica necessariamente acento gráfico."
      ],
      "worked": [
        "Sa-ú-de apresenta hiato entre A e U.",
        "Po-e-ta apresenta hiato sem acento gráfico."
      ],
      "warnings": [
        "Não acentue todos os hiatos automaticamente."
      ],
      "check": [
        "Separe 'país'. Resposta: pa-ís, com hiato."
      ]
    },
    "Tritongo": {
      "theory": [
        "Tritongo é a sequência de semivogal, vogal e semivogal na mesma sílaba, segundo a classificação escolar.",
        "O núcleo é a vogal central. O tritongo pode ser oral ou nasal, conforme a realização dos sons.",
        "Três letras vocálicas consecutivas não garantem um tritongo: é necessário verificar se os três segmentos integram a mesma sílaba."
      ],
      "worked": [
        "U-ru-guai apresenta tritongo oral em guai.",
        "Em sa-guão, a última sílaba apresenta tritongo nasal na análise escolar."
      ],
      "warnings": [
        "Não classifique quaisquer três vogais escritas como tritongo."
      ],
      "check": [
        "Identifique o encontro em Paraguai. Resposta: tritongo oral em guai."
      ]
    },
    "Divisão silábica": {
      "theory": [
        "A sílaba organiza os sons em torno de um núcleo vocálico. A divisão silábica segue convenções que refletem essa estrutura.",
        "Dígrafos CH, LH e NH permanecem unidos; RR e SS são separados na divisão gráfica. Ditongos permanecem juntos, enquanto hiatos se separam.",
        "Encontros consonantais podem permanecer unidos ou ser separados conforme sua estrutura. A análise deve respeitar a formação silábica da palavra."
      ],
      "worked": [
        "Car-ro separa RR; ni-nho mantém NH.",
        "Sa-í-da separa o hiato; cai-xa mantém o ditongo."
      ],
      "warnings": [
        "Não aplique a mesma regra a todos os dígrafos."
      ],
      "check": [
        "Separe 'passarinho'. Resposta: pas-sa-ri-nho."
      ]
    },
    "Tonicidade e classificação": {
      "theory": [
        "A sílaba tônica é a sílaba de maior destaque prosódico na palavra. Sua posição determina a classificação das palavras polissilábicas.",
        "Oxítonas têm tonicidade final, paroxítonas na penúltima sílaba e proparoxítonas na antepenúltima. A tonicidade existe independentemente de acento escrito.",
        "Mudanças na posição tônica podem distinguir formas lexicais e gramaticais. A análise deve considerar a pronúncia e o contexto."
      ],
      "worked": [
        "Papel é oxítona; mesa é paroxítona.",
        "Médico é proparoxítona; medico, forma verbal, é paroxítona."
      ],
      "warnings": [
        "Não confunda acento gráfico com tonicidade."
      ],
      "check": [
        "Classifique abacaxi, janela e lâmpada. Resposta: oxítona, paroxítona e proparoxítona."
      ]
    },
    "Desafio integrado de fonologia": {
      "theory": [
        "A análise fonológica integra a identificação de fonemas, letras, encontros vocálicos e consonantais, estrutura silábica e tonicidade.",
        "Comece pela pronúncia, identifique os núcleos silábicos e examine as correspondências entre letras e sons. Depois classifique os encontros e a posição tônica.",
        "Justifique cada conclusão separadamente, pois uma palavra pode apresentar simultaneamente dígrafo, encontro vocálico e determinada classificação tônica."
      ],
      "worked": [
        "Queijo: QU é dígrafo, EI é ditongo e a palavra é paroxítona.",
        "Chapéu: CH é dígrafo, ÉU é ditongo e a palavra é oxítona."
      ],
      "warnings": [
        "Não use apenas a contagem de letras para classificar a estrutura sonora."
      ],
      "check": [
        "Analise 'rainha'. Resposta: ra-i-nha, hiato A-I, dígrafo NH e palavra paroxítona."
      ]
    }
  },
  "Formação de palavras": {
    "Radical, prefixo e sufixo": {
      "theory": [
        "O radical concentra a base lexical compartilhada por palavras de uma família, como pedra, pedreiro e pedregulho. A identificação exige observar relações de forma e significado.",
        "Prefixos antecedem a base e modificam seu sentido; sufixos aparecem depois dela e podem modificar o sentido ou a classe gramatical. Nem toda sequência inicial ou final constitui um afixo.",
        "A análise morfológica distingue afixos derivacionais de marcas flexionais. Em infelizmente, in- expressa negação e -mente forma advérbio; em meninas, -s marca plural."
      ],
      "worked": [
        "Em desleal, des- acrescenta negação à base leal.",
        "Em livraria, a base livr- recebe o sufixo -aria."
      ],
      "warnings": [
        "Não confunda desinência de plural com sufixo derivacional."
      ],
      "check": [
        "Identifique os afixos de infelizmente. Resposta: in- e -mente."
      ]
    },
    "Derivação prefixal": {
      "theory": [
        "A derivação prefixal forma palavras pela adição de um prefixo a uma base existente. O prefixo pode indicar negação, repetição, anterioridade ou outras relações.",
        "Em geral, a prefixação preserva a classe gramatical da base, embora modifique seu significado. Refazer continua sendo verbo; desleal continua sendo adjetivo.",
        "O significado do prefixo depende do contexto e da palavra formada. A análise deve verificar se a base é reconhecível e se existe relação semântica entre as formas."
      ],
      "worked": [
        "Re + fazer produz refazer, fazer novamente.",
        "In + capaz produz incapaz, ausência de capacidade."
      ],
      "warnings": [
        "Não identifique prefixos apenas pela coincidência de letras iniciais."
      ],
      "check": [
        "Classifique desorganizar. Resposta: derivação prefixal de organizar com des-."
      ]
    },
    "Derivação sufixal": {
      "theory": [
        "A derivação sufixal acrescenta um sufixo à base lexical, criando uma nova palavra. O processo pode alterar a classe gramatical ou acrescentar significado.",
        "Sufixos como -mente formam advérbios a partir de adjetivos; -dade pode formar substantivos abstratos; -eiro pode indicar profissão ou relação com uma atividade.",
        "A produtividade dos sufixos não significa que toda combinação seja aceita. A forma resultante deve respeitar padrões morfológicos e usos estabelecidos."
      ],
      "worked": [
        "Feliz + -mente produz felizmente, advérbio.",
        "Leal + -dade produz lealdade, substantivo abstrato."
      ],
      "warnings": [
        "Não confunda formação de palavra com flexão de gênero ou número."
      ],
      "check": [
        "Classifique jardinagem. Resposta: derivação sufixal de jardim."
      ]
    },
    "Derivação parassintética": {
      "theory": [
        "Na derivação parassintética, prefixo e sufixo participam conjuntamente da formação da palavra, como em anoitecer, a partir de noite.",
        "O teste escolar consiste em retirar um afixo de cada vez e verificar se as formas intermediárias existem com o sentido pertinente. A ausência dessas etapas independentes indica parassíntese.",
        "A simples presença de dois afixos não basta: infelizmente permite reconhecer infeliz e felizmente, por isso não constitui o mesmo processo."
      ],
      "worked": [
        "A + noite + ecer forma anoitecer.",
        "En + tarde + ecer forma entardecer."
      ],
      "warnings": [
        "Não classifique toda palavra com prefixo e sufixo como parassintética."
      ],
      "check": [
        "Compare anoitecer e infelizmente. Resposta: parassíntese no primeiro; prefixação e sufixação independentes no segundo."
      ]
    },
    "Derivação regressiva": {
      "theory": [
        "A derivação regressiva forma uma palavra por redução da base, frequentemente um substantivo que designa ação ou resultado de um verbo.",
        "Na análise escolar, substantivos como pesca e ataque relacionam-se a pescar e atacar. A redução formal acompanha a mudança de categoria gramatical.",
        "A direção da formação não deve ser determinada apenas pelo tamanho da palavra. É necessário considerar a relação semântica e, quando necessário, a história lexical."
      ],
      "worked": [
        "Pescar origina pesca, nome da atividade.",
        "Atacar origina ataque, nome da ação."
      ],
      "warnings": [
        "Não suponha que todo substantivo curto derive de um verbo semelhante."
      ],
      "check": [
        "Classifique a formação de combate a partir de combater. Resposta: derivação regressiva."
      ]
    },
    "Derivação imprópria": {
      "theory": [
        "A derivação imprópria, também chamada conversão, ocorre quando uma palavra passa a desempenhar função de outra classe gramatical sem alteração formal.",
        "Artigos e outros determinantes podem substantivar adjetivos, verbos ou advérbios. A mudança é reconhecida pela função sintática no enunciado.",
        "O contexto é indispensável: uma forma pode pertencer a classes diferentes conforme seu emprego, sem que seja necessário acrescentar afixos."
      ],
      "worked": [
        "Em 'O jantar está pronto', jantar funciona como substantivo.",
        "Em 'O belo merece atenção', belo está substantivado."
      ],
      "warnings": [
        "Não classifique a palavra isoladamente sem observar sua função."
      ],
      "check": [
        "Analise 'O não foi definitivo'. Resposta: não foi substantivado por conversão."
      ]
    },
    "Composição por justaposição": {
      "theory": [
        "A composição reúne duas ou mais bases lexicais para formar uma unidade com significado próprio.",
        "Na justaposição, as bases conservam sua integridade sonora essencial. O emprego de hífen depende das regras ortográficas e não define sozinho o processo.",
        "O significado do composto pode ser previsível ou convencional. Guarda-chuva designa um objeto específico, não qualquer combinação livre de guardar e chuva."
      ],
      "worked": [
        "Passatempo reúne passa e tempo sem perda de segmentos.",
        "Beija-flor reúne beija e flor e designa uma ave."
      ],
      "warnings": [
        "Não confunda ausência de hífen com aglutinação."
      ],
      "check": [
        "Classifique couve-flor. Resposta: composição por justaposição."
      ]
    },
    "Composição por aglutinação": {
      "theory": [
        "A aglutinação reúne bases lexicais com alteração ou perda de segmentos na forma resultante.",
        "O composto passa a constituir uma unidade lexical cuja estrutura original pode ficar menos transparente. Planalto, por exemplo, resulta da união de plano e alto.",
        "A identificação deve comparar as bases com a palavra formada, observando alterações fonológicas e não apenas a ausência de espaço ou hífen."
      ],
      "worked": [
        "Plano + alto resulta em planalto.",
        "Água + ardente resulta em aguardente, com fusão das bases."
      ],
      "warnings": [
        "Não classifique todo composto escrito sem hífen como aglutinação."
      ],
      "check": [
        "Classifique passatempo e planalto. Resposta: justaposição e aglutinação, respectivamente."
      ]
    },
    "Siglas, acrônimos e abreviações": {
      "theory": [
        "Siglas representam expressões por letras ou segmentos iniciais, como CPF. Acrônimos são formas que podem ser pronunciadas como palavras, como Unesco.",
        "Abreviações reduzem a representação escrita de uma palavra, como pág. para página. Reduções vocabulares, como foto de fotografia, podem funcionar como palavras autônomas.",
        "A escolha entre forma completa e reduzida depende do gênero textual e do público. Em textos formais, apresentar a expressão completa na primeira ocorrência facilita a compreensão."
      ],
      "worked": [
        "CPF representa Cadastro de Pessoas Físicas.",
        "Foto é redução vocabular de fotografia; pág. é abreviatura gráfica."
      ],
      "warnings": [
        "Não trate toda redução como sigla."
      ],
      "check": [
        "Classifique ONU e pág. Resposta: sigla pronunciável como palavra e abreviatura gráfica."
      ]
    },
    "Revisão de processos de formação": {
      "theory": [
        "A análise da formação de palavras distingue derivação, composição e outros mecanismos de ampliação lexical. Comece identificando as bases e os possíveis afixos.",
        "Na derivação, observe a relação entre uma base e a palavra derivada. Na composição, identifique duas ou mais bases e verifique se sofreram alteração formal.",
        "A classificação deve ser acompanhada de justificativa. Compare a estrutura e o significado das formas intermediárias para evitar confundir parassíntese, prefixação e sufixação."
      ],
      "worked": [
        "Desleal exemplifica prefixação; lealdade exemplifica sufixação.",
        "Guarda-chuva exemplifica justaposição; planalto exemplifica aglutinação."
      ],
      "warnings": [
        "Não determine o processo apenas pela extensão ou pela grafia da palavra."
      ],
      "check": [
        "Classifique refazer, felizmente e entardecer. Resposta: prefixal, sufixal e parassintética."
      ]
    }
  },
  "Substantivos e artigos": {
    "O substantivo na oração": {
      "theory": [
        "Substantivos nomeiam entidades, processos, estados e conceitos. Na oração, podem constituir o núcleo de grupos nominais acompanhados de determinantes e modificadores.",
        "A classe substantivo não determina uma única função sintática. Um substantivo pode integrar o sujeito, o objeto, o predicativo ou outros constituintes, conforme a relação estabelecida com os demais termos.",
        "Para identificar o núcleo nominal, observe a concordância e retire os modificadores sem perder a referência central do grupo. A análise deve distinguir classe morfológica de função sintática."
      ],
      "worked": [
        "Em 'Os alunos atentos chegaram', alunos é núcleo do sujeito.",
        "Em 'Compramos livros novos', livros é núcleo do objeto direto."
      ],
      "warnings": [
        "Não classifique todo substantivo como sujeito."
      ],
      "check": [
        "Identifique a função de flores em 'Recebi flores'. Resposta: núcleo do objeto direto."
      ]
    },
    "Comuns e próprios": {
      "theory": [
        "Substantivos comuns designam integrantes de uma classe, enquanto próprios individualizam referentes por meio de nomes particulares.",
        "Na escrita, nomes próprios geralmente começam com maiúscula. A inicial maiúscula por início de frase, contudo, não transforma um substantivo comum em próprio.",
        "A classificação depende do contexto referencial. Uma mesma forma pode funcionar como nome próprio ou comum conforme seu emprego, como Rosa e rosa."
      ],
      "worked": [
        "Brasil individualiza um país; país designa uma classe de entidades.",
        "Em 'Rosa comprou uma rosa', a primeira ocorrência é nome próprio e a segunda é comum."
      ],
      "warnings": [
        "Não use apenas a maiúscula como critério de classificação."
      ],
      "check": [
        "Classifique cidade e Campinas. Resposta: comum e próprio."
      ]
    },
    "Concretos e abstratos": {
      "theory": [
        "Substantivos concretos designam seres ou entidades concebidos como independentes, inclusive personagens imaginários. Não precisam corresponder a objetos fisicamente existentes.",
        "Substantivos abstratos designam qualidades, ações, estados ou sentimentos considerados em relação aos seres que os manifestam.",
        "O contexto pode modificar a interpretação de uma palavra. A classificação escolar deve considerar o significado assumido no enunciado, não apenas a possibilidade de tocar o referente."
      ],
      "worked": [
        "Fada é concreto, embora seja um ser imaginário.",
        "Coragem é abstrato, pois nomeia uma qualidade."
      ],
      "warnings": [
        "Não confunda concreto com real ou material."
      ],
      "check": [
        "Classifique tristeza e dragão. Resposta: abstrato e concreto."
      ]
    },
    "Simples, compostos, primitivos e derivados": {
      "theory": [
        "Substantivos simples apresentam uma base lexical; compostos resultam da combinação de duas ou mais bases. A presença de hífen não é critério suficiente.",
        "Primitivos são considerados bases de formação de outras palavras na análise sincrônica; derivados resultam de processos como prefixação e sufixação.",
        "Essas classificações representam dimensões diferentes. Uma palavra pode ser simples e derivada simultaneamente, como pedreiro, que deriva de pedra e possui uma base lexical."
      ],
      "worked": [
        "Guarda-chuva é composto; chuva é simples.",
        "Pedra é primitivo em relação a pedreiro, que é derivado."
      ],
      "warnings": [
        "Não confunda número de bases com número de afixos."
      ],
      "check": [
        "Classifique livraria quanto à composição e derivação. Resposta: simples e derivado."
      ]
    },
    "Coletivos": {
      "theory": [
        "Substantivos coletivos designam conjuntos de seres ou elementos considerados como unidade. A forma singular pode representar uma pluralidade de integrantes.",
        "O coletivo pode ser específico, como cardume para peixes, ou mais abrangente, como grupo. A seleção depende da natureza dos referentes e do contexto.",
        "A concordância verbal com um coletivo singular isolado normalmente segue o singular. A presença de complementos plurais pode admitir variação em construções específicas."
      ],
      "worked": [
        "O cardume atravessou o rio: cardume designa um conjunto de peixes.",
        "A biblioteca possui um acervo: acervo designa uma coleção de bens ou obras."
      ],
      "warnings": [
        "Não confunda coletivo singular com substantivo flexionado no plural."
      ],
      "check": [
        "Qual coletivo designa um conjunto de abelhas? Resposta: enxame."
      ]
    },
    "Gênero dos substantivos": {
      "theory": [
        "O gênero gramatical organiza substantivos em masculino e feminino e orienta a concordância de artigos e adjetivos. Não corresponde necessariamente ao sexo biológico.",
        "Substantivos biformes apresentam formas distintas, como menino e menina. Comuns de dois gêneros mantêm a forma e variam o determinante, como o estudante e a estudante.",
        "Sobrecomuns possuem gênero fixo para pessoas de qualquer sexo, como a vítima. Epicenos possuem gênero fixo para animais, podendo receber macho ou fêmea para especificação."
      ],
      "worked": [
        "O artista e a artista exemplificam comum de dois gêneros.",
        "A criança exemplifica sobrecomum; a cobra macho exemplifica epiceno."
      ],
      "warnings": [
        "Não altere o gênero gramatical de sobrecomuns para indicar sexo."
      ],
      "check": [
        "Classifique a palavra testemunha quanto ao gênero. Resposta: sobrecomum."
      ]
    },
    "Número e plural": {
      "theory": [
        "A flexão de número distingue singular e plural. O padrão mais frequente acrescenta -s, mas outras terminações exigem alterações específicas.",
        "Substantivos terminados em r e z geralmente recebem -es; os terminados em al, el, ol e ul costumam trocar l por is. Palavras terminadas em ão apresentam padrões distintos, como ões, ães e ãos.",
        "O plural dos compostos depende da estrutura de seus elementos. A consulta lexical é importante em casos irregulares ou com variantes aceitas."
      ],
      "worked": [
        "Flor torna-se flores; animal torna-se animais.",
        "Pão torna-se pães; cidadão torna-se cidadãos."
      ],
      "warnings": [
        "Não aplique uma única regra a todos os substantivos terminados em ão."
      ],
      "check": [
        "Passe ao plural: papel, rapaz e irmão. Resposta: papéis, rapazes e irmãos."
      ]
    },
    "Grau e efeitos de sentido": {
      "theory": [
        "Aumentativos e diminutivos podem ser formados por sufixos ou por construções analíticas. Eles expressam dimensão, avaliação ou atitude do falante.",
        "O diminutivo pode indicar afeto, ironia, desprezo ou atenuação, conforme o contexto. O aumentativo também pode sugerir intensidade ou admiração.",
        "Nem toda palavra terminada em -inho ou -ão representa grau produtivo. Algumas formas possuem significado lexical próprio, como portão em relação a porta."
      ],
      "worked": [
        "Casinha pode indicar tamanho reduzido ou carinho.",
        "Em 'Que problemão!', o aumentativo intensifica a avaliação negativa."
      ],
      "warnings": [
        "Não interprete diminutivos exclusivamente como indicação de tamanho."
      ],
      "check": [
        "Explique 'Só um minutinho'. Resposta: diminutivo com efeito de atenuação ou cortesia."
      ]
    },
    "Artigos definidos e indefinidos": {
      "theory": [
        "Artigos definidos o, a, os e as apresentam referentes como identificáveis no contexto. Indefinidos um, uma, uns e umas frequentemente introduzem referentes ainda não identificados.",
        "Os artigos concordam em gênero e número com o núcleo nominal e podem substantivar palavras de outras classes. Sua presença também pode alterar a interpretação referencial.",
        "O contraste entre artigo definido e indefinido depende da situação comunicativa. Um referente introduzido por artigo indefinido pode ser retomado por definido em frases seguintes."
      ],
      "worked": [
        "'Vi um cachorro. O cachorro latiu': introdução e retomada do referente.",
        "Em 'O estudar exige disciplina', o artigo substantiva o infinitivo."
      ],
      "warnings": [
        "Não confunda automaticamente o artigo um com o numeral um; observe o contexto."
      ],
      "check": [
        "Explique a troca de 'uma professora' por 'a professora'. Resposta: o referente passa a ser apresentado como identificável."
      ]
    },
    "Revisão contextualizada": {
      "theory": [
        "A análise nominal integra identificação do substantivo, classificação lexical, flexões e relações com determinantes. Cada dimensão deve ser examinada separadamente.",
        "Em um texto, observe como artigos introduzem e retomam referentes e como substantivos próprios, comuns, concretos e abstratos organizam a informação.",
        "A revisão deve verificar concordância e efeitos de sentido, justificando escolhas pela função no contexto. Classificações não substituem a interpretação do enunciado."
      ],
      "worked": [
        "'Uma equipe apresentou o projeto': equipe é coletivo singular e projeto é substantivo comum.",
        "'A alegria das crianças contagiou a escola': alegria é abstrato e núcleo do sujeito."
      ],
      "warnings": [
        "Não confunda classe gramatical com função sintática."
      ],
      "check": [
        "Analise 'Os estudantes visitaram uma biblioteca'. Resposta: estudantes é núcleo do sujeito; biblioteca é núcleo do objeto direto; os é artigo definido e uma é indefinido."
      ]
    }
  },
  "Adjetivos e advérbios": {
    "Adjetivos e caracterização": {
      "theory": [
        "O adjetivo atribui propriedades, estados ou classificações a um substantivo. Pode integrar o grupo nominal ou funcionar como predicativo, dependendo da estrutura da oração.",
        "A posição do adjetivo pode modificar o sentido. Um grande homem sugere avaliação positiva, enquanto um homem grande pode indicar dimensão física.",
        "A caracterização pode ser objetiva ou avaliativa. Em textos argumentativos, a escolha de adjetivos revela posicionamentos e contribui para a construção da imagem do referente."
      ],
      "worked": [
        "Em 'A estrada longa terminou', longa modifica estrada.",
        "Em 'A estrada parecia longa', longa funciona como predicativo do sujeito."
      ],
      "warnings": [
        "Não confunda classe gramatical com função sintática."
      ],
      "check": [
        "Identifique o adjetivo em 'As crianças estavam felizes'. Resposta: felizes, predicativo do sujeito."
      ]
    },
    "Adjetivos pátrios e relacionais": {
      "theory": [
        "Adjetivos pátrios indicam origem geográfica ou vínculo com uma localidade, como brasileiro, paulista e português.",
        "Adjetivos relacionais classificam substantivos por sua associação com uma área, instituição ou matéria. Em política ambiental, ambiental estabelece relação com o meio ambiente.",
        "Adjetivos relacionais geralmente não admitem gradação na leitura classificatória. O contexto, entretanto, pode permitir usos figurados ou avaliativos."
      ],
      "worked": [
        "Literatura brasileira indica vínculo com o Brasil.",
        "Exame cardíaco indica relação com o coração, não intensidade de uma qualidade."
      ],
      "warnings": [
        "Não confunda paulista, relativo ao estado, com paulistano, relativo à cidade de São Paulo."
      ],
      "check": [
        "Identifique a relação em 'energia solar'. Resposta: energia associada ao Sol."
      ]
    },
    "Locuções adjetivas": {
      "theory": [
        "Locuções adjetivas são grupos de palavras que exercem função semelhante à de um adjetivo, frequentemente formados por preposição e substantivo.",
        "A equivalência entre locução e adjetivo depende do sentido contextual. Nem toda locução possui um adjetivo correspondente que preserve exatamente a interpretação.",
        "A análise deve verificar qual substantivo é modificado e qual relação é estabelecida. Um grupo preposicionado também pode funcionar como complemento nominal ou adjunto adverbial."
      ],
      "worked": [
        "Amor de mãe pode corresponder a amor materno.",
        "Luz do Sol pode corresponder a luz solar."
      ],
      "warnings": [
        "Não classifique toda expressão iniciada por de como locução adjetiva."
      ],
      "check": [
        "Substitua 'proteção dos dentes' por expressão equivalente. Resposta possível: proteção dentária."
      ]
    },
    "Concordância do adjetivo": {
      "theory": [
        "O adjetivo geralmente concorda em gênero e número com o substantivo a que se refere. Adjetivos uniformes apresentam a mesma forma para masculino e feminino.",
        "Quando um adjetivo posposto modifica dois substantivos de gêneros diferentes, o masculino plural é uma possibilidade normativa; a concordância com o mais próximo também pode ocorrer em determinadas construções atributivas.",
        "A função predicativa exige atenção à totalidade dos referentes. A interpretação deve indicar claramente se o adjetivo caracteriza um ou vários núcleos."
      ],
      "worked": [
        "Meninas estudiosas: feminino plural.",
        "O caderno e a mochila estavam novos: predicativo masculino plural."
      ],
      "warnings": [
        "Não flexione advérbios como se fossem adjetivos."
      ],
      "check": [
        "Corrija 'As tarefas ficaram difícil'. Resposta: As tarefas ficaram difíceis."
      ]
    },
    "Grau comparativo": {
      "theory": [
        "O comparativo estabelece relação entre propriedades de dois referentes ou entre duas propriedades do mesmo referente.",
        "As construções de superioridade, igualdade e inferioridade empregam, respectivamente, mais, tão e menos, associados a conectores comparativos adequados.",
        "Alguns adjetivos apresentam comparativos sintéticos, como melhor e pior. Em certos contextos, formas analíticas são possíveis quando se comparam qualidades diferentes do mesmo referente."
      ],
      "worked": [
        "Ana é mais alta que Pedro: superioridade.",
        "Ana é tão alta quanto Pedro: igualdade."
      ],
      "warnings": [
        "Evite mais melhor na comparação comum de qualidade."
      ],
      "check": [
        "Transforme 'João é alto' em comparação de inferioridade com Ana. Resposta: João é menos alto que Ana."
      ]
    },
    "Grau superlativo": {
      "theory": [
        "O superlativo intensifica uma propriedade ou destaca um referente em relação a um conjunto.",
        "O superlativo absoluto pode ser analítico, com intensificadores como muito, ou sintético, com formas como altíssimo. O relativo compara um elemento com os demais de um grupo.",
        "A formação sintética apresenta variantes e formas lexicalizadas, como paupérrimo e pobríssimo. A escolha depende da norma, do registro e do adjetivo empregado."
      ],
      "worked": [
        "Muito rápido e rapidíssimo são superlativos absolutos.",
        "A mais rápida da turma é superlativo relativo de superioridade."
      ],
      "warnings": [
        "Não confunda superlativo relativo com comparação entre apenas dois referentes."
      ],
      "check": [
        "Classifique 'extremamente difícil'. Resposta: superlativo absoluto analítico."
      ]
    },
    "Advérbios de tempo e lugar": {
      "theory": [
        "Advérbios de tempo situam acontecimentos temporalmente; advérbios de lugar estabelecem referências espaciais.",
        "Essas palavras podem modificar verbos ou incidir sobre a oração inteira. Seu sentido pode depender da situação de fala, como hoje, aqui e amanhã.",
        "A mobilidade sintática permite deslocar muitos adjuntos adverbiais, embora a posição possa alterar a ênfase e a organização informacional."
      ],
      "worked": [
        "Ontem estudamos: ontem situa a ação no tempo.",
        "Os livros estão ali: ali indica lugar."
      ],
      "warnings": [
        "Não confunda advérbio com substantivo apenas porque ambos podem expressar tempo."
      ],
      "check": [
        "Identifique os advérbios em 'Amanhã estaremos aqui'. Resposta: amanhã, tempo; aqui, lugar."
      ]
    },
    "Advérbios de modo e intensidade": {
      "theory": [
        "Advérbios de modo caracterizam a maneira como uma ação ocorre. Advérbios de intensidade graduam propriedades, ações ou outros advérbios.",
        "Muitos advérbios de modo terminam em -mente, mas essa terminação não é obrigatória. Bem e mal também podem indicar modo.",
        "A classe depende da função contextual. Muito pode ser advérbio invariável em muito cansadas ou quantificador variável em muitas tarefas."
      ],
      "worked": [
        "Ela respondeu calmamente: modo.",
        "As questões eram muito difíceis: intensidade."
      ],
      "warnings": [
        "Não flexione muito quando modifica um adjetivo."
      ],
      "check": [
        "Corrija 'Elas estavam meias cansadas'. Resposta: Elas estavam meio cansadas; meio é advérbio."
      ]
    },
    "Locuções adverbiais": {
      "theory": [
        "Locuções adverbiais são grupos de palavras que desempenham função adverbial, expressando circunstâncias como tempo, lugar, modo ou causa.",
        "Frequentemente apresentam preposição seguida de um grupo nominal. A classificação depende da relação semântica com o verbo ou a oração.",
        "A posição e a extensão da locução podem influenciar a pontuação. Adjuntos adverbiais deslocados admitem ou exigem vírgula conforme a construção e a clareza."
      ],
      "worked": [
        "De manhã, estudamos: locução temporal.",
        "Ele respondeu com cuidado: locução de modo."
      ],
      "warnings": [
        "Não classifique uma locução apenas pela preposição inicial."
      ],
      "check": [
        "Classifique 'às pressas' em 'Saiu às pressas'. Resposta: locução adverbial de modo."
      ]
    },
    "Revisão: adjetivo ou advérbio?": {
      "theory": [
        "A distinção entre adjetivo e advérbio depende principalmente do termo modificado. Adjetivos caracterizam substantivos; advérbios podem modificar verbos, adjetivos, outros advérbios ou orações.",
        "A concordância fornece uma pista importante: adjetivos geralmente variam em gênero e número, enquanto advérbios são invariáveis.",
        "Algumas formas apresentam usos distintos sem mudança gráfica. Compare alto em muros altos e falar alto, observando a função sintática e o significado."
      ],
      "worked": [
        "As atletas correram rápido: rápido funciona adverbialmente.",
        "As atletas rápidas venceram: rápidas é adjetivo."
      ],
      "warnings": [
        "Não classifique palavras isoladas sem examinar o contexto."
      ],
      "check": [
        "Compare 'Elas falam baixo' e 'As mesas são baixas'. Resposta: baixo tem função adverbial; baixas é adjetivo."
      ]
    }
  },
  "Pronomes": {
    "Pessoas do discurso": {
      "theory": [
        "As pessoas do discurso organizam a comunicação em torno de quem fala, de quem recebe a mensagem e de quem ou do que se fala. A primeira pessoa corresponde ao enunciador, a segunda ao interlocutor e a terceira aos demais referentes.",
        "Os pronomes pessoais expressam essas relações e podem indicar singular ou plural. No português brasileiro, você designa o interlocutor, mas exige concordância verbal de terceira pessoa.",
        "A interpretação depende da situação comunicativa: o referente de eu muda quando muda o falante. Em diálogos, essa alternância permite acompanhar as diferentes perspectivas."
      ],
      "worked": [
        "Em 'Eu estudo', eu indica primeira pessoa do singular.",
        "Em 'Vocês estudam', vocês indica os interlocutores, com verbo na terceira pessoa do plural."
      ],
      "warnings": [
        "Não confunda pessoa do discurso com pessoa da concordância verbal."
      ],
      "check": [
        "Identifique a pessoa verbal em 'Você chegou'. Resposta: terceira pessoa do singular."
      ]
    },
    "Pronomes retos e oblíquos": {
      "theory": [
        "Os pronomes pessoais retos exercem tipicamente a função de sujeito. Os oblíquos desempenham funções complementares e podem ser átonos ou tônicos.",
        "Os átonos o, a, os e as geralmente representam objetos diretos; lhe e lhes representam tipicamente objetos indiretos. Me, te, nos e vos podem desempenhar ambas as funções.",
        "Os oblíquos tônicos aparecem frequentemente após preposição. A escolha entre eu e mim depende da função: em para eu estudar, eu é sujeito do infinitivo."
      ],
      "worked": [
        "'Ela me viu': me é objeto direto.",
        "'Entreguei-lhe o livro': lhe é objeto indireto."
      ],
      "warnings": [
        "Evite usar mim como sujeito de infinitivo na escrita formal."
      ],
      "check": [
        "Complete 'Trouxe o livro para ___ ler'. Resposta: eu."
      ]
    },
    "Pronomes de tratamento": {
      "theory": [
        "Pronomes e expressões de tratamento estabelecem relações de formalidade, respeito ou proximidade com o interlocutor. Seu emprego depende do gênero textual e da situação institucional.",
        "Embora se refiram ao interlocutor, formas como Vossa Excelência e você exigem concordância verbal de terceira pessoa. Os possessivos associados seguem essa construção.",
        "Na tradição formal, Vossa é empregado ao dirigir-se à autoridade e Sua ao mencioná-la. A escolha concreta deve respeitar as convenções do documento e da instituição."
      ],
      "worked": [
        "'Vossa Excelência recebeu o documento?' dirige-se à autoridade.",
        "'Sua Excelência recebeu o documento' menciona a autoridade."
      ],
      "warnings": [
        "Não empregue verbo na segunda pessoa com Vossa Excelência."
      ],
      "check": [
        "Corrija 'Vossa Excelência decidistes'. Resposta: Vossa Excelência decidiu."
      ]
    },
    "Pronomes possessivos": {
      "theory": [
        "Possessivos estabelecem relações entre um referente e uma pessoa do discurso. Essas relações podem expressar posse, parentesco, autoria ou outros vínculos.",
        "Meu, teu, seu, nosso e vosso apresentam flexões que concordam com o elemento possuído, não necessariamente com o gênero ou número do possuidor.",
        "Seu e sua podem gerar ambiguidade quando há vários referentes de terceira pessoa. Construções com dele ou dela ajudam a explicitar a relação."
      ],
      "worked": [
        "'Minhas anotações': minhas concorda com anotações.",
        "'Ana encontrou Pedro e leu seu relatório': o possuidor pode ser ambíguo."
      ],
      "warnings": [
        "Não interprete todo possessivo como propriedade material."
      ],
      "check": [
        "Reescreva a frase anterior indicando que o relatório pertence a Pedro. Resposta: Ana encontrou Pedro e leu o relatório dele."
      ]
    },
    "Pronomes demonstrativos": {
      "theory": [
        "Demonstrativos situam referentes no espaço, no tempo ou na organização do texto. Este, esse e aquele apresentam flexões de gênero e número; isto, isso e aquilo são invariáveis.",
        "Na distinção tradicional, este indica proximidade do falante, esse do interlocutor e aquele distância de ambos. No uso brasileiro, este e esse frequentemente se sobrepõem.",
        "Na organização textual, demonstrativos podem antecipar ou retomar informações. A interpretação exige observar a referência efetiva, não apenas memorizar regras espaciais."
      ],
      "worked": [
        "'Isto é importante: revisar diariamente' antecipa informação.",
        "'Estudamos diariamente. Isso ajudou' retoma informação."
      ],
      "warnings": [
        "Não suponha que todo demonstrativo indique distância física."
      ],
      "check": [
        "Identifique a referência de isso no segundo exemplo. Resposta: o hábito de estudar diariamente."
      ]
    },
    "Pronomes indefinidos": {
      "theory": [
        "Pronomes indefinidos referem-se a pessoas, coisas ou quantidades sem identificação precisa. Exemplos incluem alguém, ninguém, tudo, algum e vários.",
        "Algumas formas são invariáveis, enquanto outras concordam com o substantivo. A posição pode alterar o significado, como em algum problema e problema algum.",
        "A interpretação também depende da polaridade da oração. Em português, construções como não vi ninguém são regulares e expressam uma única negação semântica."
      ],
      "worked": [
        "'Alguém telefonou': referente não identificado.",
        "'Não encontrei problema algum': ausência de problemas."
      ],
      "warnings": [
        "Não trate a dupla marcação negativa portuguesa como erro lógico."
      ],
      "check": [
        "Identifique o indefinido em 'Poucos alunos faltaram'. Resposta: poucos."
      ]
    },
    "Pronomes interrogativos": {
      "theory": [
        "Pronomes interrogativos introduzem perguntas diretas ou indiretas sobre identidade, escolha ou quantidade. Quem, que, qual e quanto são formas frequentes.",
        "A pergunta indireta integra outra oração e não exige ponto de interrogação quando o período é declarativo. A função interrogativa permanece presente.",
        "Qual e quanto podem apresentar flexões conforme a construção. A escolha depende do tipo de informação solicitada e da função sintática."
      ],
      "worked": [
        "'Quem chegou?' solicita identificação de pessoa.",
        "'Não sei quantos chegaram' contém interrogativa indireta."
      ],
      "warnings": [
        "Não confunda ausência de ponto de interrogação com ausência de interrogativa."
      ],
      "check": [
        "Identifique o interrogativo em 'Perguntei qual era o horário'. Resposta: qual."
      ]
    },
    "Pronomes relativos": {
      "theory": [
        "Pronomes relativos retomam antecedentes e introduzem orações subordinadas adjetivas. Que, quem, o qual, cujo e onde são formas recorrentes.",
        "A escolha depende da função sintática e da relação com o antecedente. A preposição exigida pelo verbo ou nome deve ser preservada antes do relativo.",
        "Cujo estabelece relação possessiva e concorda com o termo seguinte, sem artigo entre ambos. Onde indica lugar na norma formal."
      ],
      "worked": [
        "'O livro de que preciso': precisar exige de.",
        "'A autora cujo livro li': cujo relaciona autora e livro."
      ],
      "warnings": [
        "Evite cujo o livro e onde para antecedentes sem sentido locativo em textos formais."
      ],
      "check": [
        "Corrija 'O assunto que gosto'. Resposta: O assunto de que gosto."
      ]
    },
    "Ambiguidade pronominal": {
      "theory": [
        "A ambiguidade pronominal ocorre quando mais de um referente pode ser associado a um pronome. Isso pode dificultar a compreensão de quem realiza uma ação ou possui determinado objeto.",
        "A concordância de gênero e número ajuda a restringir referentes, mas nem sempre resolve a ambiguidade. A proximidade textual também não garante uma interpretação única.",
        "Para revisar, explicite o referente por meio de substantivo, nome próprio ou expressão possessiva inequívoca. Preserve a informação original sem acrescentar fatos não estabelecidos."
      ],
      "worked": [
        "'Ana disse a Maria que ela venceu': ela pode indicar Ana ou Maria.",
        "'Ana informou Maria da vitória de Maria' explicita uma das interpretações."
      ],
      "warnings": [
        "Não escolha arbitrariamente um referente quando o contexto não permite decidir."
      ],
      "check": [
        "Reescreva 'Pedro encontrou João em sua casa' indicando a casa de João. Resposta: Pedro encontrou João na casa de João."
      ]
    },
    "Revisão integrada de pronomes": {
      "theory": [
        "A análise integrada de pronomes considera classe, função sintática, concordância e referência textual. Um pronome pode substituir um grupo nominal ou acompanhar um substantivo.",
        "Identifique primeiro o referente e a relação estabelecida. Depois examine a função na oração, a regência e as marcas de pessoa, gênero e número pertinentes.",
        "Em textos mais extensos, revise a cadeia de referências para garantir continuidade temática e evitar ambiguidades. A substituição deve preservar o sentido e a adequação ao registro."
      ],
      "worked": [
        "'Li o artigo e o recomendei': o retoma artigo como objeto direto.",
        "'A pesquisadora cujo estudo citei chegou': cujo estabelece relação possessiva."
      ],
      "warnings": [
        "Não classifique todo que como pronome relativo; verifique se retoma antecedente."
      ],
      "check": [
        "Analise 'Ela entregou seu trabalho ao professor que a orientou'. Resposta: ela é pessoal reto, seu possessivo, que relativo e a pessoal oblíquo."
      ]
    }
  },
  "Verbos": {
    "Verbo e flexão": {
      "theory": [
        "O verbo expressa processos, estados ou acontecimentos e constitui o núcleo de predicados verbais. Suas formas podem indicar pessoa, número, tempo e modo.",
        "As conjugações agrupam verbos segundo as terminações do infinitivo: -ar, -er e -ir. Verbos regulares seguem padrões de flexão; irregulares apresentam alterações no radical ou nas terminações.",
        "A análise deve considerar a relação entre sujeito e verbo e o contexto temporal. Uma forma verbal pode adquirir valores diferentes conforme a situação comunicativa."
      ],
      "worked": [
        "Em estudávamos, a forma indica primeira pessoa do plural do pretérito imperfeito.",
        "Em partirão, a forma indica terceira pessoa do plural do futuro do presente."
      ],
      "warnings": [
        "Não confunda conjugação com tempo verbal."
      ],
      "check": [
        "Analise cantaremos. Resposta: primeira pessoa do plural do futuro do presente do indicativo."
      ]
    },
    "Presente do indicativo": {
      "theory": [
        "O presente do indicativo pode indicar acontecimentos simultâneos à fala, hábitos, estados duradouros e generalizações.",
        "O presente histórico narra acontecimentos passados como se fossem atuais, produzindo efeito de vivacidade. Também pode indicar futuro programado quando acompanhado de referência temporal.",
        "A interpretação temporal depende dos adjuntos e do gênero textual. A forma morfológica do presente não determina sozinha o momento do acontecimento."
      ],
      "worked": [
        "Estudo diariamente expressa hábito.",
        "Amanhã viajo expressa futuro programado com forma de presente."
      ],
      "warnings": [
        "Não limite o presente a ações realizadas no instante da fala."
      ],
      "check": [
        "Identifique o valor de 'A água ferve a 100 °C sob pressão atmosférica padrão'. Resposta: generalização."
      ]
    },
    "Pretérito perfeito e imperfeito": {
      "theory": [
        "O pretérito perfeito apresenta acontecimentos passados como delimitados ou concluídos. O imperfeito apresenta situações em desenvolvimento, habituais ou descritivas no passado.",
        "Em narrativas, o imperfeito frequentemente estabelece o cenário, enquanto o perfeito introduz acontecimentos que fazem avançar o enredo.",
        "A oposição envolve aspecto verbal, não apenas distância temporal. Uma ação longa pode ser expressa pelo perfeito quando apresentada como concluída."
      ],
      "worked": [
        "Estudei durante três horas: ação delimitada.",
        "Estudava quando o telefone tocou: situação em curso interrompida por acontecimento."
      ],
      "warnings": [
        "Não associe automaticamente o perfeito a ações breves."
      ],
      "check": [
        "Complete 'Quando criança, ela ___ todos os dias'. Resposta possível: brincava, indicando hábito passado."
      ]
    },
    "Pretérito mais-que-perfeito": {
      "theory": [
        "O pretérito mais-que-perfeito situa um acontecimento anterior a outro ponto de referência passado.",
        "Pode ocorrer na forma simples, como estudara, ou composta, como tinha estudado. A forma composta é frequente no português brasileiro contemporâneo.",
        "Para interpretar a sequência, estabeleça primeiro o acontecimento de referência e depois identifique aquele que ocorreu anteriormente."
      ],
      "worked": [
        "Quando cheguei, ela já saíra: a saída antecedeu a chegada.",
        "Quando a prova começou, ele tinha revisado o conteúdo: a revisão ocorreu antes."
      ],
      "warnings": [
        "Não confunda estudara com estudará, que indica futuro."
      ],
      "check": [
        "Reescreva 'Ela havia terminado quando cheguei' usando a forma simples. Resposta: Ela terminara quando cheguei."
      ]
    },
    "Futuro do presente e do pretérito": {
      "theory": [
        "O futuro do presente normalmente situa acontecimentos posteriores ao momento da fala. Também pode expressar hipótese ou conjectura.",
        "O futuro do pretérito pode indicar posterioridade em relação a um momento passado, condição hipotética ou cortesia.",
        "O contexto permite distinguir previsão, promessa, hipótese e pedido atenuado. A mesma forma verbal pode desempenhar funções comunicativas diferentes."
      ],
      "worked": [
        "Amanhã estudarei: futuro do presente.",
        "Se tivesse tempo, estudaria: futuro do pretérito com condição hipotética."
      ],
      "warnings": [
        "Não interprete todo futuro do pretérito como acontecimento efetivamente realizado."
      ],
      "check": [
        "Identifique o valor de 'Você poderia ajudar?'. Resposta: pedido atenuado por cortesia."
      ]
    },
    "Indicativo, subjuntivo e imperativo": {
      "theory": [
        "O indicativo apresenta acontecimentos como afirmações ou informações assumidas pelo enunciador. O subjuntivo aparece frequentemente em contextos de desejo, possibilidade, condição ou dependência sintática.",
        "O imperativo expressa instruções, pedidos, conselhos ou ordens. Suas formas variam conforme a pessoa e a polaridade afirmativa ou negativa.",
        "A escolha do modo depende da construção e da intenção comunicativa. O subjuntivo não implica necessariamente que o acontecimento seja falso ou impossível."
      ],
      "worked": [
        "Espero que você estude: subjuntivo.",
        "Estude com atenção: imperativo afirmativo dirigido a você."
      ],
      "warnings": [
        "Não confunda modo verbal com tempo verbal."
      ],
      "check": [
        "Complete 'Talvez eles ___ amanhã'. Resposta: cheguem, presente do subjuntivo."
      ]
    },
    "Infinitivo, gerúndio e particípio": {
      "theory": [
        "As formas nominais do verbo são infinitivo, gerúndio e particípio. Podem integrar locuções ou exercer funções próximas às de substantivos, advérbios e adjetivos.",
        "O infinitivo apresenta o processo sem marca temporal própria e pode ser pessoal ou impessoal. O gerúndio frequentemente indica desenvolvimento ou simultaneidade.",
        "O particípio integra tempos compostos e construções passivas. Sua concordância depende da estrutura: com ter em tempos compostos, permanece invariável; na passiva com ser, concorda com o sujeito."
      ],
      "worked": [
        "Estudar exige disciplina: infinitivo.",
        "As cartas foram enviadas: particípio concorda com cartas."
      ],
      "warnings": [
        "Não condene todo gerúndio: seu emprego é legítimo em diversas construções."
      ],
      "check": [
        "Identifique as formas em 'Estou lendo para aprender'. Resposta: lendo é gerúndio; aprender é infinitivo."
      ]
    },
    "Locuções e tempos compostos": {
      "theory": [
        "Locuções verbais combinam um auxiliar e um verbo principal, formando uma unidade que pode expressar tempo, aspecto, modalidade ou voz.",
        "Tempos compostos da conjugação empregam ter ou haver com particípio. Outras locuções, como estar estudando e poder estudar, apresentam estruturas e valores distintos.",
        "O auxiliar normalmente recebe as marcas de pessoa e número. O verbo principal contribui com o conteúdo lexical e assume a forma nominal exigida pela construção."
      ],
      "worked": [
        "Eles estão estudando: aspecto progressivo.",
        "Eles tinham estudado: pretérito mais-que-perfeito composto."
      ],
      "warnings": [
        "Não trate toda sequência de dois verbos como tempo composto."
      ],
      "check": [
        "Classifique 'Precisamos revisar'. Resposta: construção com valor de necessidade e infinitivo, não tempo composto."
      ]
    },
    "Voz ativa e passiva": {
      "theory": [
        "Na voz ativa, o sujeito ocupa a posição sintática associada ao agente em construções de ação. Na passiva, o sujeito corresponde ao participante afetado pela ação.",
        "A passiva analítica combina ser e particípio; a passiva sintética pode empregar se com verbo transitivo direto ou direto e indireto. O verbo concorda com o sujeito paciente.",
        "A transformação entre ativa e passiva exige preservar tempo, sentido e relações entre participantes. Nem todo verbo admite passivização natural."
      ],
      "worked": [
        "A equipe publicou o relatório torna-se O relatório foi publicado pela equipe.",
        "Vendem-se livros: livros é sujeito paciente e exige plural."
      ],
      "warnings": [
        "Não confunda partícula apassivadora com índice de indeterminação do sujeito."
      ],
      "check": [
        "Passe para a passiva 'Os alunos resolveram as questões'. Resposta: As questões foram resolvidas pelos alunos."
      ]
    },
    "Revisão de valores verbais": {
      "theory": [
        "A revisão verbal integra flexão, tempo, modo, aspecto e voz. Comece identificando a forma e depois interprete sua função no contexto.",
        "Compare a cronologia dos acontecimentos com os valores aspectuais. Observe se o enunciador afirma, formula hipótese, expressa desejo ou orienta uma ação.",
        "Em textos narrativos e argumentativos, a coerência temporal depende da relação entre as formas verbais. Mudanças de tempo podem ser legítimas quando correspondem a mudanças de perspectiva."
      ],
      "worked": [
        "Quando cheguei, ela estudava: perfeito e imperfeito organizam evento e cenário.",
        "Se estudasse, teria melhores resultados: condição hipotética e consequência."
      ],
      "warnings": [
        "Não corrija mudanças de tempo sem verificar sua função textual."
      ],
      "check": [
        "Analise 'Quando a aula começou, nós já tínhamos lido o texto'. Resposta: começou é perfeito; tínhamos lido é mais-que-perfeito composto."
      ]
    }
  },
  "Preposições e conjunções": {
    "Preposição e relação entre termos": {
      "theory": [
        "Preposições são palavras invariáveis que estabelecem relações de dependência entre constituintes. Introduzem complementos e adjuntos, articulando nomes, verbos e outros elementos da oração.",
        "A relação semântica pode expressar origem, destino, instrumento, matéria, causa ou finalidade. Uma mesma preposição assume valores diferentes conforme os termos associados.",
        "Para analisar uma construção, identifique o termo regente e o termo introduzido pela preposição. Diferencie exigência sintática de circunstância acrescentada ao enunciado."
      ],
      "worked": [
        "Em 'preciso de ajuda', de introduz complemento exigido pelo verbo.",
        "Em 'escreveu com lápis', com introduz instrumento."
      ],
      "warnings": [
        "Não atribua um significado único a cada preposição."
      ],
      "check": [
        "Identifique o valor de de em 'mesa de madeira'. Resposta: matéria."
      ]
    },
    "Preposições essenciais e acidentais": {
      "theory": [
        "Preposições essenciais são formas tradicionalmente classificadas como preposições, entre elas a, ante, após, até, com, contra, de, desde, em, entre, para, por, sem, sob e sobre.",
        "Preposições acidentais são palavras de outras classes que, em determinados contextos, passam a estabelecer relações prepositivas, como conforme, durante, mediante e segundo.",
        "A classificação depende do emprego efetivo. Segundo pode indicar ordem como numeral ou conformidade como preposição; conforme pode também introduzir uma oração."
      ],
      "worked": [
        "Durante a aula, os alunos anotaram: durante introduz circunstância temporal.",
        "Segundo o relatório, houve melhora: segundo indica conformidade com uma fonte."
      ],
      "warnings": [
        "Não classifique uma palavra sem observar seu contexto."
      ],
      "check": [
        "Classifique mediante em 'Entrada mediante autorização'. Resposta: preposição acidental."
      ]
    },
    "Contrações e combinações": {
      "theory": [
        "Preposições podem unir-se a artigos, pronomes e outros elementos. Na terminologia escolar, combinação ocorre sem perda fonética relevante, enquanto contração envolve alteração ou fusão de formas.",
        "A união de a com o produz ao; de com o produz do; em com a produz na. A fusão de a preposição com a artigo feminino é marcada pelo acento grave.",
        "Reconhecer os elementos originais permite analisar a regência e a determinação nominal. Nem toda ocorrência de a representa simultaneamente preposição e artigo."
      ],
      "worked": [
        "Ao mercado resulta de a mais o.",
        "Na escola resulta de em mais a; à escola resulta de a mais a."
      ],
      "warnings": [
        "Não empregue acento grave em ao."
      ],
      "check": [
        "Decomponha 'pelas'. Resposta: por mais as."
      ]
    },
    "Regência e sentido": {
      "theory": [
        "Regência descreve as relações pelas quais um verbo ou nome seleciona complementos, frequentemente introduzidos por preposição específica.",
        "A mudança de preposição pode acompanhar mudança de significado ou de estrutura argumental. Na norma formal, assistir a um filme significa vê-lo; assistir um paciente pode significar prestar assistência.",
        "A revisão deve considerar a acepção do termo regente e a construção completa. A regência nominal também ocorre em expressões como necessidade de apoio e respeito a regras."
      ],
      "worked": [
        "Gosto de música: gostar seleciona de.",
        "Sou favorável à proposta: favorável seleciona a, que se funde com o artigo."
      ],
      "warnings": [
        "Não escolha a preposição apenas por analogia sonora."
      ],
      "check": [
        "Corrija 'Obedeceu as regras'. Resposta: Obedeceu às regras."
      ]
    },
    "Conjunções coordenativas aditivas": {
      "theory": [
        "Conjunções aditivas articulam constituintes ou orações estabelecendo relação de acréscimo. E e nem são exemplos frequentes.",
        "A construção correlativa não só... mas também acrescenta informações e pode conferir ênfase ao segundo elemento. Nem normalmente acrescenta conteúdo negativo.",
        "O valor de um conectivo depende do contexto. E pode sugerir sequência temporal, consequência ou contraste, além da adição propriamente dita."
      ],
      "worked": [
        "Leu o texto e resolveu as questões: acréscimo de ações.",
        "Não telefonou nem escreveu: adição negativa."
      ],
      "warnings": [
        "Não suponha que e sempre expresse apenas soma."
      ],
      "check": [
        "Una 'Não estudou. Não revisou.' Resposta: Não estudou nem revisou."
      ]
    },
    "Conjunções adversativas e alternativas": {
      "theory": [
        "Conjunções adversativas estabelecem oposição, contraste ou quebra de expectativa entre unidades coordenadas. Mas, porém, contudo e entretanto são exemplos.",
        "Conjunções alternativas apresentam possibilidades, alternância ou escolha. Ou e estruturas correlativas como ora... ora podem organizar essas relações.",
        "A interpretação depende da compatibilidade entre alternativas. Ou pode expressar escolha exclusiva ou possibilidades não excludentes, conforme o contexto."
      ],
      "worked": [
        "Estudou bastante, mas não passou: quebra de expectativa.",
        "Ou revisamos hoje, ou revisamos amanhã: alternativas temporais."
      ],
      "warnings": [
        "Não confunda oposição com exclusão entre alternativas."
      ],
      "check": [
        "Classifique porém em 'Tentou, porém desistiu'. Resposta: adversativa."
      ]
    },
    "Conjunções conclusivas e explicativas": {
      "theory": [
        "Conectivos conclusivos introduzem uma conclusão ou consequência inferida a partir de uma informação anterior. Logo, portanto e por conseguinte são exemplos.",
        "Conjunções explicativas apresentam justificativa para uma afirmação, ordem ou recomendação. Porque e pois podem exercer essa função em determinados contextos.",
        "A posição e a relação discursiva ajudam a distinguir valores. Pois posposto ao verbo pode ser conclusivo; antes do verbo, frequentemente introduz explicação."
      ],
      "worked": [
        "Estudou regularmente; portanto, estava preparado: conclusão.",
        "Feche a janela, porque está frio: justificativa da ordem."
      ],
      "warnings": [
        "Não classifique porque como explicativo em todos os contextos."
      ],
      "check": [
        "Classifique logo em 'O prazo acabou; logo, não podemos enviar'. Resposta: conclusivo."
      ]
    },
    "Conjunções subordinativas causais e condicionais": {
      "theory": [
        "Conjunções causais introduzem circunstâncias apresentadas como motivo de um acontecimento. Porque, visto que e já que são exemplos.",
        "Conjunções condicionais introduzem uma condição para a realização ou validade de outra situação. Se, caso e desde que podem assumir esse valor.",
        "A distinção envolve a relação entre os acontecimentos: a causa explica uma ocorrência, enquanto a condição estabelece uma hipótese ou requisito. O modo verbal pode contribuir para essa interpretação."
      ],
      "worked": [
        "Faltou porque estava doente: causa.",
        "Se estudar, terá mais chances: condição."
      ],
      "warnings": [
        "Não confunda condição com garantia de resultado."
      ],
      "check": [
        "Classifique caso em 'Caso chova, ficaremos em casa'. Resposta: condicional."
      ]
    },
    "Concessivas, finais e temporais": {
      "theory": [
        "Conjunções concessivas apresentam circunstância que poderia impedir um acontecimento, mas não o impede. Embora e ainda que são exemplos.",
        "Conjunções finais expressam finalidade, como para que e a fim de que. Conjunções temporais situam acontecimentos em relação a outros, como quando, enquanto e assim que.",
        "Para identificar a relação, pergunte se a oração subordinada apresenta obstáculo, objetivo ou referência temporal. Observe também a seleção de modos verbais."
      ],
      "worked": [
        "Embora estivesse cansado, estudou: concessão.",
        "Revisou para que pudesse explicar o assunto: finalidade."
      ],
      "warnings": [
        "Não confunda concessão subordinativa com coordenação adversativa."
      ],
      "check": [
        "Classifique quando em 'Quando chegou, a aula começou'. Resposta: temporal."
      ]
    },
    "Revisão das relações lógicas": {
      "theory": [
        "A revisão dos conectivos exige identificar a relação de sentido entre os segmentos, além da classificação gramatical de cada forma.",
        "Compare causa, consequência, oposição, concessão, condição, finalidade e tempo. A substituição de um conectivo por outro pode alterar a argumentação ou exigir mudanças sintáticas.",
        "Em textos argumentativos, escolha conectivos que expressem relações efetivamente sustentadas pelas ideias. A presença de portanto não transforma uma afirmação sem fundamento em conclusão válida."
      ],
      "worked": [
        "Embora chovesse, saiu: concessão; chovia, mas saiu: contraste coordenado.",
        "Estudou porque queria aprender: causa; estudou para aprender: finalidade."
      ],
      "warnings": [
        "Não substitua conectivos apenas para evitar repetição sem verificar o sentido."
      ],
      "check": [
        "Complete 'O prazo terminou; ___, não serão aceitas inscrições'. Resposta possível: portanto, indicando conclusão."
      ]
    }
  },
  "Sintaxe da oração": {
    "Frase, oração e período": {
      "theory": [
        "Frase é um enunciado com sentido comunicativo em determinado contexto, podendo apresentar ou não verbo. Uma oração organiza-se em torno de um verbo ou locução verbal.",
        "O período é uma unidade sintática constituída por uma ou mais orações. É simples quando contém uma oração e composto quando contém mais de uma.",
        "Para contar orações, identifique os núcleos verbais e examine se os verbos formam uma locução ou pertencem a estruturas independentes."
      ],
      "worked": [
        "Socorro! é frase sem verbo.",
        "Os alunos chegaram e começaram a prova contém duas orações."
      ],
      "warnings": [
        "Não conte automaticamente cada verbo de uma locução como oração independente."
      ],
      "check": [
        "Classifique 'A turma estava estudando'. Resposta: período simples com locução verbal."
      ]
    },
    "Sujeito simples e composto": {
      "theory": [
        "O sujeito é o constituinte com o qual o verbo normalmente estabelece concordância. Seu núcleo pode ser um substantivo, pronome ou expressão substantivada.",
        "O sujeito simples possui um núcleo, mesmo quando esse núcleo está no plural. O composto possui dois ou mais núcleos coordenados.",
        "A posição do sujeito não é fixa: ele pode aparecer depois do verbo. Identifique a concordância e a estrutura antes de classificar."
      ],
      "worked": [
        "Os estudantes chegaram: sujeito simples, núcleo estudantes.",
        "Pedro e Ana chegaram: sujeito composto, núcleos Pedro e Ana."
      ],
      "warnings": [
        "Não confunda plural do núcleo com sujeito composto."
      ],
      "check": [
        "Classifique o sujeito de 'Chegaram os convidados'. Resposta: simples, núcleo convidados."
      ]
    },
    "Sujeito oculto e indeterminado": {
      "theory": [
        "O sujeito oculto ou desinencial não aparece explicitamente, mas pode ser recuperado pela flexão verbal ou pelo contexto.",
        "O sujeito indeterminado existe semanticamente, porém não é identificado. Na análise escolar, pode ocorrer com terceira pessoa do plural sem referente recuperável ou com se em determinadas construções.",
        "Com verbo transitivo indireto, intransitivo ou de ligação acompanhado de índice de indeterminação se, a forma verbal permanece na terceira pessoa do singular."
      ],
      "worked": [
        "Estudamos ontem: sujeito oculto nós.",
        "Precisa-se de funcionários: sujeito indeterminado."
      ],
      "warnings": [
        "Não confunda sujeito indeterminado com sujeito paciente da passiva sintética."
      ],
      "check": [
        "Classifique 'Bateram à porta', sem contexto identificador. Resposta: sujeito indeterminado."
      ]
    },
    "Oração sem sujeito": {
      "theory": [
        "Orações sem sujeito apresentam verbos impessoais. Entre os casos escolares estão haver com sentido de existir, fazer indicando tempo decorrido e verbos de fenômenos naturais em sentido literal.",
        "Esses verbos permanecem na terceira pessoa do singular. Em locuções com auxiliar, a impessoalidade normalmente se estende ao auxiliar.",
        "A interpretação lexical é decisiva: chover pode admitir sujeito em sentido figurado, como em choveram críticas. Existir, diferentemente de haver existencial, concorda com seu sujeito."
      ],
      "worked": [
        "Havia muitos livros: haver impessoal.",
        "Faz três anos que estudo: fazer temporal impessoal."
      ],
      "warnings": [
        "Não escreva haviam problemas na norma formal."
      ],
      "check": [
        "Corrija 'Devem haver soluções'. Resposta: Deve haver soluções."
      ]
    },
    "Predicado verbal e nominal": {
      "theory": [
        "O predicado verbal tem como núcleo um verbo significativo, que expressa processo, ação ou acontecimento. Pode incluir complementos e adjuntos.",
        "O predicado nominal tem como núcleo um predicativo do sujeito, associado a um verbo de ligação. O predicativo atribui estado, qualidade ou classificação ao sujeito.",
        "A classificação do verbo depende do contexto. Andar pode expressar deslocamento ou funcionar como ligação em construções que indicam estado."
      ],
      "worked": [
        "A criança correu no parque: predicado verbal.",
        "A criança estava contente: predicado nominal, núcleo contente."
      ],
      "warnings": [
        "Não classifique todo emprego de estar ou andar sem considerar o contexto."
      ],
      "check": [
        "Classifique 'O aluno permaneceu tranquilo'. Resposta: predicado nominal."
      ]
    },
    "Predicado verbo-nominal": {
      "theory": [
        "O predicado verbo-nominal apresenta dois núcleos: um verbo significativo e um predicativo que caracteriza o sujeito ou o objeto.",
        "O predicativo expressa uma propriedade atribuída a um participante durante ou em decorrência do processo verbal. Sua concordância ajuda a distingui-lo de um advérbio.",
        "A análise pode separar a ação e a caracterização em duas proposições relacionadas, preservando a interpretação original."
      ],
      "worked": [
        "Os atletas chegaram cansados: chegaram e cansados são núcleos.",
        "Consideramos a proposta adequada: adequada é predicativo do objeto."
      ],
      "warnings": [
        "Não confunda predicativo com adjunto adverbial de modo."
      ],
      "check": [
        "Classifique 'As meninas saíram felizes'. Resposta: predicado verbo-nominal; felizes caracteriza o sujeito."
      ]
    },
    "Transitividade verbal": {
      "theory": [
        "A transitividade descreve a relação entre o verbo e seus complementos. Verbos transitivos diretos selecionam objeto direto; indiretos selecionam objeto indireto; alguns selecionam ambos.",
        "Verbos intransitivos não exigem objeto na construção analisada, embora possam receber adjuntos. Verbos de ligação estabelecem relação entre sujeito e predicativo.",
        "A classificação depende da acepção e do contexto, não apenas do verbo isolado. Uma mesma forma verbal pode apresentar estruturas diferentes."
      ],
      "worked": [
        "Comprou um livro: transitivo direto.",
        "Entregou o livro ao aluno: transitivo direto e indireto."
      ],
      "warnings": [
        "Não considere toda expressão preposicionada objeto indireto."
      ],
      "check": [
        "Classifique 'Ela gosta de música'. Resposta: verbo transitivo indireto."
      ]
    },
    "Complementos verbais": {
      "theory": [
        "Objetos diretos e indiretos completam a estrutura argumental de verbos transitivos. O direto geralmente não exige preposição; o indireto é introduzido por preposição selecionada pelo verbo.",
        "Há objetos diretos preposicionados em construções específicas, portanto a presença de preposição não é critério absoluto. A regência e o significado precisam ser examinados.",
        "Pronomes oblíquos podem substituir complementos e auxiliar a análise. O, a, os e as representam tipicamente objetos diretos; lhe e lhes, objetos indiretos."
      ],
      "worked": [
        "Li o artigo: o artigo é objeto direto.",
        "Obedeci às regras: às regras é objeto indireto."
      ],
      "warnings": [
        "Não confunda adjunto circunstancial com complemento exigido pelo verbo."
      ],
      "check": [
        "Identifique os objetos em 'Enviei uma carta ao diretor'. Resposta: uma carta, direto; ao diretor, indireto."
      ]
    },
    "Adjunto adnominal e adverbial": {
      "theory": [
        "O adjunto adnominal determina ou caracteriza um substantivo dentro de um grupo nominal. Artigos, adjetivos e determinadas expressões preposicionadas podem exercer essa função.",
        "O adjunto adverbial expressa circunstâncias relacionadas ao verbo, ao adjetivo, ao advérbio ou à oração, como tempo, lugar, modo e intensidade.",
        "A distinção depende do elemento modificado. Expressões preposicionadas podem desempenhar funções diferentes, inclusive complemento nominal, conforme sua relação semântica."
      ],
      "worked": [
        "Os livros novos chegaram: os e novos são adjuntos adnominais.",
        "Os livros chegaram ontem: ontem é adjunto adverbial de tempo."
      ],
      "warnings": [
        "Não classifique todos os grupos preposicionados como adjuntos adverbiais."
      ],
      "check": [
        "Analise 'A equipe dedicada trabalhou à noite'. Resposta: a e dedicada são adjuntos adnominais; à noite é adjunto adverbial."
      ]
    },
    "Revisão sintática integrada": {
      "theory": [
        "A análise sintática começa pela identificação dos núcleos verbais e da estrutura de cada oração. Em seguida, localize sujeito e predicado, considerando concordância e sentido.",
        "Examine a transitividade, os complementos, os predicativos e os adjuntos. Distinga a classe morfológica de cada palavra da função desempenhada na construção.",
        "A revisão deve justificar as classificações pelas relações entre constituintes. Testes de substituição, concordância e deslocamento podem ajudar, mas nenhum deles resolve isoladamente todos os casos."
      ],
      "worked": [
        "Os alunos atentos resolveram a prova ontem: sujeito simples, objeto direto e adjunto temporal.",
        "A turma ficou satisfeita: sujeito simples e predicado nominal."
      ],
      "warnings": [
        "Não atribua funções sintáticas apenas pela ordem das palavras."
      ],
      "check": [
        "Analise 'Os professores entregaram os resultados aos alunos pela manhã'. Resposta: sujeito simples, predicado verbal, objeto direto os resultados, indireto aos alunos e adjunto temporal pela manhã."
      ]
    }
  },
  "Período composto": {
    "Período simples e composto": {
      "theory": [
        "O período simples contém uma oração, organizada em torno de um verbo ou locução verbal. O composto contém duas ou mais orações, relacionadas por coordenação, subordinação ou ambas.",
        "Na coordenação, as orações não exercem função sintática umas dentro das outras. Na subordinação, uma oração integra a estrutura sintática de outra ou estabelece uma relação circunstancial com ela.",
        "Identifique os núcleos verbais antes de examinar os conectivos. Orações reduzidas podem apresentar infinitivo, gerúndio ou particípio sem conjunção explícita."
      ],
      "worked": [
        "A turma estava lendo: período simples, com locução verbal.",
        "A turma leu o texto e respondeu às perguntas: período composto por coordenação."
      ],
      "warnings": [
        "Não conte os verbos auxiliares de uma locução como orações independentes."
      ],
      "check": [
        "Classifique 'Espero que você venha'. Resposta: período composto por subordinação."
      ]
    },
    "Coordenação assindética": {
      "theory": [
        "Orações coordenadas assindéticas relacionam-se sem conjunção coordenativa explícita. A pontuação e o contexto permitem reconhecer as relações entre elas.",
        "A ausência de conectivo não significa ausência de relação semântica. A sequência pode expressar adição, sucessão, contraste ou outras relações inferíveis.",
        "Em narrativas, a coordenação assindética pode acelerar o ritmo. Em textos expositivos, a escolha da pontuação deve tornar clara a organização das informações."
      ],
      "worked": [
        "Cheguei, sentei, esperei: três orações coordenadas sem conjunção.",
        "O prazo terminou; ninguém entregou o trabalho: relação inferida pelo contexto."
      ],
      "warnings": [
        "Não confunda ausência de conjunção com ausência de verbo."
      ],
      "check": [
        "Identifique as orações em 'Abriu a porta, entrou, fechou a janela'. Resposta: três coordenadas assindéticas."
      ]
    },
    "Coordenação aditiva e adversativa": {
      "theory": [
        "A coordenação aditiva estabelece acréscimo entre orações, frequentemente por meio de e ou nem. Estruturas correlativas também podem expressar adição.",
        "A coordenação adversativa estabelece contraste ou quebra de expectativa, com conectivos como mas, porém e contudo.",
        "A classificação considera a relação efetiva entre os segmentos. O conectivo e pode assumir valor contrastivo em determinados contextos, apesar de sua classificação tradicional como aditivo."
      ],
      "worked": [
        "Leu o capítulo e fez os exercícios: adição.",
        "Estudou muito, mas não concluiu a prova: contraste."
      ],
      "warnings": [
        "Não substitua mas por e sem verificar a mudança de sentido."
      ],
      "check": [
        "Classifique 'Não leu o texto nem respondeu às questões'. Resposta: coordenação aditiva negativa."
      ]
    },
    "Coordenação alternativa e conclusiva": {
      "theory": [
        "Orações coordenadas alternativas apresentam possibilidades ou alternância. O conectivo ou pode indicar opções excludentes ou compatíveis, conforme a situação.",
        "Orações conclusivas apresentam uma conclusão decorrente de uma afirmação anterior. Portanto, logo e por conseguinte são conectivos frequentes.",
        "A conclusão deve ser sustentada pelas premissas do texto. A simples presença de um conectivo conclusivo não garante validade lógica ao argumento."
      ],
      "worked": [
        "Ou você revisa hoje, ou revisa amanhã: alternância.",
        "O prazo expirou; portanto, as inscrições foram encerradas: conclusão."
      ],
      "warnings": [
        "Não confunda uma conclusão inferida com uma condição hipotética."
      ],
      "check": [
        "Classifique 'O documento está incompleto; logo, precisa de revisão'. Resposta: coordenação conclusiva."
      ]
    },
    "Coordenação explicativa": {
      "theory": [
        "Orações coordenadas explicativas justificam uma afirmação, recomendação ou ordem anterior. Porque, que e pois podem introduzi-las.",
        "A distinção entre explicação coordenada e causa subordinada depende da estrutura e da relação discursiva. Uma justificativa para uma ordem não é necessariamente causa do acontecimento descrito.",
        "Observe o modo verbal, a intenção comunicativa e a dependência entre orações. A classificação não pode ser determinada exclusivamente pela conjunção empregada."
      ],
      "worked": [
        "Feche a janela, porque está frio: justificativa da ordem.",
        "Não corra, que o chão está molhado: explicação da recomendação."
      ],
      "warnings": [
        "Não classifique todo porque como conjunção coordenativa explicativa."
      ],
      "check": [
        "Analise 'Estude, pois a prova será amanhã'. Resposta: segunda oração coordenada explicativa."
      ]
    },
    "Subordinadas substantivas": {
      "theory": [
        "Orações subordinadas substantivas exercem funções típicas de grupos nominais, como sujeito, objeto direto, objeto indireto, complemento nominal, predicativo ou aposto.",
        "Frequentemente são introduzidas pelas conjunções integrantes que e se. A substituição por isso pode ajudar a reconhecer a função substantiva, sem determinar sozinha sua classificação específica.",
        "Identifique a estrutura da oração principal e a função preenchida pela subordinada. Preserve a preposição quando a regência do termo principal a exigir."
      ],
      "worked": [
        "Espero que você chegue: subordinada substantiva objetiva direta.",
        "É necessário que todos participem: subordinada substantiva subjetiva."
      ],
      "warnings": [
        "Não confunda conjunção integrante que com pronome relativo que."
      ],
      "check": [
        "Classifique 'Tenho certeza de que ele virá'. Resposta: subordinada substantiva completiva nominal."
      ]
    },
    "Subordinadas adjetivas restritivas": {
      "theory": [
        "Orações subordinadas adjetivas restritivas delimitam o conjunto de referentes indicado pelo antecedente. Geralmente são introduzidas por pronome relativo.",
        "Na escrita formal, não são isoladas por vírgulas. Sua retirada pode ampliar o conjunto de referentes e alterar a informação transmitida.",
        "Para interpretar a restrição, identifique o antecedente e a propriedade usada para selecionar parte do conjunto. O relativo também desempenha função sintática dentro da subordinada."
      ],
      "worked": [
        "Os alunos que estudaram passaram: a afirmação refere-se aos alunos que estudaram.",
        "O livro de que preciso chegou: a oração identifica o livro pertinente."
      ],
      "warnings": [
        "Não insira vírgulas automaticamente antes de que."
      ],
      "check": [
        "Explique 'Os funcionários que chegaram cedo receberam instruções'. Resposta: a oração restringe a afirmação aos funcionários que chegaram cedo."
      ]
    },
    "Subordinadas adjetivas explicativas": {
      "theory": [
        "Orações subordinadas adjetivas explicativas acrescentam informação sobre um antecedente já identificado, sem delimitar um subconjunto de referentes.",
        "São isoladas por vírgulas na escrita formal. A pontuação diferencia a leitura explicativa da restritiva e pode modificar substancialmente o sentido do período.",
        "A informação explicativa pode ser relevante para o argumento, embora não seja necessária para delimitar o referente. Sua retirada preserva a identificação, mas elimina conteúdo."
      ],
      "worked": [
        "Os alunos, que estudaram, passaram: a oração apresenta o estudo como informação sobre todos os alunos referidos.",
        "Brasília, que é a capital do Brasil, foi inaugurada em 1960: informação adicional sobre referente identificado."
      ],
      "warnings": [
        "Não trate a diferença entre restritiva e explicativa como mera preferência de pontuação."
      ],
      "check": [
        "Compare 'Os livros que chegaram foram vendidos' e 'Os livros, que chegaram, foram vendidos'. Resposta: a primeira restringe o conjunto; a segunda acrescenta informação sobre o conjunto referido."
      ]
    },
    "Subordinadas adverbiais": {
      "theory": [
        "Orações subordinadas adverbiais estabelecem relações circunstanciais com outra oração, como causa, condição, concessão, finalidade, tempo, comparação, conformidade, consequência e proporção.",
        "Podem ser desenvolvidas, com verbo flexionado e conectivo, ou reduzidas, com forma nominal. A interpretação depende da relação de sentido entre as proposições.",
        "Quando uma subordinada adverbial antecede a principal, a vírgula geralmente marca a separação. A escolha do conectivo deve preservar a relação lógica pretendida."
      ],
      "worked": [
        "Embora estivesse cansado, estudou: concessiva.",
        "Quando a aula terminou, saímos: temporal."
      ],
      "warnings": [
        "Não confunda finalidade pretendida com consequência efetivamente ocorrida."
      ],
      "check": [
        "Classifique 'Se houver tempo, revisaremos o capítulo'. Resposta: subordinada adverbial condicional."
      ]
    },
    "Revisão de relações entre orações": {
      "theory": [
        "A análise do período composto começa pela delimitação das orações e identificação dos respectivos núcleos verbais. Depois, examine a dependência sintática e as relações semânticas.",
        "Distinga coordenação de subordinação e, nesta última, verifique se a oração exerce função substantiva, adjetiva ou adverbial. Um mesmo período pode combinar diferentes processos.",
        "Revise a pontuação, a regência dos relativos e a adequação dos conectivos. Justifique a classificação com base na estrutura e no sentido, não apenas na presença de uma palavra específica."
      ],
      "worked": [
        "Se estudar, aprenderá e poderá avançar: condição subordinada e coordenação aditiva entre as orações principais.",
        "Sei que o aluno que chegou cedo estudou: subordinada substantiva que contém uma adjetiva restritiva."
      ],
      "warnings": [
        "Não suponha que todas as orações de um período pertençam ao mesmo tipo de relação."
      ],
      "check": [
        "Analise 'Embora estivesse cansada, Ana leu o texto e resolveu as questões'. Resposta: subordinada adverbial concessiva seguida de duas orações coordenadas entre si por adição."
      ]
    }
  },
  "Concordância verbal": {
    "Sujeito simples": {
      "theory": [
        "O verbo concorda em pessoa e número com o núcleo do sujeito simples, independentemente da posição desse núcleo na oração.",
        "Expressões que modificam o núcleo não determinam por si mesmas a flexão verbal. Em uma construção como o conjunto de documentos, o núcleo é conjunto, e não documentos.",
        "Para revisar a concordância, localize o verbo, identifique o sujeito e substitua o grupo nominal por um pronome pessoal correspondente."
      ],
      "worked": [
        "A lista de candidatos chegou: lista é núcleo singular.",
        "Chegaram os resultados: resultados é sujeito plural posposto."
      ],
      "warnings": [
        "Não faça o verbo concordar automaticamente com o substantivo mais próximo."
      ],
      "check": [
        "Corrija 'A qualidade dos materiais melhoraram'. Resposta: A qualidade dos materiais melhorou."
      ]
    },
    "Sujeito composto anteposto": {
      "theory": [
        "Quando o sujeito composto antecede o verbo, a regra geral estabelece concordância no plural, pois existem dois ou mais núcleos coordenados.",
        "Na combinação de pessoas gramaticais, a primeira pessoa prevalece sobre as demais. A combinação de segunda e terceira pessoas admite variação conforme o sistema de tratamento empregado.",
        "Construções com núcleos sinônimos, gradação ou coordenação alternativa podem apresentar particularidades; a regra geral não elimina a necessidade de interpretar o contexto."
      ],
      "worked": [
        "Ana e Pedro chegaram: terceira pessoa do plural.",
        "Eu e Ana chegamos: primeira pessoa do plural."
      ],
      "warnings": [
        "Não faça concordância apenas com o último núcleo em sujeitos compostos antepostos comuns."
      ],
      "check": [
        "Complete 'O professor e a diretora ___ presentes'. Resposta: estavam."
      ]
    },
    "Sujeito composto posposto": {
      "theory": [
        "Quando o sujeito composto aparece depois do verbo, a norma admite, em muitas construções, concordância com todos os núcleos ou com o núcleo mais próximo.",
        "O plural explicita a participação conjunta dos núcleos e costuma favorecer a clareza em textos formais. A concordância por proximidade deve respeitar as características sintáticas da construção.",
        "A posição do sujeito não altera sua função. É necessário distinguir sujeito posposto de objeto direto antes de aplicar a regra."
      ],
      "worked": [
        "Chegaram o diretor e a professora: concordância plural.",
        "Chegou o diretor e a professora: concordância por proximidade."
      ],
      "warnings": [
        "Não aplique a regra de proximidade indiscriminadamente a sujeitos antepostos."
      ],
      "check": [
        "Reescreva 'Surgiu uma dúvida e uma proposta' com concordância plural. Resposta: Surgiram uma dúvida e uma proposta."
      ]
    },
    "Verbo haver impessoal": {
      "theory": [
        "O verbo haver, quando significa existir ou indica tempo decorrido, é impessoal e permanece na terceira pessoa do singular.",
        "Em locuções verbais com haver impessoal, o auxiliar também permanece no singular. O termo que segue haver existencial não é sujeito na análise tradicional.",
        "Quando haver funciona como auxiliar de um verbo pessoal, pode flexionar normalmente. O verbo existir, por sua vez, concorda com seu sujeito."
      ],
      "worked": [
        "Havia muitas dúvidas: haver existencial singular.",
        "Deve haver soluções: auxiliar singular."
      ],
      "warnings": [
        "Não transfira para haver a concordância exigida por existir."
      ],
      "check": [
        "Corrija 'Houveram mudanças'. Resposta: Houve mudanças."
      ]
    },
    "Verbo fazer temporal": {
      "theory": [
        "O verbo fazer é impessoal quando indica tempo decorrido ou determinadas condições meteorológicas. Nesses empregos, permanece na terceira pessoa do singular.",
        "A impessoalidade estende-se ao auxiliar nas locuções que expressam tempo decorrido. O numeral plural não constitui sujeito.",
        "Em outros sentidos, fazer é pessoal e concorda normalmente com seu sujeito. A interpretação do significado precede a aplicação da regra."
      ],
      "worked": [
        "Faz cinco anos que trabalho aqui.",
        "Vai fazer dois meses desde a mudança."
      ],
      "warnings": [
        "Não flexione fazer temporal por influência do numeral."
      ],
      "check": [
        "Corrija 'Fazem três semanas que começou'. Resposta: Faz três semanas que começou."
      ]
    },
    "Verbo ser em expressões de tempo": {
      "theory": [
        "Nas indicações de horas, o verbo ser geralmente concorda com a expressão numérica: é uma hora, são duas horas.",
        "Nas indicações de datas, pode ocorrer concordância com o numeral ou com a palavra dia, expressa ou subentendida, conforme a construção.",
        "Expressões de quantidade avaliadas como unidade podem manter ser no singular, especialmente com predicativos como pouco, muito e suficiente."
      ],
      "worked": [
        "São dez horas: concordância com dez.",
        "É meio-dia: expressão singular."
      ],
      "warnings": [
        "Não aplique a impessoalidade de haver à indicação de horas com ser."
      ],
      "check": [
        "Complete 'Agora ___ três horas'. Resposta: são."
      ]
    },
    "Pronomes relativos que e quem": {
      "theory": [
        "Quando que exerce função de sujeito da oração relativa, o verbo concorda com seu antecedente em pessoa e número.",
        "Com quem como sujeito, a tradição normativa admite a terceira pessoa do singular ou a concordância com o antecedente em construções como fui eu quem fez ou fiz.",
        "Antes de aplicar essas regras, determine se o relativo é efetivamente sujeito. Quando funciona como objeto, a concordância depende do sujeito da oração subordinada."
      ],
      "worked": [
        "Fomos nós que organizamos: concordância com nós.",
        "Fui eu quem resolveu: terceira pessoa do singular."
      ],
      "warnings": [
        "Não faça o verbo concordar com o antecedente quando o relativo é objeto."
      ],
      "check": [
        "Complete 'Foram elas que ___ o relatório'. Resposta: escreveram."
      ]
    },
    "Expressões partitivas": {
      "theory": [
        "Expressões partitivas como a maioria de e parte de indicam uma parcela de um conjunto. Quando seguidas de complemento plural, podem admitir concordância singular ou plural.",
        "O singular destaca a parcela como unidade; o plural pode enfatizar seus integrantes. A escolha deve preservar a coerência da construção.",
        "Sem complemento plural expresso, a concordância normalmente acompanha o núcleo singular. Outras expressões quantitativas podem seguir regras próprias."
      ],
      "worked": [
        "A maioria dos alunos compareceu: concordância com maioria.",
        "A maioria dos alunos compareceram: concordância com alunos, variante admitida."
      ],
      "warnings": [
        "Não generalize essa variação para qualquer substantivo seguido de complemento plural."
      ],
      "check": [
        "Complete 'Grande parte dos candidatos ___ a prova'. Resposta: concluiu ou concluíram."
      ]
    },
    "Índice de indeterminação e partícula apassivadora": {
      "theory": [
        "Com se apassivador, o verbo transitivo direto ou direto e indireto concorda com o sujeito paciente. A construção pode frequentemente ser convertida em passiva analítica.",
        "Com se como índice de indeterminação do sujeito, em construções com verbos transitivos indiretos, intransitivos ou de ligação, o verbo permanece na terceira pessoa do singular.",
        "A distinção exige examinar a transitividade e a possibilidade de passivização, não apenas a presença de se."
      ],
      "worked": [
        "Vendem-se apartamentos: apartamentos são vendidos.",
        "Precisa-se de funcionários: sujeito indeterminado, verbo singular."
      ],
      "warnings": [
        "Não escreva precisam-se de funcionários na norma formal."
      ],
      "check": [
        "Corrija 'Aluga-se salas'. Resposta: Alugam-se salas."
      ]
    },
    "Revisão de concordância": {
      "theory": [
        "A revisão da concordância verbal exige identificar o sujeito, seus núcleos e a natureza pessoal ou impessoal do verbo.",
        "Examine separadamente construções com sujeito composto, relativos, expressões partitivas e se. A proximidade entre palavras não substitui a análise sintática.",
        "Em textos formais, prefira construções claras e mantenha as variantes normativas quando forem pertinentes. Justifique cada correção pela regra aplicável."
      ],
      "worked": [
        "Existem problemas, mas há soluções: existir concorda; haver é impessoal.",
        "Faz dois anos que se vendem livros aqui: fazer temporal singular e passiva sintética plural."
      ],
      "warnings": [
        "Não trate todas as formas plurais próximas ao verbo como sujeitos."
      ],
      "check": [
        "Corrija 'Devem haver vagas e precisa-se de candidatos'. Resposta: Deve haver vagas e precisa-se de candidatos."
      ]
    }
  },
  "Concordância nominal": {
    "Regra geral": {
      "theory": [
        "A concordância nominal estabelece a correspondência de gênero e número entre o substantivo e os elementos variáveis que o determinam ou caracterizam, como artigos e adjetivos.",
        "O núcleo nominal orienta a flexão dos modificadores. Em grupos com mais de um núcleo, a posição e a função do adjetivo podem determinar possibilidades distintas de concordância.",
        "Para revisar um grupo nominal, identifique seu núcleo e verifique separadamente cada modificador. Advérbios, por serem invariáveis, não seguem a mesma regra."
      ],
      "worked": [
        "As novas propostas foram aprovadas: artigo e adjetivo concordam com propostas.",
        "Os documentos necessários chegaram: necessário recebe masculino plural."
      ],
      "warnings": [
        "Não flexione advérbios por influência de substantivos próximos."
      ],
      "check": [
        "Corrija 'As questão difícil'. Resposta: As questões difíceis."
      ]
    },
    "Adjetivo após dois substantivos": {
      "theory": [
        "Um adjetivo posposto que caracteriza dois substantivos pode concordar com ambos ou, em determinadas construções atributivas, com o mais próximo.",
        "Quando os núcleos possuem gêneros diferentes, a concordância abrangente geralmente emprega o masculino plural. Se possuem o mesmo gênero, mantém-se esse gênero no plural.",
        "A concordância por proximidade pode criar ambiguidade sobre o alcance da caracterização. Em textos técnicos, prefira uma construção que explicite quais elementos possuem a propriedade."
      ],
      "worked": [
        "Comprou camisa e calça novas: ambas são novas.",
        "Comprou livro e revista novos: masculino plural abrange ambos."
      ],
      "warnings": [
        "Não aplique automaticamente a concordância por proximidade a predicativos de sujeito composto."
      ],
      "check": [
        "Complete indicando que ambos são antigos: 'Visitamos museu e igreja ___'. Resposta: antigos."
      ]
    },
    "Adjetivo anteposto": {
      "theory": [
        "Quando um adjetivo atributivo antecede dois substantivos coordenados, a concordância com o núcleo mais próximo constitui a regra geral.",
        "Essa construção difere daquela em que o adjetivo funciona como predicativo. Nomes próprios e expressões de parentesco também podem apresentar particularidades de concordância.",
        "A posição do adjetivo pode influenciar a interpretação e o alcance semântico. Quando houver risco de ambiguidade, repita o modificador ou reorganize o grupo nominal."
      ],
      "worked": [
        "Demonstrou profunda dedicação e respeito: profunda concorda com dedicação.",
        "Demonstrou profundo respeito e dedicação: profundo concorda com respeito."
      ],
      "warnings": [
        "Não transfira a regra do adjetivo atributivo anteposto para todo predicativo."
      ],
      "check": [
        "Complete 'Manifestou ___ admiração e carinho', usando sincero. Resposta: sincera."
      ]
    },
    "Predicativo do sujeito": {
      "theory": [
        "O predicativo atribui estado, qualidade ou classificação ao sujeito e geralmente concorda com ele em gênero e número.",
        "Com sujeito composto de gêneros diferentes, o predicativo normalmente assume masculino plural quando caracteriza todos os núcleos.",
        "A distinção entre predicativo e advérbio depende da função. O predicativo caracteriza um participante; o advérbio modifica o processo ou outra propriedade."
      ],
      "worked": [
        "As alunas chegaram cansadas: cansadas caracteriza as alunas.",
        "O professor e a diretora estavam satisfeitos: predicativo masculino plural."
      ],
      "warnings": [
        "Não trate todo modificador de um verbo significativo como advérbio."
      ],
      "check": [
        "Corrija 'As portas ficaram aberto'. Resposta: As portas ficaram abertas."
      ]
    },
    "É proibido, é necessário": {
      "theory": [
        "Expressões como é proibido, é necessário e é permitido podem permanecer no masculino singular quando o substantivo é empregado genericamente, sem determinante.",
        "Quando o sujeito nominal apresenta artigo ou outro determinante, o adjetivo normalmente concorda com seu gênero e número.",
        "A análise deve considerar a construção completa. Quando o sujeito é uma oração infinitiva, como em é necessário estudar, o predicativo permanece no masculino singular."
      ],
      "worked": [
        "É proibido entrada: construção genérica tradicional.",
        "É proibida a entrada: concordância com sujeito determinado."
      ],
      "warnings": [
        "Não mantenha o masculino singular indiscriminadamente diante de sujeito feminino determinado."
      ],
      "check": [
        "Corrija 'É necessário a autorização'. Resposta: É necessária a autorização."
      ]
    },
    "Anexo, incluso e obrigado": {
      "theory": [
        "Anexo e incluso, quando empregados como adjetivos, concordam com o substantivo a que se referem.",
        "Obrigado, na fórmula de agradecimento, tradicionalmente concorda com quem agradece. A expressão em anexo é invariável.",
        "Identifique se a palavra integra uma expressão fixa ou funciona como adjetivo. Essa distinção evita flexões indevidas em comunicações administrativas."
      ],
      "worked": [
        "Seguem anexas as planilhas: feminino plural.",
        "Os comprovantes estão inclusos: masculino plural."
      ],
      "warnings": [
        "Não flexione a expressão em anexo."
      ],
      "check": [
        "Corrija 'Segue anexo as declarações'. Resposta: Seguem anexas as declarações."
      ]
    },
    "Meio e meia": {
      "theory": [
        "Meio pode funcionar como numeral fracionário, indicando metade, ou como advérbio de intensidade, indicando parcialmente.",
        "Quando numeral, concorda com o substantivo: meio copo, meia xícara. Quando advérbio, permanece invariável: meio cansadas.",
        "A função sintática e o significado são critérios complementares. A substituição por metade ou um pouco ajuda a distinguir os empregos."
      ],
      "worked": [
        "Tomou meia garrafa: metade da garrafa.",
        "As crianças estavam meio sonolentas: um pouco sonolentas."
      ],
      "warnings": [
        "Não flexione meio quando modifica um adjetivo."
      ],
      "check": [
        "Complete 'Ela estava ___ preocupada e bebeu ___ xícara de chá'. Resposta: meio; meia."
      ]
    },
    "Bastante e bastantes": {
      "theory": [
        "Bastante pode funcionar como quantificador variável de substantivos ou como advérbio invariável de intensidade.",
        "Quando acompanha um substantivo com sentido de muitos ou suficientes, admite plural. Quando modifica verbo, adjetivo ou advérbio, permanece invariável.",
        "A substituição por muito ou muitos ajuda a identificar a função. A concordância deve refletir a estrutura, não apenas a proximidade de uma palavra plural."
      ],
      "worked": [
        "Havia bastantes motivos: quantificador plural.",
        "As tarefas eram bastante difíceis: advérbio invariável."
      ],
      "warnings": [
        "Não escreva bastantes difíceis para intensificar um adjetivo."
      ],
      "check": [
        "Complete 'Temos ___ exercícios, todos ___ úteis'. Resposta: bastantes; bastante."
      ]
    },
    "Menos, alerta e só": {
      "theory": [
        "Menos é invariável, inclusive diante de substantivos femininos. Alerta, na expressão estar alerta, é tradicionalmente empregado como advérbio invariável, embora usos adjetivais flexionados também sejam registrados.",
        "Só pode funcionar como advérbio com sentido de somente, permanecendo invariável, ou como adjetivo com sentido de sozinho, flexionando-se em número.",
        "A locução a sós é invariável. A identificação do significado e da função permite escolher a forma adequada sem generalizar uma regra a todos os usos."
      ],
      "worked": [
        "Havia menos pessoas: menos não varia.",
        "Elas ficaram sós: adjetivo plural; elas só estudaram: advérbio."
      ],
      "warnings": [
        "Evite a forma menas na norma-padrão."
      ],
      "check": [
        "Complete 'As estudantes ficaram ___ na sala', com sentido de sozinhas. Resposta: sós."
      ]
    },
    "Revisão de concordância nominal": {
      "theory": [
        "A revisão nominal começa pela identificação do substantivo ou participante caracterizado e pela distinção entre modificadores variáveis e invariáveis.",
        "Examine a posição do adjetivo, o número de núcleos e a função atributiva ou predicativa. Depois verifique expressões especiais como em anexo, meio e bastante.",
        "A concordância deve preservar o alcance semântico pretendido. Quando houver mais de uma construção normativa, escolha a que comunique a informação com maior clareza."
      ],
      "worked": [
        "Seguem anexos os documentos, bastante detalhados: anexos concorda; bastante intensifica.",
        "As candidatas estavam meio cansadas, mas satisfeitas: meio é invariável; os adjetivos concordam."
      ],
      "warnings": [
        "Não aplique flexão nominal a palavras que funcionam como advérbios."
      ],
      "check": [
        "Corrija 'As alunas estavam meias cansadas e enviaram bastante respostas'. Resposta: As alunas estavam meio cansadas e enviaram bastantes respostas."
      ]
    }
  },
  "Regência verbal e nominal": {
    "O que é regência": {
      "theory": [
        "Regência é a relação de dependência entre um termo regente e seu complemento. A regência verbal envolve verbos; a nominal envolve substantivos, adjetivos e advérbios.",
        "A preposição pode ser exigida pela construção, como em gostar de música, ou introduzir uma circunstância independente, como em estudar de manhã. A distinção depende da estrutura sintática.",
        "Para revisar, identifique a acepção do regente, localize o complemento e verifique a preposição correspondente. Preserve essa preposição também diante de pronomes relativos."
      ],
      "worked": [
        "Necessito de apoio: regência verbal com de.",
        "Tenho necessidade de apoio: regência nominal com de."
      ],
      "warnings": [
        "Não considere toda expressão preposicionada um complemento obrigatório."
      ],
      "check": [
        "Identifique a regência em 'Confio em você'. Resposta: verbal, com a preposição em."
      ]
    },
    "Assistir: ver e prestar assistência": {
      "theory": [
        "Na norma-padrão tradicional, assistir no sentido de presenciar ou ver seleciona complemento introduzido por a. No português brasileiro cotidiano, também é frequente o emprego direto.",
        "No sentido de prestar assistência, assistir admite construção transitiva direta, como assistir o paciente. Há também registros de construção indireta nessa acepção.",
        "A escolha deve considerar o significado e o registro. Em exercícios escolares sobre regência, a distinção tradicional costuma orientar a resposta."
      ],
      "worked": [
        "Assistimos ao filme: presenciamos a exibição.",
        "A equipe assistiu os feridos: prestou assistência."
      ],
      "warnings": [
        "Não confunda a regência tradicional de assistir a um espetáculo com a de auxiliar alguém."
      ],
      "check": [
        "Complete na norma-padrão tradicional: 'Assistimos ___ peça'. Resposta: à."
      ]
    },
    "Aspirar: respirar e desejar": {
      "theory": [
        "Aspirar no sentido de inalar ou sugar é transitivo direto. Seu complemento designa aquilo que é aspirado.",
        "No sentido de desejar ou almejar, a regência tradicional exige a preposição a. A mudança de acepção altera a relação sintática.",
        "Diante de substantivo feminino determinado, a preposição a pode fundir-se com o artigo a. A análise deve preceder a aplicação da crase."
      ],
      "worked": [
        "Aspirou o ar puro: objeto direto.",
        "Aspira à promoção: objeto indireto com crase."
      ],
      "warnings": [
        "Não use a mesma regência para todas as acepções sem considerar o contexto."
      ],
      "check": [
        "Complete 'Ela aspira ___ cargo de diretora'. Resposta: ao."
      ]
    },
    "Preferir e comparação": {
      "theory": [
        "Na construção comparativa tradicional, preferir seleciona objeto direto e complemento introduzido pela preposição a. A estrutura estabelece uma escolha entre alternativas.",
        "Expressões como mais e do que são dispensáveis nessa construção normativa, pois o próprio verbo já contém valor comparativo.",
        "Quando a segunda alternativa contém artigo feminino, ocorre crase se houver fusão entre a preposição e o artigo. Mantenha o paralelismo entre os termos comparados."
      ],
      "worked": [
        "Prefiro café a chá: comparação sem artigos.",
        "Prefiro a leitura à televisão: comparação com artigos."
      ],
      "warnings": [
        "Evite 'prefiro mais café do que chá' em exercícios de norma-padrão."
      ],
      "check": [
        "Corrija 'Prefiro estudar do que sair'. Resposta: Prefiro estudar a sair."
      ]
    },
    "Obedecer e desobedecer": {
      "theory": [
        "Obedecer e desobedecer selecionam tradicionalmente complementos introduzidos pela preposição a. O complemento indica pessoa, regra ou autoridade.",
        "A preposição permanece quando o complemento é retomado por pronome relativo. Com artigos femininos, pode ocorrer crase.",
        "Embora construções diretas ocorram na fala, exercícios de regência normativa geralmente exigem a construção indireta."
      ],
      "worked": [
        "Obedeceu ao regulamento: a mais o.",
        "Desobedeceu às instruções: a mais as."
      ],
      "warnings": [
        "Não omita a preposição exigida na escrita formal."
      ],
      "check": [
        "Corrija 'Obedeceu as orientações'. Resposta: Obedeceu às orientações."
      ]
    },
    "Chegar e ir": {
      "theory": [
        "Na norma-padrão tradicional, chegar com indicação de destino emprega a preposição a. Ir pode empregar a ou para, conforme a construção e o sentido.",
        "A preposição de pode indicar origem, enquanto por pode indicar percurso. A escolha depende da relação espacial expressa.",
        "O uso de chegar em é frequente no português brasileiro. Em atividades de regência formal, observe a convenção solicitada e a possibilidade de crase diante de artigo feminino."
      ],
      "worked": [
        "Chegou à escola: destino com a mais a.",
        "Foi para Recife: destino introduzido por para."
      ],
      "warnings": [
        "Não aplique crase antes de para nem automaticamente antes de todo nome de cidade."
      ],
      "check": [
        "Reescreva na norma tradicional 'Chegou na estação'. Resposta: Chegou à estação."
      ]
    },
    "Lembrar e esquecer": {
      "theory": [
        "Na construção tradicional não pronominal, lembrar e esquecer podem selecionar objeto direto: lembrar o compromisso, esquecer a senha.",
        "Nas construções pronominais lembrar-se e esquecer-se, o complemento é normalmente introduzido por de.",
        "Outras construções são registradas no uso brasileiro, mas a distinção tradicional é importante em exercícios de regência. Observe também a preposição antes do relativo."
      ],
      "worked": [
        "Lembrei o endereço: objeto direto.",
        "Lembrei-me do endereço: construção pronominal com de."
      ],
      "warnings": [
        "Não misture mecanicamente os dois padrões em exercícios normativos."
      ],
      "check": [
        "Reescreva 'Esqueci a data' usando esquecer-se. Resposta: Esqueci-me da data."
      ]
    },
    "Regência de nomes": {
      "theory": [
        "Substantivos, adjetivos e advérbios podem selecionar complementos preposicionados. A relação é denominada regência nominal.",
        "A preposição depende do nome e de sua acepção. Exemplos incluem necessidade de, favorável a, compatível com e longe de.",
        "Alguns nomes admitem mais de uma preposição conforme o significado. A revisão deve considerar a construção completa e consultar referências normativas quando necessário."
      ],
      "worked": [
        "Favorável à mudança: adjetivo regente com a.",
        "Compatível com o sistema: adjetivo regente com com."
      ],
      "warnings": [
        "Não suponha que nomes derivados de verbos sempre preservem a mesma regência."
      ],
      "check": [
        "Complete 'Ela tem aversão ___ injustiça', com artigo definido. Resposta: à."
      ]
    },
    "Regência e crase": {
      "theory": [
        "A crase marcada pelo acento grave pode resultar da fusão da preposição a exigida pelo regente com o artigo feminino a ou as.",
        "O teste de substituição por um substantivo masculino comparável ajuda: se surgir ao, há indício de crase na construção feminina correspondente.",
        "A presença de palavra feminina não basta. É preciso verificar a exigência da preposição e a presença do artigo ou de outro elemento compatível com a fusão."
      ],
      "worked": [
        "Referiu-se à proposta: referir-se a mais a proposta.",
        "Conheceu a proposta: conhecer seleciona objeto direto, sem preposição a."
      ],
      "warnings": [
        "Não coloque acento grave apenas porque o substantivo é feminino."
      ],
      "check": [
        "Compare 'Visitou a escola' e 'Foi à escola'. Resposta: somente a segunda apresenta preposição a fundida com artigo."
      ]
    },
    "Revisão de regência": {
      "theory": [
        "A revisão integrada começa pela identificação dos termos regentes e de suas acepções. Em seguida, determine os complementos e as preposições selecionadas.",
        "Verifique construções com relativos, pronomes oblíquos e crase. Uma alteração na regência pode exigir mudanças em outros elementos do período.",
        "Diferencie convenções da norma-padrão e usos correntes, especialmente em atividades escolares. Justifique a correção pela estrutura e pelo significado."
      ],
      "worked": [
        "O filme a que assisti: preposição exigida na acepção de ver.",
        "A proposta de que gostei: preposição selecionada por gostar."
      ],
      "warnings": [
        "Não elimine a preposição diante de pronome relativo quando ela é exigida."
      ],
      "check": [
        "Corrija 'O cargo que aspiro exige experiência'. Resposta: O cargo a que aspiro exige experiência."
      ]
    }
  },
  "Crase": {
    "Conceito de crase": {
      "theory": [
        "Crase é a fusão de duas vogais idênticas. Na escrita portuguesa, o acento grave sinaliza especialmente a fusão da preposição a com o artigo feminino a ou as.",
        "A ocorrência depende da regência do termo anterior e da possibilidade de artigo diante do termo seguinte. Em certas construções, a preposição também se funde com demonstrativos.",
        "A análise deve separar os componentes da construção antes de decidir pela marca gráfica. O acento grave não indica tonicidade nem constitui uma preposição independente."
      ],
      "worked": [
        "Fui à biblioteca: ir a mais a biblioteca.",
        "Visitei a biblioteca: visitar não exige preposição a."
      ],
      "warnings": [
        "Não confunda o acento grave com o agudo."
      ],
      "check": [
        "Explique a crase em 'Obedeceu às normas'. Resposta: preposição a exigida por obedecer mais artigo as."
      ]
    },
    "Teste do masculino": {
      "theory": [
        "O teste do masculino consiste em substituir o substantivo feminino por um masculino equivalente, preservando a regência e a determinação nominal.",
        "Se a construção masculina apresentar ao, a correspondente feminina normalmente apresentará à. Se apresentar apenas o, não haverá fusão de preposição e artigo.",
        "O teste é auxiliar e não universal. Locuções fixas, nomes próprios e demonstrativos exigem análise específica; a substituição deve preservar a estrutura e o sentido."
      ],
      "worked": [
        "Referiu-se ao relatório: referiu-se à proposta.",
        "Leu o relatório: leu a proposta."
      ],
      "warnings": [
        "Não altere o verbo ou a regência durante a substituição."
      ],
      "check": [
        "Complete 'Entregou o documento ___ diretora'. Resposta: à; compare ao diretor."
      ]
    },
    "Crase antes de nomes femininos": {
      "theory": [
        "Diante de substantivo feminino, a crase ocorre quando a construção exige preposição a e o substantivo admite artigo definido a ou as.",
        "A determinação nominal é decisiva. Uma expressão genérica sem artigo pode apresentar somente a preposição, enquanto uma expressão determinada pode exigir a fusão.",
        "Nomes geográficos apresentam usos distintos de artigo. O contraste entre voltar da e voltar de ajuda a identificar a presença do artigo em muitos topônimos."
      ],
      "worked": [
        "Foi à Bahia: volta da Bahia.",
        "Foi a Brasília: volta de Brasília."
      ],
      "warnings": [
        "Não coloque crase diante de toda palavra feminina."
      ],
      "check": [
        "Complete 'A equipe retornou ___ escola onde estudava'. Resposta: à."
      ]
    },
    "Locuções femininas": {
      "theory": [
        "Diversas locuções adverbiais, prepositivas e conjuntivas de base feminina são grafadas com acento grave, como à noite, à procura de e à medida que.",
        "A grafia dessas expressões é convencional e deve ser aprendida em conjunto com seu significado. Nem toda sequência preposicionada feminina constitui uma locução fixa.",
        "Algumas expressões de instrumento apresentam variação normativa, especialmente quando não há risco de ambiguidade. Em exercícios escolares, observe a convenção indicada."
      ],
      "worked": [
        "Estudamos à tarde: locução temporal.",
        "À medida que avançava, compreendia melhor: locução conjuntiva proporcional."
      ],
      "warnings": [
        "Não generalize a regra para expressões masculinas como a pé."
      ],
      "check": [
        "Complete 'Saiu ___ pressas'. Resposta: às."
      ]
    },
    "Antes de verbo": {
      "theory": [
        "Verbos no infinitivo não admitem artigo feminino a como determinante. Por isso, a preposição a diante de verbo não recebe acento grave.",
        "Construções como começar a estudar e disposto a colaborar apresentam apenas preposição. A forma nominal do verbo não altera essa regra.",
        "É importante identificar se a palavra seguinte é efetivamente verbo ou substantivo. Um infinitivo substantivado pode receber artigo masculino, como o estudar."
      ],
      "worked": [
        "Começou a trabalhar: sem crase.",
        "Estamos dispostos a aprender: sem crase."
      ],
      "warnings": [
        "Não escreva à partir de na norma-padrão."
      ],
      "check": [
        "Corrija 'O curso começa à funcionar amanhã'. Resposta: O curso começa a funcionar amanhã."
      ]
    },
    "Antes de palavra masculina": {
      "theory": [
        "Em regra, não há crase antes de substantivo masculino porque o artigo correspondente é o, e não a. A combinação da preposição a com o artigo o resulta em ao.",
        "Uma exceção aparente ocorre quando se subentende uma expressão feminina, especialmente à moda de ou à maneira de, antes de nome masculino.",
        "A identificação da expressão elíptica depende do significado. Não se deve presumir uma locução feminina oculta em qualquer construção com palavra masculina."
      ],
      "worked": [
        "Foi a pé: sem crase.",
        "Preparou um bife à Oswaldo Aranha: à moda de Oswaldo Aranha."
      ],
      "warnings": [
        "Não escreva pagamento à prazo."
      ],
      "check": [
        "Corrija 'O produto foi vendido à prazo'. Resposta: O produto foi vendido a prazo."
      ]
    },
    "Antes de pronomes": {
      "theory": [
        "A maioria dos pronomes pessoais, indefinidos e de tratamento não admite artigo feminino imediatamente antes de si. Nessas construções, a preposição a não recebe acento grave.",
        "Há exceções conforme a possibilidade de artigo ou fusão com demonstrativo, como diante de senhora e em construções com a qual ou aquela.",
        "Pronomes possessivos femininos podem admitir artigo facultativo em determinados contextos. A análise deve considerar a função do pronome e a regência."
      ],
      "worked": [
        "Entreguei a ela: sem artigo.",
        "Referi-me à senhora: preposição mais artigo."
      ],
      "warnings": [
        "Não escreva à você."
      ],
      "check": [
        "Complete 'Enviei a mensagem ___ Vossa Excelência'. Resposta: a."
      ]
    },
    "Àquele, àquela e àquilo": {
      "theory": [
        "A preposição a pode fundir-se com a vogal inicial dos demonstrativos aquele, aquela e aquilo. O resultado é marcado pelo acento grave.",
        "Essa ocorrência não depende do gênero feminino do referente. Àquele é possível porque a fusão envolve a preposição e a vogal inicial do demonstrativo masculino.",
        "Para verificar a regência, substitua o demonstrativo por este, esta ou isto. Se a preposição permanecer, a fusão com aquele, aquela ou aquilo é pertinente."
      ],
      "worked": [
        "Referiu-se àquele assunto: referiu-se a este assunto.",
        "Não deu importância àquilo: não deu importância a isto."
      ],
      "warnings": [
        "Não coloque acento grave quando o verbo não exige preposição a."
      ],
      "check": [
        "Complete 'Conheço ___ pessoa', usando aquela. Resposta: aquela, sem crase."
      ]
    },
    "Crase facultativa": {
      "theory": [
        "A crase pode ser facultativa quando a preposição a é obrigatória, mas o emprego do artigo feminino é opcional. Isso ocorre em certos contextos com possessivos femininos singulares e nomes próprios femininos.",
        "Depois de até, a presença de uma segunda preposição a pode ser facultativa em construções de destino. Se houver essa preposição e artigo feminino, ocorre crase.",
        "A facultatividade depende da estrutura e da variedade de uso. Não se aplica automaticamente a qualquer possessivo, nome próprio ou expressão iniciada por até."
      ],
      "worked": [
        "Entreguei o livro a minha irmã ou à minha irmã.",
        "Caminhou até a praça ou até à praça."
      ],
      "warnings": [
        "Não confunda crase facultativa com ausência da preposição exigida pelo verbo."
      ],
      "check": [
        "Apresente duas formas aceitas para 'Referiu-se a sua professora'. Resposta: a sua professora e à sua professora."
      ]
    },
    "Revisão integrada de crase": {
      "theory": [
        "A revisão começa pela identificação do termo regente e da preposição exigida. Em seguida, examine se o termo seguinte admite artigo feminino ou demonstrativo compatível com a fusão.",
        "Verifique separadamente locuções convencionais, nomes geográficos, possessivos e construções com até. O teste do masculino auxilia nos casos em que a substituição preserva a estrutura.",
        "A decisão deve ser justificada pela composição sintática e pela convenção ortográfica. Em textos formais, revise também o plural e a presença de artigos definidos."
      ],
      "worked": [
        "Às oito horas: locução temporal; a partir das oito: preposição diante de verbo.",
        "Obedeceu à regra, mas ignorou a orientação: apenas obedecer exige a."
      ],
      "warnings": [
        "Não aplique crase por mera proximidade de uma palavra feminina."
      ],
      "check": [
        "Corrija 'Fui a escola à pé e entreguei o trabalho à ela'. Resposta: Fui à escola a pé e entreguei o trabalho a ela."
      ]
    }
  },
  "Pontuação": {
    "Ponto-final e organização": {
      "theory": [
        "O ponto-final delimita períodos declarativos e organiza a progressão das informações. Sua função não se reduz à representação de uma pausa na fala.",
        "A divisão em períodos permite distribuir ideias principais e secundárias, evitando construções excessivamente longas. Cada período deve apresentar uma estrutura sintática completa no contexto.",
        "A mudança de período pode exigir a retomada explícita de referentes ou a inclusão de conectivos para preservar a coesão."
      ],
      "worked": [
        "A aula terminou. Os estudantes saíram: dois acontecimentos em períodos distintos.",
        "O resultado foi positivo. Entretanto, novos testes serão necessários: contraste preservado pelo conectivo."
      ],
      "warnings": [
        "Evite separar uma oração subordinada necessária de sua principal sem intenção estilística."
      ],
      "check": [
        "Pontue 'A prova terminou os alunos entregaram as folhas'. Resposta possível: A prova terminou. Os alunos entregaram as folhas."
      ]
    },
    "Vírgula em enumerações": {
      "theory": [
        "A vírgula separa elementos coordenados de uma enumeração quando não estão unidos por conjunção. Os elementos podem ser palavras, grupos nominais ou orações.",
        "Em enumerações simples, normalmente não se emprega vírgula antes do e que introduz o último elemento. Construções com repetição de conjunções ou intercalações podem seguir outras convenções.",
        "O paralelismo facilita a leitura: os itens devem apresentar funções equivalentes. Em enumerações complexas que já contêm vírgulas internas, o ponto e vírgula pode delimitar os grupos."
      ],
      "worked": [
        "Comprou livros, cadernos e lápis: enumeração nominal.",
        "Leu o texto, destacou as ideias e respondeu às questões: enumeração de ações."
      ],
      "warnings": [
        "Não separe por vírgula elementos que formam uma única unidade sintática."
      ],
      "check": [
        "Pontue 'Trouxe mapas revistas jornais e livros'. Resposta: Trouxe mapas, revistas, jornais e livros."
      ]
    },
    "Vírgula e vocativo": {
      "theory": [
        "O vocativo é um termo de chamamento dirigido ao interlocutor. Não integra o sujeito nem os complementos do verbo.",
        "Na escrita, deve ser isolado por vírgula ou vírgulas conforme sua posição inicial, medial ou final. Essa marcação pode distinguir o chamamento de outras funções sintáticas.",
        "Em diálogos e mensagens, a ausência da vírgula pode modificar a interpretação. Identifique quem fala, a quem se dirige e qual é a estrutura da oração."
      ],
      "worked": [
        "Ana, entregue o relatório: Ana é vocativo.",
        "Entregue, Ana, o relatório: vocativo intercalado."
      ],
      "warnings": [
        "Não confunda vocativo com sujeito expresso."
      ],
      "check": [
        "Pontue 'Professor posso entrar?'. Resposta: Professor, posso entrar?"
      ]
    },
    "Vírgula e aposto explicativo": {
      "theory": [
        "O aposto explicativo acrescenta informação sobre um termo nominal já identificado. Normalmente é isolado por vírgulas, travessões ou parênteses.",
        "O aposto especificativo, por sua vez, delimita ou identifica o referente e geralmente não recebe vírgulas, como em rio Amazonas.",
        "A distinção depende da relação entre os termos. Quando o aposto explicativo aparece no interior da oração, os dois limites da intercalação precisam ser marcados."
      ],
      "worked": [
        "Machado de Assis, escritor brasileiro, nasceu no Rio de Janeiro: aposto explicativo.",
        "O rio Amazonas atravessa uma extensa região: aposto especificativo."
      ],
      "warnings": [
        "Não use somente uma vírgula para abrir um aposto intercalado sem fechá-lo."
      ],
      "check": [
        "Pontue 'Brasília capital do Brasil foi inaugurada em 1960'. Resposta: Brasília, capital do Brasil, foi inaugurada em 1960."
      ]
    },
    "Vírgula e adjunto adverbial": {
      "theory": [
        "Adjuntos adverbiais expressam circunstâncias como tempo, lugar, modo e causa. Sua posição e extensão influenciam o emprego da vírgula.",
        "Adjuntos longos deslocados para o início da oração são normalmente separados por vírgula. Com adjuntos curtos antepostos, a vírgula pode ser facultativa, conforme a clareza e a ênfase.",
        "Adjuntos intercalados podem ser isolados por duas vírgulas. Na posição final habitual, a vírgula geralmente é dispensada, salvo razões específicas de sentido ou destaque."
      ],
      "worked": [
        "Durante a última semana de aulas, os alunos revisaram o conteúdo.",
        "Ontem estudamos ou Ontem, estudamos: duas possibilidades para adjunto curto."
      ],
      "warnings": [
        "Não estabeleça uma quantidade fixa de palavras como critério universal."
      ],
      "check": [
        "Pontue 'Após a conclusão de todas as atividades os estudantes saíram'. Resposta: Após a conclusão de todas as atividades, os estudantes saíram."
      ]
    },
    "Vírgula entre sujeito e verbo": {
      "theory": [
        "Na ordem sintática regular, não se emprega vírgula para separar diretamente o sujeito de seu verbo. A extensão do sujeito não altera essa regra.",
        "Também não se separa normalmente o verbo de seus complementos por vírgula. A pontuação deve respeitar as relações sintáticas fundamentais.",
        "Uma intercalação entre sujeito e verbo pode exigir duas vírgulas, sem que isso represente separação indevida dos constituintes. Identifique o segmento intercalado."
      ],
      "worked": [
        "Os resultados dos testes foram divulgados: sem vírgula.",
        "Os resultados, segundo a equipe, foram divulgados: intercalação isolada."
      ],
      "warnings": [
        "Não insira vírgula apenas porque o sujeito é longo."
      ],
      "check": [
        "Corrija 'A maioria dos participantes da pesquisa, respondeu ao formulário'. Resposta: A maioria dos participantes da pesquisa respondeu ao formulário."
      ]
    },
    "Vírgula e orações adjetivas": {
      "theory": [
        "Orações adjetivas restritivas delimitam o conjunto referido pelo antecedente e não são isoladas por vírgulas. Orações explicativas acrescentam informação sobre referente já identificado e são isoladas.",
        "A pontuação altera o alcance da afirmação. Uma oração restritiva seleciona um subconjunto; uma explicativa apresenta a propriedade como informação adicional sobre o conjunto referido.",
        "Para decidir, identifique o antecedente e interprete se a propriedade é necessária à delimitação do referente. Não escolha a pontuação apenas pela presença do pronome relativo."
      ],
      "worked": [
        "Os candidatos que estudaram passaram: referência restrita aos que estudaram.",
        "Os candidatos, que estudaram, passaram: informação adicional sobre todos os candidatos referidos."
      ],
      "warnings": [
        "Não trate as duas construções como semanticamente equivalentes."
      ],
      "check": [
        "Explique 'Os livros que estavam danificados foram retirados'. Resposta: somente os livros identificados como danificados são abrangidos pela afirmação."
      ]
    },
    "Ponto e vírgula": {
      "theory": [
        "O ponto e vírgula delimita segmentos relacionados dentro de um período, especialmente quando há enumerações complexas ou orações extensas.",
        "Pode separar grupos que já contêm vírgulas internas, tornando visível a hierarquia da enumeração. Também pode separar orações coordenadas cuja relação se deseja manter explícita.",
        "Sua escolha depende da organização sintática e discursiva. Não substitui automaticamente qualquer vírgula ou ponto-final."
      ],
      "worked": [
        "Participaram Ana, da direção; Paulo, da secretaria; e Clara, da biblioteca.",
        "A primeira etapa terminou; a segunda ainda depende de aprovação."
      ],
      "warnings": [
        "Não empregue ponto e vírgula entre verbo e objeto apenas para produzir uma pausa."
      ],
      "check": [
        "Pontue 'Vieram Ana de Recife Paulo de Salvador e Clara de Natal'. Resposta possível: Vieram Ana, de Recife; Paulo, de Salvador; e Clara, de Natal."
      ]
    },
    "Dois-pontos, travessão e aspas": {
      "theory": [
        "Os dois-pontos introduzem frequentemente explicações, enumerações e citações anunciadas. A relação entre o segmento introdutório e o conteúdo seguinte deve ser clara.",
        "O travessão pode marcar fala direta ou delimitar uma intercalação. As aspas delimitam citações, palavras mencionadas como objetos de análise e determinados usos especiais.",
        "A escolha dos sinais depende do gênero textual e da intenção comunicativa. Em citações, preserve a distinção entre a voz do autor e a voz citada."
      ],
      "worked": [
        "Precisamos de três itens: papel, lápis e régua.",
        "A professora afirmou: “A revisão será amanhã.”"
      ],
      "warnings": [
        "Não utilize aspas para atribuir a alguém uma fala não comprovada."
      ],
      "check": [
        "Pontue 'O aviso dizia entrada proibida'. Resposta possível: O aviso dizia: “Entrada proibida.”"
      ]
    },
    "Revisão de pontuação": {
      "theory": [
        "A revisão começa pela delimitação dos períodos e pela identificação de sujeitos, verbos, complementos e orações. Depois são examinados os elementos deslocados ou intercalados.",
        "Verifique enumerações, vocativos, apostos e relações entre orações. A pontuação deve preservar tanto a estrutura sintática quanto o sentido pretendido.",
        "Leia novamente o texto para avaliar clareza, progressão e possíveis ambiguidades. A leitura em voz alta auxilia na revisão, mas não substitui os critérios gramaticais."
      ],
      "worked": [
        "Alunos, entreguem os trabalhos: vocativo isolado.",
        "Os trabalhos, que estavam completos, foram avaliados: oração explicativa intercalada."
      ],
      "warnings": [
        "Não fundamente todas as decisões exclusivamente em pausas da fala."
      ],
      "check": [
        "Pontue 'Durante a reunião Ana apresentou os resultados mas o diretor solicitou revisão'. Resposta: Durante a reunião, Ana apresentou os resultados, mas o diretor solicitou revisão."
      ]
    }
  },
  "Colocação pronominal": {
    "Pronomes átonos e posições": {
      "theory": [
        "Pronomes oblíquos átonos como me, te, se, o, a, lhe e nos associam-se ao verbo e desempenham funções sintáticas distintas.",
        "Próclise é a posição anterior ao verbo; ênclise, a posterior; mesóclise, a inserção entre o radical verbal e a terminação do futuro.",
        "A colocação depende da estrutura sintática e do registro. A tradição normativa escrita apresenta convenções diferentes de muitos usos espontâneos brasileiros."
      ],
      "worked": [
        "Não me avisou: próclise.",
        "Avisou-me: ênclise."
      ],
      "warnings": [
        "Não confunda posição do pronome com sua função sintática."
      ],
      "check": [
        "Classifique 'Dir-lhe-ei'. Resposta: mesóclise."
      ]
    },
    "Próclise com negação": {
      "theory": [
        "Palavras negativas como não, nunca e jamais favorecem a próclise na norma-padrão quando integram a mesma oração do verbo.",
        "O pronome aparece antes do verbo ao qual se associa. A negação deve efetivamente incidir sobre a construção verbal analisada.",
        "Em locuções verbais, existem possibilidades adicionais de colocação. Convém distinguir essas construções dos casos com um único verbo."
      ],
      "worked": [
        "Não me disseram a verdade.",
        "Nunca se esqueceu do compromisso."
      ],
      "warnings": [
        "Evite 'Não disseram-me' na escrita formal."
      ],
      "check": [
        "Corrija 'Jamais contou-me isso'. Resposta: Jamais me contou isso."
      ]
    },
    "Próclise com relativos": {
      "theory": [
        "Pronomes relativos introduzem orações subordinadas adjetivas e favorecem a próclise na norma-padrão.",
        "Identifique o verbo da oração relativa e o pronome átono associado a ele. O relativo pode exercer função sintática diferente da desempenhada pelo pronome átono.",
        "A presença de um antecedente ajuda a distinguir o relativo que da conjunção integrante. Ambos podem introduzir contextos de próclise."
      ],
      "worked": [
        "O aluno que me ajudou chegou.",
        "A pessoa a quem se referiu saiu."
      ],
      "warnings": [
        "Não desloque o pronome para depois do verbo em uma relativa formal simples."
      ],
      "check": [
        "Corrija 'O livro que entregaram-me chegou'. Resposta: O livro que me entregaram chegou."
      ]
    },
    "Próclise com conjunções subordinativas": {
      "theory": [
        "Conjunções subordinativas introduzem orações dependentes e geralmente determinam próclise na norma-padrão.",
        "Conectivos como quando, embora, se e porque podem estabelecer relações temporais, concessivas, condicionais ou causais. O pronome átono precede o verbo da subordinada.",
        "Delimite a oração subordinada antes de aplicar a regra, pois a posição pronominal da oração principal pode seguir critérios diferentes."
      ],
      "worked": [
        "Quando me chamaram, entrei.",
        "Embora se esforçasse, não terminou."
      ],
      "warnings": [
        "Não estenda automaticamente a influência do conectivo ao verbo de outra oração."
      ],
      "check": [
        "Corrija 'Se avisarem-me, comparecerei'. Resposta: Se me avisarem, comparecerei."
      ]
    },
    "Ênclise em início de oração formal": {
      "theory": [
        "Na tradição normativa, evita-se iniciar uma oração independente com pronome oblíquo átono. A ênclise é uma solução quando não há fator de próclise.",
        "No português brasileiro falado e em textos informais, a próclise inicial é frequente e natural. A adequação depende do gênero e do registro solicitado.",
        "A regra formal não deve ser aplicada indiscriminadamente aos futuros do indicativo, que apresentam condições próprias para mesóclise ou próclise."
      ],
      "worked": [
        "Informaram-me sobre a reunião.",
        "Entregou-se o documento ao responsável."
      ],
      "warnings": [
        "Não trate a próclise inicial cotidiana como sinal de incapacidade linguística."
      ],
      "check": [
        "Reescreva formalmente 'Me avisaram ontem'. Resposta: Avisaram-me ontem."
      ]
    },
    "Ênclise com imperativo afirmativo": {
      "theory": [
        "No imperativo afirmativo, a tradição normativa geralmente posiciona o pronome átono depois do verbo.",
        "O imperativo negativo apresenta comportamento diferente, pois a palavra negativa favorece a próclise.",
        "A combinação com o pronome pode exigir alterações gráficas, sobretudo com o, a, os e as após formas terminadas em r, s ou z."
      ],
      "worked": [
        "Ajude-me com a tarefa.",
        "Não me interrompa: imperativo negativo."
      ],
      "warnings": [
        "Não aplique a ênclise afirmativa automaticamente ao imperativo negativo."
      ],
      "check": [
        "Reescreva 'Me explique o exercício' segundo a colocação tradicional. Resposta: Explique-me o exercício."
      ]
    },
    "Mesóclise com futuro": {
      "theory": [
        "A mesóclise ocorre tradicionalmente com o futuro do presente ou do pretérito do indicativo, quando não há fator que determine próclise.",
        "O pronome é inserido entre a base verbal e a terminação do futuro, com hífens. É uma construção característica de registros formais e hoje pouco frequente na fala brasileira.",
        "Quando existe palavra atrativa, emprega-se a próclise. A ênclise diretamente após a forma simples do futuro não corresponde à convenção tradicional."
      ],
      "worked": [
        "Enviar-lhe-ei o relatório.",
        "Não lhe enviarei o relatório: próclise por negação."
      ],
      "warnings": [
        "Não escreva 'Enviarei-lhe' em exercício de colocação tradicional."
      ],
      "check": [
        "Reescreva com mesóclise 'Eu lhe contaria a verdade', omitindo o sujeito. Resposta: Contar-lhe-ia a verdade."
      ]
    },
    "Colocação em locuções verbais": {
      "theory": [
        "Locuções verbais combinam um auxiliar e um verbo principal em forma nominal. A colocação do pronome admite possibilidades condicionadas pela estrutura e pelo registro.",
        "Com infinitivo ou gerúndio, pode ocorrer ênclise ao verbo principal ou colocação junto ao auxiliar, conforme a construção. Com particípio, não se emprega ênclise ao particípio na norma-padrão.",
        "Fatores de próclise influenciam a posição junto ao auxiliar. No português brasileiro, a posição entre os verbos sem hífen também é frequente."
      ],
      "worked": [
        "Quero ajudá-lo: ênclise ao infinitivo.",
        "Não me tinham avisado: próclise ao auxiliar."
      ],
      "warnings": [
        "Evite 'tinham avisado-me' na escrita formal."
      ],
      "check": [
        "Corrija 'Ela tinha explicado-me o assunto'. Resposta: Ela tinha-me explicado o assunto, ou Ela me tinha explicado o assunto."
      ]
    },
    "Variação entre fala e escrita": {
      "theory": [
        "A colocação pronominal varia entre registros, regiões e variedades do português. A próclise é particularmente produtiva no português brasileiro.",
        "A norma-padrão escolar conserva convenções de ênclise e mesóclise que podem divergir da fala cotidiana. Textos jurídicos, acadêmicos e informais apresentam diferentes expectativas.",
        "A competência linguística inclui reconhecer essas diferenças e adaptar a escrita à situação comunicativa, sem desvalorizar variedades legítimas."
      ],
      "worked": [
        "Me conta depois: uso coloquial brasileiro.",
        "Conte-me depois: colocação tradicional formal."
      ],
      "warnings": [
        "Não confunda adequação de registro com superioridade de uma variedade."
      ],
      "check": [
        "Adapte 'Me informe o horário' ao padrão tradicional formal. Resposta: Informe-me o horário."
      ]
    },
    "Revisão de colocação pronominal": {
      "theory": [
        "Identifique o pronome átono, o verbo associado e os limites da oração. Em seguida, verifique palavras negativas, relativos e conjunções subordinativas.",
        "Observe o tempo e o modo verbal, especialmente futuros simples e imperativos. Nas locuções, examine a forma nominal do verbo principal e as alternativas normativas.",
        "Revise também hífens e alterações na forma dos pronomes. A escolha deve considerar o gênero textual e a convenção exigida pela atividade."
      ],
      "worked": [
        "Não se preocupe: próclise por negação.",
        "Entregar-lhe-ei o documento: mesóclise no futuro sem fator atrativo."
      ],
      "warnings": [
        "Não aplique uma regra única a todos os contextos."
      ],
      "check": [
        "Corrija 'Nunca disseram-me a verdade; explique-me o motivo'. Resposta: Nunca me disseram a verdade; explique-me o motivo."
      ]
    }
  },
  "Semântica": {
    "Significado e contexto": {
      "theory": [
        "O significado de uma palavra depende de suas possibilidades lexicais e da situação em que é empregada. O contexto verbal e a situação comunicativa ajudam a selecionar a interpretação pertinente.",
        "Elementos como o gênero textual, os interlocutores e o assunto fornecem pistas para interpretar expressões que isoladamente admitem diferentes leituras.",
        "A análise semântica deve distinguir o significado convencional das inferências produzidas em determinado contexto. Uma interpretação precisa ser sustentada por evidências textuais."
      ],
      "worked": [
        "A raiz da planta absorve água: sentido botânico.",
        "A raiz do problema é financeira: origem ou causa."
      ],
      "warnings": [
        "Não escolha automaticamente a primeira definição do dicionário."
      ],
      "check": [
        "Interprete 'A rede caiu' em uma aula online. Resposta: houve interrupção da conexão, conforme o contexto."
      ]
    },
    "Denotação e conotação": {
      "theory": [
        "Denotação corresponde ao emprego de uma expressão em seu sentido referencial convencional. Conotação envolve associações expressivas, culturais ou figuradas ativadas pelo contexto.",
        "Um mesmo termo pode apresentar usos denotativos e conotativos. A escolha contribui para produzir efeitos como valorização, crítica ou intensidade.",
        "Textos científicos tendem a privilegiar precisão referencial, enquanto textos literários e publicitários frequentemente exploram associações. Essa distinção não é absoluta."
      ],
      "worked": [
        "A pedra caiu no chão: sentido literal.",
        "Ele tem um coração de pedra: expressão figurada de insensibilidade."
      ],
      "warnings": [
        "Não suponha que toda expressão conotativa seja necessariamente poética."
      ],
      "check": [
        "Classifique 'A notícia foi um balde de água fria'. Resposta: conotação, indicando frustração."
      ]
    },
    "Sinonímia contextual": {
      "theory": [
        "Sinonímia é a relação de proximidade de significado entre expressões. A equivalência costuma ser parcial e dependente do contexto.",
        "Palavras próximas podem diferir em intensidade, registro, avaliação ou combinações habituais. Substituir uma palavra exige verificar essas propriedades.",
        "A sinonímia contextual contribui para a coesão lexical, mas a substituição não deve modificar informações essenciais nem introduzir ambiguidades."
      ],
      "worked": [
        "Iniciar e começar são próximos em iniciar uma reunião.",
        "Casa e residência podem designar o mesmo imóvel, mas diferem em registro."
      ],
      "warnings": [
        "Não trate todos os sinônimos de dicionário como intercambiáveis."
      ],
      "check": [
        "Substitua 'O prazo terminou' sem mudar o sentido central. Resposta possível: O prazo acabou."
      ]
    },
    "Antonímia": {
      "theory": [
        "Antonímia estabelece oposição semântica entre expressões. A oposição pode ser gradual, complementar ou relacional.",
        "Pares graduais, como quente e frio, admitem estados intermediários. Pares complementares, em contextos específicos, dividem possibilidades; pares relacionais descrevem perspectivas inversas de uma relação.",
        "A oposição depende da acepção ativada. Uma palavra polissêmica pode apresentar antônimos diferentes em construções distintas."
      ],
      "worked": [
        "Alto e baixo: oposição gradual de altura.",
        "Comprar e vender: perspectivas inversas de uma transação."
      ],
      "warnings": [
        "Não confunda ausência de uma propriedade com seu extremo oposto."
      ],
      "check": [
        "Qual é o antônimo contextual de leve em 'uma mala leve'? Resposta: pesada."
      ]
    },
    "Polissemia": {
      "theory": [
        "Polissemia é a existência de sentidos relacionados associados a uma mesma unidade lexical. Esses sentidos podem surgir por extensão metafórica ou metonímica.",
        "O contexto seleciona a acepção pertinente. A relação entre sentidos permite distinguir muitos casos de polissemia de casos de homonímia.",
        "A fronteira entre polissemia e homonímia pode depender de critérios históricos e lexicográficos. Em atividades escolares, examine a conexão semântica entre as acepções."
      ],
      "worked": [
        "Cabeça do corpo e cabeça da equipe: extensão para liderança.",
        "Braço humano e braço de uma cadeira: semelhança funcional ou formal."
      ],
      "warnings": [
        "Não classifique toda coincidência gráfica como polissemia."
      ],
      "check": [
        "Explique 'pé da mesa' e 'pé humano'. Resposta: sentidos relacionados pela ideia de apoio, exemplo de polissemia."
      ]
    },
    "Homonímia": {
      "theory": [
        "Homonímia ocorre quando unidades lexicais distintas apresentam coincidência de forma escrita, sonora ou ambas, sem relação semântica relevante na análise adotada.",
        "Homófonos compartilham pronúncia; homógrafos compartilham grafia. Homônimos perfeitos compartilham grafia e pronúncia.",
        "O contexto e a classe gramatical auxiliam na identificação da unidade lexical. A origem histórica pode esclarecer casos cuja classificação não é evidente."
      ],
      "worked": [
        "Sessão e seção: homófonos na pronúncia brasileira usual.",
        "Manga da camisa e manga fruta: homônimos de mesma grafia e pronúncia."
      ],
      "warnings": [
        "Não confunda homonímia com mera semelhança entre palavras."
      ],
      "check": [
        "Classifique cela e sela na pronúncia usual. Resposta: homófonos com grafias distintas."
      ]
    },
    "Paronímia": {
      "theory": [
        "Parônimos são palavras semelhantes na forma gráfica ou sonora, mas com significados distintos. A proximidade formal pode provocar trocas indevidas.",
        "A revisão deve considerar a acepção exigida pelo contexto e as combinações lexicais habituais. Consultar um dicionário é útil quando a distinção não é familiar.",
        "Em textos técnicos e administrativos, confundir parônimos pode alterar instruções ou informações relevantes. Aprenda cada termo associado a exemplos de uso."
      ],
      "worked": [
        "Ratificar significa confirmar; retificar significa corrigir.",
        "Descrição apresenta características; discrição indica reserva ou prudência."
      ],
      "warnings": [
        "Não escolha uma palavra apenas pela semelhança sonora."
      ],
      "check": [
        "Complete 'Foi necessário ___ o erro no cadastro'. Resposta: retificar."
      ]
    },
    "Ambiguidade lexical e sintática": {
      "theory": [
        "Ambiguidade lexical ocorre quando uma palavra admite mais de uma interpretação pertinente. Ambiguidade sintática decorre de diferentes possibilidades de organização dos constituintes.",
        "A ambiguidade pode ser intencional em humor e literatura ou indesejada em instruções e textos informativos. O contexto pode eliminar uma das leituras.",
        "Para revisar, formule as interpretações possíveis e altere o vocabulário ou a ordem dos constituintes de modo a explicitar o sentido pretendido."
      ],
      "worked": [
        "O banco estava fechado: instituição ou assento, conforme contexto.",
        "Vi o rapaz com o binóculo: o instrumento pode pertencer ao observador ou ao rapaz."
      ],
      "warnings": [
        "Não confunda ambiguidade com qualquer informação incompleta."
      ],
      "check": [
        "Reescreva 'Vi o rapaz com o binóculo' indicando o instrumento do observador. Resposta: Usando o binóculo, vi o rapaz."
      ]
    },
    "Pressupostos e implícitos": {
      "theory": [
        "Pressupostos são informações apresentadas como já admitidas por determinadas construções linguísticas. Verbos de mudança de estado e expressões iterativas podem ativá-los.",
        "Implicaturas são inferências que dependem do contexto e de expectativas comunicativas, sem necessariamente constituírem conteúdo explicitamente afirmado.",
        "A negação pode ajudar a identificar pressupostos que permanecem mesmo quando a afirmação principal é negada. Inferências contextuais, por sua vez, podem ser canceláveis."
      ],
      "worked": [
        "Ela voltou a estudar: pressupõe que estudava antes.",
        "Está frio aqui, dito perto de uma janela aberta, pode sugerir um pedido para fechá-la."
      ],
      "warnings": [
        "Não apresente uma inferência contextual como fato explicitamente declarado."
      ],
      "check": [
        "Identifique o pressuposto de 'Pedro parou de fumar'. Resposta: Pedro fumava anteriormente."
      ]
    },
    "Revisão de relações de sentido": {
      "theory": [
        "A revisão semântica integra significado contextual, relações lexicais, linguagem figurada e informações implícitas. Comece pela leitura integral do enunciado.",
        "Compare interpretações possíveis com as pistas linguísticas disponíveis. Distinga oposição, proximidade de sentido, coincidência formal e extensão semântica.",
        "Em questões de interpretação, justifique a resposta com elementos do texto. Evite atribuir ao autor intenções que não possam ser sustentadas pela passagem analisada."
      ],
      "worked": [
        "A empresa cresceu: expansão econômica, não necessariamente aumento físico.",
        "Ela ainda trabalha aqui: ainda sugere continuidade de uma situação anterior."
      ],
      "warnings": [
        "Não confunda interpretação plausível com conclusão obrigatória."
      ],
      "check": [
        "Analise 'O diretor ratificou a decisão'. Resposta: confirmou a decisão; retificar significaria corrigi-la."
      ]
    }
  },
  "Figuras de linguagem": {
    "Linguagem figurada e efeitos de sentido": {
      "theory": [
        "A linguagem figurada explora relações de semelhança, associação, contraste e intensidade para produzir sentidos que ultrapassam a leitura literal.",
        "As figuras de linguagem podem atuar no significado, na organização sintática ou na sonoridade. Sua identificação deve estar associada à interpretação do efeito produzido no contexto.",
        "Em textos publicitários, literários e cotidianos, uma mesma expressão pode cumprir funções diferentes. Analise o referente, a situação comunicativa e as pistas do enunciado antes de classificar a figura."
      ],
      "worked": [
        "A cidade acordou: atribuição de comportamento humano à cidade, sugerindo o início das atividades.",
        "Estou morrendo de fome: exagero que intensifica a sensação de fome."
      ],
      "warnings": [
        "Não basta nomear a figura sem explicar sua contribuição para o texto."
      ],
      "check": [
        "Interprete 'A esperança iluminou o caminho'. Resposta: a luz representa figuradamente orientação e perspectiva positiva."
      ]
    },
    "Metáfora": {
      "theory": [
        "A metáfora estabelece uma associação entre domínios de significado com base em uma semelhança percebida, sem necessariamente explicitar um conectivo comparativo.",
        "A interpretação exige identificar o elemento caracterizado e a propriedade transferida de outro domínio. A expressão pode destacar uma qualidade física, emocional ou abstrata.",
        "Metáforas podem ser convencionais ou inovadoras. Expressões cristalizadas são frequentes na comunicação cotidiana, enquanto construções literárias podem exigir interpretação mais elaborada."
      ],
      "worked": [
        "Aquele professor é uma enciclopédia: destaca seu amplo conhecimento.",
        "O tempo voa: representa figuradamente a percepção de passagem rápida do tempo."
      ],
      "warnings": [
        "Não interprete a identidade metafórica como equivalência literal entre os elementos."
      ],
      "check": [
        "Explique 'Sua voz era música'. Resposta: metáfora que associa a voz à musicalidade ou ao efeito agradável da música."
      ]
    },
    "Comparação ou símile": {
      "theory": [
        "A comparação figurada aproxima elementos de domínios diferentes mediante uma característica compartilhada, frequentemente explicitada por como, tal qual ou semelhante a.",
        "A estrutura comparativa permite identificar os dois elementos relacionados e a propriedade destacada. O efeito pode ser expressivo, descritivo ou argumentativo.",
        "Nem toda comparação constitui figura de linguagem: comparações quantitativas ou literais podem apenas apresentar relações objetivas. O contexto determina se existe construção figurada."
      ],
      "worked": [
        "Correu como um raio: enfatiza a velocidade.",
        "O lago parecia um espelho: destaca a superfície lisa e reflexiva."
      ],
      "warnings": [
        "Não classifique automaticamente qualquer ocorrência de como como símile."
      ],
      "check": [
        "Transforme 'Ela é uma rocha' em comparação figurada. Resposta possível: Ela é firme como uma rocha."
      ]
    },
    "Metonímia": {
      "theory": [
        "A metonímia substitui uma expressão por outra associada a ela por uma relação de contiguidade, como autor e obra, recipiente e conteúdo ou instituição e seus representantes.",
        "Ao contrário da metáfora, a associação metonímica não depende principalmente de semelhança. Ela se apoia em uma conexão reconhecível entre referentes.",
        "A interpretação recupera o referente pretendido a partir do contexto. A metonímia pode condensar informações e destacar determinados aspectos de uma situação."
      ],
      "worked": [
        "Li Machado de Assis: li uma obra do autor.",
        "Bebeu dois copos de água: copos indica a quantidade de conteúdo."
      ],
      "warnings": [
        "Não confunda associação entre referentes com comparação por semelhança."
      ],
      "check": [
        "Explique 'O estádio aplaudiu'. Resposta: o local representa metonimicamente o público presente."
      ]
    },
    "Personificação": {
      "theory": [
        "A personificação, também chamada prosopopeia, atribui características ou comportamentos humanos a seres não humanos, objetos ou conceitos abstratos.",
        "Essa atribuição pode criar imagens expressivas, aproximar o leitor de fenômenos naturais ou representar sentimentos por meio de elementos concretos.",
        "A identificação depende da propriedade atribuída. Nem toda ação de um animal ou objeto constitui personificação: é preciso reconhecer a projeção de uma característica humana."
      ],
      "worked": [
        "O vento sussurrava entre as árvores: atribuição de comportamento humano ao vento.",
        "A saudade bateu à porta: conceito abstrato apresentado como visitante."
      ],
      "warnings": [
        "Não classifique um comportamento natural de um animal como personificação apenas por envolver um verbo de ação."
      ],
      "check": [
        "Identifique a figura em 'As estrelas sorriam no céu'. Resposta: personificação, pela atribuição de sorriso às estrelas."
      ]
    },
    "Hipérbole e eufemismo": {
      "theory": [
        "A hipérbole intensifica uma ideia mediante exagero expressivo, sem exigir que o leitor interprete literalmente a quantidade ou intensidade apresentada.",
        "O eufemismo suaviza uma informação considerada desagradável, delicada ou socialmente sensível. Pode expressar cortesia, mas também atenuar responsabilidades em determinados discursos.",
        "As duas figuras modificam a intensidade percebida do enunciado em direções diferentes. A análise deve considerar o contexto e a intenção comunicativa sustentada pelo texto."
      ],
      "worked": [
        "Esperei uma eternidade: hipérbole que enfatiza a demora.",
        "Ele faleceu: formulação eufemística em relação a morreu, conforme o contexto."
      ],
      "warnings": [
        "Não confunda exagero figurado com informação quantitativa comprovada."
      ],
      "check": [
        "Classifique 'Já expliquei isso mil vezes'. Resposta: hipérbole que intensifica a repetição."
      ]
    },
    "Ironia": {
      "theory": [
        "A ironia produz um contraste entre o conteúdo aparentemente expresso e o sentido sugerido pelo contexto. Pode manifestar crítica, humor ou distanciamento.",
        "Sua interpretação depende de pistas como contradições, circunstâncias, escolhas lexicais e, na fala, entonação. A leitura literal isolada pode não revelar o efeito irônico.",
        "Nem toda ironia consiste em afirmar exatamente o contrário do que se pretende comunicar. O efeito pode surgir de uma discrepância mais ampla entre expectativa e realidade."
      ],
      "worked": [
        "Que pontualidade!, dito a alguém que chegou muito atrasado: crítica irônica.",
        "Excelente planejamento!, diante de uma atividade desorganizada: avaliação aparentemente positiva que sugere crítica."
      ],
      "warnings": [
        "Não atribua ironia sem evidências contextuais."
      ],
      "check": [
        "Interprete 'Que dia perfeito!', dito após sucessivos contratempos. Resposta: possível ironia que expressa insatisfação."
      ]
    },
    "Antítese e paradoxo": {
      "theory": [
        "A antítese aproxima ideias ou palavras opostas para destacar um contraste. Os elementos podem coexistir sem produzir contradição lógica.",
        "O paradoxo reúne ideias aparentemente incompatíveis em uma construção que pode adquirir sentido figurado ou reflexivo quando interpretada no contexto.",
        "A distinção depende da relação entre os termos. A mera presença de antônimos não caracteriza necessariamente paradoxo; examine se há incompatibilidade aparente na proposição."
      ],
      "worked": [
        "Entre risos e lágrimas, terminou a cerimônia: antítese.",
        "O silêncio gritava: paradoxo associado à personificação, sugerindo intensidade expressiva da ausência de fala."
      ],
      "warnings": [
        "Não trate qualquer contraste como contradição paradoxal."
      ],
      "check": [
        "Classifique 'Quanto mais aprendo, mais percebo que sei pouco'. Resposta: formulação paradoxal aparente que expressa consciência dos limites do conhecimento."
      ]
    },
    "Aliteração, assonância e onomatopeia": {
      "theory": [
        "A aliteração explora a repetição expressiva de sons consonantais. A assonância explora a recorrência de sons vocálicos.",
        "A onomatopeia representa ou evoca sons por meio de formas linguísticas, como ruídos, batidas e vocalizações. Sua realização varia conforme a língua e a convenção escrita.",
        "As figuras sonoras podem produzir ritmo, reforçar imagens ou contribuir para a musicalidade. A análise considera os fonemas efetivamente pronunciados, não apenas letras repetidas."
      ],
      "worked": [
        "O rato roeu a roupa: repetição expressiva de sons consonantais.",
        "Tic-tac: representação convencional do som de um relógio."
      ],
      "warnings": [
        "Não confunda repetição gráfica com repetição sonora quando as letras têm pronúncias diferentes."
      ],
      "check": [
        "Identifique a figura em 'A mala clara balança na sala'. Resposta: assonância pela recorrência expressiva do som vocálico a."
      ]
    },
    "Revisão integrada de figuras": {
      "theory": [
        "A análise integrada começa pela distinção entre sentido literal e figurado. Identifique os elementos relacionados e determine se a relação envolve semelhança, contiguidade, contraste, intensidade ou sonoridade.",
        "Uma passagem pode apresentar mais de uma figura simultaneamente. A classificação deve reconhecer os mecanismos presentes e priorizar aquele relevante para a pergunta.",
        "Em questões interpretativas, fundamente a resposta em palavras do texto e explique o efeito de sentido. Evite limitar a análise à memorização de definições."
      ],
      "worked": [
        "A notícia caiu como uma bomba: comparação figurada que destaca o impacto.",
        "A floresta chorava sob a chuva: personificação que pode sugerir tristeza."
      ],
      "warnings": [
        "Não force uma classificação exclusiva quando mecanismos figurativos coexistem."
      ],
      "check": [
        "Analise 'Li Camões enquanto o vento cantava'. Resposta: metonímia em li Camões e personificação em o vento cantava."
      ]
    }
  },
  "Coesão e coerência": {
    "Coesão e coerência: diferenças": {
      "theory": [
        "A coesão corresponde aos mecanismos linguísticos que estabelecem ligações entre segmentos do texto, como pronomes, conectivos e retomadas lexicais.",
        "A coerência diz respeito à construção de sentido global, considerando a compatibilidade das informações, a situação comunicativa e os conhecimentos mobilizados pelo leitor.",
        "Um texto pode apresentar conectivos adequados formalmente e ainda conter contradições. A revisão deve avaliar tanto as ligações locais quanto a unidade temática e lógica."
      ],
      "worked": [
        "Ana comprou um livro. Ela começou a leitura: coesão referencial.",
        "Chovia intensamente; por isso, o passeio foi cancelado: relação causal coerente."
      ],
      "warnings": [
        "Não confunda presença de conectivos com garantia de coerência."
      ],
      "check": [
        "Analise 'Estava sem dinheiro; portanto, comprou tudo à vista', sem contexto adicional. Resposta: há ligação formal, mas a conclusão não é sustentada pela premissa."
      ]
    },
    "Referência anafórica": {
      "theory": [
        "A anáfora retoma uma informação anteriormente apresentada no texto. Pode ser realizada por pronomes, expressões nominais ou outros mecanismos referenciais.",
        "A retomada permite manter o referente acessível sem repetir integralmente sua denominação. O leitor precisa identificar um antecedente compatível com a expressão utilizada.",
        "A concordância e a continuidade temática auxiliam na identificação, mas não eliminam todas as ambiguidades. Quando existem vários antecedentes possíveis, explicitar o referente melhora a clareza."
      ],
      "worked": [
        "Lia comprou um caderno. Ela começou a escrever: ela retoma Lia.",
        "O relatório chegou. Esse documento será analisado: retomada nominal."
      ],
      "warnings": [
        "Evite pronomes com antecedentes concorrentes quando a interpretação precisa ser inequívoca."
      ],
      "check": [
        "Identifique a retomada em 'Os livros chegaram. Eles serão catalogados'. Resposta: eles retoma os livros."
      ]
    },
    "Referência catafórica": {
      "theory": [
        "A catáfora antecipa uma informação que será apresentada posteriormente. O leitor interpreta a expressão inicial plenamente após encontrar o segmento anunciado.",
        "Pronomes demonstrativos e expressões como o seguinte podem introduzir informações posteriores. A pontuação frequentemente auxilia na delimitação do conteúdo antecipado.",
        "O mecanismo pode organizar explicações, enumerações e argumentos. A informação anunciada deve aparecer de modo suficientemente claro para completar a referência."
      ],
      "worked": [
        "Só desejo isto: tranquilidade. Isto antecipa tranquilidade.",
        "O problema era o seguinte: faltavam recursos. A expressão anuncia a explicação."
      ],
      "warnings": [
        "Não confunda antecipação catafórica com retomada de informação anterior."
      ],
      "check": [
        "Identifique a catáfora em 'Lembre-se disto: revise antes de entregar'. Resposta: disto antecipa a recomendação seguinte."
      ]
    },
    "Substituição lexical": {
      "theory": [
        "A substituição lexical retoma referentes por palavras ou expressões relacionadas semanticamente, contribuindo para a continuidade textual.",
        "Sinônimos contextuais, hiperônimos e descrições podem realizar essa função. Um hiperônimo apresenta uma categoria mais abrangente, como animal em relação a cachorro.",
        "A escolha da expressão deve preservar a identidade do referente e o sentido pertinente. Variações lexicais podem acrescentar avaliações ou alterar o nível de especificidade."
      ],
      "worked": [
        "O cachorro fugiu. O animal foi encontrado: retomada por hiperônimo.",
        "A pesquisadora apresentou o estudo. A cientista explicou os resultados: retomada descritiva."
      ],
      "warnings": [
        "Não substitua termos técnicos por palavras imprecisas apenas para evitar repetição."
      ],
      "check": [
        "Retome 'bicicleta' por um hiperônimo. Resposta possível: veículo."
      ]
    },
    "Elipse e repetição funcional": {
      "theory": [
        "A elipse consiste na omissão de um elemento recuperável pela estrutura ou pelo contexto. A omissão pode evitar redundância sem prejudicar a compreensão.",
        "A repetição funcional mantém referentes ou conceitos em destaque, especialmente quando a precisão terminológica é importante. Nem toda repetição constitui defeito de estilo.",
        "A revisão deve equilibrar economia e clareza. Quando a omissão cria dúvida sobre o sujeito, o objeto ou outra informação, a explicitação pode ser preferível."
      ],
      "worked": [
        "Ana estudou física; Pedro, química: elipse de estudou.",
        "A água é essencial. A água também participa da regulação térmica: repetição temática."
      ],
      "warnings": [
        "Não elimine palavras cuja recuperação pelo leitor seja incerta."
      ],
      "check": [
        "Identifique o termo omitido em 'Lia comprou pão; Rui, leite'. Resposta: comprou."
      ]
    },
    "Conectivos de causa e consequência": {
      "theory": [
        "Conectivos causais introduzem motivos ou condições explicativas de acontecimentos. Entre eles estão porque, visto que e uma vez que, conforme o contexto.",
        "Conectivos consecutivos e conclusivos apresentam efeitos ou conclusões, mas essas relações não são necessariamente equivalentes: um efeito é um acontecimento decorrente de outro; uma conclusão resulta de uma inferência.",
        "A escolha deve refletir a direção da relação lógica. Verifique qual informação funciona como causa, qual constitui efeito e se há evidência suficiente para estabelecer essa conexão."
      ],
      "worked": [
        "O jogo foi cancelado porque choveu: causa introduzida por porque.",
        "Choveu tanto que a rua alagou: consequência introduzida por que na construção correlativa."
      ],
      "warnings": [
        "Não apresente simples sucessão temporal como prova de causalidade."
      ],
      "check": [
        "Complete 'O equipamento falhou; ___, o teste foi interrompido'. Resposta possível: por isso."
      ]
    },
    "Conectivos de contraste e concessão": {
      "theory": [
        "Conectivos adversativos estabelecem oposição ou quebra de expectativa entre segmentos coordenados. Mas, porém e contudo são exemplos frequentes.",
        "Conectivos concessivos introduzem uma circunstância que poderia impedir determinado resultado, mas não o impede. Embora e ainda que são exemplos de conjunções concessivas.",
        "A reformulação entre contraste e concessão pode exigir mudança na estrutura e no modo verbal. Preserve a relação de sentido e a informação enfatizada."
      ],
      "worked": [
        "Estudou muito, mas não passou: contraste.",
        "Embora estivesse cansada, continuou estudando: concessão."
      ],
      "warnings": [
        "Não substitua embora por mas sem ajustar a estrutura sintática."
      ],
      "check": [
        "Reescreva 'Estava frio, mas saímos' com embora. Resposta: Embora estivesse frio, saímos."
      ]
    },
    "Progressão temática": {
      "theory": [
        "A progressão temática organiza a introdução de novas informações em relação ao assunto já estabelecido. Cada segmento deve contribuir para o desenvolvimento do texto.",
        "Uma estratégia consiste em retomar parte da informação anterior e acrescentar um dado novo. Outra mantém um tema constante enquanto desenvolve aspectos diferentes.",
        "Parágrafos podem organizar definição, explicação, evidência e conclusão. A ordem deve atender ao objetivo comunicativo e evitar mudanças bruscas de assunto."
      ],
      "worked": [
        "A fotossíntese produz açúcares. Esses açúcares armazenam energia química: retomada seguida de informação nova.",
        "Um parágrafo sobre transporte público pode desenvolver custo, acessibilidade e impacto ambiental sob um tema comum."
      ],
      "warnings": [
        "Não confunda repetição da mesma ideia com desenvolvimento temático."
      ],
      "check": [
        "Continue 'A leitura amplia o vocabulário' acrescentando informação relacionada. Resposta possível: Esse repertório facilita a compreensão de textos complexos."
      ]
    },
    "Contradições e inferências": {
      "theory": [
        "Uma contradição ocorre quando informações incompatíveis são afirmadas sob as mesmas condições relevantes. Diferenças de tempo, perspectiva ou contexto podem explicar aparentes incompatibilidades.",
        "Inferências são conclusões construídas pelo leitor a partir de informações textuais e conhecimentos pertinentes. Algumas são fortemente sustentadas; outras permanecem apenas possíveis.",
        "A revisão exige distinguir o que foi afirmado, o que pode ser inferido e o que não possui sustentação suficiente. Essa distinção evita conclusões indevidas."
      ],
      "worked": [
        "A loja estava fechada às oito e aberta às dez: não há contradição, pois os horários diferem.",
        "O chão estava molhado: pode sugerir chuva, mas não comprova sua ocorrência."
      ],
      "warnings": [
        "Não transforme uma hipótese plausível em certeza textual."
      ],
      "check": [
        "Analise 'Todos entregaram a prova, mas dois alunos não a entregaram', no mesmo grupo e ocasião. Resposta: há contradição."
      ]
    },
    "Revisão de parágrafo": {
      "theory": [
        "A revisão de um parágrafo começa pela identificação de sua ideia central e da função de cada frase. Informações secundárias devem desenvolver ou sustentar o tema.",
        "Examine retomadas referenciais, conectivos, progressão e compatibilidade lógica. Corrija ambiguidades e elimine informações redundantes que não cumpram função relevante.",
        "Por fim, revise pontuação e concordância sem perder a unidade de sentido. Compare a versão inicial e a final para verificar se as alterações preservaram a intenção comunicativa."
      ],
      "worked": [
        "A biblioteca ampliou o acervo. Os novos livros atendem a diferentes disciplinas: continuidade temática.",
        "O transporte atrasou; por isso, a reunião começou mais tarde: relação explicitada."
      ],
      "warnings": [
        "Não acrescente conectivos artificialmente quando a relação entre ideias não está estabelecida."
      ],
      "check": [
        "Revise 'Ana entregou o trabalho. O trabalho estava completo. Ana recebeu a nota'. Resposta possível: Ana entregou o trabalho completo e recebeu a nota."
      ]
    }
  },
  "Gêneros textuais": {
    "Gênero textual e situação comunicativa": {
      "theory": [
        "Gêneros textuais são formas relativamente estáveis de comunicação, constituídas socialmente em função de objetivos, interlocutores e contextos de circulação.",
        "A identificação de um gênero considera sua finalidade, composição e estilo. Um mesmo gênero pode combinar sequências narrativas, descritivas, expositivas e argumentativas.",
        "Os gêneros se transformam com as práticas sociais e tecnologias. Uma notícia impressa e uma notícia digital compartilham funções, mas podem apresentar recursos composicionais distintos."
      ],
      "worked": [
        "Uma receita orienta o preparo de um alimento por meio de ingredientes e instruções.",
        "Uma carta de reclamação apresenta um problema e solicita providências a um destinatário."
      ],
      "warnings": [
        "Não confunda gênero textual com tipologia textual."
      ],
      "check": [
        "Identifique o gênero de um texto com ingredientes e modo de preparo. Resposta: receita culinária."
      ]
    },
    "Notícia": {
      "theory": [
        "A notícia informa sobre acontecimentos considerados relevantes para determinado público. Sua produção envolve seleção, verificação e contextualização de informações.",
        "O título sintetiza o acontecimento; o lide costuma apresentar informações essenciais, como o que aconteceu, quem participou, quando e onde. O desenvolvimento acrescenta circunstâncias e fontes.",
        "A objetividade jornalística exige distinguir fatos verificáveis, declarações atribuídas e interpretações. A organização das informações pode variar conforme o veículo e o acontecimento."
      ],
      "worked": [
        "Título fictício: Município inaugura biblioteca pública. O lide informa data, local e responsáveis.",
        "A frase 'Segundo a prefeitura, serão oferecidas oficinas' atribui a informação à fonte."
      ],
      "warnings": [
        "Não confunda uma declaração citada com um fato independentemente confirmado."
      ],
      "check": [
        "Qual a função do lide? Resposta: apresentar as informações essenciais do acontecimento."
      ]
    },
    "Reportagem": {
      "theory": [
        "A reportagem desenvolve um tema ou acontecimento com maior contextualização, investigação e diversidade de fontes. Pode combinar dados, entrevistas, descrições e explicações.",
        "Sua estrutura é flexível: títulos, subtítulos, fotografias, gráficos e relatos podem organizar diferentes dimensões do assunto. A abertura nem sempre segue o modelo tradicional do lide.",
        "A qualidade da reportagem depende da verificação das evidências, da atribuição das informações e da distinção entre testemunhos e conclusões sustentadas."
      ],
      "worked": [
        "Uma reportagem sobre evasão escolar pode combinar estatísticas, entrevistas com estudantes e análise de políticas públicas.",
        "Uma matéria sobre enchentes pode investigar causas ambientais e consequências sociais, além de relatar o evento."
      ],
      "warnings": [
        "Não defina reportagem apenas pelo comprimento do texto."
      ],
      "check": [
        "Diferencie notícia e reportagem. Resposta: a notícia prioriza informar o acontecimento; a reportagem tende a aprofundar seu contexto e desdobramentos."
      ]
    },
    "Artigo de opinião": {
      "theory": [
        "O artigo de opinião apresenta uma posição autoral sobre questão relevante e procura sustentá-la por meio de argumentos. Geralmente possui autoria identificada.",
        "A tese orienta a seleção de evidências, exemplos e justificativas. O desenvolvimento pode considerar posições contrárias e responder a elas sem distorcer seus fundamentos.",
        "A conclusão retoma ou desenvolve a posição defendida. A força argumentativa depende da pertinência das razões apresentadas, não apenas da intensidade das afirmações."
      ],
      "worked": [
        "Tese: bibliotecas públicas devem ampliar seus horários. Argumento: horários mais extensos favorecem trabalhadores que estudam à noite.",
        "Contra-argumento: a ampliação exige recursos; uma resposta pode propor implantação gradual."
      ],
      "warnings": [
        "Não confunda opinião pessoal sem justificativa com argumentação desenvolvida."
      ],
      "check": [
        "Identifique a tese em 'As escolas devem ampliar o acesso à leitura porque ele favorece a aprendizagem'. Resposta: as escolas devem ampliar o acesso à leitura."
      ]
    },
    "Editorial": {
      "theory": [
        "O editorial expressa uma posição institucional de um veículo de comunicação sobre determinado assunto. Diferencia-se do artigo de opinião pela responsabilidade enunciativa institucional.",
        "Sua composição frequentemente apresenta contextualização do problema, posicionamento, argumentos e conclusão. Pode defender medidas ou avaliar decisões de interesse coletivo.",
        "A leitura crítica deve identificar a instituição responsável, as evidências mobilizadas e os valores que orientam o posicionamento. Ausência de assinatura individual não implica neutralidade."
      ],
      "worked": [
        "Um jornal publica texto institucional defendendo melhorias no transporte público: exemplo de editorial.",
        "Um texto assinado por colaborador defendendo a mesma proposta pode ser artigo de opinião."
      ],
      "warnings": [
        "Não trate editorial como notícia neutra nem suponha que todo texto sem assinatura seja editorial."
      ],
      "check": [
        "Quem assume a posição de um editorial jornalístico? Resposta: o veículo ou sua direção editorial, institucionalmente."
      ]
    },
    "Crônica": {
      "theory": [
        "A crônica é um gênero frequentemente associado a situações cotidianas, observações e reflexões sobre a experiência social. Pode combinar recursos literários e jornalísticos.",
        "Sua linguagem pode ser coloquial, humorística, lírica ou crítica. Narradores, personagens e acontecimentos breves são recursos possíveis, mas não obrigatórios.",
        "O cotidiano pode funcionar como ponto de partida para uma reflexão mais ampla. A interpretação considera o tom, o ponto de vista e os efeitos produzidos pela seleção de detalhes."
      ],
      "worked": [
        "Uma crônica sobre uma fila de ônibus pode refletir sobre a pressa urbana.",
        "Uma cena doméstica pode servir de ponto de partida para discutir relações familiares."
      ],
      "warnings": [
        "Não suponha que toda crônica seja autobiográfica ou necessariamente humorística."
      ],
      "check": [
        "Explique por que um relato breve de uma cena cotidiana com reflexão pode ser crônica. Resposta: articula observação do cotidiano e elaboração expressiva ou reflexiva."
      ]
    },
    "Resenha": {
      "theory": [
        "A resenha apresenta e avalia uma obra, como livro, filme ou produção acadêmica. Combina contextualização, síntese e apreciação fundamentada.",
        "A síntese seleciona informações relevantes sem substituir integralmente a obra. A avaliação explicita critérios, como consistência argumentativa, composição narrativa ou adequação ao público.",
        "Uma resenha crítica distingue descrição e julgamento, sustentando avaliações com elementos da obra. Seu formato varia conforme a finalidade acadêmica, cultural ou jornalística."
      ],
      "worked": [
        "Uma resenha de romance apresenta sua premissa e avalia a construção das personagens.",
        "Uma resenha acadêmica sintetiza a tese de um livro e discute a consistência de suas evidências."
      ],
      "warnings": [
        "Não reduza a resenha a um resumo ou a uma nota sem justificativa."
      ],
      "check": [
        "Qual elemento diferencia uma resenha crítica de um resumo simples? Resposta: a avaliação fundamentada da obra."
      ]
    },
    "Entrevista": {
      "theory": [
        "A entrevista organiza uma interação comunicativa voltada à obtenção de informações, opiniões ou relatos de um entrevistado. Pode circular em texto, áudio ou vídeo.",
        "Perguntas abertas favorecem respostas desenvolvidas; perguntas fechadas podem esclarecer informações específicas. A preparação inclui pesquisa e organização de temas pertinentes.",
        "Na edição, é necessário preservar o sentido das declarações e identificar adequadamente os participantes. Uma resposta atribuída ao entrevistado não equivale automaticamente a uma informação verificada."
      ],
      "worked": [
        "Pergunta aberta: Quais dificuldades você encontrou durante a pesquisa?",
        "Pergunta fechada: O projeto começou em março?"
      ],
      "warnings": [
        "Não formule perguntas que pressupõem fatos não estabelecidos como se fossem verdadeiros."
      ],
      "check": [
        "Transforme 'Você gostou do projeto?' em pergunta aberta. Resposta possível: Como você avalia o projeto e por quê?"
      ]
    },
    "Carta aberta e manifesto": {
      "theory": [
        "A carta aberta dirige-se a um destinatário identificável, mas é publicada para alcançar uma audiência mais ampla. Pode apresentar reivindicações, críticas ou propostas.",
        "O manifesto declara publicamente princípios, posições ou objetivos, frequentemente associados a uma causa coletiva. Pode convocar adesão ou mobilização.",
        "Ambos podem utilizar argumentos e recursos persuasivos. A distinção considera a situação comunicativa, a forma de endereçamento e o propósito predominante."
      ],
      "worked": [
        "Carta aberta à direção escolar solicitando melhorias na biblioteca.",
        "Manifesto de um coletivo estudantil em defesa do acesso à cultura."
      ],
      "warnings": [
        "Não confunda publicação pública com ausência de destinatário específico."
      ],
      "check": [
        "Um texto público dirigido ao prefeito e solicitando providências caracteriza qual gênero? Resposta provável: carta aberta."
      ]
    },
    "Gêneros digitais e revisão": {
      "theory": [
        "Gêneros digitais desenvolvem-se em ambientes mediados por tecnologias, como fóruns, blogs, publicações em redes sociais e mensagens instantâneas.",
        "A multimodalidade permite combinar escrita, imagem, áudio, vídeo e hiperlinks. A interação, a circulação e a possibilidade de atualização influenciam a composição dos textos.",
        "Para identificar um gênero, examine finalidade, interlocutores, suporte e organização. O meio digital não elimina as diferenças entre notícia, opinião, publicidade e outras práticas comunicativas."
      ],
      "worked": [
        "Uma publicação de divulgação científica pode combinar explicação breve, infográfico e referência.",
        "Um comentário em fórum responde a uma discussão e pode apresentar argumentos ou dúvidas."
      ],
      "warnings": [
        "Não classifique todo texto publicado na internet como um único gênero."
      ],
      "check": [
        "Diferencie uma notícia digital de um comentário de leitor. Resposta: a notícia informa acontecimentos; o comentário reage ou contribui para uma discussão."
      ]
    }
  },
  "Tipologia textual": {
    "Tipos textuais e gêneros": {
      "theory": [
        "Tipos textuais são categorias de organização linguística definidas por propriedades predominantes, como narrar acontecimentos, descrever características, expor conhecimentos, argumentar ou orientar ações.",
        "Gêneros são práticas comunicativas socialmente reconhecidas, como notícia, receita e artigo de opinião. Um gênero pode reunir várias sequências tipológicas, conforme sua finalidade.",
        "Para identificar a sequência predominante, examine a função dos segmentos, os tempos verbais, os conectivos e a organização das informações. O suporte de publicação não determina sozinho a tipologia."
      ],
      "worked": [
        "Uma receita é um gênero predominantemente injuntivo, embora possa conter descrições.",
        "Uma reportagem pode combinar exposição de dados e narração de acontecimentos."
      ],
      "warnings": [
        "Não confunda gênero socialmente reconhecido com categoria de organização textual."
      ],
      "check": [
        "Classifique a sequência 'Misture os ingredientes e leve ao forno'. Resposta: injuntiva."
      ]
    },
    "Narração: enredo e acontecimentos": {
      "theory": [
        "A narração organiza acontecimentos envolvendo personagens ou agentes em determinado tempo e espaço. O enredo estabelece relações entre eventos, podendo incluir conflitos e transformações.",
        "Uma narrativa pode apresentar situação inicial, complicação, desenvolvimento e desfecho, mas essa estrutura não é obrigatória. Narrativas experimentais podem alterar a ordem ou deixar conflitos sem resolução.",
        "Os verbos de ação e marcadores temporais contribuem para a progressão narrativa. A interpretação deve distinguir a sucessão dos fatos da ordem em que o narrador decide apresentá-los."
      ],
      "worked": [
        "Lia perdeu o ônibus, procurou outra rota e chegou à escola: sequência de acontecimentos.",
        "Uma narrativa pode começar pelo desfecho e recuperar posteriormente suas causas."
      ],
      "warnings": [
        "Não considere toda narrativa necessariamente fictícia."
      ],
      "check": [
        "Identifique a complicação em 'Rui saiu cedo, mas perdeu a chave e precisou voltar'. Resposta: a perda da chave."
      ]
    },
    "Narrador e foco narrativo": {
      "theory": [
        "O narrador é a instância textual que apresenta os acontecimentos. Não deve ser automaticamente identificado com o autor real, mesmo quando emprega a primeira pessoa.",
        "O foco narrativo diz respeito à perspectiva pela qual as informações são apresentadas. Um narrador pode participar da história ou narrá-la externamente, com diferentes graus de acesso aos pensamentos das personagens.",
        "A análise considera marcas de pessoa gramatical, limites do conhecimento e avaliações do narrador. A terceira pessoa, por si só, não garante onisciência."
      ],
      "worked": [
        "Entrei na sala e senti medo: narrador participante em primeira pessoa.",
        "Lia entrou na sala; ninguém sabia o que pensava: terceira pessoa sem acesso explícito à interioridade."
      ],
      "warnings": [
        "Não confunda narrador com autor biográfico."
      ],
      "check": [
        "Identifique a pessoa narrativa em 'Observei a chuva pela janela'. Resposta: primeira pessoa."
      ]
    },
    "Tempo e espaço narrativos": {
      "theory": [
        "O tempo narrativo envolve a duração, a ordem e a localização temporal dos acontecimentos. A apresentação pode ser cronológica ou incluir antecipações e retrospectivas.",
        "O espaço corresponde aos ambientes físicos e sociais em que a ação ocorre. Sua descrição pode influenciar conflitos, comportamentos e atmosferas.",
        "Marcadores temporais e espaciais ajudam a orientar o leitor. A análise distingue o tempo dos acontecimentos do tempo empregado para narrá-los, pois anos podem ser resumidos em poucas linhas."
      ],
      "worked": [
        "Dez anos antes, ela havia deixado a cidade: retrospectiva.",
        "Na estação deserta, o personagem aguardava o último trem: espaço que contribui para a atmosfera."
      ],
      "warnings": [
        "Não suponha que toda narrativa siga ordem cronológica."
      ],
      "check": [
        "Identifique o recurso em 'Ao abrir a carta, lembrou-se da infância'. Resposta: retrospectiva ou analepse."
      ]
    },
    "Descrição objetiva e subjetiva": {
      "theory": [
        "A descrição apresenta características de pessoas, objetos, ambientes ou fenômenos. Pode organizar informações por posição espacial, relevância ou percepção sensorial.",
        "A descrição objetiva privilegia propriedades observáveis e verificáveis. A subjetiva incorpora avaliações, impressões e escolhas expressivas associadas a uma perspectiva.",
        "Essas modalidades podem coexistir no mesmo texto. Adjetivos, medidas, comparações e detalhes sensoriais ajudam a construir a imagem do referente."
      ],
      "worked": [
        "A sala mede quatro metros de largura: descrição objetiva.",
        "A sala parecia acolhedora e silenciosa: descrição com avaliação subjetiva."
      ],
      "warnings": [
        "Não suponha que toda descrição com adjetivos seja subjetiva."
      ],
      "check": [
        "Classifique 'A caixa pesa dois quilogramas'. Resposta: descrição objetiva."
      ]
    },
    "Exposição e explicação": {
      "theory": [
        "A exposição apresenta conhecimentos de maneira organizada, recorrendo a definições, classificações, exemplos e dados. A explicação desenvolve relações que ajudam a compreender como ou por que um fenômeno ocorre.",
        "A organização pode partir de um conceito geral para casos específicos ou de exemplos para uma generalização. Conectivos e reformulações auxiliam a compreensão.",
        "Em textos didáticos, a precisão conceitual deve ser acompanhada de exemplos pertinentes e distinções entre conceitos próximos. Explicar não equivale necessariamente a defender uma posição controversa."
      ],
      "worked": [
        "Evaporação é a passagem gradual do líquido para o estado gasoso: definição.",
        "O aumento da temperatura pode acelerar a evaporação porque favorece a energia cinética das moléculas: explicação."
      ],
      "warnings": [
        "Não apresente uma simples repetição da definição como explicação causal."
      ],
      "check": [
        "Identifique a função de 'Mamíferos alimentam seus filhotes com leite'. Resposta: exposição de característica biológica."
      ]
    },
    "Argumentação e tese": {
      "theory": [
        "A argumentação busca sustentar uma posição por meio de razões, evidências e relações inferenciais. A tese é a proposição central que o texto pretende defender.",
        "Argumentos podem mobilizar dados, exemplos, princípios ou relações causais. Sua qualidade depende da pertinência das premissas e da conexão lógica com a conclusão.",
        "Uma argumentação consistente considera possíveis objeções e evita generalizações indevidas. A tese deve ser distinguida do tema, que designa o assunto mais amplo."
      ],
      "worked": [
        "Tema: mobilidade urbana. Tese: a cidade deve ampliar o transporte coletivo.",
        "Argumento: maior capacidade de transporte por veículo pode reduzir a ocupação viária, dependendo das condições de operação."
      ],
      "warnings": [
        "Não confunda afirmação enfática com evidência."
      ],
      "check": [
        "Identifique a tese em 'A escola deve ampliar a biblioteca para favorecer o acesso à leitura'. Resposta: a escola deve ampliar a biblioteca."
      ]
    },
    "Injunção e orientação": {
      "theory": [
        "A sequência injuntiva orienta comportamentos ou ações, apresentando instruções, recomendações, ordens ou procedimentos. É frequente em manuais, receitas e regulamentos.",
        "Verbos no imperativo, infinitivos e expressões de obrigação são recursos comuns. A ordem das etapas deve respeitar dependências práticas e condições de execução.",
        "Instruções claras identificam materiais, ações, condições e resultados esperados quando pertinentes. Recomendações e obrigações devem ser distinguidas para evitar interpretações equivocadas."
      ],
      "worked": [
        "Desligue o aparelho antes da limpeza: instrução.",
        "Preencher todos os campos obrigatórios: orientação expressa no infinitivo."
      ],
      "warnings": [
        "Não omita condições necessárias para executar uma etapa corretamente."
      ],
      "check": [
        "Classifique 'Leia o enunciado e marque uma alternativa'. Resposta: sequência injuntiva."
      ]
    },
    "Diálogo e sequências híbridas": {
      "theory": [
        "O diálogo organiza a alternância de falas entre interlocutores. Pode ser representado por discurso direto, com marcas gráficas, ou incorporado por outras formas de relato.",
        "Textos reais frequentemente combinam sequências tipológicas. Uma narrativa pode interromper a ação para descrever um ambiente ou inserir uma discussão argumentativa entre personagens.",
        "A classificação deve considerar a finalidade predominante do texto e a função local de cada segmento. A presença de diálogo não elimina automaticamente a predominância narrativa."
      ],
      "worked": [
        "— Você chegou cedo? — Sim, o trânsito estava livre: sequência dialogal.",
        "Um manual pode explicar o funcionamento de um aparelho antes de apresentar instruções: exposição e injunção."
      ],
      "warnings": [
        "Não force uma classificação única para todos os segmentos de um texto híbrido."
      ],
      "check": [
        "Uma história descreve uma praça antes de narrar um encontro. Resposta: combina descrição e narração."
      ]
    },
    "Revisão de tipologia textual": {
      "theory": [
        "A revisão integrada identifica a finalidade predominante e as propriedades linguísticas de cada sequência. Observe se o texto apresenta acontecimentos, características, explicações, argumentos ou instruções.",
        "Em seguida, relacione as sequências ao gênero e à situação comunicativa. Um artigo de opinião pode usar narração como exemplo sem deixar de ser predominantemente argumentativo.",
        "Justifique a classificação com marcas concretas, como verbos de ação, atributos, definições, teses e comandos. Reconheça combinações tipológicas quando elas forem relevantes à interpretação."
      ],
      "worked": [
        "A água ferve em condições determinadas de pressão: exposição.",
        "Economize água e feche a torneira durante a escovação: injunção."
      ],
      "warnings": [
        "Não classifique um texto exclusivamente por um verbo isolado."
      ],
      "check": [
        "Classifique 'A praça era ampla. Ao anoitecer, os músicos chegaram'. Resposta: descrição seguida de narração."
      ]
    }
  },
  "Variação linguística": {
    "Língua e diversidade": {
      "theory": [
        "A língua é um sistema de comunicação compartilhado por comunidades, mas não constitui um conjunto homogêneo de formas. Seus usos variam conforme fatores sociais, históricos e situacionais.",
        "As variedades linguísticas possuem regularidades próprias de pronúncia, vocabulário e gramática. A diversidade não significa ausência de organização.",
        "A análise sociolinguística investiga essas regularidades e as condições de uso, distinguindo descrição científica de prescrições destinadas a determinados contextos formais."
      ],
      "worked": [
        "Mandioca e aipim podem designar o mesmo alimento em diferentes comunidades.",
        "Nós vamos e a gente vai apresentam estruturas de concordância distintas."
      ],
      "warnings": [
        "Não confunda diversidade linguística com ausência de regras."
      ],
      "check": [
        "Por que diferentes comunidades empregam palavras distintas para o mesmo referente? Resposta: porque os usos linguísticos se desenvolvem em contextos sociais e históricos diversos."
      ]
    },
    "Variação regional": {
      "theory": [
        "A variação regional, também denominada diatópica, envolve diferenças associadas à distribuição geográfica dos falantes.",
        "Pode manifestar-se no léxico, na pronúncia e em construções gramaticais. As fronteiras linguísticas não coincidem necessariamente com limites administrativos.",
        "Migrações, contatos entre comunidades e circulação de conteúdos influenciam a distribuição das variantes. Uma expressão regional não identifica de maneira inequívoca a origem de um indivíduo."
      ],
      "worked": [
        "Mexerica e bergamota são denominações regionais de frutos cítricos.",
        "A realização do r em final de sílaba apresenta diferenças entre variedades brasileiras."
      ],
      "warnings": [
        "Não atribua uma variante exclusivamente a todos os habitantes de um estado."
      ],
      "check": [
        "Classifique a alternância regional entre aipim e macaxeira. Resposta: variação diatópica de natureza lexical."
      ]
    },
    "Variação social": {
      "theory": [
        "A variação social ou diastrática relaciona usos linguísticos a redes de convivência, gerações, grupos profissionais e outras dimensões da organização social.",
        "As diferenças podem envolver vocabulário especializado, pronúncia e estruturas gramaticais. Um falante participa de múltiplos grupos e pode mobilizar repertórios diferentes.",
        "A descrição dessas variedades não estabelece uma hierarquia de capacidade intelectual. O prestígio atribuído a determinadas formas depende de processos sociais e históricos."
      ],
      "worked": [
        "Profissionais de informática empregam termos como depuração em contextos técnicos.",
        "Grupos de estudantes podem compartilhar expressões próprias de sua convivência."
      ],
      "warnings": [
        "Não deduza escolaridade ou competência individual a partir de uma expressão isolada."
      ],
      "check": [
        "Classifique o vocabulário especializado compartilhado por uma profissão. Resposta: manifestação de variação social."
      ]
    },
    "Variação histórica": {
      "theory": [
        "A variação histórica ou diacrônica corresponde às transformações linguísticas observadas ao longo do tempo. Pode atingir sons, grafias, significados e estruturas gramaticais.",
        "Mudanças surgem e se difundem por processos de interação social. Formas antigas podem coexistir com formas novas durante períodos prolongados.",
        "A análise histórica deve distinguir mudanças efetivas na língua de reformas ortográficas, que alteram convenções de escrita sem necessariamente modificar a fala."
      ],
      "worked": [
        "Vossa mercê passou por transformações históricas que contribuíram para a formação de você.",
        "Pharmacia e farmácia ilustram mudanças nas convenções ortográficas."
      ],
      "warnings": [
        "Não interprete toda mudança ortográfica como mudança de pronúncia."
      ],
      "check": [
        "Qual dimensão da variação explica a transformação histórica de vossa mercê em você? Resposta: diacrônica."
      ]
    },
    "Variação situacional e registro": {
      "theory": [
        "A variação situacional ou diafásica decorre da adaptação do repertório linguístico à finalidade, aos interlocutores e às circunstâncias comunicativas.",
        "O registro pode variar em formalidade, grau de especialização e planejamento. Uma mesma pessoa pode utilizar formas diferentes em uma conversa familiar e em um relatório profissional.",
        "A adequação não depende exclusivamente da formalidade: instruções técnicas exigem precisão, enquanto uma conversa informal pode favorecer espontaneidade e proximidade."
      ],
      "worked": [
        "Oi, tudo bem? pode ser adequado em uma conversa entre amigos.",
        "Solicito informações sobre o prazo de entrega pode ser adequado em uma comunicação administrativa."
      ],
      "warnings": [
        "Não suponha que o registro mais formal seja sempre o mais adequado."
      ],
      "check": [
        "Adapte 'Me manda o arquivo' a um e-mail profissional. Resposta possível: Por favor, envie-me o arquivo."
      ]
    },
    "Oralidade e escrita": {
      "theory": [
        "Oralidade e escrita são modalidades de realização linguística com recursos e condições de produção distintos. Ambas podem apresentar diferentes graus de planejamento e formalidade.",
        "Na fala, entonação, gestos e interação imediata podem contribuir para o sentido. Na escrita, pontuação, organização gráfica e explicitação de referências desempenham funções importantes.",
        "As modalidades formam um contínuo de práticas: uma palestra pode ser cuidadosamente planejada, enquanto uma mensagem escrita pode ser espontânea."
      ],
      "worked": [
        "Uma palestra acadêmica é oral e pode apresentar registro formal.",
        "Uma mensagem instantânea entre amigos é escrita e pode apresentar registro informal."
      ],
      "warnings": [
        "Não associe automaticamente oralidade a informalidade e escrita a formalidade."
      ],
      "check": [
        "Uma conferência científica preparada previamente é exemplo de quê? Resposta: oralidade planejada, geralmente formal."
      ]
    },
    "Norma-padrão e norma culta": {
      "theory": [
        "A norma-padrão é um modelo de referência codificado em gramáticas, dicionários e convenções de escrita, utilizado especialmente em contextos institucionais e escolares.",
        "A norma culta corresponde a usos efetivos de falantes escolarizados em determinadas situações, podendo apresentar diferenças em relação às prescrições tradicionais.",
        "Distinguir os conceitos permite ensinar convenções formais sem ignorar a realidade linguística. A adequação textual considera o gênero e as exigências comunicativas."
      ],
      "worked": [
        "A tradição normativa recomenda Avisaram-me no início da oração.",
        "Me avisaram ocorre amplamente no português brasileiro, inclusive entre falantes escolarizados."
      ],
      "warnings": [
        "Não trate norma-padrão e norma culta como conceitos necessariamente idênticos."
      ],
      "check": [
        "Qual conceito designa o modelo codificado de referência? Resposta: norma-padrão."
      ]
    },
    "Preconceito linguístico": {
      "theory": [
        "Preconceito linguístico consiste na desvalorização de pessoas ou grupos com base em seus modos de falar. Frequentemente se associa a desigualdades sociais e regionais.",
        "A sociolinguística reconhece que variedades possuem padrões estruturais. O ensino da norma-padrão amplia possibilidades comunicativas, mas não exige desqualificar repertórios de origem.",
        "É possível orientar uma adequação textual de maneira respeitosa, explicando as convenções exigidas pelo contexto sem atribuir inferioridade ao falante."
      ],
      "worked": [
        "Orientar a revisão de um relatório segundo convenções formais é ensino de adequação.",
        "Ridicularizar alguém por seu sotaque é manifestação de preconceito linguístico."
      ],
      "warnings": [
        "Não confunda correção contextual de um texto com julgamento do valor de uma pessoa."
      ],
      "check": [
        "Como orientar uma variante em uma redação formal sem preconceito? Resposta: explicar a convenção exigida pelo gênero, respeitando o repertório do estudante."
      ]
    },
    "Gírias e linguagens de grupos": {
      "theory": [
        "Gírias são expressões associadas a práticas informais e redes de convivência, podendo marcar pertencimento, identidade e proximidade entre interlocutores.",
        "Linguagens de grupos também incluem jargões profissionais e vocabulários especializados. Diferentemente de muitas gírias, termos técnicos podem ser necessários em situações formais.",
        "A circulação de expressões pode ampliar seu alcance e modificar seu significado. A adequação depende do público, da finalidade e da possibilidade de compreensão."
      ],
      "worked": [
        "Dar um rolê é uma expressão informal associada a passeio ou saída.",
        "Hemograma é um termo técnico empregado na área da saúde."
      ],
      "warnings": [
        "Não classifique todo vocabulário especializado como gíria."
      ],
      "check": [
        "Diferencie gíria e jargão técnico. Resposta: a primeira costuma marcar usos informais e pertencimento; o segundo atende a necessidades comunicativas especializadas."
      ]
    },
    "Revisão de adequação": {
      "theory": [
        "A revisão de adequação começa pela identificação do gênero, do público, da finalidade e do suporte. Esses elementos orientam escolhas de vocabulário, estrutura e registro.",
        "Examine se expressões regionais, técnicas ou informais contribuem para o objetivo ou dificultam a compreensão. Preserve marcas de identidade quando forem pertinentes ao gênero.",
        "Em textos escolares formais, revise as convenções solicitadas sem confundir diferenças de variedade com incapacidade linguística. Justifique cada alteração por sua função comunicativa."
      ],
      "worked": [
        "Uma entrevista pode preservar marcas de oralidade relevantes à voz do entrevistado.",
        "Um relatório técnico deve privilegiar terminologia precisa e referências inequívocas."
      ],
      "warnings": [
        "Não elimine automaticamente marcas de variedade de todos os gêneros."
      ],
      "check": [
        "Adapte 'A gente terminou o teste e deu tudo certo' a um relatório. Resposta possível: A equipe concluiu o teste, que apresentou resultados satisfatórios."
      ]
    }
  },
  "Argumentação e repertório": {
    "Tese e recorte temático": {
      "theory": [
        "O tema delimita o assunto discutido, enquanto a tese expressa a posição central defendida pelo autor. O recorte seleciona os aspectos pertinentes à proposta de escrita.",
        "Uma tese produtiva apresenta uma afirmação discutível e suficientemente específica para orientar o desenvolvimento. A simples reprodução do tema não constitui posicionamento.",
        "Antes de escrever, identifique os limites da proposta, formule a posição e selecione argumentos diretamente relacionados. Em uma redação do ENEM, preserve todos os elementos do tema para evitar tangenciamento."
      ],
      "worked": [
        "Tema: inclusão digital. Tese: ampliar a conectividade escolar exige infraestrutura e formação docente.",
        "Tema: desperdício alimentar. Recorte: perdas no comércio varejista; tese: planejamento de estoque pode reduzir essas perdas."
      ],
      "warnings": [
        "Não substitua o recorte solicitado por uma discussão genérica."
      ],
      "check": [
        "Formule uma tese sobre acesso à leitura. Resposta possível: ampliar bibliotecas públicas e horários de atendimento pode reduzir barreiras de acesso."
      ]
    },
    "Argumentos e justificativas": {
      "theory": [
        "Argumentos são razões apresentadas para sustentar uma tese. Uma justificativa explicita por que determinada razão é pertinente à conclusão.",
        "A construção argumentativa articula afirmação, evidência e explicação. Uma evidência isolada não demonstra necessariamente a posição defendida, pois é preciso explicitar a relação inferencial.",
        "Organize argumentos complementares, evitando repetir a mesma ideia com palavras diferentes. Considere condições e limites para que a conclusão não ultrapasse o alcance das premissas."
      ],
      "worked": [
        "Tese: ampliar bibliotecas. Razão: reduzir barreiras econômicas à leitura; justificativa: o empréstimo gratuito dispensa a compra individual.",
        "Defender ciclovias exige explicar como sua integração à rede de transporte pode favorecer deslocamentos seguros."
      ],
      "warnings": [
        "Não use a própria tese como sua única justificativa."
      ],
      "check": [
        "Justifique a ampliação de horários de bibliotecas. Resposta: horários alternativos podem atender estudantes e trabalhadores indisponíveis durante o expediente."
      ]
    },
    "Dados e evidências": {
      "theory": [
        "Dados quantitativos e qualitativos podem fundamentar argumentos quando possuem origem identificável e relação clara com a tese.",
        "Avalie a fonte, o período, a população estudada e o método de coleta. Percentuais precisam de denominadores e comparações devem utilizar medidas compatíveis.",
        "A interpretação deve respeitar os limites dos dados. Uma associação estatística não estabelece automaticamente causalidade, e uma amostra restrita não representa necessariamente toda a população."
      ],
      "worked": [
        "Em uma turma hipotética de 40 alunos, 10 faltaram: a proporção de ausentes é 25%.",
        "Uma pesquisa restrita a uma escola pode ilustrar um problema local, mas não demonstrar sua frequência nacional."
      ],
      "warnings": [
        "Não invente estatísticas, pesquisas ou instituições."
      ],
      "check": [
        "Em uma amostra de 200 pessoas, 50 responderam sim. Resposta: 25% da amostra, sem generalização automática."
      ]
    },
    "Repertório sociocultural produtivo": {
      "theory": [
        "O repertório sociocultural reúne conhecimentos históricos, científicos, artísticos, filosóficos e sociais mobilizados na argumentação.",
        "No ENEM, a produtividade do repertório depende de sua articulação com o tema e com a linha argumentativa. Mencionar uma obra ou conceito sem explicar sua relação com a tese pouco contribui para o raciocínio.",
        "Selecione referências pertinentes e verificáveis, contextualize seu significado e explicite a conexão com o problema. Uma paráfrase correta pode ser mais útil do que uma citação literal decorada."
      ],
      "worked": [
        "A Constituição brasileira reconhece a educação como direito social; essa referência pode fundamentar uma discussão sobre barreiras educacionais.",
        "O conceito de exclusão digital pode explicar por que a falta de conectividade restringe determinadas oportunidades de estudo."
      ],
      "warnings": [
        "Não atribua frases inventadas a autores nem utilize referências desconectadas do tema."
      ],
      "check": [
        "Relacione o direito à educação à inclusão digital escolar. Resposta: a conectividade pode favorecer o acesso a recursos educacionais quando integrada a políticas de ensino."
      ]
    },
    "Argumento de causa e consequência": {
      "theory": [
        "A argumentação causal procura explicar como determinadas condições contribuem para um fenômeno e quais efeitos podem decorrer dele.",
        "Um mecanismo causal descreve as etapas que conectam causa e consequência. Fenômenos sociais geralmente possuem múltiplos fatores, de modo que explicações monocausais exigem cautela.",
        "Diferencie condições necessárias, suficientes e fatores contribuintes. Utilize evidências pertinentes e linguagem proporcional ao grau de certeza disponível."
      ],
      "worked": [
        "A falta de transporte pode dificultar a frequência escolar ao aumentar o tempo e o custo do deslocamento.",
        "O descarte inadequado de resíduos pode obstruir sistemas de drenagem e agravar alagamentos, entre outros fatores."
      ],
      "warnings": [
        "Não confunda coincidência temporal com demonstração causal."
      ],
      "check": [
        "Explique como a falta de internet pode dificultar estudos remotos. Resposta: limita o acesso a materiais e interações disponíveis exclusivamente online."
      ]
    },
    "Exemplificação e analogia": {
      "theory": [
        "A exemplificação apresenta casos concretos que esclarecem uma afirmação geral. Sua força depende da pertinência e da representatividade dos casos escolhidos.",
        "A analogia estabelece uma comparação entre situações que compartilham propriedades relevantes. Pode facilitar a compreensão ou sustentar uma inferência limitada.",
        "Exemplos isolados não demonstram automaticamente regras universais. Analogias precisam respeitar diferenças relevantes entre os elementos comparados."
      ],
      "worked": [
        "Uma biblioteca itinerante exemplifica uma estratégia de ampliação do acesso à leitura.",
        "Comparar a revisão espaçada à manutenção periódica ajuda a ilustrar a importância da regularidade, sem equiparar os mecanismos."
      ],
      "warnings": [
        "Não transforme um caso particular em prova universal."
      ],
      "check": [
        "Apresente um exemplo de inclusão digital. Resposta possível: oferta de computadores e conexão gratuita em bibliotecas comunitárias."
      ]
    },
    "Contra-argumentação": {
      "theory": [
        "A contra-argumentação considera uma objeção à tese e apresenta uma resposta fundamentada. Ela demonstra que a posição defendida foi examinada diante de alternativas.",
        "Uma resposta consistente representa a objeção de maneira fiel, reconhece aspectos válidos e explica por que eles não invalidam necessariamente a tese.",
        "Concessões podem delimitar o alcance da proposta. Refutar não exige negar todos os argumentos contrários, mas demonstrar seus limites ou oferecer soluções compatíveis."
      ],
      "worked": [
        "Objeção: ampliar bibliotecas aumenta custos. Resposta: implantação gradual pode distribuir despesas e permitir avaliação dos resultados.",
        "Embora recursos digitais sejam úteis, a falta de conectividade justifica preservar alternativas impressas."
      ],
      "warnings": [
        "Não distorça a posição contrária para facilitar sua refutação."
      ],
      "check": [
        "Responda à objeção de que oficinas escolares exigem tempo adicional. Resposta possível: integrá-las ao planejamento curricular pode reduzir conflitos de horário."
      ]
    },
    "Falácias argumentativas": {
      "theory": [
        "Falácias são padrões de raciocínio defeituosos que podem produzir conclusões aparentemente convincentes sem sustentação adequada.",
        "O ataque pessoal desvia a discussão para características do interlocutor; a falsa dicotomia restringe artificialmente as alternativas; a generalização precipitada extrapola evidências insuficientes.",
        "A avaliação deve examinar premissas, conclusão e conexão lógica. Identificar uma falácia em determinado argumento não demonstra automaticamente que sua conclusão seja falsa."
      ],
      "worked": [
        "Um aluno faltou; portanto, todos os estudantes são irresponsáveis: generalização precipitada.",
        "Ou aceitamos esta proposta integralmente ou abandonamos qualquer melhoria: falsa dicotomia."
      ],
      "warnings": [
        "Não use nomes de falácias como substitutos da explicação do erro lógico."
      ],
      "check": [
        "Classifique 'A proposta é falsa porque seu autor é antipático'. Resposta: ataque pessoal, pois a característica do autor não refuta a proposta."
      ]
    },
    "Proposta de intervenção": {
      "theory": [
        "Na redação do ENEM, a proposta de intervenção deve relacionar-se ao problema discutido, respeitar os direitos humanos e apresentar uma ação coerente com a argumentação.",
        "Uma proposta desenvolvida explicita ação, agente, meio ou modo, efeito ou finalidade e detalhamento. Esses elementos precisam formar uma medida compreensível e articulada.",
        "A escolha do agente deve considerar suas atribuições e a viabilidade da medida. Evite soluções genéricas que não enfrentem os fatores analisados no desenvolvimento."
      ],
      "worked": [
        "Secretarias municipais de educação podem promover oficinas de leitura em bibliotecas escolares, com mediadores capacitados, para ampliar o acesso a práticas leitoras.",
        "Uma campanha de descarte correto pode indicar responsáveis, canais de divulgação e locais de coleta, tornando a ação mais concreta."
      ],
      "warnings": [
        "Não apresente medidas que violem direitos humanos ou desconectadas da tese."
      ],
      "check": [
        "Complete uma intervenção sobre exclusão digital. Resposta possível: secretarias de educação devem oferecer laboratórios conectados, com horários supervisionados, para ampliar o acesso estudantil a materiais digitais."
      ]
    },
    "Revisão de parágrafo argumentativo": {
      "theory": [
        "A revisão começa pela identificação da ideia central do parágrafo e de sua contribuição para a tese. Cada frase deve desempenhar uma função reconhecível no desenvolvimento.",
        "Verifique se as evidências são pertinentes e se a explicação conecta as premissas à conclusão. Revise conectivos, referências e possíveis generalizações indevidas.",
        "Por fim, examine precisão vocabular, pontuação e concordância. A revisão deve melhorar simultaneamente a clareza e a consistência lógica, sem introduzir informações não verificadas."
      ],
      "worked": [
        "A leitura é importante constitui afirmação genérica; explicar como o acesso a textos diversificados amplia oportunidades de aprendizagem desenvolve o argumento.",
        "Substituir todo estudante por estudantes sem acesso regular delimita uma afirmação quando essa é a população discutida."
      ],
      "warnings": [
        "Não confunda aumento do número de palavras com aprofundamento argumentativo."
      ],
      "check": [
        "Revise 'A internet ajuda. Logo, todos aprendem melhor'. Resposta possível: o acesso à internet pode ampliar recursos de aprendizagem, desde que acompanhado de condições adequadas de uso."
      ]
    }
  },
  "Escolas literárias": {
    "Panorama e contexto histórico": {
      "theory": [
        "Escolas literárias são categorias historiográficas que agrupam tendências estéticas e culturais, sem pressupor uniformidade entre autores.",
        "A periodização relaciona formas literárias a condições de produção, circulação e recepção. As datas convencionais são referências didáticas, não fronteiras absolutas.",
        "A análise deve combinar contexto histórico e leitura formal, observando gênero, linguagem, voz enunciativa e procedimentos composicionais."
      ],
      "worked": [
        "O soneto aparece em diferentes períodos e não identifica sozinho uma escola.",
        "A industrialização ajuda a contextualizar temas sociais do século XIX, sem explicar mecanicamente toda obra."
      ],
      "warnings": [
        "Não reduza uma obra a uma lista de características de época."
      ],
      "check": [
        "Por que escolas podem coexistir? Resposta: mudanças estéticas são graduais e autores adotam tendências distintas."
      ]
    },
    "Trovadorismo": {
      "theory": [
        "O Trovadorismo galego-português floresceu na Idade Média, com poesia associada à música e à circulação cortesã.",
        "Cantigas de amor apresentam convencionalmente um eu lírico masculino que manifesta serviço amoroso; cantigas de amigo apresentam voz feminina construída poeticamente.",
        "Cantigas de escárnio e maldizer desenvolvem sátira, com distinções convencionais relativas à indireção e à explicitação da crítica."
      ],
      "worked": [
        "Uma voz feminina que lamenta a ausência do amado exemplifica a convenção da cantiga de amigo.",
        "Uma sátira indireta baseada em duplo sentido aproxima-se do escárnio."
      ],
      "warnings": [
        "Não confunda voz lírica feminina com autoria feminina."
      ],
      "check": [
        "Qual gênero apresenta convencionalmente a coita amorosa do trovador? Resposta: cantiga de amor."
      ]
    },
    "Humanismo e Classicismo": {
      "theory": [
        "O Humanismo português marca uma transição cultural entre práticas medievais e renascentistas, incluindo a historiografia de Fernão Lopes e o teatro de Gil Vicente.",
        "O Classicismo valoriza modelos greco-romanos, elaboração formal e reflexão sobre a condição humana, em diálogo com a expansão marítima portuguesa.",
        "Camões articula tradição clássica, experiência histórica e tensões humanas tanto na épica quanto na lírica. A valorização da razão não elimina conflitos e sentimentos."
      ],
      "worked": [
        "O Auto da Barca do Inferno emprega alegoria e sátira social.",
        "Os Lusíadas combina narrativa da viagem marítima com elementos mitológicos."
      ],
      "warnings": [
        "Não trate Humanismo e Classicismo como movimentos idênticos."
      ],
      "check": [
        "Identifique a função da mitologia em Os Lusíadas. Resposta: integra modelos épicos clássicos à representação da viagem portuguesa."
      ]
    },
    "Barroco": {
      "theory": [
        "O Barroco desenvolve-se em contextos de conflitos religiosos e transformações políticas, explorando tensões entre matéria e espírito, transitoriedade e eternidade.",
        "Antíteses, paradoxos, metáforas e construções sintáticas elaboradas são recursos frequentes. Cultismo e conceptismo designam tendências de elaboração verbal e argumentativa.",
        "A leitura deve examinar como esses recursos produzem sentidos específicos, sem supor que toda obra barroca apresente as mesmas características."
      ],
      "worked": [
        "A oposição entre prazer terreno e salvação espiritual exemplifica uma tensão recorrente.",
        "Nos sermões de Antônio Vieira, a argumentação organiza interpretações e persuade ouvintes."
      ],
      "warnings": [
        "Não classifique qualquer texto com metáforas como barroco."
      ],
      "check": [
        "Qual efeito pode produzir uma antítese entre vida e morte? Resposta: intensificar a reflexão sobre a transitoriedade."
      ]
    },
    "Arcadismo": {
      "theory": [
        "O Arcadismo dialoga com ideais iluministas e modelos clássicos, valorizando convencionalmente simplicidade, equilíbrio e paisagem pastoril.",
        "Expressões como fugere urbem e locus amoenus sintetizam motivos de afastamento da cidade e representação de ambientes agradáveis.",
        "A idealização pastoril é uma construção literária, não necessariamente descrição fiel da vida rural. No Brasil, o movimento relaciona-se ao contexto colonial setecentista."
      ],
      "worked": [
        "Pastores fictícios podem representar sujeitos letrados em cenário idealizado.",
        "Marília de Dirceu articula convenções pastoris e experiências afetivas."
      ],
      "warnings": [
        "Não confunda simplicidade estética com ausência de elaboração formal."
      ],
      "check": [
        "O que significa fugere urbem? Resposta: afastar-se da cidade, motivo associado à idealização da vida campestre."
      ]
    },
    "Romantismo": {
      "theory": [
        "O Romantismo valoriza frequentemente subjetividade, imaginação, historicidade e liberdade criativa, com manifestações variadas entre países e gêneros.",
        "No Brasil oitocentista, projetos de identidade nacional aparecem em narrativas indianistas e paisagens idealizadas; outras vertentes exploram interioridade e questões sociais.",
        "A poesia ultrarromântica e a poesia social apresentam diferenças temáticas importantes. A leitura deve reconhecer também os limites históricos das representações nacionais."
      ],
      "worked": [
        "O indianismo de José de Alencar participa da construção literária da nacionalidade.",
        "Castro Alves desenvolve poesia de denúncia da escravidão."
      ],
      "warnings": [
        "Não reduza o Romantismo a histórias de amor."
      ],
      "check": [
        "Diferencie indianismo e poesia social romântica. Resposta: o primeiro participa da representação nacional; a segunda pode enfatizar denúncias e conflitos coletivos."
      ]
    },
    "Realismo e Naturalismo": {
      "theory": [
        "O Realismo oitocentista problematiza idealizações e examina relações sociais, interesses e contradições humanas.",
        "O Naturalismo incorpora perspectivas cientificistas da época, frequentemente representando condicionamentos ambientais, sociais e hereditários. Essas concepções históricas não devem ser tomadas como verdades científicas atuais.",
        "No Brasil, Machado de Assis explora ironia e instabilidade narrativa, enquanto Aluísio Azevedo desenvolve representações naturalistas de ambientes coletivos."
      ],
      "worked": [
        "Memórias Póstumas de Brás Cubas questiona convenções narrativas e valores sociais.",
        "O Cortiço representa relações coletivas em um espaço urbano marcado por desigualdades."
      ],
      "warnings": [
        "Não confunda narrador realista com observador necessariamente imparcial."
      ],
      "check": [
        "Qual diferença recorrente distingue Naturalismo e Realismo? Resposta: o Naturalismo enfatiza modelos de condicionamento associados ao cientificismo da época."
      ]
    },
    "Parnasianismo e Simbolismo": {
      "theory": [
        "O Parnasianismo privilegia frequentemente elaboração formal, precisão descritiva e trabalho com formas poéticas regulares.",
        "O Simbolismo explora sugestão, musicalidade, imagens sensoriais e dimensões subjetivas ou espirituais, evitando frequentemente a exposição direta.",
        "Ambas as tendências coexistiram no final do século XIX e desenvolveram formas distintas de elaboração poética. Métrica e sonoridade podem ocorrer em ambas."
      ],
      "worked": [
        "Olavo Bilac exemplifica a elaboração formal parnasiana.",
        "Cruz e Sousa explora musicalidade e imagens sugestivas na poesia simbolista."
      ],
      "warnings": [
        "Não suponha que rigor métrico seja exclusivo do Parnasianismo."
      ],
      "check": [
        "Qual tendência enfatiza sugestão e musicalidade? Resposta: Simbolismo."
      ]
    },
    "Pré-Modernismo e Modernismo": {
      "theory": [
        "O Pré-Modernismo brasileiro é uma categoria de transição que reúne autores heterogêneos, frequentemente atentos a conflitos e desigualdades nacionais.",
        "O Modernismo intensifica a experimentação formal e a revisão crítica das tradições culturais. A Semana de Arte Moderna de 1922 constitui um marco convencional, não o início absoluto de toda inovação.",
        "As fases modernistas apresentam projetos diversos, incluindo ruptura estética, romance social e aprofundamento da pesquisa poética. A análise deve respeitar as particularidades de cada autor."
      ],
      "worked": [
        "Os Sertões articula interpretação histórica e representação do conflito de Canudos.",
        "Macunaíma experimenta linguagem e problematiza representações da identidade brasileira."
      ],
      "warnings": [
        "Não trate todos os pré-modernistas como integrantes de uma escola homogênea."
      ],
      "check": [
        "Qual a importância convencional de 1922? Resposta: a Semana tornou-se marco público da renovação modernista brasileira."
      ]
    },
    "Revisão comparativa de escolas": {
      "theory": [
        "A comparação entre escolas deve considerar contexto, concepção de arte, temas, procedimentos formais e relações com tradições anteriores.",
        "Características recorrentes não são critérios isolados suficientes: uma metáfora, um soneto ou uma paisagem podem ocorrer em diferentes movimentos.",
        "Em questões de vestibular, relacione marcas concretas do fragmento ao contexto informado e justifique a classificação, reconhecendo possíveis continuidades e rupturas."
      ],
      "worked": [
        "A idealização pastoril árcade distingue-se da exploração romântica da paisagem nacional em seus projetos predominantes.",
        "A crítica social realista pode reaparecer no Modernismo sob procedimentos narrativos diferentes."
      ],
      "warnings": [
        "Não classifique uma passagem exclusivamente pela data ou por uma palavra isolada."
      ],
      "check": [
        "Compare Parnasianismo e Simbolismo. Resposta: o primeiro privilegia frequentemente precisão formal e descritiva; o segundo, sugestão e musicalidade."
      ]
    }
  },
  "Literatura brasileira": {
    "Literatura colonial e Quinhentismo": {
      "theory": [
        "Os registros portugueses do século XVI incluem cartas, relatos de viagem e textos missionários. A literatura de informação descreve territórios e populações segundo interesses da Coroa e dos viajantes.",
        "A Carta de Caminha, de 1500, combina observação e avaliação das possibilidades da terra. Textos de catequese, como os de José de Anchieta, empregam recursos didáticos e religiosos.",
        "A leitura crítica distingue a perspectiva colonial das experiências indígenas, cujas tradições orais não se reduzem aos registros europeus."
      ],
      "worked": [
        "Na carta de Caminha, a descrição da paisagem também comunica expectativas ao destinatário régio.",
        "Um auto catequético pode combinar representação teatral e ensino religioso."
      ],
      "warnings": [
        "Não trate a visão do colonizador como descrição neutra."
      ],
      "check": [
        "Por que a Carta de Caminha é literatura de informação? Porque registra observações sobre a terra e seus habitantes para a Coroa."
      ]
    },
    "Barroco no Brasil": {
      "theory": [
        "A produção barroca colonial articula conflitos religiosos, hierarquias sociais e elaboração retórica no século XVII.",
        "Gregório de Matos explora poesia satírica, lírica e religiosa; antíteses e paradoxos podem expressar conflitos entre desejo e moral.",
        "Antônio Vieira organiza sermões por meio de argumentos, analogias e interpretação bíblica, buscando persuadir públicos específicos."
      ],
      "worked": [
        "Uma sátira de Gregório pode expor contradições da sociedade baiana.",
        "No Sermão da Sexagésima, Vieira examina a eficácia da pregação."
      ],
      "warnings": [
        "Não reduza toda a poesia de Gregório à sátira."
      ],
      "check": [
        "Como distinguir sátira e sermão? A sátira critica por recursos como ironia; o sermão organiza uma exposição persuasiva religiosa."
      ]
    },
    "Arcadismo e Inconfidência": {
      "theory": [
        "O Arcadismo brasileiro do século XVIII dialoga com modelos clássicos e ideais de simplicidade pastoril.",
        "Em Minas Gerais, a produção letrada relaciona-se à economia mineradora e às tensões políticas coloniais. Alguns autores participaram da Inconfidência Mineira de 1789.",
        "Tomás Antônio Gonzaga e Cláudio Manuel da Costa empregam convenções pastoris que podem coexistir com experiências pessoais e referências locais."
      ],
      "worked": [
        "Marília de Dirceu constrói uma voz pastoril amorosa.",
        "A paisagem montanhosa em Cláudio Manuel da Costa pode tensionar modelos europeus de natureza idealizada."
      ],
      "warnings": [
        "Não identifique automaticamente todo poema árcade como manifesto político."
      ],
      "check": [
        "Qual relação existe entre Arcadismo e Inconfidência? Alguns escritores árcades participaram da conspiração, mas suas obras não se limitam a ela."
      ]
    },
    "Romantismo e identidade nacional": {
      "theory": [
        "Após a Independência, parte da literatura romântica brasileira participou da construção simbólica da nação.",
        "O indianismo de Gonçalves Dias e José de Alencar idealiza personagens indígenas e paisagens, segundo projetos literários do século XIX.",
        "A poesia social de Castro Alves e o romance urbano ampliam o repertório romântico, expondo conflitos que não se resumem à identidade nacional."
      ],
      "worked": [
        "Iracema associa narrativa amorosa e mito de origem nacional.",
        "A poesia abolicionista de Castro Alves denuncia a escravidão."
      ],
      "warnings": [
        "Não confunda personagens indianistas com retratos etnográficos."
      ],
      "check": [
        "Como o indianismo contribui para a identidade nacional? Constrói imagens simbólicas de origem e pertencimento, frequentemente idealizadas."
      ]
    },
    "Machado de Assis e Realismo": {
      "theory": [
        "Machado de Assis examina relações de poder, prestígio e interesse por meio de ironia e experimentação narrativa.",
        "Em Memórias Póstumas de Brás Cubas, o narrador defunto rompe convenções autobiográficas e expõe contradições de sua classe.",
        "Em Dom Casmurro, a perspectiva retrospectiva de Bentinho exige distinguir acontecimentos narrados de interpretações e suspeitas do narrador."
      ],
      "worked": [
        "A autojustificação de Brás Cubas pode revelar egoísmo em vez de virtude.",
        "A suspeita de Bentinho não constitui prova independente da conduta de Capitu."
      ],
      "warnings": [
        "Não confunda opinião do narrador com posição do autor."
      ],
      "check": [
        "Por que Bentinho é um narrador cuja confiabilidade deve ser examinada? Porque seleciona e interpreta os fatos segundo sua perspectiva interessada."
      ]
    },
    "Naturalismo e crítica social": {
      "theory": [
        "O Naturalismo brasileiro incorpora modelos deterministas e cientificistas do século XIX à representação literária.",
        "Em O Cortiço, Aluísio Azevedo organiza conflitos em torno da habitação coletiva, do trabalho e da exploração econômica.",
        "A análise contemporânea deve reconhecer tanto a crítica às desigualdades quanto os preconceitos e reducionismos presentes em concepções históricas de raça e hereditariedade."
      ],
      "worked": [
        "A ascensão econômica de João Romão evidencia relações de exploração.",
        "O espaço coletivo do cortiço condiciona relações entre personagens."
      ],
      "warnings": [
        "Não apresente o determinismo racial oitocentista como ciência válida."
      ],
      "check": [
        "Como o ambiente atua em O Cortiço? Integra a construção dos conflitos sociais e das trajetórias das personagens."
      ]
    },
    "Pré-Modernismo e Brasil profundo": {
      "theory": [
        "O Pré-Modernismo reúne autores de estilos distintos que problematizam desigualdades e contradições da República inicial.",
        "Os Sertões, de Euclides da Cunha, articula descrição territorial, interpretação social e narrativa histórica de Canudos, com pressupostos científicos de sua época.",
        "Lima Barreto critica burocracia, racismo e nacionalismo idealizado; sua prosa oferece outra perspectiva sobre a modernização brasileira."
      ],
      "worked": [
        "Triste Fim de Policarpo Quaresma confronta ideal patriótico e instituições republicanas.",
        "Os Sertões evidencia a distância entre interpretações oficiais e realidades sertanejas."
      ],
      "warnings": [
        "Não trate o Pré-Modernismo como programa estético uniforme."
      ],
      "check": [
        "O que aproxima Euclides da Cunha e Lima Barreto? A investigação crítica de contradições nacionais, embora por procedimentos diferentes."
      ]
    },
    "Primeira fase modernista": {
      "theory": [
        "A primeira fase modernista, convencionalmente situada entre 1922 e 1930, intensifica a experimentação e a crítica às convenções acadêmicas.",
        "Mário de Andrade explora registros linguísticos e repertórios culturais; Oswald de Andrade emprega concisão, paródia e reflexão sobre apropriação cultural.",
        "A antropofagia cultural propõe reelaborar criticamente influências externas, não simplesmente rejeitá-las."
      ],
      "worked": [
        "Macunaíma articula mitos, falares e deslocamentos para problematizar a identidade brasileira.",
        "A poesia Pau-Brasil reelabora cenas históricas por montagem e humor."
      ],
      "warnings": [
        "Não suponha que liberdade formal signifique ausência de elaboração."
      ],
      "check": [
        "O que significa antropofagia cultural? Apropriação e transformação crítica de referências culturais."
      ]
    },
    "Modernismo de 1930 e poesia moderna": {
      "theory": [
        "O romance de 1930 explora conflitos regionais, sociais e psicológicos, com estratégias narrativas diversas.",
        "Em Vidas Secas, Graciliano Ramos combina linguagem econômica e aproximação da perspectiva das personagens para representar precariedade e opressão.",
        "A poesia de Carlos Drummond de Andrade articula experiência individual, vida cotidiana e tensões históricas, sem se limitar a um único tema."
      ],
      "worked": [
        "A dificuldade de expressão de Fabiano evidencia relações de poder e exclusão.",
        "A poesia de Drummond pode transformar objetos cotidianos em problemas existenciais."
      ],
      "warnings": [
        "Não reduza o romance de 1930 à descrição geográfica do Nordeste."
      ],
      "check": [
        "Como a linguagem de Vidas Secas contribui para o sentido? A economia verbal e a focalização aproximam o leitor das limitações e experiências das personagens."
      ]
    },
    "Literatura contemporânea e diversidade": {
      "theory": [
        "A literatura brasileira contemporânea reúne diferentes gêneros, territórios, experiências sociais e projetos estéticos, sem constituir escola homogênea.",
        "Conceição Evaristo desenvolve a noção de escrevivência, articulando criação literária, memória e experiências coletivas, especialmente de mulheres negras.",
        "Produções indígenas, periféricas e de outras tradições ampliam perspectivas de autoria e circulação; a análise deve considerar tanto contexto quanto escolhas formais."
      ],
      "worked": [
        "Ponciá Vicêncio articula memória familiar, deslocamento e desigualdade.",
        "A literatura indígena de autoria própria pode contestar representações coloniais e afirmar perspectivas específicas."
      ],
      "warnings": [
        "Não reduza uma obra à identidade social de seu autor."
      ],
      "check": [
        "Por que diversidade de autoria importa? Amplia perspectivas e repertórios, sem dispensar a análise da construção literária."
      ]
    }
  }
};
const physicsEditorial:Record<string,Record<string,DeepChapter>>={
  "Cinemática": {
    "Referencial e trajetória": {
      "theory": [
        "A posição é definida em relação a um sistema de coordenadas e a um relógio. Um corpo pode estar em repouso em um referencial e em movimento em outro.",
        "Para velocidades clássicas em referenciais com translação uniforme, vA/B=vA−vB. A trajetória também depende do observador.",
        "Um referencial reúne origem, eixos orientados e forma de medir o tempo. Descrever uma trajetória exige declarar em relação a qual observador as posições são medidas. Na cinemática clássica, para referenciais que se deslocam sem rotação com velocidade constante, as velocidades se relacionam por soma vetorial. Se os movimentos não forem colineares, é preciso decompor as componentes antes de somar. O mesmo corpo pode apresentar trajetórias diferentes sem contradição: a descrição depende das coordenadas do observador. A distância percorrida também pode diferir entre referenciais; a duração é considerada comum no modelo clássico."
      ],
      "worked": [
        "Um trem a 20 m/s transporta um passageiro que caminha a 2 m/s no mesmo sentido: em relação ao solo, sua velocidade é 22 m/s.",
        "Uma bola solta dentro de um trem uniforme cai verticalmente para o passageiro, mas descreve uma parábola para o observador externo.",
        "Problema: um barco aponta perpendicularmente à margem com velocidade de 4 m/s em relação à água, enquanto a correnteza tem velocidade de 3 m/s ao longo do rio. Em relação à margem, as componentes são 4 m/s na travessia e 3 m/s a jusante. O módulo resulta de Pitágoras: v=√(4²+3²)=5 m/s. Para uma largura de 80 m, o tempo de travessia é 80/4=20 s e a deriva é 3×20=60 m. Não use 5 m/s no cálculo direto da largura, pois essa é a rapidez resultante, não a componente transversal. A trajetória vista da margem é oblíqua."
      ],
      "warnings": [
        "Não confunda trajetória com deslocamento."
      ],
      "check": [
        "Dois carros seguem a 15 m/s no mesmo sentido. Velocidade relativa? 0 m/s."
      ]
    },
    "Deslocamento e distância": {
      "theory": [
        "Em uma dimensão, Δs=sf−si; o sinal indica o sentido escolhido para o eixo.",
        "A distância percorrida soma os comprimentos de todos os trechos e nunca é negativa. O módulo do deslocamento não supera a distância.",
        "A posição é uma coordenada definida por uma origem escolhida. O deslocamento vetorial liga posição inicial e final, independentemente dos caminhos intermediários. Em uma dimensão, o sinal indica o sentido em relação ao eixo; em duas dimensões, as diferenças de coordenadas formam componentes. A distância percorrida depende da trajetória e é sempre não negativa. A igualdade entre distância e módulo do deslocamento ocorre quando o caminho é retilíneo e não há inversão de sentido. A mudança da origem altera coordenadas individuais, mas não altera a diferença entre elas no mesmo referencial. Unidades de comprimento devem ser uniformizadas antes de somar trechos."
      ],
      "worked": [
        "De x=2 m até x=9 m e depois x=4 m: distância=7+5=12 m; deslocamento=4−2=2 m.",
        "Em uma volta completa de pista de 400 m, a distância é 400 m e o deslocamento é zero.",
        "Problema: uma estudante caminha 120 m para leste, 50 m para norte e 80 m para oeste. A distância total é 120+50+80=250 m. O deslocamento possui componentes 40 m para leste e 50 m para norte. Seu módulo é √(40²+50²)=√4100≈64,0 m. Caso retorne em linha reta ao ponto inicial, acrescentará aproximadamente 64 m à distância, mas o deslocamento total passará a ser zero. Compare o resultado com a soma dos módulos de cada trecho. O deslocamento em duas dimensões não pode ser obtido somando diretamente 120+50−80, pois os eixos são perpendiculares. Represente os segmentos em um desenho com escala aproximada para conferir os sentidos."
      ],
      "warnings": [
        "Não some deslocamentos em módulo quando houver inversão de sentido."
      ],
      "check": [
        "De x=8 m a x=−3 m diretamente: Δs=−11 m e distância=11 m."
      ]
    },
    "Velocidade média": {
      "theory": [
        "A velocidade média vetorial é Δr/Δt; em uma dimensão, vm=Δs/Δt.",
        "A rapidez média é distância total dividida pelo tempo total. Para converter km/h em m/s, divida por 3,6.",
        "A velocidade média vetorial depende do deslocamento e do intervalo total, incluindo eventuais paradas. A rapidez média depende da distância total. Em trajetos com velocidades diferentes, não se deve calcular a média aritmética simples sem verificar se os tempos são iguais. Para duas etapas de mesma distância, a rapidez média corresponde à média harmônica das duas rapidez, quando não há paradas. As unidades usuais são m/s e km/h; o fator 3,6 decorre de 1 km=1000 m e 1 h=3600 s. O sinal de uma velocidade unidimensional informa orientação, não indica necessariamente redução da rapidez."
      ],
      "worked": [
        "Um carro percorre 60 km em 1 h e 60 km em 2 h: rapidez média=120/3=40 km/h.",
        "Em um percurso de ida e volta de 100 m em 50 s, a rapidez média é 4 m/s e a velocidade média é zero.",
        "Problema: um veículo percorre 90 km a 60 km/h, permanece parado por 30 min e percorre mais 90 km a 90 km/h. O primeiro trecho dura 90/60=1,5 h, a parada dura 0,5 h e o segundo trecho dura 90/90=1 h. O tempo total é 3 h; a rapidez média é 180/3=60 km/h, equivalente a 16,7 m/s. Se ambos os trechos forem no mesmo sentido retilíneo, a velocidade média nesse eixo também será 60 km/h. Se o segundo trecho retornar ao ponto inicial, a velocidade vetorial média será zero, mas a rapidez média continuará 60 km/h. Inclua sempre a parada no intervalo total."
      ],
      "warnings": [
        "Não use média aritmética das velocidades sem verificar os intervalos de tempo."
      ],
      "check": [
        "Converta 72 km/h: 72/3,6=20 m/s."
      ]
    },
    "Movimento uniforme": {
      "theory": [
        "No movimento retilíneo uniforme, a velocidade vetorial é constante e a aceleração é nula.",
        "A função horária é s=s₀+vt; no gráfico s×t, a inclinação é v. Para encontros, iguale as posições no mesmo instante.",
        "Em movimento retilíneo uniforme, a velocidade vetorial permanece constante ao longo do intervalo considerado. A função s=s₀+vt permite calcular posição para qualquer instante dentro do modelo, tomando t como tempo decorrido a partir da referência escolhida. O coeficiente angular da reta posição-tempo informa a velocidade; o intercepto representa posição inicial, não distância percorrida. Para comparar dois móveis, utilize a mesma origem, eixo e relógio. Encontros ocorrem quando as posições coincidem no mesmo instante. Se as velocidades forem iguais, a separação inicial permanece constante, exceto quando já partem juntos. O modelo não descreve automaticamente fases de partida ou frenagem."
      ],
      "worked": [
        "A parte de 0 m a 5 m/s e B de 100 m a −5 m/s: 5t=100−5t, logo t=10 s e s=50 m.",
        "Se s₀=30 m e v=−3 m/s, o móvel passa pela origem em 10 s.",
        "Problema: dois veículos seguem no mesmo sentido em uma estrada reta. A parte da origem a 25 m/s, enquanto B está 300 m adiante e segue a 15 m/s. As funções são sA=25t e sB=300+15t. Igualando: 25t=300+15t; logo t=30 s. A posição de encontro é 750 m. Outra solução utiliza a velocidade relativa de aproximação, 25−15=10 m/s, e divide a separação por esse valor: 300/10=30 s. Confira que B percorre 450 m e começa em 300 m, totalizando 750 m. Caso ambos viajassem a 15 m/s, a distância entre eles permaneceria 300 m. A igualdade de posições não exige velocidades iguais."
      ],
      "warnings": [
        "Não interprete velocidade negativa como redução de rapidez."
      ],
      "check": [
        "Um móvel parte de 12 m a 4 m/s. Após 6 s: s=36 m."
      ]
    },
    "Aceleração média": {
      "theory": [
        "A aceleração média é Δv/Δt, expressa em m/s² no SI.",
        "Em movimento unidimensional, rapidez aumenta quando velocidade e aceleração têm o mesmo sinal e diminui quando têm sinais opostos.",
        "A aceleração representa a variação da velocidade vetorial por unidade de tempo. Em uma dimensão, sua componente pode ser positiva, negativa ou nula, dependendo do eixo. A rapidez cresce quando velocidade e aceleração instantâneas têm o mesmo sinal e diminui quando têm sinais opostos. Em duas dimensões, a direção da velocidade também pode variar mesmo quando seu módulo permanece constante, como em movimento circular uniforme. A aceleração média não informa necessariamente o valor instantâneo em todo o intervalo, a menos que a aceleração seja constante. Converter as velocidades para unidades compatíveis evita erros dimensionais."
      ],
      "worked": [
        "De 20 m/s para 8 m/s em 4 s: a=(8−20)/4=−3 m/s².",
        "De −2 m/s para −10 m/s em 2 s: a=−4 m/s² e a rapidez aumenta.",
        "Problema: um carro passa de 72 km/h para 36 km/h em 5 s, seguindo o sentido positivo. Converta: 72/3,6=20 m/s e 36/3,6=10 m/s. Então a média é (10−20)/5=−2 m/s². O sinal negativo indica aceleração contrária ao eixo e, nesse caso, redução da rapidez. Agora considere outro móvel que passa de −10 m/s para −20 m/s em 5 s: a média também é −2 m/s², mas a rapidez aumenta. Em um percurso circular, compare dois vetores de velocidade perpendiculares com módulos de 10 m/s: a variação vetorial tem módulo √200≈14,1 m/s, embora a rapidez inicial e final sejam iguais. Aceleração não significa apenas aumento de rapidez."
      ],
      "warnings": [
        "Aceleração negativa não implica necessariamente frenagem."
      ],
      "check": [
        "De 5 m/s a 17 m/s em 3 s: a=4 m/s²."
      ]
    },
    "MRUV e velocidade": {
      "theory": [
        "Para aceleração constante, v=v₀+at, tomando t como tempo decorrido.",
        "O gráfico v×t é uma reta cuja inclinação é a aceleração. Uma mudança de sinal da velocidade indica inversão do movimento.",
        "O movimento retilíneo uniformemente variado pressupõe aceleração constante e trajetória reta. Integrar essa aceleração no tempo produz v=v₀+at, de modo que cada intervalo igual acrescenta a mesma variação de velocidade. No gráfico velocidade-tempo, a inclinação representa aceleração, e o intercepto corresponde à velocidade inicial. Quando v se anula, o móvel pode inverter o sentido caso a aceleração continue atuando. A expressão é válida apenas enquanto a aceleração adotada permanecer constante; extrapolá-la além de uma frenagem real pode prever uma inversão inexistente. O sinal deve ser interpretado em relação ao eixo escolhido."
      ],
      "worked": [
        "Com v₀=12 m/s e a=−3 m/s², o móvel para em 4 s.",
        "Com v₀=−4 m/s e a=2 m/s², após 5 s a velocidade é 6 m/s; a inversão ocorre em 2 s.",
        "Problema: um carrinho parte com v₀=−6 m/s e aceleração constante de +2 m/s² durante 7 s. A equação fica v=−6+2t. O instante em que para é obtido por 0=−6+2t, resultando em 3 s. Aos 7 s, v=−6+14=8 m/s. Entre zero e três segundos, a rapidez diminui; após três segundos, cresce no sentido positivo. A aceleração não muda de sinal na inversão. Construa uma tabela para t=0, 3, 5 e 7 s: as velocidades são −6, 0, 4 e 8 m/s. Confira que a inclinação da reta é 2 m/s². Diferencie o instante de repouso da ausência de força resultante."
      ],
      "warnings": [
        "Não aplique a expressão com aceleração variável sem justificativa."
      ],
      "check": [
        "Partindo de 2 m/s com a=3 m/s² por 6 s: v=20 m/s."
      ]
    },
    "MRUV e posição": {
      "theory": [
        "Com aceleração constante, Δs=v₀t+at²/2. Eliminando t, obtém-se v²=v₀²+2aΔs.",
        "A posição varia quadraticamente com o tempo; o deslocamento é a área algébrica sob o gráfico v×t.",
        "A função horária da posição em aceleração constante é s=s₀+v₀t+at²/2. O termo v₀t representa a contribuição da velocidade inicial, enquanto at²/2 corresponde à variação acumulada produzida pela aceleração. Quando o tempo não é conhecido, v²=v₀²+2aΔs permite relacionar velocidades e deslocamento. Essa equação não determina sozinha o sinal final da velocidade, pois utiliza quadrados. Em movimento com inversão, o deslocamento algébrico não é a distância total. É necessário separar os intervalos antes e depois do instante em que v se anula para somar os comprimentos percorridos."
      ],
      "worked": [
        "Um carro a 20 m/s freia com a=−5 m/s²: 0=400−10Δs, logo Δs=40 m.",
        "Do repouso com a=4 m/s² durante 3 s: Δs=4×9/2=18 m.",
        "Problema: um móvel parte de s₀=10 m com v₀=8 m/s e a=−2 m/s² durante 6 s. A posição é s=10+8t−t². Aos 6 s, s=10+48−36=22 m; o deslocamento é 12 m. A inversão ocorre em t=4 s, quando v=8−2t=0. Nesse instante, s=10+32−16=26 m. A distância percorrida é (26−10)+(26−22)=20 m. A velocidade final é −4 m/s. Confira pela equação sem tempo: v²=64+2(−2)(12)=16, consistente com módulo 4 m/s. O sinal negativo vem da análise temporal, não da raiz quadrada isolada."
      ],
      "warnings": [
        "Não confunda posição final com deslocamento nem omita o quadrado do tempo."
      ],
      "check": [
        "Com v₀=4 m/s, a=2 m/s² e t=3 s: Δs=21 m."
      ]
    },
    "Gráficos do movimento": {
      "theory": [
        "A inclinação do gráfico posição-tempo representa velocidade; a inclinação de velocidade-tempo representa aceleração.",
        "A área algébrica sob v×t representa deslocamento; sob a×t representa variação da velocidade. Áreas abaixo do eixo têm sinal negativo.",
        "Gráficos cinemáticos representam relações entre grandezas e não são desenhos do caminho físico do móvel. Em posição-tempo, a inclinação local fornece velocidade; em velocidade-tempo, fornece aceleração. A área algébrica sob a curva de velocidade corresponde ao deslocamento, e a soma dos módulos das áreas corresponde à distância em uma dimensão. No gráfico aceleração-tempo, a área representa variação de velocidade, não posição. As unidades fornecem uma checagem: área de velocidade multiplicada por tempo tem unidade de comprimento; inclinação de velocidade dividida por tempo tem unidade de aceleração. Identifique as escalas e intervalos antes de calcular."
      ],
      "worked": [
        "Velocidade cresce de 2 a 8 m/s em 3 s: área do trapézio=(2+8)×3/2=15 m.",
        "Um gráfico v×t com 4 m/s por 2 s e −2 m/s por 3 s fornece Δs=8−6=2 m e distância=14 m.",
        "Problema: um gráfico v×t apresenta v=0 em t=0, crescimento linear até 8 m/s em t=4 s, velocidade constante até t=7 s e queda linear até −4 m/s em t=10 s. Primeiro trecho: área triangular 4×8/2=16 m. Segundo: área retangular 3×8=24 m. Terceiro: aceleração (−4−8)/3=−4 m/s² e cruzamento de v=0 em t=9 s. A área positiva é 2×8/2=8 m, e a negativa é −1×4/2=−2 m. Deslocamento total: 16+24+8−2=46 m. Distância total: 50 m. A velocidade final é negativa, embora o deslocamento total seja positivo. Identifique os três intervalos de aceleração."
      ],
      "warnings": [
        "Não confunda altura, inclinação e área do gráfico."
      ],
      "check": [
        "Velocidade passa de 0 a 10 m/s em 5 s linearmente: a=2 m/s² e Δs=25 m."
      ]
    },
    "Queda livre": {
      "theory": [
        "Sem resistência do ar e perto da superfície terrestre, a aceleração é aproximadamente constante e dirigida para baixo.",
        "Escolhendo o eixo positivo para cima, a=−g. Para soltura do repouso, a distância de queda é gt²/2 e a rapidez é gt.",
        "A queda livre ideal ocorre sob ação exclusiva da gravidade. Próximo à superfície terrestre, pode-se adotar g aproximadamente constante, desde que a altura seja pequena em comparação com o raio do planeta. A orientação do eixo determina o sinal da aceleração: para cima positivo, a=−g; para baixo positivo, a=+g. Um lançamento vertical para cima também constitui movimento sob gravidade quando se despreza o ar. No ponto mais alto, a velocidade é momentaneamente nula, mas a aceleração permanece dirigida para baixo. A massa não aparece nas equações cinemáticas desse modelo; efeitos de resistência do ar podem modificar trajetórias reais."
      ],
      "worked": [
        "Uma pedra solta de 45 m, com g=10 m/s², leva √(90/10)=3 s para atingir o solo.",
        "Após 3 s de queda a partir do repouso, a rapidez é 30 m/s.",
        "Problema: uma bola é lançada verticalmente para cima a 20 m/s a partir de uma plataforma de 15 m acima do solo, com g=10 m/s². Usando eixo para cima, y=15+20t−5t². O ápice ocorre quando v=20−10t=0, isto é, t=2 s, e y=35 m. Para chegar ao solo, 15+20t−5t²=0; dividindo por −5, t²−4t−3=0. As raízes são 2±√7; a positiva vale aproximadamente 4,65 s. A velocidade de impacto é 20−10×4,65≈−26,5 m/s. Confira pela relação v²=400+2(−10)(−15)=700. Não utilize o tempo de retorno à altura inicial como tempo de impacto no solo."
      ],
      "warnings": [
        "Não atribua maior aceleração gravitacional a objetos mais pesados no modelo ideal."
      ],
      "check": [
        "De uma altura de 20 m, com g=10 m/s²: tempo de queda=2 s."
      ]
    },
    "Lançamento oblíquo": {
      "theory": [
        "Desprezando o ar, decomponha v₀ em v₀x=v₀cosθ e v₀y=v₀senθ. A aceleração horizontal é zero e a vertical é −g.",
        "Para lançamento e chegada à mesma altura, T=2v₀y/g, alcance=v₀xT e altura máxima=v₀y²/(2g) acima do lançamento.",
        "O lançamento oblíquo ideal resulta da combinação de movimento horizontal uniforme e movimento vertical com aceleração gravitacional constante. As componentes iniciais são v₀cosθ e v₀senθ, com ângulo medido a partir da horizontal. As duas componentes compartilham o mesmo tempo, permitindo calcular posição e velocidade em cada instante. As fórmulas de alcance e duração simétricas valem apenas quando o lançamento e a chegada ocorrem à mesma altura. Para alturas diferentes, resolva primeiro a equação vertical. No ápice, a componente vertical da velocidade se anula, mas a horizontal permanece constante. A trajetória parabólica pressupõe ausência de resistência do ar."
      ],
      "worked": [
        "Com v₀x=12 m/s, v₀y=10 m/s e g=10 m/s², T=2 s, alcance=24 m e altura máxima=5 m.",
        "No ponto mais alto, vy=0, mas vx permanece constante e a aceleração gravitacional não desaparece.",
        "Problema: um objeto é lançado a 25 m/s sob ângulo de 53°, adotando sen53°≈0,8, cos53°≈0,6 e g=10 m/s². As componentes são vx=15 m/s e vy inicial=20 m/s. Se o objeto retorna à altura de lançamento, o tempo total é 2×20/10=4 s, e o alcance é 15×4=60 m. A altura máxima relativa é 20²/(2×10)=20 m. Após 1 s, x=15 m, y=20−5=15 m e vy=10 m/s. A rapidez nesse instante é √(15²+10²)≈18,0 m/s. No ápice, a rapidez é 15 m/s, não zero. Confira a simetria vertical e a independência das componentes."
      ],
      "warnings": [
        "Não use a fórmula de alcance para alturas inicial e final diferentes."
      ],
      "check": [
        "Com v₀y=15 m/s e g=10 m/s², o tempo de subida é 1,5 s."
      ]
    }
  },
  "Dinâmica": {
    "Inércia e primeira lei": {
      "theory": [
        "Em um referencial inercial, a resultante nula implica velocidade vetorial constante. Repouso é um caso particular.",
        "A inércia é a resistência à alteração da velocidade; a massa quantifica a inércia translacional.",
        "A primeira lei de Newton caracteriza referenciais inerciais e estabelece que um corpo mantém repouso ou velocidade vetorial constante quando a resultante externa é nula. Não é necessário existir força no sentido do movimento para manter velocidade constante. Em situações cotidianas, o atrito e a resistência do ar podem exigir uma força motora para compensar forças contrárias, mas a resultante ainda pode ser zero. A massa mede a inércia translacional, e não a quantidade de força que um corpo contém. Em referenciais acelerados, a descrição pode exigir forças inerciais aparentes, diferentes de interações físicas entre corpos."
      ],
      "worked": [
        "Um disco desliza sem atrito a 3 m/s: após 4 s percorre 12 m.",
        "Ao frear um ônibus, o cinto exerce a força necessária para reduzir a velocidade do passageiro.",
        "Problema: um carrinho de 8 kg move-se a 3 m/s sobre piso horizontal enquanto uma força de 12 N para a direita compensa exatamente 12 N de atrito para a esquerda. A resultante horizontal é zero; peso e normal também se equilibram na vertical. Portanto, a velocidade permanece 3 m/s e, em 5 s, o deslocamento é 15 m. Se a força motora for retirada enquanto o atrito mantiver 12 N, a resultante será −12 N e a aceleração será −12/8=−1,5 m/s². O carrinho demora 2 s para parar nesse modelo. Compare os dois casos: forças presentes não significam necessariamente aceleração, e repouso não significa ausência de forças."
      ],
      "warnings": [
        "Não confunda ausência de resultante com ausência de forças."
      ],
      "check": [
        "Um corpo recebe duas forças opostas de 8 N. Sua aceleração é zero."
      ]
    },
    "Força resultante": {
      "theory": [
        "A resultante é a soma vetorial das forças externas sobre o corpo. Escolha eixos e some componentes com sinais.",
        "Para componentes ortogonais Rx e Ry, R=√(Rx²+Ry²). A direção pode ser obtida pela razão entre componentes.",
        "A força resultante é a soma vetorial de todas as forças externas que atuam sobre o sistema escolhido. Para forças em uma linha, atribua sinais conforme os sentidos. Para forças não colineares, projete cada uma em eixos ortogonais e some as respectivas componentes. O módulo da resultante não é geralmente a soma dos módulos. Uma força equilibrante possui mesmo módulo e sentido oposto à resultante. A análise começa pela escolha do corpo e pela identificação de interações reais, como gravidade, contato ou tração. Não inclua forças que atuam em outro corpo nem acrescente uma força denominada movimento."
      ],
      "worked": [
        "Forças de 12 N para leste e 5 N para oeste resultam em 7 N para leste.",
        "Forças perpendiculares de 6 N e 8 N resultam em 10 N.",
        "Problema: um bloco recebe força horizontal de 30 N para leste, outra de 12 N para oeste e força de 24 N para norte. Considerando essas três forças no plano, Rx=30−12=18 N e Ry=24 N. O módulo é √(18²+24²)=30 N. A direção forma ângulo com o leste de arctan(24/18)≈53,1°. Para equilibrar as forças, aplique um vetor com componentes −18 N e −24 N, não simplesmente uma força de 30 N em qualquer direção. Se a massa for 6 kg, as componentes da aceleração serão 3 m/s² e 4 m/s², com módulo 5 m/s². Confira as unidades e os sentidos."
      ],
      "warnings": [
        "Não some módulos de forças não paralelas diretamente."
      ],
      "check": [
        "Forças de 15 N e 9 N em sentidos opostos: resultante de 6 N no sentido da maior."
      ]
    },
    "Segunda lei de Newton": {
      "theory": [
        "Para massa constante em referencial inercial, ΣF=ma. A aceleração tem direção e sentido da resultante.",
        "O diagrama de corpo livre representa apenas forças externas sobre o objeto escolhido. A unidade de força é N=kg·m/s².",
        "A segunda lei relaciona a força externa resultante à taxa de variação da quantidade de movimento. Para massa constante em referencial inercial, reduz-se a ΣF=ma. Cada componente deve obedecer a uma equação própria. Forças de contato podem depender de condições de movimento; por isso, desenhe o diagrama de corpo livre antes de substituir números. Quando dois corpos estão ligados e aceleram juntos, pode-se estudar o conjunto para determinar aceleração e depois isolar um corpo para calcular a interação interna. A resultante e a aceleração têm mesma direção, mas a velocidade pode apontar em sentido diferente."
      ],
      "worked": [
        "Um bloco de 4 kg recebe 18 N para direita e 6 N para esquerda: a=12/4=3 m/s².",
        "Uma resultante de 30 N produz 5 m/s² em um corpo de 6 kg.",
        "Problema: dois blocos de 3 kg e 5 kg, em contato sobre superfície horizontal sem atrito, recebem força de 24 N aplicada ao bloco de 3 kg, empurrando ambos. A massa total é 8 kg, logo a aceleração conjunta é 24/8=3 m/s². Isole o bloco de 5 kg: a única força horizontal sobre ele é a força de contato do primeiro bloco, de módulo 5×3=15 N. No bloco de 3 kg, a resultante é 24−15=9 N, também igual a 3×3. As forças de contato entre blocos são internas ao conjunto e se cancelam na soma global. Não divida a força aplicada apenas pela massa do primeiro bloco."
      ],
      "warnings": [
        "Não substitua a resultante por uma força isolada quando houver outras forças."
      ],
      "check": [
        "Massa de 8 kg e resultante de 24 N: aceleração de 3 m/s²."
      ]
    },
    "Ação e reação": {
      "theory": [
        "As forças de interação entre dois corpos são simultâneas, de mesmo módulo e sentidos opostos.",
        "Cada força atua em um corpo diferente. As acelerações podem ser diferentes porque as massas podem diferir.",
        "A terceira lei estabelece pares de forças de interação entre dois corpos, simultâneos, de mesmo módulo e sentidos opostos. A força que A exerce sobre B e a força que B exerce sobre A atuam em corpos distintos. Por isso, não se cancelam no diagrama de um único corpo. Ao escolher um sistema que contém ambos, as forças do par tornam-se internas e cancelam-se na soma da quantidade de movimento do sistema. A igualdade de forças não implica igualdade de acelerações, pois massas podem ser diferentes. Peso e normal de um corpo apoiado não constituem par de ação e reação, já que atuam sobre o mesmo corpo."
      ],
      "worked": [
        "Uma pessoa empurra um carrinho com 40 N; o carrinho exerce 40 N sobre a pessoa em sentido contrário.",
        "A Terra atrai uma maçã e a maçã atrai a Terra com força de mesmo módulo.",
        "Problema: duas pessoas de massas 50 kg e 75 kg, sobre patins em piso idealmente sem atrito, empurram-se com forças horizontais de 150 N durante 0,4 s. Escolhendo sentidos opostos, os módulos das acelerações são 150/50=3 m/s² e 150/75=2 m/s². Partindo do repouso, os módulos das velocidades finais são 1,2 m/s e 0,8 m/s. As quantidades de movimento têm módulos 60 kg·m/s e sentidos opostos, de modo que a soma permanece zero. O par não cancela a força em cada pessoa. Identifique ainda o par do peso de uma pessoa: a força gravitacional que ela exerce sobre a Terra, não a normal do piso."
      ],
      "warnings": [
        "Peso e normal sobre um livro não constituem um par de ação e reação."
      ],
      "check": [
        "Qual a reação à força da Terra sobre um livro? A força gravitacional do livro sobre a Terra."
      ]
    },
    "Peso e massa": {
      "theory": [
        "Massa é uma propriedade inercial expressa em kg; peso é a força gravitacional P=mg.",
        "A intensidade do campo gravitacional varia com o local. Uma balança de força mede a força de apoio, que pode diferir do peso.",
        "A massa caracteriza inércia e, no modelo newtoniano, permanece constante quando um objeto muda de localização. O peso é a força gravitacional, cuja intensidade é P=mg e cuja direção acompanha o campo local. A aceleração gravitacional varia com o astro e com a distância ao centro. Uma balança de força mede a interação de apoio e pode indicar peso aparente diferente de mg quando há aceleração vertical. A unidade de massa é quilograma e a de força é newton. Em queda livre, a normal pode ser zero mesmo com a gravidade atuando. Não confunda ausência aparente de peso com ausência de campo gravitacional."
      ],
      "worked": [
        "Uma massa de 70 kg sob g=9,8 m/s² pesa 686 N.",
        "Na Lua, com g=1,6 m/s², a mesma massa pesa 112 N.",
        "Problema: uma pessoa de 65 kg está em elevador, com g=10 m/s². Em repouso ou movimento vertical uniforme, a normal vale 650 N. Se o elevador acelera para cima a 2 m/s², N−650=65×2; logo N=780 N. Se acelera para baixo com módulo 2 m/s², N−650=−130 e N=520 N. Durante queda livre ideal, a=−10 m/s² e N=0. O peso gravitacional permanece 650 N no modelo adotado. Compare com a mesma pessoa na Lua, usando g=1,6 m/s²: o peso seria 104 N e a massa continuaria 65 kg. A leitura de apoio depende da aceleração, não apenas do sentido da velocidade."
      ],
      "warnings": [
        "Não expresse força peso em quilogramas."
      ],
      "check": [
        "Um objeto de 12 kg sob g=10 m/s² pesa 120 N."
      ]
    },
    "Força normal": {
      "theory": [
        "A normal é a componente perpendicular da força de contato exercida pela superfície.",
        "Seu módulo depende das demais forças e da aceleração perpendicular. Em plano inclinado sem outras forças perpendiculares, N=mg cosθ.",
        "A força normal é a componente perpendicular da interação de contato com uma superfície. Não existe regra universal que imponha N=mg. Essa igualdade vale em situações específicas, como corpo sobre plano horizontal sem outras forças verticais e sem aceleração vertical. Em planos inclinados, a componente perpendicular do peso é mg cosθ; outras forças podem aumentar ou diminuir a normal. Uma superfície comum pode empurrar, mas não puxar o corpo por contato normal simples. Se a solução exigir normal negativa, a hipótese de contato deve ser revista. O diagrama de forças precisa distinguir normal, atrito e demais interações."
      ],
      "worked": [
        "Um bloco de 5 kg em mesa horizontal recebe força vertical adicional de 20 N para baixo: N=70 N para g=10.",
        "Em elevador acelerando para cima a 2 m/s², uma pessoa de 60 kg recebe N=60×12=720 N.",
        "Problema: um bloco de 10 kg repousa sobre piso horizontal, com g=10 m/s². Uma pessoa puxa o bloco com força de 50 N inclinada 30° acima da horizontal. A componente vertical é 50 sen30°=25 N para cima. Sem aceleração vertical, N+25−100=0, resultando em N=75 N. Se a força for aplicada 30° abaixo da horizontal, a componente vertical passa a apontar para baixo e N=125 N. Em ambos os casos, o peso permanece 100 N. Se o coeficiente de atrito cinético for 0,2, os módulos seriam 15 N e 25 N, respectivamente, durante deslizamento. A orientação da força modifica o contato e, consequentemente, o atrito."
      ],
      "warnings": [
        "Não suponha N=mg em qualquer situação."
      ],
      "check": [
        "Bloco de 10 kg em plano de 60°, g=10: N=50 N, sem outras forças perpendiculares."
      ]
    },
    "Atrito": {
      "theory": [
        "O atrito estático ajusta-se até o limite μeN; o cinético, no modelo usual, tem módulo μcN.",
        "O sentido do atrito se opõe ao deslizamento relativo ou à sua tendência, não necessariamente ao movimento do centro de massa.",
        "O atrito estático responde à tendência de deslizamento relativo entre superfícies e se ajusta até um valor máximo μeN no modelo usual. Enquanto não há deslizamento, seu módulo não precisa ser igual ao máximo. O atrito cinético durante deslizamento é aproximado por μcN, com direção contrária ao movimento relativo no contato. Os coeficientes são adimensionais e dependem das superfícies e condições. A força de atrito pode permitir aceleração de um veículo ou de uma pessoa, portanto não se opõe necessariamente ao deslocamento do centro de massa. Determine primeiro se a condição estática é possível e só depois calcule a aceleração."
      ],
      "worked": [
        "Com N=100 N e μe=0,4, uma força horizontal de 25 N é equilibrada por atrito estático de 25 N.",
        "Se o bloco desliza e μc=0,3, o atrito vale 30 N.",
        "Problema: um bloco de 10 kg está em plano horizontal com g=10 m/s², μe=0,4 e μc=0,3. A normal é 100 N. Se a força horizontal aplicada for 30 N, o atrito estático assume 30 N e o bloco permanece em repouso, pois o máximo é 40 N. Se a força aumentar para 50 N, o limite estático será superado. Durante o deslizamento, o atrito cinético vale 30 N; a resultante é 50−30=20 N e a aceleração é 2 m/s². Se o bloco já deslizar quando a força cair para 20 N, a resultante passa a −10 N e a rapidez diminui até parar. Depois do repouso, a condição estática precisa ser reavaliada."
      ],
      "warnings": [
        "Não use μeN como valor obrigatório do atrito estático."
      ],
      "check": [
        "Com N=80 N e μc=0,25, o atrito cinético vale 20 N."
      ]
    },
    "Plano inclinado": {
      "theory": [
        "Escolha eixos paralelo e perpendicular ao plano. O peso tem componentes mg senθ e mg cosθ.",
        "Sem atrito e sem outras forças, a=g senθ ladeira abaixo. Com atrito cinético durante descida, a=g(senθ−μc cosθ).",
        "Para resolver problemas de plano inclinado, escolha eixos paralelo e perpendicular à superfície, decompondo o peso em mg senθ ao longo da inclinação e mg cosθ perpendicularmente. Sem aceleração normal e outras forças perpendiculares, N=mg cosθ. O atrito estático pode impedir o movimento se a componente paralela não exceder μeN. Durante descida, o atrito cinético aponta para cima do plano; durante subida, aponta para baixo. A aceleração depende da soma das forças e do sentido escolhido, não apenas do ângulo. Em exercícios, confira se o corpo realmente está deslizando antes de usar o coeficiente cinético."
      ],
      "worked": [
        "Para θ=30° e g=10, um bloco sem atrito acelera a 5 m/s².",
        "Para m=4 kg e θ=30°, a componente paralela do peso vale 20 N.",
        "Problema: um bloco de 4 kg está em rampa de 37°, adotando g=10 m/s², sen37°=0,6 e cos37°=0,8. O peso vale 40 N; suas componentes são 24 N para baixo da rampa e 32 N perpendicularmente. Se μe=0,5, o atrito estático máximo vale 16 N, insuficiente para equilíbrio. Com μc=0,25, o atrito durante a descida é 8 N. A resultante paralela é 24−8=16 N e a aceleração é 16/4=4 m/s². Partindo do repouso, após 2 s percorre 8 m e atinge 8 m/s, enquanto a rampa permitir. Se o corpo subisse inicialmente, o atrito teria o mesmo sentido da componente paralela do peso."
      ],
      "warnings": [
        "Não troque seno e cosseno quando o ângulo é medido em relação à horizontal."
      ],
      "check": [
        "Em plano de 30° sem atrito, partindo do repouso por 2 s: v=10 m/s."
      ]
    },
    "Força centrípeta": {
      "theory": [
        "A aceleração radial em movimento circular é v²/r e aponta para o centro.",
        "A resultante radial é mv²/r; pode ser fornecida por atrito, tração, gravidade ou combinação de forças. Não é uma força adicional.",
        "A aceleração centrípeta é a componente radial da aceleração que aponta para o centro da trajetória circular. Mesmo com rapidez constante, a velocidade muda de direção e exige resultante radial. O termo centrípeta descreve a função da soma de forças reais, como tração, gravidade, normal ou atrito, e não uma interação adicional a ser desenhada no diagrama. A intensidade radial é mv²/r. Caso a rapidez varie, também pode existir aceleração tangencial. A direção da velocidade instantânea é tangente à trajetória. Em curvas horizontais, a disponibilidade de atrito pode limitar a rapidez compatível com o raio."
      ],
      "worked": [
        "Um corpo de 3 kg a 6 m/s em raio de 2 m exige resultante radial de 54 N.",
        "Dobrar a rapidez mantendo o raio quadruplica a resultante radial.",
        "Problema: em uma curva horizontal idealizada de raio 50 m, um veículo de 1000 kg desloca-se a 10 m/s. A aceleração radial é 10²/50=2 m/s²; a resultante radial vale 2000 N. Se a única força horizontal disponível for atrito estático e g=10 m/s², a normal vale 10000 N. Com μe=0,4, o limite de atrito é 4000 N. O modelo fornece rapidez máxima teórica √(μeg r)=√200≈14,1 m/s, sem considerar condições reais de condução. Dobrar a rapidez inicial para 20 m/s exigiria 8000 N, acima desse limite. O resultado é exercício idealizado, não recomendação de velocidade na via. Identifique a força real que exerce o papel centrípeto."
      ],
      "warnings": [
        "Não confunda velocidade tangencial com aceleração radial."
      ],
      "check": [
        "Massa de 2 kg, rapidez de 5 m/s e raio de 10 m: resultante radial de 5 N."
      ]
    },
    "Equilíbrio de forças": {
      "theory": [
        "Equilíbrio translacional exige ΣFx=0 e ΣFy=0, podendo ocorrer em repouso ou movimento uniforme.",
        "Para equilíbrio estático de um corpo rígido também é necessário torque resultante nulo. O torque depende da força e do braço perpendicular.",
        "O equilíbrio translacional exige que a soma vetorial das forças externas seja zero. Um corpo em equilíbrio pode estar em repouso ou em movimento retilíneo uniforme. Para um corpo rígido permanecer sem aceleração angular, a soma dos torques também deve ser nula. O torque de uma força em relação a um ponto depende do braço perpendicular: τ=F d, quando d é a distância perpendicular à linha de ação. Escolher um ponto de rotação conveniente pode eliminar torques de forças desconhecidas. A condição de equilíbrio não exige ausência de forças nem torques individuais; exige compensação das resultantes."
      ],
      "worked": [
        "Uma luminária de peso 80 N suspensa por dois cabos verticais iguais recebe 40 N de cada cabo.",
        "Em uma alavanca ideal, 20 N a 3 m equilibram 60 N a 1 m do lado oposto.",
        "Problema: uma barra horizontal ideal, de massa desprezível, é sustentada em dois apoios separados por 4 m. Uma carga de 120 N é aplicada a 1 m do apoio esquerdo. Denomine reações RA e RB. O equilíbrio vertical exige RA+RB=120 N. Tomando torques em relação ao apoio esquerdo, RB×4−120×1=0, logo RB=30 N. Portanto RA=90 N. Confira em relação ao apoio direito: RA×4=120×3=360 N·m. Se a carga estivesse exatamente no centro, as reações seriam 60 N cada. A soma de forças sozinha não permite encontrar ambas as reações; a condição de torque fornece a segunda equação. A solução pressupõe barra rígida ideal e apoios adequados."
      ],
      "warnings": [
        "Não conclua equilíbrio rotacional apenas pela soma nula de forças."
      ],
      "check": [
        "Uma força horizontal de 35 N é equilibrada por outra de 35 N em sentido oposto."
      ]
    }
  },
  "Gravitação": {
    "Gravitação universal": {
      "theory": [
        "A interação gravitacional entre massas puntiformes é atrativa e tem intensidade F=Gm₁m₂/r².",
        "A distância r é medida entre centros para corpos esféricos externamente. A força diminui com o quadrado da distância."
      ],
      "worked": [
        "Triplicar r reduz F a F/9.",
        "Dobrar ambas as massas quadruplica F para r fixo."
      ],
      "warnings": [
        "Não use distância entre superfícies no lugar da distância entre centros."
      ],
      "check": [
        "Se r cai à metade, F quadruplica."
      ]
    },
    "Constante gravitacional": {
      "theory": [
        "G≈6,674×10⁻¹¹ N·m²/kg² é a constante universal da gravitação.",
        "A análise dimensional de Gm₁m₂/r² fornece newtons. G não é a aceleração local g."
      ],
      "worked": [
        "Duas massas de 1 kg separadas por 1 m atraem-se com aproximadamente 6,674×10⁻¹¹ N.",
        "Para massas de 2 e 3 kg a 1 m, F≈4,00×10⁻¹⁰ N."
      ],
      "warnings": [
        "Não substitua G por 9,8 m/s²."
      ],
      "check": [
        "Qual a unidade de G? N·m²/kg²."
      ]
    },
    "Campo gravitacional": {
      "theory": [
        "O campo de uma massa esférica M, externamente, tem intensidade g=GM/r² e aponta para seu centro.",
        "A força sobre uma massa de teste é P=mg. Campos de várias fontes somam-se vetorialmente."
      ],
      "worked": [
        "Se g=8 N/kg, uma massa de 5 kg recebe força de 40 N.",
        "A uma distância de dois raios do centro terrestre, g vale aproximadamente um quarto do valor superficial."
      ],
      "warnings": [
        "Não confunda altitude com distância ao centro."
      ],
      "check": [
        "Se g=4 N/kg e m=3 kg, P=12 N."
      ]
    },
    "Peso em outros astros": {
      "theory": [
        "A massa permanece constante quando o corpo muda de astro, mas o peso depende do campo gravitacional local.",
        "Para um astro esférico, g superficial depende de M/R²; peso aparente também depende da aceleração do apoio."
      ],
      "worked": [
        "Uma massa de 50 kg pesa 80 N na Lua para g=1,6 m/s².",
        "Na Terra, adotando g=10, a mesma massa pesa 500 N."
      ],
      "warnings": [
        "Não expresse peso em kg."
      ],
      "check": [
        "Uma massa de 20 kg em Marte, g=3,7, pesa 74 N."
      ]
    },
    "Órbitas e gravidade": {
      "theory": [
        "Um satélite em órbita ideal está em queda livre contínua sob a atração gravitacional.",
        "Em órbita circular, GMm/r²=mv²/r. A aceleração aponta para o centro, enquanto a velocidade é tangente."
      ],
      "worked": [
        "Um satélite em órbita circular não necessita de propulsão contínua no modelo sem resistência.",
        "Astronautas em órbita experimentam ausência aparente de peso por compartilharem a queda livre da nave."
      ],
      "warnings": [
        "Não atribua a flutuação à ausência de gravidade."
      ],
      "check": [
        "Qual força fornece a resultante radial de uma órbita ideal? Gravidade."
      ]
    },
    "Velocidade orbital": {
      "theory": [
        "Para órbita circular em torno de massa dominante M, v=√(GM/r).",
        "O período é T=2πr/v. Aumentar o raio diminui a rapidez orbital e aumenta o período."
      ],
      "worked": [
        "Quadruplicar r reduz v à metade.",
        "Se v=4 km/s e r=8000 km, T=4000π s, aproximadamente 3,49 h."
      ],
      "warnings": [
        "Não aplique a fórmula circular diretamente a qualquer ponto de uma órbita elíptica."
      ],
      "check": [
        "Se r aumenta nove vezes, v cai a um terço."
      ]
    },
    "Primeira lei de Kepler": {
      "theory": [
        "A órbita planetária ideal é uma elipse com o Sol em um dos focos.",
        "O semieixo maior a caracteriza o tamanho da elipse; a excentricidade caracteriza seu afastamento da forma circular."
      ],
      "worked": [
        "Uma órbita com a=10 unidades e excentricidade 0,2 tem periélio a(1−e)=8.",
        "O afélio dessa órbita é a(1+e)=12 unidades."
      ],
      "warnings": [
        "Não coloque o Sol obrigatoriamente no centro geométrico."
      ],
      "check": [
        "Para e=0, qual a forma da órbita? Circular."
      ]
    },
    "Segunda lei de Kepler": {
      "theory": [
        "O segmento que liga o Sol ao planeta varre áreas iguais em intervalos iguais.",
        "A lei decorre da conservação do momento angular sob força central. No periélio e afélio, rv tem o mesmo valor."
      ],
      "worked": [
        "Se o afélio tem o dobro da distância do periélio, a rapidez no periélio é o dobro da rapidez no afélio.",
        "Em tempos iguais, o arco próximo ao periélio tende a ser mais longo."
      ],
      "warnings": [
        "Não confunda áreas iguais com distâncias iguais."
      ],
      "check": [
        "Em qual extremo da órbita a rapidez é maior? Periélio."
      ]
    },
    "Terceira lei de Kepler": {
      "theory": [
        "Para corpos de massa desprezível orbitando a mesma massa central, T²/a³=4π²/(GM).",
        "A razão entre períodos é (a₂/a₁)^(3/2), desde que a massa central seja a mesma."
      ],
      "worked": [
        "Se o semieixo maior quadruplica, o período aumenta oito vezes.",
        "Uma órbita solar de 4 UA tem período aproximado de 8 anos terrestres."
      ],
      "warnings": [
        "Não compare diretamente constantes de órbitas em torno de astros de massas diferentes."
      ],
      "check": [
        "Se a₂/a₁=9, T₂/T₁=27."
      ]
    },
    "Energia gravitacional": {
      "theory": [
        "Para massas puntiformes, U=−GMm/r, escolhendo energia potencial nula no infinito.",
        "Perto da superfície, ΔU≈mgΔh. Em órbita circular ideal, a energia mecânica total é −GMm/(2r)."
      ],
      "worked": [
        "Elevar 4 kg por 5 m com g=10 aumenta U em 200 J.",
        "Um objeto em queda ideal perde energia potencial e ganha energia cinética na mesma quantidade."
      ],
      "warnings": [
        "Não use mgh para grandes variações de distância ao centro do astro."
      ],
      "check": [
        "Elevar 3 kg por 2 m com g=10 aumenta U em 60 J."
      ]
    }
  },
  "Hidrostática": {
    "Densidade": {
      "theory": [
        "A densidade média ρ=m/V relaciona massa e volume; em materiais homogêneos é uma propriedade intensiva. 1 g/cm³ equivale a 1000 kg/m³."
      ],
      "worked": [
        "Uma amostra de 540 g ocupa 200 cm³: ρ=2,7 g/cm³=2700 kg/m³."
      ],
      "warnings": [
        "Não confunda densidade com peso específico, que vale ρg."
      ],
      "check": [
        "800 kg/m³ equivalem a 0,8 g/cm³."
      ]
    },
    "Pressão": {
      "theory": [
        "A pressão média de uma força normal distribuída é p=F/A. Em fluidos estáticos a pressão atua perpendicularmente às superfícies."
      ],
      "worked": [
        "Uma força de 600 N sobre 0,03 m² produz 20 000 Pa; dobrar a área reduz a pressão à metade."
      ],
      "warnings": [
        "Converta cm² para m² multiplicando por 10⁻⁴."
      ],
      "check": [
        "100 N sobre 0,02 m² produzem 5000 Pa."
      ]
    },
    "Pressão hidrostática": {
      "theory": [
        "Para fluido homogêneo em repouso e gravidade uniforme, a diferença de pressão entre níveis é Δp=ρgh. Pontos na mesma altura de um líquido conectado têm a mesma pressão."
      ],
      "worked": [
        "Em água, a 5 m de profundidade, com g=10, Δp=1000×10×5=50 kPa."
      ],
      "warnings": [
        "Use profundidade vertical, não o comprimento inclinado do recipiente."
      ],
      "check": [
        "A 3 m em água, Δp=30 kPa."
      ]
    },
    "Pressão absoluta": {
      "theory": [
        "A pressão absoluta é medida em relação ao vácuo; a manométrica é medida em relação à pressão ambiente. Em recipiente aberto, pabs=patm+ρgh."
      ],
      "worked": [
        "Com patm=101 kPa e pressão manométrica de 40 kPa, pabs=141 kPa."
      ],
      "warnings": [
        "Não some a pressão atmosférica duas vezes."
      ],
      "check": [
        "Se pabs=150 kPa e patm=100 kPa, a pressão manométrica é 50 kPa."
      ]
    },
    "Princípio de Pascal": {
      "theory": [
        "Uma variação de pressão imposta a um fluido confinado em equilíbrio transmite-se integralmente pelo fluido. Isso não elimina diferenças hidrostáticas entre alturas."
      ],
      "worked": [
        "Um acréscimo de 20 kPa sobre um pistão gera acréscimo de força de 200 N em outro pistão de 0,01 m²."
      ],
      "warnings": [
        "O princípio transmite variações de pressão, não forças iguais."
      ],
      "check": [
        "Uma variação de 5 kPa em 0,02 m² produz 100 N adicionais."
      ]
    },
    "Prensa hidráulica": {
      "theory": [
        "Em pistões ideais à mesma altura, F₁/A₁=F₂/A₂. A conservação de volume implica A₁d₁=A₂d₂, preservando o trabalho ideal."
      ],
      "worked": [
        "Com áreas de 5 e 100 cm², uma força de 50 N gera 1000 N; deslocar o pistão menor 20 cm eleva o maior 1 cm."
      ],
      "warnings": [
        "Multiplicar força não significa criar energia."
      ],
      "check": [
        "Uma razão de áreas 8 multiplica a força por 8 e divide o deslocamento por 8."
      ]
    },
    "Empuxo de Arquimedes": {
      "theory": [
        "O empuxo resulta da diferença de pressão entre as regiões inferiores e superiores do corpo. Sua intensidade é E=ρfluido g Vdeslocado."
      ],
      "worked": [
        "Um corpo totalmente imerso de 0,003 m³ em água recebe 30 N de empuxo; se pesa 50 N, seu peso aparente é 20 N quando sustentado."
      ],
      "warnings": [
        "Use a densidade do fluido e o volume efetivamente deslocado."
      ],
      "check": [
        "Em água, deslocar 0,001 m³ produz 10 N de empuxo."
      ]
    },
    "Flutuação": {
      "theory": [
        "Sem outras forças verticais relevantes, um corpo flutuante em equilíbrio tem E=P. Para corpo homogêneo, Vsub/Vtotal=ρcorpo/ρfluido."
      ],
      "worked": [
        "Um bloco de densidade 600 kg/m³ flutua em água com 60% do volume submerso; em fluido de 800 kg/m³, a fração é 75%."
      ],
      "warnings": [
        "A fração submersa é uma razão de volumes, não necessariamente de alturas."
      ],
      "check": [
        "Um bloco de 900 kg/m³ em água fica 90% submerso."
      ]
    },
    "Vasos comunicantes": {
      "theory": [
        "Em vasos conectados contendo o mesmo líquido em repouso, superfícies livres sob igual pressão externa atingem a mesma altura. Com líquidos imiscíveis, compare pressões em um nível comum."
      ],
      "worked": [
        "Uma coluna de óleo de 10 cm e densidade 800 kg/m³ equilibra uma coluna de água de 8 cm acima do mesmo nível de referência."
      ],
      "warnings": [
        "Despreze capilaridade apenas quando as dimensões permitirem."
      ],
      "check": [
        "A largura dos vasos não altera o nível de equilíbrio no modelo ideal."
      ]
    },
    "Tensão superficial": {
      "theory": [
        "A tensão superficial γ mede energia por área ou força por comprimento e decorre das interações moleculares. A força depende da geometria e da orientação da linha de contato."
      ],
      "worked": [
        "Em uma película de duas interfaces, um fio móvel de 0,05 m sujeito a γ=0,03 N/m recebe força 2γL=0,003 N."
      ],
      "warnings": [
        "Não confunda tensão superficial, em N/m, com pressão, em Pa."
      ],
      "check": [
        "Uma única interface com γ=0,07 N/m e linha de 0,1 m exerce componente máxima de 0,007 N."
      ]
    }
  },
  "Termologia": {
    "Temperatura e equilíbrio": {
      "theory": [
        "A temperatura caracteriza o estado térmico e determina o sentido espontâneo da transferência de calor entre sistemas em contato.",
        "A lei zero estabelece que, se A e B estão em equilíbrio térmico com C, estão em equilíbrio entre si; isso fundamenta a termometria."
      ],
      "worked": [
        "Um termômetro inicialmente a 20 °C em água a 40 °C recebe energia até estabilizar, supondo água suficientemente abundante.",
        "Dois corpos a 30 °C podem ter massas e energias internas diferentes, mas não apresentam fluxo líquido de calor entre si."
      ],
      "warnings": [
        "Temperatura não é quantidade de calor armazenada."
      ],
      "check": [
        "Se A e B estão em equilíbrio com C, A e B têm a mesma temperatura."
      ]
    },
    "Escalas Celsius e Kelvin": {
      "theory": [
        "A escala Kelvin usa o zero absoluto como origem; T=t+273,15, com t em °C e T em K.",
        "Intervalos têm o mesmo tamanho nas duas escalas: ΔT em K é numericamente igual a Δt em °C."
      ],
      "worked": [
        "−20 °C equivalem a 253,15 K.",
        "Aquecer de 10 a 35 °C corresponde a uma variação de 25 K."
      ],
      "warnings": [
        "Não some 273,15 a uma diferença de temperatura."
      ],
      "check": [
        "300 K equivalem a 26,85 °C."
      ]
    },
    "Calor e energia interna": {
      "theory": [
        "Calor é energia transferida por diferença de temperatura, não uma propriedade armazenada no corpo.",
        "Energia interna inclui contribuições microscópicas cinéticas e potenciais; pode variar por calor ou trabalho."
      ],
      "worked": [
        "Uma compressão adiabática de gás pode aumentar sua energia interna sem receber calor.",
        "Uma colher fria em contato com sopa quente recebe calor até aproximar-se do equilíbrio."
      ],
      "warnings": [
        "Não confunda energia interna com temperatura ou calor."
      ],
      "check": [
        "É possível aumentar a energia interna sem transferência de calor? Sim, por trabalho."
      ]
    },
    "Calor sensível": {
      "theory": [
        "Sem mudança de fase e com calor específico aproximadamente constante, Q=mcΔT.",
        "A capacidade térmica C=mc expressa a energia necessária por unidade de variação térmica; em um sistema isolado, a soma das trocas de calor é zero."
      ],
      "worked": [
        "500 g de água com c=4200 J/(kg·K), aquecidos 20 K, recebem 42 kJ.",
        "Misturar massas iguais de água a 20 e 60 °C em recipiente ideal isolado produz 40 °C."
      ],
      "warnings": [
        "Compatibilize unidades de massa e calor específico."
      ],
      "check": [
        "2 kg de água resfriados 5 K cedem 42 kJ."
      ]
    },
    "Calor latente": {
      "theory": [
        "Durante uma transição de fase de substância pura à pressão constante, a temperatura pode permanecer constante enquanto energia é trocada.",
        "Q=mL, sendo L o calor latente específico; fusão e vaporização absorvem energia, solidificação e condensação liberam energia."
      ],
      "worked": [
        "Fundir 0,25 kg de gelo a 0 °C requer 83,5 kJ se L=334 kJ/kg.",
        "Para aquecer gelo abaixo de 0 °C e depois fundi-lo, some mcΔT e mL."
      ],
      "warnings": [
        "Não aplique mcΔT à etapa de mudança de fase isotérmica."
      ],
      "check": [
        "Solidificar 0,5 kg de água libera 167 kJ."
      ]
    },
    "Dilatação linear": {
      "theory": [
        "Para pequenas variações de temperatura, ΔL=αL₀ΔT; α é o coeficiente de dilatação linear.",
        "O comprimento final é L₀+ΔL; restrições mecânicas podem produzir tensões térmicas."
      ],
      "worked": [
        "Uma barra de 2 m com α=12×10⁻⁶ K⁻¹ aquecida 50 K alonga 1,2 mm.",
        "Uma junta de expansão permite acomodar a variação de comprimento de uma ponte."
      ],
      "warnings": [
        "Não use o comprimento final no lugar de L₀ na aproximação usual."
      ],
      "check": [
        "Uma barra de 1 m com α=10⁻⁵ K⁻¹ e ΔT=30 K alonga 0,3 mm."
      ]
    },
    "Dilatação volumétrica": {
      "theory": [
        "Para sólidos isotrópicos e pequenas deformações, β≈3α e ΔV=βV₀ΔT.",
        "Em líquidos contidos, a dilatação aparente depende também da expansão do recipiente; aproximadamente βaparente=βlíquido−βrecipiente."
      ],
      "worked": [
        "Um sólido de 2 L com β=60×10⁻⁶ K⁻¹ aquecido 50 K aumenta 6 mL.",
        "Um líquido de 1 L com β=800×10⁻⁶ K⁻¹ em recipiente com β=30×10⁻⁶ K⁻¹, aquecido 10 K, apresenta expansão aparente de 7,7 mL."
      ],
      "warnings": [
        "A relação β≈3α não é universal para materiais anisotrópicos."
      ],
      "check": [
        "Se α=20×10⁻⁶ K⁻¹, β≈60×10⁻⁶ K⁻¹."
      ]
    },
    "Condução térmica": {
      "theory": [
        "A condução transfere energia por interações microscópicas, sem transporte macroscópico de matéria.",
        "Em uma parede plana homogênea em regime estacionário, a taxa de transferência é kAΔT/L, sendo k a condutividade térmica."
      ],
      "worked": [
        "Uma placa com k=0,5 W/(m·K), A=2 m², L=0,1 m e ΔT=10 K conduz 100 W.",
        "Dobrar a espessura da placa reduz à metade a taxa, mantendo as demais condições."
      ],
      "warnings": [
        "Condutividade térmica não é calor específico."
      ],
      "check": [
        "Se a área dobra, a taxa de condução dobra nas mesmas condições."
      ]
    },
    "Convecção térmica": {
      "theory": [
        "A convecção transporta energia pelo movimento de um fluido; pode ser natural, por diferenças de densidade sob gravidade, ou forçada, por ventiladores e bombas.",
        "Uma camada de fluido junto a uma superfície troca calor e é renovada pelo escoamento."
      ],
      "worked": [
        "Um ventilador aumenta a troca térmica entre a pele e o ar quando as condições favorecem a perda de calor.",
        "Água aquecida por baixo pode estabelecer circulação devido ao empuxo sobre regiões menos densas."
      ],
      "warnings": [
        "Convecção não ocorre por escoamento macroscópico em sólidos rígidos."
      ],
      "check": [
        "Um radiador com ventilador exemplifica convecção forçada."
      ]
    },
    "Radiação térmica": {
      "theory": [
        "A radiação térmica é transferência de energia por ondas eletromagnéticas e pode ocorrer no vácuo.",
        "Para uma superfície cinzenta em ambiente isotérmico ideal, a potência líquida é εσA(T⁴−Tamb⁴), com temperaturas absolutas."
      ],
      "worked": [
        "Um corpo negro a 600 K emite 16 vezes a potência por área de outro a 300 K.",
        "Superfícies de baixa emissividade podem reduzir trocas radiativas em isolamento térmico."
      ],
      "warnings": [
        "Use kelvin nas relações de quarta potência; emissão e absorção ocorrem simultaneamente."
      ],
      "check": [
        "Dois corpos à mesma temperatura em equilíbrio radiativo têm troca líquida nula."
      ]
    }
  },
  "Termodinâmica": {
    "Sistema e vizinhança": {
      "theory": [
        "A fronteira delimita o sistema e pode ser fixa ou móvel. Um sistema aberto troca matéria e energia; um fechado troca energia, mas não matéria; um isolado não troca nenhuma delas.",
        "A classificação depende da fronteira escolhida, não apenas do equipamento."
      ],
      "worked": [
        "Um gás em cilindro vedado com pistão móvel é fechado: pode realizar trabalho sem perder massa.",
        "Uma turbina com fluxo contínuo de vapor é um sistema aberto."
      ],
      "warnings": [
        "Recipiente fechado não significa necessariamente isolamento térmico."
      ],
      "check": [
        "Uma garrafa perfeitamente isolada e vedada idealiza um sistema isolado."
      ]
    },
    "Pressão e volume de gases": {
      "theory": [
        "A pressão macroscópica decorre da transferência de momento nas colisões das moléculas com as paredes. O volume corresponde ao espaço disponível ao gás.",
        "Em equilíbrio, pressão, volume e temperatura caracterizam o estado de uma quantidade fixa de gás simples."
      ],
      "worked": [
        "Uma pressão de 200 kPa sobre pistão de 0,01 m² produz força de 2000 N.",
        "Um volume de 3 L corresponde a 0,003 m³."
      ],
      "warnings": [
        "Use pressão absoluta nas equações de estado."
      ],
      "check": [
        "Se a pressão manométrica é 50 kPa e a atmosférica 100 kPa, a absoluta é 150 kPa."
      ]
    },
    "Lei de Boyle": {
      "theory": [
        "Para quantidade fixa de gás ideal em processo isotérmico, p₁V₁=p₂V₂.",
        "O gráfico p×V é uma hipérbole: pressão e volume são inversamente proporcionais."
      ],
      "worked": [
        "Um gás a 100 kPa ocupa 6 L. Comprimido isotermicamente até 2 L, atinge 300 kPa.",
        "Uma expansão de 4 para 8 L reduz a pressão de 200 para 100 kPa."
      ],
      "warnings": [
        "A relação exige temperatura e quantidade de matéria constantes."
      ],
      "check": [
        "Triplicar o volume reduz a pressão a um terço."
      ]
    },
    "Lei de Charles": {
      "theory": [
        "Para quantidade fixa de gás ideal sob pressão constante, V₁/T₁=V₂/T₂.",
        "A proporcionalidade vale para temperatura absoluta em kelvin, não para valores em Celsius."
      ],
      "worked": [
        "Um gás de 2 L a 300 K aquecido até 450 K ocupa 3 L.",
        "Um gás de 4 L a 27 °C aquecido até 127 °C ocupa aproximadamente 5,33 L."
      ],
      "warnings": [
        "Não divida diretamente temperaturas em Celsius."
      ],
      "check": [
        "Resfriar de 400 K para 200 K reduz o volume à metade."
      ]
    },
    "Equação dos gases ideais": {
      "theory": [
        "A equação pV=nRT descreve o modelo de gás ideal, com R≈8,314 J/(mol·K) no SI.",
        "O modelo aproxima melhor gases pouco densos e longe da condensação; n=m/M relaciona massa e quantidade de matéria."
      ],
      "worked": [
        "Um mol a 300 K em 0,025 m³ exerce aproximadamente 99,8 kPa.",
        "Dois mols a 300 K e 100 kPa ocupam aproximadamente 0,0499 m³."
      ],
      "warnings": [
        "Não misture litros com pascals ao usar R em unidades SI."
      ],
      "check": [
        "A volume e temperatura fixos, dobrar n dobra p."
      ]
    },
    "Trabalho de um gás": {
      "theory": [
        "Em expansão quase estática, W=∫p dV representa o trabalho de fronteira realizado pelo gás; a área sob a curva p×V fornece seu valor.",
        "Na convenção adotada, expansão tem W positivo, compressão tem W negativo e processo isocórico tem W nulo."
      ],
      "worked": [
        "A 150 kPa, expandir de 2 para 5 L produz W=450 J.",
        "Comprimir 0,004 m³ sob pressão constante de 100 kPa resulta em W=−400 J."
      ],
      "warnings": [
        "Não use pΔV com pressão variável sem justificar a pressão média adequada."
      ],
      "check": [
        "Em volume constante, o trabalho de fronteira é zero."
      ]
    },
    "Primeira lei": {
      "theory": [
        "Para sistema fechado sem variações macroscópicas relevantes de energia cinética e potencial, ΔU=Q−W, com Q recebido e W realizado pelo sistema.",
        "Energia interna é função de estado; calor e trabalho dependem do caminho. Para gás ideal, U depende da temperatura."
      ],
      "worked": [
        "Receber 800 J e realizar 300 J aumenta U em 500 J.",
        "Ceder 100 J enquanto recebe 250 J de trabalho produz ΔU=−100−(−250)=150 J."
      ],
      "warnings": [
        "Declare a convenção de sinais antes de substituir valores."
      ],
      "check": [
        "Se Q=200 J e ΔU=80 J, W=120 J."
      ]
    },
    "Transformação adiabática": {
      "theory": [
        "Em processo adiabático Q=0, portanto ΔU=−W na convenção adotada. Expansão com trabalho tende a resfriar um gás ideal.",
        "Para gás ideal em processo adiabático reversível com capacidades térmicas constantes, pV^γ é constante, com γ=Cp/Cv."
      ],
      "worked": [
        "Um gás isolado recebe 350 J de trabalho durante compressão: ΔU=350 J.",
        "Uma expansão adiabática que realiza 120 J reduz U em 120 J."
      ],
      "warnings": [
        "Adiabático não significa isotérmico; processo rápido apenas aproxima isolamento quando a troca térmica é desprezível."
      ],
      "check": [
        "Se W=−80 J e Q=0, ΔU=80 J."
      ]
    },
    "Segunda lei e entropia": {
      "theory": [
        "A entropia é função de estado; para transferência reversível infinitesimal, dS=δQrev/T.",
        "Em sistema isolado, ΔStotal≥0: igualdade no limite reversível e aumento em processos irreversíveis."
      ],
      "worked": [
        "Transferir 600 J de reservatório a 400 K para outro a 300 K gera ΔStotal=−600/400+600/300=0,5 J/K.",
        "Uma expansão livre de gás ideal em recipiente isolado aumenta a entropia mesmo com Q=0."
      ],
      "warnings": [
        "A entropia de um subsistema pode diminuir; a restrição vale para o conjunto isolado."
      ],
      "check": [
        "Uma transferência espontânea de calor entre temperaturas diferentes gera entropia positiva."
      ]
    },
    "Máquinas térmicas": {
      "theory": [
        "Em um ciclo, ΔU=0 e Wlíquido=Qquente−Qfria, usando magnitudes positivas dos calores recebido e rejeitado.",
        "O rendimento η=Wlíquido/Qquente é limitado pelo rendimento de Carnot, ηmáx=1−Tfria/Tquente, com temperaturas em kelvin."
      ],
      "worked": [
        "Uma máquina recebe 2000 J e rejeita 1400 J: realiza 600 J e tem rendimento de 30%.",
        "Entre 600 K e 300 K, o rendimento máximo teórico é 50%."
      ],
      "warnings": [
        "Não confunda rendimento de máquina térmica com coeficiente de desempenho de refrigerador."
      ],
      "check": [
        "Receber 800 J e realizar 200 J implica rendimento de 25% e rejeição de 600 J."
      ]
    }
  },
  "Ondulatória e Acústica": {
    "Conceito de onda": {
      "theory": [
        "Uma onda é uma perturbação que se propaga, transportando energia e podendo transmitir informação. Em ondas mecânicas, elementos do meio oscilam localmente em torno do equilíbrio.",
        "Ondas mecânicas exigem meio material; ondas eletromagnéticas podem propagar-se no vácuo. Uma onda periódica repete seu padrão espacial e temporal."
      ],
      "worked": [
        "Uma pulsação em corda percorre 6 m em 2 s: sua velocidade média é 3 m/s, embora cada ponto da corda oscile localmente.",
        "Uma onda sonora transfere energia do alto-falante ao ouvido por variações de pressão."
      ],
      "warnings": [
        "Não confunda velocidade de propagação com velocidade de oscilação das partículas."
      ],
      "check": [
        "A luz solar pode chegar à Terra pelo vácuo; o som não."
      ]
    },
    "Ondas transversais e longitudinais": {
      "theory": [
        "Em ondas transversais, o deslocamento oscilatório é perpendicular à direção de propagação; em longitudinais, é paralelo.",
        "No ar, o som consiste em compressões e rarefações longitudinais. Ondas superficiais na água podem combinar componentes de movimento."
      ],
      "worked": [
        "Uma corda horizontal perturbada verticalmente apresenta onda transversal.",
        "Uma mola comprimida e solta ao longo de seu eixo pode transmitir pulsos longitudinais."
      ],
      "warnings": [
        "A classificação depende da direção da oscilação em relação à propagação, não da orientação absoluta."
      ],
      "check": [
        "Uma onda que avança para a direita enquanto o meio oscila verticalmente é transversal."
      ]
    },
    "Frequência e período": {
      "theory": [
        "O período T é o tempo de uma oscilação completa; a frequência f é o número de ciclos por segundo, f=1/T.",
        "A frequência é medida em hertz (Hz), e o período em segundos. Para N ciclos em intervalo Δt, f=N/Δt."
      ],
      "worked": [
        "Uma fonte completa 120 oscilações em 4 s: f=30 Hz e T≈0,0333 s.",
        "Um período de 5 ms corresponde a f=1/0,005=200 Hz."
      ],
      "warnings": [
        "Converta milissegundos em segundos antes de calcular a frequência."
      ],
      "check": [
        "Uma fonte de 250 Hz tem período de 4 ms."
      ]
    },
    "Velocidade da onda": {
      "theory": [
        "Para onda periódica, v=λf, onde λ é a distância entre pontos consecutivos em mesma fase.",
        "Em meio não dispersivo, a velocidade depende das propriedades do meio. Em uma corda ideal, v=√(F/μ), com tensão F e densidade linear μ."
      ],
      "worked": [
        "Som a 340 m/s com frequência de 680 Hz possui λ=0,5 m.",
        "Uma corda sob tensão de 100 N com μ=0,01 kg/m apresenta velocidade de 100 m/s."
      ],
      "warnings": [
        "Não suponha que aumentar a frequência necessariamente aumenta a velocidade no mesmo meio."
      ],
      "check": [
        "Uma onda de 4 Hz e λ=3 m propaga-se a 12 m/s."
      ]
    },
    "Amplitude e intensidade": {
      "theory": [
        "Amplitude é o afastamento máximo de uma grandeza oscilante em relação ao equilíbrio. Intensidade é potência média por unidade de área.",
        "Em ondas harmônicas lineares sob condições equivalentes, a intensidade é proporcional ao quadrado da amplitude."
      ],
      "worked": [
        "Dobrar a amplitude de uma onda mantendo as demais condições quadruplica sua intensidade.",
        "Uma potência de 2 W distribuída uniformemente em 4 m² resulta em intensidade de 0,5 W/m²."
      ],
      "warnings": [
        "Amplitude não determina por si só a frequência nem o comprimento de onda."
      ],
      "check": [
        "Triplicar a amplitude multiplica a intensidade por nove nas condições indicadas."
      ]
    },
    "Reflexão de ondas": {
      "theory": [
        "A reflexão ocorre quando parte da energia incidente retorna ao meio original. Em reflexão especular, o ângulo de reflexão iguala o de incidência, ambos medidos em relação à normal.",
        "Em uma corda ideal, a reflexão em extremidade fixa inverte o pulso; em extremidade livre, não o inverte."
      ],
      "worked": [
        "Um eco retorna após 0,4 s com velocidade sonora de 340 m/s: a parede está a 68 m.",
        "Um raio incidente a 35° da normal reflete a 35° da normal."
      ],
      "warnings": [
        "No cálculo do eco, o tempo inclui ida e volta."
      ],
      "check": [
        "Um eco de 0,2 s corresponde a 34 m de distância se v=340 m/s."
      ]
    },
    "Refração de ondas": {
      "theory": [
        "Ao atravessar uma interface estacionária, a frequência permanece constante, mas velocidade e comprimento de onda podem mudar.",
        "Para ondas com velocidades v₁ e v₂, a refração oblíqua obedece à relação senθ₁/v₁=senθ₂/v₂ no modelo isotrópico usual."
      ],
      "worked": [
        "Uma onda de 10 Hz passa de velocidade 4 para 2 m/s: λ muda de 0,4 para 0,2 m.",
        "Na incidência normal, pode haver mudança de velocidade sem desvio angular."
      ],
      "warnings": [
        "Não atribua mudança de frequência à simples passagem por interface estacionária."
      ],
      "check": [
        "Se a velocidade cai à metade, o comprimento de onda também cai à metade."
      ]
    },
    "Difração e interferência": {
      "theory": [
        "Difração é o espalhamento de ondas ao atravessar aberturas ou contornar obstáculos, especialmente quando suas dimensões são comparáveis ao comprimento de onda.",
        "Na superposição linear, deslocamentos se somam. Para fontes coerentes em fase, diferenças de caminho mλ favorecem máximos e (m+1/2)λ favorecem mínimos."
      ],
      "worked": [
        "Duas ondas em fase de amplitudes iguais a 2 cm podem produzir amplitude resultante de 4 cm.",
        "Para λ=0,6 m, uma diferença de caminho de 0,3 m produz interferência destrutiva entre fontes em fase e amplitudes iguais."
      ],
      "warnings": [
        "Interferência destrutiva local não significa destruição global de energia."
      ],
      "check": [
        "Uma abertura muito menor que λ favorece espalhamento amplo."
      ]
    },
    "Altura, timbre e intensidade sonora": {
      "theory": [
        "Altura distingue sons graves e agudos e se relaciona à frequência fundamental. Timbre depende do espectro e da evolução temporal do som.",
        "Intensidade física é potência por área; nível sonoro β=10 log₁₀(I/I₀), com I₀=10⁻¹² W/m² no ar. A percepção de volume também depende da frequência e do ouvinte."
      ],
      "worked": [
        "Um som de 880 Hz está uma oitava acima de 440 Hz.",
        "Se I=10⁻⁶ W/m², o nível sonoro é 60 dB; multiplicar I por dez aumenta o nível em 10 dB."
      ],
      "warnings": [
        "Não confunda altura musical com volume percebido."
      ],
      "check": [
        "Dois instrumentos tocando a mesma nota podem ser distinguidos pelo timbre."
      ]
    },
    "Efeito Doppler": {
      "theory": [
        "O efeito Doppler é a alteração da frequência percebida por movimento relativo entre fonte e observador. Para som em meio estacionário, a velocidade deve ser considerada em relação ao meio.",
        "Em aproximação colinear, f'=f(v+vo)/(v−vs), com vo e vs positivos quando observador e fonte se movem um em direção ao outro; no afastamento, invertem-se os sinais correspondentes."
      ],
      "worked": [
        "Fonte de 600 Hz aproxima-se a 20 m/s de observador parado, com v=340 m/s: f'=600×340/320=637,5 Hz.",
        "Se a mesma fonte se afasta a 20 m/s, f'=600×340/360≈566,7 Hz."
      ],
      "warnings": [
        "A fórmula acústica clássica não deve ser aplicada diretamente à luz nem a fontes supersônicas."
      ],
      "check": [
        "Para fonte e observador parados em relação ao meio, a frequência percebida coincide com a emitida."
      ]
    }
  },
  "Física Moderna": {
    "Relatividade restrita": {
      "theory": [
        "As leis físicas são invariantes em referenciais inerciais e c é constante no vácuo. A simultaneidade de eventos espacialmente separados depende do referencial.",
        "A transformação de Lorentz substitui a transformação galileana em velocidades relativísticas."
      ],
      "worked": [
        "Uma nave a 0,6c emite luz para frente: um observador inercial externo mede c, não 1,6c."
      ],
      "warnings": [
        "Não some velocidades relativísticas pela regra clássica."
      ],
      "check": [
        "O valor de c é aproximadamente 3×10⁸ m/s."
      ]
    },
    "Dilatação temporal": {
      "theory": [
        "O tempo próprio Δτ é medido pelo relógio presente nos dois eventos. Para movimento uniforme, Δt=γΔτ, com γ=1/√(1−v²/c²).",
        "O efeito torna-se relevante quando v é comparável a c."
      ],
      "worked": [
        "A 0,8c, γ=5/3; um intervalo próprio de 3 s corresponde a 5 s no laboratório."
      ],
      "warnings": [
        "Não confunda tempo próprio com tempo medido em outro referencial."
      ],
      "check": [
        "A 0,6c, γ=1,25."
      ]
    },
    "Equivalência massa-energia": {
      "theory": [
        "A energia de repouso é E₀=mc². A energia total de uma partícula livre satisfaz E²=p²c²+m²c⁴.",
        "A energia de ligação contribui para a massa de um sistema composto."
      ],
      "worked": [
        "Uma diferença de massa de 10⁻⁹ kg corresponde a 9×10⁷ J."
      ],
      "warnings": [
        "A massa de repouso não aumenta com a velocidade."
      ],
      "check": [
        "Para partícula em repouso, p=0 e E=mc²."
      ]
    },
    "Fótons e quantização": {
      "theory": [
        "Cada fóton possui energia E=hf e momento p=h/λ no vácuo. A constante de Planck vale aproximadamente 6,626×10⁻³⁴ J·s.",
        "A relação c=λf permite escrever E=hc/λ."
      ],
      "worked": [
        "Para λ=500 nm, E≈3,98×10⁻¹⁹ J, ou 2,48 eV."
      ],
      "warnings": [
        "Intensidade maior não implica maior energia individual do fóton."
      ],
      "check": [
        "Reduzir λ à metade dobra E."
      ]
    },
    "Efeito fotoelétrico": {
      "theory": [
        "No modelo fotoelétrico de um fóton, a energia cinética máxima é Kmax=hf−φ, sendo φ a função trabalho.",
        "A frequência limiar é f₀=φ/h; acima dela, a intensidade pode aumentar o número de elétrons emitidos."
      ],
      "worked": [
        "Fótons de 5 eV incidentes em metal com φ=2 eV produzem elétrons com Kmax=3 eV."
      ],
      "warnings": [
        "Abaixo do limiar, aumentar intensidade não resolve no regime de um fóton."
      ],
      "check": [
        "Para Kmax=3 eV, o potencial de corte tem magnitude 3 V."
      ]
    },
    "Dualidade onda-partícula": {
      "theory": [
        "A matéria apresenta propriedades quânticas ondulatórias e detecções localizadas. O comprimento de onda de de Broglie é λ=h/p.",
        "A interferência resulta da superposição de amplitudes quânticas; obter informação de caminho pode reduzir a interferência."
      ],
      "worked": [
        "Uma partícula com p=6,626×10⁻²⁴ kg·m/s tem λ=10⁻¹⁰ m."
      ],
      "warnings": [
        "Não interprete a onda quântica como trajetória clássica definida."
      ],
      "check": [
        "Dobrar o momento reduz λ à metade."
      ]
    },
    "Modelo atômico de Bohr": {
      "theory": [
        "Para hidrogênio, o modelo de Bohr prevê níveis En=−13,6/n² eV, com n inteiro positivo.",
        "A energia do fóton em uma transição é o módulo da diferença entre níveis; o modelo tem limitações para átomos multieletrônicos."
      ],
      "worked": [
        "Na transição n=2 para n=1, emite-se fóton de 10,2 eV."
      ],
      "warnings": [
        "Órbitas de Bohr não equivalem aos orbitais da mecânica quântica moderna."
      ],
      "check": [
        "A ionização do hidrogênio no estado fundamental exige 13,6 eV."
      ]
    },
    "Radioatividade alfa beta gama": {
      "theory": [
        "Decaimento alfa emite núcleo de hélio; beta menos converte nêutron em próton com emissão de elétron e antineutrino; gama corresponde à desexcitação nuclear por fóton.",
        "Os decaimentos obedecem às leis de conservação de carga e energia."
      ],
      "worked": [
        "Em emissão alfa, A diminui 4 e Z diminui 2. Em beta menos, A permanece e Z aumenta 1."
      ],
      "warnings": [
        "Radiação gama não é partícula alfa nem elétron."
      ],
      "check": [
        "Emissão gama não altera A nem Z."
      ]
    },
    "Meia-vida": {
      "theory": [
        "O número esperado de núcleos remanescentes é N=N₀·2^(−t/T½). A atividade é proporcional ao número de núcleos radioativos.",
        "O decaimento individual é probabilístico; a lei exponencial descreve o comportamento estatístico."
      ],
      "worked": [
        "Uma amostra com 800 núcleos esperados e meia-vida de 5 dias terá 100 após 15 dias."
      ],
      "warnings": [
        "Meia-vida não significa que todos os núcleos decaem em duas meias-vidas."
      ],
      "check": [
        "Após quatro meias-vidas restam 6,25%."
      ]
    },
    "Fissão e fusão": {
      "theory": [
        "Fissão divide núcleos pesados; fusão combina núcleos leves. A energia liberada relaciona-se à diferença de massa e à energia de ligação por núcleon.",
        "A curva de energia de ligação explica por que processos em direção a núcleos mais fortemente ligados podem liberar energia."
      ],
      "worked": [
        "A fusão no Sol converte hidrogênio em hélio por uma cadeia de reações; parte da energia é transportada por radiação e neutrinos."
      ],
      "warnings": [
        "Reações nucleares não são reações químicas; envolvem alterações nucleares."
      ],
      "check": [
        "A fonte primária de energia solar é a fusão."
      ]
    }
  },
  "Mecânica": {
    "Referencial e movimento": {
      "theory": [
        "Movimento e repouso descrevem a variação da posição em relação a um referencial escolhido. A trajetória depende desse referencial.",
        "Em cinemática, defina origem, eixo e sentido antes de atribuir coordenadas."
      ],
      "worked": [
        "Uma mala no trem tem posição constante em relação ao vagão, mas varia em relação à estação."
      ],
      "warnings": [
        "Repouso não é propriedade absoluta."
      ],
      "check": [
        "Uma pessoa sentada no trem está em repouso em relação ao banco."
      ]
    },
    "Velocidade média": {
      "theory": [
        "A velocidade vetorial média é a razão entre deslocamento e intervalo de tempo. Em uma dimensão, v=Δx/Δt.",
        "A rapidez média utiliza distância total, não deslocamento."
      ],
      "worked": [
        "Um móvel vai de x=10 m a x=−20 m em 5 s: Δx=−30 m e v=−6 m/s."
      ],
      "warnings": [
        "Não elimine o sinal do deslocamento."
      ],
      "check": [
        "Se retorna à origem após 20 s, a velocidade média é zero."
      ]
    },
    "Aceleração": {
      "theory": [
        "A aceleração média é a variação vetorial da velocidade por unidade de tempo, a=Δv/Δt.",
        "Pode ocorrer alteração de direção mesmo quando o módulo da velocidade é constante."
      ],
      "worked": [
        "De 4 para 16 m/s em 3 s: a=(16−4)/3=4 m/s²."
      ],
      "warnings": [
        "Aceleração negativa não implica sempre redução da rapidez."
      ],
      "check": [
        "Se v=−2 m/s e a=−1 m/s², a rapidez aumenta."
      ]
    },
    "Leis de Newton": {
      "theory": [
        "Em referenciais inerciais, a primeira lei descreve a inércia, a segunda estabelece ΣF=ma para massa constante e a terceira estabelece pares de interação.",
        "A resultante é a soma vetorial das forças externas sobre o corpo analisado."
      ],
      "worked": [
        "Forças de 12 N e 4 N em sentidos opostos sobre 2 kg produzem a=4 m/s² no sentido da maior."
      ],
      "warnings": [
        "Ação e reação atuam em corpos diferentes."
      ],
      "check": [
        "Resultante nula implica velocidade constante."
      ]
    },
    "Referencial e posição": {
      "theory": [
        "Posição é uma coordenada medida em relação à origem de um sistema de referência.",
        "A coordenada pode ser negativa sem indicar necessariamente movimento para trás."
      ],
      "worked": [
        "Se a origem está no portão, um objeto 3 m à esquerda tem x=−3 m quando a direita é positiva."
      ],
      "warnings": [
        "Posição não equivale a distância percorrida."
      ],
      "check": [
        "Mudar a origem altera x, mas não Δx no mesmo eixo."
      ]
    },
    "Deslocamento e distância": {
      "theory": [
        "Deslocamento é a diferença entre posições final e inicial; distância é o comprimento da trajetória.",
        "O módulo do deslocamento nunca supera a distância total."
      ],
      "worked": [
        "Percorrer 8 m para leste e 3 m para oeste resulta em distância 11 m e deslocamento 5 m para leste."
      ],
      "warnings": [
        "Não some módulos para calcular deslocamento."
      ],
      "check": [
        "Uma volta completa em pista tem deslocamento nulo."
      ]
    },
    "Velocidade escalar média": {
      "theory": [
        "A velocidade escalar média, entendida como rapidez média neste contexto, é a distância total dividida pelo tempo total.",
        "Em trajetos com durações diferentes, não use automaticamente a média aritmética das velocidades."
      ],
      "worked": [
        "60 km em 1 h e 60 km em 2 h: rapidez média=120/3=40 km/h."
      ],
      "warnings": [
        "Inclua paradas se fazem parte do intervalo observado."
      ],
      "check": [
        "30 km em 45 min correspondem a 40 km/h."
      ]
    },
    "Conversão de velocidade": {
      "theory": [
        "Um quilômetro equivale a 1000 m e uma hora a 3600 s; assim 1 m/s=3,6 km/h.",
        "Divida por 3,6 para passar de km/h a m/s; multiplique para a conversão inversa."
      ],
      "worked": [
        "90 km/h=90/3,6=25 m/s; em 4 s à mesma velocidade percorrem-se 100 m."
      ],
      "warnings": [
        "Não converta somente a unidade de comprimento."
      ],
      "check": [
        "15 m/s=54 km/h."
      ]
    },
    "Aceleração média": {
      "theory": [
        "A aceleração média em um eixo é (vf−vi)/(tf−ti), com unidade m/s².",
        "A inclinação da secante no gráfico v×t fornece a aceleração média no intervalo."
      ],
      "worked": [
        "Uma frenagem de 20 a 5 m/s em 3 s produz a=−5 m/s²."
      ],
      "warnings": [
        "Use velocidades com sinal coerente."
      ],
      "check": [
        "De −3 a +3 m/s em 2 s: a=3 m/s²."
      ]
    },
    "Movimento uniforme": {
      "theory": [
        "Em movimento uniforme retilíneo, v é constante e x=x₀+vt.",
        "O gráfico x×t é uma reta cuja inclinação representa v."
      ],
      "worked": [
        "Com x₀=12 m e v=−2 m/s, após 5 s x=2 m; a origem é atingida em 6 s."
      ],
      "warnings": [
        "Não confunda posição inicial com distância percorrida."
      ],
      "check": [
        "Com v=0, a posição permanece constante."
      ]
    },
    "Movimento uniformemente variado": {
      "theory": [
        "Para aceleração constante, v=v₀+at, x=x₀+v₀t+at²/2 e v²=v₀²+2aΔx.",
        "A área algébrica sob v×t fornece o deslocamento."
      ],
      "worked": [
        "Partindo do repouso com a=3 m/s², após 4 s v=12 m/s e Δx=24 m."
      ],
      "warnings": [
        "As fórmulas exigem aceleração constante."
      ],
      "check": [
        "Se v₀=10 m/s e a=−2 m/s², para em 5 s."
      ]
    },
    "Queda livre": {
      "theory": [
        "Desprezando resistência do ar, corpos próximos à superfície caem com aceleração gravitacional aproximadamente constante.",
        "Com eixo positivo para baixo, g≈9,8 m/s² e, partindo do repouso, h=gt²/2."
      ],
      "worked": [
        "Adotando g=10 m/s², uma queda de 45 m dura 3 s e termina com rapidez 30 m/s."
      ],
      "warnings": [
        "A massa não determina o tempo de queda no modelo ideal."
      ],
      "check": [
        "Em 2 s, a distância de queda é 20 m para g=10."
      ]
    },
    "Primeira lei de Newton": {
      "theory": [
        "Um corpo mantém repouso ou movimento retilíneo uniforme quando a resultante externa é nula em referencial inercial.",
        "Inércia é a resistência à mudança do estado de movimento e depende da massa."
      ],
      "worked": [
        "Quando um ônibus freia, um passageiro tende a conservar sua velocidade anterior em relação ao solo."
      ],
      "warnings": [
        "Não é necessária força resultante para manter velocidade constante."
      ],
      "check": [
        "Um objeto com forças equilibradas pode estar em movimento."
      ]
    },
    "Segunda lei de Newton": {
      "theory": [
        "Para massa constante em referencial inercial, ΣF=ma; a aceleração tem a direção da resultante.",
        "Desenhe um diagrama de corpo livre e decomponha as forças nos eixos."
      ],
      "worked": [
        "Sobre 5 kg atuam 30 N para direita e 10 N para esquerda: a=20/5=4 m/s²."
      ],
      "warnings": [
        "Use resultante, não uma força isolada."
      ],
      "check": [
        "Uma resultante de 12 N sobre 3 kg produz 4 m/s²."
      ]
    },
    "Terceira lei de Newton": {
      "theory": [
        "Forças de interação ocorrem em pares simultâneos de mesmo módulo e sentidos opostos, aplicadas a corpos distintos.",
        "Pares de ação e reação não se cancelam no diagrama de um único corpo."
      ],
      "worked": [
        "Um nadador empurra água para trás; a água exerce força para frente sobre o nadador."
      ],
      "warnings": [
        "Peso e normal do mesmo objeto não são par de terceira lei."
      ],
      "check": [
        "A reação à força da Terra sobre um corpo é a força do corpo sobre a Terra."
      ]
    },
    "Peso e massa": {
      "theory": [
        "Massa é medida de inércia em kg; peso é força gravitacional, P=mg, em N.",
        "O peso depende da aceleração gravitacional local."
      ],
      "worked": [
        "Uma pessoa de 60 kg pesa 600 N com g=10 m/s² e 96 N com g=1,6 m/s²."
      ],
      "warnings": [
        "Quilograma não é unidade de força."
      ],
      "check": [
        "Na Lua a massa permanece a mesma."
      ]
    },
    "Atrito": {
      "theory": [
        "Atrito estático ajusta-se até o limite μeN; o cinético pode ser modelado por μcN durante deslizamento.",
        "O atrito se opõe ao deslizamento relativo ou à tendência de deslizamento entre superfícies."
      ],
      "worked": [
        "Com N=50 N e μe=0,4, uma força horizontal de 12 N é equilibrada por 12 N de atrito estático; o limite é 20 N."
      ],
      "warnings": [
        "Não suponha que atrito estático sempre vale μeN."
      ],
      "check": [
        "Com μc=0,2 e N=50 N, o atrito cinético vale 10 N."
      ]
    },
    "Trabalho mecânico": {
      "theory": [
        "Para força constante, W=Fd cosθ; o trabalho resultante é igual à variação da energia cinética.",
        "Trabalho é escalar e pode ser positivo, negativo ou nulo."
      ],
      "worked": [
        "Uma força de 20 N atua a 60° sobre deslocamento de 4 m: W=20×4×0,5=40 J."
      ],
      "warnings": [
        "Uma força perpendicular ao deslocamento realiza trabalho nulo."
      ],
      "check": [
        "Atrito contrário ao movimento realiza trabalho negativo."
      ]
    },
    "Quantidade de movimento": {
      "theory": [
        "O momento linear é p=mv, grandeza vetorial. Em sistema com impulso externo resultante nulo, o momento total se conserva.",
        "Para colisões, fixe um eixo e atribua sinais antes de somar momentos."
      ],
      "worked": [
        "Dois corpos de 2 kg a +3 m/s e 1 kg a −4 m/s têm ptotal=6−4=2 kg·m/s."
      ],
      "warnings": [
        "Energia cinética não se conserva em toda colisão."
      ],
      "check": [
        "Um corpo de 4 kg a −2 m/s tem p=−8 kg·m/s."
      ]
    },
    "Impulso e colisões": {
      "theory": [
        "O impulso de uma força é a integral temporal da força e equivale à variação do momento linear. Para força constante, I=FΔt.",
        "Em colisão perfeitamente inelástica, os corpos permanecem unidos; o momento conserva-se se o impulso externo for desprezível."
      ],
      "worked": [
        "Um corpo de 2 kg a 6 m/s colide e adere a outro de 4 kg parado: vf=12/6=2 m/s."
      ],
      "warnings": [
        "Não imponha conservação da energia cinética em colisão inelástica."
      ],
      "check": [
        "Força média de 8 N por 0,5 s produz impulso de 4 N·s."
      ]
    }
  },
  "Energia": {
    "Trabalho mecânico": {
      "theory": [
        "O trabalho de uma força constante é W=Fd cosθ, em joules. O ângulo θ é medido entre a força e o deslocamento.",
        "O trabalho resultante equivale à variação da energia cinética. Para força variável, o trabalho corresponde à integral da componente tangencial da força ao longo da trajetória."
      ],
      "worked": [
        "Uma força de 50 N aplicada a 60° durante 4 m realiza W=50×4×0,5=100 J. Se o atrito de 10 N se opõe ao movimento, seu trabalho é −40 J; a resultante realiza 60 J."
      ],
      "warnings": [
        "Uma força sem deslocamento não realiza trabalho mecânico sobre o corpo."
      ],
      "check": [
        "Uma força perpendicular ao deslocamento realiza trabalho nulo."
      ]
    },
    "Energia cinética": {
      "theory": [
        "A energia cinética translacional é Ec=mv²/2, uma grandeza escalar não negativa. Depende do referencial em que a velocidade é medida.",
        "O teorema trabalho–energia estabelece Wresultante=ΔEc. Dobrar a velocidade quadruplica Ec para massa constante."
      ],
      "worked": [
        "Um corpo de 4 kg acelera de 3 para 5 m/s: Ec inicial=18 J, Ec final=50 J, logo Wresultante=32 J."
      ],
      "warnings": [
        "Não confunda o crescimento quadrático da energia com o crescimento linear do momento."
      ],
      "check": [
        "Uma massa de 2 kg a 6 m/s tem Ec=36 J."
      ]
    },
    "Energia potencial gravitacional": {
      "theory": [
        "Próximo à superfície terrestre, com campo aproximadamente uniforme, Epg=mgh em relação a um nível escolhido.",
        "A variação ΔEpg=mgΔh independe da escolha do nível zero. O trabalho da gravidade vale −ΔEpg."
      ],
      "worked": [
        "Uma caixa de 5 kg sobe 3 m com g=10 m/s²: ΔEpg=150 J e o trabalho do peso é −150 J."
      ],
      "warnings": [
        "A altura deve ser vertical, não o comprimento de uma rampa."
      ],
      "check": [
        "Uma descida de 2 m de uma massa de 3 kg reduz Epg em 60 J para g=10 m/s²."
      ]
    },
    "Conservação de energia": {
      "theory": [
        "Em um sistema isolado, a energia total permanece constante, podendo transformar-se entre formas cinética, potencial, interna e outras.",
        "Em sistemas não isolados, contabilize as transferências de energia por trabalho, calor e demais mecanismos relevantes."
      ],
      "worked": [
        "Um bloco perde 100 J de energia potencial e ganha 70 J de energia cinética. Se não há outras trocas, 30 J passam à energia interna do sistema bloco-superfície."
      ],
      "warnings": [
        "Atrito não destrói energia; pode converter energia mecânica em interna."
      ],
      "check": [
        "Se um sistema isolado perde 40 J de energia mecânica, outras formas de energia aumentam 40 J."
      ]
    },
    "Formas de energia": {
      "theory": [
        "Energia cinética relaciona-se ao movimento; potencial, à configuração de interações; energia interna, aos estados microscópicos do sistema.",
        "Energia química está associada à composição e às interações químicas. A radiação eletromagnética transporta energia; calor designa transferência por diferença de temperatura."
      ],
      "worked": [
        "Em uma bateria alimentando um motor, transformações químicas fornecem energia elétrica, convertida em trabalho mecânico e aumento de energia interna."
      ],
      "warnings": [
        "Calor não é uma substância armazenada dentro de um objeto."
      ],
      "check": [
        "Uma mola deformada armazena energia potencial elástica."
      ]
    },
    "Energia potencial elástica": {
      "theory": [
        "Para uma mola ideal que obedece à lei de Hooke, Epe=kx²/2, com k em N/m e x medido a partir da configuração natural.",
        "O trabalho da força elástica entre duas deformações é o negativo da variação de Epe."
      ],
      "worked": [
        "Uma mola de 200 N/m comprimida 0,10 m armazena 200×0,10²/2=1 J. Ao dobrar a compressão, armazena 4 J."
      ],
      "warnings": [
        "Converta centímetros para metros e respeite o regime elástico linear."
      ],
      "check": [
        "Uma mola de 100 N/m deformada 0,20 m armazena 2 J."
      ]
    },
    "Conservação da energia": {
      "theory": [
        "A conservação da energia é um princípio geral; a conservação da energia mecânica é um caso particular em que não há transferência líquida para outras formas.",
        "Escolha a fronteira do sistema e contabilize as transformações antes de escrever o balanço energético."
      ],
      "worked": [
        "Uma bola de 2 kg parte do repouso a 5 m de altura. Sem resistência do ar, os 100 J de Epg convertem-se em Ec ao chegar ao nível zero, para g=10 m/s²."
      ],
      "warnings": [
        "Não imponha conservação da energia mecânica se houver dissipação relevante."
      ],
      "check": [
        "No exemplo ideal, a rapidez final é 10 m/s."
      ]
    },
    "Energia mecânica": {
      "theory": [
        "A energia mecânica é a soma Ec+Ep, considerando as energias potenciais das interações modeladas.",
        "Se apenas forças conservativas realizam trabalho, Em permanece constante. O trabalho de forças não conservativas corresponde à variação da energia mecânica nas condições usuais do modelo."
      ],
      "worked": [
        "Um corpo com Ec=40 J e Ep=60 J possui Em=100 J. Após dissipar 25 J, Em=75 J."
      ],
      "warnings": [
        "Não confunda energia mecânica com a energia total do sistema."
      ],
      "check": [
        "Se Em=90 J e Ec=35 J, Ep=55 J."
      ]
    },
    "Potência": {
      "theory": [
        "Potência média é a energia transferida ou o trabalho realizado por unidade de tempo: P=W/Δt, em watts.",
        "Para uma força instantânea aplicada a um corpo em movimento, P=F·v. Uma mesma energia pode ser transferida com diferentes potências."
      ],
      "worked": [
        "Um guincho eleva uma carga realizando 6000 J em 20 s: potência mecânica média=300 W. Em 10 s, seriam 600 W."
      ],
      "warnings": [
        "Watt é unidade de potência; joule é unidade de energia."
      ],
      "check": [
        "Uma máquina que entrega 2400 J em 8 s fornece 300 W."
      ]
    },
    "Rendimento": {
      "theory": [
        "O rendimento é a razão entre energia útil e energia fornecida, η=Eútil/Eentrada. Em regime estacionário, pode-se usar a razão entre potências.",
        "Para uma máquina comum sem outras fontes de energia contabilizadas, o rendimento é menor ou igual a 1; perdas aparecem em formas não aproveitadas."
      ],
      "worked": [
        "Um motor recebe 500 W e fornece 400 W de potência mecânica: η=400/500=0,8=80%. Os 100 W restantes correspondem a outras transferências."
      ],
      "warnings": [
        "Não divida a energia de entrada pela energia útil."
      ],
      "check": [
        "Se η=75% e a entrada é 800 J, a saída útil é 600 J."
      ]
    },
    "Calor e temperatura": {
      "theory": [
        "Temperatura caracteriza o estado térmico e está relacionada à distribuição de energia microscópica; calor é energia transferida por diferença de temperatura.",
        "Dois corpos em equilíbrio térmico possuem a mesma temperatura, mas podem ter diferentes energias internas devido à massa e à composição."
      ],
      "worked": [
        "Ao misturar água quente e fria em recipiente isolado, energia é transferida da água quente para a fria até atingir equilíbrio térmico."
      ],
      "warnings": [
        "Temperatura não mede diretamente a energia interna total de um corpo."
      ],
      "check": [
        "Sem trabalho externo de refrigeração, o calor flui espontaneamente do corpo mais quente para o mais frio."
      ]
    },
    "Calor sensível": {
      "theory": [
        "Em uma fase sem mudança de estado e com calor específico aproximadamente constante, Q=mcΔT.",
        "A capacidade térmica C=mc expressa energia necessária para alterar a temperatura do corpo em uma unidade."
      ],
      "worked": [
        "Para aquecer 0,5 kg de água em 20 °C, com c=4200 J/(kg·°C), Q=0,5×4200×20=42000 J."
      ],
      "warnings": [
        "Não aplique Q=mcΔT isoladamente durante mudança de fase."
      ],
      "check": [
        "Um corpo de capacidade térmica 200 J/K recebe 1000 J: ΔT=5 K."
      ]
    },
    "Calor latente": {
      "theory": [
        "Em uma mudança de fase sob condições de pressão adequadas, o calor latente é calculado por Q=mL.",
        "Durante uma transição de fase de substância pura em equilíbrio a pressão constante, a temperatura permanece constante enquanto a fração de cada fase muda."
      ],
      "worked": [
        "Para fundir 0,2 kg de gelo a 0 °C, com Lf=334000 J/kg, são necessários 66800 J, sem aquecer a água resultante."
      ],
      "warnings": [
        "Não confunda calor latente específico, em J/kg, com calor específico, em J/(kg·K)."
      ],
      "check": [
        "Se L=200000 J/kg e Q=50000 J, a massa transformada é 0,25 kg."
      ]
    },
    "Condução térmica": {
      "theory": [
        "Condução é transferência térmica por interações microscópicas, sem transporte macroscópico de matéria.",
        "Em uma parede plana homogênea em regime estacionário, a taxa de transferência é aproximadamente P=kAΔT/L."
      ],
      "worked": [
        "Uma placa com k=0,5 W/(m·K), A=2 m², L=0,1 m e ΔT=10 K conduz 100 W."
      ],
      "warnings": [
        "Maior espessura reduz a condução quando os demais parâmetros são mantidos."
      ],
      "check": [
        "Dobrar a espessura da placa reduz a taxa à metade."
      ]
    },
    "Convecção térmica": {
      "theory": [
        "Convecção envolve transporte de energia térmica associado ao movimento de um fluido.",
        "Na convecção natural, diferenças de densidade em campo gravitacional podem produzir circulação; na forçada, ventiladores ou bombas movimentam o fluido."
      ],
      "worked": [
        "Ao aquecer água por baixo, a água aquecida tende a subir e a mais fria tende a descer, formando correntes de convecção nas condições usuais."
      ],
      "warnings": [
        "Não confunda movimento macroscópico do fluido com condução microscópica."
      ],
      "check": [
        "Um ventilador que movimenta ar sobre um dissipador intensifica a convecção forçada."
      ]
    },
    "Radiação térmica": {
      "theory": [
        "Radiação térmica é transferência de energia por ondas eletromagnéticas e não exige meio material.",
        "Para uma superfície cinzenta em ambiente idealizado, a potência líquida irradiada é εσA(T⁴−Tamb⁴), usando temperaturas absolutas em kelvin."
      ],
      "worked": [
        "Uma superfície que dobra sua temperatura absoluta emite 16 vezes mais potência bruta se área e emissividade forem mantidas."
      ],
      "warnings": [
        "Não use graus Celsius em expressões com T⁴."
      ],
      "check": [
        "A energia solar chega à Terra por radiação."
      ]
    },
    "Fontes renováveis": {
      "theory": [
        "Fontes renováveis utilizam fluxos ou recursos que se recompõem em escalas temporais compatíveis com o uso humano, como sol e vento.",
        "Renovabilidade não implica impacto ambiental nulo nem fornecimento contínuo. Compare disponibilidade, armazenamento, ocupação territorial e emissões ao longo do ciclo de vida."
      ],
      "worked": [
        "Um sistema fotovoltaico de 2 kW operando por cinco horas equivalentes de potência nominal gera 10 kWh antes de perdas adicionais."
      ],
      "warnings": [
        "Não confunda potência instalada com energia efetivamente produzida."
      ],
      "check": [
        "Uma fonte eólica depende das condições de vento e não entrega potência nominal continuamente."
      ]
    },
    "Matriz energética": {
      "theory": [
        "A matriz energética descreve a composição das fontes utilizadas para atender ao consumo de energia de uma região, incluindo transporte, indústria e eletricidade.",
        "A matriz elétrica é um recorte que considera a geração ou oferta de eletricidade. Percentuais devem usar a mesma base e período de referência."
      ],
      "worked": [
        "Em uma matriz hipotética de 1000 unidades de energia, 350 são renováveis: participação de 35%. Se o consumo sobe para 1200 e as renováveis para 420, a participação continua 35%."
      ],
      "warnings": [
        "Não compare diretamente participação na matriz elétrica com participação na matriz energética total."
      ],
      "check": [
        "Se 240 de 800 unidades são renováveis, a participação é 30%."
      ]
    },
    "Teorema da energia cinética": {
      "theory": [
        "O teorema da energia cinética estabelece que o trabalho total realizado pelas forças sobre uma partícula é igual à variação de sua energia cinética: Wresultante=ΔEc=mvf²/2−mvi²/2, para massa constante no modelo clássico. A relação vale mesmo quando as forças variam ao longo do percurso. Para uma força constante, o trabalho é W=Fd cosθ, sendo θ o ângulo entre a força e o deslocamento. Trabalhos positivos aumentam a energia cinética quando a soma é positiva; trabalhos negativos podem reduzi-la. Uma força perpendicular ao deslocamento instantâneo não realiza trabalho naquele instante.",
        "O teorema utiliza a soma dos trabalhos de todas as forças relevantes, não apenas da força aplicada. Em um plano horizontal, peso e normal não realizam trabalho se não houver deslocamento vertical. O atrito cinético em um deslizamento sobre superfície fixa normalmente realiza trabalho negativo. A energia cinética depende do quadrado da rapidez; seu valor não informa o sentido do movimento. A unidade do trabalho é o joule, equivalente a N·m."
      ],
      "worked": [
        "Problema: um bloco de 4 kg parte com rapidez de 3 m/s e percorre 5 m em uma superfície horizontal. Uma força de 18 N atua no sentido do deslocamento, enquanto o atrito cinético tem módulo de 6 N. O trabalho da força aplicada é 18×5=90 J e o do atrito é −6×5=−30 J. O trabalho resultante vale 60 J. A energia cinética inicial é 4×3²/2=18 J; a final é 18+60=78 J. Logo vf²=2×78/4=39 e vf≈6,24 m/s. Verifique pela cinemática: a=(18−6)/4=3 m/s² e vf²=9+2×3×5=39. Os métodos fornecem o mesmo módulo."
      ],
      "warnings": [
        "Não iguale o trabalho de uma única força à variação de energia cinética quando outras forças realizam trabalho."
      ],
      "check": [
        "Um corpo de 2 kg aumenta a rapidez de 4 para 6 m/s. Qual o trabalho resultante? Resposta: 2×(36−16)/2=20 J."
      ]
    },
    "Trabalho da força gravitacional": {
      "theory": [
        "Próximo à superfície terrestre, com campo gravitacional aproximadamente uniforme, o trabalho da força peso depende apenas da variação de altura: WP=mg(hi−hf)=−ΔUg. Se um corpo desce, a força peso realiza trabalho positivo; se sobe, realiza trabalho negativo. A energia potencial gravitacional pode ser definida por Ug=mgh com uma referência arbitrária de altura. A escolha do zero altera os valores individuais de Ug, mas não suas diferenças nem o trabalho gravitacional. Em trajetórias curvas, o resultado permanece o mesmo quando as alturas inicial e final são iguais às de outra trajetória.",
        "A força gravitacional é conservativa: seu trabalho ao longo de uma trajetória fechada é nulo no modelo considerado. Isso não significa que todas as forças realizem trabalho nulo em uma trajetória fechada. O atrito pode dissipar energia mecânica, e a transferência de energia por outras interações deve ser incluída quando necessário. A aproximação mgΔh é adequada para variações de altitude pequenas diante do raio do astro; em distâncias astronômicas, utiliza-se a expressão gravitacional apropriada."
      ],
      "worked": [
        "Problema: uma carga de 6 kg sobe de uma plataforma a 2 m para outra a 7 m, adotando g=10 m/s². A variação de altura é 5 m. O trabalho do peso é −6×10×5=−300 J, enquanto a energia potencial gravitacional aumenta 300 J. Se a carga sobe com velocidade constante por uma rampa ideal sem atrito, o trabalho resultante é zero; a força que promove a subida realiza 300 J, supondo que seja a única outra força que realiza trabalho. Na descida entre as mesmas alturas, o peso realiza +300 J. Uma trajetória de 12 m ao longo da rampa não altera o trabalho do peso: o dado decisivo é a diferença vertical de 5 m."
      ],
      "warnings": [
        "Não multiplique mg pelo comprimento de uma rampa para calcular diretamente o trabalho do peso."
      ],
      "check": [
        "Um objeto de 3 kg desce 4 m verticalmente, com g=10 m/s². WP=+120 J e ΔUg=−120 J."
      ]
    }
  },
  "Óptica": {
    "Propagação da luz": {
      "theory": [
        "A luz é radiação eletromagnética. No vácuo propaga-se com velocidade c≈3×10⁸ m/s; em um meio transparente homogêneo, sua velocidade de fase é v=c/n.",
        "A óptica geométrica aproxima a propagação por raios quando as dimensões relevantes são muito maiores que o comprimento de onda."
      ],
      "worked": [
        "Em vidro com n=1,5, v=3×10⁸/1,5=2×10⁸ m/s. Para percorrer 0,20 m nesse meio, a luz leva 1 ns."
      ],
      "warnings": [
        "A velocidade da luz no material não é necessariamente c."
      ],
      "check": [
        "Em um meio com n=2, v=1,5×10⁸ m/s."
      ]
    },
    "Reflexão": {
      "theory": [
        "Na reflexão especular, o raio incidente, a normal e o raio refletido pertencem ao mesmo plano. O ângulo de reflexão é igual ao de incidência.",
        "Superfícies rugosas produzem reflexão difusa porque as normais locais variam; cada interação local respeita a lei da reflexão."
      ],
      "worked": [
        "Um raio forma 35° com a superfície de um espelho. O ângulo com a normal é 55°, e o raio refletido também forma 55° com a normal."
      ],
      "warnings": [
        "Meça os ângulos a partir da normal, não da superfície."
      ],
      "check": [
        "Incidência normal corresponde a 0° de incidência e reflexão."
      ]
    },
    "Refração": {
      "theory": [
        "Na passagem entre meios transparentes, a frequência da luz permanece constante, mas velocidade e comprimento de onda podem mudar. A lei de Snell é n₁ senθ₁=n₂ senθ₂.",
        "Quando a luz passa para um meio de maior índice, em incidência oblíqua, aproxima-se da normal. Na incidência normal não há desvio angular."
      ],
      "worked": [
        "Do ar (n=1) para vidro (n=1,5), com θ₁=30°, senθ₂=0,5/1,5=1/3; θ₂≈19,5°."
      ],
      "warnings": [
        "Refração não exige mudança de direção em incidência normal."
      ],
      "check": [
        "Na passagem do vidro para o ar, um raio oblíquo transmitido afasta-se da normal."
      ]
    },
    "Espelhos e lentes": {
      "theory": [
        "Espelhos formam imagens por reflexão; lentes comuns formam imagens por refração. Em modelos paraxiais de elementos esféricos ou lentes delgadas, aplica-se 1/f=1/p+1/q com convenção de sinais consistente.",
        "Para um elemento convergente, um objeto real além do foco produz imagem real; entre elemento e foco, produz imagem virtual e direita."
      ],
      "worked": [
        "Uma lente convergente de f=10 cm recebe objeto a p=30 cm. Então 1/q=1/10−1/30=1/15, q=15 cm; aumento m=−q/p=−0,5."
      ],
      "warnings": [
        "Não use as equações paraxiais sem indicar a convenção de sinais."
      ],
      "check": [
        "Com p=2f em um elemento convergente ideal, q=2f e a imagem é invertida de mesmo tamanho."
      ]
    },
    "Propagação retilínea": {
      "theory": [
        "Em meio homogêneo e isotrópico, no regime da óptica geométrica, os raios luminosos propagam-se em linha reta.",
        "Sombras, eclipses e câmaras escuras podem ser analisados com semelhança de triângulos. A difração limita a aproximação de raios quando aberturas são muito pequenas."
      ],
      "worked": [
        "Uma haste de 1,5 m projeta sombra de 2 m; no mesmo terreno e instante, uma árvore projeta 8 m. Pela proporção, sua altura é 1,5×8/2=6 m."
      ],
      "warnings": [
        "A trajetória retilínea não é uma regra universal em meios com índice variável."
      ],
      "check": [
        "Aumentar a altura de um objeto mantendo a inclinação solar aumenta proporcionalmente sua sombra."
      ]
    },
    "Fontes luminosas": {
      "theory": [
        "Fontes primárias emitem luz própria, como o Sol e um LED ligado. Objetos iluminados, chamados fontes secundárias na classificação escolar, tornam-se visíveis ao espalhar ou refletir luz.",
        "Uma fonte pode ser tratada como pontual quando suas dimensões são desprezíveis em comparação às distâncias do problema; fontes extensas podem produzir penumbra."
      ],
      "worked": [
        "Uma lâmpada extensa atrás de um objeto opaco cria regiões que não recebem luz direta de nenhuma parte da fonte e regiões que recebem luz de apenas parte dela."
      ],
      "warnings": [
        "A Lua não produz a luz visível predominante que observamos: reflete luz solar."
      ],
      "check": [
        "Uma fonte extensa pode gerar umbra e penumbra."
      ]
    },
    "Meios transparentes": {
      "theory": [
        "Um meio transparente transmite luz preservando suficientemente a informação espacial para permitir observar objetos através dele. Um meio translúcido transmite com espalhamento significativo; um opaco impede a transmissão apreciável na faixa considerada.",
        "A classificação depende do comprimento de onda, da espessura e do estado do material. Transmissão, reflexão e absorção podem ocorrer simultaneamente."
      ],
      "worked": [
        "Vidro limpo permite observar detalhes de um objeto; vidro fosco deixa passar luz, mas espalha os raios, dificultando a identificação de detalhes."
      ],
      "warnings": [
        "Transparência à luz visível não implica transparência a toda radiação eletromagnética."
      ],
      "check": [
        "Papel vegetal é tipicamente translúcido à luz visível."
      ]
    },
    "Reflexão da luz": {
      "theory": [
        "A lei da reflexão relaciona os raios à normal local: θr=θi. Em reflexão especular, a organização dos raios permite formar imagens nítidas.",
        "A reversibilidade dos raios em meios ópticos usuais permite reconstruir a trajetória invertendo o sentido de propagação."
      ],
      "worked": [
        "Se um espelho plano gira 10° em torno de um eixo perpendicular ao plano de incidência, mantendo fixo o raio incidente, o raio refletido gira 20°."
      ],
      "warnings": [
        "Não confunda rotação do espelho com rotação do raio refletido."
      ],
      "check": [
        "Para incidência de 40° em relação à normal, reflexão também vale 40°."
      ]
    },
    "Espelho plano": {
      "theory": [
        "A imagem de um objeto em espelho plano é virtual, direita, de mesmo tamanho e simétrica em relação ao plano do espelho.",
        "Os prolongamentos dos raios refletidos encontram-se atrás do espelho à mesma distância perpendicular do objeto."
      ],
      "worked": [
        "Uma pessoa está a 2 m de um espelho. Sua imagem aparece 2 m atrás dele, de modo que a distância pessoa–imagem é 4 m."
      ],
      "warnings": [
        "Uma imagem virtual não pode ser projetada diretamente em uma tela na posição aparente."
      ],
      "check": [
        "Se o objeto se aproxima 0,5 m do espelho, a distância objeto–imagem diminui 1 m."
      ]
    },
    "Espelhos côncavos": {
      "theory": [
        "Um espelho esférico côncavo converge raios paraxiais paralelos ao eixo principal. Seu foco tem distância aproximada f=R/2, sendo R o raio de curvatura.",
        "Para objetos reais além do foco, a imagem é real e invertida; entre o foco e o vértice, é virtual, direita e ampliada."
      ],
      "worked": [
        "Com f=20 cm e p=60 cm, 1/q=1/20−1/60=1/30; q=30 cm e m=−0,5."
      ],
      "warnings": [
        "Não suponha que toda imagem de espelho côncavo seja ampliada."
      ],
      "check": [
        "Objeto no centro de curvatura gera imagem real de mesmo tamanho no modelo paraxial."
      ]
    },
    "Espelhos convexos": {
      "theory": [
        "O espelho convexo diverge raios incidentes paralelos; o foco é virtual. Para objetos reais, produz imagens virtuais, direitas e reduzidas no modelo paraxial.",
        "Em convenção gaussiana usual, f é negativo e a imagem virtual possui q negativo. O campo visual amplo favorece aplicações de observação."
      ],
      "worked": [
        "Com f=−20 cm e p=60 cm, 1/q=−1/20−1/60=−1/15; q=−15 cm, m=0,25."
      ],
      "warnings": [
        "O campo visual ampliado não significa imagem ampliada."
      ],
      "check": [
        "Um objeto real observado em espelho convexo ideal apresenta imagem reduzida."
      ]
    },
    "Índice de refração": {
      "theory": [
        "O índice absoluto de refração é n=c/v, em que v é a velocidade de fase da luz no meio. Em meios transparentes comuns na faixa visível, n normalmente é maior que 1.",
        "O índice pode variar com o comprimento de onda, fenômeno associado à dispersão. A frequência permanece constante na passagem por uma interface estacionária."
      ],
      "worked": [
        "Se a velocidade da luz em um líquido é 2,25×10⁸ m/s, n=3×10⁸/(2,25×10⁸)≈1,33."
      ],
      "warnings": [
        "Índice de refração é adimensional; não o expresse em m/s."
      ],
      "check": [
        "Quanto maior n, menor a velocidade de fase para a frequência considerada."
      ]
    },
    "Lentes convergentes": {
      "theory": [
        "Uma lente convergente em condições usuais possui f positivo e reúne raios paraxiais paralelos no foco imagem. A vergência é D=1/f, com f em metros.",
        "Para objeto real além do foco, forma imagem real invertida. Dentro da distância focal, forma imagem virtual direita e ampliada."
      ],
      "worked": [
        "Uma lente de f=0,25 m tem vergência +4 dioptrias. Para p=0,50 m, q=0,50 m e m=−1."
      ],
      "warnings": [
        "Uma lente convergente não gera sempre uma imagem real."
      ],
      "check": [
        "Na aproximação de lente delgada, objeto no foco produz raios emergentes paralelos."
      ]
    },
    "Lentes divergentes": {
      "theory": [
        "Uma lente divergente em condições usuais possui distância focal negativa; raios incidentes paralelos emergem como se partissem de um foco virtual.",
        "Para objetos reais, a imagem é virtual, direita e reduzida no modelo de lente delgada. Sua vergência é negativa."
      ],
      "worked": [
        "Com f=−10 cm e p=30 cm, 1/q=−1/10−1/30=−2/15; q=−7,5 cm e m=0,25."
      ],
      "warnings": [
        "Não confunda imagem virtual com ausência de imagem visível."
      ],
      "check": [
        "Uma lente de f=−0,50 m tem vergência −2 dioptrias."
      ]
    },
    "Formação de imagens": {
      "theory": [
        "Uma imagem real é formada pela convergência efetiva dos raios; uma imagem virtual é localizada pela interseção de seus prolongamentos.",
        "Em diagramas paraxiais, use pelo menos dois raios notáveis. A equação 1/f=1/p+1/q e o aumento m=−q/p complementam a construção gráfica."
      ],
      "worked": [
        "Para lente convergente com f=12 cm e objeto a 18 cm, 1/q=1/12−1/18=1/36. Logo q=36 cm e m=−2: imagem real, invertida, duas vezes maior."
      ],
      "warnings": [
        "O sinal do aumento informa orientação; o módulo informa a razão entre tamanhos."
      ],
      "check": [
        "m=−3 indica imagem invertida com triplo da altura do objeto."
      ]
    },
    "Dispersão da luz": {
      "theory": [
        "Dispersão ocorre porque o índice de refração depende da frequência ou do comprimento de onda. Em vidro comum na faixa visível, o violeta geralmente apresenta índice maior que o vermelho.",
        "Em um prisma, diferentes componentes da luz branca sofrem desvios distintos, podendo formar um espectro. A frequência de cada componente não é alterada pela interface estacionária."
      ],
      "worked": [
        "Um prisma de vidro separa luz branca em várias cores: a componente violeta costuma sofrer maior desvio que a vermelha, sob a mesma geometria."
      ],
      "warnings": [
        "O prisma não cria novas frequências na dispersão óptica usual."
      ],
      "check": [
        "Um feixe monocromático sofre refração, mas não se separa em um espectro de cores por dispersão."
      ]
    },
    "Cores e reflexão": {
      "theory": [
        "A cor percebida depende do espectro incidente, da resposta espectral do objeto e da sensibilidade visual. Um objeto pigmentado pode refletir algumas faixas e absorver outras.",
        "Mistura aditiva combina luzes; mistura subtrativa envolve absorção seletiva por pigmentos ou filtros. Branco e preto dependem da iluminação e das propriedades ópticas."
      ],
      "worked": [
        "Um objeto ideal que reflete apenas luz vermelha, iluminado somente por luz azul, aparece escuro porque praticamente não devolve luz visível ao observador."
      ],
      "warnings": [
        "Não atribua uma cor fixa a um objeto independentemente da iluminação."
      ],
      "check": [
        "Luzes vermelha e verde adequadamente combinadas podem produzir sensação de amarelo."
      ]
    },
    "Olho humano": {
      "theory": [
        "Córnea e cristalino contribuem para focalizar a luz na retina; a acomodação altera a potência óptica do cristalino para diferentes distâncias.",
        "Na miopia, raios de objetos distantes tendem a focalizar antes da retina sem correção; lentes divergentes podem corrigir. Na hipermetropia, lentes convergentes podem compensar potência insuficiente."
      ],
      "worked": [
        "Uma lente corretiva de −2 dioptrias possui distância focal de −0,50 m. O sinal negativo indica lente divergente."
      ],
      "warnings": [
        "A escolha clínica de lentes depende de exame; não use um exemplo de física como prescrição."
      ],
      "check": [
        "Na acomodação para objetos próximos, o olho aumenta sua potência óptica."
      ]
    },
    "Instrumentos ópticos": {
      "theory": [
        "Lupas, microscópios, telescópios e câmeras utilizam elementos ópticos para controlar a formação de imagens. A lupa usa uma lente convergente com objeto dentro do foco para produzir imagem virtual ampliada.",
        "O microscópio composto utiliza uma objetiva e uma ocular; telescópios afocais idealizados ampliam o ângulo aparente de objetos distantes. Câmeras focalizam imagens reais no sensor."
      ],
      "worked": [
        "Em um telescópio refrator afocal ideal com objetiva de 100 cm e ocular de 5 cm, o módulo do aumento angular é 100/5=20."
      ],
      "warnings": [
        "Aumento angular não é o mesmo que resolução; difração e qualidade óptica limitam detalhes."
      ],
      "check": [
        "Uma câmera convencional precisa de imagem real sobre o sensor."
      ]
    },
    "Reflexão total interna": {
      "theory": [
        "A reflexão total interna pode ocorrer quando a luz tenta passar de um meio de maior índice de refração n₁ para outro de menor índice n₂. A lei de Snell é n₁sen i=n₂sen r, com ângulos medidos em relação à normal da interface. Ao aumentar o ângulo de incidência i nessa passagem, o ângulo refratado cresce até atingir 90°. Essa condição define o ângulo crítico θc, tal que senθc=n₂/n₁. Para incidência superior a θc, não existe raio refratado propagante no segundo meio no modelo ideal e ocorre reflexão total interna.",
        "É necessário satisfazer simultaneamente duas condições: propagação do meio de maior para o de menor índice e incidência acima do ângulo crítico. Um grande ângulo de incidência não garante reflexão total se a luz se propaga do menor para o maior índice. Em fibras ópticas, a diferença entre índices do núcleo e da casca permite guiar luz por mecanismos associados ao confinamento óptico. Modelos de raios ajudam a compreender o fenômeno, embora a descrição completa de fibras também envolva propriedades ondulatórias."
      ],
      "worked": [
        "Problema: um raio passa de vidro com índice 1,50 para ar com índice aproximado 1,00. O seno do ângulo crítico é 1,00/1,50=0,667; portanto θc≈41,8°. Para incidência de 30°, sen r=1,50×sen30°=0,75, logo r≈48,6°; há refração. Para incidência de 50°, a aplicação direta de Snell exigiria sen r≈1,15, valor impossível para um ângulo real de raio propagante. Como 50° supera θc, ocorre reflexão total interna. Compare com o sentido inverso, do ar para o vidro: o ângulo refratado é menor que o incidente e não há ângulo crítico para reflexão total nesse sentido. Todos os ângulos devem ser medidos a partir da normal."
      ],
      "warnings": [
        "Não calcule o ângulo crítico usando a razão invertida dos índices nem confunda ângulo com a superfície e ângulo com a normal."
      ],
      "check": [
        "De um meio com n=2 para ar n=1, θc=arcsen(0,5)=30°. A 40°, ocorre reflexão total interna."
      ]
    }
  },
  "Eletricidade": {
    "Carga e corrente elétrica": {
      "theory": [
        "Carga elétrica é uma propriedade da matéria, medida em coulombs. Em sistemas isolados, a carga total se conserva. A carga elementar tem módulo e≈1,602×10⁻¹⁹ C.",
        "Corrente elétrica média é a carga líquida que atravessa uma seção por unidade de tempo: I=ΔQ/Δt. O sentido convencional é o do movimento de cargas positivas."
      ],
      "worked": [
        "Se 12 C atravessam uma seção em 4 s, I=12/4=3 A. Em 10 s, mantendo-se essa corrente, passam 30 C."
      ],
      "warnings": [
        "Não confunda carga elétrica, medida em C, com corrente, medida em A."
      ],
      "check": [
        "Uma corrente de 0,5 A durante 8 s transporta carga líquida de 4 C."
      ]
    },
    "Tensão elétrica": {
      "theory": [
        "A diferença de potencial elétrico representa a variação de energia potencial elétrica por unidade de carga: ΔV=ΔEp/q. Um volt equivale a um joule por coulomb.",
        "Em circuitos, uma fonte estabelece diferença de potencial entre terminais; a corrente depende também das propriedades do caminho condutor."
      ],
      "worked": [
        "Uma carga positiva de 2 C atravessa uma queda de potencial de 6 V. Sua energia potencial diminui 12 J, que podem ser transferidos a outras formas."
      ],
      "warnings": [
        "Tensão não é quantidade de corrente armazenada."
      ],
      "check": [
        "Uma diferença de potencial de 12 V corresponde a 12 J por coulomb."
      ]
    },
    "Resistência e lei de Ohm": {
      "theory": [
        "A resistência de um componente em determinado ponto de operação é R=U/I. Para resistor ôhmico sob condições físicas constantes, a relação U=RI é linear.",
        "Em um fio homogêneo de seção uniforme, R=ρL/A; a resistividade ρ depende do material e da temperatura."
      ],
      "worked": [
        "Um resistor ôhmico de 15 Ω ligado a 9 V conduz I=9/15=0,6 A e dissipa P=9×0,6=5,4 W."
      ],
      "warnings": [
        "Nem todo componente apresenta resistência constante para diferentes tensões."
      ],
      "check": [
        "Em resistor ôhmico, dobrar U mantendo R constante dobra I."
      ]
    },
    "Potência elétrica": {
      "theory": [
        "A potência elétrica instantânea transferida a um componente é P=UI, adotando a convenção passiva de sinais. Em corrente contínua constante, E=PΔt.",
        "Para resistores ôhmicos, P=I²R=U²/R. A expressão adequada depende das grandezas fornecidas e da condição de operação."
      ],
      "worked": [
        "Um resistor de 24 Ω sob 12 V conduz 0,5 A e dissipa P=12×0,5=6 W. Em 60 s, converte 360 J em energia térmica."
      ],
      "warnings": [
        "Não confunda watt, unidade de potência, com watt-hora, unidade de energia."
      ],
      "check": [
        "Um aparelho de 100 W usado por 2 h consome 200 Wh."
      ]
    },
    "Carga elétrica": {
      "theory": [
        "Prótons possuem carga positiva e elétrons, negativa, com módulos iguais à carga elementar. Um corpo neutro tem carga líquida zero, embora contenha partículas carregadas.",
        "Em processos usuais de eletrização, o desequilíbrio entre prótons e elétrons determina a carga líquida. A carga é quantizada em múltiplos de e para corpos comuns."
      ],
      "worked": [
        "Um corpo recebe 5×10¹² elétrons: Q=−5×10¹²×1,602×10⁻¹⁹≈−8,01×10⁻⁷ C."
      ],
      "warnings": [
        "Receber elétrons torna a carga líquida mais negativa, não mais positiva."
      ],
      "check": [
        "Perder elétrons pode tornar um corpo inicialmente neutro positivo."
      ]
    },
    "Eletrização por atrito": {
      "theory": [
        "O contato e a separação entre materiais distintos podem transferir cargas, dependendo das propriedades das superfícies. O atrito favorece contatos repetidos.",
        "Em um par inicialmente neutro e isolado, a carga líquida total permanece zero: os corpos adquirem cargas de sinais opostos quando ocorre transferência líquida entre eles."
      ],
      "worked": [
        "Se um corpo isolado adquire −3 μC por transferência de elétrons a partir de outro inicialmente neutro, o segundo adquire +3 μC."
      ],
      "warnings": [
        "O atrito não cria carga elétrica líquida em um sistema isolado."
      ],
      "check": [
        "Dois corpos isolados inicialmente neutros, após eletrização mútua, têm soma de cargas igual a zero."
      ]
    },
    "Condutores e isolantes": {
      "theory": [
        "Condutores possuem portadores de carga capazes de se mover com relativa facilidade; isolantes apresentam baixa condutividade nas condições consideradas.",
        "Em equilíbrio eletrostático, o campo no interior do material de um condutor ideal é nulo. Isolantes podem sofrer polarização mesmo sem transporte macroscópico de carga."
      ],
      "worked": [
        "Um objeto metálico neutro próximo de uma carga externa pode redistribuir elétrons e adquirir regiões com sinais opostos, sem alterar sua carga total."
      ],
      "warnings": [
        "Um isolante não é necessariamente incapaz de acumular carga."
      ],
      "check": [
        "Cobre é condutor; vidro seco é usualmente isolante."
      ]
    },
    "Corrente elétrica": {
      "theory": [
        "A corrente corresponde ao fluxo líquido de carga através de uma seção: I=dQ/dt. Em metais, os portadores móveis predominantes são elétrons.",
        "Corrente contínua mantém o sentido do fluxo convencional; corrente alternada pode inverter periodicamente esse sentido. A corrente não é consumida ao atravessar um resistor em regime estacionário."
      ],
      "worked": [
        "Uma corrente constante de 2 A atravessa um condutor durante 30 s: Q=2×30=60 C."
      ],
      "warnings": [
        "O sentido convencional em metais é oposto ao deslocamento médio dos elétrons."
      ],
      "check": [
        "Em circuito série estacionário, a corrente é a mesma em todos os componentes."
      ]
    },
    "Resistência elétrica": {
      "theory": [
        "A resistência caracteriza a oposição ao fluxo de corrente em um ponto de operação. Para condutor homogêneo de seção constante, R=ρL/A.",
        "Maior comprimento aumenta R; maior seção transversal reduz R, mantendo material e temperatura. A temperatura pode alterar a resistividade."
      ],
      "worked": [
        "Um fio de 10 Ω é substituído por outro do mesmo material e seção com o dobro do comprimento. A nova resistência é 20 Ω, nas mesmas condições."
      ],
      "warnings": [
        "Não trate resistividade e resistência como sinônimos: suas unidades são Ω·m e Ω, respectivamente."
      ],
      "check": [
        "Dobrar a área da seção de um fio homogêneo reduz a resistência à metade."
      ]
    },
    "Lei de Ohm": {
      "theory": [
        "Em resistor ôhmico mantido a condições físicas constantes, U e I são proporcionais: U=RI. O gráfico U por I é uma reta cuja inclinação vale R.",
        "Uma análise de circuito deve respeitar os limites de potência e condições de funcionamento do componente; dispositivos não ôhmicos podem apresentar curva não linear."
      ],
      "worked": [
        "Com U=18 V e R=30 Ω, I=18/30=0,6 A. A potência dissipada é UI=10,8 W."
      ],
      "warnings": [
        "Um diodo não deve ser tratado como resistor de resistência constante em toda a curva."
      ],
      "check": [
        "Para R=12 Ω e I=0,25 A, U=3 V."
      ]
    },
    "Associação em série": {
      "theory": [
        "Resistores em série são percorridos pela mesma corrente, desde que não existam ramificações entre eles. A resistência equivalente é Req=R₁+R₂+…",
        "A tensão total é a soma das quedas individuais. Em resistores ôhmicos, as quedas são proporcionais às respectivas resistências."
      ],
      "worked": [
        "Resistores de 4 Ω e 8 Ω em série sob 12 V têm Req=12 Ω e I=1 A. As quedas são 4 V e 8 V."
      ],
      "warnings": [
        "Não divida igualmente a tensão entre resistores de valores diferentes."
      ],
      "check": [
        "Três resistores de 10 Ω em série totalizam 30 Ω."
      ]
    },
    "Associação em paralelo": {
      "theory": [
        "Componentes em paralelo compartilham os mesmos dois nós e, portanto, a mesma diferença de potencial. Para resistores positivos, 1/Req=Σ(1/Ri).",
        "A corrente total é a soma das correntes dos ramos, segundo a conservação de carga. Para dois resistores, Req=R₁R₂/(R₁+R₂)."
      ],
      "worked": [
        "Resistores de 6 Ω e 3 Ω em paralelo sob 12 V conduzem 2 A e 4 A. A corrente total é 6 A e Req=2 Ω."
      ],
      "warnings": [
        "Não some diretamente resistências de ramos em paralelo."
      ],
      "check": [
        "Dois resistores de 8 Ω em paralelo têm Req=4 Ω."
      ]
    },
    "Energia elétrica consumida": {
      "theory": [
        "Energia elétrica transferida por aparelho de potência constante é E=PΔt. Em instalações, usa-se frequentemente kWh; 1 kWh=3,6×10⁶ J.",
        "Para estimar custo variável de consumo, multiplique a energia em kWh pela tarifa efetiva considerada, distinguindo encargos e cobranças fixas quando pertinentes."
      ],
      "worked": [
        "Um aparelho de 1500 W opera 20 min por dia durante 30 dias. E=1,5×(20/60)×30=15 kWh. A R$ 0,90/kWh, o custo variável ilustrativo é R$ 13,50."
      ],
      "warnings": [
        "Não multiplique potência em watts por horas e interprete diretamente o resultado como kWh."
      ],
      "check": [
        "Um equipamento de 500 W por 4 h consome 2 kWh."
      ]
    },
    "Circuito aberto e fechado": {
      "theory": [
        "Um circuito fechado fornece caminho contínuo para a corrente em um modelo elétrico simples; um circuito aberto interrompe esse caminho.",
        "Uma abertura pode apresentar diferença de potencial mesmo quando a corrente estacionária pelo ramo é nula. A presença de tensão não deve ser confundida com ausência de risco."
      ],
      "worked": [
        "Em circuito ideal de 12 V com resistor de 6 Ω e interruptor em série, fechado o interruptor resulta em 2 A; aberto, a corrente estacionária é zero."
      ],
      "warnings": [
        "Corrente nula em um ramo aberto não prova que seus terminais estão desenergizados."
      ],
      "check": [
        "Um interruptor aberto em série interrompe a corrente do circuito ideal."
      ]
    },
    "Curto-circuito": {
      "theory": [
        "Curto-circuito é uma conexão de impedância muito baixa entre pontos com diferença de potencial, frequentemente desviando o caminho normal da carga.",
        "A corrente de falta depende da impedância da fonte e do circuito. Correntes elevadas podem produzir aquecimento, arcos e danos; dispositivos de proteção são dimensionados para interromper falhas."
      ],
      "worked": [
        "Em um modelo hipotético de fonte de 12 V com resistência interna de 0,5 Ω, um curto ideal externo produziria corrente de 12/0,5=24 A. A fonte real pode limitar a corrente."
      ],
      "warnings": [
        "Não provoque curtos para testar circuitos ou proteções. O cálculo é apenas um modelo didático."
      ],
      "check": [
        "Reduzir a impedância total de um caminho alimentado por tensão constante tende a elevar a corrente."
      ]
    },
    "Fusíveis e disjuntores": {
      "theory": [
        "Fusíveis interrompem o circuito por fusão de elemento calibrado quando submetidos a condições de sobrecorrente previstas. Disjuntores possuem mecanismos de disparo, frequentemente térmicos e magnéticos.",
        "A proteção deve ser compatível com condutores, corrente de projeto, capacidade de interrupção e características da instalação. Dispositivos diferenciais têm funções adicionais distintas da proteção usual contra sobrecorrente."
      ],
      "worked": [
        "Em um exemplo conceitual, uma sobrecarga sustentada pode provocar disparo térmico de um disjuntor adequado, enquanto uma corrente de curto elevada pode acionar seu mecanismo magnético."
      ],
      "warnings": [
        "Nunca substitua uma proteção por ligação direta nem aumente sua corrente nominal sem dimensionamento profissional."
      ],
      "check": [
        "Um fusível comum que atuou precisa ser substituído pelo tipo correto após identificação da causa."
      ]
    },
    "Campo magnético": {
      "theory": [
        "O campo magnético B é uma grandeza vetorial medida em teslas. Correntes elétricas e materiais magnetizados podem produzir campos magnéticos.",
        "Uma carga em movimento sofre força magnética F=q(v×B), com módulo |q|vB senθ. A força magnética sobre carga pontual é perpendicular à velocidade."
      ],
      "worked": [
        "Uma carga de módulo 2 μC move-se a 1000 m/s perpendicularmente a B=0,5 T. O módulo da força é 2×10⁻⁶×1000×0,5=10⁻³ N."
      ],
      "warnings": [
        "Uma carga em repouso não sofre força magnética pelo termo q(v×B)."
      ],
      "check": [
        "Quando a velocidade é paralela ao campo magnético, a força magnética é nula."
      ]
    },
    "Indução eletromagnética": {
      "theory": [
        "O fluxo magnético através de superfície plana em campo uniforme é Φ=BA cosθ, com θ entre B e a normal da superfície.",
        "A lei de Faraday–Lenz estabelece ε=−N dΦ/dt para uma bobina de N espiras; o sinal indica oposição à variação do fluxo que produz a indução."
      ],
      "worked": [
        "Uma bobina de 100 espiras sofre variação de fluxo por espira de 0,002 Wb em 0,1 s. O módulo médio da força eletromotriz induzida é 100×0,002/0,1=2 V."
      ],
      "warnings": [
        "Campo magnético constante e fluxo constante não produzem força eletromotriz de indução nesse modelo."
      ],
      "check": [
        "Duplicar a taxa de variação do fluxo duplica o módulo da força eletromotriz induzida."
      ]
    },
    "Diferença de potencial e energia": {
      "theory": [
        "A diferença de potencial elétrico entre dois pontos descreve a variação de energia potencial elétrica por unidade de carga. Definindo ΔV=Vf−Vi, obtém-se ΔU=qΔV e o trabalho da força elétrica eletrostática é We=−qΔV. A unidade volt corresponde a joule por coulomb. Cargas positivas livres tendem a acelerar no sentido de redução do potencial quando apenas o campo elétrico realiza trabalho; cargas negativas podem acelerar no sentido oposto. O potencial é escalar, enquanto o campo elétrico é vetorial. A escolha da referência de potencial não altera diferenças de potencial.",
        "Em circuitos, uma fonte fornece energia ao sistema, e os componentes podem converter essa energia em calor, luz ou movimento. Para carga transferida com módulo Q através de uma diferença de potencial de módulo U, a energia transferida tem módulo QU nas condições apropriadas. Quando uma fonte mantém tensão constante, o produto UI representa potência elétrica para corrente constante. Tensão não é a quantidade de carga armazenada nem indica, isoladamente, quanta energia uma fonte consegue fornecer."
      ],
      "worked": [
        "Problema: uma carga positiva de 3 C atravessa uma região do potencial de 12 V até um ponto de 4 V. A variação de potencial é ΔV=4−12=−8 V. A variação de energia potencial é ΔU=3×(−8)=−24 J; o campo elétrico realiza trabalho de +24 J. Se apenas essa força realizar trabalho, a energia cinética aumenta 24 J. Para uma carga negativa de −3 C deslocada entre os mesmos pontos, ΔU=+24 J e We=−24 J. Em outro exemplo, um componente submetido a 6 V recebe 5 C de carga em condições de transferência uniforme: o módulo da energia transferida é 30 J. Diferencie sinal da carga e módulo da energia transferida."
      ],
      "warnings": [
        "Use a definição de ΔV escolhida e não confunda trabalho do campo com variação de energia potencial."
      ],
      "check": [
        "Uma carga positiva de 2 C passa de 9 V para 3 V. ΔU=−12 J; trabalho elétrico=+12 J."
      ]
    },
    "Efeito Joule": {
      "theory": [
        "O efeito Joule corresponde à conversão de energia elétrica em energia interna de um condutor resistivo. Em um resistor ôhmico com resistência R e corrente I constantes, a potência dissipada é P=I²R=U²/R=UI. Durante um intervalo Δt, a energia dissipada é E=PΔt, em joules se a potência estiver em watts e o tempo em segundos. O aquecimento efetivo também depende das trocas térmicas com o ambiente, da massa e da capacidade térmica do material. Portanto, a energia elétrica dissipada não determina sozinha a temperatura final.",
        "A dependência da potência em relação à resistência precisa considerar a grandeza mantida constante. Com corrente fixa, aumentar R aumenta a potência; com tensão fixa, aumentar R diminui a potência. Em dispositivos reais, a resistência pode variar com a temperatura e a fonte pode não manter tensão ou corrente idealmente constantes. O modelo de resistor ôhmico constante é uma aproximação didática. A conversão em calor pode ser útil em aquecedores ou indesejada em circuitos que precisam limitar perdas e temperaturas."
      ],
      "worked": [
        "Problema: um resistor ideal de 6 Ω recebe tensão constante de 12 V durante 30 s. Pela lei de Ohm, I=12/6=2 A. A potência dissipada é I²R=4×6=24 W, o mesmo valor obtido por UI=12×2. A energia dissipada no intervalo é 24×30=720 J. Se o resistor for substituído por outro de 12 Ω mantendo a fonte ideal de 12 V, a corrente cai para 1 A e a potência passa a 12 W. Já com fonte ideal de corrente fixa de 2 A, a resistência de 12 Ω dissiparia 48 W. Compare os dois cenários: a conclusão sobre aumentar a resistência depende da condição imposta pela fonte."
      ],
      "warnings": [
        "Não use P=I²R para concluir que toda elevação de resistência aumenta a potência sem verificar se a corrente permanece fixa."
      ],
      "check": [
        "Um resistor de 5 Ω é atravessado por 2 A durante 10 s. P=20 W e E=200 J."
      ]
    }
  }
};
const chemistryEditorial:Record<string,Record<string,DeepChapter>> = {
  "Introdução à Química": {
    "Matéria e energia": {
      "theory": [
        "Matéria possui massa e ocupa espaço; energia é uma grandeza associada ao estado e às transformações de sistemas. A energia total se conserva em sistemas isolados."
      ],
      "worked": [
        "Ao aquecer 200 g de água em 10 °C, Q≈200×4,18×10=8360 J; a água recebe energia sem que calor seja uma substância."
      ],
      "warnings": [
        "Não confunda calor com matéria."
      ],
      "check": [
        "O ar tem massa e volume? Sim."
      ]
    },
    "Propriedades gerais": {
      "theory": [
        "Massa e volume são extensivos: dependem da quantidade de matéria. Densidade é intensiva em condições fixas e vale ρ=m/V."
      ],
      "worked": [
        "Um sólido de 54 g ocupa 20 cm³: ρ=2,7 g/cm³. Dividir a amostra ao meio mantém a densidade."
      ],
      "warnings": [
        "Massa não é peso; volume não identifica sozinho a substância."
      ],
      "check": [
        "Uma amostra de 80 g e 40 cm³ tem densidade 2 g/cm³."
      ]
    },
    "Estados físicos": {
      "theory": [
        "Sólidos mantêm forma aproximadamente fixa; líquidos têm volume aproximadamente fixo e adaptam a forma; gases expandem-se para ocupar o recipiente. O modelo de partículas explica mobilidade e interações."
      ],
      "worked": [
        "Ao comprimir um gás em recipiente fechado à temperatura constante, o volume diminui e a pressão aumenta, pois as partículas colidem mais frequentemente com as paredes."
      ],
      "warnings": [
        "Partículas de sólidos não estão imóveis: vibram."
      ],
      "check": [
        "Qual estado apresenta maior compressibilidade usual? Gasoso."
      ]
    },
    "Mudanças de estado": {
      "theory": [
        "Fusão, vaporização e sublimação absorvem energia; solidificação, condensação e deposição liberam energia. Em substância pura, a temperatura de transição depende da pressão."
      ],
      "worked": [
        "Para fundir 100 g de gelo a 0 °C, usando L=334 J/g, Q=33,4 kJ."
      ],
      "warnings": [
        "Mudança física não implica transformação química."
      ],
      "check": [
        "A condensação é exotérmica."
      ]
    },
    "Substâncias puras": {
      "theory": [
        "Uma substância pura possui composição química definida. Substâncias simples contêm um elemento; compostas contêm dois ou mais elementos quimicamente combinados."
      ],
      "worked": [
        "O₂ é substância simples; H₂O é composta. A água pura apresenta proporção fixa de H e O."
      ],
      "warnings": [
        "Substância simples não significa necessariamente átomo isolado."
      ],
      "check": [
        "CO₂ é substância composta."
      ]
    },
    "Misturas homogêneas": {
      "theory": [
        "Misturas homogêneas apresentam uma fase macroscópica e composição variável dentro dos limites de miscibilidade ou solubilidade."
      ],
      "worked": [
        "Dissolver 5 g de NaCl em 100 g de água produz solução com fração mássica de sal 5/105≈4,76%."
      ],
      "warnings": [
        "Uma fase não significa uma única substância."
      ],
      "check": [
        "Ar sem partículas em suspensão é mistura homogênea usual."
      ]
    },
    "Misturas heterogêneas": {
      "theory": [
        "Misturas heterogêneas apresentam duas ou mais fases distinguíveis pelas propriedades e interfaces. O número de fases não precisa coincidir com o número de componentes."
      ],
      "worked": [
        "Água líquida, gelo e óleo podem formar três fases; água e gelo representam o mesmo componente químico H₂O."
      ],
      "warnings": [
        "Não conte componentes como se fossem fases."
      ],
      "check": [
        "Água e areia insolúvel formam duas fases macroscópicas."
      ]
    },
    "Filtração": {
      "theory": [
        "Filtração separa partículas suspensas usando meio poroso. O tamanho de poros, a pressão e as propriedades do material influenciam a separação."
      ],
      "worked": [
        "Em água com areia, o filtro retém a areia e permite a passagem da água; sal dissolvido atravessa filtros comuns."
      ],
      "warnings": [
        "Filtração comum não remove todos os contaminantes dissolvidos."
      ],
      "check": [
        "Para separar sólido insolúvel de líquido, filtração é adequada."
      ]
    },
    "Destilação simples": {
      "theory": [
        "Destilação explora diferenças de volatilidade por vaporização e condensação. É adequada para recuperar solvente de soluto pouco volátil ou separar líquidos com volatilidades suficientemente distintas."
      ],
      "worked": [
        "Ao destilar solução aquosa de NaCl em condições controladas, o vapor rico em água é condensado, deixando sal concentrado no recipiente."
      ],
      "warnings": [
        "Nem toda mistura de líquidos é separada completamente por destilação simples."
      ],
      "check": [
        "O destilado de solução de sal não volátil é predominantemente água."
      ]
    },
    "Separação por decantação": {
      "theory": [
        "Decantação usa diferença de densidade e separação gravitacional de fases. Sedimentação precede a retirada do sobrenadante em suspensões."
      ],
      "worked": [
        "Em mistura de água e óleo menos denso, formam-se camadas; em funil apropriado, a fase aquosa inferior pode ser separada."
      ],
      "warnings": [
        "Líquidos miscíveis não se separam por simples decantação."
      ],
      "check": [
        "Qual fase tende a ficar abaixo entre líquidos imiscíveis? A mais densa."
      ]
    }
  },
  "Modelos Atômicos": {
    "Dalton": {
      "theory": [
        "Dalton propôs átomos como unidades discretas dos elementos e explicou proporções definidas e múltiplas em compostos. Seu modelo histórico antecede a descoberta de partículas subatômicas."
      ],
      "worked": [
        "CO e CO₂ apresentam, para a mesma quantidade de carbono, massas de oxigênio na razão 1:2."
      ],
      "warnings": [
        "Átomos não são indivisíveis na física moderna; isótopos também contrariam a ideia de massas idênticas de todos os átomos do elemento."
      ],
      "check": [
        "A teoria de Dalton explica proporções múltiplas? Sim."
      ]
    },
    "Thomson": {
      "theory": [
        "Experimentos com raios catódicos indicaram partículas negativas comuns à matéria, os elétrons. Thomson propôs uma distribuição de carga positiva contendo elétrons."
      ],
      "worked": [
        "O desvio de raios catódicos por campo elétrico em direção à placa positiva indica carga negativa."
      ],
      "warnings": [
        "O modelo de Thomson não contém núcleo atômico concentrado."
      ],
      "check": [
        "Qual partícula foi associada aos raios catódicos? Elétron."
      ]
    },
    "Rutherford": {
      "theory": [
        "O espalhamento de partículas alfa em lâminas finas mostrou que a maior parte do volume atômico não concentra massa e que a carga positiva se concentra em núcleo pequeno."
      ],
      "worked": [
        "A maioria das partículas atravessava a lâmina com pouco desvio; raros desvios grandes indicavam interação com região nuclear concentrada."
      ],
      "warnings": [
        "O modelo não explicava a estabilidade e os espectros discretos do átomo."
      ],
      "check": [
        "O núcleo concentra a maior parte da massa atômica."
      ]
    },
    "Bohr": {
      "theory": [
        "Bohr introduziu níveis discretos de energia para hidrogênio. No modelo, Eₙ=−13,6/n² eV e transições envolvem fótons de energia |ΔE|."
      ],
      "worked": [
        "De n=2 para n=1: ΔE do átomo=−10,2 eV, portanto emite fóton de 10,2 eV."
      ],
      "warnings": [
        "Órbitas de Bohr não são orbitais quânticos; o modelo tem limitações."
      ],
      "check": [
        "Para excitar hidrogênio de n=1 a n=2 são necessários 10,2 eV."
      ]
    },
    "Prótons e nêutrons": {
      "theory": [
        "Prótons têm carga +e; nêutrons têm carga líquida zero. Ambos são núcleons. Z conta prótons e A conta prótons mais nêutrons."
      ],
      "worked": [
        "Um núcleo de carbono-14 tem Z=6, A=14: seis prótons e oito nêutrons."
      ],
      "warnings": [
        "Nêutrons não são elétrons sem carga."
      ],
      "check": [
        "Um núcleo com Z=11 e A=23 possui 12 nêutrons."
      ]
    },
    "Número atômico": {
      "theory": [
        "O número atômico Z é a quantidade de prótons no núcleo e define a identidade do elemento. Em átomo neutro, o número de elétrons é Z."
      ],
      "worked": [
        "Na⁺ tem Z=11: possui 11 prótons e 10 elétrons."
      ],
      "warnings": [
        "A ionização não altera o número atômico."
      ],
      "check": [
        "Um átomo neutro com Z=17 tem 17 elétrons."
      ]
    },
    "Número de massa": {
      "theory": [
        "A=Z+N é a soma de prótons e nêutrons de um nuclídeo. Trata-se de contagem inteira, não da massa atômica média."
      ],
      "worked": [
        "Para ³⁷Cl, Z=17 e A=37, então N=20."
      ],
      "warnings": [
        "Não arredonde a massa média da tabela para identificar qualquer isótopo sem informação adicional."
      ],
      "check": [
        "Se A=40 e N=22, Z=18."
      ]
    },
    "Íons": {
      "theory": [
        "Íons apresentam carga líquida por perda ou ganho de elétrons. Cátions são positivos e ânions negativos. A carga em unidades elementares é Z−nₑ."
      ],
      "worked": [
        "Ca²⁺, Z=20, tem 18 elétrons; O²⁻, Z=8, tem 10 elétrons."
      ],
      "warnings": [
        "Formar íon não altera a quantidade de prótons."
      ],
      "check": [
        "Cl⁻ possui um elétron a mais que o átomo neutro."
      ]
    },
    "Isótopos": {
      "theory": [
        "Isótopos de um elemento têm o mesmo Z e diferentes números de nêutrons. A massa atômica média depende das abundâncias isotópicas."
      ],
      "worked": [
        "Se um elemento tem 75% de isótopo de massa 35 u e 25% de massa 37 u, a média aproximada é 35,5 u."
      ],
      "warnings": [
        "Isótopos não são necessariamente radioativos."
      ],
      "check": [
        "¹²C e ¹³C têm seis prótons cada."
      ]
    },
    "Distribuição eletrônica": {
      "theory": [
        "Elétrons ocupam orbitais conforme energia, exclusão de Pauli e regra de Hund. Subníveis s, p, d e f comportam até 2, 6, 10 e 14 elétrons."
      ],
      "worked": [
        "Oxigênio neutro, Z=8: 1s² 2s² 2p⁴; possui seis elétrons na camada n=2."
      ],
      "warnings": [
        "A ordem de preenchimento tem exceções e a formação de cátions de transição exige cuidado."
      ],
      "check": [
        "Magnésio neutro: 1s² 2s² 2p⁶ 3s²."
      ]
    }
  },
  "Funções Inorgânicas": {
    "Ácidos de Arrhenius": {
      "theory": [
        "Ácidos de Arrhenius aumentam a concentração de H₃O⁺ em água. Força ácida está associada à extensão da ionização, não à concentração inicial."
      ],
      "worked": [
        "HCl em água diluída transfere próton à água: HCl+H₂O→H₃O⁺+Cl⁻."
      ],
      "warnings": [
        "H⁺ isolado é uma abreviação; em água está hidratado."
      ],
      "check": [
        "HNO₃ é ácido de Arrhenius."
      ]
    },
    "Bases de Arrhenius": {
      "theory": [
        "Bases de Arrhenius aumentam a concentração de OH⁻ em solução aquosa. Hidróxidos iônicos solúveis dissociam-se liberando esses íons."
      ],
      "worked": [
        "NaOH→Na⁺+OH⁻; uma solução ideal diluída de 0,01 mol/L fornece aproximadamente 0,01 mol/L de OH⁻."
      ],
      "warnings": [
        "Força e solubilidade são propriedades distintas."
      ],
      "check": [
        "KOH é base de Arrhenius."
      ]
    },
    "Indicadores ácido-base": {
      "theory": [
        "Indicadores apresentam formas protonadas e desprotonadas com cores distintas, em equilíbrio dependente do pH. A faixa de viragem é característica de cada indicador."
      ],
      "worked": [
        "Fenolftaleína é incolor em meio ácido e geralmente rosa em meio moderadamente básico, com transição próxima de pH 8,2–10."
      ],
      "warnings": [
        "Cor não fornece pH exato sem calibração; indicadores têm faixas."
      ],
      "check": [
        "Para estimar pH com maior resolução, use escala calibrada ou pHmetro."
      ]
    },
    "Escala de pH": {
      "theory": [
        "pH=−log₁₀ a(H₃O⁺); em solução ideal diluída usa-se concentração molar como aproximação. A 25 °C, pH+pOH≈14."
      ],
      "worked": [
        "Para [H₃O⁺]=10⁻³ mol/L, pH≈3. Uma solução de pH 2 tem atividade de H₃O⁺ dez vezes maior que a de pH 3."
      ],
      "warnings": [
        "pH não é escala linear nem necessariamente limitado entre 0 e 14."
      ],
      "check": [
        "A 25 °C, solução ideal neutra tem pH 7."
      ]
    },
    "Neutralização": {
      "theory": [
        "Na neutralização ácido-base, prótons são transferidos à base. Para ácido e base fortes monopróticos, H₃O⁺+OH⁻→2H₂O."
      ],
      "worked": [
        "25 mL de HCl 0,10 M contêm 0,0025 mol de ácido; neutralizam 25 mL de NaOH 0,10 M."
      ],
      "warnings": [
        "Ponto de equivalência não é necessariamente pH 7 para ácidos ou bases fracos."
      ],
      "check": [
        "10 mL de HCl 0,2 M neutralizam 20 mL de NaOH 0,1 M."
      ]
    },
    "Sais": {
      "theory": [
        "Sais são compostos iônicos com cátions e ânions; sua dissolução pode gerar soluções ácidas, básicas ou neutras conforme hidrólise."
      ],
      "worked": [
        "Na₂SO₄ dissocia-se idealmente em 2 Na⁺ e SO₄²⁻; um mol fornece dois mols de Na⁺."
      ],
      "warnings": [
        "Nem todo sal é neutro em água."
      ],
      "check": [
        "NH₄Cl contém cátion amônio e ânion cloreto."
      ]
    },
    "Óxidos": {
      "theory": [
        "Óxidos são compostos binários do oxigênio com outro elemento, considerando o uso escolar usual. Em óxidos comuns o oxigênio tem NOX −2."
      ],
      "worked": [
        "Em Al₂O₃, 2x+3(−2)=0, logo Al tem NOX +3."
      ],
      "warnings": [
        "Peróxidos apresentam NOX −1 do oxigênio e comportamento distinto."
      ],
      "check": [
        "Em MgO, Mg tem NOX +2."
      ]
    },
    "Óxidos ácidos": {
      "theory": [
        "Óxidos ácidos reagem com bases formando sais; vários óxidos de ametais originam ácidos ao reagir com água."
      ],
      "worked": [
        "CO₂+2NaOH→Na₂CO₃+H₂O, considerando excesso suficiente de base."
      ],
      "warnings": [
        "Nem todo óxido de ametal é ácido; CO é exemplo de óxido neutro."
      ],
      "check": [
        "SO₃ pode reagir com água formando H₂SO₄."
      ]
    },
    "Óxidos básicos": {
      "theory": [
        "Óxidos básicos reagem com ácidos formando sal e água. Muitos óxidos de metais alcalinos e alcalino-terrosos possuem esse caráter."
      ],
      "worked": [
        "CaO+2HCl→CaCl₂+H₂O; um mol de CaO consome dois mols de HCl."
      ],
      "warnings": [
        "Nem todo óxido metálico é básico; Al₂O₃ é anfótero."
      ],
      "check": [
        "MgO reage com ácido formando sal e água."
      ]
    },
    "Nomenclatura inorgânica": {
      "theory": [
        "A nomenclatura identifica íons, composição e estados de oxidação. Para metais com múltiplos NOX, a nomenclatura de Stock usa algarismos romanos."
      ],
      "worked": [
        "FeCl₂: cloreto de ferro(II); FeCl₃: cloreto de ferro(III); Na₂SO₄: sulfato de sódio."
      ],
      "warnings": [
        "O algarismo romano indica estado de oxidação, não número de átomos."
      ],
      "check": [
        "CuO é óxido de cobre(II)."
      ]
    }
  },
  "Estequiometria": {
    "Quantidade de matéria": {
      "theory": [
        "Quantidade de matéria n, em mol, mede o número de entidades especificadas. N=nNₐ, com Nₐ=6,02214076×10²³ mol⁻¹."
      ],
      "worked": [
        "0,5 mol de moléculas de H₂O corresponde a aproximadamente 3,011×10²³ moléculas e o dobro de átomos de H."
      ],
      "warnings": [
        "Especifique a entidade: átomos, moléculas ou íons."
      ],
      "check": [
        "2 mol de átomos contêm aproximadamente 1,204×10²⁴ átomos."
      ]
    },
    "Massa molar": {
      "theory": [
        "Massa molar M=m/n, usualmente em g/mol, é obtida somando contribuições das massas atômicas na fórmula."
      ],
      "worked": [
        "Para CO₂, M≈12+2×16=44 g/mol; 0,25 mol tem massa 11 g."
      ],
      "warnings": [
        "Não confunda massa molecular em u com massa da amostra em g."
      ],
      "check": [
        "M(H₂O)≈18 g/mol."
      ]
    },
    "Número de mols": {
      "theory": [
        "A quantidade de matéria é n=m/M para uma amostra de composição conhecida. Em solução, n=cV; em gás ideal, n=PV/RT."
      ],
      "worked": [
        "36 g de H₂O correspondem a 36/18=2 mol; em 0,5 L de solução 0,2 M, n=0,1 mol."
      ],
      "warnings": [
        "Converta volume para unidade compatível com a concentração."
      ],
      "check": [
        "22 g de CO₂ correspondem a 0,5 mol."
      ]
    },
    "Balanceamento": {
      "theory": [
        "Equações químicas conservam átomos de cada elemento e, quando iônicas, carga total. Ajuste coeficientes sem alterar fórmulas."
      ],
      "worked": [
        "Para combustão do metano: CH₄+2O₂→CO₂+2H₂O. Há um C, quatro H e quatro O de cada lado."
      ],
      "warnings": [
        "Alterar índices altera a identidade da espécie."
      ],
      "check": [
        "2H₂+O₂→2H₂O está balanceada."
      ]
    },
    "Proporções molares": {
      "theory": [
        "Coeficientes estequiométricos indicam relações entre quantidades de matéria consumidas e produzidas na reação balanceada."
      ],
      "worked": [
        "N₂+3H₂→2NH₃: 2 mol de N₂ exigem 6 mol de H₂ e podem formar 4 mol de NH₃."
      ],
      "warnings": [
        "Coeficientes não representam diretamente proporções em gramas."
      ],
      "check": [
        "Para formar 6 mol de NH₃ são necessários 9 mol de H₂."
      ]
    },
    "Reagente limitante": {
      "theory": [
        "O reagente limitante é identificado pelo menor valor nᵢ/νᵢ entre reagentes, para uma reação completa ideal. Ele determina a extensão máxima."
      ],
      "worked": [
        "2H₂+O₂→2H₂O: com 3 mol de H₂ e 2 mol de O₂, 3/2=1,5 e 2/1=2; H₂ limita, formando 3 mol de água."
      ],
      "warnings": [
        "Não identifique limitante somente pela menor massa."
      ],
      "check": [
        "Nesse exemplo sobram 0,5 mol de O₂."
      ]
    },
    "Rendimento teórico": {
      "theory": [
        "Rendimento teórico é a quantidade máxima de produto prevista pela estequiometria, considerando reagente limitante, composição e conversão ideal."
      ],
      "worked": [
        "CaCO₃→CaO+CO₂: 100 g de CaCO₃ puro (≈1 mol) podem produzir 56 g de CaO."
      ],
      "warnings": [
        "Rendimento teórico não garante produção experimental."
      ],
      "check": [
        "50 g de CaCO₃ puro fornecem teoricamente 28 g de CaO."
      ]
    },
    "Rendimento percentual": {
      "theory": [
        "Rendimento percentual=produto real/produto teórico×100, usando unidades e pureza comparáveis."
      ],
      "worked": [
        "Uma reação prevê 40 g de produto, mas fornece 30 g secos e puros. O rendimento é 30/40×100=75%."
      ],
      "warnings": [
        "Valor acima de 100% pode indicar impurezas, solvente residual ou erro de medição."
      ],
      "check": [
        "Se o teórico é 80 g e rendimento 60%, obtêm-se 48 g."
      ]
    },
    "Pureza de reagentes": {
      "theory": [
        "A fração de pureza representa a parcela mássica da espécie de interesse. Use m(puro)=m(amostra)×pureza/100 antes da estequiometria."
      ],
      "worked": [
        "Uma amostra de 125 g de CaCO₃ a 80% contém 100 g de CaCO₃, aproximadamente 1 mol."
      ],
      "warnings": [
        "Pureza do reagente não é rendimento da reação."
      ],
      "check": [
        "200 g de amostra com 90% de pureza contêm 180 g de espécie pura."
      ]
    },
    "Volume molar de gases": {
      "theory": [
        "Para gás ideal, Vₘ=RT/P. O valor depende de pressão e temperatura; a 0 °C e 1 atm vale aproximadamente 22,4 L/mol."
      ],
      "worked": [
        "A 0 °C e 1 atm, 0,5 mol de gás ideal ocupa cerca de 11,2 L."
      ],
      "warnings": [
        "Não aplique 22,4 L/mol a qualquer condição."
      ],
      "check": [
        "A temperatura constante, dobrar a pressão reduz o volume molar ideal à metade."
      ]
    }
  },
  "Soluções Químicas": {
    "Soluto e solvente": {
      "theory": [
        "Solução é mistura homogênea. Solvente é o componente que determina usualmente a fase da solução e frequentemente está em maior proporção; soluto é o componente dissolvido."
      ],
      "worked": [
        "Em solução aquosa de 10 g de açúcar em 90 g de água, água é solvente e açúcar é soluto; fração em massa=10%."
      ],
      "warnings": [
        "Soluto não precisa ser sólido: CO₂ pode dissolver-se em água."
      ],
      "check": [
        "Em solução aquosa, água é solvente."
      ]
    },
    "Concentração comum": {
      "theory": [
        "Concentração mássica é C=m(soluto)/V(solução), frequentemente em g/L. O volume usado é o volume final, não apenas o do solvente."
      ],
      "worked": [
        "Dissolvem-se 15 g de sal e completa-se volume para 300 mL: C=15/0,300=50 g/L."
      ],
      "warnings": [
        "Não confunda g/L com densidade da solução."
      ],
      "check": [
        "8 g em 200 mL de solução resultam em 40 g/L."
      ]
    },
    "Concentração molar": {
      "theory": [
        "Concentração em quantidade de matéria é c=n/V, em mol/L. Com massa conhecida, c=m/(MV)."
      ],
      "worked": [
        "5,85 g de NaCl (M=58,5 g/mol) em 0,5 L: n=0,10 mol e c=0,20 mol/L."
      ],
      "warnings": [
        "Molaridade usa volume final da solução, que pode variar com temperatura."
      ],
      "check": [
        "0,3 mol em 1,5 L correspondem a 0,2 mol/L."
      ]
    },
    "Diluição": {
      "theory": [
        "Diluir adiciona solvente sem alterar a quantidade de soluto, se não há reação ou perda. Portanto c₁V₁=c₂V₂."
      ],
      "worked": [
        "Para preparar 250 mL de solução 0,10 M a partir de estoque 1,0 M, V₁=0,10×250/1,0=25 mL; completa-se ao volume final em procedimento laboratorial apropriado."
      ],
      "warnings": [
        "Volume final não é necessariamente soma exata de volumes de líquidos."
      ],
      "check": [
        "Diluir 100 mL de solução 0,5 M até 500 mL resulta em 0,1 M."
      ]
    },
    "Mistura de soluções": {
      "theory": [
        "Ao misturar soluções do mesmo soluto sem reação, a quantidade final é a soma das quantidades iniciais: cf=(c₁V₁+c₂V₂)/Vf."
      ],
      "worked": [
        "Misturam-se 100 mL de 0,2 M e 200 mL de 0,5 M; com Vf≈0,3 L, cf=(0,02+0,10)/0,3=0,40 M."
      ],
      "warnings": [
        "Se houver reação, calcule a estequiometria antes da concentração final."
      ],
      "check": [
        "Volumes iguais de 0,2 M e 0,4 M produzem aproximadamente 0,3 M."
      ]
    },
    "Solubilidade": {
      "theory": [
        "Solubilidade é a quantidade máxima de soluto que pode estar dissolvida em equilíbrio sob condições especificadas. Depende de temperatura, solvente e, especialmente para gases, pressão."
      ],
      "worked": [
        "Se a solubilidade é 40 g por 100 g de água, 250 g de água dissolvem até 100 g de soluto nas mesmas condições."
      ],
      "warnings": [
        "Solubilidade não é velocidade de dissolução."
      ],
      "check": [
        "Agitação pode acelerar dissolução sem alterar a solubilidade de equilíbrio."
      ]
    },
    "Solução saturada": {
      "theory": [
        "Solução saturada contém a quantidade de soluto dissolvido correspondente ao equilíbrio de solubilidade. Pode coexistir com excesso de sólido não dissolvido."
      ],
      "worked": [
        "Para solubilidade de 30 g/100 g de água, adicionar 50 g a 100 g de água resulta em 30 g dissolvidos e 20 g de sólido em equilíbrio ideal."
      ],
      "warnings": [
        "Saturação não significa concentração máxima universal: depende das condições."
      ],
      "check": [
        "Solução supersaturada é um estado metaestável."
      ]
    },
    "Curva de solubilidade": {
      "theory": [
        "Curvas relacionam solubilidade à temperatura, geralmente em g de soluto por 100 g de solvente. Compare a composição com a curva nas condições indicadas."
      ],
      "worked": [
        "Uma solução saturada contém 80 g/100 g de água a 60 °C e apenas 30 g/100 g a 20 °C. Ao resfriar sem perda de água e atingir equilíbrio, podem cristalizar 50 g."
      ],
      "warnings": [
        "Nem toda solubilidade aumenta com temperatura."
      ],
      "check": [
        "Se a solubilidade diminui 10 g/100 g de água, em 200 g de água podem precipitar 20 g."
      ]
    },
    "Fração em massa": {
      "theory": [
        "Fração mássica w=m(soluto)/m(solução) é adimensional; porcentagem em massa vale 100w."
      ],
      "worked": [
        "20 g de soluto e 180 g de solvente dão 200 g de solução; w=20/200=0,10, ou 10% m/m."
      ],
      "warnings": [
        "Não divida pela massa do solvente quando a base é a solução."
      ],
      "check": [
        "5% m/m em 400 g de solução equivalem a 20 g de soluto."
      ]
    },
    "Partes por milhão": {
      "theory": [
        "Em base mássica, 1 ppm corresponde a fração de 10⁻⁶, ou 1 mg/kg. Em soluções aquosas diluídas de densidade próxima de 1 kg/L, mg/L≈ppm em massa."
      ],
      "worked": [
        "2 mg de substância em 4 kg de solução correspondem a 0,5 mg/kg=0,5 ppm."
      ],
      "warnings": [
        "Declare a base de ppm; não converta mg/L para mg/kg sem considerar densidade."
      ],
      "check": [
        "10 mg em 2 kg correspondem a 5 ppm."
      ]
    }
  },
  "Termoquímica": {
    "Sistema e vizinhança": {
      "theory": [
        "Sistema é a porção escolhida para análise; vizinhança é o restante relevante. Sistemas abertos trocam matéria e energia, fechados trocam energia mas não matéria e isolados idealmente não trocam nenhuma."
      ],
      "worked": [
        "Um recipiente fechado aquecido por uma fonte externa recebe energia sem troca de matéria. Com convenção ΔU=q+w, q é positivo quando entra no sistema."
      ],
      "warnings": [
        "Fechado não significa isolado termicamente."
      ],
      "check": [
        "Uma garrafa térmica ideal perfeitamente vedada e isolada aproxima um sistema isolado."
      ]
    },
    "Reação exotérmica": {
      "theory": [
        "Uma reação exotérmica libera calor para a vizinhança a pressão constante, com ΔH negativo. Produtos têm entalpia menor que reagentes nas condições especificadas."
      ],
      "worked": [
        "Se ΔH=−120 kJ por mol de reação e a extensão é 0,5 mol, qp=−60 kJ para o sistema."
      ],
      "warnings": [
        "Exotérmica não significa necessariamente rápida ou espontânea em qualquer condição."
      ],
      "check": [
        "ΔH=−50 kJ indica processo exotérmico."
      ]
    },
    "Reação endotérmica": {
      "theory": [
        "Processos endotérmicos absorvem calor a pressão constante, com ΔH positivo. A energia transferida aumenta a entalpia do sistema."
      ],
      "worked": [
        "Se uma transformação tem ΔH=+40 kJ/mol e ocorre para 2 mol de reação, absorve 80 kJ a pressão constante."
      ],
      "warnings": [
        "Endotermia não significa impossibilidade de espontaneidade; entropia também importa."
      ],
      "check": [
        "Fusão do gelo é endotérmica."
      ]
    },
    "Entalpia": {
      "theory": [
        "Entalpia é função de estado definida por H=U+pV. Para processo a pressão constante com apenas trabalho de expansão, qp=ΔH."
      ],
      "worked": [
        "Se H(produtos)=300 kJ e H(reagentes)=450 kJ na base considerada, ΔH=−150 kJ."
      ],
      "warnings": [
        "Não confunda entalpia com calor: calor é transferência de energia."
      ],
      "check": [
        "Inverter reação troca o sinal de ΔH."
      ]
    },
    "Equações termoquímicas": {
      "theory": [
        "Equações termoquímicas informam estequiometria, estados físicos e variação de entalpia nas condições estabelecidas. ΔH escala com a equação."
      ],
      "worked": [
        "Se H₂(g)+½O₂(g)→H₂O(l) tem ΔH≈−286 kJ/mol de reação, duplicar os coeficientes implica ΔH≈−572 kJ para a equação duplicada."
      ],
      "warnings": [
        "O estado físico da água altera a entalpia da reação."
      ],
      "check": [
        "Inverter a equação original produz ΔH≈+286 kJ."
      ]
    },
    "Lei de Hess": {
      "theory": [
        "Como a entalpia é função de estado, ΔH de uma reação é a soma das variações de etapas que resultam na mesma transformação global."
      ],
      "worked": [
        "C+½O₂→CO: −110,5 kJ; CO+½O₂→CO₂: −283,0 kJ. Somando, C+O₂→CO₂: −393,5 kJ."
      ],
      "warnings": [
        "Ao inverter ou multiplicar uma equação, ajuste seu ΔH da mesma forma."
      ],
      "check": [
        "Etapas de +20 e −70 kJ somam −50 kJ."
      ]
    },
    "Entalpia de formação": {
      "theory": [
        "Entalpia padrão de formação é a variação ao formar um mol de substância a partir dos elementos em seus estados de referência padrão. ΔH°rxn=ΣνΔH°f(produtos)−ΣνΔH°f(reagentes)."
      ],
      "worked": [
        "Para CO+½O₂→CO₂, com ΔH°f(CO₂)=−393,5 e ΔH°f(CO)=−110,5 kJ/mol, obtém-se −283 kJ/mol."
      ],
      "warnings": [
        "A entalpia padrão de formação de elemento em seu estado de referência é zero por convenção."
      ],
      "check": [
        "ΔH°f(O₂ gasoso no estado de referência)=0."
      ]
    },
    "Energia de ligação": {
      "theory": [
        "Romper ligações requer energia; formar ligações libera energia. Usando entalpias médias de ligação em fase gasosa, ΔH≈ΣD(ligações rompidas)−ΣD(ligações formadas)."
      ],
      "worked": [
        "H₂+Cl₂→2HCl: usando 436, 243 e 431 kJ/mol, ΔH≈436+243−2×431=−183 kJ/mol de reação."
      ],
      "warnings": [
        "Entalpias médias de ligação são aproximações dependentes do ambiente molecular."
      ],
      "check": [
        "Romper uma ligação é endotérmico."
      ]
    },
    "Calorimetria": {
      "theory": [
        "Calor sensível é q=mcΔT. Em calorímetro ideal isolado, a soma das trocas térmicas é zero; em medições reais, inclua capacidade térmica do equipamento."
      ],
      "worked": [
        "100 g de água aquecem 5 °C, com c=4,18 J/(g·°C): q=2090 J. Se a única fonte é a reação, q da reação≈−2090 J."
      ],
      "warnings": [
        "Use sinal de ΔT e considere perdas térmicas quando relevantes."
      ],
      "check": [
        "200 g de água aquecidos 10 °C recebem 8360 J."
      ]
    },
    "Combustíveis": {
      "theory": [
        "Combustíveis liberam energia em reações de oxidação. Compare poder calorífico por massa ou volume, eficiência de conversão e impactos do ciclo de vida."
      ],
      "worked": [
        "Um combustível com poder calorífico de 40 MJ/kg fornece 80 MJ para 2 kg; com eficiência de conversão de 30%, a energia útil é 24 MJ."
      ],
      "warnings": [
        "Combustão incompleta pode produzir CO tóxico; não trate combustíveis como equivalentes ambientalmente."
      ],
      "check": [
        "Maior poder calorífico não implica automaticamente menor emissão por energia útil."
      ]
    }
  },
  "Cinética Química": {
    "Velocidade de reação": {
      "theory": [
        "A velocidade média de consumo de um reagente é −Δ[A]/Δt. Para comparar espécies com coeficientes diferentes, divide-se essa variação pelo coeficiente estequiométrico."
      ],
      "worked": [
        "Para 2A→B, se [A] cai de 0,8 para 0,4 mol/L em 20 s, a velocidade média de reação é 0,4/(2×20)=0,01 mol/(L·s)."
      ],
      "warnings": [
        "Não confunda velocidade de consumo de uma espécie com velocidade normalizada da reação."
      ],
      "check": [
        "Se [B] aumenta 0,2 mol/L em 20 s, v=0,01 mol/(L·s)."
      ]
    },
    "Teoria das colisões": {
      "theory": [
        "Colisões entre partículas podem produzir reação quando possuem energia suficiente e orientação apropriada. A frequência de colisões eficazes depende das condições do sistema."
      ],
      "worked": [
        "Em uma mistura gasosa, aumentar a concentração dos reagentes tende a elevar a frequência de encontros entre partículas, se as demais condições forem mantidas."
      ],
      "warnings": [
        "Nem toda colisão resulta em reação."
      ],
      "check": [
        "O que distingue uma colisão eficaz? Energia e orientação compatíveis com a transformação."
      ]
    },
    "Energia de ativação": {
      "theory": [
        "Energia de ativação caracteriza a dependência da constante cinética com a temperatura. No modelo de Arrhenius, k=A exp(−Ea/RT)."
      ],
      "worked": [
        "Com Ea positiva, elevar T reduz o módulo do expoente negativo e aumenta k, para A aproximadamente constante."
      ],
      "warnings": [
        "Ea não é a variação de entalpia da reação."
      ],
      "check": [
        "Uma reação exotérmica também pode apresentar barreira de ativação."
      ]
    },
    "Temperatura": {
      "theory": [
        "A temperatura modifica a distribuição de energias das partículas e, em muitas reações, a constante cinética. T deve ser expressa em kelvin na equação de Arrhenius."
      ],
      "worked": [
        "De 300 para 310 K, uma reação com Ea=50 kJ/mol tem k₂/k₁≈exp[(50000/8,314)(1/300−1/310)]≈1,91."
      ],
      "warnings": [
        "Não adote a regra de duplicação a cada 10 °C como lei universal."
      ],
      "check": [
        "Para Ea positiva e demais condições constantes, elevar T aumenta k no modelo de Arrhenius."
      ]
    },
    "Concentração": {
      "theory": [
        "A dependência da velocidade com a concentração é expressa por uma lei experimental, como v=k[A]^m[B]^n. As ordens não são automaticamente os coeficientes da reação global."
      ],
      "worked": [
        "Se v=k[A]²[B], duplicar [A] mantendo [B] constante quadruplica v."
      ],
      "warnings": [
        "Concentração maior não implica aumento da velocidade para toda lei cinética."
      ],
      "check": [
        "Em uma reação de ordem zero em A, alterar [A] não altera v dentro do regime válido."
      ]
    },
    "Superfície de contato": {
      "theory": [
        "Em reações heterogêneas, a transformação pode ocorrer nas interfaces. Maior área exposta tende a aumentar o número de locais disponíveis para reação."
      ],
      "worked": [
        "A divisão de um sólido em partículas menores aumenta sua área total para a mesma massa, podendo acelerar sua reação com um líquido."
      ],
      "warnings": [
        "A área não altera por si só a constante de equilíbrio termodinâmico."
      ],
      "check": [
        "Por que um sólido finamente dividido pode reagir mais rapidamente? Maior área de interface."
      ]
    },
    "Catalisadores": {
      "theory": [
        "Catalisadores participam do mecanismo e são regenerados no ciclo ideal. Oferecem caminhos cinéticos alternativos, acelerando a aproximação ao equilíbrio."
      ],
      "worked": [
        "Uma enzima pode acelerar a transformação de um substrato ao estabilizar estados de transição e orientar grupos reativos."
      ],
      "warnings": [
        "Catalisador não altera ΔG° nem a composição de equilíbrio a temperatura fixa."
      ],
      "check": [
        "Um catalisador acelera a reação direta e a inversa em um sistema reversível."
      ]
    },
    "Lei de velocidade": {
      "theory": [
        "A lei de velocidade relaciona a taxa de reação às concentrações por meio de uma constante k e ordens determinadas experimentalmente."
      ],
      "worked": [
        "Para v=k[A][B]², com k=2 L²/(mol²·s), [A]=0,1 e [B]=0,2 mol/L, v=2×0,1×0,04=0,008 mol/(L·s)."
      ],
      "warnings": [
        "Não deduza a lei de uma equação global sem conhecer o mecanismo ou dados experimentais."
      ],
      "check": [
        "Mantendo A constante, triplicar B multiplica essa velocidade por nove."
      ]
    },
    "Ordem de reação": {
      "theory": [
        "A ordem parcial é o expoente da concentração na lei de velocidade; a ordem global é a soma dos expoentes. Ordens podem ser fracionárias ou negativas em certos mecanismos."
      ],
      "worked": [
        "Para v=k[A]²[B], a ordem em A é dois, em B é um e a global é três."
      ],
      "warnings": [
        "Ordem de reação não é necessariamente molecularidade."
      ],
      "check": [
        "Para v=k[A], duplicar [A] duplica v."
      ]
    },
    "Perfil energético": {
      "theory": [
        "Um perfil energético representa a energia ao longo da coordenada de reação, incluindo reagentes, produtos, estados de transição e eventuais intermediários."
      ],
      "worked": [
        "Se reagentes estão a 20 kJ/mol, máximo a 90 e produtos a 5, a barreira direta é 70 kJ/mol e a diferença final é −15 kJ/mol nessa escala."
      ],
      "warnings": [
        "O eixo horizontal não representa necessariamente tempo."
      ],
      "check": [
        "Nesse perfil, a barreira inversa é 85 kJ/mol."
      ]
    }
  },
  "Equilíbrio Químico": {
    "Equilíbrio dinâmico": {
      "theory": [
        "Em sistema fechado em condições constantes, equilíbrio químico corresponde à igualdade das velocidades direta e inversa. As concentrações macroscópicas permanecem constantes."
      ],
      "worked": [
        "Em A⇌B, podem ocorrer continuamente conversões nos dois sentidos sem mudança líquida nas concentrações."
      ],
      "warnings": [
        "Equilíbrio não exige concentrações iguais de reagentes e produtos."
      ],
      "check": [
        "No equilíbrio, a velocidade líquida de reação é zero."
      ]
    },
    "Constante Kc": {
      "theory": [
        "Para aA+bB⇌cC+dD em solução ideal, Kc=[C]^c[D]^d/([A]^a[B]^b), com concentrações de equilíbrio. A formulação termodinâmica rigorosa utiliza atividades."
      ],
      "worked": [
        "Para A⇌2B com [A]=0,5 e [B]=0,2 mol/L, o valor numérico de Kc é 0,2²/0,5=0,08 na convenção de concentração adotada."
      ],
      "warnings": [
        "Sólidos e líquidos puros não aparecem explicitamente na expressão de atividades."
      ],
      "check": [
        "Inverter a equação transforma K em 1/K."
      ]
    },
    "Quociente Q": {
      "theory": [
        "O quociente de reação Q tem a mesma forma algébrica de K, mas usa a composição instantânea. A comparação com K permite prever o sentido líquido de evolução."
      ],
      "worked": [
        "Para A⇌B, K=4 e Q=[B]/[A]=1, a reação avança no sentido de formar B até alcançar equilíbrio."
      ],
      "warnings": [
        "Q não é necessariamente igual a K fora do equilíbrio."
      ],
      "check": [
        "Quando Q>K, o sentido líquido favorece os reagentes."
      ]
    },
    "Le Chatelier": {
      "theory": [
        "O princípio de Le Chatelier descreve qualitativamente como um equilíbrio responde a perturbações de composição, pressão ou temperatura."
      ],
      "worked": [
        "Em A⇌B, adicionar A reduz Q inicialmente e favorece a formação de B até que Q volte a K, mantendo T constante."
      ],
      "warnings": [
        "A perturbação não é necessariamente anulada integralmente."
      ],
      "check": [
        "Adicionar catalisador não desloca a composição de equilíbrio."
      ]
    },
    "Pressão e gases": {
      "theory": [
        "Para equilíbrios gasosos ideais, reduzir o volume a temperatura constante favorece o lado com menor soma de coeficientes gasosos, quando há diferença entre os lados."
      ],
      "worked": [
        "Em N₂O₄(g)⇌2NO₂(g), compressão favorece N₂O₄, pois esse lado possui menor quantidade estequiométrica de gás."
      ],
      "warnings": [
        "Adicionar gás inerte a volume constante não altera as pressões parciais ideais dos reagentes."
      ],
      "check": [
        "Se ambos os lados têm igual quantidade estequiométrica de gás, a compressão ideal não desloca o equilíbrio."
      ]
    },
    "Temperatura no equilíbrio": {
      "theory": [
        "A constante de equilíbrio depende da temperatura. Pela relação de van't Hoff, para reação endotérmica, K tende a aumentar com T; para exotérmica, tende a diminuir."
      ],
      "worked": [
        "Em uma transformação direta endotérmica, aquecimento favorece relativamente os produtos e aumenta K, considerando a faixa de temperatura pertinente."
      ],
      "warnings": [
        "A temperatura altera K; variações de concentração a T fixa alteram Q, não K."
      ],
      "check": [
        "Resfriar uma reação direta exotérmica tende a aumentar K."
      ]
    },
    "pH e pOH": {
      "theory": [
        "pH=−log₁₀ a(H₃O⁺) e pOH=−log₁₀ a(OH⁻). Em água a 25 °C, pH+pOH≈14; em outras temperaturas, a constante de autoionização muda."
      ],
      "worked": [
        "Para [OH⁻]≈10⁻⁴ mol/L em solução diluída a 25 °C, pOH=4 e pH=10."
      ],
      "warnings": [
        "Não imponha pH neutro 7 em toda temperatura."
      ],
      "check": [
        "A 25 °C, pH 3 corresponde a pOH 11."
      ]
    },
    "Ácidos fortes e fracos": {
      "theory": [
        "A força de um ácido está ligada à sua tendência de doar prótons. Ácidos fracos estabelecem equilíbrio de ionização com Ka finita; ácidos fortes ionizam-se extensamente em água diluída."
      ],
      "worked": [
        "Para HA 0,1 M com Ka=10⁻⁵, a aproximação [H₃O⁺]≈√(Ka·c)=10⁻³ M fornece pH≈3, com ionização de aproximadamente 1%."
      ],
      "warnings": [
        "Ácido fraco concentrado pode ser corrosivo; força não equivale a segurança."
      ],
      "check": [
        "Quanto maior Ka, maior a tendência de ionização nas mesmas condições."
      ]
    },
    "Produto de solubilidade": {
      "theory": [
        "Kps descreve equilíbrio entre sólido iônico e íons dissolvidos. Para AB(s)⇌A⁺+B⁻, Kps=a(A⁺)a(B⁻)."
      ],
      "worked": [
        "Para AB com Kps=10⁻¹⁰ em água ideal sem íons comuns, s²=10⁻¹⁰, então s=10⁻⁵ mol/L."
      ],
      "warnings": [
        "Para sais com proporções diferentes, Kps não é simplesmente s²."
      ],
      "check": [
        "Se o produto iônico supera Kps, a precipitação é termodinamicamente favorecida."
      ]
    },
    "Soluções tampão": {
      "theory": [
        "Tampões contêm par ácido fraco/base conjugada ou base fraca/ácido conjugado. Resistência a alterações de pH é limitada pela capacidade do sistema."
      ],
      "worked": [
        "Com pKa=4,76 e [A⁻]=[HA], Henderson–Hasselbalch dá pH≈4,76. Se a razão passa a 10, pH≈5,76."
      ],
      "warnings": [
        "Tampão não mantém pH rigorosamente constante perante qualquer quantidade de ácido ou base."
      ],
      "check": [
        "Quando [A⁻]=[HA], pH≈pKa na aproximação ideal."
      ]
    }
  },
  "Eletroquímica": {
    "Oxidação e redução": {
      "theory": [
        "Oxidação corresponde à perda de elétrons ou aumento de NOX; redução corresponde ao ganho de elétrons ou diminuição de NOX. Os processos são acoplados."
      ],
      "worked": [
        "Zn+Cu²⁺→Zn²⁺+Cu: Zn passa de 0 a +2 e perde dois elétrons; Cu²⁺ ganha dois elétrons."
      ],
      "warnings": [
        "Oxidação não exige presença de oxigênio."
      ],
      "check": [
        "Fe²⁺→Fe³⁺+e⁻ é oxidação."
      ]
    },
    "Agente oxidante": {
      "theory": [
        "Agente oxidante aceita elétrons e é reduzido; agente redutor fornece elétrons e é oxidado."
      ],
      "worked": [
        "Em Zn+Cu²⁺→Zn²⁺+Cu, Cu²⁺ é oxidante e Zn é redutor."
      ],
      "warnings": [
        "O agente oxidante não é a espécie que sofre oxidação."
      ],
      "check": [
        "Na reação, qual espécie tem NOX diminuído? Cu²⁺."
      ]
    },
    "Número de oxidação": {
      "theory": [
        "NOX é uma atribuição formal baseada em regras de distribuição eletrônica. A soma dos NOX equivale à carga total da espécie."
      ],
      "worked": [
        "Em SO₄²⁻, tomando O=−2, x+4(−2)=−2, logo S=+6."
      ],
      "warnings": [
        "NOX não representa necessariamente carga real localizada; peróxidos e hidretos possuem exceções usuais."
      ],
      "check": [
        "Em MnO₄⁻, Mn tem NOX +7."
      ]
    },
    "Pilhas galvânicas": {
      "theory": [
        "Pilhas galvânicas convertem energia livre de reação redox espontânea em energia elétrica. Elétrons percorrem o circuito externo do ânodo ao cátodo."
      ],
      "worked": [
        "Na pilha ideal Zn/Zn²⁺ e Cu²⁺/Cu, Zn é oxidado no ânodo e Cu²⁺ reduzido no cátodo; a ddp padrão é aproximadamente 1,10 V."
      ],
      "warnings": [
        "A corrente convencional tem sentido oposto ao fluxo de elétrons no circuito metálico."
      ],
      "check": [
        "Uma pilha galvânica em operação espontânea tem E da célula positivo."
      ]
    },
    "Ânodo e cátodo": {
      "theory": [
        "Ânodo é sempre o eletrodo de oxidação e cátodo o de redução. Na pilha galvânica o ânodo é negativo; na célula eletrolítica usual, positivo."
      ],
      "worked": [
        "Em uma pilha Zn/Cu, Zn→Zn²⁺+2e⁻ ocorre no ânodo; Cu²⁺+2e⁻→Cu no cátodo."
      ],
      "warnings": [
        "Não memorize a polaridade como definição universal dos eletrodos."
      ],
      "check": [
        "Em eletrólise, a redução continua ocorrendo no cátodo."
      ]
    },
    "Ponte salina": {
      "theory": [
        "A ponte salina permite migração de íons entre semicélulas, mantendo eletroneutralidade e completando o circuito interno sem mistura direta significativa."
      ],
      "worked": [
        "Na pilha Zn/Cu, ânions migram predominantemente para a semicélula do Zn, onde se formam cátions; cátions compensam a perda de Cu²⁺ na outra."
      ],
      "warnings": [
        "Elétrons não atravessam a ponte salina como portadores principais de corrente."
      ],
      "check": [
        "Retirar a ponte salina interrompe rapidamente a corrente sustentada."
      ]
    },
    "Potencial da célula": {
      "theory": [
        "Com potenciais padrão de redução, E°célula=E°cátodo−E°ânodo. A relação com energia livre é ΔG°=−nFE°."
      ],
      "worked": [
        "Para E°(Cu²⁺/Cu)=+0,34 V e E°(Zn²⁺/Zn)=−0,76 V, E°=1,10 V. Com n=2, ΔG°≈−212 kJ/mol."
      ],
      "warnings": [
        "Não multiplique potenciais de eletrodo pelos coeficientes ao balancear elétrons."
      ],
      "check": [
        "E° positivo implica ΔG° negativo para a reação como escrita."
      ]
    },
    "Eletrólise": {
      "theory": [
        "Eletrólise usa energia elétrica externa para promover transformação redox não espontânea nas condições escolhidas. Produtos dependem de espécies presentes, potenciais e condições cinéticas."
      ],
      "worked": [
        "Em um modelo ideal de deposição, Cu²⁺+2e⁻→Cu no cátodo; cada mol de cobre depositado corresponde a dois mols de elétrons."
      ],
      "warnings": [
        "Não suponha que o soluto seja sempre descarregado preferencialmente em solução aquosa; solvente também pode reagir."
      ],
      "check": [
        "Qual eletrodo recebe elétrons para reduzir cátions? Cátodo."
      ]
    },
    "Lei de Faraday": {
      "theory": [
        "A carga transferida é Q=It para corrente constante. Quantidade de elétrons nₑ=Q/F, com F≈96485 C/mol; a massa teórica depositada é m=MQ/(zF)."
      ],
      "worked": [
        "Para uma transferência de 19297 C e reação que exige dois elétrons por íon, n de produto=19297/(2×96485)=0,10 mol, se a eficiência faradaica é 100%."
      ],
      "warnings": [
        "Eficiência faradaica inferior a 100% reduz a quantidade real do produto desejado."
      ],
      "check": [
        "Duplicar Q duplica a massa teórica para a mesma reação."
      ]
    },
    "Corrosão": {
      "theory": [
        "Corrosão envolve degradação de materiais por interações químicas ou eletroquímicas. No ferro em ambiente úmido, regiões anódicas sofrem oxidação enquanto reações catódicas consomem elétrons."
      ],
      "worked": [
        "Revestimentos podem reduzir contato com eletrólito; proteção galvânica usa material que se oxida preferencialmente em configuração adequada."
      ],
      "warnings": [
        "Ferrugem não é simplesmente ferro dissolvido: inclui óxidos e hidróxidos hidratados."
      ],
      "check": [
        "Umidade e sais podem favorecer corrosão ao facilitar condução iônica."
      ]
    }
  },
  "Química Orgânica": {
    "Carbono e tetravalência": {
      "theory": [
        "O carbono forma usualmente quatro ligações covalentes em estruturas orgânicas neutras. Pode estabelecer ligações simples, duplas e triplas e formar cadeias."
      ],
      "worked": [
        "Em CH₄, o carbono estabelece quatro ligações simples; em CO₂, duas ligações duplas completam a valência quatro."
      ],
      "warnings": [
        "Nem todo composto que contém carbono é classificado como orgânico."
      ],
      "check": [
        "No eteno, cada carbono participa de uma ligação dupla e duas ligações simples C–H."
      ]
    },
    "Cadeias carbônicas": {
      "theory": [
        "Cadeias podem ser abertas ou fechadas, normais ou ramificadas, saturadas ou insaturadas, homogêneas ou heterogêneas segundo critérios estruturais."
      ],
      "worked": [
        "CH₃–CH(CH₃)–CH₃ é aberta, ramificada, saturada e homogênea. CH₃–O–CH₃ apresenta heteroátomo entre carbonos."
      ],
      "warnings": [
        "Um heteroátomo fora da sequência da cadeia não torna automaticamente a cadeia heterogênea."
      ],
      "check": [
        "Uma ligação C=C caracteriza insaturação na cadeia."
      ]
    },
    "Alcanos": {
      "theory": [
        "Alcanos acíclicos saturados possuem fórmula geral CₙH₂ₙ₊₂. As ligações C–C são simples e os carbonos apresentam geometria aproximadamente tetraédrica."
      ],
      "worked": [
        "Para n=5, a fórmula é C₅H₁₂. A combustão completa ideal é C₅H₁₂+8O₂→5CO₂+6H₂O."
      ],
      "warnings": [
        "Cicloalcanos não seguem a mesma fórmula dos alcanos acíclicos."
      ],
      "check": [
        "O propano possui fórmula C₃H₈."
      ]
    },
    "Alcenos e alcinos": {
      "theory": [
        "Alcenos apresentam ligação C=C e alcinos apresentam C≡C. Para uma única insaturação desse tipo em cadeia acíclica, as fórmulas são CₙH₂ₙ e CₙH₂ₙ₋₂, respectivamente."
      ],
      "worked": [
        "Com quatro carbonos, um alceno acíclico com uma dupla tem C₄H₈; um alcino acíclico com uma tripla tem C₄H₆."
      ],
      "warnings": [
        "As fórmulas pressupõem ausência de outras insaturações ou ciclos."
      ],
      "check": [
        "O etino tem fórmula C₂H₂."
      ]
    },
    "Aromáticos": {
      "theory": [
        "Aromaticidade envolve sistemas cíclicos conjugados aproximadamente planos com deslocalização eletrônica. Para sistemas monocíclicos usuais, a regra de Hückel prevê 4n+2 elétrons π."
      ],
      "worked": [
        "Benzeno contém seis elétrons π deslocalizados, correspondendo a n=1 na regra de Hückel."
      ],
      "warnings": [
        "Aromaticidade não significa simplesmente presença de odor nem qualquer anel com duplas."
      ],
      "check": [
        "Um anel benzênico possui seis carbonos e seis elétrons π."
      ]
    },
    "Álcoois": {
      "theory": [
        "Álcoois possuem grupo hidroxila ligado a carbono saturado. Ligações de hidrogênio influenciam solubilidade e ebulição; a cadeia carbônica também afeta essas propriedades."
      ],
      "worked": [
        "Etanol CH₃CH₂OH forma ligações de hidrogênio com água. Um álcool com cadeia muito maior pode ter solubilidade aquosa menor."
      ],
      "warnings": [
        "Fenóis possuem OH ligado diretamente a carbono aromático e constituem função distinta."
      ],
      "check": [
        "CH₃OH é metanol, um álcool."
      ]
    },
    "Aldeídos e cetonas": {
      "theory": [
        "Ambas as funções possuem carbonila C=O. Aldeídos apresentam carbonila ligada a pelo menos um H; cetonas têm carbonila entre dois grupos carbônicos."
      ],
      "worked": [
        "CH₃CHO é etanal, um aldeído; CH₃COCH₃ é propanona, uma cetona."
      ],
      "warnings": [
        "Não confunda carbonila C=O com carboxila COOH."
      ],
      "check": [
        "CH₃CH₂CHO é propanal."
      ]
    },
    "Ácidos carboxílicos": {
      "theory": [
        "Ácidos carboxílicos possuem grupo –COOH. A desprotonação produz carboxilato estabilizado por deslocalização eletrônica."
      ],
      "worked": [
        "CH₃COOH+H₂O⇌CH₃COO⁻+H₃O⁺. A espécie conjugada é o acetato."
      ],
      "warnings": [
        "O grupo OH da carboxila não caracteriza a função álcool."
      ],
      "check": [
        "HCOOH é ácido metanoico."
      ]
    },
    "Ésteres": {
      "theory": [
        "Ésteres carboxílicos possuem estrutura R–C(=O)–O–R'. Podem resultar de esterificação entre ácido carboxílico e álcool, uma transformação reversível."
      ],
      "worked": [
        "Ácido etanoico e etanol podem formar etanoato de etila e água; o balanço mostra conservação de todos os átomos."
      ],
      "warnings": [
        "Não confunda éster RCOOR' com éter ROR'."
      ],
      "check": [
        "CH₃COOCH₃ é etanoato de metila."
      ]
    },
    "Isomeria": {
      "theory": [
        "Isômeros compartilham fórmula molecular, mas diferem na conectividade ou disposição espacial. Isomeria constitucional e estereoisomeria são classes distintas."
      ],
      "worked": [
        "Etanol e dimetil éter têm fórmula C₂H₆O, porém conectividades e funções diferentes: CH₃CH₂OH e CH₃OCH₃."
      ],
      "warnings": [
        "Mesma fórmula molecular não garante propriedades iguais."
      ],
      "check": [
        "Butano e metilpropano são isômeros constitucionais de cadeia."
      ]
    }
  },
  "Polímeros e Materiais": {
    "Monômeros e polímeros": {
      "theory": [
        "Polímeros são macromoléculas constituídas por unidades estruturais repetidas. Monômeros são espécies capazes de participar da formação dessas cadeias ou redes."
      ],
      "worked": [
        "O eteno CH₂=CH₂ pode originar polietileno cuja unidade repetitiva é –CH₂–CH₂–."
      ],
      "warnings": [
        "Unidade repetitiva e monômero não são necessariamente idênticos em composição."
      ],
      "check": [
        "Uma cadeia com 1000 unidades de massa molar 28 g/mol tem massa molar aproximada de 28000 g/mol, desprezando extremidades."
      ]
    },
    "Polimerização por adição": {
      "theory": [
        "Na classificação escolar, polimerização por adição incorpora monômeros sem eliminar molécula pequena a cada incorporação; muitos exemplos envolvem crescimento em cadeia de alcenos."
      ],
      "worked": [
        "Eteno forma polietileno pela abertura da ligação π e formação de novas ligações C–C entre unidades."
      ],
      "warnings": [
        "Nem todo polímero de crescimento em cadeia deriva de alceno, nem todo crescimento em etapas elimina moléculas pequenas."
      ],
      "check": [
        "Polipropileno deriva de unidades de propeno."
      ]
    },
    "Polimerização por condensação": {
      "theory": [
        "Policondensação é crescimento em etapas com formação de moléculas pequenas em reações entre grupos funcionais. Monômeros multifuncionais podem formar redes."
      ],
      "worked": [
        "Diácidos e dióis podem formar poliésteres pela criação de ligações éster e eliminação de água em uma rota direta idealizada."
      ],
      "warnings": [
        "Não classifique todo polímero de crescimento em etapas como policondensação."
      ],
      "check": [
        "Grupos funcionais em ambas as extremidades favorecem a formação de cadeias longas."
      ]
    },
    "Polietileno": {
      "theory": [
        "Polietileno é polímero de eteno. Ramificações e organização das cadeias influenciam cristalinidade, densidade, rigidez e processamento."
      ],
      "worked": [
        "PEAD tem cadeias geralmente menos ramificadas e maior cristalinidade que PEBD, o que ajuda a explicar maior rigidez típica."
      ],
      "warnings": [
        "Não trate todos os tipos de polietileno como tendo propriedades idênticas."
      ],
      "check": [
        "PEBD costuma apresentar maior flexibilidade que PEAD."
      ]
    },
    "PET": {
      "theory": [
        "Polietileno tereftalato é poliéster com segmentos aromáticos e ligações éster. Orientação molecular e cristalinidade afetam resistência e transparência."
      ],
      "worked": [
        "Garrafas de PET usam propriedades de barreira e resistência mecânica; fibras de PET podem ser utilizadas em tecidos."
      ],
      "warnings": [
        "PET não é polietileno simples apesar da semelhança parcial do nome."
      ],
      "check": [
        "A função química característica da cadeia de PET é éster."
      ]
    },
    "Termoplásticos": {
      "theory": [
        "Termoplásticos amolecem ao aquecer e podem ser remodelados dentro de uma faixa adequada, pois não possuem rede covalente permanente altamente reticulada."
      ],
      "worked": [
        "Polipropileno pode ser processado por fusão e moldagem; ciclos térmicos repetidos podem degradar suas propriedades."
      ],
      "warnings": [
        "Remoldabilidade não garante reciclagem indefinida nem ausência de degradação."
      ],
      "check": [
        "PE e PP são exemplos de termoplásticos."
      ]
    },
    "Termofixos": {
      "theory": [
        "Termofixos desenvolvem redes reticuladas durante cura. Após cura, não fundem e fluem como termoplásticos; aquecimento excessivo pode degradá-los."
      ],
      "worked": [
        "Uma resina epóxi curada mantém sua rede tridimensional; não volta ao estado líquido inicial por simples reaquecimento."
      ],
      "warnings": [
        "Termofixo não significa material imune ao calor."
      ],
      "check": [
        "A reticulação permanente limita remoldagem por fusão."
      ]
    },
    "Elastômeros": {
      "theory": [
        "Elastômeros apresentam grandes deformações reversíveis em faixa adequada de temperatura. Mobilidade de cadeias e reticulação moderada ajudam na recuperação elástica."
      ],
      "worked": [
        "Em uma borracha vulcanizada, as cadeias se reorganizam sob tração e tendem a recuperar configurações após retirada da força."
      ],
      "warnings": [
        "Elasticidade depende da temperatura e da estrutura; deformações excessivas podem causar dano."
      ],
      "check": [
        "A reticulação ajuda a impedir o deslizamento irreversível das cadeias."
      ]
    },
    "Biopolímeros": {
      "theory": [
        "Biopolímeros incluem macromoléculas produzidas por organismos, como proteínas, celulose e polissacarídeos. Materiais de fonte biológica não são necessariamente biodegradáveis em qualquer ambiente."
      ],
      "worked": [
        "Celulose é polímero natural de glicose; PLA pode ser obtido de matérias-primas renováveis, mas sua degradação depende das condições."
      ],
      "warnings": [
        "Não confunda origem renovável, biodegradabilidade e compostabilidade certificada."
      ],
      "check": [
        "O amido é um polímero natural de unidades de glicose."
      ]
    },
    "Reciclagem de polímeros": {
      "theory": [
        "Reciclagem mecânica envolve triagem e reprocessamento; rotas químicas podem converter certos materiais em moléculas menores. A viabilidade depende de composição, contaminação e infraestrutura."
      ],
      "worked": [
        "Misturas incompatíveis de plásticos podem prejudicar propriedades do reciclado; separar por tipo e aplicação melhora o controle de qualidade."
      ],
      "warnings": [
        "Símbolo de identificação do polímero não garante reciclagem local."
      ],
      "check": [
        "Reutilização e redução do consumo também fazem parte da gestão de materiais."
      ]
    }
  },
  "Química Ambiental": {
    "Ciclo da água": {
      "theory": [
        "O ciclo hidrológico envolve evaporação, transpiração, condensação, precipitação, infiltração e escoamento. Energia solar e gravidade sustentam os fluxos naturais."
      ],
      "worked": [
        "Em solo impermeabilizado, menor infiltração e maior escoamento superficial podem elevar vazões de pico após chuva."
      ],
      "warnings": [
        "A evaporação não garante ausência de todos os contaminantes voláteis na água condensada."
      ],
      "check": [
        "A infiltração contribui para recarga de águas subterrâneas."
      ]
    },
    "Tratamento de água": {
      "theory": [
        "Tratamento de água potável combina processos adequados à qualidade da água bruta, como coagulação, floculação, sedimentação, filtração e desinfecção."
      ],
      "worked": [
        "Coagulação desestabiliza partículas finas; floculação favorece agregação; filtração retém partículas residuais; desinfecção reduz risco microbiológico."
      ],
      "warnings": [
        "Água visualmente límpida não é necessariamente potável; controle analítico é necessário."
      ],
      "check": [
        "Desinfecção e filtração exercem funções distintas."
      ]
    },
    "Tratamento de esgoto": {
      "theory": [
        "Tratamento de esgoto remove sólidos, matéria orgânica e, conforme o sistema, nutrientes e patógenos. Processos primários, biológicos e complementares possuem funções diferentes."
      ],
      "worked": [
        "Se DBO de entrada é 200 mg/L e saída 40 mg/L, a remoção é (200−40)/200×100=80%, considerando vazões comparáveis."
      ],
      "warnings": [
        "Redução de DBO não prova remoção completa de patógenos ou contaminantes específicos."
      ],
      "check": [
        "DBO representa demanda de oxigênio associada à biodegradação em condições padronizadas."
      ]
    },
    "Poluição atmosférica": {
      "theory": [
        "Poluentes atmosféricos incluem material particulado, CO, NOx, SO₂ e compostos orgânicos voláteis. Poluentes secundários formam-se por reações na atmosfera."
      ],
      "worked": [
        "NOx e compostos orgânicos voláteis podem participar da formação fotoquímica de ozônio troposférico sob condições favoráveis."
      ],
      "warnings": [
        "Não confunda ozônio estratosférico protetor com ozônio troposférico poluente."
      ],
      "check": [
        "Material particulado fino pode penetrar profundamente no sistema respiratório."
      ]
    },
    "Chuva ácida": {
      "theory": [
        "Deposição ácida intensificada decorre sobretudo de transformações atmosféricas de SO₂ e NOx que originam compostos ácidos. Inclui deposição úmida e seca."
      ],
      "worked": [
        "Comparando águas de pH 5 e pH 4, a segunda tem atividade de H₃O⁺ dez vezes maior."
      ],
      "warnings": [
        "Chuva natural já pode ser levemente ácida devido ao CO₂; acidez intensificada possui causas adicionais."
      ],
      "check": [
        "Carbonatos em rochas podem reagir com ácidos, sofrendo alteração química."
      ]
    },
    "Efeito estufa": {
      "theory": [
        "Gases de efeito estufa absorvem e emitem radiação infravermelha, alterando o balanço energético terrestre. O efeito natural contribui para temperaturas habitáveis."
      ],
      "worked": [
        "Aumentar a concentração de CO₂ altera a transferência de radiação térmica, produzindo forçamento radiativo e resposta climática."
      ],
      "warnings": [
        "Efeito estufa não é o mesmo que destruição da camada de ozônio."
      ],
      "check": [
        "CO₂, CH₄ e vapor de água interagem com radiação infravermelha."
      ]
    },
    "Aquecimento global": {
      "theory": [
        "Aquecimento global refere-se ao aumento de longo prazo da temperatura média do sistema climático. O aumento antropogênico de gases de efeito estufa é a principal causa do aquecimento contemporâneo."
      ],
      "worked": [
        "Uma série de médias de várias décadas permite avaliar tendência climática mesmo quando um ano isolado é mais frio que o anterior."
      ],
      "warnings": [
        "Tempo meteorológico de um único dia não refuta uma tendência climática global."
      ],
      "check": [
        "Mitigação reduz emissões ou amplia remoções; adaptação reduz vulnerabilidades."
      ]
    },
    "Eutrofização": {
      "theory": [
        "Excesso de nutrientes, especialmente fósforo e nitrogênio, pode estimular proliferação de algas e cianobactérias. Decomposição da biomassa pode reduzir oxigênio dissolvido."
      ],
      "worked": [
        "Em lago que recebe esgoto rico em nutrientes, a produção de biomassa aumenta; sua decomposição pode elevar demanda de oxigênio e provocar hipóxia."
      ],
      "warnings": [
        "Nem toda floração é tóxica, mas algumas cianobactérias produzem toxinas."
      ],
      "check": [
        "Reduzir aportes de nutrientes atua na causa da eutrofização."
      ]
    },
    "Resíduos e logística reversa": {
      "theory": [
        "Gestão de resíduos prioriza prevenção, redução, reutilização, reciclagem e destinação adequada. Logística reversa organiza o retorno de produtos ou materiais após uso."
      ],
      "worked": [
        "Pilhas usadas podem seguir fluxos específicos de coleta e tratamento, evitando mistura com resíduos comuns e recuperando materiais quando viável."
      ],
      "warnings": [
        "Não suponha que qualquer resíduo perigoso possa ser reciclado em casa."
      ],
      "check": [
        "Segregação na origem facilita destinação e recuperação adequadas."
      ]
    },
    "Química verde": {
      "theory": [
        "Química verde busca prevenir resíduos e reduzir perigos por projeto de produtos e processos. Economia atômica, eficiência energética e seleção de insumos são critérios complementares."
      ],
      "worked": [
        "Uma reação que incorpora 80 g de átomos de reagentes ao produto desejado entre 100 g de reagentes estequiométricos possui economia atômica de 80%."
      ],
      "warnings": [
        "Economia atômica não equivale a rendimento experimental nem garante baixa toxicidade."
      ],
      "check": [
        "Prevenir geração de resíduos é diferente de tratar resíduos após sua formação."
      ]
    }
  },
  "Átomos": {
    "Prótons, nêutrons e elétrons": {
      "theory": [
        "O núcleo contém prótons positivos e nêutrons eletricamente neutros; elétrons negativos ocupam estados quânticos externos ao núcleo. A massa do átomo concentra-se predominantemente no núcleo."
      ],
      "worked": [
        "Para ²³Na neutro (Z=11), há 11 prótons, 12 nêutrons e 11 elétrons; Na⁺ possui 10 elétrons."
      ],
      "warnings": [
        "Não confunda carga líquida do átomo com carga nuclear."
      ],
      "check": [
        "Um átomo neutro de Z=8 possui oito elétrons."
      ]
    },
    "Número atômico": {
      "theory": [
        "Z é a quantidade de prótons e define o elemento. Em processos químicos usuais Z permanece constante, inclusive durante ionização."
      ],
      "worked": [
        "Um núcleo com 13 prótons identifica alumínio; Al³⁺ possui 10 elétrons."
      ],
      "warnings": [
        "Z não representa o número de elétrons de um íon."
      ],
      "check": [
        "O elemento de Z=6 é carbono."
      ]
    },
    "Número de massa": {
      "theory": [
        "A soma de prótons e nêutrons define o número de massa A; N=A−Z. A é inteiro para um nuclídeo específico."
      ],
      "worked": [
        "Para ⁵⁶Fe, Z=26, então N=56−26=30."
      ],
      "warnings": [
        "Massa atômica média e número de massa não são a mesma grandeza."
      ],
      "check": [
        "A=27 e Z=13 implicam 14 nêutrons."
      ]
    },
    "Íons e isótopos": {
      "theory": [
        "Íons diferem em quantidade de elétrons em relação ao átomo neutro; isótopos de um elemento diferem em nêutrons. Essas classificações são independentes."
      ],
      "worked": [
        "³⁵Cl⁻ e ³⁷Cl⁻ têm 17 prótons e 18 elétrons, mas respectivamente 18 e 20 nêutrons."
      ],
      "warnings": [
        "Alterar nêutrons não determina por si só carga elétrica."
      ],
      "check": [
        "Isótopos compartilham Z, mas podem ter A diferentes."
      ]
    },
    "Modelos atômicos": {
      "theory": [
        "Dalton descreveu unidades discretas da matéria; Thomson introduziu elétrons; Rutherford identificou núcleo; Bohr propôs níveis discretos. A mecânica quântica descreve estados eletrônicos por funções de onda."
      ],
      "worked": [
        "Espectros de linhas do hidrogênio sustentam a quantização, algo não explicado pelo modelo nuclear clássico isoladamente."
      ],
      "warnings": [
        "Um modelo científico possui domínio de validade, não é fotografia literal do átomo."
      ],
      "check": [
        "O modelo de Rutherford introduziu núcleo concentrado."
      ]
    },
    "Experimento de Rutherford": {
      "theory": [
        "Espalhamento de partículas alfa em lâminas metálicas revelou raros desvios grandes, evidência de carga positiva concentrada em região muito pequena."
      ],
      "worked": [
        "A maioria atravessava a lâmina com pouco desvio; o resultado contrariava a distribuição difusa de carga positiva do modelo de Thomson."
      ],
      "warnings": [
        "Não conclua que a eletrosfera é completamente vazia de matéria."
      ],
      "check": [
        "A massa atômica concentra-se principalmente no núcleo."
      ]
    },
    "Isótopos": {
      "theory": [
        "Isótopos apresentam o mesmo número de prótons e diferentes números de nêutrons. Propriedades químicas costumam ser semelhantes, embora efeitos isotópicos possam existir."
      ],
      "worked": [
        "¹H, ²H e ³H têm um próton; possuem respectivamente zero, um e dois nêutrons."
      ],
      "warnings": [
        "Nem todo isótopo é instável."
      ],
      "check": [
        "¹²C e ¹⁴C pertencem ao mesmo elemento."
      ]
    },
    "Íons": {
      "theory": [
        "A carga de espécie monoatômica em unidades de e é Z−nₑ; perda de elétrons gera cátion e ganho gera ânion."
      ],
      "worked": [
        "S²⁻ tem Z=16 e 18 elétrons; Mg²⁺ tem Z=12 e 10 elétrons."
      ],
      "warnings": [
        "Não modifique o número de prótons ao calcular ionização química."
      ],
      "check": [
        "O íon K⁺ tem 18 elétrons."
      ]
    },
    "Cátions e ânions": {
      "theory": [
        "Cátions possuem carga positiva e ânions negativa. Íons monoatômicos e poliatômicos podem compor substâncias iônicas eletricamente neutras."
      ],
      "worked": [
        "Ca²⁺ e Cl⁻ combinam-se na razão 1:2 para resultar em CaCl₂ neutro."
      ],
      "warnings": [
        "O índice da fórmula decorre do balanço de cargas, não de uma regra fixa de trocar números sem simplificar."
      ],
      "check": [
        "Al³⁺ e O²⁻ formam Al₂O₃."
      ]
    },
    "Eletrosfera e níveis": {
      "theory": [
        "Estados eletrônicos organizam-se em níveis e subníveis de energia. O número quântico principal n caracteriza camadas; orbitais descrevem estados e distribuições de probabilidade."
      ],
      "worked": [
        "No Na neutro, 1s²2s²2p⁶3s¹, os elétrons ocupam três níveis principais."
      ],
      "warnings": [
        "Camadas não são trajetórias circulares rígidas no modelo quântico."
      ],
      "check": [
        "O nível n=2 admite até oito elétrons."
      ]
    },
    "Configuração eletrônica": {
      "theory": [
        "A configuração do estado fundamental segue minimização de energia, exclusão de Pauli e regra de Hund; existem exceções à sequência simplificada de preenchimento."
      ],
      "worked": [
        "Cl (Z=17): 1s²2s²2p⁶3s²3p⁵. Cl⁻ ganha um elétron e adquire configuração do argônio."
      ],
      "warnings": [
        "Em cátions de transição, retire elétrons considerando a energia dos orbitais após ionização, não apenas a ordem de preenchimento."
      ],
      "check": [
        "Ca neutro termina em 4s²."
      ]
    },
    "Elétrons de valência": {
      "theory": [
        "Elétrons de valência participam das interações químicas. Para elementos representativos, os elétrons da camada mais externa ajudam a prever ligações e reatividade."
      ],
      "worked": [
        "O enxofre neutro termina em 3s²3p⁴, com seis elétrons de valência; pode formar S²⁻ em compostos iônicos apropriados."
      ],
      "warnings": [
        "Metais de transição podem envolver subníveis d em sua química."
      ],
      "check": [
        "O carbono possui quatro elétrons de valência."
      ]
    },
    "Orbitais": {
      "theory": [
        "Orbitais atômicos são funções de onda de um elétron em modelos quânticos. O quadrado do módulo associa-se à densidade de probabilidade; cada orbital espacial admite até dois elétrons."
      ],
      "worked": [
        "O subnível p contém três orbitais espaciais e comporta no máximo seis elétrons."
      ],
      "warnings": [
        "Orbital não é órbita nem caminho clássico."
      ],
      "check": [
        "O subnível d contém cinco orbitais."
      ]
    },
    "Princípio de Pauli": {
      "theory": [
        "Dois elétrons de um átomo não podem compartilhar os quatro números quânticos. Em um orbital espacial, dois elétrons devem ter projeções de spin opostas."
      ],
      "worked": [
        "No orbital 1s do hélio, dois elétrons ocupam o mesmo estado espacial com spins opostos."
      ],
      "warnings": [
        "A regra de Hund orienta ocupação de orbitais degenerados; não é sinônimo da exclusão de Pauli."
      ],
      "check": [
        "Um orbital espacial pode conter no máximo dois elétrons."
      ]
    },
    "Transições eletrônicas": {
      "theory": [
        "Transições entre estados discretos podem envolver absorção ou emissão de radiação com energia hν=|ΔE|, respeitando as regras de seleção pertinentes."
      ],
      "worked": [
        "Uma transição que libera 3,0 eV emite fóton com λ≈1240/3,0=413 nm."
      ],
      "warnings": [
        "Emissão reduz a energia do sistema; absorção a aumenta."
      ],
      "check": [
        "Uma transição de maior energia corresponde a maior frequência."
      ]
    },
    "Massa atômica média": {
      "theory": [
        "A massa atômica de uma amostra natural é média ponderada pelas frações isotópicas; use as massas isotópicas quando fornecidas."
      ],
      "worked": [
        "Para massas aproximadas 10 e 11 u com abundâncias de 20% e 80%, a média é 10×0,2+11×0,8=10,8 u."
      ],
      "warnings": [
        "Abundâncias percentuais precisam ser divididas por 100."
      ],
      "check": [
        "A média ponderada fica entre as massas dos isótopos considerados."
      ]
    },
    "Radioatividade": {
      "theory": [
        "Radioatividade envolve transformações espontâneas de núcleos instáveis. Em uma população de nuclídeos, N=N₀(1/2)^(t/T½) descreve o decaimento esperado."
      ],
      "worked": [
        "Após três meias-vidas, uma amostra contém em média 1/8 da quantidade inicial de núcleos radioativos."
      ],
      "warnings": [
        "Radioatividade não é uma reação química comum nem depende apenas da eletrosfera."
      ],
      "check": [
        "Após duas meias-vidas, resta em média 25%."
      ]
    }
  },
  "Tabela periódica": {
    "Períodos e grupos": {
      "theory": [
        "A tabela periódica organiza elementos por Z crescente. Períodos são linhas; grupos são colunas numeradas de 1 a 18 e reúnem padrões eletrônicos relacionados."
      ],
      "worked": [
        "Na e K estão no grupo 1, mas nos períodos 3 e 4; ambos apresentam configuração externa ns¹."
      ],
      "warnings": [
        "Grupos não são linhas horizontais."
      ],
      "check": [
        "Cl pertence ao período 3 e grupo 17."
      ]
    },
    "Metais e ametais": {
      "theory": [
        "Metais geralmente apresentam boa condução elétrica, maleabilidade e ligação metálica; ametais têm comportamento diverso, muitas vezes formando ligações covalentes."
      ],
      "worked": [
        "Cobre conduz por portadores móveis; enxofre sólido molecular é tipicamente mau condutor."
      ],
      "warnings": [
        "Essas propriedades são tendências com exceções, como grafite condutor."
      ],
      "check": [
        "O ferro é metal; o oxigênio é ametal."
      ]
    },
    "Famílias químicas": {
      "theory": [
        "Famílias representam grupos com tendências químicas semelhantes, relacionadas à configuração de valência. Alcalinos, halogênios e gases nobres são exemplos."
      ],
      "worked": [
        "Na e K tendem a formar cátions +1; F e Cl frequentemente formam ânions −1."
      ],
      "warnings": [
        "O hidrogênio pertence ao grupo 1, mas não é metal alcalino."
      ],
      "check": [
        "Grupo 17 é a família dos halogênios."
      ]
    },
    "Gases nobres": {
      "theory": [
        "Elementos do grupo 18 possuem camadas de valência fechadas no estado fundamental: He 1s²; demais, ns²np⁶. Isso contribui para sua baixa reatividade usual."
      ],
      "worked": [
        "O xenônio pode formar compostos como XeF₂, demonstrando que a inércia não é absoluta."
      ],
      "warnings": [
        "Não afirme que gases nobres jamais formam ligações."
      ],
      "check": [
        "O argônio pertence ao grupo 18."
      ]
    },
    "Organização por número atômico": {
      "theory": [
        "A tabela moderna é ordenada por número de prótons, não pela massa atômica. A repetição de padrões eletrônicos produz periodicidade."
      ],
      "worked": [
        "Ar tem Z=18 e K tem Z=19, embora a massa atômica média de Ar seja maior que a de K."
      ],
      "warnings": [
        "Massa atômica não é o critério de ordenação moderno."
      ],
      "check": [
        "O elemento após carbono (Z=6) é nitrogênio (Z=7)."
      ]
    },
    "Períodos": {
      "theory": [
        "Os sete períodos correspondem a sequências de preenchimento eletrônico relacionadas aos níveis principais. Para elementos representativos, o maior n ocupado indica o período."
      ],
      "worked": [
        "Mg: [Ne]3s²; maior n=3, portanto período 3."
      ],
      "warnings": [
        "Em metais de transição, subníveis internos d ou f também são preenchidos durante um período."
      ],
      "check": [
        "Br pertence ao período 4."
      ]
    },
    "Grupos": {
      "theory": [
        "Os 18 grupos organizam tendências de valência e reatividade. Nos grupos representativos, padrões ns e np auxiliam a previsão de propriedades."
      ],
      "worked": [
        "O grupo 16 possui configuração externa típica ns²np⁴, com seis elétrons de valência."
      ],
      "warnings": [
        "Não aplique a contagem simplificada de elétrons de valência a todos os metais de transição."
      ],
      "check": [
        "O enxofre pertence ao grupo 16."
      ]
    },
    "Metais alcalinos": {
      "theory": [
        "Metais alcalinos do grupo 1, exceto hidrogênio, apresentam um elétron de valência e formam frequentemente íons M⁺. A reatividade varia ao longo do grupo."
      ],
      "worked": [
        "No NaCl, sódio contribui formalmente com Na⁺ e cloro com Cl⁻; o balanço de carga é 1:1."
      ],
      "warnings": [
        "Reatividade elevada não autoriza experimentação doméstica com metais alcalinos."
      ],
      "check": [
        "Li, Na e K são metais alcalinos."
      ]
    },
    "Metais alcalino-terrosos": {
      "theory": [
        "Elementos do grupo 2 apresentam configuração externa ns² e formam frequentemente cátions +2. Seus compostos variam em solubilidade e basicidade."
      ],
      "worked": [
        "Mg²⁺ e dois ânions Cl⁻ produzem fórmula MgCl₂; Ca²⁺ e O²⁻ produzem CaO."
      ],
      "warnings": [
        "Nem todos os hidróxidos desse grupo têm a mesma solubilidade."
      ],
      "check": [
        "Ca pertence ao grupo 2."
      ]
    },
    "Halogênios": {
      "theory": [
        "Elementos do grupo 17 têm configuração externa ns²np⁵. Fluor, cloro, bromo e iodo formam substâncias simples diatômicas nas condições usuais."
      ],
      "worked": [
        "NaBr contém Br⁻, formado formalmente pelo ganho de um elétron pelo bromo."
      ],
      "warnings": [
        "Halogênio elementar e íon haleto têm propriedades distintas."
      ],
      "check": [
        "O ânion cloreto tem carga −1."
      ]
    },
    "Metais de transição": {
      "theory": [
        "Elementos de transição possuem átomos ou cátions com subníveis d incompletos, pela definição usual. Muitos apresentam estados de oxidação variados e complexos coloridos."
      ],
      "worked": [
        "Fe pode ocorrer como Fe²⁺ e Fe³⁺, associados a diferentes compostos e processos redox."
      ],
      "warnings": [
        "Nem todos os compostos de metais de transição são coloridos."
      ],
      "check": [
        "Cu pode apresentar estados +1 e +2."
      ]
    },
    "Metais e não metais": {
      "theory": [
        "A distinção relaciona estrutura eletrônica, comportamento de ligação e propriedades macroscópicas. Metais frequentemente formam cátions; não metais podem formar ânions ou ligações covalentes."
      ],
      "worked": [
        "MgO é predominantemente iônico, enquanto CO₂ é molecular covalente."
      ],
      "warnings": [
        "Não classifique ligações apenas pela posição dos elementos sem considerar o composto."
      ],
      "check": [
        "O nitrogênio é não metal."
      ]
    },
    "Semimetais": {
      "theory": [
        "Semimetais ou metaloides apresentam propriedades intermediárias em classificações escolares, que variam conforme a fonte. Silício e germânio são exemplos típicos."
      ],
      "worked": [
        "A condutividade do silício pode ser ajustada por dopagem, propriedade importante em semicondutores."
      ],
      "warnings": [
        "A classificação não é uma fronteira absoluta nem sinônimo de semimetal na física de bandas."
      ],
      "check": [
        "Silício é amplamente utilizado em eletrônica."
      ]
    },
    "Raio atômico": {
      "theory": [
        "Raio atômico é estimado por critérios como distâncias internucleares. Em geral cresce ao descer um grupo e diminui ao avançar em um período representativo devido à carga nuclear efetiva."
      ],
      "worked": [
        "Na e Cl estão no período 3; Na costuma apresentar raio atômico maior que Cl em critérios comparáveis."
      ],
      "warnings": [
        "Compare raios definidos pelo mesmo método; íons apresentam tendências próprias."
      ],
      "check": [
        "K geralmente tem raio maior que Na."
      ]
    },
    "Energia de ionização": {
      "theory": [
        "Primeira energia de ionização é a energia necessária para remover um elétron de átomo gasoso neutro. Em geral cresce ao longo de um período e diminui ao descer um grupo."
      ],
      "worked": [
        "Na apresenta primeira ionização relativamente baixa; retirar segundo elétron de Na⁺ exige energia muito maior por atingir camada fechada."
      ],
      "warnings": [
        "Há exceções à tendência, relacionadas a subníveis e emparelhamento."
      ],
      "check": [
        "A segunda ionização de Na é muito maior que a primeira."
      ]
    },
    "Eletronegatividade": {
      "theory": [
        "Eletronegatividade mede, em escalas convencionais, a tendência de um átomo em uma ligação atrair densidade eletrônica. Em geral aumenta à direita e para cima na tabela."
      ],
      "worked": [
        "Na ligação H–Cl, Cl atrai mais densidade eletrônica, resultando em polaridade com Cl parcialmente negativo."
      ],
      "warnings": [
        "Eletronegatividade não é energia de ionização nem carga formal."
      ],
      "check": [
        "F é o elemento mais eletronegativo na escala de Pauling."
      ]
    },
    "Afinidade eletrônica": {
      "theory": [
        "Afinidade eletrônica relaciona-se à mudança energética quando uma espécie gasosa recebe elétron. É necessário explicitar a convenção de sinal usada."
      ],
      "worked": [
        "A adição de elétron a Cl gasoso libera energia; a variação de energia do processo é negativa, enquanto a afinidade pode ser tabulada como valor positivo liberado."
      ],
      "warnings": [
        "A tendência periódica possui exceções; não confunda afinidade com eletronegatividade."
      ],
      "check": [
        "Receber elétron não é energeticamente favorável para todo átomo."
      ]
    },
    "Estados de oxidação": {
      "theory": [
        "Estados de oxidação são atribuições formais de elétrons em compostos. A posição na tabela ajuda a prever valores comuns, mas ambiente químico e estrutura importam."
      ],
      "worked": [
        "Em Fe₂O₃, 2x+3(−2)=0, logo Fe=+3; em FeO, Fe=+2."
      ],
      "warnings": [
        "O NOX não é necessariamente a carga física do átomo em uma ligação covalente."
      ],
      "check": [
        "Em Na₂O, Na tem NOX +1."
      ]
    },
    "Previsão de propriedades": {
      "theory": [
        "Combine posição periódica, configuração eletrônica e tipo de composto para prever raio, reatividade e ligações; tendências são pontos de partida, não leis sem exceções."
      ],
      "worked": [
        "Um elemento representativo com configuração externa ns²np⁵ tende a formar haleto −1 em sais com metais eletropositivos."
      ],
      "warnings": [
        "Não use uma única tendência para determinar todas as propriedades."
      ],
      "check": [
        "Elementos do mesmo grupo frequentemente apresentam química semelhante."
      ]
    }
  },
  "Reações": {
    "Reagentes e produtos": {
      "theory": [
        "Reagentes são espécies consumidas e produtos são espécies formadas na transformação representada. Uma equação química identifica fórmulas, coeficientes e, quando relevantes, estados físicos."
      ],
      "worked": [
        "Em 2H₂+O₂→2H₂O, H₂ e O₂ são reagentes; H₂O é produto. A razão molar é 2:1:2."
      ],
      "warnings": [
        "Catalisador não é necessariamente consumido na reação global."
      ],
      "check": [
        "Em CaCO₃→CaO+CO₂, há dois produtos."
      ]
    },
    "Conservação da massa": {
      "theory": [
        "Em reações químicas usuais, a massa total de um sistema fechado permanece constante dentro da precisão química, pois átomos se reorganizam. Em sistemas abertos, gases podem sair ou entrar."
      ],
      "worked": [
        "Se 10 g de reagente produzem 6 g de sólido e 4 g de gás, a massa total permanece 10 g quando ambos são contabilizados."
      ],
      "warnings": [
        "Perda de massa medida em recipiente aberto não demonstra violação da conservação."
      ],
      "check": [
        "Inclua produtos gasosos no balanço de massa."
      ]
    },
    "Balanceamento": {
      "theory": [
        "Balancear uma equação significa igualar a quantidade de átomos de cada elemento e a carga total, usando coeficientes estequiométricos."
      ],
      "worked": [
        "Fe+O₂→Fe₂O₃ torna-se 4Fe+3O₂→2Fe₂O₃, com quatro Fe e seis O de cada lado."
      ],
      "warnings": [
        "Não altere índices das fórmulas."
      ],
      "check": [
        "N₂+3H₂→2NH₃ conserva dois N e seis H."
      ]
    },
    "Tipos de reação": {
      "theory": [
        "Síntese, decomposição, deslocamento, dupla troca, combustão e redox são classificações úteis, que podem se sobrepor. O mecanismo não é determinado apenas pelo formato da equação."
      ],
      "worked": [
        "CaCO₃→CaO+CO₂ é decomposição; CH₄+2O₂→CO₂+2H₂O é combustão e também redox."
      ],
      "warnings": [
        "Uma reação pode pertencer a mais de uma categoria."
      ],
      "check": [
        "2Mg+O₂→2MgO é síntese e redox."
      ]
    },
    "Evidências de reação": {
      "theory": [
        "Mudanças de cor, formação de gás, precipitado ou variação térmica podem indicar reação, mas não são provas isoladas. Identificar novas espécies exige evidências apropriadas."
      ],
      "worked": [
        "Mistura de soluções com Ag⁺ e Cl⁻ pode produzir AgCl(s), observado como precipitado; equação iônica: Ag⁺+Cl⁻→AgCl(s)."
      ],
      "warnings": [
        "Ebulição produz bolhas sem necessariamente ocorrer reação química."
      ],
      "check": [
        "Mudança de estado isolada é transformação física."
      ]
    },
    "Balanceamento de equações": {
      "theory": [
        "Um método sistemático consiste em contar átomos, ajustar coeficientes dos elementos menos repetidos e revisar conservação de massa e carga."
      ],
      "worked": [
        "C₂H₆+O₂→CO₂+H₂O: balanceando C e H, depois O, obtém-se 2C₂H₆+7O₂→4CO₂+6H₂O."
      ],
      "warnings": [
        "Fracione coeficientes intermediários se necessário, mas não índices químicos."
      ],
      "check": [
        "A equação final contém 4 C, 12 H e 14 O de cada lado."
      ]
    },
    "Síntese química": {
      "theory": [
        "Síntese descreve formação de produtos a partir de precursores. No padrão escolar de combinação, dois ou mais reagentes formam um produto principal."
      ],
      "worked": [
        "N₂+3H₂→2NH₃: 1 mol de N₂ e 3 mol de H₂ formam teoricamente 2 mol de NH₃."
      ],
      "warnings": [
        "Uma equação balanceada não informa por si só condições de viabilidade ou rendimento."
      ],
      "check": [
        "2Ca+O₂→2CaO é reação de combinação."
      ]
    },
    "Decomposição": {
      "theory": [
        "Decomposição transforma uma espécie em duas ou mais espécies. Pode depender de energia, catalisadores ou condições químicas adequadas."
      ],
      "worked": [
        "CaCO₃→CaO+CO₂: 1 mol de carbonato produz teoricamente 1 mol de cada produto."
      ],
      "warnings": [
        "Decomposição não é necessariamente espontânea em temperatura ambiente."
      ],
      "check": [
        "2H₂O₂→2H₂O+O₂ é decomposição."
      ]
    },
    "Combustão": {
      "theory": [
        "Combustão é reação de oxidação que geralmente libera energia. Combustão completa de hidrocarbonetos com oxigênio produz CO₂ e H₂O; deficiência de oxigênio pode gerar CO e partículas."
      ],
      "worked": [
        "C₃H₈+5O₂→3CO₂+4H₂O. Para 2 mol de propano, a proporção teórica de O₂ é 10 mol."
      ],
      "warnings": [
        "CO é tóxico; não use a aparência de chama como garantia de combustão segura."
      ],
      "check": [
        "A combustão completa de um hidrocarboneto conserva todos os átomos."
      ]
    },
    "Oxidação e redução": {
      "theory": [
        "Oxidação aumenta o NOX; redução diminui o NOX. A transferência formal de elétrons permite balancear reações redox."
      ],
      "worked": [
        "2Mg+O₂→2MgO: Mg passa de 0 a +2; O passa de 0 a −2. Dois Mg cedem formalmente quatro elétrons."
      ],
      "warnings": [
        "Oxidação e redução ocorrem de forma acoplada."
      ],
      "check": [
        "Cu²⁺+2e⁻→Cu é redução."
      ]
    },
    "Agentes oxidante e redutor": {
      "theory": [
        "O agente oxidante recebe elétrons e é reduzido; o redutor cede elétrons e é oxidado. Identifique os agentes comparando NOX inicial e final."
      ],
      "worked": [
        "Fe+Cu²⁺→Fe²⁺+Cu: Fe é redutor; Cu²⁺ é oxidante."
      ],
      "warnings": [
        "Não nomeie o agente pelo processo que ele sofre: o oxidante promove a oxidação da outra espécie."
      ],
      "check": [
        "Em Zn+2Ag⁺→Zn²⁺+2Ag, Zn é redutor."
      ]
    },
    "Ácidos e bases": {
      "theory": [
        "Pelo conceito de Brønsted–Lowry, ácido doa próton e base aceita próton. Os pares conjugados diferem por um H⁺."
      ],
      "worked": [
        "NH₃+H₂O⇌NH₄⁺+OH⁻: NH₃ aceita próton e atua como base; água atua como ácido nesse sentido."
      ],
      "warnings": [
        "Água pode agir como ácido ou base conforme o parceiro."
      ],
      "check": [
        "NH₄⁺ é o ácido conjugado de NH₃."
      ]
    },
    "Neutralização": {
      "theory": [
        "Neutralização é uma reação ácido-base; para ácido forte e hidróxido forte, H₃O⁺+OH⁻→2H₂O. A quantidade necessária segue os coeficientes da reação."
      ],
      "worked": [
        "H₂SO₄+2NaOH→Na₂SO₄+2H₂O: para neutralização estequiométrica completa de 0,1 mol de ácido, são necessários 0,2 mol de NaOH."
      ],
      "warnings": [
        "A equivalência ácido-base não garante pH exatamente 7 em todos os sistemas."
      ],
      "check": [
        "HCl e NaOH reagem na razão molar 1:1."
      ]
    },
    "Precipitação": {
      "theory": [
        "Precipitação ocorre quando a formação de uma fase sólida é favorecida, por exemplo quando o produto de atividades iônicas supera Kps. A equação iônica líquida destaca as espécies participantes."
      ],
      "worked": [
        "Ba²⁺+SO₄²⁻→BaSO₄(s); íons espectadores podem ser omitidos da equação iônica líquida."
      ],
      "warnings": [
        "Nem toda mistura de sais produz precipitado."
      ],
      "check": [
        "Ag⁺ e Cl⁻ podem formar AgCl pouco solúvel."
      ]
    },
    "Mol e quantidade de matéria": {
      "theory": [
        "O mol é a unidade SI de quantidade de matéria e corresponde exatamente a 6,02214076×10²³ entidades especificadas. Os coeficientes químicos relacionam quantidades em mol."
      ],
      "worked": [
        "Em 2H₂+O₂→2H₂O, 0,4 mol de H₂ reage com 0,2 mol de O₂ para formar 0,4 mol de água teoricamente."
      ],
      "warnings": [
        "Não confunda mol de moléculas com mol de átomos constituintes."
      ],
      "check": [
        "1 mol de CO₂ contém 2 mol de átomos de oxigênio."
      ]
    },
    "Massa molar": {
      "theory": [
        "Massa molar permite converter massa em quantidade de matéria: n=m/M. Após a conversão, a proporção da equação balanceada determina massa teórica de produto."
      ],
      "worked": [
        "Na reação CaCO₃→CaO+CO₂, 50 g de CaCO₃ (M≈100) correspondem a 0,5 mol, produzindo teoricamente 22 g de CO₂ (M≈44)."
      ],
      "warnings": [
        "Coeficientes indicam proporções molares, não proporções diretas de massa."
      ],
      "check": [
        "18 g de água correspondem aproximadamente a 1 mol."
      ]
    },
    "Reagente limitante": {
      "theory": [
        "O menor quociente nᵢ/νᵢ entre reagentes determina a extensão máxima de uma reação completa ideal. Reagentes em excesso podem permanecer após a transformação."
      ],
      "worked": [
        "N₂+3H₂→2NH₃: com 2 mol de N₂ e 3 mol de H₂, os quocientes são 2 e 1. H₂ limita, formando até 2 mol de NH₃ e restando 1 mol de N₂."
      ],
      "warnings": [
        "Não escolha o limitante pela menor quantidade em mol sem normalizar os coeficientes."
      ],
      "check": [
        "Para 1 mol de N₂ e 6 mol de H₂, N₂ é limitante."
      ]
    },
    "Velocidade das reações": {
      "theory": [
        "A velocidade depende do mecanismo, das concentrações, temperatura e outras condições. A velocidade média normalizada considera o coeficiente estequiométrico da espécie observada."
      ],
      "worked": [
        "Em A→2B, se [B] aumenta 0,6 mol/L em 30 s, a velocidade média de reação é 0,6/(2×30)=0,01 mol/(L·s)."
      ],
      "warnings": [
        "Velocidade elevada não implica maior rendimento de equilíbrio."
      ],
      "check": [
        "Catalisadores podem acelerar a aproximação ao equilíbrio."
      ]
    }
  },
  "Ligações": {
    "Elétrons de valência": {
      "theory": [
        "Elétrons de valência são os que participam mais diretamente da formação de ligações. Para elementos representativos, a configuração externa auxilia a construção de estruturas de Lewis."
      ],
      "worked": [
        "O oxigênio tem seis elétrons de valência; em H₂O forma duas ligações e apresenta dois pares não ligantes na estrutura de Lewis."
      ],
      "warnings": [
        "Não trate todos os elétrons internos como igualmente disponíveis para ligações."
      ],
      "check": [
        "N tem cinco elétrons de valência."
      ]
    },
    "Ligação iônica": {
      "theory": [
        "Ligação iônica descreve a atração eletrostática em estruturas formadas por cátions e ânions. A estabilidade do sólido resulta da interação coletiva entre íons e outros fatores energéticos."
      ],
      "worked": [
        "Mg²⁺ e O²⁻ formam MgO na proporção 1:1; no sólido, os íons integram uma rede cristalina."
      ],
      "warnings": [
        "Um cristal iônico não é normalmente conjunto de moléculas isoladas MgO."
      ],
      "check": [
        "NaCl sólido possui rede iônica."
      ]
    },
    "Ligação covalente": {
      "theory": [
        "Ligações covalentes envolvem distribuição compartilhada de densidade eletrônica entre átomos. Podem apresentar polaridade, diferentes ordens de ligação e deslocalização."
      ],
      "worked": [
        "Em H₂, dois átomos compartilham densidade eletrônica em uma ligação; em HCl, a distribuição é assimétrica."
      ],
      "warnings": [
        "Compartilhamento não implica divisão exatamente igual da densidade eletrônica."
      ],
      "check": [
        "Uma ligação O–H é polar."
      ]
    },
    "Ligação metálica": {
      "theory": [
        "Nos metais, elétrons deslocalizados e estrutura de bandas contribuem para coesão, condução elétrica e propriedades mecânicas. A organização cristalina também é relevante."
      ],
      "worked": [
        "Uma diferença de potencial em cobre estabelece campo elétrico que produz movimento médio dos portadores de carga."
      ],
      "warnings": [
        "Não explique toda propriedade metálica apenas por um modelo literal de mar de elétrons."
      ],
      "check": [
        "Maleabilidade típica relaciona-se à possibilidade de rearranjo estrutural sem perda imediata da coesão."
      ]
    },
    "Por que átomos se ligam": {
      "theory": [
        "Uma ligação estável corresponde a configuração energeticamente favorável em relação aos fragmentos separados sob condições definidas. A atração e a repulsão determinam a distância de equilíbrio."
      ],
      "worked": [
        "Ao aproximar dois H, existe uma distância em que a energia da molécula é menor que a dos átomos separados; compressão adicional eleva repulsões."
      ],
      "warnings": [
        "Átomos não se ligam por intenção de completar camadas; estabilidade depende da energia do sistema."
      ],
      "check": [
        "Romper ligação exige fornecimento de energia para a dissociação considerada."
      ]
    },
    "Regra do octeto": {
      "theory": [
        "O octeto é regra heurística para muitas estruturas de elementos representativos. Há exceções: dueto do H, espécies deficientes em elétrons, radicais e estruturas hipervalentes."
      ],
      "worked": [
        "CH₄ tem quatro ligações simples em torno do C, totalizando oito elétrons compartilhados na contagem de Lewis; H tem dois."
      ],
      "warnings": [
        "Não force octeto em BF₃ ou NO sem considerar suas estruturas."
      ],
      "check": [
        "O hidrogênio segue usualmente o dueto."
      ]
    },
    "Estruturas de Lewis": {
      "theory": [
        "Estruturas de Lewis representam elétrons de valência, pares de ligação, pares não ligantes e cargas formais. Carga formal=V−N−B/2, com V de valência, N não ligantes e B elétrons ligantes."
      ],
      "worked": [
        "CO₂ possui 16 elétrons de valência; O=C=O completa octetos, com dois pares não ligantes em cada oxigênio."
      ],
      "warnings": [
        "Estrutura de Lewis não mostra diretamente geometria tridimensional nem toda deslocalização."
      ],
      "check": [
        "No NH₃, o nitrogênio possui um par não ligante."
      ]
    },
    "Ligações simples, duplas e triplas": {
      "theory": [
        "Ordens de ligação simples, dupla e tripla correspondem, em estruturas localizadas usuais, a uma, duas e três contribuições de pares ligantes. Duplas e triplas incluem ligações π além de σ."
      ],
      "worked": [
        "Etano tem C–C simples, eteno C=C e etino C≡C; para esses exemplos o comprimento C–C geralmente diminui com a ordem."
      ],
      "warnings": [
        "Não confunda ordem de ligação com número de vizinhos do átomo."
      ],
      "check": [
        "Uma ligação tripla localizada contém uma σ e duas π."
      ]
    },
    "Polaridade de ligação": {
      "theory": [
        "Uma ligação polar possui distribuição assimétrica de densidade eletrônica, frequentemente relacionada à diferença de eletronegatividade. O momento de dipolo expressa separação efetiva de cargas."
      ],
      "worked": [
        "Em H–F, F atrai maior densidade eletrônica e apresenta carga parcial negativa; H apresenta carga parcial positiva."
      ],
      "warnings": [
        "Cargas parciais não são necessariamente íons completos."
      ],
      "check": [
        "A ligação Cl–Cl é apolar por simetria."
      ]
    },
    "Geometria molecular": {
      "theory": [
        "O modelo VSEPR prevê geometria pela organização dos domínios eletrônicos em torno do átomo central. Pares não ligantes influenciam os ângulos e a geometria molecular."
      ],
      "worked": [
        "CH₄ possui quatro domínios ligantes e forma tetraedro, com ângulos próximos de 109,5°. NH₃ tem geometria piramidal trigonal."
      ],
      "warnings": [
        "Uma ligação múltipla conta como um domínio no modelo básico."
      ],
      "check": [
        "CO₂ é linear, com ângulo O–C–O de 180°."
      ]
    },
    "Polaridade molecular": {
      "theory": [
        "A polaridade da molécula depende da soma vetorial dos momentos de dipolo e da distribuição eletrônica. Ligações polares podem produzir molécula apolar se seus efeitos se cancelarem."
      ],
      "worked": [
        "CO₂ possui ligações C=O polares, mas geometria linear simétrica leva ao cancelamento. H₂O possui geometria angular e momento resultante não nulo."
      ],
      "warnings": [
        "Não determine polaridade molecular apenas pela presença de ligação polar."
      ],
      "check": [
        "CH₄ ideal tetraédrico é apolar por simetria."
      ]
    },
    "Forças de London": {
      "theory": [
        "Forças de dispersão de London surgem de correlações entre flutuações eletrônicas. Estão presentes em todas as espécies e tendem a crescer com polarizabilidade e contato efetivo."
      ],
      "worked": [
        "I₂ apresenta nuvem eletrônica mais polarizável que F₂ e interações de dispersão geralmente mais intensas."
      ],
      "warnings": [
        "Não restrinja London a moléculas apolares: também contribui em moléculas polares."
      ],
      "check": [
        "Moléculas com maior polarizabilidade tendem a interações de dispersão mais fortes."
      ]
    },
    "Dipolo-dipolo": {
      "theory": [
        "Interações dipolo-dipolo ocorrem entre distribuições permanentes de carga assimétricas; a energia depende de distância e orientação. Coexistem com dispersão."
      ],
      "worked": [
        "Moléculas de propanona possuem grupo carbonila polar e podem interagir por alinhamento favorável de dipolos."
      ],
      "warnings": [
        "Moléculas polares também apresentam forças de London."
      ],
      "check": [
        "CO₂ ideal não apresenta dipolo molecular permanente."
      ]
    },
    "Ligação de hidrogênio": {
      "theory": [
        "Ligação de hidrogênio é interação atrativa envolvendo H ligado a grupo doador e um sítio aceptor adequado. Exemplos comuns incluem O–H···O e N–H···O."
      ],
      "worked": [
        "Água forma rede dinâmica dessas interações, contribuindo para seu ponto de ebulição elevado em comparação a hidretos semelhantes."
      ],
      "warnings": [
        "Não confunda ligação de hidrogênio intermolecular com ligação covalente O–H intramolecular."
      ],
      "check": [
        "Etanol possui grupo OH capaz de doar ligação de hidrogênio."
      ]
    },
    "Solubilidade e polaridade": {
      "theory": [
        "A dissolução depende do balanço de energia livre, incluindo interações soluto-solvente e entropia. A regra semelhante dissolve semelhante é uma aproximação útil."
      ],
      "worked": [
        "NaCl pode dissolver-se em água graças à solvatação dos íons e ao balanço entre energia de rede, hidratação e entropia; óleo apolar apresenta baixa miscibilidade com água."
      ],
      "warnings": [
        "Nem todo composto polar é muito solúvel, nem todo sal se dissolve facilmente."
      ],
      "check": [
        "A solubilidade deve ser analisada nas condições de temperatura e composição dadas."
      ]
    },
    "Ponto de ebulição": {
      "theory": [
        "Ebulição ocorre quando a pressão de vapor do líquido iguala a pressão externa. A intensidade das interações intermoleculares, forma molecular e pressão afetam a temperatura de ebulição."
      ],
      "worked": [
        "Etanol apresenta ponto de ebulição superior ao do dimetil éter a mesma pressão, embora ambos tenham fórmula C₂H₆O, em parte pela capacidade de formar ligações de hidrogênio entre moléculas de etanol."
      ],
      "warnings": [
        "Não confunda romper interações intermoleculares com romper ligações covalentes durante ebulição."
      ],
      "check": [
        "Reduzir a pressão externa tende a reduzir a temperatura de ebulição."
      ]
    },
    "Materiais e propriedades": {
      "theory": [
        "Propriedades macroscópicas dependem de ligações, estrutura, defeitos e microestrutura. Sólidos iônicos, moleculares, metálicos e redes covalentes apresentam comportamentos característicos."
      ],
      "worked": [
        "Diamante possui rede covalente tridimensional rígida; grafite apresenta camadas com elétrons deslocalizados e propriedades direcionais distintas."
      ],
      "warnings": [
        "Composição química idêntica não garante mesmas propriedades: a estrutura importa."
      ],
      "check": [
        "Grafite e diamante são formas alotrópicas do carbono."
      ]
    }
  }
};
const biologyEditorial:Record<string,Record<string,DeepChapter>> = {
  "Introdução à Biologia": {
    "Características da vida": {
      "theory": [
        "Organismos celulares apresentam organização, metabolismo e regulação interna; populações biológicas possuem capacidade de evolução. Reprodução individual não é requisito para que um indivíduo seja vivo."
      ],
      "worked": [
        "Uma mula estéril mantém metabolismo, organização celular e respostas fisiológicas, apesar de não produzir descendentes."
      ],
      "warnings": [
        "Não use apenas reprodução como critério de vida; vírus são um caso limítrofe discutido na biologia."
      ],
      "check": [
        "Uma bactéria unicelular realiza metabolismo próprio."
      ]
    },
    "Níveis de organização": {
      "theory": [
        "A organização biológica integra moléculas, organelas, células, tecidos, órgãos, sistemas e organismos; em ecologia, populações, comunidades e ecossistemas. Propriedades emergentes resultam das interações entre componentes."
      ],
      "worked": [
        "O coração contém tecidos musculares, conjuntivos, nervosos e epiteliais, cuja interação permite bombear sangue."
      ],
      "warnings": [
        "Nem todos os organismos possuem tecidos ou órgãos."
      ],
      "check": [
        "Uma população reúne indivíduos da mesma espécie em determinada área e período."
      ]
    },
    "Método científico": {
      "theory": [
        "A investigação científica envolve observação, perguntas, hipóteses testáveis, coleta de evidências e revisão de explicações. Estudos podem ser experimentais, observacionais ou comparativos."
      ],
      "worked": [
        "Para investigar a influência da luz no crescimento vegetal, compare grupos semelhantes sob intensidades distintas, mantendo água e nutrientes controlados e usando replicatas."
      ],
      "warnings": [
        "Um resultado favorável não prova definitivamente uma hipótese."
      ],
      "check": [
        "Replicação permite avaliar a variabilidade e a robustez dos resultados."
      ]
    },
    "Variáveis experimentais": {
      "theory": [
        "Variável independente é o fator manipulado ou explicativo; dependente é a resposta medida. Variáveis de controle ajudam a evitar confundimento; randomização e replicação fortalecem a inferência."
      ],
      "worked": [
        "Ao testar três concentrações de fertilizante e medir massa seca das plantas, concentração é a variável independente e massa seca a dependente."
      ],
      "warnings": [
        "Não confunda grupo controle com variável controlada."
      ],
      "check": [
        "Se luminosidade varia junto com fertilizante, ela pode confundir a interpretação."
      ]
    },
    "Teoria celular": {
      "theory": [
        "A teoria celular estabelece que organismos celulares são constituídos por células, unidades básicas da organização biológica, e que novas células derivam de células preexistentes."
      ],
      "worked": [
        "Uma cultura bacteriana aumenta em número pela divisão de células anteriores; um tecido animal cresce por divisão e diferenciação celular."
      ],
      "warnings": [
        "A teoria não implica que todas as células tenham núcleo delimitado."
      ],
      "check": [
        "Bactérias possuem organização celular mesmo sem núcleo membranoso."
      ]
    },
    "Procariontes e eucariontes": {
      "theory": [
        "Bactérias e arqueias não possuem núcleo delimitado por envelope nuclear; eucariontes apresentam núcleo e compartimentos membranosos característicos. Todos os tipos celulares possuem membrana, material genético e ribossomos."
      ],
      "worked": [
        "Uma bactéria possui DNA na região do nucleoide; uma célula animal típica possui cromossomos nucleares e mitocôndrias."
      ],
      "warnings": [
        "Procariontes não são organismos sem DNA nem necessariamente estruturalmente simples em todos os aspectos."
      ],
      "check": [
        "Arqueias pertencem a um domínio distinto de Bacteria."
      ]
    },
    "Homeostase": {
      "theory": [
        "Homeostase mantém variáveis internas em faixas compatíveis com a função, por mecanismos regulatórios. Feedback negativo reduz desvios em relação à faixa regulada."
      ],
      "worked": [
        "Em resposta ao aumento de temperatura corporal, sudorese e vasodilatação cutânea podem favorecer perda de calor."
      ],
      "warnings": [
        "Homeostase não significa ausência de variações."
      ],
      "check": [
        "Sensores, centros integradores e efetores participam de circuitos regulatórios."
      ]
    },
    "Metabolismo": {
      "theory": [
        "Metabolismo reúne reações químicas celulares. Catabolismo degrada moléculas e pode conservar energia; anabolismo sintetiza estruturas e geralmente exige energia e poder redutor."
      ],
      "worked": [
        "A respiração celular oxida substratos e permite síntese de ATP; a síntese proteica utiliza energia para montar polipeptídeos."
      ],
      "warnings": [
        "Catabolismo não significa que toda etapa libere energia diretamente como ATP."
      ],
      "check": [
        "Anabolismo e catabolismo são interdependentes."
      ]
    },
    "Evolução biológica": {
      "theory": [
        "Evolução corresponde à mudança de características hereditárias das populações ao longo das gerações. Seleção, deriva, mutação e fluxo gênico podem modificar frequências alélicas."
      ],
      "worked": [
        "Se uma variante hereditária aumenta o sucesso reprodutivo em certo ambiente, sua frequência pode crescer ao longo das gerações."
      ],
      "warnings": [
        "Indivíduos não evoluem geneticamente por esforço ou necessidade durante a vida."
      ],
      "check": [
        "Seleção atua sobre diferenças fenotípicas com componente hereditário."
      ]
    },
    "Biodiversidade": {
      "theory": [
        "Biodiversidade inclui diversidade genética, de espécies e de ecossistemas. Riqueza corresponde ao número de espécies; equitabilidade descreve a distribuição relativa de abundâncias."
      ],
      "worked": [
        "Duas comunidades com quatro espécies podem diferir em diversidade se uma concentra quase todos os indivíduos em uma única espécie."
      ],
      "warnings": [
        "Não reduza biodiversidade apenas ao número de espécies."
      ],
      "check": [
        "Diversidade genética contribui para o potencial adaptativo de populações."
      ]
    }
  },
  "Bioquímica Celular": {
    "Água nas células": {
      "theory": [
        "A polaridade da água e suas ligações de hidrogênio favorecem solvatação de íons, estabilidade térmica e participação em reações. A organização hidrofóbica contribui para membranas."
      ],
      "worked": [
        "Íons Na⁺ e Cl⁻ interagem com moléculas de água por forças íon-dipolo, formando camadas de hidratação."
      ],
      "warnings": [
        "Água não dissolve igualmente todas as substâncias."
      ],
      "check": [
        "O alto calor específico da água ajuda a amortecer variações de temperatura."
      ]
    },
    "Sais minerais": {
      "theory": [
        "Íons minerais atuam no equilíbrio osmótico, sinalização, estrutura e catálise. Na⁺ e K⁺ contribuem para potenciais de membrana; Ca²⁺ participa da sinalização e de tecidos mineralizados."
      ],
      "worked": [
        "O gradiente de Na⁺ pode fornecer energia para transporte secundário de glicose em células epiteliais."
      ],
      "warnings": [
        "Minerais não fornecem energia metabólica como carboidratos e lipídios."
      ],
      "check": [
        "Ferro integra grupos heme da hemoglobina."
      ]
    },
    "Carboidratos": {
      "theory": [
        "Carboidratos incluem monossacarídeos, oligossacarídeos e polissacarídeos. Ligações glicosídicas unem unidades; funções incluem energia, reserva e estrutura."
      ],
      "worked": [
        "Amido e celulose são polímeros de glicose, mas diferem nas ligações glicosídicas e na organização; humanos digerem amido, não celulose por enzimas próprias."
      ],
      "warnings": [
        "Nem todo carboidrato é açúcar simples ou tem sabor doce."
      ],
      "check": [
        "Glicogênio é importante reserva de glicose em animais."
      ]
    },
    "Lipídios": {
      "theory": [
        "Lipídios abrangem moléculas hidrofóbicas ou anfipáticas, como triacilgliceróis, fosfolipídios e esteróis. Participam de reservas energéticas, membranas e sinalização."
      ],
      "worked": [
        "Fosfolipídios formam bicamadas em água; triacilgliceróis acumulam-se em gotículas de reserva energética."
      ],
      "warnings": [
        "Lipídios não constituem todos uma classe de polímeros de unidades repetidas."
      ],
      "check": [
        "Colesterol influencia propriedades de membranas animais."
      ]
    },
    "Proteínas": {
      "theory": [
        "Proteínas são cadeias de aminoácidos ligadas por ligações peptídicas, cuja conformação relaciona-se à função. Estruturas primária, secundária, terciária e, quando presente, quaternária descrevem níveis de organização."
      ],
      "worked": [
        "Hemoglobina adulta típica contém quatro subunidades e grupos heme que participam do transporte de oxigênio."
      ],
      "warnings": [
        "Nem toda proteína é enzima; há funções estruturais, de transporte e sinalização."
      ],
      "check": [
        "A sequência de aminoácidos constitui a estrutura primária."
      ]
    },
    "Enzimas": {
      "theory": [
        "Enzimas catalisam reações ao favorecer caminhos com menor barreira de ativação. Atividade depende de substrato, temperatura, pH e inibidores, entre outros fatores."
      ],
      "worked": [
        "Para cinética simples de Michaelis–Menten, v=Vmax[S]/(Km+[S]); quando [S]=Km, v=Vmax/2."
      ],
      "warnings": [
        "Enzimas não alteram a constante termodinâmica de equilíbrio da reação."
      ],
      "check": [
        "A saturação de sítios ativos explica o limite de velocidade em altas concentrações de substrato."
      ]
    },
    "Ácidos nucleicos": {
      "theory": [
        "DNA e RNA são polímeros de nucleotídeos unidos por ligações fosfodiéster. DNA contém desoxirribose e geralmente timina; RNA contém ribose e geralmente uracila."
      ],
      "worked": [
        "Em DNA dupla fita com 30% de adenina, há aproximadamente 30% de timina e 20% de cada guanina e citosina."
      ],
      "warnings": [
        "As relações de Chargaff não se aplicam automaticamente a toda molécula de RNA de fita simples."
      ],
      "check": [
        "Nucleotídeo contém base nitrogenada, açúcar e fosfato."
      ]
    },
    "ATP": {
      "theory": [
        "ATP participa do acoplamento energético celular. Sua hidrólise pode favorecer processos endergônicos quando as reações são mecanisticamente acopladas."
      ],
      "worked": [
        "Bombas iônicas utilizam hidrólise de ATP para transportar íons contra gradientes eletroquímicos; o ATP é regenerado por vias metabólicas."
      ],
      "warnings": [
        "A energia útil decorre do balanço da reação de hidrólise, não simplesmente de romper uma ligação."
      ],
      "check": [
        "ATP é intermediário energético, não principal reserva de longo prazo."
      ]
    },
    "pH celular": {
      "theory": [
        "O pH mede atividade de íons hidrogênio em escala logarítmica. Compartimentos celulares mantêm faixas de pH próprias por tampões, transportadores e metabolismo."
      ],
      "worked": [
        "Lisossomos apresentam interior ácido, favorecendo atividade de hidrolases; uma mudança de pH 7 para 6 representa aumento de dez vezes na atividade de H⁺."
      ],
      "warnings": [
        "Não suponha que todos os compartimentos celulares possuam pH 7."
      ],
      "check": [
        "Alterações de pH podem modificar protonação e atividade de proteínas."
      ]
    },
    "Desnaturação": {
      "theory": [
        "Desnaturação altera a conformação de macromoléculas, frequentemente prejudicando função. Pode decorrer de temperatura, pH ou agentes químicos e ser reversível ou irreversível."
      ],
      "worked": [
        "Ao cozinhar clara de ovo, proteínas sofrem mudanças conformacionais e agregação, tornando o material opaco."
      ],
      "warnings": [
        "Desnaturação proteica não implica necessariamente hidrólise das ligações peptídicas."
      ],
      "check": [
        "Uma enzima desnaturada pode perder a organização do sítio ativo."
      ]
    }
  },
  "Citologia Avançada": {
    "Membrana plasmática": {
      "theory": [
        "O modelo do mosaico fluido descreve bicamada lipídica com proteínas associadas, distribuídas de forma dinâmica e assimétrica. A permeabilidade seletiva regula trocas e sinalização."
      ],
      "worked": [
        "O₂ atravessa a bicamada por difusão; íons como Na⁺ normalmente necessitam de proteínas de transporte."
      ],
      "warnings": [
        "A membrana não é parede rígida nem barreira impermeável."
      ],
      "check": [
        "Fosfolipídios possuem regiões hidrofílicas e hidrofóbicas."
      ]
    },
    "Difusão simples": {
      "theory": [
        "Difusão simples é transporte passivo associado ao movimento térmico e ao gradiente de potencial químico, sem transportador específico. Em condições usuais, ocorre fluxo líquido da maior para a menor concentração."
      ],
      "worked": [
        "O₂ atravessa a membrana celular quando há gradiente favorável; ao atingir equilíbrio, movimentos microscópicos continuam sem fluxo líquido."
      ],
      "warnings": [
        "Equilíbrio não implica imobilidade molecular."
      ],
      "check": [
        "A difusão simples não exige hidrólise direta de ATP."
      ]
    },
    "Osmose": {
      "theory": [
        "Osmose é movimento líquido de água através de membrana seletivamente permeável, governado pela diferença de potencial químico da água. Tonicidade depende especialmente dos solutos não permeantes."
      ],
      "worked": [
        "Uma hemácia em meio fortemente hipotônico pode ganhar água e romper-se; célula vegetal pode tornar-se túrgida devido à parede celular."
      ],
      "warnings": [
        "Osmolaridade e tonicidade não são necessariamente equivalentes."
      ],
      "check": [
        "Em meio hipertônico, uma célula animal tende a perder água."
      ]
    },
    "Transporte ativo": {
      "theory": [
        "Transporte ativo desloca substâncias contra gradientes eletroquímicos mediante acoplamento a fonte de energia. O primário pode usar ATP diretamente; o secundário utiliza outro gradiente."
      ],
      "worked": [
        "A Na⁺/K⁺-ATPase transporta tipicamente três Na⁺ para fora e dois K⁺ para dentro por ATP hidrolisado."
      ],
      "warnings": [
        "Nem todo transporte ativo hidrolisa ATP diretamente na proteína transportadora."
      ],
      "check": [
        "Simporte de Na⁺ e glicose pode usar energia do gradiente de Na⁺."
      ]
    },
    "Mitocôndrias": {
      "theory": [
        "Mitocôndrias participam da respiração aeróbia, metabolismo e regulação da morte celular. A cadeia respiratória na membrana interna gera gradiente de prótons usado pela ATP sintase."
      ],
      "worked": [
        "Elétrons de NADH chegam à cadeia transportadora; oxigênio atua como aceptor final, formando água. O gradiente impulsiona síntese de ATP."
      ],
      "warnings": [
        "Glicólise ocorre no citosol, não na matriz mitocondrial."
      ],
      "check": [
        "Cristas ampliam a área da membrana interna."
      ]
    },
    "Ribossomos": {
      "theory": [
        "Ribossomos são complexos de RNA ribossômico e proteínas que traduzem RNA mensageiro. Ribossomos livres e associados ao retículo participam da produção de proteínas com destinos distintos."
      ],
      "worked": [
        "Uma proteína secretada geralmente começa a ser traduzida no citosol e é direcionada ao retículo rugoso por uma sequência sinal."
      ],
      "warnings": [
        "Ribossomos não são organelas delimitadas por membrana."
      ],
      "check": [
        "A ligação peptídica é catalisada pelo centro ribossômico rico em rRNA."
      ]
    },
    "Retículo endoplasmático": {
      "theory": [
        "Retículo rugoso participa da síntese e processamento inicial de proteínas secretadas e de membrana. Retículo liso participa de síntese lipídica, regulação de cálcio e outras funções dependentes do tipo celular."
      ],
      "worked": [
        "Células produtoras de hormônios esteroides frequentemente apresentam retículo liso desenvolvido; células secretoras de proteínas possuem retículo rugoso abundante."
      ],
      "warnings": [
        "Proteínas são sintetizadas pelos ribossomos, não pela membrana do retículo isoladamente."
      ],
      "check": [
        "O retículo sarcoplasmático participa do controle de Ca²⁺ muscular."
      ]
    },
    "Complexo golgiense": {
      "theory": [
        "Golgi recebe materiais do retículo, modifica glicanos e classifica proteínas e lipídios para diferentes destinos. Possui polaridade funcional entre faces cis e trans."
      ],
      "worked": [
        "Uma glicoproteína secretada pode passar pelo retículo, Golgi e vesículas que se fundem à membrana plasmática por exocitose."
      ],
      "warnings": [
        "Golgi não traduz RNA mensageiro nem produz todas as proteínas."
      ],
      "check": [
        "A face cis recebe grande parte do tráfego vindo do retículo."
      ]
    },
    "Lisossomos": {
      "theory": [
        "Lisossomos são compartimentos ácidos contendo hidrolases que degradam macromoléculas provenientes de endocitose e autofagia. Produtos podem retornar ao metabolismo celular."
      ],
      "worked": [
        "Uma organela danificada pode ser envolvida por autofagossomo que posteriormente se funde a compartimentos lisossômicos para degradação."
      ],
      "warnings": [
        "Autofagia não é necessariamente morte celular; também promove manutenção e reciclagem."
      ],
      "check": [
        "Bombas de prótons contribuem para acidificação lisossômica."
      ]
    },
    "Cloroplastos": {
      "theory": [
        "Cloroplastos realizam fotossíntese em plantas e algas fotossintéticas. Reações luminosas nos tilacoides produzem ATP e NADPH; o ciclo de Calvin no estroma fixa carbono."
      ],
      "worked": [
        "A fotólise da água no fotossistema II fornece elétrons e libera O₂; ATP e NADPH contribuem para a redução de carbono no estroma."
      ],
      "warnings": [
        "O oxigênio liberado na fotossíntese oxigênica provém da água, não do CO₂."
      ],
      "check": [
        "Cloroplastos possuem DNA próprio, mas dependem de numerosos genes nucleares."
      ]
    }
  },
  "Divisão Celular": {
    "Ciclo celular": {
      "theory": [
        "O ciclo celular eucariótico inclui G1, S, G2 e fase M em células proliferativas. Pontos de controle e complexos ciclina-CDK coordenam progressão e integridade do DNA."
      ],
      "worked": [
        "Uma célula diploide com 2n=4 tem quatro cromossomos em G1; após S, continua com quatro cromossomos duplicados e oito cromátides."
      ],
      "warnings": [
        "Duplicação de DNA não equivale à duplicação imediata do número de cromossomos."
      ],
      "check": [
        "G0 pode representar um estado de não proliferação."
      ]
    },
    "Interfase": {
      "theory": [
        "Interfase compreende G1, S e G2; há intensa atividade metabólica, crescimento e preparação para divisão. Replicação nuclear ocorre na fase S."
      ],
      "worked": [
        "Uma célula com conteúdo de DNA 2C em G1 atinge 4C ao concluir S, sem alteração da ploidia."
      ],
      "warnings": [
        "Interfase não é fase de repouso metabólico."
      ],
      "check": [
        "Pontos de controle podem impedir progressão diante de dano ao DNA."
      ]
    },
    "Prófase mitótica": {
      "theory": [
        "Na prófase mitótica, cromossomos duplicados condensam-se e o fuso começa a organizar-se. Na prometáfase, em mitose aberta, o envelope nuclear se desorganiza e microtúbulos interagem com cinetócoros."
      ],
      "worked": [
        "Cada cromossomo condensado possui duas cromátides-irmãs mantidas por coesinas antes de sua separação."
      ],
      "warnings": [
        "A replicação do DNA ocorreu antes da prófase."
      ],
      "check": [
        "A condensação facilita movimentação organizada dos cromossomos."
      ]
    },
    "Metáfase mitótica": {
      "theory": [
        "Cromossomos duplicados alinham-se aproximadamente no plano equatorial, com cinetócoros irmãos ligados a polos opostos. O ponto de controle do fuso verifica condições de ligação adequadas."
      ],
      "worked": [
        "Em célula 2n=6 na metáfase, observam-se seis cromossomos duplicados, totalizando doze cromátides."
      ],
      "warnings": [
        "Cromossomos homólogos não formam bivalentes na metáfase mitótica usual."
      ],
      "check": [
        "Cromátides-irmãs ainda não se separaram."
      ]
    },
    "Anáfase mitótica": {
      "theory": [
        "Na anáfase, a coesão entre cromátides-irmãs é removida e elas se separam, tornando-se cromossomos-filhos. Movimento depende do fuso mitótico."
      ],
      "worked": [
        "Em célula com seis cromossomos duplicados na metáfase, cada polo recebe seis cromossomos após separação normal."
      ],
      "warnings": [
        "Não confunda separação de cromátides na mitose com separação de homólogos na meiose I."
      ],
      "check": [
        "A falha de segregação pode causar aneuploidia."
      ]
    },
    "Telófase e citocinese": {
      "theory": [
        "Na telófase, cromossomos chegam aos polos e núcleos se reorganizam em mitose aberta. Citocinese divide o citoplasma, por sulco de clivagem em animais ou placa celular em plantas."
      ],
      "worked": [
        "Uma célula diploide que completa mitose e citocinese normais origina duas células diploides com a mesma quantidade cromossômica inicial."
      ],
      "warnings": [
        "Divisão nuclear e citoplasmática são processos distintos e podem não coincidir."
      ],
      "check": [
        "Células vegetais não realizam citocinese típica por sulco contrátil."
      ]
    },
    "Meiose I": {
      "theory": [
        "Meiose I é divisão reducional: cromossomos homólogos pareiam, podem recombinar e segregam para células diferentes. Cromátides-irmãs geralmente permanecem unidas até meiose II."
      ],
      "worked": [
        "Em célula 2n=8, ao final de meiose I cada núcleo contém n=4 cromossomos ainda duplicados."
      ],
      "warnings": [
        "A redução da ploidia ocorre na separação dos homólogos, não pela perda aleatória de cromossomos."
      ],
      "check": [
        "A orientação dos bivalentes contribui para assortimento independente."
      ]
    },
    "Crossing-over": {
      "theory": [
        "Crossing-over é troca recíproca de segmentos entre cromátides não irmãs de cromossomos homólogos durante prófase I. Pode gerar novas combinações de alelos."
      ],
      "worked": [
        "Para homólogos AB e ab, uma permuta entre loci pode gerar cromátides Ab e aB além das parentais."
      ],
      "warnings": [
        "Recombinação não garante que todos os gametas sejam recombinantes."
      ],
      "check": [
        "Quiasmas representam manifestações citológicas de recombinação."
      ]
    },
    "Meiose II": {
      "theory": [
        "Meiose II separa cromátides-irmãs em células já haploides, sem nova replicação de DNA entre as duas divisões. É semelhante à mitose em sua lógica de segregação."
      ],
      "worked": [
        "Uma célula n=4 com cromossomos duplicados gera dois núcleos n=4 com cromossomos não duplicados após meiose II normal."
      ],
      "warnings": [
        "Não existe fase S convencional entre meiose I e II."
      ],
      "check": [
        "Ploidia permanece haploide durante a segunda divisão."
      ]
    },
    "Mitose versus meiose": {
      "theory": [
        "Mitose usual preserva ploidia em uma divisão nuclear; meiose inclui duas divisões após uma replicação, reduz ploidia e promove variabilidade genética."
      ],
      "worked": [
        "Em organismo diploide 2n=46, mitose normal origina núcleos 2n=46; meiose normal produz núcleos n=23, considerando gametogênese humana."
      ],
      "warnings": [
        "Nem toda meiose produz quatro gametas funcionais: na ovogênese há divisão desigual."
      ],
      "check": [
        "Crossing-over típico ocorre na prófase I meiótica."
      ]
    }
  },
  "Histologia": {
    "Tecido epitelial": {
      "theory": [
        "Epitélios apresentam células próximas, pouca matriz extracelular, polaridade e associação à membrana basal. Revestimento, absorção, proteção e secreção dependem da organização celular."
      ],
      "worked": [
        "Epitélio pavimentoso simples dos alvéolos favorece trocas gasosas; epitélio estratificado da epiderme protege contra agressões."
      ],
      "warnings": [
        "Epitélios são geralmente avasculares e recebem nutrientes por difusão dos tecidos subjacentes."
      ],
      "check": [
        "Número de camadas e forma celular são critérios de classificação."
      ]
    },
    "Epitélio glandular": {
      "theory": [
        "Glândulas são especializações secretoras. Exócrinas lançam produtos em superfícies ou lúmens, geralmente por ductos; endócrinas liberam hormônios no meio intersticial, alcançando a circulação."
      ],
      "worked": [
        "Glândulas salivares são exócrinas; células das ilhotas pancreáticas secretam hormônios de maneira endócrina."
      ],
      "warnings": [
        "Um órgão pode exercer funções exócrinas e endócrinas, como o pâncreas."
      ],
      "check": [
        "Glândula tireoide é endócrina."
      ]
    },
    "Tecido conjuntivo": {
      "theory": [
        "Tecidos conjuntivos apresentam matriz extracelular variável com fibras e substância fundamental; células como fibroblastos participam da síntese e manutenção da matriz."
      ],
      "worked": [
        "Tendões ricos em colágeno organizado resistem à tração em direção predominante; conjuntivo frouxo permite suporte e trocas em diversas regiões."
      ],
      "warnings": [
        "Matriz extracelular não é material inerte."
      ],
      "check": [
        "Colágeno contribui para resistência mecânica à tração."
      ]
    },
    "Tecido adiposo": {
      "theory": [
        "Tecido adiposo contém adipócitos e participa de armazenamento energético, isolamento e sinalização endócrina. Adiposo marrom possui especialização para termogênese."
      ],
      "worked": [
        "Em adipócitos marrons, UCP1 permite dissipação do gradiente de prótons mitocondrial como calor, reduzindo acoplamento à síntese de ATP."
      ],
      "warnings": [
        "Tecido adiposo não é apenas depósito passivo de gordura."
      ],
      "check": [
        "Adiposo branco secreta moléculas sinalizadoras, incluindo leptina."
      ]
    },
    "Tecido cartilaginoso": {
      "theory": [
        "Cartilagem contém condrócitos em matriz rica em componentes extracelulares. Avascularidade limita reparo e influencia nutrição por difusão. Tipos incluem hialina, elástica e fibrocartilagem."
      ],
      "worked": [
        "Cartilagem hialina articular distribui cargas e reduz atrito; fibrocartilagem dos discos intervertebrais resiste a combinações de compressão e tração."
      ],
      "warnings": [
        "Cartilagem não apresenta a mesma mineralização e vascularização do osso típico."
      ],
      "check": [
        "Condroblastos sintetizam componentes da matriz cartilaginosa."
      ]
    },
    "Tecido ósseo": {
      "theory": [
        "Osso possui matriz orgânica rica em colágeno tipo I e fase mineral com cristais de fosfato de cálcio. Osteoblastos formam matriz, osteócitos participam da manutenção e osteoclastos reabsorvem osso."
      ],
      "worked": [
        "Na remodelação, reabsorção osteoclástica e formação osteoblástica permitem renovação estrutural e adaptação a estímulos."
      ],
      "warnings": [
        "Osso é tecido vivo, não estrutura mineral inerte."
      ],
      "check": [
        "A matriz mineral contribui para rigidez; colágeno para resistência à tração."
      ]
    },
    "Tecido sanguíneo": {
      "theory": [
        "Sangue é tecido conjuntivo especializado com plasma e elementos figurados. Hemácias transportam gases, leucócitos participam da defesa e plaquetas contribuem para hemostasia."
      ],
      "worked": [
        "A hemoglobina das hemácias liga oxigênio; na lesão vascular, plaquetas aderem e integram a formação do tampão hemostático."
      ],
      "warnings": [
        "Plasma não é sinônimo de soro; soro é obtido após coagulação, com diferenças em fatores de coagulação."
      ],
      "check": [
        "Hemácias maduras humanas normalmente não possuem núcleo."
      ]
    },
    "Músculo esquelético": {
      "theory": [
        "Fibras musculares esqueléticas são estriadas, multinucleadas e organizadas em sarcômeros. Contração envolve deslizamento de filamentos de actina e miosina, regulado por Ca²⁺ e ATP."
      ],
      "worked": [
        "Durante contração, as linhas Z aproximam-se; a banda A mantém aproximadamente seu comprimento enquanto regiões I e H diminuem."
      ],
      "warnings": [
        "Filamentos de actina e miosina não encurtam significativamente no modelo de deslizamento."
      ],
      "check": [
        "A junção neuromuscular transmite o sinal do neurônio motor à fibra."
      ]
    },
    "Músculo cardíaco e liso": {
      "theory": [
        "Músculo cardíaco é estriado, com células conectadas por discos intercalares; músculo liso não apresenta sarcômeros organizados em estriações típicas. Ambos são predominantemente involuntários."
      ],
      "worked": [
        "Junções comunicantes no miocárdio favorecem coordenação elétrica; músculo liso intestinal contribui para movimentos peristálticos."
      ],
      "warnings": [
        "Involuntário não significa ausência de controle neural ou hormonal."
      ],
      "check": [
        "Músculo cardíaco possui sarcômeros; músculo liso não possui a organização sarcomérica típica."
      ]
    },
    "Tecido nervoso": {
      "theory": [
        "Tecido nervoso reúne neurônios e células gliais. Neurônios recebem, integram e transmitem sinais; glia desempenha funções de suporte, mielinização, defesa e regulação do ambiente."
      ],
      "worked": [
        "Oligodendrócitos formam mielina no sistema nervoso central; células de Schwann desempenham essa função no periférico."
      ],
      "warnings": [
        "Glia não é mero preenchimento passivo."
      ],
      "check": [
        "Mielina favorece condução saltatória em axônios mielinizados."
      ]
    }
  },
  "Embriologia": {
    "Gametogênese": {
      "theory": [
        "Gametogênese inclui proliferação, meiose e diferenciação de células germinativas. Redução cromossômica e recombinação contribuem para continuidade e variabilidade genética."
      ],
      "worked": [
        "Em seres humanos, espermatogênese pode originar quatro espermátides haploides por espermatócito primário; na ovogênese, divisões desiguais preservam citoplasma em uma célula principal."
      ],
      "warnings": [
        "Nem todo produto haploide da meiose torna-se gameta funcional."
      ],
      "check": [
        "Gametas humanos normais têm 23 cromossomos."
      ]
    },
    "Fecundação": {
      "theory": [
        "Fecundação envolve interação e fusão de gametas e combinação de genomas parentais. Mecanismos celulares reduzem a possibilidade de poliespermia."
      ],
      "worked": [
        "A fusão de gametas humanos haploides contribui para restaurar a condição diploide no zigoto, que inicia desenvolvimento embrionário."
      ],
      "warnings": [
        "Fecundação não é sinônimo de implantação no útero."
      ],
      "check": [
        "O zigoto recebe contribuição genética nuclear dos dois gametas."
      ]
    },
    "Clivagem": {
      "theory": [
        "Clivagem consiste em divisões mitóticas iniciais do embrião, formando blastômeros. Nas primeiras divisões, aumento do número de células pode ocorrer sem crescimento proporcional do volume total."
      ],
      "worked": [
        "De um zigoto para quatro blastômeros por duas divisões sucessivas ideais, cada célula é menor que a original, se o volume total permanece semelhante."
      ],
      "warnings": [
        "Clivagem não é meiose nem diferenciação completa de órgãos."
      ],
      "check": [
        "Os blastômeros resultam de divisões do embrião inicial."
      ]
    },
    "Mórula": {
      "theory": [
        "Mórula é estágio embrionário multicelular compacto anterior à formação de cavidade característica do blastocisto em mamíferos. Compactação altera contatos entre blastômeros."
      ],
      "worked": [
        "No desenvolvimento humano típico, a mórula forma-se aproximadamente no terceiro ou quarto dia após fecundação, com variação biológica."
      ],
      "warnings": [
        "Não confunda mórula sólida com blastocisto cavitado."
      ],
      "check": [
        "A mórula sucede as primeiras clivagens."
      ]
    },
    "Blastocisto": {
      "theory": [
        "Blastocisto de mamíferos apresenta cavidade, trofectoderma e massa celular interna. A massa interna contribui para linhagens embrionárias; o trofectoderma contribui para estruturas placentárias."
      ],
      "worked": [
        "Durante desenvolvimento humano inicial, o blastocisto expande-se e pode eclodir da zona pelúcida antes da implantação."
      ],
      "warnings": [
        "Trofectoderma não origina sozinho todo o embrião."
      ],
      "check": [
        "A cavidade do blastocisto é chamada blastocele."
      ]
    },
    "Implantação": {
      "theory": [
        "Implantação envolve adesão e interação do blastocisto com endométrio receptivo, seguida de invasão regulada por células trofoblásticas. Depende de sincronização embrionária e uterina."
      ],
      "worked": [
        "No desenvolvimento humano típico, implantação inicia-se cerca de seis a sete dias após fecundação, com variações individuais."
      ],
      "warnings": [
        "Implantação e fecundação são eventos distintos."
      ],
      "check": [
        "O endométrio é o revestimento interno do útero."
      ]
    },
    "Gastrulação": {
      "theory": [
        "Gastrulação reorganiza células embrionárias e estabelece os três folhetos germinativos em vertebrados: ectoderma, mesoderma e endoderma. Esses tecidos originam diferentes linhagens."
      ],
      "worked": [
        "Ectoderma contribui para epiderme e sistema nervoso; mesoderma para músculo e muitos tecidos conjuntivos; endoderma para epitélios de partes digestórias e respiratórias."
      ],
      "warnings": [
        "Órgãos frequentemente contêm tecidos originários de mais de um folheto."
      ],
      "check": [
        "O sistema nervoso deriva principalmente do ectoderma."
      ]
    },
    "Neurulação": {
      "theory": [
        "Neurulação forma o tubo neural a partir de neuroectoderma em vertebrados, por processos morfogenéticos específicos. Células da crista neural migram e originam várias estruturas."
      ],
      "worked": [
        "O tubo neural contribui para encéfalo e medula espinal; crista neural origina, entre outras estruturas, componentes do sistema nervoso periférico."
      ],
      "warnings": [
        "Não confunda tubo neural com notocorda, que participa da sinalização do desenvolvimento axial."
      ],
      "check": [
        "Neurulação ocorre após o estabelecimento inicial dos folhetos."
      ]
    },
    "Organogênese": {
      "theory": [
        "Organogênese resulta de proliferação, diferenciação, migração celular, sinalização e remodelação tecidual. Interações entre tecidos coordenam formação de estruturas funcionais."
      ],
      "worked": [
        "Durante desenvolvimento de membros, sinais espaciais e temporais coordenam crescimento e identidade de segmentos; diferentes linhagens contribuem para músculos, ossos e revestimentos."
      ],
      "warnings": [
        "Desenvolvimento de órgãos não ocorre simultaneamente nem termina todo no mesmo estágio."
      ],
      "check": [
        "Diferenciação celular depende de regulação da expressão gênica."
      ]
    },
    "Placenta e anexos": {
      "theory": [
        "Placenta humana é interface materno-fetal para trocas, sinalização endócrina e outras funções. Âmnio, córion, saco vitelino e alantoide apresentam papéis no desenvolvimento e variam entre vertebrados."
      ],
      "worked": [
        "Oxigênio e nutrientes atravessam a interface placentária por mecanismos específicos; sangue materno e fetal normalmente circulam em compartimentos distintos."
      ],
      "warnings": [
        "Placenta não bloqueia todas as substâncias ou agentes infecciosos."
      ],
      "check": [
        "O líquido amniótico contribui para proteção mecânica do embrião e feto."
      ]
    }
  },
  "Fisiologia Humana": {
    "Digestão": {
      "theory": [
        "Digestão mecânica fragmenta alimentos; digestão química hidrolisa macromoléculas por enzimas. A maior parte da absorção de nutrientes ocorre no intestino delgado, cuja superfície é ampliada por vilosidades e microvilosidades."
      ],
      "worked": [
        "Amilases iniciam a hidrólise do amido; proteases atuam sobre proteínas e lipases sobre lipídios. A bile emulsifica gorduras e favorece a ação das lipases."
      ],
      "warnings": [
        "Bile não é enzima digestiva."
      ],
      "check": [
        "Qual estrutura amplia a área absortiva intestinal? Vilosidades e microvilosidades."
      ]
    },
    "Respiração pulmonar": {
      "theory": [
        "Ventilação movimenta ar devido a diferenças de pressão geradas por músculos respiratórios. Nos alvéolos, O₂ e CO₂ difundem-se conforme gradientes de pressão parcial; hemoglobina transporta grande parte do oxigênio."
      ],
      "worked": [
        "Na inspiração tranquila, contração do diafragma aumenta o volume torácico, reduz pressão alveolar abaixo da atmosférica e permite entrada de ar."
      ],
      "warnings": [
        "Ventilação pulmonar não é sinônimo de respiração celular."
      ],
      "check": [
        "O CO₂ é transportado no sangue principalmente na forma de bicarbonato."
      ]
    },
    "Circulação sanguínea": {
      "theory": [
        "O coração humano possui quatro câmaras e sustenta circuitos pulmonar e sistêmico em série. Válvulas favorecem fluxo unidirecional; capilares permitem trocas entre sangue e tecidos."
      ],
      "worked": [
        "Com frequência cardíaca de 75 batimentos/min e volume sistólico de 70 mL, débito cardíaco=75×70=5250 mL/min, ou 5,25 L/min."
      ],
      "warnings": [
        "Artérias são definidas pelo fluxo para fora do coração, não pelo teor de oxigênio."
      ],
      "check": [
        "A artéria pulmonar transporta sangue aos pulmões."
      ]
    },
    "Sistema urinário": {
      "theory": [
        "Néfrons regulam composição dos líquidos corporais por filtração glomerular, reabsorção e secreção tubular. Excreção urinária depende do balanço desses processos."
      ],
      "worked": [
        "Uma substância filtrada e totalmente reabsorvida, sem secreção adicional, tem excreção renal líquida zero no modelo ideal. Glicose costuma ser amplamente reabsorvida em condições fisiológicas."
      ],
      "warnings": [
        "Filtrado glomerular não é urina final."
      ],
      "check": [
        "ADH aumenta a permeabilidade à água em segmentos do ducto coletor."
      ]
    },
    "Sistema nervoso": {
      "theory": [
        "Neurônios transmitem sinais por potenciais de membrana e sinapses. O sistema central integra informações e o periférico conecta receptores, músculos e outros efetores."
      ],
      "worked": [
        "Em um reflexo de retirada, aferências sensoriais ativam circuitos medulares que recrutam neurônios motores, enquanto informações também chegam ao encéfalo."
      ],
      "warnings": [
        "Intensidade de estímulo não é codificada simplesmente por maior amplitude do potencial de ação individual."
      ],
      "check": [
        "Sinapses químicas usam neurotransmissores."
      ]
    },
    "Sistema endócrino": {
      "theory": [
        "Hormônios são mensageiros químicos que alcançam células com receptores apropriados. Eixos endócrinos frequentemente operam com retroalimentação negativa e ritmos temporais."
      ],
      "worked": [
        "Após elevação da glicemia, insulina tende a favorecer captação de glicose em tecidos sensíveis e armazenamento energético; glucagon participa da resposta à queda de glicemia."
      ],
      "warnings": [
        "Hormônios não afetam todas as células igualmente."
      ],
      "check": [
        "A presença de receptor e de vias de sinalização condiciona a resposta hormonal."
      ]
    },
    "Sistema imune": {
      "theory": [
        "Imunidade inata reconhece padrões e responde rapidamente; imunidade adaptativa envolve especificidade, expansão clonal e memória de linfócitos. Ambas cooperam na defesa."
      ],
      "worked": [
        "Células apresentadoras de antígeno podem ativar linfócitos T; linfócitos B diferenciados em plasmócitos secretam anticorpos específicos."
      ],
      "warnings": [
        "Anticorpos não constituem toda a resposta imune."
      ],
      "check": [
        "Memória imunológica favorece resposta mais eficiente após reencontro com antígeno."
      ]
    },
    "Sistema locomotor": {
      "theory": [
        "O movimento depende da interação entre ossos, articulações, músculos esqueléticos e controle neural. Músculos exercem tração por tendões; grupos agonistas e antagonistas coordenam movimentos."
      ],
      "worked": [
        "Na flexão do cotovelo, o bíceps braquial contribui para aproximar antebraço e braço; o tríceps participa da extensão e do controle do movimento."
      ],
      "warnings": [
        "Músculos esqueléticos geram força por tração, não por empurrão ativo dos tendões."
      ],
      "check": [
        "Articulações sinoviais permitem movimento entre superfícies articulares."
      ]
    },
    "Termorregulação": {
      "theory": [
        "O balanço térmico depende da produção metabólica de calor e das trocas por radiação, condução, convecção e evaporação. Circuitos hipotalâmicos coordenam respostas fisiológicas e comportamentais."
      ],
      "worked": [
        "Em ambiente quente, sudorese pode favorecer resfriamento por evaporação; umidade elevada reduz sua eficiência evaporativa."
      ],
      "warnings": [
        "Produzir suor sem evaporação suficiente não assegura resfriamento eficaz."
      ],
      "check": [
        "Tremores musculares podem aumentar a produção de calor."
      ]
    },
    "Homeostase integrada": {
      "theory": [
        "A manutenção das variáveis internas exige integração entre sistemas nervoso, endócrino, cardiovascular, respiratório e renal. Sensores e efetores respondem a perturbações com escalas temporais distintas."
      ],
      "worked": [
        "Durante exercício, elevação da demanda muscular de O₂ acompanha aumento de ventilação e débito cardíaco; termorregulação favorece dissipação do calor produzido."
      ],
      "warnings": [
        "Homeostase não significa manter cada variável rigorosamente fixa em todas as situações."
      ],
      "check": [
        "Feedback negativo tende a reduzir desvios da variável regulada."
      ]
    }
  },
  "Reprodução Humana": {
    "Sistema reprodutor masculino": {
      "theory": [
        "Testículos produzem células germinativas e hormônios; epidídimo participa da maturação espermática, ductos conduzem gametas e glândulas acessórias contribuem para o sêmen."
      ],
      "worked": [
        "Células de Leydig produzem testosterona sob estímulo de LH; células de Sertoli sustentam o desenvolvimento germinativo e respondem a sinais hormonais."
      ],
      "warnings": [
        "Sêmen não é composto exclusivamente de espermatozoides."
      ],
      "check": [
        "A espermatogênese ocorre nos túbulos seminíferos."
      ]
    },
    "Sistema reprodutor feminino": {
      "theory": [
        "Ovários participam da formação e maturação de oócitos e produção hormonal. Tubas uterinas conduzem o complexo oocitário; útero possui endométrio e miométrio; vagina comunica-se com o exterior."
      ],
      "worked": [
        "Durante um ciclo ovulatório, o oócito liberado pelo ovário pode ser captado pelas fímbrias da tuba uterina, que participa de seu transporte."
      ],
      "warnings": [
        "Ovulação não é liberação do oócito diretamente no interior do útero."
      ],
      "check": [
        "O endométrio é a camada interna uterina."
      ]
    },
    "Espermatogênese": {
      "theory": [
        "Espermatogônias proliferam por mitose; espermatócitos passam por meiose e espermátides diferenciam-se em espermatozoides por espermiogênese."
      ],
      "worked": [
        "Um espermatócito primário diploide pode originar quatro espermátides haploides após duas divisões meióticas normais."
      ],
      "warnings": [
        "Espermiogênese é diferenciação, não nova divisão meiótica."
      ],
      "check": [
        "Espermátides humanas possuem 23 cromossomos."
      ]
    },
    "Ovogênese": {
      "theory": [
        "Na espécie humana, oócitos primários iniciam meiose antes do nascimento e permanecem em pausa prolongada. A retomada meiótica e as divisões assimétricas preservam citoplasma na célula principal."
      ],
      "worked": [
        "Em ciclo ovulatório típico, libera-se um oócito secundário geralmente parado em metáfase II; a conclusão dessa divisão costuma depender da fecundação."
      ],
      "warnings": [
        "Ovulação não corresponde necessariamente à liberação de um óvulo que já completou a meiose II."
      ],
      "check": [
        "Corpúsculos polares resultam de divisões assimétricas."
      ]
    },
    "Ciclo menstrual": {
      "theory": [
        "O ciclo integra eixo hipotálamo-hipófise-ovário e alterações endometriais. FSH e LH regulam desenvolvimento folicular; elevação sustentada de estradiol pode desencadear pico de LH e ovulação."
      ],
      "worked": [
        "Após ovulação, corpo lúteo secreta progesterona, favorecendo estado secretor do endométrio. Sem manutenção hormonal, sua regressão contribui para menstruação."
      ],
      "warnings": [
        "Ciclos variam; ovulação não ocorre obrigatoriamente no dia 14."
      ],
      "check": [
        "A fase lútea sucede a ovulação."
      ]
    },
    "Fecundação humana": {
      "theory": [
        "Fecundação geralmente ocorre na tuba uterina, envolvendo reconhecimento, interação e fusão entre gametas. Ativação do oócito e mecanismos de bloqueio à poliespermia acompanham o processo."
      ],
      "worked": [
        "Os genomas haploides parentais contribuem para estabelecer o genoma diploide do embrião; clivagens iniciais sucedem a fecundação."
      ],
      "warnings": [
        "Fecundação não significa que implantação e gestação evoluirão necessariamente."
      ],
      "check": [
        "A região ampular da tuba é um local frequente de fecundação."
      ]
    },
    "Implantação e gestação": {
      "theory": [
        "Implantação estabelece interação entre blastocisto e endométrio; posteriormente, placenta desempenha funções de troca e sinalização endócrina. O desenvolvimento fetal depende de condições maternas e placentárias."
      ],
      "worked": [
        "O hCG produzido por células trofoblásticas contribui para manutenção inicial do corpo lúteo, sustentando secreção de progesterona."
      ],
      "warnings": [
        "Circulações materna e fetal normalmente permanecem separadas, embora haja trocas pela interface placentária."
      ],
      "check": [
        "Fecundação, implantação e desenvolvimento fetal são etapas distintas."
      ]
    },
    "Contracepção de barreira": {
      "theory": [
        "Métodos de barreira dificultam o encontro de gametas. Preservativos externos e internos também reduzem o risco de diversas infecções sexualmente transmissíveis quando usados corretamente."
      ],
      "worked": [
        "Preservativo íntegro e usado adequadamente constitui barreira física; sua efetividade depende da consistência e correção do uso."
      ],
      "warnings": [
        "Métodos de barreira não eliminam completamente todos os riscos de IST e gravidez."
      ],
      "check": [
        "Preservativos oferecem proteção dupla contra gravidez e várias IST."
      ]
    },
    "Contracepção hormonal": {
      "theory": [
        "Métodos hormonais podem inibir ovulação, alterar muco cervical e modificar endométrio conforme a formulação e via de administração. Sua indicação depende de características individuais e avaliação profissional."
      ],
      "worked": [
        "Métodos combinados utilizam estrogênio e progestagênio para suprimir sinais gonadotróficos; métodos apenas com progestagênio variam em seus efeitos predominantes."
      ],
      "warnings": [
        "Contraceptivos hormonais não protegem contra IST; este conteúdo não substitui avaliação clínica."
      ],
      "check": [
        "O mecanismo depende do tipo de contraceptivo."
      ]
    },
    "Infecções sexualmente transmissíveis": {
      "theory": [
        "IST podem ser causadas por vírus, bactérias ou outros agentes. Transmissão, manifestações e tratamento variam; algumas permanecem assintomáticas. Prevenção combina barreiras, vacinação quando disponível, testagem e assistência."
      ],
      "worked": [
        "HPV e hepatite B possuem vacinas preventivas; sífilis é bacteriana e requer diagnóstico e tratamento adequados."
      ],
      "warnings": [
        "Ausência de sintomas não exclui infecção; não realize automedicação."
      ],
      "check": [
        "Preservativos reduzem riscos, mas não eliminam toda transmissão por contato de pele."
      ]
    }
  },
  "Evolução": {
    "Fixismo e transformismo": {
      "theory": [
        "Fixismo sustentava a imutabilidade das espécies; teorias transformistas propuseram mudanças ao longo do tempo. A síntese evolutiva moderna integra seleção natural com genética populacional."
      ],
      "worked": [
        "Fósseis e comparação anatômica apoiam mudanças históricas de linhagens; dados moleculares permitem testar hipóteses de ancestralidade."
      ],
      "warnings": [
        "A ideia histórica de herança de caracteres adquiridos não equivale ao mecanismo genético moderno."
      ],
      "check": [
        "Evolução envolve mudança hereditária nas populações ao longo de gerações."
      ]
    },
    "Darwin e seleção natural": {
      "theory": [
        "Seleção natural ocorre quando variantes hereditárias estão associadas a diferenças de sobrevivência ou reprodução em determinado ambiente. Isso pode alterar frequências de variantes ao longo das gerações."
      ],
      "worked": [
        "Em população de insetos com resistência hereditária variável, indivíduos resistentes podem deixar mais descendentes sob exposição a determinado agente seletivo."
      ],
      "warnings": [
        "A seleção não cria deliberadamente a característica necessária."
      ],
      "check": [
        "Vantagem adaptativa depende do ambiente."
      ]
    },
    "Variabilidade genética": {
      "theory": [
        "Mutações introduzem novas variantes; recombinação e segregação reorganizam alelos; fluxo gênico pode introduzir variantes em populações. A variabilidade é matéria-prima de processos evolutivos."
      ],
      "worked": [
        "Dois heterozigotos Aa podem gerar descendentes AA, Aa e aa em proporções esperadas de 1:2:1 sob segregação mendeliana simples."
      ],
      "warnings": [
        "Nem toda mutação é benéfica ou altera o fenótipo."
      ],
      "check": [
        "Recombinação pode gerar novas combinações de alelos existentes."
      ]
    },
    "Adaptação evolutiva": {
      "theory": [
        "Adaptação é característica hereditária moldada por seleção natural que favorece aptidão em determinado contexto. Aclimatação é ajuste fenotípico individual, frequentemente reversível."
      ],
      "worked": [
        "Pelagem com coloração que reduz detecção por predadores pode ser favorecida em ambiente específico quando a característica é hereditária."
      ],
      "warnings": [
        "Não atribua finalidade consciente à evolução."
      ],
      "check": [
        "Uma característica vantajosa em um ambiente pode ser desvantajosa em outro."
      ]
    },
    "Deriva genética": {
      "theory": [
        "Deriva é mudança estocástica das frequências alélicas por amostragem entre gerações. Seus efeitos tendem a ser mais fortes em populações pequenas."
      ],
      "worked": [
        "Se poucos indivíduos fundam uma população, suas frequências alélicas podem diferir ao acaso da população de origem, caracterizando efeito fundador."
      ],
      "warnings": [
        "Deriva não exige diferença adaptativa entre alelos."
      ],
      "check": [
        "Gargalos populacionais podem reduzir diversidade genética."
      ]
    },
    "Fluxo gênico": {
      "theory": [
        "Fluxo gênico é transferência de alelos entre populações por movimento e reprodução de indivíduos ou gametas. Pode reduzir diferenciação genética e introduzir variantes."
      ],
      "worked": [
        "Em uma população de 100 indivíduos diploides com frequência alélica A=0,2, a chegada reprodutiva de 20 indivíduos todos AA altera a frequência inicial conjunta para (40+40)/240≈0,333."
      ],
      "warnings": [
        "Migração sem contribuição genética à população receptora não garante fluxo gênico efetivo."
      ],
      "check": [
        "Fluxo gênico pode contrariar divergência promovida por deriva ou seleção local."
      ]
    },
    "Especiação": {
      "theory": [
        "Especiação envolve divergência de linhagens e estabelecimento de barreiras à troca genética, conforme o conceito de espécie adotado. Pode ocorrer com separação geográfica ou em outros contextos."
      ],
      "worked": [
        "Populações isoladas por uma barreira geográfica podem acumular diferenças genéticas e desenvolver incompatibilidades reprodutivas."
      ],
      "warnings": [
        "Isolamento geográfico não garante automaticamente especiação."
      ],
      "check": [
        "Barreiras pré-zigóticas podem impedir acasalamento ou fecundação."
      ]
    },
    "Homologia e analogia": {
      "theory": [
        "Homologia indica correspondência por ancestralidade comum; analogia funcional pode resultar de evolução convergente. A comparação deve especificar o caráter analisado."
      ],
      "worked": [
        "Membros anteriores de morcegos e baleias compartilham plano ósseo homólogo; asas de insetos e aves são análogas quanto à função de voo."
      ],
      "warnings": [
        "Semelhança funcional isolada não demonstra ancestralidade próxima."
      ],
      "check": [
        "A análise filogenética prioriza homologias informativas."
      ]
    },
    "Evidências fósseis": {
      "theory": [
        "Fósseis documentam organismos e vestígios do passado. Estratigrafia e métodos de datação auxiliam reconstrução temporal; preservação é seletiva e produz lacunas."
      ],
      "worked": [
        "Sequências sedimentares podem registrar mudanças de formas ao longo do tempo, quando sua ordem e contexto geológico são corretamente estabelecidos."
      ],
      "warnings": [
        "Ausência de fóssil não prova ausência histórica de um organismo."
      ],
      "check": [
        "Datação relativa e radiométrica são métodos complementares."
      ]
    },
    "Filogenia": {
      "theory": [
        "Filogenia representa hipóteses de relações evolutivas entre linhagens. Nós internos indicam ancestrais comuns inferidos; caracteres derivados compartilhados e dados moleculares ajudam a reconstruí-las."
      ],
      "worked": [
        "Em árvore ((A,B),C), A e B compartilham ancestral comum mais recente entre si do que com C."
      ],
      "warnings": [
        "A posição visual esquerda-direita dos ramos não define grau de evolução."
      ],
      "check": [
        "Rotacionar ramos em torno de um nó preserva a topologia."
      ]
    }
  },
  "Classificação dos Seres Vivos": {
    "Taxonomia": {
      "theory": [
        "Taxonomia descreve, identifica, nomeia e classifica organismos. Sistemática investiga relações evolutivas e fornece base para classificações que reflitam ancestralidade."
      ],
      "worked": [
        "Comparações morfológicas e sequências de DNA podem revelar que espécies antes reunidas por aparência pertencem a linhagens distintas."
      ],
      "warnings": [
        "Classificação científica pode ser revisada com novas evidências."
      ],
      "check": [
        "Taxonomia e filogenética possuem objetivos relacionados, mas não idênticos."
      ]
    },
    "Nomenclatura binomial": {
      "theory": [
        "Nomes científicos de espécies seguem códigos nomenclaturais e incluem nome genérico e epíteto específico. Na convenção usual, gênero começa com maiúscula e epíteto com minúscula, ambos em itálico."
      ],
      "worked": [
        "Homo sapiens: Homo é gênero e sapiens é epíteto específico; juntos formam o nome da espécie."
      ],
      "warnings": [
        "O epíteto sozinho não identifica universalmente uma espécie."
      ],
      "check": [
        "Pan troglodytes segue a convenção binomial."
      ]
    },
    "Categorias taxonômicas": {
      "theory": [
        "Categorias tradicionais incluem domínio, reino, filo, classe, ordem, família, gênero e espécie. Grupos hierárquicos podem conter categorias intermediárias."
      ],
      "worked": [
        "Humanos pertencem a Animalia, Chordata, Mammalia, Primates, Hominidae, Homo e Homo sapiens."
      ],
      "warnings": [
        "Categorias de mesmo nível não implicam necessariamente mesma idade evolutiva ou diversidade."
      ],
      "check": [
        "Gênero é categoria mais abrangente que espécie."
      ]
    },
    "Três domínios": {
      "theory": [
        "O modelo dos três domínios distingue Bacteria, Archaea e Eukarya a partir de características moleculares e celulares. Relações profundas entre esses grupos continuam sendo estudadas."
      ],
      "worked": [
        "Bactérias e arqueias não possuem núcleo membranoso; eucariontes possuem núcleo e organelas características."
      ],
      "warnings": [
        "Procarionte descreve organização celular, não um domínio único."
      ],
      "check": [
        "Archaea é distinto de Bacteria."
      ]
    },
    "Bactérias e arqueias": {
      "theory": [
        "Bactérias e arqueias são organismos celulares sem núcleo membranoso, mas diferem em componentes de membrana, parede celular e maquinaria molecular. Arqueias incluem formas de ambientes comuns e extremos."
      ],
      "worked": [
        "Muitas bactérias possuem peptidoglicano na parede; arqueias não apresentam peptidoglicano bacteriano típico."
      ],
      "warnings": [
        "Nem toda arqueia é extremófila e nem toda bactéria é patogênica."
      ],
      "check": [
        "Ambos os grupos possuem ribossomos e material genético."
      ]
    },
    "Protistas": {
      "theory": [
        "Protistas é designação tradicional para diversos eucariontes que não se enquadram nos grupos animais, plantas e fungos em classificações escolares. Não representa necessariamente um clado único."
      ],
      "worked": [
        "Amebas heterotróficas e diversas algas fotossintéticas exemplificam a diversidade de formas reunidas nesse termo."
      ],
      "warnings": [
        "Nem todos os protistas são unicelulares ou fotossintéticos."
      ],
      "check": [
        "Protistas possuem organização celular eucariótica."
      ]
    },
    "Fungos": {
      "theory": [
        "Fungos são eucariontes heterotróficos por absorção, frequentemente com paredes celulares contendo quitina. Leveduras são unicelulares; muitos fungos formam hifas e micélios."
      ],
      "worked": [
        "Fungo decompositor secreta enzimas no substrato e absorve moléculas resultantes, participando da ciclagem de nutrientes."
      ],
      "warnings": [
        "Fungos não são plantas sem clorofila."
      ],
      "check": [
        "Hifas são estruturas filamentosas que podem formar micélio."
      ]
    },
    "Plantas": {
      "theory": [
        "Plantas terrestres constituem linhagem eucariótica com características como alternância de gerações e, geralmente, fotossíntese com cloroplastos. Grupos diferem em vascularização, sementes e flores."
      ],
      "worked": [
        "Briófitas não possuem sistema vascular lignificado típico das traqueófitas; angiospermas produzem flores e sementes associadas a frutos."
      ],
      "warnings": [
        "Nem toda planta depende exclusivamente de fotossíntese para nutrição."
      ],
      "check": [
        "Xilema e floema são tecidos vasculares das traqueófitas."
      ]
    },
    "Animais": {
      "theory": [
        "Animais são eucariontes multicelulares heterotróficos pertencentes a Metazoa, com desenvolvimento e organização celular característicos. Muitos apresentam tecidos especializados e mobilidade em alguma fase."
      ],
      "worked": [
        "Esponjas possuem organização multicelular sem tecidos verdadeiros típicos de outros animais; cnidários apresentam tecidos organizados e cnidócitos."
      ],
      "warnings": [
        "Nem todo animal possui sistema nervoso, órgãos ou locomoção na fase adulta."
      ],
      "check": [
        "Poríferos pertencem ao reino Animalia."
      ]
    },
    "Cladística": {
      "theory": [
        "Cladística agrupa organismos em clados com ancestral comum e todos os seus descendentes, usando caracteres derivados compartilhados para inferir relações."
      ],
      "worked": [
        "Se A e B compartilham uma novidade evolutiva exclusiva em relação a C, essa sinapomorfia pode sustentar um clado A+B, dependendo de evidências adicionais."
      ],
      "warnings": [
        "Similaridade por convergência pode gerar homoplasia e confundir inferências."
      ],
      "check": [
        "Grupo monofilético inclui ancestral e todos os descendentes."
      ]
    }
  },
  "Microbiologia": {
    "Mundo microbiano": {
      "theory": [
        "Microbiologia estuda organismos microscópicos e agentes infecciosos acelulares, abrangendo bactérias, arqueias, fungos microscópicos, protistas e vírus. Microrganismos têm funções ecológicas, industriais e clínicas."
      ],
      "worked": [
        "Bactérias decompositoras reciclam nutrientes; leveduras participam de fermentações; microbiota humana interage com o organismo hospedeiro."
      ],
      "warnings": [
        "Microrganismo não é sinônimo de patógeno."
      ],
      "check": [
        "Vírus são agentes acelulares dependentes de hospedeiro para replicação."
      ]
    },
    "Estrutura bacteriana": {
      "theory": [
        "Bactérias possuem membrana, citoplasma, ribossomos e material genético no nucleoide; muitas apresentam parede de peptidoglicano. Cápsulas, flagelos e plasmídeos variam entre espécies."
      ],
      "worked": [
        "Bactérias Gram-positivas frequentemente apresentam camada espessa de peptidoglicano; Gram-negativas possuem membrana externa e camada mais fina."
      ],
      "warnings": [
        "Nem toda bactéria possui parede celular ou flagelo."
      ],
      "check": [
        "Plasmídeos são elementos genéticos que podem portar genes acessórios."
      ]
    },
    "Reprodução bacteriana": {
      "theory": [
        "Bactérias geralmente se multiplicam por fissão binária. Em condições favoráveis, crescimento populacional pode ser aproximadamente exponencial; transferência horizontal amplia variabilidade genética."
      ],
      "worked": [
        "Uma população ideal de 100 células que dobra a cada 30 min alcança 100×2⁴=1600 células após duas horas, sem limitações de recursos."
      ],
      "warnings": [
        "Conjugação bacteriana é transferência genética, não aumento direto do número de indivíduos."
      ],
      "check": [
        "O crescimento exponencial não continua indefinidamente em ambiente limitado."
      ]
    },
    "Vírus": {
      "theory": [
        "Vírus contêm genoma de DNA ou RNA envolvido por capsídeo, com envelope lipídico em alguns grupos. Dependem de células hospedeiras para replicação de seus componentes."
      ],
      "worked": [
        "Um vírus de RNA pode utilizar enzimas próprias e maquinaria celular para produzir novas cópias genômicas e proteínas, conforme sua estratégia replicativa."
      ],
      "warnings": [
        "Vírus não possuem metabolismo celular autônomo; antibióticos antibacterianos não tratam diretamente infecções virais."
      ],
      "check": [
        "Capsídeo é estrutura proteica associada à proteção do genoma."
      ]
    },
    "Ciclo viral": {
      "theory": [
        "Replicação viral geralmente envolve reconhecimento e entrada na célula, disponibilidade do genoma, síntese de componentes, montagem e liberação. Estratégias variam entre grupos."
      ],
      "worked": [
        "Em bacteriófagos temperados, o genoma viral pode permanecer associado à célula hospedeira em estado de lisogenia e posteriormente entrar em ciclo produtivo."
      ],
      "warnings": [
        "Nem todo vírus rompe imediatamente a célula hospedeira."
      ],
      "check": [
        "Receptores celulares influenciam tropismo viral."
      ]
    },
    "Fungos microscópicos": {
      "theory": [
        "Leveduras e bolores são eucariontes com organização e metabolismo diversos. Leveduras podem fermentar açúcares; bolores frequentemente formam hifas e esporos."
      ],
      "worked": [
        "Saccharomyces pode converter glicose em etanol e CO₂ em condições fermentativas; a liberação de CO₂ contribui para expansão de massas alimentares."
      ],
      "warnings": [
        "Nem todo fungo microscópico produz toxinas ou causa doença."
      ],
      "check": [
        "Leveduras são predominantemente unicelulares."
      ]
    },
    "Protozoários": {
      "theory": [
        "Protozoários é termo tradicional para diversos protistas heterotróficos, geralmente unicelulares. Estratégias de alimentação, locomoção e ciclos de vida variam amplamente."
      ],
      "worked": [
        "Amebas podem emitir pseudópodes e capturar partículas por fagocitose; outros protistas utilizam cílios ou flagelos."
      ],
      "warnings": [
        "Protozoários não constituem necessariamente um grupo filogenético único."
      ],
      "check": [
        "Algumas espécies são de vida livre; outras são parasitas."
      ]
    },
    "Antibióticos": {
      "theory": [
        "Antibióticos antibacterianos atuam sobre alvos como síntese de parede, ribossomos e processos metabólicos ou genéticos. O espectro e os riscos variam com o medicamento e a espécie."
      ],
      "worked": [
        "Beta-lactâmicos interferem na síntese de peptidoglicano em bactérias suscetíveis; vírus não possuem essa parede celular."
      ],
      "warnings": [
        "Não use antibióticos por conta própria nem para tratar viroses sem indicação clínica."
      ],
      "check": [
        "A escolha de antibiótico depende de diagnóstico e suscetibilidade, entre outros fatores."
      ]
    },
    "Resistência antimicrobiana": {
      "theory": [
        "Resistência resulta de características intrínsecas ou adquiridas que reduzem suscetibilidade a antimicrobianos. Mutações e transferência horizontal podem gerar variantes selecionadas durante exposição."
      ],
      "worked": [
        "Em uma população bacteriana variável, um antibiótico pode eliminar preferencialmente células suscetíveis e favorecer a sobrevivência relativa das resistentes."
      ],
      "warnings": [
        "O organismo humano não se torna resistente ao antibiótico; a resistência é característica do microrganismo."
      ],
      "check": [
        "Uso responsável e medidas de controle de infecção ajudam a limitar disseminação."
      ]
    },
    "Vacinação e prevenção": {
      "theory": [
        "Vacinas apresentam antígenos ou instruções para sua produção, induzindo respostas imunes e memória sem exigir a doença natural. Proteção individual e coletiva depende de características da vacina, cobertura e transmissão."
      ],
      "worked": [
        "Linfócitos de memória gerados após vacinação podem responder mais eficientemente a exposição subsequente ao antígeno correspondente."
      ],
      "warnings": [
        "Vacinas não oferecem necessariamente proteção absoluta contra toda infecção; medidas preventivas são complementares."
      ],
      "check": [
        "Memória imunológica é uma base da proteção vacinal."
      ]
    }
  },
  "Botânica": {
    "Célula vegetal": {
      "theory": [
        "Células vegetais apresentam membrana plasmática, parede rica em celulose, vacúolos e plastídios. Cloroplastos estão presentes em células fotossintéticas; mitocôndrias participam da respiração."
      ],
      "worked": [
        "Em célula vegetal hidratada, entrada de água aumenta pressão de turgor contra a parede, contribuindo para sustentação de tecidos."
      ],
      "warnings": [
        "Nem toda célula vegetal possui cloroplastos, como ocorre em muitos tecidos radiculares."
      ],
      "check": [
        "Plasmodesmos possibilitam comunicação entre células adjacentes."
      ]
    },
    "Tecidos vegetais": {
      "theory": [
        "Meristemas contêm células com capacidade proliferativa e originam tecidos diferenciados. Sistemas dérmico, fundamental e vascular desempenham proteção, metabolismo, sustentação e transporte."
      ],
      "worked": [
        "Meristema apical contribui para crescimento em comprimento; câmbio vascular participa do crescimento secundário em plantas que o apresentam."
      ],
      "warnings": [
        "Nem todas as plantas apresentam crescimento secundário típico."
      ],
      "check": [
        "Parênquima pode desempenhar fotossíntese e armazenamento."
      ]
    },
    "Raiz": {
      "theory": [
        "Raízes geralmente fixam plantas, absorvem água e minerais e podem armazenar reservas. A endoderme regula passagem de substâncias em direção ao cilindro vascular."
      ],
      "worked": [
        "Pelos radiculares aumentam área de contato com o solo; estrias de Caspary restringem fluxo apoplástico e favorecem controle seletivo na endoderme."
      ],
      "warnings": [
        "Nem toda raiz é subterrânea nem todo órgão subterrâneo é raiz."
      ],
      "check": [
        "Raízes não apresentam normalmente nós e entrenós típicos de caules."
      ]
    },
    "Caule": {
      "theory": [
        "Caule sustenta folhas e estruturas reprodutivas, conecta tecidos vasculares e pode armazenar reservas. Nós, entrenós e gemas auxiliam sua identificação."
      ],
      "worked": [
        "Batata-inglesa é tubérculo caulinar com gemas; mandioca apresenta raízes tuberosas de reserva."
      ],
      "warnings": [
        "Localização subterrânea não basta para classificar órgão como raiz."
      ],
      "check": [
        "Gemas caulinares podem originar novos ramos."
      ]
    },
    "Folha": {
      "theory": [
        "Folhas frequentemente realizam fotossíntese e trocas gasosas. Mesofilo contém células fotossintéticas; estômatos regulam trocas de gases e perda de água, enquanto cutícula reduz evaporação."
      ],
      "worked": [
        "Células-guarda modificam abertura estomática em resposta a sinais ambientais e fisiológicos, equilibrando entrada de CO₂ e conservação de água."
      ],
      "warnings": [
        "Folhas modificadas podem desempenhar outras funções e nem todas são verdes."
      ],
      "check": [
        "Estômatos participam da transpiração."
      ]
    },
    "Fotossíntese": {
      "theory": [
        "Fotossíntese oxigênica usa energia luminosa para impulsionar produção de ATP e NADPH e assimilação de CO₂. Reações luminosas ocorrem nos tilacoides; ciclo de Calvin no estroma."
      ],
      "worked": [
        "O balanço simplificado associa CO₂ e água à formação de matéria orgânica e O₂; o oxigênio liberado deriva da água. O ciclo de Calvin produz intermediários de três carbonos."
      ],
      "warnings": [
        "O ciclo de Calvin não depende diretamente de fótons, mas depende de produtos e regulação das reações luminosas."
      ],
      "check": [
        "Plantas também realizam respiração celular."
      ]
    },
    "Xilema e floema": {
      "theory": [
        "Xilema transporta predominantemente água e minerais das raízes para partes aéreas, auxiliado pelo gradiente de potencial hídrico. Floema distribui compostos orgânicos entre fontes e drenos."
      ],
      "worked": [
        "Folha madura pode exportar sacarose pelo floema para raízes em crescimento ou frutos; fluxos em diferentes tubos podem ocorrer em sentidos distintos."
      ],
      "warnings": [
        "Floema não transporta invariavelmente apenas para baixo."
      ],
      "check": [
        "Elementos condutores maduros do xilema típico são frequentemente mortos."
      ]
    },
    "Transpiração": {
      "theory": [
        "Transpiração é perda de água na forma de vapor, principalmente por estômatos. Coesão entre moléculas de água e tensão no xilema contribuem para o transporte hídrico."
      ],
      "worked": [
        "Em ar seco, o gradiente de vapor pode aumentar a perda de água; sinais de déficit hídrico podem induzir fechamento estomático e reduzir transpiração."
      ],
      "warnings": [
        "Maior temperatura não assegura aumento de transpiração se estômatos fecharem."
      ],
      "check": [
        "Fechamento estomático também pode limitar assimilação de CO₂."
      ]
    },
    "Reprodução das flores": {
      "theory": [
        "Flores de angiospermas possuem estruturas reprodutivas relacionadas à produção e transferência de pólen e formação de gametófitos. Polinização precede o crescimento do tubo polínico e a dupla fecundação típica."
      ],
      "worked": [
        "Um gameta masculino funde-se à oosfera formando zigoto; outro contribui para formação do endosperma, geralmente triploide em angiospermas típicas."
      ],
      "warnings": [
        "Polinização não é sinônimo de fecundação."
      ],
      "check": [
        "Pólen é o gametófito masculino ou estrutura que o contém, não simplesmente um espermatozoide."
      ]
    },
    "Sementes e frutos": {
      "theory": [
        "Sementes desenvolvem-se de óvulos e contêm embrião, envoltórios e reservas ou acesso a tecidos nutritivos. Frutos de angiospermas desenvolvem-se geralmente do ovário, podendo incluir tecidos acessórios."
      ],
      "worked": [
        "Na germinação, hidratação ativa processos metabólicos; condições de água, temperatura e oxigênio influenciam o sucesso, variando por espécie."
      ],
      "warnings": [
        "Existem frutos sem sementes e frutos acessórios; não generalize a origem exclusivamente ovariana de toda parte carnosa."
      ],
      "check": [
        "Dispersão de sementes pode ocorrer por vento, água ou animais."
      ]
    }
  },
  "Zoologia": {
    "Características dos animais": {
      "theory": [
        "Metazoários são organismos eucariontes multicelulares heterotróficos com desenvolvimento característico. Simetria, tecidos, cavidade corporal e estruturas embrionárias ajudam na comparação de grupos."
      ],
      "worked": [
        "Cnidários apresentam organização radial ou birradial em muitas formas; numerosos bilatérios possuem simetria bilateral e diferenciação anteroposterior."
      ],
      "warnings": [
        "Nem todos os animais possuem tecidos verdadeiros ou simetria bilateral."
      ],
      "check": [
        "A ausência de locomoção adulta não exclui um organismo do reino Animalia."
      ]
    },
    "Poríferos": {
      "theory": [
        "Poríferos ou esponjas são animais predominantemente aquáticos com sistema de canais, poros e coanócitos envolvidos na circulação de água e captura de alimento. Possuem organização celular sem tecidos verdadeiros típicos dos eumetazoários."
      ],
      "worked": [
        "Flagelos dos coanócitos contribuem para fluxo de água; partículas são capturadas e processadas por células."
      ],
      "warnings": [
        "Esponjas não possuem sistema digestório com cavidade intestinal típica."
      ],
      "check": [
        "Ósculo é abertura de saída de água em muitas esponjas."
      ]
    },
    "Cnidários": {
      "theory": [
        "Cnidários possuem cnidócitos, células especializadas que contêm estruturas como nematocistos. Muitos apresentam formas pólipo e medusa e cavidade gastrovascular."
      ],
      "worked": [
        "Anêmonas são pólipos; águas-vivas apresentam forma medusa em muitos grupos. Cnidócitos participam da captura de presas e defesa."
      ],
      "warnings": [
        "Nem toda espécie apresenta ambas as formas no ciclo de vida."
      ],
      "check": [
        "Corais pertencem a Cnidaria."
      ]
    },
    "Platelmintos": {
      "theory": [
        "Platelmintos são bilatérios de corpo geralmente achatado, sem celoma verdadeiro na descrição escolar. Incluem formas de vida livre e parasitas; sistemas digestórios variam ou podem estar ausentes."
      ],
      "worked": [
        "Planárias possuem cavidade digestiva ramificada com abertura única; tênias absorvem nutrientes através do tegumento e não possuem tubo digestório."
      ],
      "warnings": [
        "Nem todo platelminto é parasita."
      ],
      "check": [
        "Taenia pertence ao grupo dos cestódeos."
      ]
    },
    "Nematelmintos": {
      "theory": [
        "Nematódeos possuem corpo cilíndrico não segmentado, cutícula e cavidade corporal pseudocelomática. A maioria apresenta tubo digestório completo e músculos longitudinais."
      ],
      "worked": [
        "Ascaris é nematódeo parasita; Caenorhabditis elegans é nematódeo de vida livre usado como modelo biológico."
      ],
      "warnings": [
        "Forma vermiforme não implica parentesco próximo entre nematódeos, anelídeos e platelmintos."
      ],
      "check": [
        "Nematódeos realizam mudas da cutícula durante desenvolvimento."
      ]
    },
    "Anelídeos": {
      "theory": [
        "Anelídeos apresentam segmentação corporal característica e celoma em muitos grupos. A organização de sistemas circulatório, locomotor e excretor varia entre linhagens."
      ],
      "worked": [
        "Minhocas movimentam-se pela ação coordenada de musculatura circular e longitudinal sobre compartimentos hidrostáticos, auxiliadas por cerdas."
      ],
      "warnings": [
        "Nem todo anelídeo é terrestre; muitos são marinhos."
      ],
      "check": [
        "Segmentação permite coordenação regional do movimento."
      ]
    },
    "Moluscos": {
      "theory": [
        "Moluscos apresentam plano corporal que inclui manto, massa visceral e pé muscular em formas típicas. Concha, rádula e sistema circulatório variam entre classes."
      ],
      "worked": [
        "Bivalves filtram partículas e não possuem rádula; cefalópodes possuem pé modificado e circulação fechada, diferindo de muitos outros moluscos."
      ],
      "warnings": [
        "Concha externa não é obrigatória em todos os moluscos."
      ],
      "check": [
        "Polvos pertencem aos cefalópodes."
      ]
    },
    "Artrópodes": {
      "theory": [
        "Artrópodes apresentam exoesqueleto, apêndices articulados e segmentação com especialização regional. O crescimento envolve muda; estruturas respiratórias variam."
      ],
      "worked": [
        "Insetos possuem três pares de pernas e geralmente sistema traqueal; aracnídeos apresentam quatro pares de pernas na fase adulta típica."
      ],
      "warnings": [
        "Nem todo artrópode é inseto."
      ],
      "check": [
        "Crustáceos e aracnídeos também pertencem a Arthropoda."
      ]
    },
    "Equinodermos": {
      "theory": [
        "Equinodermos são animais marinhos deuterostômios com endoesqueleto calcário e sistema ambulacrário. Adultos frequentemente exibem simetria pentarradial, enquanto larvas são bilateralmente simétricas."
      ],
      "worked": [
        "Estrelas-do-mar utilizam pés ambulacrais na locomoção e outras funções, por mecanismos hidráulicos do sistema vascular aquífero."
      ],
      "warnings": [
        "Simetria radial adulta não implica que equinodermos sejam próximos dos cnidários."
      ],
      "check": [
        "Ouriços-do-mar e pepinos-do-mar pertencem a Echinodermata."
      ]
    },
    "Cordados e vertebrados": {
      "theory": [
        "Cordados apresentam, em algum estágio, notocorda, tubo nervoso dorsal oco, fendas ou bolsas faríngeas, cauda pós-anal e endóstilo ou estrutura homóloga. Vertebrados constituem linhagem dentro de Chordata."
      ],
      "worked": [
        "Tunicados larvais apresentam notocorda; vertebrados possuem crânio e estruturas vertebrais em graus variados, associadas ao desenvolvimento axial."
      ],
      "warnings": [
        "Nem todo cordado é vertebrado."
      ],
      "check": [
        "Anfioxos são cordados não vertebrados."
      ]
    }
  },
  "Células": {
    "Membrana plasmática": {
      "theory": [
        "A bicamada fosfolipídica separa meios aquosos e incorpora proteínas responsáveis por transporte, sinalização e adesão. A assimetria dos folhetos e a composição lipídica influenciam suas propriedades."
      ],
      "worked": [
        "O oxigênio atravessa a bicamada por difusão; a glicose depende frequentemente de transportadores. A seletividade decorre das características do soluto e da membrana."
      ],
      "warnings": [
        "O mosaico fluido não significa distribuição completamente aleatória de todos os componentes."
      ],
      "check": [
        "Íons geralmente necessitam de canais ou transportadores para atravessar a bicamada."
      ]
    },
    "Citoplasma e organelas": {
      "theory": [
        "O citoplasma eucariótico compreende citosol, organelas e estruturas associadas, excluindo o núcleo na definição usual. A compartimentalização permite manter condições específicas para reações distintas."
      ],
      "worked": [
        "Uma proteína destinada à secreção é traduzida por ribossomos associados ao retículo, processada no Golgi e transportada em vesículas à superfície celular."
      ],
      "warnings": [
        "Citosol não é sinônimo de todo o citoplasma."
      ],
      "check": [
        "A glicólise ocorre no citosol."
      ]
    },
    "Núcleo e DNA": {
      "theory": [
        "O núcleo eucariótico abriga grande parte do DNA, organizado em cromatina. O envelope nuclear contém poros que regulam trocas; replicação e transcrição nucleares precedem outros processos de expressão gênica."
      ],
      "worked": [
        "Um gene transcrito em pré-RNA mensageiro pode sofrer processamento e ser exportado ao citoplasma, onde ribossomos realizam tradução."
      ],
      "warnings": [
        "Nem todo DNA eucariótico está no núcleo: mitocôndrias e plastídios podem possuir genomas."
      ],
      "check": [
        "A tradução de RNA mensageiro nuclear ocorre predominantemente no citoplasma."
      ]
    },
    "Células vegetais e animais": {
      "theory": [
        "Ambas possuem organização eucariótica, com membrana, núcleo e mitocôndrias típicas. Células vegetais apresentam parede de celulose, plastídios e vacúolos característicos; células animais possuem matriz extracelular distinta."
      ],
      "worked": [
        "Uma célula vegetal em meio hipotônico pode ganhar água e tornar-se túrgida graças à resistência da parede; uma hemácia pode sofrer lise em condição semelhante."
      ],
      "warnings": [
        "Células vegetais também respiram e nem todas contêm cloroplastos."
      ],
      "check": [
        "Parede celular de celulose é característica de células vegetais típicas."
      ]
    },
    "Teoria celular": {
      "theory": [
        "A célula é unidade básica da organização dos organismos celulares e novas células derivam de células anteriores. Continuidade genética e metabolismo são elementos fundamentais dessa organização."
      ],
      "worked": [
        "Um epitélio lesionado pode ser renovado pela proliferação de células progenitoras, demonstrando origem celular a partir de células preexistentes."
      ],
      "warnings": [
        "Vírus não constituem células e dependem de hospedeiros para replicação."
      ],
      "check": [
        "Organismos unicelulares realizam funções vitais em uma célula."
      ]
    },
    "Procariontes e eucariontes": {
      "theory": [
        "Bactérias e arqueias possuem organização procariótica sem núcleo membranoso; eucariontes possuem compartimentalização nuclear. Membranas, DNA e ribossomos são compartilhados pelos organismos celulares."
      ],
      "worked": [
        "Em uma bactéria, transcrição e tradução podem estar acopladas espacialmente; em células eucarióticas, a transcrição nuclear e a tradução citoplasmática são separadas pelo envelope."
      ],
      "warnings": [
        "A ausência de núcleo não implica ausência de organização interna ou DNA."
      ],
      "check": [
        "Arqueias não são um subgrupo de bactérias."
      ]
    },
    "Difusão simples": {
      "theory": [
        "Difusão resulta de movimentos térmicos e diferenças de potencial químico. Para transporte através de uma membrana, a permeabilidade e o gradiente influenciam o fluxo."
      ],
      "worked": [
        "Se a concentração de O₂ é maior no exterior que no interior de uma célula consumidora de oxigênio, há tendência de entrada líquida de O₂ por difusão."
      ],
      "warnings": [
        "Não confunda fluxo líquido com movimento individual de moléculas, que continua no equilíbrio."
      ],
      "check": [
        "Difusão simples não exige um transportador específico."
      ]
    },
    "Osmose": {
      "theory": [
        "Osmose corresponde ao fluxo líquido de água através de membrana seletiva em resposta a diferenças de potencial químico. Solutos efetivamente não permeantes influenciam a tonicidade."
      ],
      "worked": [
        "Em solução hipertônica de solutos não permeantes, uma hemácia perde água e reduz seu volume; uma célula vegetal pode sofrer plasmólise."
      ],
      "warnings": [
        "A direção do fluxo não depende apenas da contagem total de partículas se solutos atravessam a membrana."
      ],
      "check": [
        "A parede vegetal limita expansão e permite desenvolvimento de turgor."
      ]
    },
    "Transporte ativo": {
      "theory": [
        "O transporte ativo pode mover espécies contra gradientes eletroquímicos. O primário utiliza diretamente uma fonte energética; o secundário acopla o movimento a um gradiente previamente estabelecido."
      ],
      "worked": [
        "A Na⁺/K⁺-ATPase exporta três Na⁺ e importa dois K⁺ por ATP hidrolisado em seu ciclo típico, sustentando gradientes úteis a outros transportadores."
      ],
      "warnings": [
        "Canais passivos não se tornam bombas simplesmente por serem proteínas."
      ],
      "check": [
        "Um cotransportador pode utilizar energia armazenada no gradiente de Na⁺."
      ]
    },
    "Citoplasma e citoesqueleto": {
      "theory": [
        "O citoesqueleto inclui filamentos de actina, microtúbulos e filamentos intermediários em células animais típicas. Participa da forma, transporte intracelular, divisão e motilidade."
      ],
      "worked": [
        "Proteínas motoras transportam vesículas ao longo de microtúbulos; actina e miosina participam do anel contrátil na citocinese animal."
      ],
      "warnings": [
        "O citoesqueleto é dinâmico, não uma armação imóvel."
      ],
      "check": [
        "Microtúbulos integram o fuso mitótico."
      ]
    },
    "Ribossomos": {
      "theory": [
        "Ribossomos coordenam decodificação de códons e formação de ligações peptídicas. RNA ribossômico desempenha papel catalítico; RNAs transportadores entregam aminoácidos."
      ],
      "worked": [
        "Em uma sequência de RNA mensageiro AUG-GCU-UAA, o código padrão determina início com metionina, alanina e término da tradução."
      ],
      "warnings": [
        "Códons de parada não especificam aminoácido no código genético padrão."
      ],
      "check": [
        "Ribossomos livres e ligados ao retículo possuem a mesma função básica de tradução."
      ]
    },
    "Retículo endoplasmático": {
      "theory": [
        "Retículo rugoso recebe proteínas em síntese destinadas ao sistema endomembranar ou secreção; o liso participa de síntese lipídica e armazenamento de cálcio, entre outras funções."
      ],
      "worked": [
        "A remoção ou falha de um sinal de endereçamento pode impedir a entrada de uma proteína secretória na via do retículo."
      ],
      "warnings": [
        "A presença de ribossomos explica a aparência rugosa; o retículo não sintetiza proteínas sozinho."
      ],
      "check": [
        "Proteínas de membrana frequentemente passam pelo retículo rugoso."
      ]
    },
    "Complexo de Golgi": {
      "theory": [
        "Cisternas de Golgi modificam e classificam componentes da via secretória. O tráfego entre regiões cis, mediais e trans permite maturação e distribuição de produtos."
      ],
      "worked": [
        "Hidrolases lisossômicas podem receber marcações de endereçamento durante o processamento e ser encaminhadas para compartimentos endossômicos."
      ],
      "warnings": [
        "Golgi não é local principal de síntese de polipeptídeos."
      ],
      "check": [
        "A rede trans-Golgi participa da triagem de produtos."
      ]
    },
    "Lisossomos": {
      "theory": [
        "Lisossomos contêm enzimas hidrolíticas ativas em ambiente ácido e participam da degradação de materiais endocitados e componentes celulares. A reciclagem devolve produtos ao metabolismo."
      ],
      "worked": [
        "Após endocitose, materiais podem chegar a compartimentos lisossômicos e ser degradados a unidades menores reutilizáveis."
      ],
      "warnings": [
        "Lisossomos não se destinam exclusivamente à autodestruição celular."
      ],
      "check": [
        "O pH ácido é mantido por transporte de prótons."
      ]
    },
    "Mitocôndrias": {
      "theory": [
        "Mitocôndrias possuem membrana externa, interna e matriz. A fosforilação oxidativa acopla transferência de elétrons à geração de gradiente de prótons e síntese de ATP."
      ],
      "worked": [
        "O NADH produzido em vias oxidativas fornece elétrons à cadeia respiratória; o O₂ recebe elétrons ao final da cadeia aeróbia."
      ],
      "warnings": [
        "O ciclo de Krebs não ocorre nas cristas, mas predominantemente na matriz mitocondrial."
      ],
      "check": [
        "ATP sintase utiliza a força próton-motriz."
      ]
    },
    "Cloroplastos": {
      "theory": [
        "Cloroplastos possuem estroma e sistema de tilacoides. Fotossistemas e cadeia de transporte eletrônico produzem ATP e NADPH; a assimilação de carbono envolve enzimas do ciclo de Calvin."
      ],
      "worked": [
        "A energia luminosa promove transferência eletrônica; água fornece elétrons na fotossíntese oxigênica, com liberação de O₂."
      ],
      "warnings": [
        "O carbono da matéria orgânica produzida deriva principalmente do CO₂ assimilado, não da água."
      ],
      "check": [
        "Tilacoides abrigam os complexos das reações luminosas."
      ]
    },
    "Núcleo e cromatina": {
      "theory": [
        "Cromatina consiste em DNA associado a proteínas, incluindo histonas. Organização e modificações regulatórias influenciam acessibilidade e expressão gênica."
      ],
      "worked": [
        "Nucleossomos organizam segmentos de DNA em torno de octâmeros de histonas; o grau de compactação varia entre regiões e estados celulares."
      ],
      "warnings": [
        "Cromossomos existem também fora da mitose, embora estejam menos condensados em geral."
      ],
      "check": [
        "Cromatina não é composta apenas de DNA."
      ]
    },
    "Ciclo celular": {
      "theory": [
        "O ciclo proliferativo inclui crescimento, replicação de DNA e divisão. Complexos ciclina-CDK e checkpoints coordenam eventos e respondem a danos."
      ],
      "worked": [
        "Uma célula 2n=6 e 2C de DNA em G1 apresenta 2n=6 e 4C após a replicação, antes da segregação mitótica."
      ],
      "warnings": [
        "Duplicação da quantidade de DNA não altera automaticamente a ploidia."
      ],
      "check": [
        "A fase S corresponde à replicação do DNA nuclear."
      ]
    },
    "Mitose e citocinese": {
      "theory": [
        "Mitose segrega cromossomos duplicados em núcleos-filhos; citocinese divide o citoplasma. A sequência de fases promove distribuição organizada das cromátides."
      ],
      "worked": [
        "Uma célula diploide 2n=8 produz, após mitose e citocinese normais, duas células com oito cromossomos cada; em plantas, forma-se placa celular."
      ],
      "warnings": [
        "Citocinese não é necessariamente simultânea à separação nuclear."
      ],
      "check": [
        "A separação das cromátides-irmãs ocorre na anáfase mitótica."
      ]
    }
  },
  "Genética": {
    "Genes e cromossomos": {
      "theory": [
        "Genes são regiões genômicas cuja informação contribui para produtos funcionais e processos regulados de expressão. Cromossomos organizam moléculas de DNA e proteínas; um cromossomo contém muitos genes."
      ],
      "worked": [
        "Em cromossomos homólogos, um locus pode conter variantes diferentes de um mesmo gene, herdadas de cada progenitor."
      ],
      "warnings": [
        "Um gene não corresponde necessariamente a uma única característica determinada isoladamente."
      ],
      "check": [
        "Locus é a posição de uma região genética no genoma."
      ]
    },
    "Alelos e genótipos": {
      "theory": [
        "Alelos são variantes de uma região genética; genótipo descreve a constituição genética considerada. Em um locus autossômico diploide simples, AA e aa são homozigotos, Aa é heterozigoto."
      ],
      "worked": [
        "Em cruzamento AA×aa, todos os descendentes previstos recebem um alelo A e um a, apresentando genótipo Aa."
      ],
      "warnings": [
        "Letras maiúsculas e minúsculas são convenções, não propriedades físicas dos alelos."
      ],
      "check": [
        "Em Aa, os alelos são diferentes."
      ]
    },
    "Dominância e recessividade": {
      "theory": [
        "Dominância completa descreve relação fenotípica em que o heterozigoto se assemelha ao homozigoto dominante para o caráter avaliado. Recessividade é uma relação entre variantes no contexto especificado."
      ],
      "worked": [
        "Se A determina fenótipo dominante sob condições dadas, AA e Aa apresentam esse fenótipo, enquanto aa apresenta o recessivo."
      ],
      "warnings": [
        "Dominante não significa mais comum, saudável ou vantajoso."
      ],
      "check": [
        "A frequência populacional de um alelo não é determinada apenas por sua dominância."
      ]
    },
    "Cruzamento monohíbrido": {
      "theory": [
        "O cruzamento monohíbrido acompanha a segregação de um locus. Gametas recebem um dos alelos em condições mendelianas simples; probabilidades de fecundação combinam as contribuições parentais."
      ],
      "worked": [
        "Aa×Aa gera proporção genotípica esperada 1 AA:2 Aa:1 aa. Sob dominância completa e penetrância total, a proporção fenotípica é 3:1."
      ],
      "warnings": [
        "Proporções são probabilidades, não garantia para uma família pequena."
      ],
      "check": [
        "Aa×aa fornece 50% de Aa e 50% de aa."
      ]
    },
    "DNA e nucleotídeos": {
      "theory": [
        "DNA contém desoxirribonucleotídeos com bases A, T, G e C. Fitas antiparalelas complementares associam-se por pareamento de bases e outras interações."
      ],
      "worked": [
        "Para a fita 5′-ATGC-3′, a complementar alinhada é 3′-TACG-5′; escrita de 5′ para 3′, resulta GCAT."
      ],
      "warnings": [
        "Não escreva a fita complementar sem considerar a orientação."
      ],
      "check": [
        "A e T pareiam no DNA de dupla fita convencional."
      ]
    },
    "Genes e alelos": {
      "theory": [
        "Um locus pode apresentar múltiplas variantes em uma população, embora indivíduo diploide típico possua até dois alelos em locus autossômico de cópia única."
      ],
      "worked": [
        "No sistema ABO, os alelos Iᴬ, Iᴮ e i ilustram três variantes comuns na população; um indivíduo pode ter Iᴬi, IᴬIᴮ ou outras combinações."
      ],
      "warnings": [
        "Número de alelos populacionais não equivale ao número presente em um indivíduo diploide."
      ],
      "check": [
        "Iᴬ e Iᴮ são codominantes no sistema ABO usual."
      ]
    },
    "Cromossomos homólogos": {
      "theory": [
        "Cromossomos homólogos possuem regiões correspondentes e frequentemente um exemplar de origem materna e outro paterna. Pareiam e podem recombinar na meiose I."
      ],
      "worked": [
        "Em organismo 2n=10, há cinco pares homólogos no modelo autossômico simplificado; gametas recebem cinco cromossomos após meiose normal."
      ],
      "warnings": [
        "Homólogos não são cromátides-irmãs: podem conter alelos diferentes."
      ],
      "check": [
        "Cromátides-irmãs resultam da replicação de um cromossomo."
      ]
    },
    "Genótipo e fenótipo": {
      "theory": [
        "Fenótipo corresponde a características observáveis ou mensuráveis, resultantes da constituição genética e de condições ambientais e de desenvolvimento. Penetrância e expressividade podem variar."
      ],
      "worked": [
        "Plantas de mesmo genótipo podem apresentar alturas diferentes sob disponibilidades distintas de água e nutrientes."
      ],
      "warnings": [
        "Não suponha que todo fenótipo seja determinado exclusivamente por um gene."
      ],
      "check": [
        "Ambiente pode alterar expressão fenotípica sem mudar a sequência de DNA."
      ]
    },
    "Dominância": {
      "theory": [
        "Dominância é definida pela comparação do fenótipo heterozigoto com fenótipos homozigotos. Diferentes caracteres associados ao mesmo gene podem apresentar relações distintas."
      ],
      "worked": [
        "Se AA e Aa possuem pigmentação semelhante e aa não, A é dominante para esse caráter naquelas condições."
      ],
      "warnings": [
        "Dominância não significa que o alelo recessivo esteja fisicamente ausente ou sempre inativo."
      ],
      "check": [
        "O heterozigoto carrega ambos os alelos."
      ]
    },
    "Primeira lei de Mendel": {
      "theory": [
        "A segregação dos alelos durante formação de gametas explica proporções monohíbridas. Em um heterozigoto Aa, cada alelo é transmitido com probabilidade aproximada de 1/2 sob condições mendelianas."
      ],
      "worked": [
        "No cruzamento Aa×Aa, a chance de aa é 1/2×1/2=1/4; de heterozigoto, 1/4+1/4=1/2."
      ],
      "warnings": [
        "Segregação pressupõe condições sem distorções relevantes de transmissão."
      ],
      "check": [
        "A proporção genotípica esperada é 1:2:1."
      ]
    },
    "Quadrado de Punnett": {
      "theory": [
        "O quadro de Punnett combina gametas possíveis e suas probabilidades para representar genótipos de descendentes. Frequências dependem do cruzamento e do modelo de herança."
      ],
      "worked": [
        "Em Bb×bb, organize gametas B,b e b: metade das combinações é Bb e metade bb."
      ],
      "warnings": [
        "O quadro não prevê a ordem em que filhos ou descendentes nascerão."
      ],
      "check": [
        "Em BB×bb, todos os descendentes previstos são Bb."
      ]
    },
    "Segunda lei de Mendel": {
      "theory": [
        "Assortimento independente de alelos em loci não ligados, ou aproximadamente independentes, decorre da segregação cromossômica. Para AaBb, gametas AB, Ab, aB e ab podem ocorrer em iguais proporções."
      ],
      "worked": [
        "Em AaBb×AaBb com loci independentes, P(aabb)=1/4×1/4=1/16. Sob dominância completa e ausência de epistasia, espera-se 9:3:3:1 fenotípico."
      ],
      "warnings": [
        "Genes ligados no mesmo cromossomo podem desviar dessas proporções."
      ],
      "check": [
        "Em AaBb independente, P(gameta Ab)=1/4."
      ]
    },
    "Dominância incompleta": {
      "theory": [
        "Na dominância incompleta, o heterozigoto apresenta fenótipo distinto e frequentemente intermediário aos homozigotos. A segregação dos alelos continua ocorrendo."
      ],
      "worked": [
        "Se RR produz flores vermelhas, rr brancas e Rr rosas, Rr×Rr gera proporção esperada 1 vermelha:2 rosas:1 branca."
      ],
      "warnings": [
        "O fenótipo intermediário não representa fusão irreversível dos alelos."
      ],
      "check": [
        "A proporção fenotípica F2 pode coincidir com 1:2:1."
      ]
    },
    "Codominância": {
      "theory": [
        "Na codominância, os produtos ou características associados aos dois alelos são detectáveis no heterozigoto. Não se trata necessariamente de um fenótipo intermediário."
      ],
      "worked": [
        "No sistema ABO, genótipo IᴬIᴮ expressa antígenos A e B na condição usual, produzindo fenótipo AB."
      ],
      "warnings": [
        "Não confunda codominância com dominância incompleta."
      ],
      "check": [
        "O indivíduo AB expressa ambos os antígenos usuais."
      ]
    },
    "Herança ligada ao X": {
      "theory": [
        "Genes localizados no cromossomo X apresentam padrões de transmissão associados ao sistema cromossômico sexual. Em modelos recessivos ligados ao X, indivíduos XY podem manifestar uma variante com apenas uma cópia."
      ],
      "worked": [
        "Para mãe XᴬXᵃ e pai XᴬY, metade dos filhos XY previstos recebe Xᵃ; as filhas XX recebem Xᴬ paterno, sob o modelo simples."
      ],
      "warnings": [
        "Não extrapole exemplos de segregação para diagnóstico individual; penetrância e outros fatores podem modificar fenótipos."
      ],
      "check": [
        "Um pai XY transmite seu cromossomo X às filhas XX, no modelo usual."
      ]
    },
    "Mutação genética": {
      "theory": [
        "Mutação é alteração da sequência ou organização do material genético. Pode envolver substituições, inserções, deleções ou rearranjos e apresentar efeitos neutros, prejudiciais ou benéficos conforme o contexto."
      ],
      "worked": [
        "Uma substituição em região codificadora pode gerar códon sinônimo, alterar aminoácido ou introduzir um sinal de parada, dependendo da sequência."
      ],
      "warnings": [
        "Nem toda mutação somática é transmitida aos descendentes."
      ],
      "check": [
        "Mutação é fonte de novas variantes genéticas."
      ]
    },
    "Replicação do DNA": {
      "theory": [
        "Replicação é semiconservativa: cada dupla fita resultante contém uma fita parental e uma recém-sintetizada. DNA polimerases sintetizam no sentido 5′→3′ a partir de iniciadores."
      ],
      "worked": [
        "Na forquilha, a fita líder pode ser sintetizada continuamente, enquanto a retardada é produzida em fragmentos de Okazaki posteriormente unidos."
      ],
      "warnings": [
        "As duas novas fitas não são sintetizadas em direções químicas opostas; ambas crescem 5′→3′."
      ],
      "check": [
        "Ligase participa da união de fragmentos de DNA."
      ]
    },
    "Transcrição": {
      "theory": [
        "RNA polimerase utiliza uma fita de DNA como molde e sintetiza RNA no sentido 5′→3′. Em eucariontes, muitos transcritos passam por processamento, como splicing."
      ],
      "worked": [
        "Para molde 3′-TAC GGA-5′, o RNA complementar é 5′-AUG CCU-3′, considerando a transcrição desse trecho."
      ],
      "warnings": [
        "Transcrição produz RNA, não diretamente proteína."
      ],
      "check": [
        "O RNA contém uracila em lugar de timina nas bases usuais."
      ]
    },
    "Tradução": {
      "theory": [
        "Ribossomos leem códons do RNA mensageiro e utilizam aminoacil-tRNAs para sintetizar polipeptídeos. Início, elongação e término dependem de fatores moleculares."
      ],
      "worked": [
        "No código padrão, AUG-UUU-GGC-UAA pode especificar Met–Phe–Gly, seguida de término, quando AUG é o códon de início."
      ],
      "warnings": [
        "Códon de parada não adiciona aminoácido; a leitura depende do quadro correto."
      ],
      "check": [
        "Um códon é uma sequência de três nucleotídeos."
      ]
    },
    "Biotecnologia e PCR": {
      "theory": [
        "PCR amplifica uma região de DNA delimitada por iniciadores, por ciclos de desnaturação, anelamento e extensão. Aplicações incluem pesquisa, análise genética e diagnóstico com validação apropriada."
      ],
      "worked": [
        "No modelo ideal de duplicação perfeita, uma molécula-alvo gera 2¹⁰=1024 cópias após dez ciclos. Reações reais apresentam eficiência variável e fases de saturação."
      ],
      "warnings": [
        "Amplificação não garante especificidade ou validade diagnóstica; controles são necessários."
      ],
      "check": [
        "Iniciadores determinam os limites aproximados do fragmento amplificado."
      ]
    }
  },
  "Ecologia": {
    "Indivíduo, população e comunidade": {
      "theory": [
        "Indivíduo é um organismo; população reúne indivíduos de uma espécie em área e período definidos; comunidade reúne populações de espécies distintas que coexistem e interagem."
      ],
      "worked": [
        "Todos os indivíduos de uma espécie de peixe em um lago constituem uma população; peixes, algas, plantas e outros organismos juntos integram a comunidade."
      ],
      "warnings": [
        "Ecossistema inclui fatores abióticos, ao contrário da definição usual de comunidade."
      ],
      "check": [
        "Uma população tem composição específica, não necessariamente todos os organismos de uma área."
      ]
    },
    "Cadeias alimentares": {
      "theory": [
        "Cadeias alimentares representam transferências de matéria e energia por relações tróficas. Produtores assimilam energia; consumidores obtêm matéria orgânica de outros organismos; decompositores atuam sobre resíduos e organismos mortos."
      ],
      "worked": [
        "Em capim→gafanhoto→sapo, o capim é produtor, o gafanhoto consumidor primário e o sapo consumidor secundário. As setas apontam para quem recebe energia e matéria."
      ],
      "warnings": [
        "Organismos reais podem participar de diversas cadeias e níveis tróficos."
      ],
      "check": [
        "Decompositores atuam sobre materiais de diferentes níveis."
      ]
    },
    "Fluxo de energia": {
      "theory": [
        "Energia entra em muitos ecossistemas pela fotossíntese e flui pelas relações tróficas, sendo parcialmente dissipada como calor em processos metabólicos. Eficiência trófica é variável."
      ],
      "worked": [
        "Com produção de 1000 kJ em um nível e transferência de 12% ao seguinte, este recebe 120 kJ. Uma nova transferência de 10% disponibiliza 12 kJ ao nível posterior."
      ],
      "warnings": [
        "A regra de 10% é aproximação didática, não constante universal."
      ],
      "check": [
        "Energia flui; elementos químicos podem ser reciclados."
      ]
    },
    "Ciclos biogeoquímicos": {
      "theory": [
        "Ciclos biogeoquímicos descrevem circulação de elementos entre organismos e reservatórios ambientais por processos físicos, químicos e biológicos. Taxas e reservatórios variam entre elementos."
      ],
      "worked": [
        "Carbono atmosférico é assimilado na fotossíntese e retorna por respiração, decomposição e combustão; parte permanece armazenada em sedimentos e outros reservatórios."
      ],
      "warnings": [
        "Matéria circula, mas a energia disponível não é reciclada de modo equivalente."
      ],
      "check": [
        "Microrganismos participam intensamente de ciclos de nutrientes."
      ]
    },
    "Níveis de organização": {
      "theory": [
        "Ecologia analisa processos em escalas como organismo, população, comunidade, ecossistema, paisagem e biosfera. Cada escala permite formular perguntas e medir variáveis específicas."
      ],
      "worked": [
        "Densidade de uma espécie pertence à análise populacional; produtividade primária e balanço de nutrientes são medidas frequentemente usadas em ecossistemas."
      ],
      "warnings": [
        "Não extrapole diretamente resultados de uma escala para outra sem justificar o mecanismo."
      ],
      "check": [
        "Biosfera engloba as regiões da Terra onde ocorre vida."
      ]
    },
    "Habitat e nicho": {
      "theory": [
        "Habitat é o ambiente em que um organismo vive; nicho inclui condições, recursos e interações relacionados à persistência de uma população. Nicho realizado pode diferir do potencial por interações bióticas."
      ],
      "worked": [
        "Duas aves podem viver na mesma floresta, mas explorar alimentos ou estratos diferentes, reduzindo sobreposição de nichos."
      ],
      "warnings": [
        "Nicho não é simplesmente o endereço físico da espécie."
      ],
      "check": [
        "Competição pode restringir o nicho realizado."
      ]
    },
    "Fatores bióticos e abióticos": {
      "theory": [
        "Fatores bióticos resultam de organismos e suas interações; fatores abióticos incluem temperatura, água, luminosidade, salinidade e características físico-químicas do ambiente."
      ],
      "worked": [
        "Crescimento de planta pode depender simultaneamente de luz disponível, um fator abiótico, e de herbivoria, uma interação biótica."
      ],
      "warnings": [
        "Fatores ambientais frequentemente interagem; não atribua um efeito observado automaticamente a uma única variável."
      ],
      "check": [
        "pH do solo é fator abiótico."
      ]
    },
    "Produtores e consumidores": {
      "theory": [
        "Produtores autotróficos sintetizam matéria orgânica a partir de fontes inorgânicas de carbono, usando energia luminosa ou química. Consumidores obtêm matéria orgânica de outros organismos."
      ],
      "worked": [
        "Em ecossistema aquático, fitoplâncton pode atuar como produtor; zooplâncton herbívoro como consumidor primário; peixes predadores em níveis superiores."
      ],
      "warnings": [
        "Produtor não significa organismo que cria energia do nada."
      ],
      "check": [
        "Quimioautotróficos também podem sustentar produção primária."
      ]
    },
    "Teias alimentares": {
      "theory": [
        "Teias representam redes de relações alimentares, incluindo múltiplas presas e consumidores. Alterações em uma população podem produzir efeitos diretos e indiretos em outros níveis."
      ],
      "worked": [
        "Se uma ave consome insetos herbívoros e sementes, ocupa posições tróficas diferentes conforme o alimento; a redução de predadores pode alterar a abundância de herbívoros."
      ],
      "warnings": [
        "Uma teia não prevê automaticamente a intensidade de todos os efeitos ecológicos."
      ],
      "check": [
        "Onívoros podem ocupar diferentes níveis tróficos."
      ]
    },
    "Pirâmides ecológicas": {
      "theory": [
        "Pirâmides de número, biomassa e energia representam grandezas distintas por nível trófico. A pirâmide de energia, expressa por área e tempo comparáveis, mostra redução da energia transferida entre níveis."
      ],
      "worked": [
        "Em ambiente aquático, biomassa instantânea de fitoplâncton pode ser menor que a de consumidores por sua renovação rápida, sem contrariar o fluxo de energia."
      ],
      "warnings": [
        "Não confunda biomassa acumulada com produtividade por unidade de tempo."
      ],
      "check": [
        "Pirâmides de números e biomassa podem apresentar inversões."
      ]
    },
    "Ciclo da água": {
      "theory": [
        "Evaporação, transpiração, condensação, precipitação, infiltração e escoamento conectam reservatórios hídricos. Cobertura vegetal e ocupação do solo influenciam fluxos e armazenamento."
      ],
      "worked": [
        "Uma bacia impermeabilizada tende a apresentar maior escoamento superficial e menor infiltração, dependendo de relevo, chuva e drenagem."
      ],
      "warnings": [
        "Não suponha que a água permaneça o mesmo tempo em todos os reservatórios."
      ],
      "check": [
        "Evapotranspiração inclui evaporação e transpiração."
      ]
    },
    "Ciclo do carbono": {
      "theory": [
        "Carbono circula entre atmosfera, oceanos, biosfera e geosfera. Fotossíntese fixa carbono; respiração e decomposição liberam compostos carbonados; atividades humanas alteram fluxos entre reservatórios."
      ],
      "worked": [
        "Queima de combustíveis fósseis transfere carbono de reservatórios geológicos à atmosfera, contribuindo para o aumento de CO₂ atmosférico."
      ],
      "warnings": [
        "Fluxos naturais grandes não anulam automaticamente um fluxo antropogênico líquido adicional."
      ],
      "check": [
        "Oceanos podem atuar como reservatórios de carbono."
      ]
    },
    "Ciclo do nitrogênio": {
      "theory": [
        "Fixação converte N₂ em formas biologicamente acessíveis; amonificação libera nitrogênio de matéria orgânica; nitrificação oxida amônio a nitrito e nitrato; desnitrificação pode devolver nitrogênio à atmosfera."
      ],
      "worked": [
        "Bactérias simbióticas em nódulos de leguminosas podem fixar N₂, favorecendo disponibilidade de nitrogênio no sistema."
      ],
      "warnings": [
        "A maioria das plantas não fixa diretamente N₂ atmosférico por enzimas próprias."
      ],
      "check": [
        "Nitrificação e desnitrificação são processos distintos."
      ]
    },
    "Competição": {
      "theory": [
        "Competição ocorre quando indivíduos ou espécies compartilham recursos limitantes, reduzindo desempenho relativo de participantes. Pode ser intraespecífica ou interespecífica e ocorrer por exploração ou interferência."
      ],
      "worked": [
        "Duas plantas crescendo próximas podem disputar luz, água e nutrientes; o efeito depende da disponibilidade de recursos e das características das espécies."
      ],
      "warnings": [
        "Coexistência não exclui competição, e competição não leva necessariamente à exclusão em toda condição."
      ],
      "check": [
        "Competição intraespecífica ocorre entre indivíduos da mesma espécie."
      ]
    },
    "Predação e herbivoria": {
      "theory": [
        "Predação envolve consumo de presas por predadores; herbivoria envolve consumo de tecidos ou produtos vegetais. Essas interações influenciam abundância, comportamento e seleção natural."
      ],
      "worked": [
        "A remoção de predadores pode favorecer aumento de herbívoros e redução de biomassa vegetal em certas teias, caracterizando possível cascata trófica."
      ],
      "warnings": [
        "Herbivoria não implica morte da planta inteira."
      ],
      "check": [
        "Efeitos de predadores podem ocorrer também por mudanças comportamentais das presas."
      ]
    },
    "Mutualismo": {
      "theory": [
        "Mutualismo descreve interação em que ambos os parceiros recebem benefícios nas condições consideradas. Pode ser obrigatório ou facultativo, com efeitos dependentes do ambiente."
      ],
      "worked": [
        "Micorrizas podem ampliar aquisição de nutrientes minerais pela planta enquanto o fungo recebe compostos carbonados derivados da fotossíntese."
      ],
      "warnings": [
        "Benefícios não precisam ser iguais e a relação pode mudar conforme o contexto."
      ],
      "check": [
        "Polinização animal pode beneficiar tanto planta quanto polinizador."
      ]
    },
    "Sucessão ecológica": {
      "theory": [
        "Sucessão é mudança da composição e organização de comunidades ao longo do tempo após formação de habitat ou perturbação. Colonização, interações e disponibilidade de propágulos influenciam trajetórias."
      ],
      "worked": [
        "Após incêndio que preserva solo, pode ocorrer sucessão secundária; em superfície rochosa recém-exposta sem solo desenvolvido, pode iniciar sucessão primária."
      ],
      "warnings": [
        "Sucessão não segue necessariamente uma sequência única nem termina em estado imutável."
      ],
      "check": [
        "Presença de solo desenvolvido distingue muitos casos de sucessão secundária."
      ]
    },
    "Conservação da biodiversidade": {
      "theory": [
        "Conservação busca proteger diversidade genética, espécies, habitats e processos ecológicos. Estratégias incluem proteção in situ, restauração, conectividade e conservação ex situ quando apropriada."
      ],
      "worked": [
        "Corredores ecológicos podem favorecer deslocamento e fluxo gênico entre fragmentos, mas sua efetividade depende das espécies e características da paisagem."
      ],
      "warnings": [
        "Proteger apenas uma espécie emblemática não garante proteção de todas as funções ecológicas."
      ],
      "check": [
        "Monitoramento permite avaliar resultados e ajustar estratégias de conservação."
      ]
    }
  }
};
const mathCompletionEditorial:Record<string,Record<string,DeepChapter>> = {
  "Porcentagem": {
    "Variação percentual": {
      "theory": [
        "A variação relativa compara a diferença entre valor final e inicial com o valor inicial não nulo: (Vf−Vi)/Vi×100%. O sinal indica aumento ou redução; a base de comparação deve ser declarada."
      ],
      "worked": [
        "De 80 para 100, a variação é 20/80=25%; de 100 para 80, é −20/100=−20%."
      ],
      "warnings": [
        "Variações inversas não têm necessariamente a mesma magnitude."
      ],
      "check": [
        "De 240 para 180: redução de 25%."
      ]
    },
    "Percentuais acima de 100%": {
      "theory": [
        "Uma taxa superior a 100% representa uma quantidade maior que a base quando usada para calcular uma parcela. Aumento de p% corresponde ao fator 1+p/100, distinto de calcular p% da base."
      ],
      "worked": [
        "150% de 80=1,5×80=120; aumentar 80 em 150% resulta em 80×2,5=200."
      ],
      "warnings": [
        "Confundir valor percentual com aumento percentual acrescenta ou retira uma base inteira."
      ],
      "check": [
        "250% de 40=100; aumento de 250% sobre 40 resulta em 140."
      ]
    },
    "Pontos percentuais": {
      "theory": [
        "Ponto percentual é a diferença aritmética entre duas taxas expressas em porcentagem. Variação percentual relativa usa a taxa inicial como denominador."
      ],
      "worked": [
        "Uma taxa passa de 20% para 25%: aumento de 5 pontos percentuais, ou 5/20=25% em termos relativos."
      ],
      "warnings": [
        "Não escreva aumento de 5% quando a diferença é de cinco pontos percentuais."
      ],
      "check": [
        "De 8% para 6%: queda de 2 pontos percentuais e de 25% em termos relativos."
      ]
    },
    "Juros simples": {
      "theory": [
        "Em juros simples, o juro de cada período incide sobre o capital inicial C. Com taxa decimal i por período e n períodos, J=Cin e M=C+J. Taxa e prazo devem usar períodos compatíveis."
      ],
      "worked": [
        "R$ 800 a 2% ao mês por 5 meses: J=800×0,02×5=80; M=R$ 880."
      ],
      "warnings": [
        "Não use taxa percentual inteira no lugar da taxa decimal."
      ],
      "check": [
        "R$ 500 a 3% por 4 períodos: juros de R$ 60."
      ]
    },
    "Juros compostos": {
      "theory": [
        "Em juros compostos, cada período aplica a taxa ao saldo atualizado. Para taxa fixa i, capital C e n períodos, M=C(1+i)^n e J=M−C."
      ],
      "worked": [
        "R$ 1000 a 5% por três períodos: M=1000×1,05³=R$ 1157,63 após arredondamento final."
      ],
      "warnings": [
        "Não multiplique a taxa pelo prazo para calcular o montante composto."
      ],
      "check": [
        "R$ 200 a 10% por dois períodos: M=R$ 242."
      ]
    },
    "Inflação e poder de compra": {
      "theory": [
        "Inflação mede a variação de um índice de preços em determinado intervalo. O poder de compra depende da relação entre renda nominal e nível de preços. Variação real da renda=(1+variação nominal)/(1+inflação)−1."
      ],
      "worked": [
        "Se renda aumenta 5% e preços 10%, a renda real varia 1,05/1,10−1≈−4,55%."
      ],
      "warnings": [
        "A diferença direta entre taxas é apenas aproximação; um produto isolado não mede a inflação geral."
      ],
      "check": [
        "Renda fixa e preços 25% maiores implicam poder de compra 20% menor."
      ]
    },
    "Porcentagem em gráficos": {
      "theory": [
        "Gráficos percentuais exigem identificação da base, período e escala. Em gráfico de setores, o ângulo de uma categoria corresponde a sua fração do total multiplicada por 360°."
      ],
      "worked": [
        "Uma categoria representa 30% de 500 respostas: são 150 respostas e, em gráfico de setores, 108°."
      ],
      "warnings": [
        "Percentuais de grupos com bases diferentes não devem ser somados ou promediados sem ponderação."
      ],
      "check": [
        "25% de um gráfico de setores corresponde a 90°."
      ]
    },
    "Problemas integrados": {
      "theory": [
        "Problemas com porcentagem podem combinar taxas, bases distintas e operações inversas. Organize a sequência por fatores multiplicativos e identifique o total de referência em cada etapa."
      ],
      "worked": [
        "Um produto custa R$ 300, sobe 20% e recebe desconto de 25%. Resultado=300×1,2×0,75=270; redução líquida de 10%."
      ],
      "warnings": [
        "Não some taxas sucessivas nem aplique desconto sobre uma base desatualizada."
      ],
      "check": [
        "Aumento de 25% seguido de desconto de 20% retorna ao valor original."
      ]
    }
  },
  "Frações": {
    "O que são frações?": {
      "theory": [
        "A fração a/b, com b≠0, representa uma divisão, uma medida ou uma razão. Na representação parte-todo, a unidade é dividida em b partes iguais e a indica quantas são consideradas."
      ],
      "worked": [
        "Uma barra dividida em oito partes iguais com três destacadas representa 3/8; duas barras e mais três oitavos representam 19/8."
      ],
      "warnings": [
        "Partes desiguais não podem ser contadas como frações iguais do inteiro."
      ],
      "check": [
        "Cinco partes de um total de doze partes iguais representam 5/12."
      ]
    },
    "Numerador e denominador": {
      "theory": [
        "Numerador é o termo superior de a/b; denominador indica o divisor e, na interpretação parte-todo, define o tamanho da parte unitária. O denominador deve ser diferente de zero."
      ],
      "worked": [
        "Em 7/9, o numerador é 7 e o denominador 9. Cada parte corresponde a 1/9 da unidade."
      ],
      "warnings": [
        "Numerador zero é permitido; denominador zero não é."
      ],
      "check": [
        "Em 0/5, o valor é zero."
      ]
    },
    "Leitura e representação": {
      "theory": [
        "A leitura de frações identifica numerador e denominador: meios, terços, quartos, quintos, entre outros. Uma representação gráfica exige uma unidade explicitada e partes de mesma medida."
      ],
      "worked": [
        "Para representar 5/6, divida um retângulo em seis regiões de áreas iguais e destaque cinco. A leitura é cinco sextos."
      ],
      "warnings": [
        "Regiões de formato diferente podem representar partes iguais se suas áreas forem iguais."
      ],
      "check": [
        "3/8 lê-se três oitavos."
      ]
    },
    "Frações próprias e impróprias": {
      "theory": [
        "Para frações não negativas com denominador positivo, próprias têm numerador menor que denominador; impróprias têm numerador maior ou igual. As primeiras são menores que 1; as demais são pelo menos 1."
      ],
      "worked": [
        "3/5 é própria; 7/4 é imprópria e vale 1¾; 8/8 é imprópria e representa um inteiro."
      ],
      "warnings": [
        "A classificação escolar costuma pressupor numeradores não negativos."
      ],
      "check": [
        "9/5 representa mais de uma unidade."
      ]
    },
    "Frações aparentes e inteiros": {
      "theory": [
        "Frações aparentes representam números inteiros quando o numerador é múltiplo do denominador não nulo. Qualquer inteiro k pode ser escrito como kb/b."
      ],
      "worked": [
        "12/4=3; 18/6=3. Ambas são aparentes e equivalentes ao inteiro 3."
      ],
      "warnings": [
        "Nem toda fração imprópria é aparente."
      ],
      "check": [
        "15/5 é aparente; 16/5 não é."
      ]
    },
    "Números mistos": {
      "theory": [
        "Número misto representa um inteiro somado a uma fração própria. Para converter q r/b em fração imprópria, calcule (qb+r)/b; para converter no sentido inverso, use quociente e resto."
      ],
      "worked": [
        "17/5=3 2/5, pois 17=3×5+2; 2 3/7=(14+3)/7=17/7."
      ],
      "warnings": [
        "A escrita mista indica soma, não multiplicação entre inteiro e fração."
      ],
      "check": [
        "23/6=3 5/6."
      ]
    },
    "Máximo divisor comum": {
      "theory": [
        "O MDC é o maior divisor positivo comum a dois inteiros não ambos nulos. Pode ser determinado por fatoração ou algoritmo de Euclides e utilizado para reduzir frações."
      ],
      "worked": [
        "MDC(84,126)=42; dividindo ambos os termos de 84/126 por 42, obtém-se 2/3."
      ],
      "warnings": [
        "MDC não é MMC; o primeiro ajuda a simplificar e o segundo a encontrar denominadores comuns."
      ],
      "check": [
        "MDC(18,24)=6, logo 18/24=3/4."
      ]
    },
    "Comparação com denominadores iguais": {
      "theory": [
        "Com denominadores positivos iguais, cada unidade fracionária tem o mesmo tamanho. Assim, a ordem das frações coincide com a ordem dos numeradores."
      ],
      "worked": [
        "Compare 3/11 e 8/11: 3<8, portanto 3/11<8/11."
      ],
      "warnings": [
        "A regra exige denominadores iguais e positivos."
      ],
      "check": [
        "7/13 é maior que 5/13."
      ]
    },
    "Comparação com numeradores iguais": {
      "theory": [
        "Para numerador positivo comum e denominadores positivos, a fração com menor denominador possui maior valor, pois divide a unidade em partes maiores."
      ],
      "worked": [
        "Compare 4/7 e 4/9: quatro sétimos são maiores que quatro nonos."
      ],
      "warnings": [
        "Para numerador negativo, a ordem se inverte; para numerador zero, as frações são iguais."
      ],
      "check": [
        "3/5 é maior que 3/8."
      ]
    },
    "Comparação com denominadores diferentes": {
      "theory": [
        "Para denominadores positivos, compare produtos cruzados: a/b<c/d se, e somente se, ad<bc. Também é possível obter denominador comum."
      ],
      "worked": [
        "Compare 5/6 e 7/9: 5×9=45 e 7×6=42, portanto 5/6>7/9. Com MMC 18, são 15/18 e 14/18."
      ],
      "warnings": [
        "Não compare somente numeradores ou somente denominadores quando ambos variam."
      ],
      "check": [
        "2/3 é maior que 3/5, pois 10>9."
      ]
    },
    "Frações na reta numérica": {
      "theory": [
        "Frações representam pontos na reta. Divida o intervalo de uma unidade em partes iguais segundo o denominador; frações equivalentes ocupam o mesmo ponto. Números negativos ficam à esquerda de zero."
      ],
      "worked": [
        "7/4 localiza-se entre 1 e 2, a três quartos de distância de 1. −1/2 situa-se entre −1 e 0."
      ],
      "warnings": [
        "A distância entre marcas deve manter a escala constante."
      ],
      "check": [
        "5/3 fica entre 1 e 2."
      ]
    },
    "Adição com denominadores iguais": {
      "theory": [
        "Para somar frações com denominador comum, some numeradores e mantenha o denominador: a/b+c/b=(a+c)/b. Simplifique quando possível."
      ],
      "worked": [
        "3/8+2/8=5/8; 5/12+7/12=12/12=1."
      ],
      "warnings": [
        "Somar denominadores muda a unidade de medida e fornece resultado incorreto."
      ],
      "check": [
        "4/9+2/9=6/9=2/3."
      ]
    },
    "Subtração com denominadores iguais": {
      "theory": [
        "Subtraia numeradores mantendo o denominador comum: a/b−c/b=(a−c)/b. O resultado pode ser negativo, zero ou positivo."
      ],
      "worked": [
        "7/10−3/10=4/10=2/5; 2/5−4/5=−2/5."
      ],
      "warnings": [
        "Não subtraia denominadores."
      ],
      "check": [
        "11/12−5/12=1/2."
      ]
    },
    "Mínimo múltiplo comum": {
      "theory": [
        "MMC de inteiros positivos é o menor múltiplo positivo compartilhado. Para dois inteiros positivos, MMC(a,b)=ab/MDC(a,b). Permite reescrever frações com denominador comum."
      ],
      "worked": [
        "MMC(12,18)=36. Assim, 5/12=15/36 e 7/18=14/36."
      ],
      "warnings": [
        "O produto dos denominadores é múltiplo comum, mas nem sempre o mínimo."
      ],
      "check": [
        "MMC(8,12)=24."
      ]
    },
    "Adição com denominadores diferentes": {
      "theory": [
        "Encontre denominador comum, preferencialmente MMC, converta cada fração sem alterar seu valor e some os numeradores. A regra geral é a/b+c/d=(ad+bc)/(bd)."
      ],
      "worked": [
        "3/4+5/6=9/12+10/12=19/12=1 7/12."
      ],
      "warnings": [
        "Não some as frações antes de igualar as unidades fracionárias."
      ],
      "check": [
        "2/5+1/3=11/15."
      ]
    },
    "Subtração com denominadores diferentes": {
      "theory": [
        "Converta as frações para denominador comum, subtraia numeradores na ordem dada e simplifique. Em geral a/b−c/d=(ad−bc)/(bd)."
      ],
      "worked": [
        "7/8−1/6=21/24−4/24=17/24."
      ],
      "warnings": [
        "A subtração não é comutativa; inverter a ordem troca o sinal."
      ],
      "check": [
        "5/6−1/4=7/12."
      ]
    },
    "Multiplicação de frações": {
      "theory": [
        "O produto de duas frações é o produto dos numeradores dividido pelo produto dos denominadores. Pode-se cancelar fatores comuns entre numeradores e denominadores antes da multiplicação."
      ],
      "worked": [
        "5/6×9/10=(5×9)/(6×10)=45/60=3/4."
      ],
      "warnings": [
        "Cancelamento só é válido entre fatores, não entre termos de uma soma."
      ],
      "check": [
        "4/7×21/8=3/2."
      ]
    },
    "Divisão de frações": {
      "theory": [
        "Dividir por uma fração não nula equivale a multiplicar por seu inverso: (a/b)÷(c/d)=(a/b)×(d/c), desde que b,c,d≠0."
      ],
      "worked": [
        "3/5÷9/10=3/5×10/9=2/3. Verificação: 2/3×9/10=3/5."
      ],
      "warnings": [
        "Inverta apenas o divisor, não o dividendo; divisão por zero é indefinida."
      ],
      "check": [
        "7/8÷1/4=7/2."
      ]
    },
    "Fração de uma quantidade": {
      "theory": [
        "Para determinar a/b de uma quantidade Q, calcule Q×a/b. A unidade da quantidade permanece no resultado. Em problema inverso, divida a parte conhecida pela fração não nula."
      ],
      "worked": [
        "3/5 de 80 alunos=80÷5×3=48 alunos; se 48 são 3/5 do total, o total é 48×5/3=80."
      ],
      "warnings": [
        "Identifique se a pergunta fornece a parte ou o total."
      ],
      "check": [
        "7/12 de 60=35."
      ]
    },
    "Frações e números decimais": {
      "theory": [
        "Dividir numerador pelo denominador fornece representação decimal. Fração irredutível tem decimal finito em base dez se o denominador possui apenas fatores primos 2 e 5; caso contrário, é periódica."
      ],
      "worked": [
        "7/20=0,35; 2/3=0,666…; 0,125=125/1000=1/8."
      ],
      "warnings": [
        "Arredondamento de dízima não é igualdade exata."
      ],
      "check": [
        "3/8=0,375."
      ]
    },
    "Frações e porcentagens": {
      "theory": [
        "Para transformar fração em porcentagem, multiplique seu valor por 100%; para voltar, escreva o número percentual sobre 100 e simplifique."
      ],
      "worked": [
        "7/8=0,875=87,5%; 35%=35/100=7/20."
      ],
      "warnings": [
        "Não mova a vírgula sem identificar se a entrada está em decimal ou já em porcentagem."
      ],
      "check": [
        "3/5=60%."
      ]
    },
    "Problemas e revisão final": {
      "theory": [
        "Resolva problemas identificando a unidade, a operação e a plausibilidade. Fração de quantidade usa multiplicação; comparação pode exigir denominador comum; divisão responde, entre outras situações, quantas porções cabem em uma medida."
      ],
      "worked": [
        "Uma receita precisa de 3/4 L; há 1/2 L. Faltam 1/4 L. Se cada porção utiliza 1/8 L, o volume total de 3/4 L rende seis porções."
      ],
      "warnings": [
        "Não opere frações de unidades diferentes sem converter as medidas."
      ],
      "check": [
        "Uma fita de 5/6 m perde 1/3 m: restam 1/2 m."
      ]
    }
  }
};
function norm(s:string){return s.toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();}
function getBaseDeepChapter(subject:string,topic:string,heading:string):DeepChapter|undefined{
 const key=norm(heading);
 if(norm(subject)==="enem e vestibulares"){const group=Object.entries(enemEditorial).find(([label])=>norm(label)===norm(topic))?.[1];const entry=group&&Object.entries(group).find(([label])=>norm(label)===key);if(entry)return entry[1];}
 if(norm(subject)==="ingles"){const group=Object.entries(englishEditorial).find(([label])=>norm(label)===norm(topic))?.[1];const entry=group&&Object.entries(group).find(([label])=>norm(label)===key);if(entry)return entry[1];}
 if(norm(subject)==="geografia"){const group=Object.entries(geographyEditorial).find(([label])=>norm(label)===norm(topic))?.[1];const entry=group&&Object.entries(group).find(([label])=>norm(label)===key);if(entry)return entry[1];}
 if(norm(subject)==="historia"){const group=Object.entries(historyEditorial).find(([label])=>norm(label)===norm(topic))?.[1];const entry=group&&Object.entries(group).find(([label])=>norm(label)===key);if(entry)return entry[1];}
 if(norm(subject)==="anatomia"){const group=Object.entries(anatomyEditorial).find(([label])=>norm(label)===norm(topic))?.[1];const entry=group&&Object.entries(group).find(([label])=>norm(label)===key);if(entry)return entry[1];}
 if(norm(subject)==="biologia"&&norm(topic)==="celulas"){const existing=Object.entries(cell).find(([label])=>norm(label)===key)?.[1];if(existing)return existing;}
 if(norm(subject)==="biologia"){const group=Object.entries(biologyEditorial).find(([label])=>norm(label)===norm(topic))?.[1];const entry=group&&Object.entries(group).find(([label])=>norm(label)===key);if(entry)return entry[1];}
 if(norm(subject)==="quimica"){const group=Object.entries(chemistryEditorial).find(([label])=>norm(label)===norm(topic))?.[1];const entry=group&&Object.entries(group).find(([label])=>norm(label)===key);if(entry)return entry[1];}
 if(norm(subject)==="fisica"){const group=Object.entries(physicsEditorial).find(([label])=>norm(label)===norm(topic))?.[1];const entry=group&&Object.entries(group).find(([label])=>norm(label)===key);if(entry)return entry[1];}
 if(norm(subject)==="portugues"){const group=Object.entries(portugueseCompletionEditorial).find(([label])=>norm(label)===norm(topic))?.[1];const entry=group&&Object.entries(group).find(([label])=>norm(label)===key);if(entry)return entry[1];}
 if(norm(subject)==="portugues"){const group=Object.entries(portugueseEditorial).find(([label])=>norm(label)===norm(topic))?.[1];const entry=group&&Object.entries(group).find(([label])=>norm(label)===key);if(entry)return entry[1];}
 if(norm(subject)==="matematica"){const group=Object.entries(mathCompletionEditorial).find(([label])=>norm(label)===norm(topic))?.[1];const entry=group&&Object.entries(group).find(([label])=>norm(label)===key);if(entry)return entry[1];}
 if(norm(subject)==="matematica"){const group=Object.entries(highSchoolEditorial).find(([label])=>norm(label)===norm(topic))?.[1];const entry=group&&Object.entries(group).find(([label])=>norm(label)===key);if(entry)return entry[1];}
 if(norm(subject)==="matematica"&&norm(topic)==="algebra"){const entry=Object.entries(algebraEditorial).find(([label])=>norm(label)===key);if(entry)return entry[1];}
 if(norm(subject)==="matematica"&&norm(topic)==="operacoes"){const entry=Object.entries(operationsEditorial).find(([label])=>norm(label)===key);if(entry)return entry[1];}
 if(norm(subject)==="matematica"&&norm(topic)==="funcoes"){const entry=Object.entries(functionsEditorial).find(([label])=>norm(label)===key);if(entry)return entry[1];}
 if(norm(subject)==="matematica"&&norm(topic)==="geometria"){const entry=Object.entries(geometryEditorial).find(([label])=>norm(label)===key);if(entry)return entry[1];}
 const school=schoolEditorial.find(x=>norm(x.subject)===norm(subject)&&norm(x.title)===key);
 if(school)return school.chapter;
 if(norm(subject)==="matematica"&&norm(topic).includes("porcentagem"))return Object.entries(pct).find(([label])=>norm(label)===key)?.[1];
 if(norm(subject)==="matematica"&&norm(topic)==="fracoes")return Object.entries(fractions).find(([label])=>norm(label)===key)?.[1];
 if(norm(subject)==="matematica"&&norm(topic).includes("equac"))return Object.entries(equations).find(([label])=>norm(label)===key)?.[1];
 if(norm(subject)==="biologia"&&norm(topic).includes("celul"))return Object.entries(cell).find(([label])=>norm(label)===key)?.[1];
 return undefined;
}
export function getDeepChapter(subject:string,topic:string,heading:string):DeepChapter|undefined{
 const base=getBaseDeepChapter(subject,topic,heading);
 if(norm(subject)!=="matematica")return base;
 const group=Object.entries(mathDepthSupplement).find(([label])=>norm(label)===norm(topic))?.[1];
 const supplement=group&&Object.entries(group).find(([label])=>norm(label)===norm(heading))?.[1];
 if(!supplement)return base;
 // Exact subject/topic/title editorial additions can be complete chapters in their own right.
 // The offline engine still validates density and applied examples; no generic fallback.
 if(!base)return {...supplement,warnings:[],check:[]};
 return {...base,theory:[...base.theory,...supplement.theory],worked:[...base.worked,...supplement.worked]};
}
export function richChapterCount(subject:string,topic:string,headings:string[]):number{
 return headings.filter(x=>Boolean(getDeepChapter(subject,topic,x))).length;
}
