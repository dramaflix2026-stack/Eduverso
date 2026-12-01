import type { DeepChapter } from "./booklet-rich-content";

export const mathDepthSupplement: Record<string, Record<string, Pick<DeepChapter, "theory" | "worked">>> = {
  "Frações": {
    "O que são frações?": {
      "theory": [
        "A fração a/b representa o quociente de a por b, com b diferente de zero. Na interpretação parte-todo, é indispensável definir qual unidade foi repartida e garantir partes de mesma medida. A mesma escrita pode representar porção de uma figura, razão entre grandezas ou resultado de divisão. O denominador informa a unidade fracionária: dividir um litro em cinco partes iguais produz quintos de litro. O numerador indica quantas dessas unidades são tomadas. Frações também podem ultrapassar um inteiro ou representar zero."
      ],
      "worked": [
        "Um recipiente contém três quartos de litro de água. Divida mentalmente um litro em quatro porções de 250 mL. Três dessas porções correspondem a 750 mL. Se forem adicionadas mais duas porções, teremos cinco quartos, ou 1 litro e 250 mL. Se outro recipiente tiver três quartos de dois litros, conterá 1,5 litro, embora a fração seja a mesma. Assim, compare quantidades somente depois de identificar o inteiro de referência. Desenhe dois retângulos de tamanhos diferentes, divida ambos em quatro partes iguais e destaque três. A proporção colorida será igual, mas as áreas destacadas podem diferir."
      ]
    },
    "Numerador e denominador": {
      "theory": [
        "A unidade fracionária 1/b determina o tamanho de cada parte quando o inteiro é fixo e b é positivo. Multiplicar essa unidade pelo numerador a produz a/b. A barra indica divisão, e o denominador nunca pode ser zero. Numerador zero é permitido: 0/5 representa zero. Em uma fração negativa, o sinal pode aparecer no numerador ou antes da barra, sem alterar o valor; podemos escolher denominador positivo para facilitar comparações. O numerador não indica necessariamente um número menor que o denominador."
      ],
      "worked": [
        "Uma fita de 60 cm é dividida em seis segmentos iguais. Cada sexto mede 10 cm, então quatro sextos medem 40 cm. Se a mesma fita for dividida em dez segmentos, quatro décimos medirão 24 cm. Os numeradores são iguais, mas os denominadores definem partes de tamanhos diferentes. Na escrita 8/6, contamos oito segmentos de um sexto, ultrapassando o comprimento de uma fita. O quociente é 4/3. Pratique identificar numerador, denominador e unidade de referência em 3/10 de um metro e 3/10 de um quilograma. Os números coincidem, porém as unidades e grandezas não são intercambiáveis."
      ]
    },
    "Leitura e representação": {
      "theory": [
        "A leitura verbal indica simultaneamente a quantidade de unidades fracionárias e seu tipo. Em português, denominadores pequenos possuem nomes usuais, como meios, terços, quartos e quintos; para alguns denominadores maiores, emprega-se a forma com avos. A representação pode utilizar regiões de área, segmentos de comprimento ou conjuntos de objetos, desde que cada parte corresponda à mesma unidade de medida. Uma figura dividida em regiões visualmente diferentes não representa diretamente uma fração pela simples contagem de regiões."
      ],
      "worked": [
        "Considere um retângulo de área 24 cm² dividido em seis regiões de 4 cm² cada. Quatro regiões coloridas representam quatro sextos do retângulo, ou 16 cm². Se duas regiões forem maiores que as demais, contar quatro entre seis não basta para estabelecer a fração da área. Em um conjunto de doze fichas, nove azuis representam 9/12 da quantidade de fichas, equivalente a 3/4. Desenhe uma barra com oito células iguais e destaque cinco, depois escreva cinco oitavos e 5/8. Represente o mesmo número na reta, dividindo o trecho entre zero e um em oito intervalos. As representações são diferentes, mas identificam o mesmo valor racional."
      ]
    },
    "Frações próprias e impróprias": {
      "theory": [
        "Na classificação escolar de frações não negativas com denominador positivo, uma fração própria satisfaz a<b, portanto seu valor é menor que um. Uma imprópria satisfaz a≥b, podendo ser igual ou superior a um. Uma fração aparente, cujo numerador é múltiplo do denominador, representa um inteiro e também se enquadra na categoria imprópria quando positiva e maior ou igual a um. A classificação depende do valor em relação à unidade e não do tamanho absoluto dos números. Frações negativas exigem atenção à convenção utilizada."
      ],
      "worked": [
        "Imagine caixas que comportam oito peças cada. Cinco peças representam 5/8 de uma caixa, uma fração própria. Treze peças representam 13/8 de uma caixa, uma imprópria, pois uma caixa completa utiliza oito peças e sobram cinco. Dezesseis peças correspondem a 16/8=2 caixas completas, uma fração aparente. Compare 99/100 e 7/6: apesar de o primeiro numerador ser maior, 99/100 é menor que um e 7/6 é maior. Para converter 17/5 em número misto, divida 17 por cinco: quociente três e resto dois. Obtemos 3 e 2/5. O cálculo ajuda a relacionar a classificação à quantidade de unidades completas."
      ]
    },
    "Frações aparentes e inteiros": {
      "theory": [
        "Uma fração com denominador diferente de zero representa um inteiro quando o numerador é divisível pelo denominador sem resto. Essa condição pode ser verificada por divisão euclidiana. Todo número inteiro k pode ser expresso como kb/b para qualquer inteiro b não nulo. Assim, frações aparentes continuam sendo frações válidas, mesmo quando sua representação simplificada possui denominador um. O zero também admite representações como 0/7. A existência de barra fracionária não significa que o resultado seja necessariamente uma quantidade não inteira."
      ],
      "worked": [
        "Uma escola distribui 36 folhas em pacotes de nove. O quociente 36/9 é quatro, pois cada um dos quatro pacotes contém nove folhas e não sobra nenhuma. Se fossem 38 folhas, a representação 38/9 teria quociente quatro e resto dois, portanto não seria aparente. Para escrever o inteiro sete com denominador cinco, multiplique sete por cinco e obtenha 35/5. Compare 18/6, 24/8 e 30/10: todas equivalem a três. Em uma reta, essas frações ocupam o mesmo ponto, embora suas escritas sejam diferentes. Pratique decidir se 40/8, 41/8 e 0/8 representam inteiros, justificando pelo resto da divisão."
      ]
    },
    "Números mistos": {
      "theory": [
        "A representação m e r/b descreve a soma m+r/b, com m inteiro não negativo e 0≤r<b na convenção introdutória. Converter para uma fração única exige escrever m como mb/b e adicionar r/b. O procedimento inverso utiliza divisão com quociente e resto: a=qb+r. A representação mista é útil para expressar medidas maiores que uma unidade, enquanto a fração imprópria facilita operações algébricas. Em números negativos, utilize parênteses para explicitar se o sinal se aplica ao valor completo."
      ],
      "worked": [
        "Uma receita utiliza 2 e 3/4 de xícara de farinha. Cada xícara corresponde a 4/4; duas correspondem a 8/4. Ao adicionar 3/4, obtemos 11/4. Se for necessário preparar duas receitas, multiplique 11/4 por dois, obtendo 22/4=11/2=5 e 1/2 xícaras. Trabalhar inicialmente com frações impróprias evita somar partes inteiras e fracionárias sem considerar reagrupamentos. Para converter 29/6 em número misto, identifique que 29=4×6+5, portanto o valor é 4 e 5/6. Confira voltando à forma imprópria: 4×6+5=29. Se o resto for zero, escreva apenas o inteiro. Não interprete a justaposição da parte inteira como multiplicação."
      ]
    },
    "Frações equivalentes": {
      "theory": [
        "A equivalência entre a/b e c/d, com denominadores não nulos, pode ser verificada pela igualdade ad=bc. Multiplicar ambos os termos pelo mesmo fator não nulo preserva o quociente. Esse procedimento corresponde a refinar uma partição: cada pedaço original é subdividido em igual quantidade de pedaços menores. Simplificar realiza a transformação inversa. A equivalência é uma relação de igualdade entre números racionais, não uma coincidência de numeradores ou denominadores. Ela fundamenta operações com denominadores diferentes e conversões entre representações."
      ],
      "worked": [
        "Considere duas barras de chocolate de tamanho igual. Na primeira, três de cinco partes são consumidas; na segunda, seis de dez. Cada quinto corresponde a dois décimos, portanto as quantidades consumidas coincidem. Verifique pelo produto cruzado: 3×10=30 e 5×6=30. Para encontrar uma fração equivalente a 7/12 com denominador 60, multiplique ambos os termos por cinco e obtenha 35/60. Se alguém propuser 12/17 somando cinco a ambos os termos, a igualdade não é preservada: 7×17=119 e 12×12=144. O exemplo demonstra por que a equivalência é multiplicativa e prepara o uso de denominadores comuns."
      ]
    },
    "Simplificação de frações": {
      "theory": [
        "Simplificar é produzir uma representação equivalente com números menores, dividindo numerador e denominador por um divisor comum positivo. Uma fração está na forma irredutível quando o máximo divisor comum de seus termos em valor absoluto é um. É possível simplificar por etapas ou diretamente pelo MDC. Se apenas um termo for dividido, o quociente geralmente muda. O sinal pode ser reorganizado para que o denominador fique positivo. A forma irredutível de um racional, com denominador positivo, é única."
      ],
      "worked": [
        "Uma pesquisa registra 84 respostas favoráveis entre 126 participantes. A proporção é 84/126. Divida ambos por dois, obtendo 42/63; depois por três, obtendo 14/21; por sete, obtenha 2/3. O mesmo resultado surge dividindo diretamente pelo MDC, 42. Para conferir a equivalência, calcule 84×3=252 e 126×2=252. Embora 2/3 seja mais simples de interpretar, o dado original informa o número de participantes, informação que não pode ser recuperada apenas pela fração reduzida. Em uma atividade, simplifique 45/75 e 96/144 e verifique as respostas por produtos cruzados. Não confunda reduzir a escrita com reduzir a quantidade representada."
      ]
    },
    "Máximo divisor comum": {
      "theory": [
        "O MDC de dois inteiros não ambos nulos é o maior inteiro positivo que divide ambos sem resto. Pode ser determinado por listagem de divisores, fatoração em primos ou algoritmo de Euclides. Na fatoração, use os fatores comuns com os menores expoentes. Pelo algoritmo de Euclides, o MDC de a e b é igual ao MDC de b e ao resto da divisão de a por b, até obter resto zero. O MDC auxilia tanto a simplificação quanto problemas de agrupamento em partes iguais."
      ],
      "worked": [
        "Calcule o MDC de 84 e 126. Divida 126 por 84, obtendo resto 42; divida 84 por 42, obtendo resto zero. Logo, o MDC é 42. Dividindo os termos de 84/126 por 42, obtemos 2/3. Em outra situação, existem 48 lápis e 60 borrachas para formar a maior quantidade possível de kits idênticos sem sobras. O MDC é 12; cada kit conterá quatro lápis e cinco borrachas. O problema usa divisibilidade, e não o MMC, porque a quantidade de kits deve dividir os dois estoques. Pratique calcular o MDC de 72 e 90 por fatoração e por Euclides, comparando os resultados."
      ]
    },
    "Comparação com denominadores iguais": {
      "theory": [
        "Quando duas frações possuem denominador positivo comum, ambas são múltiplos da mesma unidade fracionária. Multiplicar a desigualdade pelo denominador positivo conserva seu sentido; por isso basta comparar numeradores. A regra também funciona para numeradores negativos desde que o denominador seja positivo. Em uma aplicação parte-todo, a comparação de quantidades absolutas exige que os inteiros de referência tenham o mesmo tamanho. Uma proporção maior de um total menor pode representar menos unidades físicas."
      ],
      "worked": [
        "Duas equipes concluíram 5/12 e 9/12 de projetos de mesma extensão. Como cada doze avos corresponde à mesma quantidade de trabalho, a segunda concluiu quatro doze avos a mais, isto é, um terço do projeto. Compare agora −7/10 e −3/10 na reta: −7 é menor que −3, portanto −7/10 também é menor. Se uma turma de 24 estudantes possui 9/12 de presença e outra de 48 possui 5/12, as quantidades são 18 e 20 estudantes, respectivamente. A primeira proporção é maior, mas a segunda quantidade é maior. O exemplo distingue ordenação dos números racionais e comparação de medidas obtidas com bases diferentes."
      ]
    },
    "Comparação com numeradores iguais": {
      "theory": [
        "Para numerador positivo fixo e denominadores positivos, aumentar o denominador reduz o tamanho da unidade fracionária. Assim, a/b diminui quando b aumenta. A regra pode ser demonstrada por produtos cruzados: para comparar a/b e a/d, multiplique pelos denominadores positivos e compare ad e ab. Se o numerador for zero, ambas as frações são iguais; se for negativo, a relação se inverte em comparação com o caso positivo. Essas condições precisam ser explicitadas para evitar aplicação indevida de uma regra escolar."
      ],
      "worked": [
        "Dois estudantes receberam três partes de pizzas do mesmo tamanho. Uma pizza foi dividida em quatro fatias iguais e outra em oito. O primeiro recebe 3/4, que equivale a 6/8; o segundo recebe 3/8. A primeira quantidade é o dobro da segunda. Para comparar 5/9 e 5/12, converta para denominador 36: 20/36 e 15/36, portanto 5/9 é maior. Compare também −5/9 e −5/12: o primeiro é mais negativo e, por isso, menor. Em uma atividade, ordene 7/8, 7/10 e 7/15, justificando pela unidade fracionária ou pelo produto cruzado. A regra depende da positividade dos termos indicada no enunciado."
      ]
    },
    "Comparação com denominadores diferentes": {
      "theory": [
        "A comparação de frações pode ser realizada por denominador comum ou produtos cruzados quando ambos os denominadores são positivos. O MMC oferece uma escolha conveniente, mas qualquer múltiplo comum positivo funciona. Outra estratégia é utilizar valores de referência, como zero, meio ou um, quando permite estabelecer a ordem sem cálculos extensos. Aproximações decimais podem auxiliar, mas arredondar valores próximos pode produzir falsa igualdade. Para comparar denominadores negativos, primeiro reorganize os sinais."
      ],
      "worked": [
        "Compare 7/12 e 5/8. O MMC de doze e oito é 24; obtemos 14/24 e 15/24. Portanto, 5/8 é maior por 1/24. Pelo produto cruzado, 7×8=56 e 5×12=60, confirmando a ordem. Em outra comparação, 4/9 é menor que 1/2 porque 4×2<9; 5/9 é maior que 1/2. Assim, sabemos que 4/9<5/9 sem converter para decimal. Para ordenar 2/3, 7/10 e 3/4, utilize denominador 60: 40/60, 42/60 e 45/60. Escreva a sequência crescente e confira as diferenças entre termos vizinhos. O método estabelece relações exatas sem arredondamento."
      ]
    },
    "Frações na reta numérica": {
      "theory": [
        "A reta numérica associa cada número racional a uma posição. Para marcar a/b com b positivo, divida uma unidade de comprimento em b intervalos iguais e desloque a desses intervalos a partir de zero, respeitando o sinal. Frações equivalentes ocupam a mesma posição. O comprimento físico escolhido para representar a unidade pode variar, mas deve permanecer constante dentro da construção. O ponto zero separa valores positivos e negativos; a ordem aumenta para a direita na orientação usual."
      ],
      "worked": [
        "Desenhe uma reta em que cada unidade mede 6 cm. Para representar 5/3, subdivida cada unidade em três intervalos de 2 cm e caminhe cinco desses intervalos para a direita. O ponto ficará a 10 cm de zero, entre um e dois. Para −5/3, faça o mesmo deslocamento para a esquerda. A fração 10/6 ocupará exatamente o ponto de 5/3. Marque também 3/2, utilizando uma divisão em metades: o ponto fica a 9 cm de zero, portanto é menor que 5/3. A distância entre os dois números é 1/6 de unidade. O exercício distingue posição, distância e representação equivalente e mostra como a reta permite comparar frações de denominadores diferentes."
      ]
    },
    "Adição com denominadores iguais": {
      "theory": [
        "A soma de frações com denominador comum combina múltiplos de uma mesma unidade fracionária. Pela distributividade, a/b+c/b=(a+c)/b, para b não nulo. O denominador não se soma porque a medida de cada parte permanece inalterada. O resultado pode ser próprio, impróprio ou inteiro, e pode ser simplificado. A operação exige grandezas compatíveis: quintos de um litro e quintos de um metro não podem ser somados como medidas de mesma natureza. Quando as bases forem diferentes, converta primeiro para uma unidade comum."
      ],
      "worked": [
        "Uma pessoa percorre 3/10 de quilômetro pela manhã e 4/10 de quilômetro à tarde. A soma é 7/10 km, equivalente a 700 metros. Se percorrer mais 6/10 km, o total será 13/10 km, ou 1,3 km. O denominador continua dez, pois cada parcela é expressa em décimos de quilômetro. Em uma caixa de capacidade fixa, adicionar 5/8 e 3/8 da capacidade completa exatamente 8/8, ou uma caixa. Se os termos representam variações com sinais, 6/7+(-2/7)=4/7. Pratique resolver 5/12+9/12 e simplifique o resultado para 7/6. Confira a ordem de grandeza: a soma de duas parcelas positivas deve superar cada uma delas."
      ]
    },
    "Subtração com denominadores iguais": {
      "theory": [
        "Subtrair frações de mesmo denominador corresponde a retirar ou comparar quantidades expressas na mesma unidade fracionária. A identidade a/b−c/b=(a−c)/b decorre da distributividade. O resultado pode ser negativo quando o subtraendo supera o minuendo, mesmo que ambos sejam positivos. Em problemas de comparação, diferencie a diferença com sinal da distância absoluta entre dois valores. Também é necessário manter a unidade de referência: quantidades expressas como frações de inteiros diferentes podem exigir conversão antes da subtração."
      ],
      "worked": [
        "Um reservatório contém 11/12 de sua capacidade e perde 5/12 da mesma capacidade. Restam 6/12, ou metade. Se a capacidade total é 240 litros, a perda corresponde a 100 litros e o volume restante a 120 litros. Em um registro de saldo, 3/8−7/8=−4/8=−1/2; o sinal informa que a retirada superou a quantidade inicial no modelo numérico. Se a pergunta pedir a distância entre 3/8 e 7/8 na reta, a resposta é positiva: 1/2. Resolva 13/15−4/15 e reduza a 3/5. Verifique o cálculo somando 3/5 a 4/15, o que recupera 13/15. O exercício diferencia retirada, comparação e operação inversa."
      ]
    },
    "Mínimo múltiplo comum": {
      "theory": [
        "O MMC de dois inteiros positivos é o menor inteiro positivo divisível por ambos. Por fatoração, utilize todos os fatores primos presentes, com os maiores expoentes. Também vale MMC(a,b)=ab/MDC(a,b). Em operações de frações, o MMC fornece um denominador comum geralmente menor que o produto bruto dos denominadores, reduzindo o tamanho dos cálculos. Em problemas periódicos, o MMC pode representar o primeiro instante positivo de coincidência quando ciclos iniciam juntos e permanecem regulares."
      ],
      "worked": [
        "Para calcular MMC(18,24), fatore 18=2×3² e 24=2³×3. Escolha 2³ e 3², obtendo 72. Assim, 5/18 pode ser escrito como 20/72 e 7/24 como 21/72; a soma será 41/72. Usar denominador 432 também funcionaria, mas exigiria números maiores e simplificação posterior. Em outra situação, dois sinais fictícios repetem-se a cada 18 e 24 minutos e começam simultaneamente. A próxima coincidência ocorre após 72 minutos, desde que os ciclos não mudem. Observe a diferença em relação ao MDC, que seria seis e não representaria um múltiplo dos dois períodos. Pratique calcular o MMC de 12, 15 e 20, obtendo 60."
      ]
    },
    "Adição com denominadores diferentes": {
      "theory": [
        "Somar frações com denominadores distintos exige expressar as parcelas na mesma unidade fracionária. A escolha de um múltiplo comum permite transformar cada fração sem alterar seu valor. Para a/b+c/d, com b e d não nulos, a expressão geral é (ad+bc)/(bd). Quando existe fator comum entre os denominadores, utilizar o MMC pode simplificar a execução. O resultado deve ser reduzido quando conveniente. A soma de quantidades físicas exige ainda compatibilidade de unidades e bases de referência."
      ],
      "worked": [
        "Uma receita utiliza 2/3 de litro de leite e 3/8 de litro de outro líquido. O MMC de três e oito é 24. Reescreva as parcelas como 16/24 e 9/24; some os numeradores e obtenha 25/24 litro, ou 1 e 1/24 litro. A estimativa inicial também indica valor superior a um, pois 2/3 mais 3/8 excede a unidade. Em outro cálculo, 5/12+1/18 utiliza denominador 36: 15/36+2/36=17/36. Não some diretamente os denominadores, pois 6/30 não representa a soma dessas unidades distintas. Pratique 3/5+7/15 e converta o resultado para número misto quando apropriado. Confira por uma estimativa decimal."
      ]
    },
    "Subtração com denominadores diferentes": {
      "theory": [
        "Na subtração de frações, é necessário representar as duas parcelas em unidades fracionárias compatíveis. Para a/b−c/d, a identidade geral é (ad−bc)/(bd), com denominadores não nulos. Usar o MMC dos denominadores positivos costuma facilitar a redução. O sinal do resultado indica a ordem das parcelas: retirar uma quantidade maior produz valor negativo. A subtração não é comutativa; trocar os termos altera o sinal, exceto quando são iguais. É possível verificar o resultado mediante a adição inversa."
      ],
      "worked": [
        "Uma jarra contém 7/8 de litro e são retirados 2/3 de litro. O MMC de oito e três é 24. Converta 7/8 em 21/24 e 2/3 em 16/24. A diferença é 5/24 litro. Para conferir, some 5/24 a 16/24 e recupere 21/24, equivalente a 7/8. Em outro cenário, 3/10−4/5=3/10−8/10=−5/10=−1/2. O sinal negativo pode representar um déficit em um modelo de saldo. Se a pergunta se referir à quantidade que falta para completar determinado objetivo, identifique corretamente qual valor é maior. Pratique 11/15−3/10, usando denominador 30 e obtendo 13/30. O exemplo mostra a importância da ordem e da verificação inversa."
      ]
    },
    "Multiplicação de frações": {
      "theory": [
        "A multiplicação de números racionais segue a identidade (a/b)×(c/d)=ac/bd, com denominadores não nulos. Em situações parte-todo, multiplicar uma fração por outra pode significar selecionar uma parte de outra parte. Se os fatores estiverem entre zero e um, o produto é menor ou igual a cada fator; essa propriedade não vale para qualquer número racional. Simplificações cruzadas antes da multiplicação podem reduzir os números, pois fatores comuns no numerador e denominador se cancelam preservando o quociente."
      ],
      "worked": [
        "Uma propriedade possui 3/5 de sua área destinada ao cultivo. Em 2/3 da área cultivada são plantadas hortaliças. A parcela da área total é 3/5×2/3=6/15=2/5. Se a propriedade possui 150 hectares, isso corresponde a 60 hectares. Observe que 2/3 foi aplicado à área cultivada, não ao terreno inteiro diretamente. Em outro cálculo, 14/15×25/21 pode ser simplificado antes do produto: 14/21=2/3 e 25/15=5/3, resultando em 10/9. Como um fator supera um, o produto não precisa ser menor que ambos. Pratique calcular 7/12×18/35 e confira o resultado 3/10. Registre as unidades quando as frações representam grandezas físicas."
      ]
    },
    "Divisão de frações": {
      "theory": [
        "Dividir por um número racional não nulo equivale a multiplicar pelo seu inverso multiplicativo, porque o produto de um número pelo seu inverso é um. A operação a/b÷c/d torna-se a/b×d/c, exigindo b, c e d diferentes de zero. Dividir por uma fração menor que um pode aumentar o resultado quando o dividendo é positivo. Interprete o quociente como quantas porções de determinado tamanho cabem em uma quantidade, ou como cálculo de uma medida unitária. Não inverta automaticamente o dividendo."
      ],
      "worked": [
        "Uma garrafa contém 3/2 litro de suco, e cada copo comporta 3/8 de litro. O número de copos completos é 3/2÷3/8=3/2×8/3=4. Confira multiplicando quatro por 3/8, o que recupera 12/8=3/2 litro. Em outro exercício, 5/6÷2/3=5/6×3/2=15/12=5/4. O resultado é maior que o dividendo porque a quantidade usada como divisor é menor que um. Se uma medida de 3/4 metro representa três segmentos iguais, cada segmento mede 3/4÷3=1/4 metro. Pratique calcular 7/9÷14/15 e obtenha 5/6. Divisão por zero não é definida; o inverso de zero não existe."
      ]
    },
    "Fração de uma quantidade": {
      "theory": [
        "Para calcular a fração a/b de uma quantidade Q, multiplique Q por a/b, com b não nulo. Em contextos discretos, o resultado pode precisar ser inteiro para corresponder a objetos indivisíveis; uma fração de pessoas pode indicar valor esperado ou proporção teórica, não uma contagem física literal. Em medidas contínuas, resultados fracionários são naturais. Para recuperar o total a partir de uma parte conhecida, divida a parte pela fração correspondente, desde que ela não seja zero. Identifique se cada fração incide sobre o total original ou uma parte já selecionada."
      ],
      "worked": [
        "Uma biblioteca possui 360 livros e 5/12 são de ciências. Divida 360 por doze, obtendo 30 livros por doze avos, e multiplique por cinco: 150 livros. Se 2/5 dos livros de ciências forem de física, a quantidade será 2/5×150=60, não 144, porque a base mudou. A fração da coleção total é 5/12×2/5=1/6. Em outro problema, 48 unidades representam 3/8 de um estoque. O total é 48÷(3/8)=128. Confira calculando três oitavos de 128, que retorna 48. O exemplo diferencia encontrar uma parte, aplicar frações sucessivas e recuperar uma base desconhecida."
      ]
    },
    "Frações e números decimais": {
      "theory": [
        "Uma fração representa uma divisão e pode ser escrita em forma decimal. Na base dez, uma fração irredutível possui expansão decimal finita exatamente quando seu denominador positivo contém apenas fatores primos dois e cinco. Outros denominadores produzem dízimas periódicas. A escrita decimal finita também pode ser convertida em fração utilizando uma potência de dez no denominador e simplificando. Aproximar uma dízima não preserva necessariamente a igualdade exata. O número de casas decimais escolhido depende da finalidade da medida."
      ],
      "worked": [
        "Converta 7/20 em decimal. Multiplique numerador e denominador por cinco, obtendo 35/100=0,35. Para 3/8, multiplique ambos por 125, obtendo 375/1000=0,375. Já 2/3 produz 0,666... com repetição indefinida do seis. Escrever 0,67 fornece uma aproximação, não uma igualdade exata. Para converter 0,125 em fração, escreva 125/1000 e simplifique por 125, obtendo 1/8. Em uma compra fictícia, 3/8 de quilograma equivale a 375 gramas; a conversão de unidade exige multiplicar por mil. Pratique classificar 11/40 e 5/18 quanto à expansão decimal antes de dividir. O exemplo conecta fatoração, valor posicional e precisão numérica."
      ]
    },
    "Frações e porcentagens": {
      "theory": [
        "Porcentagem é uma forma de expressar uma razão em relação a cem. Para converter a/b em percentual, calcule (a/b)×100 e acrescente o símbolo %. Quando o denominador divide cem, a conversão pode ser feita por equivalência direta; em outros casos, use divisão ou uma razão equivalente adequada. Percentuais podem ultrapassar cem ou assumir valores negativos em contextos como variações. Uma porcentagem não informa uma quantidade absoluta sem que sua base seja conhecida. Diferencie proporção de uma quantidade e taxa de mudança."
      ],
      "worked": [
        "Em uma turma com 32 estudantes, 24 concluíram uma atividade. A fração 24/32 simplifica para 3/4, que equivale a 75/100=75%. Se outra turma possui 40 estudantes e a mesma taxa de conclusão, serão 30 estudantes. A proporção é igual, mas o total concluído não. Converta 7/20 em percentual: 7/20×100=35%. Para recuperar a fração correspondente a 12,5%, escreva 12,5/100=125/1000=1/8. Uma taxa de 150% de vinte representa trinta unidades. Em uma atividade, compare 2/3 e 65% usando valores exatos: 2/3 supera 65/100. Evite arredondar ambos para valores que escondam diferenças. O exercício integra frações, decimais e taxas."
      ]
    },
    "Problemas e revisão final": {
      "theory": [
        "Resolver problemas com frações exige definir a unidade de referência, identificar as grandezas e escolher a operação compatível com a relação descrita. Adição e subtração combinam quantidades de mesma natureza; multiplicação pode representar fração de uma parte; divisão pode determinar quantas porções cabem em um total ou recuperar uma quantidade unitária. Palavras isoladas não garantem a escolha da operação. Verifique sinais, unidades, denominadores não nulos e plausibilidade por estimativa. Resultados equivalentes podem ser expressos em forma irredutível, decimal ou número misto conforme o objetivo."
      ],
      "worked": [
        "Uma associação recebe 120 kg de alimentos. Destina 2/5 a um primeiro grupo, isto é, 48 kg. Restam 72 kg. Depois distribui 3/4 do restante, obtendo 54 kg, e ficam 18 kg. A segunda distribuição representa 54/120=9/20 do estoque inicial, e não 3/4 dele. Se os 18 kg restantes forem colocados em pacotes de 3/2 kg, a quantidade será 18÷(3/2)=12 pacotes. Confira o balanço: 48+54+18=120. Em relação ao estoque inicial, as frações 2/5+9/20+3/20 somam 8/20+9/20+3/20=1. O exemplo reúne operações e evidencia por que a base de cada fração deve ser identificada antes de calcular."
      ]
    }
  },
  "Porcentagem": {
    "Conceito de porcentagem": {
      "theory": [
        "Uma porcentagem p% expressa p/100, uma razão adimensional. O significado concreto depende da base à qual a razão se aplica. É possível representar partes de um total, taxas de ocorrência, descontos e mudanças relativas. Em cada caso, identifique o denominador conceitual antes de calcular. Percentuais de categorias mutuamente exclusivas e exaustivas somam cem, mas categorias sobrepostas podem ultrapassar essa soma. A porcentagem não deve ser confundida com o número de unidades."
      ],
      "worked": [
        "Uma fábrica inspeciona 800 peças e encontra 24 defeituosas. A taxa de defeitos é 24/800×100=3%. Em outro lote de 200 peças, uma taxa de 3% corresponde a seis peças. A proporção coincide, mas o número de defeitos difere. Se 10% das peças do primeiro lote receberem uma inspeção adicional, serão 80 peças, não 10. Para verificar o cálculo, determine quantas unidades correspondem a 1% do lote: oito; multiplique por três para recuperar 24. Em um relatório, registre quantidade, percentual e base para que a informação possa ser interpretada corretamente."
      ]
    },
    "Porcentagem e frações": {
      "theory": [
        "A representação percentual corresponde a uma fração cujo denominador é cem, mas sua forma irredutível pode possuir outros denominadores. Para converter uma taxa decimal com casas fracionárias, elimine a vírgula multiplicando numerador e denominador pela mesma potência de dez. Para converter uma fração em porcentagem, divida o numerador pelo denominador e multiplique por cem. Se a expansão decimal não termina, uma porcentagem aproximada precisa ser explicitamente indicada. A igualdade entre representações pode ser verificada por produtos cruzados."
      ],
      "worked": [
        "Converta 37,5% em fração. Escreva 37,5/100=375/1000. Simplificando ambos os termos por 125, obtemos 3/8. Para converter 7/16 em porcentagem, divida sete por dezesseis, obtendo 0,4375, e multiplique por cem: 43,75%. Já 1/3 corresponde exatamente a 33 e 1/3 por cento, e 33,33% é aproximação. Em uma caixa de 64 objetos, 43,75% correspondem a 28 objetos porque 7/16×64=28. A representação fracionária pode facilitar o cálculo quando o total é múltiplo do denominador reduzido. Confira que 28/64 simplifica novamente para 7/16."
      ]
    },
    "Porcentagem e decimais": {
      "theory": [
        "O símbolo % indica divisão por cem. Portanto, passar de uma porcentagem para o número decimal correspondente desloca a vírgula duas casas à esquerda; no sentido inverso, multiplique por cem. A regra decorre do valor posicional e não depende de a taxa ser inferior a cem. Taxas muito pequenas merecem cuidado especial: 0,2% equivale a 0,002, enquanto 0,2 equivale a 20%. Valores negativos podem representar reduções ou variações relativas em contextos apropriados."
      ],
      "worked": [
        "Uma taxa de 0,75% aplicada a R$ 4.000 corresponde a 0,0075×4.000=R$ 30. Se a taxa fosse erroneamente registrada como 0,75 em uma planilha, o resultado seria R$ 3.000, cem vezes maior. Converta também 1,25 para percentual: 1,25×100=125%. Esse número representa uma quantidade 25% acima de uma unidade de referência, e não 1,25%. Para conferir taxas em sistemas digitais, identifique se o campo espera 5 ou 0,05 para representar 5%; a convenção da interface pode variar. Pratique converter 0,004, 0,08 e 2,4 para percentuais, obtendo 0,4%, 8% e 240%."
      ]
    },
    "Cálculo de porcentagens": {
      "theory": [
        "Para encontrar p% de uma base B, use B×p/100. O resultado possui a mesma unidade da base. A decomposição de uma taxa em parcelas convenientes também funciona pela distributividade: 17% equivale a 10%+5%+2%. Quando a pergunta solicita o valor depois de uma variação, é necessário combinar a parcela calculada com o valor inicial. O valor correspondente ao percentual não é automaticamente o valor final. A precisão e o arredondamento devem respeitar a natureza da medida."
      ],
      "worked": [
        "Um equipamento custa R$ 1.250 e recebe desconto de 18%. Calcule 10%=125, 5%=62,50 e 3%=37,50; a soma é R$ 225. Pelo método decimal, 1.250×0,18=225. O preço final é R$ 1.025, não R$ 225. Se a mesma taxa incidir sobre R$ 2.500, o desconto será R$ 450, exatamente o dobro, porque a base dobrou. Em outro problema, 12,5% de 96 corresponde a um oitavo de 96, ou 12. Verifique os cálculos observando que 18% de um número positivo deve ser menor que um quinto desse número."
      ]
    },
    "Descobrir a taxa percentual": {
      "theory": [
        "Quando uma parte P está relacionada a um total B não nulo, a taxa correspondente é 100×P/B. Numerador e denominador devem representar grandezas compatíveis, com unidades iguais ou previamente convertidas. Para taxas de mudança, utilize a diferença entre valor final e inicial como numerador e o valor inicial como denominador. Uma taxa de participação e uma taxa de crescimento são conceitos distintos. Se a base for zero, a divisão não é definida e a taxa relativa usual não pode ser calculada."
      ],
      "worked": [
        "Uma loja recebeu 240 pedidos e 18 foram devolvidos. A taxa de devolução é 18/240×100=7,5%. Se no mês seguinte ocorrerem 24 devoluções em 400 pedidos, a taxa será 6%, embora o número absoluto de devoluções tenha aumentado. A diferença entre as taxas é −1,5 ponto percentual, e a variação relativa da taxa é (6−7,5)/7,5=−20%. Para recuperar uma contagem, aplique a taxa à base correspondente. Em outra situação, um estudante obtém 36 pontos de 48 possíveis; seu aproveitamento é 75%. Não utilize o total de questões como denominador se elas tiverem pontuações diferentes e o indicador solicitado for a nota."
      ]
    },
    "Descobrir o valor total": {
      "theory": [
        "Se P representa p% de um total B e p não é zero, a identidade P=(p/100)B pode ser invertida: B=P/(p/100). O cálculo recupera a base, não a diferença entre o total e a parte. Caso seja conhecido o preço após desconto, a taxa que relaciona preço final e original é a parcela restante, e não o desconto. Quando o percentual informado está arredondado, o total reconstruído pode ser apenas uma estimativa. Em problemas discretos, verifique se o valor calculado é compatível com contagens inteiras."
      ],
      "worked": [
        "Uma associação informa que 84 participantes correspondem a 35% do total. Divida 84 por 0,35, obtendo 240 participantes. Confira multiplicando 240×0,35=84. Em uma promoção, um produto vendido por R$ 180 recebeu desconto de 25%. Como o preço final corresponde a 75% do original, divida 180 por 0,75: o valor inicial era R$ 240. Dividir 180 por 0,25 seria tratar indevidamente o preço final como valor do desconto. Em outro caso, 12% de um orçamento equivalem a R$ 540, portanto o total é R$ 4.500. Identifique sempre qual parcela representa o valor conhecido antes de inverter a relação."
      ]
    },
    "Descontos simples": {
      "theory": [
        "Um desconto de taxa d sobre um preço original P reduz esse preço em P×d, com d expresso em decimal. O preço final é P(1−d). Para descontos convencionais entre zero e cem por cento, o fator restante está entre zero e um. A taxa pode incidir apenas sobre parte de uma compra, conforme o enunciado. Frete, tributos e taxas adicionais não devem ser descontados automaticamente quando não fazem parte da base. Comparações de promoções exigem conhecer o preço de referência."
      ],
      "worked": [
        "Uma compra possui dois produtos de R$ 200 e R$ 120. O primeiro recebe 15% de desconto, o segundo permanece sem desconto e o frete custa R$ 20. A redução é 200×0,15=30. O total final é 170+120+20=R$ 310. Aplicar 15% aos R$ 340 iniciais produziria R$ 289, um resultado incompatível com as condições. Em outro exemplo, um preço de R$ 500 cai para R$ 425; o desconto absoluto é R$ 75 e a taxa é 75/500=15%. Confira que 425/500=0,85. Esse fator indica a parcela mantida, não a taxa de desconto."
      ]
    },
    "Acréscimos simples": {
      "theory": [
        "Um acréscimo de taxa i transforma uma base B em B(1+i), pois o total inclui a parcela original mais o aumento calculado sobre ela. A taxa deve ser convertida para decimal. O acréscimo absoluto é Bi, enquanto a razão final/inicial corresponde ao fator multiplicativo. Em uma composição de preço, identifique quais itens integram a base. Para recuperar o valor inicial, divida pelo fator, em vez de subtrair a mesma taxa sobre o novo valor."
      ],
      "worked": [
        "Um serviço custa R$ 350 e sofre acréscimo de 8%. A parcela adicionada é 350×0,08=28; o total passa a R$ 378. Se o valor final conhecido for R$ 378 após esse acréscimo, o original é 378/1,08=350. Subtrair 8% de R$ 378 resultaria em R$ 347,76, porque a base usada seria maior. Em outra situação, uma conta contém R$ 80 de consumo e uma taxa fixa de R$ 10; o enunciado aplica acréscimo de 5% apenas ao consumo. O total é 80×1,05+10=R$ 94. Confira a diferença entre valor adicional e valor atualizado."
      ]
    },
    "Aumentos sucessivos": {
      "theory": [
        "Variações percentuais aplicadas sequencialmente atuam sobre valores atualizados. Para aumentos de taxas a e b, expressas em decimal, o fator acumulado é (1+a)(1+b)=1+a+b+ab. O termo ab representa o efeito do segundo aumento sobre a parcela produzida pelo primeiro. A taxa acumulada é obtida subtraindo um do produto dos fatores. Somar taxas só é apropriado quando as parcelas são calculadas independentemente sobre a mesma base. Essa distinção também aparece em índices e séries de crescimento."
      ],
      "worked": [
        "Um salário hipotético de R$ 2.000 recebe primeiro aumento de 10% e depois de 5%. Após o primeiro, vale R$ 2.200; após o segundo, R$ 2.310. O aumento acumulado é R$ 310, equivalente a 15,5% do valor inicial. Somar 10%+5%=15% produziria R$ 2.300, dez reais a menos. Pela forma direta, 2.000×1,10×1,05=2.310. Em um índice que inicia em 100 e cresce 20% em dois períodos consecutivos, o resultado é 144, correspondendo a 44% acumulados. Compare esse modelo com dois acréscimos de 20 unidades calculados sobre o índice original, que resultariam em 140."
      ]
    },
    "Descontos sucessivos": {
      "theory": [
        "Descontos sucessivos utilizam os fatores restantes de cada etapa. Para taxas d1 e d2, a parcela final é (1−d1)(1−d2), e a taxa efetiva de desconto é 1 menos esse produto. Dois descontos de mesma taxa não equivalem ao dobro da taxa, porque o segundo desconto incide sobre uma base reduzida. Se houver um acréscimo após desconto, o fator de aumento também deve ser multiplicado. Verifique as condições da promoção, pois valores fixos e percentuais podem obedecer a ordens diferentes."
      ],
      "worked": [
        "Um produto de R$ 480 recebe desconto de 25% e depois mais 10% sobre o preço reduzido. O primeiro fator é 0,75 e o segundo, 0,90. O preço final é 480×0,75×0,90=R$ 324. A redução total é R$ 156, equivalente a 32,5%, não 35%. Se fossem dois descontos calculados separadamente sobre o preço original, a redução seria R$ 168. Em outro caso, um desconto de 20% seguido de aumento de 20% resulta em fator 0,8×1,2=0,96, isto é, redução líquida de 4%. O exemplo demonstra que taxas de sinais opostos não se cancelam quando as bases mudam."
      ]
    },
    "Variação percentual": {
      "theory": [
        "A variação percentual compara uma diferença com o valor inicial não nulo. Para bases positivas, (Vf−Vi)/Vi×100 produz valor positivo quando há aumento e negativo quando há redução. A razão Vf/Vi indica o fator multiplicativo. Mudanças inversas geralmente possuem percentuais diferentes, pois o denominador se altera. Uma série pode ser analisada por variações entre períodos consecutivos ou em relação a uma base fixa. Declare o intervalo e a referência antes de interpretar os resultados."
      ],
      "worked": [
        "Uma produção passa de 320 para 400 unidades. O aumento absoluto é 80 e a taxa é 80/320=25%. Se posteriormente retorna a 320, a redução é 80/400=20%. As duas mudanças se anulam em unidades absolutas, mas não em taxas, porque as bases são diferentes. O produto dos fatores 1,25×0,80=1 confirma retorno ao valor original. Em outro exemplo, uma despesa cresce de R$ 150 para R$ 180: variação de 20%. Se o objetivo é reduzir o novo valor para R$ 150, o desconto necessário é 30/180, aproximadamente 16,67%. Não trate a variação relativa como simples diferença entre os valores."
      ]
    },
    "Percentuais acima de 100%": {
      "theory": [
        "Uma taxa superior a 100% representa mais de uma unidade de referência. Por exemplo, 175% de uma base corresponde a 1,75 vezes essa base. Entretanto, dizer que um valor é 175% do inicial não equivale a dizer que cresceu 175%: no primeiro caso, o crescimento é 75%; no segundo, o valor final corresponde a 275% do inicial. Percentuais acima de cem podem ocorrer em comparações de produção, metas e índices, mas uma participação de uma parte dentro de um total não negativo normalmente não ultrapassa cem."
      ],
      "worked": [
        "Uma equipe tinha meta de produzir 80 unidades e produziu 120. O cumprimento da meta é 120/80×100=150%. A produção excedeu a meta em 40 unidades, ou 50% da meta. Se uma fábrica aumenta sua produção em 150% sobre uma base de 80, o valor final será 80×2,5=200. Compare as duas frases e observe a diferença de 80 unidades entre os resultados. Em um orçamento, uma despesa de R$ 240 equivale a 120% de uma previsão de R$ 200, ou seja, superou a previsão em 20%. Registre se a questão pede nível relativo ou crescimento."
      ]
    },
    "Pontos percentuais": {
      "theory": [
        "Pontos percentuais medem a diferença absoluta entre duas taxas expressas em porcentagem. A variação relativa de uma taxa utiliza a taxa inicial como denominador e responde a uma pergunta distinta. Se uma taxa passa de a% para b%, a diferença é b−a pontos percentuais; a variação relativa é (b−a)/a×100%, se a não for zero. A comparação de taxas também exige verificar se os indicadores foram calculados com definições e populações de referência compatíveis."
      ],
      "worked": [
        "Uma pesquisa registra taxa de participação de 40% e, em outra data, 50%. O aumento é de dez pontos percentuais. Em termos relativos, a taxa cresceu 10/40=25%. Se as bases forem 1.000 e 600 pessoas, as participações representam 400 e 300 pessoas, respectivamente. Assim, a taxa aumentou apesar de o número absoluto ter diminuído. Em outro exemplo, uma taxa de erro cai de 8% para 6%: redução de dois pontos percentuais e de 25% em relação à taxa inicial. Informe ambas as medidas quando pertinente e não atribua mudanças na contagem sem conhecer o tamanho da população."
      ]
    },
    "Juros simples": {
      "theory": [
        "No regime de juros simples, a parcela de juros de cada período é calculada sobre o capital inicial C, com taxa periódica i. Para t períodos, J=Cit e o montante é M=C(1+it). A taxa e o tempo precisam utilizar a mesma unidade. A taxa anual proporcional em juros simples pode ser obtida multiplicando a taxa mensal por doze no modelo correspondente. Pagamentos intermediários, tarifas e condições reais de contratos podem alterar o cálculo; os exemplos pressupõem ausência dessas complicações."
      ],
      "worked": [
        "Um empréstimo hipotético de R$ 1.800 é contratado a juros simples de 1,5% ao mês por oito meses, sem pagamentos intermediários. Os juros mensais são 1.800×0,015=27. Em oito meses, J=216; o montante é R$ 2.016. Se o prazo dobrar para dezesseis meses com a mesma taxa, os juros também dobrarão para R$ 432. Para descobrir a taxa mensal de uma aplicação de R$ 2.000 que produz R$ 180 de juros simples em seis meses, calcule 180/(2.000×6)=0,015, ou 1,5%. O exemplo distingue juros acumulados de montante e explicita a unidade temporal."
      ]
    },
    "Juros compostos": {
      "theory": [
        "Em juros compostos, o saldo é atualizado multiplicativamente a cada período: M=C(1+i)^t. O montante de um período torna-se base do seguinte, e os juros acumulados são M−C. Taxas equivalentes em períodos diferentes devem preservar o mesmo fator acumulado; por isso, não se converte automaticamente uma taxa mensal composta em anual apenas multiplicando por doze. Os exemplos supõem taxa constante, capital inicial único e ausência de movimentações intermediárias. Arredondamentos monetários podem modificar centavos conforme a regra contratual."
      ],
      "worked": [
        "Uma aplicação fictícia de R$ 2.000 rende 2% ao mês por três meses. Após o primeiro, o saldo é R$ 2.040; após o segundo, R$ 2.080,80; após o terceiro, R$ 2.122,416, aproximadamente R$ 2.122,42. Os juros acumulados são R$ 122,42, ligeiramente superiores aos R$ 120 do regime simples com as mesmas condições. O fator 1,02³=1,061208 representa aumento acumulado de 6,1208%. Para calcular a taxa equivalente em dois meses, use 1,02²−1=4,04%. Não confunda a taxa de 2% por período com o rendimento total do intervalo."
      ]
    },
    "Inflação e poder de compra": {
      "theory": [
        "A inflação representa aumento de um índice de preços, construído a partir de metodologia e conjunto de bens e serviços definidos. A experiência individual pode diferir do índice agregado conforme hábitos de consumo. Para comparar variação nominal de renda e poder de compra, divida o fator de crescimento da renda pelo fator de aumento dos preços. A diferença simples entre taxas pode ser uma aproximação, mas não é a relação exata. Deflação significa redução do índice de preços, enquanto desinflação indica desaceleração da taxa de inflação."
      ],
      "worked": [
        "Uma renda hipotética aumenta de R$ 2.000 para R$ 2.100, crescimento nominal de 5%. No mesmo período, um índice de preços cresce 10%. O fator de poder de compra é 1,05/1,10≈0,9545, correspondente a redução real de aproximadamente 4,55%. Se a renda anterior comprava cem unidades de um bem com preço de R$ 20, o novo preço de R$ 22 permite comprar cerca de 95,45 unidades em um modelo de quantidade contínua. A perda não é exatamente 5%. Em outro caso, renda e preços crescem ambos 8%; o fator real é 1,08/1,08=1, indicando poder de compra constante para o índice adotado."
      ]
    },
    "Porcentagem em gráficos": {
      "theory": [
        "Gráficos de setores e barras podem representar percentuais, mas a interpretação depende do denominador e das categorias. Em um gráfico de setores, categorias mutuamente exclusivas e exaustivas devem ocupar uma volta completa; cada percentual corresponde a p×3,6 graus. Diferenças de arredondamento podem fazer valores exibidos somarem pouco mais ou menos que cem. Em gráficos de barras, eixos truncados podem ampliar visualmente pequenas diferenças. Compare indicadores com escalas compatíveis e observe se respostas múltiplas foram permitidas."
      ],
      "worked": [
        "Uma escola pesquisa 240 estudantes sobre uma atividade preferida, com uma escolha por pessoa. Se 40% escolhem esportes, 35% música e 25% teatro, as contagens são 96, 84 e 60. Em um gráfico de setores, os ângulos correspondem a 144°, 126° e 90°, totalizando 360°. Em outra pesquisa, cada pessoa pode selecionar várias atividades; os percentuais podem somar mais de cem, sem erro, porque as categorias se sobrepõem. Para comparar escolas com tamanhos diferentes, analise proporções e números absolutos separadamente. Se um gráfico apresenta 55% e 60%, a diferença é cinco pontos percentuais, não necessariamente um aumento relativo de 5%."
      ]
    },
    "Problemas integrados": {
      "theory": [
        "Problemas com porcentagem podem exigir etapas de cálculo, identificação de bases distintas, recuperação de valores originais e comparação de fatores. Organize cada transformação em uma sequência com a base, a taxa e o resultado. Taxas sucessivas devem ser multiplicadas como fatores quando atuam sobre valores atualizados. Taxas calculadas sobre bases independentes podem ser combinadas mediante soma das parcelas correspondentes. Verifique se a pergunta solicita o valor final, a variação absoluta, a variação percentual ou a participação em um total. Arredonde apenas quando necessário."
      ],
      "worked": [
        "Uma loja compra um produto por R$ 200 e estabelece preço com acréscimo de 40% sobre o custo: R$ 280. Em uma promoção, aplica desconto de 15% sobre o preço de venda, resultando em R$ 238. O ganho bruto por unidade, desconsiderados outros custos, é R$ 38, equivalente a 19% do custo. A margem sobre o preço final é 38/238≈15,97%. Essas duas taxas não são iguais, pois possuem denominadores diferentes. Se uma tarifa de 5% incidir sobre o preço final, a tarifa será R$ 11,90 e o recebimento líquido R$ 226,10. O resultado após o custo será R$ 26,10. Confira cada etapa e identifique a base utilizada."
      ]
    }
  },
  "Álgebra": {
    "Expressões algébricas": {
      "theory": [
        "Uma expressão pode modelar custo, comprimento ou quantidade sem especificar um único valor. Ao escrever C=12n+8, o coeficiente 12 representa um custo por unidade e o termo 8 representa uma parcela fixa. A letra n precisa respeitar o contexto: para uma contagem de produtos, somente inteiros não negativos fazem sentido. Expressões equivalentes não precisam ter a mesma aparência; a distributividade permite transformar a escrita mantendo o valor para cada entrada admissível."
      ],
      "worked": [
        "Uma gráfica cobra R$ 8 de preparação e R$ 12 por exemplar. Para cinco exemplares, substitua n por 5 em 12n+8: multiplique 12 por 5, obtendo 60, depois some 8, chegando a R$ 68. Para dez exemplares o total é R$ 128, não R$ 136, pois a preparação não dobra. Compare com 4(3n+2), que produz exatamente a mesma expressão. A escrita 12(n+8), entretanto, multiplica indevidamente a parcela fixa."
      ]
    },
    "Variáveis e constantes": {
      "theory": [
        "O papel de uma letra depende da situação. Em A=bh, a área varia quando a base ou altura muda; se a altura é mantida em 4 cm, ela funciona como parâmetro fixo e A=4b. Uma constante não é necessariamente um número escrito: π é uma constante, apesar de ser representada por uma letra. Uma incógnita é um valor que se pretende determinar em uma relação, enquanto uma variável pode representar diversos valores permitidos."
      ],
      "worked": [
        "Um reservatório contém inicialmente 30 litros e recebe 6 litros por minuto. O modelo V=30+6t tem t como variável, 30 como volume inicial e 6 como taxa constante. Aos sete minutos, V=30+42=72 litros. Se o tanque comporta 90 litros, a expressão só descreve o enchimento até t=10, quando chega a 90. Assim, identificar constantes e variáveis também ajuda a perceber os limites do modelo e as unidades que precisam acompanhar os números."
      ]
    },
    "Termos e coeficientes": {
      "theory": [
        "Em um polinômio, os termos são separados por adição ou subtração no nível principal da expressão; sinais internos a parênteses não fazem automaticamente parte dessa separação. O coeficiente inclui seu sinal: em −4x², ele é −4, e não 4. O termo x equivale a 1x, enquanto −x equivale a −1x. A parte literal inclui as letras e seus expoentes, o que permite distinguir termos que podem ser reunidos daqueles que devem permanecer separados."
      ],
      "worked": [
        "Considere 6a²−3a+8. Há três termos, com coeficientes 6, −3 e 8; o último é constante. Para a=2, calcule 6·4−3·2+8=24−6+8=26. Se adicionarmos −2a²+5a−1, reunimos os termos de mesma parte literal e obtemos 4a²+2a+7. Substituindo a=2, o resultado é 27, igual à soma das duas expressões originais, 26+1. Essa conferência distingue manipulação simbólica de mera troca de números."
      ]
    },
    "Termos semelhantes": {
      "theory": [
        "Termos semelhantes podem ser somados porque compartilham o mesmo fator literal. A igualdade 3x+5x=(3+5)x vale pela propriedade distributiva em sentido inverso. Em várias variáveis, 2ab e −7ba são semelhantes devido à comutatividade da multiplicação; já ab² e a²b não são. Ao reunir termos, mantenha a parte literal intacta e opere somente sobre os coeficientes, considerando os sinais. A redução torna mais fácil avaliar expressões e resolver equações posteriores."
      ],
      "worked": [
        "Um terreno é dividido em três faixas com áreas 4x, 7x e 2x² metros quadrados. A área total é 11x+2x², não 13x². Para x=3, as parcelas são 12, 21 e 18, totalizando 51. A expressão reduzida dá 33+18=51. Se uma faixa de área x for removida, resta 10x+2x². Note que a simplificação não é uma aproximação: as expressões permanecem equivalentes para todo x admissível."
      ]
    },
    "Propriedade distributiva": {
      "theory": [
        "A distributividade liga multiplicação e adição: a(b+c)=ab+ac e a(b−c)=ab−ac. O fator externo atua sobre todos os termos, inclusive quando há mais de duas parcelas. Quando o fator é negativo, cada produto deve respeitar a regra de sinais. Em sentido inverso, ab+ac=a(b+c) identifica um fator comum e prepara a fatoração. Esse princípio não permite distribuir automaticamente uma potência sobre uma soma: (a+b)² contém também o termo 2ab."
      ],
      "worked": [
        "Uma compra tem três kits, cada um com uma peça de preço x e acessórios de R$ 4 e R$ 6. O custo é 3(x+4+6)=3x+12+18=3x+30. Para x=20, ambas as formas dão R$ 90. Em −2(3x−5), o resultado é −6x+10, pois o produto de dois negativos é positivo. Confira com x=2: a expressão original vale −2(6−5)=−2, e a expandida vale −12+10=−2."
      ]
    },
    "Potências algébricas": {
      "theory": [
        "A potência indica multiplicação repetida da base inteira. Em (3x)², o expoente atua sobre 3 e x, produzindo 9x²; em 3x², apenas x está elevado ao quadrado. Ao multiplicar potências de mesma base, somam-se os expoentes; ao dividir, subtraem-se, desde que o divisor seja diferente de zero. A potência de uma potência multiplica os expoentes. O expoente zero produz 1 para bases não nulas, restrição que precisa ser mantida nas expressões simplificadas."
      ],
      "worked": [
        "Simplifique (2a³)²·a: primeiro eleve 2 ao quadrado e multiplique 3 por 2, obtendo 4a⁶; depois some o expoente 1 de a, chegando a 4a⁷. Para a=2, isso vale 512. O cálculo original também dá (2·8)²·2=512. Já (a+2)² não é a²+4: ao multiplicar os dois fatores, surge 4a. Quando a=3, a expressão completa vale 25, enquanto a²+4 vale 13."
      ]
    },
    "Equações do primeiro grau": {
      "theory": [
        "Uma equação estabelece igualdade entre duas expressões. Resolver significa identificar os valores da incógnita que tornam a igualdade verdadeira. Em uma equação linear ax+b=c, com a diferente de zero, operações iguais nos dois membros preservam as soluções. A ideia não é simplesmente trocar o sinal de um termo ao mudar de lado, mas realizar a operação inversa em ambos os membros. Se o coeficiente da incógnita for zero, pode haver uma identidade ou uma contradição, conforme as constantes."
      ],
      "worked": [
        "Uma assinatura cobra R$ 24 fixos e R$ 8 por serviço. Uma fatura de R$ 80 corresponde à equação 24+8x=80. Subtraia 24 de ambos os lados, obtendo 8x=56, e divida ambos por 8: x=7. Verifique 24+8·7=80. Se a fatura fosse R$ 81, a solução algébrica seria 57/8, mas uma contagem de serviços inteiros não aceitaria esse valor. A interpretação exige conferir o domínio além de verificar a igualdade."
      ]
    },
    "Equações com multiplicação": {
      "theory": [
        "Quando a incógnita é multiplicada por um fator conhecido não nulo, a divisão pelo mesmo fator nos dois membros isola a variável. Se o coeficiente for negativo, a divisão conserva a igualdade, diferentemente das desigualdades. É importante distinguir ax=b de x+a=b: a operação inversa é escolhida pela estrutura da expressão. Em equações com coeficiente fracionário, dividir por uma fração não nula equivale a multiplicar por seu inverso."
      ],
      "worked": [
        "Três caixas idênticas pesam juntas 22,5 kg. Se x é a massa de cada caixa, 3x=22,5, então x=7,5 kg. Verifique multiplicando 7,5 por 3. Agora considere −4x=18: divida os dois lados por −4 e obtenha x=−4,5. Para (2/3)x=10, multiplique ambos os lados por 3/2, encontrando x=15. Não se pode dividir por zero; uma equação como 0x=10 não admite solução em números reais."
      ]
    },
    "Equações com parênteses": {
      "theory": [
        "Parênteses agrupam operações e podem ser removidos por distributividade, desde que o fator externo multiplique todos os termos. Em algumas equações, dividir ambos os membros primeiro é mais econômico do que expandir. A escolha depende da estrutura, mas os dois métodos preservam a igualdade quando válidos. Se houver incógnitas dos dois lados, reúna os termos literais em um membro e as constantes no outro, mantendo atenção a sinais negativos."
      ],
      "worked": [
        "Resolva 3(x−2)=2x+7. Distribua o 3: 3x−6=2x+7. Subtraia 2x dos dois lados e some 6, chegando a x=13. Verifique: 3(13−2)=33 e 2·13+7=33. Na equação 5(x+4)=35, é mais rápido dividir primeiro por 5, obtendo x+4=7 e x=3. Expandir 5x+20=35 também funciona. Compare as etapas e escolha o método com menos operações, sem omitir a verificação."
      ]
    },
    "Equações com frações": {
      "theory": [
        "As frações podem ser eliminadas multiplicando todos os termos dos dois membros por um múltiplo comum não nulo dos denominadores. Se os denominadores são numéricos, o mínimo múltiplo comum costuma reduzir os cálculos. Quando uma incógnita aparece no denominador, determine antes os valores proibidos; multiplicar por uma expressão que pode zerar exige verificar a solução no domínio original. Somar frações requer denominador comum, e cancelar fatores não significa cancelar parcelas de uma soma."
      ],
      "worked": [
        "Resolva x/3+x/4=7. Multiplique a igualdade inteira por 12: 4x+3x=84, logo 7x=84 e x=12. Verifique 12/3+12/4=4+3=7. Para (x−1)/5=3/2, multiplique por 10, obtendo 2(x−1)=15, então x=8,5. Já 6/(x−2)=3 exige x diferente de 2; a multiplicação conduz a 6=3(x−2) e x=4, que satisfaz a restrição."
      ]
    },
    "Inequações": {
      "theory": [
        "Uma inequação compara expressões usando relações como maior ou menor. Sua solução geralmente é um conjunto de valores, não apenas um número. Somar ou subtrair a mesma quantidade nos dois membros preserva o sentido; multiplicar ou dividir por um número negativo inverte a desigualdade. Em problemas práticos, combine o intervalo encontrado com restrições de domínio, como quantidades inteiras. O símbolo de igualdade associado à desigualdade determina se o extremo pertence ou não ao conjunto solução."
      ],
      "worked": [
        "Uma pessoa dispõe de R$ 100 e precisa reservar R$ 16 de transporte. Cada ingresso custa R$ 12. A condição 16+12n≤100 implica 12n≤84 e n≤7; como n é inteiro não negativo, pode comprar até sete ingressos. Em −3x>9, dividir por −3 dá x<−3. Teste x=−4: o produto vale 12, maior que 9; x=0 não serve. Essa substituição ajuda a identificar inversões esquecidas."
      ]
    },
    "Sistemas lineares": {
      "theory": [
        "Um sistema linear reúne equações que precisam ser satisfeitas simultaneamente. Cada equação com duas incógnitas pode representar uma reta no plano, e a solução corresponde à interseção das retas. Retas distintas paralelas não produzem solução; retas coincidentes produzem infinitas soluções. Substituição é conveniente quando uma variável já está isolada; eliminação combina equações para cancelar um coeficiente. Operações sobre uma equação devem preservar suas soluções e a interpretação das unidades."
      ],
      "worked": [
        "Uma cantina vendeu 12 lanches, entre sanduíches de R$ 8 e sucos de R$ 4, arrecadando R$ 72. Se s e j são as quantidades, s+j=12 e 8s+4j=72. Multiplique a primeira por 4: 4s+4j=48. Subtraia da segunda e obtenha 4s=24, logo s=6 e j=6. Confira a contagem e a receita: 6+6=12 e 48+24=72. Uma solução negativa seria incompatível com esse contexto."
      ]
    },
    "Produtos notáveis": {
      "theory": [
        "Produtos notáveis são identidades algébricas úteis porque aparecem repetidamente na expansão e fatoração. O quadrado da soma resulta de (a+b)(a+b), produzindo a²+2ab+b². O quadrado da diferença contém −2ab, mas o último termo continua positivo. O produto da soma pela diferença elimina os termos cruzados e resulta em a²−b². Essas relações valem para números reais e podem ser verificadas distribuindo cada fator. Não confunda o quadrado de uma soma com a soma dos quadrados."
      ],
      "worked": [
        "Para calcular 49² mentalmente, escreva (50−1)²=2500−100+1=2401. Já 48·52=(50−2)(50+2)=2500−4=2496. Em uma aplicação geométrica, um quadrado de lado x+3 tem área x²+6x+9: o termo intermediário corresponde a dois retângulos de lados x e 3. Para x=4, a área é 49; a soma isolada x²+9 seria 25, omitindo os dois retângulos."
      ]
    },
    "Fatoração por evidência": {
      "theory": [
        "Fatorar consiste em escrever uma expressão como produto de fatores, o inverso de expandir por distributividade. Para colocar um fator em evidência, procure um divisor comum dos coeficientes e as menores potências de letras compartilhadas pelos termos. Divida cada termo pelo fator escolhido para construir o conteúdo dos parênteses. Um fator negativo também pode ser conveniente para deixar o primeiro termo interno positivo. A identidade deve ser conferida expandindo o produto obtido."
      ],
      "worked": [
        "Em 12x³+18x², o máximo divisor comum de 12 e 18 é 6, e a menor potência comum de x é x². Logo 12x³+18x²=6x²(2x+3). Para x=2, a forma original vale 96+72=168 e a fatorada vale 6·4·7=168. Em −4y²+8y, colocar −4y em evidência resulta em −4y(y−2). Não divida por y ao resolver uma equação sem considerar que y=0 pode ser solução."
      ]
    },
    "Diferença de quadrados": {
      "theory": [
        "A identidade a²−b²=(a−b)(a+b) é válida porque os termos cruzados se anulam na expansão. Antes de aplicar, identifique se ambos os termos são quadrados e se há subtração. A soma a²+b² não admite essa mesma fatoração em fatores lineares reais de modo geral. Uma expressão pode exigir fator comum antes da identidade. Na resolução de equações, a propriedade do produto nulo permite igualar cada fator a zero quando o produto é zero."
      ],
      "worked": [
        "Fatore 9x²−16: reconheça (3x)²−4² e obtenha (3x−4)(3x+4). Se a expressão for igual a zero, as soluções são x=4/3 e x=−4/3. Substitua qualquer uma e confira que 9x²=16. Para calcular 103·97, use (100+3)(100−3)=10000−9=9991. Já 2x²−18 pode ser escrito como 2(x²−9)=2(x−3)(x+3), após retirar o fator comum."
      ]
    },
    "Equação do segundo grau": {
      "theory": [
        "Uma equação quadrática tem forma ax²+bx+c=0, com a não nulo. Seus coeficientes precisam ser identificados com os sinais, inclusive quando um termo está ausente. A solução pode ser obtida por fatoração, completamento de quadrado ou fórmula geral. Nem toda quadrática tem raízes reais; a análise do discriminante esclarece essa condição. Em aplicações, as raízes matemáticas devem ser comparadas com as restrições físicas ou geométricas do problema antes de aceitar a resposta."
      ],
      "worked": [
        "Um retângulo tem largura x e comprimento x+3, com área de 40 m². A equação x(x+3)=40 se torna x²+3x−40=0. Fatorando, (x+8)(x−5)=0, resultando em −8 e 5. A largura negativa é descartada; as dimensões são 5 e 8 metros, cuja área é 40. A verificação mostra a importância de distinguir o conjunto de soluções da equação do conjunto de respostas admissíveis no contexto."
      ]
    },
    "Discriminante": {
      "theory": [
        "O discriminante Δ=b²−4ac determina a quantidade de raízes reais distintas de uma equação quadrática. Se Δ>0 existem duas; se Δ=0 há uma raiz real dupla; se Δ<0 não há raízes reais. A interpretação gráfica corresponde ao número de interseções da parábola com o eixo horizontal. Ao calcular b², inclua o sinal dentro dos parênteses; o quadrado de um número negativo é positivo. O denominador 2a da fórmula geral vale para todo o numerador."
      ],
      "worked": [
        "Na equação 2x²−5x+2=0, a=2, b=−5 e c=2. Assim Δ=25−16=9. Pela fórmula, x=(5±3)/4, resultando em 2 e 1/2. Verifique x=2: 8−10+2=0. Para x²+2x+1=0, Δ=0 e x=−1 é raiz dupla. Já x²+1=0 tem Δ=−4 e não possui solução real. Esses exemplos conectam o cálculo à forma do gráfico."
      ]
    },
    "Problemas com equações": {
      "theory": [
        "Modelar um problema exige definir a incógnita, identificar as unidades e traduzir relações do enunciado em uma igualdade. Antes de calcular, determine se a incógnita representa contagem, medida, preço ou outra grandeza, pois isso restringe respostas aceitáveis. Uma equação pode ser resolvida corretamente e ainda representar o problema errado se as relações tiverem sido interpretadas de forma inadequada. Ao final, substitua o valor obtido no enunciado original e apresente a resposta com a unidade correspondente."
      ],
      "worked": [
        "Dois irmãos têm juntos 34 anos, e um é seis anos mais velho. Seja x a idade do mais novo; a outra é x+6. Escreva x+(x+6)=34, então 2x=28 e x=14. O mais velho tem 20 anos. Verifique soma 34 e diferença 6. Em um problema de perímetro de retângulo com largura x e comprimento x+6, a expressão seria 2x+2(x+6), não a mesma soma das idades. O modelo depende das relações efetivamente descritas."
      ]
    }
  },
  "Operações": {
    "Números naturais": {
      "theory": [
        "A contagem depende de uma correspondência entre objetos e números naturais. O zero representa ausência de elementos, enquanto os demais naturais podem indicar quantidade ou posição. A representação decimal é posicional: a posição de cada algarismo determina seu valor, mesmo quando um zero aparece entre algarismos não nulos. Os naturais são fechados para adição e multiplicação, mas nem toda subtração ou divisão de naturais produz outro natural. Essa distinção prepara a ampliação para inteiros e racionais."
      ],
      "worked": [
        "Uma biblioteca registra 3058 livros. Esse número corresponde a 3000+0+50+8, não a 358. Se chegam 142 livros, o total é 3200; se saem 201, restam 2999. Compare 3058 e 3508 analisando primeiro milhares, depois centenas: 3508 é maior. Para distribuir 3058 livros em caixas de dez, seriam 305 caixas completas e oito livros restantes. O resultado evidencia a diferença entre contagem, ordenação e agrupamento."
      ]
    },
    "Adição": {
      "theory": [
        "A adição combina parcelas da mesma natureza ou unidade e pode representar aumento, reunião ou deslocamento. A propriedade comutativa permite alterar a ordem das parcelas, e a associativa permite reagrupar sem modificar a soma. O zero é elemento neutro. No algoritmo decimal, alinham-se unidades com unidades, dezenas com dezenas e centenas com centenas, transportando uma dezena quando a soma de unidades chega a dez. Estimar previamente a ordem de grandeza ajuda a detectar erros de alinhamento e transporte."
      ],
      "worked": [
        "Uma associação arrecadou R$ 287 na manhã e R$ 468 à tarde. Somando unidades, 7+8=15: registre 5 e transporte uma dezena. Nas dezenas, 8+6+1=15; registre 5 e transporte uma centena. Nas centenas, 2+4+1=7. Total: R$ 755. Pela decomposição, 287+400+60+8=755. A estimativa 300+470≈770 confirma que o resultado é plausível; uma soma de 655 indicaria provavelmente um transporte perdido."
      ]
    },
    "Subtração": {
      "theory": [
        "A subtração pode expressar retirada, comparação ou distância entre valores. O minuendo é a quantidade inicial, o subtraendo é o valor retirado, e a diferença é o resultado. A ordem dos operandos importa: a−b não é, em geral, igual a b−a. No sistema decimal, quando uma posição não possui unidades suficientes, reagrupa-se uma unidade da posição imediatamente superior em dez da posição atual. A adição permite conferir a operação inversa."
      ],
      "worked": [
        "Uma loja tinha 503 peças e vendeu 278. Para calcular 503−278, é necessário reagrupar uma centena em dez dezenas e uma dessas dezenas em dez unidades. As unidades ficam 13−8=5, as dezenas 9−7=2 e as centenas 4−2=2. Restam 225 peças. Confira pela adição: 225+278=503. Outra estratégia é subtrair 280 e adicionar 2: 503−280+2=225. Estime 500−280≈220 para evitar aceitar resultados distantes."
      ]
    },
    "Multiplicação": {
      "theory": [
        "A multiplicação de naturais representa grupos com a mesma quantidade, uma área retangular ou combinações entre escolhas independentes. A comutatividade permite trocar fatores; a associatividade permite reorganizar produtos. A distributividade facilita cálculos com números de vários algarismos, decompondo um fator em dezenas e unidades. O número 1 é elemento neutro e o zero anula o produto. Em contextos com medidas, o produto pode mudar a unidade, como metros vezes metros produzindo metros quadrados."
      ],
      "worked": [
        "Um depósito contém 24 caixas com 37 peças cada. Decomponha 37 em 30+7: 24·30=720 e 24·7=168. Somando, obtém-se 888 peças. Pelo algoritmo, 24·7=168 e 24·30=720, com o deslocamento correto da segunda parcela. Se cada caixa comportasse 40 peças, o máximo seria 960, portanto 888 é plausível. Para calcular uma área de 24 m por 37 m, o mesmo produto teria unidade m², e não peças."
      ]
    },
    "Divisão exata": {
      "theory": [
        "A divisão exata pode responder quantos grupos de um tamanho cabem em uma quantidade ou quanto cabe em cada grupo quando o número de grupos é conhecido. O dividendo é a quantidade inicial, o divisor é o tamanho ou número de grupos e o quociente responde à pergunta. Em uma divisão exata de naturais, o resto é zero e dividendo=divisor×quociente. Dividir por zero não é definido, pois nenhum quociente único pode satisfazer essa relação."
      ],
      "worked": [
        "Uma escola tem 156 lápis para repartir igualmente entre 12 turmas. Como 12·10=120, restam 36; 12·3=36, então cada turma recebe 13 lápis. Confira 12·13=156. Se os mesmos lápis forem embalados em conjuntos de 13, serão 12 embalagens. Observe a diferença de interpretação, embora as operações sejam inversas. Se a quantidade fosse 157, a divisão por 12 não seria exata: haveria uma unidade restante."
      ]
    },
    "Divisão com resto": {
      "theory": [
        "Para dividendo natural a e divisor natural positivo b, existem quociente q e resto r tais que a=bq+r e 0≤r<b. O resto não pode ser igual ou maior que o divisor, pois nesse caso ainda seria possível formar outro grupo. A resposta prática depende do enunciado: pode-se descartar o resto, registrá-lo ou precisar de um grupo adicional. Não confunda o resto inteiro com a parte decimal do quociente; são representações diferentes relacionadas pela fração r/b."
      ],
      "worked": [
        "Uma excursão transportará 157 pessoas em veículos de 12 lugares. A divisão dá 13 veículos completos, pois 12·13=156, e uma pessoa restante. Para transportar todos, são necessários 14 veículos. Se a pergunta fosse quantos veículos saem completamente cheios, seriam 13. Em outra situação, 157 objetos empacotados de 12 em 12 deixam um objeto solto. Sempre confira 157=12·13+1 e se 1 é menor que 12."
      ]
    },
    "Ordem das operações": {
      "theory": [
        "A convenção de precedência evita resultados ambíguos em expressões numéricas. Resolva agrupamentos internos primeiro, depois potências e raízes, em seguida multiplicações e divisões na ordem da esquerda para a direita e, por fim, adições e subtrações também da esquerda para a direita. Multiplicação não tem prioridade sobre divisão quando aparecem no mesmo nível, e adição não precede subtração. A barra de fração agrupa numerador e denominador inteiros, funcionando como parênteses."
      ],
      "worked": [
        "Calcule 36÷6·2+3²−4. Primeiro 3²=9. Depois 36÷6=6 e 6·2=12. Finalize 12+9−4=17. Se fossem escritos 36÷(6·2), o resultado dessa parte seria 3, não 12. Na expressão 20−8+2, opere da esquerda: 12+2=14. Somar 8+2 antes de subtrair daria 10 e seria incorreto sem parênteses. Escreva uma linha por transformação para preservar a estrutura da expressão."
      ]
    },
    "Números inteiros": {
      "theory": [
        "Os inteiros ampliam os naturais para representar valores negativos, zero e positivos. Na reta numérica, valores maiores ficam à direita; por isso −2 é maior que −7, apesar de 7 ter maior valor absoluto. O oposto de um número é sua reflexão em relação ao zero e o módulo mede distância ao zero. Os inteiros são fechados para adição, subtração e multiplicação, mas uma divisão pode gerar um racional que não é inteiro."
      ],
      "worked": [
        "Um elevador está no terceiro subsolo, representado por −3, e sobe cinco níveis. A posição passa a −3+5=2. Se depois desce quatro níveis, chega a −2. A distância entre −3 e 2 é |2−(−3)|=5. Uma temperatura que muda de −4 °C para 3 °C aumenta 7 °C, não diminui 1. Distinga posição, deslocamento e distância, pois cada pergunta exige uma operação diferente."
      ]
    },
    "Soma com sinais": {
      "theory": [
        "Somar inteiros de mesmo sinal equivale a somar seus módulos e manter o sinal comum. Quando os sinais são diferentes, subtraem-se os módulos e conserva-se o sinal do número de maior módulo; módulos iguais produzem zero. A subtração pode ser reescrita como adição do oposto. Esse raciocínio também vale para racionais. Modelos de saldo ou deslocamentos na reta numérica tornam a regra compreensível sem depender apenas de memorização."
      ],
      "worked": [
        "Uma conta começa com saldo de −R$ 45. Após depósito de R$ 70, o saldo é −45+70=25 reais. Uma cobrança de R$ 38 leva a 25−38=−13 reais. A soma de dois débitos de 12 e 9 é −12−9=−21. Já retirar uma dívida de R$ 13 significa subtrair −13 do saldo, o que equivale a adicionar 13. Confira cada mudança identificando o sinal da operação e o sinal do valor."
      ]
    },
    "Multiplicação com sinais": {
      "theory": [
        "O produto de dois números com o mesmo sinal é positivo, e o de dois números com sinais diferentes é negativo, desde que nenhum fator seja zero. A regra é compatível com a distributividade: 0=(3−3)·4=12+(−3)·4. Assim, (−3)·4 precisa ser −12. Para vários fatores não nulos, o sinal final depende de quantos são negativos: quantidade par produz resultado positivo e quantidade ímpar, negativo. O zero anula qualquer produto."
      ],
      "worked": [
        "Uma temperatura diminui 3 °C por hora durante quatro horas, variação representada por 4·(−3)=−12 °C. Se a temperatura inicial era 7 °C, a final é −5 °C. Em (−2)·(−5)·3, os dois negativos geram produto positivo 30. Já (−2)·(−5)·(−3)=−30. Na divisão, sinais iguais produzem quociente positivo, e sinais diferentes, negativo. Verifique (−30)÷(−5)=6, pois 6·(−5)=−30."
      ]
    },
    "Potenciação": {
      "theory": [
        "Uma potência de expoente natural positivo indica multiplicação de fatores iguais. A base deve ser identificada com precisão: (−3)²=9, enquanto −3² significa −(3²)=−9. Para uma base não nula, o expoente zero corresponde a 1; expoentes negativos representam inversos quando definidos. Multiplicar potências de mesma base permite somar expoentes, mas essa regra não se aplica a bases diferentes nem à adição de potências. A notação reduz cálculos e descreve crescimento multiplicativo."
      ],
      "worked": [
        "Uma cultura idealizada dobra de tamanho a cada etapa. Começando com 50 unidades, após quatro etapas terá 50·2⁴=50·16=800 unidades. Não some quatro vezes 50, pois cada etapa multiplica a quantidade atual. Para simplificar 3²·3⁴, use 3⁶=729. Já 3²+3⁴=9+81=90, não 3⁶. Compare ainda (−2)³=−8 com (−2)⁴=16: a paridade do expoente determina o sinal da potência de uma base negativa."
      ]
    },
    "Radiciação": {
      "theory": [
        "A raiz quadrada principal de um número real não negativo é o número não negativo cujo quadrado é o radicando. Assim, √25=5, embora a equação x²=25 tenha soluções 5 e −5. Raízes de índice ímpar admitem radicandos negativos em números reais. Para simplificar uma raiz, identifique fatores que sejam potências perfeitas; a raiz de uma soma não é, em geral, a soma das raízes. A unidade também precisa ser interpretada conforme o contexto."
      ],
      "worked": [
        "Um piso quadrado tem área de 144 m². O lado mede √144=12 m, pois 12²=144. Para √72, escreva 72=36·2 e obtenha 6√2, aproximadamente 8,49. Verifique elevando ao quadrado: (6√2)²=72. Compare √(9+16)=5 com √9+√16=7; os resultados diferentes mostram por que não se pode distribuir a raiz sobre a soma. A raiz cúbica de −27, por outro lado, é −3."
      ]
    },
    "Múltiplos e divisores": {
      "theory": [
        "Um múltiplo de um inteiro positivo n é um número da forma nk, e um divisor positivo de n divide n sem resto. A relação é recíproca: se 24 é múltiplo de 6, então 6 é divisor de 24. O máximo divisor comum organiza repartições iguais de maior tamanho; o mínimo múltiplo comum organiza coincidências periódicas e denominadores comuns. A fatoração em primos ajuda a calcular ambos sem depender de listas muito longas."
      ],
      "worked": [
        "Dois alarmes tocam a cada 12 e 18 minutos e tocaram juntos agora. Como 12=2²·3 e 18=2·3², o MMC é 2²·3²=36; voltarão a coincidir em 36 minutos. Para dividir 12 lápis e 18 canetas em kits idênticos sem sobra, o MDC é 2·3=6. Cada kit terá dois lápis e três canetas. Observe que a coincidência pede múltiplo comum, enquanto a repartição pede divisor comum."
      ]
    },
    "Números primos": {
      "theory": [
        "Um número primo é um natural maior que 1 com exatamente dois divisores positivos: 1 e ele mesmo. O número 1 não é primo nem composto. Todo inteiro maior que 1 pode ser decomposto de forma única em fatores primos, a menos da ordem. Para verificar primalidade de um número, basta testar divisores primos até sua raiz quadrada; um fator maior que a raiz teria um parceiro menor. O número 2 é o único primo par."
      ],
      "worked": [
        "Para investigar 91, a raiz quadrada é menor que 10. Teste 2, 3, 5 e 7: 91 é divisível por 7, pois 7·13=91, portanto composto. Para 97, teste os mesmos primos: não é par, a soma dos algarismos é 16, não termina em 0 ou 5 e 97÷7 deixa resto. Assim 97 é primo. A decomposição de 84 é 2²·3·7, útil para encontrar divisores e simplificar frações."
      ]
    },
    "Frações e operações": {
      "theory": [
        "Frações representam quocientes com denominador não nulo. Para somar ou subtrair, obtenha denominadores comuns e opere os numeradores; para multiplicar, multiplique numeradores e denominadores; para dividir por uma fração não nula, multiplique por seu inverso. A simplificação cancela fatores comuns do numerador e denominador, nunca parcelas de uma adição arbitrariamente. A interpretação parte-todo exige identificar o inteiro de referência; frações iguais de inteiros diferentes não correspondem necessariamente à mesma quantidade."
      ],
      "worked": [
        "Uma receita usa 3/4 de litro de leite e depois acrescenta 2/3 de litro. O denominador comum 12 permite calcular 9/12+8/12=17/12 de litro, isto é, 1 litro e 5/12. Para fazer metade dessa receita, multiplique 17/12 por 1/2, obtendo 17/24. Se uma porção usa 1/6 de litro, 17/12÷1/6=17/2, correspondendo a oito porções completas e meia. A estimativa ajuda a verificar se a resposta é compatível."
      ]
    },
    "Decimais": {
      "theory": [
        "A notação decimal estende o sistema posicional a décimos, centésimos e ordens menores. Zeros à direita da parte decimal não mudam o valor: 2,5=2,50. Para somar ou subtrair, alinhe as vírgulas; para multiplicar, calcule o produto dos inteiros correspondentes e ajuste a escala pelo total de casas decimais. Na divisão, multiplicar dividendo e divisor pela mesma potência de dez conserva o quociente e pode tornar o divisor inteiro. Arredonde apenas conforme a precisão requerida."
      ],
      "worked": [
        "Uma compra reúne 2,75 kg e 1,8 kg do mesmo produto. Alinhe 2,75+1,80=4,55 kg. Ao preço de R$ 6,40 por kg, o custo é 4,55·6,40=29,12 reais: 455·640=291200 e quatro casas decimais resultam em 29,1200. Para calcular 7,2÷0,6, multiplique ambos por 10 e obtenha 72÷6=12. Verifique 12·0,6=7,2. Não desloque somente a vírgula do divisor."
      ]
    },
    "Razão e proporção": {
      "theory": [
        "Uma razão compara duas grandezas por divisão, respeitando a ordem e as unidades. Uma proporção estabelece igualdade entre razões com denominadores não nulos. Em proporcionalidade direta, a razão entre as grandezas permanece constante; em proporcionalidade inversa, o produto permanece constante. Nem toda relação crescente é diretamente proporcional: uma taxa fixa somada ao custo variável rompe essa condição. Identifique a relação antes de escolher a técnica de cálculo."
      ],
      "worked": [
        "Uma mistura usa três partes de água para duas de concentrado. Para preparar 20 litros mantendo a razão 3:2, divida 20 por cinco partes, obtendo quatro litros por parte. Use 12 litros de água e oito de concentrado; 12/8=3/2. Já um trabalho realizado em seis horas por quatro máquinas idênticas exigiria três horas com oito máquinas, se a produção total e a produtividade individual forem constantes. Aqui o produto máquinas×horas permanece 24."
      ]
    },
    "Regra de três simples": {
      "theory": [
        "A regra de três resolve problemas com duas grandezas proporcionais e três valores conhecidos. Antes de montar a igualdade, verifique se a relação é direta ou inversa e se as unidades são compatíveis. Em uma relação direta, multiplicar uma grandeza por um fator multiplica a outra pelo mesmo fator. Em relação inversa, o fator atua reciprocamente. Se houver taxa fixa, limites de capacidade ou mudança de produtividade, o modelo proporcional pode não ser válido."
      ],
      "worked": [
        "Se seis metros de tecido custam R$ 90, o preço unitário é 90/6=15 reais por metro; dez metros custam R$ 150, supondo preço constante. Pela proporção, 6/10=90/x, logo 6x=900. Para um trajeto de distância fixa feito em quatro horas a 60 km/h, a distância é 240 km; a 80 km/h, o tempo é 240/80=3 horas. A segunda relação é inversa, e não se deve multiplicar quatro por 80/60."
      ]
    },
    "Expressões numéricas": {
      "theory": [
        "Expressões numéricas combinam operações sem incógnitas. A avaliação exige preservar agrupamentos e precedência; parênteses, colchetes e chaves podem organizar níveis internos. Potências de bases negativas precisam de sinais e parênteses explícitos. Quando uma divisão não é exata, conserve a fração ou a precisão necessária em vez de arredondar prematuramente. Reescrever cada etapa mantendo as partes ainda não calculadas diminui erros de cópia e torna possível conferir onde ocorreu uma divergência."
      ],
      "worked": [
        "Calcule 4+[18−2(3+4)]²÷4. Primeiro (3+4)=7; depois 2·7=14 e 18−14=4. A expressão passa a 4+4²÷4=4+16÷4=8. Se elevássemos 18 ao quadrado antes de resolver os colchetes, alteraríamos a expressão original. Em 5−(2−7), o parêntese vale −5, então 5−(−5)=10. Releia a expressão final comparando cada transformação à linha anterior."
      ]
    },
    "Problemas do cotidiano": {
      "theory": [
        "Resolver um problema numérico envolve traduzir informações em operações e verificar se o resultado responde à pergunta. Identifique dados relevantes, unidades e eventuais restrições, como número inteiro de embalagens. Uma estimativa prévia permite reconhecer resultados impossíveis. Em cálculos financeiros, mantenha precisão adequada até o final e diferencie preço total, desconto e troco. Em situações de repartição, decida explicitamente como tratar sobras, em vez de aplicar automaticamente a resposta decimal."
      ],
      "worked": [
        "Um evento precisa servir 87 pessoas e cada pacote contém oito porções. A divisão 87=8·10+7 mostra que dez pacotes não bastam; compre 11, totalizando 88 porções. Se cada pacote custa R$ 14,50, o gasto é R$ 159,50 e sobra uma porção. Com orçamento de R$ 180, restam R$ 20,50. A resposta combina divisão com resto, arredondamento contextual, multiplicação e subtração. Confira que os 11 pacotes atendem o número de pessoas e respeitam o orçamento."
      ]
    }
  },
  "Geometria": {
    "Escala geométrica": {
      "theory": [
        "Escala linear é a razão entre uma distância representada e a distância correspondente no objeto real, expressas na mesma unidade. Uma escala 1:50 significa que cada unidade desenhada representa cinquenta unidades reais. Se duas figuras são semelhantes, multiplicar os comprimentos por k multiplica as áreas por k². A mesma regra espacial produz um fator k³ para volumes de sólidos semelhantes. Não se deve aplicar o fator linear diretamente à área ou ao volume."
      ],
      "worked": [
        "Um quarto de 4 m por 3 m aparece numa planta 1:50 com lados de 8 cm e 6 cm. A área desenhada é 48 cm²; a real é 12 m², ou 120000 cm². A razão das áreas é 1:2500. Se a planta for impressa com o dobro do tamanho, a escala efetiva passa a 1:25."
      ]
    },
    "Volume de paralelepípedos": {
      "theory": [
        "Um paralelepípedo retângulo tem três dimensões perpendiculares. Seu volume pode ser entendido como o número de cubos unitários que preenchem o interior, por isso multiplicamos comprimento, largura e altura, após convertê-los para a mesma unidade. Se a base tem área A e a altura perpendicular é h, o volume vale Ah. A capacidade interna de um recipiente não é necessariamente o volume externo: paredes espessas ocupam espaço e precisam ser descontadas."
      ],
      "worked": [
        "Uma caixa tem medidas internas de 60 cm, 40 cm e 25 cm. A área da base é 2400 cm² e o volume é 60000 cm³, equivalente a 60 litros. Enchê-la até 15 cm de altura requer 36000 cm³, isto é, 36 litros. A capacidade não depende da área de papel usada para revestir a caixa."
      ]
    },
    "Volume de cilindros": {
      "theory": [
        "Para um cilindro circular reto, a base é um círculo e a altura é a distância perpendicular entre as duas bases. O volume resulta do produto πr²h, porque cada seção paralela à base possui a mesma área. O raio deve ser obtido dividindo o diâmetro por dois antes de calcular a área. Quando a altura dobra mantendo o raio, o volume dobra; quando o raio dobra mantendo a altura, o volume quadruplica. A unidade final é cúbica."
      ],
      "worked": [
        "Um tanque cilíndrico tem diâmetro interno de 80 cm e altura útil de 100 cm. O raio é 40 cm; logo V=160000π cm³, aproximadamente 502655 cm³ ou 502,7 litros. Com água até metade da altura, a capacidade ocupada é aproximadamente 251,3 litros. Usar 80 cm como raio produziria um resultado quatro vezes maior."
      ]
    },
    "Coordenadas cartesianas": {
      "theory": [
        "Um sistema cartesiano plano utiliza dois eixos numéricos perpendiculares com origem comum. Um ponto é identificado por um par ordenado: primeiro a abscissa, medida horizontal, depois a ordenada, medida vertical. Os sinais determinam a posição nos quadrantes, exceto quando uma coordenada é zero. A diferença entre coordenadas descreve o deslocamento em cada direção. Para obter uma distância euclidiana entre pontos, aplique Pitágoras aos deslocamentos horizontal e vertical; essa distância nunca é negativa."
      ],
      "worked": [
        "Uma pessoa desloca-se de A(−2,1) para B(4,9). As variações são 6 e 8 unidades. A distância em linha reta é √(36+64)=10, enquanto um trajeto restrito a ruas horizontais e verticais pode exigir 14 unidades. O ponto médio é ((−2+4)/2,(1+9)/2)=(1,5). Não confunda coordenadas absolutas com deslocamentos."
      ]
    }
  },
  "Funções": {
    "Domínio e imagem": {
      "theory": [
        "O domínio especifica o conjunto de entradas autorizado para uma função; o contradomínio é o conjunto declarado de possíveis saídas e a imagem contém somente aquelas efetivamente atingidas. Uma mesma fórmula pode definir funções diferentes quando os domínios são distintos. Restrições surgem de denominadores não nulos, raízes pares reais e das condições físicas do problema. Ao determinar a imagem, investigue os valores possíveis da expressão, e não apenas os primeiros números encontrados em uma tabela."
      ],
      "worked": [
        "Para f(x)=x² com domínio real, a imagem é [0,+∞), pois todo quadrado é não negativo e cada valor não negativo possui uma raiz real. Se o domínio mudar para {−2,−1,0,1}, a imagem será {0,1,4}. Já g(x)=1/(x−3) não admite x=3 e nunca assume zero. Essas restrições decorrem da própria fórmula, não da escala escolhida para desenhar o gráfico."
      ]
    },
    "Notação f(x)": {
      "theory": [
        "A expressão f(x) designa a saída produzida pela função f na entrada x; não representa a multiplicação de f por x. O nome da variável é convencional: f(t) pode descrever a mesma regra, desde que se respeitem domínio e significado. Em uma substituição, envolva números negativos e expressões compostas em parênteses. Calcular f(a) exige avaliar a fórmula; resolver f(x)=a exige determinar entradas que produzam uma saída dada. As duas tarefas podem ter resultados e quantidades de soluções diferentes."
      ],
      "worked": [
        "Se f(x)=2x²−3x+1, então f(−2)=2·4+6+1=15. Para obter f(a+1), substitua toda ocorrência de x: 2(a+1)²−3(a+1)+1=2a²+a. Já resolver f(x)=1 fornece 2x²−3x=0, ou x(2x−3)=0, com soluções 0 e 3/2. A igualdade f(−2)=15 não implica que −2 seja a única entrada que produz 15."
      ]
    },
    "Tabelas de valores": {
      "theory": [
        "Uma tabela de função associa cada entrada a uma única saída. Para construir a tabela de uma função conhecida, escolha entradas pertencentes ao domínio, aplique a regra e registre os pares na ordem adequada. Em intervalos iguais de entrada, diferenças constantes nas saídas sugerem uma função afim, enquanto razões constantes entre valores não nulos podem sugerir crescimento exponencial. Uma amostra finita, entretanto, não prova qual fórmula governa todos os valores; outras funções podem coincidir nos pontos observados."
      ],
      "worked": [
        "Para f(x)=3x−2, use x=−1,0,1,2, obtendo −5,−2,1,4. A cada incremento unitário, a saída aumenta 3. Os pares podem ser representados no plano cartesiano. Para g(x)=x², com as mesmas entradas, as saídas são 1,0,1,4, cujas diferenças não são constantes. Se as entradas representam dias inteiros, uma tabela não autoriza automaticamente interpolar dados em frações de dia."
      ]
    },
    "Plano cartesiano": {
      "theory": [
        "Ao representar uma função, o eixo horizontal indica a entrada independente e o vertical indica a saída dependente. Os pontos do gráfico obedecem à relação y=f(x). A escala pode diferir entre eixos, o que altera a aparência visual de inclinações, mas não os valores das coordenadas. O teste da reta vertical permite distinguir gráficos de funções: cada reta vertical intercepta o gráfico em no máximo um ponto. Pontos fora do domínio não devem ser preenchidos como se fossem observados."
      ],
      "worked": [
        "Para f(x)=2x−1, os pontos (0,−1), (1,1) e (2,3) estão alinhados. A interseção horizontal ocorre quando 2x−1=0, logo (1/2,0). O círculo x²+y²=4 não representa y como função de x em todo o círculo, pois x=0 corresponde a y=2 e y=−2. Escolher apenas o semicírculo superior resolve essa ambiguidade."
      ]
    },
    "Função constante": {
      "theory": [
        "Uma função constante atribui a mesma saída c a todas as entradas de seu domínio. Se o domínio é real, seu gráfico é uma reta horizontal de equação y=c; se for discreto, aparecem somente os pontos autorizados. Sua taxa de variação é zero. A imagem de uma função constante com domínio não vazio é o conjunto unitário {c}. Ela pode representar um valor que permanece inalterado enquanto outra grandeza varia, dentro de um intervalo de validade."
      ],
      "worked": [
        "Um estacionamento oferece tarifa fixa de R$ 18 para permanências de até três horas. No domínio de tempos entre zero e três horas, o custo é C(t)=18; permanecer uma ou duas horas produz a mesma cobrança. A taxa de variação nesse intervalo é zero, mas o modelo não autoriza supor que quatro horas custem R$ 18. Se c=0, todas as entradas do domínio são zeros da função; se c≠0, nenhuma é."
      ]
    },
    "Função linear": {
      "theory": [
        "No uso escolar brasileiro, a função linear é o caso particular da função afim cuja parcela constante é zero: f(x)=ax. Sua representação passa pela origem e expressa proporcionalidade direta entre entrada e saída. O coeficiente a é a razão entre f(x) e x para entradas não nulas e determina a taxa de variação. Com a positivo, a função é crescente; com a negativo, é decrescente. A função nula corresponde ao caso degenerado a=0."
      ],
      "worked": [
        "Um posto vende combustível por R$ 6,20 por litro, sem taxa adicional. Para q litros, C(q)=6,2q, com q não negativo. Cinco litros custam R$ 31 e quinze litros custam R$ 93, exatamente o triplo. Se houver taxa fixa de R$ 10, a expressão passa a C(q)=6,2q+10, que não é diretamente proporcional. Compare os interceptos dos dois gráficos para reconhecer a diferença."
      ]
    },
    "Função afim": {
      "theory": [
        "A função afim pode ser escrita f(x)=ax+b, com a e b reais. O coeficiente a mede a variação da saída por unidade de entrada e b representa a saída inicial quando zero pertence ao domínio. Se a não é zero, o gráfico real é uma reta não horizontal e existe exatamente uma raiz. Para determinar a expressão a partir de dois pontos distintos, obtenha primeiro a razão entre as variações verticais e horizontais e depois use um ponto para encontrar b."
      ],
      "worked": [
        "Um serviço de entrega cobra R$ 12 fixos e R$ 3 por quilômetro. A regra C(d)=3d+12 fornece R$ 27 para cinco quilômetros. Se uma entrega custou R$ 48, então 3d=36 e d=12 km. O zero algébrico é d=−4, mas não pertence ao domínio físico. A parcela fixa explica por que dobrar a distância não dobra necessariamente o custo."
      ]
    },
    "Coeficiente angular": {
      "theory": [
        "O coeficiente angular de uma reta não vertical é a razão Δy/Δx entre variações correspondentes de coordenadas. Ele permanece igual entre quaisquer dois pontos distintos dessa reta, desde que Δx não seja zero. Um valor positivo indica crescimento e um negativo indica decrescimento. O valor absoluto mede a variação vertical por unidade horizontal. Se as grandezas possuem unidades diferentes, a inclinação possui unidades de saída por unidade de entrada, como reais por quilômetro."
      ],
      "worked": [
        "Considere os pontos A(2,5) e B(6,13). A inclinação é (13−5)/(6−2)=2. Usando A na forma y=2x+b, obtemos b=1, logo y=2x+1. Se invertermos simultaneamente a ordem das duas diferenças, a razão permanece 2. Para os pontos (3,1) e (3,8), o denominador seria zero: a reta é vertical e não pode ser expressa como função afim de x."
      ]
    },
    "Raiz da função afim": {
      "theory": [
        "A raiz, ou zero, de uma função é a entrada para a qual sua saída vale zero. Para f(x)=ax+b com a diferente de zero, resolver ax+b=0 leva a x=−b/a. No gráfico, corresponde à abscissa do ponto de encontro com o eixo horizontal. O intercepto vertical é b, que não deve ser confundido com a raiz. Uma função constante não nula não possui raiz; a função nula possui como raízes todas as entradas autorizadas."
      ],
      "worked": [
        "Um reservatório possui inicialmente 120 litros e perde 8 litros por minuto. O modelo V(t)=120−8t tem raiz 15, encontrada resolvendo 120−8t=0. Aos dez minutos restam 40 litros. Depois de quinze minutos, o modelo linear produziria volumes negativos, fisicamente impossíveis. Portanto, a raiz também indica o limite de aplicação do modelo de esvaziamento."
      ]
    },
    "Crescimento e decrescimento": {
      "theory": [
        "Uma função é estritamente crescente em um intervalo quando entradas maiores produzem saídas maiores; é estritamente decrescente quando entradas maiores produzem saídas menores. A definição compara quaisquer dois pontos do intervalo, e não apenas o sinal dos valores da função. Uma função pode ter trechos crescentes e decrescentes, como uma parábola. Em uma função afim, o sinal do coeficiente angular determina o comportamento global. Taxa de variação média e monotonicidade não são sinônimos para funções arbitrárias."
      ],
      "worked": [
        "Para f(x)=−2x+5, as saídas em x=0,1,2 são 5,3,1; a função decresce mesmo enquanto permanece positiva. Em g(x)=x², os valores em −3,−2,−1 são 9,4,1, enquanto em 1,2,3 são 1,4,9. Portanto g decresce até zero e cresce depois. Observar apenas valores positivos da saída não permite decidir se uma função cresce."
      ]
    },
    "Função quadrática": {
      "theory": [
        "Uma função quadrática tem a forma f(x)=ax²+bx+c, com a diferente de zero. Seu gráfico é uma parábola, cuja concavidade é voltada para cima quando a é positivo e para baixo quando a é negativo. O termo c indica a interseção com o eixo vertical. A existência de zeros reais depende do discriminante b²−4ac. A simetria permite estudar pares de pontos igualmente distantes do eixo vertical que passa pelo vértice, e o valor extremo ocorre nesse vértice."
      ],
      "worked": [
        "Para f(x)=x²−4x+3, a fatoração (x−1)(x−3) mostra as raízes 1 e 3. O eixo de simetria é x=2 e f(2)=−1, valor mínimo. Os valores f(0)=3 e f(4)=3 confirmam a simetria. Uma aplicação de área pode limitar o domínio a comprimentos positivos, mesmo que a fórmula matemática seja definida para todo número real."
      ]
    },
    "Vértice da parábola": {
      "theory": [
        "O vértice é o ponto de máximo ou mínimo da função quadrática em domínio real. Sua abscissa é xv=−b/(2a); sua ordenada é f(xv), equivalente a −Δ/(4a). Essas expressões decorrem do completamento de quadrado e revelam o eixo de simetria. Com a positivo, o vértice fornece um mínimo; com a negativo, fornece um máximo. Em aplicações com domínio restrito, é necessário verificar se a abscissa do vértice está dentro do intervalo permitido."
      ],
      "worked": [
        "Uma área retangular é modelada por A(x)=20x−x², com 0≤x≤20. O vértice ocorre em x=10, pois −20/(−2)=10. A(10)=100, valor máximo. Nas extremidades A(0)=A(20)=0. Se uma restrição limitar x a valores até 8, a maior área admissível será A(8)=96, porque o vértice original está fora do domínio permitido."
      ]
    },
    "Zeros da função quadrática": {
      "theory": [
        "Os zeros de uma função quadrática são soluções reais da equação ax²+bx+c=0. O discriminante determina se há dois zeros distintos, um zero duplo ou nenhum zero real. A fatoração é útil quando os fatores são reconhecíveis, mas a fórmula resolutiva funciona para qualquer equação quadrática com coeficientes reais e discriminante não negativo. As raízes se relacionam aos coeficientes por soma −b/a e produto c/a. Uma raiz dupla corresponde ao contato tangencial da parábola com o eixo horizontal."
      ],
      "worked": [
        "Para f(x)=2x²−7x+3, Δ=49−24=25. As raízes são (7+5)/4=3 e (7−5)/4=1/2. A fatoração correspondente é (2x−1)(x−3). Já x²−6x+9=(x−3)² possui raiz dupla 3; x²+1 não possui zeros reais. Ao interpretar um problema de tempo ou distância, descarte somente as raízes incompatíveis com o domínio físico, explicando a restrição."
      ]
    },
    "Função exponencial": {
      "theory": [
        "A função exponencial básica tem forma f(x)=aˣ, com a positivo e diferente de 1. Seu domínio real possui imagem estritamente positiva. O gráfico passa por (0,1); cresce para a>1 e decresce para 0<a<1. Incrementos iguais no expoente multiplicam a saída por um fator constante, em vez de adicionar uma quantidade constante. Modelos com condição inicial C geralmente assumem a forma C·aˣ. Em decaimento, aproximar-se de zero não significa atingir exatamente zero em tempo finito."
      ],
      "worked": [
        "Uma população idealizada inicia com 200 indivíduos e cresce 10% por período. O modelo P(t)=200·1,1ᵗ prevê P(3)=266,2. Como indivíduos são contáveis, a interpretação requer arredondamento adequado e reconhecimento de que se trata de uma estimativa. Para uma quantidade que perde 20% por período, usa-se o fator 0,8; após três períodos restam 51,2% da quantidade inicial, e não 40%."
      ]
    },
    "Função logarítmica": {
      "theory": [
        "O logaritmo logₐx é o expoente ao qual se eleva a base a para obter x. Para números reais, exige a>0, a≠1 e x>0. A função logarítmica é inversa da exponencial de mesma base: seus gráficos são simétricos em relação à reta y=x. A imagem é o conjunto dos reais; o domínio contém apenas números positivos. Quando a>1, a função cresce; para 0<a<1, decresce. As propriedades de produto, quociente e potência dependem de argumentos admissíveis."
      ],
      "worked": [
        "Para f(x)=log₂x, temos f(1)=0, f(8)=3 e f(1/4)=−2. Resolver log₂(x−1)=3 exige x>1; convertendo para forma exponencial, x−1=8, então x=9. A resposta satisfaz o domínio. Não se pode escrever log₂(2+6)=log₂2+log₂6: a propriedade de soma de logaritmos corresponde ao produto dos argumentos, não à sua adição."
      ]
    },
    "Interpretação de gráficos": {
      "theory": [
        "Interpretar um gráfico exige identificar grandezas, unidades, domínio representado e escalas antes de extrair conclusões. Interseções com eixos, valores máximos e mínimos, intervalos de crescimento e taxas médias respondem a perguntas distintas. A altura de um gráfico não equivale à inclinação: uma grandeza pode ter valor alto e permanecer constante. Segmentos interrompidos podem indicar ausência de dados ou restrições no domínio. Extrapolar além do intervalo observado exige justificar um modelo e reconhecer a incerteza."
      ],
      "worked": [
        "Um gráfico de distância em função do tempo apresenta os pontos (0 h,0 km), (1 h,60 km), (2 h,60 km) e (3 h,90 km), ligados por segmentos. No segundo intervalo a distância permanece constante, indicando parada nesse modelo. A taxa média total é 90/3=30 km/h, embora no primeiro trecho seja 60 km/h. Uma reta mais inclinada indica maior taxa de variação, desde que se comparem os mesmos eixos e unidades."
      ]
    },
    "Modelagem de problemas": {
      "theory": [
        "Modelar com funções significa escolher variáveis, estabelecer domínio e identificar uma relação compatível com as condições do problema. Uma função afim é adequada para taxa constante com possível parcela inicial; uma quadrática pode surgir de produtos de grandezas lineares; uma exponencial pode representar variação proporcional ao valor atual. A escolha deve decorrer do mecanismo ou dos dados, não apenas do formato familiar de uma fórmula. Verifique unidades, condições iniciais e previsões antes de usar o resultado para tomar decisões."
      ],
      "worked": [
        "Duas empresas cobram por impressão: A(x)=20+0,5x e B(x)=8+0,8x, para x inteiro não negativo. Igualando, obtemos 12=0,3x, portanto x=40. Ambas cobram R$ 40 nesse ponto. Para 20 impressões, A custa R$ 30 e B custa R$ 24; para 100, A custa R$ 70 e B custa R$ 88. O ponto de interseção permite dividir o domínio em faixas de escolha, respeitando a contagem inteira de impressões."
      ]
    }
  },
  "Conjuntos numéricos": {
    "União e interseção em problemas de contagem": {
      "theory": [
        "Em uma pesquisa com respostas múltiplas, os participantes de cada categoria formam conjuntos que podem se sobrepor. A união reúne quem pertence a pelo menos uma categoria; a interseção reúne quem pertence simultaneamente às duas. Somar as quantidades de participantes dos dois conjuntos conta duas vezes aqueles que responderam positivamente às duas alternativas. Para conjuntos finitos, a identidade n(A∪B)=n(A)+n(B)−n(A∩B) corrige essa dupla contagem. O resultado nunca pode ser menor do que o tamanho do maior conjunto nem maior do que a soma das duas quantidades. Se o universo estiver delimitado, o complemento da união corresponde a quem não pertence a nenhuma categoria."
      ],
      "worked": [
        "Uma escola consultou 40 estudantes. Dezoito estudam inglês, doze estudam espanhol e cinco estudam ambos. Separe o diagrama em três regiões disjuntas: somente inglês, 18−5=13; somente espanhol, 12−5=7; ambos, 5. Somando as três regiões, obtemos 25 estudantes. Restam 15 que não estudam nenhum desses idiomas. A soma direta 18+12=30 não representa pessoas distintas. Em outra turma, 16 preferem futebol, 10 vôlei e quatro praticam ambos. A união contém 16+10−4=22 participantes. A operação não pressupõe independência estatística, apenas a correta identificação da sobreposição. Se a pergunta solicitasse exatamente uma preferência, deveríamos excluir os quatro integrantes da interseção e obter 18."
      ]
    },
    "Conceitos e fundamentos": {
      "theory": [
        "Os conjuntos numéricos ampliam as possibilidades de resolver problemas. A subtração de naturais pode produzir um inteiro negativo; a divisão de inteiros com divisor não nulo pode exigir um racional; a diagonal de um quadrado de lado unitário exige um real irracional. A classificação deve considerar o valor exato. Uma raiz quadrada que simplifica para um inteiro pertence também aos racionais e reais, enquanto uma aproximação decimal finita de um irracional não é o próprio número."
      ],
      "worked": [
        "Considere uma pessoa que conta 12 objetos, registra dívida de R$ 8, divide três litros entre quatro recipientes e mede a diagonal de um quadrado de lado 1 m. Os valores são 12, −8, 3/4 e √2. O menor conjunto usual que contém cada valor é, respectivamente, N, Z, Q e R. Para √2, arredondar para 1,41 facilita uma medição aproximada, mas altera o valor exato. Como 1,41=141/100, a aproximação é racional."
      ]
    },
    "Inclusão entre conjuntos": {
      "theory": [
        "Uma inclusão própria significa que todo elemento do conjunto menor pertence ao maior e existe pelo menos um elemento do maior que não está no menor. Demonstrar que uma inclusão é falsa exige somente um contraexemplo. Para comprovar que todos os inteiros são racionais, escrevemos um inteiro arbitrário k como k/1. Já afirmar que todos os racionais são inteiros é falso, pois 1/2 não é inteiro. A inclusão descreve uma relação universal, independentemente da quantidade de exemplos escolhidos."
      ],
      "worked": [
        "Monte uma tabela de pertinência com 0, −3, 5/2 e √3. O zero pertence a N, Z, Q e R; −3 pertence a Z, Q e R; 5/2 pertence a Q e R; √3 pertence apenas aos reais entre esses quatro conjuntos. A tabela apresenta contraexemplos para as inclusões inversas. Os inteiros positivos estão contidos em N, mas não coincidem com N porque a convenção adotada inclui zero."
      ]
    },
    "Dízimas e irracionais": {
      "theory": [
        "Para determinar se uma fração possui decimal finito, reduza primeiro a expressão à forma irredutível. O denominador precisa dividir alguma potência de dez, que contém somente fatores primos dois e cinco. Se houver outro fator primo após a simplificação, a divisão decimal produzirá restos que acabam se repetindo, originando um período. Um número irracional não apresenta essa regularidade global. Observar alguns algarismos iguais em uma aproximação não basta para concluir que toda a expansão seja periódica."
      ],
      "worked": [
        "Compare 6/15, 3/14 e 9/32. A primeira fração simplifica para 2/5=0,4. A segunda já é irredutível e o fator sete impede uma expansão finita. A terceira tem denominador 2⁵ e pode ser escrita 0,28125. Para transformar 0,454545… em fração, escreva x igual à dízima e obtenha 100x−x=45. Assim x=45/99=5/11. Nenhum período finito representa exatamente √3."
      ]
    },
    "Intervalos reais": {
      "theory": [
        "A notação de intervalos resume condições sobre números reais. Uma desigualdade com igualdade permitida inclui o limite correspondente; uma desigualdade estrita exclui esse limite. Para construir um intervalo a partir de duas condições simultâneas, identifique a maior restrição inferior e a menor restrição superior. Se os limites forem incompatíveis, a interseção será vazia. Em uma reta numérica, um ponto preenchido representa um extremo incluído e um ponto vazio indica exclusão. O símbolo de infinito descreve ausência de limite finito, não um número real."
      ],
      "worked": [
        "Considere duas exigências para a temperatura de um processo: T≥18 e T<26, em graus Celsius. Os valores admissíveis formam [18,26). A leitura 18 é permitida, mas 26 não é. Se uma segunda etapa exige T>22, o intervalo simultâneo torna-se (22,26). Se o processo aceitar alternativamente T≤10 ou T≥30, o conjunto é a união (−∞,10]∪[30,+∞). Não use um único intervalo de 10 a 30, pois ele descreveria justamente parte dos valores não aceitos."
      ]
    },
    "União e interseção": {
      "theory": [
        "Operações entre conjuntos são determinadas pela pertinência de seus elementos. Para a união, basta pertencer a pelo menos um conjunto; para a interseção, é necessário pertencer aos dois. O conectivo ou da união é inclusivo: um elemento que pertence simultaneamente aos conjuntos continua fazendo parte da união, sem ser repetido. Em problemas com conjuntos de números, identifique se os elementos estão listados ou definidos por uma condição. A mesma operação pode ser representada com diagramas, listas ou intervalos."
      ],
      "worked": [
        "Para A={2,4,6} e B={4,6,8}, a união é {2,4,6,8} e a interseção é {4,6}. Se C={1,3,5}, a interseção A∩C é vazia. Considere agora A como os múltiplos positivos de dois até 12 e B como os múltiplos positivos de três até 12. Os elementos comuns são 6 e 12, múltiplos de seis. Uma seleção de números que satisfaz ambas as condições utiliza a interseção; se bastar satisfazer qualquer uma, utiliza a união."
      ]
    },
    "Números naturais e sucessores": {
      "theory": [
        "A sequência dos naturais permite associar uma posição a cada contagem inteira não negativa. O sucessor é sempre uma unidade maior, enquanto o antecessor só permanece natural quando o número inicial é positivo. A representação decimal organiza valores por potências de dez: ao passar de 99 para 100, alteramos várias posições dos algarismos, mas o valor aumenta exatamente uma unidade. O princípio da contagem também distingue o primeiro e o último elemento de uma lista da quantidade total de elementos entre eles."
      ],
      "worked": [
        "Uma biblioteca numera suas caixas de 98 a 103, incluindo as extremidades. A lista possui seis caixas, pois 103−98+1=6. O sucessor de 99 é 100, e o sucessor de 999 é 1000. Uma caixa com número zero pode integrar uma lista que começa em zero; nesse caso, as caixas de 0 a 9 totalizam dez. Se o sistema utiliza apenas números naturais, procurar o antecessor de zero não produz uma etiqueta válida. A resposta depende da convenção de numeração adotada."
      ]
    },
    "Inteiros e reta numérica": {
      "theory": [
        "Os números inteiros representam estados em relação a uma referência, como saldo bancário, altitude em relação ao nível do mar ou temperatura em relação a zero. Na reta, a orientação crescente permite ordenar os valores independentemente de seus módulos. Um deslocamento positivo leva para a direita e um deslocamento negativo leva para a esquerda. A distância percorrida em um único deslocamento corresponde ao módulo da diferença entre as posições e nunca é negativa. Não confunda a coordenada final com o comprimento do deslocamento."
      ],
      "worked": [
        "Um elevador começa no andar −4 e sobe sete níveis, chegando ao andar 3. A diferença de posições é 3−(−4)=7. Se depois desce cinco níveis, termina no andar −2; o segundo deslocamento é −5 e sua distância é cinco. Entre −9 e −3, o maior inteiro é −3, porque está mais à direita. A distância entre esses pontos é |−3−(−9)|=6. O módulo de −9 é maior que o de −3, mas essa comparação não determina a ordem dos números com sinal."
      ]
    },
    "Módulo e oposto": {
      "theory": [
        "O oposto aditivo de um número é o valor que, somado a ele, produz zero. O módulo mede uma distância e pode ser interpretado por uma função definida em duas partes: para x não negativo, |x|=x; para x negativo, |x|=−x. Por isso, o módulo de um número e o de seu oposto são iguais. A distância entre dois números utiliza o módulo da diferença. Essa interpretação permite resolver igualdades de módulo representando pontos equidistantes de uma referência na reta numérica."
      ],
      "worked": [
        "Uma temperatura de −12 °C possui módulo 12, e seu oposto é 12 °C. Para uma temperatura de 12 °C, o módulo ainda é 12, mas o oposto passa a −12 °C. A equação |x−3|=5 descreve pontos a cinco unidades de 3. Eles são x=8 e x=−2. Substituindo, encontramos |8−3|=5 e |−2−3|=5. Uma igualdade |x|=−4 não admite solução real, pois uma distância não pode ser negativa. Já |x|=0 admite apenas x=0."
      ]
    },
    "Frações equivalentes": {
      "theory": [
        "A equivalência de frações expressa que numerador e denominador podem mudar sem alterar a razão representada. Ao multiplicar ambos por um mesmo inteiro não nulo, introduzimos um fator igual a um na expressão. Para simplificar, dividimos os dois termos por um divisor comum; usando o máximo divisor comum, chegamos diretamente a uma fração irredutível. Uma comparação por produtos cruzados evita converter para decimais e funciona inclusive quando a expansão decimal é infinita. O denominador deve permanecer diferente de zero em todas as etapas."
      ],
      "worked": [
        "Para verificar se 3/4 e 18/24 são equivalentes, compare 3·24=72 e 4·18=72. Simplificando 18/24 pelo divisor comum seis, recuperamos 3/4. Em uma receita, três quartos de litro também correspondem a seis oitavos do mesmo litro, ou 750 mililitros. Já somar dois aos termos de 3/4 produz 5/6, que não representa a mesma quantidade. Em uma fração negativa, −6/8, simplificar por dois resulta em −3/4. O sinal pode ser colocado no numerador sem modificar o racional representado."
      ]
    },
    "Dízimas periódicas": {
      "theory": [
        "A fração geratriz de uma dízima é obtida criando duas expressões com a mesma parte decimal infinita. Quando subtraímos essas igualdades, a parte periódica se cancela exatamente. Se o período possui k algarismos e começa logo após a vírgula, multiplicar por 10ᵏ alinha os blocos repetidos. Quando há algarismos não periódicos antes do período, são necessárias duas potências de dez que alinhem somente a repetição. A fração resultante deve ser simplificada quando seus termos apresentam um divisor comum."
      ],
      "worked": [
        "Para x=0,111…, temos 10x=1,111…; subtraindo x, obtemos 9x=1 e x=1/9. Em y=0,2333…, as expressões 100y=23,333… e 10y=2,333… produzem 90y=21, logo y=7/30. Em z=0,123123…, multiplicamos por mil, obtendo 999z=123 e z=41/333. O cálculo não utiliza um decimal truncado: as partes infinitas são idênticas e se cancelam. Se substituirmos 0,111… por 0,111, teremos 111/1000, que é outro racional, embora próximo de 1/9."
      ]
    },
    "Irracionais e raízes": {
      "theory": [
        "Raízes de quadrados perfeitos inteiros são inteiras, enquanto raízes quadradas de inteiros positivos que não são quadrados perfeitos são irracionais. A fatoração em primos ajuda a reconhecer essa diferença: um quadrado perfeito possui expoentes pares em todos os seus fatores primos. Ao extrair um fator quadrado de um radical, podemos simplificar a expressão sem necessariamente torná-la racional. Uma representação decimal arredondada é útil para cálculos aproximados, mas a expressão com radical conserva o valor exato. A classificação deve ocorrer após a simplificação."
      ],
      "worked": [
        "Compare √36, √18 e √(9/16). A primeira raiz vale 6 e pertence aos naturais. A segunda pode ser escrita 3√2; continua irracional porque multiplicar √2 por um racional não nulo não a transforma em racional. A terceira vale 3/4 e pertence aos racionais. Uma diagonal de quadrado de lado 3 cm mede 3√2 cm, aproximadamente 4,24 cm. O resultado aproximado não deve ser usado como evidência de que a diagonal seja racional. O radical exato e a medida arredondada cumprem finalidades diferentes."
      ]
    },
    "Inclusão de conjuntos": {
      "theory": [
        "Uma forma de aplicar a cadeia de inclusões consiste em traduzir condições de pertinência em possibilidades para uma incógnita. Se uma questão informa que x é inteiro, sabemos automaticamente que x pode ser escrito como fração de inteiros e pertence aos reais. Entretanto, uma condição de racionalidade não garante que x seja inteiro. Os irracionais formam o complemento de Q dentro de R, e não um conjunto que contém os racionais. A representação por conjuntos encaixados deve manter os irracionais fora da região racional."
      ],
      "worked": [
        "Suponha que x=−7 e que se pergunte se x pertence simultaneamente a Q e R. A resposta é sim, porque −7=−7/1. Para y=2/3, a mesma conclusão vale, mas y não pertence a Z. Se um problema exige x natural e x<0, não existe solução nessa convenção. Se exige x inteiro e x entre −2 e 2, incluindo os limites, temos cinco valores possíveis. A inclusão permite descartar ou aceitar categorias sem precisar alterar o valor de cada elemento."
      ]
    },
    "Intervalos abertos e fechados": {
      "theory": [
        "A diferença entre intervalos abertos e fechados está na inclusão dos pontos extremos, não na quantidade de pontos interiores. Entre dois reais distintos existem infinitos números reais, independentemente dos colchetes. Para intersectar intervalos, avalie as restrições em cada extremo: um ponto pertence à interseção somente se pertencer aos dois conjuntos. Para unir intervalos que se encontram, o ponto de contato precisa estar incluído em pelo menos um deles para evitar uma lacuna. Essas regras são importantes quando uma condição representa limites de operação ou tolerâncias."
      ],
      "worked": [
        "O intervalo (−1,2) inclui zero e 1,5, mas exclui −1 e 2. A interseção de [0,3] com (2,5] é (2,3], porque 2 está excluído do segundo e 3 está incluído nos dois. A união [0,2]∪(2,4] equivale a [0,4], pois o primeiro intervalo inclui o ponto de contato. Já [0,2)∪(2,4] exclui exatamente o número 2 e não pode ser substituída por [0,4]. Desenhar os extremos na reta facilita a conferência."
      ]
    }
  },
  "Produtos notáveis e fatoração": {
    "Quadrado da diferença com coeficientes": {
      "theory": [
        "Para desenvolver o quadrado de uma diferença, interprete a potência como o produto de dois fatores iguais. A distributividade produz quatro parcelas: a², −ab, −ab e b². Reunindo as parcelas semelhantes, obtemos a²−2ab+b². Quando a e b são expressões algébricas, todo o primeiro termo e todo o segundo termo devem ser elevados ao quadrado; os coeficientes numéricos não ficam fora da potência. O termo intermediário contém o produto dos dois termos originais multiplicado por −2. Essa identidade vale para quaisquer números reais. Ela é particularmente útil para calcular áreas, desenvolver polinômios e reconhecer trinômios quadrados perfeitos."
      ],
      "worked": [
        "Considere (2x−3)². O quadrado de 2x é 4x²; o dobro do produto de 2x por 3 é 12x; o quadrado de 3 é 9. Portanto, o resultado é 4x²−12x+9. Para conferir, substitua x=2: a expressão original vale (4−3)²=1 e a desenvolvida vale 16−24+9=1. Se x=0, ambas retornam 9. No caso (x−2)², temos x²−4x+4. Um erro frequente é escrever x²−4, expressão que corresponde à diferença de quadrados, não ao quadrado da diferença. Também é incorreto calcular (2x)² como 2x². A conferência por multiplicação distributiva permite demonstrar a identidade para todas as entradas, enquanto a substituição numérica apenas verifica exemplos específicos."
      ]
    },
    "Diferença de quadrados de monômios": {
      "theory": [
        "A fatoração por diferença de quadrados transforma uma subtração entre dois quadrados em um produto de fatores conjugados. Antes de aplicar a identidade A²−B²=(A−B)(A+B), identifique expressões A e B cujos quadrados reproduzam integralmente os termos originais. Em um monômio, um coeficiente positivo que seja quadrado perfeito pode ter sua raiz extraída exatamente; expoentes pares permitem dividir os expoentes por dois para obter o monômio correspondente. O reconhecimento não depende de as expressões serem apenas números: pode envolver variáveis e expressões mais complexas. O sinal entre os quadrados deve ser de subtração; a soma não admite a mesma identidade."
      ],
      "worked": [
        "Em 9x²−16, reconheça 9x²=(3x)² e 16=4². Logo a forma fatorada é (3x−4)(3x+4). Expandindo, obtemos 9x²+12x−12x−16=9x²−16, confirmando a igualdade. Em 25a⁴−49b², os termos correspondem a (5a²)² e (7b)²; a fatoração é (5a²−7b)(5a²+7b). Se 9x²−16=0, a propriedade do produto nulo fornece as raízes 4/3 e −4/3. Quando existir fator comum, retire-o primeiro: 12x²−75=3(4x²−25)=3(2x−5)(2x+5). Observe que nenhum fator foi descartado. Isso evita confundir o processo de fatoração com a resolução de uma equação: somente quando a expressão está igualada a zero podemos aplicar diretamente a propriedade do produto nulo."
      ]
    },
    "Fator comum numérico e literal": {
      "theory": [
        "Colocar um fator comum em evidência é aplicar a distributividade no sentido inverso. Para monômios com coeficientes inteiros, o máximo divisor comum dos valores absolutos dos coeficientes fornece o maior fator numérico positivo compartilhado. Para cada variável presente em todos os termos, escolha o menor expoente observado. O produto desses fatores divide todos os monômios da expressão. Depois, divida cada termo pelo fator escolhido para determinar os termos internos dos parênteses. Uma variável ausente de algum termo não pode integrar o fator comum. Também é possível extrair fatores menores, mas a fatoração pelo maior fator costuma facilitar etapas posteriores."
      ],
      "worked": [
        "Em 12x³+18x², o máximo divisor comum de 12 e 18 é 6, e a menor potência de x é x². Portanto, 12x³+18x²=6x²(2x+3). A divisão de cada parcela por 6x² fornece respectivamente 2x e 3; a expansão confirma o resultado. Para 8x+12, o fator numérico comum é 4, e não há fator literal comum porque o segundo termo não contém x. Logo a expressão é 4(2x+3). Em −15a²b+10ab², podemos extrair 5ab, obtendo 5ab(−3a+2b). Se a expressão formar uma equação igual a zero, cada fator pode fornecer soluções. Dividir diretamente por ab poderia eliminar casos em que a ou b seja zero; a forma fatorada preserva esses casos."
      ]
    },
    "Conceitos e fundamentos": {
      "theory": [
        "Produtos notáveis são identidades obtidas pela propriedade distributiva. Sua validade não depende de valores particulares para as variáveis. Desenvolver uma expressão transforma um produto em soma de parcelas; fatorar percorre o caminho inverso e revela fatores multiplicativos. Essas duas representações podem ser úteis para objetivos diferentes: a forma desenvolvida facilita a identificação de coeficientes, enquanto a forma fatorada permite estudar zeros e simplificar quocientes. Não confunda uma identidade válida para todo valor admissível com uma equação que somente se verifica para determinados valores."
      ],
      "worked": [
        "Ao desenvolver (x+2)², escreva (x+2)(x+2) e obtenha x²+2x+2x+4=x²+4x+4. Para x=3, ambas as formas valem 25. O processo inverso transforma x²+4x+4 em (x+2)². Se o trinômio for igualado a zero, a forma fatorada revela imediatamente a raiz dupla −2. Em uma interpretação geométrica, um quadrado de lado x+2, para x não negativo, possui área formada por um quadrado de lado x, dois retângulos de lados x e 2 e um quadrado de lado 2. Isso explica por que o termo central não pode ser omitido."
      ]
    },
    "Quadrado da diferença": {
      "theory": [
        "A expansão do quadrado de uma diferença requer multiplicar a expressão por ela mesma, respeitando os sinais de todos os produtos. Ao desenvolver (a−b)(a−b), os termos mistos são −ab e −ab, enquanto o produto das duas parcelas negativas é positivo. O resultado é a²−2ab+b². Essa identidade não equivale à diferença dos quadrados, pois a²−b² surge de fatores conjugados. Quando a diferença representa um comprimento, devem ser consideradas as condições geométricas para que o comprimento seja não negativo."
      ],
      "worked": [
        "Para (x−3)², a expansão é x²−6x+9. Substitua x=5: o quadrado original vale 4 e a expressão desenvolvida vale 25−30+9=4. Para calcular 98² mentalmente, utilize (100−2)²=10000−400+4=9604. Se o primeiro termo for 2x, então (2x−5)²=4x²−20x+25, pois o quadrado de 2x contém o coeficiente quatro. Uma forma de detectar erro de sinal é testar x=0: o resultado deve ser o quadrado positivo da constante. A distributividade, porém, é a justificativa que comprova a igualdade para todos os valores."
      ]
    },
    "Diferença de quadrados": {
      "theory": [
        "Uma diferença de quadrados pode ser fatorada quando identificamos duas expressões cujos quadrados reproduzem as parcelas da subtração. O produto de fatores conjugados cancela os termos cruzados, fornecendo a identidade a²−b²=(a−b)(a+b). A soma de quadrados não segue a mesma identidade nos reais. Em expressões com fator comum, extraí-lo antes pode revelar uma diferença de quadrados que não estava evidente. A fatoração é uma transformação de expressão; a determinação de raízes requer ainda uma equação ou outra condição."
      ],
      "worked": [
        "Para x²−16, reconheça 16=4² e escreva (x−4)(x+4). Se a expressão estiver igualada a zero, as soluções são 4 e −4. Em 8x²−72, retire 8 e obtenha 8(x²−9)=8(x−3)(x+3). A expansão recupera 8x²−72, confirmando que nenhum fator foi perdido. Também podemos calcular 102·98=(100+2)(100−2)=10000−4=9996. Se x²−16 aparece no numerador de uma fração com denominador x−4, o cancelamento fornece x+4 somente para x diferente de 4. A restrição original precisa acompanhar a simplificação."
      ]
    },
    "Fator comum em evidência": {
      "theory": [
        "A fatoração por evidência utiliza a distributividade em sentido inverso: quando todos os termos compartilham um fator, podemos colocá-lo fora de parênteses. Para coeficientes inteiros, o máximo divisor comum dos valores absolutos ajuda a escolher o maior fator numérico. Para fatores literais, uma letra somente pode ser extraída se aparecer em todas as parcelas; escolhemos o menor expoente compartilhado. Depois de identificar o fator, dividimos cada termo por ele para construir a expressão interna. O procedimento deve preservar todos os termos e seus sinais. É possível extrair um fator negativo para organizar a expressão, desde que cada quociente seja ajustado corretamente."
      ],
      "worked": [
        "Em 8x+20, o máximo divisor comum de 8 e 20 é 4. Logo 8x+20=4(2x+5). Não podemos extrair x porque a parcela 20 não contém essa letra. Em 15x³−10x², o fator comum é 5x², produzindo 5x²(3x−2). A expansão confirma os coeficientes e expoentes. Para resolver 15x³−10x²=0, igualamos cada fator a zero: x=0 ou x=2/3. Dividir diretamente por x² eliminaria a possibilidade x=0, por isso fatorar é mais seguro quando a variável pode ser nula. O produto nulo é utilizado apenas depois de estabelecer a igualdade com zero."
      ]
    },
    "Quadrado da soma": {
      "theory": [
        "O quadrado de uma soma contém três parcelas porque o produto de dois binômios iguais gera quatro produtos, dos quais dois são iguais. Em (a+b)², temos a², ab, ba e b². Como a multiplicação de números reais é comutativa, os termos mistos se reúnem em 2ab. Essa relação pode ser demonstrada por uma decomposição de áreas quando as parcelas representam comprimentos não negativos. A identidade algébrica, contudo, vale também para parcelas negativas. É importante distinguir o quadrado de cada termo, que é uma operação sobre uma parcela individual, do quadrado de toda a soma."
      ],
      "worked": [
        "Para (x+5)², os termos extremos são x² e 25, enquanto o termo central é 10x. Para x=2, a expressão vale 4+20+25=49, igual a 7². Em (3x+2)², o termo do meio é 12x e o resultado completo é 9x²+12x+4. Uma aplicação mental é 103²=(100+3)²=10000+600+9=10609. Se alguém escrever apenas x²+25, estará omitindo os dois produtos cruzados. A substituição de x=1 mostra imediatamente a diferença: 36 contra 26. Para fatorar a expressão desenvolvida, confirme se o termo central corresponde ao dobro do produto das raízes dos termos extremos."
      ]
    },
    "Produto da soma pela diferença": {
      "theory": [
        "Os fatores conjugados possuem os mesmos dois termos, mas sinais opostos entre eles. Ao multiplicá-los, os termos mistos se anulam, restando o quadrado do primeiro termo menos o quadrado do segundo. Essa identidade simplifica produtos numéricos próximos de um valor central e fornece uma técnica de fatoração de polinômios. Também aparece na racionalização de denominadores que contêm uma soma de um número com uma raiz. É preciso identificar os termos completos: se o primeiro termo é 3x, seu quadrado será 9x². A ordem dos fatores não altera o produto, mas trocar a ordem das parcelas internas pode mudar seu sinal."
      ],
      "worked": [
        "Em (y+5)(y−5), a expansão é y²−25. Para y=7, temos 12·2=24, igual a 49−25. Em (2x+3)(2x−3), o resultado é 4x²−9. Podemos usar o mesmo raciocínio para calcular 47·53=(50−3)(50+3)=2500−9=2491. Na fração 1/(√7+2), multiplique numerador e denominador pelo conjugado √7−2. O denominador torna-se 7−4=3, fornecendo (√7−2)/3. Não se pode aplicar a identidade a dois fatores que não são conjugados, como (x+2)(x−3); nesse caso os termos mistos não se cancelam completamente."
      ]
    },
    "Fatoração por agrupamento": {
      "theory": [
        "A fatoração por agrupamento procura reorganizar uma soma para identificar um fator comum formado por mais de um termo. Em uma expressão de quatro parcelas, uma estratégia é dividir os termos em dois pares e fatorar cada par separadamente. Se o mesmo binômio aparecer nos dois produtos, extraia-o em evidência. A ordem original das parcelas pode ser alterada porque a adição é comutativa. Entretanto, cada parcela deve conservar seu sinal. Quando um grupo produz o oposto do binômio desejado, extrair um fator negativo pode permitir a coincidência. Nem toda expressão de quatro termos admite essa estratégia de maneira imediata."
      ],
      "worked": [
        "Em x²+2x+3x+6, agrupe x²+2x e 3x+6. O primeiro grupo fornece x(x+2); o segundo, 3(x+2). Extraindo x+2, obtemos (x+2)(x+3). A expansão gera x²+5x+6, que corresponde à soma original após reunir os termos semelhantes. Em ax−ay+bx−by, extraia a de um par e b do outro, chegando a (a+b)(x−y). Se os grupos forem x²−4x−2x+8, obtenha x(x−4)−2(x−4)=(x−2)(x−4). O sinal negativo diante do segundo grupo é indispensável para reproduzir a parcela positiva oito."
      ]
    },
    "Trinômio quadrado perfeito": {
      "theory": [
        "Um trinômio quadrado perfeito é a expansão do quadrado de um binômio. Para reconhecê-lo, identifique os quadrados dos termos extremos e calcule o dobro do produto de suas possíveis raízes. Esse valor precisa coincidir, em módulo, com o termo intermediário. Se o termo do meio é positivo, a forma usual é o quadrado da soma; se negativo, o quadrado da diferença. A presença de dois quadrados extremos não basta, pois um trinômio com termo central diferente não pode ser escrito dessa forma. O reconhecimento é útil na resolução de equações quadráticas pelo completamento de quadrados."
      ],
      "worked": [
        "Para x²−8x+16, os extremos são x² e 4². O dobro do produto é 8x e o sinal central é negativo; logo x²−8x+16=(x−4)². Em 9x²+12x+4, as raízes dos extremos são 3x e 2, cujo dobro do produto é 12x. Portanto o trinômio é (3x+2)². Compare x²−6x+16: apesar dos extremos quadrados, o termo central não é −8x, de modo que essa expressão não é o quadrado de x−4. Se o primeiro trinômio for igualado a zero, a única raiz real distinta é 4, com multiplicidade dois. Essa interpretação relaciona fatoração e gráfico da parábola."
      ]
    },
    "Trinômio de segundo grau": {
      "theory": [
        "Um trinômio quadrático mônico tem a forma x²+bx+c, com coeficiente do termo quadrático igual a um. Para fatorá-lo como (x+p)(x+q), procure números p e q que satisfaçam p+q=b e pq=c. As raízes da equação associada são −p e −q, não os próprios valores p e q. Quando os coeficientes são inteiros e os fatores também são inteiros, listar divisores da constante pode facilitar a busca. Se nenhum par simples satisfizer as condições, use o discriminante e a fórmula quadrática. Para um coeficiente principal diferente de um, a fatoração exige considerar esse coeficiente adicionalmente."
      ],
      "worked": [
        "Em x²+5x+6, os números 2 e 3 somam 5 e multiplicam 6. Assim a fatoração é (x+2)(x+3), com raízes −2 e −3 se a expressão estiver igualada a zero. Em x²−x−12, procure um produto negativo e soma −1: −4 e 3 satisfazem as condições, produzindo (x−4)(x+3). Para x²+2x+2, o discriminante é −4, então não existem fatores lineares reais. Para confirmar uma fatoração, desenvolva o produto e compare todos os coeficientes com o trinômio original. Não basta verificar somente o termo constante, pois diferentes pares podem ter o mesmo produto e somas diferentes."
      ]
    }
  },
  "Função afim": {
    "Sinal da inclinação e comportamento da reta": {
      "theory": [
        "Uma função afim f(x)=ax+b possui taxa de variação constante igual a a. Para duas entradas x₁<x₂, a diferença entre as saídas é f(x₂)−f(x₁)=a(x₂−x₁). Como a diferença entre as entradas é positiva, o sinal da diferença entre as saídas coincide com o sinal de a. Assim, quando a>0, a função é estritamente crescente; quando a<0, é estritamente decrescente; quando a=0, é constante. O coeficiente b desloca verticalmente a reta sem alterar sua inclinação. O comportamento de crescimento não depende de a saída ser positiva ou negativa, e a inclinação geométrica aparente depende da escala dos eixos."
      ],
      "worked": [
        "Para f(x)=4x−1, as saídas em x=−1, 0, 1 são −5, −1 e 3. Embora os dois primeiros valores sejam negativos, a função é crescente porque aumenta quatro unidades a cada avanço unitário da entrada. Em g(x)=−3x+7, as saídas em 0, 1, 2 são 7, 4 e 1; a função decresce mesmo com todas as saídas observadas positivas. A função h(x)=−8 permanece constante. Uma tarifa que diminui R$ 2 por unidade de desconto pode ser representada por P(d)=50−2d para valores admissíveis de d. O coeficiente −2 significa reais por unidade de desconto, não uma porcentagem. A análise do sinal fornece o sentido da variação, enquanto o módulo do coeficiente informa sua intensidade."
      ]
    },
    "Conceitos e fundamentos": {
      "theory": [
        "A função afim relaciona uma entrada x e uma saída f(x) por uma expressão da forma ax+b. A letra a representa uma taxa constante de variação, enquanto b corresponde ao valor inicial quando zero pertence ao domínio. Se a é diferente de zero, o gráfico no domínio real é uma reta não horizontal. Quando a vale zero, a função torna-se constante. A definição escolar pode incluir esse caso, ainda que não se trate de uma função de primeiro grau. A interpretação das grandezas e unidades é essencial para distinguir uma expressão abstrata de um modelo aplicado."
      ],
      "worked": [
        "Em f(x)=3x−2, substitua x por 4 e obtenha 12−2=10. As saídas para x=0,1,2 são −2,1,4, aumentando três unidades a cada avanço unitário. O valor inicial negativo não significa que a função seja decrescente. Para um serviço com custo inicial R$ 20 e cobrança de R$ 5 por unidade, a expressão C(n)=5n+20 é afim, mas o domínio de uma contagem de unidades é discreto. A expressão permite calcular C(6)=50 e comparar diferentes quantidades, sem autorizar a compra de uma quantidade negativa."
      ]
    },
    "Coeficiente angular": {
      "theory": [
        "O coeficiente angular a determina a taxa constante de variação da saída em relação à entrada. Para uma função f(x)=ax+b, a diferença f(x₂)−f(x₁) é igual a a(x₂−x₁). Assim, a relação entre essas diferenças fornece o mesmo coeficiente para quaisquer entradas distintas. Um valor positivo indica crescimento, um negativo indica decrescimento e zero corresponde a uma função constante. O coeficiente linear não modifica essa classificação. A aparência da inclinação pode variar se as escalas dos eixos forem modificadas; o valor matemático da taxa continua o mesmo."
      ],
      "worked": [
        "Na função f(x)=−3x+7, as saídas em x=0,1,2 são 7,4,1. A cada aumento unitário da entrada, a saída diminui três unidades, portanto a função é decrescente. Em g(x)=−3x−10, a inclinação é a mesma, embora o gráfico esteja deslocado verticalmente. Já h(x)=3x−10 cresce três unidades por avanço. Se duas funções apresentam coeficientes angulares iguais, suas retas são paralelas quando os interceptos diferem, ou coincidentes quando também possuem o mesmo intercepto. Comparar apenas a altura das retas em um ponto não revela o sentido de variação."
      ]
    },
    "Zero da função afim": {
      "theory": [
        "O zero de uma função é a entrada para a qual a saída se anula. Na função afim não constante, resolver ax+b=0 equivale a encontrar a abscissa da interseção do gráfico com o eixo horizontal. Como o coeficiente angular não é zero, existe uma única solução real. O intercepto vertical, por outro lado, é o ponto (0,b). Em aplicações, a raiz pode estar fora do domínio considerado e, nesse caso, não representa um evento possível. A função constante não nula não tem zeros, enquanto a função identicamente nula tem todos os pontos do domínio como zeros."
      ],
      "worked": [
        "Para f(x)=3x−12, resolva 3x−12=0, chegando a x=4. O ponto de interseção horizontal é (4,0), e a interseção vertical é (0,−12). Substituir 4 confirma f(4)=0. Em um modelo de estoque S(t)=80−5t, a raiz t=16 indica o instante em que o estoque se esgota, se a taxa de retirada for constante. Depois desse instante, valores negativos deixam de representar a quantidade física disponível. Para f(x)=2x+8, a raiz −4 é matematicamente válida, mas pode não ter significado se a entrada representar apenas quantidades não negativas."
      ]
    },
    "Modelagem com função afim": {
      "theory": [
        "Uma tarifa com parcela fixa e cobrança variável por unidade é representada por uma função afim quando o preço unitário permanece constante. O coeficiente angular precisa ter unidade de custo por unidade da grandeza de entrada, enquanto o coeficiente linear possui unidade de custo. Esse modelo depende de condições como ausência de descontos progressivos, mudanças de faixa e cobranças adicionais. Se houver alterações na regra de preço, talvez seja necessário utilizar uma função definida por partes. A escolha do domínio deve respeitar o tipo de quantidade cobrada, que pode ser contínua ou discreta."
      ],
      "worked": [
        "Uma corrida cobra R$ 4 fixos e R$ 3 por quilômetro. O modelo é C(d)=3d+4, com d não negativo. Para seis quilômetros, C(6)=18+4=22 reais. Para dez quilômetros, o valor é R$ 34, e a diferença entre as duas viagens é 4·3=12 reais. Se o passageiro dispõe de R$ 40, resolva 3d+4≤40 e encontre d≤12 km. O resultado é válido enquanto a tarifa por quilômetro permanecer constante e não houver taxas adicionais. Dobrar a distância não dobra o valor total, porque a parcela fixa é cobrada apenas uma vez."
      ]
    },
    "Intercepto no eixo vertical": {
      "theory": [
        "O intercepto vertical de uma função afim é obtido avaliando a expressão na entrada zero. Como ax se anula nessa entrada, a saída é b. O ponto correspondente é (0,b), e não (b,0). Esse intercepto pode representar um valor inicial, uma tarifa fixa ou uma condição de referência. Em um gráfico cujo domínio não inclui zero, o intercepto pertence à reta que prolonga a expressão, mas não necessariamente ao gráfico da função restrita. O deslocamento vertical de uma reta altera b sem modificar sua inclinação. Uma função com b=0 passa pela origem."
      ],
      "worked": [
        "Em f(x)=2x+5, substitua zero e obtenha f(0)=5, portanto o ponto de interseção é (0,5). Em g(x)=2x−3, o ponto correspondente é (0,−3); as duas retas têm a mesma inclinação e estão separadas verticalmente por oito unidades. Um tanque com 50 litros iniciais que recebe quatro litros por minuto pode ser descrito por V(t)=4t+50. O intercepto 50 representa o conteúdo antes do início do enchimento. Se o domínio do modelo começar em t=2, o valor inicial do intervalo será V(2)=58, embora o coeficiente linear continue sendo 50. Essa diferença evita confundir o primeiro ponto observado com o intercepto da expressão."
      ]
    },
    "Taxa de variação": {
      "theory": [
        "A taxa média de variação mede a diferença entre as saídas dividida pela diferença entre as entradas. Em uma função afim, essa taxa é constante e coincide com o coeficiente angular a. Por isso, aumentar a entrada em uma quantidade h modifica a saída em ah, independentemente do ponto inicial. A unidade da taxa resulta da divisão entre a unidade da saída e a unidade da entrada. Quando a função não é afim, taxas calculadas em intervalos diferentes podem variar. Assim, a constância da taxa é uma característica fundamental da modelagem linear afim."
      ],
      "worked": [
        "Para f(x)=5x−1, um aumento de três unidades em x produz aumento de 5·3=15 na saída. Escolhendo x=2 e x=5, temos f(2)=9 e f(5)=24; a diferença é 15. A partir de x=10 até x=13, o aumento também é 15. Em um deslocamento descrito por s(t)=20+8t, com posição em metros e tempo em segundos, a taxa é 8 m/s. A diferença entre posições após cinco segundos é 40 m, independentemente da posição inicial. Se a taxa for negativa, o deslocamento orientado também será negativo, embora a distância percorrida possa ser positiva."
      ]
    },
    "Plano cartesiano e pares ordenados": {
      "theory": [
        "Um gráfico cartesiano associa a cada entrada autorizada a saída produzida pela função. Em um par ordenado (x,y), a primeira coordenada representa a posição horizontal e a segunda a vertical. Trocar as coordenadas geralmente produz outro ponto. Para verificar se um ponto pertence ao gráfico, substitua sua abscissa na lei da função e compare a saída calculada com sua ordenada. O gráfico de uma função afim com domínio real é uma reta; se o domínio for discreto, apenas os pontos correspondentes às entradas admissíveis devem ser considerados. A escala de cada eixo precisa ser lida antes de interpretar as posições."
      ],
      "worked": [
        "Para f(x)=x+3, o ponto (2,5) pertence ao gráfico porque f(2)=5. Já (5,2) não pertence, pois f(5)=8. A tabela de valores para x igual a −1, 0 e 1 fornece os pares (−1,2), (0,3) e (1,4). Marcando esses pontos, observamos uma reta crescente que intercepta o eixo vertical em três. Se x representar a quantidade de produtos comprados, somente valores inteiros não negativos serão admissíveis, embora a fórmula exista para qualquer real. Desenhar a reta como referência visual não significa que todos os pontos intermediários representem compras possíveis."
      ]
    },
    "Coeficiente linear": {
      "theory": [
        "O coeficiente linear b é a parcela da expressão ax+b que independe da entrada. Ele estabelece a posição vertical da reta quando a entrada é zero. Alterar b desloca o gráfico para cima ou para baixo, sem modificar a taxa de variação determinada por a. Em uma situação contextualizada, b pode representar um saldo inicial, uma taxa de adesão ou uma distância de referência. A unidade de b precisa coincidir com a unidade da saída. Se o modelo não admitir entrada zero, a interpretação de b como valor observado inicial deve ser feita com cuidado, pois ele pode ser apenas um parâmetro da extrapolação."
      ],
      "worked": [
        "Para f(x)=2x+6, temos f(0)=6 e o ponto de interseção com o eixo vertical é (0,6). A função g(x)=2x+2 possui o mesmo coeficiente angular e intercepto quatro unidades abaixo. Em um serviço com cobrança de R$ 15 de adesão e R$ 4 por unidade, C(n)=4n+15. O coeficiente linear é 15 reais, enquanto o angular é quatro reais por unidade. Se o serviço exigir compra mínima de três unidades, o menor custo admissível é C(3)=27, não 15. O parâmetro fixo continua sendo 15, mas zero não pertence ao domínio comercial. Diferenciar parcela fixa e menor preço praticável evita conclusões equivocadas."
      ]
    },
    "Raiz da função afim": {
      "theory": [
        "A raiz de uma função afim não constante pode ser encontrada pela operação inversa sobre a expressão ax+b. Ao igualar a saída a zero, obtemos ax=−b e, dividindo por a, chegamos a x=−b/a. No gráfico, esse valor identifica onde a reta cruza o eixo horizontal. A raiz também permite organizar o estudo do sinal da função: quando a é positivo, as saídas são negativas à esquerda da raiz e positivas à direita; quando a é negativo, ocorre o contrário. A interpretação depende de a entrada pertencer ao domínio efetivamente considerado."
      ],
      "worked": [
        "Em f(x)=3x−12, a raiz é 4. Para x=3, temos f(3)=−3; para x=5, temos f(5)=3. Como a inclinação é positiva, as saídas mudam de negativas para positivas ao atravessar o zero. Em L(q)=10q−120, que representa lucro em reais para uma produção q com margem unitária de dez reais e custo fixo de 120, a raiz q=12 corresponde ao ponto de equilíbrio do modelo. Para q=10, há prejuízo de R$ 20; para q=15, lucro de R$ 30. As hipóteses de custo e receita constantes precisam ser satisfeitas para essa interpretação."
      ]
    },
    "Construção do gráfico": {
      "theory": [
        "Dois pontos distintos de uma função afim com abscissas diferentes são suficientes para determinar sua reta. Uma estratégia conveniente é escolher x=0 para identificar o intercepto vertical e outra entrada simples para obter um segundo ponto. Quando a raiz é facilmente calculada, ela também pode ser utilizada como ponto de referência. É importante marcar as escalas corretamente e não confundir as coordenadas horizontais e verticais. Um terceiro ponto pode servir como verificação do alinhamento. Se o domínio for limitado a um intervalo, o gráfico deve mostrar somente o trecho permitido, indicando se as extremidades estão incluídas."
      ],
      "worked": [
        "Para f(x)=2x−3, obtenha f(0)=−3 e f(2)=1. Marque (0,−3) e (2,1), depois trace a reta que passa pelos dois pontos. A raiz é x=3/2, de modo que o ponto (1,5;0) deve estar sobre a mesma reta. Para x=3, f(3)=3, fornecendo um terceiro ponto de conferência. Se o domínio for [0,2], desenhe apenas o segmento entre os dois pontos iniciais, incluindo as extremidades. Caso x represente unidades inteiras de produção, os únicos pontos desse intervalo seriam aqueles com entradas 0,1 e 2. O desenho deve comunicar tanto a lei quanto seu domínio."
      ]
    },
    "Taxa de variação entre pontos": {
      "theory": [
        "Quando dois pontos de uma reta são conhecidos, o coeficiente angular é a razão entre a diferença vertical e a diferença horizontal. A ordem de subtração deve ser a mesma nas duas diferenças. Se as abscissas coincidirem, a divisão por zero impede calcular uma taxa finita; nesse caso, os pontos definem uma reta vertical e não uma função afim de x. Para pontos com ordenadas iguais, a diferença vertical é zero e a reta é horizontal. A taxa calculada informa quanto a saída varia por unidade da entrada, e pode ser interpretada em grandezas físicas ou financeiras."
      ],
      "worked": [
        "Entre os pontos (0,1) e (2,7), a variação vertical é 6 e a horizontal é 2, portanto a inclinação é 3. Invertendo simultaneamente a ordem dos pontos, obtemos (1−7)/(0−2)=3. A expressão da reta é f(x)=3x+1, pois seu intercepto vertical já é conhecido. Entre (1,8) e (4,2), a inclinação é −6/3=−2. Esse resultado indica redução de duas unidades na saída para cada unidade adicional na entrada. Em uma tabela de custo, se o valor passa de R$ 40 para R$ 70 quando a quantidade passa de cinco para dez, a taxa é R$ 6 por unidade."
      ]
    },
    "Determinação da lei da função": {
      "theory": [
        "Para determinar uma função afim a partir de dois valores conhecidos, precisamos encontrar simultaneamente os parâmetros a e b. Primeiro calcule a pela diferença entre as saídas dividida pela diferença entre as entradas, desde que as entradas sejam distintas. Depois substitua um dos pares na igualdade y=ax+b para isolar b. A expressão obtida deve reproduzir os dois pares usados. Essa conferência detecta erros de sinal ou de substituição. Se forem fornecidos três ou mais pontos, verifique se todos apresentam a mesma taxa de variação; caso contrário, uma única função afim não representa exatamente os dados. A modelagem aproximada seria outro problema."
      ],
      "worked": [
        "Suponha f(0)=4 e f(2)=10. A taxa vale (10−4)/(2−0)=3 e b=4, portanto f(x)=3x+4. Substituindo 2, confirmamos f(2)=10. Para pontos (2,7) e (5,19), calcule a=(19−7)/(5−2)=4. Na primeira associação, 7=4·2+b, logo b=−1. Assim f(x)=4x−1 e f(5)=19. Se um terceiro dado for (6,30), ele não pertence à mesma reta, pois a expressão fornece 23. Não altere a taxa para acomodar somente o último ponto: é preciso reconhecer a incompatibilidade e decidir se os dados contêm erro ou se o fenômeno não segue uma lei afim."
      ]
    },
    "Função afim no cotidiano": {
      "theory": [
        "Em problemas cotidianos, uma função afim pode representar situações em que a quantidade inicial é fixa e a variação por unidade permanece constante. Antes de calcular, identifique o significado da entrada, a parcela fixa, a taxa e as unidades. O modelo é diferente de uma proporcionalidade direta quando a parcela fixa não é zero, pois dobrar a entrada não dobra necessariamente a saída. Também é importante reconhecer situações em que a taxa muda após determinado limite, exigindo mais de uma expressão. Uma descrição verbal de tarifa deve ser traduzida integralmente, sem assumir condições comerciais ausentes do enunciado."
      ],
      "worked": [
        "Considere como exemplo uma corrida com taxa fixa de R$ 4 e preço de R$ 3 por quilômetro. Para cinco quilômetros, C(5)=3·5+4=19 reais. Uma segunda corrida de dez quilômetros custa R$ 34, e não 38, porque a taxa fixa não dobra. Se houver uma cobrança adicional de R$ 5 após dez quilômetros, a lei anterior não descreve mais sozinha todas as viagens. Para comparar dois serviços, use a mesma distância e inclua todas as parcelas exigidas. O exemplo ilustra como identificar a parte fixa e a parte variável; os valores de uma questão específica devem sempre ser obtidos do enunciado correspondente."
      ]
    },
    "Interseção entre duas retas": {
      "theory": [
        "O ponto de interseção de duas retas representadas por funções afins ocorre quando ambas fornecem a mesma saída para a mesma entrada. Para encontrá-lo, iguale as expressões e resolva a equação resultante. Depois substitua a entrada encontrada em uma das funções para obter a ordenada. Quando os coeficientes angulares são diferentes, existe uma interseção única no domínio real. Quando são iguais, as retas são coincidentes se os interceptos também forem iguais, ou paralelas distintas se os interceptos forem diferentes. Em problemas aplicados, a interseção só é relevante quando a entrada pertence aos domínios dos dois modelos."
      ],
      "worked": [
        "Para f(x)=3x e g(x)=x+8, iguale 3x=x+8. Subtraindo x, obtenha 2x=8 e x=4. Ambas as funções fornecem 12, portanto o ponto é (4,12). Em dois planos de serviço, A(n)=20+2n e B(n)=8+4n, os preços são iguais quando 20+2n=8+4n, ou seja, n=6. Para n=3, A custa 26 e B custa 20; para n=10, A custa 40 e B custa 48. O ponto de equilíbrio permite determinar qual alternativa é mais econômica de cada lado do limite, considerando quantidades admissíveis e eventuais condições adicionais."
      ]
    }
  },
  "Função quadrática": {
    "Vértice e otimização em domínio restrito": {
      "theory": [
        "O vértice de f(x)=ax²+bx+c ocorre em xᵥ=−b/(2a). A ordenada correspondente é f(xᵥ). Para a>0, esse ponto é mínimo global no domínio real; para a<0, é máximo global. Entretanto, problemas de área, tempo ou produção frequentemente impõem um intervalo de entradas admissíveis. Nesse caso, o extremo global da parábola pode não ser viável. Em um intervalo fechado, avalie os dois extremos e também o vértice, caso ele pertença ao intervalo. Compare as saídas para identificar a maior e a menor. Se as entradas forem inteiras, examine os inteiros admissíveis mais próximos do vértice, além das extremidades quando necessário."
      ],
      "worked": [
        "Considere A(x)=12x−x² com x entre zero e quatro. A parábola possui concavidade para baixo e vértice em x=6, onde a função irrestrita assume 36. Mas seis está fora do domínio estabelecido. As extremidades fornecem A(0)=0 e A(4)=32; como a função cresce até seis, o máximo admissível é 32. Em f(x)=x²−6x+2, a abscissa do vértice é 6/2=3 e a ordenada é −7. Se restringirmos x ao intervalo [4,7], o mínimo será f(4)=−6, não −7. O exemplo mostra por que obter a fórmula do vértice é apenas parte da solução. Antes de comunicar uma resposta, confira se ela satisfaz as restrições originais e informe a unidade adequada."
      ]
    },
    "Raízes por fatoração com coeficiente não unitário": {
      "theory": [
        "Uma equação quadrática com coeficiente principal diferente de um pode ser resolvida por fatoração quando encontramos dois fatores lineares compatíveis com seus coeficientes. Ao expandir (px+q)(rx+s), obtemos prx²+(ps+qr)x+qs. Assim, o produto dos coeficientes de x deve reproduzir a, o produto das constantes deve reproduzir c e a soma dos produtos cruzados deve reproduzir b. Se os fatores forem encontrados, igualamos cada um a zero pela propriedade do produto nulo. A fatoração pode exigir tentativas organizadas, especialmente quando os coeficientes não são primos. Quando não há fatores simples reconhecíveis, a fórmula quadrática oferece um método geral para determinar as raízes reais, caso existam."
      ],
      "worked": [
        "Para 3x²−7x+2=0, procure coeficientes 3 e 1 e constantes cujo produto seja 2. Escolhendo −1 e −2, temos (3x−1)(x−2). Os produtos cruzados fornecem −6x−x=−7x. Igualando os fatores a zero, encontramos x=1/3 e x=2. Substituindo x=2 na equação original, obtemos 12−14+2=0. Outro exemplo é 2x²−7x+3=(2x−1)(x−3), com raízes 1/2 e 3. Não descarte o coeficiente do fator linear: em 3x−1=0, a solução é 1/3, não 1. Para verificar a fatoração antes de resolver, reconstrua a expressão original pela distributividade. Se a igualdade não estiver igualada a zero, primeiro transfira os termos para um mesmo membro."
      ]
    },
    "Conceitos e fundamentos": {
      "theory": [
        "O grau dois significa que a maior potência da variável com coeficiente não nulo é x². A função quadrática pode apresentar um termo linear e uma constante, mas estes não são obrigatórios. Sua taxa de variação entre entradas igualmente espaçadas não é constante: a diferença entre as saídas muda regularmente. O gráfico possui simetria em relação a uma reta vertical. Encontrar os zeros, o vértice e a interseção vertical permite descrever a forma geral da parábola sem calcular uma tabela extensa."
      ],
      "worked": [
        "Para f(x)=x²−16, os zeros são 4 e −4, pois ambos possuem quadrado igual a 16. O vértice é (0,−16), e o gráfico tem concavidade para cima. A tabela para x=−5,−4,0,4,5 fornece 9,0,−16,0,9. A igualdade das saídas em posições opostas demonstra a simetria desse exemplo. Se a entrada representa uma medida física não negativa, apenas a raiz 4 pode ser admissível. O domínio de uma aplicação precisa ser analisado separadamente do domínio natural da expressão polinomial."
      ]
    },
    "Concavidade e coeficiente a": {
      "theory": [
        "O sinal de a determina a orientação da abertura da parábola, pois podemos escrever a função na forma a(x−h)²+k. O quadrado é sempre não negativo; multiplicado por a positivo, acrescenta valores a k. Quando a é negativo, subtrai valores de k. Consequentemente, o vértice é um mínimo no primeiro caso e máximo no segundo. O módulo de a controla a rapidez com que as saídas se afastam do valor do vértice, considerando a mesma escala nos eixos. O termo constante não determina a concavidade."
      ],
      "worked": [
        "Em f(x)=2x²−3x+1, a=2, portanto a abertura é para cima. Em g(x)=−2x²−3x+1, a abertura é para baixo. Compare ainda h(x)=x² e j(x)=3x²: ambas possuem vértice na origem, mas em x=2 as saídas são 4 e 12. Para o mesmo deslocamento horizontal, j afasta-se mais do vértice. Uma parábola com a positivo não precisa estar totalmente acima do eixo horizontal; por exemplo, x²−4 assume valores negativos entre −2 e 2."
      ]
    },
    "Discriminante e raízes": {
      "theory": [
        "O discriminante Δ permite decidir quantas soluções reais existem antes de aplicar a fórmula resolutiva. Ele aparece dentro da raiz quadrada em x=(−b±√Δ)/(2a). Se for positivo, os dois sinais geram valores distintos; se for zero, ambos produzem o mesmo valor; se for negativo, a raiz não é real. Identifique os coeficientes com seus sinais e lembre que a não pode ser zero. O discriminante também permite verificar se uma fatoração em dois fatores lineares reais é possível."
      ],
      "worked": [
        "Em x²−4x+4=0, temos a=1, b=−4 e c=4. Assim Δ=16−16=0 e a raiz dupla é 2. Em x²−5x+6=0, Δ=25−24=1, fornecendo as raízes 2 e 3. Em x²+4x+5=0, Δ=16−20=−4, portanto não há raízes reais. Para 2x²+3x−2=0, Δ=9+16=25: o termo −4ac é positivo porque c é negativo. As raízes são 1/2 e −2. A substituição de cada valor na igualdade original confirma o cálculo."
      ]
    },
    "Vértice da parábola": {
      "theory": [
        "O vértice pode ser determinado por completamento de quadrados. A expressão ax²+bx+c equivale a a(x+b/(2a))²+c−b²/(4a). Assim a abscissa do vértice é −b/(2a), e sua ordenada é o valor calculado nessa entrada. A ordenada não deve ser confundida com o termo constante c, que corresponde à saída em zero. Quando a função possui duas raízes reais distintas, a abscissa do vértice é a média delas. Essa simetria fornece uma conferência independente do cálculo."
      ],
      "worked": [
        "Para f(x)=x²−6x+5, encontramos xᵥ=3 e f(3)=9−18+5=−4. O vértice é (3,−4), e a função pode ser escrita (x−3)²−4. As raízes são 1 e 5, cuja média é 3. Os pontos em x=2 e x=4 possuem saída −3, pois estão igualmente distantes do eixo de simetria. Como a é positivo, −4 é o mínimo no domínio real. Se o domínio estiver restrito a x≥4, o vértice não pertence a ele e o menor valor admissível será f(4)=−3."
      ]
    },
    "Raízes por fatoração": {
      "theory": [
        "Para uma função quadrática, os zeros são as entradas em que a expressão se anula. Se pudermos escrever a expressão como produto de dois fatores lineares, a propriedade do produto nulo transforma uma equação quadrática em duas equações mais simples. Para x²+bx+c, procure dois números cuja soma seja b e cujo produto seja c. Os sinais das raízes são opostos aos sinais das constantes dos fatores mônicos. Se não for possível reconhecer fatores facilmente, a fórmula quadrática continua sendo um método geral para raízes reais. Não se deve igualar fatores a zero quando o produto está igualado a outro valor sem antes reorganizar a equação."
      ],
      "worked": [
        "Em x²−5x+6=0, os números −2 e −3 somam −5 e multiplicam 6. Logo (x−2)(x−3)=0, fornecendo x=2 ou x=3. A expansão do produto recupera os três termos da expressão original. Para x²+x−12=0, os números 4 e −3 satisfazem as condições e obtemos (x+4)(x−3)=0, com raízes −4 e 3. Em x²−6x+9=0, temos (x−3)²=0 e uma raiz real distinta, de multiplicidade dois. Substituir cada solução na equação inicial confirma que nenhum fator foi interpretado com sinal incorreto."
      ]
    },
    "Valor máximo": {
      "theory": [
        "Quando a é negativo, a parábola abre para baixo e o vértice representa a maior saída possível no domínio real. A abscissa do vértice informa a entrada que produz esse máximo, enquanto a ordenada informa o valor máximo propriamente dito. Essas duas quantidades têm funções diferentes e podem possuir unidades diferentes em aplicações. Para obter o máximo, calcule primeiro xᵥ=−b/(2a) e depois substitua esse valor na função. Em um domínio fechado que não contém o vértice, compare os valores nas extremidades. Se a variável representa uma contagem, pode ser necessário avaliar os inteiros mais próximos do vértice."
      ],
      "worked": [
        "Para f(x)=−x²+6x, temos a=−1 e b=6. Assim xᵥ=3 e f(3)=−9+18=9, o valor máximo. A expressão também pode ser escrita 9−(x−3)², que nunca supera 9 porque o quadrado é não negativo. As raízes são 0 e 6, igualmente distantes da posição 3. Se o domínio estiver limitado ao intervalo [0,2], o valor máximo admissível será f(2)=8. Em um problema de lucro, a abscissa pode representar quantidade produzida e a ordenada pode representar reais; informar apenas o número 3 não responderia a uma pergunta sobre o lucro máximo."
      ]
    },
    "Coeficientes da função quadrática": {
      "theory": [
        "Identificar corretamente os coeficientes significa escrever a expressão em ordem de grau e observar o sinal de cada parcela. Em ax²+bx+c, a determina a concavidade e deve ser diferente de zero. O termo b influencia a posição horizontal do vértice por meio da razão −b/(2a). O termo c corresponde à saída na entrada zero e pode ser positivo, negativo ou nulo. Quando uma parcela não aparece, seu coeficiente é zero. Uma mudança em b pode modificar simultaneamente a posição do vértice e a quantidade de raízes reais; portanto cada coeficiente deve ser interpretado em conjunto com os demais."
      ],
      "worked": [
        "Em f(x)=−3x²+7, identificamos a=−3, b=0 e c=7. A abertura é para baixo, o eixo de simetria é x=0 e o intercepto vertical é (0,7). Em g(x)=2x²−5x, a=2, b=−5 e c=0; a abertura é para cima e a origem é uma raiz. Para h(x)=4−x+3x², reorganize como 3x²−x+4: a=3, b=−1 e c=4. Essa reorganização evita tomar a primeira constante escrita como coeficiente quadrático. Se a valer zero, a expressão se reduz a uma função afim ou constante, e não se aplica a fórmula do vértice quadrático."
      ]
    },
    "Valor numérico de uma função quadrática": {
      "theory": [
        "Calcular f(k) exige substituir a entrada k em todas as ocorrências da variável, preservando a estrutura da expressão. Quando a entrada é negativa, utilize parênteses antes de elevar ao quadrado. A potência de uma base negativa com expoente dois é positiva, mas o coeficiente que multiplica essa potência pode ser negativo. Depois de calcular as potências, efetue os produtos e somente então reúna as parcelas. Avaliar uma função não equivale a resolver uma equação: na avaliação, a entrada já é conhecida, enquanto na resolução buscamos entradas que produzem uma saída especificada."
      ],
      "worked": [
        "Para f(x)=x²+2x, temos f(2)=4+4=8. Para f(−2), substitua com parênteses: (−2)²+2(−2)=4−4=0. Em g(x)=−2x²+3x−1, obtenha g(−3)=−2·9−9−1=−28. O sinal externo ao quadrado deve ser preservado. Para calcular f(a+1), substituímos x por a+1 em todos os termos: (a+1)²+2(a+1)=a²+4a+3. Esse resultado ainda depende de a e pode ser usado em transformações posteriores. Conferir valores simples como zero permite identificar o termo constante e detectar erros de cópia antes de prosseguir."
      ]
    },
    "Fórmula resolutiva de Bhaskara": {
      "theory": [
        "A fórmula resolutiva de uma equação de segundo grau pode ser obtida por completamento de quadrados. Comece organizando todos os termos no mesmo membro, de modo que ax²+bx+c=0, com a diferente de zero. Calcule Δ=b²−4ac e avalie seu sinal. Se Δ for não negativo, substitua os coeficientes na expressão x=(−b±√Δ)/(2a), lembrando que o denominador divide todo o numerador. Os sinais positivo e negativo da raiz correspondem às duas possibilidades da fórmula, que coincidem quando Δ=0. Não omita coeficientes ausentes: se não houver termo linear, b=0."
      ],
      "worked": [
        "Em x²−6x+8=0, a=1, b=−6 e c=8. O discriminante é 36−32=4. Assim x=(6±2)/2, fornecendo as raízes 4 e 2. Verifique 16−24+8=0 e 4−12+8=0. Para 2x²+x−3=0, Δ=1+24=25 e x=(−1±5)/4; as raízes são 1 e −3/2. É possível conferir pela soma das raízes, que vale −b/a, e pelo produto, que vale c/a. No segundo exemplo, a soma é −1/2 e o produto é −3/2. Essas verificações ajudam a localizar erros de sinais ou de divisão."
      ]
    },
    "Discriminante e interseções com eixo x": {
      "theory": [
        "Uma interseção com o eixo horizontal ocorre quando a ordenada é zero. Por isso, os zeros de uma função quadrática correspondem aos pontos em que a parábola encontra esse eixo. Com discriminante positivo, existem dois pontos distintos. Com discriminante zero, existe um único ponto, situado no vértice, e a parábola é tangente ao eixo. Com discriminante negativo, não ocorre interseção real. A concavidade indica para qual lado a parábola abre e, em ausência de raízes, determina se todos os valores da função são positivos ou negativos. O eixo vertical possui outra interpretação: sua interseção ocorre em x=0."
      ],
      "worked": [
        "A função f(x)=x²−4x+4=(x−2)² toca o eixo x no ponto (2,0), sem atravessá-lo. Já g(x)=x²−4 cruza o eixo nos pontos (−2,0) e (2,0). A função h(x)=x²+1 possui discriminante negativo e permanece acima do eixo horizontal. Em j(x)=−x²−1, também não há zeros, mas toda a parábola permanece abaixo do eixo. A quantidade de interseções não depende da escala usada para desenhar o gráfico. Se o domínio estiver restrito a apenas parte dos reais, uma raiz calculada fora desse intervalo não aparecerá no gráfico correspondente."
      ]
    },
    "Máximo e mínimo": {
      "theory": [
        "A natureza do extremo de uma quadrática depende do sinal do coeficiente principal. Para a positivo, o vértice é mínimo global; para a negativo, é máximo global. No domínio real completo, uma função com concavidade para cima não possui máximo finito, e uma função com concavidade para baixo não possui mínimo finito. Em um intervalo fechado, entretanto, ambas possuem maior e menor valor, determinados pela comparação do vértice admissível com as extremidades. Em problemas de otimização, a variável de decisão precisa ser definida antes de aplicar a fórmula, e o resultado deve ser interpretado com a unidade da grandeza."
      ],
      "worked": [
        "Para f(x)=−x²+6x, o vértice ocorre em x=3 e a saída máxima é 9. Já g(x)=x²−6x+10 possui vértice em x=3 e saída mínima 1. No intervalo [0,2], a primeira função é crescente e tem máximo 8 e mínimo 0. A segunda é decrescente nesse intervalo e apresenta mínimo g(2)=2 e máximo g(0)=10. Em uma aplicação de produção, se a quantidade permitida for inteira, avalie os valores inteiros admissíveis próximos do vértice quando ele não for inteiro. Isso impede recomendar uma quantidade fracionária impossível apenas porque a fórmula fornece um extremo contínuo."
      ]
    },
    "Eixo de simetria": {
      "theory": [
        "A simetria da parábola significa que duas entradas igualmente distantes da abscissa do vértice produzem a mesma saída. Escrevendo a função como a(x−h)²+k, as entradas h−d e h+d resultam ambas em ad²+k. O eixo de simetria é a reta vertical x=h, com h=−b/(2a). Essa reta não é o próprio gráfico da função, mas uma referência geométrica que divide a parábola em duas partes espelhadas. Quando existem duas raízes reais distintas, sua média fornece h. A simetria também ajuda a construir gráficos a partir de poucos valores calculados."
      ],
      "worked": [
        "Em f(x)=x²−8x+1, o eixo é x=4. Completando o quadrado, obtemos (x−4)²−15. Assim f(3)=f(5)=−14, e f(2)=f(6)=−11. O vértice é (4,−15). Para g(x)=−2x²+12x−10, o eixo é x=3, e as saídas em x=2 e x=4 coincidem. Se conhecemos um ponto (1,5) sobre uma parábola cujo eixo é x=4, seu ponto simétrico possui abscissa 7 e a mesma ordenada 5. O cálculo utiliza a igualdade das distâncias horizontais, e não a troca das duas coordenadas do ponto."
      ]
    },
    "Sinal da função quadrática": {
      "theory": [
        "O estudo do sinal determina onde a saída da função é positiva, negativa ou nula. Quando existem duas raízes reais distintas, a reta numérica fica dividida em três regiões. Para a positivo, a função é positiva nas regiões exteriores e negativa entre as raízes. Para a negativo, a distribuição é invertida. Se há uma raiz dupla, o sinal não muda ao atravessá-la, pois a expressão contém um fator quadrado. Se não existem raízes reais, o sinal permanece constante e acompanha o sinal do coeficiente principal. Em inequações não estritas, as raízes podem pertencer à solução."
      ],
      "worked": [
        "Considere f(x)=(x−2)(x−6). Para x=0, os dois fatores são negativos e o produto é 12, positivo. Para x=4, o produto é 2·(−2)=−4, negativo. Para x=7, é 5, positivo. Logo f(x)<0 exatamente em (2,6), enquanto f(x)≤0 em [2,6]. Em g(x)=−(x−2)², todos os valores são não positivos e o único zero é 2. Já h(x)=x²+1 é positiva para qualquer real. É útil combinar a localização dos zeros com a concavidade, em vez de presumir que toda função quadrática muda de sinal ao cruzar uma raiz."
      ]
    },
    "Problemas de área com parábolas": {
      "theory": [
        "Uma área retangular pode ser modelada por uma quadrática quando a soma das dimensões é fixa. Se o perímetro é P, a soma da largura e do comprimento é P/2. Escolhendo x como largura, o comprimento será P/2−x, e a área será x(P/2−x). O coeficiente quadrático é negativo, portanto o máximo ocorre no vértice. O domínio deve garantir dimensões positivas; valores fora desse intervalo não representam retângulos físicos. As unidades de entrada são de comprimento, enquanto a saída é expressa em unidades quadradas. Essa construção explica a origem da função, em vez de apenas fornecer uma fórmula pronta."
      ],
      "worked": [
        "Para perímetro 20, a soma das dimensões é 10. Logo A(x)=x(10−x)=−x²+10x, com 0<x<10. O vértice ocorre em x=5, produzindo área máxima 25 unidades quadradas. A outra dimensão também é 5, formando um quadrado. Para largura 3, o comprimento é 7 e a área vale 21; para largura 4, a área vale 24. A expressão 25−(x−5)² comprova que nenhuma dimensão admissível produz área superior a 25. Se uma restrição adicional exigir largura até 4, o máximo passará a 24, mostrando que a otimização depende de todas as condições do problema."
      ]
    }
  },
  "Funções exponenciais e logarítmicas": {
    "Crescimento percentual por períodos sucessivos": {
      "theory": [
        "Quando uma quantidade sofre aumento proporcional ao valor atual a cada período, a variação é multiplicativa. Se a taxa constante é r em forma decimal, o fator de crescimento é 1+r e o modelo discreto é Qₙ=Q₀(1+r)ⁿ. Essa relação pressupõe a mesma taxa em todos os períodos e ausência de outros acréscimos ou retiradas não previstos. O crescimento acumulado é (1+r)ⁿ−1, que não coincide geralmente com n·r. Para taxas positivas, a diferença aparece porque cada incremento seguinte incide também sobre os aumentos anteriores. A unidade temporal da taxa deve coincidir com a unidade usada no expoente."
      ],
      "worked": [
        "Uma população inicial de 200 indivíduos cresce dez por cento por período. Após o primeiro período, obtemos 200·1,10=220. Após o segundo, 220·1,10=242; após o terceiro, 242·1,10=266,2. O aumento acumulado após três períodos é 33,1%, não 30%. Em uma projeção populacional, o valor fracionário indica uma estimativa, não uma contagem física exata. Para comparar duas taxas diferentes, como 20% seguidos de 5%, multiplique os fatores: 1,20·1,05=1,26, o que corresponde a 26%. Se uma quantidade aumenta dez por cento e depois diminui dez por cento, o fator combinado é 1,10·0,90=0,99. A perda de um por cento ocorre porque o segundo percentual incide sobre uma base diferente."
      ]
    },
    "Conceitos e fundamentos": {
      "theory": [
        "A função exponencial possui a variável no expoente e base positiva diferente de um. Seu resultado é sempre positivo, embora a entrada possa ser qualquer real. A função logarítmica realiza a operação inversa: dado um resultado positivo, identifica qual expoente da base o produz. Assim, o domínio da logarítmica corresponde à imagem da exponencial, e vice-versa. As duas funções de mesma base possuem gráficos simétricos em relação à reta y=x. Essa relação é útil para resolver problemas em que a incógnita representa tempo ou número de períodos de uma transformação multiplicativa."
      ],
      "worked": [
        "Como 10²=100, temos log₁₀(100)=2. Analogamente, 2³=8 implica log₂(8)=3, e 2⁻³=1/8 implica log₂(1/8)=−3. O expoente negativo é admissível e produz um argumento positivo menor que um. Em um modelo de duplicação Q(t)=50·2ᵗ, a quantidade após três períodos é 400. Para encontrar quando ela chega a 800, resolvemos 2ᵗ=16, ou t=log₂(16)=4. A exponencial calcula a quantidade a partir do tempo; o logaritmo recupera o tempo a partir da quantidade. Um argumento zero ou negativo não admite logaritmo real nessas condições."
      ]
    },
    "Crescimento exponencial": {
      "theory": [
        "Para uma base maior que um, a função exponencial é estritamente crescente. Quando a entrada aumenta uma unidade, a saída é multiplicada pela base, e não acrescida de um valor fixo. Esse mecanismo caracteriza modelos de crescimento por fatores sucessivos. A taxa percentual por período é obtida subtraindo um da base multiplicativa. Se o valor inicial for Q₀, a expressão Q₀·aᵗ modela a evolução com fator a constante. O domínio prático pode conter apenas períodos inteiros, mesmo quando a função matemática está definida para entradas reais."
      ],
      "worked": [
        "Na função f(x)=3ˣ, temos f(0)=1, f(1)=3, f(2)=9 e f(3)=27. As diferenças são 2, 6 e 18, enquanto a razão entre valores consecutivos é sempre três. Em uma população inicialmente igual a 200 que triplica a cada período, o modelo prevê 600, 1800 e 5400 nos três períodos seguintes. Para crescimento de 10% por período, a base é 1,10, não 0,10. Após dois períodos, 200·1,10²=242, representando aumento total de 21%. Um modelo exponencial não deve ser extrapolado indefinidamente quando existem limitações de recursos, espaço ou capacidade."
      ]
    },
    "Logaritmo como expoente": {
      "theory": [
        "A definição de logaritmo transforma uma pergunta sobre expoentes em uma expressão numérica. Se a é uma base positiva diferente de um e b é positivo, logₐb é o único número real c que satisfaz aᶜ=b. A unicidade decorre da monotonicidade da exponencial. Um logaritmo pode ser positivo, nulo ou negativo; seu argumento, porém, precisa ser estritamente positivo. Para uma base maior que um, argumentos superiores a um possuem logaritmo positivo e argumentos entre zero e um possuem logaritmo negativo. Para bases entre zero e um, essa comparação se inverte."
      ],
      "worked": [
        "Para calcular log₃81, escreva 81=3⁴. Portanto o resultado é 4. Em log₃(1/9), reconheça 1/9=3⁻² e obtenha −2. Como toda base válida elevada a zero é um, log₃1=0. Para log₁⁄₂8, procuramos c tal que (1/2)ᶜ=8; como 8=2³, obtemos c=−3. A verificação consiste em elevar a base ao resultado encontrado. Não confunda log₃81 com 81/3: o logaritmo representa um expoente, não uma divisão. Para log₃(−9), não existe resultado real, porque uma potência real de base três é positiva."
      ]
    },
    "Equações exponenciais": {
      "theory": [
        "Uma equação exponencial possui a incógnita em um expoente. Quando os dois membros podem ser escritos com a mesma base positiva diferente de um, a injetividade da função exponencial permite igualar os expoentes. Para alcançar uma base comum, utilize fatoração numérica e propriedades de potências. Se um membro for negativo ou zero enquanto o outro for uma potência positiva, não haverá solução real. Quando as bases não são facilmente relacionadas, os logaritmos permitem resolver a equação, desde que as condições de existência estejam satisfeitas. A solução encontrada precisa ser conferida na expressão original."
      ],
      "worked": [
        "Em 3ˣ=81, escreva 81=3⁴ e conclua x=4. Para 4ˣ=32, transforme ambos os membros em potências de dois: 2²ˣ=2⁵. Logo 2x=5 e x=5/2. Em 5ˣ⁻¹=125, reconheça 125=5³, então x−1=3 e x=4. Já 2ˣ=7 não possui solução inteira, mas a solução real é log₂7. Esse valor está entre 2 e 3 porque 4<7<8. A ausência de um expoente inteiro não significa inexistência de solução. Em 2ˣ=−3, ao contrário, nenhuma entrada real produz uma saída negativa."
      ]
    },
    "Propriedade do produto dos logaritmos": {
      "theory": [
        "A propriedade do produto deriva da multiplicação de potências de mesma base. Se u=logₐx e v=logₐy, então x=aᵘ e y=aᵛ. Seu produto é aᵘ⁺ᵛ, de modo que logₐ(xy)=u+v. A regra exige argumentos individualmente positivos e a mesma base em todos os logaritmos. Ela não pode ser aplicada à soma dos argumentos: logₐ(x+y) não equivale, em geral, à soma dos logaritmos. A transformação de produtos em somas é especialmente útil para simplificar expressões com fatores conhecidos e para separar multiplicações envolvendo incógnitas, mantendo as restrições do domínio original."
      ],
      "worked": [
        "Para log₁₀(1000), decomponha 1000 em 100·10. Assim log₁₀(1000)=log₁₀100+log₁₀10=2+1=3. Em log₂(8·4), obtemos 3+2=5, confirmado por 2⁵=32. Para log₃(x)+log₃(2)=2, reúna os argumentos: log₃(2x)=2, com x>0. Então 2x=9 e x=9/2. A solução satisfaz a condição inicial. Compare log₂(2+2)=2 com log₂2+log₂2=2: nesse caso particular os valores coincidem, mas isso não demonstra uma regra geral. Para 2 e 4, log₂6 é diferente de 1+2. Uma identidade matemática precisa valer para todos os argumentos admissíveis, não apenas exemplos escolhidos."
      ]
    },
    "Potências de base positiva": {
      "theory": [
        "A exigência de base positiva permite definir a função exponencial para qualquer expoente real. Bases negativas não produzem uma potência real para todos os expoentes, como mostra a raiz quadrada de um número negativo. A base zero também não define uma função exponencial sobre todos os reais, devido a expoentes negativos e outras restrições. A base um produz uma função constante e não possui inversa logarítmica. Para toda base exponencial válida, a potência de expoente zero é um, e a imagem consiste nos reais positivos. Bases entre zero e um geram decrescimento; bases superiores a um geram crescimento."
      ],
      "worked": [
        "Na expressão 3⁰, o resultado é 1. A tabela de 3ˣ para x=−2,−1,0,1,2 fornece 1/9, 1/3, 1, 3 e 9. Para g(x)=(1/3)ˣ, as saídas correspondentes são 9, 3, 1, 1/3 e 1/9. Ambas passam pelo ponto (0,1), mas possuem sentidos de variação opostos. A relação (1/3)ˣ=3⁻ˣ mostra a simetria dos gráficos em relação ao eixo vertical. A função nunca assume zero, embora possa se aproximar dele arbitrariamente em uma direção. Esse comportamento distingue uma assíntota horizontal de um ponto efetivamente pertencente ao gráfico."
      ]
    },
    "Decaimento exponencial": {
      "theory": [
        "O decaimento exponencial ocorre quando uma quantidade é reduzida pelo mesmo fator em cada período. Para perda percentual de p em forma decimal, o fator restante é 1−p, entre zero e um. O modelo Q(t)=Q₀(1−p)ᵗ descreve reduções sucessivas sobre a quantidade atual, não sobre a inicial. O valor absoluto perdido diminui à medida que a quantidade restante fica menor, mesmo que a taxa percentual permaneça constante. A meia-vida representa o intervalo necessário para reduzir uma quantidade à metade em um modelo que mantém o mesmo mecanismo de decaimento."
      ],
      "worked": [
        "Uma amostra de 120 unidades perde 50% em um período, portanto restam 120·0,5=60. Após dois períodos restam 30 e após três, 15. Uma redução de 25% por período utiliza fator 0,75: de 120 passamos a 90 e depois a 67,5. A perda acumulada é 52,5 unidades, correspondente a 43,75% da quantidade inicial, e não 50%. Se a quantidade representa objetos indivisíveis, o modelo pode fornecer uma expectativa ou aproximação, exigindo interpretação adequada. Para determinar o tempo até certo limite positivo, podemos resolver uma equação exponencial com logaritmos, verificando se a taxa constante é uma hipótese válida para o problema."
      ]
    },
    "Equações exponenciais com mesma base": {
      "theory": [
        "A igualdade aᵐ=aⁿ implica m=n quando a é positiva e diferente de um. A justificativa é que a função exponencial é injetiva: duas entradas diferentes não podem produzir a mesma saída. A propriedade vale para funções crescentes e decrescentes, pois ambas são estritamente monótonas. Antes de igualar expoentes, confirme que as bases são realmente iguais e que as expressões estão definidas. Uma potência de base composta pode ser transformada em potência de uma base mais simples mediante a regra de potência de potência. O caso a=1 deve ser excluído porque toda entrada produz a mesma saída."
      ],
      "worked": [
        "Para 3ˣ=81, reescreva 81 como 3⁴ e obtenha x=4. Em 9ˣ⁺¹=27, escreva 9=3² e 27=3³. Assim 3²⁽ˣ⁺¹⁾=3³, de onde 2(x+1)=3 e x=1/2. Para (1/2)ˣ=8, converta a expressão para 2⁻ˣ=2³ e conclua x=−3. Substituindo, (1/2)⁻³=8. Não iguale os expoentes em 2ˣ=3², porque as bases são diferentes; use logaritmos quando não houver transformação conveniente para uma base comum. A propriedade trata de uma igualdade de potências, não de qualquer expressão com expoentes."
      ]
    },
    "Equações exponenciais por substituição": {
      "theory": [
        "Quando uma equação envolve potências como a²ˣ e aˣ, uma substituição pode transformar o problema em uma equação polinomial. Defina y=aˣ, observando que y>0 para uma base exponencial válida. Então a²ˣ=(aˣ)²=y². Resolva a equação resultante para y e descarte valores nulos ou negativos, porque não podem ser saídas da exponencial. Depois, para cada valor positivo encontrado, resolva aˣ=y. A substituição reduz a complexidade algébrica, mas a condição de positividade é indispensável para que as soluções possam retornar à variável original."
      ],
      "worked": [
        "Em 2²ˣ=16, temos 2²ˣ=2⁴, então 2x=4 e x=2. Podemos também usar y=2ˣ: y²=16 fornece y=4 ou y=−4, mas somente y=4 é admissível; logo x=2. Em 4ˣ−5·2ˣ+4=0, substitua y=2ˣ e obtenha y²−5y+4=0. A fatoração (y−1)(y−4)=0 produz y=1 ou y=4. As soluções em x são 0 e 2. Conferindo x=0, temos 1−5+4=0; para x=2, temos 16−20+4=0. Se a equação auxiliar apresentasse y=0, esse candidato também precisaria ser rejeitado, pois nenhuma potência real de base positiva vale zero."
      ]
    },
    "Definição de logaritmo": {
      "theory": [
        "O logaritmo de um argumento positivo em uma base válida é definido como o expoente necessário para obter esse argumento. As condições a>0, a≠1 e b>0 asseguram uma função real inversa bem definida. A condição sobre a base elimina a função constante de base um, que não permite recuperar uma entrada única. A condição sobre o argumento decorre da imagem positiva da exponencial. A equivalência entre as formas logarítmica e exponencial permite converter uma representação em outra sem alterar a relação matemática. Essa técnica também esclarece a interpretação de logaritmos de argumentos fracionários e bases menores que um."
      ],
      "worked": [
        "Para log₃27, procure x tal que 3ˣ=27. Como 27=3³, a resposta é 3. Em log₅(1/25), temos 5⁻²=1/25, portanto o resultado é −2. Já log₁⁄₃9 equivale a (1/3)ˣ=9 e fornece x=−2. Em qualquer base válida a, logₐ1=0 e logₐa=1. Para log₂√2, escreva √2=2^(1/2) e obtenha 1/2. Essas verificações demonstram que o resultado de um logaritmo não precisa ser inteiro ou positivo. O argumento deve permanecer positivo: log₂0 e log₂(−4) não possuem valores reais. A notação log sem base explícita depende da convenção do contexto, por isso a base deve ser identificada antes dos cálculos."
      ]
    },
    "Logaritmo do quociente": {
      "theory": [
        "A propriedade do quociente decorre da divisão de potências de mesma base. Se x=aᵘ e y=aᵛ, então x/y=aᵘ⁻ᵛ. Aplicando o logaritmo de base a, encontramos logₐ(x/y)=logₐx−logₐy. Os dois argumentos originais precisam ser positivos; não basta que o quociente seja positivo. Essa distinção é importante quando há expressões com incógnitas. O denominador não pode ser zero, e o logaritmo separado de uma expressão negativa não possui valor real. A regra permite transformar uma divisão em uma diferença de logaritmos de mesma base, mas não se aplica diretamente a uma subtração entre argumentos."
      ],
      "worked": [
        "Para log₁₀(100/10), utilize log₁₀100−log₁₀10=2−1=1. O quociente é 10, confirmando o resultado. Em log₂(64/8), temos 6−3=3, e 2³=8. Resolva log₃x−log₃2=2: reúna os termos como log₃(x/2)=2, com x>0; então x/2=9 e x=18. A substituição confirma log₃9=2. Em uma expressão como log₂((x−1)/(x−3)), a transformação em dois logaritmos separados exige que ambos os argumentos sejam positivos. Para x<1, o quociente pode ser positivo mesmo com os dois fatores negativos. Portanto a expansão não é equivalente em todo o domínio da expressão original; as condições precisam ser examinadas antes de usar a identidade."
      ]
    },
    "Logaritmo da potência": {
      "theory": [
        "A propriedade da potência permite transformar o expoente do argumento em um fator que multiplica o logaritmo. Para x>0 e expoente real n, se x=aᵘ, então xⁿ=aⁿᵘ. Logo logₐ(xⁿ)=n·logₐx. O argumento positivo é condição essencial dessa forma da identidade. Se uma base interna negativa estiver elevada a um expoente inteiro par, o logaritmo da potência pode existir, embora o logaritmo da base interna não exista nos reais. Nesses casos, não aplique a propriedade sem adaptar a expressão corretamente. A técnica é particularmente útil para resolver equações em que a incógnita aparece no expoente."
      ],
      "worked": [
        "Em log₂(4³), a propriedade fornece 3·log₂4=3·2=6. De fato, 4³=64=2⁶. Para log₅(25^(1/2)), obtemos (1/2)·log₅25=1. Em 3ˣ=10, aplicamos logaritmo decimal aos dois membros: x·log₁₀3=1, resultando em x=1/log₁₀3. Para log₂((−4)²), o argumento é 16 e a resposta é 4; seria incorreto escrever 2·log₂(−4), porque esse logaritmo não existe nos reais. Para x real não nulo, logₐ(x²)=2logₐ|x| é uma forma que conserva o domínio. A análise de existência deve preceder toda transformação algébrica envolvendo logaritmos."
      ]
    },
    "Mudança de base": {
      "theory": [
        "A mudança de base permite calcular um logaritmo utilizando outra base disponível. Se c=logₐx, temos aᶜ=x. Aplicando logaritmo de uma base b válida, obtemos c·log_ba=log_bx. Como a≠1, log_ba não é zero, e podemos isolar c pela divisão. Assim logₐx=log_bx/log_ba. O argumento x precisa ser positivo e ambas as bases devem ser positivas e diferentes de um. Essa relação explica por que uma calculadora com logaritmo decimal ou natural é suficiente para calcular logaritmos de outras bases. A ordem do numerador e do denominador deve ser preservada."
      ],
      "worked": [
        "Para log₄16, podemos utilizar base dois: log₂16/log₂4=4/2=2. Em log₉27, utilize base três: log₃27/log₃9=3/2. Verifique que 9^(3/2)=27. Para calcular log₅7 aproximadamente, utilize ln7/ln5 ou log₁₀7/log₁₀5; ambos produzem o mesmo resultado. Uma estimativa é suficiente para concluir que está entre um e dois, pois 5<7<25. A mudança de base também permite demonstrar logₐb·log_ba=1 para bases válidas a e b. Não inverta a fração: a razão invertida representa log_xa quando x também é uma base válida, e geralmente não responde à pergunta original."
      ]
    },
    "Equações logarítmicas": {
      "theory": [
        "Resolver uma equação logarítmica exige começar pelas condições de existência de todos os argumentos e bases envolvidos. Depois, utilize a equivalência logₐf(x)=c se e somente se f(x)=aᶜ, desde que o domínio seja respeitado. Quando há dois logaritmos de mesma base válida igualados, a injetividade permite igualar os argumentos positivos. Propriedades de produto e quociente podem simplificar expressões, mas não devem eliminar restrições da equação inicial. Ao final, cada solução candidata deve ser testada tanto nas condições de existência quanto na igualdade original. Uma solução algébrica que produz argumento nulo ou negativo não é admissível."
      ],
      "worked": [
        "Em log₃(x+2)=2, a condição é x>−2. Convertendo para forma exponencial, x+2=9 e x=7, valor permitido. Para log₂x+log₂(x−2)=3, exigimos x>2. Reunindo os argumentos, x(x−2)=8, ou x²−2x−8=0. As raízes algébricas são 4 e −2; somente 4 satisfaz a condição. A conferência é log₂4+log₂2=2+1=3. Em log₅(2x−1)=log₅(x+3), os dois argumentos devem ser positivos. Igualando, 2x−1=x+3 fornece x=4, que satisfaz ambas as restrições. Essa verificação final impede aceitar valores introduzidos por manipulações algébricas que ampliam o domínio."
      ]
    }
  },
  "Progressões PA e PG": {
    "PG de razão dois e duplicação sucessiva": {
      "theory": [
        "Em uma PG, cada termo é o anterior multiplicado por q. Assim, aₙ=a₁q^(n−1). Para termos anteriores não nulos, q é o quociente entre consecutivos.",
        "Razões positivas maiores que um ampliam o módulo dos termos; entre zero e um, reduzem-no. Razões negativas alternam sinais quando os termos são não nulos.",
        "Para q diferente de 1, a soma finita é Sₙ=a₁(1−qⁿ)/(1−q). Se |q|<1, a soma infinita converge para a₁/(1−q).",
        "O crescimento por duplicação é discreto quando ocorre em etapas. A posição inicial conta como primeiro termo, não como primeira multiplicação. Entre a primeira e a quinta posição existem quatro transições. Em um modelo temporal, a hora zero pode corresponder ao primeiro termo, de modo que o índice do termo é uma unidade maior que o tempo transcorrido. Antes de usar a fórmula, identifique se a pergunta solicita um termo isolado ou uma quantidade acumulada. Um crescimento idealizado não deve ser extrapolado indefinidamente quando existem limitações de espaço ou recursos."
      ],
      "worked": [
        "Uma cultura começa com 30 células e dobra a cada hora. Após quatro horas, o modelo fornece 30·2⁴=480 células. Na sequência 1, 2, 4, 8, o quinto termo é 16, obtido após quatro duplicações. A soma dos cinco termos é 31, não 16. Se a décima posição for solicitada, calcule 2⁹=512. Compare com a sequência 30, 60, 90, na qual o acréscimo permanece constante: ela é aritmética e não representa duplicação."
      ]
    },
    "Determinação de termos distantes em uma PA": {
      "theory": [
        "Em uma PA, cada termo é obtido adicionando a razão r ao anterior. Após n−1 incrementos, temos aₙ=a₁+(n−1)r.",
        "A razão pode ser positiva, negativa ou nula. Para dois termos conhecidos, r=(aⱼ−aᵢ)/(j−i), quando os índices são distintos.",
        "A soma dos n primeiros termos é Sₙ=n(a₁+aₙ)/2, pois os pares de termos equidistantes dos extremos têm a mesma soma.",
        "A fórmula de uma progressão aritmética também pode ser escrita aₙ=aₖ+(n−k)r quando conhecemos um termo intermediário. Essa representação evita recuperar desnecessariamente o primeiro termo da sequência. A diferença de índices indica quantos deslocamentos de tamanho r precisam ser efetuados, inclusive quando avançamos para uma posição anterior. Se a razão for negativa, uma posição maior corresponde a um valor menor. A contagem dos deslocamentos precisa ser separada da contagem dos termos presentes em um intervalo."
      ],
      "worked": [
        "Na PA 4, 7, 10, a razão é 3. O sexto termo é 4+5·3=19. Partindo do terceiro termo, obtemos igualmente 10+3·3=19. Em uma escada cujas marcas aumentam 3 cm por etapa, a diferença entre as posições quatro e nove é 5·3=15 cm. Se a₄=13 e a₉=28, encontramos r=(28−13)/(9−4)=3. Para recuperar a segunda posição, calcule 13+(2−4)·3=7. A fórmula permite caminhar nos dois sentidos da sequência."
      ]
    },
    "Soma de inteiros consecutivos por emparelhamento": {
      "theory": [
        "A soma dos n primeiros termos de uma PA é Sₙ=n(a₁+aₙ)/2.",
        "A fórmula decorre do pareamento dos termos extremos, cuja soma permanece constante.",
        "Quando o último termo não é conhecido, calcule aₙ=a₁+(n−1)r antes de aplicar a soma.",
        "Escreva uma progressão aritmética em ordem direta e depois em ordem inversa. Ao somar colunas correspondentes, cada resultado é igual à soma do primeiro e do último termo. Existem n colunas, por isso duas vezes a soma original equivale a n(a₁+aₙ). A divisão por dois fornece a soma desejada. O argumento funciona para quantidades pares ou ímpares de termos, pois a coluna central de uma sequência ímpar também contém a soma correta. Para inteiros de 1 até n, o resultado é n(n+1)/2, denominado número triangular."
      ],
      "worked": [
        "Para somar de 1 a 10, organize cinco pares: 1+10, 2+9, 3+8, 4+7 e 5+6. Cada par soma 11, portanto o resultado é 55. Para somar de 21 a 30, conte 30−21+1=10 termos e calcule 10·51/2=255. Para cinco termos de 2 até 10 com razão dois, a soma é 5·12/2=30. Se os números não estiverem igualmente espaçados, a fórmula pode falhar; verifique a razão antes de aplicá-la."
      ]
    },
    "PG de razão três e crescimento multiplicativo": {
      "theory": [
        "Em uma PG, cada termo é o anterior multiplicado por q. Assim, aₙ=a₁q^(n−1). Para termos anteriores não nulos, q é o quociente entre consecutivos.",
        "Razões positivas maiores que um ampliam o módulo dos termos; entre zero e um, reduzem-no. Razões negativas alternam sinais quando os termos são não nulos.",
        "Para q diferente de 1, a soma finita é Sₙ=a₁(1−qⁿ)/(1−q). Se |q|<1, a soma infinita converge para a₁/(1−q).",
        "Uma progressão de razão três obedece à relação aₖ₊₁=3aₖ. Para um termo inicial positivo, cada etapa triplica a quantidade anterior. O aumento percentual equivalente ao fator três é 200%, pois o resultado contém a quantidade original mais duas vezes essa quantidade. O fator constante não deve ser confundido com um acréscimo absoluto constante. Em aplicações envolvendo produção, a razão representa uma hipótese sobre o mecanismo de crescimento e pode mudar quando existem restrições materiais. Identifique também se a pergunta solicita o valor em uma etapa ou a soma acumulada."
      ],
      "worked": [
        "Na sequência 1, 3, 9, 27, o quinto termo é 3⁴=81. A soma dos cinco primeiros termos é 121. Se são distribuídos dois materiais na primeira etapa e o número triplica em cada etapa seguinte, na quarta etapa são distribuídos 2·3³=54 materiais; o total acumulado é 2+6+18+54=80. Uma resposta de 162 para a quarta etapa indicaria uma multiplicação a mais. A contagem das transições começa somente após o termo inicial."
      ]
    },
    "Conceitos e fundamentos": {
      "theory": [
        "Uma sequência pode ser definida por uma regra explícita ou por uma relação entre termos consecutivos. Na progressão aritmética, acrescenta-se sempre a mesma diferença r. Na progressão geométrica, multiplica-se sempre pelo mesmo fator q. Uma PA crescente pode apresentar incrementos pequenos ou grandes, mas esses incrementos permanecem iguais. Em uma PG de primeiro termo positivo e razão maior que um, os incrementos absolutos aumentam. Uma sequência constante não nula pode pertencer às duas classes, com r=0 e q=1. Nem toda sequência numérica apresenta um desses padrões."
      ],
      "worked": [
        "A sequência 3, 6, 12 possui razão geométrica dois, portanto seu próximo termo é 24. As diferenças são três e seis, de modo que não formam uma PA. Compare 3, 6, 9, 12: nesse caso as diferenças são sempre três e a sequência é aritmética. Um salário que aumenta R$ 100 por ano segue uma PA se não houver outras alterações; um salário que cresce 10% a cada ano segue uma PG com razão 1,1. Em ambos os casos, o primeiro termo deve representar claramente o valor inicial ou o valor do primeiro período, conforme o enunciado."
      ]
    },
    "Termo geral da PA": {
      "theory": [
        "A fórmula do termo geral de uma PA decorre da contagem de deslocamentos entre posições. Se a primeira posição contém a₁, a segunda contém a₁+r e a terceira contém a₁+2r. Portanto a posição n contém a₁+(n−1)r. Para recuperar uma posição anterior, a diferença de índices pode ser negativa. Também podemos determinar a razão a partir de dois termos conhecidos em posições distintas, sem listar todos os valores intermediários. A fórmula vale para qualquer razão real e índices inteiros positivos; o domínio dos índices não deve ser confundido com os valores que os termos podem assumir."
      ],
      "worked": [
        "Na PA 2, 5, 8, a razão é 3. O sexto termo vale 2+(6−1)·3=17. Se conhecemos a quarta posição, cujo valor é 11, podemos avançar diretamente dois passos e obter 11+2·3=17. Para uma PA em que a₃=10 e a₇=26, a razão é (26−10)/(7−3)=4. O primeiro termo é 10−2·4=2. A fórmula passa a ser aₙ=2+4(n−1). Conferindo a sétima posição, encontramos 2+24=26. A distinção entre seis termos e cinco intervalos evita o erro de adicionar a razão uma vez a mais."
      ]
    },
    "Termo geral da PG": {
      "theory": [
        "Cada avanço de posição em uma PG corresponde à multiplicação pelo fator q. Partindo de a₁, o segundo termo é a₁q e o terceiro é a₁q². Na posição n, existem n−1 aplicações do fator. Se o primeiro termo é não nulo, podemos recuperar a razão dividindo termos consecutivos sempre que o denominador for não nulo. Razões negativas provocam alternância de sinais; uma razão positiva inferior a um reduz o módulo dos termos não nulos. A escolha da unidade temporal do índice precisa ser coerente com o fator de evolução quando a sequência representa uma situação real."
      ],
      "worked": [
        "Na PG 3, 6, 12, a razão é dois. O quinto termo vale 3·2⁴=48. Observe que quatro multiplicações separam a primeira posição da quinta. Para uma PG de primeiro termo 81 e razão 1/3, os primeiros valores são 81, 27, 9, 3 e 1. O quinto termo é 81·(1/3)⁴=1. Se a razão fosse −2 e o primeiro termo fosse 3, a sequência seria 3, −6, 12, −24, 48. Embora o quinto termo coincida com o exemplo inicial, os termos intermediários são diferentes. Identificar a razão e seu sinal é indispensável."
      ]
    },
    "Soma dos termos da PA": {
      "theory": [
        "Uma soma aritmética pode ser calculada pela média dos termos extremos multiplicada pela quantidade de termos. Essa média coincide com a média de toda a sequência porque cada par de posições simétricas apresenta a mesma soma. A demonstração consiste em escrever os termos na ordem original e na ordem inversa, somando as duas listas posição por posição. A identidade resultante é 2Sₙ=n(a₁+aₙ). Quando o último termo não é conhecido, determine-o antes pelo termo geral. A fórmula também funciona para razões negativas e para uma sequência constante, mas pressupõe que os termos incluídos pertençam a uma PA."
      ],
      "worked": [
        "Para somar os cinco primeiros termos de 1, 2, 3, 4, 5, calcule 5·(1+5)/2=15. A média dos termos é três e a quantidade é cinco. Uma pessoa guarda R$ 20 na primeira semana e aumenta o depósito em R$ 5 semanalmente durante oito semanas. O oitavo depósito vale 20+7·5=55. O total guardado é 8·(20+55)/2=300 reais. Não confunda o último depósito de R$ 55 com o total de R$ 300. Se a sequência estiver em ordem decrescente, os extremos podem ser invertidos sem alterar sua soma."
      ]
    },
    "Identificando uma PA": {
      "theory": [
        "O teste para reconhecer uma progressão aritmética consiste em calcular as diferenças entre cada termo e o imediatamente anterior. Todas devem apresentar o mesmo valor, incluindo o sinal. Uma amostra finita de termos pode ser compatível com uma PA sem determinar necessariamente a regra de uma sequência desconhecida; em exercícios escolares, normalmente o padrão é indicado ou inferido pelo contexto. Uma razão positiva implica crescimento, uma razão negativa implica decrescimento e uma razão nula produz uma sequência constante. O valor da razão não depende da posição inicial da lista."
      ],
      "worked": [
        "Na sequência 12, 9, 6, 3, temos 9−12=−3, 6−9=−3 e 3−6=−3. A razão é −3, portanto o próximo termo, segundo a regra da PA, é zero. Compare 12, 9, 6, 2: as duas primeiras diferenças valem −3, mas a terceira vale −4, de modo que a lista inteira não é aritmética. Uma sequência 4, 4, 4 possui razão zero. Em uma tabela de consumo de água, quedas de cinco litros a cada período representam uma PA enquanto o padrão for mantido; se o reservatório esvaziar, a extrapolação para volumes negativos deixa de fazer sentido físico."
      ]
    },
    "PA decrescente": {
      "theory": [
        "Uma PA com razão negativa diminui a cada posição por uma quantidade fixa. Seu termo geral conserva a forma aₙ=a₁+(n−1)r, mas o produto envolvendo r reduz o valor inicial. Uma progressão matemática pode atravessar zero e assumir termos negativos sem violar sua definição. Contudo, se os termos representam estoques, comprimentos ou quantidades de pessoas, pode existir um limite físico que impede continuar aplicando a regra. Para determinar quando a sequência cruza um limite, resolva uma inequação envolvendo o índice e interprete a resposta considerando que os índices são inteiros positivos."
      ],
      "worked": [
        "Na PA 15, 10, 5, 0, a razão é −5 e o próximo termo matemático é −5. O termo geral é 15−5(n−1). Para n=7, obtemos −15. Se esses valores representassem litros restantes em um recipiente, o modelo de retirada constante terminaria na quarta posição, quando o volume chega a zero. Em outra sequência, com a₁=40 e r=−6, queremos localizar o primeiro termo menor que dez. Resolva 40−6(n−1)<10, obtendo n−1>5, isto é, n>6. A primeira posição inteira admissível é sete, cujo valor é quatro."
      ]
    },
    "Identificando uma PG": {
      "theory": [
        "Uma progressão geométrica apresenta relação multiplicativa constante entre termos sucessivos. Se todos os termos examinados são não nulos, calcule o quociente de cada termo pelo anterior e compare os resultados. A razão pode ser maior que um, estar entre zero e um ou ser negativa. Uma razão negativa produz alternância de sinais quando o primeiro termo não é zero. Se q=0, todos os termos após o primeiro são nulos, e os quocientes posteriores deixam de estar definidos; nesse caso, utilize a relação de recorrência aₙ₊₁=q·aₙ em vez da divisão."
      ],
      "worked": [
        "Na sequência 2, 10, 50, os quocientes são 10/2=5 e 50/10=5. Logo q=5 e o próximo termo é 250. Já em 16, 8, 4, a razão é 1/2, produzindo decaimento. Em 3, −6, 12, a razão é −2, de modo que o próximo termo é −24. Compare com 2, 10, 40: os quocientes cinco e quatro são distintos, portanto a lista não é uma PG. Uma razão multiplicativa de 1,25 corresponde a aumento de 25% por etapa quando os valores iniciais são positivos. Sempre identifique o fator aplicado ao valor anterior."
      ]
    },
    "Soma finita da PG": {
      "theory": [
        "A soma de uma quantidade finita de termos de uma PG pode ser deduzida multiplicando a soma original pela razão. Escreva S=a₁+a₁q+…+a₁qⁿ⁻¹. Então qS=a₁q+…+a₁qⁿ. Subtraindo a primeira igualdade da segunda, os termos intermediários se cancelam e obtemos (q−1)S=a₁(qⁿ−1). Para q diferente de um, a divisão fornece a fórmula da soma finita. Quando q=1, essa divisão não é possível, mas todos os termos são iguais ao primeiro e a soma é n vezes a₁. A fórmula vale para razões negativas e não depende de os termos crescerem ou diminuírem."
      ],
      "worked": [
        "Para 2, 4, 8, 16, temos a₁=2, q=2 e n=4. O total é 2·(2⁴−1)/(2−1)=30, confirmado por 2+4+8+16. Em uma PG com a₁=9 e q=1/3, os quatro primeiros termos são 9, 3, 1 e 1/3, cuja soma vale 40/3. Aplicando 9·(1−(1/3)⁴)/(1−1/3), obtemos o mesmo valor. Para uma sequência constante de cinco termos iguais a sete, a soma é 35. Não aplique a fórmula com denominador q−1 igual a zero, nem confunda qⁿ, que aparece na soma, com qⁿ⁻¹, que aparece no termo geral."
      ]
    },
    "Soma de PG infinita": {
      "theory": [
        "Uma série geométrica infinita é analisada como o limite de suas somas parciais. Para primeiro termo não nulo, a condição |q|<1 garante que qⁿ tende a zero quando n aumenta. Aplicando essa propriedade à fórmula da soma finita, obtemos S=a₁/(1−q). Se a razão possui módulo maior ou igual a um, os termos não tendem a zero, portanto a série não converge nesse caso. A convergência não significa que exista um último termo: a soma é um valor limite aproximado por somas com cada vez mais parcelas. Razões negativas com módulo inferior a um também permitem convergência, apesar da alternância dos sinais."
      ],
      "worked": [
        "Na série 3+1,5+0,75+…, a razão é 1/2 e a soma infinita é 3/(1−1/2)=6. As primeiras somas parciais são 3, 4,5, 5,25 e 5,625. Elas se aproximam de seis sem alcançá-lo em uma quantidade finita de termos. Após quatro parcelas, a diferença até o limite é 0,375. Para a série 4−2+1−0,5+…, temos q=−1/2, logo a soma é 4/(1+1/2)=8/3. Já a série 1+2+4+8+… não possui soma real finita, pois suas parcelas crescem. A substituição mecânica na fórmula de convergência não é válida quando sua condição não é satisfeita."
      ]
    },
    "Interpolação aritmética": {
      "theory": [
        "Interpolar meios aritméticos significa inserir números entre dois extremos para que a sequência completa tenha diferença constante. Se são inseridos k termos entre os extremos, a sequência terá k+2 termos e k+1 intervalos. A razão é a diferença entre o extremo final e o inicial dividida pelo número de intervalos. Depois de obtê-la, construa cada posição adicionando sucessivamente essa diferença. Os valores inseridos podem ser fracionários ou negativos, a depender dos extremos e da quantidade de meios. A condição fundamental é a igualdade das diferenças, e não a obrigação de produzir inteiros."
      ],
      "worked": [
        "Para inserir um número entre quatro e dez, existem dois intervalos. A razão é (10−4)/2=3 e o termo intermediário vale sete. Para inserir três meios entre 2 e 18, existem quatro intervalos e a razão é 4, fornecendo 2, 6, 10, 14, 18. Se os extremos forem 20 e 5 e quisermos dois meios, temos três intervalos e razão −5, portanto a sequência é 20, 15, 10, 5. Confirme que o último valor construído coincide com o extremo solicitado. Se fossem exigidos termos inteiros e a razão calculada não fosse inteira, essa exigência adicional poderia tornar o problema impossível."
      ]
    },
    "Progressões em situações reais": {
      "theory": [
        "A seleção entre PA e PG depende do mecanismo de variação descrito. Acréscimos ou reduções absolutos constantes produzem uma progressão aritmética; alterações proporcionais constantes ao valor atual produzem uma progressão geométrica. Identifique a quantidade inicial, o intervalo de tempo e a unidade da variação. Um aumento anual de cem reais é diferente de um aumento anual de dez por cento. O primeiro altera o valor por uma parcela fixa, enquanto o segundo depende do valor já acumulado. Um modelo matemático descreve hipóteses e não deve ser usado fora das condições em que essas hipóteses são razoáveis."
      ],
      "worked": [
        "Uma população hipotética de 200 indivíduos que dobra anualmente segue uma PG de razão dois. Após três anos, o modelo fornece 200·2³=1600. Se aumentasse 200 indivíduos por ano, os valores seriam 200, 400, 600 e 800, formando uma PA. Em uma sequência de pagamentos, também é necessário distinguir o pagamento de um período da soma acumulada dos pagamentos. Se os depósitos começam em R$ 100 e crescem R$ 20 por mês, o quarto é R$ 160, mas a soma dos quatro é R$ 520. A interpretação correta da pergunta evita usar o termo geral quando o objetivo é calcular um total."
      ]
    }
  },
  "Matrizes e determinantes": {
    "Adição matricial com matriz identidade": {
      "theory": [
        "A soma de matrizes de mesma ordem é definida elemento a elemento: cᵢⱼ=aᵢⱼ+bᵢⱼ. A matriz resultante mantém a ordem dos operandos.",
        "A adição é comutativa e associativa; a matriz nula é seu elemento neutro. A subtração equivale à soma da matriz oposta.",
        "A multiplicação por escalar altera cada elemento pelo mesmo fator e distribui-se sobre a adição. Essas operações permitem combinar tabelas de dados compatíveis.",
        "A matriz identidade Iₙ é quadrada, apresenta unidades na diagonal principal e zeros fora dela. Apesar de ser elemento neutro da multiplicação de matrizes quadradas de mesma ordem, não é neutra na adição. Somar a identidade a uma matriz aumenta em uma unidade cada elemento diagonal e mantém os demais elementos. Essa operação pode ser usada para modificar uniformemente uma característica representada pela diagonal. É necessário conferir a ordem: uma identidade de ordem três não pode ser diretamente somada a uma matriz de ordem dois."
      ],
      "worked": [
        "Considere A=[[3,2],[1,4]] e I₂=[[1,0],[0,1]]. A soma A+I₂ é [[4,2],[1,5]]. O elemento superior esquerdo passa de 3 para 4, enquanto a primeira linha e segunda coluna permanece 2. Subtraindo I₂, recuperamos A. Para B=[[−1,5],[8,0]], B+I₂=[[0,5],[8,1]]. A operação não torna necessariamente todos os elementos positivos. Compare com A·I₂, cujo resultado é A sem nenhuma modificação. A diferença entre os papéis da identidade depende da operação."
      ]
    },
    "Multiplicação escalar e leitura de índices": {
      "theory": [
        "Multiplicar uma matriz por um escalar significa multiplicar cada elemento pelo mesmo número.",
        "A ordem da matriz permanece inalterada.",
        "A operação é distributiva em relação à soma de matrizes e de escalares.",
        "Se A possui m linhas e n colunas, o elemento na posição i,j de kA é k·aᵢⱼ. O primeiro índice indica a linha e o segundo a coluna. Multiplicar por um escalar negativo inverte os sinais dos elementos não nulos, enquanto um escalar zero produz a matriz nula da mesma ordem. Essa operação pode representar uma mudança uniforme de unidade em uma tabela numérica ou um aumento proporcional em todos os dados. Não deve ser confundida com a multiplicação matricial, que combina linhas e colunas e pode alterar a ordem do resultado. Em aplicações, confirme que o mesmo fator é apropriado para todos os valores."
      ],
      "worked": [
        "Para A=[[1,2],[3,4]], o elemento da segunda linha e primeira coluna é 3. Multiplicando por dois, obtemos [[2,4],[6,8]], portanto o elemento solicitado vale 6. O elemento da primeira linha e segunda coluna vale 4, evidenciando o erro de inverter índices. Em uma tabela de vendas por loja e mês, dobrar cada quantidade equivale a multiplicar a matriz por dois, conservando as posições. Se um elemento representa um saldo negativo, um fator positivo mantém seu sinal. Compare 2(A+B) com 2A+2B usando matrizes de mesma ordem; a distributividade permite obter a mesma tabela final."
      ]
    },
    "Conceitos e fundamentos": {
      "theory": [
        "Uma matriz retangular reúne elementos em posições indexadas por linha e coluna. Sua ordem informa a quantidade de linhas e colunas, e não o número total de entradas. Uma matriz quadrada possui a mesma quantidade de linhas e colunas, permitindo definir um determinante. Para matrizes de ordem dois, o determinante é a diferença entre os produtos da diagonal principal e da secundária. Esse número não é uma matriz e pode ser positivo, negativo ou nulo. Em transformações lineares do plano, seu módulo representa o fator de alteração de área e seu sinal indica se a orientação foi preservada ou invertida."
      ],
      "worked": [
        "Considere A=[[3,1],[2,2]]. A ordem é 2×2, e a entrada da segunda linha e primeira coluna vale dois. O determinante é 3·2−1·2=4. Como o resultado é diferente de zero, A admite inversa. Para B=[[1,2,3],[4,5,6]], a ordem é 2×3 e existem seis entradas, mas não se define um determinante ordinário para essa matriz retangular. Em uma tabela que registra vendas de dois produtos em três meses, essa ordem pode representar produtos nas linhas e meses nas colunas. A interpretação dos índices deve respeitar o significado estabelecido para cada dimensão."
      ]
    },
    "Ordem e elementos de uma matriz": {
      "theory": [
        "A notação aᵢⱼ identifica uma entrada individual de uma matriz A. O índice i corresponde à linha e j corresponde à coluna. Para uma matriz m×n, os índices válidos variam de 1 a m nas linhas e de 1 a n nas colunas. A quantidade total de entradas é mn. Uma matriz linha possui uma linha, enquanto uma matriz coluna possui uma coluna. A transposição troca linhas por colunas: o elemento da posição i,j passa à posição j,i, e a ordem m×n torna-se n×m. Essa operação não deve ser confundida com a inversão de uma matriz quadrada."
      ],
      "worked": [
        "Em A=[[1,3],[5,8]], a₂₁=5, enquanto a₁₂=3. Os dois índices não podem ser trocados livremente. A transposta de A é [[1,5],[3,8]]. Em uma matriz 3×2 que registra [[10,20],[30,40],[50,60]], a₃₂=60 e a₂₃ não existe, porque há apenas duas colunas. Se as linhas representam três lojas e as colunas dois produtos, a entrada a₃₂ pode indicar a venda do segundo produto na terceira loja. A transposta reorganiza a tabela para colocar os produtos nas linhas e as lojas nas colunas. Identificar corretamente os índices é essencial para interpretar operações matriciais."
      ]
    },
    "Adição de matrizes": {
      "theory": [
        "A adição matricial é definida entre matrizes de mesma ordem. Cada entrada da matriz resultante é a soma das entradas correspondentes das matrizes originais. A operação é comutativa e associativa, pois essas propriedades valem para os números somados em cada posição. A matriz nula de mesma ordem atua como elemento neutro, e a matriz obtida pela troca de sinais de todas as entradas atua como inverso aditivo. Não é suficiente que duas matrizes tenham a mesma quantidade total de entradas: as dimensões e as posições precisam coincidir. Em aplicações, também é necessário verificar se as grandezas representadas nas posições correspondentes são comparáveis."
      ],
      "worked": [
        "Para A=[[2,1],[0,3]] e B=[[4,0],[2,1]], calcule A+B=[[6,1],[2,4]]. Em particular, a entrada da primeira linha e primeira coluna do resultado é 2+4=6. A subtração A−B produz [[−2,1],[−2,2]]. Se C tiver ordem 1×4, ela também contém quatro números, mas não pode ser somada a A, de ordem 2×2. Considere ainda duas tabelas de estoque com produtos nas linhas e depósitos nas colunas. Somá-las posição por posição fornece os totais, desde que produtos e depósitos estejam na mesma ordem. Uma reorganização incorreta das categorias pode gerar números aritmeticamente válidos, porém sem significado correto para a aplicação."
      ]
    },
    "Determinante de ordem dois": {
      "theory": [
        "O determinante de uma matriz quadrada de ordem dois é obtido subtraindo o produto das entradas da diagonal secundária do produto das entradas da diagonal principal. A ordem dessa subtração é importante. O determinante pode indicar se as linhas ou colunas são linearmente dependentes e se uma transformação linear é reversível. Se o determinante é diferente de zero, a matriz possui inversa. Se duas linhas são trocadas, o determinante muda de sinal. Multiplicar uma única linha por um escalar multiplica o determinante pelo mesmo escalar. Essas propriedades permitem conferir resultados sem repetir toda a operação."
      ],
      "worked": [
        "Em A=[[2,3],[1,5]], o determinante vale 2·5−3·1=7. Trocando as linhas, obtemos B=[[1,5],[2,3]], cujo determinante vale 1·3−5·2=−7. Se multiplicarmos a primeira linha de A por dois, a matriz torna-se [[4,6],[1,5]], com determinante 20−6=14. Geometricamente, os vetores coluna de A determinam um paralelogramo de área sete unidades quadradas. A troca de colunas inverte a orientação, mas mantém a área. Um resultado negativo para o determinante não significa área negativa: o módulo fornece a área, enquanto o sinal possui significado de orientação. Em problemas de inversão, tanto determinantes positivos quanto negativos são admissíveis, desde que não sejam nulos."
      ]
    },
    "Multiplicação por escalar": {
      "theory": [
        "Multiplicar uma matriz por um escalar significa multiplicar todas as suas entradas pelo mesmo número, preservando as dimensões. Se B=kA, então bᵢⱼ=k·aᵢⱼ para cada posição válida. Um escalar negativo troca o sinal de todas as entradas não nulas; o escalar zero produz uma matriz nula da mesma ordem. A operação é distributiva em relação à soma de matrizes compatíveis e à soma de escalares. Não confunda multiplicação escalar com produto de matrizes: o primeiro utiliza um único número e não combina linhas com colunas. Em uma matriz quadrada de ordem dois, multiplicar toda a matriz por k multiplica o determinante por k², porque ambas as linhas recebem esse fator."
      ],
      "worked": [
        "Para A=[[2,4],[1,5]], o produto 3A é [[6,12],[3,15]]. Assim a entrada na primeira linha e segunda coluna é 12. Multiplicando A por −2, obtemos [[−4,−8],[−2,−10]]. O determinante de A vale 10−4=6; o de 3A vale 6·15−12·3=54, igual a 3²·6. Em uma tabela de quantidades de matéria-prima, multiplicar toda a matriz por três pode representar a triplicação de uma produção, caso todas as proporções permaneçam constantes. Se apenas uma linha representar um produto cuja produção mudou, não multiplique toda a tabela: altere somente os valores pertinentes. A operação escolhida deve corresponder à transformação solicitada, e não apenas à disponibilidade de um fator numérico."
      ]
    },
    "Determinante nulo": {
      "theory": [
        "Um determinante nulo indica que a matriz quadrada não possui inversa. Para uma matriz de ordem dois, a condição ad=bc revela que os vetores linha ou coluna são linearmente dependentes. Quando uma linha é múltipla da outra, o determinante é zero; o mesmo ocorre quando uma linha inteira é nula. Em uma interpretação geométrica, a área do paralelogramo determinado pelas colunas é zero, pois os vetores não geram uma região bidimensional. Em sistemas lineares, o determinante nulo impede concluir que existe uma solução única. O sistema ainda pode apresentar infinitas soluções ou nenhuma, dependendo dos termos independentes. Essa classificação precisa considerar as equações completas."
      ],
      "worked": [
        "Para A=[[2,4],[3,6]], calcule det(A)=2·6−4·3=12−12=0. A segunda linha é uma vez e meia a primeira, portanto não acrescenta uma direção independente. O sistema 2x+4y=8 e 3x+6y=12 possui infinitas soluções, pois a segunda equação é proporcional à primeira. Se alterarmos o segundo termo independente para 13, mantendo os coeficientes, o sistema torna-se impossível. O determinante continua zero em ambos os casos. Para B=[[2,4],[3,7]], obtemos det(B)=14−12=2, diferente de zero. Uma pequena alteração em uma entrada pode, portanto, mudar a possibilidade de inversão. Não tente aplicar a fórmula da inversa quando o determinante é zero, pois ela exigiria divisão por zero."
      ]
    },
    "Ordem de uma matriz": {
      "theory": [
        "A ordem m×n de uma matriz indica m linhas e n colunas, nessa sequência. Uma matriz de quatro linhas e duas colunas contém oito entradas. A ordem é um requisito para determinar quais operações são permitidas: adição e subtração exigem dimensões iguais, enquanto o produto AB exige que o número de colunas de A coincida com o número de linhas de B. Matrizes quadradas possuem o mesmo número de linhas e colunas e admitem operações como cálculo de determinante. A transposição inverte as dimensões sem alterar a quantidade de entradas. Em uma tabela aplicada, conhecer a ordem permite distinguir as categorias associadas a cada direção."
      ],
      "worked": [
        "Uma matriz com quatro linhas e duas colunas possui ordem 4×2. Sua transposta possui ordem 2×4. Se A tem ordem 4×2 e B tem ordem 2×3, o produto AB possui ordem 4×3. Já BA não está definido, pois as três colunas de B não correspondem às quatro linhas de A. Uma matriz C de ordem 4×2 pode ser somada a A, mas uma matriz D de ordem 2×4 não pode, embora ambas contenham oito elementos. Se as quatro linhas representam lojas e as duas colunas representam produtos, multiplicar A por um vetor coluna 2×1 de preços fornece um vetor 4×1 de valores por loja. Essa análise dimensional ajuda a prever a estrutura do resultado antes de realizar qualquer cálculo."
      ]
    },
    "Matriz identidade": {
      "theory": [
        "A matriz identidade Iₙ é uma matriz quadrada de ordem n que contém unidades na diagonal principal e zeros fora dela. Ela desempenha na multiplicação matricial um papel análogo ao número um na multiplicação usual. Para uma matriz A de ordem m×n, temos IₘA=A e AIₙ=A, desde que as ordens sejam compatíveis. A identidade não é elemento neutro da adição; esse papel pertence à matriz nula. O determinante de qualquer matriz identidade é um. Uma matriz inversa é definida justamente por produzir a identidade ao ser multiplicada pela matriz original. O tamanho da identidade precisa ser escolhido de acordo com a posição em que aparece no produto."
      ],
      "worked": [
        "A identidade de ordem três é I₃=[[1,0,0],[0,1,0],[0,0,1]], portanto qualquer elemento de sua diagonal principal vale um. Para A=[[2,3],[4,5]], o produto AI₂ fornece A, assim como I₂A. No entanto, A+I₂=[[3,3],[4,6]], diferente de A. Considere B=[[1,2,3],[4,5,6]], de ordem 2×3. O produto I₂B é definido e preserva B, enquanto o produto BI₃ também preserva B. Usar I₃ à esquerda de B seria dimensionalmente incompatível, pois as três colunas da identidade não correspondem às duas linhas de B. Conferir a ordem evita aplicar corretamente o conceito à matriz de tamanho errado."
      ]
    },
    "Produto de matrizes": {
      "theory": [
        "O produto AB combina as linhas de A com as colunas de B por meio de produtos escalares. Se A tem ordem m×n e B tem ordem n×p, o resultado C possui ordem m×p. Para calcular cᵢⱼ, multiplique cada elemento da linha i de A pelo elemento correspondente da coluna j de B e some os produtos. A dimensão compartilhada n determina a quantidade de parcelas em cada soma. A multiplicação matricial é associativa, mas geralmente não é comutativa: AB pode diferir de BA ou um dos produtos pode nem existir. Não confunda essa operação com a multiplicação elemento a elemento, que não corresponde ao produto matricial ordinário."
      ],
      "worked": [
        "Para A=[[2,1]] e B=[[3],[5]], temos uma linha com duas entradas e uma coluna com duas entradas. O resultado é [[2·3+1·5]]=[[11]]. Em outro exemplo, A=[[1,2],[3,4]] e B=[[2,0],[1,3]]. O produto AB vale [[4,6],[10,12]], enquanto BA vale [[2,4],[10,14]], mostrando que a ordem importa. Em uma tabela de quantidades vendidas por loja, multiplicar a matriz de quantidades por um vetor coluna de preços permite obter a receita de cada loja. Cada parcela combina a quantidade de um produto com seu preço correspondente. Uma ordem incorreta das categorias pode comprometer o resultado, mesmo quando o produto está definido do ponto de vista dimensional."
      ]
    },
    "Determinante de matriz 2 por 2": {
      "theory": [
        "Para uma matriz de ordem dois, a expressão ad−bc pode ser interpretada como a área orientada do paralelogramo formado pelos vetores coluna. O determinante é um número real associado à matriz quadrada, não uma soma dos quatro elementos. Se os vetores coluna são proporcionais, o resultado é zero. Essa propriedade é útil para verificar dependência linear, reversibilidade de transformações e existência de uma solução única em sistemas quadrados. Em cálculos com entradas negativas, preserve os sinais de cada fator antes de efetuar a subtração final. O produto da diagonal secundária pode ser negativo, e subtrair um número negativo aumenta o valor do resultado."
      ],
      "worked": [
        "Para A=[[3,2],[1,5]], det(A)=3·5−2·1=13. Em B=[[−2,3],[4,−1]], a diagonal principal produz dois e a secundária produz doze, portanto det(B)=−10. Já C=[[2,−3],[4,5]] possui determinante 10−(−12)=22. Essas diferenças exemplificam a importância dos parênteses. Para A transposta, [[3,1],[2,5]], o determinante continua 13, porque os produtos relevantes permanecem os mesmos. Se trocarmos as colunas de A, obtemos [[2,3],[5,1]], com determinante 2−15=−13. A possibilidade de inversão permanece, pois o valor não se torna zero. O sinal e a condição de não nulidade são propriedades distintas."
      ]
    },
    "Determinante de matriz 3 por 3": {
      "theory": [
        "Uma matriz quadrada de ordem três admite cálculo do determinante por expansão de cofatores. Escolha uma linha ou coluna e some os produtos de cada entrada pelo seu cofator correspondente. Cada cofator é o determinante da submatriz obtida ao remover a linha e a coluna daquela entrada, multiplicado pelo sinal (−1) elevado à soma dos índices. Escolher uma linha com muitos zeros reduz os cálculos. A regra de Sarrus também funciona para matrizes 3×3, mas não deve ser estendida mecanicamente para ordens maiores. Em matrizes triangulares, o determinante é o produto dos elementos da diagonal principal, propriedade que simplifica muitos exemplos."
      ],
      "worked": [
        "Para uma matriz diagonal com entradas 2,4,3, o determinante é 2·4·3=24. Os elementos fora da diagonal são nulos. Considere agora A=[[1,2,0],[0,3,1],[2,0,4]]. Expandindo pela primeira linha, obtemos 1·(3·4−1·0)−2·(0·4−1·2)+0=12+4=16. O segundo termo possui sinal negativo pelo padrão dos cofatores, mas o menor correspondente vale −2, produzindo contribuição positiva quatro. Em uma matriz triangular superior [[2,5,1],[0,4,7],[0,0,3]], o determinante continua 24, mesmo com entradas não nulas acima da diagonal. Confirme antes se a estrutura é realmente triangular: a presença de elementos nos dois lados da diagonal impede usar diretamente a regra simplificada."
      ]
    },
    "Matriz inversa 2 por 2": {
      "theory": [
        "Uma matriz inversa desfaz a transformação representada pela matriz original. Para A quadrada, A⁻¹ satisfaz AA⁻¹=A⁻¹A=I, quando existe. Em ordem dois, a fórmula utiliza o determinante não nulo: troca-se a posição das entradas da diagonal principal, invertem-se os sinais das entradas fora dela e divide-se cada elemento pelo determinante. O resultado é uma matriz, ao contrário do determinante, que é um número. A inversão não consiste em calcular o recíproco de cada entrada isoladamente. Matrizes com algumas entradas nulas podem possuir inversa, desde que o determinante não seja zero. A multiplicação pelo original constitui uma verificação completa do resultado."
      ],
      "worked": [
        "Considere A=[[2,1],[1,1]]. Seu determinante é 2−1=1. A inversa é [[1,−1],[−1,2]]. Multiplicando A por essa matriz, obtemos [[1,0],[0,1]], o que confirma a identidade. Em B=[[4,0],[0,2]], o determinante vale oito e a inversa é [[1/4,0],[0,1/2]], pois a estrutura diagonal permite inverter os fatores não nulos. Já C=[[1,2],[2,4]] possui determinante zero e não admite inversa. Uma questão que solicite a condição de existência da inversa deve ser respondida com determinante diferente de zero, e não com a exigência de todas as entradas serem positivas ou não nulas. O critério é algébrico e depende da matriz inteira."
      ]
    },
    "Sistemas por matrizes": {
      "theory": [
        "Um sistema linear pode ser escrito como AX=B, em que A reúne os coeficientes, X contém as incógnitas e B reúne os termos independentes. A ordem das linhas deve corresponder à ordem das equações, e a ordem das colunas deve corresponder à ordem escolhida para as variáveis. Quando A é quadrada e inversível, podemos multiplicar a igualdade à esquerda por A⁻¹ e obter X=A⁻¹B. A posição da multiplicação é importante, porque matrizes geralmente não comutam. Se A não é inversível, é necessário classificar o sistema por outros métodos, como eliminação. A representação matricial organiza o problema sem alterar suas equações originais."
      ],
      "worked": [
        "Considere 2x+y=5 e x+y=3. Escrevemos A=[[2,1],[1,1]], X=[[x],[y]] e B=[[5],[3]]. Como det(A)=1, a inversa vale [[1,−1],[−1,2]]. O produto A⁻¹B fornece [[5−3],[−5+6]]=[[2],[1]]. Logo x=2 e y=1. Substituindo nas equações, temos 2·2+1=5 e 2+1=3. Se as colunas de A fossem organizadas na ordem y,x, o vetor X também precisaria seguir essa ordem. Em sistemas maiores, a eliminação costuma ser computacionalmente mais eficiente que formar explicitamente a inversa. A notação matricial continua útil para expressar as relações entre os coeficientes, as incógnitas e as constantes."
      ]
    }
  },
  "Sistemas lineares": {
    "Eliminação direta de incógnita em sistemas": {
      "theory": [
        "A eliminação consiste em combinar equações para cancelar uma incógnita. Quando os coeficientes são opostos, basta somar as equações.",
        "Se os coeficientes não forem opostos, multiplique uma ou ambas as equações por constantes adequadas. Todos os termos, inclusive o independente, devem receber o mesmo fator.",
        "Resolva a equação reduzida e substitua o resultado em uma equação original. Verifique o par encontrado nas duas igualdades.",
        "Quando os coeficientes de uma incógnita são opostos, a soma das equações elimina essa variável sem exigir uma transformação preliminar. A operação produz uma relação verdadeira a partir das relações originais, mas essa única relação não conserva sozinha todas as restrições do sistema. Por isso precisamos manter uma das equações iniciais para determinar a variável restante. Depois de encontrar um par ordenado, a verificação deve ser feita nas duas equações, pois satisfazer apenas uma delas não garante que o par seja uma solução simultânea."
      ],
      "worked": [
        "Resolva x+y=10 e x−y=4. Somando os membros, encontramos 2x=14, portanto x=7. A primeira equação fornece y=3 e a segunda confirma 7−3=4. Em x+2y=14 e 3x−2y=10, somamos para obter 4x=24, logo x=6 e y=4. Não é necessário que os coeficientes da outra incógnita sejam iguais. Se a soma produzir 0=0, precisamos investigar a dependência entre as relações; se produzir 0=5, o sistema é incompatível."
      ]
    },
    "Substituição com incógnita isolada por rearranjo": {
      "theory": [
        "Isole uma incógnita em uma das equações e substitua sua expressão na outra.",
        "Resolva a equação resultante e recupere a incógnita eliminada. Prefira isolar uma variável cujo coeficiente seja um ou menos um para evitar frações desnecessárias.",
        "Confirme o par encontrado nas duas equações originais; identidades e contradições indicam casos sem solução única.",
        "Escolher qual incógnita isolar é uma decisão de eficiência. Quando uma variável possui coeficiente igual a um ou menos um, o rearranjo evita introduzir frações nas etapas intermediárias. A expressão isolada pode conter várias parcelas; ao inseri-la na outra equação, parênteses são fundamentais para conservar sinais e operações. Todas as ocorrências da incógnita escolhida devem ser substituídas. A estratégia também pode ser aplicada quando a variável isolada aparece em uma relação diferente da que seria utilizada pelo método de eliminação."
      ],
      "worked": [
        "Em x+y=8 e x−y=2, isolamos x=8−y pela primeira relação. A segunda se torna (8−y)−y=2, resultando em y=3 e x=5. Confira 5+3=8 e 5−3=2. Em 2x+y=11 e x−y=1, isolamos y=x−1 e substituímos na primeira: 2x+(x−1)=11, portanto x=4 e y=3. Se optássemos por dividir inicialmente uma equação por dois, introduziríamos frações desnecessárias. Os métodos são equivalentes quando as transformações preservam as soluções."
      ]
    },
    "Eliminação por multiplicação de equações": {
      "theory": [
        "A eliminação consiste em combinar equações para cancelar uma incógnita. Quando os coeficientes são opostos, basta somar as equações.",
        "Se os coeficientes não forem opostos, multiplique uma ou ambas as equações por constantes adequadas. Todos os termos, inclusive o independente, devem receber o mesmo fator.",
        "Resolva a equação reduzida e substitua o resultado em uma equação original. Verifique o par encontrado nas duas igualdades.",
        "Se os coeficientes da variável escolhida não são opostos, podemos multiplicar as equações por constantes não nulas para obter termos que se cancelem. Use múltiplos comuns dos coeficientes quando isso reduzir as contas. A multiplicação deve atingir todas as parcelas dos dois membros, inclusive termos independentes. Multiplicar por zero não preserva as informações da equação, pois transforma qualquer relação na identidade 0=0. Depois de eliminar uma incógnita, recupere a segunda utilizando uma equação original e confirme ambas as igualdades."
      ],
      "worked": [
        "Considere 2x+3y=13 e 3x−2y=0. Multiplique a primeira por dois e a segunda por três: obtemos 4x+6y=26 e 9x−6y=0. Somando, 13x=26 e x=2. Na primeira relação, 4+3y=13, portanto y=3. Confira 6−6=0. Em x+y=12 e x−y=4, não precisamos de multiplicação preliminar: somando diretamente, 2x=16 e x=8. Identificar antecipadamente os coeficientes evita etapas desnecessárias e reduz a possibilidade de erro."
      ]
    },
    "Sistemas incompatíveis e retas paralelas": {
      "theory": [
        "Um sistema possível determinado tem solução única; um possível indeterminado possui infinitas soluções; um impossível não possui solução.",
        "Para duas retas, a solução única ocorre quando elas se cruzam, infinitas soluções quando coincidem e nenhuma quando são paralelas distintas.",
        "Na eliminação, uma igualdade como 0=0 indica redundância; uma contradição como 0=3 indica incompatibilidade. Para classificar sistemas maiores, considere todas as equações restantes.",
        "Duas equações de retas podem ter coeficientes proporcionais nas incógnitas, mas termos independentes incompatíveis. Nesse caso, representam retas paralelas distintas e não existe par que satisfaça ambas. A proporcionalidade precisa incluir o termo independente para caracterizar retas coincidentes. Na eliminação, uma contradição como 0=3 demonstra incompatibilidade; uma identidade como 0=0 indica que a operação não gerou uma nova restrição. Em sistemas maiores, ainda é necessário analisar as demais equações antes de decidir quantas soluções existem."
      ],
      "worked": [
        "No sistema x+y=2 e x+y=5, subtraia as relações: 0=3, portanto não há solução. As retas possuem inclinação −1 e diferentes interceptos. Em 2x+2y=4 e x+y=3, dividir a primeira por dois produz x+y=2, incompatível com a segunda. Compare com x+y=2 e 2x+2y=4, que são coincidentes. Já x+y=2 e x−y=0 apresentam solução única (1,1). Uma identidade resultante da eliminação não significa que as variáveis sejam iguais a zero; ela apenas indica redundância."
      ]
    },
    "Conceitos e fundamentos": {
      "theory": [
        "Um sistema linear representa condições que precisam ser satisfeitas simultaneamente. Cada equação contém combinações lineares das incógnitas e um termo independente. Uma solução é uma atribuição de valores a todas as variáveis que torna verdadeiras todas as equações. Resolver somente uma delas normalmente não basta para determinar o conjunto solução. Métodos como substituição e eliminação reorganizam as relações sem modificar as soluções, desde que as operações sejam equivalentes. Para duas incógnitas, a interpretação geométrica por retas ajuda a compreender quando existe uma solução única, nenhuma solução ou infinitas soluções."
      ],
      "worked": [
        "Considere x+y=10 e x−y=2. Somando as equações, obtemos 2x=12, logo x=6. Substituindo na primeira, encontramos y=4. A conferência exige verificar 6+4=10 e 6−4=2. O par (5,5), por exemplo, satisfaz a primeira igualdade, mas não a segunda, pois sua diferença é zero. Em uma situação prática, dez ingressos de dois tipos foram vendidos e a quantidade de um tipo excedeu a outra em dois. As mesmas equações permitem encontrar seis ingressos de um tipo e quatro do outro. A escolha das variáveis e a interpretação das unidades devem acompanhar o cálculo."
      ]
    },
    "Método da adição": {
      "theory": [
        "O método da adição, também chamado de eliminação, utiliza combinações de equações para remover temporariamente uma incógnita. Quando seus coeficientes são opostos, somar as duas igualdades membro a membro produz uma nova relação sem essa variável. Quando os coeficientes não são opostos, podemos multiplicar uma ou ambas as equações por constantes não nulas para conseguir o cancelamento. Cada multiplicação deve ser aplicada a todos os termos, incluindo o termo independente. Depois de encontrar uma incógnita, mantenha uma equação original para recuperar a outra. O procedimento não autoriza descartar indiscriminadamente as equações iniciais."
      ],
      "worked": [
        "Para x+y=11 e x−y=5, a soma fornece 2x=16 e x=8. Pela primeira equação, y=3. Confira 8−3=5. Em 2x+3y=13 e x−y=4, multiplique a segunda por três: 3x−3y=12. Somando à primeira, obtemos 5x=25, portanto x=5. A segunda igualdade fornece y=1, e a primeira confirma 10+3=13. Se a eliminação produzir 0=0, a nova relação não determina uma incógnita e precisamos analisar a dependência entre as equações. Uma contradição como 0=4 indica que nenhuma atribuição pode satisfazer o sistema inteiro."
      ]
    },
    "Classificação de sistemas": {
      "theory": [
        "A classificação de um sistema distingue três possibilidades: solução única, infinitas soluções ou nenhuma solução. Para duas equações lineares não degeneradas em duas incógnitas, a interpretação geométrica envolve retas concorrentes, coincidentes ou paralelas distintas. Coeficientes proporcionais podem indicar dependência, mas é necessário verificar também os termos independentes. Se toda a segunda equação for múltipla da primeira, as duas descrevem a mesma condição. Se somente os coeficientes das incógnitas forem proporcionais e os termos independentes forem incompatíveis, as relações não podem ser satisfeitas simultaneamente. Um sistema com solução única é possível e determinado."
      ],
      "worked": [
        "Em x+y=2 e x+y=5, a subtração produz 0=3. Logo o sistema é impossível. Em x+y=2 e 2x+2y=4, a segunda equação reproduz a primeira após divisão por dois. Para qualquer valor real t, o par (t,2−t) é solução, portanto existem infinitas soluções. Em x+y=2 e x−y=0, somamos para obter 2x=2 e encontramos (1,1), a única solução. Não confunda uma igualdade verdadeira como 0=0 com a conclusão de que x e y valem zero: ela indica apenas que a transformação realizada não forneceu uma restrição adicional."
      ]
    },
    "Método da substituição": {
      "theory": [
        "A substituição consiste em isolar uma variável em uma das equações e utilizar a expressão obtida em outra. Quando uma incógnita possui coeficiente um ou menos um, sua escolha normalmente simplifica as contas. A expressão substituída precisa aparecer entre parênteses quando estiver multiplicada por um coeficiente ou precedida de um sinal negativo. Depois de resolver a equação com uma incógnita, retorne à expressão isolada para determinar a segunda. A verificação nas duas equações originais é indispensável, especialmente quando houve frações intermediárias ou distribuição de sinais."
      ],
      "worked": [
        "Considere x+y=9 e x=y+3. Substitua x na primeira: (y+3)+y=9. Reunindo termos, 2y=6 e y=3. Logo x=6. Confira 6+3=9 e 6=3+3. Em 2x+y=10 e x−y=2, isole y=x−2. A primeira se torna 2x+(x−2)=10, portanto 3x=12, x=4 e y=2. Se tivéssemos isolado x na primeira equação, precisaríamos trabalhar com uma divisão por dois. Ambos os caminhos são corretos, mas escolher a igualdade mais conveniente reduz a chance de erros. Não substitua somente uma parcela da expressão isolada: ela representa a variável inteira."
      ]
    },
    "Equações com duas incógnitas": {
      "theory": [
        "Uma equação linear ax+by=c, com pelo menos um dos coeficientes a ou b diferente de zero, descreve uma reta no plano cartesiano. Cada ponto dessa reta é um par ordenado que satisfaz a igualdade. Quando b é diferente de zero, podemos isolar y e escrever y=−(a/b)x+c/b. Essa representação permite determinar a inclinação e a interseção vertical. Se b=0 e a não é zero, a equação descreve uma reta vertical. Uma única reta possui infinitos pontos reais; uma segunda condição independente pode restringir essa liberdade a um único par. As variáveis devem conservar a ordem adotada no enunciado."
      ],
      "worked": [
        "Para x+y=7, os pares (0,7), (3,4) e (7,0) são exemplos de soluções. O par (3,5) não satisfaz a condição, pois sua soma é oito. Podemos escrever y=7−x e construir uma tabela escolhendo valores de x. Se acrescentarmos a condição x−y=1, somando as duas relações obtemos 2x=8, logo x=4 e y=3. Assim a segunda equação seleciona um único ponto da reta anterior. Em 2x+0y=8, todos os pares da forma (4,t), para t real, satisfazem a igualdade. O gráfico é a reta vertical x=4, que não pode ser representada como uma função de y dependente de x."
      ]
    },
    "Interpretação gráfica": {
      "theory": [
        "Cada equação linear não degenerada com duas incógnitas representa uma reta. Para construir seu gráfico, determine dois pontos distintos e trace a reta que passa por eles. A solução simultânea de duas equações corresponde à interseção dos respectivos gráficos. Retas com inclinações diferentes se cruzam em um ponto. Retas com a mesma inclinação e interceptos distintos são paralelas e não possuem ponto comum. Quando ambas descrevem a mesma reta, todos os seus pontos satisfazem o sistema. O método gráfico é útil para compreender a classificação, mas uma leitura aproximada de coordenadas pode não fornecer a solução exata."
      ],
      "worked": [
        "Considere y=2x+1 e y=−x+7. Igualando as duas expressões, obtemos 3x=6, portanto x=2 e y=5. As retas se cruzam em (2,5). Já y=2x+1 e y=2x−3 possuem a mesma inclinação e interceptos diferentes, de modo que não se cruzam. As equações 2x+y=6 e 4x+2y=12 representam a mesma reta, pois a segunda é o dobro da primeira. Existem infinitas soluções. Se um desenho sugerir interseção próxima de (2,5), use substituição algébrica para confirmar o valor exato. A aparência do gráfico depende das escalas dos eixos, mas as coordenadas matemáticas da interseção não mudam."
      ]
    },
    "Determinante e solução única": {
      "theory": [
        "Para um sistema quadrado de duas incógnitas, a matriz de coeficientes organiza os números que multiplicam x e y em cada equação. Seu determinante D=ad−bc indica se essas relações são independentes. Quando D é diferente de zero, a matriz é inversível e existe uma solução única para quaisquer termos independentes. Quando D=0, a regra não determina sozinha se o sistema possui infinitas soluções ou nenhuma. É necessário comparar as equações completas ou aplicar eliminação. A condição de determinante não nulo não exige que todos os coeficientes sejam positivos ou diferentes de zero; depende da combinação entre eles."
      ],
      "worked": [
        "Para 2x+y=7 e x−y=2, a matriz de coeficientes é [[2,1],[1,−1]]. O determinante vale 2·(−1)−1·1=−3, diferente de zero. Somando as equações, encontramos 3x=9 e x=3, logo y=1. Em 2x+4y=8 e x+2y=4, o determinante é 4−4=0 e as equações são equivalentes, gerando infinitas soluções. Se o segundo termo independente mudar de quatro para cinco, surge uma incompatibilidade. O determinante continua zero nos dois exemplos, pois ele utiliza somente os coeficientes. A comparação demonstra por que a classificação completa não pode ser feita apenas verificando a nulidade do determinante."
      ]
    },
    "Regra de Cramer": {
      "theory": [
        "A regra de Cramer resolve sistemas quadrados cuja matriz de coeficientes possui determinante D diferente de zero. Para cada incógnita, substitua a coluna correspondente aos seus coeficientes pelo vetor dos termos independentes e calcule o determinante da matriz modificada. Dividindo esse resultado por D, obtemos o valor da incógnita. A ordem das equações e das variáveis deve permanecer consistente em todas as matrizes. O método é conveniente para sistemas pequenos, mas não se aplica diretamente quando D=0, pois haveria divisão por zero. Para sistemas maiores, técnicas de eliminação podem ser mais eficientes."
      ],
      "worked": [
        "Considere 2x+y=5 e x−y=1. O determinante dos coeficientes é 2·(−1)−1·1=−3. Substituindo a primeira coluna pelos termos independentes, obtemos Dₓ=det([[5,1],[1,−1]])=−6. Logo x=(−6)/(−3)=2. Substituindo a segunda coluna, Dᵧ=det([[2,5],[1,1]])=2−5=−3, portanto y=1. A conferência fornece 2·2+1=5 e 2−1=1. Se trocarmos indevidamente as colunas ao montar Dₓ, obteremos a incógnita errada. Uma tabela com as variáveis acima das respectivas colunas pode ajudar a organizar o cálculo e preservar a correspondência entre os coeficientes."
      ]
    },
    "Problemas de preços": {
      "theory": [
        "Problemas com preços de dois produtos podem ser modelados por sistemas lineares quando cada preço unitário é constante nas compras descritas. Escolha uma variável para representar cada preço e utilize as quantidades compradas como coeficientes. O valor pago constitui o termo independente de cada equação. Duas compras que apresentam proporções distintas de produtos normalmente permitem determinar os preços de maneira única. Se as compras forem proporcionais, talvez não forneçam informação suficiente. A interpretação exige observar descontos, taxas adicionais e outras condições que possam alterar a relação entre quantidade e preço total. O resultado deve ser expresso na unidade monetária do problema."
      ],
      "worked": [
        "Suponha que um produto A e um produto B custem juntos R$ 15. Dois produtos A e um B custam R$ 23. Se x e y representam os preços unitários, as relações são x+y=15 e 2x+y=23. Subtraindo a primeira da segunda, encontramos x=8. Substituindo, y=7. A primeira compra custa 8+7=15 reais e a segunda 16+7=23 reais. Em outro caso, duas unidades de A e duas de B custariam R$ 30, informação proporcional à primeira compra. Ela não permitiria distinguir os preços individualmente. Antes de resolver, verifique se os dados fornecem duas condições independentes e se as hipóteses de preço constante são adequadas."
      ]
    },
    "Sistemas com três incógnitas": {
      "theory": [
        "Um sistema linear com três incógnitas organiza relações entre x, y e z. Uma estratégia de eliminação consiste em escolher uma variável e formar duas equações independentes sem essa incógnita. O sistema reduzido possui duas incógnitas e pode ser resolvido por métodos já conhecidos. Em seguida, substituímos os valores em uma das equações originais para recuperar a terceira variável. A escolha da incógnita a eliminar pode levar em conta coeficientes simples ou já opostos. Cada transformação precisa preservar as soluções do sistema e evitar descartar uma condição independente. Ao final, todas as três equações devem ser verificadas."
      ],
      "worked": [
        "Considere x=2, x+y=5 e x+y+z=9. A segunda fornece y=3 e a terceira fornece z=4. Em um sistema menos imediato, x+y+z=6, 2x+y−z=3 e x−y+z=2, subtraia a terceira equação da primeira: 2y=4, logo y=2. A primeira passa a x+z=4 e a segunda a 2x−z=1. Somando, 3x=5, então x=5/3 e z=7/3. Substituindo na terceira, obtemos 5/3−2+7/3=2, como exigido. Verifique também as outras duas relações. Uma solução pode conter frações mesmo quando todos os coeficientes e termos independentes são inteiros."
      ]
    }
  },
  "Análise combinatória": {
    "Formação de comissões sem ordem": {
      "theory": [
        "Combinações simples selecionam p elementos distintos entre n sem considerar a ordem.",
        "A fórmula C(n,p)=n!/[p!(n−p)!] elimina as p! ordenações de cada grupo.",
        "A simetria C(n,p)=C(n,n−p) decorre da correspondência entre escolhidos e não escolhidos.",
        "Para formar uma comissão com integrantes de funções equivalentes, a ordem de escolha não distingue resultados. Podemos contar primeiro seleções ordenadas e então dividir pelo número de permutações internas de cada grupo. Essa correção evita contar a mesma comissão várias vezes. Quando existem cargos diferentes, trocar os integrantes de posição produz uma configuração distinta, tornando a contagem por combinações inadequada. O problema também deve especificar se a escolha ocorre sem reposição e se determinados participantes precisam ser incluídos ou excluídos. Essas restrições modificam o conjunto de pessoas disponíveis e o número de vagas a preencher."
      ],
      "worked": [
        "Para escolher duas pessoas entre seis, existem 6·5=30 seleções ordenadas. Cada dupla aparece duas vezes, portanto existem 15 comissões. Se forem escolhidos um presidente e um secretário, existem 30 resultados, pois as funções distinguem as posições. Para três integrantes entre seis, C(6,3)=6·5·4/(3·2·1)=20. Se uma pessoa específica deve integrar obrigatoriamente a comissão de três, escolha duas das cinco restantes: C(5,2)=10. Se essa pessoa estiver impedida de participar, escolha três das cinco restantes, obtendo C(5,3)=10. A igualdade numérica nesses dois casos não significa que as comissões sejam iguais; os grupos permitidos são diferentes."
      ]
    },
    "Conceitos e fundamentos": {
      "theory": [
        "Contar configurações exige definir o que constitui um resultado distinto. O princípio multiplicativo aplica-se quando uma escolha pode ser decomposta em etapas e cada escolha anterior admite a mesma quantidade de possibilidades na etapa seguinte. Se essa quantidade variar, é necessário separar os casos e somar os totais correspondentes. O princípio aditivo, por sua vez, conta alternativas que não se sobrepõem. A distinção entre realizar duas etapas juntas e escolher uma entre alternativas evita confundir as duas operações."
      ],
      "worked": [
        "Um restaurante oferece quatro entradas e três pratos principais. Escolher uma entrada e um prato produz 4·3=12 refeições possíveis. Se houver também duas sobremesas opcionais, incluindo a possibilidade de não escolher nenhuma, o total passa a 4·3·3=36. Se uma das entradas admitir somente dois pratos principais, enquanto as demais admitirem todos os três, teremos 2+3·3=11 combinações antes da sobremesa. O cálculo reflete as regras específicas de cada escolha. Listar alguns pares ajuda a conferir que cada refeição foi contada exatamente uma vez."
      ]
    },
    "Permutações simples": {
      "theory": [
        "Uma permutação simples organiza todos os elementos distintos disponíveis em posições ordenadas. A primeira posição admite n opções, a segunda admite n−1 e assim sucessivamente até restar apenas um elemento. O produto dessas quantidades é n!. A condição de distinção é essencial: quando existem objetos indistinguíveis, algumas trocas não modificam o resultado e exigem outra técnica de contagem. Em uma fila linear, posições inicial e final são diferentes. Em disposições circulares, porém, rotações podem representar a mesma configuração, dependendo das regras do problema."
      ],
      "worked": [
        "Quatro livros distintos podem ser ordenados em 4·3·2·1=24 maneiras. Se um livro específico precisar ocupar a primeira posição, restam 3!=6 ordens para os outros. Se dois livros específicos precisarem ficar juntos, trate-os temporariamente como um bloco. Existem três unidades para ordenar, com 3!=6 possibilidades, e duas ordens internas do bloco. Assim o total é 12. Para calcular as ordens em que esses livros não ficam juntos, subtraia 12 de 24, obtendo 12. A decomposição em casos complementares evita listar todas as configurações individualmente."
      ]
    },
    "Combinações sem ordem": {
      "theory": [
        "Uma combinação corresponde a um subconjunto de tamanho k selecionado de um conjunto de n elementos distintos. O resultado é definido pelos integrantes escolhidos, não pela sequência em que foram selecionados. Para obter a fórmula, podemos começar contando seleções ordenadas e dividir por k!, que é o número de ordens internas de cada subconjunto. A condição 0≤k≤n garante que a seleção seja possível sem repetição. Escolher zero elementos produz um único subconjunto, o conjunto vazio; escolher todos os elementos também produz uma única possibilidade."
      ],
      "worked": [
        "Entre cinco pessoas, há 5·4=20 escolhas ordenadas de duas pessoas. Como cada dupla aparece duas vezes, existem 20/2=10 duplas distintas. Para escolher três entre as mesmas cinco, usamos C(5,3)=5·4·3/(3·2·1)=10. Essa igualdade pode ser compreendida pelo complemento: escolher três pessoas determina exatamente as duas que ficam de fora. Se uma dupla precisar incluir uma pessoa específica, basta escolher sua companheira entre as quatro restantes. Portanto há quatro duplas admissíveis. A exigência de inclusão modifica o conjunto de escolhas e não apenas a ordem."
      ]
    },
    "Arranjos e ordem": {
      "theory": [
        "Em arranjos simples, selecionamos parte de um conjunto de elementos distintos para preencher posições diferentes. A ordem é relevante porque trocar os elementos entre posições produz outro resultado. Sem reposição, a quantidade de opções diminui a cada escolha. Assim, para k posições entre n elementos, o produto é n(n−1)…(n−k+1), equivalente a n!/(n−k)!. Quando k=n, o arranjo coincide com uma permutação simples. Se o problema permitir repetição, o número de opções não diminui necessariamente e a fórmula do arranjo simples deixa de representar a situação. Antes de calcular, identifique quais posições têm significados diferentes e quais escolhas já foram utilizadas."
      ],
      "worked": [
        "Em uma competição com cinco participantes, o primeiro lugar admite cinco opções e o segundo admite quatro. Existem 5·4=20 resultados ordenados. A dupla formada por Ana e Bruno pode aparecer como Ana em primeiro ou Bruno em primeiro; por isso não devemos dividir por dois. Se também houver terceiro lugar, teremos 5·4·3=60 resultados. Se uma pessoa específica precisar ocupar o primeiro lugar, restarão quatro possibilidades para o segundo e três para o terceiro, totalizando 12. Em uma senha de duas letras entre cinco símbolos, se houver repetição permitida, o total será 5²=25, e não 20. A reposição altera o conjunto de configurações válidas."
      ]
    },
    "Combinações simples": {
      "theory": [
        "A expressão C(n,k) conta grupos não ordenados formados por k elementos distintos entre n disponíveis. Uma maneira de derivá-la é contar todas as listas ordenadas de k elementos, obtendo n!/(n−k)!, e dividir por k!, pois cada grupo possui exatamente esse número de ordenações. A simetria C(n,k)=C(n,n−k) resulta da correspondência entre um grupo escolhido e seu complemento. Em aplicações com pessoas, objetos ou questões, certifique-se de que cada item só pode aparecer uma vez e de que não existem cargos diferentes dentro do grupo. Caso existam papéis específicos, algumas permutações internas passam a distinguir resultados."
      ],
      "worked": [
        "Para escolher duas pessoas entre cinco, calcule C(5,2)=5·4/(2·1)=10. Se duas pessoas específicas não puderem participar juntas, retire exatamente uma dupla do total, obtendo nove. Para selecionar quatro questões entre sete, temos C(7,4)=7·6·5/(3·2·1)=35, usando a simetria para contar as três questões excluídas. Se uma questão for obrigatória, restam três escolhas entre seis, ou C(6,3)=20. Se, em vez disso, cada questão selecionada precisar ocupar uma posição diferente em uma lista, a ordem pode passar a importar. A leitura das condições deve preceder a aplicação da fórmula, evitando contar grupos inválidos ou repetir grupos equivalentes."
      ]
    },
    "Princípio fundamental da contagem": {
      "theory": [
        "O princípio fundamental da contagem organiza um procedimento em etapas sucessivas. Se cada possibilidade da primeira etapa admite exatamente n opções na segunda, o número de caminhos completos é o produto das duas quantidades. A regra não exige independência probabilística; trata da quantidade de opções disponíveis após cada escolha. Em processos com restrições, a quantidade pode diminuir ou variar conforme o caminho escolhido. Nesse caso, calcule os produtos dentro de cada categoria de caminhos e depois some os resultados, garantindo que as categorias sejam mutuamente exclusivas."
      ],
      "worked": [
        "Uma senha de dois dígitos de zero a nove, com repetição permitida, tem dez opções em cada posição e total de 100 códigos, incluindo 00 e 07. Se a repetição for proibida, o total cai para 10·9=90. Se o problema solicitar números de dois algarismos, em vez de códigos, a primeira posição não pode ser zero. Com repetição permitida, são 9·10=90 números; sem repetição, são 9·9=81. Embora duas situações possam produzir o mesmo total, seus conjuntos de resultados não são necessariamente iguais. Identifique se zeros iniciais são permitidos e se escolhas anteriores podem ser reutilizadas."
      ]
    },
    "Diagrama de árvore": {
      "theory": [
        "Um diagrama de árvore representa uma sequência de escolhas por níveis. Cada ramo corresponde a uma alternativa disponível naquele momento, e cada caminho completo da origem até uma folha representa um resultado. A ferramenta permite visualizar casos em que o número de opções depende das escolhas anteriores. Para uma contagem correta, todas as alternativas válidas devem aparecer e cada resultado deve corresponder a somente um caminho. Quando o experimento possui muitas etapas, o princípio multiplicativo pode substituir o desenho completo, mas a árvore continua útil para planejar a decomposição do problema. A ordem dos níveis deve refletir a ordem das escolhas descritas."
      ],
      "worked": [
        "Ao lançar uma moeda e um dado, o primeiro nível possui cara e coroa. De cada ramo saem seis resultados do dado, totalizando 2·6=12 pares ordenados. Se estivermos interessados apenas em cara seguida de um número par, existem três folhas favoráveis: (cara,2), (cara,4) e (cara,6). Em outra árvore, escolhemos uma letra entre A e B e depois um algarismo. Após A, são permitidos 1, 2 e 3; após B, somente 1 e 2. O total é 3+2=5 códigos. Multiplicar dois por três contaria indevidamente B3. Uma árvore evidencia essa diferença sem depender de tentativa e erro."
      ]
    },
    "Fatorial": {
      "theory": [
        "O fatorial de um inteiro não negativo representa o produto dos inteiros positivos até aquele número. Ele aparece naturalmente ao contar ordenações sem repetição, porque cada escolha reduz em uma unidade o número de opções restantes. A relação n!=n·(n−1)! permite calcular ou simplificar expressões fatoriais de maneira eficiente. A definição 0!=1 é coerente com a existência de uma única ordenação vazia e mantém válidas as fórmulas combinatórias nos casos de fronteira. Neste conteúdo, o fatorial é utilizado para índices inteiros não negativos. Em razões de fatoriais, o cancelamento de fatores comuns evita calcular números muito grandes desnecessariamente."
      ],
      "worked": [
        "Para calcular 4!, multiplique 4·3·2·1=24. O valor de 5! é 5·4!=120. Na expressão 8!/6!, escreva 8!=8·7·6! e simplifique, chegando a 56. Para 6!/(4!·2!), cancele 4! e obtenha 6·5/2=15. Esse resultado também representa o número de duplas escolhidas entre seis elementos. Uma fila de quatro pessoas distintas admite 24 ordenações, enquanto uma fila vazia possui exatamente uma configuração possível, sem pessoas. Não confunda 4! com 4² ou com 4·3: o símbolo exige o produto de todos os inteiros positivos até quatro."
      ]
    },
    "Permutação simples": {
      "theory": [
        "Uma permutação de elementos distintos pode ser interpretada como uma atribuição bijetiva entre objetos e posições. Todos os objetos aparecem exatamente uma vez e cada posição recebe um único objeto. Quando uma pessoa muda de lugar em uma fila, a configuração muda mesmo que o conjunto de pessoas permaneça o mesmo. Para organizar a contagem sob restrições, identifique posições fixas, blocos de elementos que devem permanecer juntos e possíveis exclusões. O total sem restrições serve como referência para verificar se uma contagem condicionada não excede o número inicial."
      ],
      "worked": [
        "Três pessoas A, B e C podem formar as filas ABC, ACB, BAC, BCA, CAB e CBA. O total é 3!=6. Se A ocupar obrigatoriamente a posição central, restam BAC e CAB, totalizando duas filas. Se A e B precisarem ficar juntos em uma fila de três pessoas, trate os dois como bloco: existem duas posições relativas do bloco e de C, e duas ordens internas, produzindo quatro filas. A permutação considera a posição de todos os participantes; escolher somente dois para uma equipe sem cargos seria um problema diferente."
      ]
    },
    "Permutação com repetição": {
      "theory": [
        "Quando uma lista contém elementos indistinguíveis, o fatorial do total de posições superestima a quantidade de configurações distintas. Se inicialmente rotularmos as cópias de cada elemento, obteremos n! ordens. Entretanto, trocar entre si as cópias de um mesmo tipo não altera a sequência observável. Para cada multiplicidade m, existem m! trocas internas equivalentes. Dividimos, portanto, n! pelo produto dos fatoriais das multiplicidades. Essa regra se aplica a anagramas com letras repetidas, mas também a outras sequências nas quais objetos de um mesmo tipo são considerados indistinguíveis. A soma das multiplicidades deve coincidir com a quantidade total de posições."
      ],
      "worked": [
        "A palavra ANA possui três letras, com duas ocorrências de A. O número de anagramas distintos é 3!/2!=3: AAN, ANA e NAA. Para BANANA, existem seis posições, três letras A, duas letras N e uma B. O total é 6!/(3!·2!·1!)=60. Se a palavra precisar começar com B, restam cinco posições para três A e dois N, produzindo 5!/(3!·2!)=10 sequências. Não multiplique por três apenas porque existem três cópias de A: elas não são distinguíveis. Se os objetos repetidos possuírem rótulos individuais relevantes para o problema, a divisão por multiplicidades não será adequada."
      ]
    },
    "Arranjos simples": {
      "theory": [
        "O arranjo simples é utilizado para selecionar e ordenar p objetos distintos entre n disponíveis, sem reutilização. A expressão A(n,p)=n!/(n−p)! reúne o produto das opções disponíveis em cada posição. Uma interpretação comum é a de pódios, porque as posições possuem classificações diferentes. O primeiro colocado não pode reaparecer em segundo lugar. Quando existem restrições sobre quem pode ocupar uma posição, é necessário ajustar as quantidades de opções em cada etapa ou dividir a contagem em casos separados. A fórmula geral somente vale quando todos os elementos disponíveis são elegíveis e nenhuma restrição adicional modifica os caminhos de escolha."
      ],
      "worked": [
        "Entre quatro atletas, um pódio com primeiro, segundo e terceiro lugares admite 4·3·2=24 resultados. Se uma atleta específica precisar ocupar o primeiro lugar, restam três opções para o segundo e duas para o terceiro, totalizando seis pódios. Se essa atleta não puder participar do pódio, os três atletas restantes podem ser ordenados de 3!=6 maneiras. Para contar os pódios em que ela participa em qualquer posição, subtraia seis de 24, obtendo 18. Outra forma é escolher uma das três posições para ela e ordenar dois dos demais três atletas: 3·3·2=18. As duas estratégias produzem o mesmo resultado e verificam a coerência da contagem."
      ]
    },
    "Distinguindo arranjo e combinação": {
      "theory": [
        "A decisão entre arranjo e combinação depende do critério usado para distinguir resultados. Se duas seleções com os mesmos integrantes são consideradas diferentes quando trocamos suas posições, a ordem importa. Caso contrário, a seleção representa um conjunto e deve ser contada como combinação. Em problemas sem reposição, a relação A(n,k)=C(n,k)·k! explica a diferença entre as duas contagens. A permutação constitui um caso particular em que todos os elementos são usados e a ordem importa. Quando há reposição, outras regras podem ser necessárias; não aplique automaticamente uma fórmula apenas porque o enunciado utiliza a palavra escolha."
      ],
      "worked": [
        "Selecionar três alunos entre seis para uma equipe sem cargos produz C(6,3)=20 equipes. Se a mesma seleção atribuir funções de coordenador, secretário e representante, as três posições são distintas e existem A(6,3)=6·5·4=120 resultados. Cada equipe inicial gera 3!=6 distribuições de funções, confirmando 20·6=120. Se apenas o coordenador for distinto e os outros dois integrantes tiverem papéis equivalentes, existem seis escolhas para coordenador e C(5,2)=10 escolhas para os demais, totalizando 60 configurações. Identifique exatamente quais posições são distinguíveis, em vez de presumir que todas são equivalentes ou todas diferentes."
      ]
    },
    "Contagem com restrições": {
      "theory": [
        "Uma restrição modifica o conjunto de escolhas possíveis. Quando um elemento não pode ocupar determinada posição, comece por essa posição ou separe os casos em que a restrição afeta outras etapas. O princípio aditivo exige que os casos sejam disjuntos, para impedir contagem repetida. Em alguns problemas, é mais simples contar todas as configurações e subtrair as proibidas. Para números escritos no sistema decimal, a primeira posição de um número de dois ou mais algarismos não pode ser zero. Códigos e senhas, por outro lado, podem permitir zeros iniciais, se o enunciado autorizar. As regras de repetição também precisam ser analisadas."
      ],
      "worked": [
        "Para formar números de dois algarismos sem repetição, a dezena possui nove escolhas, de um a nove. A unidade possui nove escolhas, incluindo zero e excluindo o algarismo já utilizado. Existem 9·9=81 números. Se desejarmos somente números pares, separe os casos: unidade zero, com nove dezenas possíveis, ou unidade 2,4,6,8, com quatro escolhas e oito dezenas diferentes. O total é 9+4·8=41. Não use cinco opções para a unidade e nove para a dezena em todos os casos, pois quando a unidade não é zero ela também precisa ser excluída da dezena. Essa decomposição conserva as restrições corretamente."
      ]
    },
    "Anagramas e aplicações": {
      "theory": [
        "Anagramas correspondem às ordenações das letras de uma palavra, independentemente de a sequência produzida ter significado linguístico. Se todas as letras são distintas, o número de anagramas é o fatorial da quantidade de letras. Se existem repetições, é necessário dividir pelos fatoriais das respectivas multiplicidades. Restrições como começar com vogal, terminar com determinada letra ou manter duas letras juntas modificam a contagem. Fixar a primeira ou a última posição reduz o conjunto de letras disponíveis. Quando várias vogais diferentes podem ocupar uma posição, organize casos disjuntos por letra escolhida e calcule as permutações restantes em cada caso."
      ],
      "worked": [
        "A palavra OVO possui três letras, com duas ocorrências de O. Existem 3!/2!=3 anagramas distintos: OOV, OVO e VOO. Se o anagrama deve começar com O, restam O e V, que podem ser organizados de duas maneiras. Se deve começar com V, restam dois O indistinguíveis e existe uma única sequência. Em CASA, há quatro letras, com duas ocorrências de A, portanto 4!/2!=12 anagramas. Os que começam com A correspondem a permutações das letras C, S e A, totalizando seis. Se o enunciado pedir palavras com significado, a contagem matemática de todos os anagramas não será suficiente; será necessário considerar quais sequências pertencem ao vocabulário solicitado."
      ]
    }
  },
  "Probabilidade": {
    "Cálculo do risco pelo evento complementar": {
      "theory": [
        "O complemento Aᶜ reúne todos os resultados do espaço amostral que não pertencem a A. Os eventos A e Aᶜ são disjuntos e sua união é Ω.",
        "Como as probabilidades de eventos disjuntos se somam, P(Aᶜ)=1−P(A). Essa regra é especialmente útil para calcular eventos como pelo menos um sucesso.",
        "Em experimentos repetidos independentes, a chance de pelo menos um sucesso é um menos a chance de todos os ensaios falharem. A independência deve ser justificada antes de multiplicar.",
        "Quando o evento desejado é a ocorrência de pelo menos um sucesso, seu complemento é a ausência de sucessos. Contar diretamente todas as possibilidades favoráveis pode ser trabalhoso, especialmente quando as ocorrências se sobrepõem. O complemento permite calcular primeiro a situação em que nenhuma ocorrência acontece e então subtrair essa probabilidade de um. Em várias tentativas, multiplicar probabilidades individuais somente é adequado se houver independência ou se utilizarmos as probabilidades condicionais correspondentes. A classificação dos resultados precisa ser exaustiva."
      ],
      "worked": [
        "Em dois lançamentos independentes de um dado honesto, a chance de não sair seis em nenhum é (5/6)²=25/36. Logo a probabilidade de pelo menos um seis é 11/36. Somar 1/6+1/6 contaria duas vezes o caso de dois seis. Em uma inspeção, se 4% das peças falham, 96% não falham, desde que existam apenas essas duas categorias. Para calcular a chance de nenhuma falha em um lote, a independência das peças precisa ser avaliada."
      ]
    },
    "Probabilidade em espaço amostral condicionado": {
      "theory": [
        "A probabilidade condicional P(A|B) mede a chance de A sabendo que B ocorreu.",
        "Para P(B)>0, P(A|B)=P(A∩B)/P(B). O evento B restringe o espaço amostral.",
        "A ordem importa: P(A|B) geralmente difere de P(B|A).",
        "A informação de que B ocorreu redefine o conjunto de resultados considerados na análise. Em um espaço finito com resultados equiprováveis, contamos apenas os casos compatíveis com B e verificamos quantos deles também satisfazem A. Isso explica a divisão pela probabilidade de B na fórmula condicional. A condição não precisa modificar fisicamente um evento já realizado: pode apenas revelar informação que elimina certas possibilidades. Inverter a condição muda a pergunta e, em geral, exige conhecer outro denominador. Quando a probabilidade de B é zero, a fórmula usual não pode ser aplicada."
      ],
      "worked": [
        "Se um dado honesto mostrou número par, as possibilidades restantes são 2, 4 e 6. A probabilidade de sair 2 é 1/3, enquanto sem essa informação seria 1/6. Em uma turma de 30 pessoas, 12 usam óculos e seis dessas estudam pela manhã. Entre as pessoas que usam óculos, a proporção do turno da manhã é 6/12=1/2. Para calcular a probabilidade inversa, precisamos conhecer a quantidade total de estudantes da manhã. O denominador deve representar exatamente o grupo definido pela condição."
      ]
    },
    "Conceitos e fundamentos": {
      "theory": [
        "Um experimento aleatório é uma situação cujo resultado individual não pode ser determinado antecipadamente, embora possamos descrever seus resultados possíveis. A probabilidade representa uma medida numérica da possibilidade de ocorrência de um evento, variando entre zero e um. A razão entre quantidade de casos favoráveis e quantidade de casos possíveis é apropriada quando os resultados elementares são equiprováveis. Caso tenham chances diferentes, devemos somar as probabilidades dos resultados favoráveis, e não simplesmente contar suas ocorrências. Essa distinção é essencial em situações nas quais um mecanismo de escolha não é uniforme."
      ],
      "worked": [
        "Uma moeda honesta admite cara e coroa com probabilidades iguais. Logo P(cara)=1/2=0,5=50%. Se duas moedas honestas forem lançadas independentemente, os resultados ordenados são CC, CK, KC e KK, onde K representa coroa. Apenas um resultado contém duas caras, portanto a probabilidade correspondente é 1/4. Exatamente uma cara aparece em dois resultados e tem probabilidade 1/2. Não confunda a probabilidade teórica com a frequência observada: em dez lançamentos podem ocorrer sete caras sem que isso prove uma probabilidade de 70% para o próximo lançamento."
      ]
    },
    "Espaço amostral e eventos": {
      "theory": [
        "O espaço amostral deve ser definido de acordo com o experimento e com as informações que serão registradas. No lançamento de um dado, os resultados elementares podem ser os números de um a seis. Um evento reúne os resultados que satisfazem determinada condição. Eventos distintos podem compartilhar resultados, e por isso nem sempre são mutuamente exclusivos. O evento impossível é o conjunto vazio e o evento certo coincide com o espaço amostral. Em experimentos compostos, utilizar pares ordenados ou sequências permite preservar a distinção entre resultados que ocorrem em ordens diferentes."
      ],
      "worked": [
        "Para um dado honesto, Ω={1,2,3,4,5,6}. O evento A, sair número par, contém {2,4,6}; portanto P(A)=3/6=1/2. O evento B, sair número superior a três, contém {4,5,6}. A interseção A∩B contém {4,6}, com probabilidade 2/6=1/3. Se forem lançados dois dados honestos e independentes, existem 36 pares ordenados. A soma sete corresponde a seis pares: (1,6), (2,5), (3,4), (4,3), (5,2) e (6,1), logo sua probabilidade é 1/6. Contar somente os valores possíveis da soma produziria uma distribuição incorreta."
      ]
    },
    "Evento complementar": {
      "theory": [
        "O complemento de A contém exatamente os resultados do espaço amostral que não pertencem a A. Como os dois eventos são disjuntos e juntos abrangem todo o espaço, suas probabilidades somam um. Essa relação pode simplificar problemas nos quais o evento desejado possui muitas maneiras de ocorrer, mas sua ausência é fácil de calcular. Expressões como pelo menos um geralmente correspondem ao complemento de nenhum, enquanto não mais que um significa zero ou um. É importante traduzir a condição verbal corretamente antes de aplicar a fórmula."
      ],
      "worked": [
        "Se P(A)=0,25, então P(Aᶜ)=1−0,25=0,75. Em três lançamentos independentes de uma moeda honesta, a probabilidade de pelo menos uma cara é obtida excluindo o resultado de três coroas. Assim P(pelo menos uma cara)=1−(1/2)³=7/8. Já a probabilidade de exatamente uma cara é 3/8, pois há três posições possíveis para a cara. Em um dado honesto, a probabilidade de não obter seis é 5/6. Para quatro lançamentos independentes, a probabilidade de não obter seis em nenhum deles é (5/6)⁴. Portanto, a ocorrência de pelo menos um seis tem probabilidade 1−625/1296=671/1296."
      ]
    },
    "Eventos independentes": {
      "theory": [
        "Dois eventos são independentes quando conhecer a ocorrência de um não altera a probabilidade de ocorrência do outro. Em termos matemáticos, P(A∩B)=P(A)P(B). Quando P(B)>0, essa condição equivale a P(A|B)=P(A). Independência não deve ser confundida com exclusão mútua: eventos disjuntos não podem ocorrer juntos, enquanto eventos independentes com probabilidades positivas podem ocorrer simultaneamente. A hipótese de independência precisa ser sustentada pelas condições do experimento, especialmente quando objetos são retirados de um recipiente ou quando resultados anteriores alteram o procedimento seguinte."
      ],
      "worked": [
        "Em dois lançamentos independentes de uma moeda honesta, a chance de duas coroas é (1/2)·(1/2)=1/4. Para três lançamentos, a chance de uma sequência específica, como cara, coroa e cara, é 1/8. Já em uma urna com três bolas vermelhas e duas azuis, retirando uma bola e recolocando-a antes da segunda retirada, a chance de duas vermelhas é (3/5)²=9/25, supondo seleção uniforme em cada etapa. Sem reposição, a segunda probabilidade, condicionada à primeira vermelha, passa a 2/4, e a chance conjunta é 3/5·2/4=3/10. Os dois procedimentos possuem espaços amostrais e probabilidades diferentes."
      ]
    },
    "Probabilidade de união": {
      "theory": [
        "A união A∪B representa a ocorrência de A, de B ou de ambos. Somar P(A) e P(B) sem considerar a interseção conta duas vezes os resultados compartilhados. A expressão P(A∪B)=P(A)+P(B)−P(A∩B) corrige essa duplicidade. Se os eventos forem disjuntos, a interseção tem probabilidade zero, e a soma direta torna-se válida. A palavra ou costuma ter sentido inclusivo em probabilidade; quando o enunciado exige exatamente um dos eventos, deve-se excluir também a ocorrência simultânea. Um diagrama de Venn permite visualizar as regiões que entram em cada cálculo."
      ],
      "worked": [
        "No lançamento de um dado honesto, A é sair número par, com resultados {2,4,6}, e B é sair cinco, com resultado {5}. Como não existe interseção, P(A∪B)=3/6+1/6=4/6=2/3. Se B passar a representar número maior que três, então B={4,5,6} e A∩B={4,6}. A união passa a conter quatro resultados, e a fórmula produz 3/6+3/6−2/6=4/6. Para calcular a chance de exatamente um desses dois eventos ocorrer, contamos somente {2,5}, obtendo 2/6=1/3. Definir as regiões antes de efetuar as somas evita confundir a união com a exclusão da interseção."
      ]
    },
    "Probabilidade condicional": {
      "theory": [
        "Uma probabilidade condicional mede a chance de A dentro da informação de que B ocorreu. Quando P(B)>0, o denominador da expressão P(A|B)=P(A∩B)/P(B) normaliza a probabilidade ao espaço restringido. Em um modelo de resultados equiprováveis, isso equivale a contar os resultados de A que permanecem possíveis dentro de B e dividir pela quantidade de resultados de B. A ordem das condições é relevante: P(A|B) e P(B|A) geralmente são diferentes. Não se deve trocar os eventos nem usar a probabilidade original sem verificar se a informação altera a distribuição."
      ],
      "worked": [
        "Sabendo que um dado honesto mostrou número par, o espaço restringido é {2,4,6}. A chance de ter sido dois é 1/3. Antes de receber a informação, a chance de obter dois era 1/6. Formalmente, P(sair dois|par)=(1/6)/(3/6)=1/3. A probabilidade inversa, P(par|sair dois), é um, porque dois é necessariamente par. Em uma turma de 30 alunos, 18 estudam inglês e 12 desses também estudam espanhol. Entre os estudantes de inglês, a proporção que estuda espanhol é 12/18=2/3. Para calcular a condição inversa, seria necessário conhecer o total de estudantes de espanhol. A informação disponível determina qual denominador é justificável."
      ]
    },
    "Espaço amostral e evento": {
      "theory": [
        "O espaço amostral descreve os resultados possíveis de um experimento, enquanto um evento é uma seleção desses resultados segundo uma condição. Ao escolher a representação, preserve informações relevantes, como a ordem de resultados em experimentos sucessivos. Se diferentes resultados elementares forem agrupados, os grupos podem possuir probabilidades diferentes. Assim, uma lista de categorias não constitui automaticamente um conjunto equiprovável. Para calcular a probabilidade de um evento, precisamos conhecer tanto os resultados que o compõem quanto a distribuição de probabilidades adotada. Uma enumeração organizada permite verificar se não existem resultados omitidos."
      ],
      "worked": [
        "Um dado comum possui seis resultados possíveis, representados por Ω={1,2,3,4,5,6}. O evento sair número primo contém {2,3,5}. Para um dado honesto, sua probabilidade é 3/6. Em dois lançamentos independentes de uma moeda honesta, o espaço pode ser descrito por quatro sequências ordenadas. Se registrarmos apenas a quantidade de caras, as categorias serão zero, uma e duas. Elas não são equiprováveis: suas probabilidades são 1/4, 1/2 e 1/4. Portanto, a chance de uma cara não é 1/3. A contagem deve refletir o nível de detalhe e a equiprobabilidade dos resultados elementares."
      ]
    },
    "Probabilidade clássica": {
      "theory": [
        "A probabilidade clássica é calculada pela razão entre casos favoráveis e casos possíveis quando o espaço amostral é finito e todos os resultados elementares possuem a mesma chance. Para aplicar corretamente essa definição, identifique a unidade de contagem e verifique se a seleção ocorre de maneira uniforme. Em experimentos com cartas, bolas ou objetos físicos, elementos de um mesmo tipo podem ser tratados como objetos individuais, ainda que compartilhem características. A probabilidade de uma categoria depende da quantidade de elementos individuais que pertencem a ela. O valor zero representa um evento impossível dentro do modelo, e o valor um representa um evento certo."
      ],
      "worked": [
        "Em um dado honesto, a chance de obter cinco é 1/6. A chance de obter um número inferior a quatro é 3/6=1/2. Em uma caixa com sete bolas vermelhas e três azuis, todas igualmente selecionáveis, a probabilidade de retirar uma vermelha é 7/10, embora existam somente duas categorias de cores. Se o mecanismo favorecer fisicamente algumas bolas, a contagem uniforme deixa de ser justificada. Uma escolha aleatória entre os inteiros de 1 a 20 fornece quatro múltiplos de cinco: 5,10,15 e 20. A probabilidade correspondente é 4/20=1/5. Conferir se os casos favoráveis realmente pertencem ao espaço amostral evita resultados superiores a um."
      ]
    },
    "União de eventos": {
      "theory": [
        "A fórmula da inclusão e exclusão para dois eventos permite calcular a chance de que pelo menos um deles ocorra. As probabilidades individuais incluem a região compartilhada, por isso a interseção deve ser subtraída uma vez. Quando os eventos são disjuntos, essa região é vazia e a probabilidade da união é a soma simples. Quando um evento está contido no outro, sua união coincide com o evento maior. A independência não autoriza somar diretamente as probabilidades; nesse caso, podemos determinar a interseção multiplicando as probabilidades, mas ainda precisamos aplicar a correção correspondente à sobreposição."
      ],
      "worked": [
        "Se A e B são disjuntos, P(A)=0,2 e P(B)=0,3, a união tem probabilidade 0,5. Se a interseção fosse 0,1, o resultado seria 0,2+0,3−0,1=0,4. Se fossem independentes, a interseção seria 0,2·0,3=0,06 e a união valeria 0,44. Em dois lançamentos independentes de um dado, considere A como obter seis no primeiro e B como obter seis no segundo. Cada evento tem probabilidade 1/6 e a interseção tem probabilidade 1/36. A chance de pelo menos um seis é 1/6+1/6−1/36=11/36. Pelo complemento, obtemos 1−(5/6)²=11/36, confirmando a consistência entre os métodos."
      ]
    },
    "Interseção de eventos independentes": {
      "theory": [
        "A interseção A∩B descreve os resultados em que ambos os eventos ocorrem. Quando são independentes, a probabilidade conjunta é o produto das probabilidades individuais. A propriedade pode ser aplicada a várias etapas quando existe independência conjunta adequada entre os eventos. Em situações dependentes, a regra geral da multiplicação é P(A∩B)=P(A)P(B|A), desde que P(A)>0. A diferença entre as duas expressões mostra por que não basta reconhecer a palavra e para multiplicar probabilidades originais. É necessário investigar se a realização de uma etapa modifica as possibilidades ou chances da etapa seguinte."
      ],
      "worked": [
        "Para duas moedas honestas lançadas independentemente, P(duas caras)=1/2·1/2=1/4. Se uma terceira moeda também for independente, a chance de três caras é 1/8. Em dois dados honestos e independentes, a chance de o primeiro ser par e o segundo ser maior que quatro vale 3/6·2/6=1/6. Já se duas cartas forem retiradas sem reposição de um baralho comum, a chance de ambas serem ases é 4/52·3/51=1/221. A segunda chance não é 4/52, porque uma carta e um ás foram removidos. O produto continua válido na forma condicional, mas não como simples multiplicação das probabilidades originais."
      ]
    },
    "Eventos independentes e dependentes": {
      "theory": [
        "A dependência entre eventos ocorre quando uma informação sobre um deles altera a probabilidade do outro. Em amostragens sem reposição, retirar um objeto altera a composição do conjunto restante e geralmente modifica a chance das próximas retiradas. Na amostragem com reposição, a composição original é restaurada; se cada escolha for uniforme e não sofrer outras influências, as retiradas podem ser modeladas como independentes. A independência precisa ser analisada em termos probabilísticos e não apenas pela ordem temporal. Para obter a probabilidade conjunta em um processo dependente, utilize as probabilidades condicionais em cada etapa."
      ],
      "worked": [
        "Considere uma urna com quatro bolas vermelhas e duas azuis. Na primeira retirada, a chance de vermelha é 4/6. Se a bola vermelha não for devolvida, restam três vermelhas entre cinco bolas; portanto a chance condicional de vermelha na segunda retirada é 3/5. A probabilidade conjunta de duas vermelhas é 4/6·3/5=2/5. Se houver reposição, a segunda chance permanece 4/6 e a probabilidade conjunta torna-se (4/6)²=4/9. A chance de vermelha na segunda retirada, sem informação sobre a primeira, pode ser calculada separando os dois resultados iniciais: 4/6·3/5+2/6·4/5=2/3. O valor condicional não deve ser confundido com essa probabilidade marginal."
      ]
    },
    "Distribuição binomial básica": {
      "theory": [
        "A distribuição binomial modela a quantidade de sucessos em n tentativas independentes, cada uma com dois resultados classificados como sucesso ou fracasso e probabilidade de sucesso constante p. Para exatamente k sucessos, uma sequência específica tem probabilidade pᵏ(1−p)ⁿ⁻ᵏ. Como os k sucessos podem ocupar diferentes posições, multiplicamos pelo número de escolhas dessas posições, C(n,k). O resultado é válido para k inteiro entre zero e n. Se as tentativas forem dependentes ou apresentarem probabilidades de sucesso diferentes, o modelo binomial simples não será adequado. A palavra sucesso é apenas a categoria de interesse e não significa necessariamente um resultado desejável."
      ],
      "worked": [
        "Em duas moedas honestas e independentes, a chance de exatamente uma cara é C(2,1)(1/2)(1/2)=2·1/4=1/2. Para quatro lançamentos, a chance de exatamente duas caras é C(4,2)(1/2)⁴=6/16=3/8. A chance de pelo menos uma cara é 1−P(zero caras)=1−1/16=15/16. Em um modelo idealizado de cinco testes independentes com probabilidade de falha de 0,1 em cada teste, a chance de exatamente uma falha é C(5,1)·0,1·0,9⁴=0,32805, ou 32,805%. Antes de aplicar o modelo a dados reais, verifique se as taxas são comparáveis e se não há fatores comuns que tornem as falhas dependentes."
      ]
    },
    "Probabilidade e porcentagem": {
      "theory": [
        "Probabilidades podem ser expressas como frações, números decimais ou porcentagens sem alterar seu significado. Para converter uma fração em decimal, divida o numerador pelo denominador. Para converter o decimal em porcentagem, multiplique por cem e acrescente o símbolo percentual. Na operação inversa, divida o valor percentual por cem. É importante distinguir uma diferença em pontos percentuais de uma variação percentual relativa. Uma chance que passa de 20% para 30% aumenta dez pontos percentuais, mas o aumento relativo é de 50%. Em cálculos intermediários, conservar frações exatas ou suficientes casas decimais evita erros acumulados de arredondamento."
      ],
      "worked": [
        "A fração 1/8 corresponde ao decimal 0,125 e à porcentagem 12,5%. A fração 3/20 corresponde a 0,15=15%. Em uma caixa com cinco itens defeituosos entre 200 igualmente selecionáveis, a chance de retirar um defeituoso é 5/200=0,025=2,5%. A probabilidade complementar vale 97,5%. Uma chance de 2% não é igual a dois pontos em uma escala de zero a um: o decimal correto é 0,02. Se duas ocorrências forem independentes e tiverem probabilidade de 10% cada, a chance de ambas ocorrerem é 0,1·0,1=0,01=1%, não 100% nem 0,01%. Converta as porcentagens para fatores decimais antes de efetuar produtos de probabilidades."
      ]
    }
  },
  "Geometria espacial": {
    "Volume de prismas com base de área conhecida": {
      "theory": [
        "Um prisma possui duas bases congruentes e paralelas. Seu volume é V=A_bh, em que h é a distância perpendicular entre os planos das bases.",
        "A fórmula decorre da constância da área das seções paralelas à base. Ela vale também para prismas oblíquos, desde que se utilize a altura perpendicular.",
        "Calcule a área da base conforme sua forma e converta todas as medidas para unidades compatíveis antes de multiplicar.",
        "Conhecer a área da base de um prisma elimina a necessidade de reconstruir a forma de seu polígono para obter o volume. A altura utilizada na fórmula é perpendicular ao plano da base, inclusive quando o prisma apresenta arestas laterais inclinadas. As unidades precisam ser compatíveis antes da multiplicação: uma área em centímetros quadrados combinada com uma altura em metros exige conversão. O resultado expressa unidades cúbicas, não quadradas. Se apenas a altura mudar, a variação do volume é linear em relação a ela."
      ],
      "worked": [
        "Um prisma de base com área 8 cm² e altura 4 cm possui volume 32 cm³. Se a base triangular tiver comprimento 4 cm e altura interna de 4 cm, sua área também será 8 cm². Para outro prisma com base de 12 cm² e altura de 5 cm, o volume é 60 cm³. Dobrar apenas a altura dobra o volume. Dobrar todas as dimensões lineares de um sólido semelhante quadruplica a área da base e multiplica seu volume por oito."
      ]
    },
    "Conceitos e fundamentos": {
      "theory": [
        "A geometria espacial estuda objetos tridimensionais, distinguindo suas dimensões lineares, superfícies e regiões interiores. O volume de um sólido mede o espaço ocupado e é expresso em unidades cúbicas. A área de sua superfície mede a extensão de suas faces e utiliza unidades quadradas. Para um paralelepípedo retângulo, imagine camadas de cubos unitários: cada camada possui uma quantidade de cubos proporcional ao produto do comprimento pela largura, e a altura determina quantas camadas existem. Essa construção fundamenta a fórmula do volume e ajuda a compreender por que multiplicar todas as dimensões por um fator k altera o volume por k³, e não apenas por k."
      ],
      "worked": [
        "Um cubo de aresta três centímetros possui volume 3³=27 cm³. Cada face tem nove centímetros quadrados, e a superfície total mede 54 cm². Um recipiente retangular com dimensões internas de quatro, três e dois centímetros possui volume 24 cm³, embora seu perímetro de base seja 14 cm. Se todas as arestas do recipiente forem duplicadas, seu volume será 8·24=192 cm³, enquanto as áreas das faces serão quadruplicadas. Não confunda a unidade usada para medir uma aresta com a unidade do resultado: três centímetros descrevem comprimento, enquanto 27 centímetros cúbicos descrevem volume. Em um recipiente, utilize as dimensões internas quando a questão solicitar capacidade útil."
      ]
    },
    "Volume de prismas": {
      "theory": [
        "Um prisma possui duas bases poligonais congruentes e paralelas. Seu volume é determinado pelo produto da área de uma base pela altura perpendicular entre os planos das bases. A justificativa pode ser entendida pelo empilhamento de secções paralelas de mesma área. Em um prisma oblíquo, uma aresta lateral inclinada não corresponde necessariamente à altura utilizada na fórmula. A base pode ter qualquer forma poligonal, portanto o primeiro passo é identificar a fórmula de área pertinente. Em uma base triangular, por exemplo, utiliza-se metade do produto entre um lado e a altura relativa a esse lado. A altura do triângulo da base e a altura do prisma são medidas diferentes."
      ],
      "worked": [
        "Se a área da base é 12 cm² e a altura do prisma é 4 cm, seu volume vale 48 cm³. Considere um prisma triangular cuja base possui lado de seis centímetros e altura relativa de quatro centímetros. A área triangular é 6·4/2=12 cm². Se a distância entre as bases for dez centímetros, o volume será 120 cm³. Um prisma retangular com base de lados três e quatro centímetros e mesma altura de dez centímetros também possui volume 120 cm³, pois sua área de base coincide com a do exemplo anterior. Formas diferentes podem ter volumes iguais. Para calcular a quantidade de líquido em um prisma parcialmente preenchido, use a altura efetiva do líquido, desde que a secção horizontal permaneça constante."
      ]
    },
    "Volume de cilindros": {
      "theory": [
        "O cilindro circular reto apresenta bases circulares paralelas e congruentes. A área de cada secção perpendicular ao eixo é πr², de modo que o volume corresponde ao produto dessa área pela altura. A medida r representa o raio, que é metade do diâmetro; confundir essas duas grandezas quadruplica o valor calculado. A altura é a distância entre os planos das bases, e não o comprimento de uma circunferência. Quando todas as dimensões são expressas em centímetros, o resultado deve ser informado em centímetros cúbicos. É possível conservar π no resultado exato e utilizar uma aproximação decimal somente quando solicitada."
      ],
      "worked": [
        "Para raio três e altura dois, o volume é π·3²·2=18π unidades cúbicas. Se um reservatório cilíndrico possui diâmetro interno de 20 cm e altura interna de 30 cm, seu raio é dez centímetros e sua capacidade é 3000π cm³, aproximadamente 9,425 litros. Se estiver preenchido até metade da altura, o volume de líquido será metade da capacidade total, porque a área de cada secção horizontal é constante. Para duplicar a capacidade mantendo a altura, o raio deve ser multiplicado por √2, não por dois. A duplicação do raio produziria quatro vezes o volume. Essas relações permitem conferir a ordem de grandeza antes de realizar cálculos detalhados."
      ]
    },
    "Volume de pirâmides": {
      "theory": [
        "Uma pirâmide tem base poligonal e faces triangulares que convergem para um vértice fora do plano da base. Seu volume é um terço do produto entre a área da base e a altura perpendicular. Esse fator decorre da redução progressiva das secções paralelas à base: a escala linear diminui em direção ao vértice, e suas áreas variam com o quadrado dessa escala. Não se deve substituir a altura perpendicular por uma aresta lateral ou pelo apótema de uma face. A fórmula vale para pirâmides retas e oblíquas, desde que a área da base e a altura sejam conhecidas."
      ],
      "worked": [
        "Uma pirâmide com base de 12 cm² e altura nove centímetros possui volume 12·9/3=36 cm³. Um prisma com a mesma base e altura possui volume 108 cm³, três vezes maior. Para uma pirâmide regular de base quadrada com lado seis centímetros e altura quatro centímetros, a área da base vale 36 cm² e o volume vale 48 cm³. O apótema lateral dessa pirâmide mede √(4²+3²)=5 cm, mas substituí-lo na fórmula do volume produziria um resultado incorreto. Se a altura for duplicada mantendo a área de base, o volume também será duplicado. Se todas as dimensões forem duplicadas, o volume será multiplicado por oito."
      ]
    },
    "Área total do cubo": {
      "theory": [
        "Um cubo é um poliedro regular formado por seis faces quadradas congruentes. Sua área total corresponde à soma das áreas dessas seis faces, resultando em 6a², onde a é o comprimento de uma aresta. A área lateral, quando se escolhem duas faces opostas como bases, corresponde às quatro faces restantes e vale 4a². Essa classificação depende da escolha das bases, mas a área total permanece a mesma. Uma planificação permite visualizar as seis faces sem confundir áreas compartilhadas com arestas. As arestas delimitam as faces e não devem ser adicionadas como se fossem superfícies. A espessura de um material de revestimento pode exigir informações adicionais em problemas reais."
      ],
      "worked": [
        "Para um cubo de aresta três centímetros, a área de cada face vale nove centímetros quadrados. A área total é 6·9=54 cm², enquanto a área lateral é 36 cm². Se o cubo representar uma caixa aberta na parte superior, serão necessárias cinco faces de material, totalizando 45 cm², desconsiderando abas e sobreposições. Caso a aresta seja duplicada para seis centímetros, a área total passará a 216 cm², quatro vezes a anterior. O volume, por sua vez, passa de 27 para 216 cm³, multiplicado por oito. Apesar da coincidência numérica entre a área e o volume do cubo de aresta seis, as grandezas não são equivalentes: suas unidades e interpretações são diferentes. Confira sempre qual superfície a questão solicita revestir."
      ]
    },
    "Volume do cone": {
      "theory": [
        "O volume de um cone circular é determinado pela área de sua base circular, multiplicada pela altura perpendicular e dividida por três. O fator um terço também aparece nas pirâmides, pois ambos os sólidos possuem secções paralelas à base que diminuem quadraticamente à medida que se aproximam do vértice. Em um cone reto, a geratriz liga o vértice a um ponto da circunferência da base. Ela é diferente da altura, que liga o vértice ao centro da base perpendicularmente. Quando o raio e a geratriz são conhecidos, o teorema de Pitágoras permite recuperar a altura antes de calcular o volume."
      ],
      "worked": [
        "Para um cone de raio dois e altura seis, temos V=π·2²·6/3=8π unidades cúbicas. Um cilindro de mesma base e altura possui volume 24π, três vezes maior. Considere outro cone reto de raio três centímetros e geratriz cinco centímetros. A altura vale √(5²−3²)=4 cm e o volume é π·9·4/3=12π cm³. Se a questão informar diâmetro seis centímetros, o raio será três. Substituir o diâmetro diretamente elevaria o volume por um fator quatro. Em um recipiente cônico, o volume não é proporcional à altura do líquido como ocorre em um cilindro: quando a ponta fica para baixo, a área da secção aumenta à medida que o líquido sobe. Isso exige considerar a semelhança entre os cones formados."
      ]
    },
    "Prismas e elementos": {
      "theory": [
        "Os prismas são caracterizados por duas bases poligonais congruentes situadas em planos paralelos. As faces laterais são paralelogramos; em prismas retos, são retângulos. Para um prisma cuja base tem n lados, existem 2n vértices, 3n arestas e n+2 faces. Essa contagem decorre de duas cópias da base e de n arestas laterais que ligam vértices correspondentes. A altura é a distância perpendicular entre os planos das bases. Uma aresta lateral mede essa altura somente quando o prisma é reto. É possível reconhecer o tipo de prisma pela forma de sua base, sem depender de sua orientação no desenho."
      ],
      "worked": [
        "Um prisma triangular possui duas bases triangulares e três faces laterais, totalizando cinco faces. Como n=3, possui seis vértices e nove arestas. Verifique a relação de Euler: 6−9+5=2. Um prisma hexagonal possui duas bases hexagonais, seis faces laterais, doze vértices e dezoito arestas. Em um prisma reto de altura oito centímetros e base triangular de área cinco centímetros quadrados, o volume é 40 cm³. A superfície lateral, se o perímetro da base for doze centímetros, vale 12·8=96 cm². A área total acrescenta duas vezes a área da base, resultando em 106 cm². Identificar os elementos do sólido é importante porque a contagem de faces, o cálculo de volume e a área de superfície utilizam propriedades diferentes."
      ]
    },
    "Pirâmides e volume": {
      "theory": [
        "A base de uma pirâmide pode apresentar diferentes formas poligonais, mas todas as faces laterais se encontram em um vértice comum. Para calcular o volume, utilize a área da base e a distância perpendicular desse vértice ao plano que contém a base. O fator um terço estabelece a comparação com um prisma de mesma área de base e altura. O vértice não precisa estar diretamente sobre o centro da base para que essa fórmula seja válida. Na determinação da área lateral de uma pirâmide regular, outras medidas, como o apótema lateral, podem ser necessárias. Portanto, identificar a grandeza solicitada evita misturar fórmulas de superfície e de volume."
      ],
      "worked": [
        "Se uma pirâmide possui área de base 12 cm² e altura nove centímetros, o volume é 36 cm³. Para encontrar uma altura desconhecida, reorganize a fórmula como h=3V/Ab. Uma pirâmide de volume 60 cm³ e base de área 15 cm² possui altura 12 cm. Se duas pirâmides têm a mesma altura, mas a área de base da segunda é o dobro da primeira, seus volumes também apresentam razão dois. Para pirâmides semelhantes, entretanto, a duplicação de uma dimensão linear implica quadruplicar as áreas e multiplicar os volumes por oito. O volume de uma pirâmide não deve ser obtido multiplicando a área de suas faces triangulares pela altura: a fórmula utiliza exclusivamente a área de sua base poligonal."
      ]
    },
    "Cilindros e volume": {
      "theory": [
        "Em um cilindro circular reto, todas as secções paralelas às bases possuem a mesma área. O produto πr²h determina o volume ocupado pelo sólido ou a capacidade de um recipiente quando suas dimensões internas são fornecidas. Para resolver problemas inversos, é possível isolar a altura dividindo o volume pela área de base, ou recuperar o raio extraindo a raiz quadrada da razão V/(πh). A dimensão encontrada deve ser positiva em uma aplicação física. Ao comparar cilindros, o volume depende linearmente da altura e quadraticamente do raio. Essa diferença explica por que alterações no diâmetro podem ter impacto maior na capacidade do que alterações iguais, em termos percentuais, na altura."
      ],
      "worked": [
        "Um cilindro de raio três e altura dois possui volume 18π. Se outro cilindro tem volume 100π cm³ e raio cinco centímetros, sua altura é 100π/(25π)=4 cm. Em um recipiente de raio dez centímetros, o volume correspondente a uma altura de líquido de cinco centímetros é 500π cm³, aproximadamente 1,571 litro. Aumentar essa altura para dez centímetros dobra o volume. Se mantivermos a altura e aumentarmos o raio de dez para vinte centímetros, a capacidade será quadruplicada. Para um cilindro com parede espessa, o raio externo não representa necessariamente o espaço disponível para líquido. Identifique qual raio e qual altura são fornecidos antes de interpretar o volume como capacidade."
      ]
    },
    "Cones e volume": {
      "theory": [
        "O cone apresenta uma base circular e um vértice. Sua capacidade geométrica é obtida pela fórmula V=πr²h/3, com raio e altura na mesma unidade. A relação com um cilindro de mesma base e altura permite uma comparação direta: o cone ocupa um terço de seu volume. Quando a altura ou o raio são desconhecidos, a expressão pode ser reorganizada sem alterar as condições geométricas. Para encontrar a altura, divida três vezes o volume por πr². Para encontrar o raio, extraia a raiz quadrada de 3V/(πh). Em problemas sobre recipientes cônicos, é importante verificar se o sólido está completo ou se foi truncado, pois um tronco de cone não possui a mesma fórmula simples."
      ],
      "worked": [
        "Um cone com raio dois e altura seis possui volume 8π. Para um cone de volume 36π cm³ e raio três centímetros, a altura vale 3·36π/(9π)=12 cm. Suponha um reservatório cônico com a ponta para baixo, raio máximo quatro centímetros e altura total doze centímetros. Sua capacidade é 64π cm³. Se a água atingir metade da altura, o raio da superfície será dois centímetros, por semelhança, e o volume será π·2²·6/3=8π cm³, apenas um oitavo da capacidade. A metade da altura não corresponde à metade do volume nesse caso. Se a orientação do cone for invertida, a relação entre profundidade e volume também muda, exigindo analisar a geometria da região preenchida."
      ]
    },
    "Esferas e volume": {
      "theory": [
        "A esfera sólida é a região tridimensional formada pelos pontos cuja distância ao centro não excede o raio. Sua superfície esférica contém somente os pontos situados exatamente a essa distância. O volume da esfera é V=4πr³/3, enquanto sua área superficial é A=4πr². O raio aparece elevado ao cubo na primeira expressão e ao quadrado na segunda, refletindo as dimensões das grandezas medidas. Se o diâmetro for informado, divida-o por dois antes de calcular. A semelhança entre esferas implica que multiplicar o raio por um fator k multiplica o volume por k³. Essa propriedade é útil para comparar capacidades sem precisar calcular valores aproximados de π."
      ],
      "worked": [
        "Uma esfera de raio um possui volume 4π/3 unidades cúbicas. Uma esfera de raio três centímetros possui volume 4π·27/3=36π cm³. Se o raio dobrar para seis centímetros, o novo volume será 288π cm³, oito vezes maior. A área superficial da primeira esfera de raio três vale 36π cm², enquanto a da segunda vale 144π cm², quatro vezes maior. Para uma esfera oca com raio externo cinco centímetros e raio interno quatro centímetros, o volume do material é a diferença entre os volumes das duas esferas: 4π(125−64)/3=244π/3 cm³. Não utilize a diferença entre os raios como se a parede constituísse uma esfera maciça de raio um. A subtração deve ocorrer entre os volumes completos."
      ]
    },
    "Área total de um cubo": {
      "theory": [
        "A superfície de um cubo é formada por seis quadrados de mesmo tamanho. A expressão 6a² calcula a área total quando todas as faces estão presentes. Se uma aplicação solicitar pintura, embalagem ou cobertura parcial, determine quais faces precisam ser incluídas antes de multiplicar a área individual pela quantidade correspondente. Uma planificação de cubo organiza seis quadrados no plano de forma que possam ser dobrados para reconstruir o sólido. A área não depende da configuração escolhida para a planificação, desde que não haja sobreposição e todas as faces estejam representadas. Em uma aplicação com material físico, abas, margens e perdas de corte não estão automaticamente incluídas na fórmula geométrica."
      ],
      "worked": [
        "Um cubo de aresta três centímetros possui seis faces de área nove centímetros quadrados, totalizando 54 cm². Se apenas quatro faces laterais forem pintadas, a área será 36 cm². Para fabricar uma caixa cúbica sem tampa de aresta dez centímetros, o modelo ideal requer cinco quadrados de área 100 cm², ou 500 cm² de material. Se a questão fornecer a área total de um cubo fechado como 150 cm², divida por seis para encontrar a área de uma face, 25 cm². Sua aresta é √25=5 cm e seu volume é 125 cm³. Observe que recuperar a aresta a partir de uma área exige uma raiz quadrada, não uma divisão direta pela quantidade de faces."
      ]
    },
    "Área lateral do cilindro": {
      "theory": [
        "Ao cortar e desenrolar a superfície lateral de um cilindro circular reto ao longo de uma geratriz, obtemos um retângulo. Seu comprimento coincide com a circunferência da base, 2πr, e sua altura coincide com a altura do cilindro. Portanto, a área lateral é 2πrh. A área total de um cilindro fechado acrescenta duas bases circulares, resultando em 2πrh+2πr². Um cilindro aberto em uma extremidade possui somente uma base a ser acrescentada. Essa distinção é essencial em problemas de fabricação de rótulos, latas, tubulações ou recipientes. Todas as dimensões devem ser expressas na mesma unidade antes da multiplicação."
      ],
      "worked": [
        "Para raio três e altura quatro, a área lateral vale 2π·3·4=24π unidades quadradas. As duas bases possuem área total 18π, de modo que a área do cilindro fechado é 42π. Uma lata de raio cinco centímetros e altura doze centímetros requer um rótulo retangular de comprimento 10π cm e altura doze centímetros, com área 120π cm², desconsiderando sobreposição. Para uma lata sem tampa, a superfície total de material inclui a área lateral e apenas uma base de 25π cm², totalizando 145π cm². Se o rótulo precisar de uma aba de dois centímetros de largura, sua área adicional será 2·12=24 cm². A fórmula ideal e as exigências de fabricação precisam ser consideradas separadamente."
      ]
    },
    "Relação de Euler": {
      "theory": [
        "A relação de Euler estabelece que V−A+F=2 para poliedros convexos, onde V indica o número de vértices, A o número de arestas e F o número de faces. Trata-se de uma relação de contagem combinatória, não de uma fórmula para área ou volume. Ela permite encontrar uma dessas quantidades quando as outras duas são conhecidas. Ao contar arestas por meio das faces, lembre-se de que cada aresta de um poliedro fechado pertence a duas faces. Portanto, a soma das quantidades de lados das faces deve ser dividida por dois. A relação não deve ser aplicada automaticamente a sólidos com furos ou a superfícies curvas que não sejam poliedros."
      ],
      "worked": [
        "Um poliedro convexo possui oito vértices e seis faces. Substituindo na relação, 8−A+6=2, obtemos A=12. Esse resultado coincide com a contagem de um cubo, que apresenta seis faces quadradas. A soma dos lados dessas faces é 6·4=24; dividindo por dois, encontramos doze arestas. Um tetraedro possui quatro faces triangulares, quatro vértices e seis arestas, satisfazendo 4−6+4=2. Um prisma pentagonal possui dez vértices, quinze arestas e sete faces, também satisfazendo a relação. Se uma contagem resultar em valor incompatível, verifique se alguma aresta foi contada duas vezes ou se o sólido possui as características exigidas. Euler é uma ferramenta de verificação, mas não determina sozinho a forma do poliedro."
      ]
    },
    "Conversão de volume e capacidade": {
      "theory": [
        "A conversão entre unidades cúbicas utiliza o cubo do fator de conversão linear. Como um decímetro corresponde a dez centímetros, um decímetro cúbico corresponde a 10³=1000 centímetros cúbicos. Um litro é definido como um decímetro cúbico, e um mililitro corresponde a um centímetro cúbico. Um metro cúbico equivale a mil litros porque contém mil decímetros cúbicos. Ao converter dimensões antes de calcular o volume, utilize o fator linear para cada dimensão; ao converter o volume já calculado, aplique diretamente o fator cúbico. Não se deve aplicar o mesmo fator duas vezes. A capacidade de um recipiente depende de suas dimensões internas e pode ser inferior ao volume externo."
      ],
      "worked": [
        "O volume de 3500 cm³ corresponde a 3500/1000=3,5 litros. Um aquário de dimensões internas 50 cm, 30 cm e 40 cm possui volume 60000 cm³, ou 60 litros. Se for preenchido até 25 cm de altura, o líquido ocupará 50·30·25=37500 cm³, equivalentes a 37,5 litros. Um reservatório de 0,8 m³ possui capacidade de 800 litros. Para converter 250 mL em centímetros cúbicos, o valor numérico permanece 250. Se o mesmo volume for expresso em metros cúbicos, será 0,00025 m³. Confira a ordem de grandeza: um recipiente com dimensões de algumas dezenas de centímetros normalmente apresenta capacidade de alguns litros ou dezenas de litros, e não milhares de metros cúbicos."
      ]
    }
  },
  "Geometria analítica": {
    "Ponto médio por média das coordenadas": {
      "theory": [
        "O ponto médio divide um segmento em duas partes de mesmo comprimento. Suas coordenadas são as médias aritméticas das coordenadas dos extremos.",
        "Para A(x₁,y₁) e B(x₂,y₂), M=((x₁+x₂)/2,(y₁+y₂)/2). A fórmula corresponde a percorrer metade do vetor de A até B.",
        "Se um extremo e o ponto médio forem conhecidos, o outro extremo é B=2M−A, calculado coordenada a coordenada.",
        "A interpretação vetorial do ponto médio é A+(B−A)/2: partimos de uma extremidade e percorremos metade do deslocamento até a outra. Isso explica por que as médias devem ser feitas entre coordenadas correspondentes, mesmo quando os pontos estão em quadrantes diferentes. A fórmula também pode ser invertida para recuperar uma extremidade desconhecida, pois B=2M−A. O ponto obtido pertence ao segmento retilíneo, mas não representa necessariamente o ponto intermediário de um caminho curvo que conecte as extremidades. A noção de ponto médio depende do objeto geométrico analisado."
      ],
      "worked": [
        "Para A(2,4) e B(6,8), as médias das coordenadas são 4 e 6, portanto M=(4,6). Os deslocamentos de A até M e de M até B são ambos (2,2). Se A=(−3,5) e M=(1,2), encontramos B=(5,−1), calculando duas vezes cada coordenada de M menos a correspondente coordenada de A. Substituir as duas extremidades na fórmula devolve (1,2). Esse procedimento permite localizar um ponto faltante em uma planta cartesiana sem medir diretamente todo o segmento."
      ]
    },
    "Inclinação de retas a partir de dois pontos": {
      "theory": [
        "A inclinação de uma reta não vertical é m=(y₂−y₁)/(x₂−x₁). Ela mede a variação vertical por unidade horizontal.",
        "Inclinação positiva indica crescimento; negativa indica decrescimento; zero indica reta horizontal. Uma reta vertical não possui coeficiente angular finito.",
        "Retas não verticais paralelas têm a mesma inclinação. Para retas perpendiculares com inclinações finitas, o produto das inclinações é −1.",
        "O cálculo da inclinação exige manter a mesma ordem das extremidades nas duas diferenças. Inverter simultaneamente numerador e denominador conserva a razão; inverter apenas um altera seu sinal. Uma reta vertical não possui inclinação finita porque a variação horizontal é zero, enquanto uma reta horizontal possui inclinação zero porque a variação vertical é nula. As unidades de uma inclinação dependem das grandezas representadas nos eixos. Em um gráfico de custo por distância, por exemplo, a taxa expressa reais por quilômetro, e não simplesmente um número sem unidade."
      ],
      "worked": [
        "Entre A(0,1) e B(2,5), a variação vertical vale 4 e a horizontal vale 2, portanto m=2. Como a reta passa por (0,1), sua equação é y=2x+1. Para C(−2,5) e D(1,−1), calculamos m=−6/3=−2. O sinal negativo indica decrescimento. Já E(3,0) e F(3,7) definem a reta vertical x=3. Não atribua inclinação zero a esse último caso: uma divisão por zero não está definida."
      ]
    },
    "Conceitos e fundamentos": {
      "theory": [
        "A geometria analítica utiliza coordenadas numéricas para descrever pontos, segmentos, retas e curvas. O plano cartesiano possui dois eixos perpendiculares, com origem comum. Uma posição é identificada por um par ordenado, cuja primeira coordenada indica o deslocamento horizontal e a segunda indica o deslocamento vertical. Para determinar a distância entre dois pontos, calculamos as diferenças entre coordenadas correspondentes e utilizamos o teorema de Pitágoras. Essas diferenças podem ser negativas, mas seus quadrados são não negativos. A distância não depende da ordem em que os pontos são considerados. Quando os pontos possuem uma coordenada igual, o segmento é paralelo a um dos eixos e a distância se reduz ao módulo da diferença da outra coordenada."
      ],
      "worked": [
        "Considere os pontos A=(1,1) e B=(1,6). Como as abscissas são iguais, o segmento é vertical e sua distância é |6−1|=5 unidades. Pela fórmula geral, obtemos √[(1−1)²+(6−1)²]=√25=5. Para C=(−2,3) e D=(4,−5), as diferenças são seis na direção horizontal e menos oito na vertical. Assim a distância vale √(36+64)=10 unidades. O valor permanece dez se a ordem dos pontos for invertida. Em um mapa cartesiano cuja unidade represente um quilômetro, essa distância corresponderia a dez quilômetros em linha reta. Um trajeto composto somente por deslocamentos horizontais e verticais poderia exigir 6+8=14 quilômetros. A distância euclidiana e a extensão de um percurso sujeito a restrições são grandezas distintas."
      ]
    },
    "Ponto médio": {
      "theory": [
        "O ponto médio de um segmento é aquele que o divide em duas partes de mesmo comprimento. Suas coordenadas são as médias aritméticas das coordenadas correspondentes dos extremos. Isso ocorre porque o deslocamento do primeiro extremo até o ponto médio é metade do deslocamento total entre os extremos. Essa construção independe da orientação do segmento e permanece válida quando há coordenadas negativas. O ponto médio pertence ao segmento, e não apenas à reta que o contém. A fórmula também permite recuperar um extremo desconhecido quando o outro extremo e o ponto médio são conhecidos. Nesse caso, cada coordenada desconhecida é obtida subtraindo a coordenada conhecida do dobro da coordenada do ponto médio."
      ],
      "worked": [
        "Para A=(0,2) e B=(8,6), temos M=((0+8)/2,(2+6)/2)=(4,4). O deslocamento de A até M é (4,2), igual ao deslocamento de M até B. Portanto ambos os subsegmentos possuem comprimento √20. Se conhecermos A=(−3,1) e M=(2,4), podemos recuperar B=(2·2−(−3),2·4−1)=(7,7). A média entre as coordenadas dos extremos encontrados devolve M=(2,4), confirmando a construção. Em um desenho de planta, o ponto médio pode localizar o centro de uma passagem retilínea entre duas posições conhecidas. Calcular a média das abscissas e ordenadas separadamente evita produzir um ponto que não esteja sobre o segmento desejado."
      ]
    },
    "Distância entre pontos": {
      "theory": [
        "A distância euclidiana entre dois pontos no plano pode ser determinada construindo um triângulo retângulo cujos catetos correspondam aos deslocamentos horizontal e vertical entre eles. As medidas dos catetos são os módulos das diferenças das abscissas e das ordenadas. Aplicando Pitágoras, obtemos a raiz quadrada da soma dos quadrados dessas diferenças. O resultado é sempre não negativo e é zero somente quando os dois pontos coincidem. A fórmula permanece válida em qualquer quadrante. Quando as coordenadas utilizam unidades diferentes ou escalas físicas distintas, é necessário convertê-las para uma unidade compatível antes de interpretar o resultado como comprimento."
      ],
      "worked": [
        "Entre A=(0,0) e B=(6,8), a distância vale √(6²+8²)=√100=10. Entre C=(−3,2) e D=(1,5), os deslocamentos são quatro e três, produzindo distância cinco. Se os pontos forem P=(2,−4) e Q=(2,3), o segmento será vertical e o resultado será sete. O cálculo da distância não exige que o primeiro ponto seja a origem. Em uma planta com coordenadas expressas em metros, uma diferença horizontal de seis metros e uma diferença vertical de oito metros determinam uma diagonal de dez metros. Somar os deslocamentos em módulo produziria 14 metros, correspondente a outro tipo de percurso. Conserve o radical quando o resultado não for um quadrado perfeito, salvo quando o enunciado solicitar uma aproximação."
      ]
    },
    "Coeficiente angular da reta": {
      "theory": [
        "O coeficiente angular de uma reta não vertical mede a razão entre sua variação vertical e sua variação horizontal. Para calculá-lo a partir de dois pontos distintos, subtraia as ordenadas e as abscissas na mesma ordem. Inverter somente uma das diferenças produz um sinal incorreto. Um coeficiente positivo indica que a reta sobe quando avançamos para a direita; um coeficiente negativo indica que ela desce. Uma reta horizontal possui coeficiente zero, enquanto uma reta vertical não possui coeficiente angular real definido, pois a diferença horizontal é zero. A inclinação numérica também pode possuir unidades, dependendo das grandezas representadas nos eixos."
      ],
      "worked": [
        "A reta que passa por (0,1) e (2,7) possui coeficiente angular (7−1)/(2−0)=3. Como sua interseção com o eixo vertical ocorre em um, a equação reduzida é y=3x+1. Substituindo x=2, obtemos y=7, confirmando o segundo ponto. Entre (1,8) e (4,2), o coeficiente é (2−8)/(4−1)=−2. A reta correspondente diminui duas unidades verticais a cada avanço horizontal de uma unidade. Para pontos (5,1) e (5,9), a diferença horizontal é zero e a reta é vertical, dada por x=5. Não atribua coeficiente zero a esse último caso. Em uma tabela de custos, uma inclinação de três reais por unidade significa que aumentar a quantidade em duas unidades eleva o custo em seis reais, quando a relação for afim."
      ]
    },
    "Plano cartesiano e quadrantes": {
      "theory": [
        "Os eixos cartesianos dividem o plano em quatro regiões abertas chamadas quadrantes. No primeiro, ambas as coordenadas são positivas; no segundo, a abscissa é negativa e a ordenada positiva; no terceiro, ambas são negativas; no quarto, a abscissa é positiva e a ordenada negativa. A numeração segue o sentido anti-horário a partir do primeiro quadrante. Pontos cuja abscissa ou ordenada é zero estão sobre os eixos e não pertencem aos quadrantes. O ponto (0,0) é a origem. A representação é ordenada: trocar a posição das coordenadas normalmente muda a localização do ponto. Ao construir um gráfico, respeite as escalas e as orientações escolhidas para os eixos."
      ],
      "worked": [
        "O ponto P=(−2,−5) está no terceiro quadrante, pois ambas as coordenadas são negativas. O ponto Q=(−2,5) está no segundo e R=(2,−5) está no quarto. Já S=(0,5) pertence ao eixo vertical, não ao primeiro nem ao segundo quadrante. Refletir P em relação ao eixo horizontal altera somente a ordenada e produz (−2,5); refletir em relação ao eixo vertical altera somente a abscissa e produz (2,−5). A reflexão pela origem altera ambas e produz (2,5). Essas transformações ajudam a interpretar simetrias de figuras no plano. Para localizar um ponto a partir da origem, percorra primeiro a abscissa na direção horizontal e depois a ordenada na direção vertical. Os sinais indicam o sentido de cada deslocamento."
      ]
    },
    "Distância entre dois pontos": {
      "theory": [
        "Para calcular a distância entre dois pontos sem desenhar o segmento, determine as diferenças das coordenadas e aplique a fórmula de Pitágoras. O quadrado da distância, dado pela soma dos quadrados dessas diferenças, também pode ser suficiente para comparar comprimentos. Como a raiz quadrada é crescente para números não negativos, o maior quadrado corresponde à maior distância. Esse recurso evita radicais em algumas comparações. A distância não é calculada tomando apenas a diferença entre os módulos das coordenadas, porque o sinal original contém informação sobre a posição. Quando o problema fornece um ponto desconhecido e uma distância, podemos elevar a condição ao quadrado e resolver a equação resultante, conferindo as soluções."
      ],
      "worked": [
        "Entre (0,0) e (6,8), o quadrado da distância é 36+64=100, portanto a distância é dez. Para comparar A=(1,1) e B=(4,5) com A e C=(6,1), calculamos AB²=3²+4²=25 e AC²=5²+0²=25; as duas distâncias são iguais. Se um ponto P=(x,2) estiver a cinco unidades de Q=(1,2), temos (x−1)²=25, de onde x−1=5 ou x−1=−5. Assim x=6 ou x=−4. Ambas as soluções estão a cinco unidades do ponto conhecido. Em um problema que exija P à direita de Q, somente x=6 será admissível. A interpretação geométrica das soluções evita descartar indevidamente um dos sinais da equação quadrática."
      ]
    },
    "Ponto médio de um segmento": {
      "theory": [
        "A localização do ponto médio pode ser interpretada como uma combinação das coordenadas dos extremos com pesos iguais. Para A=(x₁,y₁) e B=(x₂,y₂), o ponto M possui abscissa (x₁+x₂)/2 e ordenada (y₁+y₂)/2. A construção garante que os vetores de A até M e de M até B sejam iguais. Assim não basta verificar que um ponto está à mesma distância dos extremos, porque outros pontos sobre a mediatriz também possuem essa propriedade. É necessário que o ponto esteja no próprio segmento. A fórmula pode ser aplicada para encontrar centros de diagonais de paralelogramos, já que essas diagonais se dividem ao meio. A ordem dos extremos não influencia o resultado."
      ],
      "worked": [
        "Para os extremos (0,2) e (6,4), calculamos M=(3,3). As diferenças de A até M são três e um; de M até B também são três e um. Cada metade mede √10 e o segmento total mede 2√10. Em um paralelogramo com vértices consecutivos A=(0,0), B=(6,0), C=(8,4) e D=(2,4), a diagonal AC possui ponto médio (4,2). A diagonal BD também possui ponto médio ((6+2)/2,(0+4)/2)=(4,2), confirmando a propriedade. Se o ponto médio de um segmento for (0,0) e um extremo for (−4,7), o outro extremo será (4,−7). A origem é, nesse caso, o centro de simetria do segmento. A média deve ser calculada para cada eixo separadamente."
      ]
    },
    "Equação reduzida da reta": {
      "theory": [
        "Uma reta não vertical pode ser descrita por y=mx+b, em que m representa seu coeficiente angular e b a ordenada do ponto de interseção com o eixo vertical. A expressão permite calcular a ordenada para qualquer abscissa real, quando não houver restrição de domínio. Para encontrar a equação a partir de dois pontos, determine primeiro m pela razão das diferenças e depois substitua um dos pontos para isolar b. A raiz da expressão, se m não for zero, determina a interseção com o eixo horizontal. Retas verticais não possuem equação reduzida nessa forma, pois uma única abscissa pode corresponder a várias ordenadas."
      ],
      "worked": [
        "Na equação y=4x−7, o coeficiente angular é quatro e a interseção vertical é (0,−7). A interseção horizontal ocorre quando 4x−7=0, ou x=7/4. Para construir o gráfico, podemos utilizar os pontos (0,−7) e (2,1). Considere agora uma reta que passa por (1,3) e (4,9). Seu coeficiente é (9−3)/(4−1)=2. Substituindo o primeiro ponto, obtemos 3=2+b, logo b=1 e a equação é y=2x+1. A substituição do segundo ponto confirma 9=8+1. Se dois pontos possuírem a mesma abscissa, como (3,2) e (3,8), a reta será x=3, não uma expressão reduzida y=mx+b. A condição de existência precisa ser verificada antes do cálculo."
      ]
    },
    "Equação geral da reta": {
      "theory": [
        "A forma geral ax+by+c=0 descreve qualquer reta do plano, desde que a e b não sejam simultaneamente nulos. Os coeficientes a e b formam um vetor normal à reta, isto é, perpendicular à sua direção. Quando b é diferente de zero, podemos isolar y e obter y=−(a/b)x−c/b. Quando b é zero, a equação representa uma reta vertical x=−c/a. Multiplicar todos os coeficientes por uma constante não nula produz uma equação equivalente, pois o conjunto de pontos que satisfaz a igualdade permanece o mesmo. Para verificar se um ponto pertence à reta, substitua suas coordenadas e confirme se o resultado é zero."
      ],
      "worked": [
        "A equação y=3x+2 pode ser reorganizada como 3x−y+2=0. Multiplicando por menos um, obtemos −3x+y−2=0, que representa a mesma reta. O ponto (1,5) pertence a ela porque 3−5+2=0. Já o ponto (0,0) não pertence, pois a substituição produz dois. Para a reta 2x+4y−8=0, podemos isolar y e obter y=−x/2+2. Sua inclinação é −1/2 e sua interseção vertical é dois. Na equação 5x−10=0, não há termo em y; portanto x=2 é uma reta vertical. Se a e b fossem ambos zero, a igualdade restante seria uma identidade ou uma contradição, e não descreveria uma reta. Essa condição diferencia uma equação linear válida de uma expressão degenerada."
      ]
    },
    "Retas paralelas e perpendiculares": {
      "theory": [
        "Duas retas não verticais com o mesmo coeficiente angular possuem a mesma direção. Se seus interceptos verticais forem distintos, são paralelas distintas; se também possuírem o mesmo intercepto, são coincidentes. Duas retas não verticais são perpendiculares quando o produto de seus coeficientes angulares é menos um. Essa relação decorre da perpendicularidade dos vetores diretores: para direções (1,m₁) e (1,m₂), o produto escalar é 1+m₁m₂ e deve ser zero. Retas horizontais e verticais também são perpendiculares entre si, mas esse caso não pode ser analisado pela multiplicação de dois coeficientes finitos. A identificação dessas relações permite construir retas com uma direção específica passando por pontos conhecidos."
      ],
      "worked": [
        "Uma reta com coeficiente angular quatro é perpendicular a uma reta de inclinação −1/4, pois 4·(−1/4)=−1. A reta perpendicular que passa pelo ponto (0,2) possui equação y=−x/4+2. Já uma reta paralela à original com intercepto três é y=4x+3. Para construir uma reta perpendicular a y=2x−1 que passe por (4,5), utilize m=−1/2 e substitua 5=−2+b, obtendo b=7. Sua equação é y=−x/2+7. Uma reta horizontal y=6 e uma vertical x=2 encontram-se em (2,6) formando ângulo reto. Não confunda coeficiente oposto com inverso negativo: para m=4, a inclinação −4 não produz perpendicularidade, pois o produto seria −16. O critério deve ser aplicado à direção, e não à posição das retas."
      ]
    },
    "Distância de ponto a reta": {
      "theory": [
        "A distância entre um ponto e uma reta é o menor comprimento possível entre o ponto e qualquer posição sobre a reta. Esse comprimento é medido ao longo de um segmento perpendicular à reta. Para uma equação geral ax+by+c=0, calculamos o módulo de ax₀+by₀+c e dividimos pela norma √(a²+b²) do vetor normal. O módulo garante um resultado não negativo. O denominador não pode ser zero, o que é assegurado quando a e b não são simultaneamente nulos. A divisão pela norma é importante porque a mesma reta pode ser representada por coeficientes multiplicados por uma constante não nula. Sem essa normalização, o resultado dependeria da forma escolhida para escrever a equação."
      ],
      "worked": [
        "A distância do ponto (2,5) ao eixo horizontal é cinco unidades. Escrevendo o eixo como y=0, temos a=0, b=1 e c=0, de modo que d=|5|/√1=5. Para P=(1,2) e a reta 3x+4y−1=0, obtemos d=|3+8−1|/√(9+16)=10/5=2. Se multiplicarmos a equação da reta por dois, o numerador e o denominador também serão multiplicados por dois em módulo, e a distância permanecerá igual. Um ponto pertencente à reta apresenta numerador zero e distância nula. Para a reta vertical x=7 e o ponto (2,5), a distância é |2−7|=5. Não calcule a distância até um ponto arbitrário da reta, pois esse segmento pode ser inclinado e maior que a distância perpendicular."
      ]
    },
    "Equação da circunferência": {
      "theory": [
        "Uma circunferência reúne todos os pontos do plano situados exatamente a uma distância r positiva de um centro C=(a,b). Aplicando a fórmula de distância entre pontos, obtemos (x−a)²+(y−b)²=r². A expressão fornece simultaneamente o centro e o raio da circunferência. Os sinais internos dos parênteses aparecem invertidos em relação às coordenadas do centro: x−a e y−b. A circunferência é somente a linha curva; o disco circular inclui também os pontos interiores. Quando a equação aparece desenvolvida, podemos completar quadrados para recuperar sua forma reduzida. O termo obtido do lado direito precisa ser positivo para representar uma circunferência não degenerada."
      ],
      "worked": [
        "Para centro na origem e raio quatro, a equação é x²+y²=16. O ponto (4,0) pertence à circunferência, assim como (0,−4). O ponto (2,0) está no interior e não satisfaz a igualdade. Para centro (3,−2) e raio cinco, a equação é (x−3)²+(y+2)²=25. Desenvolvendo, obtemos x²+y²−6x+4y−12=0. No sentido inverso, podemos reorganizar essa expressão como x²−6x+y²+4y=12 e acrescentar nove e quatro aos dois membros. Assim recuperamos (x−3)²+(y+2)²=25. O raio vale √25=5, não 25. A conferência pelo ponto (8,−2), localizado cinco unidades à direita do centro, confirma a equação. Um erro no sinal do centro deslocaria indevidamente todo o gráfico."
      ]
    },
    "Posição relativa de ponto e circunferência": {
      "theory": [
        "A posição de um ponto em relação a uma circunferência é determinada comparando sua distância ao centro com o raio. Se a distância for menor, o ponto está no interior do disco; se for igual, pertence à circunferência; se for maior, está no exterior. Podemos evitar a extração de raízes comparando diretamente o quadrado da distância com r², porque ambas as grandezas são não negativas. Para uma circunferência de centro (a,b), basta calcular (x₀−a)²+(y₀−b)² e comparar com o segundo membro da equação reduzida. Essa técnica é particularmente útil quando os valores são inteiros ou quando a distância exata é irracional. A igualdade precisa ser preservada para identificar corretamente os pontos da fronteira."
      ],
      "worked": [
        "Na circunferência x²+y²=9, o centro é (0,0) e o raio é três. Para P=(0,2), o quadrado da distância ao centro vale quatro, menor que nove, portanto P está no interior. Para Q=(3,0), o valor é nove e o ponto pertence à circunferência. Para R=(3,2), o valor é treze e o ponto está no exterior. Considere agora (x−2)²+(y+1)²=25. O ponto (5,3) produz (5−2)²+(3+1)²=9+16=25, logo pertence à circunferência. O ponto (2,−1) coincide com o centro e está no interior. Comparar a distância ao quadrado diretamente com o raio, em vez de r², produziria uma classificação incorreta. Utilize grandezas correspondentes nos dois lados da comparação."
      ]
    }
  },
  "Números complexos": {
    "Distância à origem e módulo no plano complexo": {
      "theory": [
        "O módulo de z=a+bi é |z|=√(a²+b²), a distância entre seu ponto e a origem.",
        "O módulo é sempre não negativo e só é zero quando z=0. Complexos conjugados possuem o mesmo módulo.",
        "A propriedade |zw|=|z||w| permite calcular módulos de produtos sem expandir. A desigualdade triangular estabelece |z+w|≤|z|+|w|.",
        "A representação cartesiana de um complexo associa a parte real ao eixo horizontal e a parte imaginária ao eixo vertical. O módulo é uma distância euclidiana, calculada por Pitágoras, e por isso não pode ser negativo. Números distintos com o mesmo módulo pertencem a uma circunferência centrada na origem. A conjugação reflete um ponto no eixo real e conserva essa distância. Para calcular a distância entre dois complexos, use o módulo da diferença entre eles. Não some diretamente os valores absolutos das componentes, pois essa soma corresponde a outra noção de distância."
      ],
      "worked": [
        "Para z=8−6i, o módulo é √(64+36)=10. O conjugado 8+6i também possui módulo 10. Os números 10, −10 e 10i pertencem à mesma circunferência de raio 10, embora ocupem pontos distintos. A distância entre z₁=1+2i e z₂=4+6i é |z₂−z₁|=|3+4i|=5. Em uma figura, o deslocamento horizontal é 3 e o vertical é 4; a hipotenusa mede 5. A soma 3+4=7 não representa a distância euclidiana entre esses pontos."
      ]
    },
    "Conceitos e fundamentos": {
      "theory": [
        "Os números complexos ampliam os reais para permitir operações como a resolução de x²+1=0. A unidade imaginária i satisfaz i²=−1, e cada complexo pode ser escrito de maneira única como a+bi, com a e b reais. O número real a é identificado com a+0i. A igualdade entre complexos exige coincidência dos dois coeficientes, de modo que não se deve tratar i como uma incógnita real. A multiplicação conserva a estrutura a+bi depois de substituir i² por −1. Essa ampliação não estabelece uma ordem usual compatível com todas as operações, como ocorre nos números reais."
      ],
      "worked": [
        "Na equação x²+9=0, temos x²=−9. Os valores 3i e −3i satisfazem a igualdade porque (3i)²=9i²=−9. Já x²−9=0 possui soluções reais 3 e −3, também pertencentes aos complexos. A expressão 2+5i−3i resulta em 2+2i. No produto i·i, substitua diretamente a relação definidora para obter −1. Se z=4+0i, ele é um real; se z=0+4i, é um imaginário puro não nulo. Essa distinção ajuda a reconhecer qual parcela permanece após a simplificação. A representação como par de reais permite associar cada número a um ponto do plano, construindo uma interpretação geométrica das operações."
      ]
    },
    "Parte real e imaginária": {
      "theory": [
        "A forma algébrica z=a+bi separa dois componentes reais: Re(z)=a e Im(z)=b. A parte imaginária é o coeficiente real de i, não o produto bi. Para identificar os componentes em uma expressão não simplificada, reúna primeiro os termos reais e os coeficientes da unidade imaginária. Se houver potências de i, reduza-as antes de classificar as parcelas. Quando um componente não aparece, seu coeficiente é zero. A decomposição em parte real e imaginária é única, permitindo resolver igualdades com incógnitas e representar os números em coordenadas cartesianas."
      ],
      "worked": [
        "Para z=2+7i, a parte real é 2 e a parte imaginária é 7. Em w=−4−i, temos Re(w)=−4 e Im(w)=−1, pois o coeficiente implícito da unidade imaginária tem sinal negativo. Considere a expressão 3+2i+4−5i+i². Como i²=−1, a parte real é 3+4−1=6 e a parte imaginária é 2−5=−3; portanto z=6−3i. Para z=8i, a parte real é zero, enquanto a parte imaginária é oito. Se um exercício fornecer Re(z)=−2 e Im(z)=5, a forma algébrica será −2+5i. Escrever 5i como resposta à pergunta sobre a parte imaginária seria uma confusão entre o coeficiente e o termo completo."
      ]
    },
    "Produto de complexos": {
      "theory": [
        "O produto de dois complexos segue a propriedade distributiva. Para (a+bi)(c+di), desenvolvemos ac+adi+bci+bdi² e substituímos i² por −1. A forma reduzida é (ac−bd)+(ad+bc)i. O termo real proveniente do produto das parcelas imaginárias exige atenção ao sinal, pois i² é negativo. A multiplicação é comutativa e associativa, permitindo organizar os fatores antes de desenvolver a expressão. Quando os fatores são conjugados, os termos imaginários se cancelam e o produto resulta em a²+b². Esse caso particular desempenha papel importante no cálculo de módulos e divisões."
      ],
      "worked": [
        "Em (2+i)(2−i), desenvolva 4−2i+2i−i². Como i²=−1, obtemos 4+1=5. Para (3+2i)(1−4i), os produtos são 3, −12i, 2i e −8i². Reunindo as parcelas, o resultado é 11−10i. Uma conferência pode utilizar a multiplicação dos módulos: o módulo do primeiro fator é √13 e o do segundo é √17, de modo que o módulo do produto deve ser √221. De fato, |11−10i|=√(121+100)=√221. O módulo não determina sozinho o resultado do produto, mas ajuda a detectar erros. Quando aparecem três ou mais fatores, podemos multiplicar dois deles primeiro, reduzir à forma algébrica e continuar."
      ]
    },
    "Módulo de um complexo": {
      "theory": [
        "O módulo de z=a+bi representa a distância euclidiana entre o ponto (a,b) e a origem do plano complexo. Por Pitágoras, essa distância é √(a²+b²). O módulo é sempre um real não negativo e somente vale zero quando ambas as componentes são nulas. Como os quadrados eliminam os sinais das coordenadas, o número e seu conjugado possuem módulos iguais. O módulo de um produto é o produto dos módulos, e o módulo de um quociente é a razão dos módulos quando o denominador não é nulo. Não confunda o módulo com a soma das partes real e imaginária."
      ],
      "worked": [
        "Para z=5+12i, calculamos |z|=√(25+144)=13. O número −5−12i possui o mesmo módulo, mas representa outro ponto do plano. Em w=−3+4i, o módulo vale cinco. Se a questão solicitar os complexos de módulo cinco, a condição será a²+b²=25, descrevendo uma circunferência de raio cinco centrada na origem. Há infinitos pontos que satisfazem essa relação. Para z=2i, o módulo vale dois, pois a coordenada real é zero. Se z₁=1+i e z₂=1−i, ambos possuem módulo √2 e seu produto vale dois, cujo módulo é dois. A multiplicação dos módulos confirma essa propriedade sem depender de aproximações decimais."
      ]
    },
    "Conjugado complexo": {
      "theory": [
        "O conjugado de um número complexo conserva a parte real e troca o sinal de sua parte imaginária. No plano de Argand-Gauss, essa transformação corresponde à reflexão em relação ao eixo real. Aplicar o conjugado duas vezes recupera o número original. A soma de z e seu conjugado é duas vezes a parte real; sua diferença é duas vezes a parcela imaginária. O produto entre ambos vale a²+b², que corresponde ao quadrado do módulo. Essas relações permitem recuperar componentes, verificar cálculos e transformar denominadores complexos em números reais. Um número real é igual ao próprio conjugado, pois sua parte imaginária é zero."
      ],
      "worked": [
        "Para z=4−7i, seu conjugado é 4+7i. O produto é (4−7i)(4+7i)=16−49i²=65, um real positivo. A soma dos dois números vale oito e a diferença z−z̄ vale −14i. Portanto Re(z)=8/2=4 e Im(z)=(−14i)/(2i)=−7. Para w=6i, o conjugado é −6i, que representa a reflexão do ponto (0,6) para (0,−6). Em uma divisão por 3+2i, multiplicar o denominador por 3−2i produz 13, facilitando a escrita do quociente na forma algébrica. Trocar também o sinal da parte real produziria o oposto de z, não necessariamente seu conjugado. As duas operações coincidem apenas em casos particulares, como imaginários puros."
      ]
    },
    "Unidade imaginária": {
      "theory": [
        "A unidade imaginária i é um elemento do conjunto dos complexos definido pela relação i²=−1. Ela permite representar soluções de equações quadráticas com discriminante negativo sem atribuir uma raiz quadrada real a um número negativo. A notação a+bi utiliza dois coeficientes reais independentes, mesmo quando a ou b é negativo. Na simplificação de expressões, toda potência inteira não negativa de i pode ser reduzida a um dos valores 1, i, −1 e −i. Como i é não nulo, suas potências negativas também podem ser interpretadas por meio de recíprocos. Essa estrutura permite realizar cálculos algébricos sem modificar as propriedades distributiva e associativa."
      ],
      "worked": [
        "No número 5+7i, o coeficiente imaginário é sete, e a parte real é cinco. Para calcular i³, escreva i²·i=−i. Em i⁴, temos i²·i²=(−1)(−1)=1. Assim, i⁵=i. O inverso multiplicativo de i é −i porque i(−i)=−i²=1. Na equação x²+16=0, as soluções complexas são 4i e −4i. Substituindo a primeira, obtemos 16i²+16=0. Já a expressão 3i²+2i resulta em −3+2i, com parte real negativa e parte imaginária positiva. Para identificar corretamente os componentes, reduza as potências de i antes de reuni-las. O símbolo não é uma variável livre a ser escolhida de acordo com o resultado desejado."
      ]
    },
    "Potências de i": {
      "theory": [
        "A sequência de potências inteiras não negativas de i possui período quatro. A partir de i⁰=1, temos i¹=i, i²=−1, i³=−i e i⁴=1. Multiplicar uma potência por i⁴ não modifica seu valor. Portanto, para um expoente inteiro grande, basta dividi-lo por quatro e identificar o resto. Os restos zero, um, dois e três correspondem respectivamente a 1, i, −1 e −i. O cálculo deve utilizar o resto da divisão inteira, não o quociente. Para expoentes negativos, podemos utilizar a reciprocidade ou escrever o expoente como múltiplo de quatro mais um resto entre zero e três."
      ],
      "worked": [
        "Para i⁸, o expoente oito é múltiplo de quatro, então i⁸=(i⁴)²=1. Em i²⁰²⁷, a divisão por quatro deixa resto três, produzindo −i. Para i¹⁰², o resto é dois e a resposta é −1. Já i⁻¹=1/i=−i; esse resultado coincide com a redução do expoente −1 para resto três. Em i¹³+i¹⁴+i¹⁵+i¹⁶, os restos são um, dois, três e zero. A soma torna-se i−1−i+1=0. Se o expoente estiver aplicado a uma base composta, como (2i)⁶, separe os fatores: 2⁶i⁶=64·(−1)=−64. O ciclo diz respeito às potências da unidade imaginária e não elimina automaticamente os demais coeficientes."
      ]
    },
    "Igualdade de números complexos": {
      "theory": [
        "Dois números complexos são iguais quando representam o mesmo par ordenado de coeficientes reais. Assim, a+bi=c+di implica simultaneamente a=c e b=d. Essa propriedade permite transformar uma única igualdade complexa em duas igualdades reais. Quando houver incógnitas nos dois componentes, organize os termos na forma algébrica antes de comparar seus coeficientes. A presença de i² ou de produtos pode introduzir contribuições reais que não estavam explícitas na expressão inicial. A comparação pressupõe que os coeficientes das partes real e imaginária sejam reais. Igualdade de módulos, por outro lado, não implica igualdade dos números, pois diferentes pontos podem estar à mesma distância da origem."
      ],
      "worked": [
        "Se 2+xi=2−4i, a igualdade das partes reais já está satisfeita e a comparação imaginária fornece x=−4. Considere agora (x+1)+(2y−3)i=5+7i, com x e y reais. A primeira condição é x+1=5, logo x=4. A segunda é 2y−3=7, logo y=5. Substituindo os dois valores, recuperamos exatamente 5+7i. Em uma expressão (x+i)(1+i)=3+5i, desenvolvemos (x−1)+(x+1)i. As duas condições exigem x−1=3 e x+1=5, ambas satisfeitas por x=4. Se elas produzissem valores incompatíveis, não haveria solução real para x. Os números 3+4i e 4+3i possuem módulo cinco, mas não são iguais, ilustrando a necessidade de comparar os componentes."
      ]
    },
    "Soma e subtração": {
      "theory": [
        "A adição de complexos reúne separadamente as partes reais e imaginárias. Se z=a+bi e w=c+di, então z+w=(a+c)+(b+d)i. A subtração utiliza o inverso aditivo do segundo número: z−w=(a−c)+(b−d)i. Um sinal de menos antes de parênteses altera o sinal de todas as parcelas internas, e não somente o da parte real. Geometricamente, a soma corresponde à adição de vetores no plano, enquanto a diferença representa um deslocamento entre os pontos associados. Essas interpretações ajudam a conferir a direção e os sinais do resultado. O elemento neutro da adição é 0+0i."
      ],
      "worked": [
        "Para (5+2i)−(3+6i), distribua o sinal negativo e obtenha 5−3+2i−6i=2−4i. Em (−2+7i)+(4−3i), a soma vale 2+4i. Se subtrairmos um número de si mesmo, ambos os componentes se anulam, produzindo zero. Considere os pontos A=(1,2) e B=(4,−1), associados a z₁=1+2i e z₂=4−i. A diferença z₂−z₁=3−3i representa o deslocamento de três unidades para a direita e três para baixo. Seu módulo é 3√2, a distância entre os pontos. O módulo da soma não é geralmente a soma dos módulos: 1+i e −1−i possuem módulos positivos, mas sua soma é zero. A soma vetorial precisa considerar direção e sentido."
      ]
    },
    "Multiplicação de complexos": {
      "theory": [
        "Multiplicar complexos na forma algébrica exige distribuir cada parcela de um fator sobre todas as parcelas do outro. Os produtos que contêm i² devem ser convertidos em parcelas reais negativas. Depois, reúna os termos de acordo com a presença ou ausência da unidade imaginária. Em particular, o quadrado de a+bi resulta em (a²−b²)+2abi. Essa identidade possui um termo cruzado imaginário e um termo real que vem de i². Geometricamente, a multiplicação por i corresponde a uma rotação de 90° no sentido anti-horário em torno da origem. Multiplicar novamente por i produz uma rotação total de 180°, coerente com i²=−1."
      ],
      "worked": [
        "Para (1+i)², desenvolva 1+2i+i². Substituindo i² por −1, os termos reais se cancelam e o resultado é 2i. Em (2−3i)², obtemos 4−12i+9i²=−5−12i. A multiplicação de z=3+2i por i fornece 3i+2i²=−2+3i. O ponto (3,2) é transformado em (−2,3), confirmando a rotação. Se multiplicarmos por −i, o ponto será (2,−3), correspondente à rotação no sentido contrário. Para verificar o quadrado de 2−3i pelo módulo, note que |2−3i|=√13, de modo que o módulo do quadrado deve ser 13. De fato, √(25+144)=13. A conferência geométrica complementa a redução algébrica, sem substituir a necessidade de calcular corretamente os dois componentes."
      ]
    },
    "Conjugado de complexo": {
      "theory": [
        "A conjugação associa a cada número a+bi o número a−bi. Além de representar uma reflexão no plano complexo, essa operação é compatível com soma e multiplicação: o conjugado de uma soma é a soma dos conjugados, e o conjugado de um produto é o produto dos conjugados. Essas propriedades podem ser verificadas desenvolvendo as expressões na forma algébrica. Para um número não nulo, o conjugado permite calcular seu inverso multiplicativo, pois z·z̄=|z|² é positivo. É importante distinguir conjugado de inverso: eles coincidem apenas quando o módulo do número é um. O oposto aditivo também é uma operação diferente, pois troca ambos os sinais."
      ],
      "worked": [
        "Para z=2−5i, o conjugado é 2+5i. O produto entre ambos vale 4+25=29, portanto o inverso de z é (2+5i)/29. Multiplicando esse inverso pelo número original, obtemos 29/29=1. Em w=3+4i, o conjugado é 3−4i, o oposto é −3−4i e o inverso é (3−4i)/25. As três expressões têm significados distintos. Para verificar a compatibilidade com a soma, tome z₁=1+2i e z₂=3−i. Sua soma é 4+i, cujo conjugado é 4−i. Somando os conjugados individuais, (1−2i)+(3+i), obtemos o mesmo resultado. Se z for real, como cinco, a conjugação não altera o número; seu inverso, porém, vale 1/5."
      ]
    },
    "Divisão de complexos": {
      "theory": [
        "A divisão por um complexo não nulo pode ser reduzida a uma divisão por um real multiplicando numerador e denominador pelo conjugado do denominador. Se o divisor é c+di, seu produto pelo conjugado c−di resulta em c²+d², estritamente positivo porque os dois coeficientes não são simultaneamente nulos. Desenvolva o produto no numerador, reduza as potências de i e divida cada componente pelo denominador real. A transformação conserva o quociente porque equivale a multiplicar a fração por um. A divisão por zero continua indefinida. Uma verificação eficaz consiste em multiplicar o resultado pelo divisor original e recuperar o dividendo."
      ],
      "worked": [
        "Para (1+i)/(1−i), multiplique ambos os termos por 1+i. O numerador torna-se (1+i)²=2i e o denominador é (1−i)(1+i)=2. O quociente é i. De fato, i(1−i)=i−i²=1+i. Em (3+2i)/(1+i), multiplique por 1−i: o numerador é 3−3i+2i−2i²=5−i, e o denominador vale dois. Assim o resultado é 5/2−i/2. Para dividir por 2i, podemos multiplicar pelo conjugado −2i ou utilizar 1/i=−i. O resultado precisa ser apresentado com coeficientes reais. Não divida a parte real do dividendo apenas pela parte real do divisor e a imaginária apenas pela imaginária, pois a divisão complexa não é definida componente a componente."
      ]
    },
    "Plano de Argand-Gauss": {
      "theory": [
        "O plano complexo associa cada número z=a+bi ao ponto de coordenadas (a,b). O eixo horizontal é real e o vertical é imaginário. Essa representação permite interpretar o módulo como a distância à origem e o argumento como um ângulo orientado medido a partir do semieixo real positivo. Números não nulos possuem argumentos que diferem por múltiplos inteiros de uma volta completa. O número zero não tem argumento definido. A conjugação reflete um ponto em relação ao eixo horizontal, e a multiplicação por i provoca uma rotação de um quarto de volta. A visualização geométrica ajuda a distinguir operações que podem parecer semelhantes na forma algébrica."
      ],
      "worked": [
        "O complexo 4−i corresponde ao ponto (4,−1), situado no quarto quadrante. Seu módulo é √17. Seu conjugado, 4+i, está no primeiro quadrante e possui o mesmo módulo. O oposto, −4+i, está no segundo quadrante. Já o produto i(4−i)=1+4i corresponde ao ponto (1,4), obtido por uma rotação de 90° no sentido anti-horário. Em z=−1+i, os componentes indicam o segundo quadrante e um argumento é 135°, ou 3π/4 radianos. Não utilize apenas o valor da tangente para localizar o argumento, pois ângulos de quadrantes opostos podem apresentar a mesma tangente. Verifique os sinais dos dois componentes antes de definir a posição angular."
      ]
    },
    "Forma trigonométrica": {
      "theory": [
        "A forma trigonométrica de um complexo não nulo escreve z=r(cosθ+i senθ), com r=|z| positivo e θ um argumento do número. As coordenadas cartesianas são recuperadas por a=r cosθ e b=r senθ. Para converter a forma algébrica, calcule primeiro o módulo e depois determine o ângulo pelos sinais e pelas razões a/r e b/r. A multiplicação de complexos nessa forma multiplica os módulos e soma os argumentos. A potenciação inteira positiva segue a fórmula de De Moivre: eleva-se o módulo ao expoente e multiplica-se o argumento por ele. A periodicidade dos ângulos permite substituir um argumento por outro equivalente módulo 2π."
      ],
      "worked": [
        "Se z=2(cosθ+i senθ), então seu módulo é dois para qualquer θ real, pois cos²θ+sen²θ=1. Para z=1+i, o módulo é √2 e um argumento é π/4. Assim z=√2(cosπ/4+i senπ/4). Elevando ao quadrado, obtemos 2(cosπ/2+i senπ/2)=2i, coerente com a expansão algébrica. Em w=−2, o módulo é dois e um argumento é π. O produto zw de dois números em forma trigonométrica pode ser calculado sem desenvolver todos os termos: multiplique os módulos e some os argumentos. Por exemplo, dois fatores de módulos dois e três e argumentos π/6 e π/3 produzem módulo seis e argumento π/2, correspondendo a 6i. A escolha do quadrante é indispensável ao converter da forma algébrica."
      ]
    }
  },
  "Polinômios": {
    "Cálculo direto do resto sem divisão longa": {
      "theory": [
        "Ao dividir P(x) por x−a, o resto é uma constante, pois seu grau deve ser inferior a um.",
        "Da identidade P(x)=(x−a)Q(x)+R, substituindo x=a obtemos P(a)=R. Assim, basta avaliar o polinômio para determinar o resto.",
        "O teorema evita executar a divisão completa quando somente o resto é solicitado. Para divisor linear bx+c, com b não nulo, avalie em −c/b.",
        "O teorema do resto transforma uma divisão por expressão linear em uma avaliação numérica. A identidade da divisão é P(x)=(x−a)Q(x)+r. Como o grau do resto é menor que um, r é uma constante. Substituindo x=a, o produto do divisor pelo quociente desaparece, restando P(a)=r. O método funciona porque escolhemos precisamente a raiz do divisor. Para x+3, essa raiz é −3; para 2x−4, é 2. Se o resto for zero, sabemos que o divisor é um fator, sem precisar determinar previamente o quociente."
      ],
      "worked": [
        "Para P(x)=x²+3 dividido por x−1, calcule P(1)=4. A identidade x²+3=(x−1)(x+1)+4 confirma o resultado. Para P(x)=2x³−x+5 dividido por x+1, avalie em −1: −2+1+5=4. Se P(x)=x²−4 e o divisor é x−2, o resto vale zero, coerentemente com a fatoração (x−2)(x+2). Para um divisor de grau dois, o resto pode ser linear; uma única substituição não determina em geral seus dois coeficientes."
      ]
    },
    "Conceitos e fundamentos": {
      "theory": [
        "Um polinômio em uma variável é uma soma finita de monômios cujos expoentes da variável são inteiros não negativos. Cada parcela possui um coeficiente, que pode ser positivo, negativo ou nulo. Depois de reunir termos semelhantes, o maior expoente com coeficiente não nulo determina o grau do polinômio. Uma constante não nula tem grau zero, enquanto o polinômio nulo não possui grau usual definido no ensino médio. A avaliação de um polinômio consiste em substituir a variável por um valor e realizar as operações na ordem correta. Essa estrutura permite modelar áreas, volumes e relações algébricas sem exigir que todos os graus intermediários estejam presentes."
      ],
      "worked": [
        "Para P(x)=2x²+1, temos P(2)=2·4+1=9. O termo quadrático possui coeficiente dois, o termo linear possui coeficiente zero e a constante vale um. Considere Q(x)=3x³−3x³+5x−2: após o cancelamento dos termos cúbicos, obtemos Q(x)=5x−2, de grau um. Já 1/x e √x não são polinômios em x, pois correspondem a expoentes −1 e 1/2. Em uma área retangular com lados x+2 e x+3, o produto fornece x²+5x+6, válido geometricamente quando os comprimentos são positivos. Para x=4, a área mede 42 unidades quadradas, confirmada por 6·7. O domínio físico do modelo pode ser mais restrito que o domínio algébrico da expressão."
      ]
    },
    "Grau de um polinômio": {
      "theory": [
        "O grau de um polinômio não nulo depende do maior expoente cujo coeficiente permanece diferente de zero após a simplificação. A ordem visual das parcelas não determina esse grau. É conveniente organizar os termos em potências decrescentes para identificar o coeficiente líder e a constante. Na soma de polinômios, o grau do resultado pode ser inferior ao maior grau dos operandos quando os termos líderes se cancelam. Na multiplicação de polinômios não nulos com coeficientes reais, o grau do produto é a soma dos graus, porque o produto dos coeficientes líderes é não nulo. Essa propriedade permite prever o comportamento de uma expressão antes de desenvolvê-la."
      ],
      "worked": [
        "O polinômio 5x³+2x²−7 possui grau três e coeficiente líder cinco. Escrevendo 8−4x²+6x⁴, identificamos grau quatro, apesar de o termo de maior grau aparecer no final. Em (3x²+x)+(−3x²+2x), os termos de grau dois se cancelam e o resultado é 3x, de grau um. O produto (2x³+1)(x²−4) possui grau cinco, com coeficiente líder dois. Se P(x)=ax⁴+3x²+1, seu grau é quatro quando a≠0 e dois quando a=0. Para o polinômio identicamente nulo, obtido por x²−x², não se deve afirmar automaticamente que o grau é zero. Uma constante não nula, como sete, possui grau zero porque pode ser escrita 7x⁰."
      ]
    },
    "Valor numérico": {
      "theory": [
        "Calcular o valor numérico de um polinômio significa avaliar a função em uma entrada específica. Substitua todas as ocorrências da variável pelo valor fornecido e conserve os parênteses, sobretudo quando a entrada é negativa. As potências devem ser calculadas antes das multiplicações pelos coeficientes e das somas finais. Uma avaliação resulta em um número, enquanto a simplificação algébrica pode continuar produzindo uma expressão com variáveis. Quando vários valores precisam ser avaliados, uma tabela organizada ajuda a verificar regularidades e detectar erros de sinais. O método de Horner também permite reorganizar polinômios em multiplicações sucessivas, reduzindo a quantidade de operações."
      ],
      "worked": [
        "Para P(x)=x²+3, a avaliação P(4) é 4²+3=19. Se x=−4, P(−4) também vale 19, porque o quadrado de −4 é positivo. Em Q(x)=2x³−3x+1, calcule Q(−2)=2·(−8)−3·(−2)+1=−9. Uma escrita equivalente por Horner é Q(x)=((2x+0)x−3)x+1; substituindo −2, obtemos ((−4)(−2)−3)(−2)+1=−9. Esse formato explicita as etapas e pode facilitar a avaliação de polinômios de grau maior. Não confunda P(4) com P(x)=4: no primeiro caso a entrada é conhecida, no segundo buscamos possíveis entradas que produzam saída quatro."
      ]
    },
    "Adição de polinômios": {
      "theory": [
        "A adição de polinômios reúne termos que possuem a mesma potência da variável. Somamos os respectivos coeficientes e preservamos o expoente. Quando uma potência não aparece em um dos polinômios, seu coeficiente pode ser considerado zero para facilitar a organização. A operação é comutativa e associativa, permitindo reagrupar parcelas sem alterar o resultado. Não se deve adicionar os expoentes durante uma soma: essa regra pertence à multiplicação de potências de mesma base. O grau do polinômio resultante pode diminuir se os coeficientes dos termos de maior grau se anularem. A conferência por avaliação em valores específicos ajuda a identificar erros, embora não substitua uma demonstração algébrica."
      ],
      "worked": [
        "Para (x²+2x)+(2x²+3x), reunimos os termos quadráticos e obtemos 3x²; os termos lineares somam 5x. Portanto o resultado é 3x²+5x. Em x=2, os polinômios iniciais valem oito e quatorze, totalizando 22, igual a 3·4+5·2. Considere A=4x³−2x+1 e B=−4x³+5x²+2x−3. Os termos cúbicos e lineares se cancelam, restando 5x²−2. Ao alinhar os termos por grau, é possível escrever coeficiente zero para as potências ausentes e somar cada coluna separadamente. Essa organização é especialmente útil quando existem muitos termos. O resultado deve ser apresentado na forma reduzida, sem repetir parcelas que possam ser reunidas."
      ]
    },
    "Teorema do resto": {
      "theory": [
        "A divisão euclidiana de um polinômio P(x) pelo binômio x−a fornece uma identidade P(x)=(x−a)Q(x)+R. Como o divisor tem grau um, o resto é constante. Substituindo x=a, o produto que contém x−a se anula e obtemos P(a)=R. Esse é o teorema do resto, que permite calcular o resto sem determinar o quociente. A escolha do valor substituído depende da raiz do divisor: para x+3, utilizamos a=−3. Quando o resto encontrado é zero, o divisor é fator do polinômio. A regra também se estende a divisores lineares não mônicos utilizando sua raiz, desde que os coeficientes pertençam a um corpo como os reais."
      ],
      "worked": [
        "Para P(x)=x²−3x+2 dividido por x−2, o resto é P(2)=4−6+2=0. A fatoração (x−1)(x−2) confirma a divisibilidade. Em Q(x)=x³+2x−1 dividido por x+2, calcule Q(−2)=−8−4−1=−13. Para verificar um resto não nulo por reconstrução, considere x²+1 dividido por x−3. O quociente é x+3 e o resto é dez, pois (x−3)(x+3)+10=x²+1. O teorema fornece o mesmo resultado: P(3)=9+1=10. Não use o valor três quando o divisor for x+3: nesse caso, sua raiz é −3. Para um divisor quadrático, uma única avaliação não determina necessariamente todo o resto, que pode ter grau um."
      ]
    },
    "Termos e grau de polinômios": {
      "theory": [
        "Cada monômio de um polinômio contém um coeficiente multiplicado por uma potência inteira não negativa da variável. A forma reduzida apresenta no máximo um termo para cada expoente, pois parcelas semelhantes são reunidas. Um polinômio completo possui termos não nulos em todos os graus desde o maior até zero; um incompleto pode ter algumas potências ausentes. Essas ausências equivalem a coeficientes zero e devem ser lembradas em operações como divisão sintética. O grau indica a maior potência efetiva, e não o número de parcelas ou o maior coeficiente numérico. A identificação dos termos permite prever a estrutura de somas e produtos."
      ],
      "worked": [
        "Em 7x⁵+x²−3, o grau é cinco, o coeficiente líder é sete e o termo independente vale −3. As potências quatro, três e um possuem coeficientes zero. Para representar o polinômio por uma lista de coeficientes decrescentes, escrevemos (7,0,0,1,0,−3). Em 4x³+2x³−6x³+x−9, as parcelas cúbicas se cancelam e obtemos x−9, de grau um. Já 100x+2x² tem grau dois, apesar de o maior coeficiente numérico ser cem. Em P(x)=3x⁴−x², a constante é zero e podemos extrair x² em evidência, obtendo x²(3x²−1). Isso mostra como a leitura dos expoentes ajuda a reconhecer fatores e possíveis raízes. Nenhum expoente negativo ou fracionário da variável é permitido na definição usual de polinômio."
      ]
    },
    "Valor numérico de polinômio": {
      "theory": [
        "A avaliação P(a) corresponde à aplicação da expressão polinomial ao valor a. Para entradas negativas, escrever cada substituição entre parênteses impede confundir o quadrado de um número negativo com um sinal negativo externo à potência. As constantes permanecem inalteradas e cada coeficiente multiplica a potência correspondente. Se o valor fornecido for zero, todos os termos de expoente positivo desaparecem, restando somente a constante. Caso os coeficientes e a entrada sejam reais, o resultado será real; para entradas complexas, é necessário utilizar as regras desse conjunto. A avaliação também serve para testar se determinado número é raiz de um polinômio."
      ],
      "worked": [
        "Para P(x)=2x²−1, calculamos P(2)=2·4−1=7. Em P(−2), o quadrado também vale quatro, produzindo sete. Para Q(x)=x³−2x²+3, a avaliação Q(−1) resulta em −1−2+3=0. Assim −1 é uma raiz de Q. Em R(x)=3x²+4x−8, temos R(0)=−8, que coincide com o termo independente. Para P(i)=i²+1, tomando agora P(x)=x²+1 e i²=−1, o resultado é zero, mostrando uma raiz complexa. Ao avaliar um polinômio de grau elevado, organize as potências da entrada antes de multiplicá-las pelos coeficientes. Essa sequência facilita a verificação da conta e evita alterar o sinal de uma parcela indevidamente."
      ]
    },
    "Adição e subtração": {
      "theory": [
        "Somar ou subtrair polinômios consiste em combinar os coeficientes das potências correspondentes. Na subtração, o sinal negativo antes do segundo polinômio precisa ser distribuído a todos os seus termos, inclusive aos que já possuem sinal negativo. A operação pode ser interpretada como adição do oposto do segundo polinômio. Para organizar a conta verticalmente, alinhe os graus e use coeficientes zero nas posições ausentes. O grau do resultado pode diminuir quando termos líderes se cancelam. Somar ou subtrair coeficientes não altera por si só os expoentes dos termos, pois as potências iguais funcionam como fatores comuns."
      ],
      "worked": [
        "Em (3x²+x)−(x²−2x), distribuímos o sinal e obtemos 3x²+x−x²+2x=2x²+3x. Avaliando em x=1, o primeiro polinômio vale quatro e o segundo vale −1; sua diferença é cinco, igual ao resultado reduzido. Em A=5x³−2x²+4 e B=5x³+x²−7x+1, a diferença A−B é −3x²+7x+3. Os termos cúbicos se anulam, de modo que o grau final é dois. Se invertermos a ordem e calcularmos B−A, todos os sinais do resultado anterior serão invertidos. Esse comportamento mostra por que a subtração não é comutativa. Ao conferir uma expressão, avalie se cada potência que aparece no resultado corresponde a pelo menos uma potência presente nos operandos."
      ]
    },
    "Multiplicação de polinômios": {
      "theory": [
        "A multiplicação utiliza a propriedade distributiva: cada termo do primeiro polinômio deve multiplicar todos os termos do segundo. Ao multiplicar dois monômios de mesma variável, multiplicam-se os coeficientes e somam-se os expoentes. Depois de desenvolver todos os produtos, reúna os termos semelhantes. Para polinômios não nulos com coeficientes reais, o termo líder do produto surge do produto dos termos líderes dos fatores, portanto os graus são somados. Produtos notáveis constituem casos particulares dessa mesma operação, como a diferença de quadrados. A organização em uma tabela de produtos pode ajudar quando os fatores possuem muitas parcelas."
      ],
      "worked": [
        "Para (x+1)(x−1), os produtos são x², −x, x e −1. Os termos lineares se cancelam e o resultado é x²−1. Em (2x+3)(x²−x+4), desenvolvemos 2x³−2x²+8x+3x²−3x+12, obtendo 2x³+x²+5x+12. O grau três coincide com a soma dos graus um e dois. Para x=1, os fatores valem cinco e quatro, cujo produto vinte coincide com 2+1+5+12. Em (x²+2)², a expressão correta é x⁴+4x²+4, não x⁴+4, porque existem dois produtos cruzados. Prever o grau e o termo independente antes da expansão oferece verificações úteis. O termo independente do produto é o produto dos termos independentes dos fatores."
      ]
    },
    "Divisão por monômio": {
      "theory": [
        "Ao dividir uma soma por um monômio não nulo, podemos distribuir a divisão entre as parcelas do numerador. Para termos com a mesma variável, dividimos os coeficientes e subtraímos os expoentes. Se algum expoente resultante for negativo, a parcela obtida não será um monômio polinomial, mas continuará podendo representar uma expressão racional no domínio permitido. É indispensável preservar as restrições de existência da expressão original. Se o denominador contém x elevado a uma potência positiva, o valor x=0 fica excluído mesmo quando a simplificação posterior produz um polinômio definido em zero. Cancelar fatores não autoriza ampliar silenciosamente o domínio da expressão."
      ],
      "worked": [
        "Para (8x³+4x²)/(4x), com x≠0, dividimos as parcelas e obtemos 2x²+x. Em x=2, a expressão original vale (64+16)/8=10, e a reduzida vale 8+2=10. Para (12x⁵−6x³)/(3x²), o resultado é 4x³−2x, mantendo x≠0. Já (x²+1)/x produz x+1/x, que não é polinômio em x. Não podemos cancelar x com uma soma inteira quando nem todas as parcelas contêm esse fator. Para conferir uma divisão exata por monômio, multiplique o quociente pelo divisor e verifique se o numerador original é recuperado. No primeiro exemplo, (2x²+x)·4x=8x³+4x². A igualdade entre as expressões racionais continua condicionada ao denominador não nulo."
      ]
    },
    "Divisão euclidiana": {
      "theory": [
        "Na divisão euclidiana de polinômios, buscamos um quociente Q e um resto R que satisfaçam P=DQ+R, com D não nulo e o resto nulo ou de grau inferior ao divisor. O algoritmo compara os termos líderes do dividendo atual e do divisor, divide esses monômios para obter uma parcela do quociente, multiplica essa parcela pelo divisor e subtrai o produto. Repete-se o procedimento até que o grau do restante seja inferior ao grau do divisor. Para organizar potências ausentes, podemos inserir coeficientes zero. O processo termina porque cada subtração bem executada elimina o termo de maior grau. A reconstrução da identidade permite verificar simultaneamente quociente e resto."
      ],
      "worked": [
        "Para x²−4 dividido por x−2, a fatoração (x−2)(x+2) fornece quociente x+2 e resto zero. Considere agora P=x³+2x+1 e D=x−1. O primeiro termo do quociente é x²; subtraindo x²(x−1), resta x²+2x+1. O próximo termo é x; subtraindo x(x−1), resta 3x+1. Finalmente, subtraia 3(x−1), deixando resto quatro. Portanto Q=x²+x+3 e R=4. Verifique que (x−1)(x²+x+3)+4=x³+2x+1. Pelo teorema do resto, P(1)=1+2+1=4, confirmando a conta. Quando o divisor possui grau dois, o resto pode ser linear; não interrompa o algoritmo enquanto o restante tiver grau igual ou superior ao do divisor."
      ]
    },
    "Teorema do fator": {
      "theory": [
        "O teorema do fator estabelece a equivalência entre ser raiz de um polinômio e possuir o binômio correspondente como fator. Para um polinômio P e um número a, o divisor x−a é fator exatamente quando P(a)=0. Essa conclusão decorre do teorema do resto, pois a divisibilidade ocorre quando o resto da divisão é zero. A propriedade permite verificar candidatos a raízes sem desenvolver toda a divisão. Depois de identificar um fator, podemos dividir o polinômio por ele e investigar as raízes do quociente. A presença de uma raiz real não implica que todas as outras raízes sejam reais; isso depende da estrutura do polinômio restante."
      ],
      "worked": [
        "Em P(x)=x²−16, tanto P(4) quanto P(−4) valem zero. Assim x−4 e x+4 são fatores e P=(x−4)(x+4). Considere Q(x)=x³−4x²+x+6. Avaliando Q(2), obtemos 8−16+2+6=0, portanto x−2 é fator. A divisão fornece x²−2x−3, que se fatora em (x−3)(x+1). Logo Q=(x−2)(x−3)(x+1), com raízes 2, 3 e −1. A expansão recupera os coeficientes originais. Para verificar se x+5 divide um polinômio, avalie em −5, e não em cinco. Quando a avaliação produz um número diferente de zero, esse número é o resto e o binômio não divide exatamente o polinômio. O sinal do candidato deve acompanhar a forma x−a."
      ]
    },
    "Raízes e multiplicidade": {
      "theory": [
        "Uma raiz possui multiplicidade k quando o fator linear correspondente aparece exatamente k vezes na fatoração do polinômio. Em P(x)=(x−a)ᵏQ(x), com Q(a)≠0, a raiz a tem multiplicidade k. A multiplicidade influencia o comportamento local do gráfico real: como Q mantém seu sinal em uma vizinhança suficientemente pequena de a, um expoente par não altera o sinal do fator ao atravessar a raiz, enquanto um expoente ímpar altera. Por isso raízes de multiplicidade par geralmente são descritas como pontos em que o gráfico toca o eixo horizontal, e raízes de multiplicidade ímpar como pontos em que o atravessa. O número de raízes distintas não deve ser confundido com a soma das multiplicidades."
      ],
      "worked": [
        "Em P(x)=(x−3)³(x+2), a raiz três possui multiplicidade três, pois o fator restante vale cinco nesse ponto. A raiz −2 possui multiplicidade um. O polinômio tem grau quatro e duas raízes reais distintas. Para Q(x)=(x−1)²(x+4), a raiz um tem multiplicidade dois e não provoca mudança de sinal nas proximidades. Em x=0 e x=2, por exemplo, Q possui valores positivos, embora Q(1)=0. Já a raiz −4 possui multiplicidade um e muda o sinal da expressão localmente. Se a expressão fosse (x−3)³(x−3)(x+2), seria necessário reunir os fatores iguais: a multiplicidade de três passaria a quatro. Antes de classificar uma raiz, confirme que o fator restante não se anula no mesmo ponto."
      ]
    },
    "Relações entre coeficientes e raízes": {
      "theory": [
        "As relações de Viète conectam os coeficientes de um polinômio quadrático às suas duas raízes, contadas com multiplicidade. Para a≠0, escrevemos ax²+bx+c=a(x−r₁)(x−r₂). Expandindo o produto, obtemos ax²−a(r₁+r₂)x+ar₁r₂. Comparando os coeficientes, concluímos que a soma das raízes é −b/a e o produto é c/a. Essas relações valem também para raízes complexas e permitem verificar soluções encontradas por outros métodos. Conhecer somente a soma ou somente o produto geralmente não determina ambas as raízes; as duas informações juntas permitem construir um polinômio mônico que as possui."
      ],
      "worked": [
        "Para x²−7x+10, a soma das raízes é sete e o produto é dez. Os números dois e cinco satisfazem ambas as condições, e a fatoração (x−2)(x−5) confirma a solução. Em 2x²−3x−2, a soma é 3/2 e o produto é −1. As raízes são dois e −1/2, que apresentam exatamente essas relações. Para construir um polinômio mônico com raízes −3 e quatro, calcule a soma um e o produto −12, obtendo x²−x−12. Se as duas raízes forem iguais a três, a soma será seis e o produto nove, resultando em (x−3)². O sinal negativo na fórmula da soma deriva da expansão dos fatores; não deve ser aplicado também ao produto. Conferir ambas as relações é mais informativo do que verificar somente uma delas."
      ]
    }
  },
  "Estatística": {
    "Média aritmética em séries de observações": {
      "theory": [
        "A média aritmética é a soma dos valores dividida pela quantidade de observações. Ela representa o ponto de equilíbrio numérico do conjunto.",
        "A média utiliza todos os valores e é sensível a observações extremas. Adicionar uma constante a todos os dados desloca a média pela mesma constante.",
        "Quando dados são agrupados por valores e frequências, a média é a soma dos produtos valor×frequência dividida pela frequência total.",
        "A média simples equivale ao valor que cada observação teria se a soma fosse redistribuída igualmente. Valores repetidos continuam contando como observações distintas. Ao adicionar uma nova observação, tanto o numerador quanto o denominador precisam ser atualizados; somar o novo valor diretamente à média anterior não é correto. Valores extremos podem deslocar significativamente a média sem alterar a maioria das observações. A mediana, por sua vez, depende da posição central na série ordenada e pode ser mais resistente a valores muito altos ou baixos."
      ],
      "worked": [
        "Para 4, 6, 8 e 10, a soma é 28 e a média é 7. Acrescentando 22, a soma passa a 50 e a quantidade de observações passa a cinco, resultando em média 10. A mediana da nova série é 8. Embora os quatro valores iniciais não tenham mudado, a média aumentou três unidades. Em medições de comprimento em centímetros, a média conserva essa unidade. Não misture medidas de grandezas diferentes em uma média sem uma transformação ou justificativa apropriada."
      ]
    },
    "Média ponderada com pesos de avaliação": {
      "theory": [
        "A média ponderada atribui pesos a cada valor e calcula Σ(wᵢxᵢ)/Σwᵢ. Os pesos devem representar a importância ou frequência definida no problema.",
        "Se todos os pesos são iguais e positivos, a média ponderada coincide com a aritmética. Multiplicar todos os pesos pelo mesmo fator positivo não altera o resultado.",
        "Ao combinar médias de grupos, utilize seus tamanhos como pesos quando o objetivo for obter a média de todas as observações.",
        "A média ponderada utiliza pesos que representam a relevância ou frequência de cada observação. Quando os pesos são não negativos e sua soma é positiva, o resultado fica entre o menor e o maior valor. Multiplicar todos os pesos por uma constante positiva não altera a média, pois numerador e denominador sofrem o mesmo fator. Pesos percentuais podem ser usados diretamente quando somam um; caso contrário, devem ser normalizados ou divididos pela soma. Os critérios de ponderação de uma avaliação precisam ser definidos previamente, evitando mudar as regras de acordo com os resultados obtidos."
      ],
      "worked": [
        "Uma nota 5 tem peso 1 e uma nota 8 tem peso 3. A média é (5+24)/4=7,25, mais próxima de 8. Com pesos de 25% e 75%, obtemos o mesmo valor. Para uma nota 6 com peso 2 e uma nota 9 com peso 1, a média é (12+9)/3=7. Em turmas de 20 estudantes com média 6 e 30 estudantes com média 8, a média conjunta é (120+240)/50=7,2. A média simples das médias das turmas produziria 7, ignorando seus tamanhos diferentes."
      ]
    },
    "Conceitos e fundamentos": {
      "theory": [
        "As medidas de tendência central descrevem aspectos diferentes de um conjunto de observações. A média distribui igualmente o total observado, a mediana localiza a posição central dos dados ordenados e a moda identifica a ocorrência mais frequente. Nenhuma delas descreve sozinha toda a distribuição. Valores extremos podem deslocar a média, enquanto a mediana permanece relativamente resistente. A moda também pode ser utilizada para categorias sem significado numérico, como cores ou marcas."
      ],
      "worked": [
        "Na série 1,3,7,9,11, a mediana é 7, a terceira observação ordenada. A média é 31/5=6,2 e não há moda pela convenção escolar de frequências iguais. Se a última observação mudar para 101, a mediana continua sete, mas a média passa a 121/5=24,2. Em uma pesquisa de salários, essa diferença pode indicar que poucas remunerações elevadas influenciam o valor médio. Antes de escolher uma medida, examine o tipo dos dados e o objetivo da análise. Relatar média e mediana conjuntamente pode revelar informações que uma única medida esconderia."
      ]
    },
    "Média aritmética": {
      "theory": [
        "A média simples é o valor que cada observação teria se o total fosse redistribuído igualmente. O cálculo exige conhecer a quantidade de observações, incluindo repetições. A média conserva a unidade original e não precisa coincidir com nenhum valor registrado. Quando acrescentamos um dado, devemos atualizar tanto a soma quanto a quantidade de observações. Uma média de grupos com tamanhos diferentes exige ponderação pelas quantidades, e não apenas a média simples de seus resultados."
      ],
      "worked": [
        "Para os valores 4,6,8, a soma é 18 e a média vale seis. Se acrescentarmos 22, a soma passa a 40 e a quantidade a quatro, produzindo média dez. Nenhuma observação inicial mudou, mas o extremo deslocou a medida. Para combinar uma turma de dez estudantes com média sete e outra de vinte com média oito, calcule (70+160)/30=23/3, aproximadamente 7,67. A média simples das duas médias seria 7,5 e não representaria corretamente os trinta estudantes."
      ]
    },
    "Mediana e moda": {
      "theory": [
        "A mediana depende da posição das observações após ordenação. Em uma lista com n elementos, a posição central é (n+1)/2 quando n é ímpar. Para n par, usamos as posições n/2 e n/2+1 e calculamos sua média. A moda depende da frequência de cada valor e pode ser única ou múltipla. Para categorias sem ordem natural, a mediana não é uma medida apropriada, embora seja possível identificar a categoria modal."
      ],
      "worked": [
        "Ordenando 2,4,6,10, os valores centrais são quatro e seis, portanto a mediana vale cinco. Nenhum dos quatro números se repete. Em 1,2,2,5,9, a mediana é dois e a moda também é dois, mas a média vale 19/5=3,8. Em 1,1,4,4,8, as modas são um e quatro e a mediana é quatro. Uma pesquisa com respostas azul, verde, azul e vermelho apresenta azul como categoria modal, sem exigir operações de média. Sempre ordene a série numérica antes de identificar suas posições centrais."
      ]
    },
    "Amplitude e interpretação": {
      "theory": [
        "A amplitude total é uma medida de dispersão baseada exclusivamente nos extremos. Ela indica a distância entre o menor e o maior valor registrado, mantendo a unidade original dos dados. Entretanto, não descreve a quantidade de observações próximas aos extremos ou concentradas em torno de um centro. Um único valor atípico pode aumentar consideravelmente a amplitude. Para comparar distribuições, é útil complementá-la com medidas que consideram todas as observações, como o desvio padrão."
      ],
      "worked": [
        "Para 4,7,11,15, a amplitude é 15−4=11. As séries 4,4,4,15 e 4,7,11,15 possuem a mesma amplitude, mas apresentam distribuições diferentes. Se acrescentarmos o valor 30 à segunda série, a amplitude passa a 26. Em cinco medições de comprimento, 10,1; 10,2; 10,0; 10,3; 10,1 cm, a amplitude é 0,3 cm. Esse resultado não permite concluir sozinho se o processo atende a uma tolerância, pois também precisamos conhecer o valor nominal e os limites especificados."
      ]
    },
    "Média ponderada": {
      "theory": [
        "A média ponderada atribui pesos diferentes às observações. O numerador reúne os produtos entre valores e pesos, enquanto o denominador contém a soma dos pesos. Se os pesos forem positivos, o resultado permanecerá entre os extremos observados. Multiplicar todos os pesos pelo mesmo fator positivo não altera a média, porque o fator se cancela. A ponderação pode representar critérios de avaliação ou frequências de valores repetidos. O denominador não é simplesmente o número de valores distintos."
      ],
      "worked": [
        "Uma nota cinco com peso um e uma nota oito com peso três produzem (5+24)/4=7,25. O resultado está mais próximo de oito porque essa nota recebe peso maior. Com pesos percentuais de 25% e 75%, obtemos 5·0,25+8·0,75=7,25. Em um conjunto com seis ocorrências do valor dois e quatro ocorrências do valor cinco, a média é (6·2+4·5)/10=3,2. A média simples entre dois e cinco seria 3,5, ignorando as frequências. Antes do cálculo, confira se os pesos representam realmente a participação de cada observação."
      ]
    },
    "Frequência relativa": {
      "theory": [
        "A frequência relativa expressa a participação de uma categoria no conjunto observado. Dividir a contagem da categoria pelo total torna possível comparar grupos de tamanhos diferentes. A forma percentual multiplica essa fração por cem. Quando as categorias são mutuamente exclusivas e abrangem todas as observações, as frequências relativas somam um, salvo pequenas diferenças de arredondamento. Em pesquisas com múltiplas respostas permitidas, a soma dos percentuais por opção pode superar cem por cento, dependendo do denominador adotado."
      ],
      "worked": [
        "Em quarenta respostas, dez escolheram B. A frequência relativa é 10/40=0,25, equivalente a 25%. Se outra turma apresentar vinte respostas B entre oitenta participantes, a frequência absoluta dobra, mas a relativa continua 25%. Para uma distribuição com contagens 12,18 e 10, o total é quarenta e as participações são 30%,45% e 25%. Em um gráfico de setores, B com 25% ocuparia 90 graus, pois uma volta completa possui 360 graus. A frequência descreve a amostra observada e não garante que a mesma proporção se repetirá em toda a população."
      ]
    },
    "População e amostra": {
      "theory": [
        "A população estatística é definida pelo objetivo da investigação e pode incluir pessoas, peças produzidas, medições ou eventos. Uma amostra reúne apenas parte dessas unidades para permitir a coleta e a análise de dados. O tamanho da amostra não elimina automaticamente vieses de seleção: um conjunto grande escolhido apenas entre pessoas de um grupo específico pode representar mal a população. Métodos probabilísticos de seleção ajudam a reduzir esse problema. Também é necessário distinguir a população pretendida daquela que efetivamente pode ser alcançada pela coleta."
      ],
      "worked": [
        "Em uma pesquisa sobre os eleitores de uma cidade, os duzentos entrevistados constituem a amostra, e todos os eleitores elegíveis constituem a população de interesse. Se os entrevistados forem selecionados somente em uma faculdade, suas características podem diferir das dos demais eleitores. Em uma fábrica com dez mil peças de um lote, inspecionar aleatoriamente cem peças produz uma amostra de cem unidades. Encontrar três defeitos significa frequência amostral de 3%, mas não prova que existam exatamente trezentas peças defeituosas no lote. A estimativa envolve incerteza amostral e depende do procedimento de seleção."
      ]
    },
    "Variáveis qualitativas e quantitativas": {
      "theory": [
        "Variáveis qualitativas classificam observações em categorias. Podem ser nominais, quando não existe ordem natural, ou ordinais, quando as categorias possuem uma sequência significativa. Variáveis quantitativas expressam grandezas numéricas e podem ser discretas ou contínuas. Uma contagem de pessoas é discreta, enquanto uma medida de comprimento é conceitualmente contínua, mesmo que um instrumento registre valores arredondados. Códigos numéricos usados para identificar categorias não transformam automaticamente uma variável qualitativa em quantitativa."
      ],
      "worked": [
        "Cor dos olhos é uma variável qualitativa nominal; nível de satisfação classificado como baixo, médio ou alto é qualitativo ordinal. O número de irmãos é quantitativo discreto, e a massa corporal medida em quilogramas é quantitativa contínua. Se uma pesquisa codificar azul como um e verde como dois, calcular a média desses códigos não produz uma cor intermediária com interpretação estatística útil. É mais adequado apresentar frequências ou a moda. Já para a massa de cinco peças, a média e o desvio padrão podem resumir a distribuição. Escolher o método de análise depende da natureza da variável, e não apenas de como ela foi registrada."
      ]
    },
    "Frequência absoluta e relativa": {
      "theory": [
        "Uma tabela de frequências organiza os resultados em categorias ou valores distintos. A frequência absoluta registra quantas observações pertencem a cada grupo. A relativa divide essa quantidade pelo total da distribuição, e a frequência percentual representa a mesma participação em uma escala de zero a cem. Para categorias ordenadas, a frequência acumulada pode indicar a quantidade de observações até determinado limite. É necessário manter as categorias disjuntas quando se pretende somar as contagens e recuperar o total."
      ],
      "worked": [
        "Suponha quarenta respostas distribuídas em A=14, B=10 e C=16. As frequências relativas são 14/40=35%,10/40=25% e 16/40=40%. A soma dos percentuais vale 100%. Se o total de respostas dobrar e a categoria B continuar com dez ocorrências, sua participação passa a 12,5%, embora sua frequência absoluta permaneça igual. Em uma tabela de notas ordenadas, as frequências acumuladas permitem localizar posições centrais sem listar cada observação individualmente. Confira se o denominador inclui todas as respostas válidas e identifique separadamente respostas ausentes quando houver."
      ]
    },
    "Mediana": {
      "theory": [
        "A mediana divide uma série ordenada em duas regiões, de maneira que pelo menos metade das observações esteja em cada lado, contando as igualdades. Com quantidade ímpar de observações, escolhemos o valor da posição central. Com quantidade par, calculamos a média dos dois valores centrais. A mediana não é necessariamente a metade da soma dos extremos e pode permanecer inalterada diante de mudanças em valores distantes do centro. Para dados apresentados em uma tabela de frequência, as contagens acumuladas permitem encontrar as posições centrais."
      ],
      "worked": [
        "Na sequência 1,3,5,7,9, a terceira posição é central e a mediana vale cinco. Se o último valor passar a 99, a mediana continua cinco. Para 10,2,8,4, ordene primeiro: 2,4,8,10. As posições centrais são quatro e oito, portanto a mediana é seis. Em uma série com três ocorrências de dois, quatro de cinco e duas de nove, existem nove observações; a quinta pertence ao grupo de valor cinco. Logo a mediana é cinco. Esses exemplos mostram que a posição na distribuição, e não a magnitude total da soma, determina a medida."
      ]
    },
    "Moda": {
      "theory": [
        "A moda é a categoria ou o valor cuja frequência é máxima. Uma distribuição pode apresentar uma única moda ou várias modas quando dois ou mais valores compartilham a maior frequência. Na convenção escolar em que todos os valores ocorrem igualmente, costuma-se classificar a série como amodal. A moda pode ser utilizada tanto para dados numéricos quanto para categorias, mas não mede necessariamente uma posição central na escala. Em dados contínuos agrupados por intervalos, a classe modal identifica o intervalo mais frequente, não um valor exato sem informação adicional."
      ],
      "worked": [
        "Na lista 1,2,2,4,4,4, as frequências são uma para um, duas para dois e três para quatro. A moda é quatro. Em 1,1,3,3,8, os valores um e três são ambos modais, formando uma distribuição bimodal. Em uma loja, os tamanhos de calçado mais vendidos podem orientar a composição do estoque. Se os tamanhos 39,40 e 41 foram vendidos em quantidades 12,25 e 18, o tamanho modal é 40. Isso não significa que todos os compradores usem tamanho 40. A frequência máxima identifica a opção mais observada, e deve ser interpretada juntamente com as demais frequências."
      ]
    },
    "Amplitude total": {
      "theory": [
        "A amplitude total é calculada subtraindo o menor valor do maior, independentemente da ordem original da coleta. Seu valor é não negativo e será zero quando todas as observações coincidirem. A medida utiliza apenas dois pontos da distribuição, tornando-se sensível a erros de medição e valores extremos. Por essa razão, amplitudes iguais não demonstram que duas séries apresentam a mesma variabilidade interna. Em uma análise experimental, é útil registrar os extremos junto com medidas de dispersão baseadas em todas as observações."
      ],
      "worked": [
        "Para a lista 4,6,10,15, a amplitude vale 15−4=11. Para temperaturas de −6,−2,3 e 5 graus Celsius, a amplitude é 5−(−6)=11 graus. Observe que a subtração de um valor negativo aumenta a diferença. Compare 0,0,10,10 com 0,5,5,10: ambas possuem amplitude dez e média cinco, mas as observações da segunda estão mais concentradas no centro. A amplitude não distingue essa característica. Se um instrumento registrar um valor claramente incompatível, investigue a origem da observação antes de excluí-la; a decisão de remoção não deve ser feita apenas para diminuir a dispersão."
      ]
    },
    "Variância populacional": {
      "theory": [
        "A variância populacional calcula a média dos quadrados das diferenças entre cada observação e a média da população. Elevar os desvios ao quadrado impede que valores positivos e negativos se cancelem. O resultado é sempre não negativo e será zero exatamente quando todas as observações forem iguais. Sua unidade é o quadrado da unidade original, por exemplo centímetros quadrados para dados de comprimento. A variância populacional utiliza N no denominador; na estimação usual da variância de uma população a partir de amostra, emprega-se n−1 sob as hipóteses pertinentes. É importante identificar qual definição foi solicitada."
      ],
      "worked": [
        "Para a população 2,2,2, a média é dois e todos os desvios são zero. Logo a variância vale zero. Em 2,4,6, a média é quatro. Os desvios são −2,0,2 e seus quadrados são 4,0,4. A variância populacional é 8/3, enquanto a variância amostral usual seria 8/2=4. Em 4,4,4, a média continua quatro, mas a variância é zero. Essas comparações demonstram que a média não informa por si só a dispersão. Somar os desvios sem elevá-los ao quadrado produziria zero em ambas as distribuições e não seria uma medida útil de variabilidade."
      ]
    },
    "Desvio padrão": {
      "theory": [
        "O desvio padrão é a raiz quadrada da variância correspondente e expressa dispersão na mesma unidade dos dados originais. Ele resume o tamanho dos desvios quadráticos em torno da média e não deve ser interpretado automaticamente como a distância de cada observação ao centro. Um desvio padrão zero indica ausência de variação. Adicionar uma mesma constante a todos os valores desloca a média, mas mantém a dispersão; multiplicar todos por um fator k multiplica o desvio padrão por |k|. A interpretação depende também da forma da distribuição."
      ],
      "worked": [
        "Se a variância populacional é 16, o desvio padrão é √16=4. Na população 2,4,6, a média é quatro e a variância vale 8/3, fornecendo desvio padrão √(8/3), aproximadamente 1,63. Se somarmos dez a cada valor, obtemos 12,14,16: a média passa a 14, mas os desvios continuam −2,0,2. Se duplicarmos os valores originais, a variância será quadruplicada e o desvio padrão dobrará. Em medições de massa, o desvio padrão é informado na mesma unidade da massa, ao contrário da variância. Não se deve presumir uma distribuição normal sem evidência apenas porque foi calculado um desvio padrão."
      ]
    },
    "Leitura de gráficos": {
      "theory": [
        "Um gráfico estatístico deve ser interpretado considerando título, legenda, variável, unidade, escala e período de referência. Barras comparam categorias; linhas podem destacar evoluções temporais; setores representam participações de um total. A altura visual de uma barra depende da escala do eixo, e um eixo truncado pode exagerar diferenças relativas. Para gráficos de setores, as categorias precisam representar partes compatíveis de um mesmo total. Antes de concluir sobre tendências ou diferenças, verifique se os grupos possuem bases comparáveis e se os dados são absolutos ou percentuais."
      ],
      "worked": [
        "Duas barras de valores 45 e 30 diferem em quinze unidades. A primeira é 50% maior que a segunda, pois 15/30=0,5. A segunda é aproximadamente 33,3% menor que a primeira, pois 15/45=1/3. Os percentuais são diferentes porque utilizam referências diferentes. Em um gráfico de linha com valores 100,120,110, há primeiro aumento de 20% e depois queda de aproximadamente 8,33%; o valor final ainda supera o inicial em 10%. Em um gráfico de setores, uma participação de 25% corresponde a um quarto do círculo. A interpretação exige ler os valores e as unidades, em vez de depender somente da impressão visual."
      ]
    }
  },
  "Matemática financeira": {
    "Capitalização composta em dois ou mais períodos": {
      "theory": [
        "Nos juros compostos, cada período remunera o saldo acumulado, incluindo juros anteriores. A evolução é multiplicativa e o montante é M=C(1+i)ⁿ.",
        "O fator 1+i é aplicado repetidamente. Para taxa positiva constante, os acréscimos absolutos aumentam ao longo do tempo, embora a taxa relativa permaneça igual.",
        "O capital inicial é M/(1+i)ⁿ. Para descobrir o prazo em um modelo com taxa positiva, pode-se utilizar n=log(M/C)/log(1+i).",
        "O modelo de juros compostos pressupõe que os juros sejam incorporados ao saldo na frequência de capitalização indicada. A taxa periódica deve ter a mesma unidade temporal que o expoente: meses, anos ou outro intervalo. Com taxa constante e sem novos depósitos ou retiradas, o saldo é multiplicado repetidamente pelo fator 1+i. A diferença entre montante e capital inicial corresponde ao juro acumulado. Em aplicações financeiras reais, impostos, tarifas e regras de capitalização podem alterar o resultado líquido; a fórmula escolar não inclui automaticamente essas despesas."
      ],
      "worked": [
        "R$ 100 aplicados a 10% por dois períodos tornam-se R$ 110 no primeiro e R$ 121 no segundo. O juro total é R$ 21, equivalente a 21% do valor inicial. Em juros simples, seriam R$ 20 de juros e R$ 120 de montante. Para R$ 1.000 nas mesmas condições, o montante composto é R$ 1.210. O crescimento do juro em reais decorre do aumento da base de cálculo; a taxa relativa permanece constante. Os valores são exemplos matemáticos, sem promessa de rendimento real."
      ]
    },
    "Desconto comercial e recuperação do preço original": {
      "theory": [
        "Um desconto de taxa d sobre preço P produz preço final P(1−d). O valor economizado é Pd.",
        "Descontos sucessivos incidem sobre preços já reduzidos, portanto seus fatores são multiplicados. Dois descontos de 10% produzem fator 0,9²=0,81.",
        "Para recuperar o preço original a partir do preço descontado, divida pelo fator 1−d, quando positivo. Acrescentar a mesma porcentagem não desfaz o desconto.",
        "O desconto percentual atua sobre um preço de referência. O valor do abatimento é o produto da taxa pelo preço inicial, enquanto o preço final é a parcela restante. Para recuperar o preço original, divida o preço final pelo fator que permaneceu após o desconto, desde que esse fator seja positivo. Aumentar o preço final pela mesma taxa não desfaz geralmente a redução, porque as duas porcentagens atuam sobre bases diferentes. Em promoções sucessivas, o segundo desconto é aplicado ao preço já reduzido, salvo se a regra comercial especificar outra base."
      ],
      "worked": [
        "Um produto de R$ 80 com desconto de 25% passa a custar R$ 60. O preço inicial pode ser recuperado por 60/0,75=80; acrescentar 25% aos R$ 60 resultaria em apenas R$ 75. Em descontos sucessivos de 20% e 10%, um produto de R$ 200 passa a 200·0,80·0,90=144 reais. A economia total é R$ 56, equivalente a 28%, não 30%. Antes de comparar ofertas, confirme se frete, taxas ou condições de pagamento alteram o preço final."
      ]
    },
    "Conceitos e fundamentos": {
      "theory": [
        "A matemática financeira diferencia capital inicial, juros acumulados e montante final. No regime simples, os juros de cada período são calculados sobre o mesmo capital. No composto, são calculados sobre o saldo atualizado. A taxa percentual precisa ser convertida para decimal e associada à unidade temporal correta. Comparar apenas percentuais sem conhecer a duração, a capitalização e os custos adicionais pode produzir conclusões equivocadas. As fórmulas escolares descrevem operações idealizadas, sem aportes ou retiradas intermediárias."
      ],
      "worked": [
        "Para R$ 500 a 2% ao mês durante dois meses, os juros simples são 500·0,02·2=20 reais e o montante é R$ 520. No regime composto, o primeiro mês produz R$ 10 de juros e o segundo produz R$ 10,20, totalizando R$ 520,20. A diferença ocorre porque os juros anteriores passam a integrar a base de cálculo. Para conferir, compare os fatores 1+0,02·2=1,04 e 1,02²=1,0404. Em uma contratação real, considere também taxas, impostos e o fluxo de pagamentos, que podem modificar os valores efetivos."
      ]
    },
    "Juros simples e montante": {
      "theory": [
        "O regime simples mantém constante a base de cálculo dos juros. Para capital C, taxa periódica i e quantidade de períodos t, o juro de cada período é Ci e o juro acumulado é Cit. O montante reúne o capital inicial e os juros, de modo que M=C(1+it). A representação gráfica do saldo ao longo do tempo é linear quando a taxa é constante e não existem outras movimentações. A taxa de um por cento corresponde ao decimal 0,01, e não ao número um. A distinção entre juros e montante é indispensável para interpretar corretamente a pergunta."
      ],
      "worked": [
        "R$ 1.000 a 1% ao mês durante quatro meses geram 1000·0,01·4=40 reais de juros. O saldo final é R$ 1.040. Após dois meses, o juro acumulado seria R$ 20, exatamente metade do juro de quatro meses. Se o problema informar capital de R$ 800 e juro total de R$ 48 em três meses, podemos recuperar a taxa pela expressão i=48/(800·3)=0,02, ou 2% ao mês. Não divida o montante inteiro pelo capital e pelo tempo para encontrar a taxa: primeiro determine o juro, subtraindo o capital do montante."
      ]
    },
    "Juros compostos": {
      "theory": [
        "No regime composto, cada período multiplica o saldo anterior pelo fator 1+i. A repetição desse fator produz M=C(1+i)ᵗ, quando a taxa e a frequência de capitalização permanecem constantes. O juro acumulado é a diferença entre montante e capital, e não o montante inteiro. Para uma taxa positiva, os acréscimos monetários crescem à medida que o saldo aumenta. A duração deve ser expressa na unidade correspondente à taxa. A fórmula não incorpora automaticamente aportes, amortizações ou custos de contratação."
      ],
      "worked": [
        "R$ 200 a 10% por dois períodos resultam em 200·1,1²=242 reais. No primeiro período, o saldo é R$ 220; no segundo, os juros valem R$ 22, produzindo R$ 242. O juro total é R$ 42, equivalente a 21% do capital original. Se a taxa fosse de 5%, o fator acumulado em dois períodos seria 1,05²=1,1025 e o montante seria R$ 220,50. Para determinar o capital que originou R$ 242 após dois períodos a 10%, divida 242 por 1,21 e obtenha R$ 200. Essa operação inversa preserva o fator acumulado."
      ]
    },
    "Desconto percentual": {
      "theory": [
        "Um desconto incide sobre um valor de referência. Para preço inicial P e taxa d em forma decimal, o abatimento é Pd e o preço final é P(1−d). O fator restante precisa ser identificado antes da multiplicação. Se o desconto for de 20%, permanece 80% do preço inicial. Quando conhecemos o preço final e desejamos recuperar o original, dividimos pelo fator restante, desde que seja positivo. Aumentar o preço final pela mesma porcentagem não desfaz normalmente a redução porque a base de cálculo já mudou."
      ],
      "worked": [
        "Um produto de R$ 150 com desconto de 20% recebe abatimento de R$ 30 e custa R$ 120. Para recuperar o preço original, 120/0,8=150. Aplicar um acréscimo de 20% a R$ 120 produziria R$ 144, não R$ 150. O aumento necessário para recuperar o original é 30/120=25%. Se um segundo desconto de 10% incidir sobre os R$ 120, o novo valor será R$ 108, com economia total de R$ 42 ou 28% do preço inicial. Antes de comparar promoções, verifique se frete, condições de pagamento e outras cobranças fazem parte do preço efetivo."
      ]
    },
    "Aumento percentual": {
      "theory": [
        "O aumento percentual relaciona uma variação positiva ao valor que serve de base. Se a taxa é p%, converta-a para p/100 e multiplique o valor inicial pelo fator 1+p/100. A diferença monetária obtida depende do valor de referência, mesmo quando a porcentagem é igual. Para calcular a taxa a partir de dois preços, divida a diferença pelo preço inicial. Acréscimos sucessivos são aplicados sobre valores atualizados, e uma redução posterior de mesma porcentagem não costuma recuperar o valor de partida."
      ],
      "worked": [
        "Um preço de R$ 80 com aumento de 25% passa a 80·1,25=100 reais. A diferença é R$ 20. Se outro produto de R$ 200 receber o mesmo aumento, a diferença será R$ 50 e o novo preço será R$ 250. Para descobrir a taxa de uma elevação de R$ 120 para R$ 150, calcule (150−120)/120=0,25, ou 25%. Se o primeiro produto de R$ 100 receber um desconto de 25%, passará a custar R$ 75. A sequência de aumento e desconto possui fator 1,25·0,75=0,9375. O preço final representa redução de 6,25% em relação aos R$ 80 iniciais."
      ]
    },
    "Comparação de descontos": {
      "theory": [
        "Descontos sucessivos devem ser tratados como fatores multiplicativos, pois cada redução incide sobre o preço que restou após a etapa anterior. Para taxas d₁ e d₂, o fator final é (1−d₁)(1−d₂). A taxa equivalente é um menos esse produto. Somar as taxas individuais geralmente superestima a redução efetiva. Se as condições forem idênticas e não houver arredondamentos intermediários, inverter a ordem de dois descontos percentuais mantém o resultado. Um desconto fixo em dinheiro, entretanto, pode produzir resultado diferente conforme a ordem de aplicação."
      ],
      "worked": [
        "R$ 200 com dois descontos sucessivos de 10% passam primeiro a R$ 180 e depois a R$ 162. O desconto acumulado é R$ 38, equivalente a 19%. Um desconto único de 20% levaria o preço a R$ 160, dois reais a menos. Em outro exemplo, aplicar 30% e depois 20% produz fator 0,7·0,8=0,56, equivalente a 44% de desconto. Se houver abatimento fixo de R$ 20 após desconto de 10% sobre R$ 200, o resultado será R$ 160; inverter a ordem produz R$ 162. Leia a regra comercial antes de definir a sequência matemática."
      ]
    },
    "Capital, taxa e tempo": {
      "theory": [
        "O capital é o valor financeiro utilizado como ponto inicial da operação. A taxa indica a proporção de juros associada a determinado período, enquanto o tempo indica quantas vezes esse período está contido na duração analisada. Uma taxa de 5% deve ser escrita 0,05 nas fórmulas. Uma taxa mensal não pode ser aplicada diretamente a um número de anos sem ajustar as unidades. Além disso, a conversão entre taxas anuais e mensais depende do regime de juros, especialmente quando há capitalização composta."
      ],
      "worked": [
        "Para R$ 600 a 5% ao mês durante três meses em juros simples, o juro vale 600·0,05·3=90 reais. O montante é R$ 690. Se a duração for meio ano e a taxa permanecer mensal, o número de períodos será seis. No regime simples, o juro correspondente será R$ 180. Se a taxa fosse 5% ao ano durante seis meses, o cálculo proporcional simples utilizaria meio período anual, produzindo R$ 15 de juros. Os valores ilustram por que o número 5% não informa sozinho o custo ou rendimento de uma operação. Identifique a unidade temporal indicada no contrato ou no enunciado antes do cálculo."
      ]
    },
    "Juros simples": {
      "theory": [
        "Nos juros simples, a base de incidência permanece igual ao capital inicial em todos os períodos. Dessa forma, dobrar a quantidade de períodos dobra os juros acumulados quando a taxa é constante. Dobrar o capital também dobra o juro, mantidas as outras condições. Para resolver problemas inversos, a fórmula J=Cit pode ser reorganizada para obter C, i ou t, desde que os denominadores utilizados sejam não nulos. A taxa calculada deve ser interpretada na unidade temporal empregada durante a resolução."
      ],
      "worked": [
        "Um capital de R$ 500 a 4% ao mês durante dois meses rende 500·0,04·2=40 reais de juros. O montante é R$ 540. Se o prazo passar a cinco meses, o juro será R$ 100, mantendo o acréscimo mensal de vinte reais. Para obter R$ 60 de juros simples com capital de R$ 500 e taxa mensal de 4%, resolva t=60/(500·0,04)=3 meses. Se uma questão fornecer montante de R$ 560 após três meses, determine primeiro o juro de R$ 60. A expressão não representa um contrato com parcelas de amortização, porque nesses casos a base e o fluxo financeiro podem mudar."
      ]
    },
    "Montante nos juros simples": {
      "theory": [
        "O montante representa o saldo final de uma aplicação ou obrigação idealizada, incluindo capital e juros. Em juros simples, a fórmula M=C(1+it) mostra explicitamente o fator acumulado. O termo um corresponde à devolução ou preservação do capital, enquanto it corresponde à proporção de juros sobre ele. Quando t=0, o montante coincide com o capital. Em condições de taxa positiva constante, o gráfico do montante em função do tempo é uma reta cujo intercepto é C e cuja inclinação é Ci."
      ],
      "worked": [
        "Para R$ 200 a 10% por três períodos, M=200(1+0,10·3)=200·1,3=260 reais. O juro total é R$ 60. Os saldos nos instantes zero, um, dois e três são 200,220,240 e 260 reais. Cada diferença consecutiva vale vinte reais. Para descobrir o capital que resultou em R$ 260 nessas mesmas condições, divida 260 por 1,3, encontrando R$ 200. Se o capital for conhecido e a questão pedir a taxa, use i=(M/C−1)/t. Por exemplo, (260/200−1)/3=0,10. Escrever M=Cit omitiria o capital e confundiria duas grandezas diferentes."
      ]
    },
    "Comparação entre juros simples e compostos": {
      "theory": [
        "A diferença entre os regimes está na base de incidência em cada período. Com taxa positiva constante e pelo menos dois períodos inteiros, o montante composto supera o simples, porque os juros anteriores também passam a render juros. Para um único período, ambos produzem o mesmo resultado. A comparação deve manter iguais capital inicial, taxa por período e prazo, além de assumir ausência de outras movimentações. Em situações reais, custos, amortizações e diferentes frequências de capitalização podem alterar a comparação."
      ],
      "worked": [
        "Para R$ 100 a 10% durante dois períodos, os juros simples produzem M=100(1+0,1·2)=120 reais. Os compostos produzem 100·1,1²=121 reais. O primeiro período gera dez reais de juros em ambos; no segundo, o composto gera onze reais. Após três períodos, os montantes seriam R$ 130 e R$ 133,10. A diferença não é um percentual fixo independente do prazo. Para analisar uma oferta de crédito ou investimento, compare o fluxo financeiro completo e os custos efetivos, não apenas a expressão juros simples ou compostos. As contas anteriores são exemplos didáticos sem impostos ou tarifas."
      ]
    },
    "Taxas equivalentes": {
      "theory": [
        "Duas taxas compostas são equivalentes quando produzem o mesmo fator acumulado ao longo de um intervalo comum. Para taxa mensal iₘ constante, a anual equivalente é (1+iₘ)¹²−1. A conversão inversa utiliza a raiz de índice doze do fator anual e subtrai um. Multiplicar a taxa mensal por doze fornece uma taxa proporcional, que não coincide normalmente com a taxa anual composta equivalente. Essa distinção é importante em problemas que comparam propostas anunciadas com diferentes unidades de tempo."
      ],
      "worked": [
        "Dois aumentos sucessivos de 10% equivalem ao fator 1,1²=1,21, ou aumento de 21%. Uma taxa de 1% ao mês produz em doze meses o fator 1,01¹², aproximadamente 1,126825, correspondente a 12,6825% ao ano. A taxa proporcional de 12% ao ano não geraria o mesmo montante composto. Se uma taxa anual efetiva for 21% e houver apenas dois semestres de capitalização no ano, a taxa semestral equivalente é √1,21−1=0,10, ou 10%. Sempre identifique quantos períodos menores compõem o intervalo maior e se a equivalência solicitada corresponde ao regime composto."
      ]
    },
    "Acréscimos sucessivos": {
      "theory": [
        "Aumentos percentuais consecutivos atuam de forma multiplicativa sobre a base atualizada. Para duas taxas a e b em decimal, o fator acumulado é (1+a)(1+b)=1+a+b+ab. O termo ab explica a diferença entre somar as taxas e calcular o aumento efetivo. Quando uma das taxas representa redução, seu fator deve ser menor que um. Para recuperar o valor inicial após várias alterações, divida o valor final pelo produto dos fatores, em vez de subtrair diretamente as porcentagens informadas."
      ],
      "worked": [
        "Dois aumentos de 10% sobre R$ 200 produzem R$ 220 e depois R$ 242. O acréscimo total vale R$ 42, equivalente a 21%. Um único aumento de 20% produziria R$ 240. Se o primeiro aumento fosse de 20% e o segundo de 5%, o fator final seria 1,2·1,05=1,26, com aumento acumulado de 26%. Para um valor que sofre aumento de 25% e queda de 20%, o fator é 1,25·0,8=1, de modo que o valor original é recuperado. Isso mostra que taxas inversas não precisam ter a mesma magnitude. A interpretação depende da base de cada etapa."
      ]
    },
    "Inflação e poder de compra": {
      "theory": [
        "A inflação mede a variação de um conjunto representativo de preços ao longo de determinado intervalo. A alta de um produto isolado pode ser calculada pela razão entre a diferença de preços e o preço inicial, mas não equivale necessariamente à inflação geral de uma economia. O poder de compra depende da relação entre renda nominal e nível de preços. Para calcular a variação real de uma renda quando os preços aumentam, compare os fatores de crescimento: divida o fator de renda pelo fator de preços e subtraia um."
      ],
      "worked": [
        "Um produto que passa de R$ 80 para R$ 100 registra aumento de (100−80)/80=25%. Com orçamento de R$ 400, era possível comprar cinco unidades e agora é possível comprar quatro, desconsiderando outras despesas. A quantidade adquirida diminui 20%, não 25%, porque a relação de compra é inversa ao preço. Se uma renda aumentar 10% enquanto um índice de preços sobe 8%, a variação real será 1,10/1,08−1, aproximadamente 1,85%. Esses números são exemplos hipotéticos, não índices oficiais. Para comparar diferentes períodos, use o mesmo índice e a mesma base temporal, distinguindo valores nominais e reais."
      ]
    },
    "Planejamento financeiro": {
      "theory": [
        "Um orçamento organiza entradas e saídas de recursos em um período comum. O saldo resulta da diferença entre receitas e despesas, mas a análise também precisa considerar compromissos futuros, gastos irregulares e margem para imprevistos. Separar despesas fixas e variáveis ajuda a identificar quais valores podem mudar. Uma compra parcelada deve ser comparada pelo custo total e pelas datas de pagamento, e não apenas pelo valor de cada parcela. Um saldo positivo em determinado mês não garante que o mesmo excedente estará disponível nos meses seguintes."
      ],
      "worked": [
        "Com renda mensal de R$ 2.500 e despesas de R$ 1.900, o saldo é R$ 600, correspondente a 24% da renda. Se houver uma despesa anual de R$ 1.200 que ainda não foi considerada, reservar R$ 100 por mês permite distribuir esse compromisso ao longo do ano, reduzindo o excedente planejado a R$ 500. Uma compra em seis parcelas de R$ 110 custa nominalmente R$ 660, enquanto um pagamento à vista de R$ 600 é sessenta reais menor. A decisão depende da disponibilidade de caixa, das demais obrigações e das condições contratuais. O exemplo ensina a comparar valores sem pressupor uma recomendação financeira individual."
      ]
    }
  },
  "Potenciação e radiciação": {
    "Conceitos e fundamentos": {
      "theory": [
        "Potenciação representa a multiplicação reiterada de fatores iguais. A radiciação, em contraste, recupera uma base que produz um radicando ao ser elevada a determinado índice. A inversão depende das restrições do domínio. Para índice par, duas bases reais opostas podem produzir a mesma potência; por isso a raiz principal escolhe o resultado não negativo. Para índice ímpar, a raiz real conserva o sinal do radicando. Expoentes fracionários permitem combinar raízes e potências, especialmente quando a base é positiva. A interpretação geométrica ajuda a diferenciar medidas lineares de áreas e volumes."
      ],
      "worked": [
        "Um quadrado com área 81 cm² possui lado √81=9 cm, pois um comprimento não pode ser negativo. A equação abstrata x²=81, porém, tem soluções 9 e −9. Um cubo de volume 64 cm³ possui aresta ∛64=4 cm. Para calcular 64^(2/3), obtenha a raiz cúbica 4 e depois eleve ao quadrado, resultando em 16. Já ∛(−64)=−4, resultado válido nos reais. Em √(−64), não existe resultado real. Observe que o índice, o sinal e o domínio determinam quais transformações são admissíveis, não apenas a aparência do símbolo."
      ]
    },
    "Produto de potências": {
      "theory": [
        "Ao multiplicar potências de mesma base, a propriedade de somar expoentes decorre da contagem dos fatores. Para expoentes naturais, a²·a³ possui cinco fatores iguais a a. Para expoentes inteiros negativos, a regra continua válida quando a base não é zero, pois fatores no denominador podem ser cancelados. Bases diferentes não autorizam somar expoentes diretamente. É possível reescrevê-las em uma base comum quando são potências compatíveis ou reunir o produto de duas bases quando seus expoentes são iguais. A distinção entre produto e adição é decisiva."
      ],
      "worked": [
        "Em 3²·3³, temos 9·27=243=3⁵. Em 4²·2³, substitua 4 por 2² e obtenha 2⁴·2³=2⁷=128. Já 5²·7² pode ser escrito (5·7)²=1225, porque ambos os expoentes são dois. Compare com 3²+3³=36, que não equivale a 3⁵. Em x⁴·x⁻², com x≠0, a forma reduzida é x²; a condição original deve permanecer, mesmo que x² isoladamente aceite zero. Identificar a operação e as condições de existência evita manipulações incorretas."
      ]
    },
    "Raiz e potência": {
      "theory": [
        "O quadrado de um número real não revela seu sinal, porque x²=(−x)². A raiz quadrada principal de x² é |x|, e somente coincide com x quando x é não negativo. Essa distinção é particularmente relevante em simplificações algébricas, nas quais uma variável pode assumir valores positivos ou negativos. Para índices ímpares, a função potência é estritamente crescente em todos os reais, de modo que a raiz recupera a base original. Em aplicações geométricas, a exigência de comprimentos não negativos também determina a interpretação do resultado."
      ],
      "worked": [
        "Para x=−7, temos x²=49 e √49=7=|x|. Em √(25x²), extraímos 5|x|, portanto x=−2 produz 10, não −10. Já ∛((−7)³)=−7. Em √((x−3)²), a forma correta é |x−3|, equivalente a x−3 quando x≥3 e a 3−x quando x<3. Para x=1, obtemos 2; para x=5, também 2. A expressão mede a distância entre x e 3 na reta numérica. A escolha de um único sinal sem analisar a condição pode eliminar soluções de uma equação."
      ]
    },
    "Expoente negativo": {
      "theory": [
        "O expoente negativo indica o inverso multiplicativo da potência de expoente positivo. A base precisa ser diferente de zero porque o cálculo envolve divisão por uma potência dessa base. Uma base negativa pode gerar resultado positivo ou negativo, dependendo da paridade do expoente inteiro. Em frações, inverter a base e trocar o sinal do expoente permite simplificar o cálculo. A posição dos parênteses é importante: o sinal negativo no expoente não tem a mesma função que um sinal colocado antes da base."
      ],
      "worked": [
        "Para 5⁻², obtemos 1/5²=1/25. Em (−2)⁻³, calculamos 1/(−8)=−1/8, enquanto (−2)⁻²=1/4. Para (3/4)⁻², invertemos a fração e obtemos (4/3)²=16/9. Já 0⁻² não é definido porque exigiria dividir por zero. Em uma expressão como 2³·2⁻⁵, somar os expoentes fornece 2⁻²=1/4, resultado confirmado por 8/32. Esse exemplo mostra que a propriedade continua coerente quando há expoentes de sinais diferentes. Para conferir o resultado de 5⁻², multiplique 1/25 por 25 e observe que o produto é exatamente um. O teste identifica erros de reciprocidade antes de prosseguir."
      ]
    },
    "Simplificação de radicais": {
      "theory": [
        "Simplificar um radical significa extrair fatores que sejam potências perfeitas do índice. Na raiz quadrada de um inteiro positivo, procure o maior quadrado perfeito que divide o radicando, ou utilize sua decomposição em fatores primos. Cada par de fatores iguais pode sair da raiz como um único fator. Os restantes permanecem dentro do radical. A expressão simplificada conserva o valor exato e facilita operações posteriores, ao contrário de um arredondamento decimal. Se houver uma variável elevada ao quadrado, seu módulo deve ser considerado."
      ],
      "worked": [
        "Para √50, escreva 50=25·2 e obtenha 5√2. Para √180, utilize 180=36·5 e obtenha 6√5. Começando por 180=4·45, teremos 2√45, mas ainda será possível simplificar √45=3√5, chegando ao mesmo resultado. Para √(36x²), a resposta é 6|x| quando x é real. Não escreva √(25+4) como 5+2: √29 não é igual a 7. A extração de fatores depende de uma decomposição por produto, não por soma. Para verificar 6√5, eleve ao quadrado e confirme 36·5=180."
      ]
    },
    "Potências com expoente zero": {
      "theory": [
        "A regra do expoente zero mantém a coerência das propriedades de potências para bases não nulas. Se dividirmos aᵏ por aᵏ, o resultado será um, pois numerador e denominador são iguais e diferentes de zero. Pela regra do quociente, a mesma expressão é a⁰. Assim o valor de a⁰ precisa ser um. O expoente zero não significa multiplicar a base por zero; representa a extensão consistente da operação de potência. O caso de base zero exige atenção separada."
      ],
      "worked": [
        "Calculamos 12⁰=1, (−8)⁰=1 e (3/7)⁰=1. Na expressão 4³/4³, obtemos 64/64=1 e também 4⁰=1. Se a expressão for (x−2)⁰, a regra fornece um para x diferente de 2; em x=2 surge 0⁰, que não é tratado como valor universal neste material. Em −3⁰, a potência é aplicada a 3 antes do sinal externo, produzindo −1; já (−3)⁰=1. Os parênteses alteram qual expressão constitui a base. A justificativa pelo quociente não se aplica quando o denominador vale zero."
      ]
    },
    "Produto de potências da mesma base": {
      "theory": [
        "Para utilizar o produto de potências, verifique primeiro se as bases são realmente idênticas. Bases escritas de maneiras diferentes podem ser convertidas para uma base comum quando possuem estrutura compatível. Por exemplo, quatro e oito podem ser escritos como potências de dois. Depois dessa conversão, reúna os fatores somando os expoentes. A operação é particularmente útil para simplificar expressões algébricas com uma mesma variável, mas bases não nulas são necessárias quando aparecem expoentes negativos. Não aplique a regra diretamente a potências que estão sendo somadas."
      ],
      "worked": [
        "Em 3²·3³, conservamos a base 3 e obtemos 3⁵=243. Em 8²·4³, escrevemos (2³)²·(2²)³=2⁶·2⁶=2¹²=4096. Para x²·x⁵, a forma reduzida é x⁷. Em x⁴·x⁻², com x diferente de zero, a forma reduzida é x², mas a restrição x≠0 permanece na expressão original. Para 2³·5², não há uma transformação imediata por soma de expoentes: o produto vale 200. O reconhecimento da base comum é uma condição da propriedade. Verifique a equivalência por substituição numérica quando a expressão contiver variáveis."
      ]
    },
    "Quociente de potências": {
      "theory": [
        "A divisão de potências de mesma base não nula é uma forma abreviada de cancelar fatores comuns. Se o numerador possui mais fatores do que o denominador, resta uma potência com expoente positivo; se possui menos, resta uma potência no denominador, equivalente a expoente negativo. Se as quantidades são iguais, o resultado é um. A regra não pode ser usada com denominador igual a zero. Ao simplificar uma expressão algébrica, preserve as restrições de existência da expressão original. A simplificação não deve ampliar indevidamente seu domínio."
      ],
      "worked": [
        "Para 2⁷/2³, cancele três dos sete fatores, restando 2⁴=16. Em 3²/3⁵, o resultado é 3⁻³=1/27. Para x⁶/x², com x diferente de zero, a forma reduzida é x⁴. Mesmo que x⁴ esteja definido em x=0, a fração original não está. Em 4³/2², primeiro reescreva 4³ como 2⁶; depois calcule 2⁶/2²=2⁴=16. Dividir os expoentes não descreve a quantidade de fatores cancelados. Para conferir, multiplique o resultado pelo denominador original e recupere o numerador."
      ]
    },
    "Potência de potência": {
      "theory": [
        "Elevar uma potência a outra potência significa repetir o produto inteiro representado pela potência interna. Para expoentes naturais m e n, cada um dos n grupos possui m fatores iguais, produzindo m·n fatores ao todo. A propriedade se estende aos expoentes inteiros nas condições apropriadas de existência. É diferente do produto de duas potências, em que os expoentes são somados. Parênteses identificam o alcance de cada expoente, especialmente quando a base é negativa ou contém uma operação entre termos."
      ],
      "worked": [
        "Em (2³)², há dois grupos de três fatores dois, totalizando seis fatores. Portanto o valor é 2⁶=64. Compare 2³·2²=2⁵=32: nessa expressão há um grupo de três e outro de dois fatores. Para (x⁴)³, obtemos x¹². Já (x²+1)³ não pode ser reduzido para x⁶+1, pois a base é uma soma. Em ((−2)²)³, a potência interna é 4 e a externa produz 64, igual a (−2)⁶. Identificar a estrutura evita confundir as propriedades. Quando os expoentes são negativos, confira se a base original permite todas as divisões envolvidas."
      ]
    },
    "Expoentes negativos": {
      "theory": [
        "Uma aplicação importante dos expoentes negativos é representar grandezas que se tornam menores por fatores sucessivos, como escalas decimais. A potência 10⁻ⁿ representa uma unidade dividida por 10ⁿ e facilita escrever números pequenos em notação científica. Para uma base fracionária diferente de zero, o expoente negativo inverte numerador e denominador. A negatividade do expoente indica reciprocidade, não necessariamente uma saída negativa. Quando há operações combinadas, simplifique potências de mesma base antes de converter todos os termos para frações, se isso facilitar o cálculo."
      ],
      "worked": [
        "A potência 5⁻² vale 1/25=0,04. O número 0,0003 pode ser escrito 3·10⁻⁴, porque 10⁻⁴=1/10000. Em (1/2)⁻³, o resultado é 2³=8. Para 10⁻²·10⁵, somamos os expoentes e obtemos 10³=1000; calcular 0,01·100000 confirma o valor. A expressão 10⁰=1 marca a transição entre potências positivas e negativas. No caso de uma base zero, a conversão para recíproco é impossível, pois o denominador seria zero. Uma distância de 0,000002 metro equivale a 2·10⁻⁶ metro, representação útil para conservar a escala sem escrever vários zeros."
      ]
    },
    "Raiz cúbica e índices": {
      "theory": [
        "O índice da raiz identifica a potência cuja inversão está sendo procurada. Para índice ímpar, a potência é estritamente crescente em todos os reais e admite uma única raiz real para qualquer radicando. Para índice par, a raiz real principal exige radicando não negativo e fornece um valor não negativo. Essa diferença decorre do comportamento das potências de bases negativas. A raiz cúbica é particularmente útil em problemas de volume, pois recupera uma dimensão linear a partir do volume de um cubo."
      ],
      "worked": [
        "Um cubo com volume 125 cm³ possui aresta ∛125=5 cm, porque 5³=125. A raiz cúbica de −125 é −5, embora esse valor não represente uma aresta física. Para a raiz quarta de 81, encontramos 3, pois 3⁴=81; a raiz quarta principal não é −3. A equação x⁴=81 admite duas soluções reais, mas a operação de raiz principal retorna somente uma. Para ∛(64x³), a forma simplificada é 4x, inclusive quando x é negativo. A presença ou ausência do módulo depende do índice da raiz e do sinal possível da variável."
      ]
    },
    "Operações com radicais semelhantes": {
      "theory": [
        "Dois radicais são semelhantes quando apresentam o mesmo índice e radicando após a simplificação. Nesse caso, a distributividade permite reunir seus coeficientes, assim como fazemos com termos algébricos semelhantes. Antes de decidir que dois radicais não podem ser combinados, extraia fatores perfeitos de cada radicando. Radicais com índices diferentes não são automaticamente semelhantes, mesmo quando apresentam o mesmo número dentro do símbolo. A soma de raízes não é, em geral, a raiz da soma, porque a radiciação não é uma operação linear."
      ],
      "worked": [
        "Em 4√2−√2, o segundo termo possui coeficiente implícito um, portanto o resultado é 3√2. Para √32+√8, simplifique para 4√2+2√2=6√2. Em 2√12−√27, obtemos 4√3−3√3=√3. Já √2+√3 não pode ser convertido em √5: aproximadamente 1,414+1,732=3,146, enquanto √5≈2,236. Para raízes cúbicas semelhantes, o raciocínio é análogo: 2∛5+3∛5=5∛5. A parte radical permanece intacta quando reunimos os coeficientes. Se a expressão contém √18−3√2, a simplificação produz zero, pois os termos são exatamente opostos. A verificação conserva os valores exatos dos radicais."
      ]
    },
    "Racionalização simples": {
      "theory": [
        "Racionalizar um denominador consiste em transformar a fração em outra equivalente cujo denominador não contém radical. Para uma raiz quadrada isolada de radicando positivo, multiplicar numerador e denominador pela mesma raiz produz um quadrado no denominador. Essa transformação multiplica a fração por um, preservando seu valor. Para denominadores que são somas ou diferenças envolvendo radicais, pode ser útil multiplicar pelo conjugado, aproveitando a diferença de quadrados. O fator utilizado não pode ser zero, e as restrições da expressão original devem permanecer válidas."
      ],
      "worked": [
        "Para 1/√3, multiplique ambos os termos por √3 e obtenha √3/3. Em 2/√5, o resultado é 2√5/5. Para 1/(√5+2), utilize o conjugado √5−2: o denominador torna-se 5−4=1 e a fração equivale a √5−2. Uma verificação consiste em multiplicar (√5+2)(√5−2), que resulta em um. Se o denominador original contém uma variável, não esqueça as condições de existência. Racionalizar altera a forma de escrita, não o valor da expressão. Essa técnica não obriga a converter o resultado exato em aproximação decimal."
      ]
    }
  },
  "Equações e inequações": {
    "Conceitos e fundamentos": {
      "theory": [
        "Resolver uma equação significa determinar os valores que tornam verdadeira uma igualdade entre duas expressões. Uma inequação, por sua vez, procura valores que satisfazem uma relação de ordem e geralmente possui um conjunto de soluções. Transformações equivalentes preservam todas as soluções da relação original. Somar ou subtrair o mesmo valor dos dois membros é uma operação válida tanto para igualdades quanto para desigualdades. Na multiplicação por uma constante negativa, a desigualdade muda de sentido, embora a igualdade permaneça válida. Restrições de domínio devem ser registradas desde o início."
      ],
      "worked": [
        "Resolva 3x−6=9 somando 6 aos dois lados: 3x=15. Dividindo por 3, encontramos x=5 e verificamos 15−6=9. Se a relação fosse 3x−6≥9, o conjunto solução seria x≥5. A diferença está na pergunta: a igualdade exige exatamente nove, enquanto a desigualdade permite nove ou qualquer valor superior. Um problema de orçamento pode gerar uma inequação, pois gastar menos que o limite também é permitido. A substituição de x=6 confirma a inequação, mas não a equação original."
      ]
    },
    "Equação do primeiro grau": {
      "theory": [
        "Uma equação linear em uma variável pode ser resolvida isolando a incógnita por meio de operações inversas. Em ax+b=c, o termo constante é removido pela subtração de b em ambos os membros. Depois divide-se pelo coeficiente a, desde que ele seja não nulo. A expressão obtida é uma solução única nos reais. Se o coeficiente for zero, o problema deixa de ser uma equação linear propriamente dita e pode apresentar uma identidade ou contradição. A interpretação do valor encontrado precisa respeitar a unidade e as restrições do enunciado."
      ],
      "worked": [
        "Em 5x−7=18, some 7 aos dois membros, obtendo 5x=25. Divida por 5 e encontre x=5. A conferência produz 5·5−7=18. Uma aplicação é uma compra de cinco produtos iguais com desconto total de R$ 7 e pagamento de R$ 18: o preço unitário original é R$ 5. Já em −2x+4=10, subtraia 4 e divida por −2 para obter x=−3. Não existe inversão de sinal de igualdade ao dividir por negativo; essa regra pertence às desigualdades."
      ]
    },
    "Inequação e sinal": {
      "theory": [
        "A ordem dos números reais é preservada ao adicionar a mesma quantidade a ambos os membros de uma desigualdade ou multiplicá-los por um número positivo. Multiplicar por um número negativo inverte a posição relativa na reta numérica, motivo pelo qual o símbolo de comparação precisa ser invertido. Essa propriedade vale também para a divisão por um número negativo. O conjunto solução deve indicar se o extremo pertence à resposta, de acordo com o símbolo original e as transformações realizadas. Não se deve multiplicar uma inequação por uma expressão de sinal desconhecido sem analisar os possíveis casos."
      ],
      "worked": [
        "Para −2x≥8, divida os dois membros por −2 e inverta a comparação: x≤−4. Teste x=−5, obtendo 10≥8; o valor é admissível. Teste x=0: 0≥8 é falso. O extremo −4 pertence ao conjunto, pois produz igualdade. Em −3x<9, a divisão por −3 fornece x>−3, com extremo excluído. Na reta numérica, o primeiro resultado é representado por (−∞,−4], enquanto o segundo é (−3,+∞). A substituição de um valor interior e de um valor exterior ajuda a detectar a inversão esquecida."
      ]
    },
    "Equação com parênteses": {
      "theory": [
        "Parênteses delimitam uma expressão que deve ser tratada como um único grupo. Em equações com um fator multiplicando um parêntese, existem duas estratégias: desenvolver por distributividade ou dividir os dois membros pelo fator, quando isso for possível e simplificar a resolução. A distributividade exige multiplicar todas as parcelas internas, inclusive as constantes negativas. Se houver incógnitas em ambos os membros, depois de eliminar os parênteses podemos reuni-las em um lado e as constantes no outro. Cada operação precisa ser aplicada à igualdade inteira. A substituição da solução na expressão original é especialmente útil para verificar sinais que podem ter sido alterados incorretamente."
      ],
      "worked": [
        "Em 3(x−2)=15, podemos dividir por 3 e obter x−2=5; somando 2, encontramos x=7. Desenvolvendo primeiro, temos 3x−6=15, logo 3x=21 e x=7. Ambas as estratégias preservam a igualdade. Em −2(x+4)=6, dividir por −2 produz x+4=−3, então x=−7. Pela distributividade, −2x−8=6 e −2x=14. A conferência original é −2(−7+4)=−2·(−3)=6. Um erro comum seria expandir −2(x+4) como −2x+8; o produto do fator negativo pela constante positiva precisa ser negativo. Escolher o caminho mais curto não dispensa a verificação."
      ]
    },
    "Inequação com número negativo": {
      "theory": [
        "Uma inequação pode exigir a divisão por um coeficiente negativo para isolar a variável. Essa operação inverte o sentido da comparação porque a função que multiplica um número por uma constante negativa é decrescente. Por exemplo, 2<5, mas −2>−5. A inversão do símbolo não altera se a desigualdade é estrita ou inclui igualdade. Um resultado com ≤ ou ≥ continua incluindo o extremo, enquanto < ou > continua excluindo. Quando o coeficiente é uma variável de sinal desconhecido, não podemos aplicar uma única regra de divisão sem separar casos positivos, negativos e eventualmente nulos."
      ],
      "worked": [
        "Resolva −3x≥12 dividindo por −3: x≤−4. Para x=−6, a expressão original vale 18, que é maior que 12. O valor −4 também satisfaz porque produz igualdade. Para x=−3, o produto é 9 e a condição não vale. Em 7−2x<15, subtraia 7 para obter −2x<8. Ao dividir por −2, chegamos a x>−4. Observe que o extremo agora está excluído. Desenhe o resultado na reta e escolha um ponto de cada lado para testar a condição; isso permite conferir tanto a orientação quanto a inclusão do limite."
      ]
    },
    "Equações de primeiro grau": {
      "theory": [
        "A forma ax+b=0 é uma maneira padronizada de escrever uma equação de primeiro grau, com a não nulo. Para obter essa forma, podemos transferir todas as parcelas para o mesmo membro mediante operações equivalentes. O coeficiente da incógnita pode ser positivo, negativo ou fracionário. A solução é o valor que cancela exatamente a expressão linear. Quando uma equação modela uma situação prática, a solução algébrica pode precisar ser descartada se não estiver no domínio admissível, como uma quantidade negativa de objetos. É importante separar a resolução matemática da interpretação contextual."
      ],
      "worked": [
        "Para 4x+8=0, subtraia 8 dos dois membros: 4x=−8. Dividindo por 4, obtemos x=−2. Substitua: 4(−2)+8=0. Em 3x+5=2x+9, subtraia 2x e depois 5, obtendo x=4. A conferência fornece 17 nos dois lados. Uma equação como 2x+3=2x+3 é uma identidade, verdadeira para qualquer real, enquanto 2x+3=2x+4 é impossível. Embora as duas contenham termos de primeiro grau, o coeficiente líquido se anula ao reunir as parcelas."
      ]
    },
    "Equações com parênteses": {
      "theory": [
        "O desenvolvimento de parênteses é útil quando uma equação apresenta vários grupos ou incógnitas dos dois lados. A distributividade permite substituir cada produto por uma soma de termos equivalentes. Depois, reunimos parcelas semelhantes dentro de cada membro e aplicamos operações inversas para isolar a incógnita. Se o grupo estiver precedido de um sinal de subtração, esse sinal funciona como multiplicação por −1 e deve ser distribuído a todos os termos. Quando uma mesma incógnita aparece várias vezes, cada ocorrência deve ser mantida até a redução correta dos coeficientes. O objetivo não é simplesmente eliminar símbolos, mas conservar uma igualdade equivalente."
      ],
      "worked": [
        "Em 3(x−2)=9, divida por três e obtenha x−2=3; logo x=5. Se desenvolver, 3x−6=9 e 3x=15. Em 2(x+3)−(x−4)=15, distribua os fatores: 2x+6−x+4=15. Reunindo termos, x+10=15 e x=5. Verifique na expressão original: 2(5+3)−(5−4)=16−1=15. Já em 4(x−1)=2(x+5), temos 4x−4=2x+10, portanto 2x=14 e x=7. A substituição na igualdade original fornece 24 dos dois lados. Esses exemplos mostram como a organização das parcelas ajuda a controlar sinais."
      ]
    },
    "Equações com frações": {
      "theory": [
        "Para resolver uma equação com denominadores numéricos, podemos multiplicar os dois membros por um múltiplo comum não nulo desses denominadores. O mínimo múltiplo comum costuma reduzir o tamanho dos coeficientes. A multiplicação precisa atingir todas as parcelas, inclusive termos que já são inteiros. Quando uma incógnita está no denominador, devemos registrar os valores proibidos antes de eliminar frações. Multiplicar por uma expressão que pode valer zero exige cuidado, pois a equação transformada pode admitir valores que não pertenciam ao domínio original. A conferência final deve sempre utilizar a relação inicial, não apenas a forma sem frações."
      ],
      "worked": [
        "Para x/4=3, multiplique os dois membros por quatro e obtenha x=12. Em x/3+x/4=7, o mínimo múltiplo comum é 12. Assim 4x+3x=84, logo x=12; verifique 4+3=7. Para (x−1)/5=3/2, multiplique por dez: 2(x−1)=15, de onde x=17/2. Em 6/(x−2)=3, registre x diferente de 2. Multiplicando por x−2, obtemos 6=3(x−2) e x=4, valor permitido. Se algum cálculo produzisse x=2, seria necessário rejeitá-lo porque o denominador original não pode ser zero."
      ]
    },
    "Equações do segundo grau": {
      "theory": [
        "Uma equação quadrática contém um termo de segundo grau com coeficiente não nulo. Dependendo da estrutura, podemos resolvê-la por fatoração, extração de raiz, completamento de quadrados ou fórmula quadrática. Quando não há termo linear, isolar x² costuma ser eficiente. Se o resultado for positivo, existem duas soluções reais opostas; se for zero, há uma única solução distinta; se for negativo, não há solução real. Para equações com termo linear, a escolha de um método depende dos coeficientes e da possibilidade de reconhecer fatores. Em problemas físicos ou geométricos, as raízes também devem ser avaliadas segundo as restrições do contexto."
      ],
      "worked": [
        "Em x²−9=0, isolamos x²=9 e encontramos x=3 ou x=−3. A fatoração (x−3)(x+3)=0 fornece as mesmas soluções. Para x²−5x+6=0, escreva (x−2)(x−3)=0, logo as raízes são 2 e 3. Um retângulo com largura x, comprimento x+3 e área 40 satisfaz x²+3x−40=0. A fatoração (x+8)(x−5) fornece −8 e 5; como uma largura deve ser positiva, a resposta geométrica é 5 m se as dimensões estiverem em metros. Verifique 5·8=40 m². Não descarte uma raiz negativa sem uma restrição que justifique essa escolha."
      ]
    },
    "Discriminante e número de raízes": {
      "theory": [
        "O discriminante de ax²+bx+c=0 é Δ=b²−4ac e determina a quantidade de raízes reais distintas. A fórmula quadrática contém a raiz quadrada desse valor; por isso seu sinal é decisivo para a existência de soluções reais. O coeficiente b deve ser elevado ao quadrado com seu sinal dentro dos parênteses. Um discriminante nulo produz duas expressões coincidentes na fórmula, correspondendo a uma raiz dupla. A interpretação gráfica associa os zeros aos pontos onde a parábola encontra o eixo horizontal. Mesmo que não existam zeros reais, a função quadrática ainda possui valores reais para entradas reais."
      ],
      "worked": [
        "Para x²−5x+6=0, Δ=25−24=1 e existem duas raízes distintas, 2 e 3. Para x²−4x+4=0, Δ=16−16=0; a raiz dupla é 2. Para x²+2x+5=0, Δ=4−20=−16, então não existem raízes reais. Graficamente, a primeira parábola cruza o eixo x duas vezes, a segunda apenas toca o eixo no vértice e a terceira permanece acima dele. Em 2x²−3x−2=0, Δ=9+16=25, mostrando que o sinal de c modifica o cálculo. As raízes são (3±5)/4, isto é, 2 e −1/2."
      ]
    },
    "Inequações de primeiro grau": {
      "theory": [
        "Resolver uma inequação linear consiste em isolar a variável preservando a relação de ordem. A solução geralmente corresponde a uma semirreta, cuja extremidade é determinada pela igualdade associada. O símbolo de comparação indica se a extremidade está incluída. Se o coeficiente líquido da variável for positivo, a divisão mantém a orientação; se negativo, inverte. Quando os coeficientes se anulam, a comparação restante pode ser verdadeira para todos os reais ou falsa para todos. É importante considerar também o domínio contextual: se a variável representa contagem, apenas os inteiros não negativos podem ser aceitos."
      ],
      "worked": [
        "Em x+5≥9, subtraia cinco e obtenha x≥4. O intervalo é [4,+∞). Para 2x+3<11, obtenha 2x<8 e x<4. Uma loja oferece ingresso por R$ 12 e cobra R$ 8 de taxa fixa. Com orçamento de R$ 80, a condição é 12n+8≤80, de onde n≤6. Como n é inteiro não negativo, as possibilidades são de zero a seis ingressos. Em 5−3x≥−1, subtraia cinco e divida por −3, obtendo x≤2. Testar o limite confirma a igualdade e um ponto interior confirma a orientação."
      ]
    },
    "Sistemas de inequações": {
      "theory": [
        "Um sistema de inequações representa várias restrições que devem ser satisfeitas simultaneamente. Cada inequação é resolvida separadamente, produzindo um conjunto de soluções. A resposta do sistema é a interseção desses conjuntos, pois o valor precisa obedecer a todas as condições. Para combinar limites inferiores, escolha o mais restritivo; para limites superiores, escolha o menor. Se os limites coincidem, o único ponto possível precisa estar incluído em todas as restrições. Caso as exigências sejam incompatíveis, a interseção é vazia. O conectivo e indica simultaneidade, enquanto uma condição alternativa com ou geralmente exige união."
      ],
      "worked": [
        "Considere x>2 e x<5. A interseção é (2,5), que inclui 3 e 4, mas não os extremos. Para x≥−1 e x≤3, a resposta é [−1,3]. Se o sistema for 2x+1≥7 e x−2<4, a primeira condição fornece x≥3 e a segunda x<6, logo [3,6). Um sistema com x≥5 e x<5 não admite solução. Já x≥5 e x≤5 possui somente o valor 5. Uma aplicação é selecionar uma temperatura que satisfaça simultaneamente as exigências de duas etapas de um processo. Desenhar cada solução na reta antes de intersectar ajuda a visualizar os limites."
      ]
    },
    "Inequação produto": {
      "theory": [
        "Uma inequação produto envolve fatores cujo sinal depende da variável. Para resolvê-la, determine os zeros de cada fator e divida a reta em intervalos delimitados por esses pontos. Dentro de cada intervalo, fatores lineares não nulos mantêm seu sinal. O produto é positivo quando os sinais são iguais e negativo quando são opostos. Os zeros pertencem ao conjunto solução apenas quando a comparação permite igualdade. Se um fator aparece elevado a potência par, seu sinal não muda ao atravessar a raiz; por isso é necessário analisar a multiplicidade em expressões mais complexas, em vez de aplicar mecanicamente a alternância de sinais."
      ],
      "worked": [
        "Para (x−2)(x−5)>0, os zeros são 2 e 5. Quando x<2, ambos os fatores são negativos e o produto é positivo. Entre 2 e 5, os sinais são opostos e o produto é negativo. Acima de 5, ambos são positivos. Portanto a resposta é (−∞,2)∪(5,+∞). Testando x=0, obtemos 10; testando x=3, obtemos −2; e testando x=6, obtemos 4. Se a comparação fosse ≤0, a solução seria [2,5], incluindo os zeros. Em (x−2)²>0, todos os reais exceto 2 satisfazem a condição, pois a raiz de multiplicidade par não provoca mudança de sinal."
      ]
    }
  },
  "Trigonometria": {
    "Conceitos e fundamentos": {
      "theory": [
        "A trigonometria relaciona ângulos a razões entre comprimentos. Em triângulos retângulos semelhantes, os lados correspondentes são proporcionais, de modo que as razões trigonométricas de um mesmo ângulo agudo permanecem constantes mesmo quando as dimensões mudam. A hipotenusa é sempre o lado oposto ao ângulo reto. Já os catetos oposto e adjacente dependem do ângulo agudo escolhido. Para selecionar uma razão adequada, identifique primeiro as medidas fornecidas e a medida que precisa encontrar. A razão trigonométrica não possui unidade, pois corresponde ao quociente de dois comprimentos expressos na mesma unidade."
      ],
      "worked": [
        "Em um triângulo retângulo com catetos três e quatro e hipotenusa cinco, escolha o ângulo cujo cateto adjacente mede quatro. Seu cosseno é 4/5, o seno é 3/5 e a tangente é 3/4. Ao dobrar todas as medidas, obtemos lados seis, oito e dez; as três razões permanecem iguais. Se escolhermos o outro ângulo agudo, os papéis dos catetos se invertem, mas a hipotenusa continua sendo cinco no triângulo original. O seno desse outro ângulo é 4/5. Esse exemplo mostra por que a identificação correta do ângulo de referência precede a substituição dos valores."
      ]
    },
    "Teorema de Pitágoras": {
      "theory": [
        "O teorema de Pitágoras estabelece uma relação exclusiva para triângulos retângulos: a soma dos quadrados dos catetos coincide com o quadrado da hipotenusa. Geometricamente, as áreas dos quadrados construídos sobre os catetos somam a área do quadrado construído sobre a hipotenusa. Para encontrar um cateto desconhecido, subtraia o quadrado do outro cateto do quadrado da hipotenusa antes de extrair a raiz positiva. A recíproca também permite verificar se três comprimentos que formam um triângulo correspondem a um ângulo reto. As medidas devem estar na mesma unidade."
      ],
      "worked": [
        "Se os catetos medem cinco e doze centímetros, a hipotenusa satisfaz h²=25+144=169, portanto h=13 cm. Com hipotenusa 10 m e cateto 6 m, o cateto restante vale √(100−36)=8 m. Em uma planta retangular de lados 9 m e 12 m, a diagonal mede √(81+144)=15 m. Para conferir se lados 7, 24 e 25 formam um triângulo retângulo, compare 7²+24²=625 com 25²=625. Não some diretamente os comprimentos dos catetos para obter a hipotenusa: a relação envolve seus quadrados, não a soma linear."
      ]
    },
    "Razões seno, cosseno e tangente": {
      "theory": [
        "As três razões fundamentais de um ângulo agudo de um triângulo retângulo descrevem relações distintas entre seus lados. O seno utiliza o cateto oposto e a hipotenusa; o cosseno utiliza o cateto adjacente e a hipotenusa; a tangente utiliza os dois catetos. Dividindo seno por cosseno, a hipotenusa se cancela e obtemos a tangente. Seno e cosseno de ângulos agudos são positivos e menores que um, enquanto a tangente pode exceder um. Uma razão inadequada pode introduzir uma medida desconhecida desnecessariamente, tornando o problema mais difícil."
      ],
      "worked": [
        "Se o cateto oposto mede seis e o adjacente oito, a tangente é 6/8=3/4. Pitágoras fornece hipotenusa dez, de modo que o seno vale 3/5 e o cosseno 4/5. A divisão (3/5)/(4/5)=3/4 confirma a identidade. Em um problema de medição indireta, se uma árvore projeta uma sombra horizontal de oito metros e o ângulo de elevação do Sol tem tangente 3/4, a altura calculada é seis metros, supondo terreno plano e árvore vertical. O seno seria menos conveniente nesse problema porque o comprimento do raio inclinado não foi fornecido."
      ]
    },
    "Ângulos notáveis": {
      "theory": [
        "Os valores exatos de 30°, 45° e 60° podem ser deduzidos de triângulos especiais. Dividindo um triângulo equilátero de lado dois ao meio, obtemos um triângulo retângulo com hipotenusa dois e catetos um e √3. Essa construção fornece as razões de 30° e 60°. Em um triângulo retângulo isósceles com catetos unitários, a hipotenusa mede √2, fornecendo as razões de 45°. Memorizar uma tabela é útil, mas conhecer sua origem permite reconstruir os valores e distinguir razões complementares quando necessário."
      ],
      "worked": [
        "No triângulo derivado do equilátero, o ângulo de 30° tem cateto oposto um e hipotenusa dois, portanto seu seno é 1/2. Seu cosseno é √3/2 e sua tangente é 1/√3=√3/3. Para o ângulo de 60°, seno e cosseno trocam de valor e a tangente vale √3. No triângulo isósceles, sen45°=cos45°=√2/2 e tg45°=1. Uma rampa retilínea de comprimento oito metros inclinada a 30° em relação à horizontal possui elevação de quatro metros. A distância horizontal é 4√3 metros. Essas medidas podem ser conferidas por Pitágoras."
      ]
    },
    "Cosseno de 60 graus": {
      "theory": [
        "O cosseno relaciona a projeção de um segmento na direção adjacente ao ângulo com o comprimento total desse segmento. Para 60°, seu valor exato é um meio. Esse resultado pode ser obtido dividindo um triângulo equilátero em dois triângulos retângulos: a metade de um lado corresponde ao cateto adjacente ao ângulo de 60°, enquanto o lado inteiro é a hipotenusa. A razão permanece igual independentemente do tamanho do triângulo. Em um círculo unitário, o mesmo valor representa a coordenada horizontal do ponto associado ao ângulo de 60°. A definição no círculo estende a razão a outros quadrantes."
      ],
      "worked": [
        "Considere uma barra retilínea de 12 cm inclinada 60° em relação à horizontal. A projeção horizontal mede 12·cos60°=6 cm. A projeção vertical vale 12·sen60°=6√3 cm. Verifique a igualdade 6²+(6√3)²=144, que corresponde ao quadrado do comprimento total. Se uma questão fornecer apenas o comprimento horizontal de seis centímetros e o ângulo de 60°, a hipotenusa pode ser recuperada dividindo seis por 1/2, obtendo 12. Não confunda cos60° com sen60°, que é √3/2. Para ângulos complementares, cos60°=sen30°, mas as duas razões do mesmo ângulo de 60° possuem valores diferentes."
      ]
    },
    "Seno de 45 graus": {
      "theory": [
        "Em um triângulo retângulo isósceles, os dois catetos apresentam comprimentos iguais e os ângulos agudos medem 45°. Se cada cateto mede k, o teorema de Pitágoras fornece hipotenusa k√2. Assim a razão entre um cateto e a hipotenusa é 1/√2, independentemente de k positivo. Racionalizando o denominador, obtemos √2/2. Nesse ângulo, seno e cosseno coincidem porque os catetos têm o mesmo comprimento. A tangente vale um. A representação exata com radical deve ser preferida quando o exercício não pede aproximação decimal, pois evita perda de precisão em cálculos posteriores."
      ],
      "worked": [
        "Uma escada de comprimento 10 m forma um ângulo de 45° com o chão horizontal. A altura atingida é 10·√2/2=5√2 m, aproximadamente 7,07 m. A distância horizontal entre a base e a parede também é 5√2 m, desde que parede e chão formem ângulo reto. Para um triângulo de catetos iguais a oito centímetros, a hipotenusa é 8√2 cm e o seno de qualquer ângulo agudo é 8/(8√2)=√2/2. Se alguém utilizar seno de 45° igual a 1/2, a altura calculada será incorreta. Essa confusão costuma ocorrer pela troca dos valores de 30° e 45°."
      ]
    },
    "Identificação dos catetos": {
      "theory": [
        "A hipotenusa é identificada pelo ângulo reto, não pela orientação visual do desenho. Em um triângulo retângulo, ela é o maior lado e não participa da formação do ângulo de 90°. Para um ângulo agudo escolhido, o cateto adjacente compartilha um vértice com esse ângulo e o cateto oposto está do outro lado do triângulo. Girar ou refletir a figura não muda essas relações. Se o ângulo de referência for trocado pelo outro agudo, os dois catetos trocam de papel. Antes de aplicar uma fórmula, marque o ângulo reto e o ângulo analisado."
      ],
      "worked": [
        "Em um triângulo com catetos seis e oito, a hipotenusa vale √(36+64)=10. Se θ está entre o cateto de oito e a hipotenusa, o adjacente mede oito e o oposto mede seis. Assim senθ=6/10 e cosθ=8/10. Para o outro ângulo agudo, o seno passa a 8/10 e o cosseno a 6/10. Em um desenho de escada apoiada em parede vertical, a escada representa a hipotenusa, a parede representa a altura e o chão representa a distância horizontal. Se o ângulo fornecido estiver na parte superior junto à parede, não use automaticamente a altura como cateto oposto: ela será adjacente nesse caso."
      ]
    },
    "Seno no triângulo retângulo": {
      "theory": [
        "O seno de um ângulo agudo é definido pela razão entre seu cateto oposto e a hipotenusa. A semelhança de triângulos mostra que essa razão não depende da escala. Quando a hipotenusa e o ângulo são conhecidos, multiplique a hipotenusa pelo seno para obter a medida oposta. Quando o cateto oposto e o seno são conhecidos, divida o cateto pelo seno para recuperar a hipotenusa. A função inversa arco seno pode determinar o ângulo agudo a partir da razão, desde que ela esteja entre zero e um. Em cálculos com calculadora, verifique se a unidade angular corresponde ao enunciado."
      ],
      "worked": [
        "Se o cateto oposto mede três e a hipotenusa cinco, o seno é 3/5=0,6. Em uma rampa de comprimento inclinado 12 m que forma 30° com a horizontal, a elevação é 12·1/2=6 m. Se a elevação precisa ser cinco metros e o ângulo é 30°, a hipotenusa deve medir 5/(1/2)=10 m. Para conferir, calcule a projeção horizontal com o cosseno e utilize Pitágoras. Uma razão de seno igual a 1,2 não pode corresponder a um ângulo real, porque o cateto nunca é maior que a hipotenusa. Essa verificação simples detecta erros de identificação ou inversão de numerador e denominador."
      ]
    },
    "Cosseno no triângulo retângulo": {
      "theory": [
        "O cosseno de um ângulo agudo mede a razão entre o cateto adjacente e a hipotenusa. Em aplicações de projeção, ele determina quanto de um segmento inclinado se encontra na direção de referência. Se h representa a hipotenusa e θ o ângulo formado com a horizontal, a projeção horizontal é h·cosθ. Se o ângulo for medido a partir da vertical, essa interpretação precisa ser adaptada. A razão é positiva e inferior a um para ângulos agudos. Em um triângulo retângulo, o cosseno também corresponde ao seno do ângulo complementar. Essas relações oferecem verificações independentes do resultado."
      ],
      "worked": [
        "Com cateto adjacente quatro e hipotenusa cinco, cosθ=4/5=0,8. Pitágoras fornece cateto oposto três e, portanto, senθ=3/5. A identidade (4/5)²+(3/5)²=1 confirma os valores. Uma barra de comprimento 14 cm inclinada 60° em relação à horizontal possui projeção horizontal 14·1/2=7 cm. Se uma questão informar que a projeção horizontal mede nove centímetros e cosθ=3/5, o comprimento inclinado será 9/(3/5)=15 cm. Não use a tangente no lugar do cosseno nessa operação: a tangente relaciona os catetos, enquanto o cosseno envolve diretamente a hipotenusa."
      ]
    },
    "Tangente no triângulo retângulo": {
      "theory": [
        "A tangente de um ângulo agudo relaciona o cateto oposto ao cateto adjacente. Ela é particularmente útil quando um problema fornece uma distância horizontal e solicita uma altura, sem informar a medida inclinada. Para um ângulo medido a partir da horizontal, a tangente também expressa a razão entre elevação vertical e avanço horizontal. Essa razão pode ser maior que um quando a elevação supera o avanço. No círculo trigonométrico, a identidade tgθ=senθ/cosθ exige cosseno não nulo. A tangente não está definida nos ângulos em que essa condição falha."
      ],
      "worked": [
        "Se o cateto oposto mede nove e o adjacente três, tgθ=9/3=3. Para um poste vertical cuja base está a 10 m de um observador sobre terreno plano, suponha que o ângulo de elevação até o topo seja 45°. A diferença de altura em relação aos olhos é 10·tg45°=10 m. Se os olhos estiverem a 1,6 m do solo, a altura total será 11,6 m. Essa correção é necessária porque a linha horizontal de referência passa pelos olhos do observador, e não automaticamente pelo solo. Em uma rampa que sobe dois metros a cada dez metros horizontais, a tangente da inclinação é 0,2."
      ]
    },
    "Ângulos de 30, 45 e 60 graus": {
      "theory": [
        "Uma tabela de ângulos notáveis pode ser organizada usando a sequência dos valores exatos do seno: 1/2, √2/2 e √3/2 para 30°, 45° e 60°, respectivamente. Os cossenos apresentam a sequência inversa, porque 30° e 60° são complementares e 45° é seu próprio complemento. A tangente de cada ângulo resulta da divisão do seno pelo cosseno. Essa organização evita decorar nove resultados independentes. A dedução geométrica utiliza um triângulo equilátero dividido pela altura e um triângulo retângulo de catetos iguais. Os valores permanecem válidos em qualquer triângulo retângulo semelhante."
      ],
      "worked": [
        "Para 60°, o cosseno é 1/2. Como o seno é √3/2, a tangente vale √3. Para 30°, a tangente é (1/2)/(√3/2)=√3/3. Para 45°, a tangente vale um. Considere duas rampas com avanço horizontal de seis metros: uma inclinada a 30° e outra a 60°. As elevações são 6√3/3=2√3 m e 6√3 m, respectivamente. A segunda elevação é três vezes a primeira, apesar de o ângulo ser apenas o dobro. As razões trigonométricas não variam linearmente com o ângulo, motivo pelo qual duplicar o ângulo não implica duplicar seu seno, cosseno ou tangente."
      ]
    },
    "Graus e radianos": {
      "theory": [
        "Graus e radianos são unidades diferentes para medir a mesma abertura angular. Um radiano corresponde ao ângulo central que intercepta um arco cujo comprimento é igual ao raio do círculo. A relação entre arco s, raio r e ângulo θ em radianos é s=rθ. Como o comprimento de uma circunferência completa é 2πr, uma volta equivale a 2π radianos ou 360 graus. Daí obtemos a equivalência π radianos=180°. Para converter graus em radianos, multiplique por π/180; no sentido inverso, multiplique por 180/π. Uma conversão altera a representação numérica, não o ângulo geométrico."
      ],
      "worked": [
        "Para converter 60°, calcule 60π/180=π/3 radianos. Analogamente, 90°=π/2 e 270°=3π/2. Um ângulo de 5π/6 radianos corresponde a 5·180/6=150°. Se um círculo possui raio seis centímetros e seu ângulo central mede π/3 radianos, o arco correspondente mede 6·π/3=2π cm. Não utilize diretamente o número 60 na fórmula s=rθ quando o ângulo foi dado em graus, pois ela exige radianos. Ao utilizar uma calculadora para determinar razões trigonométricas, confira o modo DEG ou RAD. O seno de 30 graus vale 1/2, mas o seno de 30 radianos representa outro ângulo."
      ]
    },
    "Sinais por quadrante": {
      "theory": [
        "O círculo trigonométrico unitário permite associar a qualquer ângulo real um ponto cujas coordenadas são (cosθ,senθ). O cosseno assume o sinal da coordenada horizontal e o seno o da vertical. No primeiro quadrante, ambos são positivos. No segundo, o seno é positivo e o cosseno negativo. No terceiro, ambos são negativos; no quarto, o seno é negativo e o cosseno positivo. A tangente assume o sinal do quociente entre essas coordenadas quando o cosseno não é zero. Os pontos situados nos eixos devem ser tratados separadamente, porque uma coordenada pode ser exatamente nula."
      ],
      "worked": [
        "Para 150°, o ângulo de referência é 30° e o ponto está no segundo quadrante. Assim sen150°=1/2, cos150°=−√3/2 e tg150°=−√3/3. Para 210°, no terceiro quadrante, sen210°=−1/2, cos210°=−√3/2 e a tangente é positiva. Em 330°, no quarto quadrante, o seno é −1/2 e o cosseno √3/2. Em 90°, o cosseno vale zero e o seno um; a tangente não está definida. A análise de quadrantes permite recuperar o sinal correto de valores notáveis sem precisar calcular uma nova razão a partir de um desenho de triângulo."
      ]
    },
    "Relação fundamental": {
      "theory": [
        "A relação fundamental sen²θ+cos²θ=1 decorre da equação do círculo de raio unitário. Se o ponto associado ao ângulo possui coordenadas x=cosθ e y=senθ, então x²+y²=1. Essa identidade permite determinar o módulo de uma razão trigonométrica a partir da outra. Entretanto, extrair uma raiz quadrada exige escolher o sinal de acordo com o quadrante ou com uma condição adicional. Conhecer somente o valor do seno não determina necessariamente o sinal do cosseno. A identidade vale para todos os ângulos reais, inclusive aqueles situados nos eixos e os que excedem uma volta completa."
      ],
      "worked": [
        "Se senθ=0 e cosθ>0, a identidade fornece cos²θ=1. Como o cosseno é positivo, cosθ=1. Se senθ=3/5, obtemos cos²θ=1−9/25=16/25. O cosseno pode ser 4/5 no primeiro quadrante ou −4/5 no segundo, conforme a posição angular. Para um ângulo do segundo quadrante com esse seno, a tangente é (3/5)/(−4/5)=−3/4. Outra consequência, quando cosθ≠0, é 1+tg²θ=1/cos²θ, obtida dividindo a identidade por cos²θ. Não confunda sen²θ+cos²θ com o seno ou cosseno de um ângulo duplicado; os quadrados são aplicados aos valores das funções."
      ]
    },
    "Lei dos senos": {
      "theory": [
        "A lei dos senos relaciona cada lado de um triângulo ao seno do ângulo oposto. A igualdade a/senA=b/senB=c/senC permite resolver problemas em triângulos que não precisam ser retângulos. Para utilizá-la, identifique pelo menos um par formado por um lado e seu ângulo oposto. Em um triângulo não degenerado, os ângulos internos estão entre zero e 180° e seus senos são positivos. Se dois ângulos são conhecidos, o terceiro resulta da diferença para 180°. Em situações com dois lados e um ângulo não compreendido entre eles, pode haver duas soluções geométricas, uma ou nenhuma, de acordo com as medidas fornecidas."
      ],
      "worked": [
        "Se a/senA=10 e senB=1/2, então b/senB=10 e b=10·1/2=5. Em outro triângulo, suponha A=30°, B=45° e a=6 cm. A lei dos senos fornece b=6·(√2/2)/(1/2)=6√2 cm. O terceiro ângulo vale 105°. Se conhecermos b e quisermos determinar B por uma razão de seno, devemos considerar que ângulos suplementares têm o mesmo seno e conferir se a soma dos ângulos é compatível com um triângulo. Uma associação incorreta, como dividir o lado a pelo seno do ângulo B, compromete toda a igualdade. Identifique os pares opostos no desenho antes de substituir os dados."
      ]
    },
    "Lei dos cossenos": {
      "theory": [
        "A lei dos cossenos generaliza o teorema de Pitágoras para triângulos quaisquer. Se A é o ângulo compreendido entre os lados b e c, o lado oposto a satisfaz a²=b²+c²−2bc·cosA. O termo adicional ajusta a relação de acordo com a abertura entre os lados conhecidos. Se A=90°, seu cosseno é zero e recuperamos Pitágoras. Para um ângulo agudo, o termo é subtraído de uma quantidade positiva; para um ângulo obtuso, o cosseno é negativo e a subtração aumenta o resultado. A fórmula também pode ser reorganizada para determinar um ângulo quando os três lados são conhecidos."
      ],
      "worked": [
        "Para b=5, c=5 e A=60°, temos a²=25+25−2·5·5·(1/2)=25. Logo a=5, formando um triângulo equilátero. Se o ângulo fosse 90°, o resultado seria a=5√2. Para 120°, o cosseno vale −1/2 e a²=25+25+25=75, portanto a=5√3. Isso demonstra como o lado oposto cresce à medida que a abertura aumenta, mantendo os lados adjacentes fixos. Se os lados de um triângulo medem três, quatro e cinco, o cosseno do ângulo oposto ao lado cinco é (9+16−25)/(2·3·4)=0, confirmando o ângulo reto. A raiz positiva é utilizada porque o resultado representa comprimento."
      ]
    }
  },
  "Razões e proporções": {
    "Conceitos e fundamentos": {
      "theory": [
        "Uma razão expressa a relação multiplicativa entre duas quantidades, na ordem em que foram apresentadas. Seu denominador deve ser diferente de zero. Quando as grandezas têm a mesma unidade, podemos convertê-las para uma unidade comum e simplificar a razão. Quando possuem unidades diferentes, o quociente pode produzir uma taxa, como reais por quilograma. Uma proporção é uma igualdade entre duas razões. A regra de três utiliza essa igualdade para determinar um valor desconhecido, mas exige identificar corretamente a relação entre as grandezas. Se o valor por unidade for constante, a relação será diretamente proporcional; se o produto das grandezas for constante, será inversamente proporcional."
      ],
      "worked": [
        "Três cadernos custam R$ 15, supondo preço unitário constante. Divida 15 por três e encontre R$ 5 por caderno. Sete cadernos custarão 7·5=35 reais. Também podemos escrever 15/3=x/7 e resolver 3x=105, obtendo x=35. Se existir uma cobrança fixa de R$ 3 pela compra, o preço total deixa de ser diretamente proporcional à quantidade, pois a tarifa fixa não varia com o número de cadernos. Em uma situação com desconto por quantidade, o preço unitário também pode mudar. Antes de montar uma proporção, verifique se a hipótese de proporcionalidade realmente corresponde às condições descritas. Essa análise evita aplicar a regra de três a qualquer par de números apenas porque existe uma incógnita."
      ]
    },
    "Proporcionalidade direta": {
      "theory": [
        "Duas grandezas são diretamente proporcionais quando existe uma constante k tal que y=kx. Para entradas não nulas, a razão y/x permanece igual a k. Multiplicar uma grandeza por um fator positivo multiplica a outra pelo mesmo fator. O gráfico da relação no plano cartesiano é uma reta que passa pela origem quando zero pertence ao domínio. Uma função afim com termo constante não nulo pode crescer a uma taxa constante sem apresentar proporcionalidade direta. Essa diferença é importante em tarifas que incluem uma parcela fixa, porque dobrar a quantidade não significa necessariamente dobrar o preço total."
      ],
      "worked": [
        "Se quatro unidades custam R$ 20, o preço unitário é 20/4=5 reais. Sete unidades custam R$ 35 sob a mesma condição de preço. A proporção 20/4=x/7 produz 4x=140, confirmando o resultado. Se duas unidades adicionais forem compradas, o custo aumentará dez reais, independentemente da quantidade inicial. Compare com a tarifa T(n)=5n+8: quatro unidades custariam R$ 28 e oito custariam R$ 48, não R$ 56. Embora a taxa por unidade seja cinco, o quociente entre preço total e quantidade não permanece constante. Em uma tabela, teste a razão entre valores correspondentes antes de classificar o modelo. A proporcionalidade direta pressupõe que não haja componentes adicionais que alterem essa relação."
      ]
    },
    "Proporcionalidade inversa": {
      "theory": [
        "Grandezas positivas são inversamente proporcionais quando seu produto permanece constante. A relação pode ser escrita y=k/x, com x diferente de zero. Ao multiplicar x por um fator positivo, y é dividido pelo mesmo fator. Em problemas de produtividade, esse modelo pressupõe que a produção por trabalhador ou máquina seja constante, que as contribuições possam ser somadas e que o tamanho do serviço não mude. A relação não é uma simples reta decrescente: o tempo diminui por fatores proporcionais quando a quantidade de recursos aumenta. Verifique também se existem etapas fixas ou dependências que impeçam o trabalho simultâneo."
      ],
      "worked": [
        "Três máquinas iguais realizam um trabalho em doze horas. Se cada máquina opera à mesma taxa e o serviço pode ser dividido entre elas, o total necessário corresponde a 3·12=36 máquina-horas. Com seis máquinas, o tempo será 36/6=6 horas. Com nove máquinas, o modelo ideal fornece quatro horas. A constância do produto confirma os resultados. Se uma etapa de preparação consumir duas horas independentemente da quantidade de máquinas, não podemos dividir automaticamente toda a duração pelo fator de aumento dos equipamentos. É preciso separar a preparação do trabalho produtivo. O cálculo proporcional descreve uma hipótese de produtividade, não uma garantia de que qualquer sistema real terá o mesmo comportamento."
      ]
    },
    "Escalas em mapas": {
      "theory": [
        "Uma escala numérica 1:n relaciona uma unidade de comprimento no desenho a n unidades de comprimento no objeto real, utilizando inicialmente a mesma unidade em ambos. Para calcular a distância real, multiplique a medida gráfica pelo denominador da escala. Para recuperar a distância gráfica, divida a medida real pelo denominador, depois de converter as unidades. Quanto maior o denominador, menor será a representação gráfica de um mesmo objeto. A escala é uma razão linear; áreas representadas variam com o quadrado do fator de escala, e volumes com seu cubo. Em mapas, a precisão também depende da projeção cartográfica e das condições de reprodução do documento."
      ],
      "worked": [
        "Na escala 1:100.000, três centímetros no mapa correspondem a 300.000 centímetros no terreno. Como um quilômetro equivale a 100.000 centímetros, a distância real é três quilômetros. Uma distância de oito quilômetros ocuparia oito centímetros nesse mesmo mapa. Em escala 1:50.000, a mesma distância ocuparia dezesseis centímetros, porque cada centímetro representa meio quilômetro. Se um mapa for ampliado em uma impressão, sua escala numérica original pode deixar de corresponder às medidas realizadas com uma régua. Uma escala gráfica ampliada junto com o mapa pode ajudar a recuperar a relação. Não confunda três quilômetros em linha reta com a distância efetivamente percorrida por uma estrada sinuosa."
      ]
    },
    "Regra de três inversa": {
      "theory": [
        "A regra de três inversa é adequada quando o aumento de uma grandeza reduz a outra pelo mesmo fator. Para dois pares correspondentes (x₁,y₁) e (x₂,y₂), escrevemos x₁y₁=x₂y₂. Essa igualdade expressa a constância do produto. Uma seta indicando sentidos opostos pode ajudar a organizar o raciocínio, mas o fundamento é o modelo inversamente proporcional, não apenas a aparência de uma grandeza aumentar enquanto a outra diminui. Antes do cálculo, confirme que o serviço total e a produtividade individual permanecem constantes. Em aplicações com números inteiros de máquinas ou pessoas, valores fracionários exigem interpretação adequada."
      ],
      "worked": [
        "Três máquinas realizam um serviço em oito horas. O total é 3·8=24 máquina-horas. Com seis máquinas iguais, o tempo ideal será 24/6=4 horas. Se forem utilizadas quatro máquinas, o resultado será seis horas. Para verificar, multiplique quatro por seis e recupere as 24 máquina-horas. Se a pergunta solicitar quantas máquinas são necessárias para terminar em três horas, resolva n·3=24 e encontre oito máquinas. Uma regra de três direta produziria doze ou dezesseis horas em algumas dessas comparações, contradizendo a hipótese de produtividade constante. Em uma aplicação real, atrasos, capacidade limitada de trabalho simultâneo e diferenças de rendimento podem impedir a proporcionalidade inversa exata."
      ]
    },
    "Razão entre grandezas": {
      "theory": [
        "A razão a:b pode ser representada por a/b, desde que b seja diferente de zero. Ela compara a primeira quantidade à segunda e, portanto, sua ordem não pode ser trocada sem alterar o significado. Simplificar uma razão significa dividir seus dois termos pelo mesmo fator não nulo, preservando o quociente. Quando comparamos grandezas de mesma natureza, converta suas unidades antes de simplificar. Para grandezas de naturezas diferentes, mantenha as unidades da taxa, como quilômetros por hora ou reais por litro. É importante distinguir uma razão parte a parte de uma razão parte a total, pois seus denominadores são diferentes e podem produzir interpretações percentuais distintas."
      ],
      "worked": [
        "A razão de 15 para 20 é 15/20=3/4, ou 3:4. Se quinze unidades forem vermelhas e vinte azuis, a razão de vermelhas para azuis será 3:4. A proporção de vermelhas no conjunto completo será 15/(15+20)=3/7, aproximadamente 42,86%, e não 75%. A razão de azuis para vermelhas é 4:3, inversa da primeira. Para comparar 150 centímetros com dois metros, converta dois metros em 200 centímetros: 150/200=3/4. Já uma viagem de 150 quilômetros em duas horas produz taxa média de 75 km/h, cuja unidade não deve ser eliminada. Identificar o numerador e o denominador de acordo com a pergunta garante que a resposta represente a comparação solicitada."
      ]
    },
    "Proporções e produto cruzado": {
      "theory": [
        "Uma proporção estabelece a igualdade a/b=c/d entre duas razões, com b e d não nulos. Multiplicando ambos os membros por bd, obtemos ad=bc, a propriedade fundamental das proporções. O produto cruzado é consequência de operações equivalentes sobre uma igualdade, não uma regra independente que possa ser aplicada sem condições. Quando existem incógnitas nos denominadores, registre os valores que tornam as expressões indefinidas antes de multiplicar. Uma solução algébrica que viole essas restrições não pertence à proporção original. Em problemas de medidas, verifique se cada razão utiliza grandezas correspondentes na mesma ordem, mantendo a consistência das unidades."
      ],
      "worked": [
        "Se x/5=2/3, o produto cruzado fornece 3x=10, portanto x=10/3. A conferência é (10/3)/5=2/3. Em 4/6=y/15, obtemos 6y=60 e y=10. Se a relação for 6/(x−2)=3/4, devemos exigir x≠2. O produto cruzado resulta em 24=3(x−2), de onde x=10, valor permitido. Substituindo, 6/8=3/4. Uma igualdade como 2/3=4/6 é verdadeira porque 2·6=3·4=12. Contudo, 2/3=4/5 é falsa, pois os produtos cruzados são dez e doze. Esses exemplos mostram como a propriedade serve tanto para resolver uma incógnita quanto para testar a equivalência de razões."
      ]
    },
    "Grandezas diretamente proporcionais": {
      "theory": [
        "A proporcionalidade direta mantém uma taxa unitária constante entre duas grandezas. Em uma relação de preço por massa, por exemplo, a constante pode ser expressa em reais por quilograma. Multiplicar a massa por um fator implica multiplicar o preço pelo mesmo fator, desde que não existam descontos, taxas fixas ou mudanças de preço unitário. Uma forma de verificar a relação é calcular a razão entre os valores de cada par disponível. Se todas as razões coincidirem, os dados são compatíveis com um modelo diretamente proporcional. A constante deve receber a unidade apropriada, pois isso esclarece a operação necessária para recuperar a grandeza desconhecida."
      ],
      "worked": [
        "Quatro quilogramas de um produto custam R$ 28. A taxa unitária é 28/4=7 reais por quilograma. Sete quilogramas custam 7·7=49 reais. Meio quilograma custaria R$ 3,50, se a venda por frações de quilograma for permitida. Em uma tabela, os pares (2,14), (4,28) e (7,49) possuem a mesma razão preço/massa, igual a sete. Se for oferecido um desconto para compras acima de cinco quilogramas, a razão pode mudar nessa faixa e será necessário adaptar o modelo. Para a mesma taxa de sete reais por quilograma, um orçamento de R$ 70 permite adquirir dez quilogramas. O cálculo inverso usa divisão pelo preço unitário, mantendo a unidade de massa no resultado."
      ]
    },
    "Grandezas inversamente proporcionais": {
      "theory": [
        "Em um modelo inversamente proporcional, o produto entre as grandezas correspondentes é constante. Se o tamanho de um serviço é fixo e cada pessoa contribui com a mesma produtividade, o número de pessoas multiplicado pelo tempo necessário representa a quantidade total de pessoa-dias. A duplicação da equipe reduz idealmente o tempo à metade, mas essa conclusão depende da possibilidade de distribuir o serviço. Aumentar o número de trabalhadores não elimina necessariamente etapas que devem ser realizadas em sequência. Portanto, identifique as condições do enunciado e separe componentes fixos de componentes proporcionais quando existirem."
      ],
      "worked": [
        "Cinco pessoas realizam um serviço em oito dias, sob a hipótese de produtividade igual e constante. O trabalho corresponde a 5·8=40 pessoa-dias. Com dez pessoas, o tempo ideal será 40/10=4 dias. Com oito pessoas, será cinco dias. Para concluir o serviço em dois dias, o modelo exige vinte pessoas. Se apenas dez pessoas puderem trabalhar simultaneamente por limitação de espaço, o último resultado não será fisicamente realizável, embora seja matematicamente coerente com o modelo ideal. Para conferir uma resposta, multiplique o novo número de trabalhadores pelo tempo encontrado. O produto precisa reproduzir quarenta pessoa-dias. Se o tamanho do trabalho também mudar, a constante anterior não será mais suficiente."
      ]
    },
    "Regra de três simples direta": {
      "theory": [
        "A regra de três simples direta relaciona dois pares de grandezas diretamente proporcionais, contendo três valores conhecidos e um desconhecido. Organize os pares em uma tabela conceitual com as unidades alinhadas. Em seguida, escreva a igualdade de razões mantendo a mesma ordem das grandezas. Também é possível resolver calculando a taxa unitária e multiplicando pela quantidade desejada, o que costuma oferecer uma interpretação mais clara. Se o resultado encontrado não acompanhar o sentido de variação previsto, revise a montagem. A regra de três pressupõe proporcionalidade e não se aplica automaticamente a funções com parcelas fixas."
      ],
      "worked": [
        "Se seis ingressos custam R$ 90, cada ingresso custa 90/6=15 reais. Quatro ingressos custam 4·15=60 reais. Montando a proporção, 90/6=x/4 e 6x=360, encontramos o mesmo resultado. Se o preço unitário permanecer constante, dez ingressos custarão R$ 150. Para determinar quantos ingressos podem ser comprados com R$ 105, divida por quinze e obtenha sete. Quando o valor calculado para uma contagem não for inteiro, considere o maior número admissível conforme a situação, sem supor que uma fração de ingresso possa ser adquirida. Se houver uma taxa fixa de compra por pedido, inclua-a separadamente no modelo. Esse detalhe pode modificar tanto o preço total quanto a quantidade compatível com o orçamento."
      ]
    },
    "Regra de três simples inversa": {
      "theory": [
        "Para uma regra de três inversa, organize os pares correspondentes e iguale seus produtos. Se x representa recursos disponíveis e y representa o tempo para executar um serviço fixo, a relação x₁y₁=x₂y₂ permite calcular a incógnita. Outra forma é escrever a razão entre as quantidades de recursos como a razão inversa entre os tempos. A montagem deve preservar a correspondência entre cada quantidade e sua duração. Uma relação inversa não significa apenas que uma grandeza diminui quando a outra aumenta; o produto precisa ser constante. Confirme que produtividade, jornada de trabalho e volume do serviço não foram alterados entre os cenários."
      ],
      "worked": [
        "Quatro operários realizam um serviço em nove dias. O trabalho corresponde a 4·9=36 operário-dias. Com seis operários igualmente produtivos, o prazo será 36/6=6 dias. Podemos escrever 4/6=x/9, obtendo 6x=36 e x=6. Com doze operários, o modelo prevê três dias. Para concluir em quatro dias, seriam necessários nove operários. Se o problema também modificar a duração diária da jornada, será necessário trabalhar com operário-horas ou utilizar uma relação composta. O resultado de seis dias deve ser menor que nove porque a equipe aumentou, e o produto 6·6=36 confirma a proporcionalidade. Não troque apenas o sinal da operação: a inversão decorre da conservação da quantidade total de trabalho."
      ]
    },
    "Regra de três composta": {
      "theory": [
        "A regra de três composta considera mais de duas grandezas e exige analisar a relação entre a incógnita e cada fator, mantendo os demais constantes. Em um modelo de produção, a quantidade de peças pode ser diretamente proporcional ao número de máquinas e às horas trabalhadas, quando todas operam com a mesma taxa. Para calcular o tempo necessário para um volume fixo, o número de máquinas exerce relação inversa. Uma estratégia segura consiste em identificar a taxa de produção por máquina-hora e reconstruir a quantidade desejada. Essa abordagem torna explícitas as hipóteses e facilita a verificação das unidades."
      ],
      "worked": [
        "Três máquinas produzem sessenta peças em quatro horas. A taxa individual é 60/(3·4)=5 peças por máquina-hora. Seis máquinas em quatro horas produzem 6·4·5=120 peças. Se trabalharem durante cinco horas, a produção ideal será 6·5·5=150 peças. Para produzir 180 peças com seis máquinas, o tempo necessário será 180/(6·5)=6 horas. Comparando com o cenário inicial, a quantidade de peças foi triplicada e a equipe de máquinas foi duplicada, portanto o tempo é multiplicado por 3/2, passando de quatro para seis horas. Se a produtividade individual não for igual entre máquinas, utilize as taxas específicas de cada uma. A proporcionalidade composta é uma consequência do modelo adotado, não uma regra que dispense a análise das condições."
      ]
    },
    "Escalas cartográficas": {
      "theory": [
        "A escala cartográfica expressa a razão entre uma distância medida no mapa e a distância real correspondente, utilizando unidades compatíveis. A escala 1:100.000 significa que um centímetro gráfico representa cem mil centímetros no terreno, equivalentes a um quilômetro. Uma escala de denominador menor costuma representar uma região menor com maior detalhamento, considerando o mesmo tamanho de mapa. A conversão deve ser realizada com cuidado, pois um quilômetro possui mil metros e cem mil centímetros. Além da escala numérica, mapas podem apresentar escala gráfica, que oferece uma referência visual para medir distâncias. A projeção cartográfica pode introduzir variações de escala, especialmente em representações de áreas muito extensas."
      ],
      "worked": [
        "Na escala 1:100.000, três centímetros representam 300.000 centímetros reais, ou três quilômetros. Em um mapa 1:25.000, um centímetro representa 250 metros; três centímetros representam 750 metros. Se uma distância real mede cinco quilômetros, ela corresponde a vinte centímetros na segunda escala. Para obter esse valor, converta cinco quilômetros em 500.000 centímetros e divida por 25.000. Uma área quadrada de um centímetro quadrado no mapa 1:100.000 corresponderia idealmente a um quilômetro quadrado, porque o fator linear atua nas duas dimensões. A distância medida por uma régua entre dois pontos representa a distância gráfica direta; um percurso por vias pode ser maior. Identifique a grandeza pedida e as limitações do mapa antes de interpretar a medida como um trajeto real."
      ]
    },
    "Divisão proporcional": {
      "theory": [
        "Dividir uma quantidade em partes diretamente proporcionais a pesos significa distribuir o total de maneira que a razão entre as parcelas reproduza a razão entre os pesos. Para pesos positivos w₁,w₂,…, some todos os pesos e atribua a cada parcela a fração wᵢ/soma dos pesos. Essa fração indica a participação daquela parte no total, e não uma razão entre duas parcelas isoladas. A soma das parcelas deve recuperar exatamente o valor distribuído, salvo arredondamentos necessários em unidades monetárias ou indivisíveis. A multiplicação de todos os pesos por um mesmo fator positivo não altera as frações de distribuição."
      ],
      "worked": [
        "Para dividir R$ 200 na razão 1:3, a soma dos pesos é quatro. A menor parcela corresponde a 1/4 do total, ou R$ 50, enquanto a maior vale 3/4, ou R$ 150. A soma é R$ 200 e a razão 50:150 simplifica para 1:3. Para distribuir R$ 360 entre três pessoas com pesos 2,3 e 4, a soma dos pesos é nove. As parcelas serão R$ 80, R$ 120 e R$ 160. Se os pesos fossem 4,6 e 8, o resultado permaneceria igual. Em uma divisão monetária que produza frações de centavo, estabeleça um critério de arredondamento que preserve o total final. Não calcule a menor parcela como um terço do total: a razão 1:3 compara as partes, enquanto o total corresponde a quatro pesos."
      ]
    },
    "Densidade e velocidade média": {
      "theory": [
        "Razões entre grandezas de diferentes naturezas produzem taxas com unidades próprias. A densidade relaciona massa e volume por meio da expressão ρ=m/V. Para um material homogêneo de densidade constante, aumentar o volume aumenta proporcionalmente a massa. A velocidade escalar média relaciona a distância total percorrida ao tempo total empregado, incluindo paradas quando fizerem parte do intervalo analisado. Ela não é necessariamente a média aritmética das velocidades de diferentes trechos, pois esses trechos podem ter durações diferentes. A interpretação da taxa depende da definição das grandezas e da compatibilidade entre suas unidades. Converter unidades antes do cálculo pode evitar fatores incorretos de mil ou de 3600."
      ],
      "worked": [
        "Uma viagem de 240 quilômetros em quatro horas possui velocidade escalar média 240/4=60 km/h. Se o trajeto for dividido em duas etapas de 120 quilômetros, uma realizada em uma hora e outra em três horas, as velocidades médias das etapas serão 120 km/h e 40 km/h. A média aritmética simples seria 80 km/h, mas a taxa do percurso completo continua 60 km/h. Em uma medição de material, massa de 150 gramas e volume de 50 centímetros cúbicos produzem densidade de 3 g/cm³. Um volume de cem centímetros cúbicos do mesmo material homogêneo terá massa de 300 gramas, mantidas as condições. Para converter 60 km/h em metros por segundo, divida por 3,6 e obtenha aproximadamente 16,67 m/s. Em cada aplicação, mantenha a unidade do quociente e interprete corretamente o intervalo ou o volume considerado."
      ]
    }
  }
};
