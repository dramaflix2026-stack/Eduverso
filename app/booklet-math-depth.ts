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
  }
};
