import type { DeepChapter } from "./booklet-rich-content";

export const enemEditorial: Record<string, Record<string, DeepChapter>> = {
  "Redação ENEM": {
    "Entenda a proposta": {
      "theory": [
        "Leia a frase temática, o gênero solicitado e os textos motivadores para identificar o problema e seus limites. Transforme o tema em uma pergunta que sua tese deverá responder; destaque os termos indispensáveis ao recorte."
      ],
      "worked": [
        "Tema hipotético: desafios para democratizar o acesso à cultura no Brasil. Discuta obstáculos ao acesso, não apenas benefícios da cultura."
      ],
      "warnings": [
        "Não copie os textos motivadores nem substitua o recorte por um assunto mais amplo."
      ],
      "check": [
        "Identifique assunto, problema e recorte territorial do tema hipotético."
      ]
    },
    "Texto dissertativo-argumentativo": {
      "theory": [
        "O texto dissertativo-argumentativo apresenta uma posição sobre um problema e a sustenta por raciocínio articulado. Introdução, desenvolvimento e conclusão cumprem funções complementares; a divisão em parágrafos deve servir à progressão das ideias."
      ],
      "worked": [
        "Tese: a exclusão digital decorre de barreiras econômicas e educacionais. Cada eixo pode ser desenvolvido em um parágrafo próprio."
      ],
      "warnings": [
        "Narrar uma experiência sem vinculá-la à tese não substitui argumentação."
      ],
      "check": [
        "Diferencie exposição de fatos e defesa de uma posição fundamentada."
      ]
    },
    "Tese explícita": {
      "theory": [
        "A tese é a posição central defendida pelo texto. Deve responder ao problema proposto e orientar argumentos específicos; não se resume a anunciar que o assunto é importante."
      ],
      "worked": [
        "Sobre acesso à leitura: A desigualdade de infraestrutura e a formação insuficiente de leitores dificultam a democratização do acesso aos livros."
      ],
      "warnings": [
        "Não apresente uma tese tão genérica que possa ser usada em qualquer tema."
      ],
      "check": [
        "Formule uma tese com dois fatores explicativos para um problema hipotético."
      ]
    },
    "Recorte temático": {
      "theory": [
        "Recorte temático determina quais dimensões, sujeitos, espaço ou circunstâncias compõem o problema. A seleção de argumentos deve permanecer vinculada a esses elementos ao longo do texto."
      ],
      "worked": [
        "Em um tema sobre invisibilidade do trabalho de cuidado realizado por mulheres, discuta reconhecimento e divisão social desse trabalho, em vez de desigualdade de gênero de modo inespecífico."
      ],
      "warnings": [
        "Tangenciar o tema não equivale a desenvolver integralmente o recorte."
      ],
      "check": [
        "Sublinhe os termos que delimitam o problema e explique o papel de cada um."
      ]
    },
    "Planejamento em tópicos": {
      "theory": [
        "Antes de escrever, organize tese, argumentos, evidências e intervenção. A ordem deve permitir que cada parágrafo acrescente uma contribuição distinta, sem repetir a mesma explicação com outras palavras."
      ],
      "worked": [
        "Plano: tese sobre exclusão digital; eixo 1, infraestrutura; eixo 2, formação; conclusão, ações relacionadas a ambos."
      ],
      "warnings": [
        "Não gaste o tempo de produção escrevendo um rascunho excessivamente detalhado sem reservar revisão."
      ],
      "check": [
        "Crie um esquema de quatro parágrafos com uma função clara para cada um."
      ]
    },
    "Introdução contextualizada": {
      "theory": [
        "A introdução situa o tema e conduz à tese por uma relação lógica. Contextualizações históricas, sociais ou conceituais devem contribuir para delimitar o problema, não funcionar como enfeite."
      ],
      "worked": [
        "Uma introdução sobre mobilidade pode relacionar expansão urbana e distâncias entre moradia e trabalho, chegando à tese sobre transporte coletivo insuficiente."
      ],
      "warnings": [
        "Evite abertura decorada que não estabeleça relação concreta com a proposta."
      ],
      "check": [
        "Escreva duas frases que conectem contexto e problema antes da tese."
      ]
    },
    "Argumento causal": {
      "theory": [
        "Argumentação causal explica mecanismos pelos quais determinado fator contribui para um problema. Uma boa explicação identifica as etapas intermediárias e evita confundir associação estatística com causalidade comprovada."
      ],
      "worked": [
        "Transporte público irregular aumenta incerteza no deslocamento; isso pode dificultar acesso a empregos distantes para quem depende desse serviço."
      ],
      "warnings": [
        "Não afirme que uma causa isolada explica todo fenômeno social complexo."
      ],
      "check": [
        "Complete a cadeia causa → mecanismo → consequência e indique sua relação com a tese."
      ]
    },
    "Argumento por consequência": {
      "theory": [
        "Esse argumento evidencia efeitos de uma situação e explica por que o problema merece atenção. Os efeitos precisam ser plausíveis, específicos e ligados ao grupo ou contexto discutido."
      ],
      "worked": [
        "Falta de saneamento pode elevar exposição a agentes infecciosos, gerar afastamentos escolares e comprometer oportunidades educacionais."
      ],
      "warnings": [
        "Não apresente consequências alarmistas sem mecanismo ou evidência."
      ],
      "check": [
        "Distinga a origem do problema de duas consequências que dela decorrem."
      ]
    },
    "Repertório sociocultural pertinente": {
      "theory": [
        "Repertório inclui conhecimentos históricos, científicos, filosóficos, artísticos e sociais mobilizados para interpretar o problema. Pertinência exige conexão com o tema; produtividade exige explicar como o conhecimento sustenta o argumento."
      ],
      "worked": [
        "O conceito de direito à cidade pode apoiar discussão sobre mobilidade ao relacionar acesso desigual a serviços e participação urbana."
      ],
      "warnings": [
        "Não invente citações, estatísticas ou atribuições a autores; uma referência sem análise é insuficiente."
      ],
      "check": [
        "Escolha um conceito conhecido e explique em duas frases como ele fundamenta sua tese."
      ]
    },
    "Uso de dados": {
      "theory": [
        "Dados podem fortalecer argumentos quando apresentam unidade, contexto, fonte e interpretação coerentes. Compare grandezas equivalentes e explique o que o indicador permite concluir."
      ],
      "worked": [
        "Exemplo fictício: se 30 de 100 domicílios não têm conexão, a proporção é 30%; o dado indica ausência de acesso naquele grupo, não sua causa."
      ],
      "warnings": [
        "Não invente números na redação nem confunda percentual com pontos percentuais."
      ],
      "check": [
        "Explique por que um dado nacional não descreve automaticamente todas as regiões."
      ]
    },
    "Parágrafo de desenvolvimento": {
      "theory": [
        "Um parágrafo argumentativo costuma apresentar uma afirmação focal, explicá-la, mobilizar evidência ou exemplo e relacioná-la à tese. O fechamento deve consolidar a contribuição daquele eixo."
      ],
      "worked": [
        "Tópico: infraestrutura insuficiente limita acesso digital. Explique custo e disponibilidade, exemplifique a barreira e relacione-a à desigualdade de oportunidades."
      ],
      "warnings": [
        "Não acumule exemplos sem explicar sua relação com o argumento."
      ],
      "check": [
        "Produza um parágrafo com afirmação, mecanismo, exemplo e ligação à tese."
      ]
    },
    "Coesão referencial": {
      "theory": [
        "Coesão referencial estabelece continuidade por pronomes, demonstrativos, sinônimos contextuais e retomadas de ideias. O leitor deve identificar com clareza o referente de cada expressão."
      ],
      "worked": [
        "A falta de bibliotecas limita o acesso à leitura. Essa carência afeta especialmente comunidades sem alternativas próximas."
      ],
      "warnings": [
        "Evite retomadas ambíguas quando há vários referentes possíveis."
      ],
      "check": [
        "Substitua uma repetição por expressão referencial sem alterar o sentido."
      ]
    },
    "Conectivos de oposição": {
      "theory": [
        "Conectivos adversativos e concessivos estabelecem contraste entre proposições, como mas, porém, entretanto e embora. A seleção precisa corresponder à relação lógica e à sintaxe."
      ],
      "worked": [
        "Embora haja oferta de cursos, barreiras de transporte podem limitar a participação. A concessão reconhece uma condição sem eliminar a tese."
      ],
      "warnings": [
        "Não use entretanto para acrescentar uma ideia sem oposição."
      ],
      "check": [
        "Identifique a expectativa contrariada em uma oração concessiva."
      ]
    },
    "Conectivos de conclusão": {
      "theory": [
        "Portanto, assim e desse modo podem sinalizar conclusão ou consequência inferida. Seu uso exige que a ideia seguinte decorra do raciocínio anterior, em vez de introduzir informação desconexa."
      ],
      "worked": [
        "O acesso depende de infraestrutura e formação. Portanto, políticas que abordem ambas as barreiras podem ampliar a participação."
      ],
      "warnings": [
        "Conectivo conclusivo não torna válido um raciocínio sem premissas suficientes."
      ],
      "check": [
        "Revise se a conclusão decorre dos argumentos apresentados."
      ]
    },
    "Norma-padrão": {
      "theory": [
        "A escrita formal exige atenção a concordância, regência, pontuação, ortografia e construção sintática. Revisar envolve identificar sujeito e verbo, relações entre termos e limites das orações."
      ],
      "worked": [
        "Os problemas de infraestrutura dificultam o acesso. O núcleo plural problemas determina dificultam."
      ],
      "warnings": [
        "Evite separar sujeito e verbo por vírgula sem razão sintática."
      ],
      "check": [
        "Corrija: A falta de serviços e a distância dificulta o acesso. Forma: dificultam."
      ]
    },
    "Evite generalizações": {
      "theory": [
        "Generalizações indevidas atribuem uma característica a todos os integrantes de um grupo sem evidência suficiente. Delimite sujeitos, contexto e grau de certeza com expressões precisas."
      ],
      "worked": [
        "Em vez de 'todos os jovens abandonaram a leitura', escreva que determinadas barreiras podem reduzir o acesso à leitura entre grupos específicos, quando sustentado por evidências."
      ],
      "warnings": [
        "Não substitua precisão por expressões absolutas como sempre, nunca e todos."
      ],
      "check": [
        "Reescreva uma afirmação universal de modo verificável e contextualizado."
      ]
    },
    "Intervenção: agente": {
      "theory": [
        "O agente identifica quem poderá executar a proposta de intervenção. Deve possuir competência ou capacidade plausível para realizar a ação; a especificidade melhora a compreensão."
      ],
      "worked": [
        "Secretarias municipais de educação podem coordenar iniciativas de acesso a bibliotecas escolares em suas redes."
      ],
      "warnings": [
        "Não atribua a uma instituição funções sem relação com suas competências."
      ],
      "check": [
        "Identifique um agente pertinente para ampliar acesso a serviços locais."
      ]
    },
    "Intervenção: ação e meio": {
      "theory": [
        "A ação descreve o que será feito; o meio explica como a medida será executada. Ambos devem responder ao problema discutido e formar uma proposta concreta."
      ],
      "worked": [
        "Ação: ampliar acesso a materiais de leitura. Meio: disponibilizar acervos itinerantes em escolas e centros comunitários."
      ],
      "warnings": [
        "Não apresente apenas 'conscientizar a sociedade' sem explicar a execução."
      ],
      "check": [
        "Distinga ação e meio em uma proposta de formação digital."
      ]
    },
    "Intervenção: finalidade e detalhe": {
      "theory": [
        "Finalidade explica o resultado pretendido; detalhamento acrescenta informação relevante sobre agente, ação, meio ou efeito. Uma proposta coerente permite entender o que se busca e como será desenvolvido."
      ],
      "worked": [
        "Finalidade: reduzir barreiras de acesso à leitura. Detalhe: priorizar bairros sem biblioteca e oferecer horários compatíveis com a comunidade."
      ],
      "warnings": [
        "Não confunda detalhamento com repetição da finalidade em outras palavras."
      ],
      "check": [
        "Acrescente um detalhe operacional a uma intervenção sem inventar orçamento."
      ]
    },
    "Revisão final e direitos humanos": {
      "theory": [
        "A revisão final verifica aderência ao tema, consistência dos argumentos, coesão, norma-padrão e proposta de intervenção compatível com direitos humanos. A proposta deve combater o problema sem violar dignidade ou promover discriminação."
      ],
      "worked": [
        "Em um tema de inclusão, proponha acessibilidade e formação de profissionais, não exclusão de pessoas que enfrentam barreiras."
      ],
      "warnings": [
        "Não confunda respeito a direitos humanos com necessidade de inserir uma frase decorada."
      ],
      "check": [
        "Confira se a intervenção responde à tese e preserva dignidade, igualdade e não discriminação."
      ]
    }
  },
  "Ciências da Natureza": {
    "Interpretação de experimentos": {
      "theory": [
        "Experimentos investigam relações mediante hipóteses, variáveis e controles. A variável independente é manipulada; a dependente é medida; fatores de confusão devem ser controlados ou reconhecidos."
      ],
      "worked": [
        "Para investigar efeito da luz no crescimento de plantas, mantenha espécie, água e solo semelhantes e compare grupos com diferentes condições de iluminação."
      ],
      "warnings": [
        "Um único resultado não demonstra causalidade universal; replicação e controle importam."
      ],
      "check": [
        "Identifique variável independente, dependente e dois fatores controlados no exemplo."
      ]
    },
    "Unidades e conversões": {
      "theory": [
        "Grandezas físicas devem ser expressas em unidades coerentes antes de aplicar relações matemáticas. Prefixos representam potências de dez; unidades compostas exigem converter numerador e denominador."
      ],
      "worked": [
        "72 km/h = 72 × 1000/3600 m/s = 20 m/s. Para áreas, 1 m² = 10.000 cm²."
      ],
      "warnings": [
        "Não aplique o fator linear de comprimento diretamente a áreas e volumes."
      ],
      "check": [
        "Converta 250 mL em litros: 0,25 L."
      ]
    },
    "Gráficos científicos": {
      "theory": [
        "Gráficos relacionam variáveis e permitem identificar tendências, taxas e valores. Eixos, unidades, escalas e legendas definem a leitura; inclinação representa razão de variação em um gráfico linear."
      ],
      "worked": [
        "Em posição versus tempo, aumento de 30 m em 5 s indica velocidade média de 6 m/s."
      ],
      "warnings": [
        "Não interprete toda inclinação como velocidade: depende das grandezas dos eixos."
      ],
      "check": [
        "Explique a diferença entre interpolar entre pontos medidos e extrapolar além deles."
      ]
    },
    "Movimento e velocidade": {
      "theory": [
        "Velocidade média é deslocamento dividido pelo intervalo temporal; rapidez média utiliza distância percorrida. O sinal da velocidade depende do referencial adotado."
      ],
      "worked": [
        "Uma pessoa percorre 100 m para leste e retorna 40 m em 20 s: deslocamento 60 m a leste, velocidade média 3 m/s a leste e rapidez média 7 m/s."
      ],
      "warnings": [
        "Distância e deslocamento não são equivalentes em trajetórias com mudança de direção."
      ],
      "check": [
        "Calcule a velocidade média de um deslocamento de 180 m em 30 s: 6 m/s."
      ]
    },
    "Força e aceleração": {
      "theory": [
        "A segunda lei de Newton relaciona força resultante e aceleração por F = ma, para massa constante em referencial inercial. Forças são vetoriais; seu equilíbrio implica aceleração nula."
      ],
      "worked": [
        "Forças horizontais de 12 N à direita e 4 N à esquerda sobre massa de 2 kg resultam em 8 N e aceleração de 4 m/s² à direita."
      ],
      "warnings": [
        "Força resultante nula não implica repouso obrigatório; velocidade constante também é possível."
      ],
      "check": [
        "Determine a aceleração de uma massa de 5 kg sob força resultante de 15 N: 3 m/s²."
      ]
    },
    "Energia e potência": {
      "theory": [
        "Energia quantifica a capacidade de produzir transformações; potência mede a taxa de transferência ou transformação de energia. No SI, 1 W = 1 J/s."
      ],
      "worked": [
        "Um motor transfere 600 J em 3 s: potência média de 200 W. Um aparelho de maior potência pode consumir menos energia se funcionar por menos tempo."
      ],
      "warnings": [
        "Não confunda joule com watt nem potência com energia acumulada."
      ],
      "check": [
        "Calcule energia de um aparelho de 100 W em 10 s: 1.000 J."
      ]
    },
    "Circuitos e Lei de Ohm": {
      "theory": [
        "Em resistor ôhmico sob condições constantes, tensão, corrente e resistência relacionam-se por U = RI. Em série, a corrente é comum; em paralelo, a tensão é comum aos ramos."
      ],
      "worked": [
        "Um resistor de 6 Ω submetido a 12 V conduz 2 A. Dois resistores de 6 Ω em série apresentam resistência equivalente de 12 Ω."
      ],
      "warnings": [
        "A lei de Ohm com resistência constante não descreve todo componente eletrônico em qualquer condição."
      ],
      "check": [
        "Calcule a corrente em 10 Ω sob 5 V: 0,5 A."
      ]
    },
    "Consumo elétrico": {
      "theory": [
        "Energia elétrica consumida pode ser calculada por E = P × t. Com potência em kW e tempo em horas, o resultado é kWh, unidade usual de faturamento."
      ],
      "worked": [
        "Um aparelho de 1,5 kW ligado por 2 h consome 3 kWh. Em 10 dias de uso igual, consome 30 kWh."
      ],
      "warnings": [
        "Não confunda kW (potência) com kWh (energia)."
      ],
      "check": [
        "Calcule consumo de 200 W por 5 h: 1 kWh."
      ]
    },
    "Calor e temperatura": {
      "theory": [
        "Temperatura caracteriza o estado térmico; calor é energia transferida em razão de diferença de temperatura. Para aquecimento sem mudança de fase, Q = mcΔT em condições adequadas."
      ],
      "worked": [
        "500 g de água, com c = 4,2 J/(g·°C), aquecidos em 10 °C absorvem aproximadamente 21.000 J."
      ],
      "warnings": [
        "Calor não é uma substância armazenada no corpo, e mudança de fase pode ocorrer sem variação de temperatura."
      ],
      "check": [
        "Explique por que massas diferentes de água exigem energias diferentes para o mesmo ΔT."
      ]
    },
    "Misturas e separação": {
      "theory": [
        "Misturas combinam substâncias sem exigir reação química. Métodos de separação exploram propriedades físicas como tamanho de partículas, densidade, solubilidade e temperatura de ebulição."
      ],
      "worked": [
        "Filtração separa areia suspensa em água; destilação simples pode recuperar água de uma solução de sal."
      ],
      "warnings": [
        "Filtração comum não separa sal dissolvido da água."
      ],
      "check": [
        "Escolha método para separar limalha de ferro e areia: separação magnética."
      ]
    },
    "Átomos e íons": {
      "theory": [
        "Átomos são identificados pelo número de prótons; íons apresentam carga líquida devido à diferença entre prótons e elétrons. Cátions têm carga positiva e ânions, negativa."
      ],
      "worked": [
        "Na neutro possui 11 prótons e 11 elétrons; Na⁺ possui 11 prótons e 10 elétrons."
      ],
      "warnings": [
        "Formar um íon por perda de elétrons não altera o número atômico."
      ],
      "check": [
        "Determine elétrons em Cl⁻, com Z = 17: 18."
      ]
    },
    "Tabela periódica": {
      "theory": [
        "Elementos são organizados por número atômico crescente. Grupos reúnem elementos com propriedades relacionadas; tendências periódicas, como raio atômico e eletronegatividade, dependem da estrutura eletrônica."
      ],
      "worked": [
        "Em um período, o raio atômico geralmente diminui da esquerda para a direita devido ao aumento da carga nuclear efetiva."
      ],
      "warnings": [
        "Tendências periódicas possuem exceções e não substituem análise da propriedade específica."
      ],
      "check": [
        "Compare a posição de sódio e potássio e identifique que pertencem ao mesmo grupo."
      ]
    },
    "Balanceamento químico": {
      "theory": [
        "Uma equação química balanceada conserva o número de átomos de cada elemento. Ajustam-se coeficientes estequiométricos, sem modificar fórmulas das substâncias."
      ],
      "worked": [
        "H₂ + O₂ → H₂O torna-se 2 H₂ + O₂ → 2 H₂O; há quatro H e dois O em cada lado."
      ],
      "warnings": [
        "Alterar índices de uma fórmula muda a identidade química da substância."
      ],
      "check": [
        "Balanceie N₂ + H₂ → NH₃: N₂ + 3 H₂ → 2 NH₃."
      ]
    },
    "Soluções e concentração": {
      "theory": [
        "Concentração expressa quantidade de soluto por uma quantidade de solução. Concentração comum pode ser dada em g/L; molaridade em mol/L. Em diluição sem perda de soluto, C₁V₁ = C₂V₂ para a mesma forma de concentração."
      ],
      "worked": [
        "10 g de soluto em 0,5 L de solução correspondem a 20 g/L. Diluir até 1 L reduz a concentração a 10 g/L."
      ],
      "warnings": [
        "Volume final da solução não é necessariamente a soma exata de volumes dos componentes."
      ],
      "check": [
        "Calcule concentração de 15 g em 0,75 L: 20 g/L."
      ]
    },
    "pH e acidez": {
      "theory": [
        "pH é definido a partir da atividade dos íons hidrogênio; em soluções diluídas, pode ser aproximado por −log₁₀[H⁺]. A escala é logarítmica; neutralidade corresponde a pH 7 aproximadamente a 25 °C."
      ],
      "worked": [
        "Solução de pH 3 tem atividade de H⁺ cerca de dez vezes maior que uma de pH 4."
      ],
      "warnings": [
        "Diferença de uma unidade de pH não significa diferença linear de uma unidade de concentração."
      ],
      "check": [
        "Compare pH 2 e pH 5: a primeira tem atividade de H⁺ mil vezes maior."
      ]
    },
    "Membrana e osmose": {
      "theory": [
        "A membrana celular controla trocas por mecanismos passivos e ativos. Osmose é o movimento líquido de água através de membrana seletivamente permeável devido a diferenças de potencial da água."
      ],
      "worked": [
        "Uma célula animal em meio hipotônico pode ganhar água e inchar; em célula vegetal, a parede contribui para formação de pressão de turgor."
      ],
      "warnings": [
        "Osmose não significa passagem obrigatória do soluto através da membrana."
      ],
      "check": [
        "Preveja o efeito de um meio hipertônico sobre o volume de uma célula animal."
      ]
    },
    "Fotossíntese": {
      "theory": [
        "A fotossíntese converte energia luminosa em energia química. Nas plantas, reações luminosas produzem ATP e NADPH, utilizados na fixação de carbono pelo ciclo de Calvin."
      ],
      "worked": [
        "A água fornece elétrons nas reações luminosas e origina o oxigênio liberado; o carbono dos compostos orgânicos provém do CO₂."
      ],
      "warnings": [
        "Plantas também respiram; fotossíntese não substitui respiração celular."
      ],
      "check": [
        "Diferencie a origem do oxigênio liberado e a origem do carbono fixado."
      ]
    },
    "Genética mendeliana": {
      "theory": [
        "A segregação de alelos durante formação dos gametas explica proporções esperadas em cruzamentos simples. Em um loco com dominância completa, heterozigotos podem apresentar o fenótipo dominante."
      ],
      "worked": [
        "Aa × Aa produz probabilidades genotípicas de 1/4 AA, 1/2 Aa e 1/4 aa; a proporção fenotípica esperada é 3:1."
      ],
      "warnings": [
        "Probabilidade esperada não garante que quatro descendentes reais reproduzam exatamente a proporção."
      ],
      "check": [
        "Em Aa × aa, determine a chance de aa: 1/2."
      ]
    },
    "Ecologia e energia": {
      "theory": [
        "Energia entra em muitos ecossistemas por produtores e flui por níveis tróficos, sendo parte dissipada como calor a cada transferência. Matéria, diferentemente da energia, participa de ciclos biogeoquímicos."
      ],
      "worked": [
        "Capim → gafanhoto → sapo representa fluxo de energia; decompositores atuam sobre matéria orgânica de diferentes níveis."
      ],
      "warnings": [
        "A eficiência trófica varia; não trate a regra aproximada de 10% como constante universal."
      ],
      "check": [
        "Explique por que cadeias alimentares geralmente possuem número limitado de níveis."
      ]
    },
    "Saúde pública e evidências": {
      "theory": [
        "Saúde pública utiliza dados populacionais e intervenções coletivas para prevenir doenças e promover condições de vida. Evidências devem considerar desenho de estudo, denominadores, comparação e vieses."
      ],
      "worked": [
        "Se 50 de 1.000 pessoas apresentam um desfecho, a proporção observada é 5%; comparar grupos exige considerar período e características semelhantes."
      ],
      "warnings": [
        "Uma correlação observacional não comprova automaticamente a eficácia de uma intervenção."
      ],
      "check": [
        "Diferencie uma medida de prevenção coletiva de um tratamento individual."
      ]
    }
  },
  "Educação física": {
    "Práticas corporais e cultura": {
      "theory": [
        "Práticas corporais incluem jogos, esportes, danças, lutas e ginásticas, constituídas historicamente por regras, valores e identidades. Interpretá-las requer observar contexto, participação e significados sociais."
      ],
      "worked": [
        "Uma dança comunitária pode preservar memórias e vínculos sociais, além de envolver coordenação motora e ritmo."
      ],
      "warnings": [
        "Não reduza educação física à competição, desempenho ou gasto calórico."
      ],
      "check": [
        "Analise como uma prática corporal pode favorecer pertencimento e inclusão."
      ]
    },
    "Atividade física e saúde": {
      "theory": [
        "Atividade física compreende movimentos corporais com gasto energético acima do repouso; exercício é uma forma planejada e estruturada de atividade. Saúde também depende de condições sociais, ambientais e psicológicas."
      ],
      "worked": [
        "Caminhar para o trabalho é atividade física; uma sessão planejada de caminhada com duração e objetivo definidos pode constituir exercício."
      ],
      "warnings": [
        "Não atribua saúde exclusivamente a esforço individual: acesso, ambiente e condições de vida interferem."
      ],
      "check": [
        "Diferencie atividade física, exercício e comportamento sedentário."
      ]
    }
  },
  "Filosofia": {
    "Ética e moral": {
      "theory": [
        "Moral reúne valores, normas e práticas de grupos; ética investiga criticamente seus fundamentos e critérios de avaliação. Diferentes teorias podem enfatizar consequências, deveres ou virtudes."
      ],
      "worked": [
        "Uma regra aceita por uma comunidade pode ser questionada eticamente se discriminar pessoas ou contrariar princípios de justiça."
      ],
      "warnings": [
        "A existência de um costume não demonstra que ele seja moralmente justificável."
      ],
      "check": [
        "Identifique um princípio, os sujeitos afetados e possíveis consequências de uma decisão."
      ]
    },
    "Conhecimento e argumentação": {
      "theory": [
        "Argumentos utilizam premissas para sustentar conclusões. Validade dedutiva diz respeito à relação lógica; solidez exige também premissas verdadeiras. Raciocínios indutivos oferecem apoio provável, não garantia."
      ],
      "worked": [
        "Todos os mamíferos são vertebrados; baleias são mamíferos; portanto, baleias são vertebradas. A conclusão decorre das premissas."
      ],
      "warnings": [
        "Uma conclusão verdadeira não torna automaticamente válido qualquer argumento que a sustente."
      ],
      "check": [
        "Identifique premissas e conclusão e verifique se o raciocínio preserva a relação lógica."
      ]
    }
  },
  "Sociologia": {
    "Cultura e sociedade": {
      "theory": [
        "Cultura reúne símbolos, valores, conhecimentos, práticas e significados aprendidos nas relações sociais. Socialização transmite e transforma esses repertórios; diferenças culturais precisam ser interpretadas em contexto."
      ],
      "worked": [
        "Formas de saudação variam entre sociedades e situações, revelando convenções aprendidas, não comportamentos biologicamente fixos."
      ],
      "warnings": [
        "Evite etnocentrismo: julgar práticas alheias exclusivamente pelos padrões do próprio grupo."
      ],
      "check": [
        "Explique como família, escola e meios de comunicação participam da socialização."
      ]
    },
    "Desigualdade social": {
      "theory": [
        "Desigualdade social consiste em diferenças estruturadas de acesso a recursos, oportunidades, reconhecimento e poder. Indicadores econômicos, educacionais e territoriais ajudam a analisar mecanismos de reprodução."
      ],
      "worked": [
        "Dois estudantes podem enfrentar oportunidades distintas por disponibilidade de transporte, internet e tempo de estudo, mesmo com dedicação semelhante."
      ],
      "warnings": [
        "Não confunda diferença individual com desigualdade estrutural nem reduza toda desigualdade à renda."
      ],
      "check": [
        "Relacione acesso a serviços públicos e oportunidades educacionais."
      ]
    }
  },
  "Artes": {
    "Linguagens artísticas": {
      "theory": [
        "Artes mobilizam recursos próprios de cada linguagem, como cor e composição nas artes visuais, ritmo e timbre na música, movimento na dança e ação dramática no teatro. Interpretação combina análise formal e contexto."
      ],
      "worked": [
        "Uma pintura com forte contraste de luz pode dirigir a atenção a uma figura; seu significado depende do conjunto e da situação histórica."
      ],
      "warnings": [
        "Não confunda interpretação fundamentada com preferência pessoal isolada."
      ],
      "check": [
        "Identifique dois recursos expressivos e explique seus efeitos em uma obra."
      ]
    },
    "Arte e identidade": {
      "theory": [
        "Produções artísticas podem construir, preservar e questionar identidades individuais e coletivas. Memória, circulação, autoria e relações de poder influenciam como manifestações são reconhecidas."
      ],
      "worked": [
        "Uma manifestação musical regional pode expressar experiências comunitárias e sofrer transformações ao circular em novos contextos."
      ],
      "warnings": [
        "Não trate identidade cultural como essência imutável ou manifestação homogênea."
      ],
      "check": [
        "Relacione uma prática artística a seu contexto social e à transmissão de memória."
      ]
    }
  },
  "Espanhol": {
    "Leitura e contexto": {
      "theory": [
        "Leitura em espanhol exige identificar tema, gênero, propósito e relações entre ideias. Similaridade com português ajuda em muitos casos, mas falsos amigos devem ser verificados por contexto."
      ],
      "worked": [
        "La mujer está embarazada y espera un bebé: o contexto confirma grávida, não envergonhada. Éxito significa sucesso."
      ],
      "warnings": [
        "Não traduza automaticamente toda palavra semelhante ao português."
      ],
      "check": [
        "Interprete Estoy constipado em contexto de resfriado em variedades que usam esse sentido; reconheça que usos podem variar."
      ]
    },
    "Conectivos e sentido": {
      "theory": [
        "Conectivos espanhóis estabelecem relações discursivas: pero e sin embargo indicam contraste; porque introduz causa; por lo tanto indica consequência ou conclusão."
      ],
      "worked": [
        "Quería salir, pero llovía. No salí porque llovía. Llovía; por lo tanto, me quedé en casa."
      ],
      "warnings": [
        "Não confunda pero (mas) com perro (cachorro)."
      ],
      "check": [
        "Classifique aunque, además e porque: concessão, adição e causa."
      ]
    }
  }
};
