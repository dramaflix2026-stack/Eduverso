import type { DeepChapter } from "./booklet-rich-content";

export const historyEditorial: Record<string, Record<string, DeepChapter>> = {
  "Introdução à História": {
    "Fontes escritas": {
      "theory": [
        "Documentos escritos registram ações, normas, opiniões e relações sociais a partir de condições específicas de produção. A crítica histórica examina autoria, destinatário, finalidade, circulação e contexto, confrontando o documento com outros testemunhos.",
        "Uma fonte escrita precisa ser situada no universo de relações que possibilitou sua produção. Um inventário de bens, por exemplo, informa sobre propriedade e circulação de objetos, mas sua linguagem obedece a procedimentos jurídicos. Cartas privadas podem revelar conflitos familiares que não aparecem nos registros administrativos. Já um jornal representa escolhas de editores, condições técnicas de publicação, interesses comerciais e possíveis pressões políticas. O historiador também considera quem sabia ler e escrever, quem tinha acesso ao papel e quais vozes dependiam de intermediários para chegar ao registro.",
        "Na crítica externa, investigam-se suporte, autoria, datação, integridade e trajetória de preservação. Na crítica interna, examinam-se vocabulário, coerência, finalidade e perspectivas do texto. As duas etapas se complementam: um documento autêntico pode conter informações falsas, exageros ou silêncios deliberados. Uma comparação entre jornais de orientações distintas que cobriram o mesmo protesto permite separar descrições verificáveis de adjetivos e juízos editoriais. A divergência não torna todos os testemunhos inúteis; ajuda a identificar disputas pela interpretação do acontecimento. A conclusão deve indicar quais afirmações são corroboradas e quais permanecem hipotéticas, sem atribuir ao documento uma representatividade que ele não possui."
      ],
      "worked": [
        "Uma lei que proíbe determinada prática demonstra a existência de uma norma, mas não prova cumprimento universal. Registros judiciais e correspondências podem ajudar a avaliar a aplicação."
      ],
      "warnings": [
        "Não trate documento oficial como relato neutro ou espelho integral da sociedade."
      ],
      "check": [
        "Qual a diferença entre norma e prática? A norma prescreve; a prática corresponde ao comportamento efetivo."
      ]
    },
    "Fontes materiais": {
      "theory": [
        "Objetos, construções, ferramentas, vestígios alimentares e paisagens transformadas permitem investigar práticas sociais mesmo quando não existem textos. Arqueologia analisa materiais em relação a sua posição, associação e contexto de deposição.",
        "O estudo da cultura material investiga como pessoas produziram, utilizaram, repararam, trocaram e descartaram objetos. Marcas de desgaste podem revelar formas de uso; resíduos orgânicos ajudam a investigar alimentação; padrões de distribuição espacial contribuem para entender atividades domésticas e produtivas. A composição química de um material pode indicar procedência provável, desde que existam amostras de comparação. O contexto de escavação, entretanto, pode ser alterado por erosão, intervenções posteriores e processos naturais, exigindo cautela na reconstrução da sequência de ocupações.",
        "Em um sítio com camadas sobrepostas, materiais das camadas inferiores tendem a ser mais antigos quando não houve perturbações, mas essa relação precisa ser verificada. Métodos de datação absoluta, como radiocarbono aplicado a materiais orgânicos adequados, complementam a cronologia relativa; não datam automaticamente a fabricação de qualquer objeto associado. Um conjunto de ferramentas encontrado próximo a uma área de descarte pode sugerir uma oficina, mas outras interpretações devem ser testadas mediante resíduos, estruturas e distribuição dos achados. A ausência de tecidos ou madeira não prova que esses materiais eram desconhecidos: condições de umidade, acidez do solo e decomposição afetam a preservação. Assim, a análise arqueológica distingue evidência física, inferência funcional e limites da amostra disponível."
      ],
      "worked": [
        "Fragmentos cerâmicos encontrados junto a restos de alimentos podem indicar técnicas de preparo e consumo; a interpretação depende da estratigrafia e da comparação com outros sítios."
      ],
      "warnings": [
        "Um objeto isolado, sem proveniência conhecida, perde parte de seu valor interpretativo."
      ],
      "check": [
        "Contexto arqueológico ajuda a relacionar artefatos, atividades e cronologia."
      ]
    },
    "Fontes orais": {
      "theory": [
        "Entrevistas, narrativas transmitidas entre gerações e testemunhos permitem investigar experiências, memórias e identidades. A história oral considera condições da entrevista, seleção de lembranças e reconstruções posteriores do passado.",
        "A história oral trabalha tanto com informações sobre acontecimentos quanto com as maneiras pelas quais indivíduos e coletividades atribuem sentido às próprias trajetórias. Uma entrevista é uma situação de produção documental: perguntas, ambiente, relação entre entrevistador e entrevistado, idioma e condições de gravação influenciam o testemunho. A transcrição permite consulta e comparação, mas deve preservar, quando relevantes, pausas, expressões e particularidades de linguagem. Consentimento informado, proteção da privacidade e acordos de acesso são essenciais na organização do acervo.",
        "Imagine uma pesquisa sobre a transformação de um bairro após a instalação de uma indústria. Antigos moradores, funcionários e comerciantes podem relatar vantagens e prejuízos diferentes. A análise pode comparar datas mencionadas com fotografias, registros municipais e jornais, sem exigir que toda lembrança coincida com uma cronologia oficial. Uma lembrança incorreta sobre o ano de um acontecimento pode indicar a associação simbólica entre experiências que ocorreram em momentos próximos. Também importa identificar quem não foi entrevistado e evitar tomar um pequeno conjunto de depoimentos como retrato estatístico de toda a comunidade. A interpretação distingue a reconstrução factual de eventos da investigação dos sentidos que a memória lhes atribui, reconhecendo que ambas são dimensões legítimas do conhecimento histórico."
      ],
      "worked": [
        "Relatos de trabalhadores sobre uma fábrica fechada podem revelar experiências ausentes de atas empresariais. Diferenças entre depoimentos também informam como o acontecimento foi vivido e lembrado."
      ],
      "warnings": [
        "Memória não é gravação literal do passado; sua dimensão subjetiva também é objeto de análise."
      ],
      "check": [
        "Compare testemunhos e documentos sem pressupor superioridade automática de um tipo de fonte."
      ]
    },
    "Tempo cronológico": {
      "theory": [
        "Tempo cronológico organiza acontecimentos por calendários, datas, intervalos e sequências. Sistemas calendáricos variam historicamente; a conversão e a ordenação permitem estabelecer anterioridade, simultaneidade e duração.",
        "A cronologia é uma ferramenta para localizar acontecimentos e medir distâncias temporais. Seu uso exige explicitar o calendário adotado, pois sociedades organizaram anos, meses e ciclos de formas distintas. O calendário gregoriano não foi introduzido simultaneamente em todas as regiões; a conversão de datas antigas precisa considerar as práticas vigentes no lugar estudado. Além de datas precisas, fontes podem registrar intervalos aproximados, estações agrícolas ou anos de reinado. O historiador indica essas incertezas em vez de transformar uma estimativa em certeza.",
        "Para identificar o século de uma data da era comum, divide-se o ano por cem e arredonda-se para cima quando existe resto: 1822 pertence ao século XIX, enquanto 1900 também pertence ao XIX. Para ordenar acontecimentos anteriores à era comum, lembre-se de que valores maiores em a.C. são mais antigos: 500 a.C. antecede 300 a.C. Na comparação entre 2 a.C. e 2 d.C., a inexistência convencional de ano zero produz intervalo de três anos entre datas equivalentes. Uma linha do tempo bem construída diferencia períodos duradouros de acontecimentos pontuais e usa escala proporcional quando pretende comparar durações. Cronologias paralelas ajudam ainda a perceber simultaneidades entre sociedades distantes, sem pressupor contato ou relação causal apenas porque dois eventos ocorreram no mesmo período."
      ],
      "worked": [
        "A passagem de 1789 a 1815 corresponde a 26 anos. O século XIX abrange convencionalmente 1801 a 1900, não 1800 a 1899."
      ],
      "warnings": [
        "Na cronologia histórica usual a.C./d.C., não há ano zero."
      ],
      "check": [
        "O ano de 1500 pertence ao século XV."
      ]
    },
    "Tempo histórico": {
      "theory": [
        "Tempo histórico investiga ritmos e durações de processos sociais. Eventos breves, conjunturas de médio prazo e estruturas de longa duração podem coexistir e transformar-se em velocidades diferentes.",
        "Uma abordagem clássica associada a Fernand Braudel distingue acontecimentos de curta duração, conjunturas e estruturas de longa duração. As escalas não são categorias rígidas: sua utilidade depende da pergunta investigada. Uma eleição pode ser examinada como acontecimento, como parte de uma conjuntura de mobilização política ou em relação a estruturas de desigualdade e instituições que se desenvolveram durante gerações. Mudanças tecnológicas, relações familiares, sistemas de propriedade e práticas culturais não acompanham necessariamente o ritmo das decisões governamentais.",
        "Considere a abolição legal da escravidão no Brasil em 1888. A data constitui uma ruptura jurídica, mas o processo inclui décadas de resistência, ação abolicionista, mudanças legislativas e disputas sobre trabalho. Depois da lei, persistiram obstáculos ao acesso à terra, à educação e a direitos efetivos, embora os libertos construíssem novas estratégias de autonomia. O estudo exige distinguir esses diferentes planos sem negar a importância da mudança legal. A comparação entre o antes e o depois deve explicitar o aspecto observado, pois uma instituição pode mudar rapidamente enquanto práticas sociais permanecem. Ao interpretar uma questão de História, procure identificar se o enunciado trata de um episódio, de uma tendência de médio prazo ou de relações estruturais. Essa escolha orienta a seleção de evidências e impede conclusões causais precipitadas."
      ],
      "worked": [
        "Uma proclamação política ocorre em determinada data, mas a mudança das instituições, das relações de trabalho e dos valores sociais pode prolongar-se por décadas."
      ],
      "warnings": [
        "Não reduza transformação histórica a uma sequência de datas ou a um acontecimento isolado."
      ],
      "check": [
        "A distinção entre evento e processo explica por que rupturas políticas não eliminam imediatamente permanências sociais."
      ]
    },
    "Periodização": {
      "theory": [
        "Periodizar significa construir divisões analíticas do tempo conforme problemas, critérios e tradições historiográficas. A divisão Antiga–Medieval–Moderna–Contemporânea está associada à história europeia e não descreve universalmente todas as sociedades.",
        "Os cortes temporais tornam manejável a investigação de processos extensos. Uma periodização política pode privilegiar mudanças de regime; uma econômica pode destacar formas de produção e circulação; uma cultural pode considerar transformações nas práticas intelectuais. Nenhuma dessas opções esgota a realidade de uma sociedade. Até os limites cronológicos da Idade Média ou da Idade Moderna variam conforme a região e o fenômeno estudado. Marcos como a queda de Constantinopla ou a expansão marítima europeia são úteis para certas perguntas, mas não indicam que todas as estruturas mudaram naquele instante.",
        "No Brasil, a divisão entre Colônia, Império e República enfatiza formas de organização política. Para investigar a escravidão, porém, um recorte que atravesse 1822 pode ser mais produtivo, pois a independência não extinguiu essa instituição. Uma história das populações indígenas precisa considerar temporalidades anteriores e posteriores à chegada europeia e reconhecer formas próprias de transmissão do passado. Em uma atividade comparativa, construa duas periodizações do mesmo território: uma baseada na mudança das instituições estatais e outra nas relações de trabalho. Identifique datas que coincidem, limites que divergem e evidências que sustentam cada escolha. O resultado mostra que os períodos são instrumentos argumentativos: permitem organizar continuidades e rupturas, mas devem permanecer abertos à revisão quando novas perguntas exigirem outro recorte."
      ],
      "worked": [
        "1453 pode servir como marco convencional em determinadas narrativas europeias, enquanto processos africanos e americanos exigem cronologias adequadas às suas próprias dinâmicas."
      ],
      "warnings": [
        "Marcos convencionais não representam mudanças simultâneas em todo o mundo."
      ],
      "check": [
        "Uma periodização deve explicitar os critérios e o recorte espacial adotados."
      ]
    },
    "Historiografia": {
      "theory": [
        "Historiografia estuda a produção do conhecimento histórico, incluindo métodos, debates, conceitos e interpretações formuladas por historiadores. Novas fontes e questões podem alterar explicações sem que toda interpretação seja igualmente sustentada.",
        "Historiadores trabalham com problemas de pesquisa formulados no presente e com vestígios produzidos em contextos passados. A seleção de fontes e conceitos depende da pergunta, do recorte e das tradições metodológicas. Uma investigação de história econômica pode utilizar séries de preços e registros comerciais; a história social pode estudar associações, conflitos de trabalho e trajetórias coletivas; a história cultural pode investigar representações, rituais e práticas de leitura. Essas abordagens não são necessariamente incompatíveis e podem contribuir para uma explicação mais abrangente.",
        "Para comparar dois textos historiográficos sobre uma revolta, identifique primeiro a tese de cada autor. Em seguida, verifique o tipo de documentação mobilizada, os grupos sociais considerados e a relação entre evidências e argumentos. Um estudo concentrado em correspondência governamental pode explicar estratégias repressivas, enquanto outro baseado em petições e processos judiciais pode revelar reivindicações dos participantes. O desacordo entre interpretações deve ser examinado por critérios verificáveis, como consistência documental, tratamento de contraexemplos e adequação do conceito ao contexto. A escrita histórica não se confunde com simples opinião nem com reprodução automática de documentos. Ela constrói explicações justificadas, sujeitas a crítica pública e revisão. Uma boa resposta escolar pode reconhecer múltiplas interpretações, desde que apresente os fundamentos e limites de cada uma."
      ],
      "worked": [
        "Uma interpretação centrada em governantes pode ser complementada por estudos sobre trabalhadores, mulheres e populações marginalizadas, apoiados em conjuntos documentais diferentes."
      ],
      "warnings": [
        "Revisão historiográfica fundamentada não é invenção arbitrária do passado."
      ],
      "check": [
        "Divergências entre historiadores devem ser analisadas em relação a evidências e métodos."
      ]
    },
    "Anacronismo": {
      "theory": [
        "Anacronismo ocorre quando categorias, práticas ou valores de um contexto são projetados inadequadamente sobre outro. Conceitos contemporâneos podem ser instrumentos analíticos desde que suas limitações e diferenças históricas sejam explicitadas.",
        "Palavras utilizadas em diferentes épocas nem sempre conservam o mesmo sentido. Cidadania, liberdade, nação e trabalho podem designar relações distintas das atuais, de acordo com instituições, hierarquias e práticas de cada sociedade. Ao interpretar um texto antigo, investigue tanto o significado histórico dos termos quanto a função analítica dos conceitos empregados pelo pesquisador. Não é necessário abandonar todo vocabulário contemporâneo, mas é indispensável declarar os limites de sua aplicação e não supor que os agentes pensavam com categorias que desconheciam.",
        "Uma comparação entre a escravidão em sociedades antigas e a escravidão colonial atlântica pode identificar relações de coerção, propriedade e dependência, mas precisa distinguir critérios de escravização, formas de comércio, organização jurídica e processos de racialização. Sem essas diferenças, uma semelhança superficial obscurece o funcionamento específico de cada sistema. Também é possível avaliar criticamente a violência de uma prática histórica sem atribuir aos participantes instituições inexistentes em sua época. Em exercícios, desconfie de enunciados que descrevem sociedades medievais com sistemas partidários contemporâneos ou atribuem identidades nacionais atuais a comunidades de períodos anteriores à formação desses Estados. A solução consiste em reconstruir o contexto, comparar os sentidos e explicar por que determinada classificação é inadequada. Isso permite formular juízos fundamentados sem apagar as particularidades históricas."
      ],
      "worked": [
        "Chamar a democracia ateniense de democracia representativa universal ignora diferenças decisivas de participação, cidadania e instituições."
      ],
      "warnings": [
        "Contextualizar práticas passadas não exige justificar moralmente seus efeitos."
      ],
      "check": [
        "Evite atribuir aos agentes históricos conhecimentos e instituições que ainda não existiam."
      ]
    },
    "Permanências e rupturas": {
      "theory": [
        "Mudanças históricas combinam transformações e continuidades. É necessário especificar o aspecto analisado: instituições políticas podem mudar enquanto hierarquias econômicas ou culturais persistem.",
        "Uma ruptura caracteriza transformação significativa em determinado conjunto de relações, enquanto uma permanência indica a continuidade de práticas, instituições ou padrões apesar de outras mudanças. Ambas dependem da escala temporal e do objeto investigado. Uma nova Constituição pode alterar a distribuição formal de poderes sem modificar imediatamente hábitos políticos, relações econômicas ou desigualdades regionais. Por outro lado, práticas sociais podem mudar progressivamente antes que uma lei reconheça a transformação. O estudo histórico precisa evitar a ideia de que toda mudança deriva exclusivamente de decisões estatais.",
        "A passagem do Império para a República no Brasil em 1889 oferece um exercício de análise. A substituição da monarquia por um regime republicano alterou a chefia de Estado e abriu caminho para novas instituições. Entretanto, a concentração fundiária, desigualdades herdadas da escravidão e redes locais de poder continuaram influenciando a sociedade. A identificação dessas permanências não significa que a ruptura institucional tenha sido irrelevante. Construa uma tabela com três dimensões, política, economia e relações sociais, e compare evidências anteriores e posteriores ao marco escolhido. Em cada dimensão, indique o que se transformou, o que persistiu e por que a mudança ocorreu em ritmos diferentes. Essa abordagem permite analisar processos sem reduzir a história a uma sucessão de governos ou a uma narrativa de progresso inevitável."
      ],
      "worked": [
        "A Independência do Brasil modificou a relação política com Portugal, mas manteve a escravidão e importantes estruturas sociais do período colonial."
      ],
      "warnings": [
        "Não interprete ruptura como transformação total e instantânea."
      ],
      "check": [
        "A análise deve comparar condições anteriores e posteriores em dimensões distintas."
      ]
    },
    "Sujeitos históricos": {
      "theory": [
        "Sujeitos históricos são indivíduos, grupos e coletividades cujas ações e relações participam dos processos sociais. Sua capacidade de atuação depende de condições materiais, instituições e relações de poder.",
        "A ação histórica é distribuída entre indivíduos, coletividades e instituições, em condições materiais e políticas que não foram escolhidas livremente por todos. Grupos com menor poder formal também produzem transformações ao negociar, resistir, criar redes de solidariedade e formular demandas. Investigar essas ações requer fontes que registrem diferentes posições sociais: processos judiciais, petições, correspondências, relatos, fotografias e vestígios materiais. A ausência de assinatura em um documento não implica ausência de participação no processo que o originou.",
        "No estudo da abolição da escravidão, uma narrativa limitada às autoridades legislativas deixaria de explicar fugas, formação de quilombos, ações judiciais de liberdade, mobilização de associações e circulação de ideias na imprensa. Considerar essas iniciativas amplia a compreensão causal do processo sem negar a importância das decisões institucionais. Em um movimento coletivo, também é necessário reconhecer conflitos internos e objetivos divergentes, pois trabalhadores, mulheres ou povos indígenas não formam blocos homogêneos. Para analisar uma fonte, pergunte quais participantes são nomeados, quais aparecem apenas por categorias genéricas, quais puderam registrar sua experiência e quem controlava a preservação dos registros. A comparação dessas posições ajuda a reconstruir margens de ação e restrições. A história dos sujeitos relaciona escolhas individuais, mobilizações coletivas e estruturas sociais, evitando tanto o culto exclusivo a grandes personagens quanto a ideia de que as pessoas são inteiramente passivas."
      ],
      "worked": [
        "Greves, associações e redes de solidariedade mostram trabalhadores como agentes históricos, não somente receptores de decisões governamentais."
      ],
      "warnings": [
        "Reconhecer agência não significa supor que todos tenham igual poder ou liberdade de ação."
      ],
      "check": [
        "A história social amplia a investigação para além de governantes e elites."
      ]
    }
  },
  "Pré-História": {
    "Evolução humana": {
      "theory": [
        "Evolução humana é processo ramificado de mudanças em populações de hominínios, investigado por fósseis, arqueologia e genética. Homo sapiens surgiu na África e compartilha ancestrais com outras linhagens de primatas; diferentes espécies humanas coexistiram em certos períodos.",
        "A evolução dos hominínios é investigada mediante fósseis, ferramentas, análises genéticas e reconstruções ambientais. As características que distinguem diferentes linhagens surgiram em combinações e momentos variados: o bipedalismo antecedeu o grande aumento do volume cerebral observado em parte do gênero Homo. Homo sapiens surgiu na África há cerca de trezentos mil anos, segundo evidências fósseis atualmente conhecidas, e posteriormente se dispersou por diferentes continentes. A coexistência de populações de neandertais, denisovanos e sapiens e os vestígios genéticos de cruzamentos entre algumas dessas populações mostram que a evolução não seguiu uma linha simples.",
        "Uma comparação entre ossos da pelve, marcas de inserção muscular e proporções dos membros pode sustentar hipóteses sobre locomoção, mas um único fragmento não revela automaticamente o conjunto de comportamentos de uma espécie. Ferramentas de pedra registram conhecimentos técnicos, embora nem sempre seja possível determinar qual população as fabricou. A datação depende do material disponível e do contexto geológico. Em uma atividade, organize as evidências em três conjuntos: fósseis para características anatômicas, artefatos para práticas técnicas e DNA para relações populacionais. Explique o alcance e as limitações de cada conjunto. A evolução é ramificada e resulta de processos biológicos e ambientais; não deve ser descrita como uma marcha predeterminada em direção à humanidade atual."
      ],
      "worked": [
        "Fósseis com combinações de características anatômicas e evidências de cruzamento entre algumas linhagens mostram que a história humana não é uma escada linear."
      ],
      "warnings": [
        "Seres humanos não descendem dos chimpanzés atuais; ambos compartilham ancestrais."
      ],
      "check": [
        "A evolução não possui finalidade predeterminada de produzir a espécie humana."
      ]
    },
    "Paleolítico": {
      "theory": [
        "Paleolítico é uma categoria arqueológica associada a tradições de instrumentos de pedra e modos de vida geralmente baseados em caça, coleta e outras estratégias de subsistência. Seus limites e características variam por região.",
        "O Paleolítico abrange um período muito extenso, convencionalmente associado à produção de ferramentas de pedra lascada. Seus limites variam conforme as tradições arqueológicas e regiões. Populações que viviam da obtenção de recursos silvestres desenvolveram conhecimentos sobre ciclos de plantas, deslocamentos animais, disponibilidade de água e transformação de matérias-primas. Mobilidade não significa ausência de organização territorial: deslocamentos podiam seguir circuitos sazonais, com retorno a locais conhecidos. Redes de troca e transmissão de técnicas também integravam grupos humanos dispersos.",
        "Os instrumentos líticos eram produzidos pela remoção controlada de lascas de um núcleo, permitindo obter bordas cortantes e diferentes formatos. Marcas microscópicas de uso podem ajudar a identificar atividades como processamento de peles, madeira ou alimentos, mas a função não deve ser inferida apenas pela aparência do instrumento. Restos de fauna, fogueiras e distribuição espacial de objetos permitem estudar ocupações quando a preservação é favorável. Em uma questão aplicada, imagine dois acampamentos com espécies animais de estações diferentes e ferramentas semelhantes. Uma hipótese é a utilização sazonal do território, que deve ser avaliada com datação e outras evidências antes de ser aceita. A diversidade de estratégias ambientais impede descrever todos os grupos paleolíticos como se partilhassem uma única forma de vida ou uma organização social invariável."
      ],
      "worked": [
        "Grupos móveis podiam explorar recursos sazonais, produzir instrumentos especializados e estabelecer redes sociais, sem agricultura sistemática."
      ],
      "warnings": [
        "Caçadores-coletores não constituem sociedades uniformes ou necessariamente desprovidas de organização complexa."
      ],
      "check": [
        "Tecnologia lítica e contexto arqueológico ajudam a caracterizar tradições paleolíticas."
      ]
    },
    "Arte rupestre": {
      "theory": [
        "Arte rupestre inclui pinturas, gravuras e outras intervenções em superfícies rochosas. Motivos, técnicas, sobreposições e contextos permitem investigar práticas simbólicas, mas os significados originais nem sempre podem ser recuperados.",
        "A arte rupestre compreende pinturas, gravuras e outras marcas intencionais realizadas sobre suportes rochosos. Seu estudo considera técnicas, pigmentos, localização, sobreposições, conservação e relação com outras evidências arqueológicas. Pigmentos minerais, como ocres, podiam ser preparados de diferentes maneiras; incisões e picoteamento produziam marcas por alteração física da superfície. A distribuição de figuras em abrigos e paredões mostra escolhas espaciais que podem relacionar-se a deslocamentos, práticas coletivas e significados culturais.",
        "A interpretação de representações de animais, figuras humanas e padrões geométricos é complexa. Uma cena com animais não prova automaticamente a realização de um ritual de caça nem descreve necessariamente um episódio observado. A análise deve examinar associações recorrentes, contexto ambiental e possíveis analogias etnográficas, deixando claro que analogias são hipóteses e não traduções diretas de símbolos antigos. No Brasil, os sítios da Serra da Capivara, no Piauí, exemplificam a importância da preservação de conjuntos rupestres e de pesquisas interdisciplinares. Uma atividade útil consiste em distinguir a descrição observável de uma imagem, como quantidade de figuras e posição relativa, da interpretação sobre sua função. Datações também devem especificar se incidem sobre o pigmento, depósitos associados ou outros materiais. Essa separação protege contra atribuições culturais ou cronológicas sem sustentação e destaca o valor do patrimônio arqueológico."
      ],
      "worked": [
        "Painéis com animais e figuras humanas podem apresentar diferentes fases de produção; pigmentos, estratigrafia e comparação contextual auxiliam a investigação."
      ],
      "warnings": [
        "Não atribua automaticamente a todas as imagens uma finalidade religiosa ou de registro de caça."
      ],
      "check": [
        "A interpretação deve distinguir evidência material de hipótese sobre significado."
      ]
    },
    "Domínio do fogo": {
      "theory": [
        "O uso controlado do fogo envolveu aprendizagem social e mudanças nas práticas de alimentação, proteção, aquecimento e organização de espaços. Evidências arqueológicas incluem sedimentos aquecidos, carvões e restos queimados em contextos interpretáveis.",
        "O aproveitamento do fogo ocorreu em um processo longo, cuja cronologia é investigada por materiais queimados, sedimentos aquecidos e estruturas identificadas como possíveis fogueiras. A presença de carvão em um sítio não basta para demonstrar controle humano, porque incêndios naturais e transporte de materiais também podem produzir vestígios semelhantes. Evidências de combustão recorrente em áreas de ocupação, associadas a artefatos e restos alimentares, fortalecem hipóteses sobre uso intencional. O grau de controle e as formas de obtenção do fogo variaram ao longo do tempo.",
        "O aquecimento ampliou possibilidades de ocupação em ambientes frios, e a iluminação tornou possíveis determinadas atividades após o anoitecer. O cozimento modifica propriedades físicas e químicas dos alimentos, podendo facilitar mastigação e digestão de alguns recursos. A fogueira também organiza o espaço: distribuição de ossos, lascas e cinzas pode indicar áreas de processamento, descanso ou descarte. Em um exercício arqueológico, compare um depósito de carvão espalhado por uma camada natural com uma concentração de sedimentos queimados junto a instrumentos e restos de alimentos. O segundo caso sustenta melhor a hipótese de atividade humana, embora ainda exija exame estratigráfico. Evite atribuir toda mudança biológica ou social a uma única inovação. O uso do fogo interagiu com conhecimentos ecológicos, mobilidade, alimentação e tecnologias de diferentes populações."
      ],
      "worked": [
        "Uma concentração de cinzas e ossos queimados associada a ocupação humana pode apoiar a hipótese de uso de fogueira, desde que incêndios naturais e outros fatores sejam considerados."
      ],
      "warnings": [
        "Não existe uma data única incontroversa para todas as etapas de controle do fogo."
      ],
      "check": [
        "Uso ocasional e produção ou manutenção habitual do fogo são fenômenos distintos."
      ]
    },
    "Migrações humanas": {
      "theory": [
        "Dispersões humanas ocorreram em múltiplas ondas, influenciadas por ambientes, recursos, demografia e tecnologias. Fósseis, artefatos e genética populacional ajudam a reconstruir trajetórias, que permanecem sujeitas a revisão.",
        "A dispersão humana envolve deslocamentos, estabelecimento de populações, contatos e, em alguns casos, cruzamentos entre grupos anteriormente separados. As evidências combinam datação de fósseis e sítios arqueológicos, comparação genética e reconstrução de ambientes antigos. Oscilações climáticas modificaram disponibilidade de água e alimentos, enquanto variações do nível do mar abriram ou fecharam corredores e alteraram linhas costeiras. Rotas preservadas na paisagem atual nem sempre correspondem às condições enfrentadas pelas populações antigas.",
        "Para Homo sapiens, a origem africana e as dispersões posteriores são sustentadas por diferentes classes de evidência. Houve mais de um movimento populacional, com histórias regionais complexas. Dados genéticos podem apontar relações de ancestralidade, mas não determinam isoladamente a língua, a identidade cultural ou a tecnologia de cada comunidade. Sítios arqueológicos fornecem evidências locais de ocupação, enquanto modelos paleoclimáticos ajudam a avaliar trajetos plausíveis. Em uma atividade, suponha que dois sítios de regiões diferentes apresentem artefatos semelhantes, porém idades distintas. A semelhança não demonstra uma migração direta: podem existir circulação de ideias, convergência tecnológica ou conexões intermediárias ainda desconhecidas. Formule hipóteses alternativas e indique quais dados permitiriam discriminá-las. O povoamento de territórios deve ser compreendido como processo plural, não como uma expedição única nem como sequência linear de substituição de povos."
      ],
      "worked": [
        "Mudanças no nível do mar alteraram conexões terrestres e rotas costeiras, influenciando possibilidades de deslocamento em diferentes períodos."
      ],
      "warnings": [
        "Não represente todas as migrações como uma única marcha linear ou uniforme."
      ],
      "check": [
        "As rotas inferidas dependem da combinação de evidências de diferentes disciplinas."
      ]
    },
    "Neolítico": {
      "theory": [
        "Neolítico designa conjuntos regionais de transformações que podem incluir agricultura, domesticação, maior sedentarismo, cerâmica e técnicas específicas de pedra. Esses elementos não apareceram simultaneamente em todos os lugares.",
        "O termo Neolítico foi criado para classificar transformações arqueológicas que, em diversas regiões, incluem técnicas de pedra polida, cultivo, domesticação animal e estabelecimento de aldeias. Esses elementos não surgiram necessariamente ao mesmo tempo. Há registros de sedentarização parcial anterior à agricultura e de comunidades que mantiveram elevada mobilidade mesmo após adotar práticas produtivas. No sudoeste da Ásia, no leste asiático e nas Américas, plantas e animais distintos foram domesticados em trajetórias regionais que não obedeceram a um calendário universal.",
        "A domesticação envolve mudanças nas populações de organismos ao longo de gerações, relacionadas a seleção, manejo e reprodução sob influência humana. Sementes, restos de animais, estruturas de armazenamento e instrumentos agrícolas ajudam a investigar essas transformações. A produção regular de alimentos favoreceu, em muitos contextos, crescimento populacional e investimentos em construções, mas também podia ampliar dependência de determinadas culturas e exposição a doenças. Imagine um sítio com casas permanentes, depósitos de sementes e espécies silvestres ainda abundantes. Esse conjunto sugere combinação de cultivo, coleta e outras atividades, e não substituição instantânea de um sistema pelo outro. Compare os materiais de diferentes camadas para identificar continuidade e mudança. O estudo do Neolítico exige reconhecer adaptações locais e evitar tratar a agricultura como etapa obrigatória ou superior em todas as sociedades."
      ],
      "worked": [
        "Comunidades agrícolas podiam estabelecer assentamentos duradouros e armazenar alimentos, enquanto outras mantinham mobilidade ou combinavam cultivo e coleta."
      ],
      "warnings": [
        "O Neolítico não constitui etapa universal obrigatória de todas as sociedades."
      ],
      "check": [
        "Agricultura e sedentarismo são relacionados, mas um não implica automaticamente o outro."
      ]
    },
    "Revolução agrícola": {
      "theory": [
        "A domesticação de plantas e animais modificou relações entre pessoas, paisagens e recursos. O processo ocorreu independentemente em diferentes regiões e foi gradual, com consequências demográficas, alimentares e sociais variadas.",
        "A expressão revolução agrícola designa mudanças de longa duração na relação entre comunidades humanas e recursos alimentares. Em diferentes contextos, a seleção de plantas, o manejo de animais, a construção de estruturas de armazenamento e o conhecimento dos ciclos ambientais transformaram formas de subsistência. O processo podia envolver experimentação gradual, retornos a práticas anteriores e coexistência entre produção e obtenção de alimentos silvestres. Cultivos dependiam de condições de solo, água, clima e organização do trabalho, produzindo resultados variados.",
        "Quando a produção gera excedentes armazenáveis, torna-se possível sustentar pessoas dedicadas a atividades não diretamente agrícolas durante determinados períodos. Contudo, excedente não implica automaticamente desigualdade ou Estado: importa examinar quem controla depósitos, como alimentos circulam e quais regras organizam distribuição e acesso. Uma aldeia com estoques comunitários pode apresentar arranjos diferentes de outra em que determinados grupos controlam reservas. O aumento da população e a concentração de moradias também podem intensificar disputas, doenças e pressão sobre recursos. Em uma questão, relacione a construção de silos a estratégias de enfrentamento da sazonalidade e depois examine suas implicações sociais usando outras evidências, como diferenças entre habitações. Não conclua pela existência de elites apenas pela presença de agricultura. A análise histórica conecta inovação técnica, relações de trabalho e instituições sem estabelecer uma cadeia causal inevitável."
      ],
      "worked": [
        "O cultivo de cereais em partes do sudoeste asiático e a domesticação de espécies nas Américas mostram centros e trajetórias distintos de produção alimentar."
      ],
      "warnings": [
        "Agricultura não melhorou necessariamente a nutrição ou reduziu trabalho em todos os contextos."
      ],
      "check": [
        "Excedentes podem favorecer armazenamento e especialização, sem determinar sozinhos hierarquias políticas."
      ]
    },
    "Cerâmica": {
      "theory": [
        "Cerâmica resulta da modelagem e queima de materiais argilosos. Formas, decoração, técnicas e resíduos preservados permitem investigar armazenamento, alimentação, intercâmbios e tradições técnicas.",
        "A fabricação de cerâmica envolve seleção e preparação de argila, modelagem, secagem e queima. A incorporação de materiais não plásticos pode alterar propriedades da pasta, enquanto temperatura e condições de combustão influenciam resistência e coloração. Formatos, espessura e tratamentos de superfície relacionam-se a usos possíveis, como armazenar líquidos, preparar alimentos ou transportar produtos. Decorações também podem expressar tradições técnicas, preferências estéticas e relações sociais, mas sem contexto não identificam automaticamente grupos étnicos.",
        "Embora a cerâmica frequentemente apareça associada a aldeias agrícolas, existem tradições cerâmicas entre populações que exploravam recursos silvestres. Seu surgimento, portanto, não deve ser utilizado isoladamente para classificar um modo de subsistência. Fragmentos preservados permitem investigar técnicas por comparação de perfis, análise de composição e exame de resíduos. Em um sítio, vasos de paredes espessas com marcas de calor e recipientes de boca estreita sem essas marcas podem sugerir usos distintos: preparo de alimentos e armazenamento, respectivamente. A interpretação se fortalece pela presença de resíduos, desgaste e posição dos achados. Para comparar dois conjuntos, observe características técnicas antes de concluir que houve comércio ou migração; formas semelhantes podem resultar de soluções independentes para problemas semelhantes. O valor histórico da cerâmica está em conectar materiais, práticas cotidianas, redes de circulação e processos de transmissão de conhecimentos."
      ],
      "worked": [
        "Análise de resíduos orgânicos em um recipiente pode apoiar interpretações sobre seu uso; padrões de decoração ajudam a comparar conjuntos arqueológicos."
      ],
      "warnings": [
        "Cerâmica não é prova automática de agricultura; há sociedades caçadoras-coletoras que a produziram."
      ],
      "check": [
        "O contexto e a função de um recipiente não podem ser deduzidos apenas de sua aparência."
      ]
    },
    "Metalurgia": {
      "theory": [
        "Metalurgia abrange técnicas de extração, transformação e utilização de metais. A adoção de cobre, bronze e ferro variou regionalmente, envolvendo conhecimentos, matérias-primas, redes comerciais e organização do trabalho.",
        "A metalurgia reúne conhecimentos relacionados à obtenção, transformação e combinação de metais. O trabalho de metais encontrados em estado nativo difere da extração de metal a partir de minérios, que exige processos específicos. Ligas como bronze, em muitos contextos produzido com cobre e estanho, possuem propriedades dependentes da composição e das técnicas empregadas. A produção de ferro também assumiu formas variadas, com diferentes tecnologias de redução e trabalho mecânico. Essas inovações se disseminaram de maneira desigual, conforme recursos, intercâmbios e necessidades locais.",
        "A classificação em Idades do Cobre, Bronze e Ferro foi desenvolvida para organizar determinados registros arqueológicos, não constituindo uma sequência universal. Instrumentos de pedra continuaram a ser usados ao lado de objetos metálicos, pois custo, disponibilidade e propriedades determinavam escolhas. Uma oficina pode ser reconhecida por escórias, restos de minério, moldes e estruturas térmicas, enquanto a procedência de metais pode ser investigada mediante análises especializadas e comparação regional. Em uma atividade, considere uma comunidade sem jazidas locais que possui objetos de bronze. Uma possibilidade é a circulação de matérias-primas ou produtos acabados; outra é o reaproveitamento de metais importados. Para distinguir essas hipóteses, examine resíduos de produção e redes de contato. A inovação metalúrgica pode relacionar-se a especialização e prestígio, mas esses efeitos precisam ser demonstrados em cada contexto, não presumidos."
      ],
      "worked": [
        "Bronze, geralmente liga de cobre e estanho, podia depender de redes de obtenção de matérias-primas distantes. Objetos metálicos coexistiam com ferramentas de pedra e outros materiais."
      ],
      "warnings": [
        "As chamadas idades dos metais não ocorreram na mesma sequência ou data em todas as sociedades."
      ],
      "check": [
        "Tecnologia metalúrgica deve ser relacionada à disponibilidade de recursos e ao contexto social."
      ]
    },
    "Primeiros centros urbanos": {
      "theory": [
        "Urbanização antiga envolveu concentração populacional, especialização do trabalho, infraestrutura e organização de trocas e instituições em diferentes combinações. Cidades surgiram por processos regionais variados.",
        "O surgimento de centros urbanos está associado a diferentes combinações de densidade populacional, especialização de atividades, circulação de recursos, administração e organização do espaço. Em regiões como a Mesopotâmia, alguns assentamentos se expandiram e adquiriram funções administrativas, religiosas e econômicas que ultrapassavam a escala das aldeias vizinhas. Outros processos de urbanização ocorreram em trajetórias próprias na Ásia, África e Américas. Não existe uma única lista de características obrigatórias capaz de descrever todas as cidades antigas.",
        "A investigação arqueológica utiliza arquitetura, redes de ruas, depósitos, oficinas, sistemas de abastecimento e diferenças entre áreas residenciais. Registros administrativos, quando disponíveis, permitem examinar tributação, distribuição e relações de trabalho. Um edifício de grandes dimensões indica capacidade de mobilizar recursos, mas sua função política ou religiosa deve ser avaliada por outros vestígios. Em uma questão aplicada, imagine um assentamento com moradias concentradas, oficinas especializadas e materiais trazidos de regiões distantes. Esses elementos sugerem integração econômica e diferenciação de atividades, sem comprovar isoladamente a existência de um Estado centralizado. A presença de áreas monumentais e registros administrativos poderia reforçar essa hipótese. Compare também a cidade com seu entorno rural, pois abastecimento e circulação conectam espaços urbanos a territórios produtivos. A formação de cidades foi um processo relacional e heterogêneo, não uma etapa inevitável de todas as sociedades."
      ],
      "worked": [
        "Uruk, na Mesopotâmia, exemplifica crescimento urbano associado a administração, produção e redes de circulação, sem representar modelo obrigatório para todas as primeiras cidades."
      ],
      "warnings": [
        "Um assentamento grande não é necessariamente cidade segundo todos os critérios arqueológicos."
      ],
      "check": [
        "Urbanização e formação estatal podem relacionar-se, mas não são conceitos idênticos."
      ]
    }
  },
  "História Medieval": {
    "Queda do Ocidente romano": {
      "theory": [
        "A deposição de Rômulo Augústulo em 476 é marco convencional do fim do Império Romano do Ocidente. Fragmentação política resultou de processos prolongados que envolveram conflitos, pressões fiscais, relações com grupos migrantes e reorganizações militares e administrativas.",
        "Durante os séculos IV e V, a administração imperial enfrentou dificuldades de financiamento, disputas sucessórias e transformações na composição dos exércitos. A divisão administrativa do Império e a perda de territórios tributários reduziram recursos disponíveis no Ocidente. A instalação de grupos germânicos em território romano ocorreu tanto por acordos com autoridades imperiais quanto por conflitos e deslocamentos forçados. A tomada de Cartago pelos vândalos em 439, por exemplo, comprometeu o controle ocidental de uma importante região produtora e tributária. Não se trata de uma oposição simples entre uma sociedade romana estável e invasores externos.",
        "Para analisar as consequências de 476, compare a autoridade política central com as instituições locais. O poder imperial ocidental deixou de funcionar como anteriormente, mas cidades, bispados, práticas jurídicas, propriedades rurais e a língua latina continuaram presentes em diferentes graus. A administração oriental permaneceu ativa, o que impede falar no fim de todo o Império Romano naquele ano. Em uma questão sobre transição para a Idade Média, identifique evidências de desarticulação fiscal e militar e, separadamente, de continuidade cultural. O conceito de transformação permite explicar as diferenças regionais sem supor que a deposição de um governante tenha produzido uma mudança social uniforme."
      ],
      "worked": [
        "Reinos sucessores preservaram e transformaram práticas romanas, enquanto o Império Romano do Oriente continuou existindo. A data marca mudança política, não desaparecimento instantâneo da cultura romana."
      ],
      "warnings": [
        "Evite explicar a transformação por uma única invasão ou causa moral."
      ],
      "check": [
        "O fim do poder imperial ocidental não encerrou a história do Império Romano oriental."
      ]
    },
    "Reinos germânicos": {
      "theory": [
        "Grupos como visigodos, ostrogodos, francos e lombardos estabeleceram reinos em antigos territórios ocidentais romanos. Instituições, leis, religião e relações com populações locais combinaram tradições diversas.",
        "Os reinos estabelecidos no Ocidente combinaram aristocracias militares, populações de tradição romana e estruturas eclesiásticas. A administração de territórios exigia arrecadação, negociação com elites locais e regras de sucessão. Em alguns contextos foram registrados códigos legais que distinguiam tradições jurídicas ou procuravam integrá-las. A conversão de governantes ao cristianismo niceno favoreceu alianças com autoridades episcopais, embora os processos de cristianização fossem mais amplos e graduais do que a escolha religiosa de um rei.",
        "Entre os francos, Clóvis consolidou a dinastia merovíngia e construiu relações com setores da Igreja. Posteriormente, a ascensão carolíngia reorganizou o poder, e Carlos Magno utilizou agentes, assembleias e redes religiosas para administrar domínios extensos. A divisão formalizada pelo Tratado de Verdun em 843 exemplifica tensões sucessórias e a dificuldade de manter unidade territorial. Compare um texto legal de origem romana com uma norma de um reino sucessor: semelhanças de vocabulário podem indicar apropriação institucional, enquanto diferenças revelam novas relações de autoridade. Evite interpretar esses reinos como Estados nacionais modernos. Suas fronteiras, fidelidades políticas e identidades eram historicamente distintas das nacionalidades contemporâneas."
      ],
      "worked": [
        "O reino franco consolidou poder por alianças, conquistas e relações com instituições cristãs; em 800, Carlos Magno recebeu o título imperial no Ocidente."
      ],
      "warnings": [
        "Germânicos não constituíam uma população politicamente uniforme."
      ],
      "check": [
        "A continuidade de elementos romanos e sua adaptação são centrais para entender esses reinos."
      ]
    },
    "Império Bizantino": {
      "theory": [
        "O chamado Império Bizantino foi a continuidade do Império Romano do Oriente, com capital em Constantinopla. Grego, cristianismo oriental, administração imperial e redes comerciais foram importantes em sua longa trajetória.",
        "Constantinopla ocupava posição estratégica entre o Mediterrâneo e o mar Negro, favorecendo arrecadação, intercâmbio comercial e circulação de pessoas. A autoridade imperial apoiava-se em estruturas fiscais, administração urbana, forças militares e relações com instituições religiosas. A tradição jurídica romana permaneceu importante, enquanto o grego ganhou predominância na administração. Ao longo de sua história, o império perdeu e recuperou territórios em conflitos com diversos poderes, adaptando formas de defesa e governo a situações regionais.",
        "A controvérsia iconoclasta dos séculos VIII e IX demonstra que imagens religiosas também mobilizavam disputas teológicas e políticas. Em 1054, conflitos entre representantes das igrejas de Roma e Constantinopla tornaram-se marco convencional de um afastamento gradual. A conquista de Constantinopla por cruzados em 1204 desorganizou o poder imperial, restaurado na cidade em 1261; a conquista otomana de 1453 encerrou essa trajetória política. Compare a compilação jurídica de Justiniano com essas mudanças posteriores: continuidade de uma tradição não significa imobilidade institucional. Uma questão sobre identidade bizantina deve considerar que seus habitantes se reconheciam como romanos, e que o termo Bizantino é uma denominação historiográfica posterior."
      ],
      "worked": [
        "Justiniano, no século VI, promoveu campanhas territoriais e compilação jurídica. O Corpus Juris Civilis influenciou tradições jurídicas posteriores."
      ],
      "warnings": [
        "Bizantino é denominação historiográfica posterior; seus habitantes podiam identificar-se como romanos."
      ],
      "check": [
        "Constantinopla foi conquistada pelo Império Otomano em 1453."
      ]
    },
    "Expansão islâmica": {
      "theory": [
        "O islã surgiu na península Arábica no século VII; comunidades e poderes políticos muçulmanos expandiram-se por conquistas, comércio, migração e conversões em ritmos diversos. Califados e dinastias desenvolveram instituições e redes intelectuais próprias.",
        "A formação da comunidade muçulmana associou práticas religiosas, relações políticas e organização social. A Hégira de Maomé de Meca para Medina em 622 é marco do calendário islâmico. Após sua morte, os primeiros califados ampliaram o domínio político em regiões anteriormente controladas por poderes bizantinos e sassânidas. A dinastia omíada estabeleceu sua capital em Damasco, enquanto os abássidas desenvolveram centros administrativos e culturais vinculados a Bagdá. A autoridade política e religiosa foi objeto de disputas, e diferentes dinastias governaram partes do mundo islâmico.",
        "A expansão da religião não coincidiu automaticamente com a expansão militar. Em regiões da África ocidental e do oceano Índico, redes mercantis, ensino religioso, relações familiares e instituições locais contribuíram para conversões. Centros de tradução e estudo promoveram circulação de textos filosóficos, matemáticos e médicos, com participação de estudiosos de diferentes origens. Em um exercício comparativo, diferencie a incorporação de um território a um califado da adoção do islã pela população. A primeira pode ocorrer por mudança de autoridade estatal, enquanto a segunda depende de processos sociais mais prolongados. Essa distinção permite compreender a diversidade linguística, jurídica e cultural das sociedades muçulmanas."
      ],
      "worked": [
        "Bagdá, sob os abássidas, tornou-se importante centro de circulação de conhecimentos e traduções, conectado a tradições gregas, persas, indianas e outras."
      ],
      "warnings": [
        "Expansão política não significa conversão imediata e uniforme das populações."
      ],
      "check": [
        "É necessário distinguir religião, dinastias, territórios e práticas culturais."
      ]
    },
    "Feudalismo": {
      "theory": [
        "Feudalismo é conceito historiográfico usado para analisar relações de poder e propriedade em determinadas regiões da Europa medieval. Vassalagem, concessões de direitos, senhorios e trabalho dependente tiveram configurações variáveis.",
        "Entre os séculos IX e XIII, certas regiões europeias apresentaram vínculos de autoridade pessoal e poderes senhoriais distribuídos. Um senhor podia exercer direitos sobre terras, rendas e justiça local, enquanto acordos entre aristocratas envolviam prestação de serviços e concessão de benefícios. A fragmentação do poder não significava ausência de reis, instituições jurídicas ou relações comerciais. A intensidade desses vínculos variou conforme a capacidade das monarquias, a organização das propriedades e as tradições regionais.",
        "Uma distinção essencial separa as relações feudo-vassálicas entre membros das elites das relações de dependência que organizavam o trabalho camponês. O feudo podia consistir em direitos ou rendas, e não apenas em um terreno físico; nem todo senhorio era administrado segundo as mesmas regras. Imagine um cavaleiro que recebe o direito de arrecadar determinada renda em troca de fidelidade e um agricultor obrigado a entregar parte da colheita ao senhor. O primeiro exemplo corresponde a vínculos aristocráticos; o segundo, a obrigações senhoriais. A comparação esclarece por que não se deve chamar todo camponês de vassalo. Utilize o conceito de feudalismo como ferramenta de análise regional, não como uma descrição universal de toda a Idade Média."
      ],
      "worked": [
        "Um vínculo entre nobres podia envolver fidelidade e concessão de benefícios; no senhorio rural, camponeses podiam dever trabalho ou rendas ao senhor. São relações distintas, embora articuladas em certos contextos."
      ],
      "warnings": [
        "Não aplique um modelo feudal único a toda a Idade Média ou a todas as sociedades."
      ],
      "check": [
        "Relação de vassalagem não é sinônimo de servidão camponesa."
      ]
    },
    "Servidão": {
      "theory": [
        "Servidão medieval envolvia formas de dependência jurídica e econômica de camponeses em relação a senhorios. Obrigações podiam incluir rendas, prestações de trabalho e restrições à mobilidade, variando segundo lugar e época.",
        "Camponeses medievais podiam ocupar parcelas de terra com direitos definidos por costumes locais e deveres diante dos senhores. A condição servil frequentemente envolvia restrições de deslocamento, obrigações hereditárias ou pagamentos associados ao casamento e à transmissão de bens. A dependência jurídica não eliminava todas as possibilidades de negociação nem significava que todas as pessoas do campo estivessem na mesma condição. Havia trabalhadores livres, arrendatários e diferentes modalidades de sujeição, além de comunidades com recursos de uso coletivo.",
        "Considere um senhorio onde uma família cultiva uma parcela para seu sustento e deve trabalhar alguns dias na reserva senhorial. A obrigação laboral é diferente da entrega de parte da produção e do pagamento monetário pelo uso de recursos ou direitos locais. Com o crescimento de mercados, certas prestações foram substituídas por rendas em dinheiro, mas a mudança não ocorreu em todos os lugares. Após crises demográficas, trabalhadores conseguiram ampliar sua capacidade de negociação em algumas regiões, enquanto autoridades buscaram restringi-la. Compare os registros de obrigações com documentos de disputas camponesas para distinguir norma e prática. A servidão deve ser analisada em suas condições jurídicas específicas, sem equipará-la automaticamente à escravidão."
      ],
      "worked": [
        "Corveia consistia em prestação de trabalho em terras ou atividades vinculadas ao senhorio; outras obrigações podiam ser pagas em produtos ou moeda."
      ],
      "warnings": [
        "Servidão não é idêntica à escravidão mercantil, embora ambas envolvam coerção e desigualdade."
      ],
      "check": [
        "Havia camponeses livres e diferentes graus de dependência na Europa medieval."
      ]
    },
    "Poder da Igreja": {
      "theory": [
        "Instituições cristãs latinas exerceram funções religiosas, políticas, culturais e econômicas na Europa medieval. Possuíam terras, redes monásticas e estruturas educacionais; relações entre autoridades eclesiásticas e seculares incluíam cooperação e conflito.",
        "A Igreja latina organizava dioceses, paróquias, mosteiros e outras instituições que mantinham vínculos com comunidades e autoridades políticas. A propriedade de terras e a arrecadação de contribuições proporcionavam recursos, enquanto a administração de sacramentos estruturava etapas da vida social. Escolas monásticas e catedralícias participaram da formação intelectual; universidades medievais desenvolveram tradições de ensino vinculadas a autoridades religiosas e civis. A atuação dessas instituições variava entre regiões e não eliminava conflitos internos ou práticas religiosas locais.",
        "A reforma eclesiástica dos séculos XI e XII buscou disciplinar o clero e redefinir relações entre poderes. A Querela das Investiduras evidenciou divergências acerca da participação de governantes na nomeação de bispos; a Concordata de Worms de 1122 estabeleceu um compromisso entre autoridades imperiais e papais. Para interpretar a controvérsia, considere que bispos exerciam funções religiosas e podiam controlar recursos e posições políticas. A disputa não era simplesmente um desacordo doutrinário. A comparação entre um mosteiro que administra propriedades e uma universidade que oferece formação demonstra a variedade de funções eclesiásticas. Reconhecer o poder institucional da Igreja exige distinguir crenças individuais, autoridades clericais, movimentos de reforma e interesses econômicos."
      ],
      "worked": [
        "A questão das investiduras ilustra disputa entre poderes eclesiásticos e imperiais sobre nomeações e autoridade. Mosteiros participaram da produção e preservação de manuscritos."
      ],
      "warnings": [
        "A Igreja medieval não era instituição homogênea sem conflitos internos."
      ],
      "check": [
        "Poder religioso e poder político podiam entrelaçar-se sem serem inteiramente equivalentes."
      ]
    },
    "Cruzadas": {
      "theory": [
        "Cruzadas foram campanhas legitimadas por autoridades cristãs latinas, relacionadas a objetivos religiosos, políticos e sociais. Incluíram expedições ao Mediterrâneo oriental e conflitos em outras regiões, com consequências distintas para comunidades envolvidas.",
        "A convocação de expedições cruzadísticas associou promessas religiosas a relações de autoridade, interesses aristocráticos e mudanças políticas no Mediterrâneo. O chamado de Urbano II em Clermont, em 1095, ocorreu no contexto de pedidos de auxílio do Império Romano do Oriente e de disputas pelo controle de regiões consideradas sagradas. Participantes possuíam motivações diversas, e a organização das campanhas dependia de financiamento, alianças e negociações com outros poderes. Não se deve reduzir todas as expedições à mesma finalidade econômica ou espiritual.",
        "Os Estados latinos estabelecidos no Levante mantiveram relações de conflito e negociação com poderes e comunidades vizinhas. A Quarta Cruzada mostrou como interesses comerciais e disputas políticas podiam alterar objetivos inicialmente declarados. As campanhas também tiveram consequências violentas para comunidades judaicas e cristãs orientais, contrariando a ideia de um conflito homogêneo entre duas religiões. Em uma análise documental, compare uma convocação religiosa com um registro mercantil sobre o Mediterrâneo. O primeiro ajuda a investigar legitimação e crenças; o segundo revela condições materiais e interesses econômicos. Nenhum documento, sozinho, explica todos os participantes. O comércio entre sociedades cristãs e muçulmanas existia antes das Cruzadas e continuou em diferentes circunstâncias."
      ],
      "worked": [
        "A Primeira Cruzada estabeleceu poderes latinos no Levante; a Quarta culminou na conquista de Constantinopla em 1204, evidenciando divergências dentro do mundo cristão."
      ],
      "warnings": [
        "Não interprete as cruzadas como simples confronto uniforme entre duas religiões."
      ],
      "check": [
        "Motivações religiosas coexistiram com interesses políticos, econômicos e dinásticos."
      ]
    },
    "Renascimento comercial": {
      "theory": [
        "A expansão de mercados e cidades em partes da Europa medieval relacionou-se a mudanças agrárias, demográficas e redes de comércio. Feiras, associações mercantis e práticas financeiras conectaram regiões terrestres e marítimas.",
        "Em partes da Europa, a expansão da produção agrícola, o crescimento populacional e a recuperação de redes urbanas ampliaram a circulação de bens a partir dos séculos XI e XII. Mercados locais conectavam produtores e consumidores, enquanto feiras periódicas reuniam comerciantes de regiões distantes. Portos mediterrâneos e cidades do norte europeu integraram circuitos comerciais diferentes, com intercâmbios de tecidos, grãos, metais e outros produtos. A ampliação das trocas favoreceu serviços de crédito, contabilidade e transporte.",
        "Corporações de ofício regulavam aspectos da formação profissional, da produção e do acesso a determinadas atividades nas cidades. Associações mercantis, como a Liga Hanseática, articulavam interesses comerciais entre centros urbanos. Em certos lugares, comunidades urbanas negociaram cartas de franquia e direitos perante senhores e monarcas. Em um exercício, compare a produção de uma oficina artesanal destinada ao mercado com o cultivo de uma família que entrega rendas ao senhorio. Ambas podiam coexistir e manter relações de abastecimento. O crescimento urbano não extinguiu instantaneamente o mundo rural nem criou de imediato a economia capitalista industrial. Para explicar a transformação, considere conjuntamente oferta agrícola, demanda, infraestrutura, instituições e redes comerciais."
      ],
      "worked": [
        "Cidades italianas participaram de circuitos mediterrâneos; feiras da Champagne articularam comerciantes de diferentes regiões europeias."
      ],
      "warnings": [
        "O comércio não desapareceu completamente durante os primeiros séculos medievais."
      ],
      "check": [
        "Crescimento urbano e comercial variou regionalmente e não eliminou imediatamente relações senhoriais."
      ]
    },
    "Crise do século XIV": {
      "theory": [
        "Partes da Europa enfrentaram crises de abastecimento, epidemias, guerras e conflitos sociais no século XIV. A Peste Negra intensificou perdas demográficas e afetou relações econômicas e de trabalho em contextos diversos.",
        "A Grande Fome de 1315 a 1317 afetou partes do norte da Europa, em meio a condições climáticas desfavoráveis e vulnerabilidades produtivas. A partir de meados do século XIV, a Peste Negra provocou profunda redução populacional em diversas regiões, mas seus efeitos não foram uniformes. Conflitos como a Guerra dos Cem Anos também afetaram arrecadação, circulação e segurança. Esses fenômenos interagiram com estruturas sociais já existentes, de modo que não podem ser explicados como uma crise exclusivamente sanitária.",
        "A redução da oferta de trabalhadores modificou relações entre proprietários e camponeses. Em certas áreas, aumentaram salários ou oportunidades de acesso a terras; em outras, elites tentaram reforçar obrigações e controles. A legislação inglesa sobre trabalho após a epidemia ilustra a reação das autoridades à elevação dos salários. Revoltas camponesas, como a Jacquerie francesa de 1358 e a revolta inglesa de 1381, ocorreram em contextos de tributação, guerra e conflitos sociais específicos. Compare um registro de preços de alimentos com um decreto sobre salários: cada fonte revela uma dimensão diferente da crise. O século XIV deve ser entendido como período de reestruturações demográficas, econômicas e políticas, e não como encerramento imediato de todas as instituições medievais."
      ],
      "worked": [
        "Escassez de mão de obra em algumas regiões alterou possibilidades de negociação de trabalhadores; autoridades também buscaram impor restrições a salários e deslocamentos."
      ],
      "warnings": [
        "Não atribua transformações do feudalismo exclusivamente à peste ou a uma única causa."
      ],
      "check": [
        "Mudanças demográficas podem produzir consequências sociais diferentes conforme as instituições existentes."
      ]
    }
  },
  "História Contemporânea": {
    "Iluminismo": {
      "theory": [
        "Iluminismo reúne movimentos intelectuais dos séculos XVII e XVIII que debateram razão, investigação, liberdade, autoridade e reforma das instituições. Seus autores divergiam quanto a religião, governo, economia e extensão dos direitos.",
        "Os debates iluministas circularam por livros, periódicos, correspondências, academias, salões e redes de sociabilidade. A crítica a autoridades estabelecidas relacionou-se ao desenvolvimento de métodos de investigação, à discussão da tolerância religiosa e à busca de princípios para organizar governo e economia. Locke discutiu direitos e limites do governo; Voltaire defendeu a tolerância em diferentes intervenções; Diderot e colaboradores organizaram a Enciclopédia como empreendimento de sistematização e circulação de conhecimentos. Esses autores não constituíam uma doutrina política única.",
        "O despotismo esclarecido demonstra que certas reformas administrativas e educacionais puderam ser adotadas por monarcas sem instaurar soberania popular. A crítica dos privilégios também coexistiu com restrições de participação política e posições contraditórias sobre escravidão e colonialismo. Em uma questão, compare a defesa da separação e equilíbrio entre poderes com a teoria da soberania popular: a primeira trata da organização institucional da autoridade; a segunda, de sua legitimidade. As revoluções atlânticas reelaboraram ideias iluministas em situações de conflito próprias. Evite atribuir a um único filósofo a origem de todas as instituições contemporâneas. Analise como argumentos foram apropriados, disputados e transformados por grupos sociais concretos."
      ],
      "worked": [
        "Montesquieu discutiu relações entre poderes e limites à autoridade; Rousseau analisou soberania e vontade geral. Essas propostas influenciaram debates políticos posteriores de maneiras diferentes."
      ],
      "warnings": [
        "Não apresente todos os iluministas como defensores de igualdade universal na prática."
      ],
      "check": [
        "O pensamento iluminista contribuiu para questionar fundamentos tradicionais de autoridade."
      ]
    },
    "Revolução Francesa": {
      "theory": [
        "Revolução Francesa iniciou-se em 1789 em contexto de crise fiscal, disputas políticas e mobilização social. Transformou instituições do Antigo Regime e passou por experiências constitucionais, republicanas e conflitos sobre cidadania e soberania.",
        "No Antigo Regime francês, os privilégios jurídicos e fiscais das ordens coexistiam com endividamento estatal, conflitos políticos e crises de abastecimento. A convocação dos Estados Gerais em 1789 abriu uma disputa sobre representação e soberania. A formação da Assembleia Nacional transformou a discussão de reformas fiscais em questionamento da autoridade monárquica. A mobilização popular urbana e rural contribuiu para medidas de supressão de privilégios e para a elaboração de novos princípios constitucionais.",
        "A Constituição de 1791 estabeleceu uma monarquia constitucional com participação política limitada. A queda da monarquia em 1792 abriu a experiência republicana, marcada por guerra externa, conflitos internos e disputas entre grupos políticos. O período do Terror deve ser contextualizado nessas circunstâncias, sem confundir toda a revolução com uma única fase. A Declaração dos Direitos da Mulher e da Cidadã, publicada por Olympe de Gouges em 1791, expôs exclusões das formulações universalistas. Compare as declarações de direitos com as regras efetivas de participação: a igualdade enunciada não garantia inclusão imediata. O golpe de 1799 marcou nova reorganização política. A revolução produziu rupturas jurídicas duradouras, mas suas consequências sociais e políticas foram desiguais e disputadas."
      ],
      "worked": [
        "A Declaração dos Direitos do Homem e do Cidadão afirmou princípios de liberdade e igualdade jurídica, mas a extensão efetiva dos direitos permaneceu disputada, inclusive por mulheres e populações escravizadas."
      ],
      "warnings": [
        "Não reduza a revolução à tomada da Bastilha nem suponha uma trajetória política uniforme."
      ],
      "check": [
        "A revolução questionou privilégios de ordem e redefiniu relações entre Estado e cidadãos."
      ]
    },
    "Era Napoleônica": {
      "theory": [
        "Após o golpe de 1799, Napoleão Bonaparte consolidou poder no Consulado e depois no Império. Reformas administrativas e jurídicas coexistiram com centralização autoritária, guerras e expansão territorial.",
        "O Consulado surgiu após a crise do Diretório e concentrou progressivamente a autoridade em Napoleão. A administração reorganizou estruturas territoriais, financeiras e educacionais, enquanto o Código Civil consolidou regras sobre propriedade, contratos e família. A Concordata de 1801 redefiniu relações entre o Estado francês e a Igreja católica. A coroação imperial em 1804 evidenciou a combinação entre instituições reformadas e centralização pessoal do poder, com controle sobre imprensa e oposição política.",
        "As guerras napoleônicas alteraram fronteiras, sistemas políticos e relações comerciais europeias. O Bloqueio Continental buscou limitar o comércio britânico por meio de restrições em territórios europeus, mas encontrou resistências e dificuldades de fiscalização. A pressão sobre Portugal contribuiu para a transferência da corte portuguesa ao Brasil em 1807–1808. Após sucessivas derrotas, a reorganização negociada no Congresso de Viena buscou estabelecer equilíbrio entre potências. Em um exercício, compare uma disposição de igualdade civil diante da lei com as restrições políticas do Império: a transformação jurídica pode coexistir com autoritarismo. A análise deve distinguir reformas internas, projetos de expansão e reações de diferentes populações, evitando interpretar toda a Europa como receptora passiva de decisões francesas."
      ],
      "worked": [
        "O Código Civil de 1804 sistematizou normas de propriedade e relações civis, preservando certas conquistas jurídicas revolucionárias enquanto mantinha desigualdades, especialmente de gênero."
      ],
      "warnings": [
        "Napoleão não representou simplesmente continuidade integral ou rejeição completa da Revolução Francesa."
      ],
      "check": [
        "A derrota de 1815 encerrou seu retorno ao poder durante os Cem Dias."
      ]
    },
    "Industrialização": {
      "theory": [
        "Industrialização envolve transformação de técnicas produtivas, fontes de energia, organização do trabalho, transportes e mercados. Começou de forma marcante na Grã-Bretanha e expandiu-se por trajetórias nacionais e regionais diferentes.",
        "A industrialização britânica articulou mudanças agrárias, disponibilidade de carvão, investimentos, mercados internos e externos e desenvolvimento de tecnologias de produção. A expansão da fábrica modificou a distribuição das tarefas e o controle do tempo de trabalho. A máquina a vapor ampliou possibilidades de mecanização e transporte, mas sua adoção ocorreu em ritmos distintos. Ferrovias e navegação a vapor reduziram determinados custos de circulação e conectaram centros produtores a mercados mais amplos.",
        "Na segunda metade do século XIX, aço, eletricidade, química industrial e novos sistemas de comunicação transformaram setores produtivos. Países como Alemanha e Estados Unidos seguiram trajetórias próprias, com diferentes papéis de bancos, empresas e Estados. A urbanização acelerada produziu problemas de moradia e saneamento, enquanto trabalhadores organizaram associações, sindicatos e movimentos por direitos. Em um exercício, compare a produtividade de uma oficina com a de uma fábrica mecanizada: o aumento da quantidade produzida não demonstra, por si só, melhoria das condições de trabalho ou da distribuição da renda. Investigue jornada, salários, segurança e organização coletiva. Industrialização é transformação econômica e social, não apenas substituição de ferramentas por máquinas."
      ],
      "worked": [
        "A mecanização têxtil e o uso crescente do vapor contribuíram para fábricas e urbanização; trabalhadores enfrentaram novas disciplinas laborais e desenvolveram formas de organização coletiva."
      ],
      "warnings": [
        "Não confunda industrialização com melhoria imediata e uniforme das condições de vida."
      ],
      "check": [
        "Mudanças técnicas devem ser analisadas junto a capital, trabalho, recursos e instituições."
      ]
    },
    "Nacionalismos": {
      "theory": [
        "Nacionalismos atribuem centralidade à nação como comunidade política ou cultural. Assumiram formas ligadas à unificação, independência, construção estatal e exclusão, conforme contextos históricos.",
        "A formação de identidades nacionais envolveu escolarização, imprensa, línguas padronizadas, símbolos políticos e narrativas sobre o passado. A associação entre Estado e nação ganhou força após as revoluções atlânticas, mas nem todas as populações de um território compartilhavam a mesma língua, religião ou projeto político. Movimentos nacionalistas podiam reivindicar autonomia de impérios multinacionais, unificação de entidades políticas ou defesa de instituições estatais existentes. Seus programas também podiam excluir minorias consideradas externas à comunidade nacional.",
        "A unificação italiana combinou iniciativas do Piemonte-Sardenha, atuação diplomática, mobilização republicana e conflitos. A unificação alemã foi conduzida sob predominância prussiana e culminou na proclamação imperial de 1871. Em ambos os casos, o nacionalismo relacionou-se a interesses estatais e não apenas a sentimentos culturais. Em um exercício comparativo, diferencie um movimento que busca unir territórios em um Estado de outro que reivindica independência de um império. A referência à autodeterminação pode assumir sentidos diferentes conforme o contexto. Analise ainda quem define critérios de pertencimento e quais grupos ficam excluídos. A nação é uma construção histórica, não uma identidade política imutável presente desde a Antiguidade."
      ],
      "worked": [
        "Unificações italiana e alemã no século XIX combinaram movimentos nacionalistas, disputas diplomáticas e conflitos, conduzidos por atores com interesses diferentes."
      ],
      "warnings": [
        "Nação, Estado e nacionalismo não são conceitos equivalentes nem realidades necessariamente naturais e imutáveis."
      ],
      "check": [
        "Nacionalismos podem tanto apoiar emancipação quanto legitimar exclusão ou expansão."
      ]
    },
    "Imperialismo": {
      "theory": [
        "Imperialismo moderno refere-se à expansão de controle político, econômico ou territorial de potências sobre outras sociedades, especialmente marcante no século XIX e início do XX. Envolveu interesses estratégicos, econômicos e discursos de legitimação racial e civilizatória.",
        "No século XIX, a expansão de potências industriais relacionou-se à busca de matérias-primas, mercados, oportunidades de investimento e posições estratégicas. A concorrência entre Estados, as tecnologias de comunicação e transporte e capacidades militares favoreceram a imposição de diferentes formas de domínio. Teorias raciais e discursos sobre civilização foram utilizados para legitimar hierarquias coloniais, mas não constituem explicações neutras das diferenças entre sociedades. Administrações coloniais frequentemente reorganizaram terras, tributação e trabalho de acordo com interesses externos.",
        "Nem toda relação imperialista resultou em anexação formal. Protetorados, concessões econômicas e imposições comerciais podiam limitar a autonomia de governos locais. As guerras do Ópio na China exemplificam pressão sobre relações comerciais e soberania; a partilha colonial africana envolveu decisões internacionais e resistências locais. Em uma questão, compare uma concessão portuária imposta a um Estado com a administração direta de um território colonial. Ambas podem integrar relações imperiais, embora possuam mecanismos institucionais diferentes. Investigue também como populações afetadas negociaram, resistiram ou reorganizaram suas instituições. O imperialismo não deve ser apresentado como consequência automática da industrialização: fatores políticos, econômicos e ideológicos combinaram-se de modo variável."
      ],
      "worked": [
        "A Conferência de Berlim de 1884–1885 estabeleceu regras entre potências europeias relacionadas à ocupação e ao comércio na África, sem participação representativa das populações africanas afetadas."
      ],
      "warnings": [
        "Não suponha ausência de resistência ou agência das sociedades submetidas."
      ],
      "check": [
        "Imperialismo e colonialismo são relacionados, mas controle informal também pode ocorrer."
      ]
    },
    "Primeira Guerra": {
      "theory": [
        "A Primeira Guerra Mundial (1914–1918) resultou de rivalidades imperiais, sistemas de alianças, militarização, nacionalismos e crises diplomáticas. O conflito mobilizou sociedades e economias em escala global e alterou fronteiras e regimes políticos.",
        "As alianças europeias anteriores a 1914 coexistiam com disputas coloniais, corrida armamentista, nacionalismos e instabilidade nos Bálcãs. As crises diplomáticas resultantes do enfraquecimento do Império Otomano e da concorrência entre potências dificultaram soluções negociadas. O atentado de Sarajevo desencadeou uma crise em um sistema internacional já tensionado. A mobilização de recursos industriais e humanos transformou o conflito em experiência de guerra de grande escala, com efeitos sobre sociedades europeias e territórios coloniais.",
        "A economia de guerra ampliou a intervenção estatal na produção, no abastecimento e no trabalho. A entrada dos Estados Unidos em 1917 e as revoluções russas do mesmo ano alteraram o contexto internacional. Os tratados de paz reorganizaram fronteiras, criaram mandatos e impuseram condições aos países derrotados; a Liga das Nações expressou uma tentativa de construir mecanismos multilaterais. Em uma questão, separe causas de longa duração, crise diplomática imediata e consequências do conflito. Uma cláusula do Tratado de Versalhes não explica a origem da guerra de 1914, mas ajuda a compreender disputas posteriores. Evite apresentar o conflito como exclusivamente europeu: impérios, colônias, circulação econômica e participação de populações de outros continentes conferiram dimensão mundial à guerra."
      ],
      "worked": [
        "O assassinato do arquiduque Francisco Ferdinando em Sarajevo funcionou como estopim de uma crise internacional, em contexto de tensões anteriores. Tratados do pós-guerra reorganizaram partes da Europa e do Oriente Médio."
      ],
      "warnings": [
        "Não confunda o estopim com a totalidade das causas estruturais."
      ],
      "check": [
        "A guerra contribuiu para o fim de impérios e para disputas políticas do período entre guerras."
      ]
    },
    "Segunda Guerra": {
      "theory": [
        "A Segunda Guerra Mundial (1939–1945, na cronologia europeia usual) envolveu expansão militarista, regimes fascistas, conflitos imperiais e fracassos da ordem internacional do entreguerras. Na Ásia, guerras relevantes já ocorriam antes de 1939. O conflito teve consequências políticas, humanitárias e econômicas globais.",
        "A crise econômica iniciada em 1929 agravou tensões sociais e políticas em diferentes países, contribuindo para condições favoráveis a projetos autoritários, sem determinar automaticamente seus resultados. O expansionismo japonês na Ásia, o fascismo italiano e o nazismo alemão desafiaram mecanismos internacionais de segurança. A política de apaziguamento adotada por potências europeias em certos momentos não impediu novas agressões. A guerra adquiriu dimensão global por envolver impérios, alianças e economias interligadas.",
        "A mobilização industrial, os deslocamentos forçados e a violência contra populações civis marcaram a experiência do conflito. O Holocausto foi um genocídio resultante de políticas antissemitas de perseguição e extermínio conduzidas pelo regime nazista e seus colaboradores; outros grupos também foram vítimas de perseguição e assassinato. O encerramento da guerra alterou o equilíbrio internacional, fortaleceu Estados Unidos e União Soviética e impulsionou debates sobre direitos humanos e responsabilização por crimes internacionais. Em uma questão, diferencie a crise do entreguerras, as políticas expansionistas e os resultados institucionais posteriores a 1945. A análise deve reconhecer responsabilidades históricas documentadas e não tratar todas as experiências de violência como equivalentes."
      ],
      "worked": [
        "A invasão alemã da Polônia em 1939 desencadeou a entrada britânica e francesa na guerra. O genocídio perpetrado pelo regime nazista e seus colaboradores evidencia a centralidade das políticas raciais de perseguição e extermínio."
      ],
      "warnings": [
        "Não explique o conflito exclusivamente pelo Tratado de Versalhes ou por uma personalidade."
      ],
      "check": [
        "A criação da ONU em 1945 relaciona-se às tentativas de reorganização da ordem internacional."
      ]
    },
    "Descolonização": {
      "theory": [
        "Descolonização envolve processos de transformação ou fim do domínio colonial, especialmente intensificados após a Segunda Guerra. Movimentos de independência, negociações, conflitos, mudanças internacionais e interesses locais moldaram trajetórias diversas.",
        "A Segunda Guerra enfraqueceu capacidades econômicas e militares de diversas potências coloniais, enquanto movimentos nacionalistas fortaleceram reivindicações de soberania. A criação da ONU e a difusão do princípio de autodeterminação ofereceram novos espaços de disputa diplomática. A Guerra Fria também influenciou relações internacionais, mas movimentos de independência possuíam projetos próprios e não podem ser reduzidos a instrumentos de Washington ou Moscou. Organizações políticas, sindicatos, intelectuais e comunidades locais atuaram de maneiras variadas.",
        "A independência indiana envolveu campanhas de mobilização, negociação e divisão territorial entre Índia e Paquistão, com deslocamentos e violência. Na Argélia, a ruptura com o domínio francês ocorreu após uma guerra de independência. A conferência afro-asiática de Bandung em 1955 expressou propostas de cooperação e autonomia internacional. Compare uma independência negociada com outra obtida por conflito armado, considerando instituições coloniais, presença de colonos, interesses econômicos e capacidade organizativa. A soberania formal não extinguiu necessariamente dependências comerciais, desigualdades ou disputas de fronteiras. Descolonização é um conjunto de processos de transformação política, social e econômica, e seus efeitos precisam ser avaliados além da data da independência."
      ],
      "worked": [
        "A independência da Índia em 1947 e a de Gana em 1957 exemplificam contextos distintos de mobilização e negociação política, com desafios posteriores próprios."
      ],
      "warnings": [
        "Independência formal não elimina automaticamente dependência econômica, conflitos ou desigualdades herdadas."
      ],
      "check": [
        "Os povos colonizados foram agentes centrais dos processos de emancipação."
      ]
    },
    "Globalização": {
      "theory": [
        "Globalização descreve intensificação e reorganização de conexões econômicas, culturais, tecnológicas e políticas em escala mundial. Redes anteriores de comércio e circulação existiam, mas transformações recentes ampliaram determinadas velocidades e interdependências.",
        "A integração mundial possui antecedentes em redes antigas de comércio, expansão colonial e circulação atlântica. No século XX, especialmente após a Segunda Guerra, organismos multilaterais, acordos comerciais, expansão de empresas transnacionais e tecnologias de transporte contribuíram para novos padrões de interdependência. A difusão de comunicações digitais no final do século XX acelerou determinadas trocas de informação e coordenação produtiva. Entretanto, acesso à infraestrutura e capacidade de participar desses circuitos permanecem desiguais.",
        "Uma empresa pode desenvolver um produto em um país, adquirir componentes em outros e distribuir mercadorias em diferentes mercados. Essa estrutura permite especialização, mas pode transferir riscos e custos a trabalhadores e fornecedores, além de tornar a produção sensível a interrupções logísticas. Fluxos financeiros, culturais e migratórios não obedecem necessariamente às mesmas regras: Estados podem facilitar circulação de capitais enquanto restringem deslocamentos humanos. Em uma questão, compare crescimento das conexões internacionais com distribuição dos benefícios econômicos. O primeiro fenômeno não comprova automaticamente o segundo. Analise também como culturas locais selecionam e reinterpretam referências externas, em vez de pressupor homogeneização total. Globalização deve ser compreendida como processo desigual e sujeito a decisões políticas."
      ],
      "worked": [
        "Cadeias produtivas transnacionais podem distribuir etapas de produção entre países, conectando mercados e trabalhadores e criando vulnerabilidades a interrupções."
      ],
      "warnings": [
        "Globalização não significa integração igualitária ou desaparecimento de Estados e fronteiras."
      ],
      "check": [
        "Seus efeitos variam por região, classe social, setor econômico e políticas públicas."
      ]
    }
  },
  "História da África": {
    "Diversidade africana": {
      "theory": [
        "A África reúne ampla diversidade de sociedades, línguas, ambientes, instituições políticas e experiências históricas. Sua história inclui redes urbanas, comunidades rurais, impérios, intercâmbios e formas próprias de produção cultural.",
        "Para estudar o continente, é necessário distinguir ambientes como o Saara, o Sahel, florestas equatoriais, planaltos orientais e regiões austrais. Essas condições influenciaram formas de cultivo, pastoreio, transporte e intercâmbio, sem determinar mecanicamente instituições políticas. Sociedades africanas organizaram aldeias, cidades, reinos e confederações com diferentes relações de autoridade. A circulação de pessoas, tecnologias e práticas religiosas atravessou fronteiras ambientais. Famílias linguísticas como a níger-congolesa e a afro-asiática abrangem numerosas línguas, não povos culturalmente uniformes.",
        "A história africana utiliza arqueologia, tradições orais, inscrições, manuscritos e documentos produzidos em redes comerciais. Fontes externas podem registrar informações importantes, mas também reproduzir interesses dos observadores. Em uma atividade, compare um registro mercantil sobre caravanas saarianas com vestígios de construções em uma cidade da costa suaíli. O primeiro ajuda a analisar circuitos terrestres; o segundo revela formas de urbanização relacionadas ao comércio marítimo. Nenhum dos casos caracteriza todo o continente. A inclusão da história africana no currículo exige reconhecer temporalidades próprias e contribuições de suas sociedades, evitando reduzir o continente à escravidão, ao colonialismo ou à imagem de isolamento."
      ],
      "worked": [
        "Sociedades do Sahel desenvolveram redes transaarianas, enquanto comunidades costeiras orientais participaram de circuitos do oceano Índico; nenhuma trajetória representa todo o continente."
      ],
      "warnings": [
        "Evite tratar África como país, cultura única ou sociedade sem história anterior à colonização."
      ],
      "check": [
        "Recortes regionais e cronológicos são indispensáveis para interpretar a história africana."
      ]
    },
    "Egito antigo": {
      "theory": [
        "Sociedades do Egito antigo organizaram atividades agrícolas, administrativas e religiosas em interação com o Nilo e outras regiões. A formação de poderes faraônicos e suas transformações atravessaram longos períodos de unidade, fragmentação e intercâmbio.",
        "O vale do Nilo permitiu o desenvolvimento de comunidades agrícolas em uma região cercada por extensas áreas áridas. O aproveitamento das águas exigia conhecimentos sobre ciclos naturais, organização do trabalho e armazenamento. O poder faraônico articulava administração, cobrança de tributos, cultos religiosos e representação da autoridade real. A escrita hieroglífica e outras formas de registro eram empregadas em inscrições monumentais, documentos administrativos e práticas religiosas. A trajetória egípcia inclui períodos de centralização, fragmentação e domínio de dinastias de origens diversas.",
        "Os reinos Antigo, Médio e Novo são divisões historiográficas úteis, intercaladas por períodos intermediários. A expansão territorial do Reino Novo exemplifica relações políticas com a Núbia e o Mediterrâneo oriental, enquanto o intercâmbio de mercadorias ligava comunidades a regiões distantes. Em uma atividade, compare uma inscrição funerária de uma elite com registros de distribuição de alimentos a trabalhadores. A primeira revela valores religiosos e representações do prestígio; os segundos ajudam a investigar organização material e trabalho. Pirâmides e templos não representam sozinhos toda a sociedade. A análise deve reconhecer diversidade social, mudanças dinásticas e a inserção africana do Egito, evitando explicações exclusivamente ambientais."
      ],
      "worked": [
        "A agricultura irrigada e os ciclos do rio relacionaram-se a tributos e organização do trabalho. Construções monumentais evidenciam mobilização de recursos e conhecimentos especializados."
      ],
      "warnings": [
        "O Nilo foi importante, mas não explica sozinho instituições e relações sociais egípcias."
      ],
      "check": [
        "O Egito antigo integra a história africana e manteve conexões com regiões vizinhas."
      ]
    },
    "Reino de Cuxe": {
      "theory": [
        "Cuxe desenvolveu centros políticos na Núbia, ao sul do Egito, incluindo Napata e Méroe em diferentes fases. Sociedades cuxitas mantiveram intercâmbios, conflitos e influências recíprocas com o Egito e outras regiões africanas.",
        "A região núbia compreende territórios ao longo do Nilo ao sul do Egito, com ocupações e poderes políticos de longa duração. O reino de Cuxe estabeleceu centros importantes em Napata e, posteriormente, Méroe. A relação com o Egito envolveu comércio, intercâmbio religioso, domínio territorial e conflitos, variando conforme a conjuntura. Governantes cuxitas adotaram e reinterpretaram elementos de tradições faraônicas, construindo instituições e representações próprias. A XXV dinastia demonstra que movimentos de poder também ocorreram do sul para o norte do vale do Nilo.",
        "Méroe tornou-se centro de atividades econômicas, políticas e culturais, com produção metalúrgica, redes comerciais e uma tradição de escrita própria. A escrita meroítica pode ser parcialmente lida foneticamente, mas a compreensão de muitos textos permanece limitada. Pirâmides e inscrições ajudam a estudar hierarquias e práticas funerárias, enquanto vestígios de oficinas revelam conhecimentos produtivos. Compare uma pirâmide núbia com uma construção funerária egípcia: a semelhança formal não autoriza concluir que ambas pertenciam à mesma organização política. Considere localização, cronologia, materiais e inscrições. O estudo de Cuxe evidencia a autonomia de sociedades africanas e a importância de analisar intercâmbios sem reduzir uma cultura à cópia de outra."
      ],
      "worked": [
        "Governantes cuxitas constituíram a XXV dinastia egípcia durante parte do primeiro milênio a.C. A tradição de pirâmides núbias apresenta características próprias."
      ],
      "warnings": [
        "Não descreva Cuxe como mera cópia ou extensão passiva do Egito."
      ],
      "check": [
        "Méroe foi importante centro político e produtivo do reino em período posterior."
      ]
    },
    "Reino de Axum": {
      "theory": [
        "Axum desenvolveu-se na região do atual norte da Etiópia e Eritreia, conectando territórios interiores e circuitos do mar Vermelho. Moedas, inscrições e monumentos documentam autoridade e relações comerciais.",
        "O poder axumita consolidou-se na região do Chifre da África, com acesso a rotas que ligavam o interior africano ao mar Vermelho. O porto de Adúlis funcionou como importante ponto de circulação de produtos e contatos mercantis. A produção agrícola das terras altas, a arrecadação e o controle de circuitos de troca contribuíram para a autoridade dos governantes. Estelas monumentais, inscrições e moedas documentam relações de poder, práticas funerárias e conexões com outras sociedades. Inscrições em línguas distintas refletem contatos regionais e internacionais.",
        "A adoção do cristianismo pelo rei Ezana no século IV integrou mudanças na representação da monarquia e em suas relações externas. A tradição cristã etíope desenvolveu instituições e práticas próprias ao longo dos séculos, não se reduzindo a uma importação mediterrânea. A transformação do comércio regional e das condições políticas contribuiu para a reorganização do poder axumita em períodos posteriores. Em uma atividade, examine a alteração de símbolos religiosos em moedas emitidas em diferentes reinados. Ela pode indicar uma mudança na legitimação oficial, mas não demonstra conversão simultânea de toda a população. Cruze essa evidência com inscrições, arqueologia e documentação disponível. Axum permite compreender como redes africanas, mediterrâneas e asiáticas se conectavam sem que uma única região controlasse todos os intercâmbios."
      ],
      "worked": [
        "No século IV, o reino adotou o cristianismo sob o rei Ezana. Conexões comerciais com regiões mediterrâneas e do oceano Índico contribuíram para sua importância."
      ],
      "warnings": [
        "Não confunda Axum com os impérios do Sahel ocidental."
      ],
      "check": [
        "Inscrições e moedas permitem investigar relações políticas, religiosas e comerciais."
      ]
    },
    "Império de Gana": {
      "theory": [
        "O antigo Gana ou Wagadu situava-se na África ocidental, em áreas hoje associadas sobretudo à Mauritânia e ao Mali. Sua riqueza e poder relacionaram-se a tributação, rotas comerciais e circulação de produtos como ouro e sal.",
        "O antigo Gana, também conhecido como Wagadu, desenvolveu-se na faixa saheliana da África ocidental. Seu poder associava-se ao controle de centros comerciais e à tributação da circulação de produtos. As caravanas transaarianas conectavam sociedades ao norte e ao sul do deserto, transportando sal, tecidos, ouro e outros bens. A posição política dos governantes não dependia apenas da posse direta das áreas produtoras: a capacidade de organizar mercados, negociar com intermediários e arrecadar tributos era igualmente importante.",
        "Parte do conhecimento sobre Wagadu provém de relatos de autores árabes, tradições orais e pesquisas arqueológicas. Esses registros devem ser comparados, pois observadores estrangeiros privilegiavam questões comerciais ou religiosas de seu interesse. O sítio de Koumbi Saleh costuma ser associado à trajetória do antigo reino, mas aspectos de sua identificação e organização exigem cautela. Em uma questão, imagine um governante que controla uma passagem comercial entre duas regiões produtoras. A arrecadação pode gerar recursos mesmo quando ele não controla todas as minas ou fontes de sal. Essa situação ajuda a distinguir produção, circulação e tributação. Não confunda o antigo império com a atual República de Gana, localizada mais ao sul e cujo nome foi escolhido em referência ao prestígio histórico de Wagadu."
      ],
      "worked": [
        "Mercadores conectavam regiões produtoras de ouro ao comércio transaariano; poderes locais podiam controlar pontos de circulação e arrecadação."
      ],
      "warnings": [
        "O antigo Império de Gana não corresponde territorialmente ao atual país Gana."
      ],
      "check": [
        "Fontes árabes e evidências arqueológicas ajudam a reconstruir sua história."
      ]
    },
    "Império do Mali": {
      "theory": [
        "Mali consolidou-se a partir do século XIII na África ocidental, associado à tradição política mandinga e a governantes como Sundiata Keita e Mansa Musa. Controlou importantes redes comerciais e centros de produção intelectual em diferentes períodos.",
        "A formação do Mali relacionou-se à reorganização de poderes mandingas no século XIII e à integração de regiões produtoras e mercantis da África ocidental. A tradição de Sundiata Keita foi transmitida por narradores especializados e constitui fonte importante para a memória política, embora versões distintas exijam análise crítica. O império manteve relações com comunidades de diferentes línguas, práticas religiosas e autoridades locais. A tributação e o controle de rotas contribuíam para sustentar a administração e a influência dos governantes.",
        "A peregrinação de Mansa Musa em 1324–1325 tornou visíveis conexões entre o Mali, o norte africano e centros islâmicos do Oriente Médio. As redes de estudo e comércio também favoreceram a circulação de manuscritos, professores e estudantes, particularmente em cidades como Timbuktu. Essa produção intelectual não dependia apenas da presença de um governante. Em uma atividade, compare o relato de um viajante sobre a riqueza da corte com manuscritos preservados em centros de ensino. O primeiro evidencia prestígio e relações externas; os segundos permitem investigar atividades intelectuais e jurídicas. Não tome descrições de riqueza como medida exata de toda a economia. A história do Mali combina fontes orais, escritas e materiais para compreender sua diversidade social e política."
      ],
      "worked": [
        "A peregrinação de Mansa Musa a Meca, no século XIV, tornou-se demonstração conhecida de riqueza e conexões transregionais do império. Timbuktu desenvolveu importância comercial e intelectual."
      ],
      "warnings": [
        "Não reduza a história do Mali à riqueza em ouro de um governante."
      ],
      "check": [
        "O comércio transaariano e redes islâmicas relacionaram-se à projeção imperial."
      ]
    },
    "Império Songai": {
      "theory": [
        "Songai expandiu-se especialmente nos séculos XV e XVI, com Gao como importante centro político. Governantes como Sunni Ali e Askia Muhammad consolidaram domínio sobre cidades e rotas do vale do Níger e do Sahel.",
        "Localizada às margens do Níger, Gao ocupava posição favorável à circulação regional e ao comércio de longa distância. A expansão Songai integrou cidades comerciais, áreas agrícolas e diferentes comunidades políticas. Sunni Ali ampliou o domínio sobre centros importantes no século XV, enquanto Askia Muhammad reorganizou aspectos da administração e fortaleceu relações com redes islâmicas. Autoridades centrais dependiam de governadores, arrecadadores e acordos com grupos locais para administrar um território extenso e heterogêneo.",
        "Timbuktu e Djenné desempenharam funções comerciais e intelectuais, conectando mercadores, estudiosos e comunidades rurais. A invasão marroquina de 1591 desarticulou parte da estrutura imperial, mas não eliminou as sociedades e redes econômicas da região. Em uma questão sobre a fragilidade de impérios extensos, diferencie controle de uma capital, domínio de rotas comerciais e capacidade de garantir lealdade de autoridades provinciais. Uma derrota política pode transformar cada dimensão em ritmos distintos. Compare ainda as fontes produzidas por estudiosos urbanos com tradições orais de outras comunidades, considerando seus pontos de vista. Evite interpretar a trajetória Songai como simples etapa final de uma sucessão automática entre Gana, Mali e Songai: esses poderes possuíram bases, cronologias e relações regionais específicas."
      ],
      "worked": [
        "Timbuktu e Djenné participaram de redes comerciais e intelectuais conectadas ao império em diferentes momentos. A derrota diante de forças marroquinas em 1591 contribuiu para sua fragmentação."
      ],
      "warnings": [
        "A expansão Songai não significa uniformidade religiosa ou cultural de todas as populações governadas."
      ],
      "check": [
        "O controle de centros urbanos e rotas fluviais e comerciais foi politicamente relevante."
      ]
    },
    "Reinos do Congo": {
      "theory": [
        "O Reino do Kongo consolidou-se na África centro-ocidental e estabeleceu relações diplomáticas e comerciais com portugueses a partir do fim do século XV. Instituições locais, cristianização de elites e conflitos sobre comércio e escravização produziram transformações complexas.",
        "O Reino do Kongo articulava províncias e autoridades locais sob uma monarquia cuja capital histórica era Mbanza Kongo. A chegada de navegadores portugueses no final do século XV estabeleceu contatos diplomáticos, religiosos e mercantis. A adoção do cristianismo por setores da elite kongolesa resultou de escolhas políticas e apropriações culturais próprias. Governantes buscaram negociar relações com Portugal, solicitar formação religiosa e controlar intercâmbios em condições que se alteraram ao longo do tempo.",
        "A correspondência de Afonso I, no século XVI, permite investigar os conflitos provocados pela expansão do comércio de pessoas escravizadas. Suas críticas à captura de súditos demonstram preocupação com autoridade política e desorganização social, sem significar rejeição uniforme de todas as formas de escravidão existentes. A ampliação da demanda atlântica produziu conflitos e transformações profundas em diferentes territórios centro-africanos. Em uma análise documental, diferencie o interesse do monarca em preservar sua jurisdição das expectativas dos comerciantes e das experiências das pessoas submetidas à captura. O Reino do Kongo não correspondia às fronteiras atuais dos países chamados Congo. Seu estudo evidencia relações diplomáticas africanas e transformações produzidas por intercâmbios marcados por crescente desigualdade de poder."
      ],
      "worked": [
        "Afonso I correspondeu-se com autoridades portuguesas, expressando interesses próprios e protestando contra práticas de captura e comércio de pessoas em seu reino."
      ],
      "warnings": [
        "Não confunda o reino histórico com os limites atuais dos países chamados Congo."
      ],
      "check": [
        "Relações com europeus envolveram diplomacia, negociação, conflito e desigualdade."
      ]
    },
    "Tráfico atlântico": {
      "theory": [
        "O tráfico transatlântico de pessoas escravizadas integrou redes econômicas imperiais que forçaram milhões de africanos a atravessar o Atlântico durante séculos. Envolveu violência, mercados, interesses de diferentes agentes e profundas consequências demográficas e sociais.",
        "Entre os séculos XV e XIX, redes comerciais ligaram regiões africanas, portos atlânticos, mercados americanos e interesses europeus. A demanda das economias coloniais estimulou a expansão de sistemas coercivos de trabalho e do comércio de seres humanos. As rotas e proporções de pessoas transportadas variaram ao longo do tempo. A participação de intermediários e poderes africanos deve ser contextualizada em relações de conflito, comércio e coerção, sem atribuir responsabilidade coletiva a populações inteiras nem apagar o papel central das economias escravistas atlânticas.",
        "Registros portuários, documentos de compra e venda, narrativas pessoais e pesquisas demográficas permitem estudar dimensões diferentes desse processo. Esses registros frequentemente ocultam identidades individuais e experiências familiares; sua análise requer atenção aos silêncios documentais. Nas Américas, populações escravizadas preservaram e reinventaram práticas religiosas, linguísticas e comunitárias, construindo redes de solidariedade e resistência. Em uma questão, diferencie a proibição legal do tráfico da abolição da escravidão: impedir novas importações forçadas não liberta automaticamente as pessoas já escravizadas. No Brasil, a repressão efetiva ao tráfico transatlântico ampliou-se após a lei de 1850, enquanto a escravidão permaneceu legal até 1888. A distinção ajuda a compreender a duração das estruturas escravistas e de suas consequências sociais."
      ],
      "worked": [
        "A demanda por trabalho coercivo nas economias coloniais americanas articulou-se a circuitos de captura, venda e transporte. Pessoas escravizadas desenvolveram resistências e recriaram práticas culturais nas Américas."
      ],
      "warnings": [
        "A existência de formas anteriores de escravização não torna o tráfico atlântico equivalente ou justificável."
      ],
      "check": [
        "A análise deve reconhecer tanto a coerção estrutural quanto a agência das pessoas submetidas."
      ]
    },
    "Independências africanas": {
      "theory": [
        "Movimentos anticoloniais africanos combinaram organizações políticas, mobilização popular, diplomacia e, em diversos casos, conflitos armados. A descolonização acelerou-se no século XX, mas variou segundo potência colonial, território e condições internas.",
        "Os movimentos anticoloniais desenvolveram-se em contextos de exploração econômica, discriminação política, organização de trabalhadores e reivindicações de autonomia. Intelectuais e lideranças participaram de redes pan-africanas, congressos e associações que conectavam iniciativas locais a debates internacionais. Após a Segunda Guerra, mudanças nas relações entre potências e a criação da ONU ampliaram oportunidades diplomáticas. A independência, entretanto, dependia também da capacidade de organização política dentro de cada território e das estratégias das administrações coloniais.",
        "Gana, sob liderança de Kwame Nkrumah, tornou-se referência para projetos pan-africanos; na Argélia, a independência ocorreu após uma guerra marcada por violência colonial. As lutas nas colônias portuguesas relacionaram-se ainda à crise do regime em Portugal e à Revolução dos Cravos de 1974. Em uma atividade, compare as vias de negociação e de confronto armado, considerando condições institucionais e interesses locais. A Organização da Unidade Africana, criada em 1963, expressou iniciativas de cooperação entre Estados independentes. A soberania jurídica não resolveu automaticamente dependências econômicas, desigualdades internas ou conflitos territoriais. A descolonização africana deve ser analisada pela atuação dos próprios movimentos africanos, sem explicar todos os resultados apenas por decisões das antigas metrópoles."
      ],
      "worked": [
        "Gana tornou-se independente em 1957; Argélia em 1962; Angola e Moçambique em 1975. As diferentes datas e contextos mostram que não houve uma única via de independência."
      ],
      "warnings": [
        "Independência política não significou resolução automática de problemas econômicos e fronteiriços herdados."
      ],
      "check": [
        "Movimentos africanos atuaram em redes locais, regionais e internacionais."
      ]
    }
  },
  "História da América": {
    "Povoamento americano": {
      "theory": [
        "O povoamento das Américas envolveu dispersões humanas antigas e processos regionais de ocupação. Evidências arqueológicas e genéticas sustentam conexões com populações do nordeste asiático, enquanto datas, rotas e múltiplas etapas continuam em investigação.",
        "Os estudos sobre as primeiras ocupações americanas combinam vestígios arqueológicos, genética populacional e reconstruções climáticas. Durante períodos glaciais, a redução do nível do mar expôs áreas da Beríngia que conectavam o nordeste asiático ao noroeste americano. Hipóteses de dispersão incluem trajetos costeiros e interiores, cuja viabilidade variou conforme a extensão das geleiras e a disponibilidade de recursos. Parte das antigas paisagens costeiras encontra-se hoje submersa, dificultando a investigação arqueológica.",
        "O sítio de Monte Verde, no Chile, é uma referência importante para ocupações anteriores à cronologia tradicional de Clovis. Datas propostas para outros sítios devem ser avaliadas em relação à associação entre vestígios humanos, amostras datadas e contexto estratigráfico. Uma atividade consiste em comparar uma ferramenta encontrada em camada bem documentada com uma pedra de origem incerta recolhida na superfície. A primeira oferece melhor contexto para relacionar atividade humana e datação. Dados genéticos ajudam a investigar ancestralidade, mas não revelam isoladamente identidades culturais antigas. A diversidade dos povos indígenas atuais resulta de longas histórias regionais, não de uma única população culturalmente homogênea. O povoamento deve ser apresentado como campo de investigação científica, distinguindo evidências consolidadas de hipóteses ainda debatidas."
      ],
      "worked": [
        "Sítios arqueológicos anteriores à tradição Clovis indicam que a ocupação não pode ser reduzida a um único modelo cronológico ou tecnológico."
      ],
      "warnings": [
        "Evite tratar uma única rota ou data como explicação definitiva para toda a ocupação continental."
      ],
      "check": [
        "A comparação entre arqueologia, genética e paleoclima ajuda a reconstruir dispersões."
      ]
    },
    "Civilizações maias": {
      "theory": [
        "Sociedades maias desenvolveram-se na Mesoamérica com cidades, sistemas de escrita, calendários, agricultura e instituições políticas variadas. Diversas entidades políticas coexistiram; transformações de centros urbanos não representaram desaparecimento do povo maia.",
        "As sociedades maias ocuparam áreas que hoje integram México, Guatemala, Belize e partes de Honduras e El Salvador. Sua história inclui períodos convencionalmente denominados Pré-Clássico, Clássico e Pós-Clássico, com transformações regionais distintas. Cidades mantinham dinastias, redes de comércio e relações de aliança e conflito. A agricultura combinou estratégias adequadas a ambientes variados, incluindo manejo de água, cultivo de milho e outras plantas e aproveitamento de paisagens florestais.",
        "A escrita maia, de natureza logosilábica, permitia registrar nomes, datas, acontecimentos políticos e práticas rituais. A contagem do tempo empregava sistemas calendáricos articulados, e a matemática utilizava um sistema de base vinte com representação do zero. O enfraquecimento de certos centros no final do período Clássico não implica desaparecimento dos maias; mudanças ambientais, conflitos e relações políticas foram fatores estudados em combinações regionais. Em uma atividade, compare inscrições dinásticas com evidências de habitações comuns: os monumentos privilegiam governantes, enquanto a arqueologia doméstica ajuda a estudar alimentação e trabalho. Povos maias continuam presentes na América Central e no México. A diversidade de línguas e comunidades contemporâneas contradiz a ideia de uma civilização totalmente extinta."
      ],
      "worked": [
        "Inscrições em monumentos de cidades como Tikal e Palenque registram eventos dinásticos e políticos. Sistemas calendáricos articulavam observações e práticas rituais."
      ],
      "warnings": [
        "Maias não constituíram um único império centralizado e não desapareceram após o período clássico."
      ],
      "check": [
        "Povos e línguas maias continuam presentes na atualidade."
      ]
    },
    "Império Asteca": {
      "theory": [
        "O poder mexica consolidou-se em torno de Tenochtitlán e da Tríplice Aliança formada em 1428. Redes de tributos, comércio, alianças e coerção integraram diferentes sociedades da Mesoamérica.",
        "Tenochtitlán, construída na região lacustre do vale do México, tornou-se centro de um poder que se expandiu por alianças e conquistas. A Tríplice Aliança uniu Tenochtitlán, Texcoco e Tlacopan, embora a distribuição de poder se modificasse ao longo do tempo. Comunidades submetidas podiam manter autoridades locais, mas ficavam obrigadas a entregar tributos em produtos e outros recursos. Mercados e redes de mercadores especializados complementavam a arrecadação e conectavam diferentes regiões mesoamericanas.",
        "As chinampas, parcelas agrícolas construídas em ambientes lacustres rasos, favoreceram produção intensiva em determinadas áreas. Obras hidráulicas, canais e vias de circulação demonstram conhecimentos de adaptação ambiental. A conquista espanhola de 1519–1521 envolveu alianças com populações indígenas que buscavam objetivos próprios diante do poder mexica, além de epidemias e conflitos. Em um exercício, compare uma lista de tributos com vestígios de mercados urbanos: os primeiros revelam relações políticas de obrigação; os segundos permitem examinar trocas comerciais. Não confunda toda a população mesoamericana com os mexicas nem interprete a existência de rivais da aliança como apoio uniforme à colonização. O estudo exige distinguir estruturas imperiais, instituições locais e experiências de diferentes comunidades."
      ],
      "worked": [
        "Tenochtitlán organizou espaços urbanos e produção agrícola em ambiente lacustre. Grupos sujeitos ou rivais da aliança participaram de diferentes formas da conquista espanhola."
      ],
      "warnings": [
        "Asteca é denominação ampla; mexica identifica mais especificamente um povo central nesse poder."
      ],
      "check": [
        "O império não controlava todas as sociedades mesoamericanas da mesma maneira."
      ]
    },
    "Império Inca": {
      "theory": [
        "O Tawantinsuyu articulou vastas regiões andinas por administração, estradas, sistemas de trabalho, redes de depósitos e integração política. Diversidade ambiental e conhecimentos locais contribuíram para sua organização.",
        "O Tawantinsuyu expandiu-se especialmente durante o século XV a partir de Cusco, integrando populações de regiões que hoje pertencem a vários países andinos. A administração articulava comunidades locais, autoridades intermediárias e centros estatais. Redes de caminhos e depósitos favoreciam comunicação, transporte e distribuição de recursos. Obrigações de trabalho, conhecidas como mit'a em determinados contextos, mobilizavam comunidades para atividades estatais. A diversidade de altitudes permitia produzir alimentos diferentes, integrados por relações de intercâmbio e redistribuição.",
        "Os ayllus organizavam relações comunitárias cuja estrutura variava regionalmente. Terraços, sistemas de irrigação e técnicas de conservação permitiam aproveitar ambientes diversos. Quipus registravam dados por combinações de cordões, cores e nós, com usos contábeis bem documentados e outras possibilidades investigadas. A conquista espanhola ocorreu em contexto de disputa sucessória e foi acompanhada de alianças locais, epidemias e resistências prolongadas. Em uma atividade, imagine uma rede de depósitos distribuídos ao longo de caminhos andinos: ela ajuda a sustentar deslocamentos e responder a necessidades de abastecimento, mas não significa distribuição igualitária de todos os recursos. A organização inca deve ser compreendida em relação às comunidades incorporadas, sem reduzir as sociedades andinas ao período do domínio imperial."
      ],
      "worked": [
        "Terraços agrícolas adaptavam cultivos a relevos e altitudes; quipus registravam informações em sistemas de cordões e nós, com funções documentadas e outras em investigação."
      ],
      "warnings": [
        "Não confunda integração imperial com ausência de conflitos ou desigualdades."
      ],
      "check": [
        "Cusco foi centro político importante do poder inca."
      ]
    },
    "Povos originários": {
      "theory": [
        "Antes e depois da colonização, povos indígenas americanos desenvolveram formas diversas de organização territorial, política, econômica e cultural. Sua história inclui alianças, conflitos, intercâmbios, resistência e continuidade.",
        "As Américas abrigavam sociedades com línguas, formas de organização política e relações ambientais muito variadas antes da chegada europeia. Algumas desenvolveram centros urbanos e sistemas administrativos extensos; outras organizaram redes de aldeias, territórios de circulação e economias adaptadas a recursos locais. A agricultura, a pesca, a caça, o manejo florestal e o comércio podiam coexistir em diferentes combinações. A existência de paisagens modificadas por populações humanas demonstra que muitos ambientes não eram espaços intocados.",
        "A expansão colonial produziu perda territorial, epidemias, deslocamentos e imposição de novas instituições, mas os povos indígenas mantiveram formas de atuação política e cultural. Negociações, alianças, ações jurídicas e movimentos de resistência variaram conforme o lugar e a época. Em uma questão, compare a organização de uma cidade andina com uma rede de comunidades amazônicas: diferenças de densidade populacional ou centralização não constituem uma escala de superioridade cultural. Utilize a denominação específica dos povos sempre que a documentação permitir. Fontes indígenas, arqueologia e registros coloniais precisam ser confrontados para evitar que a perspectiva dos colonizadores seja tomada como descrição completa. A continuidade de povos originários no presente evidencia que suas histórias não se encerraram com o início da colonização."
      ],
      "worked": [
        "Sociedades andinas, mesoamericanas, amazônicas e de outras regiões empregaram estratégias diferentes de manejo ambiental, agricultura e organização comunitária."
      ],
      "warnings": [
        "Não trate os povos originários como grupo cultural único ou restrito ao passado."
      ],
      "check": [
        "A análise deve reconhecer autodenominações, territórios e perspectivas indígenas quando disponíveis."
      ]
    },
    "Conquista europeia": {
      "theory": [
        "A conquista europeia das Américas envolveu expedições, alianças com grupos locais, conflitos, epidemias, imposição de instituições coloniais e resistências. Seus processos e resultados variaram profundamente por território.",
        "A expansão marítima europeia esteve relacionada a interesses comerciais, disputas monárquicas e projetos de evangelização. A ocupação americana ocorreu em processos sucessivos, frequentemente condicionados por rivalidades e alianças entre populações locais. As epidemias introduzidas pelo contato transatlântico produziram consequências demográficas profundas, em interação com deslocamentos e condições coloniais de trabalho. Tecnologias e recursos europeus tiveram importância, mas não explicam isoladamente o estabelecimento de novos poderes.",
        "Os processos de conquista no Caribe, no México e nos Andes apresentaram diferenças de cronologia e organização política. Grupos indígenas adotaram estratégias diversas, desde negociação até resistência militar e reorganização comunitária. A imposição de tributos, trabalho coercivo e conversão religiosa transformou relações sociais, enquanto a conquista política permaneceu contestada em muitos territórios. Em uma análise, compare uma carta de um conquistador destinada à Coroa com uma narrativa indígena sobre o mesmo processo. O primeiro documento pode enfatizar legitimidade e serviços prestados; o segundo pode evidenciar perdas, conflitos ou interesses locais. Examine autoria, finalidade e condições de produção. A conquista não deve ser descrita como encontro pacífico uniforme nem como resultado inevitável de uma suposta superioridade cultural europeia."
      ],
      "worked": [
        "Na conquista do México central, forças espanholas atuaram com aliados indígenas que possuíam objetivos políticos próprios. Doenças introduzidas também afetaram populações locais."
      ],
      "warnings": [
        "Não explique a conquista apenas por superioridade tecnológica ou apresente povos indígenas como passivos."
      ],
      "check": [
        "Alianças locais foram fatores importantes, mas não anulam a coerção colonial."
      ]
    },
    "Colonização espanhola": {
      "theory": [
        "A monarquia espanhola estabeleceu vice-reinos, audiências e outras instituições de governo na América. Exploração mineral, tributos, formas coercivas de trabalho e hierarquias sociais articularam interesses imperiais e práticas locais.",
        "A administração colonial espanhola estruturou diferentes níveis de autoridade, incluindo vice-reinos, audiências e cabildos municipais. A Coroa buscava controlar arrecadação, comércio e nomeações, mas dependia de agentes e elites locais. A encomienda concedia a determinados colonizadores direitos sobre tributos ou trabalho de comunidades indígenas, acompanhados de deveres formalmente definidos, sem equivaler simplesmente à propriedade de terras. Outras instituições coercivas foram empregadas conforme as regiões e as atividades econômicas.",
        "A exploração de prata em Potosí e em centros da Nova Espanha articulou circuitos de abastecimento, transporte, trabalho e comércio internacional. A sociedade colonial produziu hierarquias associadas à origem, à condição jurídica, à riqueza e à posição social, embora categorias raciais e jurídicas não funcionassem de modo totalmente uniforme. A evangelização também envolveu conflitos e apropriações de práticas religiosas. Em uma questão, diferencie a mita colonial, que reorganizou obrigações de trabalho andinas em benefício da mineração, de formas comunitárias anteriores ao domínio espanhol. A continuidade de uma denominação não significa continuidade de finalidade ou relações de poder. A colonização deve ser investigada pela interação entre instituições imperiais, agentes econômicos, comunidades indígenas e populações africanas escravizadas."
      ],
      "worked": [
        "A mineração de prata em Potosí conectou trabalho compulsório, mercados regionais e circulação global de metais. A mita colonial transformou instituições andinas anteriores sob novas relações de poder."
      ],
      "warnings": [
        "Encomienda não era simplesmente concessão de propriedade territorial; envolvia direitos e obrigações sobre tributos ou trabalho indígena."
      ],
      "check": [
        "A colonização espanhola apresentou diferenças entre regiões e períodos."
      ]
    },
    "Colonização inglesa": {
      "theory": [
        "Colônias inglesas na América do Norte desenvolveram economias e instituições variadas, incluindo agricultura comercial, comércio marítimo, assentamentos familiares e sistemas de trabalho coercivo. Relações com povos indígenas envolveram negociação, ocupação e violência.",
        "As colônias inglesas na América do Norte foram constituídas por diferentes iniciativas privadas, religiosas e estatais. Companhias comerciais, proprietários e comunidades migrantes participaram do estabelecimento de assentamentos. Na região da Chesapeake, a produção de tabaco favoreceu grandes propriedades e formas coercivas de trabalho. Em partes da Nova Inglaterra, unidades familiares, pesca, comércio e atividades artesanais desempenharam papel relevante. As colônias centrais também desenvolveram economias agrícolas e urbanas diversificadas.",
        "A servidão contratada de europeus e a escravidão racial hereditária possuíam condições jurídicas distintas. A expansão das plantações intensificou a demanda por trabalho escravizado, enquanto legislações coloniais consolidaram hierarquias raciais. Relações com povos indígenas envolveram comércio, tratados, conflitos e perda territorial. Assembleias locais proporcionavam participação a determinados colonos, mas mulheres, indígenas, pessoas escravizadas e outros grupos eram excluídos ou limitados. Em uma atividade, compare registros de exportação de tabaco com a produção de um porto mercantil do norte: a diferença ajuda a explicar trajetórias econômicas regionais, mas não autoriza classificar todas as colônias setentrionais como livres de escravidão. A colonização inglesa não constitui um modelo único oposto à colonização ibérica; ambas apresentam diversidade institucional e exploração coerciva."
      ],
      "worked": [
        "Colônias da Nova Inglaterra e plantações do sul apresentaram estruturas econômicas distintas; a escravidão africana integrou economias coloniais em graus variados."
      ],
      "warnings": [
        "Não trate todas as treze colônias como sociedades economicamente iguais ou universalmente livres."
      ],
      "check": [
        "A autonomia de algumas instituições coloniais coexistiu com exclusão política e escravização."
      ]
    },
    "Independência dos EUA": {
      "theory": [
        "A independência das treze colônias britânicas resultou de disputas sobre tributação, representação, autonomia e autoridade imperial. A Declaração de 1776 expressou princípios políticos que conviveram com escravidão, exclusão indígena e restrições de cidadania.",
        "Após a Guerra dos Sete Anos, a Coroa britânica buscou ampliar arrecadação e reorganizar sua administração colonial. Medidas tributárias, como a Lei do Selo de 1765, mobilizaram oposição de setores coloniais. Assembleias, boicotes e congressos articularam reivindicações de autonomia e representação. A resistência evoluiu para ruptura política e guerra, embora parte da população permanecesse leal à Coroa ou buscasse objetivos diferentes dos dirigentes independentistas.",
        "A Declaração de Independência de 1776 formulou princípios de direitos e legitimidade do governo, enquanto a organização efetiva do novo Estado passou pela experiência dos Artigos da Confederação e pela Constituição de 1787. O federalismo distribuiu competências entre instituições nacionais e estaduais. A Declaração de Direitos, ratificada em 1791, acrescentou garantias constitucionais. Em uma questão, compare a afirmação de igualdade política com a continuidade da escravidão e das restrições à participação feminina e indígena. Essa contradição revela os limites da aplicação histórica de princípios universalistas, sem negar sua importância para reivindicações posteriores. A independência transformou relações de soberania e criou instituições republicanas, mas não representou emancipação social imediata de todas as populações do território."
      ],
      "worked": [
        "O lema de oposição à tributação sem representação sintetiza uma reivindicação colonial. A Constituição de 1787 estruturou instituições federais após a independência reconhecida em 1783."
      ],
      "warnings": [
        "Não confunda declaração de independência com reconhecimento internacional ou inclusão política universal."
      ],
      "check": [
        "A independência criou um novo Estado, mas manteve profundas contradições sociais."
      ]
    },
    "Independências hispano-americanas": {
      "theory": [
        "Independências na América espanhola envolveram crise da monarquia ibérica, juntas locais, conflitos militares, interesses regionais e mobilização de diferentes grupos sociais. Projetos de unidade e autonomias regionais coexistiram.",
        "A invasão napoleônica da Espanha em 1808 abriu uma crise de legitimidade monárquica que repercutiu nas instituições americanas. Juntas locais e movimentos políticos apresentaram posições variadas sobre autonomia e independência. Criollos, autoridades peninsulares, grupos indígenas, populações mestiças e pessoas escravizadas participaram dos conflitos com interesses heterogêneos. As relações entre regiões dependiam de redes econômicas, estruturas administrativas e capacidades políticas específicas.",
        "No México, a mobilização iniciada em 1810 por Miguel Hidalgo precedeu a independência de 1821, alcançada em condições políticas distintas. Na América do Sul, campanhas de Bolívar e San Martín contribuíram para a ruptura em diferentes territórios; a criação e dissolução da Grã-Colômbia evidenciaram dificuldades de integração institucional. Em uma atividade, compare a independência jurídica de um território com a transformação de suas relações de propriedade, trabalho e cidadania. O fim da autoridade metropolitana não extingue necessariamente desigualdades sociais herdadas da colonização. A fragmentação política posterior relacionou-se a projetos regionais, disputas de autoridade e condições econômicas variadas. Não utilize a trajetória brasileira como padrão para toda a América Latina: a independência hispano-americana envolveu múltiplos processos e formas de construção estatal."
      ],
      "worked": [
        "A crise de 1808 abriu disputas sobre legitimidade e soberania; lideranças como Simón Bolívar e José de San Martín atuaram em processos distintos de emancipação."
      ],
      "warnings": [
        "Não suponha que todas as independências tenham resultado de uma única liderança ou ocorrido simultaneamente."
      ],
      "check": [
        "A fragmentação política posterior relacionou-se a múltiplas disputas regionais e institucionais."
      ]
    }
  },
  "Brasil Colonial": {
    "Povos indígenas": {
      "theory": [
        "Antes da colonização portuguesa, o território hoje brasileiro era habitado por sociedades indígenas com línguas, cosmologias, técnicas e organizações políticas variadas. Agricultura, pesca, caça, coleta e manejo florestal assumiam formas distintas segundo o ambiente e as tradições locais.",
        "A ocupação indígena anterior a 1500 compreendia diferentes redes territoriais, formas de parentesco e sistemas de produção. Grupos de língua tupi ocupavam extensas áreas do litoral, mas não constituíam uma única unidade política. No interior, povos de várias famílias linguísticas desenvolveram trajetórias próprias. A produção de cerâmica, o manejo de plantas e a construção de aldeias podem ser investigados por registros arqueológicos, enquanto tradições orais preservam perspectivas sobre território, ancestralidade e relações sociais. A distribuição dos povos mudou ao longo do tempo e não corresponde às fronteiras estaduais atuais.",
        "O contato colonial alterou redes de troca, alianças e conflitos existentes. Epidemias, escravização e expulsões territoriais tiveram efeitos profundos, enquanto comunidades indígenas negociaram, resistiram e reorganizaram suas formas de vida. Em uma atividade, compare um relato missionário que descreve uma aldeia com vestígios arqueológicos de seus espaços domésticos. O primeiro pode refletir objetivos de evangelização; os segundos ajudam a compreender práticas materiais. Não utilize o rótulo indígena como se designasse uma cultura homogênea. A história desses povos continua no presente e inclui reivindicações de direitos territoriais e preservação de línguas."
      ],
      "worked": [
        "Vestígios de terras pretas amazônicas e estruturas de assentamento revelam intervenções humanas duradouras na paisagem, contrariando a ideia de uma floresta historicamente intocada."
      ],
      "warnings": [
        "Não trate os povos indígenas como uma cultura única, nem como populações sem história."
      ],
      "check": [
        "A diversidade linguística e territorial é fundamental para compreender as sociedades indígenas."
      ]
    },
    "Chegada portuguesa": {
      "theory": [
        "A expedição de Pedro Álvares Cabral chegou à costa em abril de 1500, no contexto das navegações portuguesas e da disputa europeia por rotas comerciais. O contato inicial abriu relações desiguais de intercâmbio, apropriação territorial e violência que se ampliaram com a colonização.",
        "A viagem de Cabral integrou a política marítima portuguesa de estabelecimento de conexões comerciais com o oceano Índico. O Tratado de Tordesilhas, firmado em 1494 entre Portugal e Castela, expressava pretensões europeias de divisão de espaços ultramarinos, sem reconhecer a soberania dos povos que já os habitavam. O desembarque de 1500 não produziu ocupação portuguesa imediata de todo o território. As primeiras expedições exploraram áreas costeiras, estabeleceram contatos e avaliaram possibilidades econômicas, em concorrência com navegadores de outras potências.",
        "A carta de Caminha foi dirigida ao rei de Portugal e contém descrições da paisagem e dos habitantes sob categorias culturais europeias. Uma análise histórica precisa distinguir observações, interpretações e expectativas de exploração ou conversão religiosa. Em um exercício, compare a expressão descobrimento com chegada portuguesa: a primeira pressupõe um ponto de vista europeu, enquanto a segunda identifica o acontecimento sem apagar a presença anterior de populações indígenas. A colonização sistemática ganhou força na década de 1530, com iniciativas de ocupação, produção agrícola e defesa da costa. É necessário separar o contato inicial das instituições coloniais desenvolvidas posteriormente."
      ],
      "worked": [
        "A carta de Pero Vaz de Caminha registra uma perspectiva portuguesa sobre o encontro. Sua análise exige considerar a finalidade do documento e a ausência de relatos indígenas equivalentes naquela fonte."
      ],
      "warnings": [
        "Chegada portuguesa não significa descoberta de território desabitado ou início da história local."
      ],
      "check": [
        "O contato de 1500 deve ser situado na expansão marítima e nas histórias indígenas preexistentes."
      ]
    },
    "Pau-brasil": {
      "theory": [
        "A exploração do pau-brasil, valorizado por sua madeira e corante, integrou os primeiros circuitos comerciais portugueses no litoral. Feitorias e trocas com grupos indígenas precederam e coexistiram com formas mais intensas de ocupação e coerção.",
        "O pau-brasil possuía substâncias utilizadas na produção de corantes valorizados na indústria têxtil europeia. Sua exploração inicial ocorreu em trechos da Mata Atlântica e mobilizou redes de transporte da madeira, armazenamento costeiro e comércio transatlântico. A Coroa portuguesa reivindicou controle sobre a atividade e recorreu a contratos e concessões. A extração não exigia inicialmente o mesmo tipo de investimento territorial necessário a uma plantação açucareira, embora dependesse de conhecimentos ambientais e trabalho das populações locais.",
        "As trocas de mercadorias entre europeus e grupos indígenas foram condicionadas por relações políticas, expectativas distintas e concorrência entre comerciantes portugueses e franceses. O escambo não deve ser confundido com ausência de exploração ou com concordância permanente das comunidades envolvidas. Em uma questão, compare uma feitoria dedicada ao armazenamento de madeira com um engenho açucareiro: a primeira integra principalmente a extração e circulação de um recurso; o segundo exige instalações produtivas e organização duradoura do trabalho agrícola. A passagem entre essas atividades não foi instantânea. O avanço colonial ampliou a apropriação de terras, a coerção e a transformação das paisagens, mostrando que comércio e ocupação territorial podiam atuar conjuntamente."
      ],
      "worked": [
        "O escambo podia envolver madeira obtida por trabalhadores indígenas em troca de objetos europeus; alianças e disputas locais influenciavam a relação comercial."
      ],
      "warnings": [
        "Não confunda exploração inicial de recursos com ocupação agrícola uniforme de todo o território."
      ],
      "check": [
        "A extração do pau-brasil integrou redes mercantis atlânticas."
      ]
    },
    "Capitanias hereditárias": {
      "theory": [
        "A Coroa portuguesa instituiu capitanias hereditárias na década de 1530, concedendo extensas faixas territoriais a donatários, com direitos e deveres definidos por instrumentos jurídicos. Buscava incentivar ocupação, defesa e exploração sem assumir integralmente seus custos.",
        "As cartas de doação e os forais regulamentavam poderes dos donatários, formas de arrecadação e deveres perante a Coroa. Os donatários podiam distribuir sesmarias e promover povoamento, mas não se tornavam proprietários soberanos de todas as terras da capitania. A monarquia conservava direitos e competências, inclusive sobre determinados produtos e relações externas. A extensão territorial das concessões contrastava com a limitada capacidade de administrar espaços distantes, marcados pela presença de povos indígenas e dificuldades de transporte.",
        "O desempenho das capitanias dependeu de investimentos, redes comerciais, condições ambientais e relações com grupos locais. Em Pernambuco, a expansão açucareira articulou produção, financiamento e exportação; em outras áreas, faltaram recursos ou ocorreram conflitos que dificultaram a ocupação. A criação do governo-geral não extinguiu imediatamente as capitanias, mas introduziu mecanismos de coordenação. Em uma atividade, compare a concessão de uma capitania com a distribuição de uma sesmaria: a primeira envolvia funções político-administrativas e direitos delegados; a segunda destinava-se à concessão de terras conforme regras de aproveitamento. Essa diferença ajuda a compreender a organização do domínio português sem projetar sobre ele o conceito moderno de propriedade absoluta."
      ],
      "worked": [
        "Pernambuco e São Vicente obtiveram resultados econômicos importantes em fases iniciais, enquanto outras capitanias enfrentaram problemas de recursos, conflitos e administração."
      ],
      "warnings": [
        "Donatários não eram proprietários soberanos independentes da Coroa; seus poderes eram delimitados."
      ],
      "check": [
        "As capitanias combinaram delegação administrativa e interesses econômicos coloniais."
      ]
    },
    "Governo-geral": {
      "theory": [
        "Criado em 1548 e instalado em Salvador em 1549 com Tomé de Sousa, o governo-geral buscou ampliar coordenação administrativa, defesa e fiscalização colonial. Coexistiu com capitanias e instituições locais.",
        "A instalação do governo-geral buscou coordenar capitanias dispersas e fortalecer a presença de agentes da Coroa. O regimento de Tomé de Sousa estabelecia orientações para administração, defesa, arrecadação e relações com populações indígenas. Salvador foi escolhida como sede em função de sua posição costeira e das possibilidades de circulação marítima. A estrutura administrativa incluía funções de justiça e fazenda, além de autoridades locais. A presença de jesuítas associou a expansão colonial a projetos de catequese e organização de aldeamentos.",
        "Governadores-gerais precisavam negociar com donatários, câmaras municipais, proprietários e instituições religiosas. A centralização pretendida pela Coroa era limitada pela distância, pelas condições de comunicação e pelos interesses locais. Em uma análise comparativa, identifique a função de uma câmara municipal na administração cotidiana de uma vila e a função do governador-geral na coordenação mais abrangente do território. Os dois níveis podiam cooperar ou entrar em conflito. Também é importante reconhecer que aldeamentos e políticas de conversão alteraram relações territoriais indígenas, com consequências distintas para cada comunidade. O governo-geral constitui uma etapa da construção institucional colonial, e não a criação imediata de uma administração uniforme em todo o Brasil."
      ],
      "worked": [
        "A criação de Salvador como centro administrativo favoreceu articulação entre autoridades régias, interesses econômicos e instituições religiosas, sem eliminar disputas locais."
      ],
      "warnings": [
        "O governo-geral não extinguiu imediatamente as capitanias hereditárias."
      ],
      "check": [
        "A medida reforçou a presença administrativa da Coroa portuguesa."
      ]
    },
    "Economia açucareira": {
      "theory": [
        "A produção açucareira colonial articulou cultivo de cana, engenhos, terras, crédito e comércio atlântico. Expandiu-se especialmente em áreas litorâneas do Nordeste, apoiada em trabalho coercivo indígena e, crescentemente, africano escravizado.",
        "A produção de açúcar exigia terras adequadas ao cultivo de cana, investimento em instalações de moagem e processamento, mão de obra e acesso a crédito e transporte. Os engenhos variavam em capacidade e organização. Lavradores que não possuíam instalações próprias podiam fornecer cana a proprietários de engenhos, estabelecendo relações contratuais e de dependência. A produção destinada ao mercado externo articulava-se ao abastecimento interno de alimentos, animais, madeira e ferramentas. A presença de comerciantes e financiadores evidencia que a economia colonial não se restringia ao espaço da plantation.",
        "O trabalho de pessoas escravizadas foi central para o funcionamento do sistema, tanto na lavoura quanto nas atividades especializadas de processamento. A produção também dependia de trabalhadores livres e de conhecimentos técnicos adquiridos em diferentes contextos atlânticos. Em uma questão, compare o preço obtido pelo açúcar no mercado externo com os custos de produção e financiamento: receita de exportação não equivale automaticamente ao lucro do proprietário. A concorrência de áreas açucareiras caribenhas e mudanças nas relações comerciais afetaram o setor em períodos posteriores. A análise deve integrar trabalho coercivo, concentração fundiária, comércio internacional e atividades de abastecimento, sem supor que toda a economia colonial fosse exclusivamente açucareira."
      ],
      "worked": [
        "O engenho compreendia instalações de processamento e relações de produção que incluíam lavradores, senhores, trabalhadores livres e escravizados. O açúcar circulava por redes comerciais internacionais."
      ],
      "warnings": [
        "A economia colonial não se limitava ao açúcar; produção de alimentos, pecuária e comércio interno também eram relevantes."
      ],
      "check": [
        "A análise deve relacionar produção, escravização, propriedade e mercados atlânticos."
      ]
    },
    "Escravidão africana": {
      "theory": [
        "A escravização de africanos e seus descendentes sustentou atividades econômicas coloniais por meio de coerção, violência e restrição de direitos. O tráfico atlântico conectou regiões africanas e americanas, e pessoas escravizadas desenvolveram formas variadas de resistência e organização comunitária.",
        "A escravidão colonial estabeleceu a condição de propriedade sobre pessoas e restringiu sua liberdade por instituições jurídicas e mecanismos de coerção. O tráfico trouxe indivíduos de numerosas sociedades africanas, com línguas, conhecimentos e trajetórias distintas. No Brasil, o trabalho escravizado foi empregado em plantações, mineração, atividades urbanas, serviços domésticos e outras ocupações. A condição jurídica podia ser transmitida pela maternidade, consolidando a reprodução do sistema entre gerações. As experiências variavam conforme atividade, região, sexo, idade e circunstâncias individuais.",
        "A resistência assumiu formas coletivas e individuais, incluindo criação de comunidades, preservação de parentesco, negociações, fugas e demandas de liberdade. A formação de quilombos demonstra capacidade de organização política diante da opressão, sem representar uma única estrutura social. Em uma atividade, compare um inventário que registra pessoas como patrimônio com uma ação judicial de liberdade. O primeiro evidencia a lógica econômica e jurídica dos proprietários; a segunda permite investigar estratégias de contestação. Registros produzidos por autoridades precisam ser confrontados com outras evidências para recuperar perspectivas das pessoas escravizadas. A escravidão não se resume ao tráfico nem ao trabalho agrícola: constituiu uma instituição social cuja violência deixou consequências duradouras."
      ],
      "worked": [
        "Quilombos, negociações cotidianas, ações judiciais, preservação de vínculos familiares e práticas culturais demonstram agência histórica em condições de opressão."
      ],
      "warnings": [
        "Evite descrever pessoas escravizadas exclusivamente como mão de obra ou negar sua capacidade de ação."
      ],
      "check": [
        "A escravidão constituiu uma instituição econômica, jurídica e social, não apenas uma relação laboral."
      ]
    },
    "Bandeirismo": {
      "theory": [
        "Expedições conhecidas como bandeiras partiram sobretudo de São Paulo e envolveram busca de metais, captura e escravização de indígenas e outras atividades. Sua expansão relacionou-se a disputas territoriais e interesses econômicos.",
        "As expedições organizadas a partir de São Paulo ocorreram em contextos de demanda por trabalhadores escravizados, busca de recursos e disputas por territórios. Participantes possuíam origens e posições sociais variadas, e o conhecimento de caminhos e ambientes por indígenas foi decisivo para deslocamentos no interior. As bandeiras voltadas à captura de pessoas provocaram violência contra numerosas comunidades e missões religiosas. Outras expedições relacionaram-se à identificação de áreas mineradoras ou à prestação de serviços a autoridades e proprietários.",
        "A ocupação portuguesa avançou além dos limites estabelecidos por Tordesilhas, mas a consolidação de fronteiras dependeu também de povoamento, fortificações, administração e acordos diplomáticos. O Tratado de Madri de 1750 adotou critérios relacionados à ocupação efetiva e a acidentes geográficos para negociar territórios ibéricos. Em uma atividade, compare uma representação comemorativa de um bandeirante com documentação sobre ataques a aldeamentos. A primeira pode refletir a construção posterior de uma memória regional; a segunda ajuda a compreender consequências da expansão para populações indígenas. Não confunda expansão territorial com progresso neutro. A análise histórica deve explicitar interesses econômicos, coerção e as perspectivas de comunidades atingidas."
      ],
      "worked": [
        "Ataques a missões jesuíticas e a comunidades indígenas evidenciam o caráter coercitivo de muitas expedições; a expansão territorial portuguesa também foi consolidada por negociações diplomáticas posteriores."
      ],
      "warnings": [
        "Não confunda bandeirismo com exploração heroica de espaços vazios."
      ],
      "check": [
        "A expansão colonial deve ser analisada junto às consequências para populações indígenas."
      ]
    },
    "Mineração": {
      "theory": [
        "A descoberta e exploração de ouro em escala significativa no final do século XVII e no século XVIII transformaram a ocupação do interior, a fiscalidade régia e os circuitos comerciais. O trabalho escravizado permaneceu central, embora existissem ocupações livres diversas.",
        "A expansão aurífera impulsionou a formação de vilas e redes de abastecimento na região das Minas Gerais e em outras áreas do interior colonial. A circulação de comerciantes, trabalhadores e autoridades modificou relações entre litoral e sertão. Além do ouro, a exploração de diamantes adquiriu relevância sob formas específicas de fiscalização. O trabalho escravizado foi empregado tanto na extração quanto em atividades complementares. A população urbana incluiu artesãos, vendedores, funcionários, religiosos e outros grupos com posições sociais variadas.",
        "A Coroa buscou arrecadar parte da produção mediante instrumentos fiscais como o quinto e as casas de fundição. A cobrança e os controles sobre circulação do metal geraram conflitos e possibilidades de contrabando. Em uma questão, identifique a diferença entre a riqueza extraída e a receita fiscal: o valor total produzido não é equivalente ao montante efetivamente recolhido pela administração. A mineração estimulou mercados de alimentos, transporte de animais e serviços, sem eliminar a agricultura de exportação em outras regiões. A redução da produção aurífera em determinadas áreas não significou desaparecimento imediato das vilas. A análise deve considerar a diversificação econômica, a estrutura escravista e as transformações territoriais."
      ],
      "worked": [
        "Vilas mineradoras estimularam mercados de alimentos, animais de transporte, serviços e manufaturas. A Coroa instituiu mecanismos de arrecadação como o quinto."
      ],
      "warnings": [
        "A mineração não eliminou a agricultura, a escravidão ou a concentração de riqueza."
      ],
      "check": [
        "A urbanização mineradora ampliou conexões econômicas entre diferentes regiões coloniais."
      ]
    },
    "Inconfidência Mineira": {
      "theory": [
        "A Inconfidência Mineira de 1789 foi uma conspiração contra o domínio português associada a tensões fiscais, interesses de setores locais e circulação de ideias de autonomia e república. Seus participantes apresentavam projetos e interesses diferentes.",
        "Na segunda metade do século XVIII, a diminuição da produção aurífera em determinadas áreas e as exigências fiscais da Coroa intensificaram tensões entre autoridades e setores da sociedade mineira. A possibilidade de cobrança extraordinária de tributos atrasados, conhecida como derrama, integrou o contexto da conspiração. Ideias iluministas e notícias da independência norte-americana circulavam entre participantes com formação e interesses diversos. Os projetos discutidos incluíam ruptura política e reorganização institucional, mas não constituíam um programa social consensual.",
        "A conspiração foi denunciada antes de concretizar seu projeto de levante. Os autos da devassa registraram depoimentos produzidos sob condições judiciais e devem ser examinados considerando pressões, estratégias de defesa e interesses das autoridades. Em uma atividade, compare a Inconfidência com a Conjuração Baiana de 1798, observando composição social e reivindicações sobre igualdade e escravidão. Diferenças entre os movimentos impedem tratá-los como equivalentes. A transformação de Tiradentes em símbolo republicano ocorreu posteriormente e mostra como a memória de acontecimentos pode ser reelaborada em novos contextos políticos. Distinga, portanto, o movimento de 1789 da construção de sua imagem pública nos séculos seguintes."
      ],
      "worked": [
        "A investigação e repressão do movimento resultaram em condenações; Tiradentes foi executado em 1792. Sua imagem foi posteriormente reelaborada como símbolo republicano."
      ],
      "warnings": [
        "O movimento não defendia de forma consensual a abolição da escravidão nem chegou a instaurar um governo."
      ],
      "check": [
        "É necessário distinguir a conspiração de 1789 de suas representações políticas posteriores."
      ]
    }
  },
  "Brasil Império": {
    "Independência de 1822": {
      "theory": [
        "A Independência resultou de conflitos sobre autoridade e autonomia após a transferência da corte portuguesa em 1808 e a Revolução Liberal do Porto de 1820. A ruptura política de 1822 estabeleceu uma monarquia independente, consolidada por disputas e negociações em diferentes províncias.",
        "A transferência da corte portuguesa para o Rio de Janeiro modificou a posição institucional da América portuguesa. A abertura dos portos em 1808 ampliou relações comerciais e a elevação do Brasil a reino em 1815 alterou sua situação jurídica. A Revolução Liberal do Porto exigiu reorganização constitucional da monarquia e retorno de D. João VI, criando divergências entre as Cortes portuguesas e setores políticos estabelecidos no Brasil. A permanência de D. Pedro em 1822 tornou-se parte de uma sequência de negociações e confrontos sobre autonomia.",
        "A declaração de independência não encerrou imediatamente as disputas provinciais nem garantiu reconhecimento externo. A incorporação de diferentes províncias ao novo Estado envolveu conflitos e acordos. Portugal reconheceu a independência em 1825, mediante negociação diplomática. Em uma questão, compare a ruptura de soberania com a continuidade de estruturas sociais: o Brasil deixou de integrar a monarquia portuguesa, mas manteve a escravidão e a concentração de propriedade. A escolha de uma monarquia constitucional diferenciou a trajetória brasileira de várias experiências republicanas hispano-americanas, embora todas apresentassem conflitos e permanências. Não reduza a independência à ação de um único personagem ou à data de sete de setembro."
      ],
      "worked": [
        "A resistência e os conflitos na Bahia, cuja independência local se consolidou em 1823, demonstram que a formação do novo Estado não se resumiu ao episódio do Ipiranga."
      ],
      "warnings": [
        "A independência não aboliu a escravidão nem instituiu cidadania universal."
      ],
      "check": [
        "Ruptura política e permanência das hierarquias sociais coexistiram em 1822."
      ]
    },
    "Constituição de 1824": {
      "theory": [
        "A Constituição outorgada por D. Pedro I em 1824 organizou a monarquia constitucional brasileira, instituiu quatro poderes e definiu mecanismos censitários de participação eleitoral. O Poder Moderador conferia ao imperador competências relevantes na organização institucional.",
        "A Constituição de 1824 estabeleceu uma monarquia hereditária e constitucional, com representação política organizada por critérios de renda e eleições indiretas. O Legislativo era bicameral, composto por Câmara dos Deputados e Senado; Executivo e Judiciário possuíam competências próprias. O Poder Moderador, atribuído ao imperador, permitia intervenções relevantes no funcionamento institucional, como nomeação de senadores a partir de listas e dissolução da Câmara nas condições constitucionais. O catolicismo permaneceu religião oficial, com tolerância limitada a outros cultos.",
        "A ordem constitucional reconhecia determinados direitos civis, mas coexistia com a escravidão e restrições à cidadania política. A centralização foi contestada por grupos que defendiam maior autonomia provincial. A Confederação do Equador em 1824 expressou projetos republicanos e críticas ao governo imperial em parte do Nordeste. Em uma atividade, diferencie a existência formal de uma Constituição da distribuição efetiva de poder entre instituições e grupos sociais. O voto censitário, por exemplo, não significa sufrágio universal. A outorga posterior à dissolução da Constituinte revela conflitos na formação da ordem política. O estudo dessa Constituição deve considerar tanto sua organização jurídica quanto os limites históricos da participação."
      ],
      "worked": [
        "A dissolução da Assembleia Constituinte de 1823 precedeu a outorga constitucional. A Confederação do Equador expressou oposição à centralização em parte do Nordeste."
      ],
      "warnings": [
        "Não confunda existência de constituição com plena democracia ou igualdade de direitos efetivos."
      ],
      "check": [
        "O Poder Moderador distinguia-se dos poderes Executivo, Legislativo e Judiciário."
      ]
    },
    "Primeiro Reinado": {
      "theory": [
        "O Primeiro Reinado (1822–1831) foi marcado pela construção do Estado independente, pela Constituição de 1824, por conflitos entre centralização e autonomia provincial e por dificuldades políticas e financeiras.",
        "O governo de D. Pedro I enfrentou a tarefa de estruturar instituições nacionais, assegurar reconhecimento diplomático e consolidar autoridade sobre as províncias. A Constituição de 1824 definiu uma ordem centralizada que provocou oposição em determinados setores. Despesas administrativas, endividamento e dificuldades fiscais limitaram a capacidade estatal. A dissolução da Assembleia Constituinte e a repressão a movimentos contrários ao governo contribuíram para questionamentos sobre a atuação imperial e os limites de sua autoridade.",
        "A Guerra da Cisplatina envolveu disputas pela região platina e produziu custos financeiros e políticos para o Império. A criação do Uruguai como Estado independente em 1828 resultou de negociações que encerraram o conflito entre Brasil e Províncias Unidas. A atuação de D. Pedro em questões sucessórias portuguesas também alimentou críticas de opositores brasileiros. Em uma atividade, organize os problemas do Primeiro Reinado em dimensões institucionais, econômicas e internacionais. Essa separação demonstra que a crise não derivou exclusivamente de um acontecimento. A abdicação de 1831 encerrou o governo de Pedro I, mas preservou a monarquia sob nova organização provisória. Analise a formação do Estado como processo de disputas, e não como resultado automático da independência."
      ],
      "worked": [
        "A Guerra da Cisplatina contribuiu para desgaste do governo, juntamente com disputas internas e críticas à atuação de D. Pedro I. A independência uruguaia foi reconhecida em 1828."
      ],
      "warnings": [
        "Não explique a instabilidade do período somente pela personalidade do imperador."
      ],
      "check": [
        "A consolidação institucional envolveu conflitos sobre distribuição de poder e recursos."
      ]
    },
    "Abdicação": {
      "theory": [
        "D. Pedro I abdicou em 7 de abril de 1831, diante de crescente oposição política, tensões econômicas e disputas em torno de seu governo. Seu filho, Pedro de Alcântara, era menor de idade, exigindo a formação de regências.",
        "Nos últimos anos do Primeiro Reinado, a oposição ao imperador reuniu grupos com diferentes propostas para o funcionamento da monarquia. Críticas à centralização política, dificuldades econômicas e envolvimento de D. Pedro nas questões dinásticas portuguesas contribuíram para o desgaste de seu governo. O assassinato do jornalista Líbero Badaró em 1830 intensificou tensões públicas, sem que a responsabilidade pessoal do imperador pelo crime esteja estabelecida. A Noite das Garrafadas, em março de 1831, evidenciou conflitos políticos e sociais nas ruas do Rio de Janeiro.",
        "Mudanças ministeriais e perda de sustentação política e militar antecederam a abdicação. Como Pedro de Alcântara não possuía idade constitucional para governar, foram estabelecidas regências. Em uma questão, distinga abdicação, que é a renúncia de um monarca, de proclamação republicana, que altera a forma de governo. O Brasil permaneceu monarquia em 1831. A formação das regências abriu disputas sobre competências do governo central, organização das províncias e participação de diferentes setores sociais. A queda de D. Pedro I deve ser examinada por meio da convergência de fatores, evitando explicá-la somente por sua personalidade ou por manifestações isoladas."
      ],
      "worked": [
        "A abdicação modificou o centro do poder político sem encerrar a monarquia. O período seguinte intensificou debates entre autonomia provincial e centralização."
      ],
      "warnings": [
        "Abdicação não equivale à proclamação da República."
      ],
      "check": [
        "A menoridade do herdeiro explica a adoção de um governo regencial."
      ]
    },
    "Período Regencial": {
      "theory": [
        "Entre 1831 e 1840, o Império foi governado por regências enquanto Pedro II era menor. Reformas como o Ato Adicional de 1834 alteraram a organização provincial, em meio a disputas políticas e conflitos sociais.",
        "A menoridade de Pedro II exigiu a organização de governos provisórios segundo as normas constitucionais. As regências trinas foram sucedidas pela regência una após reformas políticas. Disputas entre correntes que defendiam centralização ou autonomia provincial marcaram o período, embora suas posições não fossem inteiramente homogêneas. A Guarda Nacional, criada em 1831, integrou mecanismos de manutenção da ordem e mobilização de proprietários e autoridades locais, conectando poder estatal e relações políticas regionais.",
        "O Ato Adicional de 1834 criou assembleias legislativas provinciais e modificou a estrutura regencial. Posteriormente, a Lei de Interpretação do Ato Adicional de 1840 restringiu aspectos da descentralização. Revoltas em diferentes províncias revelaram tanto conflitos entre elites quanto reivindicações e resistências de grupos populares. Em uma atividade, compare uma reforma que transfere competências às províncias com outra que reforça a autoridade central. Identifique quais instituições ganham capacidade de decisão em cada caso. A antecipação da maioridade de Pedro II em 1840 encerrou a regência como forma de governo, mas não resolveu automaticamente todos os conflitos. A unidade territorial do Império foi construída por negociações, disputas e repressão."
      ],
      "worked": [
        "A criação de assembleias legislativas provinciais ampliou determinados espaços de autonomia; posteriormente, iniciativas centralizadoras reorientaram parte das reformas."
      ],
      "warnings": [
        "O período não foi uma simples ausência de governo ou experiência democrática universal."
      ],
      "check": [
        "A maioridade antecipada de Pedro II em 1840 encerrou a regência."
      ]
    },
    "Revoltas regenciais": {
      "theory": [
        "Revoltas regenciais expressaram conflitos distintos envolvendo elites provinciais, populações livres pobres, pessoas escravizadas e outros grupos. Cabanagem, Farroupilha, Balaiada, Sabinada e Revolta dos Malês não possuíam objetivos idênticos.",
        "A Cabanagem, na província do Pará, envolveu conflitos políticos e ampla participação de setores populares, incluindo indígenas, mestiços e trabalhadores pobres. A Balaiada, no Maranhão e áreas próximas, relacionou disputas entre elites a mobilizações de grupos socialmente marginalizados. A Sabinada, na Bahia, apresentou reivindicações de autonomia provincial em um contexto de oposição ao governo regencial. A Farroupilha, no sul, articulou interesses de proprietários, disputas fiscais e projetos políticos que incluíram experiências republicanas.",
        "A Revolta dos Malês de 1835 distinguiu-se pela organização de africanos muçulmanos escravizados e libertos em Salvador. As diferenças de composição e objetivos impedem definir todas as revoltas como movimentos separatistas ou como manifestações exclusivamente oligárquicas. Em uma atividade, selecione duas revoltas e compare localização, grupos participantes, reivindicações e resposta das autoridades. A comparação revela que conflitos sobre organização do Estado coexistiam com tensões raciais, econômicas e sociais. Documentos repressivos devem ser lidos criticamente, pois frequentemente classificavam participantes conforme interesses das autoridades. A análise dessas mobilizações demonstra que a consolidação imperial envolveu contestação de diferentes formas de poder, e que as populações pobres não foram agentes passivos nesse processo."
      ],
      "worked": [
        "A Revolta dos Malês, em Salvador em 1835, envolveu sobretudo africanos muçulmanos escravizados e libertos; a Farroupilha apresentou forte participação de setores proprietários no sul."
      ],
      "warnings": [
        "Não classifique todas as revoltas como separatistas ou movimentos conduzidos exclusivamente por elites."
      ],
      "check": [
        "Compare composição social, reivindicações e contexto regional de cada movimento."
      ]
    },
    "Segundo Reinado": {
      "theory": [
        "O Segundo Reinado (1840–1889) combinou estabilidade relativa das instituições imperiais, expansão cafeeira, escravidão, conflitos internacionais e mudanças sociais. Partidos e gabinetes operavam sob influência das competências imperiais.",
        "A antecipação da maioridade de Pedro II inaugurou uma fase de reorganização da autoridade imperial. Partidos Liberal e Conservador alternaram-se em gabinetes, com diferenças políticas e redes de apoio que não correspondiam exatamente a partidos de massa contemporâneos. A criação da presidência do Conselho de Ministros em 1847 integrou a prática parlamentar do período. O Poder Moderador permitia ao imperador influenciar mudanças ministeriais e eleições, produzindo uma dinâmica distinta do parlamentarismo britânico.",
        "A expansão da cafeicultura, a proibição do tráfico transatlântico e a transformação gradual das relações de trabalho modificaram a economia. A Guerra do Paraguai repercutiu nas finanças, na mobilização militar e no papel político do Exército. A abolição da escravidão e o crescimento de movimentos republicanos integraram as mudanças finais do regime. Em uma questão, compare estabilidade institucional relativa com participação política efetiva: a continuidade da monarquia não significava ausência de conflitos ou inclusão universal. A escravidão permaneceu legal durante quase todo o período. O Segundo Reinado precisa ser analisado conjuntamente em suas dimensões políticas, econômicas e sociais, evitando uma narrativa centrada exclusivamente na trajetória pessoal do imperador."
      ],
      "worked": [
        "O sistema parlamentar brasileiro do período possuía características próprias: o imperador podia intervir na escolha de gabinetes e na dissolução da Câmara, dentro da estrutura constitucional."
      ],
      "warnings": [
        "Estabilidade institucional não significou ausência de violência, exclusão política ou conflitos."
      ],
      "check": [
        "O período terminou com a deposição da monarquia em 1889."
      ]
    },
    "Café e economia": {
      "theory": [
        "A expansão cafeeira no século XIX fortaleceu setores proprietários e redes de exportação, crédito, transporte e comércio. A produção deslocou-se e diversificou-se regionalmente; trabalho escravizado e formas de trabalho livre coexistiram durante a transição.",
        "O cultivo comercial do café expandiu-se no Vale do Paraíba e posteriormente ganhou importância no oeste paulista e em outras regiões. A disponibilidade de terras, condições ambientais, financiamento e redes de exportação influenciaram essa expansão. A produção empregou intensamente trabalho escravizado, inclusive após a repressão ao tráfico atlântico em 1850, mediante circulação interna de pessoas escravizadas. Grandes propriedades coexistiram com atividades urbanas, comércio de abastecimento e serviços vinculados ao transporte.",
        "A expansão ferroviária facilitou o escoamento da produção para portos, enquanto casas comerciais, bancos e exportadores integravam diferentes etapas da cadeia econômica. A imigração subsidiada e formas de contratação como parceria e colonato ganharam importância em contextos específicos, com conflitos sobre remuneração e condições de trabalho. Em uma atividade, compare o custo do transporte terrestre antes e depois da implantação de uma ferrovia. Uma redução nesse custo pode ampliar a competitividade das regiões produtoras, mas não comprova distribuição igualitária da riqueza. A economia cafeeira contribuiu para acumulação de capital e crescimento de determinados centros urbanos. Não trate a transição ao trabalho livre como processo uniforme ou exclusivamente promovido por decisões dos fazendeiros."
      ],
      "worked": [
        "Ferrovias ligando regiões produtoras a portos reduziram custos de transporte e favoreceram a integração comercial. Imigração e contratos de trabalho tiveram participação crescente em algumas áreas."
      ],
      "warnings": [
        "Não descreva a substituição do trabalho escravizado como automática ou uniforme."
      ],
      "check": [
        "A cafeicultura articulou terra, trabalho, infraestrutura e mercado externo."
      ]
    },
    "Abolicionismo": {
      "theory": [
        "O abolicionismo brasileiro reuniu movimentos de pessoas negras, escravizadas e libertas, associações, jornalistas, juristas e outros grupos. A mobilização combinou fugas, ações judiciais, imprensa, campanhas e redes de apoio, pressionando instituições escravistas.",
        "A contestação da escravidão ocorreu durante toda a existência do sistema, mas ganhou novas articulações políticas no século XIX. A lei de 1831 proibiu a importação de pessoas escravizadas, embora o tráfico ilegal tenha continuado em larga escala. A Lei Eusébio de Queirós de 1850 ampliou sua repressão efetiva. A Lei do Ventre Livre de 1871 e a Lei dos Sexagenários de 1885 modificaram aspectos da instituição, mantendo mecanismos que retardavam ou restringiam a liberdade. Essas medidas foram acompanhadas por debates sobre propriedade, trabalho e cidadania.",
        "Pessoas escravizadas e libertas organizaram ações de liberdade, redes de apoio e fugas coletivas. Jornalistas, associações e intelectuais como José do Patrocínio e André Rebouças atuaram em campanhas públicas, enquanto Luiz Gama mobilizou argumentos jurídicos. Em uma atividade, compare uma lei gradualista com uma reivindicação pela abolição imediata: diferencie seus efeitos práticos sobre as pessoas submetidas ao cativeiro. A resistência cotidiana e a mobilização coletiva enfraqueceram a capacidade de reprodução da escravidão. A abolição não deve ser narrada como simples concessão benevolente de autoridades. Resultou de pressões múltiplas e de lutas conduzidas por sujeitos diretamente afetados pela instituição."
      ],
      "worked": [
        "Luiz Gama utilizou mecanismos jurídicos para defender a liberdade de pessoas escravizadas; organizações abolicionistas também promoveram arrecadações e auxílio a fugas."
      ],
      "warnings": [
        "A abolição não foi concessão isolada da monarquia nem resultado exclusivo da pressão externa."
      ],
      "check": [
        "A resistência das pessoas escravizadas foi componente decisivo do processo abolicionista."
      ]
    },
    "Lei Áurea": {
      "theory": [
        "A Lei n.º 3.353, de 13 de maio de 1888, declarou extinta a escravidão no Brasil. Foi resultado de prolongados conflitos e mobilizações, mas não estabeleceu políticas abrangentes de reparação, acesso à terra, educação ou inserção econômica para a população liberta.",
        "A Lei Áurea foi aprovada em um contexto de intensificação das mobilizações abolicionistas, fugas e mudanças nas relações políticas. Seu texto curto extinguiu juridicamente a escravidão e revogou disposições em contrário. A assinatura pela princesa Isabel ocorreu no exercício da regência, após aprovação parlamentar. A mudança atingiu a condição jurídica das pessoas ainda escravizadas, mas não criou um programa de distribuição fundiária ou de compensação às vítimas do sistema. A abolição legal deve ser diferenciada da conquista de condições materiais de liberdade.",
        "Após 1888, pessoas libertas buscaram reconstruir vínculos familiares, negociar contratos, deslocar-se e estabelecer comunidades. Racismo, desigualdade econômica e barreiras de escolarização limitaram oportunidades em diferentes regiões. Em uma atividade, compare o conteúdo da lei com registros sobre trabalho e moradia no período posterior: o primeiro demonstra ruptura jurídica, enquanto os segundos permitem investigar permanências e novas estratégias sociais. Evite concluir que a ausência de políticas reparatórias significou ausência de iniciativa das populações negras. Associações, imprensa negra e movimentos coletivos contribuíram para ampliar reivindicações de cidadania. O estudo da abolição precisa conectar a extinção formal do cativeiro à longa história das lutas por igualdade."
      ],
      "worked": [
        "Após a abolição jurídica, trabalhadores negros continuaram enfrentando barreiras de acesso a recursos e instituições, enquanto desenvolveram estratégias próprias de autonomia e organização."
      ],
      "warnings": [
        "Fim legal da escravidão não equivale ao fim do racismo ou da desigualdade racial."
      ],
      "check": [
        "A Lei Áurea representa ruptura jurídica com importantes permanências sociais."
      ]
    }
  },
  "Brasil República": {
    "Proclamação de 1889": {
      "theory": [
        "A República foi proclamada em 15 de novembro de 1889 por movimento militar associado a disputas entre setores políticos, militares e econômicos e ao desgaste da monarquia. A mudança de regime não resultou de ampla consulta popular.",
        "Nas últimas décadas do Império, a expansão do republicanismo, as tensões entre autoridades civis e militares e mudanças nas relações econômicas reduziram a sustentação de determinados setores da monarquia. A Questão Militar envolveu conflitos sobre disciplina e autonomia política de oficiais. A Questão Religiosa evidenciou divergências entre autoridades imperiais e eclesiásticas. A abolição alterou relações com parte dos proprietários, embora suas posições diante da monarquia não fossem uniformes. Esses elementos compuseram um contexto de crescente contestação institucional.",
        "O movimento de novembro de 1889 conduziu à instalação de um governo provisório, à saída da família imperial e à reorganização política do país. A transformação da forma de governo não significou inclusão imediata das maiorias sociais. Em uma atividade, compare a proclamação republicana com a Constituição de 1891: a primeira corresponde à ruptura política; a segunda estabeleceu regras jurídicas para a nova ordem. A participação de grupos civis e militares deve ser analisada sem pressupor apoio popular generalizado. A historiografia investiga também como diferentes grupos perceberam e reagiram à mudança. O federalismo e o presidencialismo republicanos representaram alterações institucionais, mas desigualdades e estruturas de poder local permaneceram."
      ],
      "worked": [
        "O governo provisório de Deodoro da Fonseca iniciou reorganização institucional e substituição da monarquia pelo regime republicano, formalizado constitucionalmente em 1891."
      ],
      "warnings": [
        "A proclamação não deve ser interpretada como participação popular unânime ou democratização imediata."
      ],
      "check": [
        "A mudança de regime ocorreu com continuidade de importantes hierarquias sociais."
      ]
    },
    "Constituição de 1891": {
      "theory": [
        "A primeira Constituição republicana estabeleceu federalismo, presidencialismo e separação formal entre Estado e Igreja. Ampliou autonomia estadual, mas manteve importantes restrições eleitorais, como exclusão de analfabetos e, na prática jurídica da época, das mulheres.",
        "A ordem constitucional republicana inspirou-se em elementos do federalismo e presidencialismo norte-americanos, adaptados às disputas políticas brasileiras. As antigas províncias tornaram-se estados com competências próprias, e a Presidência substituiu a chefia monárquica de Estado e governo. O Legislativo federal passou a funcionar por meio de Câmara e Senado, enquanto o Judiciário incorporou novas instituições. A separação entre Estado e Igreja modificou regras sobre casamento civil e organização religiosa, rompendo com aspectos do regime imperial.",
        "O voto deixou de depender diretamente de critérios censitários de renda, mas o direito eleitoral continuou restrito por exigências e exclusões. A ausência de mecanismos eficazes de proteção ao eleitor em muitos contextos favoreceu práticas de pressão e fraude. Em uma questão, compare autonomia estadual com soberania nacional: os estados possuíam competências constitucionais, mas integravam uma federação, não países independentes. Analise também a diferença entre igualdade jurídica declarada e participação política efetiva. A Constituição de 1891 deve ser relacionada à organização das elites regionais e às disputas sobre controle do governo federal. Sua promulgação consolidou a forma republicana sem instituir democracia eleitoral universal."
      ],
      "worked": [
        "O federalismo permitiu que estados organizassem instituições e receitas próprias dentro da ordem constitucional, fortalecendo elites regionais."
      ],
      "warnings": [
        "Não confunda voto formalmente previsto com participação política universal e livre de coerção."
      ],
      "check": [
        "A Constituição de 1891 substituiu a estrutura monárquica por instituições republicanas federativas."
      ]
    },
    "Coronelismo": {
      "theory": [
        "Coronelismo descreve relações de poder local e troca de apoio político na Primeira República, envolvendo elites municipais, autoridades estaduais e mecanismos de controle eleitoral. Dependência econômica e acesso desigual a serviços podiam sustentar essas relações.",
        "O conceito de coronelismo descreve um sistema de compromissos entre autoridades locais e instâncias superiores de governo, particularmente associado à Primeira República. Proprietários e chefes políticos municipais podiam exercer influência mediante controle de recursos, relações de dependência e intermediação de benefícios públicos. O título de coronel, relacionado historicamente à Guarda Nacional, tornou-se associado a formas de prestígio e poder local. A prática não era idêntica em todas as regiões e não se explicava apenas pela riqueza individual de um chefe.",
        "O voto aberto e a fragilidade dos mecanismos eleitorais possibilitavam formas de coerção e controle conhecidas como voto de cabresto. Governos estaduais buscavam apoio de redes municipais, enquanto lideranças locais negociavam acesso a cargos e obras. Em uma atividade, imagine um município onde um chefe político intermedeia serviços públicos em troca de apoio eleitoral. Essa relação ajuda a distinguir dependência clientelista de participação livre e programática. A política dos governadores envolveu mecanismos mais amplos de articulação entre estados e governo federal. Evite confundir coronelismo com qualquer liderança rural ou com a totalidade da política republicana. O conceito exige analisar relações institucionais, eleições e desigualdade de acesso ao Estado."
      ],
      "worked": [
        "Chefes locais negociavam apoio eleitoral com autoridades estaduais em troca de recursos e influência; eleitores podiam sofrer pressões em contextos de dependência."
      ],
      "warnings": [
        "Não reduza coronelismo à existência de proprietários rurais isolados ou suponha ausência de resistência."
      ],
      "check": [
        "O conceito destaca articulação entre poder privado local e instituições públicas."
      ]
    },
    "Revolta da Vacina": {
      "theory": [
        "A Revolta da Vacina ocorreu no Rio de Janeiro em 1904, em contexto de reformas urbanas, remoções, desigualdade social e vacinação obrigatória contra varíola. A oposição reuniu setores diversos, com motivações que ultrapassavam a questão sanitária.",
        "No início do século XX, o Rio de Janeiro passou por reformas destinadas à modernização urbana e ao combate a doenças. A administração de Pereira Passos promoveu intervenções no centro, com demolição de habitações populares e deslocamento de moradores. As campanhas sanitárias conduzidas sob a direção de Oswaldo Cruz combateram enfermidades como febre amarela e varíola. A imposição da vacinação obrigatória em 1904 intensificou conflitos em um ambiente de desconfiança, desigualdade e oposição política ao governo.",
        "A revolta reuniu participantes com motivações variadas, incluindo críticas à intervenção estatal no espaço doméstico, resistência às condições de implementação das políticas e descontentamento com reformas urbanas. Setores oposicionistas também buscaram aproveitar a crise. Em uma atividade, compare uma explicação exclusivamente baseada na recusa da vacina com outra que incorpora habitação, cidadania e métodos administrativos. A segunda permite compreender o contexto histórico sem negar a importância da vacinação no controle da varíola. A resistência à forma de aplicação de uma medida não equivale necessariamente a uma posição uniforme contra todo conhecimento científico. O episódio mostra a importância de investigar comunicação pública, condições sociais e legitimidade institucional."
      ],
      "worked": [
        "A demolição de moradias populares e a condução autoritária de determinadas políticas contribuíram para tensões. Medidas de saúde pública devem ser analisadas também pelas condições de implementação."
      ],
      "warnings": [
        "Não interprete o episódio como simples recusa irracional à ciência nem como prova de ineficácia da vacinação."
      ],
      "check": [
        "Políticas sanitárias, direitos individuais e desigualdade urbana estavam entrelaçados no conflito."
      ]
    },
    "Revolução de 1930": {
      "theory": [
        "A ruptura de 1930 depôs Washington Luís e impediu a posse de Júlio Prestes, conduzindo Getúlio Vargas ao governo provisório. A crise de 1929, disputas oligárquicas, oposição política e mobilização militar contribuíram para o processo.",
        "A disputa presidencial de 1930 evidenciou rupturas entre elites estaduais anteriormente articuladas ao governo federal. A indicação de Júlio Prestes por Washington Luís encontrou oposição de forças reunidas na Aliança Liberal, que lançou Getúlio Vargas. A crise econômica internacional de 1929 afetou as exportações cafeeiras e agravou dificuldades econômicas. A contestação do resultado eleitoral e o assassinato de João Pessoa contribuíram para a mobilização oposicionista, embora este último tivesse também motivações políticas locais.",
        "A deposição de Washington Luís ocorreu antes da posse prevista de Júlio Prestes, e Vargas assumiu o governo provisório. A reorganização institucional incluiu nomeação de interventores estaduais e ampliação do papel do governo federal. As disputas posteriores, como a Revolução Constitucionalista de 1932, revelaram divergências sobre centralização e constitucionalização. Em uma questão, diferencie mudança de coalizão política de transformação social imediata: a ascensão de Vargas alterou a distribuição do poder, mas preservou interesses de setores econômicos e produziu novas alianças. O termo Revolução de 1930 é uma denominação histórica cuja interpretação depende das dimensões analisadas. Não reduza o processo à crise do café nem a uma simples alternância eleitoral."
      ],
      "worked": [
        "A Aliança Liberal reuniu forças contrárias à candidatura governista. A reorganização posterior reduziu determinadas autonomias estaduais e ampliou a centralização federal."
      ],
      "warnings": [
        "Não atribua a ruptura exclusivamente à crise do café ou considere que eliminou todas as elites anteriores."
      ],
      "check": [
        "1930 inaugurou uma nova configuração política, com rupturas e continuidades."
      ]
    },
    "Estado Novo": {
      "theory": [
        "O Estado Novo (1937–1945) foi regime ditatorial de Getúlio Vargas, caracterizado pela suspensão de instituições representativas, repressão, censura, centralização e políticas de organização do trabalho e industrialização.",
        "O golpe de 1937 encerrou a experiência constitucional anterior e instaurou uma ordem autoritária sob Vargas. A Constituição de 1937 concentrou competências no Executivo, restringiu instituições representativas e permitiu formas amplas de controle político. A divulgação do falso Plano Cohen foi utilizada para legitimar a ruptura sob alegação de ameaça comunista. A atuação do Departamento de Imprensa e Propaganda, criado em 1939, articulou censura e produção de uma imagem pública favorável ao regime.",
        "Políticas industriais e trabalhistas ampliaram a intervenção estatal. A criação da Companhia Siderúrgica Nacional e a sistematização de normas pela CLT exemplificam essa orientação. O reconhecimento de direitos a determinadas categorias coexistiu com controle sindical e exclusões, especialmente de segmentos rurais e domésticos naquele período. Em uma atividade, compare legislação trabalhista com garantias de liberdade de organização política. A presença de proteção social não transforma automaticamente um regime autoritário em democracia. A participação brasileira na Segunda Guerra ao lado dos Aliados intensificou contradições entre política externa e ditadura interna. O encerramento do Estado Novo em 1945 abriu nova etapa institucional, mas várias estruturas administrativas e trabalhistas permaneceram."
      ],
      "worked": [
        "A Consolidação das Leis do Trabalho de 1943 sistematizou normas trabalhistas, enquanto o regime restringia autonomia sindical e participação política. Direitos sociais e autoritarismo coexistiram."
      ],
      "warnings": [
        "Não confunda concessão de direitos trabalhistas com garantia de liberdades democráticas."
      ],
      "check": [
        "O Estado Novo encerrou-se em 1945, em contexto de pressões internas e internacionais."
      ]
    },
    "República de 1946": {
      "theory": [
        "A Constituição de 1946 restabeleceu instituições democráticas após o Estado Novo. O período até 1964 foi marcado por competição partidária, industrialização, mobilização social e crises políticas, com limites importantes à participação e às liberdades em diferentes momentos.",
        "A deposição de Vargas em 1945 e as eleições daquele ano antecederam a promulgação da Constituição de 1946. A nova ordem restabeleceu poderes representativos, eleições e garantias individuais, com limites concretos de participação e episódios de restrição política. Partidos como PSD, UDN e PTB articularam diferentes bases sociais e projetos. O debate econômico envolveu industrialização, participação do Estado, investimentos estrangeiros e políticas voltadas ao trabalho e ao desenvolvimento.",
        "O governo de Juscelino Kubitschek promoveu o Plano de Metas e a construção de Brasília, buscando ampliar infraestrutura e produção industrial. O crescimento coexistiu com desequilíbrios financeiros e desigualdades regionais. A renúncia de Jânio Quadros em 1961 desencadeou uma crise sobre a posse de João Goulart, inicialmente resolvida por adoção do parlamentarismo, revertido em plebiscito em 1963. Em uma questão, diferencie competição eleitoral de estabilidade institucional: a existência de partidos e eleições não impediu crises sobre sucessão e distribuição de poder. As reivindicações por reformas de base intensificaram disputas nos anos seguintes. A República de 1946 deve ser compreendida como experiência democrática historicamente limitada e marcada por conflitos."
      ],
      "worked": [
        "Os governos de Vargas e Juscelino Kubitschek expressaram estratégias distintas de desenvolvimento econômico; a renúncia de Jânio Quadros em 1961 desencadeou crise sucessória."
      ],
      "warnings": [
        "Não apresente o período como democracia sem conflitos ou como caminho inevitável para o golpe."
      ],
      "check": [
        "A Constituição de 1946 restabeleceu uma ordem constitucional representativa."
      ]
    },
    "Golpe de 1964": {
      "theory": [
        "O golpe civil-militar de 1964 depôs João Goulart e instaurou uma ditadura militar que se estendeu até 1985. Disputas sobre reformas, mobilização social, anticomunismo e articulações políticas internas e internacionais compuseram seu contexto.",
        "No início da década de 1960, propostas de reformas agrária, tributária, educacional e urbana mobilizaram organizações sociais e encontraram oposição de setores empresariais, militares e políticos. A polarização ocorreu em contexto de inflação, disputas institucionais e Guerra Fria. A deposição de João Goulart em 1964 interrompeu a ordem constitucional democrática. O apoio de setores civis ao movimento e a atuação militar justificam a denominação golpe civil-militar, sem diluir a responsabilidade das autoridades que instauraram e mantiveram o regime.",
        "A ditadura utilizou atos institucionais, cassações, censura e repressão para limitar oposição e participação política. O AI-5, de dezembro de 1968, aprofundou a suspensão de garantias e a concentração do poder. A documentação de comissões da verdade e testemunhos de vítimas permite estudar violações de direitos humanos e responsabilidades institucionais. Em uma atividade, compare a manutenção formal de certas instituições legislativas com as restrições impostas à competição política. A existência de eleições controladas ou de normas jurídicas não caracteriza, por si só, um regime democrático. A história do período deve distinguir políticas econômicas, estruturas autoritárias, resistências sociais e consequências para os direitos fundamentais."
      ],
      "worked": [
        "Atos institucionais modificaram a ordem jurídica e restringiram direitos políticos. O AI-5, de 1968, aprofundou instrumentos de exceção e repressão."
      ],
      "warnings": [
        "Não confunda a justificativa apresentada pelos apoiadores do golpe com uma descrição neutra de seus resultados."
      ],
      "check": [
        "A ditadura envolveu censura, perseguição política e violações de direitos humanos documentadas."
      ]
    },
    "Redemocratização": {
      "theory": [
        "A redemocratização brasileira foi processo gradual de mobilização social, disputas institucionais, reorganização partidária e abertura política durante o final da ditadura. A campanha das Diretas Já fortaleceu reivindicações democráticas.",
        "A abertura política iniciada durante os governos militares ocorreu de maneira controlada e foi pressionada por mobilizações sociais, organizações profissionais, movimentos de trabalhadores e entidades de defesa dos direitos humanos. A Lei da Anistia de 1979 possibilitou o retorno de exilados e integrou uma transição marcada por controvérsias sobre responsabilização por violações. A reorganização partidária e a retomada de eleições estaduais ampliaram espaços de competição. Greves e movimentos populares demonstraram que a abertura não resultou somente de decisões tomadas no governo.",
        "A campanha das Diretas Já em 1983 e 1984 reuniu diferentes setores em defesa da eleição presidencial direta. A emenda constitucional correspondente não alcançou os votos necessários na Câmara, e a sucessão de 1985 ocorreu por eleição indireta. A Assembleia Nacional Constituinte instalada em 1987 elaborou a Constituição promulgada no ano seguinte. Em uma atividade, organize esses acontecimentos distinguindo ampliação de participação, transferência do governo a civis e consolidação de novas garantias constitucionais. São etapas relacionadas, mas não idênticas. A eleição presidencial direta de 1989 representou outro marco. A transição democrática foi um processo de negociação e mobilização, com permanências institucionais e disputas sobre memória."
      ],
      "worked": [
        "Em 1985, Tancredo Neves foi escolhido indiretamente pelo Colégio Eleitoral; após sua impossibilidade de assumir e morte, José Sarney exerceu a Presidência. A eleição presidencial direta ocorreu em 1989."
      ],
      "warnings": [
        "A redemocratização não se limitou à troca de governantes nem ocorreu em um único dia."
      ],
      "check": [
        "Movimentos sociais e a Assembleia Constituinte foram importantes na reconstrução institucional."
      ]
    },
    "Constituição de 1988": {
      "theory": [
        "Promulgada em 5 de outubro de 1988, a Constituição estabeleceu fundamentos democráticos, direitos individuais e sociais e mecanismos de participação e controle institucional. Resultou de processo constituinte marcado por negociações e mobilização de grupos sociais.",
        "A Assembleia Nacional Constituinte discutiu propostas de parlamentares, organizações sociais e cidadãos após o fim do regime militar. O texto constitucional estabeleceu a dignidade humana, a cidadania e o pluralismo político entre fundamentos da República. Organizou poderes e competências federativas, reconheceu direitos civis, políticos e sociais e instituiu mecanismos de controle e participação. A ampliação da proteção jurídica alcançou temas como saúde, educação, trabalho e direitos dos povos indígenas, sem eliminar automaticamente desigualdades existentes.",
        "A Constituição previu instrumentos de participação como plebiscito, referendo e iniciativa popular, além de garantias processuais. Em uma atividade, compare o reconhecimento constitucional de um direito social com sua implementação por legislação, financiamento e serviços públicos. O primeiro estabelece fundamento jurídico; a efetivação depende de instituições e políticas concretas. A criação do Sistema Único de Saúde foi desenvolvida posteriormente por legislação específica, a partir das diretrizes constitucionais. A análise deve reconhecer a Constituição como marco da redemocratização e como documento sujeito a emendas e interpretação institucional. Evite confundir a redação original de 1988 com todas as normas incorporadas posteriormente."
      ],
      "worked": [
        "O reconhecimento da saúde como direito de todos e dever do Estado fundamentou a organização constitucional do sistema público de saúde. Direitos indígenas e garantias sociais também foram incorporados."
      ],
      "warnings": [
        "Previsão constitucional não implica efetivação imediata e integral de todos os direitos."
      ],
      "check": [
        "A Constituição de 1988 é marco jurídico da reconstrução democrática brasileira."
      ]
    }
  },
  "Guerras Mundiais": {
    "Belle Époque e tensões": {
      "theory": [
        "Belle Époque designa convencionalmente um período de transformações culturais e tecnológicas na Europa entre o fim do século XIX e 1914. Prosperidade de determinados setores coexistiu com desigualdades, competição imperial, militarização e conflitos sociais.",
        "A expressão Belle Époque é uma denominação retrospectiva relacionada a experiências de prosperidade e inovação de determinados setores urbanos europeus. Eletricidade, transportes urbanos, cinema e imprensa de grande circulação transformaram práticas culturais e comerciais. Exposições internacionais apresentavam produtos industriais e representações do progresso técnico. Entretanto, o acesso a essas inovações era desigual, e trabalhadores enfrentavam problemas de jornada, habitação e segurança. Movimentos sindicais, socialistas e feministas questionavam estruturas políticas e sociais, demonstrando que a estabilidade do período era relativa.",
        "A expansão imperialista vinculou mercados europeus a territórios colonizados, e disputas por influência intensificaram rivalidades internacionais. A formação de alianças e os conflitos nos Bálcãs integraram um cenário de competição entre potências. Em uma atividade, compare um anúncio publicitário sobre uma inovação tecnológica com um documento de reivindicação trabalhista da mesma época. As duas fontes podem revelar experiências simultâneas, sem que uma invalide a outra. A ideia de uma época dourada não representa igualmente todas as classes sociais ou populações submetidas ao colonialismo. A Primeira Guerra Mundial rompeu expectativas de estabilidade e evidenciou contradições entre progresso técnico e organização política internacional."
      ],
      "worked": [
        "Exposições universais celebravam inovação industrial e técnica, enquanto discursos nacionalistas e disputas coloniais intensificavam rivalidades internacionais."
      ],
      "warnings": [
        "Não generalize a prosperidade das elites urbanas para todas as populações europeias ou colonizadas."
      ],
      "check": [
        "Modernização econômica e tensões políticas coexistiram no período anterior a 1914."
      ]
    },
    "Estopim de 1914": {
      "theory": [
        "A crise de julho de 1914 sucedeu o assassinato do arquiduque Francisco Ferdinando em Sarajevo. Rivalidades, alianças, decisões diplomáticas e mobilizações militares contribuíram para transformar uma crise regional em guerra internacional.",
        "O nacionalismo nos Bálcãs relacionava-se ao declínio do domínio otomano, à expansão de Estados regionais e a disputas entre grandes potências. A incorporação da Bósnia e Herzegovina pelo Império Austro-Húngaro em 1908 agravou tensões envolvendo a Sérvia e outros atores. Os compromissos diplomáticos existentes não determinavam automaticamente a entrada de todos os Estados em uma guerra, mas influenciavam expectativas de apoio, estratégias de negociação e percepções de segurança. A competição imperial e a militarização contribuíram para tornar a crise de 1914 particularmente difícil de resolver.",
        "Uma explicação histórica precisa separar condições estruturais, acontecimentos desencadeadores e decisões políticas. O assassinato de Sarajevo foi o estopim, mas não constitui explicação suficiente para a dimensão internacional do conflito. Compare o episódio com crises diplomáticas anteriores que não produziram guerra generalizada. Essa comparação permite investigar por que mecanismos de negociação falharam naquele contexto específico, sem tratar a guerra como resultado inevitável. Em exercícios, uma alternativa que aponta apenas rivalidades econômicas ou apenas o atentado omite outras dimensões relevantes. A compreensão causal depende de relacionar os interesses e as decisões dos governos ao contexto de tensão acumulada."
      ],
      "worked": [
        "Distinguir o acontecimento desencadeador das condições anteriores permite compreender por que uma crise balcânica produziu consequências tão amplas."
      ],
      "warnings": [
        "Não apresente um atentado isolado como explicação completa da guerra."
      ],
      "check": [
        "O estopim atua em um contexto de causas estruturais e decisões políticas."
      ]
    },
    "Trincheiras": {
      "theory": [
        "A guerra de trincheiras tornou-se característica de extensas áreas da Frente Ocidental, associada a impasses militares prolongados, condições sanitárias precárias e desgaste humano. O conflito também incluiu frentes com dinâmicas diferentes.",
        "A imobilização de extensas áreas da Frente Ocidental transformou a experiência de combate e a organização da vida militar. O conflito industrial exigiu abastecimento contínuo, transporte, assistência médica e substituição de efetivos. Soldados conviveram com exposição ao frio, umidade, doenças, falta de repouso e separação prolongada de suas famílias. A administração dos exércitos mobilizou conhecimentos médicos e logísticos, enquanto trabalhadores civis sustentavam atividades de produção e transporte. Outras frentes da guerra apresentaram experiências distintas, o que impede generalizar a imobilidade para todo o conflito.",
        "Cartas, fotografias, diários e registros hospitalares são fontes para investigar condições de vida e consequências humanas. A correspondência podia ser afetada por censura e pela intenção de tranquilizar familiares, de modo que seus silêncios também exigem análise. Em uma atividade, compare um cartaz oficial que valoriza o dever patriótico com um depoimento que descreve dificuldades vividas por combatentes. O primeiro revela estratégias de mobilização; o segundo, aspectos da experiência individual. Não se deve atribuir o mesmo testemunho a todos os soldados. A guerra de trincheiras evidencia relações entre transformação tecnológica, capacidade industrial, desgaste humano e mobilização social."
      ],
      "worked": [
        "Cartas e diários de combatentes permitem investigar medo, rotina, doença, saudade e percepções do conflito, confrontando experiências individuais com discursos públicos."
      ],
      "warnings": [
        "Não generalize as condições da Frente Ocidental para todas as frentes da guerra."
      ],
      "check": [
        "O impasse prolongado ampliou a mobilização econômica e o desgaste social."
      ]
    },
    "Entrada dos EUA em 1917": {
      "theory": [
        "Os Estados Unidos entraram na Primeira Guerra Mundial em abril de 1917, após período de neutralidade formal. Interesses econômicos, ataques ao comércio marítimo e conflitos diplomáticos influenciaram a decisão política.",
        "A neutralidade norte-americana nos primeiros anos da guerra coexistiu com intensas relações comerciais e financeiras com países europeus. O conflito afetou a circulação marítima e produziu divergências sobre direitos de países neutros. A retomada alemã da guerra submarina irrestrita em 1917 e a divulgação do telegrama Zimmermann contribuíram para mudanças no debate político. O governo de Woodrow Wilson apresentou a participação como defesa de princípios de segurança internacional e organização da paz, embora diferentes setores da sociedade possuíssem posições variadas.",
        "A intervenção ampliou a integração da capacidade produtiva, financeira e militar norte-americana ao esforço dos Aliados. No pós-guerra, Wilson propôs princípios para reorganização internacional, incluindo a criação de uma associação de Estados. Entretanto, o Senado norte-americano não ratificou o Tratado de Versalhes, e os Estados Unidos não ingressaram na Liga das Nações. Em uma atividade, compare a justificativa presidencial para participar da guerra com a oposição doméstica à adesão à Liga. Os documentos ilustram que atuação internacional do Executivo e aprovação legislativa não são equivalentes. A entrada dos Estados Unidos alterou o equilíbrio do conflito, mas não deve ser considerada a única causa da vitória aliada."
      ],
      "worked": [
        "A participação norte-americana ampliou recursos financeiros, produtivos e humanos disponíveis aos Aliados e fortaleceu o papel internacional do país no pós-guerra."
      ],
      "warnings": [
        "Não atribua a vitória aliada exclusivamente à entrada dos Estados Unidos."
      ],
      "check": [
        "A decisão de 1917 alterou o equilíbrio de recursos do conflito."
      ]
    },
    "Tratado de Versalhes": {
      "theory": [
        "Assinado em 1919, o Tratado de Versalhes estabeleceu condições de paz entre a Alemanha e potências aliadas, incluindo restrições militares, perdas territoriais e obrigações de reparação. Sua aplicação e contestação marcaram a política do entreguerras.",
        "A conferência de paz de Paris reuniu potências vencedoras com objetivos parcialmente divergentes. A França buscava garantias de segurança, enquanto outras delegações apresentavam propostas sobre equilíbrio internacional, reconstrução econômica e organização territorial. O tratado impôs à Alemanha perdas territoriais, limitações militares e obrigações de reparação. A cláusula de responsabilidade pelos danos da guerra forneceu fundamento jurídico para essas obrigações, tornando-se objeto de intensa contestação política no país derrotado.",
        "As condições de paz devem ser relacionadas à trajetória da República de Weimar, às crises econômicas e às disputas políticas internas. A hiperinflação de 1923 e a depressão internacional iniciada em 1929 foram fenômenos distintos, cuja explicação não se reduz ao tratado. A criação da Liga das Nações expressou um esforço de cooperação internacional, embora a instituição enfrentasse limitações de participação e capacidade de atuação. Em uma atividade, diferencie uma disposição territorial, uma obrigação financeira e uma proposta de segurança coletiva. Cada elemento possuía consequências próprias. A crítica ao Tratado de Versalhes foi explorada por movimentos nacionalistas e extremistas, mas a ascensão do nazismo resultou também de escolhas políticas e condições sociais posteriores."
      ],
      "worked": [
        "A responsabilização prevista no artigo 231 serviu de base jurídica para reparações e tornou-se objeto de disputas políticas na Alemanha."
      ],
      "warnings": [
        "O Tratado não explica sozinho a ascensão nazista ou a Segunda Guerra Mundial."
      ],
      "check": [
        "Crises econômicas, decisões políticas e propaganda também influenciaram a instabilidade posterior."
      ]
    },
    "Ascensão do nazismo": {
      "theory": [
        "O nazismo cresceu na Alemanha em contexto de crise política e econômica, nacionalismo radical, antissemitismo e oposição à democracia. Hitler foi nomeado chanceler em 1933; o regime consolidou ditadura por repressão, propaganda e desmonte institucional.",
        "A República de Weimar enfrentou conflitos institucionais, polarização política e crises econômicas. O Partido Nazista combinou nacionalismo radical, antissemitismo, rejeição da democracia e propaganda voltada à mobilização de setores sociais diversos. A Grande Depressão ampliou desemprego e insegurança, favorecendo a radicalização política. Embora o partido obtivesse expressivo apoio eleitoral, Hitler chegou à chancelaria por nomeação presidencial em janeiro de 1933, em contexto de negociações com elites conservadoras. É incorreto afirmar que a ditadura resultou de uma eleição que lhe concedeu poderes ilimitados.",
        "O regime eliminou gradualmente as garantias democráticas, reprimiu adversários e subordinou instituições à autoridade nazista. A Lei de Plenos Poderes de 1933 foi um marco da concentração de competências governamentais. O antissemitismo tornou-se fundamento de políticas estatais de exclusão e perseguição, posteriormente ampliadas. Em uma atividade, compare resultados eleitorais com mudanças institucionais: popularidade de um partido e autorização legal para suprimir direitos são questões distintas. Analise o contexto da crise sem apresentá-la como justificativa para a violência nazista. A história da ascensão do regime evidencia a importância das instituições democráticas, da proteção de minorias e da responsabilização dos agentes políticos."
      ],
      "worked": [
        "A Grande Depressão agravou desemprego e insegurança, explorados eleitoralmente por forças extremistas. Alianças entre elites conservadoras e nazistas também contribuíram para sua chegada ao poder."
      ],
      "warnings": [
        "Não apresente o nazismo como resposta econômica inevitável ou como movimento apoiado unanimemente pela população."
      ],
      "check": [
        "Racismo, antissemitismo e autoritarismo eram elementos centrais da ideologia nazista."
      ]
    },
    "Invasão da Polônia": {
      "theory": [
        "A invasão alemã da Polônia em setembro de 1939 marcou o início convencional da Segunda Guerra Mundial na Europa. O contexto incluiu expansionismo nazista, fracassos diplomáticos e o pacto germano-soviético com acordos secretos sobre áreas de influência.",
        "Durante a década de 1930, a política expansionista nazista buscou revisar fronteiras e subordinar outros territórios. A anexação da Áustria e a crise envolvendo a Tchecoslováquia demonstraram a fragilidade dos mecanismos de segurança internacional. O Acordo de Munique de 1938 expressou uma tentativa de evitar guerra por meio de concessões, mas não encerrou as ambições expansionistas alemãs. O pacto germano-soviético de agosto de 1939 incluiu acordos secretos sobre áreas de influência no leste europeu, modificando o contexto diplomático imediato.",
        "A agressão à Polônia representou uma ruptura decisiva das tentativas de preservar a paz europeia. As declarações de guerra britânica e francesa ampliaram o conflito, e o território polonês sofreu ocupação e divisão entre potências. A população civil enfrentou repressão, deslocamentos e profundas violações de direitos. Em uma questão, diferencie a expansão anterior a 1939 do acontecimento convencionalmente utilizado para marcar o começo da guerra na Europa. Na Ásia, conflitos relacionados à expansão japonesa já estavam em curso. Uma cronologia global deve explicitar essas diferentes escalas. A responsabilidade pela agressão não pode ser confundida com a análise dos antecedentes diplomáticos."
      ],
      "worked": [
        "Reino Unido e França declararam guerra à Alemanha após a agressão contra a Polônia. A União Soviética também ocupou parte do território polonês naquele mês."
      ],
      "warnings": [
        "A cronologia europeia de 1939 não exclui conflitos anteriores na Ásia."
      ],
      "check": [
        "A invasão exemplifica a ruptura da ordem internacional do entreguerras."
      ]
    },
    "Holocausto": {
      "theory": [
        "O Holocausto foi o genocídio sistemático dos judeus europeus perpetrado pelo regime nazista e seus colaboradores. A perseguição envolveu discriminação legal, exclusão, deportação e extermínio; outros grupos também sofreram perseguição e assassinato sob políticas nazistas.",
        "O antissemitismo nazista transformou preconceitos e teorias raciais em políticas estatais de exclusão e perseguição. As Leis de Nuremberg de 1935 retiraram direitos e institucionalizaram discriminações. Durante a guerra, o regime e seus colaboradores radicalizaram essas políticas até o genocídio sistemático dos judeus europeus. A perseguição nazista também atingiu Roma e Sinti, pessoas com deficiência, opositores políticos, homossexuais e outros grupos, com políticas e experiências específicas que devem ser distinguidas historicamente.",
        "A investigação do genocídio utiliza registros oficiais, testemunhos, arquivos comunitários e documentação de julgamentos. O cruzamento de fontes permite estabelecer responsabilidades, reconhecer a experiência das vítimas e combater a negação histórica. Em uma atividade, compare uma lei discriminatória com o testemunho de uma pessoa privada de direitos por sua aplicação. A primeira evidencia a estrutura institucional da perseguição; o segundo revela efeitos sobre trajetórias individuais. A educação sobre o Holocausto deve reconhecer a singularidade histórica do genocídio, sem hierarquizar o sofrimento das vítimas nem transformar violência em espetáculo. Preservação da memória, análise crítica de discursos de ódio e defesa da dignidade humana são dimensões fundamentais de seu estudo."
      ],
      "worked": [
        "Testemunhos de sobreviventes, documentação administrativa e estudos históricos permitem compreender a responsabilidade de instituições e agentes e preservar a memória das vítimas."
      ],
      "warnings": [
        "Não relativize ou negue o genocídio documentado, nem confunda grupos perseguidos e políticas específicas sem distinção histórica."
      ],
      "check": [
        "O antissemitismo racial e a política estatal de extermínio são centrais para compreender o Holocausto."
      ]
    },
    "Dia D": {
      "theory": [
        "O Dia D, em 6 de junho de 1944, foi um marco da campanha aliada para libertar a Europa ocidental da ocupação nazista. A abertura de uma frente ocidental ampliou a pressão sobre a Alemanha, em conjunto com a atuação soviética no leste e outras campanhas.",
        "A cooperação aliada durante a Segunda Guerra exigiu coordenação política, produção industrial, transporte e mobilização de recursos de vários países. A abertura de uma frente na Europa ocidental em 1944 integrou uma estratégia mais ampla de derrota da Alemanha nazista. O significado da campanha da Normandia deve ser relacionado a outros esforços de guerra, entre eles a atuação soviética no leste, as campanhas no Mediterrâneo e a resistência em territórios ocupados. A contribuição de cada sociedade precisa ser examinada em seu contexto.",
        "A libertação de territórios ocupados não ocorreu de maneira instantânea, e as populações civis enfrentaram destruição de infraestrutura, deslocamentos e dificuldades de abastecimento. Em uma atividade, compare um documento diplomático sobre cooperação aliada com um registro civil sobre reconstrução de uma comunidade francesa. Os dois materiais permitem distinguir objetivos internacionais e consequências locais. O desembarque foi um marco importante, mas não encerrou por si só a guerra nem explica isoladamente a derrota alemã. Sua memória pública varia conforme a experiência dos países envolvidos. Uma interpretação equilibrada considera a multiplicidade de frentes, a participação de diferentes aliados e os impactos humanos da libertação."
      ],
      "worked": [
        "O significado histórico do desembarque na Normandia deve ser relacionado à cooperação entre países aliados e ao esforço econômico e humano de várias sociedades."
      ],
      "warnings": [
        "Não atribua a derrota do nazismo exclusivamente ao Dia D ou a uma única potência."
      ],
      "check": [
        "A libertação da Europa resultou de múltiplas frentes e ações de resistência."
      ]
    },
    "Fim da Segunda Guerra": {
      "theory": [
        "A Alemanha nazista capitulou em maio de 1945 e o Japão anunciou sua rendição em agosto, formalizada em setembro. O pós-guerra envolveu reconstrução, deslocamentos populacionais, julgamentos de crimes e reorganização das relações internacionais.",
        "O encerramento do conflito ocorreu em momentos diferentes na Europa e na Ásia. A capitulação alemã, em maio de 1945, colocou fim à guerra europeia, enquanto o conflito contra o Japão continuou até sua rendição. Os bombardeios atômicos de Hiroshima e Nagasaki e a entrada soviética na guerra contra o Japão integraram o contexto final, cujas relações causais são objeto de debate historiográfico. A destruição material e os deslocamentos de populações exigiram extensos esforços de reconstrução e assistência.",
        "Os julgamentos de Nuremberg e Tóquio contribuíram para o desenvolvimento da responsabilização internacional por crimes de guerra e crimes contra a humanidade, embora apresentassem características e limites próprios. A criação da ONU e a posterior Declaração Universal dos Direitos Humanos expressaram iniciativas de organização internacional após a experiência da guerra. Em uma questão, compare a assinatura de um instrumento de rendição com a elaboração de instituições de segurança coletiva: a primeira encerra uma relação de conflito militar; a segunda busca estabelecer regras para o futuro. A reorganização mundial também favoreceu processos de descolonização e aprofundou a rivalidade entre Estados Unidos e União Soviética. A paz de 1945 não significou o fim de todos os conflitos internacionais."
      ],
      "worked": [
        "A criação da Organização das Nações Unidas em 1945 expressou esforços de cooperação internacional. A rivalidade entre Estados Unidos e União Soviética logo condicionou a nova ordem."
      ],
      "warnings": [
        "A vitória militar não encerrou imediatamente conflitos, crises humanitárias ou consequências da guerra."
      ],
      "check": [
        "A reorganização internacional do pós-guerra contribuiu para a formação da Guerra Fria."
      ]
    }
  },
  "Guerra Fria": {
    "Origens da bipolaridade": {
      "theory": [
        "Após 1945, Estados Unidos e União Soviética emergiram como potências centrais, com projetos políticos e econômicos rivais e disputas por influência. A bipolaridade não eliminou a autonomia de outros Estados ou movimentos.",
        "A derrota das potências do Eixo modificou a distribuição do poder internacional. Estados Unidos e União Soviética possuíam recursos militares, influência diplomática e projetos políticos distintos, enquanto países europeus enfrentavam reconstrução e reorganização de suas instituições. Divergências sobre o futuro da Alemanha e da Europa oriental revelaram tensões entre antigos aliados. A formação de áreas de influência combinou acordos econômicos, relações diplomáticas, alianças e disputas internas em diferentes países. O antagonismo foi intensificado pela capacidade nuclear e pelo temor de confronto direto.",
        "O conceito de bipolaridade descreve a concentração relativa de poder em dois polos, mas não implica controle absoluto das demais sociedades. A ruptura entre China e União Soviética e as iniciativas do Movimento dos Não Alinhados exemplificam limites dessa interpretação. Em uma atividade, compare um acordo de segurança europeu com uma declaração de cooperação de países afro-asiáticos. O primeiro pode revelar a organização dos blocos; a segunda, projetos de autonomia internacional. A Guerra Fria também envolveu conflitos regionais e competições científicas, culturais e econômicas. O estudo de suas origens precisa distinguir divergências ideológicas, interesses estratégicos e decisões concretas dos governos."
      ],
      "worked": [
        "A divisão da Alemanha e as divergências sobre a reorganização europeia exemplificaram tensões entre antigos aliados. Outros países buscaram alternativas de alinhamento."
      ],
      "warnings": [
        "Não reduza todos os conflitos internacionais do período a decisões de Washington e Moscou."
      ],
      "check": [
        "A Guerra Fria combinou rivalidade ideológica, estratégica, econômica e tecnológica."
      ]
    },
    "Doutrina Truman": {
      "theory": [
        "Anunciada em 1947, a Doutrina Truman expressou a política norte-americana de contenção da expansão da influência comunista, inicialmente associada à assistência à Grécia e à Turquia.",
        "A política de contenção foi formulada no contexto de divergências sobre a organização internacional após 1945. A Grécia enfrentava uma guerra civil, enquanto a Turquia estava situada em região de importância estratégica para relações entre Mediterrâneo e mar Negro. Dificuldades financeiras britânicas reduziram a capacidade de manter apoio aos governos da região. Em março de 1947, Truman solicitou ao Congresso recursos para assistência à Grécia e à Turquia, vinculando a iniciativa a uma interpretação mais abrangente da rivalidade internacional.",
        "A doutrina influenciou a orientação externa norte-americana, embora a contenção assumisse instrumentos diferentes conforme o contexto. Assistência econômica, alianças e relações diplomáticas não constituíam modalidades idênticas de atuação. O discurso oficial apresentava o apoio como defesa de sociedades livres, mas a aplicação da política também envolveu cooperação com governos autoritários em diferentes períodos. Em uma atividade, compare a justificativa pública de uma política externa com as características de um governo beneficiado. A diferença permite investigar tensões entre princípios declarados e interesses estratégicos. Não confunda a Doutrina Truman, uma orientação política, com o Plano Marshall, um programa específico de recuperação econômica europeia."
      ],
      "worked": [
        "O discurso de Truman justificava apoio a governos considerados ameaçados, vinculando assistência externa à estratégia internacional dos Estados Unidos."
      ],
      "warnings": [
        "Não interprete a doutrina apenas como ajuda econômica desprovida de objetivos geopolíticos."
      ],
      "check": [
        "Contenção tornou-se orientação importante da política externa norte-americana na Guerra Fria."
      ]
    },
    "Plano Marshall": {
      "theory": [
        "O Programa de Recuperação Europeia, anunciado em 1947 e implementado a partir de 1948, ofereceu assistência norte-americana à reconstrução de países europeus. Associou recuperação econômica, estabilização política e interesses estratégicos.",
        "Após a guerra, diversos países europeus enfrentavam danos à infraestrutura, escassez de produtos, dificuldades financeiras e necessidade de recompor atividades industriais. O programa proposto pelo secretário de Estado George Marshall procurou estimular reconstrução e cooperação econômica. A assistência incluiu recursos e fornecimentos destinados a apoiar investimentos e importações. A Organização Europeia de Cooperação Econômica, criada em 1948, participou da coordenação entre países beneficiários. A reconstrução dependia também de políticas internas, capacidade produtiva e condições anteriores de cada economia.",
        "O programa favoreceu vínculos econômicos com os Estados Unidos e integrou a estratégia ocidental de estabilização política. A União Soviética rejeitou a participação e estimulou formas alternativas de cooperação econômica no leste europeu, entre elas o Conselho para Assistência Econômica Mútua, criado em 1949. Em uma atividade, diferencie ajuda econômica de compromisso de defesa coletiva: recursos para reconstrução não equivalem a uma aliança militar. Compare também o volume de assistência recebida com indicadores de produção antes de atribuir todo crescimento econômico a uma única política. O Plano Marshall contribuiu para a recuperação europeia, mas seus resultados variaram e devem ser interpretados em conjunto com outros fatores."
      ],
      "worked": [
        "Recursos destinados a reconstrução e comércio contribuíram para articulação de economias da Europa ocidental com os Estados Unidos. A União Soviética e países sob sua influência não participaram."
      ],
      "warnings": [
        "O plano não foi a única causa da recuperação europeia, nem abrangeu igualmente todo o continente."
      ],
      "check": [
        "A reconstrução econômica relacionou-se à consolidação de alianças internacionais."
      ]
    },
    "OTAN": {
      "theory": [
        "A Organização do Tratado do Atlântico Norte foi fundada em 1949 como aliança de defesa coletiva. Sua criação relacionou-se à percepção de ameaça soviética e à integração estratégica entre Estados Unidos, Canadá e países europeus participantes.",
        "A criação da OTAN ocorreu em um contexto de reorganização da segurança europeia após a Segunda Guerra e de intensificação da rivalidade entre Estados Unidos e União Soviética. O Tratado do Atlântico Norte estabeleceu mecanismos de consulta e compromissos de defesa entre seus integrantes. A estrutura da organização favoreceu coordenação política e militar transatlântica, enquanto os países membros mantiveram instituições e interesses nacionais próprios. O artigo 5 prevê assistência diante de ataque armado conforme os termos do tratado, permitindo que cada integrante adote as medidas que considere necessárias.",
        "Durante a Guerra Fria, a aliança relacionou-se à estratégia ocidental de dissuasão e à organização das relações de segurança. A entrada da Alemanha Ocidental em 1955 ocorreu em contexto de disputas sobre o futuro alemão e foi seguida da formação do Pacto de Varsóvia. Em uma atividade, diferencie uma organização de defesa coletiva de um Estado unitário: os membros de uma aliança não transferem necessariamente todas as decisões de política externa a uma autoridade central. A OTAN permaneceu existente após a dissolução do bloco soviético, passando por mudanças de objetivos e composição. Para compreender seu papel histórico, considere a conjuntura de cada período, evitando projetar sua configuração posterior sobre a fundação de 1949."
      ],
      "worked": [
        "O princípio de defesa coletiva estabelece compromisso de resposta a ataque armado contra um membro, nos termos do tratado, sem exigir resposta idêntica de todos."
      ],
      "warnings": [
        "Não confunda a OTAN com a ONU ou com uma organização de integração exclusivamente econômica."
      ],
      "check": [
        "A aliança institucionalizou cooperação militar no bloco ocidental."
      ]
    },
    "Pacto de Varsóvia": {
      "theory": [
        "O Pacto de Varsóvia foi criado em 1955 pela União Soviética e Estados aliados do leste europeu, no contexto da rivalidade militar e da entrada da Alemanha Ocidental na OTAN. Foi dissolvido em 1991.",
        "A formação do Pacto de Varsóvia consolidou uma estrutura de coordenação militar entre a União Soviética e governos aliados do leste europeu. A criação ocorreu em maio de 1955, em resposta ao contexto de integração da Alemanha Ocidental à OTAN e à rivalidade entre os blocos. Embora o acordo apresentasse compromissos coletivos, a União Soviética possuía posição predominante em suas instituições. Os países integrantes tinham governos, sociedades e interesses próprios, e suas relações com Moscou variaram ao longo do tempo.",
        "A intervenção na Hungria em 1956 e a intervenção de países do pacto na Tchecoslováquia em 1968 evidenciaram tensões entre soberania nacional e manutenção da influência soviética. A Romênia, por exemplo, não participou da intervenção de 1968, demonstrando que os alinhamentos não eram absolutamente uniformes. Em uma atividade, compare a finalidade de defesa declarada no tratado com a utilização de instrumentos de coerção no interior do bloco. A análise permite distinguir normas formais e práticas políticas. Mudanças de governo no leste europeu no final da década de 1980 e a crise soviética levaram à dissolução do pacto em 1991. Não o confunda com o Comecon, que possuía finalidade principalmente econômica."
      ],
      "worked": [
        "A estrutura do pacto consolidou coordenação militar sob forte influência soviética; tensões entre seus integrantes revelaram limites da autonomia de alguns governos."
      ],
      "warnings": [
        "A existência de uma aliança formal não significa igualdade de poder entre todos os membros."
      ],
      "check": [
        "O pacto integrou a configuração militar bipolar da Guerra Fria."
      ]
    },
    "Guerra da Coreia": {
      "theory": [
        "A Guerra da Coreia (1950–1953) ocorreu após a divisão da península no pós-Segunda Guerra e a formação de governos rivais. Envolveu atores coreanos e intervenção internacional, incluindo forças sob comando da ONU e participação chinesa.",
        "A península coreana havia sido submetida ao domínio colonial japonês até 1945. Após a derrota do Japão, sua administração foi dividida em áreas de ocupação soviética e norte-americana, e governos rivais foram estabelecidos em 1948. As disputas sobre soberania e reunificação antecederam a guerra iniciada em 1950. O conflito envolveu iniciativas políticas coreanas e intervenções externas, tornando-se uma das primeiras grandes guerras da ordem bipolar. O Conselho de Segurança da ONU autorizou assistência à Coreia do Sul, e a China interveio em apoio à Coreia do Norte.",
        "A guerra provocou grave destruição, deslocamentos de população e separação de famílias. O armistício assinado em 1953 estabeleceu condições para suspensão dos combates, mas não constituiu um tratado de paz. A divisão política permaneceu e produziu trajetórias institucionais e econômicas distintas. Em uma atividade, compare armistício e tratado de paz: o primeiro interrompe hostilidades segundo condições acordadas; o segundo pode resolver juridicamente o conflito entre Estados. Não reduza a guerra a uma disputa entre potências estrangeiras, pois projetos políticos coreanos possuíam importância própria. A análise deve integrar a história da península, a descolonização e a dinâmica internacional da Guerra Fria."
      ],
      "worked": [
        "O armistício de 1953 interrompeu os combates em larga escala sem constituir tratado definitivo de paz. A divisão da península permaneceu."
      ],
      "warnings": [
        "Não reduza a guerra exclusivamente a um conflito entre potências externas, ignorando as disputas coreanas."
      ],
      "check": [
        "O episódio demonstra como conflitos locais se articularam à rivalidade global."
      ]
    },
    "Crise dos Mísseis": {
      "theory": [
        "A crise de outubro de 1962 envolveu a descoberta de instalações militares soviéticas em Cuba e a confrontação diplomática entre Estados Unidos e União Soviética. Evidenciou riscos de escalada nuclear e importância de negociação e comunicação.",
        "A Revolução Cubana de 1959 alterou relações políticas e econômicas no Caribe. A aproximação entre o governo cubano e a União Soviética ocorreu em contexto de deterioração das relações com os Estados Unidos, incluindo sanções e a fracassada invasão da Baía dos Porcos de 1961. Em 1962, a descoberta de instalações soviéticas em Cuba levou a uma grave confrontação internacional. A possibilidade de escalada nuclear tornou a negociação entre governos particularmente urgente. O governo cubano possuía interesses próprios de segurança, mesmo sem controlar todas as decisões das grandes potências.",
        "O desfecho foi construído por comunicação diplomática e compromissos de desescalada. A crise contribuiu para a instalação de um canal direto de comunicação entre Washington e Moscou e para iniciativas posteriores de controle de armamentos. Em uma atividade, compare uma declaração pública de um governo com os compromissos diplomáticos efetivamente negociados. Os dois níveis podem divergir porque governos precisam administrar interesses internos, alianças e segurança internacional. A dissuasão nuclear pretende evitar agressões mediante a perspectiva de consequências graves, mas não elimina erros de avaliação. O estudo da crise deve destacar a prevenção de escaladas, a comunicação e os riscos humanitários de confrontos nucleares."
      ],
      "worked": [
        "O acordo de desescalada envolveu retirada de armamentos soviéticos de Cuba, compromisso norte-americano de não invadir a ilha e entendimento reservado sobre armamentos norte-americanos na Turquia."
      ],
      "warnings": [
        "Não descreva o desfecho como vitória unilateral simples ou ignore a posição cubana."
      ],
      "check": [
        "A crise incentivou mecanismos de comunicação e controle de riscos entre as superpotências."
      ]
    },
    "Guerra do Vietnã": {
      "theory": [
        "O conflito vietnamita relacionou-se à luta anticolonial, à divisão política do país e à intervenção internacional durante a Guerra Fria. A participação norte-americana intensificou-se na década de 1960; a guerra terminou em 1975 com a vitória das forças do norte e seus aliados.",
        "A luta vietnamita contra o colonialismo francês intensificou-se no contexto da Segunda Guerra e do pós-guerra. A derrota francesa em Dien Bien Phu em 1954 antecedeu os Acordos de Genebra, que estabeleceram uma divisão provisória do Vietnã. Projetos políticos rivais e disputas sobre reunificação conduziram a um conflito prolongado. Os Estados Unidos ampliaram sua participação em nome da contenção do comunismo, enquanto o norte vietnamita recebeu apoio de potências socialistas. As decisões e objetivos dos atores vietnamitas não podem ser explicados exclusivamente pela rivalidade entre grandes potências.",
        "A guerra provocou destruição ambiental, deslocamentos populacionais e graves consequências humanas. Sua duração intensificou debates políticos e manifestações contra a intervenção norte-americana. Os Acordos de Paris de 1973 estabeleceram condições para retirada das forças dos Estados Unidos, mas o conflito vietnamita prosseguiu até 1975. Em uma atividade, compare uma justificativa de política externa baseada na contenção com uma reivindicação nacional de reunificação. Essa diferença demonstra que um mesmo conflito pode possuir dimensões internacionais e locais. A vitória do norte e a posterior reunificação formal alteraram a organização política do país. A história da guerra deve incluir a experiência civil e as consequências duradouras da violência."
      ],
      "worked": [
        "A mobilização contra a guerra nos Estados Unidos exemplifica como conflitos internacionais afetaram a política e a sociedade domésticas. A reunificação formal vietnamita ocorreu em 1976."
      ],
      "warnings": [
        "Não trate a guerra apenas como confronto abstrato entre capitalismo e comunismo, sem considerar a história vietnamita."
      ],
      "check": [
        "Descolonização e rivalidade bipolar foram dimensões interligadas do conflito."
      ]
    },
    "Queda do Muro de Berlim": {
      "theory": [
        "A abertura da fronteira berlinense em 9 de novembro de 1989 resultou de mobilizações populares, mudanças políticas no leste europeu e crise do governo da Alemanha Oriental. Tornou-se símbolo do declínio da divisão europeia da Guerra Fria.",
        "A divisão alemã após a Segunda Guerra consolidou-se com a criação da República Federal da Alemanha e da República Democrática Alemã em 1949. Berlim manteve uma situação particular, com setores vinculados a potências ocupantes. A construção do muro em 1961 procurou restringir a saída de habitantes da Alemanha Oriental, separando famílias e limitando deslocamentos. O muro tornou-se símbolo material das fronteiras políticas e das restrições à circulação na Europa dividida.",
        "No final da década de 1980, reformas soviéticas, mudanças em governos do leste europeu e manifestações na Alemanha Oriental ampliaram a pressão pela abertura política. A flexibilização das fronteiras em outros países também modificou possibilidades de deslocamento. A abertura do muro em novembro de 1989 antecedeu negociações sobre a reunificação, efetivada em 1990. Em uma atividade, diferencie abertura de fronteira e unificação estatal: a primeira modifica condições de circulação; a segunda envolve instituições, território e reconhecimento internacional. A reunificação gerou desafios econômicos e sociais decorrentes de trajetórias distintas. A queda do muro é um marco simbólico da crise da ordem bipolar, mas não corresponde à data de dissolução da União Soviética."
      ],
      "worked": [
        "O muro havia sido erguido em 1961 para restringir deslocamentos entre setores de Berlim. Sua abertura antecedeu a reunificação alemã, formalizada em outubro de 1990."
      ],
      "warnings": [
        "A queda do muro não corresponde à dissolução imediata da União Soviética."
      ],
      "check": [
        "O acontecimento expressou mudanças políticas mais amplas no leste europeu."
      ]
    },
    "Dissolução da URSS": {
      "theory": [
        "A União Soviética dissolveu-se em dezembro de 1991, após crises econômicas, reformas políticas, disputas entre instituições e movimentos de soberania das repúblicas. A perestroika e a glasnost transformaram condições de debate e organização política.",
        "Na década de 1980, a União Soviética enfrentava dificuldades de produtividade, abastecimento e coordenação econômica, além de pressões políticas internas e externas. Mikhail Gorbachev promoveu reformas conhecidas como perestroika, voltada à reestruturação, e glasnost, associada à ampliação da transparência e do debate público. As mudanças abriram espaços para críticas e disputas anteriormente restringidas, mas não produziram estabilização econômica ou consenso institucional. Movimentos nacionais e reivindicações de soberania ganharam força em diversas repúblicas.",
        "A tentativa de golpe de agosto de 1991 enfraqueceu a liderança central e acelerou a reorganização política. Em dezembro, acordos entre dirigentes de repúblicas estabeleceram novos vínculos interestatais e a União Soviética deixou de existir. A Federação Russa e outros Estados independentes enfrentaram desafios de transição econômica, redefinição de competências e construção institucional. Em uma atividade, diferencie as reformas internas de Gorbachev da dissolução formal do Estado soviético: as primeiras pretendiam transformar seu funcionamento, enquanto a segunda encerrou a união política. O processo não deve ser explicado exclusivamente pela pressão econômica ocidental ou pela ação de um governante. Crises estruturais, decisões políticas e mobilizações republicanas interagiram de maneira complexa."
      ],
      "worked": [
        "A tentativa de golpe de agosto de 1991 enfraqueceu a autoridade central; repúblicas afirmaram independência e novos arranjos interestatais foram negociados."
      ],
      "warnings": [
        "Não explique a dissolução exclusivamente por pressão externa ou por uma única reforma."
      ],
      "check": [
        "O fim da URSS encerrou a estrutura estatal soviética e modificou a ordem bipolar."
      ]
    }
  },
  "Revoluções Históricas": {
    "Revolução Inglesa": {
      "theory": [
        "As revoluções e guerras civis inglesas do século XVII envolveram disputas sobre prerrogativas monárquicas, autoridade parlamentar, tributação e religião. A execução de Carlos I em 1649 foi seguida por experiência republicana e, posteriormente, restauração monárquica.",
        "No século XVII, as disputas entre a monarquia Stuart e o Parlamento envolveram tributação, prerrogativas reais, religião e representação política. Carlos I procurou governar sem convocar regularmente o Parlamento, mas necessidades financeiras e conflitos nos seus reinos obrigaram novas negociações. A guerra civil iniciada em 1642 mobilizou grupos com projetos distintos. A vitória parlamentar não produziu consenso sobre a distribuição do poder, e diferentes movimentos defenderam reformas religiosas, políticas e sociais. A execução de Carlos I em 1649 marcou uma ruptura com a monarquia.",
        "A experiência republicana incluiu o governo do Commonwealth e o Protetorado de Oliver Cromwell, durante o qual a concentração de autoridade e as campanhas na Irlanda e na Escócia evidenciaram contradições entre propostas de liberdade e práticas de governo. A restauração monárquica de 1660 não apagou as disputas anteriores. Em uma questão, compare as reivindicações parlamentares de controle da tributação com as propostas dos Levellers de ampliar a representação. Elas não correspondiam ao mesmo projeto político. O período deve ser compreendido como um conjunto de conflitos sobre soberania, religião e participação, e não como estabelecimento imediato de uma democracia parlamentar moderna."
      ],
      "worked": [
        "O período de Oliver Cromwell combinou mudanças institucionais e concentração de poder. A restauração de 1660 não eliminou as disputas entre Coroa e Parlamento."
      ],
      "warnings": [
        "Não confunda a guerra civil e a república de meados do século com a Revolução Gloriosa de 1688."
      ],
      "check": [
        "A distribuição de autoridade política esteve no centro dos conflitos."
      ]
    },
    "Revolução Gloriosa": {
      "theory": [
        "A Revolução Gloriosa de 1688–1689 resultou na deposição de Jaime II e na ascensão de Guilherme III e Maria II. A Declaração de Direitos de 1689 limitou prerrogativas régias e fortaleceu a autoridade parlamentar.",
        "A crise sucessória e religiosa do reinado de Jaime II agravou tensões entre a Coroa e setores do Parlamento inglês. A perspectiva de continuidade de uma dinastia católica mobilizou opositores protestantes, que convidaram Guilherme de Orange a intervir. A substituição de Jaime por Guilherme III e Maria II, em 1688–1689, foi acompanhada por negociações sobre as condições do exercício da autoridade real. O Bill of Rights de 1689 limitou determinadas prerrogativas da monarquia e reafirmou competências parlamentares, incluindo restrições à suspensão unilateral de leis e à tributação sem aprovação.",
        "A denominação Gloriosa está associada à memória política inglesa, mas não significa ausência de violência em todos os territórios envolvidos, especialmente Irlanda e Escócia. A ordem resultante não criou sufrágio universal nem igualdade religiosa plena. Em uma atividade, compare uma monarquia que pretende arrecadar tributos por decisão própria com outra submetida à autorização parlamentar. A diferença está na distribuição institucional de competências, não na eliminação do cargo de rei. A Revolução Gloriosa deve ser relacionada às guerras civis anteriores e à formação gradual de uma monarquia constitucional. Seu impacto sobre o pensamento liberal não torna idênticas todas as experiências constitucionais posteriores."
      ],
      "worked": [
        "Restrições à suspensão de leis e à tributação sem consentimento parlamentar expressaram mudanças na relação entre monarquia e instituições políticas."
      ],
      "warnings": [
        "O adjetivo gloriosa não significa ausência de violência em todos os territórios envolvidos, nem democracia universal."
      ],
      "check": [
        "O processo foi importante para a consolidação de uma monarquia parlamentar."
      ]
    },
    "Revolução Americana": {
      "theory": [
        "A Revolução Americana articulou oposição à autoridade imperial britânica, defesa de autonomia colonial e criação de instituições republicanas. A independência declarada em 1776 foi reconhecida pela Grã-Bretanha em 1783.",
        "A Guerra dos Sete Anos ampliou os gastos britânicos e foi seguida de iniciativas de controle fiscal sobre as colônias da América do Norte. A resistência colonial reuniu comerciantes, proprietários e outros setores contrários a medidas como a Lei do Selo. Congressos e boicotes estabeleceram formas de coordenação política entre as colônias. A passagem de reivindicações de autonomia à declaração de independência ocorreu em meio a conflitos e debates sobre legitimidade do governo. Nem todos os habitantes apoiaram a ruptura com a Coroa.",
        "A Declaração de 1776 associou a legitimidade política ao consentimento dos governados, enquanto a Constituição de 1787 estabeleceu um sistema federal com divisão de poderes. A independência foi reconhecida pela Grã-Bretanha em 1783, mas a construção das instituições continuou após a guerra. Em uma análise comparativa, examine a defesa de direitos naturais e a persistência da escravidão, das restrições à participação feminina e da apropriação de territórios indígenas. Essa comparação mostra que princípios políticos podem coexistir com exclusões concretas. A Revolução Americana integrou o conjunto de revoluções atlânticas, mas sua organização federal e suas condições sociais devem ser distinguidas das experiências francesa e haitiana."
      ],
      "worked": [
        "A linguagem dos direitos naturais e do consentimento dos governados orientou documentos revolucionários, mas coexistiu com escravidão e exclusão de diversos grupos."
      ],
      "warnings": [
        "Não confunda igualdade proclamada com igualdade efetivamente garantida a toda a população."
      ],
      "check": [
        "A revolução transformou a soberania política, mantendo contradições sociais."
      ]
    },
    "Revolução Francesa": {
      "theory": [
        "Iniciada em 1789, a Revolução Francesa resultou de crises fiscais, conflitos entre ordens sociais e mobilizações políticas. A transformação da monarquia, a formação da república e disputas sobre direitos marcaram etapas distintas.",
        "A crise financeira da monarquia francesa tornou mais urgente a discussão de reformas tributárias, em uma sociedade marcada por privilégios jurídicos. A convocação dos Estados Gerais transformou divergências sobre arrecadação em conflito sobre representação. A Assembleia Nacional e as mobilizações populares de 1789 modificaram as bases do Antigo Regime. Medidas de supressão de privilégios e a Declaração dos Direitos do Homem e do Cidadão expressaram novas concepções de igualdade civil e soberania. A aplicação desses princípios foi objeto de disputas entre grupos sociais.",
        "A revolução atravessou experiências de monarquia constitucional, república e reorganização do poder executivo, em meio a conflitos internos e guerras externas. Girondinos, jacobinos e outros agrupamentos não representaram posições fixas durante todas as etapas. Em uma atividade, compare a declaração de igualdade jurídica com uma reivindicação de participação popular ou de acesso aos alimentos. A primeira trata de princípios legais; a segunda evidencia condições materiais que influenciavam a ação política. A Revolução Haitiana e os debates sobre os direitos das mulheres também expuseram limites da universalidade proclamada. A análise deve relacionar rupturas institucionais, mobilização social e contradições, sem identificar toda a revolução com o Terror ou com uma única liderança."
      ],
      "worked": [
        "A abolição de privilégios feudais e a Declaração dos Direitos do Homem e do Cidadão expressaram alterações jurídicas, enquanto mulheres e grupos colonizados contestaram os limites da cidadania."
      ],
      "warnings": [
        "Não trate o período revolucionário como processo homogêneo ou de consenso permanente."
      ],
      "check": [
        "A soberania e a igualdade jurídica tornaram-se eixos centrais do debate político."
      ]
    },
    "Revolução Haitiana": {
      "theory": [
        "A Revolução Haitiana começou em 1791 em Saint-Domingue, colônia francesa baseada na escravização. A mobilização de pessoas escravizadas e outros grupos produziu a derrota da ordem colonial e a independência do Haiti em 1804.",
        "A colônia francesa de Saint-Domingue produzia açúcar e outros bens por meio de uma economia baseada no trabalho de uma numerosa população escravizada. A sociedade colonial era atravessada por hierarquias jurídicas, raciais e econômicas. A Revolução Francesa abriu disputas sobre a extensão dos direitos proclamados na metrópole, incluindo reivindicações de pessoas livres de cor. A grande insurreição de pessoas escravizadas iniciada em 1791 transformou radicalmente a ordem colonial. A atuação de lideranças como Toussaint Louverture ocorreu em meio a conflitos entre potências e grupos locais.",
        "A abolição decretada pela Convenção francesa em 1794 integrou a disputa sobre a escravidão no império colonial. A tentativa de restabelecer o domínio francês sob Napoleão enfrentou resistência, e a independência haitiana foi proclamada em 1804 sob liderança de Jean-Jacques Dessalines. Em uma questão, compare a independência de uma colônia escravista que preserva a instituição com uma revolução conduzida por pessoas anteriormente escravizadas que a derruba. O caso haitiano evidencia a ação autônoma de grupos diretamente submetidos ao cativeiro. A independência não eliminou pressões externas: a França exigiu posteriormente uma indenização que afetou profundamente as finanças haitianas. O episódio questiona narrativas que restringem as revoluções atlânticas à Europa e à América do Norte."
      ],
      "worked": [
        "O processo desafiou a escravidão atlântica e as contradições entre direitos proclamados na França e a manutenção da exploração colonial. Toussaint Louverture foi uma liderança importante de parte da revolução."
      ],
      "warnings": [
        "Não apresente a independência como simples extensão da Revolução Francesa ou ignore a agência dos revolucionários negros."
      ],
      "check": [
        "A Revolução Haitiana vinculou emancipação anticolonial e destruição da ordem escravista."
      ]
    },
    "Primeira Revolução Industrial": {
      "theory": [
        "A Primeira Revolução Industrial desenvolveu-se inicialmente na Grã-Bretanha a partir do século XVIII, com mecanização, expansão fabril e uso crescente de energia fóssil. Resultou da combinação de capital, trabalho, recursos, mercados e conhecimentos técnicos.",
        "A mecanização da produção têxtil britânica ocorreu em um contexto de mudanças na agricultura, comércio, disponibilidade de capital, fontes de energia e organização do trabalho. A utilização do carvão e o desenvolvimento da máquina a vapor ampliaram possibilidades produtivas e de transporte. A passagem da produção doméstica e artesanal para o sistema fabril não ocorreu de maneira simultânea em todos os setores. Máquinas, trabalhadores e matérias-primas passaram a concentrar-se em instalações onde o controle do tempo e da produção assumia novas formas.",
        "As transformações industriais estimularam urbanização e expansão de mercados, mas também produziram conflitos sobre salários, jornada, trabalho infantil e condições de moradia. A organização de trabalhadores desenvolveu-se por associações, movimentos de protesto e reivindicações legislativas. Em uma atividade, compare a autonomia relativa de um artesão sobre o ritmo do trabalho com a disciplina imposta por horários fabris. O aumento da produtividade não determina automaticamente o bem-estar de quem produz. O comércio colonial e as cadeias de fornecimento também integraram o processo industrial britânico. A Primeira Revolução Industrial deve ser distinguida da fase posterior associada ao aço, eletricidade e química industrial, sem imaginar uma fronteira cronológica rígida entre elas."
      ],
      "worked": [
        "A mecanização da produção têxtil modificou a organização do trabalho e ampliou a capacidade produtiva. Concentração em fábricas favoreceu novos conflitos e formas de organização operária."
      ],
      "warnings": [
        "Não confunda invenção de máquinas com industrialização completa de uma sociedade."
      ],
      "check": [
        "O sistema fabril alterou ritmos de trabalho e padrões de urbanização."
      ]
    },
    "Segunda Revolução Industrial": {
      "theory": [
        "A Segunda Revolução Industrial, associada sobretudo ao final do século XIX e início do XX, envolveu expansão do aço, eletricidade, química industrial, petróleo, comunicações e grandes organizações empresariais. Sua difusão variou entre países e setores.",
        "Na segunda metade do século XIX, novos processos de fabricação de aço, desenvolvimento da indústria química, eletricidade e motor de combustão interna ampliaram as possibilidades produtivas. Empresas de grande porte passaram a exigir investimentos em infraestrutura, pesquisa e coordenação administrativa. Alemanha e Estados Unidos tornaram-se importantes centros industriais, ao lado da Grã-Bretanha e de outros países. A expansão de ferrovias, telégrafos e redes de distribuição favoreceu integração de mercados, embora com ritmos regionais distintos.",
        "A reorganização do trabalho incluiu especialização de tarefas, administração científica e, posteriormente, produção em linhas de montagem. A concentração empresarial estimulou formas de associação e controle de mercados, assim como respostas regulatórias. Em uma atividade, compare o emprego do vapor para movimentar equipamentos com a distribuição de eletricidade a diferentes unidades produtivas. A diferença tecnológica modifica a organização espacial e a flexibilidade da produção. A demanda por insumos e mercados relacionou-se ao imperialismo, mas não constitui sua única explicação. A industrialização ampliou capacidades produtivas e transformou relações sociais, mantendo desigualdades entre trabalhadores, empresas e territórios. Não confunda inovação tecnológica com distribuição automática dos benefícios econômicos."
      ],
      "worked": [
        "Eletrificação permitiu reorganização de instalações produtivas, enquanto novas indústrias ampliaram demanda por pesquisa, capital e infraestrutura."
      ],
      "warnings": [
        "Não suponha que as novas tecnologias tenham substituído imediatamente todas as anteriores."
      ],
      "check": [
        "A integração entre ciência, indústria e grandes investimentos foi característica importante."
      ]
    },
    "Revoluções de 1848": {
      "theory": [
        "As revoluções europeias de 1848 reuniram movimentos liberais, nacionais, democráticos e sociais, influenciados por crises econômicas e disputas políticas. Seus objetivos e resultados variaram entre França, Estados alemães, territórios habsburgos e outras regiões.",
        "As revoluções europeias de 1848 ocorreram em meio a crises de abastecimento, desemprego e disputas sobre representação política. Liberalismo, nacionalismo e reivindicações sociais mobilizaram grupos diferentes, cujos objetivos nem sempre coincidiam. Na França, a queda da monarquia de Julho levou à proclamação da Segunda República. Nos territórios germânicos, iniciativas como a Assembleia de Frankfurt procuraram discutir unidade política e organização constitucional. No Império Austríaco, movimentos nacionais e conflitos sociais desafiaram a autoridade imperial.",
        "A cooperação inicial entre setores liberais e trabalhadores frequentemente se desfez diante de divergências sobre propriedade, direitos políticos e transformação social. Na França, as jornadas de junho evidenciaram conflitos entre a república e reivindicações operárias. Muitos movimentos foram derrotados ou tiveram suas reformas limitadas, mas suas questões permaneceram relevantes para processos posteriores. Em uma atividade, compare uma reivindicação por constituição representativa com uma demanda por garantia de trabalho. Ambas podem contestar a ordem existente, mas não propõem necessariamente as mesmas mudanças. O termo Primavera dos Povos destaca a simultaneidade das mobilizações, sem significar unidade de programa ou resultado. A análise exige considerar particularidades nacionais e conexões entre as revoluções."
      ],
      "worked": [
        "Na França, a queda da monarquia de Julho conduziu à Segunda República; em outros contextos, assembleias e mobilizações debateram constituições e reorganização nacional."
      ],
      "warnings": [
        "Não interprete 1848 como uma única revolução com liderança e programa comuns."
      ],
      "check": [
        "As derrotas imediatas de muitos movimentos não anulam seus efeitos políticos posteriores."
      ]
    },
    "Revolução Russa de Fevereiro": {
      "theory": [
        "A Revolução de Fevereiro de 1917 ocorreu em contexto de guerra, escassez, greves e crise da monarquia russa. Levou à abdicação de Nicolau II e à formação de um Governo Provisório, coexistindo com sovietes.",
        "O Império Russo enfrentava desigualdades agrárias, industrialização concentrada, conflitos trabalhistas e limitações à representação política. A participação na Primeira Guerra Mundial agravou problemas de abastecimento, inflação e desgaste militar. Protestos e greves em Petrogrado, com importante participação de trabalhadoras, ampliaram a crise do regime czarista. A perda de apoio de setores militares e políticos contribuiu para a abdicação de Nicolau II. O mês de fevereiro corresponde ao calendário juliano então utilizado na Rússia; pelo calendário gregoriano, os acontecimentos ocorreram em março de 1917.",
        "Após a queda do czar, constituiu-se um Governo Provisório, enquanto sovietes de trabalhadores e soldados exerciam influência política. A coexistência dessas instâncias produziu disputas sobre autoridade, guerra e reforma agrária, frequentemente descritas como dualidade de poderes. Em uma questão, diferencie a derrubada da autocracia em fevereiro da tomada do poder pelos bolcheviques em outubro. A primeira não instaurou imediatamente o regime soviético posterior. A continuidade da guerra e a dificuldade de responder às demandas sociais enfraqueceram o Governo Provisório. A revolução deve ser entendida pela ação de movimentos populares e pelas crises institucionais, sem reduzi-la a uma decisão de uma única organização partidária."
      ],
      "worked": [
        "A manutenção da participação russa na guerra e a disputa por terra e abastecimento contribuíram para instabilidade do governo provisório."
      ],
      "warnings": [
        "Fevereiro no calendário juliano então usado corresponde a março no calendário gregoriano."
      ],
      "check": [
        "A revolução derrubou o czarismo, mas não instaurou imediatamente o governo bolchevique."
      ]
    },
    "Revolução Russa de Outubro": {
      "theory": [
        "A Revolução de Outubro de 1917 levou os bolcheviques ao poder em meio à crise do Governo Provisório, à mobilização de sovietes e às disputas sobre guerra, terra e autoridade. O novo regime enfrentou guerra civil e transformações institucionais posteriores.",
        "A instabilidade do Governo Provisório em 1917 relacionou-se à continuidade da guerra, aos problemas de abastecimento e às demandas por terra e poder político. Os bolcheviques ampliaram sua influência em determinados sovietes mediante propostas de paz, distribuição de terras e transferência de poder. Outros partidos socialistas defendiam estratégias diferentes, e a população russa não possuía uma posição política uniforme. A tomada do poder em outubro pelo calendário juliano correspondeu a novembro no calendário gregoriano.",
        "O novo governo enfrentou a tarefa de reorganizar instituições, negociar a saída da guerra e responder aos conflitos internos. A dissolução da Assembleia Constituinte, a paz de Brest-Litovsk e a guerra civil marcaram etapas posteriores de consolidação do poder bolchevique. A União Soviética foi constituída apenas em 1922. Em uma atividade, organize a queda do czar, a tomada do poder pelos bolcheviques e a criação da URSS em três momentos distintos. Essa cronologia impede atribuir a todas as etapas as mesmas instituições e objetivos. A Revolução de Outubro transformou a política internacional e inspirou movimentos diversos, mas suas consequências dependem da análise das disputas sociais e decisões adotadas posteriormente."
      ],
      "worked": [
        "A reivindicação de paz, terra e poder aos sovietes sintetizou demandas mobilizadas pelos bolcheviques. A União Soviética seria formalmente constituída apenas em 1922."
      ],
      "warnings": [
        "Não confunda a tomada do poder em 1917 com a criação imediata da URSS ou com todas as políticas soviéticas posteriores."
      ],
      "check": [
        "Outubro no calendário juliano corresponde a novembro de 1917 no gregoriano."
      ]
    }
  },
  "História Cultural e Social": {
    "História do cotidiano": {
      "theory": [
        "A história do cotidiano investiga práticas de alimentação, moradia, trabalho, lazer, família e sociabilidade. Examina como relações de poder e mudanças estruturais se manifestam em experiências concretas.",
        "A história do cotidiano investiga práticas recorrentes de alimentação, moradia, deslocamento, trabalho, lazer e convivência. Essas atividades permitem compreender relações sociais que nem sempre aparecem em documentos produzidos por governos. Objetos domésticos, inventários, receitas, fotografias e depoimentos oferecem evidências sobre condições materiais e hábitos culturais. O estudo exige considerar diferenças de classe, gênero, idade e região, pois uma prática comum entre determinados grupos não representa necessariamente toda a população de uma época.",
        "Em uma pesquisa sobre transformações urbanas, compare fotografias de ruas, anúncios de transporte e relatos de moradores. As imagens registram determinados espaços e perspectivas; os anúncios revelam serviços oferecidos e públicos pretendidos; os depoimentos ajudam a compreender experiências de deslocamento. Nenhuma fonte é representação completa da vida social. A introdução de eletricidade ou água encanada, por exemplo, pode modificar rotinas em ritmos diferentes conforme o acesso à infraestrutura. Uma atividade de análise deve separar disponibilidade de uma tecnologia de sua utilização efetiva. A história do cotidiano conecta pequenas práticas às estruturas econômicas e políticas, demonstrando como transformações amplas são vividas e reinterpretadas por pessoas concretas."
      ],
      "worked": [
        "Inventários, cartas, objetos domésticos e registros de preços podem revelar padrões de consumo e diferenças sociais que não aparecem em narrativas centradas em governantes."
      ],
      "warnings": [
        "Não trate o cotidiano como conjunto de curiosidades sem relação com processos históricos."
      ],
      "check": [
        "Práticas repetidas também podem revelar resistência, desigualdade e transformação."
      ]
    },
    "História das mulheres": {
      "theory": [
        "A história das mulheres investiga experiências e ações de mulheres em contextos diversos, questionando sua invisibilização em narrativas tradicionais. Relações de gênero articulam-se a classe, raça, trabalho e instituições.",
        "A história das mulheres examina a atuação feminina em diferentes instituições e contextos, investigando como relações de gênero influenciam acesso a recursos, trabalho, educação e participação política. Documentos oficiais frequentemente foram produzidos em sociedades onde mulheres tinham acesso desigual à escrita e a posições de autoridade. Por isso, registros judiciais, correspondências, imprensa, documentos de trabalho e história oral ajudam a ampliar a investigação. É necessário reconhecer diferenças entre mulheres conforme classe social, raça, condição jurídica e outros aspectos históricos.",
        "No Brasil, a conquista do sufrágio feminino em 1932 integrou uma trajetória de mobilização por direitos políticos, mas não eliminou outras formas de desigualdade. Mulheres escravizadas, trabalhadoras rurais, professoras e integrantes de associações desenvolveram estratégias distintas em suas circunstâncias. Em uma atividade, compare uma norma que permite participação eleitoral com dados e registros sobre presença feminina nas instituições políticas. A igualdade formal não garante representação proporcional. A análise das relações de gênero também permite investigar expectativas sobre masculinidade e divisão social do trabalho. Evite uma narrativa que apresente mulheres apenas como vítimas ou figuras excepcionais: elas foram sujeitos históricos cujas ações precisam ser compreendidas em seus contextos."
      ],
      "worked": [
        "A conquista do sufrágio feminino no Brasil em 1932 relacionou-se a campanhas de organizações e ativistas, além de mudanças institucionais. A participação efetiva continuou sujeita a restrições sociais e jurídicas."
      ],
      "warnings": [
        "Não suponha experiências idênticas para todas as mulheres de um período."
      ],
      "check": [
        "A análise deve reconhecer mulheres como sujeitos históricos e examinar diferenças de posição social."
      ]
    },
    "Movimento operário": {
      "theory": [
        "O movimento operário reúne formas de organização coletiva de trabalhadores, como associações, sindicatos, greves e iniciativas políticas. Suas estratégias dependem de condições de trabalho, legislação, repressão e correntes ideológicas.",
        "A expansão industrial e urbana modificou a organização do trabalho, concentrando trabalhadores em ambientes sujeitos a horários, salários e regulamentos empresariais. Associações de auxílio mútuo, sindicatos e organizações políticas desenvolveram estratégias para enfrentar problemas como acidentes, desemprego e jornadas extensas. Diferentes correntes, entre elas socialismo, anarquismo e sindicalismo, formularam propostas de transformação e negociação. O movimento operário não constituiu uma organização única, e suas estratégias variaram conforme condições jurídicas e políticas.",
        "No Brasil, a greve geral de 1917 em São Paulo exemplifica mobilizações por melhores condições de vida e trabalho em um contexto de aumento do custo de vida. A legislação trabalhista posterior reconheceu direitos, mas também estabeleceu mecanismos estatais de controle sindical. Em uma atividade, compare uma pauta de reivindicações apresentada por trabalhadores com uma lei aprovada pelo governo. A primeira registra demandas; a segunda mostra quais foram incorporadas e sob quais condições. Não confunda reconhecimento formal de um direito com sua aplicação em todas as categorias profissionais. A história operária inclui trabalhadores de diferentes origens, mulheres e atividades informais, e deve ser relacionada à transformação das relações de trabalho e à construção de direitos sociais."
      ],
      "worked": [
        "A greve geral de 1917 em São Paulo expressou reivindicações relacionadas a salários, condições de trabalho e custo de vida, mobilizando diferentes categorias."
      ],
      "warnings": [
        "Não suponha unidade ideológica permanente entre todos os trabalhadores ou organizações."
      ],
      "check": [
        "A conquista de direitos trabalhistas relaciona-se a conflitos, mobilizações e negociações."
      ]
    },
    "Movimento abolicionista": {
      "theory": [
        "Movimentos abolicionistas combateram a escravização por mobilizações coletivas, redes de solidariedade, imprensa, iniciativas legais e resistência direta. No Brasil, pessoas negras escravizadas e livres desempenharam papéis centrais.",
        "A resistência à escravidão antecedeu a organização de campanhas públicas abolicionistas. Pessoas escravizadas recorreram a fugas, ações judiciais, formação de comunidades e negociações de liberdade. Durante o século XIX, associações, jornalistas e redes de ativistas ampliaram a circulação de argumentos contrários ao cativeiro. O movimento reuniu propostas gradualistas e imediatistas, com divergências sobre a situação jurídica dos libertos, relações de trabalho e acesso à terra. Essas diferenças precisam ser examinadas para evitar uma narrativa de consenso entre todos os opositores da escravidão.",
        "A atuação de Luiz Gama na defesa judicial de pessoas escravizadas e a organização de campanhas na imprensa mostram formas complementares de mobilização. A pressão social intensificou-se nos anos anteriores à Lei Áurea, em meio à perda de sustentação política da instituição. Em uma atividade, compare um anúncio de campanha abolicionista com um registro de ação de liberdade. O primeiro procura mobilizar opinião pública; o segundo evidencia o uso de instrumentos jurídicos em uma situação concreta. A abolição de 1888 extinguiu o cativeiro legal, mas não resolveu desigualdades produzidas pela escravidão. O movimento deve ser compreendido pela centralidade das populações negras e de suas iniciativas, não apenas por decisões parlamentares."
      ],
      "worked": [
        "A atuação de Luiz Gama em ações de liberdade e a mobilização de associações abolicionistas demonstram a combinação de estratégias jurídicas e sociais."
      ],
      "warnings": [
        "Não atribua o fim da escravidão exclusivamente a autoridades ou elites brancas."
      ],
      "check": [
        "A abolição jurídica de 1888 não eliminou a necessidade de luta por igualdade."
      ]
    },
    "Movimento negro": {
      "theory": [
        "Movimentos negros brasileiros desenvolveram associações, imprensa, manifestações culturais e organizações políticas para combater racismo e desigualdade e reivindicar cidadania. Sua história apresenta diversidade de estratégias e propostas.",
        "As formas de organização política da população negra no Brasil desenvolveram-se em contextos anteriores e posteriores à abolição. Associações, imprensa negra, organizações culturais e redes de solidariedade denunciaram discriminação e buscaram ampliar acesso à educação, trabalho e participação pública. A Frente Negra Brasileira, fundada em 1931, e o Teatro Experimental do Negro, criado em 1944, exemplificam iniciativas com objetivos e estratégias próprios. O Movimento Negro Unificado, organizado em 1978, tornou-se importante referência na contestação pública do racismo durante a ditadura.",
        "As reivindicações incluem reconhecimento histórico, combate à violência racial, igualdade de oportunidades e preservação de referências culturais afro-brasileiras. Em uma atividade, compare uma declaração jurídica de igualdade racial com registros de acesso a instituições educacionais ou profissionais. A existência de uma norma antidiscriminatória não elimina automaticamente desigualdades acumuladas. A inclusão do ensino de história e cultura afro-brasileira e africana pela Lei 10.639 de 2003 relaciona-se a disputas de longa duração sobre representação e educação. O movimento negro reúne organizações e projetos diversos, e não uma única posição política. Sua história evidencia a atuação de sujeitos coletivos na construção de cidadania e no enfrentamento de estruturas discriminatórias."
      ],
      "worked": [
        "A Frente Negra Brasileira, fundada em 1931, e o Movimento Negro Unificado, constituído em 1978, ilustram experiências organizativas de diferentes contextos históricos."
      ],
      "warnings": [
        "Não trate movimento negro como organização única ou fenômeno iniciado recentemente."
      ],
      "check": [
        "A luta por direitos articula memória, participação política e enfrentamento da discriminação."
      ]
    },
    "Movimentos indígenas": {
      "theory": [
        "Movimentos indígenas mobilizam-se pela defesa de territórios, direitos, autonomia, línguas e modos de vida, com estratégias que variam segundo povos e conjunturas. A organização política indígena possui longa história de resistência e negociação.",
        "A organização política dos povos indígenas relaciona-se à defesa de territórios, línguas, práticas culturais e formas próprias de vida coletiva. Ao longo da colonização e da formação do Estado brasileiro, comunidades desenvolveram estratégias de negociação, resistência e reorganização diante de deslocamentos e apropriação de terras. A diversidade de povos e situações territoriais impede atribuir a todos uma única agenda ou modelo organizativo. Assembleias, associações e articulações nacionais ampliaram espaços de representação de reivindicações indígenas.",
        "A mobilização durante a Assembleia Nacional Constituinte contribuiu para o reconhecimento constitucional de direitos originários sobre terras tradicionalmente ocupadas e de formas próprias de organização social. Em uma atividade, compare a perspectiva de uma política assimilacionista, que pretende integrar povos mediante abandono de suas especificidades, com a defesa de direitos territoriais e autonomia cultural. A diferença envolve concepções distintas de cidadania e diversidade. A análise deve utilizar depoimentos e documentos produzidos pelos próprios povos, respeitando suas denominações e contextos. Não trate a proteção de direitos indígenas como impedimento à modernidade nem suponha que o uso de tecnologias contemporâneas descaracterize identidades. Os movimentos indígenas são parte ativa da história política brasileira."
      ],
      "worked": [
        "A participação de lideranças indígenas no processo constituinte de 1987–1988 contribuiu para o reconhecimento constitucional de direitos originários sobre terras tradicionalmente ocupadas."
      ],
      "warnings": [
        "Não fale de povos indígenas apenas como vítimas passivas nem suponha uma agenda única para todos."
      ],
      "check": [
        "O reconhecimento de direitos territoriais vincula-se à continuidade de identidades e formas de vida."
      ]
    },
    "Direitos humanos": {
      "theory": [
        "Direitos humanos constituem princípios e normas de proteção da dignidade e das liberdades fundamentais. Sua construção histórica relaciona-se a lutas sociais, experiências de violência e formulação de instituições nacionais e internacionais.",
        "A história dos direitos humanos envolve formulações políticas e jurídicas construídas em diferentes contextos de contestação da violência, desigualdade e arbitrariedade. Declarações de direitos das revoluções atlânticas afirmaram princípios de liberdade e igualdade, mas sua aplicação excluiu amplos grupos. Mobilizações abolicionistas, trabalhistas e feministas ampliaram reivindicações de proteção e participação. Após a Segunda Guerra Mundial, a criação da ONU e a Declaração Universal dos Direitos Humanos de 1948 estabeleceram referências internacionais relacionadas à dignidade, à liberdade e à igualdade.",
        "A Declaração Universal não é idêntica a um tratado internacional ratificado pelos Estados. Instrumentos posteriores, legislações nacionais e sistemas de proteção desenvolveram mecanismos específicos de aplicação. Em uma atividade, compare o direito à liberdade de expressão com uma garantia contra discriminação no acesso à educação. Ambos protegem dimensões da dignidade, embora exijam medidas institucionais diferentes. O reconhecimento formal de direitos não implica sua efetivação em todas as situações. A análise histórica deve distinguir reivindicação social, reconhecimento normativo e aplicação concreta. Direitos humanos não são benefícios reservados a grupos considerados merecedores, mas princípios associados à condição humana, cuja proteção depende de instituições e participação social."
      ],
      "worked": [
        "A Declaração Universal dos Direitos Humanos de 1948 expressou compromisso internacional após a Segunda Guerra Mundial, articulando direitos civis, políticos, econômicos, sociais e culturais."
      ],
      "warnings": [
        "A proclamação de um direito não garante automaticamente seu cumprimento."
      ],
      "check": [
        "Direitos humanos não se restringem à proteção de um único grupo social ou a uma única categoria de direitos."
      ]
    },
    "História da educação": {
      "theory": [
        "A história da educação analisa instituições escolares e práticas de aprendizagem em suas relações com Estado, famílias, trabalho, religião e desigualdades sociais. A expansão de sistemas públicos ocorreu de forma desigual.",
        "A educação inclui processos de transmissão de conhecimentos, valores e habilidades que ocorrem dentro e fora das escolas. Em diferentes sociedades, famílias, comunidades, instituições religiosas e associações profissionais participaram da formação de crianças e adultos. A expansão de sistemas escolares modernos relacionou-se à construção dos Estados, às transformações do trabalho e às disputas sobre cidadania. Currículos, métodos de ensino e acesso à alfabetização variaram conforme gênero, classe social, região e objetivos políticos.",
        "No Brasil colonial, instituições missionárias desenvolveram práticas de ensino e catequese, enquanto a escolarização formal permanecia restrita. A expansão posterior das escolas públicas ocorreu de modo desigual, e movimentos de educação popular reivindicaram maior acesso e participação. Em uma atividade, compare um regulamento escolar com registros de matrícula e frequência. O primeiro revela objetivos institucionais; os segundos ajudam a verificar quem efetivamente acessava o ensino. A obrigatoriedade legal da educação não garante, por si só, condições de permanência. A análise de livros didáticos também permite investigar quais grupos e interpretações históricas receberam destaque. A história da educação relaciona políticas públicas, experiências comunitárias e disputas pela democratização do conhecimento."
      ],
      "worked": [
        "No Brasil, debates sobre escola pública e formação docente, como os associados ao Manifesto dos Pioneiros da Educação Nova de 1932, expressaram disputas sobre objetivos e organização do ensino."
      ],
      "warnings": [
        "Educação não se limita à escolarização formal, nem expansão de matrículas garante igualdade de aprendizagem."
      ],
      "check": [
        "O acesso à educação deve ser examinado junto às condições sociais e políticas de cada época."
      ]
    },
    "Cultura popular": {
      "theory": [
        "Cultura popular abrange práticas, manifestações e saberes produzidos e transformados por diferentes grupos sociais. Festas, músicas, narrativas e formas de expressão circulam entre tradições locais, mercados e instituições.",
        "Práticas culturais populares abrangem festas, músicas, narrativas, formas de religiosidade, culinária e outras expressões produzidas e transformadas por diferentes comunidades. A distinção entre cultura popular e erudita não corresponde a uma divisão absoluta, pois artistas, instituições e públicos mantêm intercâmbios. As expressões culturais podem desempenhar funções de sociabilidade, celebração, memória e contestação. Sua transmissão ocorre por aprendizagem coletiva, performances, registros e circulação de objetos ou repertórios, sempre sujeita a transformações históricas.",
        "O samba, por exemplo, desenvolveu-se em contextos diversos de sociabilidade afro-brasileira e passou por processos de reconhecimento, comercialização e apropriação institucional. Isso não significa que uma única forma represente todas as suas tradições. Em uma atividade, compare um registro de festa comunitária com uma campanha turística que utiliza sua imagem. O primeiro pode revelar práticas locais; o segundo mostra como instituições selecionam e apresentam elementos culturais a outros públicos. A valorização pública pode coexistir com discriminação dos grupos produtores. A cultura popular não deve ser tratada como expressão imóvel ou inferior. Seu estudo examina relações de poder, criatividade, circulação e construção de identidades."
      ],
      "worked": [
        "O samba desenvolveu-se por redes de sociabilidade e experiências afro-brasileiras, passando por repressão, negociação, circulação comercial e reconhecimento público em diferentes momentos."
      ],
      "warnings": [
        "Não trate cultura popular como tradição pura, imóvel ou inferior à cultura erudita."
      ],
      "check": [
        "Manifestações culturais podem expressar identidades, conflitos e apropriações diversas."
      ]
    },
    "Patrimônio histórico": {
      "theory": [
        "Patrimônio histórico e cultural inclui bens materiais e práticas imateriais reconhecidos por seus valores sociais, históricos e culturais. Processos de seleção, preservação e transmissão envolvem instituições e comunidades e podem gerar disputas.",
        "O patrimônio cultural compreende bens materiais e referências imateriais reconhecidos por seu significado para grupos e sociedades. Edifícios, sítios arqueológicos, documentos, festas, saberes e técnicas podem integrar políticas de preservação. O reconhecimento patrimonial resulta de escolhas que envolvem critérios históricos, participação comunitária e instituições responsáveis. Essas escolhas podem ser disputadas, pois diferentes grupos atribuem sentidos distintos aos mesmos bens. A conservação física de um objeto e a continuidade de uma prática cultural exigem estratégias diferentes.",
        "No Brasil, o tombamento é um instrumento de proteção de bens materiais, enquanto o registro de bens culturais imateriais reconhece referências como celebrações, formas de expressão e saberes. Em uma atividade, compare a preservação de uma construção histórica com a salvaguarda de uma técnica transmitida entre gerações. A primeira pode exigir conservação arquitetônica; a segunda depende também das condições de continuidade e autonomia dos praticantes. A proteção não deve congelar culturas vivas nem excluir comunidades das decisões sobre seus próprios bens. O estudo do patrimônio permite investigar disputas de memória, diversidade cultural e responsabilidades públicas, evitando confundir valor histórico com antiguidade ou monumentalidade."
      ],
      "worked": [
        "Preservar um centro histórico não consiste somente em manter edifícios; envolve também considerar usos sociais, memórias, moradores e condições de conservação. Saberes tradicionais podem receber reconhecimento como patrimônio imaterial."
      ],
      "warnings": [
        "Não confunda valor patrimonial com antiguidade ou valor comercial isoladamente."
      ],
      "check": [
        "A proteção do patrimônio deve considerar diversidade cultural e participação das comunidades."
      ]
    }
  },
  "História antiga": {
    "Civilizações fluviais": {
      "theory": [
        "As primeiras sociedades estatais desenvolveram-se em diferentes ambientes fluviais, como os vales do Nilo, Tigre e Eufrates, Indo e Huang He. Rios favoreceram agricultura e circulação, mas instituições resultaram também de escolhas políticas, trabalho e relações sociais.",
        "A proximidade de rios favoreceu abastecimento de água, produção agrícola e circulação de mercadorias em diferentes sociedades antigas. No Egito, a relação entre o Nilo e as áreas cultiváveis assumiu características diferentes das observadas na Mesopotâmia, onde os rios Tigre e Eufrates atravessavam regiões com condições ambientais próprias. A construção e manutenção de canais, reservatórios e outras estruturas dependiam de conhecimentos técnicos e organização coletiva. Essas atividades podiam envolver autoridades locais, instituições religiosas e poderes estatais, mas não produziram necessariamente a mesma forma de governo.",
        "Em uma atividade comparativa, identifique a função econômica de um sistema de irrigação e a função política de uma instituição responsável por organizar sua manutenção. O primeiro amplia possibilidades de cultivo; a segunda distribui tarefas, recursos e responsabilidades. A existência de excedentes agrícolas pode sustentar trabalhadores especializados, mas não comprova, isoladamente, a formação de um Estado centralizado. A análise de registros administrativos, assentamentos e estruturas hidráulicas permite compreender relações entre ambiente e organização social. Não explique o surgimento das cidades apenas pela presença de rios: escolhas políticas, redes comerciais e experiências históricas também influenciaram esses processos."
      ],
      "worked": [
        "No Egito, cheias do Nilo influenciaram calendário agrícola; na Mesopotâmia, canais contribuíram para gestão da água em condições ambientais distintas."
      ],
      "warnings": [
        "Não trate os rios como causa suficiente ou universal da formação de Estados."
      ],
      "check": [
        "Compare condições ambientais e instituições de cada sociedade, evitando determinismo geográfico."
      ]
    },
    "Grécia antiga": {
      "theory": [
        "O mundo grego antigo compreendia comunidades politicamente diversas conectadas por língua, práticas religiosas e redes comerciais. Pólis, colonização mediterrânea, conflitos e intercâmbios marcaram sua trajetória.",
        "As comunidades gregas desenvolveram-se em territórios da península Balcânica, ilhas do Egeu, costa da Ásia Menor e outras áreas do Mediterrâneo. A formação das pólis durante o período arcaico produziu unidades políticas com instituições próprias, sem constituir um Estado grego unificado. A circulação marítima favoreceu intercâmbios comerciais, estabelecimento de assentamentos e contato com outras sociedades. Práticas religiosas, festivais e formas de expressão literária conectavam comunidades, embora diferenças políticas e econômicas permanecessem significativas.",
        "O período clássico foi marcado por conflitos com o Império Persa, disputas entre cidades gregas e transformações culturais. Atenas e Esparta apresentaram formas distintas de organização política e social. A expansão macedônica posterior modificou as relações de poder na região. Em uma atividade, compare a participação política dos cidadãos atenienses com a organização das instituições espartanas. A existência de uma língua compartilhada não implica igualdade de governo. Investigue também a presença de pessoas escravizadas e de grupos excluídos da cidadania. A história grega deve ser compreendida em suas conexões mediterrâneas e em sua diversidade interna, evitando tratar Atenas como representante de todas as comunidades gregas."
      ],
      "worked": [
        "Atenas desenvolveu instituições democráticas restritas a cidadãos, enquanto Esparta organizou instituições distintas relacionadas ao domínio sobre populações dependentes."
      ],
      "warnings": [
        "Grécia antiga não era um Estado nacional unificado."
      ],
      "check": [
        "A pólis constituía uma comunidade política com território e instituições próprias."
      ]
    },
    "Roma antiga": {
      "theory": [
        "Roma passou por fases convencionalmente denominadas monarquia, república e império. Expansão territorial, cidadania, escravização e disputas sociais transformaram suas instituições ao longo de séculos.",
        "A cidade de Roma desenvolveu-se na península Itálica e ampliou progressivamente sua influência sobre comunidades vizinhas. As tradições sobre sua fundação e monarquia devem ser avaliadas em conjunto com pesquisas arqueológicas. Na fase republicana, magistraturas, Senado e assembleias integraram uma estrutura de governo marcada por disputas entre grupos sociais. A expansão territorial trouxe recursos e pessoas escravizadas, alterando relações de propriedade, organização militar e equilíbrio político. Guerras civis e conflitos internos contribuíram para a concentração de poder no final da República.",
        "O Principado de Augusto preservou instituições republicanas em uma configuração de crescente autoridade imperial. Estradas, cidades e redes administrativas facilitaram a circulação de pessoas, bens e informações por territórios extensos. A cidadania romana passou por ampliações, incluindo a concessão generalizada a habitantes livres do império em 212. Em uma atividade, compare a expansão territorial com a ampliação de direitos políticos: conquistar uma região não significa integrar automaticamente seus habitantes em condições iguais. A divisão administrativa e as transformações do Império ocorreram ao longo de séculos, com continuidade do poder romano no Oriente. Evite reduzir Roma a uma cronologia de imperadores ou conquistas militares."
      ],
      "worked": [
        "A expansão republicana no Mediterrâneo ampliou recursos e poder, mas também intensificou conflitos políticos. Augusto estabeleceu o Principado a partir de 27 a.C."
      ],
      "warnings": [
        "O Império Romano não começou com as primeiras conquistas territoriais de Roma: a expansão já ocorria na República."
      ],
      "check": [
        "A cidadania romana foi ampliada progressivamente e não significava igualdade social completa."
      ]
    },
    "Legados da Antiguidade": {
      "theory": [
        "Legados antigos incluem tradições jurídicas, técnicas, filosóficas, linguísticas e políticas, transmitidas e reinterpretadas por sociedades posteriores. A transmissão ocorreu por redes diversas, e não por continuidade linear.",
        "A transmissão de conhecimentos antigos ocorreu por meio de manuscritos, instituições educacionais, traduções, práticas jurídicas, intercâmbios comerciais e preservação material. Textos filosóficos gregos circularam em tradições bizantinas, islâmicas e latinas, sendo interpretados conforme novos problemas. A compilação de normas jurídicas romanas influenciou tradições posteriores, mas não foi incorporada sem modificações. Sistemas de escrita, técnicas de construção e conhecimentos matemáticos também se desenvolveram por processos de transmissão e inovação entre sociedades diferentes.",
        "Uma atividade de análise consiste em comparar o conceito antigo de cidadania ateniense com a cidadania constitucional contemporânea. A existência de vocabulário comum não elimina diferenças de participação, igualdade jurídica e inclusão. Da mesma forma, um edifício moderno que utiliza colunas inspiradas na arquitetura clássica reinterpreta formas antigas em outro contexto político e funcional. É importante reconhecer contribuições de sociedades africanas, asiáticas e americanas, sem restringir a história dos conhecimentos à tradição greco-romana. A noção de legado não implica que instituições atuais sejam cópias de modelos antigos nem que todas as sociedades tenham seguido uma mesma trajetória. O estudo exige identificar intermediários, rupturas e apropriações."
      ],
      "worked": [
        "Textos jurídicos romanos foram compilados sob Justiniano e posteriormente estudados em contextos europeus medievais e modernos, com adaptações."
      ],
      "warnings": [
        "Não confunda instituições antigas com suas versões modernas ou atribua toda inovação a uma única civilização."
      ],
      "check": [
        "A transmissão de conhecimentos também envolveu estudiosos de sociedades islâmicas e outras tradições."
      ]
    },
    "Revolução Neolítica": {
      "theory": [
        "A domesticação de plantas e animais modificou relações entre pessoas, paisagens e recursos. O processo ocorreu independentemente em diferentes regiões e foi gradual, com consequências demográficas, alimentares e sociais variadas.",
        "A expressão revolução agrícola designa mudanças de longa duração na relação entre comunidades humanas e recursos alimentares. Em diferentes contextos, a seleção de plantas, o manejo de animais, a construção de estruturas de armazenamento e o conhecimento dos ciclos ambientais transformaram formas de subsistência. O processo podia envolver experimentação gradual, retornos a práticas anteriores e coexistência entre produção e obtenção de alimentos silvestres. Cultivos dependiam de condições de solo, água, clima e organização do trabalho, produzindo resultados variados.",
        "Quando a produção gera excedentes armazenáveis, torna-se possível sustentar pessoas dedicadas a atividades não diretamente agrícolas durante determinados períodos. Contudo, excedente não implica automaticamente desigualdade ou Estado: importa examinar quem controla depósitos, como alimentos circulam e quais regras organizam distribuição e acesso. Uma aldeia com estoques comunitários pode apresentar arranjos diferentes de outra em que determinados grupos controlam reservas. O aumento da população e a concentração de moradias também podem intensificar disputas, doenças e pressão sobre recursos. Em uma questão, relacione a construção de silos a estratégias de enfrentamento da sazonalidade e depois examine suas implicações sociais usando outras evidências, como diferenças entre habitações. Não conclua pela existência de elites apenas pela presença de agricultura. A análise histórica conecta inovação técnica, relações de trabalho e instituições sem estabelecer uma cadeia causal inevitável."
      ],
      "worked": [
        "O cultivo de cereais em partes do sudoeste asiático e a domesticação de espécies nas Américas mostram centros e trajetórias distintos de produção alimentar."
      ],
      "warnings": [
        "Agricultura não melhorou necessariamente a nutrição ou reduziu trabalho em todos os contextos."
      ],
      "check": [
        "Excedentes podem favorecer armazenamento e especialização, sem determinar sozinhos hierarquias políticas."
      ]
    },
    "Primeiras cidades": {
      "theory": [
        "Urbanização antiga envolveu concentração populacional, especialização do trabalho, infraestrutura e organização de trocas e instituições em diferentes combinações. Cidades surgiram por processos regionais variados.",
        "O surgimento de centros urbanos está associado a diferentes combinações de densidade populacional, especialização de atividades, circulação de recursos, administração e organização do espaço. Em regiões como a Mesopotâmia, alguns assentamentos se expandiram e adquiriram funções administrativas, religiosas e econômicas que ultrapassavam a escala das aldeias vizinhas. Outros processos de urbanização ocorreram em trajetórias próprias na Ásia, África e Américas. Não existe uma única lista de características obrigatórias capaz de descrever todas as cidades antigas.",
        "A investigação arqueológica utiliza arquitetura, redes de ruas, depósitos, oficinas, sistemas de abastecimento e diferenças entre áreas residenciais. Registros administrativos, quando disponíveis, permitem examinar tributação, distribuição e relações de trabalho. Um edifício de grandes dimensões indica capacidade de mobilizar recursos, mas sua função política ou religiosa deve ser avaliada por outros vestígios. Em uma questão aplicada, imagine um assentamento com moradias concentradas, oficinas especializadas e materiais trazidos de regiões distantes. Esses elementos sugerem integração econômica e diferenciação de atividades, sem comprovar isoladamente a existência de um Estado centralizado. A presença de áreas monumentais e registros administrativos poderia reforçar essa hipótese. Compare também a cidade com seu entorno rural, pois abastecimento e circulação conectam espaços urbanos a territórios produtivos. A formação de cidades foi um processo relacional e heterogêneo, não uma etapa inevitável de todas as sociedades."
      ],
      "worked": [
        "Uruk, na Mesopotâmia, exemplifica crescimento urbano associado a administração, produção e redes de circulação, sem representar modelo obrigatório para todas as primeiras cidades."
      ],
      "warnings": [
        "Um assentamento grande não é necessariamente cidade segundo todos os critérios arqueológicos."
      ],
      "check": [
        "Urbanização e formação estatal podem relacionar-se, mas não são conceitos idênticos."
      ]
    },
    "Mesopotâmia": {
      "theory": [
        "Mesopotâmia designa região associada aos rios Tigre e Eufrates e abrigou diferentes sociedades, como sumérios, acádios, babilônios e assírios. Cidades, agricultura, escrita, instituições palacianas e religiosas integraram sua história.",
        "A região mesopotâmica abrigou diversas cidades e poderes políticos ao longo de milênios. No sul, comunidades urbanas sumérias desenvolveram sistemas de registro, instituições religiosas e administração de recursos agrícolas. A expansão acadiana articulou territórios sob uma autoridade mais ampla; posteriormente, poderes babilônicos e assírios estabeleceram configurações políticas distintas. A presença de rios favoreceu agricultura irrigada, mas exigiu formas de organização adequadas às condições de cada região. Cidades funcionavam como centros de produção, comércio, culto e autoridade, conectados a comunidades rurais.",
        "Templos e palácios participaram da administração de terras, estoques e atividades de trabalho. Tabuletas de argila registravam transações, obrigações, contratos e práticas intelectuais. Em uma atividade, compare uma lista de distribuição de cereais com uma inscrição que celebra a autoridade de um rei. O primeiro documento ajuda a investigar administração econômica; o segundo, estratégias de legitimação política. A circulação de técnicas e conhecimentos entre cidades não significa que todos os seus habitantes compartilhassem a mesma língua ou estrutura de governo. Mesopotâmia designa uma região histórica, não uma civilização única e imutável. Seu estudo deve distinguir os povos, as cronologias e as instituições que a constituíram."
      ],
      "worked": [
        "Ur e Uruk constituíram centros urbanos importantes; o poder político alternou entre cidades-Estado e formações territoriais mais amplas."
      ],
      "warnings": [
        "Mesopotâmia não era um único povo ou império permanente."
      ],
      "check": [
        "O termo Mesopotâmia refere-se a uma região histórica, não a uma etnia única."
      ]
    },
    "Escrita cuneiforme": {
      "theory": [
        "A escrita cuneiforme desenvolveu-se na Mesopotâmia a partir de sistemas antigos de registro e utilizou sinais frequentemente impressos em argila. Foi adaptada a diferentes línguas e empregada em registros administrativos, jurídicos e literários.",
        "Os primeiros registros proto-cuneiformes conhecidos estão relacionados a práticas administrativas e contábeis de centros urbanos do sul mesopotâmico. Ao longo do tempo, o sistema desenvolveu combinações de sinais com funções logográficas e silábicas, permitindo registrar conteúdos mais complexos. A argila era um suporte amplamente utilizado, e a pressão de instrumentos sobre a superfície produzia marcas características. A escrita foi adaptada a línguas como o sumério e o acádio, demonstrando que um sistema gráfico não corresponde necessariamente a uma única língua.",
        "Escribas recebiam formação especializada para registrar contratos, listas, textos literários, cálculos e correspondências. A preservação de tabuletas depende de condições materiais, e os conjuntos conhecidos não representam igualmente todas as práticas de escrita antigas. Em uma atividade, compare uma tabuleta que registra entregas de grãos com um trecho de uma composição literária. Ambas utilizam escrita, mas possuem finalidades e públicos distintos. A interpretação de sinais exige conhecimentos linguísticos e comparação documental. Não confunda a invenção de sistemas de escrita com o início da história humana: sociedades sem escrita também produziam conhecimentos, instituições e formas de memória. O desenvolvimento da escrita ampliou possibilidades de administração e transmissão de informações."
      ],
      "worked": [
        "Tabuletas com inventários documentam gestão de bens; textos literários, como versões da epopeia de Gilgamesh, demonstram usos além da contabilidade."
      ],
      "warnings": [
        "Cuneiforme é sistema de escrita, não uma língua única."
      ],
      "check": [
        "A argila preservada permite estudar práticas administrativas e culturais antigas."
      ]
    },
    "Código de Hamurábi": {
      "theory": [
        "A coleção de leis associada ao rei babilônico Hamurábi, no século XVIII a.C., reúne disposições sobre propriedade, família, trabalho, danos e outros assuntos, expressando hierarquias e concepções de justiça do período.",
        "Hamurábi governou a Babilônia no século XVIII a.C. e sua coleção de disposições jurídicas foi registrada em uma estela que associa a autoridade real à legitimação religiosa. Os textos apresentam situações relacionadas a propriedade, dívidas, família, contratos e responsabilidade por danos. Muitas disposições possuem estrutura condicional, descrevendo uma situação e a consequência prevista. As respostas jurídicas variavam segundo condição social e outros fatores, evidenciando hierarquias próprias daquele contexto. A ideia de proporcionalidade associada à chamada lei de talião não se aplicava de maneira uniforme a todos os casos.",
        "Em uma análise documental, observe a diferença entre uma disposição que estabelece compensação econômica e outra que prevê punição corporal. A comparação ajuda a investigar como a sociedade organizava responsabilidades e distinguia posições jurídicas. Não se deve presumir que todas as normas fossem aplicadas literalmente ou que a coleção representasse um código moderno completo e sistemático. Registros de contratos e julgamentos permitem confrontar prescrições com práticas. Também existiam coleções jurídicas mesopotâmicas anteriores a Hamurábi. Seu estudo esclarece relações entre escrita, autoridade política, justiça e desigualdade social, sem projetar conceitos contemporâneos de igualdade perante a lei sobre instituições antigas."
      ],
      "worked": [
        "Penalidades por determinados danos variavam conforme a posição social das partes, evidenciando tratamento jurídico desigual."
      ],
      "warnings": [
        "Não o apresente como primeiro conjunto de leis da história nem como código moderno aplicado uniformemente."
      ],
      "check": [
        "A estela constitui fonte para estudar ideologia real e relações sociais."
      ]
    },
    "Egito e o Nilo": {
      "theory": [
        "Sociedades do Egito antigo organizaram atividades agrícolas, administrativas e religiosas em interação com o Nilo e outras regiões. A formação de poderes faraônicos e suas transformações atravessaram longos períodos de unidade, fragmentação e intercâmbio.",
        "O vale do Nilo permitiu o desenvolvimento de comunidades agrícolas em uma região cercada por extensas áreas áridas. O aproveitamento das águas exigia conhecimentos sobre ciclos naturais, organização do trabalho e armazenamento. O poder faraônico articulava administração, cobrança de tributos, cultos religiosos e representação da autoridade real. A escrita hieroglífica e outras formas de registro eram empregadas em inscrições monumentais, documentos administrativos e práticas religiosas. A trajetória egípcia inclui períodos de centralização, fragmentação e domínio de dinastias de origens diversas.",
        "Os reinos Antigo, Médio e Novo são divisões historiográficas úteis, intercaladas por períodos intermediários. A expansão territorial do Reino Novo exemplifica relações políticas com a Núbia e o Mediterrâneo oriental, enquanto o intercâmbio de mercadorias ligava comunidades a regiões distantes. Em uma atividade, compare uma inscrição funerária de uma elite com registros de distribuição de alimentos a trabalhadores. A primeira revela valores religiosos e representações do prestígio; os segundos ajudam a investigar organização material e trabalho. Pirâmides e templos não representam sozinhos toda a sociedade. A análise deve reconhecer diversidade social, mudanças dinásticas e a inserção africana do Egito, evitando explicações exclusivamente ambientais."
      ],
      "worked": [
        "A agricultura irrigada e os ciclos do rio relacionaram-se a tributos e organização do trabalho. Construções monumentais evidenciam mobilização de recursos e conhecimentos especializados."
      ],
      "warnings": [
        "O Nilo foi importante, mas não explica sozinho instituições e relações sociais egípcias."
      ],
      "check": [
        "O Egito antigo integra a história africana e manteve conexões com regiões vizinhas."
      ]
    },
    "Poder dos faraós": {
      "theory": [
        "A realeza faraônica articulava autoridade política, administração, religião e concepções de ordem cósmica. O alcance efetivo do poder variava com dinastias, instituições e condições regionais.",
        "A monarquia egípcia associava a figura do faraó à manutenção da ordem política e religiosa, frequentemente expressa pelo conceito de maat. A autoridade real apoiava-se em funcionários, escribas, instituições templárias e administradores de diferentes regiões. A arrecadação de tributos e a organização de atividades coletivas permitiam mobilizar recursos para construções, campanhas e manutenção institucional. Entretanto, a capacidade de exercer autoridade sobre o território variou ao longo dos períodos de centralização e fragmentação. Famílias aristocráticas e autoridades locais também desempenhavam funções relevantes.",
        "As representações monumentais do faraó exprimiam ideais de poder e continuidade, não descrições neutras de sua atuação cotidiana. Em uma atividade, compare uma imagem oficial que apresenta o rei como garantidor da ordem com documentos administrativos sobre distribuição de alimentos e trabalho. A primeira revela legitimação simbólica; os segundos ajudam a compreender os mecanismos materiais do governo. O exercício do poder não dependia apenas da crença religiosa, mas de recursos, redes administrativas e relações sociais. A história faraônica inclui numerosas dinastias e reorganizações políticas, o que impede atribuir a todos os reinados uma estrutura invariável de autoridade. Distinga o ideal de realeza de sua prática histórica."
      ],
      "worked": [
        "Templos e administrações locais mobilizavam recursos e trabalho; períodos de fragmentação demonstram que o controle central podia enfraquecer."
      ],
      "warnings": [
        "Não suponha que todos os faraós detiveram poder absoluto e idêntico em toda a história egípcia."
      ],
      "check": [
        "A ideia de maat relacionava ordem, justiça e legitimidade na sociedade egípcia antiga."
      ]
    },
    "Religião egípcia": {
      "theory": [
        "Religiões egípcias antigas incluíam cultos a numerosas divindades, práticas funerárias, templos e concepções de continuidade após a morte. Crenças e ritos transformaram-se ao longo de milênios.",
        "Os cultos egípcios relacionavam divindades a fenômenos naturais, cidades, atividades sociais e concepções sobre a ordem do mundo. A importância de diferentes deuses variou conforme a região e o período histórico. Templos mantinham práticas rituais, propriedades e redes de trabalhadores, articulando dimensões religiosas e econômicas. A crença na continuidade da existência após a morte influenciou determinados ritos funerários, incluindo preservação do corpo e deposição de objetos. Essas práticas não eram acessíveis da mesma maneira a todas as pessoas.",
        "Textos funerários, como aqueles conhecidos sob a denominação Livro dos Mortos, apresentam fórmulas e representações relacionadas à passagem para o além. As reformas religiosas promovidas por Akhenaton no Reino Novo exemplificam mudanças nas relações entre culto e autoridade real, sem representar a totalidade da história religiosa egípcia. Em uma atividade, compare objetos de uma sepultura com inscrições de um templo. Os primeiros ajudam a investigar expectativas funerárias e diferenças sociais; as inscrições podem registrar atividades cultuais e legitimação política. Evite apresentar todas as crenças como um sistema fixo e homogêneo. A religião egípcia deve ser examinada em relação à diversidade local, às mudanças históricas e à organização material das instituições."
      ],
      "worked": [
        "Textos funerários e práticas de mumificação revelam concepções sobre preservação, identidade e destino após a morte; acesso a rituais variou socialmente."
      ],
      "warnings": [
        "Não descreva a religião egípcia como sistema uniforme e imutável."
      ],
      "check": [
        "Os cultos locais e a religião de Estado podiam coexistir e interagir."
      ]
    },
    "Fenícios e comércio": {
      "theory": [
        "Cidades fenícias como Tiro, Sídon e Biblos integraram redes marítimas mediterrâneas, conectando produção, comércio e assentamentos. Sua organização política foi predominantemente urbana e regionalmente diversificada.",
        "Os centros fenícios desenvolveram-se na costa oriental do Mediterrâneo e mantiveram relações com territórios interiores e outras regiões marítimas. Cidades como Tiro, Sídon e Biblos possuíam autoridades e interesses próprios. A circulação de madeira, tecidos, corantes, objetos manufaturados e outros bens contribuiu para estabelecer redes comerciais. Navegação e conhecimento de rotas favoreciam o contato entre diferentes portos. A fundação de assentamentos no Mediterrâneo, entre eles Cartago, envolveu processos de intercâmbio e reorganização de relações locais.",
        "A atividade mercantil conectava produtores, transportadores, intermediários e consumidores, não se restringindo aos navegadores. Em uma questão, compare a organização política de cidades fenícias com a de um império territorial centralizado. As primeiras mantinham considerável autonomia em diferentes momentos, embora sofressem pressões de poderes regionais. A presença de um objeto fenício em um porto distante indica circulação de bens, mas não comprova, isoladamente, domínio político sobre a região. Evidências arqueológicas, inscrições e registros de outros povos ajudam a reconstruir essas conexões. Não trate o comércio mediterrâneo como atividade exclusiva dos fenícios. Sua importância decorre da participação em redes amplas, nas quais sociedades diferentes contribuíram para a troca de técnicas, mercadorias e conhecimentos."
      ],
      "worked": [
        "Cartago, tradicionalmente associada à fundação por colonos de Tiro, tornou-se um centro próprio de poder e comércio no Mediterrâneo ocidental."
      ],
      "warnings": [
        "Os fenícios não formaram necessariamente um império unificado sob autoridade única."
      ],
      "check": [
        "Redes marítimas favoreceram circulação de mercadorias e técnicas."
      ]
    },
    "Alfabeto fenício": {
      "theory": [
        "O sistema alfabético fenício empregava sinais predominantemente consonantais e foi difundido por redes de circulação mediterrâneas. Sua adaptação por outras sociedades contribuiu para tradições alfabéticas posteriores.",
        "O sistema de escrita fenício utilizava um repertório relativamente reduzido de sinais associados principalmente a sons consonantais. Essa característica distinguia sua organização de sistemas que combinavam numerosos sinais logográficos e silábicos. A escrita podia ser utilizada em inscrições, dedicatórias e registros relacionados à circulação comercial, embora a preservação das fontes varie conforme os suportes. A difusão de sistemas alfabéticos pelo Mediterrâneo relacionou-se ao contato entre comunidades e à adaptação dos sinais a diferentes línguas.",
        "Os gregos adaptaram formas de escrita de tradição fenícia, incluindo representação sistemática de vogais. Outras tradições alfabéticas desenvolveram-se por caminhos históricos relacionados, com transformações de sinais, direção de escrita e convenções ortográficas. Em uma atividade, compare um sistema em que cada sinal representa principalmente um som com outro em que determinados sinais representam palavras ou sílabas. A diferença ajuda a entender mecanismos de codificação linguística, sem estabelecer uma hierarquia cultural entre os sistemas. A existência de um repertório menor de sinais não garante alfabetização universal, pois o acesso à aprendizagem depende de instituições e condições sociais. Não afirme que os fenícios inventaram toda a escrita: sistemas escritos e tradições alfabéticas anteriores já existiam."
      ],
      "worked": [
        "Gregos adaptaram sinais fenícios e empregaram alguns para representar vogais, transformando o sistema conforme necessidades linguísticas."
      ],
      "warnings": [
        "Não confunda o alfabeto fenício com a invenção da escrita em geral."
      ],
      "check": [
        "Sistemas de escrita são apropriados e modificados em diferentes contextos."
      ]
    },
    "Pérsia aquemênida": {
      "theory": [
        "O Império Aquemênida, consolidado por Ciro II e sucessores a partir do século VI a.C., integrou territórios extensos por administrações provinciais, tributos e redes de comunicação. Práticas locais coexistiam com autoridade imperial.",
        "O Império Aquemênida ampliou-se a partir das conquistas de Ciro II e de seus sucessores, integrando regiões da Ásia ocidental, Egito e partes da Ásia central. A administração utilizava províncias frequentemente denominadas satrapias, com autoridades responsáveis por funções fiscais e governamentais. Redes de estradas e centros administrativos favoreciam comunicação e circulação de recursos. Diferentes línguas e tradições religiosas coexistiam sob autoridade imperial, embora a autonomia local fosse condicionada por obrigações políticas e tributárias.",
        "Inscrições reais, registros administrativos e fontes gregas oferecem perspectivas diferentes sobre o império. O chamado Cilindro de Ciro deve ser compreendido em seu contexto de legitimação monárquica e não equiparado diretamente a uma declaração contemporânea de direitos humanos. Em uma atividade, compare uma autoridade provincial que administra assuntos locais com o poder imperial que exige tributos e fidelidade. A distribuição de funções permite governar territórios extensos sem eliminar necessariamente instituições regionais. Os conflitos com cidades gregas constituem apenas uma parte da trajetória aquemênida. A análise deve considerar a diversidade das populações incorporadas e a capacidade administrativa do império, evitando interpretar sua história exclusivamente a partir de narrativas produzidas por adversários."
      ],
      "worked": [
        "Satrapias organizavam a administração regional; estradas e mensageiros favoreciam comunicação entre centros imperiais."
      ],
      "warnings": [
        "A diversidade administrativa não significava ausência de coerção ou conflitos."
      ],
      "check": [
        "Dario I promoveu reorganizações administrativas e fiscais do império."
      ]
    },
    "Pólis gregas": {
      "theory": [
        "Pólis era comunidade política composta por núcleo urbano e território associado, com instituições e formas de cidadania próprias. Sua autonomia coexistia com alianças, conflitos e conexões culturais.",
        "A pólis articulava uma comunidade política, espaços urbanos e áreas rurais associadas. Instituições de governo, cultos públicos, regras de cidadania e relações de propriedade distinguiam uma cidade de outra. A praça pública, conhecida como ágora, podia exercer funções de comércio e sociabilidade, enquanto espaços religiosos integravam práticas coletivas. O território rural fornecia recursos fundamentais à vida urbana. A formação das pólis ocorreu por processos variados, relacionados a transformações sociais e políticas do mundo grego arcaico.",
        "As cidades podiam estabelecer alianças, desenvolver assentamentos no exterior e entrar em conflito, sem perder necessariamente suas identidades políticas. Algumas adotaram formas oligárquicas, outras conheceram experiências de tirania ou democracia. Em uma atividade, compare a autonomia política de uma pólis com a participação de seus habitantes nas decisões públicas. Uma cidade independente pode excluir grande parte da população da cidadania. Por isso, autonomia coletiva não equivale a direitos políticos universais. A análise de instituições deve considerar as funções de assembleias, magistraturas e conselhos, assim como as condições de mulheres, estrangeiros e pessoas escravizadas. Não confunda pólis com uma cidade moderna administrada como município dentro de um Estado nacional."
      ],
      "worked": [
        "Atenas, Corinto e Esparta constituíram pólis distintas, com diferentes relações econômicas e políticas."
      ],
      "warnings": [
        "Não traduza pólis simplesmente como cidade sem considerar sua comunidade política."
      ],
      "check": [
        "A cidadania na pólis dependia de critérios históricos e frequentemente excludentes."
      ]
    },
    "Democracia ateniense": {
      "theory": [
        "A democracia ateniense clássica baseava-se em participação direta de cidadãos em instituições como assembleia, conselhos e tribunais. Cidadania política excluía mulheres, pessoas escravizadas e estrangeiros residentes, entre outros grupos.",
        "A democracia de Atenas desenvolveu-se por reformas políticas realizadas em diferentes momentos, incluindo as associadas a Sólon e Clístenes. No período clássico, a Eclésia permitia aos cidadãos deliberar sobre assuntos públicos, enquanto a Bulé preparava atividades administrativas e propostas. Tribunais populares integravam a organização política. O sorteio era utilizado para preencher determinadas funções, enquanto outras exigiam eleição. A participação direta diferenciava essa experiência de sistemas representativos contemporâneos, mas dependia de uma definição restrita de cidadania.",
        "Mulheres, estrangeiros residentes e pessoas escravizadas não possuíam os mesmos direitos políticos dos homens cidadãos. A expansão da influência ateniense sobre outras cidades também revela que participação democrática interna podia coexistir com relações externas de dominação. Em uma atividade, compare a decisão tomada diretamente em uma assembleia de cidadãos com a escolha de representantes para deliberar em seu nome. Essa distinção identifica mecanismos de democracia direta e representativa. Em seguida, examine quem está autorizado a participar em cada contexto. Não confunda participação direta com participação universal. A experiência ateniense constitui referência histórica importante, mas suas instituições devem ser compreendidas em relação às condições sociais e econômicas que sustentavam sua organização."
      ],
      "worked": [
        "A assembleia deliberava sobre questões públicas e muitos cargos eram preenchidos por sorteio, enquanto certas funções, como a de estratego, eram eletivas."
      ],
      "warnings": [
        "Democracia direta ateniense não era democracia universal representativa moderna."
      ],
      "check": [
        "A participação política deve ser analisada junto às exclusões que sustentavam a cidadania."
      ]
    },
    "Esparta": {
      "theory": [
        "Esparta organizou instituições políticas e sociais próprias, com dois reis, conselho de anciãos, éforos e assembleia de cidadãos. A exploração de populações hilotas sustentava parte importante da estrutura econômica e social.",
        "A sociedade espartana organizava-se em grupos com posições políticas e jurídicas distintas. Os esparciatas formavam o corpo de cidadãos, enquanto os periecos participavam de atividades econômicas sem os mesmos direitos políticos. Os hilotas eram populações submetidas a relações coercivas de trabalho, fundamentais para a sustentação da estrutura social. A educação dos cidadãos homens, conhecida como agogê, relacionava-se à formação coletiva e às exigências militares da comunidade. As fontes disponíveis foram frequentemente produzidas por observadores externos ou em períodos posteriores, exigindo cautela.",
        "A coexistência de dois reis, gerúsia, éforos e assembleia distribuía funções entre instituições distintas. Em uma atividade, compare a organização política espartana com a ateniense: ambas eram pólis com regras de cidadania próprias, mas não utilizavam os mesmos mecanismos de participação. As diferenças também se estendiam à educação, propriedade e organização do trabalho. Não interprete a disciplina militar como característica natural de todos os habitantes de Esparta. Ela integrava instituições sustentadas por desigualdades e pela exploração de grupos subordinados. As mulheres espartanas possuíam condições sociais particulares em comparação com outras comunidades gregas, mas isso não equivale à igualdade política moderna."
      ],
      "worked": [
        "A educação coletiva dos cidadãos masculinos, conhecida como agogê, relacionava-se a objetivos de disciplina e integração cívico-militar."
      ],
      "warnings": [
        "Não descreva todos os habitantes de Esparta como guerreiros com direitos iguais."
      ],
      "check": [
        "Hilotas constituíam população submetida a relações coercivas."
      ]
    },
    "Alexandre e o helenismo": {
      "theory": [
        "Alexandre da Macedônia expandiu seu domínio pelo antigo Império Persa e outras regiões no século IV a.C. Após sua morte, reinos sucessores articularam tradições gregas, macedônicas e locais em processos culturais e políticos diversos.",
        "A expansão macedônica ocorreu após a consolidação de poder promovida por Filipe II e a afirmação de autoridade sobre grande parte das cidades gregas. Alexandre derrotou o poder aquemênida e estabeleceu domínio sobre territórios extensos, conectando regiões anteriormente governadas por diferentes instituições. A administração desses espaços exigiu relações com elites locais, utilização de centros existentes e criação de novas cidades. Após sua morte em 323 a.C., disputas sucessórias deram origem a reinos governados por diferentes dinastias.",
        "O período helenístico caracterizou-se pela ampliação de redes comerciais, circulação de pessoas e intercâmbio intelectual em centros como Alexandria. A língua grega comum tornou-se importante instrumento de comunicação em determinadas regiões, coexistindo com línguas e tradições locais. Em uma atividade, compare uma instituição que utiliza práticas administrativas gregas com um culto religioso que incorpora elementos de tradições diferentes. Os exemplos mostram que intercâmbio cultural pode ocorrer por adaptação, seleção e conflito, não apenas por substituição. Evite tratar o helenismo como difusão unilateral de uma cultura superior. As sociedades do Egito, da Ásia e de outras áreas contribuíram ativamente para as formas políticas e culturais estabelecidas nesse período."
      ],
      "worked": [
        "Alexandria no Egito tornou-se importante centro intelectual e comercial durante o período helenístico, conectado a redes mediterrâneas e regionais."
      ],
      "warnings": [
        "Helenismo não foi simples substituição das culturas locais pela grega."
      ],
      "check": [
        "Os reinos sucessores de Alexandre possuíam instituições e dinastias distintas."
      ]
    },
    "Roma: República e Império": {
      "theory": [
        "A República romana articulava magistraturas, Senado e assembleias, com disputas de poder e desigualdades sociais. Crises republicanas e guerras civis antecederam a concentração de autoridade no Principado de Augusto.",
        "Na República romana, os cônsules e outros magistrados exerciam funções por períodos definidos, enquanto o Senado possuía influência importante sobre finanças e política externa. Assembleias populares participavam de eleições e decisões em estruturas que distribuíam poder de forma desigual. Conflitos entre patrícios e plebeus contribuíram para mudanças jurídicas e institucionais, como o reconhecimento de magistraturas plebeias. A expansão mediterrânea trouxe novas riquezas, escravização e disputas sobre distribuição de terras, intensificando tensões sociais e políticas.",
        "As guerras civis do último século republicano enfraqueceram mecanismos tradicionais de governo. Augusto estabeleceu o Principado, concentrando competências relevantes enquanto preservava formas institucionais republicanas. Em uma atividade, compare a eleição temporária de um magistrado com a acumulação duradoura de poderes pelo príncipe. A existência continuada do Senado não significa que sua posição permanecesse igual à da República. A organização imperial também mudou ao longo dos séculos e não se resume ao modelo de Augusto. A transição deve ser examinada como transformação da distribuição efetiva de autoridade, relacionada à expansão territorial, às disputas entre elites e às condições sociais. Não confunda a criação do Império político com o início da expansão romana."
      ],
      "worked": [
        "A transição para o Principado preservou formalmente instituições republicanas, mas reorganizou o poder em torno do imperador."
      ],
      "warnings": [
        "República romana não corresponde a uma democracia representativa contemporânea."
      ],
      "check": [
        "A mudança de regime deve ser relacionada à expansão, aos conflitos internos e às transformações militares e sociais."
      ]
    }
  },
  "História do Brasil": {
    "Povos originários": {
      "theory": [
        "Antes da colonização portuguesa, o território hoje brasileiro era habitado por sociedades indígenas com línguas, cosmologias, técnicas e organizações políticas variadas. Agricultura, pesca, caça, coleta e manejo florestal assumiam formas distintas segundo o ambiente e as tradições locais.",
        "As Américas abrigavam sociedades com línguas, formas de organização política e relações ambientais muito variadas antes da chegada europeia. Algumas desenvolveram centros urbanos e sistemas administrativos extensos; outras organizaram redes de aldeias, territórios de circulação e economias adaptadas a recursos locais. A agricultura, a pesca, a caça, o manejo florestal e o comércio podiam coexistir em diferentes combinações. A existência de paisagens modificadas por populações humanas demonstra que muitos ambientes não eram espaços intocados.",
        "A expansão colonial produziu perda territorial, epidemias, deslocamentos e imposição de novas instituições, mas os povos indígenas mantiveram formas de atuação política e cultural. Negociações, alianças, ações jurídicas e movimentos de resistência variaram conforme o lugar e a época. Em uma questão, compare a organização de uma cidade andina com uma rede de comunidades amazônicas: diferenças de densidade populacional ou centralização não constituem uma escala de superioridade cultural. Utilize a denominação específica dos povos sempre que a documentação permitir. Fontes indígenas, arqueologia e registros coloniais precisam ser confrontados para evitar que a perspectiva dos colonizadores seja tomada como descrição completa. A continuidade de povos originários no presente evidencia que suas histórias não se encerraram com o início da colonização."
      ],
      "worked": [
        "Vestígios de terras pretas amazônicas e estruturas de assentamento revelam intervenções humanas duradouras na paisagem, contrariando a ideia de uma floresta historicamente intocada."
      ],
      "warnings": [
        "Não trate os povos indígenas como uma cultura única, nem como populações sem história."
      ],
      "check": [
        "A diversidade linguística e territorial é fundamental para compreender as sociedades indígenas."
      ]
    },
    "Colonização portuguesa": {
      "theory": [
        "A colonização portuguesa na América envolveu ocupação territorial, exploração econômica, administração imperial, missões religiosas e relações coercivas e negociadas com povos indígenas e africanos. A organização colonial variou por região e período.",
        "A ocupação da América portuguesa não se limitou a uma única atividade econômica. A extração de madeira, a produção açucareira, a pecuária, a mineração e os circuitos de abastecimento organizaram territórios e relações de trabalho em momentos diferentes. Capitanias, governo-geral, câmaras municipais e instituições religiosas constituíram uma administração que combinava orientações da Coroa e interesses locais. A expansão de fronteiras envolveu conflitos com povos indígenas e negociações entre monarquias europeias, enquanto a circulação atlântica de mercadorias e pessoas conectava a colônia a outras regiões do império português.",
        "Em uma atividade de síntese, compare uma vila mineradora do século XVIII com um núcleo açucareiro costeiro do século XVII. Observe diferenças de infraestrutura, distribuição espacial da população, tributação e redes comerciais. Identifique também permanências, como a utilização de trabalho escravizado e a subordinação a autoridades coloniais. A comparação evidencia por que a colonização não pode ser reduzida a um modelo econômico uniforme. A presença de mercados internos, produção alimentar e comunidades com formas próprias de organização deve integrar a análise das relações coloniais."
      ],
      "worked": [
        "Engenhos açucareiros, mineração e atividades de abastecimento conectaram a colônia a mercados atlânticos e a redes internas de circulação."
      ],
      "warnings": [
        "Não reduza a economia colonial exclusivamente à exportação de açúcar ou ao controle direto da Coroa."
      ],
      "check": [
        "A colonização envolveu resistência, negociação e transformação das sociedades locais."
      ]
    },
    "Independência": {
      "theory": [
        "A Independência resultou de conflitos sobre autoridade e autonomia após a transferência da corte portuguesa em 1808 e a Revolução Liberal do Porto de 1820. A ruptura política de 1822 estabeleceu uma monarquia independente, consolidada por disputas e negociações em diferentes províncias.",
        "A independência brasileira integrou a crise dos impérios ibéricos e as revoluções atlânticas. A presença da corte portuguesa no Rio de Janeiro havia ampliado a autonomia administrativa e comercial de determinados setores. As Cortes reunidas em Lisboa após 1820 procuraram redefinir a relação entre os territórios da monarquia, gerando conflitos sobre representação e autoridade. A ruptura de 1822 estabeleceu um novo centro de soberania, mas exigiu articulação entre províncias, reconhecimento diplomático e organização de instituições.",
        "A comparação internacional permite perceber diferenças entre a monarquia brasileira e os projetos republicanos da América espanhola. A preservação da escravidão e de hierarquias sociais, entretanto, não foi exclusividade da trajetória brasileira. Em uma atividade, diferencie três planos: independência política em relação a Portugal, consolidação territorial do novo Estado e ampliação efetiva da cidadania. A primeira corresponde à ruptura de soberania; a segunda envolveu disputas provinciais e negociações externas; a terceira continuou sendo objeto de conflitos por muitas décadas. O reconhecimento português em 1825 mostra que declaração e aceitação internacional são acontecimentos distintos. Essa perspectiva evita confundir emancipação estatal com emancipação social."
      ],
      "worked": [
        "A resistência e os conflitos na Bahia, cuja independência local se consolidou em 1823, demonstram que a formação do novo Estado não se resumiu ao episódio do Ipiranga."
      ],
      "warnings": [
        "A independência não aboliu a escravidão nem instituiu cidadania universal."
      ],
      "check": [
        "Ruptura política e permanência das hierarquias sociais coexistiram em 1822."
      ]
    },
    "Abolição e República": {
      "theory": [
        "A abolição legal da escravidão em 1888 e a proclamação da República em 1889 foram processos distintos, relacionados a transformações sociais e disputas políticas do fim do Império. Nenhum dos eventos eliminou automaticamente hierarquias raciais ou econômicas.",
        "O intervalo entre maio de 1888 e novembro de 1889 reúne dois acontecimentos relacionados, mas institucionalmente distintos. A abolição resultou de uma longa trajetória de resistência de pessoas escravizadas, mobilizações públicas e mudanças legislativas. A República surgiu de articulações civis e militares em contexto de crise da monarquia. Setores de proprietários modificaram suas posições após a abolição, mas a mudança de regime também envolveu questões militares, projetos republicanos anteriores e disputas sobre organização do Estado.",
        "A primeira Constituição republicana, promulgada em 1891, adotou federalismo e presidencialismo, mas restringiu a participação eleitoral. A população negra liberta enfrentava obstáculos econômicos e sociais que não foram resolvidos pela substituição da monarquia. Em uma atividade, compare a Lei Áurea com o texto constitucional republicano: a primeira extinguiu uma condição jurídica de sujeição; o segundo reorganizou poderes e instituições. Nenhum dos dois documentos constitui, isoladamente, evidência de inclusão social efetiva. A reconstrução de trajetórias de libertos, trabalhadores e associações negras permite investigar tanto permanências da desigualdade quanto novas iniciativas de cidadania no início da República."
      ],
      "worked": [
        "A Lei Áurea encerrou juridicamente a escravidão sem instituir uma política abrangente de reparação e inclusão. A mudança republicana alterou o regime político, mantendo exclusões importantes."
      ],
      "warnings": [
        "Não trate a República como consequência automática ou exclusiva da abolição."
      ],
      "check": [
        "Distinguir emancipação jurídica, cidadania política e igualdade material é indispensável."
      ]
    },
    "Povos indígenas antes de 1500": {
      "theory": [
        "Antes da colonização portuguesa, o território hoje brasileiro era habitado por sociedades indígenas com línguas, cosmologias, técnicas e organizações políticas variadas. Agricultura, pesca, caça, coleta e manejo florestal assumiam formas distintas segundo o ambiente e as tradições locais.",
        "A ocupação indígena anterior a 1500 compreendia diferentes redes territoriais, formas de parentesco e sistemas de produção. Grupos de língua tupi ocupavam extensas áreas do litoral, mas não constituíam uma única unidade política. No interior, povos de várias famílias linguísticas desenvolveram trajetórias próprias. A produção de cerâmica, o manejo de plantas e a construção de aldeias podem ser investigados por registros arqueológicos, enquanto tradições orais preservam perspectivas sobre território, ancestralidade e relações sociais. A distribuição dos povos mudou ao longo do tempo e não corresponde às fronteiras estaduais atuais.",
        "O contato colonial alterou redes de troca, alianças e conflitos existentes. Epidemias, escravização e expulsões territoriais tiveram efeitos profundos, enquanto comunidades indígenas negociaram, resistiram e reorganizaram suas formas de vida. Em uma atividade, compare um relato missionário que descreve uma aldeia com vestígios arqueológicos de seus espaços domésticos. O primeiro pode refletir objetivos de evangelização; os segundos ajudam a compreender práticas materiais. Não utilize o rótulo indígena como se designasse uma cultura homogênea. A história desses povos continua no presente e inclui reivindicações de direitos territoriais e preservação de línguas."
      ],
      "worked": [
        "Vestígios de terras pretas amazônicas e estruturas de assentamento revelam intervenções humanas duradouras na paisagem, contrariando a ideia de uma floresta historicamente intocada."
      ],
      "warnings": [
        "Não trate os povos indígenas como uma cultura única, nem como populações sem história."
      ],
      "check": [
        "A diversidade linguística e territorial é fundamental para compreender as sociedades indígenas."
      ]
    },
    "Chegada portuguesa": {
      "theory": [
        "A expedição de Pedro Álvares Cabral chegou à costa em abril de 1500, no contexto das navegações portuguesas e da disputa europeia por rotas comerciais. O contato inicial abriu relações desiguais de intercâmbio, apropriação territorial e violência que se ampliaram com a colonização.",
        "A viagem de Cabral integrou a política marítima portuguesa de estabelecimento de conexões comerciais com o oceano Índico. O Tratado de Tordesilhas, firmado em 1494 entre Portugal e Castela, expressava pretensões europeias de divisão de espaços ultramarinos, sem reconhecer a soberania dos povos que já os habitavam. O desembarque de 1500 não produziu ocupação portuguesa imediata de todo o território. As primeiras expedições exploraram áreas costeiras, estabeleceram contatos e avaliaram possibilidades econômicas, em concorrência com navegadores de outras potências.",
        "A carta de Caminha foi dirigida ao rei de Portugal e contém descrições da paisagem e dos habitantes sob categorias culturais europeias. Uma análise histórica precisa distinguir observações, interpretações e expectativas de exploração ou conversão religiosa. Em um exercício, compare a expressão descobrimento com chegada portuguesa: a primeira pressupõe um ponto de vista europeu, enquanto a segunda identifica o acontecimento sem apagar a presença anterior de populações indígenas. A colonização sistemática ganhou força na década de 1530, com iniciativas de ocupação, produção agrícola e defesa da costa. É necessário separar o contato inicial das instituições coloniais desenvolvidas posteriormente."
      ],
      "worked": [
        "A carta de Pero Vaz de Caminha registra uma perspectiva portuguesa sobre o encontro. Sua análise exige considerar a finalidade do documento e a ausência de relatos indígenas equivalentes naquela fonte."
      ],
      "warnings": [
        "Chegada portuguesa não significa descoberta de território desabitado ou início da história local."
      ],
      "check": [
        "O contato de 1500 deve ser situado na expansão marítima e nas histórias indígenas preexistentes."
      ]
    },
    "Pau-brasil e escambo": {
      "theory": [
        "A exploração do pau-brasil, valorizado por sua madeira e corante, integrou os primeiros circuitos comerciais portugueses no litoral. Feitorias e trocas com grupos indígenas precederam e coexistiram com formas mais intensas de ocupação e coerção.",
        "O pau-brasil possuía substâncias utilizadas na produção de corantes valorizados na indústria têxtil europeia. Sua exploração inicial ocorreu em trechos da Mata Atlântica e mobilizou redes de transporte da madeira, armazenamento costeiro e comércio transatlântico. A Coroa portuguesa reivindicou controle sobre a atividade e recorreu a contratos e concessões. A extração não exigia inicialmente o mesmo tipo de investimento territorial necessário a uma plantação açucareira, embora dependesse de conhecimentos ambientais e trabalho das populações locais.",
        "As trocas de mercadorias entre europeus e grupos indígenas foram condicionadas por relações políticas, expectativas distintas e concorrência entre comerciantes portugueses e franceses. O escambo não deve ser confundido com ausência de exploração ou com concordância permanente das comunidades envolvidas. Em uma questão, compare uma feitoria dedicada ao armazenamento de madeira com um engenho açucareiro: a primeira integra principalmente a extração e circulação de um recurso; o segundo exige instalações produtivas e organização duradoura do trabalho agrícola. A passagem entre essas atividades não foi instantânea. O avanço colonial ampliou a apropriação de terras, a coerção e a transformação das paisagens, mostrando que comércio e ocupação territorial podiam atuar conjuntamente."
      ],
      "worked": [
        "O escambo podia envolver madeira obtida por trabalhadores indígenas em troca de objetos europeus; alianças e disputas locais influenciavam a relação comercial."
      ],
      "warnings": [
        "Não confunda exploração inicial de recursos com ocupação agrícola uniforme de todo o território."
      ],
      "check": [
        "A extração do pau-brasil integrou redes mercantis atlânticas."
      ]
    },
    "Capitanias hereditárias": {
      "theory": [
        "A Coroa portuguesa instituiu capitanias hereditárias na década de 1530, concedendo extensas faixas territoriais a donatários, com direitos e deveres definidos por instrumentos jurídicos. Buscava incentivar ocupação, defesa e exploração sem assumir integralmente seus custos.",
        "As cartas de doação e os forais regulamentavam poderes dos donatários, formas de arrecadação e deveres perante a Coroa. Os donatários podiam distribuir sesmarias e promover povoamento, mas não se tornavam proprietários soberanos de todas as terras da capitania. A monarquia conservava direitos e competências, inclusive sobre determinados produtos e relações externas. A extensão territorial das concessões contrastava com a limitada capacidade de administrar espaços distantes, marcados pela presença de povos indígenas e dificuldades de transporte.",
        "O desempenho das capitanias dependeu de investimentos, redes comerciais, condições ambientais e relações com grupos locais. Em Pernambuco, a expansão açucareira articulou produção, financiamento e exportação; em outras áreas, faltaram recursos ou ocorreram conflitos que dificultaram a ocupação. A criação do governo-geral não extinguiu imediatamente as capitanias, mas introduziu mecanismos de coordenação. Em uma atividade, compare a concessão de uma capitania com a distribuição de uma sesmaria: a primeira envolvia funções político-administrativas e direitos delegados; a segunda destinava-se à concessão de terras conforme regras de aproveitamento. Essa diferença ajuda a compreender a organização do domínio português sem projetar sobre ele o conceito moderno de propriedade absoluta."
      ],
      "worked": [
        "Pernambuco e São Vicente obtiveram resultados econômicos importantes em fases iniciais, enquanto outras capitanias enfrentaram problemas de recursos, conflitos e administração."
      ],
      "warnings": [
        "Donatários não eram proprietários soberanos independentes da Coroa; seus poderes eram delimitados."
      ],
      "check": [
        "As capitanias combinaram delegação administrativa e interesses econômicos coloniais."
      ]
    },
    "Governo-geral": {
      "theory": [
        "Criado em 1548 e instalado em Salvador em 1549 com Tomé de Sousa, o governo-geral buscou ampliar coordenação administrativa, defesa e fiscalização colonial. Coexistiu com capitanias e instituições locais.",
        "A instalação do governo-geral buscou coordenar capitanias dispersas e fortalecer a presença de agentes da Coroa. O regimento de Tomé de Sousa estabelecia orientações para administração, defesa, arrecadação e relações com populações indígenas. Salvador foi escolhida como sede em função de sua posição costeira e das possibilidades de circulação marítima. A estrutura administrativa incluía funções de justiça e fazenda, além de autoridades locais. A presença de jesuítas associou a expansão colonial a projetos de catequese e organização de aldeamentos.",
        "Governadores-gerais precisavam negociar com donatários, câmaras municipais, proprietários e instituições religiosas. A centralização pretendida pela Coroa era limitada pela distância, pelas condições de comunicação e pelos interesses locais. Em uma análise comparativa, identifique a função de uma câmara municipal na administração cotidiana de uma vila e a função do governador-geral na coordenação mais abrangente do território. Os dois níveis podiam cooperar ou entrar em conflito. Também é importante reconhecer que aldeamentos e políticas de conversão alteraram relações territoriais indígenas, com consequências distintas para cada comunidade. O governo-geral constitui uma etapa da construção institucional colonial, e não a criação imediata de uma administração uniforme em todo o Brasil."
      ],
      "worked": [
        "A criação de Salvador como centro administrativo favoreceu articulação entre autoridades régias, interesses econômicos e instituições religiosas, sem eliminar disputas locais."
      ],
      "warnings": [
        "O governo-geral não extinguiu imediatamente as capitanias hereditárias."
      ],
      "check": [
        "A medida reforçou a presença administrativa da Coroa portuguesa."
      ]
    },
    "Economia açucareira": {
      "theory": [
        "A produção açucareira colonial articulou cultivo de cana, engenhos, terras, crédito e comércio atlântico. Expandiu-se especialmente em áreas litorâneas do Nordeste, apoiada em trabalho coercivo indígena e, crescentemente, africano escravizado.",
        "A produção de açúcar exigia terras adequadas ao cultivo de cana, investimento em instalações de moagem e processamento, mão de obra e acesso a crédito e transporte. Os engenhos variavam em capacidade e organização. Lavradores que não possuíam instalações próprias podiam fornecer cana a proprietários de engenhos, estabelecendo relações contratuais e de dependência. A produção destinada ao mercado externo articulava-se ao abastecimento interno de alimentos, animais, madeira e ferramentas. A presença de comerciantes e financiadores evidencia que a economia colonial não se restringia ao espaço da plantation.",
        "O trabalho de pessoas escravizadas foi central para o funcionamento do sistema, tanto na lavoura quanto nas atividades especializadas de processamento. A produção também dependia de trabalhadores livres e de conhecimentos técnicos adquiridos em diferentes contextos atlânticos. Em uma questão, compare o preço obtido pelo açúcar no mercado externo com os custos de produção e financiamento: receita de exportação não equivale automaticamente ao lucro do proprietário. A concorrência de áreas açucareiras caribenhas e mudanças nas relações comerciais afetaram o setor em períodos posteriores. A análise deve integrar trabalho coercivo, concentração fundiária, comércio internacional e atividades de abastecimento, sem supor que toda a economia colonial fosse exclusivamente açucareira."
      ],
      "worked": [
        "O engenho compreendia instalações de processamento e relações de produção que incluíam lavradores, senhores, trabalhadores livres e escravizados. O açúcar circulava por redes comerciais internacionais."
      ],
      "warnings": [
        "A economia colonial não se limitava ao açúcar; produção de alimentos, pecuária e comércio interno também eram relevantes."
      ],
      "check": [
        "A análise deve relacionar produção, escravização, propriedade e mercados atlânticos."
      ]
    },
    "Escravização africana": {
      "theory": [
        "A escravização de africanos e seus descendentes sustentou atividades econômicas coloniais por meio de coerção, violência e restrição de direitos. O tráfico atlântico conectou regiões africanas e americanas, e pessoas escravizadas desenvolveram formas variadas de resistência e organização comunitária.",
        "A escravidão colonial estabeleceu a condição de propriedade sobre pessoas e restringiu sua liberdade por instituições jurídicas e mecanismos de coerção. O tráfico trouxe indivíduos de numerosas sociedades africanas, com línguas, conhecimentos e trajetórias distintas. No Brasil, o trabalho escravizado foi empregado em plantações, mineração, atividades urbanas, serviços domésticos e outras ocupações. A condição jurídica podia ser transmitida pela maternidade, consolidando a reprodução do sistema entre gerações. As experiências variavam conforme atividade, região, sexo, idade e circunstâncias individuais.",
        "A resistência assumiu formas coletivas e individuais, incluindo criação de comunidades, preservação de parentesco, negociações, fugas e demandas de liberdade. A formação de quilombos demonstra capacidade de organização política diante da opressão, sem representar uma única estrutura social. Em uma atividade, compare um inventário que registra pessoas como patrimônio com uma ação judicial de liberdade. O primeiro evidencia a lógica econômica e jurídica dos proprietários; a segunda permite investigar estratégias de contestação. Registros produzidos por autoridades precisam ser confrontados com outras evidências para recuperar perspectivas das pessoas escravizadas. A escravidão não se resume ao tráfico nem ao trabalho agrícola: constituiu uma instituição social cuja violência deixou consequências duradouras."
      ],
      "worked": [
        "Quilombos, negociações cotidianas, ações judiciais, preservação de vínculos familiares e práticas culturais demonstram agência histórica em condições de opressão."
      ],
      "warnings": [
        "Evite descrever pessoas escravizadas exclusivamente como mão de obra ou negar sua capacidade de ação."
      ],
      "check": [
        "A escravidão constituiu uma instituição econômica, jurídica e social, não apenas uma relação laboral."
      ]
    },
    "Quilombos e resistência": {
      "theory": [
        "Quilombos constituíram comunidades e redes de resistência à escravidão, com formas diversas de organização, produção e relações com espaços vizinhos. Resistência também envolveu fugas, negociações, ações judiciais e práticas cotidianas.",
        "Quilombos formaram-se em diferentes regiões e períodos, reunindo pessoas que buscavam autonomia diante da escravidão e de outras formas de coerção. Suas formas de organização incluíam agricultura, intercâmbio com comunidades próximas, redes de proteção e relações políticas próprias. Palmares, na região da atual Alagoas, tornou-se uma referência histórica pela duração e extensão de suas comunidades no século XVII. Não se deve tomar Palmares como modelo obrigatório para todos os quilombos, pois dimensões, composição e vínculos territoriais variavam.",
        "A resistência à escravidão também ocorreu nas cidades, nas propriedades rurais e nas instituições judiciais. Fugas temporárias ou permanentes, negociação de condições de trabalho e ações de liberdade expressavam estratégias diferentes. Em uma atividade, compare documentos de autoridades coloniais que descrevem um quilombo com evidências arqueológicas e tradições comunitárias. Os primeiros podem refletir objetivos de repressão; as outras fontes ajudam a investigar alimentação, organização e relações territoriais. A Constituição de 1988 reconheceu direitos territoriais de comunidades remanescentes de quilombos em disposição específica. A continuidade dessas comunidades evidencia que a história quilombola não termina com a abolição, e que memória e território permanecem dimensões de cidadania."
      ],
      "worked": [
        "Palmares, na região da atual Serra da Barriga, reuniu diferentes mocambos e resistiu por décadas a expedições repressivas coloniais."
      ],
      "warnings": [
        "Não reduza quilombos a esconderijos temporários nem suponha uma organização única para todos."
      ],
      "check": [
        "Quilombos expressam agência e construção de autonomia diante da escravização."
      ]
    },
    "Mineração no século XVIII": {
      "theory": [
        "A descoberta e exploração de ouro em escala significativa no final do século XVII e no século XVIII transformaram a ocupação do interior, a fiscalidade régia e os circuitos comerciais. O trabalho escravizado permaneceu central, embora existissem ocupações livres diversas.",
        "A expansão aurífera impulsionou a formação de vilas e redes de abastecimento na região das Minas Gerais e em outras áreas do interior colonial. A circulação de comerciantes, trabalhadores e autoridades modificou relações entre litoral e sertão. Além do ouro, a exploração de diamantes adquiriu relevância sob formas específicas de fiscalização. O trabalho escravizado foi empregado tanto na extração quanto em atividades complementares. A população urbana incluiu artesãos, vendedores, funcionários, religiosos e outros grupos com posições sociais variadas.",
        "A Coroa buscou arrecadar parte da produção mediante instrumentos fiscais como o quinto e as casas de fundição. A cobrança e os controles sobre circulação do metal geraram conflitos e possibilidades de contrabando. Em uma questão, identifique a diferença entre a riqueza extraída e a receita fiscal: o valor total produzido não é equivalente ao montante efetivamente recolhido pela administração. A mineração estimulou mercados de alimentos, transporte de animais e serviços, sem eliminar a agricultura de exportação em outras regiões. A redução da produção aurífera em determinadas áreas não significou desaparecimento imediato das vilas. A análise deve considerar a diversificação econômica, a estrutura escravista e as transformações territoriais."
      ],
      "worked": [
        "Vilas mineradoras estimularam mercados de alimentos, animais de transporte, serviços e manufaturas. A Coroa instituiu mecanismos de arrecadação como o quinto."
      ],
      "warnings": [
        "A mineração não eliminou a agricultura, a escravidão ou a concentração de riqueza."
      ],
      "check": [
        "A urbanização mineradora ampliou conexões econômicas entre diferentes regiões coloniais."
      ]
    },
    "Inconfidência Mineira": {
      "theory": [
        "A Inconfidência Mineira de 1789 foi uma conspiração contra o domínio português associada a tensões fiscais, interesses de setores locais e circulação de ideias de autonomia e república. Seus participantes apresentavam projetos e interesses diferentes.",
        "Na segunda metade do século XVIII, a diminuição da produção aurífera em determinadas áreas e as exigências fiscais da Coroa intensificaram tensões entre autoridades e setores da sociedade mineira. A possibilidade de cobrança extraordinária de tributos atrasados, conhecida como derrama, integrou o contexto da conspiração. Ideias iluministas e notícias da independência norte-americana circulavam entre participantes com formação e interesses diversos. Os projetos discutidos incluíam ruptura política e reorganização institucional, mas não constituíam um programa social consensual.",
        "A conspiração foi denunciada antes de concretizar seu projeto de levante. Os autos da devassa registraram depoimentos produzidos sob condições judiciais e devem ser examinados considerando pressões, estratégias de defesa e interesses das autoridades. Em uma atividade, compare a Inconfidência com a Conjuração Baiana de 1798, observando composição social e reivindicações sobre igualdade e escravidão. Diferenças entre os movimentos impedem tratá-los como equivalentes. A transformação de Tiradentes em símbolo republicano ocorreu posteriormente e mostra como a memória de acontecimentos pode ser reelaborada em novos contextos políticos. Distinga, portanto, o movimento de 1789 da construção de sua imagem pública nos séculos seguintes."
      ],
      "worked": [
        "A investigação e repressão do movimento resultaram em condenações; Tiradentes foi executado em 1792. Sua imagem foi posteriormente reelaborada como símbolo republicano."
      ],
      "warnings": [
        "O movimento não defendia de forma consensual a abolição da escravidão nem chegou a instaurar um governo."
      ],
      "check": [
        "É necessário distinguir a conspiração de 1789 de suas representações políticas posteriores."
      ]
    },
    "Chegada da corte em 1808": {
      "theory": [
        "A transferência da corte portuguesa para o Rio de Janeiro em 1808 ocorreu no contexto das guerras napoleônicas e da pressão francesa sobre Portugal. A presença da monarquia transformou instituições administrativas, comerciais e culturais no Brasil.",
        "A pressão napoleônica sobre Portugal, relacionada ao conflito entre França e Grã-Bretanha, levou à transferência da família real e de setores da administração portuguesa para a América. A instalação da corte no Rio de Janeiro alterou a posição da cidade no império. A abertura dos portos às nações amigas em 1808 modificou o regime comercial, enquanto instituições como a Impressão Régia e o Banco do Brasil foram criadas durante a reorganização administrativa. A presença da corte ampliou demandas por moradias, serviços e abastecimento.",
        "A elevação do Brasil a Reino Unido a Portugal e Algarves em 1815 formalizou uma alteração de posição jurídica dentro da monarquia. Entretanto, a transferência da corte não extinguiu a escravidão nem as desigualdades sociais e regionais. Em uma atividade, compare a abertura comercial de 1808 com a independência política de 1822. A primeira modificou as regras de comércio sem romper imediatamente a unidade monárquica; a segunda estabeleceu uma soberania separada. Essa distinção ajuda a explicar por que a presença da corte criou condições para mudanças posteriores sem determinar automaticamente a independência."
      ],
      "worked": [
        "A abertura dos portos às nações amigas alterou o antigo regime de exclusividade comercial. Novas instituições e mudanças urbanas reforçaram a centralidade do Rio de Janeiro."
      ],
      "warnings": [
        "A transferência não significou independência imediata nem igualdade econômica entre grupos sociais."
      ],
      "check": [
        "Em 1815, o Brasil foi elevado à condição de reino no Reino Unido de Portugal, Brasil e Algarves."
      ]
    },
    "Independência de 1822": {
      "theory": [
        "A Independência resultou de conflitos sobre autoridade e autonomia após a transferência da corte portuguesa em 1808 e a Revolução Liberal do Porto de 1820. A ruptura política de 1822 estabeleceu uma monarquia independente, consolidada por disputas e negociações em diferentes províncias.",
        "A transferência da corte portuguesa para o Rio de Janeiro modificou a posição institucional da América portuguesa. A abertura dos portos em 1808 ampliou relações comerciais e a elevação do Brasil a reino em 1815 alterou sua situação jurídica. A Revolução Liberal do Porto exigiu reorganização constitucional da monarquia e retorno de D. João VI, criando divergências entre as Cortes portuguesas e setores políticos estabelecidos no Brasil. A permanência de D. Pedro em 1822 tornou-se parte de uma sequência de negociações e confrontos sobre autonomia.",
        "A declaração de independência não encerrou imediatamente as disputas provinciais nem garantiu reconhecimento externo. A incorporação de diferentes províncias ao novo Estado envolveu conflitos e acordos. Portugal reconheceu a independência em 1825, mediante negociação diplomática. Em uma questão, compare a ruptura de soberania com a continuidade de estruturas sociais: o Brasil deixou de integrar a monarquia portuguesa, mas manteve a escravidão e a concentração de propriedade. A escolha de uma monarquia constitucional diferenciou a trajetória brasileira de várias experiências republicanas hispano-americanas, embora todas apresentassem conflitos e permanências. Não reduza a independência à ação de um único personagem ou à data de sete de setembro."
      ],
      "worked": [
        "A resistência e os conflitos na Bahia, cuja independência local se consolidou em 1823, demonstram que a formação do novo Estado não se resumiu ao episódio do Ipiranga."
      ],
      "warnings": [
        "A independência não aboliu a escravidão nem instituiu cidadania universal."
      ],
      "check": [
        "Ruptura política e permanência das hierarquias sociais coexistiram em 1822."
      ]
    },
    "Segundo Reinado": {
      "theory": [
        "O Segundo Reinado (1840–1889) combinou estabilidade relativa das instituições imperiais, expansão cafeeira, escravidão, conflitos internacionais e mudanças sociais. Partidos e gabinetes operavam sob influência das competências imperiais.",
        "A antecipação da maioridade de Pedro II inaugurou uma fase de reorganização da autoridade imperial. Partidos Liberal e Conservador alternaram-se em gabinetes, com diferenças políticas e redes de apoio que não correspondiam exatamente a partidos de massa contemporâneos. A criação da presidência do Conselho de Ministros em 1847 integrou a prática parlamentar do período. O Poder Moderador permitia ao imperador influenciar mudanças ministeriais e eleições, produzindo uma dinâmica distinta do parlamentarismo britânico.",
        "A expansão da cafeicultura, a proibição do tráfico transatlântico e a transformação gradual das relações de trabalho modificaram a economia. A Guerra do Paraguai repercutiu nas finanças, na mobilização militar e no papel político do Exército. A abolição da escravidão e o crescimento de movimentos republicanos integraram as mudanças finais do regime. Em uma questão, compare estabilidade institucional relativa com participação política efetiva: a continuidade da monarquia não significava ausência de conflitos ou inclusão universal. A escravidão permaneceu legal durante quase todo o período. O Segundo Reinado precisa ser analisado conjuntamente em suas dimensões políticas, econômicas e sociais, evitando uma narrativa centrada exclusivamente na trajetória pessoal do imperador."
      ],
      "worked": [
        "O sistema parlamentar brasileiro do período possuía características próprias: o imperador podia intervir na escolha de gabinetes e na dissolução da Câmara, dentro da estrutura constitucional."
      ],
      "warnings": [
        "Estabilidade institucional não significou ausência de violência, exclusão política ou conflitos."
      ],
      "check": [
        "O período terminou com a deposição da monarquia em 1889."
      ]
    },
    "Abolição da escravidão": {
      "theory": [
        "A Lei n.º 3.353, de 13 de maio de 1888, declarou extinta a escravidão no Brasil. Foi resultado de prolongados conflitos e mobilizações, mas não estabeleceu políticas abrangentes de reparação, acesso à terra, educação ou inserção econômica para a população liberta.",
        "A Lei Áurea foi aprovada em um contexto de intensificação das mobilizações abolicionistas, fugas e mudanças nas relações políticas. Seu texto curto extinguiu juridicamente a escravidão e revogou disposições em contrário. A assinatura pela princesa Isabel ocorreu no exercício da regência, após aprovação parlamentar. A mudança atingiu a condição jurídica das pessoas ainda escravizadas, mas não criou um programa de distribuição fundiária ou de compensação às vítimas do sistema. A abolição legal deve ser diferenciada da conquista de condições materiais de liberdade.",
        "Após 1888, pessoas libertas buscaram reconstruir vínculos familiares, negociar contratos, deslocar-se e estabelecer comunidades. Racismo, desigualdade econômica e barreiras de escolarização limitaram oportunidades em diferentes regiões. Em uma atividade, compare o conteúdo da lei com registros sobre trabalho e moradia no período posterior: o primeiro demonstra ruptura jurídica, enquanto os segundos permitem investigar permanências e novas estratégias sociais. Evite concluir que a ausência de políticas reparatórias significou ausência de iniciativa das populações negras. Associações, imprensa negra e movimentos coletivos contribuíram para ampliar reivindicações de cidadania. O estudo da abolição precisa conectar a extinção formal do cativeiro à longa história das lutas por igualdade."
      ],
      "worked": [
        "Após a abolição jurídica, trabalhadores negros continuaram enfrentando barreiras de acesso a recursos e instituições, enquanto desenvolveram estratégias próprias de autonomia e organização."
      ],
      "warnings": [
        "Fim legal da escravidão não equivale ao fim do racismo ou da desigualdade racial."
      ],
      "check": [
        "A Lei Áurea representa ruptura jurídica com importantes permanências sociais."
      ]
    },
    "Proclamação da República": {
      "theory": [
        "A República foi proclamada em 15 de novembro de 1889 por movimento militar associado a disputas entre setores políticos, militares e econômicos e ao desgaste da monarquia. A mudança de regime não resultou de ampla consulta popular.",
        "Nas últimas décadas do Império, a expansão do republicanismo, as tensões entre autoridades civis e militares e mudanças nas relações econômicas reduziram a sustentação de determinados setores da monarquia. A Questão Militar envolveu conflitos sobre disciplina e autonomia política de oficiais. A Questão Religiosa evidenciou divergências entre autoridades imperiais e eclesiásticas. A abolição alterou relações com parte dos proprietários, embora suas posições diante da monarquia não fossem uniformes. Esses elementos compuseram um contexto de crescente contestação institucional.",
        "O movimento de novembro de 1889 conduziu à instalação de um governo provisório, à saída da família imperial e à reorganização política do país. A transformação da forma de governo não significou inclusão imediata das maiorias sociais. Em uma atividade, compare a proclamação republicana com a Constituição de 1891: a primeira corresponde à ruptura política; a segunda estabeleceu regras jurídicas para a nova ordem. A participação de grupos civis e militares deve ser analisada sem pressupor apoio popular generalizado. A historiografia investiga também como diferentes grupos perceberam e reagiram à mudança. O federalismo e o presidencialismo republicanos representaram alterações institucionais, mas desigualdades e estruturas de poder local permaneceram."
      ],
      "worked": [
        "O governo provisório de Deodoro da Fonseca iniciou reorganização institucional e substituição da monarquia pelo regime republicano, formalizado constitucionalmente em 1891."
      ],
      "warnings": [
        "A proclamação não deve ser interpretada como participação popular unânime ou democratização imediata."
      ],
      "check": [
        "A mudança de regime ocorreu com continuidade de importantes hierarquias sociais."
      ]
    },
    "Constituição de 1988": {
      "theory": [
        "Promulgada em 5 de outubro de 1988, a Constituição estabeleceu fundamentos democráticos, direitos individuais e sociais e mecanismos de participação e controle institucional. Resultou de processo constituinte marcado por negociações e mobilização de grupos sociais.",
        "A Assembleia Nacional Constituinte discutiu propostas de parlamentares, organizações sociais e cidadãos após o fim do regime militar. O texto constitucional estabeleceu a dignidade humana, a cidadania e o pluralismo político entre fundamentos da República. Organizou poderes e competências federativas, reconheceu direitos civis, políticos e sociais e instituiu mecanismos de controle e participação. A ampliação da proteção jurídica alcançou temas como saúde, educação, trabalho e direitos dos povos indígenas, sem eliminar automaticamente desigualdades existentes.",
        "A Constituição previu instrumentos de participação como plebiscito, referendo e iniciativa popular, além de garantias processuais. Em uma atividade, compare o reconhecimento constitucional de um direito social com sua implementação por legislação, financiamento e serviços públicos. O primeiro estabelece fundamento jurídico; a efetivação depende de instituições e políticas concretas. A criação do Sistema Único de Saúde foi desenvolvida posteriormente por legislação específica, a partir das diretrizes constitucionais. A análise deve reconhecer a Constituição como marco da redemocratização e como documento sujeito a emendas e interpretação institucional. Evite confundir a redação original de 1988 com todas as normas incorporadas posteriormente."
      ],
      "worked": [
        "O reconhecimento da saúde como direito de todos e dever do Estado fundamentou a organização constitucional do sistema público de saúde. Direitos indígenas e garantias sociais também foram incorporados."
      ],
      "warnings": [
        "Previsão constitucional não implica efetivação imediata e integral de todos os direitos."
      ],
      "check": [
        "A Constituição de 1988 é marco jurídico da reconstrução democrática brasileira."
      ]
    }
  },
  "História moderna": {
    "Expansão marítima": {
      "theory": [
        "A expansão marítima europeia dos séculos XV e XVI articulou navegação, interesses comerciais, formação de poderes imperiais, conhecimentos técnicos e relações com sociedades africanas, asiáticas e americanas.",
        "As navegações ibéricas foram favorecidas por investimentos monárquicos e mercantis, experiências náuticas acumuladas e interesses na circulação de produtos africanos e asiáticos. Portugal estabeleceu contatos e entrepostos ao longo de rotas atlânticas e do oceano Índico; a expedição de Vasco da Gama chegou à Índia em 1498. Castela apoiou viagens pelo Atlântico ocidental, iniciando novos processos de conquista e colonização. Instrumentos de navegação e conhecimentos cartográficos contribuíram para os deslocamentos, mas dependiam da experiência prática dos navegadores e de intercâmbios de saberes.",
        "O Tratado de Tordesilhas de 1494 expressou pretensões territoriais de Portugal e Castela, sem reconhecer os direitos dos povos que habitavam as regiões disputadas. A expansão estabeleceu relações comerciais, diplomáticas e coercivas com diferentes sociedades. Em uma atividade, compare a instalação de uma feitoria comercial com a conquista de um território destinado à produção colonial. A primeira busca controlar pontos de intercâmbio; a segunda pode exigir apropriação de terras e organização prolongada do trabalho. Essas estratégias coexistiram e mudaram conforme as circunstâncias. Evite explicar as navegações exclusivamente por descobertas técnicas: interesses econômicos, poder político e violência colonial também foram decisivos."
      ],
      "worked": [
        "A chegada portuguesa à Índia por via marítima em 1498 conectou novas rotas europeias a redes comerciais do Índico que já existiam havia séculos."
      ],
      "warnings": [
        "Não apresente os territórios alcançados como espaços vazios ou desconhecidos de seus habitantes."
      ],
      "check": [
        "A expansão produziu intercâmbios e também conquista, coerção e escravização."
      ]
    },
    "Iluminismo": {
      "theory": [
        "Iluminismo reúne movimentos intelectuais dos séculos XVII e XVIII que debateram razão, investigação, liberdade, autoridade e reforma das instituições. Seus autores divergiam quanto a religião, governo, economia e extensão dos direitos.",
        "Os debates iluministas circularam por livros, periódicos, correspondências, academias, salões e redes de sociabilidade. A crítica a autoridades estabelecidas relacionou-se ao desenvolvimento de métodos de investigação, à discussão da tolerância religiosa e à busca de princípios para organizar governo e economia. Locke discutiu direitos e limites do governo; Voltaire defendeu a tolerância em diferentes intervenções; Diderot e colaboradores organizaram a Enciclopédia como empreendimento de sistematização e circulação de conhecimentos. Esses autores não constituíam uma doutrina política única.",
        "O despotismo esclarecido demonstra que certas reformas administrativas e educacionais puderam ser adotadas por monarcas sem instaurar soberania popular. A crítica dos privilégios também coexistiu com restrições de participação política e posições contraditórias sobre escravidão e colonialismo. Em uma questão, compare a defesa da separação e equilíbrio entre poderes com a teoria da soberania popular: a primeira trata da organização institucional da autoridade; a segunda, de sua legitimidade. As revoluções atlânticas reelaboraram ideias iluministas em situações de conflito próprias. Evite atribuir a um único filósofo a origem de todas as instituições contemporâneas. Analise como argumentos foram apropriados, disputados e transformados por grupos sociais concretos."
      ],
      "worked": [
        "Montesquieu discutiu relações entre poderes e limites à autoridade; Rousseau analisou soberania e vontade geral. Essas propostas influenciaram debates políticos posteriores de maneiras diferentes."
      ],
      "warnings": [
        "Não apresente todos os iluministas como defensores de igualdade universal na prática."
      ],
      "check": [
        "O pensamento iluminista contribuiu para questionar fundamentos tradicionais de autoridade."
      ]
    },
    "Renascimento cultural": {
      "theory": [
        "O Renascimento reuniu movimentos intelectuais e artísticos desenvolvidos em diferentes regiões europeias entre os séculos XIV e XVI, relacionados ao humanismo, releitura de tradições clássicas, patronagem e mudanças culturais.",
        "O humanismo renascentista valorizou o estudo de textos antigos, línguas clássicas, retórica e questões relativas à experiência humana. Cidades italianas desenvolveram centros de produção artística ligados à riqueza mercantil, às cortes e às instituições religiosas. A patronagem permitia financiar obras e estudos, mas também vinculava artistas e intelectuais a interesses de seus protetores. A investigação da perspectiva geométrica, da anatomia e das proporções modificou técnicas de representação visual. Essas transformações não constituíram uma rejeição uniforme da religião cristã.",
        "Em diferentes regiões europeias, o Renascimento adquiriu características próprias, relacionadas à circulação de livros, artistas e ideias. Em uma atividade, compare uma pintura que utiliza perspectiva linear com uma obra produzida segundo outra convenção visual. A diferença indica escolhas de representação e conhecimentos técnicos, não superioridade cultural absoluta. A recuperação de textos gregos e latinos dependeu de tradições anteriores de conservação e tradução, incluindo contribuições bizantinas e islâmicas. Evite afirmar que a Idade Média desconhecia investigação intelectual ou que o Renascimento iniciou toda a ciência moderna. O movimento deve ser estudado por suas continuidades, inovações e relações com mudanças econômicas e políticas."
      ],
      "worked": [
        "A perspectiva geométrica em determinadas pinturas italianas exemplifica investigação de técnicas de representação espacial. A imprensa ampliou a circulação de textos em contextos específicos."
      ],
      "warnings": [
        "Não descreva a Idade Média como período sem produção intelectual ou artística."
      ],
      "check": [
        "O Renascimento envolveu continuidades e transformações, não ruptura absoluta com a cultura medieval."
      ]
    },
    "Reforma Protestante": {
      "theory": [
        "A Reforma Protestante reuniu movimentos de transformação religiosa no século XVI que questionaram aspectos da autoridade e das práticas da Igreja latina. Divergências teológicas, circulação de textos, apoio político e conflitos sociais influenciaram sua expansão.",
        "No início do século XVI, debates sobre salvação, autoridade e práticas eclesiásticas ganharam intensidade em diferentes territórios europeus. As críticas de Martinho Lutero à comercialização de indulgências, divulgadas em 1517, integraram uma controvérsia mais ampla sobre doutrina e autoridade religiosa. A circulação de textos impressos favoreceu a disseminação dos debates, enquanto autoridades políticas locais assumiram posições relacionadas a interesses religiosos e institucionais. As tradições luterana e reformada, associada também a João Calvino, desenvolveram concepções próprias; a Reforma inglesa seguiu uma trajetória vinculada à monarquia.",
        "Os conflitos confessionais envolveram comunidades, governantes e instituições, com consequências distintas para a vida política. A Paz de Augsburgo de 1555 estabeleceu um arranjo limitado de coexistência religiosa no Sacro Império, reconhecendo determinadas escolhas confessionais de governantes. Em uma atividade, compare uma crítica teológica à autoridade eclesiástica com uma decisão política de reorganizar instituições religiosas em um território. Embora relacionadas, as duas ações não possuem necessariamente os mesmos objetivos. A Reforma não estabeleceu liberdade religiosa universal nem criou uma única igreja protestante. A análise deve considerar diversidade doutrinária, interesses políticos e transformação das relações entre religião e sociedade."
      ],
      "worked": [
        "As proposições de Martinho Lutero em 1517 tornaram-se marco convencional; outras reformas, como as associadas a João Calvino e ao contexto inglês, seguiram trajetórias distintas."
      ],
      "warnings": [
        "Não reduza a Reforma exclusivamente à questão das indulgências nem trate todas as correntes protestantes como iguais."
      ],
      "check": [
        "A imprensa e disputas políticas contribuíram para a circulação e institucionalização de ideias reformistas."
      ]
    },
    "Contrarreforma": {
      "theory": [
        "A Reforma Católica e a chamada Contrarreforma envolveram renovação interna, reafirmação doutrinária e respostas à expansão protestante. Concílio de Trento, novas ordens e instituições disciplinares participaram do processo.",
        "A Reforma Católica incluiu iniciativas de renovação religiosa anteriores e posteriores à expansão das tradições protestantes. O Concílio de Trento, realizado em diferentes sessões entre 1545 e 1563, reafirmou posições doutrinárias e estabeleceu medidas de reforma disciplinar do clero. A formação de sacerdotes em seminários procurou modificar práticas e fortalecer a instrução religiosa. A Companhia de Jesus, reconhecida em 1540, desempenhou funções educacionais, missionárias e intelectuais em diversos territórios. Instituições de censura e investigação religiosa também foram utilizadas para controlar a circulação de ideias.",
        "As respostas católicas não se limitaram à repressão de adversários: envolveram renovação espiritual, produção artística, ensino e reorganização institucional. Em uma atividade, compare uma norma conciliar sobre formação clerical com a atuação de uma escola jesuíta em território colonial. A primeira estabelece diretrizes institucionais; a segunda mostra uma aplicação educacional condicionada pelo contexto local. A atividade missionária relacionou-se ainda a projetos imperiais e a conflitos com populações submetidas à colonização. O termo Contrarreforma destaca a reação ao protestantismo, enquanto Reforma Católica permite considerar iniciativas internas mais amplas. Nenhuma dessas expressões implica homogeneidade de todas as práticas católicas do período."
      ],
      "worked": [
        "O Concílio de Trento, reunido entre 1545 e 1563, reafirmou doutrinas e promoveu reformas eclesiásticas. A Companhia de Jesus desenvolveu atividades educacionais e missionárias."
      ],
      "warnings": [
        "Não reduza a Reforma Católica a simples reação repressiva; reformas internas também tiveram dinâmica própria."
      ],
      "check": [
        "O Concílio de Trento foi central na reorganização católica do século XVI."
      ]
    },
    "Absolutismo": {
      "theory": [
        "Absolutismo é conceito usado para analisar formas de centralização monárquica na Europa moderna, com ampliação de competências régias e administração fiscal e militar. Autoridade real coexistia com privilégios, instituições locais e limites práticos.",
        "A consolidação de monarquias europeias modernas esteve relacionada ao fortalecimento de administrações fiscais, tribunais, diplomacia e estruturas militares. A autoridade régia foi legitimada por diferentes argumentos, incluindo teorias sobre soberania e direito divino. Na França, Luís XIV tornou-se referência histórica de centralização, associada à organização da corte e ao exercício de amplas competências monárquicas. A construção do palácio de Versalhes e a vida cortesã também integraram relações de prestígio e negociação com setores da nobreza.",
        "A noção de poder absoluto não significa ausência de limites materiais, jurídicos ou sociais. Monarcas dependiam de arrecadação, agentes administrativos, crédito, cooperação de elites e instituições territoriais. Em uma atividade, compare uma ordem régia sobre tributação com a capacidade efetiva de recolher recursos em diferentes províncias. A primeira revela uma pretensão de autoridade; a segunda depende da organização administrativa e de relações políticas. A trajetória inglesa, marcada por conflitos entre Coroa e Parlamento, mostra que a centralização assumiu resultados distintos. Não confunda absolutismo com totalitarismo contemporâneo, pois os contextos institucionais e os instrumentos de controle são diferentes. O conceito deve ser utilizado para analisar relações históricas entre soberania, administração e sociedade."
      ],
      "worked": [
        "Luís XIV da França representa uma referência histórica da centralização monárquica, sustentada por redes de nobres, burocracias e recursos fiscais."
      ],
      "warnings": [
        "Não interprete absolutismo como capacidade ilimitada de governar sem negociar ou enfrentar restrições."
      ],
      "check": [
        "A construção do poder régio foi desigual e variou entre monarquias."
      ]
    },
    "Mercantilismo": {
      "theory": [
        "Mercantilismo designa retrospectivamente políticas e ideias econômicas da Europa moderna associadas à regulação comercial, proteção de atividades produtivas, arrecadação e competição entre Estados. As práticas variaram segundo contexto.",
        "O mercantilismo reúne políticas adotadas por monarquias e governos europeus em contextos de competição comercial e fiscal. A proteção de manufaturas por tarifas, o estabelecimento de monopólios, a regulamentação da navegação e a valorização da disponibilidade de metais preciosos constituíram estratégias utilizadas em diferentes combinações. Na França, iniciativas associadas a Colbert buscaram estimular atividades manufatureiras e ampliar receitas estatais. Na Inglaterra, atos de navegação procuraram favorecer determinados circuitos comerciais e marítimos. Não existiu uma política mercantilista única aplicada de maneira idêntica por todos os governos.",
        "A organização do comércio colonial favoreceu relações de exclusividade e transferência de recursos, frequentemente apoiadas em trabalho escravizado e coerção. Em uma atividade, diferencie uma tarifa sobre mercadorias importadas de um monopólio comercial concedido a uma companhia. A primeira altera condições de concorrência e arrecadação; o segundo restringe o direito de participar de determinado mercado. Ambos podem integrar políticas de fortalecimento estatal, embora tenham efeitos distintos. Uma balança comercial favorável não demonstra automaticamente bem-estar generalizado da população. A análise do mercantilismo exige considerar instituições, interesses de comerciantes, produção, tributação e relações imperiais, sem confundi-lo com toda atividade comercial da Idade Moderna."
      ],
      "worked": [
        "Monarquias podiam conceder monopólios a companhias e estabelecer restrições comerciais coloniais para direcionar recursos e fortalecer interesses imperiais."
      ],
      "warnings": [
        "Não trate mercantilismo como teoria única aplicada de modo idêntico por todos os Estados."
      ],
      "check": [
        "Metalismo e balança comercial favorável são elementos recorrentes em certas formulações mercantilistas."
      ]
    },
    "Revolução Industrial": {
      "theory": [
        "Industrialização envolve transformação de técnicas produtivas, fontes de energia, organização do trabalho, transportes e mercados. Começou de forma marcante na Grã-Bretanha e expandiu-se por trajetórias nacionais e regionais diferentes.",
        "A industrialização britânica articulou mudanças agrárias, disponibilidade de carvão, investimentos, mercados internos e externos e desenvolvimento de tecnologias de produção. A expansão da fábrica modificou a distribuição das tarefas e o controle do tempo de trabalho. A máquina a vapor ampliou possibilidades de mecanização e transporte, mas sua adoção ocorreu em ritmos distintos. Ferrovias e navegação a vapor reduziram determinados custos de circulação e conectaram centros produtores a mercados mais amplos.",
        "Na segunda metade do século XIX, aço, eletricidade, química industrial e novos sistemas de comunicação transformaram setores produtivos. Países como Alemanha e Estados Unidos seguiram trajetórias próprias, com diferentes papéis de bancos, empresas e Estados. A urbanização acelerada produziu problemas de moradia e saneamento, enquanto trabalhadores organizaram associações, sindicatos e movimentos por direitos. Em um exercício, compare a produtividade de uma oficina com a de uma fábrica mecanizada: o aumento da quantidade produzida não demonstra, por si só, melhoria das condições de trabalho ou da distribuição da renda. Investigue jornada, salários, segurança e organização coletiva. Industrialização é transformação econômica e social, não apenas substituição de ferramentas por máquinas."
      ],
      "worked": [
        "A mecanização têxtil e o uso crescente do vapor contribuíram para fábricas e urbanização; trabalhadores enfrentaram novas disciplinas laborais e desenvolveram formas de organização coletiva."
      ],
      "warnings": [
        "Não confunda industrialização com melhoria imediata e uniforme das condições de vida."
      ],
      "check": [
        "Mudanças técnicas devem ser analisadas junto a capital, trabalho, recursos e instituições."
      ]
    },
    "Independência dos EUA": {
      "theory": [
        "A independência das treze colônias britânicas resultou de disputas sobre tributação, representação, autonomia e autoridade imperial. A Declaração de 1776 expressou princípios políticos que conviveram com escravidão, exclusão indígena e restrições de cidadania.",
        "Após a Guerra dos Sete Anos, a Coroa britânica buscou ampliar arrecadação e reorganizar sua administração colonial. Medidas tributárias, como a Lei do Selo de 1765, mobilizaram oposição de setores coloniais. Assembleias, boicotes e congressos articularam reivindicações de autonomia e representação. A resistência evoluiu para ruptura política e guerra, embora parte da população permanecesse leal à Coroa ou buscasse objetivos diferentes dos dirigentes independentistas.",
        "A Declaração de Independência de 1776 formulou princípios de direitos e legitimidade do governo, enquanto a organização efetiva do novo Estado passou pela experiência dos Artigos da Confederação e pela Constituição de 1787. O federalismo distribuiu competências entre instituições nacionais e estaduais. A Declaração de Direitos, ratificada em 1791, acrescentou garantias constitucionais. Em uma questão, compare a afirmação de igualdade política com a continuidade da escravidão e das restrições à participação feminina e indígena. Essa contradição revela os limites da aplicação histórica de princípios universalistas, sem negar sua importância para reivindicações posteriores. A independência transformou relações de soberania e criou instituições republicanas, mas não representou emancipação social imediata de todas as populações do território."
      ],
      "worked": [
        "O lema de oposição à tributação sem representação sintetiza uma reivindicação colonial. A Constituição de 1787 estruturou instituições federais após a independência reconhecida em 1783."
      ],
      "warnings": [
        "Não confunda declaração de independência com reconhecimento internacional ou inclusão política universal."
      ],
      "check": [
        "A independência criou um novo Estado, mas manteve profundas contradições sociais."
      ]
    },
    "Revolução Francesa": {
      "theory": [
        "Revolução Francesa iniciou-se em 1789 em contexto de crise fiscal, disputas políticas e mobilização social. Transformou instituições do Antigo Regime e passou por experiências constitucionais, republicanas e conflitos sobre cidadania e soberania.",
        "No Antigo Regime francês, os privilégios jurídicos e fiscais das ordens coexistiam com endividamento estatal, conflitos políticos e crises de abastecimento. A convocação dos Estados Gerais em 1789 abriu uma disputa sobre representação e soberania. A formação da Assembleia Nacional transformou a discussão de reformas fiscais em questionamento da autoridade monárquica. A mobilização popular urbana e rural contribuiu para medidas de supressão de privilégios e para a elaboração de novos princípios constitucionais.",
        "A Constituição de 1791 estabeleceu uma monarquia constitucional com participação política limitada. A queda da monarquia em 1792 abriu a experiência republicana, marcada por guerra externa, conflitos internos e disputas entre grupos políticos. O período do Terror deve ser contextualizado nessas circunstâncias, sem confundir toda a revolução com uma única fase. A Declaração dos Direitos da Mulher e da Cidadã, publicada por Olympe de Gouges em 1791, expôs exclusões das formulações universalistas. Compare as declarações de direitos com as regras efetivas de participação: a igualdade enunciada não garantia inclusão imediata. O golpe de 1799 marcou nova reorganização política. A revolução produziu rupturas jurídicas duradouras, mas suas consequências sociais e políticas foram desiguais e disputadas."
      ],
      "worked": [
        "A Declaração dos Direitos do Homem e do Cidadão afirmou princípios de liberdade e igualdade jurídica, mas a extensão efetiva dos direitos permaneceu disputada, inclusive por mulheres e populações escravizadas."
      ],
      "warnings": [
        "Não reduza a revolução à tomada da Bastilha nem suponha uma trajetória política uniforme."
      ],
      "check": [
        "A revolução questionou privilégios de ordem e redefiniu relações entre Estado e cidadãos."
      ]
    },
    "Era Napoleônica": {
      "theory": [
        "Após o golpe de 1799, Napoleão Bonaparte consolidou poder no Consulado e depois no Império. Reformas administrativas e jurídicas coexistiram com centralização autoritária, guerras e expansão territorial.",
        "O Consulado surgiu após a crise do Diretório e concentrou progressivamente a autoridade em Napoleão. A administração reorganizou estruturas territoriais, financeiras e educacionais, enquanto o Código Civil consolidou regras sobre propriedade, contratos e família. A Concordata de 1801 redefiniu relações entre o Estado francês e a Igreja católica. A coroação imperial em 1804 evidenciou a combinação entre instituições reformadas e centralização pessoal do poder, com controle sobre imprensa e oposição política.",
        "As guerras napoleônicas alteraram fronteiras, sistemas políticos e relações comerciais europeias. O Bloqueio Continental buscou limitar o comércio britânico por meio de restrições em territórios europeus, mas encontrou resistências e dificuldades de fiscalização. A pressão sobre Portugal contribuiu para a transferência da corte portuguesa ao Brasil em 1807–1808. Após sucessivas derrotas, a reorganização negociada no Congresso de Viena buscou estabelecer equilíbrio entre potências. Em um exercício, compare uma disposição de igualdade civil diante da lei com as restrições políticas do Império: a transformação jurídica pode coexistir com autoritarismo. A análise deve distinguir reformas internas, projetos de expansão e reações de diferentes populações, evitando interpretar toda a Europa como receptora passiva de decisões francesas."
      ],
      "worked": [
        "O Código Civil de 1804 sistematizou normas de propriedade e relações civis, preservando certas conquistas jurídicas revolucionárias enquanto mantinha desigualdades, especialmente de gênero."
      ],
      "warnings": [
        "Napoleão não representou simplesmente continuidade integral ou rejeição completa da Revolução Francesa."
      ],
      "check": [
        "A derrota de 1815 encerrou seu retorno ao poder durante os Cem Dias."
      ]
    },
    "Independências latino-americanas": {
      "theory": [
        "Independências na América espanhola envolveram crise da monarquia ibérica, juntas locais, conflitos militares, interesses regionais e mobilização de diferentes grupos sociais. Projetos de unidade e autonomias regionais coexistiram.",
        "A invasão napoleônica da Espanha em 1808 abriu uma crise de legitimidade monárquica que repercutiu nas instituições americanas. Juntas locais e movimentos políticos apresentaram posições variadas sobre autonomia e independência. Criollos, autoridades peninsulares, grupos indígenas, populações mestiças e pessoas escravizadas participaram dos conflitos com interesses heterogêneos. As relações entre regiões dependiam de redes econômicas, estruturas administrativas e capacidades políticas específicas.",
        "No México, a mobilização iniciada em 1810 por Miguel Hidalgo precedeu a independência de 1821, alcançada em condições políticas distintas. Na América do Sul, campanhas de Bolívar e San Martín contribuíram para a ruptura em diferentes territórios; a criação e dissolução da Grã-Colômbia evidenciaram dificuldades de integração institucional. Em uma atividade, compare a independência jurídica de um território com a transformação de suas relações de propriedade, trabalho e cidadania. O fim da autoridade metropolitana não extingue necessariamente desigualdades sociais herdadas da colonização. A fragmentação política posterior relacionou-se a projetos regionais, disputas de autoridade e condições econômicas variadas. Não utilize a trajetória brasileira como padrão para toda a América Latina: a independência hispano-americana envolveu múltiplos processos e formas de construção estatal."
      ],
      "worked": [
        "A crise de 1808 abriu disputas sobre legitimidade e soberania; lideranças como Simón Bolívar e José de San Martín atuaram em processos distintos de emancipação."
      ],
      "warnings": [
        "Não suponha que todas as independências tenham resultado de uma única liderança ou ocorrido simultaneamente."
      ],
      "check": [
        "A fragmentação política posterior relacionou-se a múltiplas disputas regionais e institucionais."
      ]
    },
    "Imperialismo do século XIX": {
      "theory": [
        "Imperialismo moderno refere-se à expansão de controle político, econômico ou territorial de potências sobre outras sociedades, especialmente marcante no século XIX e início do XX. Envolveu interesses estratégicos, econômicos e discursos de legitimação racial e civilizatória.",
        "No século XIX, a expansão de potências industriais relacionou-se à busca de matérias-primas, mercados, oportunidades de investimento e posições estratégicas. A concorrência entre Estados, as tecnologias de comunicação e transporte e capacidades militares favoreceram a imposição de diferentes formas de domínio. Teorias raciais e discursos sobre civilização foram utilizados para legitimar hierarquias coloniais, mas não constituem explicações neutras das diferenças entre sociedades. Administrações coloniais frequentemente reorganizaram terras, tributação e trabalho de acordo com interesses externos.",
        "Nem toda relação imperialista resultou em anexação formal. Protetorados, concessões econômicas e imposições comerciais podiam limitar a autonomia de governos locais. As guerras do Ópio na China exemplificam pressão sobre relações comerciais e soberania; a partilha colonial africana envolveu decisões internacionais e resistências locais. Em uma questão, compare uma concessão portuária imposta a um Estado com a administração direta de um território colonial. Ambas podem integrar relações imperiais, embora possuam mecanismos institucionais diferentes. Investigue também como populações afetadas negociaram, resistiram ou reorganizaram suas instituições. O imperialismo não deve ser apresentado como consequência automática da industrialização: fatores políticos, econômicos e ideológicos combinaram-se de modo variável."
      ],
      "worked": [
        "A Conferência de Berlim de 1884–1885 estabeleceu regras entre potências europeias relacionadas à ocupação e ao comércio na África, sem participação representativa das populações africanas afetadas."
      ],
      "warnings": [
        "Não suponha ausência de resistência ou agência das sociedades submetidas."
      ],
      "check": [
        "Imperialismo e colonialismo são relacionados, mas controle informal também pode ocorrer."
      ]
    },
    "Primeira Guerra Mundial": {
      "theory": [
        "A Primeira Guerra Mundial (1914–1918) resultou de rivalidades imperiais, sistemas de alianças, militarização, nacionalismos e crises diplomáticas. O conflito mobilizou sociedades e economias em escala global e alterou fronteiras e regimes políticos.",
        "As alianças europeias anteriores a 1914 coexistiam com disputas coloniais, corrida armamentista, nacionalismos e instabilidade nos Bálcãs. As crises diplomáticas resultantes do enfraquecimento do Império Otomano e da concorrência entre potências dificultaram soluções negociadas. O atentado de Sarajevo desencadeou uma crise em um sistema internacional já tensionado. A mobilização de recursos industriais e humanos transformou o conflito em experiência de guerra de grande escala, com efeitos sobre sociedades europeias e territórios coloniais.",
        "A economia de guerra ampliou a intervenção estatal na produção, no abastecimento e no trabalho. A entrada dos Estados Unidos em 1917 e as revoluções russas do mesmo ano alteraram o contexto internacional. Os tratados de paz reorganizaram fronteiras, criaram mandatos e impuseram condições aos países derrotados; a Liga das Nações expressou uma tentativa de construir mecanismos multilaterais. Em uma questão, separe causas de longa duração, crise diplomática imediata e consequências do conflito. Uma cláusula do Tratado de Versalhes não explica a origem da guerra de 1914, mas ajuda a compreender disputas posteriores. Evite apresentar o conflito como exclusivamente europeu: impérios, colônias, circulação econômica e participação de populações de outros continentes conferiram dimensão mundial à guerra."
      ],
      "worked": [
        "O assassinato do arquiduque Francisco Ferdinando em Sarajevo funcionou como estopim de uma crise internacional, em contexto de tensões anteriores. Tratados do pós-guerra reorganizaram partes da Europa e do Oriente Médio."
      ],
      "warnings": [
        "Não confunda o estopim com a totalidade das causas estruturais."
      ],
      "check": [
        "A guerra contribuiu para o fim de impérios e para disputas políticas do período entre guerras."
      ]
    },
    "Segunda Guerra Mundial": {
      "theory": [
        "A Segunda Guerra Mundial (1939–1945, na cronologia europeia usual) envolveu expansão militarista, regimes fascistas, conflitos imperiais e fracassos da ordem internacional do entreguerras. Na Ásia, guerras relevantes já ocorriam antes de 1939. O conflito teve consequências políticas, humanitárias e econômicas globais.",
        "A crise econômica iniciada em 1929 agravou tensões sociais e políticas em diferentes países, contribuindo para condições favoráveis a projetos autoritários, sem determinar automaticamente seus resultados. O expansionismo japonês na Ásia, o fascismo italiano e o nazismo alemão desafiaram mecanismos internacionais de segurança. A política de apaziguamento adotada por potências europeias em certos momentos não impediu novas agressões. A guerra adquiriu dimensão global por envolver impérios, alianças e economias interligadas.",
        "A mobilização industrial, os deslocamentos forçados e a violência contra populações civis marcaram a experiência do conflito. O Holocausto foi um genocídio resultante de políticas antissemitas de perseguição e extermínio conduzidas pelo regime nazista e seus colaboradores; outros grupos também foram vítimas de perseguição e assassinato. O encerramento da guerra alterou o equilíbrio internacional, fortaleceu Estados Unidos e União Soviética e impulsionou debates sobre direitos humanos e responsabilização por crimes internacionais. Em uma questão, diferencie a crise do entreguerras, as políticas expansionistas e os resultados institucionais posteriores a 1945. A análise deve reconhecer responsabilidades históricas documentadas e não tratar todas as experiências de violência como equivalentes."
      ],
      "worked": [
        "A invasão alemã da Polônia em 1939 desencadeou a entrada britânica e francesa na guerra. O genocídio perpetrado pelo regime nazista e seus colaboradores evidencia a centralidade das políticas raciais de perseguição e extermínio."
      ],
      "warnings": [
        "Não explique o conflito exclusivamente pelo Tratado de Versalhes ou por uma personalidade."
      ],
      "check": [
        "A criação da ONU em 1945 relaciona-se às tentativas de reorganização da ordem internacional."
      ]
    },
    "Guerra Fria": {
      "theory": [
        "Após 1945, Estados Unidos e União Soviética emergiram como potências centrais, com projetos políticos e econômicos rivais e disputas por influência. A bipolaridade não eliminou a autonomia de outros Estados ou movimentos.",
        "A derrota das potências do Eixo modificou a distribuição do poder internacional. Estados Unidos e União Soviética possuíam recursos militares, influência diplomática e projetos políticos distintos, enquanto países europeus enfrentavam reconstrução e reorganização de suas instituições. Divergências sobre o futuro da Alemanha e da Europa oriental revelaram tensões entre antigos aliados. A formação de áreas de influência combinou acordos econômicos, relações diplomáticas, alianças e disputas internas em diferentes países. O antagonismo foi intensificado pela capacidade nuclear e pelo temor de confronto direto.",
        "O conceito de bipolaridade descreve a concentração relativa de poder em dois polos, mas não implica controle absoluto das demais sociedades. A ruptura entre China e União Soviética e as iniciativas do Movimento dos Não Alinhados exemplificam limites dessa interpretação. Em uma atividade, compare um acordo de segurança europeu com uma declaração de cooperação de países afro-asiáticos. O primeiro pode revelar a organização dos blocos; a segunda, projetos de autonomia internacional. A Guerra Fria também envolveu conflitos regionais e competições científicas, culturais e econômicas. O estudo de suas origens precisa distinguir divergências ideológicas, interesses estratégicos e decisões concretas dos governos."
      ],
      "worked": [
        "A divisão da Alemanha e as divergências sobre a reorganização europeia exemplificaram tensões entre antigos aliados. Outros países buscaram alternativas de alinhamento."
      ],
      "warnings": [
        "Não reduza todos os conflitos internacionais do período a decisões de Washington e Moscou."
      ],
      "check": [
        "A Guerra Fria combinou rivalidade ideológica, estratégica, econômica e tecnológica."
      ]
    },
    "Imprensa e circulação de ideias": {
      "theory": [
        "A expansão da impressão com tipos móveis na Europa do século XV modificou a produção e circulação de livros, sem substituir imediatamente as tradições manuscritas.",
        "A impressão europeia com tipos móveis, associada à oficina de Gutenberg no século XV, combinou técnicas de fabricação de caracteres, composição de páginas e reprodução de exemplares. Tradições de impressão já existiam anteriormente em sociedades asiáticas. Na Europa, o crescimento das oficinas relacionou-se à disponibilidade de papel, ao comércio livreiro e à demanda de leitores, instituições religiosas e universidades. A produção de múltiplos exemplares favoreceu a circulação de traduções, obras literárias, tratados científicos e debates políticos, embora os custos e o acesso à alfabetização continuassem desiguais.",
        "A expansão do impresso também criou disputas sobre autoridade, censura e controle editorial. Governos e instituições religiosas utilizaram licenças, privilégios e mecanismos de proibição de livros. Em uma atividade, compare um manuscrito produzido para uma instituição específica com um panfleto impresso destinado a circular entre leitores de diferentes cidades. A diferença de escala de reprodução pode ampliar a difusão de ideias, mas não determina a forma como serão interpretadas. A leitura em voz alta também permitia que textos alcançassem pessoas que não sabiam ler. A imprensa não explica sozinha o Renascimento ou a Reforma; sua importância resulta da interação entre tecnologia, redes comerciais, instituições e práticas de leitura."
      ],
      "worked": [
        "A reprodução de panfletos durante a Reforma ampliou a circulação de controvérsias religiosas."
      ],
      "warnings": [
        "Não atribua à imprensa a criação da escrita nem suponha alfabetização universal imediatamente após sua expansão."
      ],
      "check": [
        "Explique por que multiplicar exemplares de um texto não garante que todos tenham acesso a ele: distribuição, preço e alfabetização também interferem."
      ]
    },
    "Revolução Científica": {
      "theory": [
        "Entre os séculos XVI e XVII, mudanças na investigação da natureza envolveram observação, matematização, experimentação e debate sobre modelos explicativos.",
        "A investigação da natureza na Europa moderna passou por mudanças que incluíram novas relações entre matemática, instrumentos de observação e explicações físicas. Copérnico apresentou um modelo heliocêntrico no século XVI, enquanto Kepler formulou relações matemáticas sobre os movimentos planetários. Galileu utilizou observações telescópicas e estudos de movimento para discutir concepções estabelecidas. Newton sistematizou relações entre movimento e gravitação no final do século XVII. Esses trabalhos dependeram de conhecimentos anteriores e de redes de comunicação, financiamento e circulação de instrumentos.",
        "O desenvolvimento científico não ocorreu mediante adoção imediata de um método único. Hipóteses concorrentes foram discutidas por meio de observações, cálculos e argumentos, e instituições religiosas e políticas exerceram influências variadas. Em uma atividade, compare a descrição de uma observação astronômica com a formulação de um modelo matemático que procura explicá-la. A observação constitui evidência; o modelo organiza relações e permite formular previsões a serem examinadas. Academias e correspondências entre pesquisadores favoreceram a divulgação e crítica de resultados. O termo Revolução Científica destaca mudanças relevantes, mas não implica ausência de ciência antes desse período. Reconheça contribuições de tradições anteriores e de diferentes regiões para evitar uma narrativa de invenção isolada."
      ],
      "worked": [
        "A comparação entre modelos astronômicos exige avaliar sua capacidade de explicar observações."
      ],
      "warnings": [
        "Não confunda observação com comprovação automática de qualquer hipótese, nem atribua a um único autor toda a ciência moderna."
      ],
      "check": [
        "Qual a diferença entre dado observado e modelo explicativo? O dado registra uma observação; o modelo propõe relações capazes de explicá-la e gerar previsões."
      ]
    },
    "Formação dos Estados modernos": {
      "theory": [
        "A construção de poderes estatais modernos envolveu centralização administrativa, tributação, negociação com elites e delimitação de competências territoriais.",
        "A formação dos Estados modernos europeus ocorreu por trajetórias distintas, envolvendo mudanças nas relações entre monarquias, aristocracias, cidades e instituições religiosas. A ampliação de sistemas de arrecadação, tribunais e serviços diplomáticos favoreceu a concentração de determinadas competências. A administração de territórios dependia de agentes locais e de mecanismos de negociação, pois a autoridade central não controlava todas as práticas cotidianas. Casamentos dinásticos, guerras e acordos internacionais também influenciaram a composição territorial de diferentes monarquias.",
        "A consolidação de poderes estatais não equivale à formação imediata de uma identidade nacional homogênea. Monarquias compostas podiam reunir territórios com leis, línguas e instituições próprias. Em uma atividade, compare a criação de um sistema comum de arrecadação com a formação de um sentimento de pertencimento nacional. O primeiro corresponde à organização administrativa; o segundo envolve processos culturais e políticos mais amplos. A Paz de Vestfália de 1648 constitui marco importante nas relações europeias, mas não deve ser tratada como criação instantânea de todos os princípios atuais de soberania. O estudo dos Estados modernos exige analisar capacidade institucional, relações sociais e transformações regionais. Evite apresentar a centralização como processo inevitável e uniforme em todos os territórios."
      ],
      "worked": [
        "A formação de administrações fiscais permitia ampliar receitas, mas dependia de agentes e acordos locais."
      ],
      "warnings": [
        "Estado e nação são conceitos relacionados, mas não equivalentes; centralização também não significa poder ilimitado."
      ],
      "check": [
        "Por que uma monarquia pode centralizar tributos sem unificar todas as leis regionais? A centralização pode atingir determinadas competências enquanto outras instituições conservam autonomia."
      ]
    },
    "Comércio atlântico e colonização": {
      "theory": [
        "A expansão atlântica articulou mercados, impérios coloniais, deslocamentos forçados de pessoas e circulação desigual de produtos e recursos.",
        "A expansão de circuitos atlânticos a partir dos séculos XV e XVI integrou regiões da Europa, África e Américas por meio de comércio, migrações e formação de impérios. Açúcar, tabaco, metais preciosos e produtos manufaturados circularam por rotas variadas, organizadas por comerciantes, autoridades e companhias. O tráfico transatlântico de pessoas escravizadas constituiu uma dimensão central dessas relações, sustentando economias coloniais mediante violência e coerção. Os circuitos comerciais não correspondiam sempre a uma rota triangular fixa: mercadorias e pessoas eram transportadas segundo relações econômicas e trajetórias específicas.",
        "A colonização transformou paisagens, regimes de propriedade e relações de trabalho, produzindo concentração de recursos e desigualdades duradouras. Populações indígenas e africanas submetidas à exploração desenvolveram formas de resistência e organização comunitária. Em uma atividade, compare a função de um porto exportador de açúcar com a de uma região que fornece alimentos às áreas produtoras. Ambos integram cadeias econômicas, embora suas atividades não sejam equivalentes. A análise de registros mercantis deve reconhecer a violência ocultada por categorias contábeis que tratavam seres humanos como mercadorias. A história atlântica conecta sociedades sem pressupor igualdade de poder entre elas. Investigue fluxos comerciais, instituições coloniais e consequências sociais de forma articulada."
      ],
      "worked": [
        "A produção açucareira americana dependia de crédito, transporte, comércio e trabalho escravizado."
      ],
      "warnings": [
        "Não reduza o comércio atlântico a um circuito triangular único nem descreva o tráfico de pessoas como migração voluntária."
      ],
      "check": [
        "Por que o aumento das exportações não demonstra desenvolvimento social igualitário? A riqueza pode concentrar-se em determinados grupos e depender de relações coercivas de trabalho."
      ]
    }
  }
};
