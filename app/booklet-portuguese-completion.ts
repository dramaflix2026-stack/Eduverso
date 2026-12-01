import type { DeepChapter } from "./booklet-rich-content";

export const portugueseCompletionEditorial: Record<string, Record<string, DeepChapter>> = {
  "Gramática": {
    "Classes de palavras": {
      "theory": [
        "Classes gramaticais agrupam palavras por características morfológicas, sintáticas e semânticas. Substantivos, artigos, adjetivos, numerais, pronomes e verbos apresentam flexões em diferentes graus; advérbios, preposições, conjunções e interjeições são usualmente invariáveis.",
        "A classificação de uma palavra exige examinar sua distribuição na oração. Substantivos podem constituir núcleos de grupos nominais; artigos determinam esses núcleos; adjetivos atribuem propriedades; verbos organizam predicações. Advérbios modificam predicações, propriedades ou outras circunstâncias, enquanto preposições introduzem relações entre constituintes e conjunções articulam segmentos. A mesma forma pode mudar de classe segundo seu emprego: jantar designa uma refeição em 'O jantar terminou', mas integra uma construção verbal em 'Vamos jantar'. Interjeições realizam manifestações comunicativas como surpresa ou chamamento. Flexão e significado são pistas complementares, não critérios suficientes isoladamente. É preciso distinguir a categoria morfológica da função sintática desempenhada pelo termo."
      ],
      "worked": [
        "Em «Os dois alunos atentos chegaram cedo», os é artigo, dois numeral, alunos substantivo, atentos adjetivo, chegaram verbo e cedo advérbio.",
        "Analise 'Aquela pesquisadora apresentou três relatórios muito detalhados, mas não respondeu às perguntas'. Aquela é demonstrativo; pesquisadora, substantivo; apresentou, verbo; três, numeral; relatórios, substantivo; muito, advérbio; detalhados, adjetivo; mas, conjunção; não, advérbio; respondeu, verbo; às reúne preposição a e artigo as; perguntas é substantivo. Compare 'As pesquisadoras chegaram cedo' e 'A chegada das pesquisadoras foi cedo': chegaram é verbo, chegada é substantivo e cedo expressa tempo em ambos os contextos. Passe o primeiro grupo nominal para o singular e observe quais elementos variam. Explique por que muito permanece invariável quando intensifica detalhados. A atividade associa classificação, flexão e função, sem confundir substantivo com sujeito."
      ],
      "warnings": [
        "A classe de uma palavra depende de seu emprego; um adjetivo pode ser substantivado."
      ],
      "check": [
        "Em «O belo encanta», belo está substantivado pelo artigo."
      ]
    },
    "Sujeito e predicado": {
      "theory": [
        "Sujeito é o constituinte sobre o qual se organiza a predicação, quando presente; o predicado contém o núcleo verbal e seus complementos ou predicativos. Identifique a concordância e a estrutura da oração, não apenas a posição dos termos.",
        "A oração organiza relações entre um núcleo verbal e os constituintes que dele dependem. O sujeito geralmente controla a concordância, mesmo quando aparece depois do verbo ou representa o paciente da ação. O predicado pode ter núcleo verbal, nominal ou verbo-nominal na classificação escolar. Verbos impessoais, como haver existencial, constituem orações sem sujeito. Um grupo nominal extenso pode possuir um único núcleo, e um sujeito composto apresenta núcleos coordenados. A identificação por perguntas como quem fez a ação não resolve construções de estado, passivas ou impessoais. Verifique a concordância, a estrutura argumental e o contexto para delimitar cada constituinte."
      ],
      "worked": [
        "Em «Chegaram os convidados», o sujeito é os convidados, posposto ao verbo. Em «Houve problemas», haver com sentido de existir é impessoal.",
        "Em 'Os resultados das análises foram publicados ontem', resultados é núcleo do sujeito simples e foram publicados integra o predicado verbal em voz passiva. Em 'Os resultados estavam disponíveis', disponíveis é núcleo nominal do predicado. Compare 'Os técnicos chegaram cansados': chegaram indica ação e cansados atribui estado aos técnicos, formando predicado verbo-nominal. Em 'Havia resultados na pasta', haver existencial é impessoal; em 'Existiam resultados na pasta', resultados é sujeito posposto. Passe os sujeitos pessoais para outro número e observe a flexão. Explique por que a identificação de um agente não é suficiente para reconhecer o sujeito em todos os exemplos."
      ],
      "warnings": [
        "O primeiro termo da frase não é necessariamente o sujeito."
      ],
      "check": [
        "Em «Faltam dois livros», dois livros é o sujeito."
      ]
    },
    "Concordância verbal": {
      "theory": [
        "O verbo concorda normalmente em pessoa e número com o sujeito. Verbos impessoais, como haver no sentido de existir e fazer indicando tempo decorrido, permanecem na terceira pessoa do singular.",
        "A concordância verbal depende do núcleo do sujeito e das propriedades da construção. Um complemento plural ligado a um núcleo singular não exige verbo plural: o registro das ocorrências permanece singular. Sujeitos compostos normalmente determinam plural, especialmente quando antepostos. Em certas construções partitivas, admite-se variação conforme a gramática adotada. Haver existencial e fazer temporal permanecem no singular, inclusive em locuções pertinentes. A presença de se exige distinguir passiva sintética, com sujeito paciente, de indeterminação do sujeito. A revisão deve localizar as orações individualmente, pois uma frase composta pode exigir critérios diferentes para cada verbo."
      ],
      "worked": [
        "«Existem dúvidas» tem sujeito plural; «Há dúvidas» apresenta verbo impessoal. «Faz dois anos» mantém fazer no singular.",
        "Corrija 'A relação dos documentos foram enviada; houveram problemas e devem haver soluções'. Escreva 'A relação dos documentos foi enviada; houve problemas e deve haver soluções'. Relação controla o singular do auxiliar e do particípio; haver existencial permanece impessoal. Em 'Os documentos que a equipe enviou chegaram', enviou concorda com equipe e chegaram com documentos. Compare 'Conferem-se documentos' e 'Precisa-se de documentos': a primeira permite passiva analítica, e a segunda apresenta indeterminação. Em 'A maioria dos participantes chegou', o singular é admitido e destaca a parcela como unidade. Justifique cada ajuste pela estrutura e não apenas pela proximidade de nomes."
      ],
      "warnings": [
        "Não faça o verbo concordar automaticamente com o substantivo mais próximo."
      ],
      "check": [
        "A forma padrão é «Houve muitos atrasos»."
      ]
    },
    "Pontuação": {
      "theory": [
        "A pontuação indica organização sintática, relações discursivas e efeitos expressivos. Vírgulas isolam vocativos, apostos explicativos e certos elementos deslocados; não separam diretamente sujeito de verbo ou verbo de complemento sem motivo estrutural.",
        "A pontuação delimita unidades sintáticas e orienta a construção do sentido. A vírgula separa elementos coordenados, marca chamamentos e isola segmentos explicativos ou circunstâncias deslocadas quando pertinente. Não deve interromper isoladamente a relação entre sujeito e verbo nem entre verbo e complemento. Orações relativas restritivas integram a referência nominal; explicativas são isoladas e acrescentam informação. Ponto e vírgula pode hierarquizar enumerações complexas ou separar orações relacionadas. Dois-pontos introduzem explicações, citações e listas anunciadas. A revisão precisa considerar gênero, estrutura e alcance semântico, pois uma pausa oral não corresponde automaticamente a um sinal escrito."
      ],
      "worked": [
        "«Ana, leia o relatório» apresenta vocativo. «Ana leu o relatório» não admite vírgula entre sujeito e verbo apenas por pausa de leitura.",
        "Revise 'Equipe confiram os resultados que foram revisados. Os documentos do laboratório, estão disponíveis'. Uma versão é 'Equipe, confiram os resultados que foram revisados. Os documentos do laboratório estão disponíveis'. A primeira vírgula marca vocativo e a indevida foi retirada da segunda oração. Compare 'Os resultados, que foram revisados, estão disponíveis', que apresenta a revisão como informação adicional sobre o conjunto. Em 'A coordenadora, segundo o relatório, autorizou o uso', duas vírgulas delimitam a intercalação. Reorganize uma lista em que cada item contenha nome e cargo, usando ponto e vírgula entre os itens. Explique os efeitos sintáticos e referenciais de cada sinal."
      ],
      "warnings": [
        "Pausa na fala não é critério suficiente para inserir vírgula."
      ],
      "check": [
        "Em «João, meu irmão, chegou», as vírgulas isolam aposto explicativo."
      ]
    },
    "Crase": {
      "theory": [
        "Crase é a fusão de dois sons vocálicos idênticos; na escrita, o acento grave marca, entre outros casos, a união da preposição a com o artigo feminino a/as ou com o início de certos demonstrativos. Verifique regência e determinação do termo seguinte.",
        "O acento grave assinala a fusão da preposição a com artigo feminino definido ou determinados demonstrativos, além de aparecer em locuções convencionais. A análise começa pela regência: dirigir-se a um local exige uma relação diferente de visitar um local. Depois examine a determinação do nome; a presença de artigo indefinido, infinitivo ou pronome pessoal normalmente impede a fusão com artigo definido. Nomes geográficos apresentam usos próprios de artigo, e possessivos femininos podem admitir facultatividade em contextos específicos. O teste do masculino é auxiliar, desde que preserve a estrutura e a determinação. Não confunda crase com tonicidade gráfica."
      ],
      "worked": [
        "«Fui à escola» resulta de ir a + a escola. A substituição por masculino («fui ao colégio») ajuda a identificar a fusão.",
        "Compare 'A técnica entregou a planilha à coordenadora' e 'A técnica encontrou a coordenadora'. O primeiro a determina planilha; à introduz destinatária com preposição e artigo; na segunda, a determina objeto direto. Substitua coordenadora por coordenador e observe ao e o. Em 'Começou a conferir os dados', o infinitivo não admite artigo feminino. Em 'Referiu-se àquela planilha', há fusão com demonstrativo. Revise 'À partir de amanhã, teremos acesso as instruções': a versão é 'A partir de amanhã, teremos acesso às instruções'. Explique ainda a grafia de à noite como locução temporal convencional. Identifique separadamente preposição, artigo e fusão."
      ],
      "warnings": [
        "Não empregue acento grave antes de verbo ou de palavra que não admite artigo feminino nesse contexto."
      ],
      "check": [
        "«Refiro-me àquela decisão» apresenta fusão de a com aquela."
      ]
    },
    "Coesão e pronomes": {
      "theory": [
        "Pronomes podem retomar referentes anteriores (anáfora), antecipar elementos (catáfora) ou apontar para elementos da situação comunicativa. A escolha deve garantir identificação inequívoca e continuidade textual.",
        "Pronomes estabelecem relações referenciais entre participantes, entidades e proposições. A anáfora recupera informação anterior; a catáfora anuncia conteúdo posterior; a referência dêitica aponta para elementos da situação de comunicação. Possessivos concordam com o nome associado e podem deixar ambígua a identidade do possuidor. Relativos retomam antecedentes e exercem função dentro de orações subordinadas. Uma retomada adequada depende de compatibilidade semântica e sintática, não simplesmente do nome mais próximo. Se o leitor não consegue identificar o referente, repetir um substantivo ou reformular a oração pode ser melhor que substituir por outro pronome."
      ],
      "worked": [
        "Em «Lia encontrou Marta e lhe entregou o livro», lhe indica destinatária; em contextos mais complexos, repetir um nome pode evitar dupla interpretação.",
        "Leia 'A diretora entregou o documento à secretária. Ela o arquivou e informou que seu prazo terminava amanhã'. O retoma documento, mas ela e seu podem admitir leituras distintas conforme o contexto. Se a secretária arquivou e o prazo era da diretora, explicite essas relações: 'A secretária arquivou o documento e informou que o prazo da diretora terminava amanhã'. Em 'A decisão é esta: revisar os arquivos', esta antecipa conteúdo. Em 'Os arquivos foram revisados. Isso facilitou a consulta', isso retoma a proposição anterior. Indique a direção de cada referência e explique por que a reescrita precisa preservar fatos conhecidos, sem inventar o antecedente."
      ],
      "warnings": [
        "Evite pronomes cujo antecedente possa ser mais de um elemento sem esclarecimento."
      ],
      "check": [
        "Em «O projeto foi aprovado; ele começa amanhã», ele retoma projeto."
      ]
    },
    "Ortografia e acentuação": {
      "theory": [
        "Ortografia disciplina a grafia convencional; acentuação gráfica segue padrões de tonicidade, terminações e regras específicas. Todas as proparoxítonas recebem acento gráfico; paroxítonas e oxítonas seguem critérios próprios.",
        "A grafia resulta de convenções que nem sempre correspondem diretamente à pronúncia. Dígrafos representam uma unidade sonora em determinadas análises, e letras como x podem corresponder a diferentes sons. A acentuação exige localizar a sílaba tônica e examinar terminações, ditongos, hiatos e diferenciais. Oxítonas, paroxítonas e proparoxítonas seguem critérios próprios. A norma vigente não conserva o antigo acento de ideia e voo, mas mantém herói, pôde e pôr nos casos previstos. Dúvidas entre formas homófonas, como sessão, seção e cessão, exigem leitura contextual. A revisão precisa distinguir problema de grafia, classificação tônica e seleção lexical."
      ],
      "worked": [
        "«Lâmpada» é proparoxítona; «café» é oxítona terminada em e; «fácil» é paroxítona terminada em l.",
        "Revise 'A sessao de estudos ocorreu na seçao administrativa; o aluno não pode comparecer ontem porque estava sem saude'. Escreva 'A sessão de estudos ocorreu na seção administrativa; o aluno não pôde comparecer ontem porque estava sem saúde'. Sessão designa período de atividade; seção, setor. Pôde indica pretérito e saúde apresenta hiato com u tônico. Compare herói e heroico, observando o ditongo aberto em oxítona e a regra atual para paroxítonas. Classifique médico, papel e janela pela posição tônica e explique por que apenas o primeiro recebe acento. Verifique a grafia com base no significado e na regra específica."
      ],
      "warnings": [
        "Nem toda sílaba tônica recebe acento escrito; «casa» tem tonicidade sem acento gráfico."
      ],
      "check": [
        "«História» recebe acento segundo a regra aplicável às paroxítonas terminadas em ditongo."
      ]
    },
    "Substantivos e flexões": {
      "theory": [
        "Substantivos nomeiam seres, objetos, ações, estados e conceitos. Flexionam-se em número e apresentam gênero gramatical, que nem sempre corresponde a sexo biológico. Classificações incluem comuns, próprios, concretos e abstratos.",
        "Substantivos constituem núcleos nominais e podem exercer diversas funções sintáticas. Comuns designam integrantes de classes; próprios individualizam referentes; concretos nomeiam entidades concebidas como independentes; abstratos podem representar ações, qualidades e estados. Coletivos designam conjuntos, mesmo quando estão no singular. O gênero gramatical orienta a concordância, mas não equivale necessariamente ao sexo do referente. A formação do plural apresenta padrões regulares e particularidades lexicais, como cidadãos, pães e canções. Diminutivos e aumentativos podem expressar tamanho, afeto ou avaliação. Essas classificações são independentes e devem ser analisadas conforme o emprego da palavra."
      ],
      "worked": [
        "«Cidadão» forma o plural cidadãos; «a criança» mantém gênero gramatical feminino independentemente do sexo da pessoa referida.",
        "Em 'A equipe apresentou os relatórios ao diretor', equipe é coletivo singular e núcleo do sujeito; relatórios integra o objeto direto plural; diretor integra complemento preposicionado. Compare 'A construção demorou' e 'A construção foi demolida': construção pode designar processo ou edifício, alterando a classificação semântica. Passe 'O cidadão responsável recebeu um papel' para o plural: 'Os cidadãos responsáveis receberam uns papéis'. A palavra artista pode receber artigo masculino ou feminino sem mudar sua forma; vítima conserva gênero feminino. Explique ainda o efeito afetivo ou atenuador de 'Espere um minutinho', sem interpretar o sufixo apenas como tamanho físico. Justifique cada classificação pelo contexto."
      ],
      "warnings": [
        "Nem todo substantivo abstrato designa algo sem existência; abstração é classificação linguística."
      ],
      "check": [
        "Em «A coragem venceu o medo», coragem e medo são substantivos abstratos."
      ]
    },
    "Artigos e determinantes": {
      "theory": [
        "Artigos definidos e indefinidos delimitam substantivos e podem sinalizar identificação, novidade ou generalização. Outros determinantes, como demonstrativos e possessivos, especificam relações de referência.",
        "Artigos participam da identificação de referentes e da estrutura dos grupos nominais. O indefinido pode introduzir uma entidade ainda não identificada, enquanto o definido pode retomar um referente, indicar conhecimento compartilhado ou representar uma classe genericamente. Demonstrativos localizam referências no discurso ou na situação; possessivos estabelecem relações com pessoas do discurso; numerais quantificam ou ordenam elementos. Esses determinantes contribuem para a interpretação e geralmente concordam com o núcleo quando são variáveis. A ausência de artigo também produz leituras relevantes. Não se deve confundir o artigo o com o pronome oblíquo o, cuja função depende da relação com o verbo."
      ],
      "worked": [
        "«Um estudante entrou. O estudante apresentou o trabalho»: um introduz referente; o permite retomá-lo como identificável.",
        "Leia 'Uma pesquisadora apresentou dois projetos. A pesquisadora explicou esses projetos e os entregou à direção'. Uma introduz referente; a retoma a pesquisadora; dois quantifica projetos; esses recupera os projetos mencionados; os antes de entregou é pronome de objeto direto, não artigo. Compare 'O estudante precisa de tempo', que pode apresentar leitura genérica, com 'Um estudante procurou a coordenação', que introduz um indivíduo. Passe 'Esta minha anotação' para o plural, obtendo 'Estas minhas anotações'. Identifique o núcleo nominal e os elementos determinantes. Explique por que substituir indefinido por definido pode mudar a identificação do referente sem alterar a função sintática."
      ],
      "warnings": [
        "O artigo definido não indica necessariamente um indivíduo específico: «O tigre é um felino» pode generalizar."
      ],
      "check": [
        "Em «Estas propostas», estas determina propostas e indica referência demonstrativa."
      ]
    },
    "Pronomes pessoais": {
      "theory": [
        "Pronomes pessoais representam participantes do discurso ou referentes de terceira pessoa. Formas retas exercem frequentemente função de sujeito; formas oblíquas podem desempenhar funções complementares, conforme construção e norma empregada.",
        "Os pronomes pessoais representam pessoas do discurso e outros referentes. Formas retas aparecem tipicamente como sujeito, enquanto oblíquos átonos ou tônicos podem exercer funções complementares. Você e vocês referem-se a interlocutores, mas selecionam normalmente verbo de terceira pessoa. Me, te e nos podem representar objetos diretos ou indiretos conforme o verbo; o e a costumam retomar objetos diretos; lhe frequentemente representa destinatário. Após preposição, formas tônicas como mim e ti são usuais, mas eu pode ser sujeito de infinitivo. A escolha depende da regência, da pessoa gramatical, da referência e da convenção de registro."
      ],
      "worked": [
        "«Ela me chamou»: ela é sujeito; me funciona como objeto direto. «Entreguei-lhe o documento»: lhe indica objeto indireto.",
        "Compare 'A professora me encontrou' e 'A professora me entregou a prova'. Me é objeto direto na primeira e indireto na segunda. Substitua o objeto em 'Ela revisou os textos' por pronome: 'Ela os revisou'. Em 'Ela entregou o relatório ao técnico', uma retomada possível é 'Ela lhe entregou o relatório'. Compare 'Trouxe os livros para mim' e 'Trouxe os livros para eu estudar': na segunda, eu é sujeito do infinitivo. Em 'Vocês receberam o aviso?', receberam apresenta terceira pessoa plural, embora os interlocutores sejam destinatários da fala. Justifique cada forma considerando função e pessoa, sem tratar todos os oblíquos como equivalentes."
      ],
      "warnings": [
        "Na norma-padrão, diferencie eu sujeito de infinitivo e mim complemento: «para eu fazer», «para mim»."
      ],
      "check": [
        "Em «Nós estudamos», nós é pronome pessoal reto."
      ]
    },
    "Tempos verbais": {
      "theory": [
        "Tempos verbais situam eventos em relação a referências temporais; modos expressam, entre outras funções, afirmação, hipótese, desejo ou ordem. Aspecto distingue ações habituais, concluídas ou em desenvolvimento.",
        "O tempo verbal situa situações em relação à enunciação ou a outro ponto de referência. O presente pode expressar hábito ou futuro programado; o perfeito apresenta evento delimitado; o imperfeito permite representar cenário, hábito ou desenvolvimento no passado; o mais-que-perfeito marca anterioridade a outro momento passado. Futuros podem expressar projeção, hipótese ou cortesia. O modo indicativo, o subjuntivo e o imperativo organizam diferentes relações sintáticas e comunicativas. A forma morfológica não determina isoladamente a interpretação, pois marcadores temporais e contexto podem modificar sua leitura. Distinguir tempo, aspecto e modalidade ajuda a reconstruir a sequência de acontecimentos."
      ],
      "worked": [
        "«Eu estudava quando ele chegou»: o imperfeito indica situação em curso; o perfeito apresenta evento delimitado.",
        "Leia 'Quando a professora chegou, os alunos estavam estudando e já tinham resolvido as questões'. Chegou apresenta um evento delimitado; estavam estudando indica processo em curso; tinham resolvido marca anterioridade. Compare 'Amanhã reviso o texto' e 'Amanhã revisarei o texto': ambas podem indicar futuro, com formas diferentes. Em 'Espero que revisem', o subjuntivo integra uma construção de expectativa. Em 'Revisem o texto', a mesma forma exerce função imperativa. Reescreva uma ação habitual do passado como episódio específico usando o perfeito, preservando a diferença de interpretação. Identifique cada referência temporal e explique por que uma previsão verbal não constitui garantia factual."
      ],
      "warnings": [
        "Tempo gramatical não equivale sempre ao tempo cronológico: o presente pode narrar eventos passados."
      ],
      "check": [
        "«Se eu estudasse» emprega pretérito imperfeito do subjuntivo."
      ]
    },
    "Advérbios": {
      "theory": [
        "Advérbios modificam verbos, adjetivos, outros advérbios ou enunciados, indicando circunstâncias e avaliações. Em geral são invariáveis; locuções adverbiais exercem funções semelhantes.",
        "Advérbios modificam verbos, adjetivos, outros advérbios ou a oração, expressando valores como tempo, lugar, modo, intensidade, negação e avaliação. Sua identificação depende da relação sintática e semântica; nem toda forma em mente expressa modo. Atualmente indica tempo, provavelmente expressa possibilidade e cuidadosamente caracteriza modo. A invariabilidade distingue certos usos adverbiais de usos nominais variáveis, como muito em muito cansadas e muitas em muitas tarefas. Locuções podem desempenhar função adverbial sem constituir uma única palavra. A posição pode alterar alcance e foco, especialmente com somente e também, de modo que a revisão deve observar o termo efetivamente modificado."
      ],
      "worked": [
        "Em «Elas estavam muito cansadas», muito intensifica cansadas e permanece invariável. Em «Chegaram de manhã», de manhã é locução adverbial.",
        "Compare 'As técnicas chegaram cedo', 'As técnicas estavam muito cansadas' e 'Provavelmente, as técnicas voltarão amanhã'. Cedo e amanhã indicam tempo; muito intensifica cansadas; provavelmente expressa avaliação de possibilidade. Em 'As técnicas tinham muitas tarefas', muitas quantifica substantivo e varia no plural. Corrija 'Elas estavam meias preocupadas' para 'Elas estavam meio preocupadas'. Compare 'Só Ana revisou o texto' com 'Ana só revisou o texto': a posição de só altera o foco e pode mudar a informação sugerida. Identifique o alcance de cada advérbio e reescreva uma frase para eliminar ambiguidade, sem modificar a intenção original."
      ],
      "warnings": [
        "Não confunda muito advérbio invariável com muito pronome indefinido variável: «muitas dúvidas»."
      ],
      "check": [
        "Em «Ele respondeu rapidamente», rapidamente indica modo."
      ]
    },
    "Preposições": {
      "theory": [
        "Preposições estabelecem relações entre termos, como origem, destino, instrumento, causa, posse e complemento exigido por regência. Podem combinar-se ou contrair-se com outras palavras.",
        "Preposições são elementos invariáveis que introduzem constituintes e estabelecem relações de dependência. Podem integrar complementos selecionados por verbos e nomes ou expressar circunstâncias como origem, destino, companhia, instrumento e tempo. Uma mesma forma adquire valores distintos em combinações diferentes. De pode indicar origem em vir de casa, posse em livro de Ana ou complemento em precisar de apoio. Contrações com artigos e demonstrativos produzem formas como do, na, pelos e daquele. A preposição a participa de fusão em contextos de crase. Identifique o núcleo relacionado ao grupo preposicionado para distinguir regência de circunstância."
      ],
      "worked": [
        "«Gosto de música»: de introduz complemento exigido pelo verbo. «Saí com amigos»: com indica companhia.",
        "Compare 'A equipe precisa de recursos', 'A equipe trabalha de manhã' e 'A equipe voltou de Campinas'. O primeiro de introduz complemento exigido pelo verbo; o segundo marca tempo; o terceiro, origem. Em 'Entreguei o relatório ao técnico', ao combina a e o e introduz destinatário. Em 'Escreveu com lápis', com indica instrumento; em 'Saiu com colegas', companhia. Reescreva 'A técnica é favorável à mudança' identificando a preposição exigida pelo adjetivo e o artigo. Compare com 'A técnica analisou a mudança', sem preposição. Justifique cada relação pela estrutura e pelo significado, evitando classificar todo grupo preposicionado como objeto indireto."
      ],
      "warnings": [
        "A mesma preposição pode expressar sentidos distintos dependendo do contexto."
      ],
      "check": [
        "Em «Voltou de Recife», de indica origem."
      ]
    },
    "Conjunções": {
      "theory": [
        "Conjunções conectam orações ou termos de função equivalente. Coordenativas estabelecem relações como adição e oposição; subordinativas introduzem orações dependentes, com funções ou valores como causa, condição e concessão.",
        "Conjunções articulam palavras, grupos ou orações e podem organizar relações de coordenação ou subordinação. Coordenativas apresentam valores como adição, contraste, alternância, conclusão e explicação; subordinativas introduzem relações como causa, condição, concessão, finalidade e tempo, além de integrarem complementos oracionais. Um conectivo pode assumir diferentes valores conforme a estrutura. A diferença entre explicação e causa depende do que o segundo segmento justifica; a diferença entre adversativa e concessiva envolve também organização sintática. A presença de portanto indica conclusão discursiva, mas não prova que a inferência seja válida. Analise as orações e seu vínculo antes de classificar."
      ],
      "worked": [
        "«Estudou, mas não passou» expressa oposição; «Embora estudasse, não passou» introduz concessão subordinada.",
        "Compare 'A equipe revisou o texto e corrigiu erros' e 'A equipe revisou o texto, mas não corrigiu os erros'. E acrescenta ação; mas contraria expectativa. Em 'Embora revisasse o texto, não corrigiu os erros', embora introduz concessão subordinada. Em 'Corrigiu os erros porque recebeu orientação', porque apresenta causa; em 'Corrija os erros, porque o prazo termina hoje', justifica a ordem. Compare 'Se receber orientação, corrigirá os erros', que expressa condição. Reescreva uma frase adversativa como concessiva, ajustando pontuação e modo verbal. Identifique os núcleos e explique quais relações de sentido se mantêm e quais mudanças estruturais ocorrem."
      ],
      "warnings": [
        "Classifique pelo funcionamento no contexto, não apenas pela palavra isolada."
      ],
      "check": [
        "Em «Se chover, ficaremos em casa», se introduz condição."
      ]
    },
    "Concordância nominal": {
      "theory": [
        "Artigos, adjetivos e certos determinantes concordam em gênero e número com substantivos aos quais se relacionam. Construções com mais de um núcleo ou palavras de emprego variável exigem análise específica.",
        "A concordância nominal relaciona determinantes, adjetivos e predicativos ao substantivo ou grupo caracterizado. Adjetivos uniformes em gênero ainda podem variar em número, como feliz e felizes. Em coordenações de núcleos de gêneros diferentes, o masculino plural frequentemente abrange ambos, enquanto determinadas construções atributivas admitem concordância com o termo mais próximo. A função predicativa precisa ser distinguida de modificadores adverbiais invariáveis. Expressões como em anexo, meio e bastante exigem exame contextual. Fórmulas como é proibido podem apresentar diferença conforme a determinação do sujeito. A revisão deve preservar o alcance da caracterização, não apenas produzir flexão superficial."
      ],
      "worked": [
        "«As alunas dedicadas chegaram» apresenta concordância feminina plural. «É proibida a entrada» concorda com o sujeito determinado.",
        "Revise 'Segue anexo as planilhas; as respostas estavam bastantes claras e as técnicas meias cansadas'. Escreva 'Seguem anexas as planilhas; as respostas estavam bastante claras e as técnicas meio cansadas'. Anexas concorda com planilhas; bastante e meio intensificam adjetivos e ficam invariáveis. Compare 'Havia bastantes questões', em que bastante quantifica substantivo. Em 'O relatório e a planilha estavam completos', o predicativo abrange os dois núcleos. Em 'É necessária a autorização', o adjetivo concorda com o sujeito determinado. Reescreva 'As planilhas seguem em anexo' e explique por que a locução não varia. Justifique cada flexão pela função."
      ],
      "warnings": [
        "Advérbios como meio em «meio cansadas» não variam."
      ],
      "check": [
        "Na norma-padrão, «documentos anexos» apresenta concordância masculina plural."
      ]
    },
    "Regência verbal": {
      "theory": [
        "Regência descreve a relação entre verbo e complementos, inclusive preposições exigidas pela acepção. A mudança de sentido pode alterar a construção.",
        "A regência verbal determina a forma como um verbo seleciona seus complementos de acordo com a acepção. Gostar seleciona de; obedecer, tradicionalmente, a; analisar seleciona objeto direto. Um verbo pode apresentar construções distintas conforme o sentido, como aspirar o ar e aspirar a um cargo. Verbos pronominais podem exigir preposições diferentes de formas não pronominais, como lembrar algo e lembrar-se de algo. A preposição deve ser preservada diante de relativo quando exigida. Grupos circunstanciais não se tornam automaticamente complementos por conter preposição. A revisão formal deve respeitar a convenção normativa solicitada e distinguir usos correntes de prescrições tradicionais."
      ],
      "worked": [
        "Na norma-padrão, «Assisti ao filme» emprega assistir no sentido de ver com preposição a; «Assisti o paciente» pode significar prestar assistência.",
        "Corrija 'A aluna assistiu a aula, gostou o material e esqueceu-se a senha'. Segundo a convenção tradicional, escreva 'A aluna assistiu à aula, gostou do material e esqueceu-se da senha'. Assistir no sentido de ver seleciona a; gostar e esquecer-se selecionam de. Em 'A aula a que assistiu terminou', a preposição acompanha o relativo. Compare 'A aluna aspirava ao cargo' com 'O aparelho aspirava o ar': acepções diferentes determinam complementos diferentes. Reescreva 'Esqueceu-se da senha' como 'Esqueceu a senha', ajustando o pronome e a preposição. Explique separadamente a regência, a determinação nominal e a eventual crase."
      ],
      "warnings": [
        "Não generalize uma regência para todos os sentidos do verbo."
      ],
      "check": [
        "«Prefiro leitura a televisão» exemplifica a construção preferir X a Y."
      ]
    },
    "Voz ativa e passiva": {
      "theory": [
        "Na voz ativa, o sujeito é frequentemente agente; na passiva, o sujeito recebe a ação. A passiva analítica emprega auxiliar e particípio; a sintética pode usar se apassivador com concordância.",
        "A voz organiza o vínculo entre participantes do evento e funções sintáticas. Na ativa transitiva, o objeto direto pode corresponder ao sujeito paciente de uma passiva analítica com ser e particípio. O agente pode aparecer em grupo introduzido por por ou ser omitido. O particípio passivo geralmente concorda com o sujeito. Na passiva sintética, se apassivador permite concordância com o sujeito paciente. Essa estrutura difere do se indeterminador em construções transitivas indiretas ou intransitivas pertinentes. Nem todo verbo admite passivização natural, e a transformação deve conservar o evento e o tempo verbal, sem inventar o agente."
      ],
      "worked": [
        "«A equipe revisou os textos» torna-se «Os textos foram revisados pela equipe». «Revisaram-se os textos» exemplifica passiva sintética.",
        "Transforme 'As técnicas conferiram as amostras' em 'As amostras foram conferidas pelas técnicas'. Amostras passa de objeto direto a sujeito paciente; conferidas concorda em feminino plural. Se o agente não for pertinente, escreva 'As amostras foram conferidas'. Em 'Conferem-se amostras', a passiva sintética permite plural. Compare 'Precisa-se de amostras': precisar de seleciona complemento preposicionado e o verbo permanece singular na indeterminação. Passe 'A equipe publicará os resultados' à passiva, obtendo 'Os resultados serão publicados pela equipe'. Identifique o tempo e os participantes nas duas versões. Explique como a mudança de voz reorganiza o foco informacional."
      ],
      "warnings": [
        "Em «Precisa-se de revisores», se indetermina o sujeito e o verbo fica no singular; não é passiva sintética."
      ],
      "check": [
        "O agente da passiva pode ser omitido."
      ]
    },
    "Período simples e composto": {
      "theory": [
        "Oração organiza-se em torno de verbo ou locução verbal. Período simples contém uma oração; composto contém duas ou mais, relacionadas por coordenação ou subordinação.",
        "O período simples contém uma oração; o composto apresenta duas ou mais, articuladas por coordenação ou subordinação. A contagem depende de núcleos predicativos, não da quantidade de palavras de aparência verbal. Locuções como estava lendo constituem normalmente uma oração, enquanto disse que leu contém duas. Orações reduzidas de infinitivo, gerúndio e particípio podem integrar períodos compostos sem conectivo explícito. A pontuação auxilia na delimitação, mas não determina por si só o número de orações. É necessário examinar se formas verbais constituem uma unidade ou estabelecem predicações relacionadas, identificando dependências e sujeitos quando pertinentes."
      ],
      "worked": [
        "«Ana vai estudar» possui uma oração com locução verbal. «Ana estudou e Pedro revisou» possui duas orações coordenadas.",
        "Compare 'A pesquisadora vai apresentar o relatório', 'A pesquisadora apresentou o relatório e respondeu às perguntas' e 'A pesquisadora afirmou que apresentaria o relatório'. A primeira contém uma locução; a segunda apresenta coordenação de duas predicações; a terceira, subordinação substantiva. Em 'Ao chegar, abriu o arquivo', ao chegar constitui oração reduzida de infinitivo com valor temporal. Compare 'Estava abrindo o arquivo', uma locução progressiva. Delimite as orações e identifique os núcleos. Reescreva a oração reduzida como 'Quando chegou, abriu o arquivo'. Explique por que não se deve contar todo infinitivo automaticamente como oração independente nem classificar pela quantidade de vírgulas."
      ],
      "warnings": [
        "Não conte cada forma verbal isoladamente quando integra uma locução."
      ],
      "check": [
        "«Espero que você venha» é período composto."
      ]
    },
    "Orações coordenadas": {
      "theory": [
        "Orações coordenadas são sintaticamente independentes entre si no nível considerado, embora possam manter relações semânticas. Podem ser assindéticas ou sindéticas, com valores aditivo, adversativo, alternativo, conclusivo ou explicativo.",
        "Coordenação articula orações que não exercem função sintática uma dentro da outra no nível analisado, embora mantenham relações de sentido. Assindéticas não apresentam conjunção explícita; sindéticas apresentam conectivos classificados tradicionalmente por valores como adição, oposição, alternância, conclusão e explicação. Uma sequência sem conjunção pode sugerir causalidade ou contraste pelo contexto. Conectivos conclusivos não garantem validade lógica, e a alternância com ou não é necessariamente exclusiva. A pontuação organiza os segmentos e pode tornar determinada relação mais clara. Examine os núcleos verbais, a independência estrutural e o vínculo discursivo antes de classificar."
      ],
      "worked": [
        "«Revisei o texto, portanto entregarei a versão final»: portanto introduz conclusão. «Cheguei, sentei, comecei» apresenta coordenação assindética.",
        "Analise 'A equipe coletou os dados, revisou os registros e publicou o relatório'. As duas primeiras orações relacionam-se sem conjunção, e a última apresenta coordenação aditiva. Em 'O relatório estava completo, mas precisava de atualização', mas estabelece contraste. Em 'Ou revisamos hoje, ou adiamos a entrega', há alternativas. Em 'Os dados foram verificados; portanto, podemos prosseguir', portanto introduz conclusão. Compare 'Não prossiga, pois falta uma autorização', em que a segunda oração justifica a recomendação. Reescreva uma sequência assindética com conectivo explícito e explique se a alteração preserva ou restringe as relações inferidas no original. Justifique cada classificação."
      ],
      "warnings": [
        "Independência sintática não significa ausência de ligação de sentido."
      ],
      "check": [
        "«Queria sair, mas chovia» contém coordenada adversativa."
      ]
    },
    "Orações subordinadas": {
      "theory": [
        "Subordinadas exercem função sintática em relação a outra oração ou termo. Podem ser substantivas, adjetivas ou adverbiais, conforme a função desempenhada.",
        "Subordinadas integram estruturas nas quais uma oração exerce função relativa a outra ou a um termo. Substantivas desempenham funções compatíveis com grupos nominais, como sujeito, objeto ou complemento nominal. Adjetivas modificam antecedentes por meio de relativos e podem restringir ou acrescentar explicação. Adverbiais estabelecem circunstâncias como causa, condição, concessão e tempo. Orações reduzidas também podem assumir essas funções. A identificação depende da hierarquia sintática: um conectivo que pode introduzir complemento substantivo ou retomar antecedente como relativo. Em períodos extensos, uma subordinada pode conter outras, exigindo delimitação cuidadosa das relações."
      ],
      "worked": [
        "«Desejo que você participe»: a subordinada funciona como objeto direto. «O livro que comprei chegou»: que comprei restringe livro.",
        "Compare 'Espero que a equipe participe', 'A equipe que revisou o material participou' e 'A equipe participou quando recebeu o convite'. A primeira contém substantiva objetiva direta; a segunda, adjetiva restritiva; a terceira, adverbial temporal. Em 'É necessário que todos participem', a oração substantiva exerce função de sujeito. Em 'A proposta, que foi revisada, será apresentada', a relativa explicativa acrescenta informação sobre referente delimitado. Analise 'Espero que a equipe que revisou o material participe quando for chamada', identificando a hierarquia das três subordinadas. Explique o papel de cada que e do conectivo quando, sem atribuir a mesma função a todos."
      ],
      "warnings": [
        "Identifique a função antes de classificar apenas pela conjunção."
      ],
      "check": [
        "«Quando amanheceu, saímos» contém subordinada adverbial temporal."
      ]
    }
  },
  "Interpretação": {
    "Informação explícita": {
      "theory": [
        "Informação explícita é diretamente apresentada no texto, mesmo quando formulada com palavras diferentes das alternativas. A localização de trechos e a paráfrase fiel sustentam a resposta.",
        "A leitura de informações explícitas exige distinguir o dado efetivamente enunciado de uma conclusão construída pelo leitor. A resposta pode reproduzir a informação por paráfrase, desde que preserve seu alcance, condições, negações e referências. Em questões objetivas, alternativas incorretas frequentemente alteram quantificadores, datas ou agentes, embora utilizem palavras presentes no texto. A identificação de uma expressão isolada não garante acerto: é necessário examinar a oração completa e o contexto imediato. Quando uma informação é atribuída a uma fonte, mantenha essa atribuição na resposta. O texto pode registrar uma declaração sem confirmar independentemente sua veracidade."
      ],
      "worked": [
        "Texto: «A biblioteca abre às oito e fecha às dezoito». Pergunta: horário de fechamento. Resposta: 18h, dado diretamente enunciado.",
        "Leia o aviso fictício: 'A biblioteca receberá devoluções até sexta-feira. Os empréstimos estarão suspensos na quinta-feira devido à manutenção do sistema'. Pergunta: qual serviço estará suspenso na quinta? Resposta: os empréstimos, não todas as atividades. Até sexta-feira indica limite para devoluções, não fechamento da biblioteca. A alternativa 'A biblioteca ficará fechada na quinta' amplia indevidamente o alcance do aviso. Identifique as expressões que delimitam cada serviço e a respectiva condição temporal. Compare com uma pergunta sobre a causa da suspensão, cuja resposta explícita é a manutenção do sistema. Escreva uma paráfrase fiel que preserve as duas informações."
      ],
      "warnings": [
        "Não acrescente justificativas que o texto não fornece."
      ],
      "check": [
        "Se o texto afirma que a feira foi adiada para sexta, sexta é informação explícita."
      ]
    },
    "Inferência": {
      "theory": [
        "Inferir é construir conclusão apoiada em pistas textuais, conhecimentos pertinentes e relações lógicas, sem introduzir suposições arbitrárias. Diferencie inferência necessária, provável e não sustentada.",
        "Inferências são conclusões construídas a partir de informações expressas e conhecimentos pertinentes. Algumas decorrem necessariamente do texto; outras são plausíveis, mas admitem explicações alternativas. O leitor deve verificar a relação entre pista, conclusão e grau de certeza. Conectivos, comportamentos de personagens e descrições podem sustentar inferências sem declarar todos os elementos. Entretanto, não se deve atribuir intenções, causas ou acontecimentos específicos quando faltam indícios. Em questões de prova, uma alternativa pode parecer compatível com o mundo real e ainda assim não ser sustentada pela passagem. A justificativa deve localizar as marcas textuais relevantes e indicar os limites da interpretação."
      ],
      "worked": [
        "«Ao chegar, Luís fechou o guarda-chuva e deixou os sapatos molhados na entrada.» É plausível inferir que esteve exposto à chuva, mas não saber onde ocorreu.",
        "Leia: 'Ao abrir o caderno, Nina encontrou a página em branco. Conferiu o relógio e começou a escrever depressa'. É possível inferir que havia preocupação com o tempo, apoiada na consulta ao relógio e na pressa. Não se pode concluir que Nina estava em uma prova ou que seria punida por atraso, pois essas circunstâncias não aparecem. Compare com 'Nina tinha cinco minutos para entregar a redação', que tornaria a urgência explícita. Classifique três conclusões: a página estava em branco, Nina provavelmente tinha pressa e Nina havia esquecido a tarefa. A primeira é explícita, a segunda sustentada por pistas e a terceira não demonstrada."
      ],
      "warnings": [
        "Uma inferência não precisa estar literalmente escrita, porém exige evidência."
      ],
      "check": [
        "«A luz apagou e todos ficaram em silêncio» não prova sozinho que houve falta de energia."
      ]
    },
    "Tema e ideia central": {
      "theory": [
        "Tema é o assunto geral; ideia central expressa o que o texto afirma sobre esse assunto. Identifique recorrências, organização e posição discursiva, distinguindo detalhes exemplificadores.",
        "O tema identifica o domínio geral de que trata o texto, enquanto a ideia central expressa a informação ou perspectiva predominante sobre esse domínio. Um texto sobre alimentação pode tratar especificamente de desperdício doméstico; outro, de segurança alimentar. A identificação exige observar título, recorrências, organização de parágrafos e conclusão. Exemplos e dados podem apoiar o desenvolvimento sem constituir a ideia principal. Em textos argumentativos, a ideia central frequentemente inclui uma tese, mas textos informativos podem organizar-se em torno de uma explicação sem defender medida controversa. A síntese deve ser suficientemente específica para representar a passagem, sem extrapolar sua abrangência."
      ],
      "worked": [
        "Texto sobre bibliotecas que oferecem internet, oficinas e empréstimos: tema bibliotecas; ideia central possível: bibliotecas ampliam acesso a conhecimento por serviços diversos.",
        "Leia: 'A biblioteca passou a oferecer empréstimos digitais e oficinas de leitura. As novas atividades atendem usuários que não conseguem visitar o espaço regularmente. O projeto pretende ampliar as oportunidades de acesso aos materiais'. Tema: biblioteca e acesso à leitura. Ideia central: a ampliação de serviços busca atender públicos com dificuldade de acesso presencial. Empréstimos digitais e oficinas são exemplos concretos da estratégia. A resposta 'A internet substituiu as bibliotecas' não é sustentada. Formule um título informativo compatível com o conteúdo e uma frase que sintetize a ideia central. Explique por que mencionar apenas as oficinas seria insuficiente."
      ],
      "warnings": [
        "Não confunda uma informação secundária com a tese global."
      ],
      "check": [
        "O título pode ajudar, mas deve ser confrontado com o texto integral."
      ]
    },
    "Fato e opinião": {
      "theory": [
        "Enunciado factual apresenta afirmação verificável por evidências; opinião expressa avaliação, interpretação ou preferência. Uma afirmação factual pode ser falsa; sua verificabilidade não assegura veracidade.",
        "A distinção entre fato e opinião envolve a natureza da afirmação e os critérios de verificação. Um enunciado factual apresenta informação que pode ser investigada por registros, observações ou outras evidências, ainda que possa estar incorreto. Uma avaliação expressa julgamento, preferência ou interpretação e pode ser fundamentada em critérios e dados. Textos frequentemente combinam os dois tipos, por exemplo, ao apresentar números e avaliá-los. É importante separar a existência de uma declaração do conteúdo declarado: dizer que uma pessoa considerou uma medida excelente é verificável como relato, mas excelente continua sendo avaliação atribuída. A análise deve identificar marcas linguísticas e evidências disponíveis."
      ],
      "worked": [
        "«O evento recebeu 300 pessoas» é verificável; «foi o melhor evento do ano» expressa avaliação sem critério explicitado.",
        "Considere uma notícia fictícia: 'O centro abriu três salas de estudo em agosto. Segundo a direção, a mudança foi um grande avanço para os estudantes'. A abertura e a quantidade são afirmações factuais que podem ser verificadas. Grande avanço expressa avaliação da direção, explicitamente atribuída. A passagem não comprova aumento de notas ou de frequência. Compare 'A sala recebeu 40 visitantes ontem' com 'A sala é a mais agradável da escola': a primeira possui critério observável; a segunda depende de julgamento. Reescreva a avaliação como afirmação atribuída, sem apresentá-la como consenso. Identifique quais dados poderiam fundamentar uma avaliação mais precisa."
      ],
      "warnings": [
        "Números não garantem que uma afirmação seja verdadeira; verifique fontes e metodologia."
      ],
      "check": [
        "Adjetivos avaliativos podem sinalizar opinião."
      ]
    },
    "Intenção comunicativa": {
      "theory": [
        "A finalidade de um texto pode ser informar, persuadir, instruir, entreter, criticar ou combinar funções. Gênero, público, recursos linguísticos e contexto de circulação ajudam a identificar sua intenção.",
        "A finalidade comunicativa decorre da relação entre texto, gênero, interlocutores e contexto de circulação. Informar, orientar, persuadir, entreter e criticar podem coexistir em um mesmo documento, sendo necessário identificar a função predominante. Um anúncio pode oferecer informações corretas, mas organizá-las para promover adesão; uma notícia pode explicar acontecimentos sem solicitar ação. Verbos imperativos, escolhas avaliativas, estrutura de argumentos e formas de tratamento são pistas, não critérios absolutos. A intenção do texto não deve ser confundida com motivações psicológicas privadas do autor, que podem não estar acessíveis. A justificativa precisa apoiar-se em elementos observáveis da composição."
      ],
      "worked": [
        "Um anúncio que apresenta benefícios de um serviço e encerra com convite à compra utiliza informação a serviço de persuasão.",
        "Compare 'As inscrições começam amanhã e terminam na sexta-feira' com 'Inscreva-se amanhã e aproveite a oportunidade de participar'. A primeira passagem informa um período; a segunda utiliza a informação para incentivar ação. Em 'Confira os documentos necessários antes de se inscrever', predomina orientação. Uma postagem de divulgação científica pode informar e também incentivar interesse pela pesquisa. Identifique a finalidade predominante de cada exemplo e a marca que sustenta a classificação. Reescreva o aviso informativo como instrução, preservando as datas. Não atribua ao autor a intenção de enganar ou beneficiar-se pessoalmente sem evidência textual ou contextual."
      ],
      "warnings": [
        "Não atribua intenção psicológica não sustentada ao autor; analise marcas textuais."
      ],
      "check": [
        "Imperativos em manual frequentemente cumprem finalidade instrucional."
      ]
    },
    "Sentido no contexto": {
      "theory": [
        "Palavras polissêmicas assumem sentidos conforme relações sintáticas, gênero e situação comunicativa. Substituição contextual e observação de pistas permitem selecionar a acepção adequada.",
        "A interpretação contextual seleciona acepções de palavras polissêmicas e reconhece associações figuradas. O significado depende de elementos como o núcleo modificado, complementos, campo temático e situação comunicativa. Uma substituição por sinônimo deve preservar a relação semântica e a estrutura, e não apenas oferecer palavra de significado próximo no dicionário. Certas expressões admitem mais de uma leitura quando o contexto é insuficiente. Em questões de vocabulário, observe se a alternativa corresponde ao uso específico do trecho, sem generalizar para todos os empregos da palavra. Também é necessário distinguir sentido lexical de avaliação ou inferência produzida pela passagem."
      ],
      "worked": [
        "«A medida foi dura» pode indicar severidade; «a superfície é dura» remete a propriedade física. O adjetivo muda de sentido segundo o referente.",
        "Compare 'A raiz da árvore estava exposta', 'A raiz do problema era financeira' e 'A raiz quadrada de 25 é 5'. Raiz assume acepções relacionadas a botânica, origem de uma dificuldade e conceito matemático. Em 'A decisão foi pesada', pesada pode sugerir gravidade ou dificuldade, mas não massa física. Reescreva a frase conforme uma leitura sustentada pelo contexto, como 'A decisão foi difícil de tomar'. Em 'A decisão foi pesada' isoladamente, reconheça que outras nuances são possíveis. Localize as palavras que determinam a acepção em cada exemplo e explique por que uma definição descontextualizada pode levar à resposta errada."
      ],
      "warnings": [
        "Não escolha automaticamente a primeira definição do dicionário."
      ],
      "check": [
        "Em «O banco aprovou o crédito», banco designa instituição financeira."
      ]
    },
    "Localização de informações": {
      "theory": [
        "Leitura seletiva permite localizar dados específicos por palavras-chave, equivalências semânticas, subtítulos e organização textual. Depois, leia o contexto para verificar condições e exceções.",
        "A leitura seletiva começa pela identificação do dado solicitado: pessoa, lugar, prazo, condição, motivo ou quantidade. Palavras-chave, títulos, tabelas e termos equivalentes ajudam a encontrar o trecho pertinente, mas a leitura do entorno é indispensável. Negativas, exceções e condicionantes podem alterar completamente o significado de um dado localizado. Em documentos com várias categorias, é preciso verificar a qual grupo pertence a informação. A estratégia difere de leitura integral para compreensão global, embora ambas sejam complementares. Ao responder, preserve unidades, datas e qualificações, evitando copiar valores que pertencem a situações diferentes ou completar lacunas com conhecimento externo."
      ],
      "worked": [
        "Em regulamento que diz «Inscrições até 20 de maio, exceto renovação até 25», a data depende do tipo de inscrição perguntado.",
        "Leia o comunicado hipotético: 'A inscrição inicial termina em 15 de junho. A renovação pode ser realizada até 20 de junho. O atendimento presencial ocorre de segunda a sexta, exceto no feriado'. Se a pergunta tratar de renovação, a resposta é 20 de junho, não 15. Se perguntar sobre atendimento em feriado, a exceção precisa ser considerada. Sublinhe os termos inscrição inicial, renovação e exceto; associe cada dado à categoria correspondente. Compare com uma pergunta sobre o horário diário: o texto não informa horas de abertura. Escreva uma resposta que declare essa ausência, em vez de estimar o horário."
      ],
      "warnings": [
        "Não extraia um número ignorando sua unidade, referência ou condição."
      ],
      "check": [
        "Uma resposta localizada deve corresponder precisamente ao referente solicitado."
      ]
    },
    "Sequência de acontecimentos": {
      "theory": [
        "A ordem narrativa pode ser cronológica ou reorganizada por antecipações e retrospectivas. Marcadores temporais, tempos verbais e relações causais auxiliam a reconstrução da sequência.",
        "A ordem narrativa pode diferir da ordem cronológica dos fatos. Retrospectivas recuperam acontecimentos anteriores ao momento de referência; antecipações apresentam eventos futuros ou expectativas. Tempos verbais e marcadores como antes, depois, já e quando orientam a reconstrução. Uma ação lembrada posteriormente pode ter ocorrido primeiro. Relações causais também ajudam, mas não devem ser deduzidas apenas da posição das frases. Em narrativas com diferentes perspectivas, é importante distinguir o que aconteceu do que uma personagem recorda, imagina ou prevê. A interpretação precisa reconhecer lacunas e ordenar apenas os acontecimentos sustentados pela passagem."
      ],
      "worked": [
        "«Quando chegou ao trabalho, lembrou que esquecera as chaves ao sair»: esquecer ocorreu antes de chegar, embora seja narrado depois.",
        "Leia: 'Ao chegar à escola, Clara percebeu que havia deixado o trabalho em casa. Telefonou para a irmã, que prometeu procurá-lo. Mais tarde, recebeu uma mensagem informando que o material fora encontrado'. Ordem cronológica sustentada: Clara deixou o trabalho, chegou à escola, percebeu a ausência, telefonou e recebeu a mensagem. A promessa de procurar não comprova quem encontrou o material. O mais-que-perfeito em havia deixado indica anterioridade à chegada. Identifique a diferença entre a ordem de exposição e a dos eventos. Reescreva o trecho em sequência cronológica e preserve a distinção entre promessa, descoberta relatada e ação confirmada."
      ],
      "warnings": [
        "Ordem de apresentação não equivale necessariamente à ordem dos eventos."
      ],
      "check": [
        "Mais-que-perfeito pode marcar anterioridade em relação a outro evento passado."
      ]
    },
    "Causa e consequência": {
      "theory": [
        "Causa é o fator apresentado como motivador de um efeito; consequência é o resultado. Conectivos e relações semânticas ajudam a identificar a direção do vínculo.",
        "Uma relação causal apresenta um fator como responsável ou contribuinte para determinado efeito. Conectivos como porque, por isso e em consequência podem tornar o vínculo explícito, mas a direção precisa ser reconhecida. A sequência temporal não equivale automaticamente à causalidade, e uma explicação apresentada pelo narrador pode não estar independentemente comprovada. Em textos argumentativos, verifique se a premissa sustenta o resultado indicado. Em textos narrativos, identifique o motivo atribuído ao comportamento e diferencie intenção de consequência. A pergunta pode pedir a causa declarada no texto, mesmo quando outros fatores seriam possíveis no mundo real."
      ],
      "worked": [
        "«A pista estava molhada, por isso a corrida foi interrompida»: pista molhada é causa apresentada, interrupção é consequência.",
        "Leia 'O atendimento foi interrompido porque o sistema ficou indisponível. Por isso, os usuários foram orientados a retornar depois'. A indisponibilidade é a causa apresentada da interrupção; a interrupção motiva a orientação posterior. Compare 'O sistema foi atualizado ontem e ficou indisponível hoje': há sequência temporal, mas não necessariamente causalidade comprovada. Reescreva a primeira oração invertendo a ordem: 'O sistema ficou indisponível; por isso, o atendimento foi interrompido'. Identifique as setas de causa e efeito em cada versão. Explique por que a pergunta sobre a origem da indisponibilidade não pode ser respondida sem informação adicional."
      ],
      "warnings": [
        "Sequência temporal ou correlação não demonstra causalidade por si só."
      ],
      "check": [
        "Em «Atrasou porque perdeu o ônibus», perder o ônibus é a causa apresentada."
      ]
    },
    "Comparação textual": {
      "theory": [
        "Comparar textos exige critérios comuns: tema, tese, gênero, público, evidências e recursos expressivos. Dois textos podem tratar do mesmo assunto sob perspectivas distintas sem contradição direta.",
        "Comparar textos significa estabelecer critérios equivalentes para observar aproximações e diferenças. Tema, finalidade, tese, público, gênero, evidências, período e perspectiva são dimensões úteis. Dois textos sobre um mesmo assunto podem selecionar aspectos diferentes sem contradizer um ao outro. Uma contradição exige afirmações incompatíveis sob condições comparáveis. Em questões intertextuais, identifique o ponto comum e a diferença solicitada, evitando resumir cada texto sem estabelecer vínculo. A linguagem de um texto pode ser mais avaliativa ou mais informativa, mas a classificação deve apoiar-se na composição efetiva. Dados de períodos ou populações distintas não podem ser comparados sem ressalva."
      ],
      "worked": [
        "Uma notícia sobre reciclagem relata dados de coleta; um artigo defende políticas de reciclagem. Tema comum, finalidades e procedimentos argumentativos diferentes.",
        "Texto A fictício informa que uma escola abriu uma sala de leitura. Texto B defende que escolas devem ampliar o acesso a livros por empréstimos e horários flexíveis. Ambos tratam de acesso à leitura; A relata acontecimento específico e B sustenta proposta. Não há contradição porque B não nega a abertura mencionada. Compare os possíveis títulos, verbos e marcas de avaliação. Se A apresentasse um dado de frequência e B um dado de empréstimos, seria necessário distinguir as medidas. Formule uma resposta comparativa que mencione simultaneamente a convergência temática e a diferença de finalidade, apoiando-se em informações de ambos."
      ],
      "warnings": [
        "Não atribua a um texto a tese formulada apenas no outro."
      ],
      "check": [
        "Identifique convergências e divergências com evidências de ambos."
      ]
    },
    "Argumento e evidência": {
      "theory": [
        "Argumento é a razão apresentada para sustentar conclusão ou tese; evidência fornece base observável ou documental. Avalie pertinência, suficiência e confiabilidade dos dados.",
        "Argumentos apresentam razões para aceitar determinada conclusão, enquanto evidências oferecem sustentação observável ou documental para essas razões. A justificativa explicita como a evidência se relaciona à tese. Uma estatística sem contexto, exemplo isolado ou afirmação de autoridade não demonstra automaticamente a conclusão defendida. Avalie origem, população, período, relevância e suficiência dos dados, além de possíveis explicações alternativas. Um texto pode apresentar argumento plausível sem evidência conclusiva, e essa diferença precisa ser reconhecida. A leitura crítica não exige rejeitar toda opinião, mas distinguir o posicionamento, suas bases e o grau de sustentação efetivamente oferecido."
      ],
      "worked": [
        "Tese: ampliar horário de biblioteca. Argumento: trabalhadores precisam de acesso noturno. Evidência pertinente: pesquisa documentada sobre demanda de usuários.",
        "Leia: 'A biblioteca deveria ampliar seu horário, pois alguns estudantes trabalham durante o dia'. A tese defende ampliação; a razão aponta incompatibilidade potencial entre jornada e atendimento. Para sustentar a medida, seria pertinente investigar demanda, horário atual e recursos disponíveis. O trecho não apresenta números nem demonstra que todos os trabalhadores utilizarão o serviço. Compare com 'A medida é ótima porque é excelente', raciocínio circular que não acrescenta razão. Identifique tese, premissa e evidência necessária. Reescreva o argumento com conclusão proporcional: ampliar o horário pode favorecer determinado grupo, desde que a demanda e as condições sejam avaliadas."
      ],
      "warnings": [
        "Uma estatística sem fonte ou sem relação com a tese não constitui sustentação robusta."
      ],
      "check": [
        "Exemplos podem ilustrar um argumento, mas nem sempre demonstram generalização."
      ]
    },
    "Pressupostos": {
      "theory": [
        "Pressupostos são informações tomadas como dadas por determinadas construções linguísticas. Verbos de mudança de estado e certos advérbios podem introduzi-los; a informação permanece frequentemente sob negação.",
        "Pressupostos são conteúdos apresentados como informação de fundo por certas construções, especialmente verbos de mudança de estado, expressões iterativas e alguns determinantes. A negação da afirmação principal frequentemente preserva esse conteúdo, o que funciona como teste auxiliar. Entretanto, o contexto pode modificar a interpretação, e a distinção entre pressuposição, inferência e conteúdo explícito exige cuidado. Uma implicatura pode decorrer de expectativas comunicativas e ser cancelável, enquanto um pressuposto está mais diretamente associado à construção empregada. A leitura deve identificar a expressão desencadeadora e evitar tratar toda hipótese plausível como informação pressuposta. Pressupostos também podem revelar como um texto enquadra determinado assunto."
      ],
      "worked": [
        "«Marta voltou a estudar» pressupõe que Marta estudava antes e havia interrompido. «Marta não voltou a estudar» pode conservar esse pressuposto.",
        "Compare 'Rui deixou de trabalhar à noite' e 'Rui não deixou de trabalhar à noite'. Ambas normalmente pressupõem que Rui trabalhava à noite antes; diferem quanto à interrupção. Em 'Rui voltou a trabalhar à noite', voltou indica retomada de prática anterior. Já 'Alguns colegas chegaram cedo' pode sugerir que outros não chegaram cedo, mas a continuação 'na verdade, todos chegaram' cancela essa inferência. Identifique a palavra ou construção que sustenta cada leitura. Escreva uma pergunta que contenha pressuposto, como 'Quando você retomou os estudos?', e explique por que ela pode exigir esclarecimento caso a retomada não tenha ocorrido."
      ],
      "warnings": [
        "Distinga pressuposição linguística de inferências contextuais mais frágeis."
      ],
      "check": [
        "«Pedro parou de fumar» pressupõe que fumava antes."
      ]
    },
    "Ironia": {
      "theory": [
        "Ironia produz efeito pela tensão entre o que é dito e uma avaliação ou sentido sugerido pelo contexto. Contraste situacional, exagero e incompatibilidade com fatos narrados podem sinalizá-la.",
        "A interpretação da ironia depende da relação entre expressão literal e contexto. Uma avaliação aparentemente positiva pode transmitir crítica quando contrasta com acontecimentos descritos, expectativas ou outra voz do texto. Nem toda ironia consiste em afirmar exatamente o contrário do sentido pretendido; pode envolver distanciamento e exposição de contradições. Em narrativa, a discrepância entre o julgamento do narrador e as ações representadas pode orientar leitura irônica. A identificação não deve depender apenas de exclamações, exageros ou aspas. É necessário localizar evidências contextuais e reconhecer casos em que a leitura literal permanece possível. A resposta deve explicar o efeito produzido, além de nomear a figura."
      ],
      "worked": [
        "Ao ver uma sala totalmente desorganizada, alguém diz «Que organização exemplar!». O elogio literal contrasta com a situação e comunica crítica.",
        "Leia o diálogo fictício: 'Os materiais desapareceram, e ninguém sabia onde estavam. A coordenadora comentou: “Que organização impecável!”'. O contexto contrasta com o elogio e sustenta interpretação crítica. Se a mesma frase fosse dita após a organização eficiente dos materiais, poderia ser elogio literal. Compare 'Que ótimo!' em uma mensagem sem contexto: não há evidência suficiente para decidir. Identifique a discrepância entre situação e avaliação e reescreva a intenção sugerida em linguagem direta: a organização foi insuficiente. Explique como o recurso intensifica a crítica e por que não se deve atribuir sarcasmo a qualquer comentário positivo isolado."
      ],
      "warnings": [
        "Nem todo enunciado humorístico ou exagerado é irônico."
      ],
      "check": [
        "Identificar ironia exige considerar contexto, não apenas palavras elogiosas ou depreciativas."
      ]
    },
    "Metáforas no texto": {
      "theory": [
        "Metáfora constrói sentido por aproximação entre domínios, sem estabelecer necessariamente uma comparação explícita. Sua interpretação depende das características transferidas e do contexto.",
        "A metáfora aproxima domínios de experiência e permite representar um conceito por propriedades associadas a outro. A interpretação identifica o referente, a imagem mobilizada e o traço relevante para o contexto. Não se transfere automaticamente toda característica do domínio de origem. Em um texto argumentativo, a metáfora pode orientar avaliações e enquadrar um problema; em uma narrativa, pode construir atmosfera ou expressar perspectiva. Metáforas convencionais podem passar despercebidas, enquanto imagens inovadoras exigem análise mais cuidadosa. A compreensão deve apoiar-se nas relações estabelecidas pela passagem e evitar explicações simbólicas arbitrárias que não encontram apoio textual."
      ],
      "worked": [
        "«A esperança é uma ponte» aproxima esperança e ponte para sugerir conexão ou possibilidade de atravessar dificuldades, conforme o texto.",
        "Leia 'O diálogo abriu uma porta para a solução do conflito'. Porta representa figuradamente possibilidade de acesso ou mudança, e não objeto físico. Uma paráfrase possível é 'O diálogo criou uma oportunidade de resolver o conflito', sem afirmar que a solução já ocorreu. Compare 'O diálogo resolveu o conflito': a segunda versão afirma resultado mais forte do que a metáfora necessariamente indica. Em 'A escola é uma ponte entre diferentes experiências', investigue a ideia de conexão. Identifique os dois domínios e a propriedade transferida. Explique como a metáfora torna a ideia mais expressiva e quais conclusões não são autorizadas pelo contexto."
      ],
      "warnings": [
        "Não interprete literalmente toda imagem metafórica nem escolha associação sem evidência contextual."
      ],
      "check": [
        "Em «Mar de dúvidas», mar sugere grande quantidade ou extensão."
      ]
    },
    "Coesão referencial": {
      "theory": [
        "Coesão referencial liga expressões que remetem a entidades ou informações do texto, por pronomes, sinônimos, descrições, elipses e outros recursos. Identificar cadeias referenciais favorece compreensão.",
        "Cadeias referenciais ligam diferentes expressões ao mesmo referente ou a informações relacionadas. Podem envolver pronomes, nomes repetidos, descrições, hiperônimos, demonstrativos e elipses. A retomada pode recuperar uma proposição inteira, não apenas uma palavra anterior. Para identificá-la, examine concordância, compatibilidade semântica, continuidade temática e posição dos constituintes. A expressão mais próxima nem sempre é o antecedente. Uma substituição lexical pode acrescentar caracterização que precisa ser sustentada pelo contexto. Em casos de ambiguidade, a interpretação deve apresentar leituras possíveis em vez de escolher arbitrariamente. A revisão pode explicitar nomes para tornar o texto mais legível."
      ],
      "worked": [
        "«A pesquisadora apresentou o estudo. A especialista explicou os resultados»: a especialista pode retomar a pesquisadora, se o contexto confirmar identidade.",
        "Leia 'Uma técnica apresentou a planilha à supervisora. Ela explicou os números e a arquivou'. A retoma planilha, mas ela pode designar técnica ou supervisora, dependendo do contexto. Se a técnica realizou as duas ações, escreva 'A técnica explicou os números e arquivou a planilha'. Em 'O relatório revelou uma falha. Isso motivou nova análise', isso recupera o conteúdo da primeira oração. Compare 'O relatório revelou uma falha. O documento foi revisado', em que documento retoma relatório. Mapeie as cadeias referenciais e diferencie referência a entidade de referência a proposição. Explique quando repetir um termo favorece precisão."
      ],
      "warnings": [
        "Palavras próximas não são necessariamente correferentes."
      ],
      "check": [
        "Em «O relatório chegou; o documento será analisado», documento retoma relatório."
      ]
    },
    "Conectivos argumentativos": {
      "theory": [
        "Conectivos orientam relações de adição, contraste, concessão, causa, conclusão e exemplificação. Sua substituição pode preservar ou modificar a direção argumentativa.",
        "Conectivos sinalizam relações entre proposições e contribuem para orientar a leitura de um argumento. Adição acrescenta razões; contraste contrapõe informações; concessão reconhece circunstância contrária sem impedir a conclusão; causa apresenta motivo; conclusão introduz inferência; exemplificação concretiza uma ideia. A substituição de um conectivo pode exigir mudança de estrutura ou modificar o sentido. Uma conclusão marcada por portanto não é necessariamente válida, pois depende da sustentação das premissas. Em questões interpretativas, identifique os segmentos ligados e explique a relação, sem confiar apenas em listas decoradas. A mesma forma pode apresentar valores diferentes conforme o contexto."
      ],
      "worked": [
        "«O custo aumentou, contudo a qualidade melhorou»: contudo contrapõe fatos. «O custo aumentou, portanto devemos revisar o orçamento»: portanto marca conclusão.",
        "Compare 'O sistema foi atualizado, mas ainda apresenta falhas' e 'Embora o sistema tenha sido atualizado, ainda apresenta falhas'. Ambas contrapõem expectativa de melhora e falhas persistentes, porém organizam coordenação e subordinação. Em 'O sistema apresenta falhas; portanto, será necessário investigá-las', o conectivo introduz encaminhamento inferido. Trocar portanto por porque alteraria a direção do vínculo e exigiria reorganização. Acrescente um exemplo com por exemplo para esclarecer uma dificuldade específica, sem apresentá-la como causa universal. Identifique premissas, conclusão e relação semântica de cada construção. Explique por que conectivos não compensam informações incompatíveis ou raciocínio insuficiente."
      ],
      "warnings": [
        "Não trate conectivos como enfeites intercambiáveis."
      ],
      "check": [
        "Embora introduz frequentemente concessão."
      ]
    },
    "Tese do autor": {
      "theory": [
        "Tese é a proposição central defendida em um texto argumentativo. Pode aparecer explicitamente ou ser reconstruída pela articulação de argumentos e conclusão; nem todo gênero apresenta tese defendida.",
        "A tese corresponde à posição central sustentada pelo texto argumentativo. Pode ser formulada explicitamente na introdução ou conclusão, ou reconstruída pela convergência de argumentos. O tema informa sobre o que se discute; a tese indica o que se defende. Argumentos locais, exemplos e dados não devem ser confundidos com a proposição abrangente. Em textos que apresentam posições alheias, diferencie a voz do autor das ideias citadas ou refutadas. Nem todo texto possui tese argumentativa, especialmente quando predomina relato ou instrução. A identificação deve considerar a estrutura global e as marcas avaliativas, evitando atribuir uma posição mais extrema que a efetivamente sustentada."
      ],
      "worked": [
        "Em artigo que sustenta ampliação de bibliotecas públicas com argumentos de acesso e inclusão, a tese é a necessidade dessa ampliação, não cada benefício isolado.",
        "Leia 'Materiais digitais oferecem possibilidades de estudo, mas nem todos os alunos possuem conexão adequada. Por isso, a escola deve combinar recursos digitais com alternativas acessíveis sem internet'. Tema: acesso a materiais de estudo. Tese: combinar estratégias para atender condições distintas. A falta de conexão constitui razão, e não tese isolada. A passagem não defende abandono da tecnologia. Compare uma alternativa que afirma 'A escola deve substituir livros por aplicativos', incompatível com a conclusão apresentada. Reescreva a tese em uma frase equivalente, preservando a combinação de recursos. Identifique as informações que a sustentam e explique por que resumir apenas a crítica à conectividade seria insuficiente."
      ],
      "warnings": [
        "Não confunda tema, tese e evidência; nem atribua ao autor fala de personagem ou posição citada como contraponto."
      ],
      "check": [
        "Uma tese pode ser identificada perguntando qual posição os argumentos sustentam."
      ]
    },
    "Público-alvo": {
      "theory": [
        "Público-alvo é o grupo de destinatários presumidos pelo texto. Vocabulário, explicações, exemplos, suporte e grau de formalidade fornecem pistas sobre conhecimento e interesses esperados.",
        "O público-alvo corresponde aos destinatários presumidos de uma comunicação. Vocabulário, grau de explicitação, formato, canal, exemplos e formas de tratamento oferecem pistas sobre conhecimentos e necessidades considerados na composição. Um texto especializado pode pressupor familiaridade com conceitos, enquanto uma cartilha introdutória tende a explicar termos e procedimentos. A análise não permite deduzir características individuais de todos os leitores reais, pois um texto pode alcançar públicos não previstos. Também não se deve inferir idade ou escolaridade exclusivamente de uma palavra. O foco é identificar a estratégia comunicativa e justificar como os recursos escolhidos se relacionam com o destinatário presumido."
      ],
      "worked": [
        "Uma cartilha que explica termos técnicos com desenhos e instruções simples pode visar leitores não especializados; um artigo acadêmico pressupõe repertório disciplinar maior.",
        "Compare 'O sistema realiza autenticação multifatorial' com 'Para proteger sua conta, confirme sua identidade de duas maneiras, por exemplo, com senha e código'. A primeira versão utiliza terminologia especializada; a segunda explica o conceito e pode atender leitores iniciantes. O assunto permanece semelhante, mas a abordagem difere. Em um comunicado dirigido a estudantes, exemplos ligados a tarefas escolares podem facilitar a identificação do público. Reescreva uma orientação técnica para alguém que não conhece o termo central, sem retirar condições importantes. Indique quais escolhas permitem inferir o destinatário presumido e quais informações sobre leitores não podem ser determinadas apenas pelo trecho."
      ],
      "warnings": [
        "Não determine público apenas pela idade presumida ou pela plataforma de publicação."
      ],
      "check": [
        "Escolhas de linguagem podem revelar adaptação ao destinatário."
      ]
    },
    "Gêneros textuais": {
      "theory": [
        "Gêneros são formas de comunicação socialmente reconhecidas, organizadas segundo finalidade, contexto, composição e estilo. Uma mesma tipologia pode ocorrer em gêneros diferentes.",
        "Gêneros textuais correspondem a formas recorrentes de interação social, associadas a propósitos, composição, suporte e expectativas de interlocução. Notícia, editorial, entrevista, receita e crônica podem mobilizar sequências narrativas, expositivas, argumentativas ou injuntivas. O gênero não se identifica exclusivamente pelo tema ou pelo tipo predominante. Um texto sobre saúde pode informar acontecimento, orientar procedimento ou defender uma política. As convenções são relativamente estáveis, mas admitem variações conforme veículo e situação. Para interpretar, examine quem comunica, a quem, com qual finalidade e por quais recursos. A resposta deve apoiar-se em marcas concretas, evitando classificações baseadas apenas na aparência gráfica."
      ],
      "worked": [
        "Notícia relata acontecimentos de interesse público; editorial defende posição institucional; receita instrui um procedimento. Cada gênero pode combinar diferentes sequências textuais.",
        "Compare três textos fictícios sobre uma biblioteca: uma notícia informa sua inauguração; um editorial defende ampliação do horário; um tutorial explica como solicitar empréstimo. O tema é comum, mas as finalidades e organizações são distintas. A notícia tende a apresentar informações situadas; o editorial organiza tese e razões; o tutorial orienta ações em sequência. Em uma entrevista sobre o mesmo espaço, perguntas e respostas podem articular informações e opiniões atribuídas. Identifique gênero e tipo predominante de cada trecho. Explique por que uma postagem digital pode pertencer a qualquer desses gêneros, dependendo do modo como funciona e circula."
      ],
      "warnings": [
        "Gênero textual não equivale a tipo textual: artigo pode combinar exposição e argumentação."
      ],
      "check": [
        "A identificação considera função social e condições de circulação."
      ]
    },
    "Síntese e resumo": {
      "theory": [
        "Resumir consiste em selecionar informações essenciais e rearticulá-las com fidelidade e concisão. Síntese pode integrar pontos de uma ou mais fontes, preservando relações relevantes e distinguindo posições.",
        "O resumo seleciona informações essenciais de uma fonte e as reorganiza de forma concisa, preservando significado, relações e grau de certeza. A síntese pode integrar conteúdos de diferentes fontes, identificando aproximações, diferenças e autoria quando pertinente. Não se deve introduzir opiniões próprias como se pertencessem ao original, nem eliminar condições que alteram o sentido. Exemplos e detalhes podem ser omitidos quando não são centrais, mas dados decisivos precisam permanecer. Antes de escrever, identifique tema, ideia principal e encadeamento lógico. Depois compare a versão reduzida com o texto original para verificar fidelidade e evitar generalizações indevidas."
      ],
      "worked": [
        "Se um texto afirma que uma biblioteca ampliou horários para atender trabalhadores e estudantes, um resumo preserva medida e finalidade, omitindo detalhes acessórios.",
        "Texto hipotético: 'A biblioteca estendeu o atendimento em dois dias da semana para alcançar usuários que trabalham durante o dia. A medida será avaliada após três meses, e a direção ainda não informou se será permanente'. Resumo: 'A biblioteca ampliou parcialmente o horário para atender trabalhadores e avaliará a medida após três meses'. A versão 'A biblioteca adotou definitivamente horário ampliado' altera a informação, pois a permanência não foi estabelecida. Identifique medida, finalidade e condição futura. Se outra fonte apresentar opinião contrária, uma síntese deverá distinguir relato factual e posicionamento. Explique o que pode ser omitido e o que precisa ser mantido."
      ],
      "warnings": [
        "Não insira opinião própria ou conclusões ausentes quando o objetivo é resumo fiel."
      ],
      "check": [
        "Parafrasear não consiste apenas em trocar palavras por sinônimos."
      ]
    }
  },
  "Redação": {
    "Tema e recorte": {
      "theory": [
        "O tema estabelece o assunto solicitado e o recorte delimita a questão específica a desenvolver. A leitura cuidadosa do comando identifica limites, gênero e abordagem esperada.",
        "A leitura do comando precede qualquer planejamento. Identifique o assunto, o problema delimitado, a população ou contexto mencionado, o gênero solicitado e as restrições de extensão. Textos motivadores podem fornecer perspectivas e informações, mas não substituem a formulação própria da argumentação. Um recorte produtivo seleciona aspectos que podem ser aprofundados sem abandonar elementos essenciais do tema. Tangenciar significa desenvolver questão relacionada, porém sem enfrentar adequadamente o problema solicitado. A tese deve manter relação com o recorte durante todo o texto. Antes de começar, formule uma pergunta que sintetize o desafio e verifique se cada argumento responde a essa pergunta."
      ],
      "worked": [
        "Tema amplo: mobilidade urbana. Recorte: dificuldades de acesso ao transporte público em periferias. A redação deve discutir esse problema, evitando desviar para trânsito em geral.",
        "Considere a proposta fictícia 'Desafios para ampliar o acesso de estudantes a espaços públicos de leitura'. O assunto geral é leitura; o problema delimitado é acesso estudantil a espaços públicos. Um texto dedicado exclusivamente à interpretação de romances não enfrenta o acesso. Uma tese possível é 'Horários incompatíveis e distância dos equipamentos podem limitar o acesso, exigindo planejamento adequado dos serviços'. Desenvolva um argumento sobre cada barreira, sem afirmar sua frequência nacional sem evidência. Compare com a tese genérica 'A educação é fundamental', que não delimita o problema. Destaque os termos obrigatórios da proposta e explique como cada parágrafo contribuirá para abordá-los."
      ],
      "warnings": [
        "Tangenciar o recorte pode comprometer a pertinência mesmo com texto bem escrito."
      ],
      "check": [
        "Antes de escrever, reformule o problema em uma pergunta específica."
      ]
    },
    "Tese e posicionamento": {
      "theory": [
        "Tese é uma afirmação discutível que organiza o posicionamento do texto argumentativo. Deve responder ao recorte e permitir desenvolvimento por razões pertinentes.",
        "A tese orienta a seleção e a organização dos argumentos. Em um texto dissertativo-argumentativo, deve apresentar uma posição discutível e delimitada, não apenas repetir o tema nem anunciar que o assunto será discutido. Pode explicar fatores de um problema, defender uma medida ou estabelecer uma avaliação fundamentada. Uma tese excessivamente absoluta exige evidências que talvez não estejam disponíveis; uma formulação proporcional permite reconhecer condições e limites. O desenvolvimento precisa demonstrar as razões da posição, e a conclusão deve manter coerência com ela. A clareza da tese não exige utilizar uma fórmula fixa, mas o leitor precisa reconhecer o posicionamento central."
      ],
      "worked": [
        "Para o recorte acesso à leitura, uma tese possível é «A desigualdade de acesso a livros exige políticas de distribuição e fortalecimento de bibliotecas públicas».",
        "Tema hipotético: dificuldades de acesso a materiais digitais. Compare 'A internet é importante' com 'A ampliação do acesso a materiais digitais exige conectividade e alternativas para estudantes sem acesso regular'. A primeira frase é ampla; a segunda define uma posição e orienta dois eixos. Planeje um parágrafo sobre infraestrutura e outro sobre alternativas de consulta. Evite afirmar que a distribuição de dispositivos resolverá todos os problemas, pois a tese reconhece condições distintas. Formule uma conclusão que sintetize a necessidade de combinar medidas. Identifique o que seria evidência pertinente para cada eixo e explique como a tese controla a seleção dos argumentos."
      ],
      "warnings": [
        "Evite tese vaga, circular ou que apenas repete o tema sem posicionamento."
      ],
      "check": [
        "Cada argumento deve contribuir para sustentar a tese."
      ]
    },
    "Introdução": {
      "theory": [
        "Introdução apresenta a questão e orienta a leitura para o posicionamento e o desenvolvimento. Contextualização é útil quando conduz ao tema, não quando funciona como ornamento desconectado.",
        "A introdução apresenta ao leitor o problema e estabelece a direção do texto. Pode iniciar com contextualização histórica, definição, contraste, exemplo ou apresentação direta da questão, desde que a estratégia conduza à tese. Uma referência cultural isolada não melhora a introdução se não houver relação argumentativa. Também é importante evitar afirmações universais sem sustentação e explicações longas que consumam o espaço destinado ao desenvolvimento. A passagem da contextualização para a tese deve ser explícita, permitindo reconhecer o recorte e o posicionamento. Em propostas com extensão limitada, a concisão favorece o equilíbrio entre introdução, desenvolvimento e conclusão."
      ],
      "worked": [
        "«Embora recursos digitais ampliem a circulação de textos, o acesso desigual à internet limita seus benefícios. Por isso, inclusão digital e bibliotecas públicas devem integrar políticas de leitura.» A passagem contextualiza e apresenta tese.",
        "Para o tema fictício de acesso à leitura, escreva: 'O empréstimo de livros permite consultar obras sem compra individual. Entretanto, a existência de acervos não garante acesso quando os horários e a localização dificultam sua utilização. Ampliar oportunidades de leitura exige considerar essas barreiras na organização dos serviços'. A primeira frase contextualiza; a segunda delimita o problema; a terceira apresenta a direção argumentativa. Compare com 'Desde os primórdios da humanidade, a leitura sempre foi importante', abertura genérica que não introduz o recorte com precisão. Revise a introdução, verificando se cada frase prepara o argumento seguinte e se a tese pode ser desenvolvida nos parágrafos disponíveis."
      ],
      "warnings": [
        "Não anuncie argumentos que não serão desenvolvidos posteriormente."
      ],
      "check": [
        "Uma introdução eficaz permite ao leitor identificar assunto e direção argumentativa."
      ]
    },
    "Argumentos e evidências": {
      "theory": [
        "Argumentos articulam razões para sustentar tese; evidências, exemplos e referências qualificadas ajudam a justificar as razões. Avalie fontes e explique como os dados se relacionam à proposição.",
        "A qualidade argumentativa depende da ligação entre razão, evidência e conclusão. Um argumento pode indicar mecanismo, consequência, comparação ou princípio pertinente. Dados devem ser identificáveis, contextualizados e interpretados dentro de seus limites. Exemplos hipotéticos podem esclarecer o mecanismo, desde que não sejam apresentados como fatos reais. Uma referência não substitui a explicação de como contribui para a tese. Quando não houver estatística verificada, é preferível desenvolver uma justificativa conceitual consistente a inventar números. A revisão deve reconhecer se os argumentos são complementares ou apenas repetem o mesmo conteúdo. Uma conclusão proporcional evita transformar possibilidade em certeza."
      ],
      "worked": [
        "Para defender acesso a bibliotecas, utilize levantamento verificável sobre distância e horários, explicando como essas barreiras restringem oportunidades de leitura.",
        "Tese fictícia: horários flexíveis podem ampliar oportunidades de leitura. Razão: estudantes que trabalham durante o dia podem não conseguir utilizar serviços que funcionam apenas no mesmo período. A evidência adequada seria informação verificável sobre horários e demanda desse público; a explicação liga incompatibilidade temporal à dificuldade de acesso. Não invente um percentual de trabalhadores beneficiados. Para um segundo argumento, examine distância ou disponibilidade de transporte, distinguindo-o da questão do horário. Escreva um parágrafo que apresente uma razão, explique seu mecanismo e delimite sua conclusão. Depois indique que evidência adicional fortaleceria a análise e verifique se ela está realmente disponível."
      ],
      "warnings": [
        "Não invente pesquisas, percentuais ou citações para aparentar autoridade."
      ],
      "check": [
        "Uma evidência pertinente precisa ser interpretada em relação à tese."
      ]
    },
    "Desenvolvimento e coesão": {
      "theory": [
        "O desenvolvimento articula argumentos em sequência inteligível, com unidades temáticas e relações explícitas. Coesão utiliza referências, conectivos e retomadas; coerência exige compatibilidade lógica entre ideias.",
        "O desenvolvimento transforma a tese em uma linha argumentativa sustentada por parágrafos com funções reconhecíveis. Cada unidade pode apresentar ideia central, explicação, evidência e vínculo com a tese, sem exigir ordem rígida. Conectivos explicitam relações de adição, contraste, causa ou conclusão; retomadas nominais e pronominais preservam referências. Coerência exige que as informações sejam compatíveis e que as inferências decorram das premissas. A transição deve mostrar como um parágrafo amplia ou complementa o anterior. Evite repetir a tese com sinônimos em todos os períodos. A revisão pode mapear a contribuição de cada frase antes de ajustar a linguagem."
      ],
      "worked": [
        "Um parágrafo explica barreiras econômicas; outro aborda obstáculos territoriais. A transição «Além do custo, a localização dos serviços restringe o acesso» conecta e diferencia os argumentos.",
        "Planeje dois parágrafos sobre acesso à leitura. No primeiro, explique como horários coincidentes com jornadas de trabalho restringem oportunidades de consulta. No segundo, desenvolva a dificuldade de deslocamento quando o serviço está distante. Uma transição é 'Além da incompatibilidade de horários, a localização dos equipamentos pode limitar o acesso'. O segundo argumento acrescenta uma dimensão espacial, em vez de repetir a temporal. Compare com 'Além disso, os horários são um problema', que apenas reitera o eixo anterior. Identifique a ideia central de cada parágrafo e acrescente uma justificativa distinta. Verifique se as retomadas são inequívocas e se a conclusão responde aos fatores efetivamente discutidos."
      ],
      "warnings": [
        "Não substitua raciocínio por repetição mecânica de conectivos."
      ],
      "check": [
        "Cada parágrafo deve apresentar contribuição distinta e relacionada à tese."
      ]
    },
    "Conclusão e revisão": {
      "theory": [
        "Conclusão retoma a direção argumentativa e apresenta fechamento coerente com o desenvolvimento. Conforme o gênero e a proposta, pode sintetizar resultados, discutir implicações ou formular encaminhamentos.",
        "A conclusão encerra a direção argumentativa e pode sintetizar resultados, apresentar implicações ou propor encaminhamentos conforme o gênero solicitado. Em uma redação com proposta de intervenção, a medida deve enfrentar o diagnóstico desenvolvido e respeitar direitos humanos. Não introduza na última frase uma causa central que não tenha sido examinada, nem apresente promessa de efeito garantido sem sustentação. Retomar a tese significa recuperar seu sentido de maneira integrada, não copiá-la mecanicamente. A revisão final verifica cumprimento do comando, coerência entre argumentos e fechamento, clareza das referências e correção linguística. A conclusão deve ser compatível com o grau de certeza das premissas."
      ],
      "worked": [
        "Após discutir exclusão digital e distância de bibliotecas, conclua pela integração de infraestrutura e serviços de acesso; não introduza causa inteiramente nova sem desenvolvimento.",
        "Suponha que o desenvolvimento tenha discutido horários restritos e distância de bibliotecas. Uma conclusão possível é 'Portanto, ampliar oportunidades de leitura requer avaliar a distribuição dos serviços e os horários de atendimento. A gestão responsável pode estudar a demanda e testar alternativas acessíveis, com acompanhamento da utilização'. Essa versão retoma os dois fatores e propõe avaliação, sem garantir aumento de desempenho. Compare 'Assim, todos os problemas educacionais serão resolvidos com a compra de computadores', que introduz medida desconectada e conclusão exagerada. Identifique a relação de cada frase conclusiva com o desenvolvimento. Revise a pontuação, os referentes e os verbos para preservar a clareza do fechamento."
      ],
      "warnings": [
        "Nem todo gênero exige proposta de intervenção; siga o comando específico."
      ],
      "check": [
        "Revise se a conclusão decorre dos argumentos apresentados."
      ]
    },
    "Planejamento do texto": {
      "theory": [
        "Planejamento organiza tema, tese, argumentos, evidências, sequência e fechamento antes da escrita. Um esquema breve reduz repetição e ajuda a respeitar limites de extensão.",
        "O planejamento permite distribuir o espaço e ordenar as ideias antes da redação. Comece pela leitura do comando e pela formulação de tese delimitada. Selecione argumentos complementares e identifique quais evidências ou explicações podem sustentá-los. Em seguida, estabeleça a função dos parágrafos e uma conclusão compatível com o gênero. Um esquema curto pode registrar palavras-chave, relações causais e exemplos, sem escrever antecipadamente todas as frases. Planejar não significa impedir ajustes durante a escrita: uma razão insuficiente pode exigir reformulação da tese. Reserve tempo para revisar conteúdo, estrutura e convenções formais, evitando concentrar toda a atenção apenas na introdução."
      ],
      "worked": [
        "Roteiro: tese sobre evasão escolar; argumento 1, obstáculos econômicos; argumento 2, necessidade de apoio pedagógico; conclusão, articulação de medidas correspondentes.",
        "Exemplo de roteiro para a proposta fictícia 'Barreiras ao acesso de estudantes a bibliotecas': introdução com recorte e tese sobre condições de acesso; desenvolvimento 1 sobre disponibilidade temporal; desenvolvimento 2 sobre distância e deslocamento; conclusão com encaminhamentos associados aos fatores. Para cada desenvolvimento, escreva a razão e explique o mecanismo em uma frase. Se não houver evidência sobre custos locais, não crie valores. Compare esse roteiro com uma lista de cinco ideias sem hierarquia, em que transporte, redes sociais, qualidade de ensino e tecnologia aparecem sem conexão. Organize o plano selecionando somente elementos pertinentes e estabeleça uma sequência que favoreça progressão."
      ],
      "warnings": [
        "Não trate planejamento como roteiro rígido que impeça melhorias durante a escrita."
      ],
      "check": [
        "Verifique se cada evidência pertence ao argumento em que será usada."
      ]
    },
    "Adequação ao gênero": {
      "theory": [
        "Gêneros possuem finalidades, convenções composicionais e expectativas de linguagem. Carta, artigo de opinião, relato e texto dissertativo-argumentativo podem exigir diferentes estratégias.",
        "O gênero solicitado define expectativas de composição, interlocução e finalidade. Um artigo de opinião sustenta posição para público definido; uma carta de solicitação explicita destinatário e pedido; um relatório apresenta procedimentos e resultados; uma dissertação argumentativa articula tese e argumentos. A mesma informação pode exigir formas distintas de apresentação. Observe o comando quanto a título, assinatura, registro e estrutura, evitando acrescentar dados pessoais quando não solicitados. A formalidade deve favorecer precisão e não rebuscamento. A revisão verifica se o texto efetivamente realiza a ação comunicativa prevista, pois uma argumentação bem escrita pode estar inadequada se substituir o gênero pedido por outro."
      ],
      "worked": [
        "Carta de solicitação identifica destinatário e pedido; artigo de opinião sustenta posição pública; relatório apresenta procedimentos e resultados conforme contexto.",
        "Imagine um pedido de ampliação do horário de uma biblioteca. Em uma carta institucional, a redação identifica o destinatário e apresenta solicitação fundamentada: 'Solicitamos a avaliação de horários alternativos para atender estudantes que trabalham'. Em artigo de opinião, o autor defende publicamente a medida e desenvolve suas razões. Em notícia, informa eventual mudança com data e fonte, sem tratar proposta como decisão concluída. Reescreva a mesma ideia nos dois primeiros gêneros, mantendo o problema e adaptando a interlocução. Identifique marcas de tratamento, finalidade e estrutura. Explique por que uma conclusão genérica não substitui o pedido explícito quando o comando solicita uma carta."
      ],
      "warnings": [
        "Não aplique a estrutura de redação do ENEM automaticamente a toda proposta textual."
      ],
      "check": [
        "O comando define gênero, destinatário e finalidade a atender."
      ]
    },
    "Parágrafo argumentativo": {
      "theory": [
        "Um parágrafo argumentativo pode conter proposição local, explicação, evidência e interpretação que a relaciona à tese. A ordem varia conforme estratégia, mas a unidade temática deve ser clara.",
        "Um parágrafo argumentativo desenvolve uma ideia local que contribui para a tese geral. Pode iniciar com uma proposição central, apresentar explicação, incluir evidência e interpretar seu alcance. A ordem varia, mas o leitor deve compreender por que a informação sustenta a conclusão. Um exemplo isolado não é suficiente para generalizar; uma sequência de afirmações sem justificativa também não constitui desenvolvimento consistente. A unidade temática exige evitar mudanças abruptas de assunto. Quando uma ideia complementar demanda explicação própria, pode ser melhor organizá-la em outro parágrafo. Revise a presença de mecanismos, condições e vínculos lógicos, eliminando frases que apenas repetem a proposição inicial."
      ],
      "worked": [
        "«Horários restritos dificultam o acesso de trabalhadores às bibliotecas. Quando o expediente coincide com a jornada profissional, usuários ficam sem alternativa presencial; ampliar períodos de atendimento pode reduzir a barreira.»",
        "Construa um parágrafo sobre horários de leitura: 'A incompatibilidade de horários pode restringir o acesso presencial às bibliotecas. Quando o expediente coincide com a jornada de trabalho de um usuário, torna-se difícil utilizar o serviço sem reorganizar compromissos. Por isso, avaliar horários alternativos pode ampliar oportunidades de consulta para esse grupo'. A primeira frase apresenta a razão, a segunda explica o mecanismo e a terceira estabelece implicação proporcional. Se houver dados verificados sobre demanda, integre-os explicando sua pertinência. Compare com 'As bibliotecas são importantes porque são essenciais', formulação circular. Identifique o papel de cada período e reescreva a conclusão parcial sem extrapolar o argumento."
      ],
      "warnings": [
        "Não encerre o parágrafo com um dado sem explicar sua relevância."
      ],
      "check": [
        "O tópico frasal deve orientar a contribuição argumentativa do parágrafo."
      ]
    },
    "Exemplificação": {
      "theory": [
        "Exemplos tornam conceitos concretos e ilustram mecanismos ou situações. Para sustentar generalizações, é preciso considerar representatividade e evidências adicionais.",
        "A exemplificação transforma ideias abstratas em situações que permitem compreender um mecanismo ou uma consequência. Um exemplo pode ser hipotético, real ou extraído de fonte identificada. É necessário distinguir ilustração de evidência representativa: um único caso mostra possibilidade, mas normalmente não demonstra frequência ou universalidade. A escolha deve corresponder ao argumento e permitir explicar a relação com a tese. Exemplos muito longos ou afastados do recorte podem dispersar o texto. Em redações formais, apresente o caso com informações suficientes para compreensão e depois interprete seu significado, evitando depender apenas de impacto emocional ou de detalhes sem relevância."
      ],
      "worked": [
        "Para explicar barreiras de acessibilidade, descreva uma plataforma sem legendas em vídeos. O exemplo esclarece como determinada interface pode excluir usuários.",
        "Para discutir acessibilidade digital, considere o exemplo hipotético de uma aula em vídeo sem legendas. A situação permite explicar por que um recurso pode dificultar a compreensão de usuários que dependem de informação textual. Não conclua que todas as plataformas possuem essa falha. Uma medida coerente seria prever recursos de acessibilidade e avaliar sua adequação ao público. Compare com um exemplo de dificuldade de deslocamento até uma biblioteca, que sustenta argumento diferente. Escreva uma frase que introduza cada caso por 'por exemplo' e outra que explicite sua relação com a tese. Verifique se as situações são claramente hipotéticas e se a conclusão permanece proporcional."
      ],
      "warnings": [
        "Um caso individual não prova frequência de um problema em toda população."
      ],
      "check": [
        "Explique a conexão entre exemplo e argumento, em vez de apenas enumerar casos."
      ]
    },
    "Citação e repertório": {
      "theory": [
        "Repertório sociocultural reúne conhecimentos mobilizados para contextualizar e sustentar raciocínios. Citações devem ser atribuídas corretamente e integradas à argumentação, evitando referências fictícias ou meramente decorativas.",
        "O repertório sociocultural torna-se produtivo quando contribui efetivamente para interpretar o tema ou sustentar uma razão. Pode mobilizar conceitos, processos históricos, obras literárias, princípios jurídicos e informações científicas pertinentes. A referência deve ser fiel e verificável; não invente frases atribuídas a autores nem utilize um nome conhecido como argumento de autoridade isolado. Uma paráfrase correta pode ser preferível a uma citação literal decorada. Distinga uma obra de ficção de evidência empírica e um princípio normativo da comprovação de sua realização. Explique a conexão entre a referência e o problema, de maneira que o desenvolvimento continue compreensível sem depender do prestígio do autor."
      ],
      "worked": [
        "Ao discutir acesso à cultura, use o conceito de desigualdade de oportunidades e explique como localização e renda influenciam acesso a equipamentos culturais, sem inventar frases de autores.",
        "Tema fictício: acesso a materiais de aprendizagem. A noção de exclusão digital pode contextualizar dificuldades de participação em atividades que dependem de conexão. Defina o conceito no contexto e explique como a falta de acesso regular restringe determinadas oportunidades de estudo. Se utilizar a educação como direito social, estabeleça a relação entre princípio e barreiras analisadas, sem afirmar que o direito está integralmente garantido na prática. Compare com uma introdução que apenas menciona um filósofo sem explicar sua contribuição. Revise uma referência própria verificando pertinência, exatidão e produtividade argumentativa. Retire a citação se ela não alterar nem fortalecer o raciocínio."
      ],
      "warnings": [
        "Não atribua uma frase a pensador sem confirmação nem use referência desconectada do argumento."
      ],
      "check": [
        "Repertório produtivo contribui para explicar ou justificar a posição defendida."
      ]
    },
    "Contra-argumentação": {
      "theory": [
        "Contra-argumentar é considerar uma objeção pertinente e responder a ela com razões, limites ou distinções. Isso pode fortalecer a tese quando reconhece argumentos rivais de forma justa.",
        "Contra-argumentar consiste em considerar objeção relevante e responder de forma fundamentada, preservando a representação fiel da posição alternativa. Uma concessão pode reconhecer uma dificuldade real sem abandonar necessariamente a tese. A resposta pode delimitar condições, propor adaptação ou comparar evidências, em vez de simplesmente negar o argumento contrário. Ataques pessoais e distorções enfraquecem a análise. Também não é obrigatório tratar posições com sustentação muito diferente como equivalentes. O espaço dedicado à objeção precisa contribuir para a direção argumentativa e não deslocar o texto do tema. Caso a objeção revele limitação importante, reformule a tese de modo proporcional."
      ],
      "worked": [
        "«Embora ampliar horários gere custos, planejamento por demanda e integração entre unidades podem tornar a medida mais eficiente.» A objeção financeira é reconhecida e respondida.",
        "Tese: horários alternativos podem favorecer o acesso à biblioteca. Objeção: ampliar o expediente pode exigir mais recursos humanos e financeiros. Resposta: 'Embora existam custos, uma experiência piloto em períodos de demanda identificada permitiria avaliar utilização e viabilidade antes de eventual expansão'. A concessão reconhece a dificuldade e a resposta oferece encaminhamento, sem assegurar que o programa será viável. Compare com 'Quem discorda não gosta de estudar', ataque pessoal sem resposta à questão financeira. Formule outra objeção pertinente e responda com condições explícitas. Identifique o ponto concedido, a razão da resposta e o limite que precisa ser preservado na tese."
      ],
      "warnings": [
        "Não distorça a posição oposta para facilitar a refutação."
      ],
      "check": [
        "Concessão pode reconhecer um ponto válido sem abandonar a tese."
      ]
    },
    "Progressão temática": {
      "theory": [
        "Progressão temática assegura continuidade do assunto e introdução ordenada de informações novas. Retomadas e desenvolvimento de subtemas devem evitar circularidade ou mudanças abruptas.",
        "A progressão temática permite desenvolver o assunto introduzindo informações novas relacionadas ao eixo central. Um parágrafo pode manter tema constante, desenvolver elemento mencionado anteriormente ou explorar uma dimensão de uma questão ampla. Retomadas linguísticas ajudam o leitor a reconhecer continuidade, mas repetir a mesma ideia não constitui avanço. A organização deve estabelecer ordem compreensível entre diagnóstico, explicações e implicações. Conectivos de adição ou conclusão precisam representar contribuições efetivas. Em revisão, resuma cada período em poucas palavras e verifique se sua função é distinta. Elimine desvios sem vínculo e reorganize informações que aparecem antes de seus pressupostos necessários."
      ],
      "worked": [
        "Parágrafo 1 apresenta o problema de acesso; parágrafo 2 explica custos; parágrafo 3 desenvolve a distância física. Cada unidade mantém o eixo e acrescenta uma dimensão.",
        "Considere o esquema 'Acesso à leitura; horários restritos; dificuldades de deslocamento; medidas correspondentes'. A introdução estabelece o problema; os dois desenvolvimentos aprofundam fatores diferentes; a conclusão articula encaminhamentos. Em um parágrafo, escreva 'O horário pode limitar o atendimento de quem trabalha. Essa incompatibilidade reduz oportunidades de visita durante a semana. Um horário alternativo poderia atender parte desse público'. Cada frase recupera uma informação e acrescenta explicação ou implicação. Compare com 'Os horários são importantes. A importância dos horários é grande', que não avança. Identifique tema e informação nova em cada período e reordene um trecho para evitar circularidade."
      ],
      "warnings": [
        "Repetir a tese com palavras diferentes não constitui avanço argumentativo."
      ],
      "check": [
        "Compare o início e o fim de cada parágrafo para verificar o que foi acrescentado."
      ]
    },
    "Conectivos de causa": {
      "theory": [
        "Conectivos causais introduzem justificativas ou causas, como porque, visto que e uma vez que. A construção deve distinguir relação causal de mera associação.",
        "Conectivos causais relacionam um acontecimento ou proposição a um motivo apresentado. Porque, visto que, já que e uma vez que podem desempenhar esse papel em construções pertinentes. A seleção depende da estrutura e do registro; não basta variar palavras para melhorar a argumentação. Uma conexão causal exige mecanismo plausível e evidência proporcional, sobretudo quando se afirma que determinado fator produziu um resultado. A sequência temporal ou coexistência de fatos não comprova causalidade por si só. Distinga causas de justificativas para recomendações e de condições hipotéticas. Na revisão, identifique o evento explicado, o fator causal e os limites da conclusão."
      ],
      "worked": [
        "«A participação diminuiu porque o serviço passou a funcionar em horário incompatível com a jornada dos usuários», se a relação estiver sustentada por evidências.",
        "Compare 'A participação diminuiu porque o atendimento mudou de horário' e 'A participação diminuiu após a mudança de horário'. A primeira atribui causa; a segunda informa sequência temporal. Se houver apenas registros de datas, a formulação temporal é mais cautelosa. Em 'A gestão deve avaliar a demanda, pois a mudança pode afetar usuários', o segundo segmento justifica a recomendação. Reescreva 'Como o transporte ficou indisponível, a atividade foi adiada' mantendo a relação causal com porque. Identifique a causa e o efeito, verificando se o texto realmente fornece evidência. Quando a causa for hipótese, empregue linguagem como pode contribuir, sem apresentá-la como confirmação."
      ],
      "warnings": [
        "Não utilize conectivo causal para transformar coincidência em prova de causa."
      ],
      "check": [
        "Por isso costuma introduzir consequência, enquanto porque introduz causa ou explicação conforme contexto."
      ]
    },
    "Conectivos de conclusão": {
      "theory": [
        "Conectivos conclusivos, como portanto, logo e assim, orientam o leitor para resultado lógico ou síntese. O conteúdo conclusivo precisa decorrer das premissas apresentadas.",
        "Conectivos conclusivos, como portanto, logo e por conseguinte, sinalizam que uma proposição decorre de informações anteriores. Eles orientam o leitor, mas não criam sustentação lógica quando as premissas são insuficientes. A conclusão deve preservar o alcance e o grau de certeza do desenvolvimento. Uma medida defendida precisa corresponder aos fatores analisados; uma inferência sobre dados não deve generalizar além da população observada. Também é possível concluir sem conectivo explícito, desde que a relação seja clara. A revisão deve examinar se a última frase sintetiza, infere ou propõe encaminhamento, evitando usar marcadores conclusivos apenas para encerrar qualquer parágrafo."
      ],
      "worked": [
        "«O acesso exige conectividade e muitos estudantes não dispõem dela. Portanto, políticas digitais precisam considerar infraestrutura.» A conclusão retoma a relação estabelecida.",
        "Leia 'O serviço funciona apenas durante o expediente comercial, e alguns estudantes trabalham nesse período. Portanto, avaliar horários alternativos pode favorecer o acesso desse grupo'. A conclusão é proporcional às premissas. Compare 'Portanto, todos os estudantes passarão a frequentar a biblioteca', resultado não demonstrado. Em um argumento sobre falta de conexão, uma conclusão pertinente pode defender alternativas de consulta sem internet, mas não afirmar que dispositivos resolverão toda desigualdade educacional. Substitua portanto por assim, ajustando a pontuação se necessário, e verifique se a relação se mantém. Identifique as premissas e explique por que o conectivo não dispensa a justificativa."
      ],
      "warnings": [
        "Portanto não torna válida uma conclusão sem sustentação."
      ],
      "check": [
        "Use conectivo apenas quando a relação discursiva correspondente estiver presente."
      ]
    },
    "Clareza e objetividade": {
      "theory": [
        "Clareza depende de referentes identificáveis, estrutura sintática legível, precisão vocabular e relações lógicas. Objetividade evita redundâncias e afirmações vagas sem eliminar complexidade necessária.",
        "A clareza depende de referentes identificáveis, relações sintáticas legíveis e vocabulário adequado ao conteúdo. A objetividade evita formulações vagas, redundâncias e desvios, sem eliminar qualificações indispensáveis. Frases extensas podem ser claras se bem estruturadas; frases curtas podem ser ambíguas quando omitem informação. Em textos argumentativos, explicite o mecanismo que liga razão e conclusão. Substitua expressões genéricas como essa questão, quando houver múltiplos antecedentes, por denominação específica. Evite intensificadores que não acrescentem precisão e termos técnicos sem definição para o público pretendido. A revisão deve preservar o sentido e o grau de certeza, em vez de simplificar até deformar a informação."
      ],
      "worked": [
        "Em vez de «A situação das coisas faz com que isso seja um problema», escreva «A falta de transporte noturno limita o acesso dos trabalhadores ao curso».",
        "Revise 'A situação dos problemas faz com que isso seja algo bastante complicado para todos'. Sem contexto, não é possível saber quais problemas ou pessoas estão envolvidos. Se o texto anterior tratar de horários de bibliotecas e trabalhadores, uma versão precisa é 'A incompatibilidade de horários pode dificultar o acesso de trabalhadores à biblioteca'. A reformulação identifica fator, grupo e efeito possível. Compare com 'A incompatibilidade de horários impede todo acesso', que altera o grau de certeza. Divida uma frase excessivamente longa em períodos articulados e verifique se os pronomes continuam identificáveis. Explique quais palavras foram removidas por redundância e quais condições foram preservadas."
      ],
      "warnings": [
        "Frases longas não são automaticamente sofisticadas; termos técnicos devem ter função."
      ],
      "check": [
        "Substitua expressões vagas por informações específicas quando o texto as sustentar."
      ]
    },
    "Norma-padrão": {
      "theory": [
        "A norma-padrão orienta convenções de escrita formal, incluindo ortografia, concordância, regência e pontuação. Seu emprego deve considerar gênero e situação comunicativa, reconhecendo diversidade linguística.",
        "A escrita formal utiliza convenções de ortografia, acentuação, concordância, regência, colocação pronominal e pontuação. A revisão deve considerar a estrutura real das orações, evitando corrigir pela proximidade de palavras ou por pausas da fala. Identifique núcleos de sujeito, verbos impessoais, relações regenciais e determinantes. Diferencie formas invariáveis de adjetivos flexionáveis e verifique a referência dos relativos. A norma-padrão é um recurso de adequação institucional, não medida de valor ou competência individual. Em redações, a correção linguística precisa coexistir com a consistência argumentativa: uma frase gramaticalmente correta pode apresentar conclusão insuficiente ou informação falsa."
      ],
      "worked": [
        "Revise «Houveram muitas mudanças» para «Houve muitas mudanças» em texto formal, pois haver com sentido de existir é impessoal.",
        "Revise 'Fazem dois anos que os estudantes tem acesso as bibliotecas, porém houveram dificuldades'. Uma versão adequada é 'Faz dois anos que os estudantes têm acesso às bibliotecas, porém houve dificuldades'. Fazer temporal e haver existencial permanecem singulares; têm concorda com estudantes; acesso a exige preposição, que se funde com as. Em 'As bibliotecas, oferecem materiais', retire a vírgula entre sujeito e verbo. Compare 'As bibliotecas, segundo a gestão, oferecem materiais', com intercalação legítima. Explique cada ajuste pela regra pertinente e depois revise a coerência do argumento, sem presumir quais dificuldades ocorreram se o texto não as identifica."
      ],
      "warnings": [
        "Não confunda adequação à norma em uma avaliação com julgamento da capacidade de falantes de outras variedades."
      ],
      "check": [
        "Uma revisão formal deve verificar relações sintáticas, não apenas grafia."
      ]
    },
    "Título e apresentação": {
      "theory": [
        "Título pode sintetizar enfoque, despertar interesse ou orientar leitura, de acordo com as exigências do gênero. Apresentação envolve legibilidade, organização de parágrafos e respeito às instruções da proposta.",
        "O título sintetiza ou sugere o enfoque conforme as expectativas do gênero. Pode informar diretamente o recorte ou utilizar linguagem expressiva que será esclarecida pelo texto. Deve evitar promessas que o desenvolvimento não sustenta e não precisa repetir literalmente o comando. A necessidade de título depende das instruções da atividade. A apresentação também envolve organização de parágrafos, legibilidade, respeito à extensão e distinção entre partes quando o gênero exige. Não acrescente assinatura, identificação ou outros elementos se forem proibidos ou desnecessários. O título deve ser revisado após a escrita para verificar sua compatibilidade com a tese efetivamente desenvolvida."
      ],
      "worked": [
        "Para um artigo sobre barreiras de acesso a livros, «Leitura além das estantes» pode funcionar se o desenvolvimento esclarecer o recorte.",
        "Para um artigo fictício sobre horários e acesso à leitura, compare 'Acesso à leitura além do horário comercial' e 'A revolução que resolverá a educação'. O primeiro delimita o eixo; o segundo promete resultado muito mais amplo do que o argumento pode sustentar. 'Portas abertas para a leitura' pode funcionar como título figurado se o texto explicar a relação com disponibilidade dos serviços. Em uma proposta que dispense título, não gaste espaço com elemento não solicitado. Revise a divisão dos parágrafos e verifique se cada um possui unidade temática. Escolha um título somente conforme o comando e explique como ele se relaciona à tese."
      ],
      "warnings": [
        "Não inclua título quando a instrução o proibir nem conte sua extensão sem verificar as regras."
      ],
      "check": [
        "Um título não substitui a apresentação do tema e da tese no corpo do texto."
      ]
    },
    "Revisão estrutural": {
      "theory": [
        "Revisão estrutural avalia se o texto cumpre o comando, sustenta a tese, organiza argumentos, evita contradições e conclui de forma coerente. Deve preceder ou acompanhar correções linguísticas.",
        "A revisão estrutural analisa primeiro a adequação ao comando, a tese, a sustentação e a sequência de ideias. Depois examina a contribuição de cada parágrafo, a relação entre premissas e conclusões e a presença de elementos exigidos pelo gênero. Correções de ortografia e pontuação podem ser realizadas em seguida, mas não resolvem falhas de raciocínio. Uma técnica consiste em resumir cada parágrafo em uma frase e comparar o roteiro resultante com o problema original. Identifique redundâncias, desvios, lacunas e conclusões exageradas. Reorganize argumentos antes de polir períodos que talvez precisem ser substituídos. Preserve informações verificadas e sinalize pontos que ainda exigem fundamentação."
      ],
      "worked": [
        "Se o segundo parágrafo repete o primeiro sem nova razão, reorganize-o em torno de outro aspecto pertinente ou reúna os trechos redundantes.",
        "Considere o roteiro: introdução defende ampliar acesso a livros; primeiro desenvolvimento discute horários; segundo repete que horários são importantes; conclusão propõe compra de computadores sem explicar sua relação com o problema. A revisão deve desenvolver um segundo fator pertinente, como distância dos serviços, e ajustar a conclusão aos eixos abordados. Se o acesso digital for escolhido, precisa ser explicado no desenvolvimento. Compare a versão revisada com o comando e identifique onde cada argumento sustenta a tese. Só depois examine concordância, conectivos e pontuação. Explique por que melhorar o estilo do segundo parágrafo sem eliminar a repetição não resolve a deficiência estrutural."
      ],
      "warnings": [
        "Corrigir ortografia não resolve falta de argumentação ou inadequação ao gênero."
      ],
      "check": [
        "Confira se todos os argumentos anunciados foram efetivamente desenvolvidos."
      ]
    },
    "Reescrita orientada": {
      "theory": [
        "Reescrita modifica o texto a partir de objetivos definidos, feedback e evidências de problemas. Pode envolver reorganização, ampliação de justificativas, eliminação de ambiguidades e ajustes de estilo.",
        "A reescrita utiliza critérios e feedback para transformar um texto em versão mais adequada. Pode alterar planejamento, aprofundar justificativas, delimitar afirmações, esclarecer referências e corrigir convenções linguísticas. Primeiro identifique a dificuldade concreta: tese vaga, argumento insuficiente, desvio de tema, ambiguidade ou problema gramatical. Em seguida, proponha alteração que ataque essa causa e verifique se preserva o conteúdo válido. Não confunda reescrever com substituir palavras por sinônimos sofisticados. Uma versão revisada precisa tornar o raciocínio mais claro e sustentado, sem inventar evidências. Compare as duas versões e explique o efeito das mudanças para consolidar aprendizagem."
      ],
      "worked": [
        "Versão inicial: «A educação é importante e deve melhorar». Reescrita: «Ampliar apoio pedagógico e acesso a materiais pode reduzir barreiras à permanência escolar», se esse for o recorte discutido.",
        "Versão inicial: 'A leitura é muito importante e a falta dela é um problema para todos. Portanto, o governo deve resolver isso'. Se o recorte for acesso a bibliotecas, uma reescrita possível é 'A incompatibilidade entre horários de atendimento e jornadas de trabalho pode restringir oportunidades de leitura. A gestão dos serviços deve avaliar a demanda por horários alternativos'. A nova versão delimita fator, grupo e ação, mas ainda pode exigir evidência e detalhamento conforme o gênero. Identifique as mudanças e acrescente uma justificativa sobre o mecanismo de acesso. Revise a nova versão contra o comando e explique quais informações não foram inventadas."
      ],
      "warnings": [
        "Não altere apenas palavras quando o problema está na relação entre argumentos."
      ],
      "check": [
        "Compare as versões para verificar ganhos de precisão, coerência e adequação."
      ]
    }
  },
  "Literatura": {
    "Texto literário": {
      "theory": [
        "Texto literário explora recursos estéticos e construção de sentidos, frequentemente mobilizando ambiguidade, composição e trabalho expressivo com a linguagem. Literatura abrange gêneros e tradições diversos e se relaciona com contextos históricos.",
        "O texto literário organiza a linguagem de modo a produzir experiências estéticas e interpretações que não se esgotam na transmissão direta de informações. Isso não significa ausência de conteúdo histórico ou social: uma obra pode investigar acontecimentos, relações humanas e valores por meio de construção ficcional, ritmo, imagens ou composição narrativa. O sentido depende da relação entre elementos formais e contexto de leitura. A linguagem figurada é frequente, mas não constitui critério exclusivo, pois textos não literários também a utilizam. A análise deve observar voz, gênero, organização e efeito expressivo. Interpretações diversas são possíveis, desde que encontrem sustentação na obra."
      ],
      "worked": [
        "«A cidade acordou vestida de cinza» constrói imagem expressiva que pode sugerir atmosfera ou estado emocional conforme o contexto narrativo.",
        "Leia o fragmento original 'A chuva apagava lentamente as pegadas, como se a rua esquecesse os passos da manhã'. A descrição associa fenômeno físico à ideia de esquecimento e atribui à rua capacidade humana. Uma versão informativa, 'A chuva desfez as marcas deixadas no chão', preserva parte do acontecimento, mas reduz o efeito simbólico. O fragmento pode sugerir passagem do tempo ou desaparecimento de vestígios, conforme o contexto maior. Identifique comparação, personificação e ritmo da frase. Explique como esses elementos colaboram para a imagem, sem afirmar que uma interpretação isolada representa necessariamente a intenção do autor. Compare a função estética e a informativa."
      ],
      "warnings": [
        "Nem todo texto literário é ficcional; e linguagem figurada também ocorre fora da literatura."
      ],
      "check": [
        "A análise considera forma e sentido, não apenas o assunto."
      ]
    },
    "Narrador e foco narrativo": {
      "theory": [
        "Narrador é a instância textual que relata acontecimentos, distinta do autor empírico. Focalização descreve o acesso a informações e perspectivas, podendo variar ao longo da narrativa.",
        "A voz narrativa organiza a apresentação de acontecimentos e seleciona o que o leitor conhece. Um narrador participante pode relatar experiências, lembranças e interpretações próprias, mas não possui necessariamente acesso à interioridade das demais personagens. A terceira pessoa pode adotar perspectiva limitada ou mais ampla, e uma obra pode alternar focalizações. Narrador e autor são instâncias distintas, mesmo em textos com características autobiográficas. A confiabilidade depende das informações apresentadas, das contradições e da composição, não simplesmente da pessoa gramatical. A análise precisa distinguir observação, relato alheio e conhecimento interno, identificando como os limites da perspectiva produzem suspense ou ambiguidade."
      ],
      "worked": [
        "«Eu não sabia o que Ana pensava» apresenta narrador em primeira pessoa com acesso limitado à perspectiva alheia; narrador em terceira pessoa também pode ter foco limitado.",
        "Compare dois fragmentos originais: 'Vi Clara fechar a porta e imaginei que estivesse irritada' e 'Clara fechou a porta, aliviada por enfim ficar sozinha'. O primeiro narrador relata gesto observado e hipótese sobre sentimento; o segundo oferece acesso à interioridade de Clara naquele momento. Não é possível concluir, apenas por essa frase, que o narrador da segunda versão conhece todos os pensamentos de todas as personagens. Reescreva o acontecimento pela perspectiva de Clara, mantendo a ação e modificando o acesso às informações. Identifique o que cada versão afirma e o que apenas sugere. Explique como o foco altera a interpretação do mesmo gesto."
      ],
      "warnings": [
        "Primeira pessoa não garante autobiografia nem terceira pessoa garante onisciência."
      ],
      "check": [
        "Identifique quem narra e a quais informações o relato tem acesso."
      ]
    },
    "Personagem, tempo e espaço": {
      "theory": [
        "Personagens participam da ação; tempo envolve ordem, duração e frequência dos eventos; espaço compreende ambientes físicos e dimensões sociais ou simbólicas. Esses elementos interagem na composição narrativa.",
        "Personagens são construídas por ações, falas, descrições e relações com outras figuras narrativas. O tempo organiza sequência, duração, frequência e perspectiva sobre acontecimentos. O espaço pode funcionar como ambiente físico, social ou simbólico, condicionando possibilidades de ação e produzindo efeitos expressivos. Esses elementos não devem ser estudados como componentes isolados: uma mudança de cenário pode alterar relações entre personagens, e uma retrospectiva pode modificar a interpretação de uma decisão presente. A caracterização pode ser explícita ou inferida, e a reconstrução temporal deve distinguir fatos narrados de lembranças e expectativas. O leitor precisa localizar evidências para sustentar interpretações simbólicas."
      ],
      "worked": [
        "Uma história ambientada em estação deserta durante uma tempestade pode usar espaço e tempo para intensificar isolamento, conforme ações e descrições.",
        "Leia o trecho fictício: 'Dez anos depois, Rui voltou à estação. O banco onde esperara a última vez estava vazio, e o relógio já não funcionava'. O retorno situa o presente narrativo em relação a uma experiência anterior. A estação conecta temporalidades e o banco vazio pode evocar ausência, dependendo da continuidade da história. Não se pode concluir quem Rui esperava ou por que deixou de voltar sem informações adicionais. Reescreva a cena em um local movimentado e observe como o ambiente pode modificar a impressão de isolamento. Identifique personagem, marca temporal, espaço e inferências sustentadas. Explique como cada elemento contribui para a composição."
      ],
      "warnings": [
        "Não trate cenário apenas como decoração; ele pode condicionar conflito e significação."
      ],
      "check": [
        "Tempo narrado e tempo de narração podem divergir."
      ]
    },
    "Gêneros literários": {
      "theory": [
        "A tradição distingue gêneros lírico, narrativo ou épico e dramático, mas obras podem combinar procedimentos e desafiar fronteiras. Forma, voz e organização de ações ajudam a analisar cada caso.",
        "As categorias lírica, narrativa e dramática descrevem tradições e modos de organização literária, mas não estabelecem fronteiras rígidas. A lírica frequentemente concentra uma voz expressiva e sua relação com imagens, ritmo e percepção. A narrativa organiza acontecimentos, personagens e perspectivas; a dramática apresenta ações e conflitos por falas, rubricas e outras convenções de representação. Obras podem combinar essas formas: um poema pode narrar episódios, um romance pode incorporar versos e uma peça pode apresentar monólogo de caráter lírico. A classificação deve considerar a composição predominante e a função dos recursos, sem identificar gênero exclusivamente pela extensão ou pela presença de diálogos."
      ],
      "worked": [
        "Poema lírico pode organizar uma voz expressiva; romance desenvolve narrativa; peça teatral articula ações e falas para representação ou leitura.",
        "Compare três fragmentos originais: 'No silêncio da manhã, guardo o som da chuva'; 'Naquela manhã, Ana saiu antes que começasse a chuva'; 'ANA — Preciso sair agora. (Abre a janela.)'. O primeiro pode integrar uma composição lírica centrada em imagem e voz; o segundo organiza acontecimento narrativo; o terceiro apresenta fala e rubrica dramáticas. Os fragmentos isolados não permitem definir com certeza o gênero da obra completa. Transforme a segunda passagem em breve cena dramática e observe quais informações passam a ser representadas por gestos e falas. Identifique os recursos predominantes e explique como um mesmo tema pode assumir organizações literárias diferentes."
      ],
      "warnings": [
        "Verso não é critério suficiente de lirismo: existem narrativas e dramas em verso."
      ],
      "check": [
        "Gêneros são categorias analíticas, não regras imutáveis."
      ]
    },
    "Figuras de linguagem": {
      "theory": [
        "Figuras de linguagem produzem efeitos por relações semânticas, sintáticas e sonoras, como metáfora, metonímia, antítese, hipérbole e aliteração. A identificação deve explicar sua função no trecho.",
        "Figuras de linguagem contribuem para construir relações semânticas, efeitos sonoros e formas expressivas. A metáfora aproxima domínios por associação de propriedades; a metonímia desloca referência entre elementos relacionados; a personificação atribui comportamento humano a entidades não humanas. Hipérbole, antítese e paradoxo podem intensificar ou tensionar sentidos. Recursos sonoros, como aliteração e assonância, atuam sobre repetições percebidas na pronúncia. Uma passagem pode reunir várias figuras, e a resposta deve explicar sua função na construção textual. A identificação de uma palavra figurada sem contexto não garante interpretação precisa; considere o referente, o efeito e a relação com o conjunto da obra."
      ],
      "worked": [
        "«Li Machado de Assis» usa metonímia ao referir-se às obras pelo autor. «Gritei um oceano de lágrimas» pode combinar hipérbole e metáfora.",
        "Leia o fragmento original 'A noite vestiu a cidade de silêncio, e as ruas pareciam rios vazios'. Vestiu atribui ação humana à noite e constrói imagem metafórica; pareciam rios vazios explicita comparação entre ruas e cursos de água. O conjunto pode sugerir ausência de movimento, mas não estabelece literalmente que as ruas estavam inundadas. Compare a reformulação 'A cidade estava silenciosa e as ruas tinham pouco movimento'. Identifique o que se mantém e o que se perde em efeito expressivo. Em outra frase, 'O silêncio gritava', examine a tensão paradoxal e a personificação. Justifique cada leitura com marcas do texto, admitindo sobreposição de figuras."
      ],
      "warnings": [
        "Classificar a figura sem explicar seu efeito oferece análise incompleta."
      ],
      "check": [
        "Em «O silêncio gritava», há tensão expressiva entre termos contrastantes."
      ]
    },
    "Leitura crítica": {
      "theory": [
        "Leitura crítica investiga como escolhas formais, narrativas e históricas constroem sentidos, considerando ambiguidades, vozes e relações de poder. Interpretações precisam de sustentação textual.",
        "A leitura crítica articula observação formal, interpretação e contextualização. Primeiro identifique gênero, voz, perspectiva e recursos expressivos; depois relacione esses elementos a temas e conflitos sustentados pela obra. A análise pode examinar representações sociais, relações de poder e valores históricos sem transformar personagens ou narradores em porta-vozes automáticos do autor. Uma interpretação precisa distinguir o que o texto afirma, o que sugere e o que permanece indeterminado. O contexto histórico amplia possibilidades de compreensão, mas não substitui evidência textual. Compare hipóteses de leitura e verifique quais explicam melhor as escolhas da composição, evitando julgamento baseado somente em preferências pessoais."
      ],
      "worked": [
        "Ao analisar narrador que contradiz suas próprias declarações, compare trechos para avaliar sua confiabilidade e os efeitos de ironia, sem confundir suas opiniões com as do autor.",
        "Considere um narrador fictício que afirma ser generoso, mas descreve repetidamente ações motivadas por interesse próprio. A discrepância permite investigar possível ironia e confiabilidade narrativa. Não basta afirmar que a personagem mente: localize as ações e as declarações que entram em tensão. Em uma análise escrita, apresente a interpretação, descreva uma evidência textual e explique sua relação com o efeito produzido. Compare uma leitura que aceita a autoavaliação do narrador com outra que considera as contradições. Registre quais informações adicionais seriam necessárias para decidir entre interpretações. Explique por que a crítica literária não consiste apenas em avaliar se uma personagem possui conduta moralmente adequada."
      ],
      "warnings": [
        "Não reduza análise literária a gostar ou não gostar da obra."
      ],
      "check": [
        "Cite ou descreva elementos do texto que sustentem a interpretação."
      ]
    },
    "Poesia e verso": {
      "theory": [
        "Poesia mobiliza organização verbal expressiva e pode ocorrer em versos ou prosa poética. Verso é unidade gráfica e rítmica; estrofes agrupam versos, quando presentes. Métrica e rima são recursos possíveis.",
        "A poesia pode organizar a linguagem em versos, estrofes ou formas de prosa poética, explorando ritmo, imagens e relações entre palavras. Verso é unidade de composição que pode coincidir ou não com uma unidade sintática completa. O enjambement ocorre quando a frase ou unidade sintática prossegue além do limite do verso, produzindo continuidade, suspensão ou destaque. Métrica, rima e regularidade estrófica são recursos possíveis, não requisitos universais da poesia. Versos livres também apresentam organização rítmica e escolhas expressivas. A leitura deve considerar relação entre disposição gráfica, sintaxe e sonoridade, sem reduzir o poema à contagem mecânica de sílabas."
      ],
      "worked": [
        "Em «No vidro, a chuva / desenha caminhos», a quebra de verso pode criar expectativa e destacar a imagem do segundo segmento.",
        "Leia os versos originais 'Na janela, a tarde / deixa um fio de luz / sobre o livro fechado'. O primeiro limite separa sujeito e predicado, criando continuidade sintática; o segundo prolonga a imagem até sua localização. Compare a versão em prosa 'Na janela, a tarde deixa um fio de luz sobre o livro fechado'. As palavras permanecem, mas a disposição em versos orienta pausas, expectativas e destaque. Identifique as imagens e a relação entre luz e passagem temporal, sem afirmar simbolismo obrigatório. Experimente uma quebra diferente, após deixa, e observe a suspensão criada. Explique como composição gráfica e ritmo participam do sentido."
      ],
      "warnings": [
        "Poema não precisa ter rima ou métrica regular."
      ],
      "check": [
        "Eu lírico é uma voz textual e não se identifica automaticamente com o autor."
      ]
    },
    "Ritmo e sonoridade": {
      "theory": [
        "Ritmo literário decorre de acentos, pausas, repetições, extensão de segmentos e organização sintática. Aliteração repete sons consonantais; assonância, sons vocálicos. Esses recursos podem reforçar efeitos expressivos.",
        "O ritmo resulta da organização de acentos, pausas, durações, repetições e estruturas sintáticas. Em poesia, a métrica pode estabelecer padrões de extensão dos versos, enquanto a rima cria correspondências sonoras em posições específicas. Versos livres também podem construir ritmo por paralelismo, alternância e distribuição de palavras. A aliteração destaca recorrências consonantais e a assonância, vocálicas; a onomatopeia evoca sons por convenções linguísticas. A análise deve considerar a pronúncia e a leitura efetiva, pois repetição de letras não implica repetição de fonemas. O efeito sonoro depende do contexto e não comprova isoladamente intenção estilística."
      ],
      "worked": [
        "«Vento varre vales» repete o som inicial de v, criando unidade sonora. O efeito depende da leitura e do contexto.",
        "Leia a sequência original 'Vento varre vales; folhas fogem pela estrada'. A recorrência de v e f pode contribuir para continuidade sonora e associação ao movimento, conforme a leitura. Compare 'O vento movimenta as folhas', versão mais informativa e com organização rítmica diferente. Em 'Toc, toc, a porta respondeu', a onomatopeia evoca batidas e a porta recebe ação humana. Leia as frases em voz alta, observe acentos e pausas, e identifique padrões de repetição. Proponha uma versão com paralelismo sintático e explique o efeito. Não trate todo som recorrente como figura intencional se a composição não sustentar essa interpretação."
      ],
      "warnings": [
        "Não confunda repetição de letras com repetição efetiva de sons."
      ],
      "check": [
        "Rima é apenas um dos recursos de sonoridade poética."
      ]
    },
    "Conto": {
      "theory": [
        "Conto é forma narrativa frequentemente breve, com concentração de ação, personagens e efeitos. Pode utilizar conflito, elipse, mudança de perspectiva ou finais abertos, sem depender de fórmula única.",
        "O conto geralmente concentra a narrativa em um conjunto delimitado de situações, personagens e efeitos, embora possa apresentar estruturas experimentais e temporalidades complexas. Sua extensão frequentemente favorece seleção rigorosa de detalhes, elipses e mudanças significativas em intervalo reduzido. Um final pode resolver o conflito, produzir surpresa ou manter questões em aberto. Não existe obrigação de final inesperado ou de número fixo de personagens. A análise deve observar como o texto distribui informações, constrói expectativas e organiza o efeito global. Elementos omitidos podem ser inferidos quando existem pistas, mas não devem ser preenchidos arbitrariamente pelo leitor."
      ],
      "worked": [
        "Um conto pode acompanhar uma única decisão durante uma tarde, sugerindo a história anterior por detalhes e omitindo explicações extensas.",
        "Considere o enredo fictício: uma estudante encontra uma carta antiga ao organizar o quarto, reconhece um nome e decide telefonar para alguém. Um conto pode concentrar-se nesse intervalo e sugerir relações anteriores por objetos, lembranças e falas, sem narrar toda a história familiar. Compare um final em que a ligação é atendida com outro em que a narrativa termina antes da resposta. A segunda versão pode produzir abertura interpretativa sem informar o resultado. Identifique situação inicial, acontecimento desencadeador, decisão e efeito final. Escreva uma análise sobre como a seleção de detalhes constrói expectativa, evitando inventar o conteúdo da carta."
      ],
      "warnings": [
        "Brevidade não implica simplicidade temática nem exige desfecho surpreendente."
      ],
      "check": [
        "A seleção de acontecimentos é importante para a concentração narrativa."
      ]
    },
    "Romance": {
      "theory": [
        "Romance é forma narrativa extensa e flexível, frequentemente capaz de desenvolver personagens, conflitos, temporalidades e ambientes diversos. Pode explorar perspectivas múltiplas e estruturas não lineares.",
        "O romance apresenta grande flexibilidade composicional e frequentemente desenvolve conflitos, personagens, espaços e temporalidades em maior extensão. Pode alternar narradores, incorporar documentos fictícios, organizar capítulos não cronológicos ou acompanhar transformações individuais relacionadas a contextos sociais. Nem todo romance possui múltiplas tramas ou estrutura linear; a extensão não constitui critério isolado para compreender a obra. A análise deve examinar o funcionamento dos capítulos, o desenvolvimento dos conflitos e as relações entre diferentes perspectivas. Um motivo recorrente pode conectar partes distantes e adquirir novo significado ao longo da narrativa. A interpretação precisa acompanhar a evolução das informações sem confundir hipóteses iniciais com fatos confirmados."
      ],
      "worked": [
        "Um romance pode alternar capítulos entre gerações de uma família para relacionar experiências individuais a transformações sociais.",
        "Imagine um romance fictício que alterna capítulos entre uma avó e sua neta, apresentando experiências em épocas diferentes. Uma casa reaparece nas duas perspectivas e pode funcionar como ponto de ligação entre memória familiar e transformações sociais. Para analisar a composição, organize as linhas temporais e identifique informações que cada narradora conhece. Compare com um conto centrado em uma única visita à casa, sem presumir que um gênero seja superior ao outro. Observe como a extensão permite desenvolver relações e modificar a interpretação de acontecimentos anteriores. Explique o papel do motivo recorrente e das perspectivas, utilizando evidências da narrativa em vez de atribuir simbolismo automático."
      ],
      "warnings": [
        "Romance como gênero não significa necessariamente história amorosa."
      ],
      "check": [
        "A análise deve considerar estrutura narrativa, linguagem e contexto."
      ]
    },
    "Crônica": {
      "theory": [
        "Crônica é gênero associado à observação do cotidiano e à circulação em meios como jornais e revistas, podendo combinar relato, humor, reflexão e elaboração literária.",
        "A crônica frequentemente transforma acontecimentos cotidianos em reflexão, humor, crítica ou experiência estética. Sua associação histórica com jornais e outros meios de circulação favorece diálogo com situações reconhecíveis pelo público, mas não impede ficcionalização. O narrador seleciona detalhes, organiza perspectivas e pode combinar descrição, relato e comentário. Uma crônica não precisa apresentar moral explícita nem tratar exclusivamente de fatos reais. A brevidade e a linguagem próxima da experiência cotidiana são tendências, não regras absolutas. A análise deve identificar como um episódio aparentemente banal adquire sentido por escolhas expressivas, e distinguir a voz construída no texto da biografia do autor."
      ],
      "worked": [
        "Uma crônica sobre espera no ônibus pode transformar episódio banal em reflexão sobre convivência urbana, por seleção de detalhes e voz narrativa.",
        "Leia a abertura fictícia: 'Na fila do mercado, todos procuravam a carteira; uma criança procurava formas nas nuvens pela janela'. A oposição entre tarefas imediatas e observação imaginativa pode orientar uma reflexão sobre a rotina, se desenvolvida pelo texto. Uma notícia sobre tempo de espera exigiria dados e fontes; a crônica pode construir sentido pela seleção de gestos e pelo contraste. Proponha uma continuação que mantenha a situação cotidiana e revele nova perspectiva, sem transformar necessariamente a cena em discurso moralizante. Identifique narrador, detalhe significativo, contraste e possível tema. Explique por que a elaboração literária modifica a função do relato cotidiano."
      ],
      "warnings": [
        "Crônica não é obrigatoriamente notícia factual ou texto humorístico."
      ],
      "check": [
        "O cotidiano pode funcionar como ponto de partida para questões mais amplas."
      ]
    },
    "Teatro e rubricas": {
      "theory": [
        "Texto dramático organiza ações e falas, frequentemente por diálogos e rubricas. Rubricas indicam elementos de encenação, gestos, espaço, iluminação ou tom, conforme a peça.",
        "O texto dramático organiza conflitos e ações por falas, silêncios, movimentos e indicações de encenação. Rubricas podem orientar espaço, iluminação, gestos, entradas, saídas ou modo de enunciar, conforme as convenções da peça. Elas se distinguem das falas das personagens e podem modificar sua interpretação. Um enunciado aparentemente afirmativo pode adquirir efeito irônico ou hesitante em determinada realização cênica. A leitura do texto permite imaginar possibilidades de representação, mas uma encenação concreta pode realizar escolhas diferentes dentro do projeto dramatúrgico. Nem toda peça exige narrador ou estrutura convencional em atos. A análise precisa relacionar linguagem verbal, ação e recursos cênicos."
      ],
      "worked": [
        "«LIA — Não voltarei. (Fecha a porta lentamente.)» contém fala e rubrica; a ação indicada pode modificar a interpretação do enunciado.",
        "Leia a cena original: 'CLARA — Está tudo bem. (Dobra a carta e evita olhar para Rui.) RUI — Então por que você não respondeu?'. A fala de Clara apresenta tranquilidade, enquanto a rubrica pode sugerir desconforto ou reserva, sem determinar de forma absoluta seu sentimento. A pergunta de Rui estabelece conflito e revela uma informação ainda incompleta. Reescreva a rubrica como '(Sorri e entrega a carta a Rui.)' e observe como a interpretação da fala pode mudar. Identifique falas, ações e informações que permanecem indeterminadas. Explique como a organização cênica produz sentido sem exigir que todo gesto seja traduzido em explicação verbal."
      ],
      "warnings": [
        "Rubricas não são necessariamente falas pronunciadas pelos personagens."
      ],
      "check": [
        "Texto teatral pode ser analisado como escrita e como projeto de representação."
      ]
    },
    "Romantismo": {
      "theory": [
        "Romantismo reúne tendências artísticas que valorizam subjetividade, imaginação, historicidade e, em muitos contextos, identidade nacional. No Brasil, poesia e prosa do século XIX desenvolveram vertentes indianistas, urbanas, regionalistas e sociais.",
        "O Romantismo reúne tendências variadas de valorização da subjetividade, imaginação, liberdade criativa, história e identidade coletiva. No Brasil, parte da produção oitocentista participou da elaboração simbólica da nacionalidade, mobilizando paisagens e personagens idealizadas. O indianismo literário precisa ser distinguido das perspectivas e tradições próprias dos povos indígenas. Vertentes urbanas, regionalistas, ultrarromânticas e sociais exploram temas e procedimentos diferentes. A poesia de denúncia pode utilizar intensa elaboração retórica sem compartilhar todos os motivos da idealização amorosa. A classificação de uma obra exige combinar contexto histórico, gênero, perspectiva e recursos de composição, evitando reduzir o movimento a sentimentalismo genérico."
      ],
      "worked": [
        "A idealização do indígena em parte do indianismo romântico participa da construção de imagens nacionais; deve ser analisada criticamente em relação ao contexto colonial e pós-independência.",
        "Compare o projeto de representação nacional em Iracema, de José de Alencar, com a poesia abolicionista de Castro Alves. A primeira obra articula narrativa amorosa e imagens simbólicas de origem; a segunda mobiliza linguagem poética para denunciar a escravidão. Em um fragmento ultrarromântico, examine como a voz lírica constrói angústia ou desejo, sem identificar automaticamente o eu lírico com o autor. Organize uma comparação por tema, finalidade, tratamento da realidade e recurso formal. Explique por que a idealização indígena em certas obras não representa fielmente toda diversidade indígena e por que a crítica histórica não dispensa a análise literária."
      ],
      "warnings": [
        "Não reduza todo Romantismo a idealização amorosa ou a uma única geração."
      ],
      "check": [
        "Subjetividade e construção da identidade nacional são tendências recorrentes."
      ]
    },
    "Realismo": {
      "theory": [
        "Realismo enfatiza observação crítica de relações sociais, motivações e convenções, frequentemente questionando idealizações românticas. No Brasil, Machado de Assis destaca-se por ironia, experimentação narrativa e análise das relações humanas.",
        "O Realismo oitocentista problematiza idealizações e investiga relações sociais, convenções, interesses e motivações humanas por diferentes estratégias narrativas. No Brasil, a prosa de Machado de Assis frequentemente emprega ironia, reflexão sobre o ato de narrar e instabilidade de perspectiva. A representação crítica não equivale a descrição neutra ou reprodução fotográfica da realidade. Um narrador pode revelar contradições sociais ao tentar justificar seus próprios comportamentos. O Naturalismo compartilha parte dessa atenção, mas utiliza frequentemente pressupostos deterministas históricos e representações de condicionamentos sociais e ambientais. A leitura deve considerar as particularidades da obra e não tratar toda crítica social como característica exclusiva de uma escola."
      ],
      "worked": [
        "Em Memórias Póstumas de Brás Cubas, publicado em livro em 1881, o narrador defunto e a ironia desestabilizam convenções narrativas e avaliações sociais.",
        "Em Memórias Póstumas de Brás Cubas, examine o efeito da condição ficcional de narrador defunto e da reconstrução retrospectiva de experiências. Ao encontrar uma justificativa de Brás Cubas, compare-a com suas ações para avaliar possíveis contradições ou ironia. Em Dom Casmurro, separe suspeitas de Bentinho de informações narrativas que possam sustentá-las; a perspectiva não constitui prova independente. Compare com O Cortiço, em que o espaço coletivo e as relações econômicas organizam parte significativa da narrativa. Identifique diferenças de focalização e procedimento, sem tomar como fatos científicos atuais os pressupostos históricos naturalistas. Fundamente a interpretação em elementos efetivamente presentes no trecho analisado."
      ],
      "warnings": [
        "Realismo não é simples reprodução neutra da realidade, nem se confunde integralmente com Naturalismo."
      ],
      "check": [
        "Narradores realistas podem ser parciais e não confiáveis."
      ]
    },
    "Modernismo brasileiro": {
      "theory": [
        "Modernismo brasileiro reuniu projetos de renovação estética, experimentação formal, crítica cultural e discussão de identidade. A Semana de Arte Moderna de 1922 é marco importante, não origem isolada de toda inovação.",
        "O Modernismo brasileiro compreende projetos heterogêneos de renovação estética, experimentação linguística e revisão crítica das tradições culturais. A Semana de Arte Moderna de 1922 funciona como marco convencional, mas a inovação não se limita ao evento nem se desenvolve de forma uniforme. Na primeira fase, recursos como paródia, oralidade e montagem podem questionar convenções acadêmicas. Nas décadas seguintes, romances sociais e investigações poéticas aprofundam diferentes conflitos e modos de expressão. A apropriação transformadora de influências culturais, presente em projetos antropofágicos, não equivale à rejeição absoluta de referências externas. A análise deve relacionar escolha formal e perspectiva histórica."
      ],
      "worked": [
        "Macunaíma, de Mário de Andrade, publicado em 1928, combina registros linguísticos e referências culturais na construção de uma narrativa que problematiza identidade nacional.",
        "Compare Macunaíma, de Mário de Andrade, com Vidas Secas, de Graciliano Ramos. A primeira obra reelabora repertórios culturais e registros linguísticos em narrativa experimental que problematiza identidade; a segunda aproxima o leitor de experiências de precariedade e relações de poder por outra organização narrativa. Observe que ambas discutem questões brasileiras, mas não utilizam procedimentos idênticos. Na poesia de Oswald de Andrade, investigue como concisão e paródia podem reelaborar materiais históricos. Identifique o recurso formal efetivamente empregado no fragmento e explique sua função. Evite classificar toda ruptura gráfica como modernista ou tratar o movimento como conjunto uniforme de temas e técnicas."
      ],
      "warnings": [
        "Modernismo possui fases, autores e propostas diversas; não significa ausência de técnica ou regras."
      ],
      "check": [
        "A experimentação linguística é uma característica importante de muitas obras modernistas."
      ]
    },
    "Barroco": {
      "theory": [
        "Barroco literário frequentemente explora contrastes, paradoxos, tensão entre valores e elaboração retórica. No contexto colonial brasileiro, poesia de Gregório de Matos e sermões de Antônio Vieira exemplificam diferentes usos da linguagem.",
        "A literatura barroca explora frequentemente tensões entre desejo, valores religiosos, transitoriedade e reflexão sobre a condição humana. A elaboração retórica pode construir contrastes, paradoxos e metáforas, ou organizar argumentos complexos destinados a persuadir. Cultismo e conceptismo são categorias didáticas associadas ao trabalho expressivo e ao encadeamento de ideias, mas podem coexistir em uma mesma composição. No contexto colonial brasileiro, poemas satíricos, líricos e religiosos e sermões desenvolvem finalidades distintas. O contexto ajuda a compreender escolhas temáticas sem determinar mecanicamente cada interpretação. A análise precisa explicar como determinado recurso organiza o conflito ou a argumentação, em vez de apenas enumerar figuras."
      ],
      "worked": [
        "Antíteses entre matéria e espírito ou transitoriedade e eternidade podem organizar conflitos de sentido em textos barrocos.",
        "Considere o exemplo original 'A chama que ilumina o instante consome o próprio tempo'. A associação entre luz, consumo e transitoriedade pode sugerir tensão característica de certas composições barrocas, mas não comprova classificação por si só. Em um poema atribuído a Gregório de Matos, investigue o conflito específico articulado por antíteses e paradoxos. Compare com o Sermão da Sexagésima, de Vieira, observando como a estrutura argumentativa orienta uma reflexão sobre a pregação. Identifique a função de analogias, contrastes e raciocínios em cada gênero. Explique por que a presença de metáfora não é critério suficiente de pertencimento histórico a uma escola."
      ],
      "warnings": [
        "Não classifique qualquer antítese como evidência suficiente de pertencimento ao Barroco."
      ],
      "check": [
        "Cultismo e conceptismo são categorias usadas para analisar tendências retóricas, que podem coexistir."
      ]
    },
    "Arcadismo": {
      "theory": [
        "Arcadismo ou Neoclassicismo valoriza referências clássicas, equilíbrio composicional e convenções pastoris, frequentemente associadas a ideais de simplicidade. No Brasil setecentista, autores como Tomás Antônio Gonzaga e Cláudio Manuel da Costa são referências.",
        "A estética árcade dialoga com referências clássicas, equilíbrio composicional e convenções pastorais. Motivos como locus amoenus e fugere urbem podem apresentar ambientes agradáveis e afastamento da agitação urbana. Essa simplicidade frequentemente resulta de elaboração formal e idealização, não de descrição documental do trabalho rural. No Brasil colonial, referências europeias convivem com circunstâncias e paisagens locais, incluindo o contexto minerador do século XVIII. Alguns autores estiveram ligados à Inconfidência Mineira, mas biografia e composição poética não devem ser confundidas. Uma voz pastoril constitui construção literária e pode expressar afetos e valores sem representar literalmente a vida do escritor."
      ],
      "worked": [
        "A voz pastoril pode idealizar vida campestre e contrastá-la com pressões urbanas, mesmo quando o autor vive em contexto social complexo.",
        "Imagine uma voz poética que convida a pessoa amada a compartilhar tranquilidade em um campo idealizado, contrastado com a agitação urbana. Identifique os motivos pastorais e a oposição de espaços. Compare com uma narrativa rural que descreve exploração econômica: a presença da natureza não implica o mesmo projeto estético. Na leitura de Marília de Dirceu, observe como a voz pastoril organiza expectativas afetivas; em Cláudio Manuel da Costa, investigue a relação entre paisagem local e convenções clássicas. Explique por que o contexto da Inconfidência pode enriquecer a leitura sem transformar todo poema árcade em documento político. Fundamente a interpretação na composição."
      ],
      "warnings": [
        "A paisagem idealizada não deve ser tomada como descrição documental da vida dos autores."
      ],
      "check": [
        "Fugere urbem é tópico associado à valorização do afastamento da vida urbana."
      ]
    },
    "Simbolismo": {
      "theory": [
        "Simbolismo explora sugestão, musicalidade, imagens sensoriais, subjetividade e dimensões não reduzíveis à descrição objetiva. No Brasil, Cruz e Sousa e Alphonsus de Guimaraens são referências.",
        "O Simbolismo privilegia frequentemente sugestão, musicalidade, associações sensoriais e experiências subjetivas ou espirituais. A linguagem pode produzir atmosferas por imagens que não se reduzem a descrição objetiva. Sinestesia aproxima modalidades sensoriais, como som e cor, enquanto recorrências sonoras podem contribuir para ritmo e efeito expressivo. A presença de rima ou métrica não distingue isoladamente o movimento, pois outros projetos poéticos também as utilizam. No Brasil, Cruz e Sousa e Alphonsus de Guimaraens constituem referências importantes, com particularidades próprias. A interpretação deve considerar como a organização de imagens e sons cria relações de sentido, sem atribuir significados simbólicos universais a cada palavra."
      ],
      "worked": [
        "Sinestesias, como «som dourado», aproximam modalidades sensoriais e podem produzir atmosfera sugestiva em contexto poético.",
        "Leia os versos originais 'Um som azul atravessa a névoa / e a noite recolhe suas vozes'. Som azul associa audição e visão, produzindo sinestesia; recolhe suas vozes atribui comportamento figurado à noite. As imagens podem construir atmosfera de suspensão, dependendo do poema, mas não determinam interpretação única. Compare uma descrição objetiva de neblina com a imagem sugestiva. Em um poema de Cruz e Sousa ou Alphonsus de Guimaraens, identifique recorrências sonoras, associações e perspectiva lírica a partir do trecho disponível. Explique a diferença entre descrever um objeto com contornos precisos e sugerir estados de percepção, sem afirmar que todo texto musical seja simbolista."
      ],
      "warnings": [
        "Não interprete símbolo literário como código com significado único e fixo."
      ],
      "check": [
        "Musicalidade e sugestão são procedimentos recorrentes do Simbolismo."
      ]
    },
    "Intertextualidade": {
      "theory": [
        "Intertextualidade estabelece relações entre textos por citação, alusão, paródia, reescrita e outras formas. A relação pode modificar sentidos do texto anterior ou produzir novas perspectivas.",
        "A intertextualidade envolve relações entre textos que podem ocorrer por citação, alusão, paródia, adaptação ou reescrita. O texto posterior pode recuperar uma estrutura conhecida, alterar sua perspectiva, contestar valores ou produzir humor pela transformação do modelo. A identificação depende de marcas textuais e conhecimentos pertinentes; mera coincidência de tema não prova relação direta. Uma citação explícita apresenta indicação reconhecível da fonte, enquanto uma alusão pode exigir inferência. Na paródia, a transformação pode produzir distanciamento crítico ou efeito cômico, conforme o contexto. A leitura deve considerar simultaneamente o texto retomado e o novo funcionamento da passagem, sem reduzir a obra a imitação."
      ],
      "worked": [
        "Uma narrativa que reconta um mito pela perspectiva de personagem secundária dialoga com a tradição anterior e pode questionar seus valores.",
        "Imagine uma narrativa que reconta um conto tradicional pela perspectiva de uma personagem secundária. Ao alterar quem narra, a nova versão pode tornar visíveis motivações e conflitos antes pouco desenvolvidos. Compare com uma reprodução fiel do enredo e com uma paródia que modifica expectativas de final. Identifique elementos reconhecíveis do modelo e mudanças específicas, como voz, espaço ou desfecho. Se houver apenas semelhança temática, trate a relação como hipótese até encontrar evidência adicional. Explique como a transformação produz novo sentido e por que reconhecer a referência não basta: é necessário analisar o que o novo texto faz com o material retomado."
      ],
      "warnings": [
        "Semelhança temática isolada não prova relação intertextual específica."
      ],
      "check": [
        "Paródia pode transformar criticamente um modelo reconhecível."
      ]
    },
    "Análise de personagem": {
      "theory": [
        "Analisar personagem envolve investigar ações, falas, desejos, relações, transformações e modo como é apresentada pelo narrador ou por outras vozes. Distinga descrição explícita de caracterização inferida.",
        "A caracterização de personagens decorre de informações explícitas e inferências sustentadas por ações, falas, relações, descrições e escolhas narrativas. Uma figura pode apresentar contradições, mudar ao longo da história ou ser avaliada de maneiras distintas por outras personagens. A perspectiva de quem narra influencia o acesso à sua interioridade e a confiabilidade das informações. Não se deve deduzir traços permanentes a partir de um único gesto sem considerar o contexto. Personagens podem desempenhar funções na organização do conflito, mas essa função não esgota sua complexidade. A análise deve relacionar evidências, transformação e posição na narrativa, preservando incertezas quando o texto não esclarece motivações."
      ],
      "worked": [
        "Uma personagem que promete ajudar e repetidamente abandona compromissos pode ser caracterizada pela contradição entre fala e ação, se o texto sustentar a leitura.",
        "Leia o fragmento fictício: 'Rui prometeu ajudar Clara. No dia combinado, não apareceu. Na semana seguinte, deixou sobre a mesa um envelope com os documentos de que ela precisava'. Há contraste entre promessa, ausência e ação posterior. É possível interpretar comportamento ambivalente, mas o texto não informa a causa da ausência nem permite afirmar intenção de prejudicar Clara. Compare a caracterização feita por uma personagem que o considera irresponsável com a sequência de ações narradas. Identifique informações explícitas, inferências plausíveis e lacunas. Explique como novas informações poderiam modificar a avaliação inicial e por que uma análise literária precisa distinguir comportamento observado de julgamento sobre a personagem."
      ],
      "warnings": [
        "Evite diagnóstico psicológico ou julgamento absoluto baseado em um detalhe isolado."
      ],
      "check": [
        "Personagens podem revelar contradições e mudar ao longo da narrativa."
      ]
    }
  },
  "Ortografia": {
    "Letras, fonemas e grafia": {
      "theory": [
        "A ortografia estabelece convenções para representar palavras na escrita. Fonemas distinguem significados, mas não correspondem necessariamente a uma única letra: o som /z/ aparece em casa, exame e zelo.",
        "A família lexical ajuda a reconhecer regularidades: belo e beleza compartilham uma base, embora a formação do substantivo acrescente o sufixo -eza. A pronúncia regional não altera por si só a grafia normativa.",
        "Na revisão, identifique a palavra pelo sentido, compare formas da mesma família e consulte um dicionário quando a regra não for suficiente. Esse procedimento é especialmente útil para homófonos.",
        "Distinguir letra e fonema exige observar o funcionamento contrastivo da língua. Em pato e bato, a troca do primeiro som modifica o significado; por isso, /p/ e /b/ são fonemas diferentes. Já as diversas pronúncias do R em final de sílaba não necessariamente criam palavras novas. A escrita ortográfica mantém uma convenção compartilhada, embora os falantes realizem os sons de formas diferentes. Em exercícios escolares, represente fonemas entre barras e letras pela sua grafia. Observe ainda que o número de letras pode ser maior ou menor que o número de fonemas: em chave, CH representa um som; em táxi, X costuma representar dois, /k/ e /s/."
      ],
      "worked": [
        "Em 'O exame foi marcado', escrevemos exame com X, apesar do som /z/.",
        "Em 'A sessão começou', sessão significa reunião; seção indica divisão e cessão indica transferência.",
        "Compare os avisos 'A seção de atendimento mudou de sala' e 'A sessão de cinema mudou de horário'. Identifique primeiro o referente: uma divisão administrativa ou um evento com duração definida. Em seguida, escolha a grafia correspondente e justifique por que cessão seria inadequada em ambos os avisos. Em uma atividade de revisão, registre também um exemplo de cessão, como a transferência de direitos autorais. A comparação contextual mostra que memorizar a pronúncia isolada não resolve a dúvida."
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
        "Sufixos também oferecem pistas: -ez e -eza formam substantivos abstratos como timidez e beleza; -oso e -osa aparecem em adjetivos como cuidadoso.",
        "O som /s/ pode ser escrito de diversas maneiras; a distribuição depende da posição e da tradição lexical. Em cedo e cidade, C precede E e I; em laço e açúcar, Ç precede O e U. Já SS ocorre entre vogais, como em pressa e assunto. O S inicial de sapato representa /s/, mas o de casa representa /z/ em pronúncias usuais. A oposição gráfica entre coser (costurar) e cozer (cozinhar) também exige reconhecer o significado. Nem toda palavra pode ser resolvida por regra posicional: é importante estudar famílias lexicais e sufixos, além de consultar fontes de referência quando necessário."
      ],
      "worked": [
        "Passar mantém SS entre vogais para representar /s/.",
        "Açúcar exige Ç antes de U; em açucareiro, a mesma base preserva a cedilha.",
        "Revise a frase 'A timides do aluno não impediu sua participação na discução'. Timidez termina em -ez, sufixo que forma substantivo abstrato a partir de tímido. Discussão tem SS após vogal e conserva uma relação lexical com discutir, embora a forma derivada apresente mudança na base. A versão correta é 'A timidez do aluno não impediu sua participação na discussão'. Compare ainda beleza, beleza natural e belo; o sufixo -eza indica qualidade. A correção é explicada por padrões de formação e não apenas pela sonoridade."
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
        "Observe a classe gramatical para distinguir palavras de som semelhante: viagem é substantivo; viajem é forma verbal. A posição sintática esclarece a escolha.",
        "Em palavras como gelo e jeito, G e J representam o mesmo fonema diante de determinadas vogais, mas não são livremente intercambiáveis. Diante de A, O e U, G normalmente representa /g/, como em gato, gota e gula. Para manter esse som antes de E e I, pode-se empregar GU, como em guerra e guitarra. A formação de derivados ajuda a orientar a escrita: laranja gera laranjeira, e loja gera lojista. Algumas alterações de letras também decorrem da necessidade de preservar o som nas flexões, como dirigir e dirijo. Não se deve tomar a forma de uma única flexão como regra absoluta para todas as palavras."
      ],
      "worked": [
        "'A viagem terminou': o artigo indica substantivo.",
        "'Espero que eles viajem': a oração exige verbo no subjuntivo.",
        "Analise 'A gerente pediu que os funcionários organizassem a bagagem antes que viajassem'. Gerente e bagagem têm G; viajassem deriva de viajar e mantém J. Agora transforme a frase em uma instrução no presente: 'A gerente pede que os funcionários organizem a bagagem antes que viajem'. A palavra viajem continua sendo verbo, apesar da semelhança sonora com viagem. Em 'A viagem foi adiada', a presença de artigo e a possibilidade de pluralizar para viagens confirmam a função substantiva. A análise morfológica oferece evidência para a escolha da grafia."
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
        "A comparação com palavras da mesma família e a consulta ao dicionário são estratégias mais seguras do que criar regras absolutas.",
        "A letra X pode ter valor de /ʃ/ em xícara, de /z/ em exame, de /s/ em próximo e de /ks/ em táxi, segundo a análise escolar usual. Já CH representa geralmente /ʃ/ em palavras como chave e chuva. Após ditongo, encontra-se frequentemente X, como em faixa, ameixa e trouxa. Essa tendência não é uma regra universal: recauchutar, por exemplo, relaciona-se a caucho e preserva CH. Também se encontra X após a sequência inicial en em enxame e enxugar, mas derivados de palavras com CH, como encharcar, podem conservar essa grafia. O estudo de famílias de palavras permite reconhecer limites das generalizações."
      ],
      "worked": [
        "Chuva e chuveiro preservam CH.",
        "Peixe e peixaria preservam X.",
        "Em uma revisão de texto, compare 'A chuva encharcou o chão' com 'O funcionário enxugou a mesa'. Encharcou relaciona-se a charco, portanto conserva CH; enxugou pertence à família de enxugar. Em seguida, examine 'A faixa estava junto à caixa': ambas as palavras apresentam X depois de ditongo, mas a regra não autoriza alterar recauchutar para uma forma com X. Elabore um pequeno glossário com chave, enxame, caixa, chuva e táxi, registrando a grafia e a realização do X ou CH. A tarefa distingue memória visual, regularidades e análise dos sons."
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
        "A grafia com H pode decorrer da tradição ortográfica; não se deve eliminar uma letra apenas por ela não possuir som isolado.",
        "Na ortografia portuguesa, H inicial permanece em palavras como hábito, história e humano por convenção histórica. Ao contar fonemas, não se atribui a ele um som independente nesses casos. Nas sequências CH, LH e NH, o H participa de um dígrafo: as duas letras representam uma unidade consonantal. Existem também dígrafos como RR, SS e, em certos contextos, GU e QU, quando o U não é pronunciado. Em guerra, GU representa /g/; em água, a sequência inclui a realização de U. Logo, a identificação depende da pronúncia e da função das letras. Encontros consonantais, como PL em planta, conservam dois sons consonantais."
      ],
      "worked": [
        "Hoje tem quatro letras e, na análise escolar usual, três fonemas.",
        "Chave contém CH como dígrafo; prato contém PR como encontro consonantal.",
        "Faça a análise de 'filho', 'ninho' e 'prato'. Filho possui cinco letras e quatro fonemas na análise escolar usual, pois LH forma um dígrafo. Ninho também possui cinco letras e quatro fonemas, com NH representando um só som. Prato apresenta cinco letras e cinco fonemas, porque P e R correspondem a dois sons distintos. Compare ainda 'hora' e 'ora': ambas podem ter a mesma pronúncia, mas a primeira pode indicar unidade de tempo, e a segunda pode desempenhar diferentes funções discursivas. Use frases completas para decidir a grafia e não elimine H por ausência de som."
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
        "Após certas consoantes, como em honra, o R pode ter valor forte sem duplicação. A grafia segue a posição e a estrutura da palavra.",
        "A oposição entre R simples intervocálico e RR ajuda a distinguir palavras como muro e murro, caro e carro, fora e forra. No início da palavra, usa-se apenas R, como em rua e roupa. Após determinadas consoantes, também se emprega R simples, como em honra e genro. Em palavras formadas por prefixação, pode ser necessário duplicar R quando o resultado coloca o som forte entre vogais: antirracismo e autorretrato ilustram esse padrão. O R em final de sílaba admite grande diversidade de pronúncia regional, sem que isso implique alteração da grafia. Convém separar a descrição dos sons da convenção escrita."
      ],
      "worked": [
        "Caro e carro distinguem significados pela oposição entre R e RR.",
        "Rato inicia com R simples, embora o som seja forte.",
        "Observe 'O rapaz comprou um carro caro'. Em carro, RR marca o som forte entre vogais; em caro, o R simples marca a realização fraca usual. Trocar as grafias muda o significado e torna a frase incoerente. Em seguida, forme autorretrato a partir de auto e retrato: a duplicação preserva a representação do R forte entre vogais, sem hífen. Compare com um substantivo simples como retrato, que inicia por R único. Ao corrigir um texto, examine a posição do R, a formação da palavra e o sentido pretendido. A pronúncia regional não deve ser tratada como erro de fala."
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
        "Porquê é substantivo e admite determinantes e plural: o porquê, os porquês. A escolha depende da função sintática, não apenas da presença de interrogação.",
        "As quatro formas podem ser distinguidas pela função que desempenham. Por que reúne preposição e pronome interrogativo em perguntas diretas ou indiretas; também pode reunir preposição e relativo, equivalendo a pelo qual, pela qual e suas flexões. Porque funciona como conjunção causal ou explicativa, conforme a relação entre as orações. Por quê aparece quando o elemento interrogativo se torna tônico no final da unidade, como em uma pergunta isolada. Porquê funciona como substantivo masculino, pode receber artigo, adjetivo ou outro determinante e admite plural. Testes de substituição ajudam, mas devem respeitar a construção completa e o sentido."
      ],
      "worked": [
        "'Não sei por que saiu': interrogativa indireta.",
        "'Explique o porquê da ausência': substantivo determinado pelo artigo.",
        "Considere o diálogo: 'Por que você saiu?' — 'Saí porque precisava estudar.' — 'Precisava estudar por quê?' — 'Ainda não expliquei o porquê.' Na primeira frase, há uma interrogação sobre motivo. Na segunda, a conjunção introduz uma causa. Na terceira, a expressão interrogativa encerra a unidade e recebe acento. Na quarta, o artigo o determina um substantivo. Em 'A razão por que lutei foi justa', por que equivale a pela qual e tem valor relativo. Resolva cada ocorrência separadamente; uma mesma passagem pode empregar mais de uma das quatro formas corretamente."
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
        "A substituição por bom, bem ou porém ajuda a reconhecer a função da palavra sem depender apenas do som.",
        "Mau apresenta flexões de gênero e número, como má, maus e más, e caracteriza um substantivo. Mal pode modificar um verbo, como em dormiu mal; também pode ser substantivo, como em combater o mal, ou conjunção temporal, como em mal chegou, começou a chover. O teste bom/bem é útil quando há oposição de qualidade ou modo. Mas introduz uma relação adversativa e frequentemente pode ser substituído por porém, com os ajustes necessários de pontuação. Mais indica acréscimo, intensidade ou comparação, como em mais livros, mais cedo e mais alto. A posição sintática auxilia a distinguir palavras de pronúncia próxima."
      ],
      "worked": [
        "'Má decisão' é o feminino de mau; 'decidiu mal' modifica o verbo.",
        "'Estudou mais, mas não terminou': quantidade e contraste aparecem juntos.",
        "Revise 'O mau atendimento deixou o cliente mal, mais ele pediu mas informações'. Mau qualifica atendimento e pode ser substituído por bom. Mal descreve o estado do cliente e contrasta com bem. Depois da vírgula, o sentido de oposição exige mas; diante de informações, a ideia de quantidade exige mais. A frase corrigida é 'O mau atendimento deixou o cliente mal, mas ele pediu mais informações'. Compare com 'Mal chegou, recebeu a notícia', em que mal significa aproximadamente assim que. Nesse contexto, a substituição por bem não funciona porque se trata de outra função da palavra."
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
        "Registre a forma original, a correção e sua justificativa. Isso transforma a revisão em aprendizagem e evita alterações desnecessárias de estilo.",
        "Uma revisão eficiente distingue problemas ortográficos de problemas de concordância, regência, pontuação e clareza. Comece lendo o texto integralmente para identificar sua finalidade e seu público. Em uma segunda leitura, marque palavras que apresentam dúvida de grafia; compare o sentido, a classe gramatical e as famílias lexicais. Consulte um dicionário atualizado quando não houver regra suficientemente segura. Em seguida, examine a estrutura das frases e só então aplique correções. A última etapa é reler a versão modificada para verificar se nenhum sentido foi alterado. Ferramentas automáticas podem apontar possibilidades, mas não substituem a análise contextual de palavras homófonas."
      ],
      "worked": [
        "'Espero que eles viagem cedo' torna-se 'Espero que eles viajem cedo', pois a palavra é verbo.",
        "'O aluno passou mau' torna-se 'O aluno passou mal', pois mal se opõe a bem.",
        "Texto para revisão: 'Não sei porque a sessão de compras pediu que os funcionários viagem amanhã. O relatório ficou mau organizado, mais ainda pode ser revisto.' A correção é 'Não sei por que a seção de compras pediu que os funcionários viajem amanhã. O relatório ficou mal organizado, mas ainda pode ser revisto.' Por que introduz interrogativa indireta; seção indica departamento; viajem é flexão de viajar; mal modifica organizado; mas estabelece contraste. Registre cada alteração em uma tabela com forma original, forma corrigida e justificativa. Assim, a revisão se torna uma atividade de aprendizagem, não uma substituição mecânica."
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
        "Justifique cada correção com uma regra ou com a função da palavra. Quando não houver regra produtiva, confirme a grafia em fonte lexical confiável.",
        "Uma questão integrada pode combinar representação de fonemas, escolha entre homófonos, formação de palavras e identificação de classes gramaticais. Para resolvê-la, leia inicialmente o trecho sem corrigir nada e identifique sua mensagem. Depois, localize expressões interrogativas, causais ou adversativas, verbos flexionados e palavras que nomeiam objetos ou ideias. Aplique testes de substituição para por que, mal e mas quando forem adequados; examine famílias lexicais para G, J, X e CH. Por último, confirme a grafia das palavras que não obedecem a uma regularidade produtiva. Em alternativas de múltipla escolha, uma única inadequação pode invalidar a opção inteira."
      ],
      "worked": [
        "'Não sei por que ele passou mal': interrogativa indireta e advérbio.",
        "'A viagem foi boa, mas cansativa': substantivo com G e conjunção adversativa.",
        "Resolva: 'O diretor explicou o ___ da mudança: a ___ de treinamento foi adiada ___ os instrutores ainda estavam em ___. A equipe queria ___ tempo, ___ aceitou o novo horário.' Resposta: porquê, sessão, porque, viagem, mais, mas. O artigo determina o substantivo porquê; sessão designa o encontro de treinamento; porque introduz a causa; viagem nomeia o deslocamento; mais expressa quantidade; mas introduz oposição. Agora compare com 'Os instrutores esperam que os alunos viajem amanhã': viajem é verbo. Justifique cada escolha antes de consultar o gabarito e crie uma frase nova com seção e cessão para consolidar a distinção."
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
        "Para classificar uma palavra, pronuncie-a naturalmente, separe suas sílabas e conte a posição tônica a partir do final. Só depois aplique a regra ortográfica.",
        "A tonicidade lexical não depende de elevar artificialmente a voz: ela organiza a percepção da palavra em relação às sílabas vizinhas. Compare sábia, sabia e sabiá. A primeira palavra pode indicar uma mulher dotada de sabedoria; a segunda é uma forma do verbo saber; a terceira nomeia uma ave. A mudança de posição do destaque sonoro ajuda a distinguir essas formas. Em palavras monossilábicas, por sua vez, convém distinguir autonomia tônica e dependência de outra palavra na cadeia da fala. Artigos e certas preposições costumam ser átonos, sem que isso signifique que deixem de possuir vogais."
      ],
      "worked": [
        "Ca-fé: última sílaba tônica, oxítona.",
        "Ca-dei-ra: penúltima sílaba tônica, paroxítona.",
        "Leia a frase 'O médico afirmou que a paciente sabia identificar o canto do sabiá'. Separe médico em mé-di-co e identifique a antepenúltima sílaba; sabia em sa-bi-a e identifique a penúltima; sabiá em sa-bi-á e identifique a última. Compare com 'A sábia explicou o fenômeno', em que a tonicidade recai em sá na divisão escolar sá-bia. Registre a categoria de cada palavra antes de examinar a regra gráfica. Essa ordem impede que a classificação seja deduzida exclusivamente pela presença de um sinal escrito. Em seguida, procure uma palavra sem acento de cada classe possível."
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
        "O acento agudo ou circunflexo pode distinguir timbres vocálicos, como em café e avô. A escolha depende da pronúncia lexical consagrada.",
        "Na aplicação da regra geral, o segmento final deve ser examinado depois da identificação da sílaba tônica. Café, cafés, avó, avós, cajá, cajás, armazém e parabéns ilustram terminações que recebem acento nessa classe. Já funil, rapaz, hotel e abacaxi não o recebem pela regra geral. As palavras também podem receber acento por uma regra independente da terminação, como país e baú, nas quais há hiato com vogal tônica. Herói e chapéu ilustram ditongos abertos. É necessário diferenciar a justificativa pela terminação da justificativa pela estrutura vocálica. A presença de s no plural não elimina automaticamente o acento que a norma exige."
      ],
      "worked": [
        "Sofá recebe acento por terminar em a tônico.",
        "Também recebe acento por ser oxítona terminada em em; papel não recebe pela regra geral.",
        "Corrija o aviso 'O armazem vende cafe, caju, aneis e pasteis'. Escreva 'O armazém vende café, caju, anéis e pastéis'. Armazém tem tonicidade final e termina em em; café termina em e tônico; caju não se enquadra na regra geral de terminação. Anéis e pastéis apresentam ditongo aberto na última sílaba. Compare com anel, que termina em l e não recebe acento. Para verificar a análise, pronuncie as formas singular e plural, faça a divisão silábica e indique separadamente o motivo de cada acento. A correção não se resume a acentuar palavras cujo final soa forte."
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
        "A classificação depende da pronúncia e da divisão silábica. Compare palavras semelhantes para perceber como a terminação modifica a necessidade do acento.",
        "A regra das paroxítonas não deve ser interpretada como simples inversão de todas as regras das oxítonas. A terminação importa, mas existem tratamentos próprios para hiatos e ditongos. Exemplos como hífen, caráter, lápis, vírus, álbum, órfã e órgão ilustram diferentes finais acentuados. Em palavras como mesa, parede e livro, a terminação coincide com um padrão frequente de paroxítonas não acentuadas. Ideia e jiboia não recebem o antigo acento sobre o ditongo aberto, de acordo com a norma vigente. A análise escolar pode classificar palavras terminadas em certas sequências vocálicas como paroxítonas terminadas em ditongo ou proparoxítonas aparentes."
      ],
      "worked": [
        "Fácil termina em l e recebe acento; casa termina em a e não recebe.",
        "Tórax termina em x; júri termina em i.",
        "Revise 'O album contem uma imagem facil de reconhecer e uma ideia original'. A versão correta é 'O álbum contém uma imagem fácil de reconhecer e uma ideia original'. Álbum é paroxítona terminada em um; fácil é paroxítona terminada em l. Contém, embora esteja no mesmo trecho, é oxítona e segue outra regra. Ideia permanece sem acento pelo tratamento atual do ditongo aberto em paroxítona. Compare álbum e álbuns: ambos mantêm acento. Crie uma tabela com a palavra, a divisão silábica, a posição tônica, a terminação e a justificativa. Assim, fica evidente por que as quatro palavras exigem decisões distintas."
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
        "A posição do acento pode alterar a classe ou o significado de uma palavra. A leitura contextual ajuda a distinguir formas como público e publico.",
        "Uma palavra é proparoxítona quando a terceira sílaba contada a partir do fim é tônica. Em te-le-fô-ni-co, por exemplo, o destaque recai em fô, antes das sílabas ni e co. A regra geral determina a acentuação de todas as proparoxítonas, independentemente de terminarem em vogal ou consoante. A escolha entre agudo e circunflexo segue a grafia consagrada e a qualidade da vogal. Há ainda casos de sequências vocálicas finais que admitem análise como proparoxítonas aparentes, sem que a grafia acentuada mude. Diferencie a regra ortográfica da classificação fonética, sobretudo quando o material didático adota uma divisão silábica específica."
      ],
      "worked": [
        "Mú-si-ca: tonicidade na antepenúltima sílaba.",
        "Pú-bli-co é substantivo ou adjetivo; pu-bli-co pode ser verbo.",
        "Considere 'O publico leu o relatório técnico sobre o transito'. A correção depende da função de cada palavra. Em 'O público leu', público é substantivo proparoxítono; em 'Eu publico notícias', publico é verbo paroxítono. Técnico é proparoxítona, assim como trânsito quando designa circulação. Em 'Eu transito pela cidade', transito é verbo sem acento gráfico. Compare também número e numero, distinguindo o substantivo da forma verbal de numerar. A atividade consiste em produzir pares de frases, pronunciar as formas e localizar a tonicidade. O significado confirma a leitura adequada antes da aplicação da regra de acentuação."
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
        "A função sintática ajuda a distinguir formas de grafia semelhante, como de, preposição, e dê, forma verbal.",
        "A análise dos monossílabos exige distinguir uma palavra de uma sílaba isolada dentro de outra palavra. Um monossílabo tônico possui destaque prosódico próprio; palavras funcionais como me, te e se normalmente se apoiam prosodicamente em outra palavra. A regra geral acentua monossílabos tônicos terminados em a, e e o, seguidos ou não de s, como má, pás, mês e nós. Ditongos abertos em céu, réis e dói também recebem acento segundo sua regra específica. Por outro lado, luz, paz, vez e flor não recebem acento pela regra de terminação. Formas verbais e pronomes exigem atenção ao significado e à função sintática."
      ],
      "worked": [
        "Pá, pé e pó recebem acento.",
        "'Espero que ele dê notícias': dê é forma do verbo dar; de em 'casa de pedra' é preposição.",
        "Compare 'De manhã, espero que você dê notícias de nós' e 'Nos avisaram cedo'. Na primeira frase, de funciona como preposição sem acento; dê é forma tônica do verbo dar; nós é pronome pessoal tônico. Na segunda, nos é pronome oblíquo átono, normalmente ligado ao verbo. Em 'Ele pôs o livro sobre a mesa', pôs é monossílabo tônico terminado em os, com circunflexo. Em 'O sol apareceu', sol não recebe acento, embora seja tônico. Justifique cada forma pela combinação entre autonomia prosódica, terminação e função gramatical. Não se deve utilizar o comprimento da palavra como único critério."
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
        "A posição da sílaba tônica é decisiva: a mesma sequência de letras pode receber tratamento diferente em palavras distintas.",
        "Um ditongo reúne uma vogal e uma semivogal dentro da mesma sílaba; a abertura da vogal nuclear é uma propriedade da pronúncia. Na norma atual, os ditongos abertos éi, éu e ói são acentuados em palavras oxítonas e monossílabos tônicos nos casos previstos. Em paroxítonas, os antigos acentos de ei e oi abertos foram retirados, como em plateia, estreia, geleia e boia. A mudança gráfica não exige modificar a pronúncia da palavra. Convém não confundir esse fenômeno com o hiato de saída ou com a regra geral de uma paroxítona terminada em ditongo, como história. Cada acento deve ser explicado pela estrutura pertinente."
      ],
      "worked": [
        "Herói é oxítona e conserva o acento; heroico é paroxítona e não o recebe.",
        "Anéis recebe acento; assembleia não.",
        "Revise o cartaz 'A estréia da peça reuniu uma platéia animada, com herois e chapéus no cenário'. A grafia vigente é 'A estreia da peça reuniu uma plateia animada, com heróis e chapéus no cenário'. Estreia e plateia são paroxítonas e perderam o antigo acento no ditongo aberto ei; heróis e chapéus são oxítonas e conservam o acento. Compare heroico com herói e assembleia com anéis. Registre a posição tônica e observe que as sequências semelhantes não são tratadas da mesma forma em todas as palavras. Uma atividade complementar consiste em atualizar um trecho antigo sem alterar as marcas que continuam obrigatórias."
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
        "A divisão silábica permite distinguir hiato de ditongo e evita aplicar a regra a vogais que não estão em posição tônica.",
        "O hiato apresenta dois núcleos vocálicos em sílabas distintas. A regra de acentuação do i e do u tônicos aplica-se quando esses sons são precedidos de vogal com a qual não formam ditongo e constituem sílaba sozinhos ou seguidos de s, observadas as exceções. Em saída, baú, juízes e saúde, a estrutura justifica o acento. Em juiz, o i está acompanhado de z na sílaba e não recebe acento por essa regra. Em rainha, o encontro com nh impede o acento previsto para outros hiatos. A norma atual também trata de modo específico i e u tônicos após ditongo em paroxítonas; por isso, feiura não se acentua."
      ],
      "worked": [
        "Sa-ú-de e pa-ís recebem acento.",
        "Ra-i-nha não recebe acento antes de nh; feiura não recebe pela regra atual após ditongo.",
        "Analise juiz e juízes: na forma singular ju-iz, o i tônico é acompanhado de z; na forma plural ju-í-zes, o i passa a constituir sílaba sozinho, justificando o acento. Compare ainda bai-u-ca, cuja grafia atual é baiuca sem acento, com Pi-au-í, que conserva o acento no i tônico final. Em saúde, sa-ú-de separa as vogais a e u; em saudade, sau-da-de apresenta ditongo na primeira sílaba. Em uma questão de prova, escreva a divisão silábica antes de julgar a grafia. Identificar somente duas vogais consecutivas não basta para concluir que há hiato acentuado."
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
        "O Acordo Ortográfico suprimiu diversos acentos antigos, como o de pára. O contexto passa a distinguir essas formas.",
        "Os acentos diferenciais conservados na norma atual possuem funções específicas. Pôde é a terceira pessoa do singular do pretérito perfeito do verbo poder; pode corresponde ao presente do indicativo. Pôr é infinitivo verbal e por pode ser preposição. A distinção entre tem e têm, vem e vêm indica número do sujeito; nos derivados, aparecem mantém e mantêm, intervém e intervêm, conforme a concordância. A grafia fôrma é facultativa quando usada para distinguir o recipiente ou molde de forma. Antigas distinções como pára e para deixaram de exigir acento. A interpretação do contexto tornou-se indispensável nesses casos."
      ],
      "worked": [
        "Ontem ela pôde viajar; hoje ela pode viajar.",
        "Ele tem livros; eles têm livros.",
        "Complete o relato 'Ontem a diretora não ___ assinar o documento; hoje ela ___ fazê-lo. Os coordenadores ___ as cópias e ___ à reunião'. As respostas são pôde, pode, têm e vêm. A referência temporal ontem determina o pretérito, enquanto hoje determina o presente. Coordenadores é sujeito plural, exigindo as marcas de plural dos verbos ter e vir. Em 'Vou pôr os arquivos por ordem', o primeiro termo é verbo e o segundo é preposição. Compare ainda 'Ele mantém a rotina' e 'Eles mantêm a rotina'. A justificativa deve mencionar tempo verbal, classe gramatical ou concordância, conforme cada caso."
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
        "Na revisão de materiais antigos, compare a grafia com a norma vigente e preserve os acentos que continuam obrigatórios, como em pôde e herói.",
        "A atualização ortográfica deve ser seletiva: o acordo alterou determinadas convenções, não toda a lógica de acentuação do português. Paroxítonas com ditongos abertos ei e oi perderam o acento correspondente, como ideia e joia. Sequências oo e ee em formas como voo, enjoo, leem e veem também deixaram de apresentar os antigos circunflexos. Mantêm-se a acentuação de proparoxítonas, as regras pertinentes de oxítonas, os hiatos previstos e os diferenciais obrigatórios como pôr e pôde. O trema foi suprimido em palavras portuguesas como frequência, sem eliminar a pronúncia do u quando ela ocorre; permanece em certos nomes próprios estrangeiros e seus derivados."
      ],
      "worked": [
        "Vôo passou a voo; crêem passou a creem.",
        "Idéia passou a ideia, mas céu permanece céu.",
        "Atualize o texto 'A assembléia crê que o vôo será tranquilo, mas o piloto não pôde confirmar o horário'. A versão vigente é 'A assembleia crê que o voo será tranquilo, mas o piloto não pôde confirmar o horário'. Assembleia perdeu o acento do ditongo aberto em paroxítona; voo perdeu o circunflexo sobre a sequência oo. Crê permanece acentuado como monossílabo tônico, e pôde distingue o pretérito de pode. Compare crê com creem, que não recebe o antigo circunflexo. Ao revisar um documento antigo, registre quais alterações decorrem do acordo e quais seriam simples correções de erros já existentes."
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
        "A comparação entre palavras próximas permite verificar se a regra foi compreendida em vez de apenas memorizada. Revise também a função gramatical quando houver formas homógrafas.",
        "Um roteiro de resolução reúne quatro etapas: pronunciar a palavra em seu contexto, localizar a sílaba tônica, verificar a estrutura e aplicar a norma específica. A terminação explica muitos casos, mas não substitui a análise dos ditongos e hiatos. Palavras homógrafas ou próximas, como público e publico, requerem reconhecimento da função gramatical. Formas de ter e vir pedem identificação do sujeito. Um texto antigo pode trazer acentos hoje suprimidos sem que a palavra tenha mudado de pronúncia. Em questões com alternativas, compare cada justificativa com a regra efetivamente aplicável; a conclusão correta acompanhada de uma regra incorreta também constitui erro de análise."
      ],
      "worked": [
        "Médico é proparoxítona; país recebe acento por hiato; herói por ditongo aberto em oxítona.",
        "Fácil é paroxítona terminada em l; café é oxítona terminada em e.",
        "Revise 'Ontem os alunos não puderam explicar porque o heroi tinha uma ideia tão util; hoje eles tem a resposta'. Uma versão adequada é 'Ontem os alunos não puderam explicar por que o herói tinha uma ideia tão útil; hoje eles têm a resposta'. Herói tem ditongo aberto em oxítona; ideia permanece sem acento; útil é paroxítona terminada em l; têm concorda com o sujeito plural. Por que é uma questão de grafia associada à interrogativa indireta, não de acentuação tônica. Compare ainda país, pais e páis: país tem hiato, pais tem ditongo e páis não é a grafia dessas palavras. Separe as justificativas para não misturar regras."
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
        "Para analisar uma palavra, identifique sua pronúncia e compare os segmentos sonoros com a grafia, considerando as convenções da análise escolar e a variação regional.",
        "A fonética descreve propriedades físicas e articulatórias dos sons; a fonologia investiga como esses sons se organizam e distinguem significados dentro de uma língua. O par faca e vaca mostra que a oposição entre /f/ e /v/ é contrastiva. Sons diferentes também podem representar variantes de uma mesma unidade fonológica, conforme a variedade regional. A escrita, por outro lado, emprega um sistema convencional de letras. Em hora, o h inicial não corresponde a fonema independente; em massa, ss representa uma única unidade consonantal. Na contagem escolar, considere a pronúncia indicada, pois certas realizações regionais e convenções analíticas podem modificar a segmentação."
      ],
      "worked": [
        "Chave possui cinco letras e quatro fonemas na análise usual.",
        "Táxi possui quatro letras e cinco fonemas, pois X representa /ks/.",
        "Compare pato, bato e mato, alterando o segmento inicial e mantendo o restante da palavra. Cada troca resulta em outro significado, evidenciando unidades contrastivas. Depois compare chuva e chave: ambas apresentam ch como duas letras associadas a um fonema consonantal. Chuva tem cinco letras e quatro fonemas na análise escolar usual; chave apresenta a mesma relação. Em fixo, x costuma representar /ks/, de modo que a palavra possui quatro letras e cinco fonemas. Finalmente, anote uma diferença de pronúncia regional de uma palavra conhecida sem tratá-la automaticamente como diferença de significado. O exercício separa contraste fonológico, variação sonora e grafia."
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
        "A análise depende da realização sonora, e não apenas da presença de duas letras consecutivas. Em palavras como água, o U é pronunciado.",
        "Os dígrafos são definidos pela correspondência entre uma sequência de duas letras e uma unidade sonora na análise adotada. Ch, lh e nh são frequentes em palavras como chave, folha e banho. Rr e ss representam sons consonantais entre vogais, como em carro e massa. Qu e gu exigem atenção à pronúncia do u: em quilo e guitarra, ele não é pronunciado, enquanto em quarto e aguentar há realização do u. O estudo dos dígrafos consonantais não deve ser confundido com o tratamento escolar dos dígrafos vocálicos associados à nasalização. A separação gráfica de rr e ss em sílabas não significa que representem dois fonemas."
      ],
      "worked": [
        "Chuva contém CH; palha contém LH.",
        "Queijo contém QU com U não pronunciado; quase não apresenta esse dígrafo.",
        "Faça uma tabela para guerra, palha, passo e quase. Guerra apresenta gu com u não pronunciado e rr, ambos dígrafos; palha apresenta lh; passo apresenta ss. Em quase, o u participa da realização sonora, por isso a sequência qu não corresponde a um único fonema consonantal na análise escolar usual. Compare ainda massa, separada mas-sa, com malha, separada ma-lha. Embora ss seja separado na divisão gráfica e lh permaneça unido, ambos são dígrafos. O critério principal é a relação entre letras e sons; a divisão silábica segue convenções complementares. Explique por que dois caracteres gráficos consecutivos não bastam para identificar um dígrafo."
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
        "A distinção entre encontro e dígrafo exige observar se há dois sons ou apenas um. A separação silábica também ajuda a compreender a estrutura.",
        "Os encontros consonantais podem ocorrer no início, no interior ou no fim de sílabas. Em branco, br integra o início da primeira sílaba; em atleta, tl integra o início da segunda na divisão escolar a-tle-ta; em apto, p e t pertencem a sílabas diferentes na divisão ap-to. As combinações com r ou l após certas consoantes, como pr, br, pl e cl, são frequentes no início de sílaba. A realização de grupos menos comuns pode variar na fala, inclusive com inserção de vogais em algumas variedades. A análise escolar deve respeitar a convenção proposta, sem transformar diferenças de pronúncia em julgamentos de competência linguística."
      ],
      "worked": [
        "Pra-to apresenta PR na mesma sílaba.",
        "Car-ta apresenta R e T em sílabas distintas.",
        "Examine 'prato', 'planta', 'ritmo' e 'chave'. Prato contém pr na primeira sílaba, planta contém pl, e ritmo apresenta a sequência tm, dividida rit-mo. Chave apresenta ch, que representa um fonema, e portanto não constitui encontro consonantal. Agora compare bra-ço e car-ta: no primeiro, as consoantes do encontro br pertencem à mesma sílaba; no segundo, r e t estão em sílabas distintas. Para consolidar o procedimento, destaque as letras consonantais, indique os sons e só depois marque os limites silábicos. Não classifique uma palavra pela aparência de suas letras sem examinar a correspondência fonológica."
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
        "A identificação deve partir da pronúncia e da divisão silábica. Em pai, A é núcleo e I funciona como semivogal; em país, I é núcleo de outra sílaba.",
        "A vogal exerce a função de núcleo da sílaba; a semivogal apresenta menor proeminência e integra a margem do mesmo núcleo complexo. Em pai e mau, as letras i e u representam semivogais na análise escolar, enquanto em país e baú representam vogais de sílabas próprias. A posição do segmento importa mais do que sua identidade gráfica. Em água, a análise usual identifica u como semivogal antes do a nuclear na última sílaba. Em céu, o u representa uma semivogal após a vogal. A nasalidade também pode afetar a representação: em certas palavras, letras finais como m ou n não equivalem a uma consoante independente na análise escolar."
      ],
      "worked": [
        "Em mau, A é vogal e U é semivogal.",
        "Em ba-ú, A e U são núcleos de sílabas diferentes.",
        "Compare 'pai', 'país', 'mau' e 'baú'. Pai tem uma sílaba e o núcleo a é acompanhado pela semivogal i. País tem duas sílabas, pa-ís, com núcleos a e i. Mau apresenta uma sílaba cujo núcleo é a e cuja semivogal é u. Baú divide-se em ba-ú, com dois núcleos. Em seguida, analise água, a-gua, identificando na última sílaba a como núcleo e u como semivogal na convenção escolar. Registre os resultados numa tabela que distinga letra, função sonora e posição silábica. Essa comparação explica por que duas vogais escritas não implicam duas sílabas obrigatoriamente."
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
        "Algumas sequências crescentes admitem variação de pronúncia e análise silábica. Em exercícios, observe a convenção adotada e a realização proposta.",
        "O núcleo vocálico permite determinar a direção do ditongo. Se a semivogal antecede a vogal, a sequência é classificada como crescente; se a segue, é decrescente. Em quase e água, a análise escolar usual identifica sequências crescentes envolvendo u semivocálico. Em pai, leite, noite e céu, as sequências são decrescentes. Ditongos podem apresentar nasalidade, como em mão e mãe. Não se deve confundir as letras que representam os sons com o número de núcleos silábicos. Certas sequências finais, especialmente as crescentes, podem ser analisadas de maneiras diferentes dependendo da pronúncia e da tradição gramatical. Em provas, é importante observar a divisão silábica adotada."
      ],
      "worked": [
        "Pai apresenta ditongo decrescente.",
        "Água apresenta ditongo crescente na análise escolar usual.",
        "Classifique os encontros em pai, céu, mão e água. Pai apresenta a seguido de i semivocálico; céu apresenta é seguido de u semivocálico; ambos são decrescentes e orais na análise usual. Mão apresenta ditongo nasal decrescente. Água apresenta sequência crescente na última sílaba, com u antecedendo o a nuclear. Compare agora com país e saúde: nessas palavras, as vogais pertencem a sílabas diferentes, portanto há hiatos e não ditongos. Uma estratégia de resolução é contar os núcleos antes de classificar a direção. Se o enunciado especificar uma pronúncia ou uma divisão silábica, utilize-a como referência para evitar conclusões incompatíveis."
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
        "A acentuação de I e U tônicos em hiato depende de regras específicas e exceções. A presença de hiato não implica necessariamente acento gráfico.",
        "A identificação do hiato decorre da estrutura silábica, não simplesmente da sequência gráfica de vogais. Em teatro, te-a-tro, as vogais e e a integram núcleos distintos; em moeda, mo-e-da, também se encontram núcleos separados. Em caixa, cai-xa, a sequência ai ocupa a primeira sílaba, configurando ditongo. O acento gráfico pode fornecer uma pista em palavras como saída e saúde, mas não é condição necessária para haver hiato. Poeta e cooperar, por exemplo, ilustram encontros vocálicos separados sem acento obrigatório nessas vogais. Algumas sequências podem sofrer alterações na fala rápida, mas a divisão escolar segue as convenções previstas para cada vocábulo."
      ],
      "worked": [
        "Sa-ú-de apresenta hiato entre A e U.",
        "Po-e-ta apresenta hiato sem acento gráfico.",
        "Separe 'saída', 'saudade', 'poeta', 'caixa' e 'baú'. Em sa-í-da, a e i pertencem a sílabas diferentes; em sau-da-de, a e u formam ditongo na primeira sílaba. Po-e-ta contém hiato entre o e e, embora não apresente acento gráfico. Cai-xa possui ditongo ai. Ba-ú tem hiato com u tônico acentuado. Depois explique por que a grafia poeta não deve receber acento apenas porque apresenta hiato. A regra de acentuação e a classificação dos encontros vocálicos são questões relacionadas, porém distintas. A análise correta registra separadamente a divisão, os núcleos vocálicos e a justificativa da grafia."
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
        "Três letras vocálicas consecutivas não garantem um tritongo: é necessário verificar se os três segmentos integram a mesma sílaba.",
        "O tritongo exige uma sequência de semivogal, vogal e semivogal pertencentes à mesma sílaba. A vogal central forma o núcleo, enquanto os segmentos laterais apresentam menor proeminência. Em Uruguai e Paraguai, a última sílaba guai constitui exemplo oral na classificação tradicional. Em saguão e quão, a sequência final é tratada como tritongo nasal pela análise escolar. A identificação de três caracteres vocálicos consecutivos não é suficiente: alguns podem integrar sílabas distintas ou representar letras sem realização sonora própria em certos grupos. Por isso, é preciso partir da pronúncia e da divisão silábica, mantendo coerência com a convenção adotada no exercício."
      ],
      "worked": [
        "U-ru-guai apresenta tritongo oral em guai.",
        "Em sa-guão, a última sílaba apresenta tritongo nasal na análise escolar.",
        "Analise U-ru-guai: a última sílaba reúne u semivocálico, a nuclear e i semivocálico. Em Pa-ra-guai ocorre a mesma estrutura. Compare com sa-guão, cuja última sílaba apresenta nasalidade na análise tradicional. Já em sa-í-a, os segmentos vocálicos estão distribuídos em núcleos distintos, de modo que não constituem tritongo. Examine também quais, palavra monossilábica cuja sequência uai é classificada como tritongo oral. Para resolver a atividade, circule o núcleo da sílaba, marque as duas semivogais e indique se existe nasalidade. Se um dos segmentos constitui núcleo independente, a classificação como tritongo não se sustenta."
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
        "Encontros consonantais podem permanecer unidos ou ser separados conforme sua estrutura. A análise deve respeitar a formação silábica da palavra.",
        "A divisão silábica escrita representa a organização da palavra em unidades pronunciáveis, seguindo convenções ortográficas. Ch, lh e nh permanecem juntos, como em cha-ve, fo-lha e ba-nho; rr e ss separam-se graficamente, como em ter-ra e pas-so. Ditongos e tritongos permanecem numa mesma sílaba, enquanto hiatos se separam, como em po-e-ta. Grupos consonantais que constituem início de sílaba costumam permanecer unidos, como br em a-bra-ço; outros se distribuem entre sílabas, como em ap-to. A segmentação gráfica não implica que cada parte de um dígrafo tenha um som independente. Ela é útil para reconhecer tonicidade, translineação e regras de acentuação."
      ],
      "worked": [
        "Car-ro separa RR; ni-nho mantém NH.",
        "Sa-í-da separa o hiato; cai-xa mantém o ditongo.",
        "Divida as palavras 'carro', 'passarinho', 'saúde', 'queijo', 'apto' e 'Paraguai'. As divisões escolares são car-ro, pas-sa-ri-nho, sa-ú-de, quei-jo, ap-to e Pa-ra-guai. Em carro e passarinho, rr e ss são separados, mas nh permanece unido. Saúde separa o hiato, queijo mantém o ditongo ei e Paraguai conserva o tritongo na última sílaba. Apto separa as consoantes p e t. Depois identifique a sílaba tônica de cada palavra e compare sua posição com o fim da palavra. Esse procedimento evita confundir separação gráfica de letras, quantidade de fonemas e quantidade de sílabas."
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
        "Mudanças na posição tônica podem distinguir formas lexicais e gramaticais. A análise deve considerar a pronúncia e o contexto.",
        "O destaque prosódico de uma sílaba está relacionado a propriedades como duração, intensidade e frequência fundamental, que variam conforme o contexto da fala. Na análise escolar, identifica-se a posição da sílaba tônica em relação ao fim da palavra. Abacaxi, papel e café apresentam tonicidade final; janela, mesa e fácil, penúltima; lâmpada, música e médico, antepenúltima. O acento escrito não é requisito para que a palavra seja tônica. A tonicidade também pode distinguir formas lexicais, como fábrica, substantivo, e fabrica, verbo. Em sequências de fala, palavras gramaticais átonas frequentemente se apoiam em palavras vizinhas, fenômeno diferente da classificação de oxítonas e paroxítonas."
      ],
      "worked": [
        "Papel é oxítona; mesa é paroxítona.",
        "Médico é proparoxítona; medico, forma verbal, é paroxítona.",
        "Compare 'A fábrica produz peças' e 'A empresa fabrica peças'. No primeiro trecho, fá-bri-ca apresenta tonicidade antepenúltima, sendo proparoxítona; no segundo, fa-bri-ca apresenta tonicidade penúltima, sendo paroxítona. Faça a mesma análise com 'O público aplaudiu' e 'Eu publico textos'. Depois classifique papel, janela e música, mesmo que nem todas apresentem sinal gráfico. O resultado é oxítona, paroxítona e proparoxítona, respectivamente. Para fixar, leia cada palavra em frase natural antes de marcar a sílaba mais proeminente. A leitura contextual permite reconhecer a forma gramatical correta e impede a aplicação automática da acentuação apenas com base na grafia isolada."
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
        "Justifique cada conclusão separadamente, pois uma palavra pode apresentar simultaneamente dígrafo, encontro vocálico e determinada classificação tônica.",
        "A análise integrada exige distinguir níveis que se relacionam sem serem idênticos: grafemas, segmentos sonoros, núcleos silábicos, encontros vocálicos, encontros consonantais, dígrafos e tonicidade. Uma palavra pode ter um dígrafo e um ditongo simultaneamente, como queijo. Outra pode apresentar um hiato e um dígrafo, como rainha. Comece pela pronúncia indicada, compare as letras com os sons, faça a divisão silábica e classifique os encontros. Só depois identifique a sílaba tônica e, quando necessário, explique a acentuação. A contagem fonêmica depende da convenção de análise e pode exigir atenção à nasalidade e a variações regionais; as respostas devem explicitar essa convenção quando relevante."
      ],
      "worked": [
        "Queijo: QU é dígrafo, EI é ditongo e a palavra é paroxítona.",
        "Chapéu: CH é dígrafo, ÉU é ditongo e a palavra é oxítona.",
        "Resolva uma questão com chave, táxi, saída e chapéu. Chave possui cinco letras e quatro fonemas na análise escolar usual, com dígrafo ch; táxi possui quatro letras e cinco fonemas, pois x representa /ks/. Saída apresenta hiato entre a e i, com divisão sa-í-da e tonicidade penúltima. Chapéu contém dígrafo ch e ditongo aberto decrescente éu; a palavra é oxítona. Em seguida, compare queijo e quase para determinar quando qu representa um único som consonantal. A resposta deve justificar cada característica separadamente. Uma classificação correta de tonicidade não comprova, por si só, que o estudante identificou corretamente os fonemas e os encontros."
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
        "A análise morfológica distingue afixos derivacionais de marcas flexionais. Em infelizmente, in- expressa negação e -mente forma advérbio; em meninas, -s marca plural.",
        "A análise morfológica identifica unidades recorrentes de forma e significado, mas não deve confundir radical com palavra primitiva. Em livro, livraria e livreiro, o segmento livr- constitui uma base compartilhada. A vogal temática e as desinências podem integrar a estrutura sem criar um novo item lexical. Em cantávamos, por exemplo, cant- é radical, a é vogal temática e as demais marcas participam da flexão verbal. Já em cantor e cantoria, os elementos derivados produzem novos nomes. Uma mesma família pode apresentar alterações formais, de modo que a identidade absoluta das letras não é condição necessária para reconhecer parentesco lexical."
      ],
      "worked": [
        "Em desleal, des- acrescenta negação à base leal.",
        "Em livraria, a base livr- recebe o sufixo -aria.",
        "Compare deslealdade, lealdade e leais. Deslealdade combina a negação des- com a base lealdade; lealdade relaciona-se a leal por derivação sufixal; leais é a flexão plural do adjetivo leal. Não se deve classificar a marca de plural como sufixo derivacional, pois não cria outro conceito lexical. Faça o mesmo com reorganização, organizar e organizamos: re- introduz repetição, -ção participa da nominalização e -mos indica a primeira pessoa do plural na flexão verbal. Registre o efeito de cada segmento e confirme a relação semântica entre as palavras."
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
        "O significado do prefixo depende do contexto e da palavra formada. A análise deve verificar se a base é reconhecível e se existe relação semântica entre as formas.",
        "Os prefixos podem expressar oposição, privação, repetição, posição, intensidade ou relações temporais. Em pré-história, pré- indica anterioridade; em pós-graduação, pós- indica posterioridade; em subsolo, sub- indica posição inferior. Em reavaliar, re- expressa nova avaliação, embora nem toda palavra iniciada por re apresente o mesmo processo produtivo. Prefixos negativos também podem assumir formas distintas, como in-, im- e i-, conforme a base: incapaz, impossível e ilegal. A identificação precisa observar a relação entre a palavra e sua base, não apenas a presença das letras iniciais. A grafia dos compostos prefixados segue regras próprias de hífen e duplicação de consoantes."
      ],
      "worked": [
        "Re + fazer produz refazer, fazer novamente.",
        "In + capaz produz incapaz, ausência de capacidade.",
        "Considere um relatório que afirma: 'A equipe refez a análise, desativou o equipamento e reabriu o laboratório'. Refazer pressupõe fazer novamente; desativar significa tornar inativo; reabrir pressupõe abertura anterior ou nova abertura. Os verbos continuam pertencendo à mesma classe de suas bases. Compare infeliz e início: in- funciona como prefixo negativo em infeliz, mas não se pode retirar in- de início para encontrar uma base com significado relacionado. Depois analise antirracismo: anti- expressa oposição e a grafia duplica r para preservar o som forte entre vogais. A justificativa morfológica e a ortográfica devem ser registradas separadamente."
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
        "A produtividade dos sufixos não significa que toda combinação seja aceita. A forma resultante deve respeitar padrões morfológicos e usos estabelecidos.",
        "Sufixos podem formar nomes de agentes, qualidades, ações e relações, além de alterar a classe da base. Em pesquisador, -dor identifica quem pesquisa; em pesquisável, -vel sugere possibilidade; em pesquisa, a relação com pesquisar é tratada na análise escolar como formação regressiva. Sufixos como -ção e -mento frequentemente nominalizam verbos, enquanto -oso e -al podem formar adjetivos. Nem sempre uma forma derivada admite uma interpretação literal previsível: a lexicalização e os usos sociais podem especializar o significado. É importante reconhecer a base e a categoria da palavra resultante antes de atribuir uma função a uma sequência final de letras."
      ],
      "worked": [
        "Feliz + -mente produz felizmente, advérbio.",
        "Leal + -dade produz lealdade, substantivo abstrato.",
        "Transforme 'A equipe analisou cuidadosamente o relatório' em construções nominais: 'A análise cuidadosa do relatório foi realizada pela equipe'. Cuidadosamente deriva de cuidadosa com -mente, formando advérbio; cuidadosa deriva de cuidado com -oso e flexão feminina. Compare cuidado, cuidadoso e cuidadosamente para observar como a categoria e a função sintática mudam. Em 'A documentação estava incompleta', documentação relaciona-se a documentar por sufixação e atua como núcleo nominal. Procure ainda um substantivo de qualidade em -dade, como honestidade, e um nome de agente em -eiro, como padeiro. Justifique a formação e o uso de cada derivado numa frase própria."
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
        "A simples presença de dois afixos não basta: infelizmente permite reconhecer infeliz e felizmente, por isso não constitui o mesmo processo.",
        "A análise escolar da parassíntese verifica se os dois afixos são necessários à formação do derivado com o significado em questão. Em envelhecer, relacionam-se velho, en- e -ecer; a retirada isolada de um afixo não produz uma etapa lexical independente usual com o sentido de tornar velho. Já em deslealdade, desleal e lealdade são formas reconhecíveis, permitindo analisar prefixação e sufixação em etapas. A presença de prefixo e sufixo não é suficiente para determinar a parassíntese. Também se deve distinguir a marca de infinitivo e outras flexões verbais dos elementos que integram o processo derivacional, adotando a segmentação escolar pertinente."
      ],
      "worked": [
        "A + noite + ecer forma anoitecer.",
        "En + tarde + ecer forma entardecer.",
        "Compare entardecer, empobrecer e infelizmente. Entardecer relaciona-se a tarde; empobrecer relaciona-se a pobre; em ambos, a formação verbal envolve elementos colocados antes e depois da base. Teste as possíveis etapas intermediárias e observe que não há formas independentes usuais com o mesmo valor derivacional. Em infelizmente, pelo contrário, existem infeliz e felizmente, de modo que os afixos podem ser identificados em etapas independentes. Elabore frases com 'A cidade empobreceu' e 'O céu escureceu ao entardecer'. Explique que a classificação resulta da estrutura da palavra, não de todos os verbos que indicam transformação. Compare também clarear, que não apresenta o mesmo padrão de prefixação."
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
        "A direção da formação não deve ser determinada apenas pelo tamanho da palavra. É necessário considerar a relação semântica e, quando necessário, a história lexical.",
        "A derivação regressiva é tradicionalmente reconhecida em substantivos deverbais cujo significado indica ação, processo ou resultado. A forma nominal pode apresentar final em a, e ou o, como luta, corte e grito, relacionados a lutar, cortar e gritar. A semelhança formal, entretanto, não resolve sozinha a direção da formação. Em martelo e martelar, a denominação do instrumento é uma base plausível para o verbo, diferentemente de um nome que designa diretamente a ação verbal. A análise sincrônica adotada em exercícios escolares nem sempre corresponde a uma reconstrução histórica rigorosa. É útil declarar o critério de classificação e consultar informações etimológicas quando a direção for controversa."
      ],
      "worked": [
        "Pescar origina pesca, nome da atividade.",
        "Atacar origina ataque, nome da ação.",
        "Leia 'O atleta saltou durante o treino. O salto foi registrado, e o treinador avaliou o desempenho'. Salto nomeia o ato ou resultado de saltar, ilustrando a análise regressiva tradicional. Treino relaciona-se a treinar na mesma perspectiva. Compare 'O funcionário martelou a peça com um martelo': o substantivo martelo nomeia um instrumento, enquanto martelar designa uma ação realizada com ele. Essa distinção semântica ajuda a evitar a regra incorreta de que toda palavra mais curta deriva da mais longa. Classifique ainda corte em relação a cortar e grito em relação a gritar; escreva frases que evidenciem a nominalização da ação."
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
        "O contexto é indispensável: uma forma pode pertencer a classes diferentes conforme seu emprego, sem que seja necessário acrescentar afixos.",
        "A conversão é identificada quando uma forma assume distribuição sintática própria de outra categoria sem acréscimo de afixos derivacionais. Um adjetivo pode passar a constituir núcleo nominal, como em os responsáveis; um infinitivo pode ser empregado nominalmente, como em o amanhecer; um advérbio ou expressão pode ser citado como objeto de reflexão, como em um talvez. A presença de artigo é uma pista, mas a análise deve considerar a função de todo o grupo e a possibilidade de modificadores. Em certas construções, a fronteira entre substantivação e elipse de um substantivo recuperável depende do contexto. Não se deve concluir que toda forma precedida de artigo mudou permanentemente de classe."
      ],
      "worked": [
        "Em 'O jantar está pronto', jantar funciona como substantivo.",
        "Em 'O belo merece atenção', belo está substantivado.",
        "Compare 'Os estudantes responsáveis entregaram o trabalho' e 'Os responsáveis entregaram o trabalho'. No primeiro caso, responsáveis caracteriza estudantes; no segundo, constitui o núcleo nominal ou remete a um nome elíptico recuperável no contexto. Em 'O estudar exige organização', o infinitivo estudar assume função nominal de sujeito; em 'Precisamos estudar', integra a construção verbal. Analise também 'Ela respondeu não' e 'O não foi inesperado': no segundo enunciado, o artigo determina uma forma empregada como nome de uma resposta. Indique a função sintática de cada ocorrência e explique por que não houve acréscimo de prefixos ou sufixos."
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
        "O significado do composto pode ser previsível ou convencional. Guarda-chuva designa um objeto específico, não qualquer combinação livre de guardar e chuva.",
        "Compostos podem combinar substantivos, verbos, adjetivos e outras bases, originando uma unidade lexical. Em guarda-chuva, a combinação verbal e nominal nomeia um objeto; em peixe-espada, dois substantivos identificam uma espécie por denominação convencional. A justaposição conserva essencialmente as bases, mesmo quando a grafia reúne os elementos numa palavra única, como girassol. O hífen é uma questão ortográfica que não coincide automaticamente com a classificação morfológica. A composição também deve ser diferenciada de um grupo sintático livre: em casa amarela, o adjetivo pode ser substituído livremente, enquanto certos compostos possuem significado estável que não resulta de uma simples descrição circunstancial."
      ],
      "worked": [
        "Passatempo reúne passa e tempo sem perda de segmentos.",
        "Beija-flor reúne beija e flor e designa uma ave.",
        "Compare passatempo, guarda-roupa, girassol e couve-flor. Em passatempo, as bases passa e tempo formam uma unidade associada a atividade recreativa. Guarda-roupa nomeia um móvel específico; girassol nomeia uma planta e conserva as bases gira e sol, com ajuste gráfico de s. Couve-flor preserva as duas bases nominais. Em seguida, confronte 'peixe grande' e 'peixe-espada': o primeiro descreve tamanho, enquanto o segundo funciona como denominação lexical. Identifique as categorias das bases, o significado do composto e a presença ou ausência de hífen. A classificação deve partir da estrutura e da lexicalização, não apenas da aparência escrita."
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
        "A identificação deve comparar as bases com a palavra formada, observando alterações fonológicas e não apenas a ausência de espaço ou hífen.",
        "Na aglutinação, a integração de bases resulta em alterações segmentais ou prosódicas que tornam a forma resultante diferente da mera sequência dos componentes. Em planalto, a vogal final de plano não permanece como segmento independente; em aguardente, água e ardente apresentam fusão na junção. Algumas formas consagradas, como embora, remontam historicamente a expressões mais amplas, cuja análise pode ser menos transparente ao falante contemporâneo. A classificação escolar utiliza exemplos estabelecidos e distingue composição sincrônica de processos históricos de gramaticalização. A ausência de hífen não prova aglutinação: girassol, por exemplo, é classificado como justaposição, apesar de ser escrito sem separador gráfico."
      ],
      "worked": [
        "Plano + alto resulta em planalto.",
        "Água + ardente resulta em aguardente, com fusão das bases.",
        "Examine planalto e aguardente. Reconstrua plano + alto e água + ardente, comparando a sequência das bases com a palavra resultante. Observe que a junção modifica ou funde segmentos. Agora compare com girassol e passatempo: nestes, as bases permanecem reconhecíveis sem a perda característica dos exemplos anteriores; a duplicação gráfica de s em girassol conserva a representação sonora entre vogais. Em 'O rio atravessa o planalto', o composto nomeia uma forma de relevo, não um grupo ocasional de adjetivos. Registre as bases, as alterações formais e a categoria do processo para cada exemplo. A justificativa não deve depender exclusivamente de haver ou não hífen."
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
        "A escolha entre forma completa e reduzida depende do gênero textual e do público. Em textos formais, apresentar a expressão completa na primeira ocorrência facilita a compreensão.",
        "A redução de expressões atende a necessidades de economia textual e identificação institucional. Algumas siglas são lidas letra por letra, como CPF e RG; outras são pronunciáveis como uma palavra, como Unesco. Acrônimo é uma denominação frequentemente aplicada às siglas pronunciáveis, embora as classificações possam variar. Abreviaturas gráficas, como prof. e pág., representam formas reduzidas que podem ser lidas por extenso. Já foto e moto são reduções vocabulares que circulam como palavras autônomas, aceitando determinantes e flexão de plural. Em documentos, respeite a grafia institucional, defina siglas pouco conhecidas na primeira menção e evite criar abreviações que gerem ambiguidade."
      ],
      "worked": [
        "CPF representa Cadastro de Pessoas Físicas.",
        "Foto é redução vocabular de fotografia; pág. é abreviatura gráfica.",
        "Revise um comunicado: 'A Organização das Nações Unidas (ONU) divulgou um relatório. A ONU disponibilizou a versão na pág. 12'. A primeira ocorrência apresenta o nome completo e a sigla; a segunda emprega a forma reduzida de modo recuperável. Pág. é abreviatura de página e pode ser expandida durante a leitura. Compare 'As fotos foram anexadas': foto funciona como redução lexical de fotografia, possui plural e integra normalmente o grupo nominal. Em 'O CPF foi conferido', a sigla é lida pelas letras e identifica um documento ou cadastro conforme o contexto. Classifique cada redução e explique quando uma apresentação por extenso favorece a clareza."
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
        "A classificação deve ser acompanhada de justificativa. Compare a estrutura e o significado das formas intermediárias para evitar confundir parassíntese, prefixação e sufixação.",
        "A classificação começa pela identificação de bases reconhecíveis e pela análise da contribuição semântica dos segmentos. Quando há uma base lexical acompanhada de afixo, examine derivação prefixal ou sufixal; quando ambos aparecem, teste as etapas intermediárias antes de considerar parassíntese. Quando duas bases se combinam, observe se ocorre preservação ou alteração formal. Nomes de ação podem ilustrar a derivação regressiva; mudanças de categoria sem alteração formal podem ilustrar conversão. Siglas e reduções obedecem a mecanismos próprios. Uma palavra pode conter resultados de vários processos sucessivos, por isso é importante indicar a etapa de formação que está sendo analisada, em vez de impor uma classificação única a toda a estrutura."
      ],
      "worked": [
        "Desleal exemplifica prefixação; lealdade exemplifica sufixação.",
        "Guarda-chuva exemplifica justaposição; planalto exemplifica aglutinação.",
        "Classifique desorganização, empobrecer, guarda-chuva, planalto, pesca e 'o belo'. Desorganização admite etapas de prefixação e sufixação, pois desorganizar e organização são reconhecíveis; empobrecer exemplifica parassíntese na análise escolar; guarda-chuva conserva bases por justaposição; planalto apresenta aglutinação; pesca relaciona-se regressivamente a pescar; o belo apresenta substantivação de adjetivo. Compare ainda ONU e fotografia reduzida a foto: a primeira resulta de iniciais, a segunda de redução vocabular. Escreva uma justificativa para cada resposta, nomeando a base e a transformação observada. Se uma classificação depender de convenção histórica, declare essa limitação. A atividade testa raciocínio morfológico, não simples reconhecimento de terminações."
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
        "Para identificar o núcleo nominal, observe a concordância e retire os modificadores sem perder a referência central do grupo. A análise deve distinguir classe morfológica de função sintática.",
        "O substantivo pode exercer diferentes funções porque sua classe não determina a posição sintática. Em grupos nominais, o núcleo estabelece a referência principal, enquanto artigos, numerais e adjetivos delimitam ou caracterizam essa referência. Em 'Os dois relatórios técnicos chegaram', relatórios controla a concordância dos modificadores e integra o sujeito. Em 'Entregamos os relatórios técnicos', o mesmo grupo funciona como objeto direto. Em 'Ela é pesquisadora', pesquisadora exerce função predicativa. Um substantivo também pode integrar um complemento introduzido por preposição. Para analisar a oração, localize primeiro o verbo e os constituintes relacionados a ele, depois identifique o núcleo de cada grupo nominal."
      ],
      "worked": [
        "Em 'Os alunos atentos chegaram', alunos é núcleo do sujeito.",
        "Em 'Compramos livros novos', livros é núcleo do objeto direto.",
        "Analise 'A equipe entregou os resultados ao diretor durante a reunião'. Equipe é núcleo do sujeito; resultados é núcleo do objeto direto, pois representa o que foi entregue; diretor é núcleo do complemento introduzido por a; reunião integra uma expressão circunstancial de tempo. Agora transforme a frase em 'Os resultados foram entregues ao diretor pela equipe'. Resultados passa a integrar o sujeito da construção passiva, embora continue sendo substantivo e represente a entidade entregue. Compare as duas estruturas e explique por que a classe morfológica se mantém enquanto a função sintática muda. Sublinhe também os artigos e identifique a concordância nominal."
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
        "A classificação depende do contexto referencial. Uma mesma forma pode funcionar como nome próprio ou comum conforme seu emprego, como Rosa e rosa.",
        "Nomes comuns apresentam referentes como integrantes de uma classe, ao passo que nomes próprios os individualizam em determinado contexto. Em 'uma cidade', o substantivo pode referir-se a qualquer integrante da categoria; em 'Curitiba', o nome individualiza uma cidade. Nomes próprios podem designar pessoas, instituições, lugares e outras entidades, mas não precisam ser mundialmente exclusivos: várias pessoas podem compartilhar o mesmo prenome. A inicial maiúscula segue convenções de escrita e não substitui a análise do sentido. Um nome próprio também pode adquirir emprego comum ou metafórico em certos contextos, e nomes comuns podem integrar denominações oficiais de instituições. A classificação depende da função referencial assumida na frase."
      ],
      "worked": [
        "Brasil individualiza um país; país designa uma classe de entidades.",
        "Em 'Rosa comprou uma rosa', a primeira ocorrência é nome próprio e a segunda é comum.",
        "Compare 'A escola recebeu uma visita' e 'A Escola Municipal Horizonte recebeu uma visita'. No primeiro enunciado, escola é nome comum; no segundo, a expressão inteira funciona como denominação particular fictícia de uma instituição. Em 'Rosa plantou uma rosa', Rosa identifica uma pessoa e rosa designa uma flor. Em 'Cidade precisa de planejamento', a maiúscula decorre da posição inicial, não de transformação em nome próprio. Reescreva uma notícia fictícia substituindo uma cidade por um nome específico e uma pesquisadora por um nome pessoal. Observe como muda a identificação dos referentes sem que se altere necessariamente a função sintática do grupo nominal."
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
        "O contexto pode modificar a interpretação de uma palavra. A classificação escolar deve considerar o significado assumido no enunciado, não apenas a possibilidade de tocar o referente.",
        "A distinção tradicional entre concreto e abstrato não equivale à oposição entre material e imaterial. Entidades imaginárias como dragão e fada são classificadas como concretas porque são concebidas como seres individualizáveis. Já medo, beleza, caminhada e crescimento nomeiam estados, qualidades, ações ou processos associados a entidades. Alguns nomes mudam de interpretação conforme o contexto: construção pode designar o processo de construir ou o edifício resultante; pintura pode designar uma atividade ou uma obra. Portanto, a classificação deve considerar a leitura contextual e a convenção escolar. Não é suficiente perguntar se o objeto existe fisicamente, pois abstrações podem produzir consequências observáveis e seres ficcionais não precisam existir no mundo real."
      ],
      "worked": [
        "Fada é concreto, embora seja um ser imaginário.",
        "Coragem é abstrato, pois nomeia uma qualidade.",
        "Compare 'A construção da ponte demorou dois anos' e 'A construção ocupa toda a esquina'. No primeiro trecho, construção designa um processo e recebe leitura abstrata; no segundo, pode designar uma edificação e recebe leitura concreta. Em 'A coragem do personagem impressionou a turma', coragem nomeia uma qualidade, personagem identifica uma entidade concebida e turma nomeia um conjunto de pessoas. Analise ainda 'A pintura exigiu paciência' e 'A pintura foi pendurada na parede': o contexto distingue atividade de objeto artístico. Explique cada classificação sem utilizar apenas o teste de possibilidade de tocar. Quando houver mais de uma leitura plausível, explicite a interpretação adotada."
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
        "Essas classificações representam dimensões diferentes. Uma palavra pode ser simples e derivada simultaneamente, como pedreiro, que deriva de pedra e possui uma base lexical.",
        "As classificações simples e composto consideram a quantidade de bases lexicais; primitivo e derivado consideram relações de formação. Assim, uma palavra pode ser simples e derivada, como florista, que contém a base flor e o sufixo -ista. Guarda-chuva é composto, pois reúne duas bases, mesmo que funcione como uma única unidade lexical. A classificação como primitivo é relativa à análise sincrônica: flor serve de base para florista, florido e floreira, sem que isso implique ausência de história etimológica. Não se deve contar cada afixo como uma base independente. A grafia sem hífen também não elimina a composição, como se observa em passatempo e planalto."
      ],
      "worked": [
        "Guarda-chuva é composto; chuva é simples.",
        "Pedra é primitivo em relação a pedreiro, que é derivado.",
        "Monte uma tabela com flor, florista, livraria, guarda-chuva e passatempo. Flor apresenta uma base e funciona como primitivo na família indicada; florista é simples e derivado por sufixação; livraria é simples e derivado de livro; guarda-chuva e passatempo são compostos, pois apresentam duas bases. Compare ainda deslealdade: apesar de apresentar prefixo e sufixo, possui uma base lexical principal, leal, e não se torna composto apenas pela quantidade de morfemas. Registre a estrutura de cada palavra e justifique as duas dimensões quando aplicáveis. A análise evita confundir número de letras, número de morfemas e número de bases lexicais."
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
        "A concordância verbal com um coletivo singular isolado normalmente segue o singular. A presença de complementos plurais pode admitir variação em construções específicas.",
        "O coletivo apresenta um conjunto como entidade gramaticalmente singular, embora seus integrantes sejam numerosos. Cardume designa peixes, rebanho designa animais agrupados em determinados contextos e arquipélago designa um conjunto de ilhas. Alguns coletivos têm aplicação mais ampla, como coleção, equipe e grupo. A escolha depende da natureza do conjunto e da situação comunicativa. O plural de um coletivo indica normalmente vários conjuntos, não apenas vários integrantes de um conjunto. Na concordância, o núcleo singular de um grupo coletivo costuma determinar verbo singular; construções partitivas ou especificadas podem apresentar particularidades. É importante distinguir significado plural do referente e número gramatical efetivamente expresso pelo substantivo."
      ],
      "worked": [
        "O cardume atravessou o rio: cardume designa um conjunto de peixes.",
        "A biblioteca possui um acervo: acervo designa uma coleção de bens ou obras.",
        "Analise 'O cardume atravessou a região costeira' e 'Os cardumes atravessaram a região costeira'. Na primeira frase há um conjunto de peixes e concordância singular; na segunda, vários conjuntos e concordância plural. Em 'A equipe concluiu o projeto', equipe é núcleo singular do sujeito, embora represente várias pessoas. Compare com 'Os integrantes da equipe concluíram o projeto', em que integrantes é núcleo plural. Complete uma descrição com arquipélago, enxame e acervo, explicando respectivamente a referência a ilhas, abelhas e uma coleção de obras ou bens. Observe que o coletivo não determina quantidade exata de integrantes; ela precisa ser informada separadamente."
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
        "Sobrecomuns possuem gênero fixo para pessoas de qualquer sexo, como a vítima. Epicenos possuem gênero fixo para animais, podendo receber macho ou fêmea para especificação.",
        "O gênero é uma propriedade gramatical que organiza a concordância e não pode ser deduzido somente pela terminação. Problema é masculino, apesar do a final; mão é feminina, embora termine em o. Substantivos biformes podem apresentar alternância regular, como aluno e aluna, ou formas lexicalmente diferentes, como homem e mulher. Comuns de dois gêneros distinguem o gênero pelo determinante, como o intérprete e a intérprete. Sobrecomuns têm gênero gramatical fixo para pessoas, como a pessoa; epicenos têm gênero fixo para animais, como a onça, com especificação macho ou fêmea quando necessária. A escolha de artigos e adjetivos deve respeitar o núcleo nominal e o contexto referencial."
      ],
      "worked": [
        "O artista e a artista exemplificam comum de dois gêneros.",
        "A criança exemplifica sobrecomum; a cobra macho exemplifica epiceno.",
        "Corrija 'A problema foi resolvida pela estudante atento'. A forma adequada é 'O problema foi resolvido pela estudante atenta'. Problema é masculino, e estudante admite o determinante feminino no contexto. Agora compare 'A vítima foi atendida' e 'O artista foi convidado': vítima conserva gênero feminino independentemente do sexo da pessoa, enquanto artista pode receber artigo masculino ou feminino. Em 'A onça macho foi observada', a concordância segue o substantivo feminino onça, enquanto macho especifica o sexo do animal. Classifique os exemplos e explique por que a concordância não pode ser decidida apenas pela última letra ou por características biológicas do referente."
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
        "O plural dos compostos depende da estrutura de seus elementos. A consulta lexical é importante em casos irregulares ou com variantes aceitas.",
        "A formação do plural envolve padrões regulares e formas que precisam ser aprendidas lexicalmente. Casa passa a casas; professor, a professores; luz, a luzes; papel, a papéis; funil, a funis. Em substantivos terminados em ão, aparecem plurais como canções, pães e irmãos, sem uma regra única aplicável a todos. Alguns substantivos terminados em s permanecem invariáveis em determinados padrões de tonicidade, como lápis e ônibus. Nos compostos, a estrutura das bases influencia a flexão: guarda-chuvas e couves-flores exemplificam padrões diferentes. A flexão nominal deve ser acompanhada pela concordância dos determinantes e modificadores. Consulte fonte lexical em formas irregulares ou com mais de um plural admitido."
      ],
      "worked": [
        "Flor torna-se flores; animal torna-se animais.",
        "Pão torna-se pães; cidadão torna-se cidadãos.",
        "Passe ao plural 'O papel importante', 'A luz intensa', 'O cidadão responsável' e 'O guarda-chuva novo'. As formas são 'Os papéis importantes', 'As luzes intensas', 'Os cidadãos responsáveis' e 'Os guarda-chuvas novos'. No primeiro caso, modifica-se a terminação de papel; no segundo, acrescenta-se -es; no terceiro, cidadão utiliza o plural em -ãos; no quarto, o elemento nominal do composto recebe a marca plural. Compare ainda 'O lápis azul' e 'Os lápis azuis': o substantivo permanece graficamente invariável, enquanto o artigo e o adjetivo indicam plural. Justifique cada alteração e revise a concordância de todo o grupo nominal."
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
        "Nem toda palavra terminada em -inho ou -ão representa grau produtivo. Algumas formas possuem significado lexical próprio, como portão em relação a porta.",
        "Aumentativos e diminutivos não descrevem apenas dimensões mensuráveis. O contexto e a intenção comunicativa podem atribuir valor afetivo, depreciativo, irônico ou intensificador. Em 'Que livrinho interessante', o diminutivo pode indicar extensão reduzida ou apreciação; em 'Esse doutorzinho não me convence', pode sugerir depreciação. Formas analíticas, como casa pequena e livro enorme, expressam tamanho por modificadores. Formas sintéticas, como casinha e casarão, empregam sufixos e podem adquirir sentidos especializados. Portão, por exemplo, designa convencionalmente uma estrutura de acesso, não apenas uma porta aumentada. A identificação exige observar se o sentido permanece composicional ou se há lexicalização e reconhecer que o efeito avaliativo depende da situação."
      ],
      "worked": [
        "Casinha pode indicar tamanho reduzido ou carinho.",
        "Em 'Que problemão!', o aumentativo intensifica a avaliação negativa.",
        "Compare 'A criança encontrou uma casinha de madeira' e 'Voltei para minha casinha depois de meses fora'. Na primeira frase, o diminutivo pode indicar dimensão física; na segunda, pode expressar afeto sem afirmar que a moradia é pequena. Em 'Espere um minutinho', a redução pode atenuar o pedido e produzir cortesia. Em 'Que golaço!', o aumentativo intensifica a avaliação positiva do gol, não suas dimensões. Reescreva cada exemplo com uma forma analítica, como casa pequena ou gol excelente, e observe quais efeitos permanecem e quais se perdem. A resposta deve relacionar o sufixo à intenção do falante, sem impor uma única interpretação fora de contexto."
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
        "O contraste entre artigo definido e indefinido depende da situação comunicativa. Um referente introduzido por artigo indefinido pode ser retomado por definido em frases seguintes.",
        "O artigo organiza a interpretação referencial de um grupo nominal. Um indefinido pode introduzir uma entidade ainda não identificada pelo interlocutor; um definido pode retomá-la, indicar conhecimento compartilhado ou apresentar uma classe em leitura genérica. Em 'O ser humano precisa de água', o artigo não aponta necessariamente para um indivíduo particular. Em 'Um aluno entregou o trabalho', o indefinido pode referir-se a uma pessoa específica cuja identidade ainda não é informada. Artigos também participam de contrações com preposições, como do, na e aos. A escolha entre presença, ausência e tipo de artigo afeta a leitura, mas não deve ser reduzida à oposição absoluta entre conhecido e desconhecido."
      ],
      "worked": [
        "'Vi um cachorro. O cachorro latiu': introdução e retomada do referente.",
        "Em 'O estudar exige disciplina', o artigo substantiva o infinitivo.",
        "Leia 'Uma pesquisadora apresentou um projeto. A pesquisadora explicou os objetivos do projeto'. Os indefinidos introduzem os referentes; os definidos retomam entidades já mencionadas. Em 'A pesquisadora entregou os documentos ao diretor', ao combina preposição a e artigo o. Compare com 'Uma pesquisadora entregou documentos a um diretor': a interpretação dos referentes é menos determinada para o leitor. Em 'O estudar requer constância', o artigo integra uma construção que substantiva o infinitivo. Escreva uma sequência de duas frases introduzindo uma entidade e retomando-a com artigo definido. Explique como essa escolha contribui para a continuidade temática, sem afirmar que todo artigo definido depende obrigatoriamente de uma menção anterior."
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
        "A revisão deve verificar concordância e efeitos de sentido, justificando escolhas pela função no contexto. Classificações não substituem a interpretação do enunciado.",
        "A leitura integrada de grupos nominais combina análise referencial, morfológica e sintática. Identifique primeiro o núcleo de cada grupo e a relação com seus determinantes; depois examine gênero, número e classificação lexical. Substantivos próprios individualizam referentes; comuns permitem categorização; coletivos apresentam conjuntos; abstratos podem nomear processos ou qualidades. Essas propriedades são independentes da função sintática. A mesma palavra pode ser sujeito em uma oração e objeto em outra. Em textos, artigos e retomadas nominais ajudam a manter a coesão, enquanto a concordância permite reconhecer vínculos entre constituintes. Uma revisão adequada deve justificar alterações de grafia e concordância sem modificar desnecessariamente a informação ou a perspectiva do autor."
      ],
      "worked": [
        "'Uma equipe apresentou o projeto': equipe é coletivo singular e projeto é substantivo comum.",
        "'A alegria das crianças contagiou a escola': alegria é abstrato e núcleo do sujeito.",
        "Analise 'Uma equipe de estudantes visitou a biblioteca municipal. A equipe registrou a beleza do acervo e apresentou dois relatórios'. Equipe é substantivo coletivo singular, inicialmente determinado por uma e retomado por a; estudantes integra o complemento nominal do grupo coletivo; biblioteca é substantivo comum e núcleo do objeto direto da primeira oração. Beleza nomeia uma qualidade abstrata; acervo designa uma coleção; relatórios é núcleo plural do objeto direto final. Compare a reescrita 'Os estudantes visitaram a biblioteca' e explique por que o verbo passa ao plural. Identifique ainda os artigos e as contrações do e da quando presentes. A revisão demonstra a independência entre classificação lexical, referência e concordância."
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
        "A caracterização pode ser objetiva ou avaliativa. Em textos argumentativos, a escolha de adjetivos revela posicionamentos e contribui para a construção da imagem do referente.",
        "Adjetivos podem classificar entidades, expressar avaliações ou atribuir estados circunstanciais. Em 'equipamento elétrico', elétrico delimita uma categoria; em 'equipamento excelente', excelente apresenta uma avaliação; em 'O equipamento ficou quente', quente funciona como predicativo e descreve um estado. A posição pode afetar interpretação, como em certo problema, que indica um problema não especificado, e problema certo, que pode indicar algo considerado correto ou inevitável, conforme o contexto. Nem todo adjetivo admite gradação em sua leitura classificatória. A análise deve distinguir a propriedade atribuída ao referente da função sintática exercida pelo adjetivo, observando também os efeitos argumentativos produzidos por escolhas avaliativas."
      ],
      "worked": [
        "Em 'A estrada longa terminou', longa modifica estrada.",
        "Em 'A estrada parecia longa', longa funciona como predicativo do sujeito.",
        "Compare 'A antiga diretora retornou' e 'A diretora antiga retornou'. Na primeira construção, antiga tende a indicar que a pessoa anteriormente exercia o cargo; na segunda, pode indicar uma diretora de longa permanência ou outra leitura contextual. Em 'A diretora estava preocupada', preocupada funciona como predicativo do sujeito. Reescreva 'O relatório apresentou dados relevantes' como 'Os dados apresentados no relatório eram relevantes': o adjetivo mantém a atribuição de relevância, mas passa de modificador nominal a predicativo. Indique o núcleo caracterizado em cada frase e avalie se o adjetivo expressa classificação, estado ou julgamento. O exercício evidencia a relação entre estrutura e sentido."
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
        "Adjetivos relacionais geralmente não admitem gradação na leitura classificatória. O contexto, entretanto, pode permitir usos figurados ou avaliativos.",
        "Adjetivos pátrios associam um referente a país, estado, cidade ou outra região, como brasileiro, mineiro e recifense. O vínculo pode expressar origem, pertencimento ou associação cultural, sem determinar necessariamente nacionalidade jurídica. Adjetivos relacionais classificam um substantivo por sua ligação a outra entidade ou domínio: energia solar relaciona-se ao Sol; política educacional, à educação; exame pulmonar, aos pulmões. Em leituras estritamente relacionais, intensificadores como muito normalmente não são adequados. Em usos figurados, entretanto, um mesmo adjetivo pode adquirir interpretação qualitativa. É importante reconhecer a relação efetivamente expressa, evitar generalizações culturais e observar que alguns gentílicos possuem formas alternativas consagradas."
      ],
      "worked": [
        "Literatura brasileira indica vínculo com o Brasil.",
        "Exame cardíaco indica relação com o coração, não intensidade de uma qualidade.",
        "Analise 'A equipe brasileira apresentou uma pesquisa ambiental sobre energia solar'. Brasileira indica vínculo com o Brasil; ambiental relaciona pesquisa ao meio ambiente; solar relaciona energia ao Sol. Nenhum desses adjetivos, na leitura proposta, exige uma escala de intensidade. Compare 'uma atitude muito brasileira' em um contexto figurado: muito pode intensificar uma avaliação cultural feita pelo falante, mas essa expressão não mede objetivamente pertencimento nacional. Transforme 'pesquisa sobre educação' em 'pesquisa educacional' e 'doença do pulmão' em 'doença pulmonar', verificando se a relação é preservada. Identifique o núcleo modificado e explique por que o significado depende da combinação nominal."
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
        "A análise deve verificar qual substantivo é modificado e qual relação é estabelecida. Um grupo preposicionado também pode funcionar como complemento nominal ou adjunto adverbial.",
        "Um grupo preposicionado pode exercer função de modificador nominal e expressar origem, matéria, finalidade, posse ou relação temática. Em mesa de madeira, de madeira indica matéria; em encontro de estudantes, de estudantes caracteriza os participantes ou a vinculação do encontro; em luz do Sol, do Sol indica origem ou relação. A substituição por um adjetivo é possível em alguns casos, mas pode modificar o sentido: amor materno não equivale necessariamente a todo amor de mãe em qualquer contexto. Também existem grupos preposicionados que completam o significado de nomes, como necessidade de apoio, e grupos circunstanciais ligados ao verbo. A função deve ser determinada pela estrutura e pela interpretação."
      ],
      "worked": [
        "Amor de mãe pode corresponder a amor materno.",
        "Luz do Sol pode corresponder a luz solar.",
        "Compare 'Compramos uma mesa de madeira' e 'Trabalhamos de manhã'. De madeira modifica mesa e indica matéria; de manhã situa temporalmente o trabalho, funcionando adverbialmente. Em 'A proteção dos dentes é importante', dos dentes pode integrar uma relação de complementação do nome proteção; a expressão proteção dentária apresenta uma reformulação possível, mas a troca não prova que toda construção preposicionada seja mero adjetivo. Analise ainda 'roupa de inverno' e 'roupa molhada': ambas caracterizam roupa, porém a primeira expressa finalidade ou adequação sazonal e a segunda atribui estado. Identifique o termo modificado e o tipo de relação antes de propor qualquer substituição."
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
        "A função predicativa exige atenção à totalidade dos referentes. A interpretação deve indicar claramente se o adjetivo caracteriza um ou vários núcleos.",
        "A concordância nominal estabelece relações de gênero e número entre o adjetivo e o substantivo caracterizado. Adjetivos biformes apresentam formas como novo e nova; uniformes, como feliz, não variam em gênero, embora possam flexionar em número. Quando há coordenação de substantivos, a concordância depende da posição do adjetivo, de sua função e da abrangência semântica. Em predicativos referentes a dois núcleos de gêneros diferentes, o masculino plural é a forma usual da norma-padrão. Na função atributiva, certas construções admitem concordância com o núcleo mais próximo, mas essa escolha pode gerar ambiguidade sobre quais elementos são caracterizados. A revisão deve favorecer clareza e respeitar a construção específica."
      ],
      "worked": [
        "Meninas estudiosas: feminino plural.",
        "O caderno e a mochila estavam novos: predicativo masculino plural.",
        "Corrija 'As pesquisadoras ficaram satisfeito com os resultados'. A forma adequada é 'As pesquisadoras ficaram satisfeitas com os resultados', pois satisfeitas é predicativo do sujeito feminino plural. Em 'O relatório e a planilha estavam completos', completos refere-se a ambos os núcleos e apresenta masculino plural. Compare com 'O relatório estava completo e a planilha estava completa': a divisão em orações permite concordância individual e explicita a abrangência. Em 'As tarefas difíceis foram concluídas', difíceis é uniforme em gênero, mas recebe plural. Reescreva grupos ambíguos repetindo o adjetivo quando necessário. Justifique cada flexão pelo núcleo caracterizado e não pela simples proximidade de palavras."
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
        "Alguns adjetivos apresentam comparativos sintéticos, como melhor e pior. Em certos contextos, formas analíticas são possíveis quando se comparam qualidades diferentes do mesmo referente.",
        "O comparativo explicita uma relação de superioridade, igualdade ou inferioridade entre referentes ou propriedades. A construção precisa preservar o mesmo critério de comparação: altura pode ser comparada com altura, velocidade com velocidade. Em 'mais eficiente que', mais introduz superioridade; em 'tão eficiente quanto', tão introduz igualdade; em 'menos eficiente que', menos introduz inferioridade. Melhor, pior, maior e menor são formas sintéticas em usos consagrados. Entretanto, em comparações de duas qualidades atribuídas ao mesmo referente, construções como mais bom que rigoroso podem ser interpretáveis conforme o contexto, embora outras formulações sejam preferíveis por clareza. A interpretação também exige identificar o elemento de referência, às vezes omitido por estar recuperável."
      ],
      "worked": [
        "Ana é mais alta que Pedro: superioridade.",
        "Ana é tão alta quanto Pedro: igualdade.",
        "Considere dois relatórios fictícios: A contém 12 páginas e B contém 18. Podemos dizer 'O relatório B é mais extenso que o A', pois comparamos a extensão pelo mesmo indicador. Se ambos tivessem 12 páginas, diríamos 'O relatório B é tão extenso quanto o A'. Em 'O relatório A é menos extenso que o B', a relação é expressa pela perspectiva inversa. Compare ainda 'Este método é melhor que o anterior': melhor é comparativo sintético de bom. Não confunda quantidade de páginas com qualidade do conteúdo, pois seriam critérios distintos. Formule uma comparação de desempenho explicitando o indicador utilizado e verifique se o segundo termo está claro."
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
        "A formação sintética apresenta variantes e formas lexicalizadas, como paupérrimo e pobríssimo. A escolha depende da norma, do registro e do adjetivo empregado.",
        "O superlativo absoluto expressa intensidade elevada sem exigir comparação explícita com um conjunto. Pode ser analítico, como muito difícil, ou sintético, como dificílimo. O relativo destaca um elemento em relação aos demais de uma classe: o mais difícil da lista ou o menos difícil da lista. A presença de artigo e de um conjunto de referência ajuda a identificar a leitura relativa. A formação sintética pode envolver alterações na base e formas eruditas consagradas, como celebérrimo e facílimo. Nem todo adjetivo apresenta uma forma sintética igualmente comum ou natural; em caso de dúvida, a construção analítica costuma oferecer clareza. O grau é uma escolha semântica e estilística, não uma medida objetiva sem critério declarado."
      ],
      "worked": [
        "Muito rápido e rapidíssimo são superlativos absolutos.",
        "A mais rápida da turma é superlativo relativo de superioridade.",
        "Classifique 'O exercício é muito difícil', 'O exercício é dificílimo' e 'O exercício é o mais difícil do capítulo'. A primeira frase apresenta superlativo absoluto analítico; a segunda, absoluto sintético; a terceira, relativo de superioridade, pois destaca o exercício dentro do capítulo. Em 'É o menos difícil da lista', há relativo de inferioridade. Reescreva 'A tarefa é extremamente simples' com uma forma sintética possível, 'A tarefa é simplicíssima', e compare o registro. Ao avaliar uma afirmação como 'a melhor ferramenta', identifique o grupo de comparação e os critérios antes de tratá-la como conclusão verificável. A análise gramatical distingue intensificação subjetiva e comparação contextual."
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
        "A mobilidade sintática permite deslocar muitos adjuntos adverbiais, embora a posição possa alterar a ênfase e a organização informacional.",
        "Advérbios temporais podem localizar uma ação em relação ao momento da fala, como ontem e amanhã, ou organizar uma sequência, como depois e antes. Advérbios espaciais podem indicar localização relativa aos interlocutores, como aqui, aí e ali, ou relações de posição, como perto e longe. A referência de hoje depende da data de enunciação; a referência de aqui depende do lugar ou espaço discursivo em que a fala ocorre. Certos advérbios também contribuem para continuidade textual e contraste. Seu deslocamento pode alterar foco ou ênfase sem mudar necessariamente as condições básicas do acontecimento. É preciso distinguir advérbios de expressões preposicionadas que exercem função adverbial."
      ],
      "worked": [
        "Ontem estudamos: ontem situa a ação no tempo.",
        "Os livros estão ali: ali indica lugar.",
        "Analise 'Ontem estudamos aqui; amanhã estudaremos lá'. Ontem e amanhã situam as ações no tempo; aqui e lá indicam referências espaciais. Se o enunciado for lido dias depois, a interpretação de ontem depende do momento original da fala. Reescreva 'Os alunos chegaram cedo à biblioteca' como 'Cedo, os alunos chegaram à biblioteca': cedo mantém valor temporal e o deslocamento destaca essa circunstância. À biblioteca é grupo preposicionado, não uma palavra pertencente à classe advérbio. Compare 'O livro está perto' e 'O livro está perto da janela', observando como a referência espacial se torna mais explícita. Identifique a circunstância e a forma linguística que a expressa."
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
        "A classe depende da função contextual. Muito pode ser advérbio invariável em muito cansadas ou quantificador variável em muitas tarefas.",
        "O advérbio de modo caracteriza a maneira de realização de uma ação, como cuidadosamente em ler cuidadosamente. O de intensidade modifica o grau de uma propriedade, ação ou outro advérbio, como muito em muito difícil e bastante em bastante longe. A distinção depende do elemento modificado, não da posição isolada. Formas terminadas em -mente podem expressar modo, avaliação, tempo ou outras relações, como provavelmente, atualmente e felizmente. Palavras como meio, bastante e muito podem apresentar funções distintas: meio cansada contém advérbio invariável, enquanto meia maçã contém numeral fracionário variável. O reconhecimento da classe exige analisar a relação sintática, o significado e a eventual flexão de gênero ou número."
      ],
      "worked": [
        "Ela respondeu calmamente: modo.",
        "As questões eram muito difíceis: intensidade.",
        "Compare 'As estudantes estavam muito cansadas' e 'As estudantes tinham muitas tarefas'. Muito intensifica cansadas e permanece invariável; muitas quantifica tarefas e concorda com o substantivo. Em 'Elas responderam calmamente', calmamente caracteriza o modo de responder. Em 'Elas provavelmente responderão', provavelmente expressa avaliação de possibilidade, não maneira de execução. Corrija 'As funcionárias estavam meias preocupadas': meio é advérbio de intensidade, portanto a forma adequada é 'meio preocupadas'. Compare com 'Compraram meias porções', em que meias quantifica porções. Indique o elemento modificado em cada ocorrência e explique por que a terminação -mente ou a possibilidade de flexão não deve ser examinada fora do contexto."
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
        "A posição e a extensão da locução podem influenciar a pontuação. Adjuntos adverbiais deslocados admitem ou exigem vírgula conforme a construção e a clareza.",
        "Uma locução adverbial expressa circunstância por meio de um grupo de palavras. Em à noite, de madrugada e pela manhã, situa acontecimentos temporalmente; em com cuidado e às pressas, indica modo; em na biblioteca e junto à janela, pode indicar lugar. A mesma estrutura preposicional pode exercer função diferente conforme o termo a que se relaciona. Em livro de matemática, de matemática modifica o nome livro, enquanto em estudou de manhã, de manhã modifica a predicação verbal. A posição dos adjuntos circunstanciais pode influenciar a pontuação: expressões deslocadas e extensas costumam ser isoladas por vírgula, enquanto adjuntos curtos admitem variação conforme a estrutura e o efeito pretendido."
      ],
      "worked": [
        "De manhã, estudamos: locução temporal.",
        "Ele respondeu com cuidado: locução de modo.",
        "Leia 'Durante a reunião, a equipe apresentou os resultados com clareza na sala principal'. Durante a reunião estabelece tempo; com clareza indica modo; na sala principal indica lugar no contexto apresentado. Reorganize a frase para 'A equipe apresentou os resultados com clareza durante a reunião, na sala principal'. A alteração da ordem pode mudar a distribuição da informação e a ênfase, sem exigir mudança de todos os significados. Compare 'A apresentação de resultados foi clara': de resultados relaciona-se ao substantivo apresentação e não desempenha automaticamente função adverbial. Classifique cada grupo indicando o termo modificado, a circunstância e a pontuação adequada. A atividade distingue locução, função sintática e organização discursiva."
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
        "Algumas formas apresentam usos distintos sem mudança gráfica. Compare alto em muros altos e falar alto, observando a função sintática e o significado.",
        "A diferença central está na relação estabelecida com outros elementos da oração. Adjetivos atribuem características a substantivos ou funcionam como predicativos; advérbios podem modificar verbos, adjetivos, outros advérbios ou a oração como um todo. Alguns adjetivos apresentam emprego adverbial invariável, como rápido em correr rápido e baixo em falar baixo. A concordância é uma pista, mas não resolve todos os casos: feliz é adjetivo uniforme em gênero e ainda pode variar em número. Também há palavras que mudam de classe conforme a construção, como bastante em bastantes motivos e bastante difícil. A análise deve identificar o núcleo modificado e verificar se a flexão se justifica pela função."
      ],
      "worked": [
        "As atletas correram rápido: rápido funciona adverbialmente.",
        "As atletas rápidas venceram: rápidas é adjetivo.",
        "Compare 'As atletas rápidas chegaram' e 'As atletas correram rápido'. Rápidas modifica atletas e concorda em feminino plural; rápido modifica correram e permanece invariável no emprego adverbial. Em 'As atletas chegaram cansadas', cansadas funciona como predicativo, atribuindo um estado às atletas, apesar de ocorrer depois do verbo. Em 'As atletas chegaram muito cansadas', muito intensifica cansadas e é advérbio. Compare 'Elas tinham bastantes razões' e 'Elas estavam bastante animadas': no primeiro caso há quantificação nominal variável; no segundo, intensidade invariável. Justifique cada ocorrência pelo termo modificado e reescreva uma frase alterando a classe da palavra sem perder a coerência do enunciado."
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
        "A interpretação depende da situação comunicativa: o referente de eu muda quando muda o falante. Em diálogos, essa alternância permite acompanhar as diferentes perspectivas.",
        "A distinção entre pessoa discursiva e pessoa gramatical explica por que você e vocês indicam interlocutores, mas normalmente exigem formas verbais de terceira pessoa. A expressão a gente inclui quem fala e costuma selecionar verbo no singular, ao passo que nós exige primeira pessoa do plural. As referências mudam quando muda o enunciador: eu, em uma entrevista, não designa sempre a mesma pessoa. Em discurso indireto, os pronomes podem exigir adaptação para que os participantes permaneçam identificáveis."
      ],
      "worked": [
        "Em 'Eu estudo', eu indica primeira pessoa do singular.",
        "Em 'Vocês estudam', vocês indica os interlocutores, com verbo na terceira pessoa do plural.",
        "Compare 'Eu entregarei meu trabalho a você', dito por Ana a Rui, e o relato 'Ana disse a Rui que entregaria o trabalho dela a ele'. A primeira pessoa da fala original passa a ser representada em terceira pessoa no relato. Em 'A gente terminou a atividade', o verbo terminou está no singular; em 'Nós terminamos a atividade', está no plural. Identifique ainda o interlocutor em 'Vocês receberam os avisos?' e explique por que receberam não é forma de segunda pessoa do plural. A diferença entre função comunicativa e concordância evita classificações contraditórias."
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
        "Os oblíquos tônicos aparecem frequentemente após preposição. A escolha entre eu e mim depende da função: em para eu estudar, eu é sujeito do infinitivo.",
        "Pronomes retos como eu, tu, ele e nós representam frequentemente o sujeito. Entre os oblíquos átonos, o, a, os e as funcionam tipicamente como objetos diretos, enquanto lhe e lhes representam geralmente objetos indiretos. Me, te e nos podem assumir funções distintas conforme a regência. Formas tônicas, como mim e ti, aparecem normalmente após preposição. Em construções com infinitivo, é necessário reconhecer quem exerce a função de sujeito: para eu estudar não tem a mesma estrutura de para mim."
      ],
      "worked": [
        "'Ela me viu': me é objeto direto.",
        "'Entreguei-lhe o livro': lhe é objeto indireto.",
        "Analise 'A professora me chamou e me entregou a prova'. Na primeira oração, chamar alguém seleciona objeto direto; na segunda, entregar algo a alguém seleciona destinatário, representado por me. Reescreva 'O professor corrigiu a redação' como 'O professor a corrigiu'; a retoma o objeto direto feminino. Em 'O professor respondeu ao aluno', uma retomada possível é 'O professor lhe respondeu'. Compare 'Trouxe o livro para mim' e 'Trouxe o livro para eu estudar': mim é complemento da preposição na primeira; eu exerce a função de sujeito do infinitivo na segunda."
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
        "Na tradição formal, Vossa é empregado ao dirigir-se à autoridade e Sua ao mencioná-la. A escolha concreta deve respeitar as convenções do documento e da instituição.",
        "Formas de tratamento dependem das relações sociais, da finalidade do documento e das convenções da instituição. Senhor e senhora podem marcar distância respeitosa, ao passo que você é frequente em interações cotidianas no Brasil. Expressões com Vossa são tradicionalmente usadas ao dirigir-se diretamente a uma autoridade; formas com Sua referem-se à autoridade na terceira pessoa. Mesmo quando indicam interlocutor, essas expressões selecionam concordância verbal de terceira pessoa. Os adjetivos predicativos podem concordar com o gênero da pessoa a quem se referem, conforme o contexto."
      ],
      "worked": [
        "'Vossa Excelência recebeu o documento?' dirige-se à autoridade.",
        "'Sua Excelência recebeu o documento' menciona a autoridade.",
        "Compare 'Senhora diretora, a senhora recebeu o relatório?' com 'A diretora informou que recebeu o relatório'. No primeiro caso há tratamento direto; no segundo há relato sobre terceira pessoa. Em uma comunicação formal que empregue Vossa Senhoria, a construção 'Vossa Senhoria pode encaminhar sua resposta' mantém pode e sua na terceira pessoa. Evite a combinação inconsistente com podes. Se o documento tratar da autoridade sem dirigir-se a ela, use a forma pertinente com Sua quando prevista pela convenção institucional. A atividade consiste em reescrever uma solicitação informal com tratamento adequado, sem presumir que toda situação profissional exige uma fórmula cerimoniosa."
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
        "Seu e sua podem gerar ambiguidade quando há vários referentes de terceira pessoa. Construções com dele ou dela ajudam a explicitar a relação.",
        "Possessivos relacionam entidades a pessoas do discurso, mas concordam geralmente com o elemento possuído, e não com o possuidor. Em minhas ideias, o feminino plural provém de ideias, enquanto a primeira pessoa identifica quem apresenta a relação. Seu e sua podem referir-se a diferentes participantes, especialmente em enunciados de terceira pessoa ou com você. As expressões dele e dela explicitam certos possuidores e podem desfazer ambiguidades. Nem todo vínculo é propriedade material: minha irmã, meu professor e minha pesquisa indicam relações de parentesco, interação ou autoria."
      ],
      "worked": [
        "'Minhas anotações': minhas concorda com anotações.",
        "'Ana encontrou Pedro e leu seu relatório': o possuidor pode ser ambíguo.",
        "Considere 'Carla apresentou seu projeto a Marina'. Sem informação adicional, o projeto pode ser interpretado como pertencente a Carla ou a outra pessoa relevante. Reescreva 'Carla apresentou a Marina o projeto da própria Carla' para explicitar autoria. Em 'Rui organizou suas pastas', suas concorda em feminino plural com pastas, embora Rui seja masculino. Passe 'Meu relatório foi concluído' para o plural: 'Meus relatórios foram concluídos'. Depois compare 'Nossa equipe venceu' e 'A equipe de vocês venceu', distinguindo a inclusão ou exclusão de quem fala. O exercício mostra que pessoa discursiva e concordância nominal são dimensões independentes."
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
        "Na organização textual, demonstrativos podem antecipar ou retomar informações. A interpretação exige observar a referência efetiva, não apenas memorizar regras espaciais.",
        "Demonstrativos relacionam a referência ao contexto físico, temporal ou textual. A oposição tradicional entre este, esse e aquele pode indicar proximidade de quem fala, proximidade do interlocutor ou afastamento de ambos. No português brasileiro contemporâneo, este e esse também apresentam sobreposição em muitos usos. Na organização textual, isto pode anunciar uma explicação e isso pode recuperar uma proposição anterior, embora a interpretação dependa do encadeamento. Formas invariáveis retomam conteúdos sem concordar com um substantivo expresso; formas flexionáveis podem acompanhar nomes ou substituí-los."
      ],
      "worked": [
        "'Isto é importante: revisar diariamente' antecipa informação.",
        "'Estudamos diariamente. Isso ajudou' retoma informação.",
        "Imagine dois livros sobre a mesa, um junto ao enunciador e outro distante. 'Este livro' pode indicar o primeiro e 'aquele livro', o segundo. No texto 'A proposta é esta: ampliar o horário', esta anuncia a informação seguinte. Em 'O horário foi ampliado. Isso beneficiou os alunos', isso recupera o acontecimento anterior. Compare 'Essas questões foram revisadas' com 'Isso foi revisado': no primeiro caso há referência nominal plural; no segundo, referência global. Ao revisar uma instrução, substitua demonstrativos vagos por nomes específicos quando houver mais de um referente possível. A clareza tem prioridade sobre uma oposição espacial aplicada mecanicamente."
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
        "A interpretação também depende da polaridade da oração. Em português, construções como não vi ninguém são regulares e expressam uma única negação semântica.",
        "Indefinidos expressam referência não individualizada, quantidade imprecisa ou abrangência variável. Alguém e ninguém referem-se normalmente a pessoas; algo e nada, a coisas ou conteúdos. Cada distribui a referência individualmente; todo pode expressar totalidade ou generalização conforme a construção. Algum antes do substantivo costuma indicar existência indeterminada, enquanto problema algum em contexto negativo reforça a ausência. Muitas formas flexionáveis concordam com o nome, como vários exemplos e várias questões. A posição e o contexto de negação influenciam a interpretação; não se deve atribuir um único valor lógico a todas as ocorrências."
      ],
      "worked": [
        "'Alguém telefonou': referente não identificado.",
        "'Não encontrei problema algum': ausência de problemas.",
        "Analise 'Todos os alunos receberam uma folha' e 'Cada aluno recebeu uma folha'. A primeira construção considera a totalidade; a segunda destaca a distribuição individual. Em 'Ninguém entregou resposta alguma', a negação envolve a inexistência de respostas entregues; não se trata de duas negações que se anulam na gramática do português. Compare 'Alguns documentos chegaram' com 'Documentos chegaram em grande quantidade': a primeira expressão deixa a quantidade indeterminada, sem afirmar que seja grande. Reescreva 'Alguém deixou isto aqui' identificando os referentes, se o contexto permitir. Se não houver evidência, mantenha a indeterminação em vez de inventar a identidade."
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
        "Qual e quanto podem apresentar flexões conforme a construção. A escolha depende do tipo de informação solicitada e da função sintática.",
        "Interrogativos delimitam a informação solicitada. Quem pede identificação de pessoa; que pode perguntar por natureza, identidade ou tipo; qual frequentemente solicita seleção ou identificação; quanto pergunta por quantidade e pode flexionar com o substantivo. A pergunta indireta integra outra construção e não precisa terminar com ponto de interrogação. Em 'Quero saber qual livro chegou', o interrogativo introduz a questão incorporada ao enunciado. Nem toda ocorrência de que ou quem é interrogativa: esses elementos também podem funcionar como relativos ou conectivos, dependendo da relação com um antecedente."
      ],
      "worked": [
        "'Quem chegou?' solicita identificação de pessoa.",
        "'Não sei quantos chegaram' contém interrogativa indireta.",
        "Transforme 'Quem enviou o arquivo?' em 'Não sei quem enviou o arquivo'. A primeira é pergunta direta; a segunda incorpora uma interrogativa indireta que funciona como complemento de sei. Em 'Quantas páginas faltam?', quantas concorda com páginas e solicita quantidade. Compare 'Qual relatório você escolheu?' e 'O relatório que você escolheu está pronto': qual introduz uma pergunta, enquanto que retoma relatório na oração relativa. Formule uma pergunta indireta sobre quantidade, como 'Gostaria de saber quantos alunos compareceram'. Identifique a informação ainda desconhecida e explique por que a classificação depende da função, e não apenas da palavra isolada."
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
        "Cujo estabelece relação possessiva e concorda com o termo seguinte, sem artigo entre ambos. Onde indica lugar na norma formal.",
        "O relativo conecta uma oração a um antecedente e exerce uma função sintática dentro dessa oração. Em 'O livro que comprei', que representa o objeto de comprei; em 'O aluno que chegou', representa o sujeito de chegou. A preposição exigida pela regência deve acompanhar o relativo quando necessária: a pessoa a quem me referi. Cujo expressa relação entre antecedente e nome seguinte, concordando com este último e normalmente sem artigo interposto. Onde tem valor locativo, sendo preferível reservar seu emprego relativo a antecedentes com sentido de lugar."
      ],
      "worked": [
        "'O livro de que preciso': precisar exige de.",
        "'A autora cujo livro li': cujo relaciona autora e livro.",
        "Analise 'A autora de quem falei escreveu o artigo que li'. De quem recupera autora e mantém a preposição exigida por falar de; que recupera artigo e funciona como objeto direto de li. Em 'O pesquisador cujas conclusões citei chegou', cujas concorda com conclusões, não com pesquisador. A forma cujas as conclusões é inadequada à norma-padrão. Compare 'A cidade onde moro' com 'A situação em que nos encontramos': o primeiro antecedente é espacial; o segundo pede uma construção não locativa. Reescreva duas frases independentes usando relativo e indique o antecedente, a função interna e a preposição, quando necessária."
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
        "Para revisar, explicite o referente por meio de substantivo, nome próprio ou expressão possessiva inequívoca. Preserve a informação original sem acrescentar fatos não estabelecidos.",
        "A interpretação de um pronome depende da estrutura, da proximidade entre candidatos a antecedente, do conhecimento compartilhado e da continuidade do discurso. A regra informal de escolher sempre o nome mais próximo falha em muitos contextos. Ambiguidades envolvendo possessivos, sujeitos de orações subordinadas e demonstrativos podem alterar responsabilidades ou instruções. Em documentos técnicos, a repetição estratégica de um nome costuma ser preferível a uma retomada obscura. A reescrita deve preservar o sentido pretendido e não acrescentar fatos ausentes do original."
      ],
      "worked": [
        "'Ana disse a Maria que ela venceu': ela pode indicar Ana ou Maria.",
        "'Ana informou Maria da vitória de Maria' explicita uma das interpretações.",
        "Considere 'Pedro avisou Luís que seu prazo terminava amanhã'. Seu pode relacionar-se a Pedro, Luís ou outro referente recuperável. Se o prazo é de Luís, escreva 'Pedro avisou Luís de que o prazo de Luís terminava amanhã'. Se é de Pedro, explicite o prazo de Pedro. Em 'O gerente mostrou o formulário ao técnico e ele assinou', não se pode concluir somente pela frase quem assinou. Reescreva as duas leituras possíveis e compare seus efeitos. Quando o autor não informar qual leitura é correta, sinalize a ambiguidade em vez de escolher uma interpretação arbitrária."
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
        "Em textos mais extensos, revise a cadeia de referências para garantir continuidade temática e evitar ambiguidades. A substituição deve preservar o sentido e a adequação ao registro.",
        "Uma revisão completa identifica o antecedente, a pessoa discursiva, a concordância, a função sintática e o efeito referencial de cada pronome. Pronomes pessoais podem substituir participantes; possessivos estabelecem relações; demonstrativos organizam referências; relativos conectam orações; indefinidos mantêm referências abertas; interrogativos delimitam perguntas. A mesma sequência gráfica pode desempenhar funções diferentes: o pode ser artigo ou pronome oblíquo, e que pode ser relativo ou conectivo integrante. A análise começa pelo contexto e pela estrutura, não pela memorização de listas isoladas."
      ],
      "worked": [
        "'Li o artigo e o recomendei': o retoma artigo como objeto direto.",
        "'A pesquisadora cujo estudo citei chegou': cujo estabelece relação possessiva.",
        "Leia 'Uma aluna apresentou seu projeto. Ela o explicou à professora, que lhe fez duas perguntas. Isso ajudou a turma'. Ela retoma aluna; o retoma projeto como objeto direto; que retoma professora e funciona como sujeito de fez; lhe representa a destinatária das perguntas; isso recupera o episódio ou resultado anterior. Seu pode exigir esclarecimento se houver outro possuidor relevante. Compare 'Quero saber quem apresentou o projeto': quem introduz interrogativa indireta, sem antecedente relativo expresso. Reescreva o primeiro trecho eliminando uma possível ambiguidade possessiva e indique as funções dos pronomes que permaneceram."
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
        "A análise deve considerar a relação entre sujeito e verbo e o contexto temporal. Uma forma verbal pode adquirir valores diferentes conforme a situação comunicativa.",
        "A estrutura verbal associa uma base lexical a marcas gramaticais que indicam, entre outras categorias, pessoa, número, tempo e modo. Na divisão tradicional de conjugação, os infinitivos em ar, er e ir formam três grupos, com padrões regulares e numerosas irregularidades. Formas homônimas podem exigir contexto: falamos pode representar presente ou pretérito perfeito na primeira pessoa do plural. Verbos auxiliares e principais também podem repartir a informação gramatical numa locução. A concordância com o sujeito não equivale à identificação do agente, pois há verbos de estado e construções passivas."
      ],
      "worked": [
        "Em estudávamos, a forma indica primeira pessoa do plural do pretérito imperfeito.",
        "Em partirão, a forma indica terceira pessoa do plural do futuro do presente.",
        "Compare 'Nós falamos diariamente' com 'Nós falamos ontem'. A mesma forma verbal recebe leitura presente habitual ou pretérito perfeito conforme os marcadores temporais. Em 'As equipes analisavam os dados', analisavam indica terceira pessoa do plural do pretérito imperfeito do indicativo. Passe a oração para o singular: 'A equipe analisava os dados'. Em 'As equipes estavam analisando os dados', estavam concentra a flexão de pessoa e número, e analisando apresenta a forma de gerúndio. Identifique o verbo principal e o auxiliar antes de classificar a construção. Explique por que contar palavras de aparência verbal não basta para identificar orações."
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
        "A interpretação temporal depende dos adjuntos e do gênero textual. A forma morfológica do presente não determina sozinha o momento do acontecimento.",
        "O presente não expressa exclusivamente o instante da fala. Pode indicar hábito, estado, regularidade, instrução, acontecimento narrado com efeito de atualidade ou futuro programado. Em 'A água ferve a determinada temperatura sob condições definidas', há uma generalização; em 'O trem parte amanhã', a forma presente recebe interpretação futura. O presente histórico pode tornar uma narrativa passada mais vívida, desde que o contexto temporal esteja estabelecido. Marcadores como agora, sempre, diariamente e amanhã auxiliam a interpretação, mas a análise deve considerar também o gênero textual e a situação de enunciação."
      ],
      "worked": [
        "Estudo diariamente expressa hábito.",
        "Amanhã viajo expressa futuro programado com forma de presente.",
        "Classifique 'Agora eu leio o aviso', 'Toda segunda eu leio os relatórios' e 'Amanhã eu leio o contrato'. A primeira pode indicar ação contemporânea à fala; a segunda, hábito; a terceira, compromisso futuro expresso no presente. Compare 'Em 1822, o narrador situa a declaração de independência e descreve o episódio no presente': a data pode estabelecer o enquadramento histórico sem exigir que todos os verbos estejam morfologicamente no passado. Reescreva o compromisso futuro usando futuro do presente: 'Amanhã eu lerei o contrato'. Observe o efeito de registro e explique por que a forma verbal e sua interpretação temporal não são sempre equivalentes."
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
        "A oposição envolve aspecto verbal, não apenas distância temporal. Uma ação longa pode ser expressa pelo perfeito quando apresentada como concluída.",
        "O contraste entre perfeito e imperfeito envolve perspectiva aspectual. O perfeito apresenta um evento como delimitado em relação ao ponto de referência passado; o imperfeito pode apresentar sua duração interna, repetição habitual ou cenário descritivo. Um acontecimento longo pode ser expresso pelo perfeito se for considerado em sua totalidade, como trabalhou durante dez anos. Uma situação breve pode aparecer no imperfeito se for apresentada em desenvolvimento. O contexto narrativo frequentemente combina os dois tempos para organizar acontecimentos principais e circunstâncias de fundo, sem que a duração real determine automaticamente a escolha."
      ],
      "worked": [
        "Estudei durante três horas: ação delimitada.",
        "Estudava quando o telefone tocou: situação em curso interrompida por acontecimento.",
        "Compare 'Durante dois anos, a equipe pesquisou o tema' e 'Naquela época, a equipe pesquisava o tema'. A primeira apresenta o intervalo como delimitado; a segunda descreve uma situação habitual ou em curso naquele período. Em 'Enquanto a professora explicava, a energia acabou', explicava estabelece o cenário e acabou apresenta o evento delimitado. Reescreva 'Todos os dias ela caminhava até a escola' como 'Ontem ela caminhou até a escola'. A primeira indica repetição no passado, a segunda, episódio situado. Explique por que não se deve confundir perfeito com ação necessariamente instantânea nem imperfeito com ação necessariamente inconclusa no mundo real."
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
        "Para interpretar a sequência, estabeleça primeiro o acontecimento de referência e depois identifique aquele que ocorreu anteriormente.",
        "O mais-que-perfeito marca anterioridade em relação a outro ponto passado, não simplesmente distância cronológica em relação ao presente. A forma simples, como chegara, e a composta, como tinha chegado ou havia chegado, podem cumprir essa função. No português brasileiro cotidiano, a construção composta é particularmente frequente. O ponto de referência pode estar expresso por outra oração ou ser recuperado pela narrativa. É importante distinguir tinha estudado, anterior a um marco passado, de estudava, que pode apresentar hábito ou situação simultânea. Advérbios como já ajudam a indicar a relação temporal, mas não substituem a interpretação da estrutura."
      ],
      "worked": [
        "Quando cheguei, ela já saíra: a saída antecedeu a chegada.",
        "Quando a prova começou, ele tinha revisado o conteúdo: a revisão ocorreu antes.",
        "Organize três eventos: às oito, a pesquisadora concluiu a análise; às nove, o supervisor chegou; depois, ambos discutiram o relatório. A frase 'Quando o supervisor chegou, a pesquisadora já havia concluído a análise' apresenta a conclusão como anterior à chegada. A forma 'já concluíra' pode substituir havia concluído com valor temporal semelhante e registro diferente. Compare 'Quando ele chegou, ela analisava os dados': nessa versão, a análise é apresentada em desenvolvimento no momento da chegada. Construa uma linha temporal com os dois eventos e indique qual está no mais-que-perfeito. A ordem das orações na frase não precisa coincidir com a ordem dos fatos."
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
        "O contexto permite distinguir previsão, promessa, hipótese e pedido atenuado. A mesma forma verbal pode desempenhar funções comunicativas diferentes.",
        "O futuro do presente pode marcar previsão, promessa, programação ou conjectura, como em 'Onde estará o arquivo?'. O futuro do pretérito relaciona um evento a um ponto passado ou expressa hipótese, cortesia ou informação não confirmada, conforme o contexto. Em 'Ela disse que voltaria', voltar é posterior ao momento passado de dizer. Em 'Se pudesse, viajaria', a forma integra uma construção hipotética. Nem todo futuro morfológico garante que o evento acontecerá; a interpretação depende de modalidade, condição e evidência. No uso cotidiano, construções perifrásticas com ir mais infinitivo também expressam futuridade."
      ],
      "worked": [
        "Amanhã estudarei: futuro do presente.",
        "Se tivesse tempo, estudaria: futuro do pretérito com condição hipotética.",
        "Compare 'A equipe entregará o projeto amanhã', 'A equipe disse que entregaria o projeto no dia seguinte' e 'A equipe entregaria o projeto se recebesse os dados'. A primeira projeta um evento em relação à fala; a segunda o situa depois de uma referência passada; a terceira apresenta uma hipótese condicionada. Em 'Você poderia enviar o arquivo?', poderia pode funcionar como pedido cortês, sem indicar exclusivamente um evento futuro. Reescreva a primeira frase com ir mais infinitivo: 'A equipe vai entregar o projeto amanhã'. Identifique as condições de cada interpretação e não transforme uma previsão gramatical em certeza factual."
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
        "A escolha do modo depende da construção e da intenção comunicativa. O subjuntivo não implica necessariamente que o acontecimento seja falso ou impossível.",
        "Os modos verbais organizam a apresentação do conteúdo e as relações sintáticas. O indicativo ocorre frequentemente em afirmações e descrições; o subjuntivo em construções de desejo, possibilidade, condição e dependência; o imperativo em instruções, pedidos e ordens. A escolha não se reduz à oposição certeza versus dúvida, porque a estrutura sintática também seleciona formas. Em 'Embora esteja cansado', o subjuntivo decorre da construção concessiva, mesmo que o cansaço seja conhecido. No imperativo dirigido a você, formas como faça e leia coincidem com formas do presente do subjuntivo; o imperativo negativo também utiliza formas do subjuntivo."
      ],
      "worked": [
        "Espero que você estude: subjuntivo.",
        "Estude com atenção: imperativo afirmativo dirigido a você.",
        "Compare 'Você revisa o texto', 'Espero que você revise o texto' e 'Revise o texto, por favor'. Revisa pertence ao presente do indicativo; revise, na segunda frase, pertence ao subjuntivo selecionado pela construção de desejo; na terceira, exerce função imperativa. Em 'Não revise sem consultar o original', há instrução negativa. Complete 'Se ele chegar cedo, começaremos a reunião': chegar é futuro do subjuntivo na oração condicional. Em 'Quando ele chega cedo, conversamos', chega está no indicativo e permite leitura habitual. Explique a diferença entre hipótese futura e regularidade, considerando a estrutura de cada período."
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
        "O particípio integra tempos compostos e construções passivas. Sua concordância depende da estrutura: com ter em tempos compostos, permanece invariável; na passiva com ser, concorda com o sujeito.",
        "As formas nominais não apresentam o mesmo conjunto de marcas temporais e modais das formas finitas. O infinitivo pode ser impessoal ou pessoal, como estudar e estudarmos, dependendo da construção. O gerúndio pode indicar desenvolvimento, simultaneidade ou circunstância, e seu valor depende do contexto. O particípio integra tempos compostos com ter ou haver e construções passivas com ser; na passiva, normalmente concorda com o sujeito, enquanto nos tempos compostos permanece invariável. Alguns verbos possuem particípios alternativos, cuja distribuição depende do uso consagrado. É preciso diferenciar forma nominal de função sintática efetivamente exercida."
      ],
      "worked": [
        "Estudar exige disciplina: infinitivo.",
        "As cartas foram enviadas: particípio concorda com cartas.",
        "Analise 'É importante estudarmos', 'Os alunos estavam estudando' e 'As questões foram resolvidas'. Estudarmos é infinitivo pessoal com referência à primeira pessoa do plural; estudando integra construção progressiva; resolvidas é particípio em passiva e concorda com questões. Compare 'Os alunos tinham resolvido as questões': resolvido permanece invariável no tempo composto com ter. Em 'Caminhando pela praça, encontrei um amigo', o gerúndio apresenta uma circunstância da ação principal. Verifique se o sujeito interpretado do gerúndio está claro, pois construções mal articuladas podem produzir ambiguidades. Identifique a forma nominal e explique seu papel em cada construção."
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
        "O auxiliar normalmente recebe as marcas de pessoa e número. O verbo principal contribui com o conteúdo lexical e assume a forma nominal exigida pela construção.",
        "Locuções verbais distribuem funções entre um auxiliar e um verbo principal, podendo expressar modalidade, aspecto, tempo ou voz. Em pode estudar, poder introduz possibilidade; em está estudando, estar marca progressividade; em tinha estudado, ter participa do tempo composto; em foi publicado, ser integra a voz passiva. A identificação de uma locução depende da unidade sintática e semântica, e nem toda sequência de dois verbos forma uma única oração. Em 'Desejo que você estude', há duas orações finitas. A análise deve considerar dependência, sujeito, flexão e função dos verbos, evitando contar automaticamente cada forma verbal como oração independente."
      ],
      "worked": [
        "Eles estão estudando: aspecto progressivo.",
        "Eles tinham estudado: pretérito mais-que-perfeito composto.",
        "Compare 'A pesquisadora vai publicar o artigo', 'A pesquisadora está publicando o artigo' e 'O artigo foi publicado pela pesquisadora'. A primeira construção projeta ação futura; a segunda descreve desenvolvimento; a terceira expressa passiva. Em 'A pesquisadora tinha publicado o artigo antes da reunião', o tempo composto marca anterioridade a um ponto passado. Identifique o elemento flexionado e a forma nominal em cada caso. Depois contraste 'O diretor autorizou que ela publicasse o artigo': autorizou e publicasse integram orações distintas, com relações de subordinação. Aplique o critério de unidade verbal antes de classificar o período como simples ou composto."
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
        "A transformação entre ativa e passiva exige preservar tempo, sentido e relações entre participantes. Nem todo verbo admite passivização natural.",
        "A voz relaciona os participantes do evento às posições sintáticas. Em uma passiva analítica, o objeto direto de uma construção ativa transitiva pode tornar-se sujeito paciente, e o agente pode ser expresso por grupo introduzido por por ou omitido. A passiva sintética com se ocorre em construções pertinentes e mantém concordância com o sujeito paciente na norma-padrão. Deve ser distinguida do se indeterminador, presente em construções como precisa-se de técnicos. Nem todo verbo admite transformação passiva natural, sobretudo quando não seleciona objeto direto. A mudança de voz reorganiza o foco informacional, sem necessariamente mudar o evento descrito."
      ],
      "worked": [
        "A equipe publicou o relatório torna-se O relatório foi publicado pela equipe.",
        "Vendem-se livros: livros é sujeito paciente e exige plural.",
        "Transforme 'Os técnicos revisaram as máquinas' em 'As máquinas foram revisadas pelos técnicos'. Máquinas passa de objeto direto a sujeito paciente; revisadas concorda no feminino plural. Uma versão sem agente é 'As máquinas foram revisadas', adequada quando o agente não é relevante ou não foi informado. Compare 'Revisam-se máquinas' e 'Precisa-se de técnicos'. Na primeira, máquinas é sujeito paciente e determina o plural; na segunda, de técnicos é complemento preposicionado, e o verbo permanece no singular. Justifique por que não se deve flexionar precisa-se apenas pela presença de um nome plural depois do verbo."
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
        "Em textos narrativos e argumentativos, a coerência temporal depende da relação entre as formas verbais. Mudanças de tempo podem ser legítimas quando correspondem a mudanças de perspectiva.",
        "A leitura integrada começa pela identificação da forma verbal, do sujeito, da flexão e da estrutura da oração. Em seguida, interpreta-se o tempo em relação à enunciação ou a outro marco temporal, o aspecto sob o qual o acontecimento é apresentado, o modo selecionado e a voz. A mesma forma pode receber interpretações diferentes conforme os marcadores discursivos, e uma locução pode combinar vários valores. Na revisão textual, alterações de tempo devem preservar a sequência dos fatos e o grau de certeza do enunciador. Alterações de voz podem mudar a ênfase ou omitir o agente sem autorizar inferências não sustentadas."
      ],
      "worked": [
        "Quando cheguei, ela estudava: perfeito e imperfeito organizam evento e cenário.",
        "Se estudasse, teria melhores resultados: condição hipotética e consequência.",
        "Analise 'Quando cheguei, os alunos estavam revisando a matéria; já tinham resolvido as questões e esperavam que a professora chegasse'. Cheguei apresenta evento delimitado; estavam revisando indica desenvolvimento; tinham resolvido estabelece anterioridade; esperavam descreve estado ou atividade em curso; chegasse está no subjuntivo em construção de expectativa. Reescreva 'Os alunos resolveram as questões' na passiva: 'As questões foram resolvidas pelos alunos'. Compare com 'Se revisassem, poderiam melhorar', que expressa condição hipotética e possibilidade, não garantia. Identifique forma, tempo, modo, aspecto ou voz em cada construção e justifique os valores pelo contexto."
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
        "Para analisar uma construção, identifique o termo regente e o termo introduzido pela preposição. Diferencie exigência sintática de circunstância acrescentada ao enunciado.",
        "A preposição introduz um constituinte e estabelece uma relação com outro elemento da estrutura. Pode ser exigida pela regência, como de em depender de apoio, ou introduzir circunstância, como em estudar com atenção. A mesma preposição pode expressar relações distintas: com indica companhia em viajar com amigos, instrumento em cortar com tesoura e modo em agir com cautela. O significado decorre da combinação entre a preposição, o termo regente e seu complemento. Uma análise cuidadosa distingue a classe invariável da função sintática desempenhada pelo grupo preposicionado."
      ],
      "worked": [
        "Em 'preciso de ajuda', de introduz complemento exigido pelo verbo.",
        "Em 'escreveu com lápis', com introduz instrumento.",
        "Compare 'A equipe depende de recursos', 'A equipe trabalha de manhã' e 'A equipe saiu de Campinas'. De introduz, respectivamente, complemento selecionado pelo verbo, circunstância temporal e referência de origem. Em 'O relatório sobre energia foi revisado', sobre relaciona o tema ao substantivo relatório. Já em 'O livro está sobre a mesa', sobre estabelece localização. Identifique o elemento a que cada grupo se liga e experimente retirar a expressão: a alteração pode deixar uma informação opcional de fora ou comprometer a construção regencial. O teste de retirada é apenas uma pista; a regência e o significado devem confirmar a classificação."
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
        "A classificação depende do emprego efetivo. Segundo pode indicar ordem como numeral ou conformidade como preposição; conforme pode também introduzir uma oração.",
        "A classificação tradicional distingue formas cuja função típica é preposicional de palavras originárias de outras classes que podem exercer função semelhante em determinados usos. Durante, conforme, segundo, mediante e salvo são frequentemente apresentados em listas de preposições acidentais, conforme a construção. Segundo pode ser numeral em segundo capítulo e preposição em segundo a pesquisa. Durante introduz uma referência temporal sem funcionar como verbo flexionado na oração. A classe depende do emprego efetivo; uma lista de formas não resolve todas as ocorrências. Locuções prepositivas, como a respeito de e por causa de, combinam palavras para estabelecer relação semelhante à de uma preposição."
      ],
      "worked": [
        "Durante a aula, os alunos anotaram: durante introduz circunstância temporal.",
        "Segundo o relatório, houve melhora: segundo indica conformidade com uma fonte.",
        "Analise 'Segundo o relatório, a produção aumentou' e 'O segundo relatório foi revisado'. Na primeira frase, segundo introduz a fonte da informação; na segunda, indica ordem e modifica relatório. Em 'Durante a aula, ninguém saiu', durante introduz intervalo temporal. Em 'Salvo exceções, todos participaram', salvo pode introduzir exclusão. Compare 'O técnico falou a respeito do equipamento': a respeito de funciona como locução prepositiva, com de contraído com o artigo o. Classifique cada expressão pelo papel que exerce e escreva um exemplo novo em que uma mesma palavra assuma função diferente."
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
        "Reconhecer os elementos originais permite analisar a regência e a determinação nominal. Nem toda ocorrência de a representa simultaneamente preposição e artigo.",
        "A união de preposições com determinantes e pronomes produz formas frequentes na escrita. De mais o resulta em do; em mais a, em na; por mais os, em pelos. A mais o produz ao, tradicionalmente classificado como combinação. A fusão de a com a ou as, em contextos regenciais pertinentes, é marcada pelo acento grave: à e às. O fenômeno não é uma regra de inserir acento antes de toda palavra feminina. É necessário verificar a presença da preposição e do artigo ou demonstrativo que permite a fusão. Algumas contrações também envolvem demonstrativos, como daquele e neste."
      ],
      "worked": [
        "Ao mercado resulta de a mais o.",
        "Na escola resulta de em mais a; à escola resulta de a mais a.",
        "Desfaça as formas em 'Cheguei ao mercado, passei pela praça e voltei da escola'. Ao corresponde a a mais o; pela, a por mais a; da, a de mais a. Em 'Fui à escola', o verbo ir seleciona a preposição a e escola admite artigo a nessa construção. Compare 'Fui a pé': não há artigo feminino a, portanto não ocorre a mesma fusão. Em 'Refiro-me àquela proposta', a preposição a funde-se com a inicial do demonstrativo aquela. Escreva uma frase com cada forma e indique seus componentes, distinguindo a regra de contração da interpretação semântica."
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
        "A revisão deve considerar a acepção do termo regente e a construção completa. A regência nominal também ocorre em expressões como necessidade de apoio e respeito a regras.",
        "A regência descreve as relações de seleção entre um núcleo e seus complementos. Alguns verbos selecionam preposição determinada em certo significado, enquanto outros mudam de construção conforme a acepção. Assistir a um filme, na norma-padrão tradicional, tem regência diferente de assistir um paciente no sentido de prestar assistência. Aspirar o ar e aspirar a um cargo também apresentam sentidos e estruturas distintos. Nomes e adjetivos podem selecionar complementos, como necessidade de apoio e favorável a uma medida. Uma preposição não deve ser acrescentada ou retirada mecanicamente sem verificar o sentido pretendido e a construção adotada."
      ],
      "worked": [
        "Gosto de música: gostar seleciona de.",
        "Sou favorável à proposta: favorável seleciona a, que se funde com o artigo.",
        "Compare 'A equipe assistiu ao documentário' e 'A equipe assistiu o paciente'. Ao combina a preposição exigida na acepção de ver com o artigo; o paciente é objeto direto na acepção de prestar assistência. Em 'A candidata aspira ao cargo', aspira significa almeja e seleciona a; em 'O equipamento aspira o ar', indica sucção e seleciona objeto direto. Corrija 'Sou favorável a proposta' para 'Sou favorável à proposta', se proposta estiver determinada pelo artigo feminino. Explique em cada exemplo como o sentido estabelece a relação regencial antes da eventual contração."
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
        "O valor de um conectivo depende do contexto. E pode sugerir sequência temporal, consequência ou contraste, além da adição propriamente dita.",
        "A coordenação aditiva combina elementos ou orações sem estabelecer, por si só, dependência sintática entre eles. E pode acumular fatos, ações ou argumentos; nem associa elementos negativos; não só... mas também forma uma construção correlativa de adição. O conectivo e também pode sugerir sequência temporal ou consequência pelo contexto, sem que toda ocorrência seja uma conjunção temporal ou conclusiva na classificação escolar. A pontuação depende da estrutura, da extensão e dos sujeitos envolvidos. É necessário distinguir a adição explícita das inferências pragmáticas que o leitor constrói com base no conteúdo das orações."
      ],
      "worked": [
        "Leu o texto e resolveu as questões: acréscimo de ações.",
        "Não telefonou nem escreveu: adição negativa.",
        "Leia 'A pesquisadora coletou as amostras e registrou os resultados'. E coordena duas ações e a ordem sugere sequência de trabalho. Em 'Ela não telefonou nem enviou mensagem', nem acrescenta uma segunda ação negada. Reescreva 'A ferramenta organiza conteúdos e gera exercícios' como 'A ferramenta não só organiza conteúdos, mas também gera exercícios'. A estrutura enfatiza a inclusão da segunda capacidade. Compare 'Apertou o botão e o aparelho ligou': a relação de consequência é inferida, embora e mantenha valor coordenativo básico. Identifique os elementos coordenados e explique o que a conjunção marca diretamente e o que depende do contexto."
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
        "A interpretação depende da compatibilidade entre alternativas. Ou pode expressar escolha exclusiva ou possibilidades não excludentes, conforme o contexto.",
        "A adversidade relaciona proposições por contraste ou quebra de expectativa. Mas, porém, contudo e entretanto podem realizar essa relação, embora apresentem posições e comportamentos sintáticos diferentes. A alternância expressa opções, possibilidades ou alternância de situações; ou não indica necessariamente exclusão lógica em todos os contextos. Em 'Leve documento ou comprovante', o sentido inclusivo ou exclusivo depende da regra estabelecida. Estruturas correlativas como ora... ora podem indicar alternância ao longo do tempo. A interpretação exige identificar quais segmentos se opõem ou quais opções são apresentadas, sem deduzir condições não expressas."
      ],
      "worked": [
        "Estudou bastante, mas não passou: quebra de expectativa.",
        "Ou revisamos hoje, ou revisamos amanhã: alternativas temporais.",
        "Compare 'O relatório estava completo, mas precisava de revisão' e 'O relatório estava completo ou precisava de revisão'. Mas estabelece contraste entre completude e necessidade de revisão; ou apresenta possibilidades, com interpretação dependente do contexto. Em 'Ora chovia, ora fazia sol', há alternância temporal. Reescreva 'Estudou muito; contudo, não concluiu a prova' usando mas e ajustando a pontuação: 'Estudou muito, mas não concluiu a prova'. Em uma instrução que aceite ambas as opções, explicite 'Envie o documento, o comprovante ou ambos'. A atividade demonstra que a classificação do conectivo não dispensa a análise de suas implicações."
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
        "A posição e a relação discursiva ajudam a distinguir valores. Pois posposto ao verbo pode ser conclusivo; antes do verbo, frequentemente introduz explicação.",
        "Conectivos conclusivos apresentam uma inferência ou consequência discursiva a partir de informação anterior. Portanto, logo e por conseguinte podem estabelecer essa relação, mas uma conclusão gramaticalmente marcada não é automaticamente logicamente válida. Conectivos explicativos introduzem justificativa para uma afirmação, ordem ou avaliação. Pois pode assumir valor explicativo ou conclusivo conforme posição e construção; por isso, a classificação não deve depender apenas da lista tradicional. A distinção entre explicação coordenada e causa subordinada exige examinar se o segundo segmento justifica o ato de enunciar ou apresenta motivo do acontecimento descrito."
      ],
      "worked": [
        "Estudou regularmente; portanto, estava preparado: conclusão.",
        "Feche a janela, porque está frio: justificativa da ordem.",
        "Leia 'Os dados foram conferidos; portanto, o relatório pode ser enviado'. Portanto introduz uma conclusão apoiada na conferência, embora outras condições possam existir. Em 'Não toque no equipamento, pois ele está quente', a segunda oração justifica a ordem. Compare 'O equipamento desligou porque superaqueceu': porque apresenta causa do desligamento no relato. Reescreva a recomendação com 'Não toque no equipamento: ele está quente' e observe que a relação explicativa pode ser inferida mesmo sem conjunção explícita. Identifique a proposição anterior, a conclusão ou justificativa e verifique se o raciocínio é coerente com as informações disponíveis."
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
        "A distinção envolve a relação entre os acontecimentos: a causa explica uma ocorrência, enquanto a condição estabelece uma hipótese ou requisito. O modo verbal pode contribuir para essa interpretação.",
        "Orações causais apresentam uma circunstância como motivo de outra situação, utilizando conectivos como porque, já que e visto que. Condicionais estabelecem uma hipótese, requisito ou circunstância de que depende a situação principal, frequentemente com se, caso e contanto que. A condição pode ser necessária, suficiente ou apenas relevante conforme o sentido do enunciado; a gramática isolada não determina todas essas relações lógicas. O emprego verbal também contribui para distinguir regularidade, possibilidade futura e hipótese contrafactual. É necessário separar causa efetivamente apresentada de condição hipotética, sem transformar uma possibilidade em acontecimento confirmado."
      ],
      "worked": [
        "Faltou porque estava doente: causa.",
        "Se estudar, terá mais chances: condição.",
        "Compare 'A aula foi cancelada porque faltou energia' e 'A aula será cancelada se faltar energia'. Na primeira, o texto apresenta a falta como causa de um cancelamento ocorrido. Na segunda, o cancelamento é projetado sob uma condição futura. Em 'Caso falte energia, utilizaremos outro laboratório', falte está no subjuntivo. Já 'Se a água atinge determinada temperatura sob certas condições, ocorre a mudança de estado' pode apresentar uma relação geral, dependendo do fenômeno descrito. Reescreva um fato causal como hipótese condicional e explique o que deixa de ser afirmado como ocorrido. Identifique a oração principal e a subordinada em cada caso."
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
        "Para identificar a relação, pergunte se a oração subordinada apresenta obstáculo, objetivo ou referência temporal. Observe também a seleção de modos verbais.",
        "A concessão introduz uma circunstância que contraria uma expectativa sem impedir o acontecimento principal: embora estivesse frio, saíram. A finalidade apresenta um objetivo, frequentemente com para que ou a fim de que; não afirma necessariamente que esse objetivo foi alcançado. A relação temporal localiza acontecimentos em sequência, simultaneidade ou duração, usando quando, enquanto, assim que e outros conectivos. Uma mesma forma pode assumir valor diferente conforme o contexto. O modo verbal contribui para a interpretação, especialmente em finalidades e concessivas, mas não é suficiente para classificar uma oração sem examinar o sentido."
      ],
      "worked": [
        "Embora estivesse cansado, estudou: concessão.",
        "Revisou para que pudesse explicar o assunto: finalidade.",
        "Analise 'Embora estivesse cansada, a aluna revisou o texto para que pudesse apresentá-lo quando a aula começasse'. Embora introduz concessão; para que pudesse apresentá-lo indica finalidade; quando a aula começasse estabelece uma referência temporal dentro da construção. Não se pode concluir que a apresentação realmente ocorreu apenas pela finalidade expressa. Compare 'Enquanto a professora explicava, os alunos anotavam': as duas ações são apresentadas em simultaneidade. Reescreva a concessiva usando coordenação adversativa: 'A aluna estava cansada, mas revisou o texto'. O contraste permanece, porém a relação sintática muda de subordinação para coordenação."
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
        "Em textos argumentativos, escolha conectivos que expressem relações efetivamente sustentadas pelas ideias. A presença de portanto não transforma uma afirmação sem fundamento em conclusão válida.",
        "A análise de conectivos deve separar categoria gramatical, estrutura sintática e relação semântica. Coordenação e subordinação organizam a dependência entre segmentos; adição, contraste, causa, condição, finalidade e conclusão descrevem relações de sentido. Algumas relações podem existir sem conectivo expresso, e um mesmo conectivo pode receber valores diferentes. Para revisar um texto argumentativo, identifique quais afirmações funcionam como razões e quais funcionam como conclusões, verificando se o vínculo é sustentado. A simples inclusão de portanto não torna uma conclusão válida, assim como a presença de porque não comprova a causa factual apresentada."
      ],
      "worked": [
        "Embora chovesse, saiu: concessão; chovia, mas saiu: contraste coordenado.",
        "Estudou porque queria aprender: causa; estudou para aprender: finalidade.",
        "Compare 'Estudou, por isso melhorou', 'Melhorou porque estudou' e 'Se estudar, poderá melhorar'. As duas primeiras apresentam vínculo causal ou conclusivo no relato, com organização sintática diferente; a terceira estabelece hipótese e possibilidade, não resultado garantido. Em 'Embora estudasse, não melhorou', a concessão contraria uma expectativa. Reescreva uma sequência de frases usando conectivos distintos e observe a mudança de sentido. Em 'O arquivo não foi encontrado; portanto, foi apagado', a conclusão pode ser precipitada, pois outras causas são possíveis. A atividade exige justificar tanto a classificação gramatical quanto a coerência da relação expressa."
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
        "Para contar orações, identifique os núcleos verbais e examine se os verbos formam uma locução ou pertencem a estruturas independentes.",
        "A frase é uma unidade comunicativa interpretável em contexto, mesmo sem estrutura verbal, como 'Silêncio!'. A oração contém um núcleo verbal, que pode ser simples ou constituído por locução. O período é uma unidade delimitada na escrita por pontuação terminal e pode conter uma ou várias orações. A contagem não se baseia exclusivamente no número de formas verbais: estava lendo constitui uma locução, enquanto afirmou que leu apresenta dois núcleos finitos em estruturas distintas. Orações reduzidas também podem conter formas nominais com valor oracional próprio. A análise precisa considerar a dependência entre os constituintes."
      ],
      "worked": [
        "Socorro! é frase sem verbo.",
        "Os alunos chegaram e começaram a prova contém duas orações.",
        "Classifique 'Que surpresa!', 'Os alunos estavam estudando' e 'Os alunos estudaram porque a prova se aproximava'. A primeira é frase nominal; a segunda é período simples com locução verbal; a terceira é período composto com oração principal e subordinada causal. Em 'Ao chegar, ela abriu a porta', ao chegar constitui oração reduzida de infinitivo com valor temporal. Compare com 'Ela vai abrir a porta', em que vai abrir pode constituir locução verbal. Identifique os núcleos, delimite as orações e explique por que duas formas verbais não indicam necessariamente duas orações independentes."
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
        "A posição do sujeito não é fixa: ele pode aparecer depois do verbo. Identifique a concordância e a estrutura antes de classificar.",
        "O sujeito pode apresentar um único núcleo lexical ou mais de um, mesmo quando o grupo contém vários modificadores. Em 'Os resultados dos testes chegaram', resultados é o único núcleo, portanto o sujeito é simples. Em 'Os resultados e os relatórios chegaram', resultados e relatórios constituem núcleos coordenados, formando sujeito composto. O sujeito pode vir depois do verbo, especialmente em certas construções intransitivas. A concordância é uma evidência importante, mas a análise também deve considerar a estrutura argumental do verbo. O agente semântico nem sempre é sujeito, como mostram construções passivas."
      ],
      "worked": [
        "Os estudantes chegaram: sujeito simples, núcleo estudantes.",
        "Pedro e Ana chegaram: sujeito composto, núcleos Pedro e Ana.",
        "Analise 'Chegaram ao laboratório os equipamentos novos'. A flexão chegaram concorda com equipamentos, núcleo do sujeito simples posposto. Em 'O engenheiro e a técnica chegaram', dois núcleos coordenados formam sujeito composto. Compare 'O conjunto de peças chegou': conjunto é núcleo singular; de peças não constitui segundo núcleo do sujeito. Transforme 'A equipe revisou os relatórios' em 'Os relatórios foram revisados pela equipe': relatórios torna-se sujeito paciente. Identifique os núcleos e justifique a concordância, evitando confundir posição inicial, quantidade de referentes e função sintática."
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
        "Com verbo transitivo indireto, intransitivo ou de ligação acompanhado de índice de indeterminação se, a forma verbal permanece na terceira pessoa do singular.",
        "O sujeito oculto ou desinencial é recuperável pela flexão verbal ou pelo contexto, mesmo quando não aparece como grupo nominal explícito. Na indeterminação, a identidade do participante não é especificada, como em 'Bateram à porta', quando não há antecedente recuperável, ou 'Precisa-se de profissionais'. A terceira pessoa do plural não indica indeterminação se o sujeito estiver claramente recuperável do texto anterior. O se indeterminador deve ser distinguido do se apassivador: em 'Vendem-se livros', livros pode ser sujeito paciente e determina concordância plural. A estrutura do verbo é decisiva para a classificação."
      ],
      "worked": [
        "Estudamos ontem: sujeito oculto nós.",
        "Precisa-se de funcionários: sujeito indeterminado.",
        "Compare 'Os técnicos chegaram. Revisaram o aparelho' e 'Revisaram o aparelho durante a noite', dito sem indicar quem. Na primeira sequência, o sujeito de revisaram é recuperável como os técnicos; na segunda, pode estar indeterminado. Em 'Precisamos de ajuda', a flexão permite recuperar nós. Já 'Precisa-se de ajuda' apresenta indeterminação com verbo no singular. Compare com 'Alugam-se salas': salas funciona como sujeito paciente na análise tradicional da passiva sintética. Explique por que a simples ausência de pronome ou a presença de se não determina uma única classificação."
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
        "A interpretação lexical é decisiva: chover pode admitir sujeito em sentido figurado, como em choveram críticas. Existir, diferentemente de haver existencial, concorda com seu sujeito.",
        "Verbos impessoais são empregados sem sujeito sintático em determinadas acepções. Haver no sentido de existir ou ocorrer permanece normalmente na terceira pessoa do singular; fazer indicando tempo decorrido ou certas condições atmosféricas também é impessoal. Verbos meteorológicos podem ser impessoais em sentido literal, mas adquirir sujeito em usos figurados, como 'Choveram críticas'. Em locuções com haver existencial, a impessoalidade pode refletir-se no auxiliar: deve haver soluções. Existir, por outro lado, admite sujeito e concorda com ele. A classificação depende do sentido e da estrutura, não somente da identidade lexical do verbo."
      ],
      "worked": [
        "Havia muitos livros: haver impessoal.",
        "Faz três anos que estudo: fazer temporal impessoal.",
        "Corrija 'Houveram muitos problemas' para 'Houve muitos problemas' quando haver significa ocorrer. Compare 'Existiram muitos problemas', em que problemas é sujeito plural de existir. Em 'Faz cinco meses que começamos', fazer temporal permanece singular; em 'Os alunos fazem exercícios', fazer possui sujeito plural e outra acepção. Analise 'Deve haver alternativas' e 'Devem existir alternativas': o primeiro apresenta impessoalidade, o segundo concordância com alternativas. Em 'Choveram elogios', o sentido figurado permite sujeito plural. Registre o significado verbal que justifica cada construção antes de aplicar a regra."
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
        "A classificação do verbo depende do contexto. Andar pode expressar deslocamento ou funcionar como ligação em construções que indicam estado.",
        "A classificação tradicional do predicado considera seu núcleo. No verbal, o núcleo é um verbo significativo; no nominal, um predicativo atribui estado ou característica ao sujeito, articulado por verbo de ligação. Verbos como estar, ficar e permanecer podem desempenhar funções diferentes conforme a construção. Em 'A aluna ficou satisfeita', satisfeita é predicativo; em 'A aluna ficou na biblioteca', a interpretação de permanência e localização pode levar a outra análise conforme a gramática adotada. A presença de um verbo frequentemente chamado de ligação não determina sozinha a categoria do predicado."
      ],
      "worked": [
        "A criança correu no parque: predicado verbal.",
        "A criança estava contente: predicado nominal, núcleo contente.",
        "Compare 'A equipe trabalhou no laboratório' e 'A equipe estava satisfeita'. Trabalhou expressa a atividade central do predicado verbal; satisfeita atribui um estado ao sujeito por meio de estava, constituindo núcleo nominal. Em 'O relatório parece completo', completo é predicativo e parece estabelece a ligação. Reescreva 'O relatório apresentou conclusões' como 'O relatório estava completo': as frases descrevem propriedades diferentes e não constituem mera troca de classificação. Identifique o sujeito, o predicado e seu núcleo, justificando o papel do verbo e a presença ou ausência de predicativo em cada exemplo."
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
        "A análise pode separar a ação e a caracterização em duas proposições relacionadas, preservando a interpretação original.",
        "O predicado verbo-nominal reúne um núcleo verbal significativo e um núcleo predicativo que atribui característica ao sujeito ou ao objeto. Em 'Os estudantes saíram satisfeitos', saíram indica acontecimento e satisfeitos caracteriza os estudantes. Em 'Consideramos as respostas adequadas', adequadas atribui uma propriedade ao objeto respostas. O predicativo deve ser distinguido do adjunto adnominal e do advérbio: em 'Compramos livros novos', novos pode integrar o grupo nominal, enquanto em 'Encontramos os livros molhados', molhados pode expressar estado observado. A análise depende da relação estabelecida e da interpretação contextual."
      ],
      "worked": [
        "Os atletas chegaram cansados: chegaram e cansados são núcleos.",
        "Consideramos a proposta adequada: adequada é predicativo do objeto.",
        "Compare 'As atletas chegaram cansadas', 'As atletas chegaram rapidamente' e 'As atletas cansadas chegaram'. Na primeira, cansadas é predicativo do sujeito e o predicado é verbo-nominal; na segunda, rapidamente expressa modo; na terceira, cansadas integra o grupo nominal que funciona como sujeito. Em 'O conselho declarou a proposta inviável', inviável é predicativo do objeto proposta, além do núcleo verbal declarou. Passe proposta ao plural: 'O conselho declarou as propostas inviáveis'. A concordância evidencia o vínculo predicativo. Explique como a posição e o sentido ajudam a distinguir caracterização nominal, circunstância e predicação secundária."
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
        "A classificação depende da acepção e do contexto, não apenas do verbo isolado. Uma mesma forma verbal pode apresentar estruturas diferentes.",
        "A transitividade depende da acepção verbal e da estrutura da oração. Um verbo pode selecionar objeto direto, objeto indireto, ambos ou não apresentar complemento obrigatório em determinado emprego. Comer pode ocorrer em 'Ela comeu a fruta' ou 'Ela já comeu', com objeto não expresso; a ausência de complemento não prova sempre mudança de classe lexical. Verbos de ligação articulam sujeito e predicativo em construções pertinentes. Grupos preposicionados podem ser complementos selecionados ou adjuntos circunstanciais. É necessário analisar o significado do verbo, sua regência e os participantes envolvidos, e não apenas perguntar se há alguma palavra depois dele."
      ],
      "worked": [
        "Comprou um livro: transitivo direto.",
        "Entregou o livro ao aluno: transitivo direto e indireto.",
        "Compare 'O aluno leu o artigo', 'O aluno gostou do artigo' e 'O aluno entregou o artigo à professora'. Ler seleciona objeto direto; gostar seleciona complemento introduzido por de; entregar admite objeto direto e destinatário introduzido por a. Em 'O aluno dormiu cedo', cedo é adjunto temporal, não objeto. Em 'O aluno ficou contente', contente é predicativo, não objeto direto. Compare ainda 'A equipe respondeu à pergunta' e 'A equipe respondeu rapidamente': a segunda pode omitir o conteúdo respondido. Identifique a regência de cada verbo no contexto e diferencie argumento, predicativo e circunstância."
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
        "Pronomes oblíquos podem substituir complementos e auxiliar a análise. O, a, os e as representam tipicamente objetos diretos; lhe e lhes, objetos indiretos.",
        "Objetos diretos e indiretos desempenham funções argumentais relacionadas à seleção verbal. O objeto direto normalmente não apresenta preposição exigida, embora existam objetos diretos preposicionados em construções específicas. O indireto é introduzido pela preposição selecionada na análise tradicional, como de em precisar de apoio ou a em obedecer às regras. Pronomes oblíquos fornecem pistas, mas não substituem o exame da regência: o e a retomam tipicamente objetos diretos, enquanto lhe costuma representar destinatários ou complementos indiretos compatíveis. Um mesmo verbo pode selecionar dois complementos e admitir omissão contextual de algum deles."
      ],
      "worked": [
        "Li o artigo: o artigo é objeto direto.",
        "Obedeci às regras: às regras é objeto indireto.",
        "Analise 'A professora entregou os certificados aos alunos'. Os certificados é objeto direto; aos alunos é objeto indireto, com preposição a e artigo os. Em 'A professora entregou os certificados ontem', ontem é adjunto temporal e não desempenha a mesma função do destinatário. Reescreva 'Ela revisou os textos' como 'Ela os revisou'. Em 'Ela obedeceu às normas', às normas constitui complemento indireto. Compare com 'Ela trabalhou na biblioteca', em que na biblioteca indica lugar. Identifique a relação exigida pelo verbo e explique por que a presença de preposição, isoladamente, não basta para classificar um objeto indireto."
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
        "A distinção depende do elemento modificado. Expressões preposicionadas podem desempenhar funções diferentes, inclusive complemento nominal, conforme sua relação semântica.",
        "Adjuntos adnominais relacionam-se a núcleos nominais, determinando ou caracterizando seus referentes. Artigos, numerais, adjetivos e determinados grupos preposicionados podem exercer essa função. Adjuntos adverbiais introduzem circunstâncias relativas ao evento ou à oração, como tempo, lugar, modo e intensidade. A posição linear não é decisiva: um grupo com de pode modificar substantivo, como livro de história, ou estabelecer circunstância, como saiu de manhã. Deve-se também distinguir adjunto adnominal de complemento nominal, considerando a seleção e o sentido do nome. Em casos ambíguos, o contexto orienta a leitura."
      ],
      "worked": [
        "Os livros novos chegaram: os e novos são adjuntos adnominais.",
        "Os livros chegaram ontem: ontem é adjunto adverbial de tempo.",
        "Em 'Os três estudantes atentos entregaram os relatórios ontem', os, três e atentos modificam estudantes; ontem indica tempo do acontecimento. Compare 'A reunião da manhã foi produtiva' e 'A equipe reuniu-se de manhã': da manhã caracteriza reunião, enquanto de manhã situa temporalmente a ação. Em 'A necessidade de recursos aumentou', de recursos completa o sentido de necessidade e recebe análise de complemento nominal. Reescreva 'Os alunos estudaram na biblioteca silenciosa' destacando na biblioteca como circunstância e silenciosa como caracterização de biblioteca. Identifique o núcleo ao qual cada modificador se liga antes de nomear sua função."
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
        "A revisão deve justificar as classificações pelas relações entre constituintes. Testes de substituição, concordância e deslocamento podem ajudar, mas nenhum deles resolve isoladamente todos os casos.",
        "A análise sintática começa pela delimitação da oração e identificação de seu núcleo verbal. Depois, localize o sujeito, quando houver, por concordância e estrutura, e delimite o predicado. Examine a transitividade, os complementos, os predicativos e os modificadores. Diferencie classe de palavra e função sintática: um adjetivo pode atuar como adjunto adnominal ou predicativo; um substantivo pode integrar sujeito ou objeto. Considere construções impessoais e sujeitos pospostos, que desafiam análises baseadas apenas na ordem. Uma resposta completa deve justificar as funções pela relação entre os constituintes e indicar eventuais ambiguidades relevantes."
      ],
      "worked": [
        "Os alunos atentos resolveram a prova ontem: sujeito simples, objeto direto e adjunto temporal.",
        "A turma ficou satisfeita: sujeito simples e predicado nominal.",
        "Analise 'Os técnicos experientes entregaram os relatórios ao supervisor durante a reunião'. Técnicos é núcleo do sujeito simples; os e experientes são adjuntos adnominais; entregaram é núcleo verbal; os relatórios é objeto direto; ao supervisor é objeto indireto; durante a reunião é adjunto temporal. Compare 'Os técnicos chegaram cansados': chegaram e cansados constituem os núcleos do predicado verbo-nominal. Em 'Havia relatórios na mesa', haver existencial é impessoal. Em 'Chegaram os relatórios', relatórios é sujeito posposto. Explique a concordância de cada verbo e evite atribuir automaticamente ao primeiro substantivo encontrado a função de sujeito."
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
        "Identifique os núcleos verbais antes de examinar os conectivos. Orações reduzidas podem apresentar infinitivo, gerúndio ou particípio sem conjunção explícita.",
        "O número de orações depende da organização dos núcleos predicativos, não apenas da quantidade de palavras verbais. Uma locução como estava lendo integra normalmente uma oração. Em 'A aluna leu e resumiu o texto', há dois núcleos verbais coordenados, com sujeito recuperável em ambos. Em 'A aluna disse que leu o texto', a oração introduzida por que depende sintaticamente do verbo disse. Orações reduzidas de infinitivo, gerúndio e particípio também podem integrar períodos compostos. A pontuação auxilia na delimitação, mas um período composto pode apresentar nenhuma vírgula."
      ],
      "worked": [
        "A turma estava lendo: período simples, com locução verbal.",
        "A turma leu o texto e respondeu às perguntas: período composto por coordenação.",
        "Compare 'O professor vai explicar o conteúdo', 'O professor explicou o conteúdo e resolveu exemplos' e 'O professor explicou que o conteúdo era importante'. A primeira contém uma locução e constitui período simples; a segunda apresenta coordenação; a terceira, subordinação substantiva. Em 'Terminada a aula, os alunos saíram', terminada a aula forma uma oração reduzida de particípio com valor temporal. Identifique os núcleos e a relação entre as orações. Não conte a palavra importante como verbo nem suponha que a presença de uma vírgula determine o número de orações."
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
        "Em narrativas, a coordenação assindética pode acelerar o ritmo. Em textos expositivos, a escolha da pontuação deve tornar clara a organização das informações.",
        "Orações coordenadas assindéticas são relacionadas sem conjunção explícita e podem apresentar relações de sequência, contraste, explicação ou consequência inferidas. A ausência de conectivo não significa ausência de relação semântica. Vírgulas, ponto e vírgula ou dois-pontos podem organizar a sequência, conforme o efeito pretendido e a estrutura. Cada oração possui seu núcleo verbal e pode compartilhar um sujeito recuperável no contexto. O leitor precisa distinguir o vínculo sintático da relação discursiva inferida. Introduzir uma conjunção na reescrita pode tornar explícita uma interpretação, mas também pode restringir a ambiguidade do original."
      ],
      "worked": [
        "Cheguei, sentei, esperei: três orações coordenadas sem conjunção.",
        "O prazo terminou; ninguém entregou o trabalho: relação inferida pelo contexto.",
        "Analise 'A pesquisadora abriu o arquivo, conferiu os dados, corrigiu os erros'. Há três orações coordenadas assindéticas, com sujeito recuperável nas duas últimas. Em 'O prazo acabou; ninguém entregou a atividade', o ponto e vírgula articula duas orações e o leitor pode inferir contraste ou consequência contextual. Reescreva a primeira sequência como 'A pesquisadora abriu o arquivo, conferiu os dados e corrigiu os erros': a última relação passa a ser sindética aditiva. Compare 'Não saia: a rua está alagada', em que a segunda oração justifica a primeira sem conjunção explícita. Justifique a interpretação sem confundi-la com classificação de um conectivo ausente."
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
        "A classificação considera a relação efetiva entre os segmentos. O conectivo e pode assumir valor contrastivo em determinados contextos, apesar de sua classificação tradicional como aditivo.",
        "Orações coordenadas sindéticas aditivas apresentam acréscimo por meio de e, nem ou estruturas correlativas. Adversativas apresentam contraste, correção ou quebra de expectativa por conectivos como mas e contudo. A coordenação articula orações que não ocupam uma função sintática interna uma da outra, embora dependam discursivamente do contexto. E pode sugerir relações adicionais, como sequência ou consequência, sem perder necessariamente a classificação básica. A escolha da pontuação considera o tipo de conectivo e a estrutura, não apenas uma pausa percebida na leitura. A reescrita deve conservar as relações de sentido pertinentes."
      ],
      "worked": [
        "Leu o capítulo e fez os exercícios: adição.",
        "Estudou muito, mas não concluiu a prova: contraste.",
        "Compare 'A aluna revisou a teoria e resolveu os exercícios' e 'A aluna revisou a teoria, mas não resolveu os exercícios'. E acrescenta uma ação; mas contrasta a expectativa gerada pela primeira oração com a ausência da segunda. Em 'Não revisou a teoria nem resolveu os exercícios', nem articula adição negativa. Reescreva 'A equipe coletou dados; contudo, não conseguiu analisá-los' usando mas, com a pontuação correspondente. Identifique os verbos de cada oração e indique o valor do conectivo. Explique por que substituir mas por e pode modificar o efeito argumentativo, mesmo preservando parte dos acontecimentos descritos."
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
        "A conclusão deve ser sustentada pelas premissas do texto. A simples presença de um conectivo conclusivo não garante validade lógica ao argumento.",
        "A coordenação alternativa articula opções ou situações alternadas, por meio de ou e construções correlativas. A interpretação exclusiva ou inclusiva depende da situação e de eventuais restrições explícitas. A conclusiva estabelece uma inferência discursiva com conectivos como portanto, logo e por conseguinte. A existência do conectivo conclusivo não demonstra que a inferência seja necessariamente válida. É necessário delimitar as orações, identificar a relação e examinar o fundamento da conclusão. Conjunções e expressões de valor conclusivo apresentam diferentes possibilidades de posição e pontuação, que devem ser respeitadas na reescrita."
      ],
      "worked": [
        "Ou você revisa hoje, ou revisa amanhã: alternância.",
        "O prazo expirou; portanto, as inscrições foram encerradas: conclusão.",
        "Analise 'Ou a equipe revisa hoje, ou apresenta o material amanhã sem revisão'. Há duas opções coordenadas; o contexto determina se podem ser combinadas. Em 'Os dados estavam incompletos; portanto, a análise precisou ser adiada', portanto introduz conclusão relacionada à primeira oração. Compare com 'Os dados estavam incompletos; logo, o pesquisador é incompetente': a classificação conclusiva permanece, mas a inferência não está sustentada apenas pela premissa. Reescreva uma alternativa inclusiva explicitando que ambas as opções são aceitáveis. Identifique o conectivo, a relação semântica e a coerência do raciocínio separadamente."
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
        "Observe o modo verbal, a intenção comunicativa e a dependência entre orações. A classificação não pode ser determinada exclusivamente pela conjunção empregada.",
        "A oração coordenada explicativa apresenta uma justificativa para a afirmação, ordem ou recomendação anterior. Em 'Feche a porta, porque está frio', a informação sobre o frio fundamenta a instrução. Uma oração subordinada causal, por sua vez, apresenta causa do acontecimento descrito na principal, como em 'A porta se fechou porque o vento soprou'. A fronteira entre explicação e causa pode depender da interpretação e da convenção gramatical adotada. Conectivos como porque e pois não determinam a classificação isoladamente. Observe se o segundo segmento justifica o ato de dizer ou descreve uma relação causal entre eventos."
      ],
      "worked": [
        "Feche a janela, porque está frio: justificativa da ordem.",
        "Não corra, que o chão está molhado: explicação da recomendação.",
        "Compare 'Não entre, porque o piso está molhado' com 'Ele escorregou porque o piso estava molhado'. Na primeira frase, a segunda oração justifica uma ordem; na segunda, apresenta a causa do escorregão. Em 'Apague a luz, que ninguém está na sala', que introduz justificativa da instrução. Reescreva a recomendação com dois-pontos: 'Não entre: o piso está molhado'. A relação explicativa pode permanecer mesmo sem conectivo explícito, mas a classificação sintática da ligação muda. Identifique os núcleos verbais e indique exatamente o que a informação posterior explica, sem utilizar uma lista de conjunções como único critério."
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
        "Identifique a estrutura da oração principal e a função preenchida pela subordinada. Preserve a preposição quando a regência do termo principal a exigir.",
        "Uma oração substantiva ocupa posição sintática normalmente compatível com um grupo nominal. Pode funcionar como sujeito, objeto direto, objeto indireto, complemento nominal, predicativo ou aposto na classificação tradicional. Conjunções integrantes que e se frequentemente introduzem essas estruturas, sem exercer a mesma função interna de um pronome relativo. O teste de substituição por isso pode ajudar: 'Espero que venha' equivale estruturalmente a espero isso. Contudo, a substituição deve preservar a regência e não é prova isolada. Orações reduzidas de infinitivo também podem exercer funções substantivas, como estudar em 'É necessário estudar'."
      ],
      "worked": [
        "Espero que você chegue: subordinada substantiva objetiva direta.",
        "É necessário que todos participem: subordinada substantiva subjetiva.",
        "Classifique 'É necessário que você revise', 'Desejo que você revise' e 'Tenho certeza de que você revisará'. A primeira oração subordinada funciona como sujeito de é necessário; a segunda, como objeto direto de desejo; a terceira, como complemento nominal de certeza, introduzido por de. Em 'Meu objetivo é que todos aprendam', a oração exerce função predicativa. Compare 'O aluno que revisou chegou': que retoma aluno e introduz uma oração adjetiva, não substantiva. Aplique o teste de substituição por isso onde for possível, identifique o núcleo regente e justifique a função sintática."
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
        "Para interpretar a restrição, identifique o antecedente e a propriedade usada para selecionar parte do conjunto. O relativo também desempenha função sintática dentro da subordinada.",
        "A oração adjetiva restritiva modifica um antecedente e contribui para delimitar quais referentes estão incluídos no grupo nominal. Geralmente introduzida por relativo, integra o grupo sem isolamento por vírgulas na escrita padrão. Em 'Os documentos que chegaram ontem serão revisados', o enunciado delimita o conjunto dos documentos relevantes. Não afirma necessariamente que existam outros documentos, mas permite distinguir o subconjunto descrito. O pronome relativo exerce função sintática dentro da subordinada e pode vir acompanhado da preposição exigida. A retirada da oração pode alterar a extensão da referência, mesmo quando a frase continua gramatical."
      ],
      "worked": [
        "Os alunos que estudaram passaram: a afirmação refere-se aos alunos que estudaram.",
        "O livro de que preciso chegou: a oração identifica o livro pertinente.",
        "Compare 'Os candidatos que entregaram os documentos foram convocados' com 'Os candidatos foram convocados'. Na primeira, a convocação é atribuída aos candidatos delimitados pela entrega; na segunda, a condição não aparece. Em 'O relatório de que precisamos chegou', de que recupera relatório e preserva a regência de precisar de. Reescreva 'Encontrei a pesquisadora. Você citou o trabalho da pesquisadora' como 'Encontrei a pesquisadora cujo trabalho você citou'. Identifique o antecedente e a função do relativo. Explique por que inserir vírgulas sem avaliar a referência pode mudar o sentido do enunciado."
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
        "A informação explicativa pode ser relevante para o argumento, embora não seja necessária para delimitar o referente. Sua retirada preserva a identificação, mas elimina conteúdo.",
        "A oração adjetiva explicativa acrescenta comentário sobre um referente ou grupo já delimitado. É normalmente isolada por vírgulas ou outra pontuação equivalente e não funciona como critério de seleção de um subconjunto. Em 'A biblioteca, que foi reformada, reabriu', a reforma é apresentada como informação adicional sobre a biblioteca identificada. Retirar a explicativa preserva a identificação básica do referente, embora elimine uma informação relevante. A classificação depende do sentido e não apenas da pontuação, porque vírgulas inadequadas podem contrariar a interpretação pretendida. O relativo mantém sua função sintática dentro da oração subordinada."
      ],
      "worked": [
        "Os alunos, que estudaram, passaram: a oração apresenta o estudo como informação sobre todos os alunos referidos.",
        "Brasília, que é a capital do Brasil, foi inaugurada em 1960: informação adicional sobre referente identificado.",
        "Compare 'Os equipamentos que foram calibrados podem ser usados' e 'Os equipamentos, que foram calibrados, podem ser usados'. Na primeira, a calibração delimita os equipamentos autorizados; na segunda, é apresentada como propriedade do conjunto já referido. Em uma instrução técnica, essa diferença pode alterar a abrangência da autorização. Retire a explicativa da segunda frase e obtenha 'Os equipamentos podem ser usados', preservando a referência básica. Identifique que como sujeito da passiva foram calibrados. Explique por que não se deve acrescentar vírgulas apenas para reproduzir uma pausa oral, especialmente quando a oração estabelece requisito de seleção."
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
        "Quando uma subordinada adverbial antecede a principal, a vírgula geralmente marca a separação. A escolha do conectivo deve preservar a relação lógica pretendida.",
        "Orações subordinadas adverbiais estabelecem relações circunstanciais com a oração principal. Podem indicar causa, condição, concessão, finalidade, tempo, comparação, conformidade, consequência ou proporção, entre outras classificações escolares. Os conectivos são pistas, mas a interpretação exige examinar a relação concreta: como pode introduzir causa, comparação ou conformidade em diferentes contextos. A oração pode preceder ou seguir a principal, e a ordem interfere na pontuação e na ênfase. Orações reduzidas também podem expressar circunstâncias sem conjunção explícita. É necessário identificar se a relação é hipótese, fato relatado, objetivo ou comparação, preservando o sentido."
      ],
      "worked": [
        "Embora estivesse cansado, estudou: concessiva.",
        "Quando a aula terminou, saímos: temporal.",
        "Analise 'Quando a aula terminou, os alunos revisaram a matéria porque tinham dúvidas'. Quando introduz relação temporal e porque apresenta motivo da revisão. Em 'Embora tivessem dúvidas, resolveram as questões', há concessão. Em 'Se tiverem dúvidas, consultarão a professora', há condição futura. Em 'Estudaram para que pudessem explicar o assunto', há finalidade sem garantia de resultado. Compare 'À medida que praticavam, melhoravam': a relação é proporcional na classificação tradicional. Reescreva 'Ao terminar a aula, os alunos saíram' com oração desenvolvida: 'Quando a aula terminou, os alunos saíram'. Identifique a oração principal e justifique o valor de cada subordinada."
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
        "Revise a pontuação, a regência dos relativos e a adequação dos conectivos. Justifique a classificação com base na estrutura e no sentido, não apenas na presença de uma palavra específica.",
        "Um período pode combinar coordenação e subordinação em diferentes níveis. Para analisar uma estrutura complexa, identifique os núcleos verbais, delimite as orações e determine quais constituintes estão subordinados a outros. Uma oração substantiva pode conter uma adjetiva, e uma oração principal pode coordenar-se com outra que compartilha uma subordinada circunstancial. A classificação deve indicar a função e o vínculo de cada oração, evitando tratar todos os conectivos como se operassem no mesmo nível. A interpretação também deve considerar o alcance das condições, negações e qualificações, porque uma pontuação ou divisão incorreta pode alterar a informação."
      ],
      "worked": [
        "Se estudar, aprenderá e poderá avançar: condição subordinada e coordenação aditiva entre as orações principais.",
        "Sei que o aluno que chegou cedo estudou: subordinada substantiva que contém uma adjetiva restritiva.",
        "Analise 'Espero que os alunos que revisaram o conteúdo resolvam as questões quando a aula começar'. Espero rege a subordinada substantiva objetiva direta que os alunos... resolvam as questões; que revisaram o conteúdo delimita alunos como adjetiva restritiva; quando a aula começar introduz circunstância temporal associada à resolução. Compare 'Se houver dúvidas, os alunos perguntarão e a professora responderá': a condição pode enquadrar as duas orações principais coordenadas. Represente os vínculos por indentação no caderno, identificando o núcleo regente de cada segmento. A classificação correta exige reconstruir a hierarquia sintática, não apenas contar verbos e nomear conectivos."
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
        "Para revisar a concordância, localize o verbo, identifique o sujeito e substitua o grupo nominal por um pronome pessoal correspondente.",
        "A concordância relaciona o verbo finito ao núcleo do sujeito, e não necessariamente ao substantivo imediatamente anterior. Um grupo nominal pode conter complementos, adjuntos e orações relativas com outros nomes no singular ou plural. A expressão 'O resultado das análises' tem núcleo resultado; já 'Os resultados da análise' tem núcleo resultados. Sujeitos pronominais também determinam pessoa e número: nós avaliamos, eles avaliam. Em construções passivas, o paciente pode ser o sujeito gramatical. Portanto, identificar quem pratica a ação é uma estratégia insuficiente para todas as orações."
      ],
      "worked": [
        "A lista de candidatos chegou: lista é núcleo singular.",
        "Chegaram os resultados: resultados é sujeito plural posposto.",
        "Compare 'A relação dos participantes foi publicada' e 'As relações dos participantes foram publicadas'. A alteração do núcleo exige mudança no auxiliar e no particípio da construção passiva. Em 'Faltaram dois documentos ao processo', documentos é sujeito posposto; o verbo deve permanecer no plural. Em 'O conjunto de documentos chegou', o núcleo conjunto determina o singular, mesmo com documentos imediatamente antes do verbo. Substitua cada sujeito completo por ele ou eles e confira a flexão. Em seguida, transforme os grupos nominais em sujeitos de número oposto, preservando os modificadores e ajustando a concordância de toda a oração."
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
        "Construções com núcleos sinônimos, gradação ou coordenação alternativa podem apresentar particularidades; a regra geral não elimina a necessidade de interpretar o contexto.",
        "Dois ou mais núcleos coordenados normalmente formam sujeito composto e exigem verbo no plural quando antecedem a predicação. A pessoa gramatical depende dos participantes: eu e você correspondem a nós; ela e você correspondem normalmente à terceira pessoa do plural no sistema brasileiro de tratamento. A coordenação com ou pode apresentar exclusão ou inclusão, de modo que o sentido interfere na concordância. A presença de vários nomes dentro de um mesmo grupo não caracteriza, por si só, vários núcleos coordenados. Diferencie complementação nominal de coordenação entre termos que compartilham a função de sujeito."
      ],
      "worked": [
        "Ana e Pedro chegaram: terceira pessoa do plural.",
        "Eu e Ana chegamos: primeira pessoa do plural.",
        "Em 'O gerente e a supervisora conferiram os dados', gerente e supervisora são núcleos coordenados, justificando conferiram. Compare 'O gerente da supervisora conferiu os dados': da supervisora modifica gerente, sem criar outro núcleo. Em 'Eu e os técnicos conferimos os dados', a primeira pessoa prevalece, por isso se emprega conferimos. Em 'Pedro ou Ana ocupará a única vaga', o contexto apresenta alternativas excludentes e favorece singular. Se ambos puderem participar de uma atividade, reformule com e para explicitar a inclusão. Justifique o número e a pessoa do verbo sem contar simplesmente os substantivos presentes antes dele."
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
        "A posição do sujeito não altera sua função. É necessário distinguir sujeito posposto de objeto direto antes de aplicar a regra.",
        "A inversão da ordem sujeito-verbo pode ocorrer por organização discursiva, apresentação de novos participantes ou características da construção. Com sujeito composto posposto, muitas construções admitem concordância plural com os núcleos ou concordância com o mais próximo. Essa possibilidade não autoriza flexionar indiscriminadamente qualquer verbo seguido de nomes plurais. É preciso reconhecer a existência de sujeito e verificar se os elementos coordenados participam da predicação. Quando a leitura exige participação conjunta, o plural evita dúvidas. A alternância normativa depende da construção; verbos pronominais recíprocos, por exemplo, podem exigir referência conjunta."
      ],
      "worked": [
        "Chegaram o diretor e a professora: concordância plural.",
        "Chegou o diretor e a professora: concordância por proximidade.",
        "Considere 'Chegaram o relatório e a planilha' e 'Chegou o relatório e a planilha'. Na construção apresentada, a primeira forma concorda com ambos os núcleos e a segunda, com o mais próximo. Em um registro técnico, prefira chegaram quando quiser destacar os dois itens recebidos. Compare 'Recebeu o relatório e a planilha': nessa frase, o grupo coordenado pode ser objeto direto de recebeu, e não sujeito posposto; a concordância dependerá de quem recebeu. Em 'Cumprimentaram-se os dois representantes', a leitura recíproca exige plural. Identifique função sintática e alcance da predicação antes de escolher a flexão."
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
        "Quando haver funciona como auxiliar de um verbo pessoal, pode flexionar normalmente. O verbo existir, por sua vez, concorda com seu sujeito.",
        "Haver existencial não atribui função de sujeito ao grupo nominal que indica aquilo que existe ou ocorre. Por isso, mantém a terceira pessoa do singular em diferentes tempos: há, havia, houve, haverá e haveria. Em construções como pode haver e deve haver, o auxiliar também permanece singular na norma-padrão. Essa propriedade não se transfere automaticamente para existir, acontecer ou ocorrer, que normalmente possuem sujeito. Haver pode ainda integrar tempos compostos, como haviam terminado, quando concorda com o sujeito da construção pessoal. A acepção e a função do verbo determinam a regra aplicável."
      ],
      "worked": [
        "Havia muitas dúvidas: haver existencial singular.",
        "Deve haver soluções: auxiliar singular.",
        "Revise 'Houveram atrasos e poderão haver novas dificuldades'. Na norma-padrão, escreva 'Houve atrasos e poderá haver novas dificuldades'. Ambas as ocorrências de haver são existenciais. Se substituir por existir, obtenha 'Existiram atrasos e poderão existir novas dificuldades', com concordância plural. Em 'Os alunos haviam terminado o exercício', haviam é auxiliar de terminado e concorda com alunos. Compare ainda 'Há três meses iniciamos o projeto', em que há indica tempo decorrido. Monte pares com haver e existir no presente, passado e futuro, observando que a equivalência aproximada de significado não implica identidade de estrutura sintática."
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
        "Em outros sentidos, fazer é pessoal e concorda normalmente com seu sujeito. A interpretação do significado precede a aplicação da regra.",
        "Fazer é impessoal em expressões que situam um intervalo temporal decorrido, como faz uma semana e fazia dois anos. O grupo numérico indica duração, não sujeito sintático. Em locuções como deve fazer três meses, a impessoalidade determina a forma singular do auxiliar. Fazer também pode indicar fenômeno meteorológico, como faz frio, sem sujeito. Quando significa realizar, produzir ou executar, é verbo pessoal e concorda normalmente com seu sujeito. A análise precisa separar usos temporais e meteorológicos de usos em que participantes realizam uma ação, sem aplicar a mesma regra a todas as formas do verbo."
      ],
      "worked": [
        "Faz cinco anos que trabalho aqui.",
        "Vai fazer dois meses desde a mudança.",
        "Corrija 'Fazem seis meses que a equipe começou e devem fazer dois anos desde a reforma'. A redação normativa é 'Faz seis meses que a equipe começou e deve fazer dois anos desde a reforma'. Os numerais expressam duração. Em 'Os técnicos fazem seis testes por semana', fazem concorda com técnicos, pois significa realizar. Compare 'Ontem fez frio' e 'Os ventiladores fizeram muito barulho': o primeiro uso é impessoal; o segundo tem sujeito plural. Reescreva uma expressão de tempo no passado, usando fazia, e no futuro, usando fará. Identifique o sentido antes de justificar cada flexão."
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
        "Expressões de quantidade avaliadas como unidade podem manter ser no singular, especialmente com predicativos como pouco, muito e suficiente.",
        "Nas indicações de horas, o verbo ser apresenta concordância usual com a expressão horária: é uma hora, são duas horas, é meio-dia e são doze horas. A palavra meia em uma hora e meia remete a meia hora, não a meio-dia. Em datas, construções como hoje é dia dez e hoje são dez de maio apresentam formas diferentes conforme a presença ou interpretação de dia. Também se emprega ser no singular em avaliações de quantidade tomada como um todo, como dez páginas é pouco para determinado propósito. Não se deve confundir essas construções com a regra dos demais verbos impessoais."
      ],
      "worked": [
        "São dez horas: concordância com dez.",
        "É meio-dia: expressão singular.",
        "Complete 'Agora ___ uma hora; daqui a pouco ___ duas horas'. As formas são é e são, respectivamente. Compare 'É meio-dia e meia' com 'São doze horas e trinta minutos': ambas podem indicar o mesmo horário, com estruturas diferentes. Em 'Hoje é dia quinze de agosto', dia é singular; em 'Hoje são quinze de agosto', a concordância acompanha a expressão numérica segundo uma construção admitida. Analise ainda 'Três horas é suficiente para esta etapa', com duração considerada globalmente. Em cada exemplo, determine se há indicação de hora, data ou avaliação de quantidade antes de selecionar a forma."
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
        "Antes de aplicar essas regras, determine se o relativo é efetivamente sujeito. Quando funciona como objeto, a concordância depende do sujeito da oração subordinada.",
        "O relativo que pode exercer função de sujeito ou de complemento dentro da oração que introduz. Quando é sujeito, a concordância acompanha o antecedente, como em 'Os alunos que chegaram'. Quando é objeto, o verbo concorda com o sujeito interno, como em 'Os relatórios que a técnica revisou'. Quem, em construções enfáticas como fui eu quem fez, admite tradicionalmente a terceira pessoa singular e, em certos usos normativos, a concordância com o antecedente. A análise requer delimitar a oração relativa, identificar sua função interna e só então aplicar a concordância. O antecedente não determina automaticamente toda flexão posterior."
      ],
      "worked": [
        "Fomos nós que organizamos: concordância com nós.",
        "Fui eu quem resolveu: terceira pessoa do singular.",
        "Compare 'Foram os técnicos que revisaram o equipamento' e 'Foram os equipamentos que o técnico revisou'. Na primeira, que é sujeito de revisaram e retoma técnicos; na segunda, que é objeto de revisou e o sujeito é o técnico. Em 'Fui eu quem conferiu os resultados', quem admite verbo na terceira pessoa singular; 'Fui eu quem conferi os resultados' representa variante tradicionalmente admitida. Reescreva a primeira frase com nós: 'Fomos nós que revisamos o equipamento'. Identifique cada sujeito e destaque o verbo interno da relativa. A atividade demonstra por que concordância por simples proximidade gera erros."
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
        "Sem complemento plural expresso, a concordância normalmente acompanha o núcleo singular. Outras expressões quantitativas podem seguir regras próprias.",
        "A concordância de expressões como a maioria dos participantes e parte dos documentos pode refletir a parcela tomada como unidade ou seus integrantes. Quando o complemento está no plural, a tradição normativa admite, em muitos casos, singular com o núcleo partitivo ou plural com o complemento. Essa flexibilidade não se estende a qualquer grupo nominal com de: em 'A lista dos participantes chegou', lista não funciona como expressão partitiva equivalente a maioria. Quantificadores percentuais, numerais e expressões aproximativas podem seguir padrões específicos. A escolha deve manter clareza e coerência, sem transformar uma variante admitida em obrigação universal."
      ],
      "worked": [
        "A maioria dos alunos compareceu: concordância com maioria.",
        "A maioria dos alunos compareceram: concordância com alunos, variante admitida.",
        "Compare 'A maioria dos candidatos compareceu' e 'A maioria dos candidatos compareceram'. Ambas são admitidas na construção apresentada; a primeira destaca a parcela, a segunda, os indivíduos. Já em 'A lista dos candidatos foi publicada', lista determina singular. Em 'Parte das amostras apresentou alteração', a concordância singular focaliza a parcela; 'Parte das amostras apresentaram alteração' focaliza os elementos. Se o complemento estiver omitido em 'A maioria compareceu', o singular é a escolha usual. Reescreva uma dessas frases com sujeito claramente plural, como 'Muitos candidatos compareceram', e explique como a alteração da estrutura elimina a possibilidade de variação."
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
        "A distinção exige examinar a transitividade e a possibilidade de passivização, não apenas a presença de se.",
        "A presença de se exige identificar a transitividade e a estrutura da oração. Na passiva sintética, um verbo transitivo direto ou direto e indireto admite sujeito paciente e concorda com ele. Com índice de indeterminação, o verbo permanece na terceira pessoa singular, como em precisa-se de pessoal ou trabalha-se muito. A conversão em passiva analítica é uma pista importante, desde que preserve sentido e estrutura. Outros empregos de se incluem reflexividade e reciprocidade, que não se confundem com essas categorias. Portanto, a posição de um grupo nominal plural depois do verbo não basta para decidir a concordância."
      ],
      "worked": [
        "Vendem-se apartamentos: apartamentos são vendidos.",
        "Precisa-se de funcionários: sujeito indeterminado, verbo singular.",
        "Compare 'Publicam-se relatórios' com 'Precisa-se de relatórios'. A primeira admite 'Relatórios são publicados', de modo que relatórios é sujeito paciente e exige plural. A segunda contém complemento introduzido por de, selecionado por precisar, e o verbo permanece singular com sujeito indeterminado. Em 'Os alunos se cumprimentaram', se expressa relação recíproca e o verbo concorda com o sujeito explícito. Revise 'Aluga-se apartamentos' para 'Alugam-se apartamentos' na norma-padrão. Em 'Trabalha-se com equipamentos especiais', a forma singular está adequada. Justifique cada classificação pela regência e pela função dos constituintes, não pela presença isolada do pronome."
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
        "Em textos formais, prefira construções claras e mantenha as variantes normativas quando forem pertinentes. Justifique cada correção pela regra aplicável.",
        "Uma revisão consistente começa por localizar todos os verbos finitos e as respectivas orações. Em seguida, distingue verbos pessoais de impessoais e identifica o núcleo do sujeito de cada construção. Verifique sujeitos coordenados, pospostos e expressões partitivas, respeitando as variantes admitidas. Em orações relativas, determine a função do relativo; em construções com se, diferencie passiva e indeterminação. O número de substantivos próximos ao verbo não é um critério confiável. Em textos técnicos, priorize formulações que permitam ao leitor reconhecer imediatamente quem ou o que participa da predicação."
      ],
      "worked": [
        "Existem problemas, mas há soluções: existir concorda; haver é impessoal.",
        "Faz dois anos que se vendem livros aqui: fazer temporal singular e passiva sintética plural.",
        "Revise 'Fazem três meses que se publica os relatórios; ainda existem dúvidas, mas houveram avanços'. A redação adequada é 'Faz três meses que se publicam os relatórios; ainda existem dúvidas, mas houve avanços'. Fazer temporal e haver existencial são impessoais; publicam concorda com relatórios, sujeito paciente; existem concorda com dúvidas, sujeito posposto. Compare 'A maioria dos técnicos conferiu os resultados' com a variante plural admitida nessa construção. Em 'Os resultados que a equipe conferiu foram arquivados', conferiu concorda com equipe, e foram arquivados, com resultados. Identifique as orações e fundamente cada ajuste pela estrutura correspondente."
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
        "Para revisar um grupo nominal, identifique seu núcleo e verifique separadamente cada modificador. Advérbios, por serem invariáveis, não seguem a mesma regra.",
        "A concordância nominal permite reconhecer vínculos entre substantivos e elementos determinantes ou caracterizadores. Artigos, demonstrativos, possessivos, certos numerais e adjetivos podem apresentar flexão de gênero e número de acordo com o núcleo relevante. Algumas formas são uniformes em gênero, como inteligente, mas variam em número; outras são invariáveis em determinados empregos. A existência de um substantivo plural próximo não obriga a flexão de todo modificador, pois um advérbio pode incidir sobre um adjetivo. Em grupos complexos, é necessário identificar qual núcleo cada elemento modifica e distinguir relações atributivas de predicativas."
      ],
      "worked": [
        "As novas propostas foram aprovadas: artigo e adjetivo concordam com propostas.",
        "Os documentos necessários chegaram: necessário recebe masculino plural.",
        "Passe ao plural 'A nova proposta técnica estava bastante detalhada'. Obtenha 'As novas propostas técnicas estavam bastante detalhadas'. Artigo, adjetivos e predicativo acompanham propostas; bastante permanece invariável porque intensifica detalhadas. Compare 'O conjunto de propostas estava completo': completo caracteriza conjunto, e não propostas. Em 'As propostas do conjunto estavam completas', o predicativo passa a concordar com propostas. Identifique o núcleo de cada grupo, marque o gênero e o número e justifique as formas escolhidas. Depois transforme um sujeito masculino singular em feminino plural e revise todos os elementos que dependem dele, sem alterar advérbios."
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
        "A concordância por proximidade pode criar ambiguidade sobre o alcance da caracterização. Em textos técnicos, prefira uma construção que explicite quais elementos possuem a propriedade.",
        "Na posição posposta, um adjetivo pode modificar conjuntamente dois substantivos coordenados ou apenas um deles. Se caracteriza ambos e os gêneros são iguais, a concordância plural mantém esse gênero; se são diferentes, a forma abrangente usual é masculino plural. Em certas construções atributivas, a norma admite concordância com o substantivo mais próximo, mas a interpretação pode tornar-se menos evidente. A função predicativa e a relação semântica devem ser analisadas separadamente. Em instruções, contratos e relatórios, repetir o adjetivo ou separar os grupos pode ser preferível quando a abrangência da propriedade precisa ser inequívoca."
      ],
      "worked": [
        "Comprou camisa e calça novas: ambas são novas.",
        "Comprou livro e revista novos: masculino plural abrange ambos.",
        "Compare 'Compramos mesa e cadeira novas' e 'Compramos mesa e cadeira nova'. A primeira explicita concordância abrangente no feminino plural; a segunda admite leitura em que nova caracteriza apenas cadeira ou concordância atributiva por proximidade, conforme o contexto. Em 'Compramos caderno e pasta novos', o masculino plural abrange os dois substantivos de gêneros diferentes. Se somente a pasta for nova, escreva 'Compramos um caderno e uma pasta nova'. Em 'O caderno e a pasta estavam novos', o predicativo caracteriza ambos. Reescreva cada caso para eliminar ambiguidades e explique quais referentes recebem a propriedade expressa."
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
        "A posição do adjetivo pode influenciar a interpretação e o alcance semântico. Quando houver risco de ambiguidade, repita o modificador ou reorganize o grupo nominal.",
        "A posição anterior do adjetivo em grupos nominais coordenados favorece tradicionalmente concordância com o primeiro núcleo. Em 'Demonstrou grande respeito e admiração', grande é uniforme em gênero; em 'Demonstrou sincera admiração e respeito', a forma feminina concorda com admiração. A ordem dos substantivos pode modificar a flexão sem alterar necessariamente o conjunto de qualidades pretendidas. Casos específicos envolvendo nomes próprios e determinadas relações de parentesco admitem padrões próprios. A regra de anteposição não deve ser transferida automaticamente a predicativos ou aplicada sem considerar a abrangência semântica. Quando necessário, a repetição do modificador esclarece a interpretação."
      ],
      "worked": [
        "Demonstrou profunda dedicação e respeito: profunda concorda com dedicação.",
        "Demonstrou profundo respeito e dedicação: profundo concorda com respeito.",
        "Compare 'Manifestou profunda admiração e respeito' com 'Manifestou profundo respeito e admiração'. A alteração da ordem muda a flexão porque o adjetivo atributivo anteposto concorda com o núcleo mais próximo. Para afirmar explicitamente a intensidade das duas atitudes, escreva 'Manifestou profunda admiração e profundo respeito'. Em 'A admiração e o respeito eram profundos', profundos atua como predicativo abrangente e apresenta masculino plural. Analise também 'As dedicadas Ana e Clara concluíram a atividade', construção em que a caracterização abrange dois nomes próprios. Explique por que posição, função sintática e referência precisam ser examinadas antes da escolha da concordância."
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
        "A distinção entre predicativo e advérbio depende da função. O predicativo caracteriza um participante; o advérbio modifica o processo ou outra propriedade.",
        "O predicativo estabelece uma predicação sobre o sujeito, atribuindo-lhe propriedade, estado ou classificação. Pode ocorrer com verbo de ligação, como em 'As tarefas estavam completas', ou com verbo significativo, como em 'As alunas chegaram cansadas'. Quando caracteriza mais de um núcleo de gêneros diferentes, o masculino plural é a concordância usual. Advérbios, por outro lado, podem modificar o acontecimento ou intensificar o predicativo e não concordam nominalmente. Um adjetivo pode ainda integrar o próprio grupo nominal como modificador atributivo. A distinção exige reconhecer a estrutura da oração, não somente a posição da palavra depois do verbo."
      ],
      "worked": [
        "As alunas chegaram cansadas: cansadas caracteriza as alunas.",
        "O professor e a diretora estavam satisfeitos: predicativo masculino plural.",
        "Compare 'As atletas chegaram cansadas', 'As atletas chegaram cedo' e 'As atletas cansadas chegaram'. Cansadas é predicativo na primeira e adjunto adnominal na terceira; cedo é advérbio na segunda. Em 'O pesquisador e a pesquisadora estavam satisfeitos', satisfeitos caracteriza os dois participantes. Acrescente bastante: 'estavam bastante satisfeitos'; o advérbio permanece singular. Reescreva 'A técnica saiu preocupada' com sujeito plural, obtendo 'As técnicas saíram preocupadas'. Identifique a propriedade atribuída ao sujeito e explique por que não se deve substituir preocupadas por uma forma invariável apenas por ocorrer depois de um verbo significativo."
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
        "A análise deve considerar a construção completa. Quando o sujeito é uma oração infinitiva, como em é necessário estudar, o predicativo permanece no masculino singular.",
        "Construções com ser e adjetivos como proibido, necessário, permitido e bom apresentam padrões tradicionais associados à determinação do sujeito nominal. Quando o nome ocorre genericamente, sem determinante, admite-se frequentemente a fórmula masculina singular, como 'É necessário autorização'. Quando o grupo apresenta artigo ou outro determinante, a concordância com o núcleo normalmente se manifesta: 'É necessária a autorização'. Orações substantivas e infinitivas, como revisar os dados, também favorecem o masculino singular. A regra não autoriza ignorar qualquer sujeito feminino; é preciso considerar a determinação, a estrutura e a formulação adotada no contexto."
      ],
      "worked": [
        "É proibido entrada: construção genérica tradicional.",
        "É proibida a entrada: concordância com sujeito determinado.",
        "Compare os avisos 'É proibido entrada' e 'É proibida a entrada de pessoas não autorizadas'. A primeira construção corresponde à fórmula genérica tradicional; a segunda apresenta o artigo a e concordância feminina. Em 'É necessário revisar os arquivos', o sujeito tem estrutura oracional, e necessário permanece singular. Já em 'São necessárias duas autorizações', o grupo nominal determinado exige concordância feminina plural. Reescreva um aviso genérico como frase com sujeito determinado e ajuste o adjetivo. Em textos administrativos, a versão 'A entrada é proibida' pode favorecer clareza. Justifique as formas pela estrutura e não apenas pela proximidade do substantivo."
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
        "Identifique se a palavra integra uma expressão fixa ou funciona como adjetivo. Essa distinção evita flexões indevidas em comunicações administrativas.",
        "Anexo e incluso funcionam frequentemente como adjetivos e, nesses empregos, apresentam flexão de gênero e número. A construção em anexo, ao contrário, funciona como expressão invariável. Convém distinguir 'Os relatórios estão anexos' de 'Os relatórios seguem em anexo', sem combinar as duas estruturas de maneira inadequada. A palavra obrigado, na fórmula tradicional de agradecimento, concorda com a pessoa que agradece, não necessariamente com quem recebe o agradecimento. Em outros usos, obrigado pode ser particípio ou adjetivo associado à obrigação. A interpretação da classe e da função é essencial para aplicar a concordância correspondente."
      ],
      "worked": [
        "Seguem anexas as planilhas: feminino plural.",
        "Os comprovantes estão inclusos: masculino plural.",
        "Revise a mensagem 'Segue anexo as duas planilhas e os comprovantes incluso'. Uma redação adequada é 'Seguem anexas as duas planilhas, e os comprovantes estão inclusos'. Também se pode escrever 'As duas planilhas e os comprovantes seguem em anexo'. A expressão fixa permanece invariável. Uma pessoa que se identifica no feminino pode empregar 'Muito obrigada', independentemente do gênero do destinatário; a forma masculina tradicional é 'Muito obrigado'. Compare com 'As empresas foram obrigadas a revisar os contratos', em que obrigadas integra uma construção verbal e concorda com empresas. Separe a fórmula de agradecimento dos demais usos."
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
        "A função sintática e o significado são critérios complementares. A substituição por metade ou um pouco ajuda a distinguir os empregos.",
        "Meio possui diferentes funções gramaticais. Como numeral fracionário, representa metade de uma unidade e flexiona segundo o substantivo: meio litro, meia hora e meias porções. Como advérbio de intensidade, equivale aproximadamente a um pouco e permanece invariável, mesmo diante de adjetivo feminino plural. Meio também pode ser substantivo, como em meio de transporte, com plural meios. A expressão meio-dia e meia contém uma referência subentendida a meia hora. A interpretação não deve ser decidida pela palavra seguinte isolada: observe o termo modificado, a possibilidade de substituição por metade e o sentido global."
      ],
      "worked": [
        "Tomou meia garrafa: metade da garrafa.",
        "As crianças estavam meio sonolentas: um pouco sonolentas.",
        "Compare 'A aluna bebeu meia garrafa e ficou meio enjoada'. Meia representa metade da garrafa e concorda com o substantivo; meio intensifica enjoada e é invariável. Passe para o plural: 'As alunas beberam meias garrafas e ficaram meio enjoadas', se cada uma bebeu meia unidade. Em 'Os meios de comunicação divulgaram a informação', meios é substantivo plural. Corrija 'As técnicas estavam meias preocupadas' para 'As técnicas estavam meio preocupadas'. Complete 'A reunião terminou ao meio-dia e meia', entendendo meia como meia hora. Justifique a forma pela categoria e pelo elemento modificado, sem recorrer à concordância por proximidade."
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
        "A substituição por muito ou muitos ajuda a identificar a função. A concordância deve refletir a estrutura, não apenas a proximidade de uma palavra plural.",
        "Bastante pode quantificar entidades ou intensificar uma propriedade. Na função quantificadora junto a substantivos contáveis, admite flexão plural, como bastantes razões. Quando modifica um verbo, adjetivo ou outro advérbio, permanece invariável. Em certos contextos, bastante significa suficiente, o que exige considerar também o sentido e não apenas a substituição por muitos. O teste de substituir por muito ajuda quando se distingue muito difíceis de muitas tarefas. Uma frase pode conter simultaneamente os dois empregos. A concordância nominal não depende da posição imediatamente anterior a uma palavra no plural, mas da relação estabelecida no grupo."
      ],
      "worked": [
        "Havia bastantes motivos: quantificador plural.",
        "As tarefas eram bastante difíceis: advérbio invariável.",
        "Analise 'Havia bastantes questões bastante difíceis'. O primeiro bastantes quantifica questões e admite plural; o segundo bastante intensifica difíceis e permanece invariável. Compare 'Os estudantes praticaram bastante', em que modifica o verbo, com 'Os estudantes realizaram bastantes atividades', em que quantifica atividades. Corrija 'As respostas estavam bastantes completas' para 'As respostas estavam bastante completas'. Reescreva 'Recebemos bastantes sugestões' usando muitas e verifique a concordância. Em 'A quantidade de materiais era bastante para a turma', a palavra pode expressar suficiência em função predicativa. Identifique o uso específico antes de generalizar a regra."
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
        "A locução a sós é invariável. A identificação do significado e da função permite escolher a forma adequada sem generalizar uma regra a todos os usos.",
        "Menos funciona como forma invariável em construções de quantidade ou comparação, sem feminino menas na norma-padrão. Só pode significar somente, como advérbio invariável, ou sozinho, como adjetivo que varia em número. A expressão a sós constitui locução fixa. Alerta apresenta emprego tradicional invariável em certas construções, mas também é registrado como adjetivo flexionável em usos pertinentes; portanto, não convém condenar automaticamente toda forma alertas. A análise deve considerar o significado e a categoria em cada frase, além de distinguir variação legítima de formas não previstas pela norma solicitada."
      ],
      "worked": [
        "Havia menos pessoas: menos não varia.",
        "Elas ficaram sós: adjetivo plural; elas só estudaram: advérbio.",
        "Compare 'As pesquisadoras só revisaram os dados' e 'As pesquisadoras ficaram sós no laboratório'. Só significa somente na primeira frase; sós significa desacompanhadas na segunda. Em 'As pesquisadoras conversaram a sós', a locução permanece fixa. Corrija 'Havia menas dúvidas' para 'Havia menos dúvidas'. Em 'Os técnicos permaneceram alerta durante o teste', a forma tradicional invariável é possível; o emprego adjetival alertas também é registrado. Escreva duas frases com só, alterando o sentido e verificando se o plural é necessário. Explique por que invariabilidade de menos não pode ser estendida a todos os usos das demais palavras."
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
        "A concordância deve preservar o alcance semântico pretendido. Quando houver mais de uma construção normativa, escolha a que comunique a informação com maior clareza.",
        "Uma revisão completa localiza os núcleos nominais e as relações de determinação, caracterização e predicação. Para cada forma variável, identifique gênero e número do referente pertinente. Em coordenações, verifique se o adjetivo caracteriza um ou todos os núcleos e considere sua posição. Depois examine palavras de classe variável conforme o contexto, como meio, bastante e só. Expressões fixas, como em anexo e a sós, não devem receber flexão por analogia com adjetivos. Por fim, confira se a correção mantém o sentido e a abrangência da caracterização pretendida, sem substituir variantes normativas apenas por preferência de estilo."
      ],
      "worked": [
        "Seguem anexos os documentos, bastante detalhados: anexos concorda; bastante intensifica.",
        "As candidatas estavam meio cansadas, mas satisfeitas: meio é invariável; os adjetivos concordam.",
        "Revise 'Segue anexo as planilhas; as técnicas estavam meias cansadas, mas bastantes satisfeitas com as novas proposta'. A versão adequada é 'Seguem anexas as planilhas; as técnicas estavam meio cansadas, mas bastante satisfeitas com as novas propostas'. Anexas concorda com planilhas; meio e bastante modificam adjetivos e permanecem invariáveis; novas e propostas integram grupo feminino plural. Compare 'Havia bastantes propostas', em que bastantes é quantificador variável. Em 'O relatório e a planilha ficaram completos', o predicativo abrange dois núcleos de gêneros diferentes. Identifique a função de cada termo e fundamente cada alteração, distinguindo concordância nominal de verbal."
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
        "Para revisar, identifique a acepção do regente, localize o complemento e verifique a preposição correspondente. Preserve essa preposição também diante de pronomes relativos.",
        "A regência organiza a seleção de complementos pelos núcleos verbais e nominais. Em gostar de música, o verbo seleciona de; em favorável a uma proposta, o adjetivo seleciona a. A mesma preposição pode introduzir um argumento exigido pela acepção ou um modificador circunstancial, como em sair de manhã. Algumas construções admitem omissão de complementos quando o conteúdo é recuperável, sem que isso elimine sua possibilidade regencial. A análise deve reconhecer a relação sintática e a acepção do termo, evitando identificar todo grupo preposicionado como objeto indireto. A mudança de núcleo pode exigir outra preposição."
      ],
      "worked": [
        "Necessito de apoio: regência verbal com de.",
        "Tenho necessidade de apoio: regência nominal com de.",
        "Compare 'A pesquisadora necessita de recursos', 'A pesquisadora utiliza recursos' e 'A pesquisadora tem necessidade de recursos'. O primeiro exemplo contém complemento verbal introduzido por de; o segundo, objeto direto; o terceiro, complemento do nome necessidade. Em 'A pesquisadora trabalhou de manhã', de manhã expressa tempo e não completa a regência de trabalhar. Reescreva 'Os recursos de que necessitamos estão disponíveis' sem oração relativa: 'Necessitamos dos recursos disponíveis'. Observe que a preposição se mantém. Identifique regente, complemento e preposição em cada frase e explique por que equivalência temática não implica identidade de estrutura sintática."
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
        "A escolha deve considerar o significado e o registro. Em exercícios escolares sobre regência, a distinção tradicional costuma orientar a resposta.",
        "A regência de assistir varia conforme a acepção e o registro. No sentido de presenciar ou ver, a tradição escolar recomenda assistir a algo: assistir ao jogo, à aula ou à apresentação. No sentido de prestar assistência, a construção direta é admitida e frequente: assistir o paciente, assistir os feridos. Também há outros empregos, como assistir a alguém no sentido de caber-lhe um direito, que exigem análise própria. A construção direta com sentido de ver é comum no português brasileiro, mas exercícios de norma-padrão tradicional costumam exigir a preposição a. A escolha deve preservar o sentido pretendido."
      ],
      "worked": [
        "Assistimos ao filme: presenciamos a exibição.",
        "A equipe assistiu os feridos: prestou assistência.",
        "Revise, conforme a convenção escolar, 'Os alunos assistiram a apresentação e os profissionais assistiram os pacientes'. Escreva 'Os alunos assistiram à apresentação e os profissionais assistiram os pacientes'. Na primeira, a preposição a funde-se com o artigo feminino; na segunda, o complemento direto é admitido no sentido de prestar assistência. Em 'O filme a que assistimos foi comentado', a preposição acompanha o relativo. Compare com 'O paciente que a equipe assistiu recebeu atendimento', em que a construção direta é possível. Identifique as acepções e explique por que não se deve inserir crase automaticamente em toda ocorrência seguida de nome feminino."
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
        "Diante de substantivo feminino determinado, a preposição a pode fundir-se com o artigo a. A análise deve preceder a aplicação da crase.",
        "Aspirar pode designar a ação de inalar, sugar ou retirar algo por sucção. Nesse emprego, apresenta construção direta: aspirar o ar, aspirar o pó. Quando expressa desejo ou ambição, a tradição normativa emprega a preposição a: aspirar a um cargo, aspirar à promoção. O significado selecionado altera a estrutura do complemento, ainda que a forma verbal seja idêntica. A crase surge apenas quando a preposição requerida se combina com artigo feminino ou outro elemento que permita fusão. Em orações relativas, a preposição exigida pela acepção deve ser preservada antes do pronome relativo."
      ],
      "worked": [
        "Aspirou o ar puro: objeto direto.",
        "Aspira à promoção: objeto indireto com crase.",
        "Compare 'O equipamento aspirou a poeira' e 'A profissional aspirou à liderança da equipe'. Na primeira frase, aspirar significa sugar e a é artigo do objeto direto. Na segunda, aspirar significa almejar; a preposição a funde-se com o artigo feminino. Reescreva a segunda com nome masculino: 'A profissional aspirou ao cargo de liderança'. Em 'O cargo a que aspirava ficou disponível', a preposição aparece antes do relativo. Já em 'A poeira que o aparelho aspirou foi recolhida', que funciona como objeto direto. Classifique as acepções, identifique os complementos e justifique a diferença gráfica."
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
        "Quando a segunda alternativa contém artigo feminino, ocorre crase se houver fusão entre a preposição e o artigo. Mantenha o paralelismo entre os termos comparados.",
        "Preferir contém lexicalmente uma comparação de escolhas e, na construção tradicional com duas alternativas, seleciona objeto direto e termo introduzido por a. O paralelismo ajuda a manter equivalência estrutural entre os elementos comparados, como substantivos com substantivos ou infinitivos com infinitivos. Na norma-padrão escolar, recomenda-se preferir X a Y, sem necessidade de reforço por mais ou do que. O verbo também pode ocorrer com apenas uma alternativa expressa, se a outra estiver implícita. A crase depende de a segunda alternativa receber artigo feminino, não da comparação em si. A escolha deve preservar a relação lógica entre as opções."
      ],
      "worked": [
        "Prefiro café a chá: comparação sem artigos.",
        "Prefiro a leitura à televisão: comparação com artigos.",
        "Corrija 'Prefiro mais estudar do que improvisar' segundo a construção normativa tradicional: 'Prefiro estudar a improvisar'. Os dois infinitivos estabelecem alternativas comparáveis, e não ocorre crase antes de verbo. Em 'Prefiro a revisão à improvisação', a segunda opção contém a preposição a e o artigo feminino a, justificando o acento grave. Compare 'Prefiro café a chá', sem artigos definidos, e 'Prefiro o café ao chá', com artigos. Reescreva uma frase que compare dois métodos de estudo usando construções paralelas. Identifique os complementos e explique por que a presença de preferência não obriga o uso de crase."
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
        "Embora construções diretas ocorram na fala, exercícios de regência normativa geralmente exigem a construção indireta.",
        "Os verbos obedecer e desobedecer selecionam tradicionalmente a preposição a quando indicam cumprimento ou descumprimento de regra, ordem ou autoridade. O complemento pode aparecer como grupo nominal, pronome ou relativo. Em obedecer ao regulamento, ao representa a mais o; em obedecer às instruções, às representa a mais as. Diante de pronome pessoal tônico, pode haver apenas a preposição, como obedecer a ela. A fala brasileira apresenta variação, mas atividades de regência formal geralmente pedem a construção indireta. Em determinados contextos, esses verbos também admitem construções passivas consagradas, o que não elimina a regência tradicional."
      ],
      "worked": [
        "Obedeceu ao regulamento: a mais o.",
        "Desobedeceu às instruções: a mais as.",
        "Revise 'Os participantes obedeceram as normas, mas um deles desobedeceu o aviso'. Na convenção escolar, escreva 'Os participantes obedeceram às normas, mas um deles desobedeceu ao aviso'. A primeira forma contém crase; a segunda, combinação a mais o. Em 'As regras a que obedecemos foram atualizadas', a preposição deve acompanhar o relativo. Compare 'Obedeceram a ela', em que não há artigo feminino diante do pronome. Reescreva uma instrução com obedecer a uma regra não determinada e observe que não ocorre acento grave antes de uma. Identifique os complementos e justifique separadamente regência, determinação e grafia."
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
        "O uso de chegar em é frequente no português brasileiro. Em atividades de regência formal, observe a convenção solicitada e a possibilidade de crase diante de artigo feminino.",
        "A expressão de movimento pode incluir destino, origem, percurso e direção. Na tradição normativa escolar, chegar ao destino emprega a preposição a; ir admite a ou para conforme a construção e o sentido. A preposição para pode indicar direção ou destino, sem que seja necessário estabelecer uma oposição rígida de duração da permanência. De indica frequentemente origem, e por pode indicar percurso. O uso chegar em é difundido no português brasileiro, mas o exercício formal pode exigir chegar a. A crase depende da presença de artigo feminino no destino. A escolha precisa respeitar a relação espacial e a convenção de registro solicitada."
      ],
      "worked": [
        "Chegou à escola: destino com a mais a.",
        "Foi para Recife: destino introduzido por para.",
        "Compare 'A equipe chegou à unidade', 'A equipe saiu da unidade' e 'A equipe foi para a unidade'. À resulta de chegar a mais artigo a; da indica origem com de mais a; para a apresenta preposição para seguida de artigo, sem crase. Em 'Chegamos ao laboratório', ao corresponde a a mais o. Compare 'Fui a Brasília' e 'Fui à Bahia': o uso habitual de artigo distingue os topônimos nas construções apresentadas. Reescreva um itinerário indicando origem e destino com preposições adequadas. Explique por que mudar a preposição altera a relação espacial e por que o destino feminino nem sempre recebe acento grave."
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
        "Outras construções são registradas no uso brasileiro, mas a distinção tradicional é importante em exercícios de regência. Observe também a preposição antes do relativo.",
        "Na construção escolar tradicional, lembrar e esquecer sem pronome podem selecionar objeto direto; lembrar-se e esquecer-se normalmente selecionam complemento introduzido por de. A presença do pronome altera a estrutura verbal, e a preposição deve ser preservada antes de relativo quando exigida. Outros padrões ocorrem no uso brasileiro, e lembrar alguém de algo apresenta uma construção distinta de recordar um conteúdo. O contexto permite identificar quem recorda, o conteúdo lembrado e, quando pertinente, quem recebe o lembrete. Não se deve retirar ou acrescentar de automaticamente a toda forma do verbo sem reconhecer a construção e a acepção."
      ],
      "worked": [
        "Lembrei o endereço: objeto direto.",
        "Lembrei-me do endereço: construção pronominal com de.",
        "Compare 'Lembrei o prazo', 'Lembrei-me do prazo' e 'Lembrei o colega do prazo'. A primeira contém objeto direto que representa o conteúdo lembrado; a segunda emprega verbo pronominal e complemento com de; a terceira apresenta a pessoa lembrada e o conteúdo do lembrete. Em 'O prazo de que me lembrei terminava amanhã', de acompanha o relativo. Já 'O prazo que lembrei' pode apresentar construção direta. Reescreva 'Esqueci a senha' como 'Esqueci-me da senha' e identifique os componentes de da. Explique por que a alteração do pronome exige ajuste na estrutura, preservando o sentido básico."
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
        "Alguns nomes admitem mais de uma preposição conforme o significado. A revisão deve considerar a construção completa e consultar referências normativas quando necessário.",
        "A regência nominal envolve complementos selecionados por substantivos, adjetivos e, em certas construções, advérbios. Necessidade de apoio, contrário a uma medida, satisfeito com o resultado e perto de casa ilustram relações diferentes. O mesmo nome pode admitir preposições distintas conforme a acepção ou o papel semântico do complemento. Um grupo preposicionado que apenas caracteriza o nome não é necessariamente complemento nominal: em 'mesa de madeira', de madeira indica matéria. A análise considera a dependência semântica e a construção consagrada, evitando atribuir a todos os nomes a regência de verbos relacionados."
      ],
      "worked": [
        "Favorável à mudança: adjetivo regente com a.",
        "Compatível com o sistema: adjetivo regente com com.",
        "Compare 'A equipe necessita de apoio' e 'A equipe tem necessidade de apoio'. A primeira relação é verbal; a segunda, nominal. Em 'A equipe está satisfeita com os resultados', com introduz complemento do adjetivo satisfeita. Já em 'A equipe trabalha com cuidado', o grupo expressa modo. Corrija 'O parecer é contrário a proposta' para 'O parecer é contrário à proposta', se a proposta estiver determinada pelo artigo feminino. Em 'O sistema é compatível com a versão atual', a preposição exigida é com, sem possibilidade de fusão de a. Identifique o núcleo regente e justifique a preposição em cada exemplo."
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
        "A presença de palavra feminina não basta. É preciso verificar a exigência da preposição e a presença do artigo ou de outro elemento compatível com a fusão.",
        "A crase é consequência de uma combinação estrutural, não propriedade automática de palavras femininas. Primeiro, identifique se o termo regente exige ou admite a preposição a; depois verifique se o grupo seguinte contém artigo feminino definido ou demonstrativo compatível com fusão. Em referir-se à decisão, os dois elementos estão presentes. Em analisar a decisão, a funciona apenas como artigo. O teste de substituição por termo masculino comparável ajuda a distinguir ao de o, desde que se mantenham regência e determinação. A presença de outra preposição, de artigo indefinido ou de infinitivo geralmente impede essa fusão específica."
      ],
      "worked": [
        "Referiu-se à proposta: referir-se a mais a proposta.",
        "Conheceu a proposta: conhecer seleciona objeto direto, sem preposição a.",
        "Compare 'A comissão referiu-se à proposta' e 'A comissão analisou a proposta'. Referir-se seleciona a; analisar, objeto direto. Substitua proposta por projeto: 'referiu-se ao projeto' e 'analisou o projeto'. Em 'A comissão é favorável à proposta', a regência nominal também exige a. Já 'A comissão apresentou argumentos contra a proposta' contém preposição contra e artigo a, sem crase. Analise ainda 'Começou a avaliar a proposta', em que o primeiro a precede infinitivo e o segundo determina objeto direto. Separe cada ocorrência de a em preposição, artigo ou fusão e fundamente a grafia."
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
        "Diferencie convenções da norma-padrão e usos correntes, especialmente em atividades escolares. Justifique a correção pela estrutura e pelo significado.",
        "Uma revisão de regência exige reconhecer o núcleo que seleciona complementos, sua acepção e a estrutura em que aparece. Diferencie complementos diretos, indiretos e circunstâncias. Em orações relativas, verifique se a preposição do complemento precisa anteceder o pronome; em verbos pronominais, observe a construção correspondente. Examine também nomes e adjetivos regentes e aplique a crase somente quando houver fusão pertinente. A norma-padrão escolar pode apresentar convenções diferentes de usos coloquiais brasileiros; a revisão deve respeitar o registro solicitado, sem transformar diferenças de variedade em incapacidade comunicativa. Justifique cada alteração separadamente."
      ],
      "worked": [
        "O filme a que assisti: preposição exigida na acepção de ver.",
        "A proposta de que gostei: preposição selecionada por gostar.",
        "Revise 'O aluno assistiu a aula, gostou o material e se referiu as questões que precisava'. Segundo a regência tradicional, escreva 'O aluno assistiu à aula, gostou do material e se referiu às questões de que precisava'. Assistir no sentido de ver seleciona a; gostar e precisar selecionam de; referir-se seleciona a. A preposição de acompanha o relativo que. Em 'O aluno esqueceu a senha', a construção direta é possível; em 'O aluno esqueceu-se da senha', emprega-se de. Compare cada versão e identifique regente, acepção e complemento. Explique por que corrigir apenas os acentos não resolveria os problemas de regência."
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
        "A análise deve separar os componentes da construção antes de decidir pela marca gráfica. O acento grave não indica tonicidade nem constitui uma preposição independente.",
        "Na escrita normativa, o acento grave registra principalmente a fusão da preposição a com o artigo definido feminino a ou as e com determinados demonstrativos. A decisão depende de dois componentes: a construção anterior deve exigir ou admitir a preposição e a expressão posterior deve permitir a fusão. A presença de um substantivo feminino não basta, pois ele pode exercer função de objeto direto, como em visitar a escola. Também existem locuções convencionais com acento grave. O sinal não indica a sílaba tônica nem altera automaticamente o sentido lexical da palavra. A análise precisa distinguir contração, regência e determinação nominal."
      ],
      "worked": [
        "Fui à biblioteca: ir a mais a biblioteca.",
        "Visitei a biblioteca: visitar não exige preposição a.",
        "Compare 'Entrei na biblioteca', 'Fui à biblioteca' e 'Visitei a biblioteca'. Na primeira, na combina em mais a; na segunda, à combina a mais a; na terceira, a é somente artigo. Substitua biblioteca por laboratório: 'Entrei no laboratório', 'Fui ao laboratório' e 'Visitei o laboratório'. A comparação evidencia a preposição em fui ao. Em 'Refiro-me àquela biblioteca', a preposição funde-se com a inicial de aquela. Escreva uma frase em que a mesma palavra feminina receba crase e outra em que não receba. Identifique os componentes e justifique a grafia pela função sintática."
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
        "O teste é auxiliar e não universal. Locuções fixas, nomes próprios e demonstrativos exigem análise específica; a substituição deve preservar a estrutura e o sentido.",
        "O teste de substituição por masculino procura evidenciar a presença conjunta da preposição a e do artigo definido. Quando a construção feminina corresponde a uma masculina com ao, há indício de fusão em à. Quando aparece apenas o, normalmente existe artigo sem preposição. O procedimento só funciona se o termo substituto conservar regência, função e determinação comparáveis. Trocar uma expressão definida por outra indefinida ou mudar o sentido verbal compromete a conclusão. Locuções fixas, nomes geográficos com usos próprios de artigo e demonstrativos exigem critérios complementares. Portanto, o teste é instrumento de análise, e não regra universal independente do contexto."
      ],
      "worked": [
        "Referiu-se ao relatório: referiu-se à proposta.",
        "Leu o relatório: leu a proposta.",
        "Analise 'Entreguei o formulário à coordenadora'. Substitua coordenadora por coordenador: 'Entreguei o formulário ao coordenador'. A forma ao revela preposição e artigo. Em 'Cumprimentei a coordenadora', a versão masculina é 'Cumprimentei o coordenador', indicando objeto direto sem preposição. Compare 'Entreguei o formulário a uma coordenadora': a expressão indefinida não admite fusão com artigo definido a. Em 'Refiro-me àquele procedimento', prefira o teste com este procedimento, que mantém a preposição a. Faça as substituições preservando o sentido e a determinação e explique por que um resultado obtido após mudar a estrutura não é evidência válida."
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
        "Nomes geográficos apresentam usos distintos de artigo. O contraste entre voltar da e voltar de ajuda a identificar a presença do artigo em muitos topônimos.",
        "A crase diante de nome feminino ocorre quando a preposição a exigida ou admitida pela construção encontra o artigo feminino definido. Uma expressão genérica pode aparecer sem artigo, enquanto a referência a uma entidade identificada pode admiti-lo. Em nomes geográficos, o artigo depende do uso estabelecido e do contexto: ir à Bahia contrasta com ir a Brasília nas construções usuais. A especificação de um topônimo pode alterar sua determinação, como em referência à Brasília de determinada época. O teste voltar da ou voltar de auxilia na verificação do artigo, mas não dispensa a análise da preposição empregada no destino."
      ],
      "worked": [
        "Foi à Bahia: volta da Bahia.",
        "Foi a Brasília: volta de Brasília.",
        "Compare 'A medida beneficia a comunidade' e 'A medida oferece apoio à comunidade'. Beneficiar seleciona objeto direto; apoio a estabelece relação preposicionada com grupo definido. Em 'O programa oferece apoio a comunidades vulneráveis', a precede grupo plural sem artigo definido, portanto não se usa às. Compare 'Oferece apoio às comunidades cadastradas', com artigo plural. Nos topônimos, 'Volto da Bahia' favorece 'Vou à Bahia'; 'Volto de Brasília' favorece 'Vou a Brasília'. Reescreva cada construção com um referente definido e outro genérico. Explique por que o gênero feminino e a ideia de destino não são critérios suficientes isoladamente."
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
        "Algumas expressões de instrumento apresentam variação normativa, especialmente quando não há risco de ambiguidade. Em exercícios escolares, observe a convenção indicada.",
        "Diversas locuções apresentam grafia convencional com acento grave, especialmente expressões adverbiais, prepositivas e conjuntivas de base feminina. À tarde, às vezes, à direita, à espera de e à medida que ilustram valores temporais, espaciais e relacionais. A grafia deve ser estudada junto ao funcionamento da expressão, pois nem toda sequência de a mais nome feminino forma locução consagrada. Em certos usos instrumentais, gramáticas registram variação, e a distinção pode favorecer clareza, como em escrita à mão. É importante distinguir expressões fixas de grupos nominais regidos que exigem o exame regular da preposição e do artigo."
      ],
      "worked": [
        "Estudamos à tarde: locução temporal.",
        "À medida que avançava, compreendia melhor: locução conjuntiva proporcional.",
        "Analise 'À tarde, a equipe ficou à espera de uma resposta e avançou à medida que recebeu os dados'. À tarde situa o tempo; à espera de expressa situação de espera; à medida que estabelece relação proporcional. Em 'O técnico escreveu à mão', a locução indica modo ou instrumento. Compare 'O técnico examinou a mão', em que a é artigo de objeto direto. Em 'Às vezes, os alunos estudam à noite', ambas as locuções temporais apresentam acento grave. Reescreva um texto curto substituindo locuções por advérbios equivalentes quando possível e explique quais relações permanecem, sem confundir grafia convencional com crase automática diante de substantivos femininos."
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
        "É importante identificar se a palavra seguinte é efetivamente verbo ou substantivo. Um infinitivo substantivado pode receber artigo masculino, como o estudar.",
        "O infinitivo pode funcionar como núcleo de uma oração ou integrar locuções verbais, mas não recebe artigo feminino a como determinante nessa posição. Assim, em começar a estudar, o elemento a é preposição, não fusão com artigo. A forma infinitiva pode ser substantivada com artigo masculino em construções como o saber ou o estudar, o que não cria possibilidade regular de à diante do verbo. A identificação exige distinguir formas homógrafas que possam exercer classes diferentes, como a entrada, substantivo, e entrar, verbo. A presença de uma preposição exigida pelo regente não basta para produzir acento grave."
      ],
      "worked": [
        "Começou a trabalhar: sem crase.",
        "Estamos dispostos a aprender: sem crase.",
        "Corrija 'Os alunos começaram à revisar e estavam dispostos à colaborar'. Escreva 'Os alunos começaram a revisar e estavam dispostos a colaborar'. Revisar e colaborar são infinitivos; o a anterior é apenas preposição. Compare 'Os alunos deram início à revisão': revisão é substantivo feminino determinado e a expressão dar início a exige preposição. Em 'O prazo começou a contar a partir de hoje', ambos os a anteriores aos infinitivos não apresentam crase. Reescreva uma construção infinitiva usando um substantivo correspondente e examine a regência e o artigo. Explique por que a mudança de classe pode modificar a grafia."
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
        "A identificação da expressão elíptica depende do significado. Não se deve presumir uma locução feminina oculta em qualquer construção com palavra masculina.",
        "Substantivos masculinos normalmente recebem artigo o, de modo que a combinação da preposição a com esse artigo resulta em ao, não em à. Expressões como a pé, a prazo e a cavalo empregam a sem acento grave nas construções usuais. A exceção tradicional envolve a elipse de uma expressão feminina, especialmente à moda de ou à maneira de, quando o sentido realmente pressupõe esse elemento. Demonstrativos como aquele também admitem fusão própria com a preposição a, embora possam acompanhar nome masculino. É necessário distinguir a exceção elíptica da regra dos demonstrativos e não inventar um nome feminino implícito para justificar qualquer acento."
      ],
      "worked": [
        "Foi a pé: sem crase.",
        "Preparou um bife à Oswaldo Aranha: à moda de Oswaldo Aranha.",
        "Compare 'Pagou a prazo', 'Foi ao mercado' e 'Preparou um bife à Oswaldo Aranha'. Na primeira, a precede expressão masculina sem artigo feminino; na segunda, ao resulta de a mais o; na terceira, subentende-se à moda de Oswaldo Aranha. Em 'Refiro-me àquele mercado', a fusão ocorre com a inicial de aquele, não com artigo feminino. Corrija 'Caminhou à pé' para 'Caminhou a pé'. Reescreva uma frase que indique estilo, usando explicitamente à maneira de, e verifique se a forma elíptica mantém esse sentido. Justifique as exceções pela estrutura específica, não pelo gênero isolado do nome."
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
        "Pronomes possessivos femininos podem admitir artigo facultativo em determinados contextos. A análise deve considerar a função do pronome e a regência.",
        "A maioria dos pronomes pessoais tônicos e de certos indefinidos não recebe artigo feminino definido imediatamente antes, como em a ela, a alguém e a nenhuma pessoa. Nesses casos, há apenas a preposição, quando exigida. Algumas formas de tratamento admitem artigo, como a senhora, e relativos compostos como a qual podem participar de fusão quando a regência exige a. Demonstrativos aquele, aquela e aquilo apresentam regra própria. Possessivos femininos singulares podem admitir artigo facultativo em determinadas construções. A decisão depende da estrutura pronominal e do termo regente, não da referência feminina da pessoa mencionada."
      ],
      "worked": [
        "Entreguei a ela: sem artigo.",
        "Referi-me à senhora: preposição mais artigo.",
        "Compare 'Entreguei o documento a ela', 'Entreguei o documento à senhora' e 'Entreguei o documento àquela pessoa'. Na primeira, ela não admite artigo; na segunda, a construção admite a mais a senhora; na terceira, a preposição funde-se com aquela. Em 'A proposta à qual me referi foi aprovada', referir-se exige a diante de a qual. Já 'A proposta a qual analisei' pode ser reformulada como 'A proposta que analisei', com objeto direto e sem preposição exigida. Identifique o tipo de pronome e a regência de cada construção. Não aplique acento grave apenas porque o referente é mulher."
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
        "Para verificar a regência, substitua o demonstrativo por este, esta ou isto. Se a preposição permanecer, a fusão com aquele, aquela ou aquilo é pertinente.",
        "Os demonstrativos aquele, aquela e aquilo começam com a vogal a e podem receber a preposição a por exigência do termo regente. A fusão é registrada em àquele, àquela e àquilo, independentemente do gênero do nome associado. O teste de substituir por este, esta ou isto evidencia se a preposição permanece: referir-se a este assunto corresponde a referir-se àquele assunto. Se o verbo selecionar objeto direto, não há preposição a fundir, como em analisar aquele assunto. A construção também pode ocorrer com formas plurais àqueles e àquelas. A análise precisa reconhecer o demonstrativo completo, e não tratá-lo como artigo feminino comum."
      ],
      "worked": [
        "Referiu-se àquele assunto: referiu-se a este assunto.",
        "Não deu importância àquilo: não deu importância a isto.",
        "Compare 'O professor deu atenção àquele exercício' e 'O professor resolveu aquele exercício'. Dar atenção a exige preposição; resolver seleciona objeto direto. Substitua aquele por este: 'deu atenção a este exercício' e 'resolveu este exercício'. Em 'Não concordo com aquilo', a preposição é com e não ocorre fusão de a. Em 'Não atribuo importância àquilo', importância a permite a fusão. Passe 'Referiu-se àquela questão' para o plural: 'Referiu-se àquelas questões'. Identifique a preposição anterior em cada caso e explique por que àquele pode preceder nome masculino sem contrariar a regra geral de crase."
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
        "A facultatividade depende da estrutura e da variedade de uso. Não se aplica automaticamente a qualquer possessivo, nome próprio ou expressão iniciada por até.",
        "A facultatividade surge quando a estrutura permite mais de uma realização normativa. Diante de possessivo feminino singular acompanhado de substantivo, o artigo pode ser empregado ou omitido em muitos contextos; se a preposição a estiver presente, essa escolha produz à minha ou a minha. Nomes próprios femininos podem admitir ou dispensar artigo conforme uso regional, familiaridade e contexto. Depois de até, certas construções admitem a preposição adicional a, mas isso não torna toda expressão com até facultativa. O exame deve preservar a regência e verificar se o artigo é realmente opcional. A escolha coerente favorece uniformidade textual."
      ],
      "worked": [
        "Entreguei o livro a minha irmã ou à minha irmã.",
        "Caminhou até a praça ou até à praça.",
        "Compare 'Enviei a mensagem a minha irmã' e 'Enviei a mensagem à minha irmã'. Enviar algo a alguém exige a; o artigo diante do possessivo é facultativo nessa construção. Em 'Visitei minha irmã' e 'Visitei a minha irmã', visitar seleciona objeto direto; não se produz crase apenas pela possibilidade de artigo. Compare 'Caminhei até a praça' e 'Caminhei até à praça', variantes admitidas no contexto pertinente. Em 'Enviei a mensagem às minhas irmãs', há preposição e artigo plural; não confunda com 'a minhas irmãs', sem artigo. Explique quais componentes são obrigatórios ou opcionais em cada versão."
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
        "A decisão deve ser justificada pela composição sintática e pela convenção ortográfica. Em textos formais, revise também o plural e a presença de artigos definidos.",
        "A revisão integrada começa localizando cada ocorrência de a, as, aquele e formas relacionadas. Identifique o termo regente, sua acepção e a presença ou ausência de artigo ou demonstrativo compatível. Depois trate separadamente locuções convencionais, nomes geográficos, expressões elípticas, possessivos e construções com até. O teste do masculino é útil para grupos nominais comparáveis; o teste com este ou isto auxilia demonstrativos. Evite corrigir o acento sem examinar a regência ou aplicar a regra de um caso especial a outro. A explicação deve indicar os componentes da fusão, ou justificar por que existe apenas preposição ou artigo."
      ],
      "worked": [
        "Às oito horas: locução temporal; a partir das oito: preposição diante de verbo.",
        "Obedeceu à regra, mas ignorou a orientação: apenas obedecer exige a.",
        "Revise 'À partir de amanhã, os alunos terão acesso as atividades e poderão recorrer aquela orientação; a noite, começarão à revisar'. A versão adequada é 'A partir de amanhã, os alunos terão acesso às atividades e poderão recorrer àquela orientação; à noite, começarão a revisar'. A partir e a revisar apresentam preposição antes de infinitivo; acesso a funde-se com as; recorrer a funde-se com aquela; à noite é locução convencional. Compare 'Lerão a orientação', sem preposição exigida, com 'Referir-se-ão à orientação'. Identifique a estrutura de cada ocorrência e justifique a grafia sem considerar apenas o gênero da palavra seguinte."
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
        "A mudança de período pode exigir a retomada explícita de referentes ou a inclusão de conectivos para preservar a coesão.",
        "O ponto-final encerra uma unidade sintática e discursiva, mas não exige mudança de assunto. Períodos consecutivos podem desenvolver uma mesma ideia, apresentar evidências ou introduzir contraste. A divisão de uma construção longa deve preservar as relações de sentido: separar uma oração subordinada de seu núcleo pode produzir um fragmento inadequado em escrita expositiva. Em certos gêneros, frases nominais isoladas são recursos legítimos de destaque. A revisão deve avaliar extensão, legibilidade, retomada de referentes e progressão temática, em vez de estabelecer uma quantidade arbitrária de palavras por período."
      ],
      "worked": [
        "A aula terminou. Os estudantes saíram: dois acontecimentos em períodos distintos.",
        "O resultado foi positivo. Entretanto, novos testes serão necessários: contraste preservado pelo conectivo.",
        "Compare 'A equipe analisou os dados, identificou uma falha e decidiu repetir o teste porque o resultado era inconclusivo' com 'A equipe analisou os dados e identificou uma falha. Como o resultado era inconclusivo, decidiu repetir o teste'. A segunda versão distribui informações em dois períodos completos e preserva a relação causal. Evite escrever apenas 'Porque o resultado era inconclusivo.' como período independente nesse contexto formal, pois a dependência fica sem apoio explícito. Reescreva uma sequência longa em dois períodos e verifique se pronomes, sujeitos recuperáveis e conectivos continuam identificáveis. Explique o efeito da divisão na organização da informação."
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
        "O paralelismo facilita a leitura: os itens devem apresentar funções equivalentes. Em enumerações complexas que já contêm vírgulas internas, o ponto e vírgula pode delimitar os grupos.",
        "A enumeração reúne elementos que ocupam posição sintática equivalente. Uma lista de materiais pode coordenar substantivos, enquanto uma sequência de procedimentos coordena verbos ou orações. O uso de vírgulas evidencia os limites entre os itens sem romper internamente um grupo nominal. Antes da conjunção e que encerra uma enumeração simples, a vírgula geralmente é dispensada; em estruturas com intercalações, repetição enfática ou outras relações entre orações, a pontuação pode exigir tratamento diferente. O paralelismo gramatical facilita identificar o que pertence a cada item. Quando elementos possuem vírgulas internas, o ponto e vírgula favorece a organização hierárquica."
      ],
      "worked": [
        "Comprou livros, cadernos e lápis: enumeração nominal.",
        "Leu o texto, destacou as ideias e respondeu às questões: enumeração de ações.",
        "Revise 'Para o ensaio, separe uma régua um cronômetro três folhas de papel e um lápis'. A redação adequada é 'Para o ensaio, separe uma régua, um cronômetro, três folhas de papel e um lápis'. A primeira vírgula delimita a circunstância anteposta, e as demais separam itens. Compare 'Medir a peça, registrar o valor e conferir a unidade': os três infinitivos formam sequência paralela. Em uma lista de participantes com cargos, escreva 'Ana, coordenadora; Rui, técnico; e Clara, analista'. Explique por que as vírgulas internas não devem ser confundidas com os limites dos itens principais e preserve a unidade de cada grupo."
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
        "Em diálogos e mensagens, a ausência da vírgula pode modificar a interpretação. Identifique quem fala, a quem se dirige e qual é a estrutura da oração.",
        "O vocativo estabelece contato direto com o destinatário do enunciado, podendo expressar chamamento, pedido, advertência ou identificação do interlocutor. Sua presença não determina o sujeito gramatical da oração. Em uma ordem dirigida a você, por exemplo, o sujeito pode estar subentendido, e o nome chamado permanece fora dessa relação sintática. A posição do vocativo modifica a distribuição da informação, mas exige isolamento adequado: inicial com vírgula posterior, medial com duas vírgulas e final com vírgula anterior. A omissão do sinal pode produzir interpretação diferente, sobretudo em mensagens curtas e diálogos."
      ],
      "worked": [
        "Ana, entregue o relatório: Ana é vocativo.",
        "Entregue, Ana, o relatório: vocativo intercalado.",
        "Compare 'João, revise o relatório' e 'João revisa o relatório'. Na primeira, João é vocativo e o verbo revise expressa pedido; na segunda, João é sujeito da declaração. Em 'Por favor, Clara, confira a unidade', Clara está intercalado e precisa de isolamento. Reescreva a ordem com vocativo final: 'Confira a unidade, Clara'. Compare ainda 'Vamos estudar, pessoal' com 'O pessoal vai estudar': apenas a primeira se dirige diretamente ao grupo. Identifique o verbo, seu sujeito expresso ou recuperável e o destinatário do enunciado. Explique por que não se deve inserir vírgula entre sujeito e verbo ao confundir sujeito com chamamento."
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
        "A distinção depende da relação entre os termos. Quando o aposto explicativo aparece no interior da oração, os dois limites da intercalação precisam ser marcados.",
        "O aposto explicativo estabelece relação de esclarecimento ou identificação adicional com um termo nominal. Pode apresentar uma profissão, uma caracterização ou outra informação sobre referente já delimitado. Quando intercalado, seus dois limites devem ser indicados, permitindo que a estrutura principal permaneça legível. O aposto especificativo, por sua vez, integra a identificação do referente e geralmente não recebe isolamento, como em cidade de Santos na análise escolar pertinente. Travessões e parênteses também podem marcar informações explicativas, com diferentes efeitos de destaque. A distinção depende da função referencial da expressão, não apenas de sua posição ao lado de outro substantivo."
      ],
      "worked": [
        "Machado de Assis, escritor brasileiro, nasceu no Rio de Janeiro: aposto explicativo.",
        "O rio Amazonas atravessa uma extensa região: aposto especificativo.",
        "Analise 'A coordenadora, responsável pelo projeto, apresentou o relatório'. A expressão responsável pelo projeto acrescenta esclarecimento e está isolada por duas vírgulas. Retire-a: 'A coordenadora apresentou o relatório', preservando a estrutura central. Em 'O pesquisador Paulo apresentou os dados', Paulo pode especificar qual pesquisador está sendo mencionado, sem vírgulas. Compare 'Paulo, pesquisador do laboratório, apresentou os dados', em que a caracterização é adicional. Reescreva a última frase com travessões, mantendo o isolamento. Explique por que deixar somente a primeira vírgula da intercalação comprometeria a leitura e por que não se deve isolar automaticamente todo nome colocado após outro."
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
        "Adjuntos intercalados podem ser isolados por duas vírgulas. Na posição final habitual, a vírgula geralmente é dispensada, salvo razões específicas de sentido ou destaque.",
        "Adjuntos adverbiais podem indicar quando, onde, como ou em que circunstâncias ocorre uma ação. A pontuação considera a posição, a extensão e o efeito discursivo desses constituintes. Expressões longas antepostas costumam ser delimitadas por vírgula, facilitando a identificação do núcleo da oração. Com adjuntos curtos, como ontem, a pontuação pode ser facultativa em muitas construções. Uma intercalação marcada precisa ter limites claros, enquanto o adjunto final em posição habitual geralmente não exige vírgula. A leitura deve distinguir adjuntos de complementos selecionados pelo verbo, pois separar um complemento por simples pausa pode contrariar a estrutura."
      ],
      "worked": [
        "Durante a última semana de aulas, os alunos revisaram o conteúdo.",
        "Ontem estudamos ou Ontem, estudamos: duas possibilidades para adjunto curto.",
        "Compare 'Durante a primeira etapa da pesquisa, a equipe conferiu as amostras' e 'A equipe conferiu as amostras durante a primeira etapa da pesquisa'. Na primeira, o adjunto longo anteposto é delimitado; na segunda, ocupa posição final habitual. Em 'A equipe, durante a primeira etapa, conferiu as amostras', duas vírgulas marcam a intercalação. Com ontem, as versões 'Ontem a equipe trabalhou' e 'Ontem, a equipe trabalhou' são possíveis conforme o destaque. Analise 'A equipe precisa de recursos': de recursos é complemento regencial, não simples circunstância deslocável. Identifique a função antes de justificar a pontuação e preserve os vínculos sintáticos."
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
        "Uma intercalação entre sujeito e verbo pode exigir duas vírgulas, sem que isso represente separação indevida dos constituintes. Identifique o segmento intercalado.",
        "O sujeito e o predicado mantêm uma relação estrutural que não deve ser rompida por vírgula isolada na ordem regular. Mesmo grupos nominais extensos, com complementos e modificadores, continuam ligados ao verbo. Uma pausa respiratória durante a leitura não autoriza automaticamente a separação gráfica. Entretanto, elementos parentéticos, apostos e explicativas podem aparecer entre sujeito e verbo, sendo delimitados por dois sinais. Nesse caso, as vírgulas não separam diretamente sujeito e verbo, mas marcam os limites da intercalação. O mesmo cuidado vale para o vínculo entre verbo e complemento, que normalmente não recebe uma vírgula isolada."
      ],
      "worked": [
        "Os resultados dos testes foram divulgados: sem vírgula.",
        "Os resultados, segundo a equipe, foram divulgados: intercalação isolada.",
        "Corrija 'Os resultados das análises realizadas durante a semana, foram publicados'. A forma adequada é 'Os resultados das análises realizadas durante a semana foram publicados', pois todo o grupo nominal constitui sujeito. Compare 'Os resultados, segundo a coordenadora, foram publicados': as duas vírgulas isolam uma informação intercalada. Retire esse segmento e verifique que sujeito e verbo ficam juntos. Em 'A equipe revisou, os documentos', a vírgula separa indevidamente o verbo do objeto direto. Reescreva 'A equipe revisou, com atenção, os documentos', se a intenção for destacar o adjunto intercalado. Explique cada escolha pela estrutura, e não pela extensão ou pausa."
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
        "Para decidir, identifique o antecedente e interprete se a propriedade é necessária à delimitação do referente. Não escolha a pontuação apenas pela presença do pronome relativo.",
        "A pontuação das orações relativas interfere diretamente na referência. A restritiva integra a descrição necessária à delimitação dos referentes; a explicativa acrescenta uma informação sobre um conjunto já identificado. A presença de vírgulas pode alterar quais elementos estão abrangidos por uma afirmação, o que é especialmente relevante em avisos, contratos e instruções. A interpretação deve partir da intenção sustentada pelo contexto. Não se presume que toda oração introduzida por que seja adjetiva: que também pode introduzir oração substantiva. Identifique o antecedente e a função do relativo antes de decidir entre isolamento e integração."
      ],
      "worked": [
        "Os candidatos que estudaram passaram: referência restrita aos que estudaram.",
        "Os candidatos, que estudaram, passaram: informação adicional sobre todos os candidatos referidos.",
        "Compare 'Os equipamentos que passaram na inspeção serão liberados' e 'Os equipamentos, que passaram na inspeção, serão liberados'. A primeira restringe a liberação aos equipamentos aprovados; a segunda apresenta a aprovação como informação sobre o conjunto referido. Em uma instrução, inserir vírgulas pode modificar a abrangência da autorização. Em 'A coordenadora afirmou que os equipamentos passaram na inspeção', que introduz complemento substantivo, sem antecedente relativo. Reescreva uma regra de acesso usando restritiva e uma descrição do grupo usando explicativa. Identifique o antecedente, marque os limites da oração e explique o efeito semântico da pontuação escolhida."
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
        "Sua escolha depende da organização sintática e discursiva. Não substitui automaticamente qualquer vírgula ou ponto-final.",
        "O ponto e vírgula permite delimitar unidades relativamente extensas mantendo sua associação dentro de um período. É especialmente útil em enumerações cujos itens possuem explicações internas separadas por vírgulas. Também pode estabelecer divisão entre orações coordenadas relacionadas, sobretudo quando cada uma já apresenta pontuação interna. O sinal não substitui uma vírgula exigida para vocativo ou aposto, nem deve ser inserido entre sujeito e verbo. Em prosa expositiva, sua escolha em vez de ponto-final depende da proximidade discursiva entre os segmentos. O leitor deve perceber a hierarquia entre os constituintes e o vínculo lógico que permanece."
      ],
      "worked": [
        "Participaram Ana, da direção; Paulo, da secretaria; e Clara, da biblioteca.",
        "A primeira etapa terminou; a segunda ainda depende de aprovação.",
        "Organize 'Na primeira etapa, coletamos dados, na segunda, revisamos registros, na terceira, publicamos o relatório'. Uma versão clara é 'Na primeira etapa, coletamos dados; na segunda, revisamos registros; na terceira, publicamos o relatório'. As vírgulas internas delimitam adjuntos; os pontos e vírgulas separam etapas. Compare 'A coleta terminou; entretanto, a revisão continua' e 'A coleta terminou. Entretanto, a revisão continua'. Ambas organizam o contraste, com diferente divisão do período. Monte uma enumeração de setores acompanhados de responsáveis, utilizando vírgulas dentro de cada item e ponto e vírgula entre eles. Justifique a hierarquia sem tratar o sinal como mera pausa de duração intermediária."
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
        "A escolha dos sinais depende do gênero textual e da intenção comunicativa. Em citações, preserve a distinção entre a voz do autor e a voz citada.",
        "Os dois-pontos anunciam informação relacionada ao segmento anterior, como uma explicação, exemplificação, lista ou fala direta. O travessão pode indicar mudança de interlocutor em diálogos ou delimitar comentário intercalado. Aspas assinalam citação, menção linguística ou uso especial, devendo preservar a distinção entre formulação própria e conteúdo citado. Em citações reais, é necessário respeitar a redação original e identificar a fonte conforme o gênero textual. Os sinais não são intercambiáveis em todas as situações: a escolha depende de sua função sintática e discursiva. A pontuação interna e externa de citações exige observar o alcance de cada enunciado."
      ],
      "worked": [
        "Precisamos de três itens: papel, lápis e régua.",
        "A professora afirmou: “A revisão será amanhã.”",
        "Considere este diálogo fictício: a professora anunciou: “A atividade será entregue amanhã.” Os dois-pontos introduzem a fala, e as aspas delimitam o enunciado citado. Em narrativa dialogada, pode-se escrever '— A atividade será entregue amanhã — informou a professora.' O travessão organiza a passagem entre fala e comentário narrativo. Compare 'O termo “sujeito” designa uma função sintática', em que as aspas destacam a palavra mencionada, não uma fala alheia. Em 'O relatório — ainda incompleto — foi devolvido', os travessões marcam intercalação. Reescreva uma enumeração anunciada por dois-pontos e explique a função de cada sinal empregado."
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
        "Leia novamente o texto para avaliar clareza, progressão e possíveis ambiguidades. A leitura em voz alta auxilia na revisão, mas não substitui os critérios gramaticais.",
        "A revisão de pontuação começa pelo reconhecimento dos limites dos períodos e das relações internas das orações. Identifique sujeito, verbo, complementos, elementos coordenados e segmentos subordinados. Em seguida, examine chamamentos, esclarecimentos intercalados, circunstâncias deslocadas e enumerações. Uma pontuação gramaticalmente possível pode ainda gerar ambiguidade referencial ou organização pouco clara. A revisão deve verificar o sentido que o autor pretende sustentar, especialmente quando vírgulas distinguem restrição de explicação. Não se deve inserir sinais somente para reproduzir pausas da fala. A leitura final precisa confirmar a coesão entre períodos e a delimitação adequada das intercalações."
      ],
      "worked": [
        "Alunos, entreguem os trabalhos: vocativo isolado.",
        "Os trabalhos, que estavam completos, foram avaliados: oração explicativa intercalada.",
        "Revise 'Alunos entreguem os relatórios que foram revisados. Os resultados dos testes, serão divulgados amanhã segundo a coordenação'. Uma versão é 'Alunos, entreguem os relatórios que foram revisados. Os resultados dos testes serão divulgados amanhã, segundo a coordenação'. A primeira vírgula isola o vocativo; a relativa restritiva permanece integrada; elimina-se a vírgula indevida entre sujeito e verbo. O segmento final pode ser delimitado para destacar a fonte. Compare com 'Os relatórios, que foram revisados, devem ser entregues', em que a explicativa altera o alcance. Justifique as decisões e registre leituras alternativas quando a intenção original não estiver determinada."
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
        "A colocação depende da estrutura sintática e do registro. A tradição normativa escrita apresenta convenções diferentes de muitos usos espontâneos brasileiros.",
        "Os pronomes oblíquos átonos dependem prosodicamente de formas verbais e podem representar diferentes complementos ou participar de construções reflexivas e pronominais. Próclise, ênclise e mesóclise descrevem sua posição relativamente ao verbo, não sua função sintática. Um mesmo pronome pode ocupar posições diferentes mantendo a referência. A norma-padrão tradicional considera fatores como negação, subordinação, modo e tempo verbal. No português brasileiro contemporâneo, a próclise possui distribuição mais ampla, especialmente na fala. A adequação deve considerar o gênero textual, sem confundir a escolha da posição com a seleção do pronome exigido pela regência."
      ],
      "worked": [
        "Não me avisou: próclise.",
        "Avisou-me: ênclise.",
        "Compare 'Não me avisou', 'Avisou-me' e 'Avisar-me-á'. Me representa o participante informado nas três frases, mas ocupa respectivamente posição anterior, posterior e interna à forma de futuro. Em 'Entregou-lhe o formulário', lhe representa o destinatário; em 'Entregou-o ao responsável', o representa o formulário. A posição posterior não torna os dois pronomes equivalentes em função. Reescreva 'Informaram-me sobre o prazo' introduzindo negação: 'Não me informaram sobre o prazo'. Identifique o verbo de apoio, a função do pronome e o fator que determina a posição em cada construção. Explique por que regência e colocação são análises complementares."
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
        "Em locuções verbais, existem possibilidades adicionais de colocação. Convém distinguir essas construções dos casos com um único verbo.",
        "Palavras negativas ligadas à oração, como não, nunca, jamais e ninguém em construções pertinentes, favorecem a posição anterior do pronome na tradição normativa. A regra precisa ser aplicada ao verbo pertencente ao mesmo domínio sintático: uma negação situada em oração anterior não determina automaticamente a colocação em outra oração. Em locuções, a presença de auxiliar e forma nominal amplia as possibilidades e exige análise específica. A próclise mantém o pronome separado graficamente do verbo. Antes de corrigir, verifique se a palavra negativa realmente exerce incidência sobre a construção em que se encontra o pronome."
      ],
      "worked": [
        "Não me disseram a verdade.",
        "Nunca se esqueceu do compromisso.",
        "Corrija 'Não disseram-me o resultado' para 'Não me disseram o resultado', conforme a norma-padrão escolar. Em 'Nunca se esqueceram do prazo', nunca favorece próclise e se integra à construção pronominal. Compare 'Não recebi resposta. Informaram-me posteriormente', em que a negação do primeiro período não atrai o pronome da oração independente seguinte. Em 'Não me tinham enviado o arquivo', o pronome aparece antes do auxiliar. Reescreva 'Comunique-lhe a decisão' como ordem negativa: 'Não lhe comunique a decisão'. Identifique a palavra negativa, o verbo associado e os limites da oração antes de justificar a alteração."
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
        "A presença de um antecedente ajuda a distinguir o relativo que da conjunção integrante. Ambos podem introduzir contextos de próclise.",
        "Pronomes relativos introduzem orações subordinadas que modificam um antecedente e constituem fatores tradicionais de próclise. O relativo pode exercer função interna de sujeito, objeto ou outro constituinte, independentemente da função do pronome oblíquo átono. Em 'A pessoa a quem me referi', a quem representa complemento regencial e me integra o verbo referir-se. É importante preservar a preposição exigida pelo relativo e posicionar o átono de acordo com a estrutura da oração subordinada. O que relativo distingue-se do que integrante pela retomada de antecedente, embora ambos possam introduzir construções que favorecem a próclise."
      ],
      "worked": [
        "O aluno que me ajudou chegou.",
        "A pessoa a quem se referiu saiu.",
        "Revise 'O documento que entregaram-me chegou' para 'O documento que me entregaram chegou'. Que retoma documento como objeto direto, enquanto me representa destinatário da entrega. Em 'A professora que nos orientou chegou', que exerce função de sujeito e nos representa o grupo orientado. Compare 'A professora afirmou que nos orientaria': nesse caso, que introduz uma oração substantiva sem antecedente relativo. Em 'A questão à qual me referi foi resolvida', à qual preserva a regência e me antecede o verbo. Identifique o antecedente quando houver, delimite a subordinada e explique por que os dois pronomes desempenham funções distintas."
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
        "Delimite a oração subordinada antes de aplicar a regra, pois a posição pronominal da oração principal pode seguir critérios diferentes.",
        "Conjunções subordinativas delimitam orações dependentes e, na norma-padrão tradicional, geralmente favorecem a próclise do pronome ligado ao verbo subordinado. Se, quando, embora e porque podem introduzir relações diversas, cuja interpretação deve ser examinada no contexto. A presença do conectivo não altera automaticamente a posição pronominal de verbos da oração principal. A análise começa pela separação das orações e identificação do pronome e de seu verbo. Em construções com locução, devem ser consideradas também as regras de colocação junto ao auxiliar e à forma nominal, evitando aplicar mecanicamente o padrão de verbo simples."
      ],
      "worked": [
        "Quando me chamaram, entrei.",
        "Embora se esforçasse, não terminou.",
        "Compare 'Quando me chamarem, responderei' e 'Embora se esforçasse, não conseguiu concluir'. Quando e embora introduzem subordinadas e favorecem a posição anterior dos átonos. Corrija 'Se avisarem-nos, poderemos comparecer' para 'Se nos avisarem, poderemos comparecer'. Em 'Quando me chamaram, apresentei-me', me precede o verbo da subordinada e aparece depois do verbo da principal em construção tradicional possível. Reescreva uma oração causal contendo pronome átono: 'Saí porque me chamaram'. Identifique o conectivo, a relação semântica e o verbo ao qual o pronome pertence. Explique por que a regra não deve atravessar indiscriminadamente os limites oracionais."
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
        "A regra formal não deve ser aplicada indiscriminadamente aos futuros do indicativo, que apresentam condições próprias para mesóclise ou próclise.",
        "A tradição normativa da escrita recomenda evitar pronome átono em início absoluto de oração independente, empregando ênclise quando a construção não apresenta fator de próclise e admite a posição posterior. Essa convenção não descreve integralmente a fala brasileira, em que construções como me avise são amplamente utilizadas. A adaptação ao registro formal deve distinguir preferência normativa e uso linguístico efetivo. Futuros simples apresentam tratamento tradicional próprio, e imperativos negativos favorecem próclise. A ênclise é marcada por hífen entre verbo e pronome; certas combinações exigem alterações gráficas na forma verbal ou pronominal."
      ],
      "worked": [
        "Informaram-me sobre a reunião.",
        "Entregou-se o documento ao responsável.",
        "Transforme a mensagem informal 'Me informe quando terminar' em 'Informe-me quando terminar', se o exercício exigir o padrão tradicional formal. Compare 'Não me informe antes da conferência': a negação exige posição anterior. Em 'Informaram-me sobre a alteração', o pronome aparece depois do verbo no início da oração. Já em 'Informar-me-ão sobre a alteração', o futuro simples admite mesóclise no registro tradicional. Reescreva um pedido administrativo usando ênclise e outro usando construção sem pronome átono inicial, como 'Peço que me informe'. Explique as diferenças de registro e por que não se deve condenar automaticamente a construção coloquial."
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
        "A combinação com o pronome pode exigir alterações gráficas, sobretudo com o, a, os e as após formas terminadas em r, s ou z.",
        "O imperativo afirmativo, segundo a convenção tradicional, favorece a colocação posterior do pronome átono quando não há fator de próclise aplicável. Em pedidos e instruções, formas como diga-me e ajude-me exemplificam essa posição. No imperativo negativo, a palavra não favorece a próclise. A ligação de o, a, os e as a formas terminadas em r, s ou z pode envolver supressão da consoante e uso de lo, la, los ou las, conforme a construção. A grafia exige hífen e eventual ajuste de acentuação. A escolha do pronome deve preservar a função de complemento."
      ],
      "worked": [
        "Ajude-me com a tarefa.",
        "Não me interrompa: imperativo negativo.",
        "Compare 'Ajude-me a conferir os dados' e 'Não me ajude durante a avaliação'. A primeira apresenta imperativo afirmativo com ênclise; a segunda, imperativo negativo com próclise. Em 'Entregue-o ao responsável', o retoma um objeto masculino singular; em 'Entregue-lhe o formulário', lhe indica destinatário. Compare com o infinitivo 'entregá-lo', em que o r final é suprimido e a forma verbal recebe acento conforme as regras. Reescreva 'Mostre-me a solução' como instrução negativa: 'Não me mostre a solução'. Identifique modo verbal, presença de negação, função do pronome e ajustes gráficos necessários."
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
        "Quando existe palavra atrativa, emprega-se a próclise. A ênclise diretamente após a forma simples do futuro não corresponde à convenção tradicional.",
        "Na tradição normativa, a mesóclise é empregada com futuros simples do presente ou do pretérito quando não há elemento que exija próclise. A construção insere o pronome entre a base do futuro e a desinência, com hífens. Exemplos incluem comunicar-lhe-ei e comunicar-lhe-ia. Com negação ou outro fator atrativo, emprega-se a posição anterior: não lhe comunicarei. A mesóclise é rara na comunicação cotidiana brasileira e pode soar excessivamente cerimoniosa. Em textos profissionais, uma reformulação com futuro perifrástico ou outra construção pode oferecer naturalidade sem abandonar a clareza. O exercício escolar, entretanto, pode solicitar especificamente a forma tradicional."
      ],
      "worked": [
        "Enviar-lhe-ei o relatório.",
        "Não lhe enviarei o relatório: próclise por negação.",
        "Compare 'Enviar-lhe-ei o relatório' e 'Não lhe enviarei o relatório'. A primeira apresenta mesóclise em futuro do presente; a segunda, próclise motivada pela negação. Em 'Enviar-lhe-ia o relatório se pudesse', a mesóclise aparece no futuro do pretérito, sem fator atrativo na oração principal. Uma reformulação possível é 'Vou lhe enviar o relatório', construção corrente no português brasileiro, ou 'Vou enviar o relatório a você'. Identifique a base verbal e a desinência em cada futuro simples. Corrija a forma tradicional inadequada 'Enviarei-lhe o relatório' para 'Enviar-lhe-ei o relatório', se o exercício exigir a convenção normativa clássica."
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
        "Fatores de próclise influenciam a posição junto ao auxiliar. No português brasileiro, a posição entre os verbos sem hífen também é frequente.",
        "Nas locuções, o pronome pode associar-se ao auxiliar ou ao verbo principal conforme a estrutura, a forma nominal e a convenção de registro. Com infinitivo, a ênclise ao verbo principal é frequente na escrita formal: quero ajudá-lo. Em construções com particípio, não se recomenda ligar o pronome diretamente ao particípio por ênclise. A próclise ao auxiliar pode ser exigida por fatores atrativos, como em não me tinham avisado. No português brasileiro, a posição do pronome entre os verbos sem hífen é amplamente empregada. O exame deve distinguir formas admitidas, variantes de registro e construções inadequadas à norma solicitada."
      ],
      "worked": [
        "Quero ajudá-lo: ênclise ao infinitivo.",
        "Não me tinham avisado: próclise ao auxiliar.",
        "Compare 'Quero ajudá-lo', 'Posso lhe explicar o procedimento' e 'Não me tinham avisado'. A primeira liga o pronome ao infinitivo; a segunda representa colocação corrente no português brasileiro entre auxiliar e verbo principal; a terceira apresenta próclise ao auxiliar em tempo composto. Corrija 'Tinham avisado-me' para 'Tinham-me avisado', conforme a construção tradicional sem fator atrativo, ou reformule com sujeito expresso e próclise adequada ao registro. Em 'Não quero ajudá-lo', a ênclise ao infinitivo permanece possível. Identifique auxiliar e forma nominal e explique por que a regra de particípio não deve ser aplicada ao infinitivo."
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
        "A competência linguística inclui reconhecer essas diferenças e adaptar a escrita à situação comunicativa, sem desvalorizar variedades legítimas.",
        "A distribuição dos clíticos varia historicamente, regionalmente e conforme a situação comunicativa. No português brasileiro, a próclise inicial e a posição entre verbos são comuns em interações espontâneas, enquanto materiais escolares frequentemente ensinam convenções tradicionais de ênclise e mesóclise. Uma descrição linguística reconhece os padrões efetivamente utilizados; uma atividade normativa solicita adequação a determinada convenção. Os dois objetivos não devem ser confundidos. Em mensagens formais, clareza e naturalidade também podem ser obtidas por reformulação, sem necessidade de construções excessivamente rebuscadas. A seleção de registro não implica hierarquizar a capacidade linguística dos falantes."
      ],
      "worked": [
        "Me conta depois: uso coloquial brasileiro.",
        "Conte-me depois: colocação tradicional formal.",
        "Compare 'Me avisa quando chegar', comum na conversa informal, e 'Avise-me quando chegar', opção tradicional de escrita formal. Outra reformulação é 'Por favor, avise quando chegar', se o destinatário da informação estiver claro. Em 'Não me avise durante a reunião', a posição anterior é compatível com a norma tradicional. Analise 'Vou te explicar agora' como uso frequente no português brasileiro e compare com 'Vou explicar-te agora', construção com ênclise ao infinitivo. Indique o contexto em que cada versão seria adequada, sem atribuir maior inteligência ou competência ao falante. Reescreva um diálogo informal como comunicado institucional, preservando a intenção."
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
        "Revise também hífens e alterações na forma dos pronomes. A escolha deve considerar o gênero textual e a convenção exigida pela atividade.",
        "A revisão integrada identifica os pronomes átonos, seus verbos de apoio e as funções desempenhadas. Depois, delimita as orações e examina fatores de próclise, como negação, relativos e conjunções subordinativas. Verifica também imperativos, futuros simples e locuções, distinguindo infinitivo, gerúndio e particípio. A grafia precisa respeitar hífens e mudanças nas formas de o, a, os e as quando pertinentes. É importante não modificar a regência ao corrigir apenas a posição. O registro solicitado orienta a escolha entre variantes e reformulações, evitando transformar toda construção espontânea brasileira em erro absoluto."
      ],
      "worked": [
        "Não se preocupe: próclise por negação.",
        "Entregar-lhe-ei o documento: mesóclise no futuro sem fator atrativo.",
        "Revise 'Não informe-me antes da reunião; quando chamarem-nos, apresente os dados e envie-me o resultado'. Na norma tradicional, escreva 'Não me informe antes da reunião; quando nos chamarem, apresente os dados e envie-me o resultado'. A negação e a subordinativa favorecem próclise; o imperativo afirmativo admite ênclise. Compare 'O relatório que entregaram-me' com 'O relatório que me entregaram', corrigindo o átono da relativa. Em 'Tinham me informado', reconheça a colocação corrente brasileira e, se a atividade exigir padrão tradicional, considere 'Tinham-me informado'. Justifique cada decisão pela estrutura e pela convenção solicitada, preservando os referentes."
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
        "A análise semântica deve distinguir o significado convencional das inferências produzidas em determinado contexto. Uma interpretação precisa ser sustentada por evidências textuais.",
        "O significado lexical fornece possibilidades convencionais, enquanto o contexto seleciona a interpretação pertinente e pode acrescentar inferências. O contexto inclui palavras vizinhas, gênero textual, situação de comunicação e conhecimento compartilhado relevante. Uma frase isolada pode permanecer ambígua mesmo quando todas as palavras são conhecidas. A interpretação não deve depender de associações arbitrárias do leitor: é preciso localizar evidências linguísticas que sustentem determinada leitura. A distinção entre o que está afirmado e o que pode ser inferido é essencial em questões de compreensão, especialmente quando alternativas acrescentam motivos, avaliações ou fatos que o trecho não fornece."
      ],
      "worked": [
        "A raiz da planta absorve água: sentido botânico.",
        "A raiz do problema é financeira: origem ou causa.",
        "Compare 'O técnico encontrou a origem da falha' e 'A origem da palavra é discutida pelos estudiosos'. Origem designa ponto de início em domínios diferentes, determinados pelos complementos. Em 'A raiz estava danificada', o contexto pode ser botânico, odontológico ou outro, sem que a frase isolada decida. Acrescente 'A planta não absorvia água adequadamente' e observe como a leitura botânica se fortalece. Em uma questão de interpretação, destaque as palavras que restringem as acepções e elimine alternativas incompatíveis. Explique o que permanece incerto quando o texto não oferece informação suficiente para selecionar uma leitura."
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
        "Textos científicos tendem a privilegiar precisão referencial, enquanto textos literários e publicitários frequentemente exploram associações. Essa distinção não é absoluta.",
        "A distinção entre denotação e conotação ajuda a examinar o funcionamento referencial e expressivo da linguagem. Uma expressão pode nomear diretamente um objeto ou evento e, em outro contexto, evocar valores afetivos, culturais ou figurados. Conotação não significa ausência de significado nem necessariamente falsidade; ela permite comunicar avaliações e associações que ultrapassam a referência imediata. Textos técnicos também podem utilizar metáforas convencionais, desde que preservem precisão, enquanto textos literários podem empregar descrições literais. O gênero oferece pistas, mas a interpretação deve partir do emprego específico da expressão e de sua relação com o restante do texto."
      ],
      "worked": [
        "A pedra caiu no chão: sentido literal.",
        "Ele tem um coração de pedra: expressão figurada de insensibilidade.",
        "Compare 'A ponte atravessa o rio' e 'O diálogo foi uma ponte entre as equipes'. Na primeira, ponte designa uma estrutura física; na segunda, representa figuradamente um meio de aproximação. Em 'A notícia abriu uma ferida antiga', ferida pode remeter a sofrimento emocional, dependendo do contexto. Reescreva a segunda frase em termos referenciais: 'O diálogo facilitou a aproximação entre as equipes'. Observe que a reformulação preserva a ideia central, mas reduz a imagem expressiva. Analise uma expressão semelhante em um anúncio fictício e identifique a avaliação sugerida, sem atribuir ao produto propriedades que não foram efetivamente demonstradas."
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
        "A sinonímia contextual contribui para a coesão lexical, mas a substituição não deve modificar informações essenciais nem introduzir ambiguidades.",
        "A proximidade semântica raramente implica intercambialidade em todos os usos. Sinônimos podem diferir em formalidade, intensidade, distribuição gramatical e combinações habituais. Iniciar e começar são próximos em iniciar uma atividade, mas a substituição deve respeitar construções como começar a estudar. Casa, residência e lar podem referir-se ao mesmo local, porém lar frequentemente evoca vínculos afetivos. A coesão lexical utiliza reformulações para evitar repetições desnecessárias, sem que toda repetição seja defeito. Em textos técnicos, conservar o mesmo termo pode ser preferível quando sinônimos sugerem categorias diferentes ou comprometem a precisão."
      ],
      "worked": [
        "Iniciar e começar são próximos em iniciar uma reunião.",
        "Casa e residência podem designar o mesmo imóvel, mas diferem em registro.",
        "Compare 'A reunião começou às nove' e 'A reunião teve início às nove': a informação temporal permanece, com alteração de registro e estrutura. Em 'A criança voltou para casa', substituir casa por residência pode preservar o referente, enquanto lar pode acrescentar valor afetivo. Compare 'O resultado foi satisfatório' e 'O resultado foi excelente': não são equivalentes em intensidade avaliativa. Reescreva um trecho repetitivo substituindo apenas palavras cuja referência permaneça estável. Depois revise se houve mudança de regência, grau ou significado. Justifique a substituição pelo contexto e explique por que um sinônimo de dicionário nem sempre é adequado à frase específica."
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
        "A oposição depende da acepção ativada. Uma palavra polissêmica pode apresentar antônimos diferentes em construções distintas.",
        "A oposição semântica assume diferentes formas. Pares graduais, como alto e baixo, permitem valores intermediários e dependem de escala e referência. Pares complementares podem dividir possibilidades em um contexto delimitado, como aprovado e reprovado em um sistema que reconheça somente esses resultados; se houver situação pendente, a divisão deixa de ser exaustiva. Pares relacionais, como comprar e vender, apresentam perspectivas inversas da mesma relação. O antônimo pertinente depende da acepção da palavra: claro pode opor-se a escuro quando descreve iluminação, ou a obscuro quando caracteriza uma explicação. A análise deve declarar o contexto e o tipo de oposição."
      ],
      "worked": [
        "Alto e baixo: oposição gradual de altura.",
        "Comprar e vender: perspectivas inversas de uma transação.",
        "Compare 'A sala estava clara' e 'A explicação estava clara'. Na primeira frase, escura pode funcionar como antônimo; na segunda, confusa ou obscura é mais pertinente. Em 'O equipamento estava quente', a negação de quente não implica necessariamente frio, pois pode estar morno. Já 'Ana vendeu o livro a Rui' e 'Rui comprou o livro de Ana' descrevem a mesma transação por perspectivas inversas. Classifique cada oposição como gradual, relacional ou complementar quando aplicável. Crie um par de frases em que uma palavra polissêmica tenha antônimos diferentes e justifique a escolha pelo sentido contextual, não pela forma isolada."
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
        "A fronteira entre polissemia e homonímia pode depender de critérios históricos e lexicográficos. Em atividades escolares, examine a conexão semântica entre as acepções.",
        "Uma unidade lexical pode desenvolver acepções relacionadas por semelhança, associação funcional ou extensão abstrata. Rede pode designar objeto entrelaçado, sistema de conexões ou conjunto de instituições, conforme o contexto. A polissemia permite ampliar o vocabulário sem criar necessariamente novas formas gráficas. A relação entre os sentidos deve ser examinada, pois coincidência de forma não basta para decidir entre polissemia e homonímia. Critérios históricos e lexicográficos podem produzir classificações distintas em casos limítrofes. Em exercícios escolares, utilize exemplos cuja conexão semântica seja reconhecível e explicite o mecanismo que aproxima as acepções."
      ],
      "worked": [
        "Cabeça do corpo e cabeça da equipe: extensão para liderança.",
        "Braço humano e braço de uma cadeira: semelhança funcional ou formal.",
        "Compare 'A cabeça do paciente foi examinada' e 'Ela é a cabeça do projeto'. Cabeça designa parte do corpo na primeira e liderança na segunda, com extensão figurada relacionada à posição de comando. Em 'A rede de pesca foi reparada' e 'A rede de computadores foi ampliada', a ideia de elementos interligados aproxima as acepções. Já manga de camisa e manga como fruta são exemplos tradicionais de homonímia. Identifique as pistas contextuais que selecionam cada leitura e proponha uma reformulação sem a palavra polissêmica. Explique por que o uso de um sentido figurado não constitui, por si só, erro lexical."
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
        "O contexto e a classe gramatical auxiliam na identificação da unidade lexical. A origem histórica pode esclarecer casos cuja classificação não é evidente.",
        "A homonímia reúne unidades lexicais distintas que coincidem em algum aspecto formal. Homófonos apresentam a mesma pronúncia na variedade considerada, mas podem ter grafias diferentes; homógrafos apresentam grafia idêntica, ainda que a pronúncia possa variar; homônimos perfeitos coincidem em grafia e pronúncia. A classificação depende das convenções fonológicas e lexicográficas utilizadas. O contexto e a categoria gramatical permitem selecionar a unidade pretendida. Em revisão ortográfica, palavras homófonas exigem particular atenção porque um corretor automático pode reconhecer ambas como grafias válidas, mesmo quando apenas uma é compatível com o significado do trecho."
      ],
      "worked": [
        "Sessão e seção: homófonos na pronúncia brasileira usual.",
        "Manga da camisa e manga fruta: homônimos de mesma grafia e pronúncia.",
        "Complete 'A ___ de treinamento ocorreu na ___ administrativa' com sessão e seção. Sessão designa reunião ou período de atividade; seção designa divisão ou setor. Acrescente 'A cessão dos direitos foi formalizada', em que cessão significa transferência. As três formas podem ser homófonas na pronúncia brasileira usual, mas não são intercambiáveis. Compare 'A manga da camisa rasgou' e 'A manga estava madura': os complementos e predicados identificam unidades distintas de mesma forma. Crie uma frase para cada acepção e destaque a evidência contextual. Explique por que a pronúncia isolada não permite resolver todas as escolhas ortográficas."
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
        "Em textos técnicos e administrativos, confundir parônimos pode alterar instruções ou informações relevantes. Aprenda cada termo associado a exemplos de uso.",
        "Parônimos possuem semelhança formal suficiente para favorecer confusão, mas representam significados distintos. A proximidade pode envolver poucas letras, sons semelhantes ou terminações parecidas. Em textos administrativos, ratificar uma decisão significa confirmá-la, enquanto retificar significa corrigi-la. A escolha inadequada pode alterar uma instrução, ainda que a palavra esteja ortograficamente correta. Para estudar parônimos, associe cada forma à sua definição, a uma combinação frequente e a um exemplo contrastivo. Em caso de dúvida, consulte referência lexical confiável. A memorização apenas das diferenças gráficas não é suficiente sem a compreensão da acepção exigida."
      ],
      "worked": [
        "Ratificar significa confirmar; retificar significa corrigir.",
        "Descrição apresenta características; discrição indica reserva ou prudência.",
        "Revise 'A comissão decidiu ratificar o erro de digitação'. Se a intenção é corrigir o erro, a forma pertinente é retificar. Se a intenção é confirmar uma decisão, ratificar é adequado. Compare 'O relatório descreveu o equipamento com precisão' e 'A profissional agiu com discrição': descrição se relaciona à apresentação de características; discrição, à reserva. Em 'O perigo era iminente', iminente indica proximidade de ocorrência; eminente pode caracterizar destaque ou posição elevada. Complete novas frases utilizando os pares e justifique pela situação descrita. Verifique se o sentido escolhido corresponde à ação ou propriedade realmente afirmada."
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
        "Para revisar, formule as interpretações possíveis e altere o vocabulário ou a ordem dos constituintes de modo a explicitar o sentido pretendido.",
        "Uma expressão ambígua admite interpretações alternativas sustentadas pela língua e pelo contexto disponível. Na ambiguidade lexical, uma palavra possui mais de uma leitura possível; na sintática, os constituintes podem estabelecer relações diferentes. A ambiguidade pronominal também pode envolver antecedentes concorrentes. Em textos humorísticos, a dupla leitura pode constituir recurso expressivo; em documentos técnicos, pode comprometer instruções e atribuição de responsabilidades. A revisão deve apresentar as leituras plausíveis antes de escolher uma reformulação. Se a intenção do autor não estiver determinada, é necessário sinalizar a dúvida em vez de introduzir uma informação arbitrária."
      ],
      "worked": [
        "O banco estava fechado: instituição ou assento, conforme contexto.",
        "Vi o rapaz com o binóculo: o instrumento pode pertencer ao observador ou ao rapaz.",
        "Analise 'Vi o técnico com o binóculo'. Uma leitura atribui o instrumento ao observador; outra caracteriza o técnico como portador do binóculo. Para a primeira, escreva 'Usando o binóculo, vi o técnico'; para a segunda, 'Vi o técnico que carregava o binóculo'. Em 'O banco estava ocupado', banco pode referir-se a assento ou instituição, conforme o contexto. Compare ainda 'Rui avisou Ana de que seu prazo terminava': seu pode indicar possuidores distintos. Reformule cada possibilidade explicitando o referente ou vínculo sintático. Explique por que corrigir a gramática sem conhecer a leitura pretendida pode modificar a informação."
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
        "A negação pode ajudar a identificar pressupostos que permanecem mesmo quando a afirmação principal é negada. Inferências contextuais, por sua vez, podem ser canceláveis.",
        "A interpretação distingue conteúdo explicitamente afirmado, pressupostos associados a certas construções e inferências contextuais. Verbos como parar, voltar e continuar podem apresentar estados ou ações anteriores como informação de fundo. A negação da afirmação principal frequentemente preserva parte desse conteúdo, embora o teste não seja absoluto em todos os contextos. Implicaturas dependem de expectativas comunicativas e podem ser canceladas ou revistas por informações adicionais. Não se deve transformar uma sugestão plausível em fato declarado pelo texto. Em questões de compreensão, identifique a expressão responsável pela inferência e verifique se a conclusão é necessária, provável ou apenas possível."
      ],
      "worked": [
        "Ela voltou a estudar: pressupõe que estudava antes.",
        "Está frio aqui, dito perto de uma janela aberta, pode sugerir um pedido para fechá-la.",
        "Compare 'Ana parou de estudar à noite' e 'Ana não parou de estudar à noite'. Ambas normalmente pressupõem que ela estudava à noite anteriormente; diferem quanto à interrupção. Em 'Alguns alunos entregaram o trabalho', pode surgir a inferência de que nem todos entregaram, mas o enunciado pode ser continuado com 'na verdade, todos entregaram', cancelando essa leitura. Em 'Está quente aqui', dito perto de uma janela fechada, pode haver pedido indireto para abri-la, mas isso não é afirmado literalmente. Classifique cada conteúdo e explique quais evidências sustentam a inferência sem inventar intenções ou acontecimentos."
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
        "Em questões de interpretação, justifique a resposta com elementos do texto. Evite atribuir ao autor intenções que não possam ser sustentadas pela passagem analisada.",
        "Uma revisão semântica completa considera acepções, relações lexicais, organização sintática e inferências. Identifique se a expressão apresenta sentido literal ou figurado e se a escolha de um termo próximo preserva intensidade, registro e referência. Examine oposições graduais ou relacionais, coincidências formais e possíveis ambiguidades. Em seguida, diferencie afirmações, pressupostos e implicaturas. A resposta a questões interpretativas deve citar elementos relevantes do trecho e evitar generalizações que ultrapassem o conteúdo disponível. Em textos informativos, uma formulação aparentemente mais expressiva pode comprometer precisão; em textos literários, a ambiguidade pode ser intencional e contribuir para o efeito pretendido."
      ],
      "worked": [
        "A empresa cresceu: expansão econômica, não necessariamente aumento físico.",
        "Ela ainda trabalha aqui: ainda sugere continuidade de uma situação anterior.",
        "Leia 'A equipe voltou a crescer depois de um período difícil; o novo projeto abriu portas'. Voltou a sugere crescimento anterior; crescer pode indicar expansão em dimensão econômica, pessoal ou operacional, não determinada isoladamente; abriu portas pode representar criação de oportunidades. A frase não informa valores ou garante sucesso futuro. Reescreva em linguagem referencial, explicitando somente informações sustentadas: 'A equipe retomou seu crescimento após dificuldades, e o projeto criou oportunidades'. Compare ainda 'O resultado não foi ruim' com 'O resultado foi excelente': a primeira não implica necessariamente a segunda. Justifique a acepção, o efeito figurado e os limites da inferência."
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
        "Em textos publicitários, literários e cotidianos, uma mesma expressão pode cumprir funções diferentes. Analise o referente, a situação comunicativa e as pistas do enunciado antes de classificar a figura.",
        "A linguagem figurada constrói efeitos por relações que vão além da interpretação literal imediata. Figuras semânticas podem explorar semelhança, associação, exagero e contraste; figuras sonoras organizam repetições e imitações; outras atuam na estrutura sintática. Uma mesma passagem pode combinar mecanismos, e o reconhecimento do nome da figura não substitui a explicação do efeito. A leitura precisa identificar o referente caracterizado, a expressão empregada e a propriedade ou associação ativada. Textos cotidianos utilizam muitas figuras convencionais, enquanto textos literários podem produzir imagens menos previsíveis. O gênero e o contexto ajudam a distinguir uso figurado de descrição literal."
      ],
      "worked": [
        "A cidade acordou: atribuição de comportamento humano à cidade, sugerindo o início das atividades.",
        "Estou morrendo de fome: exagero que intensifica a sensação de fome.",
        "Compare 'A cidade acordou lentamente' e 'Os moradores acordaram lentamente'. Na primeira, a cidade recebe comportamento humano e pode representar a retomada de atividades; na segunda, o despertar pode ser literal. Em 'Esperei uma eternidade', a expressão intensifica a percepção da demora sem indicar duração infinita. Reescreva as duas figuras em linguagem referencial e observe o que se perde em expressividade. Analise ainda 'O projeto ganhou asas': a interpretação pode sugerir expansão ou autonomia, sem afirmar transformação física. Identifique o mecanismo predominante e explique seu efeito com evidências da passagem, evitando atribuir uma única classificação obrigatória quando houver sobreposição."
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
        "Metáforas podem ser convencionais ou inovadoras. Expressões cristalizadas são frequentes na comunicação cotidiana, enquanto construções literárias podem exigir interpretação mais elaborada.",
        "A metáfora aproxima domínios de significado e atribui ao referente propriedades associadas a outro domínio. A relação não exige identidade literal nem necessariamente conectivo comparativo. Em 'O conhecimento é uma chave', a chave pode representar um recurso que permite acesso ou solução. A interpretação depende da característica relevante, não de todas as propriedades do objeto mencionado. Metáforas convencionais podem tornar-se tão familiares que sua origem figurada deixa de chamar atenção. Em textos argumentativos, a escolha metafórica pode orientar avaliações e destacar certos aspectos enquanto omite outros. É preciso identificar o domínio de origem, o referente e a associação construída."
      ],
      "worked": [
        "Aquele professor é uma enciclopédia: destaca seu amplo conhecimento.",
        "O tempo voa: representa figuradamente a percepção de passagem rápida do tempo.",
        "Analise 'A disciplina é a ponte para o aprendizado'. Ponte pertence ao domínio de passagem entre lugares; aplicada à disciplina, sugere meio de alcançar um objetivo. A frase não afirma que a disciplina isoladamente garanta aprendizagem. Compare 'A disciplina funciona como uma ponte para o aprendizado', com comparação explícita. Em 'O prazo é um inimigo', o tempo disponível recebe características associadas a oposição ou pressão. Reescreva a primeira metáfora como 'A disciplina pode facilitar o aprendizado' e avalie a perda de imagem. Explique quais propriedades são transferidas e quais não devem ser interpretadas literalmente."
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
        "Nem toda comparação constitui figura de linguagem: comparações quantitativas ou literais podem apenas apresentar relações objetivas. O contexto determina se existe construção figurada.",
        "A comparação figurada aproxima referentes por uma característica comum, normalmente sinalizada por conectivo ou expressão comparativa, como como, tal qual ou parece. O símile pode intensificar uma descrição, criar imagem visual ou orientar uma avaliação. É necessário distinguir comparação figurada de comparação literal baseada em medidas ou categorias equivalentes. 'A peça é mais longa que a outra' pode apresentar relação objetiva, enquanto 'A peça brilhava como uma estrela' evoca semelhança expressiva. A presença da palavra como não garante figura, pois ela também pode introduzir outras relações gramaticais. A interpretação deve identificar os elementos aproximados e a propriedade selecionada."
      ],
      "worked": [
        "Correu como um raio: enfatiza a velocidade.",
        "O lago parecia um espelho: destaca a superfície lisa e reflexiva.",
        "Compare 'O estudante correu como um raio' e 'O estudante correu mais rápido que o colega'. A primeira aproxima a velocidade da corrida à imagem do raio, produzindo intensificação figurada; a segunda pode ser comparação mensurável. Em 'O lago parecia um espelho', a propriedade relevante é a aparência lisa e reflexiva. Reescreva 'A voz era suave como uma brisa' em linguagem referencial e compare com 'A voz era uma brisa', metáfora sem conectivo explícito. Identifique os referentes, o elemento comparativo e o traço de semelhança. Explique o efeito em vez de classificar apenas pela ocorrência de como."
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
        "A interpretação recupera o referente pretendido a partir do contexto. A metonímia pode condensar informações e destacar determinados aspectos de uma situação.",
        "A metonímia desloca a referência entre entidades associadas por contiguidade ou vínculo reconhecível. Pode ocorrer entre autor e obra, recipiente e conteúdo, instituição e representantes, lugar e atividade, entre outras relações. O contexto permite recuperar aquilo que se pretende mencionar. Diferentemente da metáfora, a associação não depende principalmente de semelhança entre domínios. Algumas classificações tratam relações entre parte e todo como sinédoque, enquanto outras as incluem na metonímia; a convenção adotada deve ser explicitada quando relevante. A figura pode condensar a expressão, mas também ocultar detalhes, como quais pessoas tomaram uma decisão institucional."
      ],
      "worked": [
        "Li Machado de Assis: li uma obra do autor.",
        "Bebeu dois copos de água: copos indica a quantidade de conteúdo.",
        "Analise 'O laboratório publicou os resultados'. Laboratório pode representar a equipe ou a instituição responsável pela publicação, não o espaço físico realizando uma ação humana. Em 'Li Machado de Assis', o nome do autor representa uma ou mais obras. Em 'A criança tomou um copo de leite', copo indica quantidade de conteúdo, e não ingestão do recipiente. Compare 'Aquela pesquisadora é uma enciclopédia', metáfora baseada em semelhança de conhecimento amplo. Reescreva os exemplos metonímicos explicitando os referentes recuperáveis. Explique qual relação permite a substituição e não deduza, por exemplo, a identidade dos responsáveis quando o texto não a fornece."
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
        "A identificação depende da propriedade atribuída. Nem toda ação de um animal ou objeto constitui personificação: é preciso reconhecer a projeção de uma característica humana.",
        "A personificação atribui traços especificamente humanos, como intenção, fala ou comportamento social, a seres não humanos, objetos ou abstrações. A figura pode tornar fenômenos mais próximos do leitor, dramatizar conflitos ou expressar emoções indiretamente. Nem toda descrição de movimento constitui personificação: uma árvore balançar ao vento pode ser descrição literal. O efeito surge quando o texto projeta comportamento ou atitude humana sobre o referente. Algumas expressões também admitem análise metafórica, pois a personificação pode ser compreendida como uma modalidade de transferência figurada. A resposta deve identificar o traço humano projetado e explicar a imagem produzida."
      ],
      "worked": [
        "O vento sussurrava entre as árvores: atribuição de comportamento humano ao vento.",
        "A saudade bateu à porta: conceito abstrato apresentado como visitante.",
        "Compare 'O vento moveu as folhas' e 'O vento cochichou segredos às folhas'. A primeira frase descreve fenômeno físico; a segunda atribui fala e comunicação intencional ao vento, construindo personificação. Em 'A esperança bateu à porta', um conceito abstrato assume o comportamento de visitante. Reescreva a última frase como 'Surgiu uma nova possibilidade esperançosa' e observe a diferença de expressividade. Em 'O cachorro correu pelo quintal', correr é comportamento real do animal e não implica personificação. Crie uma descrição figurada da noite atribuindo-lhe uma ação humana e explique o efeito pretendido, sem confundir toda ação de ser não humano com figura."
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
        "As duas figuras modificam a intensidade percebida do enunciado em direções diferentes. A análise deve considerar o contexto e a intenção comunicativa sustentada pelo texto.",
        "A hipérbole amplia expressivamente uma quantidade, duração, intensidade ou qualidade, produzindo ênfase sem pretensão de literalidade. O eufemismo suaviza a formulação de conteúdo delicado, desagradável ou socialmente sensível. A interpretação depende do contexto: um número elevado pode ser dado factual, e uma expressão aparentemente neutra pode funcionar como atenuação. Eufemismos podem atender a cortesia ou reduzir a percepção de gravidade, razão pela qual textos informativos exigem cuidado com transparência. As duas figuras podem alterar a maneira como o leitor percebe uma situação, sem necessariamente mudar a proposição central. A análise precisa indicar qual aspecto foi intensificado ou suavizado."
      ],
      "worked": [
        "Esperei uma eternidade: hipérbole que enfatiza a demora.",
        "Ele faleceu: formulação eufemística em relação a morreu, conforme o contexto.",
        "Compare 'Esperei vinte minutos' e 'Esperei uma eternidade'. A primeira apresenta duração quantificada; a segunda exagera para destacar a sensação de demora. Em 'O funcionário foi desligado da empresa', desligado pode suavizar a informação de demissão, conforme o contexto; não permite inferir automaticamente suas circunstâncias. Compare 'Ele faleceu' com 'Ele morreu', observando diferença de registro e possível atenuação. Reescreva uma hipérbole como declaração verificável e um eufemismo como formulação explícita, preservando somente o que está informado. Explique o efeito das escolhas e por que intensificação ou suavização não equivale necessariamente a falsificação intencional."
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
        "Nem toda ironia consiste em afirmar exatamente o contrário do que se pretende comunicar. O efeito pode surgir de uma discrepância mais ampla entre expectativa e realidade.",
        "A ironia depende da discrepância entre a expressão apresentada e a avaliação sugerida por circunstâncias, expectativas ou outros elementos do enunciado. Pode envolver elogio aparente que comunica crítica, mas também formas mais complexas de distanciamento. Na escrita, marcas de contexto, contradição e organização narrativa ajudam a interpretar a figura; na fala, entonação pode contribuir. Sem pistas suficientes, a leitura literal pode permanecer possível. É necessário evitar presumir intenção irônica apenas porque uma afirmação parece improvável. Em questões interpretativas, identifique a evidência que torna incompatível ou inadequada a leitura superficial e explique o efeito crítico ou humorístico."
      ],
      "worked": [
        "Que pontualidade!, dito a alguém que chegou muito atrasado: crítica irônica.",
        "Excelente planejamento!, diante de uma atividade desorganizada: avaliação aparentemente positiva que sugere crítica.",
        "Considere o diálogo fictício: um participante chega quarenta minutos depois do horário combinado, e outro comenta 'Que pontualidade!'. A situação contradiz o elogio literal e sustenta leitura irônica de crítica ao atraso. Compare com a mesma expressão dita a alguém que chegou exatamente na hora: nesse contexto, pode constituir elogio genuíno. Em 'Excelente organização!', após a descoberta de materiais perdidos, a discrepância também pode sugerir crítica. Reescreva a interpretação não figurada como 'A organização foi insuficiente', se as pistas sustentarem essa leitura. Explique por que a expressão isolada não basta para afirmar ironia e indique o contexto necessário."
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
        "A distinção depende da relação entre os termos. A mera presença de antônimos não caracteriza necessariamente paradoxo; examine se há incompatibilidade aparente na proposição.",
        "A antítese coloca elementos contrastantes em relação, como luz e sombra, alegria e tristeza ou início e fim, sem exigir incompatibilidade lógica. O paradoxo combina ideias que parecem contraditórias, mas podem produzir sentido interpretável em nível figurado ou reflexivo. A diferença não decorre simplesmente da presença de antônimos. Em certos contextos, um paradoxo pode também conter antítese, mas seu efeito central envolve tensão entre propriedades aparentemente inconciliáveis. A análise deve considerar a proposição inteira e a possibilidade de resolução contextual. Uma contradição factual acidental não constitui automaticamente figura expressiva intencional."
      ],
      "worked": [
        "Entre risos e lágrimas, terminou a cerimônia: antítese.",
        "O silêncio gritava: paradoxo associado à personificação, sugerindo intensidade expressiva da ausência de fala.",
        "Compare 'A cerimônia reuniu alegria e tristeza' e 'A ausência tornou-se uma presença constante'. A primeira aproxima sentimentos opostos que podem coexistir, exemplificando antítese. A segunda apresenta tensão aparentemente contraditória e pode sugerir que a lembrança de alguém ausente permanece influente. Em 'Quanto mais aprendo, mais reconheço o que desconheço', a relação pode produzir efeito paradoxal sem afirmar contradição lógica insolúvel. Reescreva as imagens em linguagem explicativa e identifique o contraste ou a incompatibilidade aparente. Explique por que listar pares antônimos não basta para reconhecer paradoxo e por que o contexto determina a classificação."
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
        "As figuras sonoras podem produzir ritmo, reforçar imagens ou contribuir para a musicalidade. A análise considera os fonemas efetivamente pronunciados, não apenas letras repetidas.",
        "As figuras sonoras exploram padrões de pronúncia e ritmo. A aliteração repete sons consonantais de modo expressivo; a assonância destaca recorrências vocálicas; a onomatopeia utiliza formas convencionais que evocam ruídos ou vocalizações. A análise deve considerar sons, não apenas letras idênticas, porque grafias iguais podem apresentar realizações diferentes e grafias diferentes podem representar o mesmo fonema. Uma repetição ocasional não demonstra necessariamente intenção estilística. Em poesia, publicidade e narrativas, padrões sonoros podem reforçar imagens, criar musicalidade ou imitar movimentos. A interpretação precisa relacionar a recorrência ao efeito percebido, sem afirmar intenção autoral sem evidência."
      ],
      "worked": [
        "O rato roeu a roupa: repetição expressiva de sons consonantais.",
        "Tic-tac: representação convencional do som de um relógio.",
        "Leia o exemplo original 'Sopra o vento sobre as sombras'. A recorrência de sons sibilantes pode produzir efeito de continuidade associado ao vento, constituindo possível aliteração. Em 'A vaga clara banha a praia', a repetição de vogais abertas pode contribuir para assonância e ritmo, conforme a pronúncia. Compare 'Toc, toc' como representação convencional de batidas à porta. Identifique os sons recorrentes e diferencie repetição de fonemas de repetição gráfica. Crie uma frase curta com aliteração e outra com onomatopeia. Explique de que maneira os recursos sonoros podem apoiar a imagem, sem reduzir toda repetição involuntária a uma figura deliberada."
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
        "Em questões interpretativas, fundamente a resposta em palavras do texto e explique o efeito de sentido. Evite limitar a análise à memorização de definições.",
        "A análise de figuras começa pelo contraste entre interpretação literal e figurada, seguido da identificação dos mecanismos presentes. Semelhança pode indicar metáfora ou comparação; contiguidade, metonímia; projeção de comportamento humano, personificação; exagero, hipérbole; suavização, eufemismo. Contraste e incompatibilidade aparente orientam antítese e paradoxo; discrepância contextual pode sustentar ironia. Figuras sonoras exigem atenção à pronúncia. Uma passagem pode combinar categorias, e a resposta precisa indicar a mais pertinente à questão, justificando eventuais sobreposições. A classificação deve estar vinculada ao efeito construído, em vez de funcionar como lista de nomes memorizados."
      ],
      "worked": [
        "A notícia caiu como uma bomba: comparação figurada que destaca o impacto.",
        "A floresta chorava sob a chuva: personificação que pode sugerir tristeza.",
        "Analise o trecho original 'A manhã sorriu, e a notícia correu como um raio. Esperei uma eternidade pela resposta'. Sorriu atribui comportamento humano à manhã; como um raio estabelece comparação figurada de velocidade; uma eternidade intensifica a espera por hipérbole. Em 'A notícia correu', também se pode reconhecer extensão figurada do movimento. Reescreva o trecho como 'O dia começou de maneira agradável, a notícia se espalhou rapidamente e a resposta pareceu demorar muito'. Compare a informação central e a expressividade das versões. Identifique cada mecanismo com base nas palavras empregadas e explique por que várias figuras podem coexistir no mesmo período."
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
        "Um texto pode apresentar conectivos adequados formalmente e ainda conter contradições. A revisão deve avaliar tanto as ligações locais quanto a unidade temática e lógica.",
        "A coesão atua na superfície linguística e ajuda a reconhecer vínculos de referência, sequência e conexão entre enunciados. A coerência é construída pela compatibilidade das informações, pelo propósito comunicativo e pelas relações que o leitor consegue estabelecer. Um texto pode ser coerente sem apresentar conectivos em todas as frases, como um diálogo curto em situação compartilhada. Inversamente, uma sequência de conectivos pode encobrir uma contradição ou um raciocínio sem fundamento. Avaliar as duas dimensões exige distinguir problemas de ligação formal de problemas de sentido."
      ],
      "worked": [
        "Ana comprou um livro. Ela começou a leitura: coesão referencial.",
        "Chovia intensamente; por isso, o passeio foi cancelado: relação causal coerente.",
        "Compare 'O laboratório fechou às oito. Os técnicos voltaram para casa' e 'O laboratório fechou às oito; portanto, permaneceu aberto durante toda a noite'. Na primeira sequência, a continuidade temática permite inferir uma relação temporal plausível, embora não haja conjunção. Na segunda, portanto conecta os períodos formalmente, mas a conclusão contradiz a premissa na leitura habitual. Reescreva a segunda versão como 'O laboratório fechou às oito; por isso, o atendimento terminou naquele horário'. Explique qual informação foi modificada e por que a nova relação é compatível."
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
        "A concordância e a continuidade temática auxiliam na identificação, mas não eliminam todas as ambiguidades. Quando existem vários antecedentes possíveis, explicitar o referente melhora a clareza.",
        "A retomada anafórica pode recuperar uma pessoa, objeto, grupo ou proposição inteira previamente apresentada. Pronomes, expressões nominais definidas e demonstrativos cumprem essa função. O antecedente deve ser identificado por concordância, compatibilidade semântica e continuidade temática; escolher sempre a palavra mais próxima pode levar a erro. Uma retomada pode adicionar caracterização ao referente, como o pesquisador em referência a uma pessoa mencionada pelo nome, desde que essa identidade esteja estabelecida. Em textos extensos, a repetição do nome pode ser necessária para restabelecer uma referência distante."
      ],
      "worked": [
        "Lia comprou um caderno. Ela começou a escrever: ela retoma Lia.",
        "O relatório chegou. Esse documento será analisado: retomada nominal.",
        "Leia 'Marina apresentou o relatório a Clara. A pesquisadora explicou os dados e ela fez perguntas'. Não há informação suficiente para atribuir inequivocamente cada ação a Marina ou Clara. Se Marina explicou e Clara perguntou, escreva 'Marina explicou os dados, e Clara fez perguntas'. Compare 'O relatório apresentou resultados inéditos. Isso despertou interesse', em que isso recupera a proposição anterior, e não apenas o substantivo resultados. Marque as expressões anafóricas e seus antecedentes; se houver alternativas plausíveis, explicite a ambiguidade e proponha uma versão inequívoca."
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
        "O mecanismo pode organizar explicações, enumerações e argumentos. A informação anunciada deve aparecer de modo suficientemente claro para completar a referência.",
        "A catáfora antecipa uma informação que será especificada posteriormente. Demonstrativos, expressões nominais e certas construções pronominais podem orientar o leitor para um esclarecimento seguinte. Diferentemente da anáfora, a referência não se resolve integralmente no segmento anterior; o leitor precisa avançar no texto. Dois-pontos podem anunciar o conteúdo antecipado, embora não sejam condição indispensável. O recurso é útil para introduzir explicações, criar expectativa ou organizar uma enumeração. Em instruções técnicas, a antecipação precisa ser resolvida sem demora excessiva para evitar que o leitor execute uma etapa sem saber seu objeto."
      ],
      "worked": [
        "Só desejo isto: tranquilidade. Isto antecipa tranquilidade.",
        "O problema era o seguinte: faltavam recursos. A expressão anuncia a explicação.",
        "Compare 'O procedimento exige isto: conferir todas as unidades' com 'Conferimos todas as unidades. Isso evitou erros'. Isto antecipa uma instrução; isso retoma a ação já apresentada. Em 'Quando ela chegou, Marina apresentou os documentos', ela pode antecipar Marina, se o contexto estabelecer a identidade. Em 'São estas as etapas: medir, anotar e conferir', estas aponta para a enumeração seguinte. Reescreva o último exemplo usando referência anafórica, apresentando primeiro as etapas. Identifique a direção da referência em cada versão e avalie se a reorganização melhora a clareza."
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
        "A escolha da expressão deve preservar a identidade do referente e o sentido pertinente. Variações lexicais podem acrescentar avaliações ou alterar o nível de especificidade.",
        "A coesão lexical utiliza relações de repetição, sinonímia contextual, hiperônimo e outras associações para manter um tema ou referente. Um hiperônimo apresenta categoria mais abrangente, como veículo em relação a ônibus. A substituição só funciona se o contexto permitir recuperar a entidade correta. Alterar uma denominação pode acrescentar avaliação ou mudar a extensão da referência. Em textos científicos, repetir um termo técnico é frequentemente mais preciso do que alterná-lo com palavras apenas aproximadamente equivalentes. A variedade lexical deve atender ao propósito comunicativo, não a uma proibição absoluta de repetir palavras."
      ],
      "worked": [
        "O cachorro fugiu. O animal foi encontrado: retomada por hiperônimo.",
        "A pesquisadora apresentou o estudo. A cientista explicou os resultados: retomada descritiva.",
        "Leia 'O ônibus atrasou. O veículo chegou vinte minutos depois do horário previsto'. Veículo retoma ônibus por categoria mais abrangente. Compare 'O ônibus atrasou. O transporte público precisa de melhorias': transporte público remete a domínio mais amplo, não necessariamente àquele mesmo veículo. Em 'A técnica revisou a amostra. A especialista registrou a alteração', a substituição exige que o contexto permita identificar a mesma pessoa e sua qualificação. Reescreva um parágrafo sobre um relatório usando documento apenas quando a referência permanecer inequívoca. Explique quais substituições preservam o referente e quais introduzem generalização."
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
        "A revisão deve equilibrar economia e clareza. Quando a omissão cria dúvida sobre o sujeito, o objeto ou outra informação, a explicitação pode ser preferível.",
        "A elipse permite omitir um constituinte recuperável pela estrutura ou pelo contexto, evitando redundância. Quando a omissão recupera termo já mencionado, a gramática escolar também pode empregar o nome zeugma. A repetição, por sua vez, pode manter um referente acessível, reforçar uma tese ou assegurar precisão terminológica. Não há oposição absoluta entre repetir e escrever bem: em certos textos, a omissão gera ambiguidade e a repetição é necessária. Em enumerações paralelas, uma estrutura elíptica deve preservar a interpretação de cada item e deixar claros os elementos compartilhados."
      ],
      "worked": [
        "Ana estudou física; Pedro, química: elipse de estudou.",
        "A água é essencial. A água também participa da regulação térmica: repetição temática.",
        "Compare 'Ana revisou a teoria; Rui, os exercícios' e 'Ana revisou a teoria; Rui revisou os exercícios'. Na primeira, o segundo verbo está omitido e pode ser recuperado. Em 'O técnico conferiu a peça e o supervisor, o relatório', a estrutura paralela indica duas ações com objetos diferentes. Já 'Ana informou Clara de que deveria retornar' pode exigir explicitação de quem retornaria. Em uma instrução sobre dois equipamentos, repita o nome de cada equipamento se a omissão puder gerar troca de referência. Explique quando a elipse economiza palavras sem comprometer o sentido e quando a repetição é funcional."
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
        "A escolha deve refletir a direção da relação lógica. Verifique qual informação funciona como causa, qual constitui efeito e se há evidência suficiente para estabelecer essa conexão.",
        "Causa e consequência organizam relações de explicação entre eventos ou proposições. Porque pode apresentar motivo de um acontecimento, enquanto por isso e consequentemente podem introduzir um resultado ou uma conclusão discursiva. A ordem das informações pode ser invertida desde que a relação permaneça clara. É necessário distinguir relação causal afirmada pelo texto de causalidade comprovada no mundo: um conectivo não demonstra sozinho a validade da explicação. A sequência temporal também não comprova causa, pois dois fatos podem ocorrer sucessivamente sem relação causal. A revisão argumentativa precisa verificar a sustentação do vínculo."
      ],
      "worked": [
        "O jogo foi cancelado porque choveu: causa introduzida por porque.",
        "Choveu tanto que a rua alagou: consequência introduzida por que na construção correlativa.",
        "Compare 'O teste foi interrompido porque faltou energia' e 'Faltou energia; por isso, o teste foi interrompido'. As duas versões apresentam a falta como causa e a interrupção como consequência, com ordem distinta. Em 'O sistema foi atualizado e apresentou falha no dia seguinte', existe sucessão temporal, mas não está estabelecido que a atualização causou a falha. Uma reformulação cautelosa seria 'A falha ocorreu após a atualização; a causa ainda precisa ser investigada'. Identifique premissa, resultado e evidência disponível. Explique por que adicionar portanto a uma sequência não transforma mera coincidência em demonstração causal."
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
        "A reformulação entre contraste e concessão pode exigir mudança na estrutura e no modo verbal. Preserve a relação de sentido e a informação enfatizada.",
        "Conectivos adversativos e concessivos permitem relacionar informações que contrariam uma expectativa. Mas articula contraste entre segmentos coordenados; embora introduz circunstância subordinada que não impede a ocorrência principal. A reescrita de uma estrutura em outra pode manter o contraste central, mas exige ajustes de modo verbal, posição e pontuação. Nem toda oposição representa contradição lógica: duas propriedades podem coexistir em uma mesma situação. A análise deve identificar a expectativa construída e o acontecimento que a contraria, evitando presumir que o primeiro fato deveria necessariamente impedir o segundo."
      ],
      "worked": [
        "Estudou muito, mas não passou: contraste.",
        "Embora estivesse cansada, continuou estudando: concessão.",
        "Compare 'A equipe tinha poucos recursos, mas concluiu o projeto' com 'Embora tivesse poucos recursos, a equipe concluiu o projeto'. Na primeira há coordenação adversativa; na segunda, subordinação concessiva com subjuntivo. A limitação de recursos cria expectativa de dificuldade, contrariada pela conclusão. Em 'A equipe não concluiu o projeto porque tinha poucos recursos', a relação passa a ser causal e o sentido muda. Reescreva uma concessiva iniciada por ainda que como construção adversativa. Identifique o que o texto afirma e a expectativa inferida, sem transformar o contraste em prova de impossibilidade."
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
        "Parágrafos podem organizar definição, explicação, evidência e conclusão. A ordem deve atender ao objetivo comunicativo e evitar mudanças bruscas de assunto.",
        "A progressão temática articula informação já acessível ao leitor e informação nova. Um texto pode manter um tema constante, desenvolver sucessivamente elementos introduzidos ou dividir um tópico amplo em aspectos menores. A escolha depende da finalidade do parágrafo. Repetir o mesmo enunciado com sinônimos não produz necessariamente avanço informativo. Introduzir informações novas sem ligação com o tópico, por outro lado, pode gerar dispersão. O leitor precisa reconhecer o fio condutor e compreender como cada período contribui para a explicação ou argumento. A revisão pode mapear o tema central e a contribuição de cada frase."
      ],
      "worked": [
        "A fotossíntese produz açúcares. Esses açúcares armazenam energia química: retomada seguida de informação nova.",
        "Um parágrafo sobre transporte público pode desenvolver custo, acessibilidade e impacto ambiental sob um tema comum.",
        "Leia 'A biblioteca ampliou o acervo. Os novos livros incluem materiais de ciências. Esses materiais serão utilizados em atividades de leitura orientada'. O segundo período desenvolve um elemento do primeiro, e o terceiro retoma um referente recém-introduzido para acrescentar finalidade. Compare 'A biblioteca ampliou o acervo. A quadra é azul. Os livros são importantes': a sequência perde foco por inserir informação sem vínculo explicado. Reorganize um parágrafo com tema principal, detalhamento e consequência. Em cada período, destaque a informação recuperada e a informação nova; explique se há avanço ou repetição improdutiva."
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
        "A revisão exige distinguir o que foi afirmado, o que pode ser inferido e o que não possui sustentação suficiente. Essa distinção evita conclusões indevidas.",
        "Uma contradição ocorre quando informações incompatíveis são atribuídas à mesma situação sob condições equivalentes. Diferenças de tempo, lugar, referente ou perspectiva podem eliminar incompatibilidades aparentes. Uma inferência, por sua vez, é uma conclusão obtida com base nas informações expressas e em conhecimentos pertinentes. Ela pode ser necessária, plausível ou insuficientemente sustentada. O leitor deve distinguir o que está declarado daquilo que apenas parece provável. Na revisão, verifique quantificadores, datas, negações e referências antes de classificar duas proposições como contraditórias. Evite resolver lacunas inventando acontecimentos não informados."
      ],
      "worked": [
        "A loja estava fechada às oito e aberta às dez: não há contradição, pois os horários diferem.",
        "O chão estava molhado: pode sugerir chuva, mas não comprova sua ocorrência.",
        "Compare 'Todos os arquivos estavam disponíveis às nove' e 'Nenhum arquivo estava disponível às nove', referentes ao mesmo conjunto e sistema. As proposições são incompatíveis. Se a segunda indicar dez horas, a incompatibilidade desaparece, pois as condições mudaram. Em 'A sala ficou escura depois que a luz apagou', é plausível inferir relação entre os fatos, mas o texto pode não informar a causa do apagamento. Reescreva um par de frases aparentemente contraditórias explicitando seus diferentes referentes ou horários, quando essa informação estiver disponível. Classifique separadamente afirmações, inferências sustentadas e pontos indeterminados."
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
        "Por fim, revise pontuação e concordância sem perder a unidade de sentido. Compare a versão inicial e a final para verificar se as alterações preservaram a intenção comunicativa.",
        "A revisão de um parágrafo examina unidade temática, sequência lógica, referências, conectivos e contribuição de cada período. Primeiro identifique a ideia principal; depois verifique se exemplos, explicações e dados efetivamente a desenvolvem. A ligação formal entre frases precisa corresponder a uma relação semanticamente adequada. Retomadas ambíguas devem ser esclarecidas, e repetições sem função podem ser eliminadas. A revisão não exige começar sempre com a tese, pois a organização depende do gênero e da finalidade. O objetivo é preservar o conteúdo válido e melhorar a compreensão sem introduzir fatos inexistentes."
      ],
      "worked": [
        "A biblioteca ampliou o acervo. Os novos livros atendem a diferentes disciplinas: continuidade temática.",
        "O transporte atrasou; por isso, a reunião começou mais tarde: relação explicitada.",
        "Revise 'A escola comprou livros. Eles são importantes. Portanto, a escola possui livros. Isso melhorou todas as notas'. Uma versão cautelosa é 'A escola adquiriu livros para ampliar o acervo. Os materiais poderão apoiar atividades de leitura e pesquisa'. A primeira versão repete informação e conclui melhora de notas sem evidência. A segunda explicita uma finalidade plausível como possibilidade, não resultado comprovado. Se a finalidade da compra não estiver estabelecida, use apenas 'A aquisição ampliou o acervo'. Identifique a ideia principal, elimine a redundância e justifique cada conectivo e inferência preservados."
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
        "Os gêneros se transformam com as práticas sociais e tecnologias. Uma notícia impressa e uma notícia digital compartilham funções, mas podem apresentar recursos composicionais distintos.",
        "Gêneros textuais são formas de ação comunicativa reconhecidas socialmente, associadas a propósitos, interlocutores, suportes e convenções relativamente estáveis. Uma receita orienta uma atividade, uma notícia informa acontecimentos e uma carta aberta busca interlocução pública. As características não constituem moldes imutáveis: gêneros podem incorporar recursos de outros gêneros e mudar com o suporte. É importante diferenciar gênero, que envolve a prática comunicativa, de tipo textual, que descreve formas de organização linguística. Para identificar um gênero, examine o contexto de circulação, a finalidade e a composição, em vez de usar apenas um elemento visual."
      ],
      "worked": [
        "Uma receita orienta o preparo de um alimento por meio de ingredientes e instruções.",
        "Uma carta de reclamação apresenta um problema e solicita providências a um destinatário.",
        "Compare uma mensagem privada pedindo ajuda e uma carta aberta solicitando melhorias a uma escola. Ambas podem argumentar, mas a segunda apresenta destinatário institucional e circulação pública. Uma receita pode aparecer em livro, vídeo ou página digital, mantendo o propósito de orientar o preparo. Analise um comunicado fictício sobre mudança de horário: título, informação principal, destinatários e instruções permitem reconhecer sua função. Reescreva o mesmo conteúdo como conversa informal e explique quais mudanças de registro e estrutura são necessárias. Identifique o gênero com base na situação comunicativa, não somente no assunto."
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
        "A objetividade jornalística exige distinguir fatos verificáveis, declarações atribuídas e interpretações. A organização das informações pode variar conforme o veículo e o acontecimento.",
        "A notícia informa um acontecimento considerado relevante para determinado público. Pode organizar informações essenciais no título e no lide, desenvolvendo detalhes, contexto e fontes nos parágrafos seguintes. A estrutura da pirâmide invertida é frequente, mas não obrigatória em todas as publicações. A redação deve distinguir acontecimentos verificados, declarações atribuídas e estimativas. A data, o local e os participantes ajudam a situar o fato, enquanto a indicação de fonte permite avaliar a informação. Um título não deve apresentar conclusão mais forte do que o conteúdo sustenta, e uma notícia não se confunde com texto publicitário ou opinião editorial."
      ],
      "worked": [
        "Título fictício: Município inaugura biblioteca pública. O lide informa data, local e responsáveis.",
        "A frase 'Segundo a prefeitura, serão oferecidas oficinas' atribui a informação à fonte.",
        "Produza uma notícia fictícia: 'Escola inaugura sala de leitura'. Lide: 'A Escola Horizonte inaugurou, na segunda-feira, uma sala destinada a atividades de leitura, segundo a direção'. Desenvolva apenas os dados hipotéticos fornecidos e não invente número de livros, investimento ou efeitos de aprendizagem. Compare 'A melhor sala de leitura da cidade', título avaliativo sem evidência, com o título informativo. Se a direção afirmar que espera ampliar a participação, atribua essa previsão à direção, sem apresentá-la como resultado. Identifique título, lide, fonte e informações que exigiriam apuração adicional."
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
        "A qualidade da reportagem depende da verificação das evidências, da atribuição das informações e da distinção entre testemunhos e conclusões sustentadas.",
        "A reportagem amplia a investigação de um tema ou acontecimento, articulando contexto, fontes, dados, experiências e explicações. Pode apresentar narrativas, entrevistas, gráficos e descrições, conforme o suporte. Sua extensão não é o único critério de distinção em relação à notícia: importa o tratamento aprofundado do assunto e a organização da apuração. Diversidade de fontes pode revelar perspectivas relevantes, mas não exige tratar afirmações sem evidência como equivalentes a dados verificados. É necessário distinguir testemunhos individuais de resultados representativos, registrar datas e atribuir informações. A reportagem pode levantar questões ainda abertas sem concluir além do material apurado."
      ],
      "worked": [
        "Uma reportagem sobre evasão escolar pode combinar estatísticas, entrevistas com estudantes e análise de políticas públicas.",
        "Uma matéria sobre enchentes pode investigar causas ambientais e consequências sociais, além de relatar o evento.",
        "Planeje uma reportagem sobre acesso a bibliotecas escolares. Defina perguntas: quais escolas possuem acervo, como os horários são organizados e que obstáculos são relatados pelos estudantes? Consulte registros institucionais e entreviste participantes com perspectivas diferentes. Uma experiência individual pode ilustrar dificuldade, mas não permite estimar sua frequência em toda a rede. Estruture abertura, contexto, dados, depoimentos atribuídos e conclusão compatível com as evidências. Compare com uma notícia que apenas informa a inauguração de uma biblioteca. Explique por que aprofundamento exige novas fontes e relações contextualizadas, e não simplesmente acrescentar opiniões ou aumentar a quantidade de palavras."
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
        "A conclusão retoma ou desenvolve a posição defendida. A força argumentativa depende da pertinência das razões apresentadas, não apenas da intensidade das afirmações.",
        "O artigo de opinião apresenta um posicionamento de autoria identificável sobre uma questão discutível e procura sustentá-lo com razões, evidências e análise. A tese precisa delimitar o problema e indicar a posição defendida, não apenas anunciar o tema. Argumentos podem mobilizar exemplos, dados e relações causais, desde que sejam pertinentes e verificáveis quando apresentados como fatos. O gênero admite marcas avaliativas, mas exige distinguir opinião de informação. Considerar objeções relevantes fortalece a argumentação quando a resposta enfrenta a questão efetiva, sem distorcer a posição contrária. A organização depende do público e do veículo de circulação."
      ],
      "worked": [
        "Tese: bibliotecas públicas devem ampliar seus horários. Argumento: horários mais extensos favorecem trabalhadores que estudam à noite.",
        "Contra-argumento: a ampliação exige recursos; uma resposta pode propor implantação gradual.",
        "Tema fictício: horário de bibliotecas públicas. Tese: 'A ampliação gradual dos horários pode favorecer leitores que trabalham durante o dia'. Desenvolva a razão: horários coincidentes com jornadas de trabalho restringem oportunidades de visita. Apresente uma objeção pertinente, como custo de pessoal, e proponha avaliar demanda e recursos antes de ampliar o atendimento. Não declare que todos os trabalhadores seriam beneficiados sem dados. Compare o texto com uma notícia sobre alteração já realizada: a notícia informa, enquanto o artigo defende uma proposta. Identifique tese, razão, justificativa e eventual objeção, verificando a ligação de cada elemento com o posicionamento."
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
        "A leitura crítica deve identificar a instituição responsável, as evidências mobilizadas e os valores que orientam o posicionamento. Ausência de assinatura individual não implica neutralidade.",
        "O editorial expressa a posição institucional de um veículo ou organização sobre tema de interesse público. Diferencia-se de um artigo assinado principalmente pela instância que assume o posicionamento, embora ambos possam utilizar argumentação. A seleção de fatos e argumentos deve sustentar a posição com transparência, evitando apresentar avaliação institucional como informação neutra. Editoriais podem propor medidas, criticar decisões ou defender princípios, conforme a linha do veículo. A identificação do gênero depende da circulação, da atribuição de autoria e da função comunicativa, não apenas da presença de linguagem formal ou de opinião. Um texto institucional informativo não é necessariamente editorial."
      ],
      "worked": [
        "Um jornal publica texto institucional defendendo melhorias no transporte público: exemplo de editorial.",
        "Um texto assinado por colaborador defendendo a mesma proposta pode ser artigo de opinião.",
        "Imagine um jornal estudantil que publica texto defendendo a ampliação do horário de leitura. O editorial apresenta a posição do conselho editorial, explica a dificuldade observada e sugere avaliar a demanda. Se uma estudante escrever sua própria defesa assinada, trata-se de artigo de opinião individual, mesmo com argumentos semelhantes. Compare com uma notícia do jornal que informa o horário atual sem defendê-lo. Reescreva um argumento individual em voz institucional, sem fingir representar uma organização real. Identifique a instância enunciadora, a tese, as evidências necessárias e a finalidade do texto, distinguindo opinião institucional de relato factual."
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
        "O cotidiano pode funcionar como ponto de partida para uma reflexão mais ampla. A interpretação considera o tom, o ponto de vista e os efeitos produzidos pela seleção de detalhes.",
        "A crônica frequentemente parte de situações cotidianas para construir reflexão, humor, crítica ou observação sensível. Pode combinar narração, descrição e comentário, sem apresentar obrigatoriamente um acontecimento extraordinário. A perspectiva do narrador organiza a seleção de detalhes e o efeito final. Em contextos de circulação jornalística ou literária, a crônica pode apresentar recursos ficcionais e linguagem subjetiva. Não se deve confundir a primeira pessoa narrativa com a identidade biográfica do autor. A brevidade é característica frequente, mas não exclusiva; a identificação depende do modo de tratar a experiência e da construção expressiva."
      ],
      "worked": [
        "Uma crônica sobre uma fila de ônibus pode refletir sobre a pressa urbana.",
        "Uma cena doméstica pode servir de ponto de partida para discutir relações familiares.",
        "Considere o início fictício: 'Na fila do ônibus, todos olhavam o relógio. Um menino observava as nuvens, como se a cidade pudesse esperar'. A cena comum permite refletir sobre a pressa urbana por contraste entre comportamentos. Uma notícia sobre atraso no transporte exigiria horários, fontes e informações verificadas; a crônica pode transformar a situação em observação literária. Desenvolva um final que retome o contraste, sem acrescentar uma moral explícita obrigatória. Identifique narrador, situação cotidiana, detalhe expressivo e tema sugerido. Explique como a perspectiva narrativa produz sentido além do simples relato de acontecimentos."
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
        "Uma resenha crítica distingue descrição e julgamento, sustentando avaliações com elementos da obra. Seu formato varia conforme a finalidade acadêmica, cultural ou jornalística.",
        "A resenha apresenta uma obra, produto cultural ou produção intelectual e desenvolve avaliação fundamentada segundo critérios pertinentes. Pode contextualizar autoria e tema, resumir elementos essenciais e analisar estrutura, linguagem ou contribuição. O resumo não substitui a avaliação, e uma opinião genérica não basta sem evidências da obra. O nível de detalhamento depende do público e da finalidade; em resenhas de ficção, convém evitar revelar desfechos quando isso prejudicaria a experiência pretendida. Uma avaliação crítica pode reconhecer méritos e limitações simultaneamente. A argumentação deve distinguir características observadas, interpretação e preferência pessoal."
      ],
      "worked": [
        "Uma resenha de romance apresenta sua premissa e avalia a construção das personagens.",
        "Uma resenha acadêmica sintetiza a tese de um livro e discute a consistência de suas evidências.",
        "Considere um romance fictício em que duas personagens investigam uma memória familiar. Uma resenha pode apresentar a premissa, analisar a alternância entre narradores e explicar como essa estrutura revela perspectivas distintas. Evite afirmar 'É uma obra perfeita' sem justificativa. Uma avaliação mais fundamentada seria 'A alternância de vozes enriquece os conflitos, embora certas mudanças de tempo exijam atenção do leitor', se essas características estiverem efetivamente presentes. Compare com uma sinopse que apenas apresenta o enredo. Escreva uma avaliação usando um critério explícito e uma evidência da obra analisada, sem inventar conteúdo."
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
        "Na edição, é necessário preservar o sentido das declarações e identificar adequadamente os participantes. Uma resposta atribuída ao entrevistado não equivale automaticamente a uma informação verificada.",
        "A entrevista organiza interação entre entrevistador e entrevistado para obter informações, opiniões ou relatos. Perguntas abertas favorecem desenvolvimento; perguntas fechadas podem esclarecer dados específicos. A ordem das questões deve considerar tema, contexto e respostas anteriores. Perguntas que pressupõem fatos não confirmados ou induzem determinada resposta podem comprometer a qualidade da informação. Na publicação, a edição pode melhorar legibilidade, mas não deve alterar o sentido das declarações. É importante distinguir fala atribuída, paráfrase e comentário do entrevistador, além de preservar o contexto necessário para interpretar respostas. Entrevistas podem circular em texto, áudio ou vídeo."
      ],
      "worked": [
        "Pergunta aberta: Quais dificuldades você encontrou durante a pesquisa?",
        "Pergunta fechada: O projeto começou em março?",
        "Planeje uma entrevista fictícia com responsável por uma biblioteca. Comece com 'Como funciona o atendimento atualmente?'; depois pergunte 'Quais obstáculos dificultam a ampliação do horário?' e solicite dados específicos, quando disponíveis. Evite 'Por que a direção não se importa com os leitores?', que pressupõe uma intenção não demonstrada. Se o entrevistado disser que espera ampliar o horário, registre como expectativa atribuída, não como medida concluída. Organize perguntas e respostas distinguindo o que foi dito de sua própria análise. Explique como uma pergunta de acompanhamento pode esclarecer uma informação vaga sem direcionar a resposta."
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
        "Ambos podem utilizar argumentos e recursos persuasivos. A distinção considera a situação comunicativa, a forma de endereçamento e o propósito predominante.",
        "A carta aberta dirige-se explicitamente a um destinatário, mas circula publicamente para mobilizar leitores ou tornar uma demanda conhecida. O manifesto apresenta princípios, posicionamentos ou reivindicações, frequentemente com intenção coletiva de mobilização. Os gêneros podem compartilhar argumentação e linguagem convocatória, mas suas formas de interlocução são diferentes. Uma carta aberta pode apresentar vocativo, exposição do problema, pedidos e assinatura; um manifesto pode enfatizar compromissos e adesão. A autoria e o público devem ser identificados com honestidade, sem atribuir representatividade não autorizada. Demandas concretas precisam ser sustentadas por razões e informações pertinentes."
      ],
      "worked": [
        "Carta aberta à direção escolar solicitando melhorias na biblioteca.",
        "Manifesto de um coletivo estudantil em defesa do acesso à cultura.",
        "Imagine estudantes que desejam solicitar ampliação do acervo. A carta aberta pode dirigir-se à direção escolar, descrever a necessidade observada e pedir análise de uma lista de livros prioritários. Um manifesto pode defender o acesso à leitura como princípio e convidar a comunidade a apoiar ações coletivas. Compare com uma solicitação privada encaminhada apenas à direção: a circulação pública distingue a carta aberta. Escreva uma reivindicação específica, identifique quem a apresenta e evite falar em nome de toda a comunidade sem autorização. Justifique a demanda e indique o destinatário capaz de examiná-la."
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
        "Para identificar um gênero, examine finalidade, interlocutores, suporte e organização. O meio digital não elimina as diferenças entre notícia, opinião, publicidade e outras práticas comunicativas.",
        "Ambientes digitais abrigam gêneros como postagem informativa, comentário, mensagem, tutorial, boletim e publicação multimodal. O suporte permite combinar texto, imagem, áudio, hiperlinks e interação, mas não determina sozinho o gênero. Uma postagem pode funcionar como anúncio, notícia ou relato pessoal conforme sua finalidade. A revisão deve considerar público, legibilidade em tela, acessibilidade e atribuição de fontes. Títulos curtos não dispensam precisão, e imagens podem complementar ou alterar a interpretação. Informações apresentadas em elementos visuais devem permanecer coerentes com a legenda. A circulação rápida torna especialmente importante distinguir conteúdo verificado de afirmações ainda não confirmadas."
      ],
      "worked": [
        "Uma publicação de divulgação científica pode combinar explicação breve, infográfico e referência.",
        "Um comentário em fórum responde a uma discussão e pode apresentar argumentos ou dúvidas.",
        "Compare uma postagem fictícia que divulga novo horário de estudo e um comentário que expressa opinião sobre esse horário. A primeira informa serviço; o segundo avalia a medida. Em um tutorial, organize instruções em sequência, usando imagens apenas quando ajudam a identificar ações. Se uma publicação apresentar gráfico, indique o que os valores representam, sua origem e período. Reescreva um comunicado longo em formato digital breve, preservando data, condição e destinatários. Verifique se um leitor consegue compreender a mensagem mesmo sem acessar elementos decorativos. Identifique gênero, propósito e suporte antes de adaptar a estrutura."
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
        "Para identificar a sequência predominante, examine a função dos segmentos, os tempos verbais, os conectivos e a organização das informações. O suporte de publicação não determina sozinho a tipologia.",
        "Os tipos textuais descrevem modos de organização linguística, como narração, descrição, exposição, argumentação e injunção. Os gêneros são práticas comunicativas socialmente reconhecidas, que podem incorporar várias dessas sequências. Uma notícia pode narrar acontecimentos e explicar contexto; uma receita pode combinar descrição de ingredientes e instruções; uma resenha pode resumir e argumentar. A classificação predominante depende do propósito e da organização central do texto. Não se deve exigir exclusividade de um tipo em todo o gênero, pois textos reais frequentemente são híbridos. A análise pode distinguir a função global do documento e a função de um trecho específico."
      ],
      "worked": [
        "Uma receita é um gênero predominantemente injuntivo, embora possa conter descrições.",
        "Uma reportagem pode combinar exposição de dados e narração de acontecimentos.",
        "Compare uma receita que lista ingredientes e orienta seu preparo com uma reportagem que descreve o modo de preparar determinado alimento. A primeira tem predominância injuntiva; a segunda pode apresentar exposição e descrição, mesmo tratando do mesmo assunto. Em uma resenha, a apresentação do enredo pode ser narrativa, mas a avaliação constitui sequência argumentativa. Classifique separadamente gênero e sequência predominante de um comunicado que informa mudança de horário e orienta os leitores sobre acesso. Explique quais marcas linguísticas sustentam a escolha e por que o tema isolado não identifica tipo nem gênero."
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
        "Os verbos de ação e marcadores temporais contribuem para a progressão narrativa. A interpretação deve distinguir a sucessão dos fatos da ordem em que o narrador decide apresentá-los.",
        "A narração organiza acontecimentos relacionados a participantes, tempo e espaço, construindo transformações de uma situação. O enredo pode seguir ordem cronológica ou apresentar antecipações e retrospectivas. Conflitos e objetivos podem orientar a sequência, mas nem toda narrativa exige estrutura dramática complexa. Verbos de ação, marcadores temporais e relações causais ajudam a articular episódios. A voz narrativa seleciona informações e pode omitir aspectos conhecidos por determinadas personagens. É importante distinguir a ordem em que os fatos ocorrem da ordem em que são narrados. A interpretação deve reconstruir os vínculos sustentados pelo texto, sem inventar acontecimentos ausentes."
      ],
      "worked": [
        "Lia perdeu o ônibus, procurou outra rota e chegou à escola: sequência de acontecimentos.",
        "Uma narrativa pode começar pelo desfecho e recuperar posteriormente suas causas.",
        "Leia a narrativa fictícia: 'Lia chegou atrasada. Naquela manhã, perdera o ônibus e precisara encontrar outra rota. Ao entrar na sala, explicou o ocorrido'. A abertura apresenta a consequência; a segunda frase recupera acontecimentos anteriores; a última retoma a sequência. Reorganize em ordem cronológica: perda do ônibus, busca de rota, chegada e explicação. Identifique personagem, situação inicial, dificuldade e mudança. Compare com 'O ônibus era azul e tinha bancos estreitos', sequência predominantemente descritiva que poderia integrar a narrativa. Explique como a seleção e a ordenação dos acontecimentos influenciam a compreensão do enredo."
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
        "A análise considera marcas de pessoa gramatical, limites do conhecimento e avaliações do narrador. A terceira pessoa, por si só, não garante onisciência.",
        "O narrador é a instância que apresenta a história e não deve ser automaticamente identificado com o autor real. Pode participar dos acontecimentos, observar eventos externamente ou apresentar informações de diferentes personagens, conforme o foco narrativo. A primeira pessoa frequentemente indica narrador participante, mas não garante confiabilidade nem acesso aos pensamentos alheios. Na terceira pessoa, a perspectiva pode ser restrita a uma personagem ou mais abrangente. A escolha do foco controla quais informações estão disponíveis ao leitor e pode produzir suspense, dúvida ou contraste de interpretações. A classificação exige examinar evidências do trecho, não somente os pronomes."
      ],
      "worked": [
        "Entrei na sala e senti medo: narrador participante em primeira pessoa.",
        "Lia entrou na sala; ninguém sabia o que pensava: terceira pessoa sem acesso explícito à interioridade.",
        "Compare 'Entrei na sala e imaginei que Clara estivesse preocupada' e 'Clara estava preocupada, embora Rui não percebesse'. O primeiro narrador relata sua experiência e apresenta o estado de Clara como hipótese; o segundo pode oferecer acesso mais amplo, dependendo da construção narrativa. Reescreva um acontecimento visto por duas personagens, mantendo o evento e alterando as informações acessíveis. Identifique a diferença entre observar um gesto e conhecer diretamente um pensamento. Se o texto apresenta apenas uma frase em terceira pessoa, não conclua automaticamente que o narrador é onisciente. Fundamente a classificação nos limites de conhecimento demonstrados."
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
        "Marcadores temporais e espaciais ajudam a orientar o leitor. A análise distingue o tempo dos acontecimentos do tempo empregado para narrá-los, pois anos podem ser resumidos em poucas linhas.",
        "O tempo narrativo envolve a ordem dos acontecimentos, sua duração representada e o ritmo com que são apresentados. Uma retrospectiva recupera eventos anteriores; uma antecipação anuncia possíveis acontecimentos posteriores. A narrativa pode condensar anos em uma frase ou desenvolver minutos em vários parágrafos. O espaço inclui ambientes físicos e dimensões sociais que influenciam ações e relações entre personagens. Nem toda descrição de lugar constitui simples cenário decorativo: determinados espaços podem reforçar conflitos, desigualdades ou estados emocionais. A análise distingue tempo da história, tempo do relato e marcas linguísticas que orientam a reconstrução cronológica."
      ],
      "worked": [
        "Dez anos antes, ela havia deixado a cidade: retrospectiva.",
        "Na estação deserta, o personagem aguardava o último trem: espaço que contribui para a atmosfera.",
        "Leia 'Ao retornar à biblioteca, Ana lembrou-se de quando ali estudava dez anos antes. Agora as salas estavam diferentes'. O retorno constitui o momento de referência, enquanto a lembrança recupera um período passado. O espaço permanece reconhecível, mas mudou ao longo do tempo. Compare 'Dez anos se passaram' com uma descrição detalhada de poucos segundos: o ritmo narrativo é diferente. Reconstrua a sequência temporal e indique os elementos espaciais que conectam passado e presente. Reescreva uma cena em outro ambiente e avalie como isso pode modificar possibilidades de ação, sem confundir mudança de cenário com mudança obrigatória do enredo."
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
        "Essas modalidades podem coexistir no mesmo texto. Adjetivos, medidas, comparações e detalhes sensoriais ajudam a construir a imagem do referente.",
        "A descrição apresenta características de pessoas, objetos, ambientes ou situações. Uma descrição predominantemente objetiva privilegia propriedades observáveis e critérios explícitos, como medidas e materiais. A subjetiva incorpora impressões, avaliações ou efeitos sensoriais associados a determinada perspectiva. A distinção não é absoluta: uma descrição técnica seleciona informações conforme seu propósito, e uma descrição literária pode incluir dados mensuráveis. Adjetivos, grupos nominais, verbos de estado e referências espaciais ajudam a organizar características. A revisão precisa reconhecer quais propriedades são verificáveis e quais dependem da interpretação ou experiência do observador."
      ],
      "worked": [
        "A sala mede quatro metros de largura: descrição objetiva.",
        "A sala parecia acolhedora e silenciosa: descrição com avaliação subjetiva.",
        "Compare 'A sala possui quatro mesas e duas janelas' com 'A sala parecia acolhedora, banhada por uma luz tranquila'. A primeira apresenta características contáveis; a segunda expressa impressões por linguagem avaliativa. Em um relatório de inspeção, substitua 'A sala é péssima' por características observadas, se disponíveis, como iluminação insuficiente segundo critério definido. Em uma narrativa, a mesma avaliação pode caracterizar o olhar da personagem. Produza duas descrições do mesmo ambiente, uma voltada a inventário e outra a efeito literário. Identifique as escolhas lexicais e explique por que a objetividade depende também de evidências e critérios."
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
        "Em textos didáticos, a precisão conceitual deve ser acompanhada de exemplos pertinentes e distinções entre conceitos próximos. Explicar não equivale necessariamente a defender uma posição controversa.",
        "A sequência expositiva organiza informações para tornar um conceito, processo ou tema compreensível. Pode empregar definições, classificações, exemplos, comparações e explicações causais. Uma exposição não precisa defender uma tese controversa, embora possa integrar um texto argumentativo. A qualidade depende da precisão conceitual, da progressão das informações e da adequação ao conhecimento do público. Exemplos devem esclarecer a regra, sem substituir a definição ou criar generalizações indevidas. Em materiais didáticos, é útil distinguir conceito, mecanismo e aplicação. A exposição de fenômenos científicos deve indicar condições relevantes e evitar afirmações absolutas que não sejam sustentadas."
      ],
      "worked": [
        "Evaporação é a passagem gradual do líquido para o estado gasoso: definição.",
        "O aumento da temperatura pode acelerar a evaporação porque favorece a energia cinética das moléculas: explicação.",
        "Explique o conceito de evaporação em uma sequência didática: apresente a passagem de líquido para vapor pela superfície e diferencie-a da ebulição, que ocorre em condições específicas com formação de vapor no interior do líquido. Depois utilize o exemplo de roupas secando para relacionar o conceito à observação cotidiana. Não afirme que toda evaporação exige atingir a temperatura de ebulição. Compare com uma instrução que manda estender roupas e com um argumento a favor de determinada prática de secagem. Identifique definição, explicação e exemplo; avalie se cada etapa contribui para esclarecer o fenômeno."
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
        "Uma argumentação consistente considera possíveis objeções e evita generalizações indevidas. A tese deve ser distinguida do tema, que designa o assunto mais amplo.",
        "A sequência argumentativa procura sustentar uma posição diante de questão discutível. A tese apresenta a proposição defendida; argumentos fornecem razões e evidências que estabelecem vínculo com ela. Um texto pode conter informações expositivas que servem de fundamento, mas a simples presença de dados não constitui defesa articulada. É necessário explicar como cada evidência contribui para a conclusão. Contra-argumentos podem revelar limites ou condições da proposta, permitindo uma resposta mais precisa. A argumentação deve evitar generalizações excessivas, falsa causalidade e conclusões que ultrapassem as premissas. A finalidade é convencer por sustentação adequada, não apenas por linguagem enfática."
      ],
      "worked": [
        "Tema: mobilidade urbana. Tese: a cidade deve ampliar o transporte coletivo.",
        "Argumento: maior capacidade de transporte por veículo pode reduzir a ocupação viária, dependendo das condições de operação.",
        "Tema fictício: acesso a materiais de estudo. Tese: 'A escola deve avaliar a ampliação do empréstimo de livros'. Razão: estudantes sem acesso próprio podem enfrentar barreiras de consulta. Uma justificativa precisa explicar como o empréstimo reduz a necessidade de compra, sem prometer aumento automático de desempenho. Considere a objeção de que o acervo é limitado e proponha avaliar demanda e disponibilidade. Compare com 'A escola possui uma biblioteca', enunciado informativo que não defende medida. Identifique tese, argumento e justificativa, verificando se a conclusão é proporcional ao conteúdo apresentado e se a objeção recebe resposta pertinente."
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
        "Instruções claras identificam materiais, ações, condições e resultados esperados quando pertinentes. Recomendações e obrigações devem ser distinguidas para evitar interpretações equivocadas.",
        "A sequência injuntiva orienta ações, indicando procedimentos, recomendações, ordens ou condições. Pode utilizar imperativos, infinitivos, construções impessoais e marcadores de ordem. O gênero e a situação determinam o grau de obrigatoriedade: uma recomendação não equivale a uma exigência legal ou técnica. Instruções precisam especificar o objeto da ação, as condições e a sequência relevante. Ambiguidades de referência ou unidades podem comprometer a execução. Em procedimentos com riscos, devem ser utilizadas orientações oficiais apropriadas, e não improvisadas. A clareza não exige sempre frases curtas, mas cada etapa precisa ser compreensível e verificável."
      ],
      "worked": [
        "Desligue o aparelho antes da limpeza: instrução.",
        "Preencher todos os campos obrigatórios: orientação expressa no infinitivo.",
        "Elabore uma instrução simples para organizar arquivos de estudo: 'Crie uma pasta por matéria. Nomeie os arquivos com assunto e data. Confira se todos os documentos foram guardados na pasta correspondente'. Cada verbo orienta uma ação e a ordem possui finalidade prática. Compare com 'As pastas ajudam a localizar materiais', sequência expositiva que explica utilidade sem instruir diretamente. Em 'Coloque-o na pasta', a referência de o precisa estar estabelecida. Reescreva a instrução explicitando o objeto quando houver dois arquivos possíveis. Identifique ações, ordem, condições e resultado esperado, sem apresentar recomendação como obrigação universal."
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
        "A classificação deve considerar a finalidade predominante do texto e a função local de cada segmento. A presença de diálogo não elimina automaticamente a predominância narrativa.",
        "O diálogo organiza alternância entre vozes e pode reproduzir interações diretas, perguntas, respostas ou conflitos. Na narrativa, pode caracterizar personagens e fazer avançar acontecimentos; em entrevista, pode constituir estrutura central; em texto didático, pode apresentar dúvidas e explicações. Sequências híbridas combinam diferentes modos de organização, como uma narrativa interrompida por descrição ou argumentação. A classificação deve considerar tanto o trecho específico quanto a função predominante do conjunto. Marcas de pontuação, verbos de elocução e identificação dos interlocutores ajudam a distinguir vozes. Nem toda troca de frases possui a mesma finalidade comunicativa."
      ],
      "worked": [
        "— Você chegou cedo? — Sim, o trânsito estava livre: sequência dialogal.",
        "Um manual pode explicar o funcionamento de um aparelho antes de apresentar instruções: exposição e injunção.",
        "Leia: '— Por que o arquivo não abriu? — O formato é incompatível com este programa — explicou a técnica. Em seguida, ela abriu uma versão diferente'. As falas formam sequência dialogal; a explicação possui caráter expositivo; o último período narra ação. Identifique quem formula a pergunta e quem responde. Reescreva a informação em discurso indireto, preservando a atribuição: a técnica explicou que o formato era incompatível. Compare com uma entrevista que utiliza perguntas e respostas para investigar um tema. Explique por que o diálogo pode integrar gêneros diferentes e por que a presença de fala não transforma todo o texto em entrevista."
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
        "Justifique a classificação com marcas concretas, como verbos de ação, atributos, definições, teses e comandos. Reconheça combinações tipológicas quando elas forem relevantes à interpretação.",
        "Para classificar uma sequência textual, examine sua função principal e as marcas linguísticas pertinentes. A narração organiza acontecimentos; a descrição apresenta propriedades; a exposição esclarece informações; a argumentação sustenta posição; a injunção orienta ações. O diálogo pode articular vozes e combinar outros modos de organização. Um texto real pode apresentar várias sequências, por isso a pergunta deve delimitar se deseja o tipo predominante ou a classificação de um segmento. Não se deve confundir assunto, gênero e tipologia. A interpretação precisa justificar a classificação por elementos efetivamente observáveis, considerando finalidade e estrutura."
      ],
      "worked": [
        "A água ferve em condições determinadas de pressão: exposição.",
        "Economize água e feche a torneira durante a escovação: injunção.",
        "Analise quatro enunciados: 'A biblioteca abriu às oito'; 'A biblioteca possui três salas'; 'O empréstimo permite consultar livros fora do espaço'; 'Devolva o livro na data indicada'. O primeiro pode integrar narração de acontecimento, o segundo descrição, o terceiro exposição e o quarto injunção. Acrescente 'A biblioteca deveria ampliar o horário porque parte dos leitores trabalha durante o dia': há sequência argumentativa. Organize as frases em um comunicado fictício e identifique a finalidade predominante do conjunto. Explique por que a classificação de cada segmento pode diferir da classificação global e por que a presença de verbo não determina sozinha a tipologia."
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
        "A análise sociolinguística investiga essas regularidades e as condições de uso, distinguindo descrição científica de prescrições destinadas a determinados contextos formais.",
        "As línguas naturais apresentam diversidade interna e mudam conforme comunidades, situações e períodos históricos. A variação pode envolver vocabulário, pronúncia, construções gramaticais e formas de interação. Diferentes variedades possuem regularidades próprias e permitem comunicação entre seus falantes. A existência de convenções de escrita formal não elimina a legitimidade dos usos cotidianos. O estudo da variação deve distinguir descrição linguística, adequação a uma situação e julgamento social sobre grupos. As diferenças não permitem inferir inteligência, escolaridade ou competência individual apenas pela maneira de falar. Uma pessoa pode mobilizar vários registros ao longo do dia."
      ],
      "worked": [
        "Mandioca e aipim podem designar o mesmo alimento em diferentes comunidades.",
        "Nós vamos e a gente vai apresentam estruturas de concordância distintas.",
        "Compare as denominações mandioca, aipim e macaxeira, empregadas em diferentes comunidades para referentes relacionados, considerando que usos locais podem distinguir variedades do alimento. Em uma conversa familiar, uma forma regional pode ser perfeitamente adequada; em um material destinado a leitores de várias regiões, mencionar denominações alternativas pode favorecer compreensão. Compare uma apresentação acadêmica com uma conversa entre amigos sobre o mesmo tema. Identifique mudanças de registro sem classificar uma comunidade como linguisticamente inferior. Explique por que diversidade de formas e convenções de escrita podem coexistir."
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
        "Migrações, contatos entre comunidades e circulação de conteúdos influenciam a distribuição das variantes. Uma expressão regional não identifica de maneira inequívoca a origem de um indivíduo.",
        "A variação regional está relacionada à distribuição geográfica de usos linguísticos, embora fronteiras não sejam rígidas. Migração, contato entre comunidades, mídia e trajetórias individuais favorecem circulação de palavras e pronúncias. Uma mesma região abriga diversidade de registros e grupos, de modo que não se deve presumir que todos os habitantes empreguem a mesma variedade. A variação pode ocorrer em escolhas lexicais, ritmo, realização de sons e expressões idiomáticas. O reconhecimento de diferenças regionais deve evitar caricaturas e estereótipos. Em comunicação ampla, a contextualização de regionalismos pode facilitar o entendimento sem exigir sua eliminação."
      ],
      "worked": [
        "Mexerica e bergamota são denominações regionais de frutos cítricos.",
        "A realização do r em final de sílaba apresenta diferenças entre variedades brasileiras.",
        "Compare o uso de mexerica, tangerina e bergamota em contextos regionais, considerando que as denominações e variedades de frutos podem ser distinguidas localmente. Uma receita destinada a várias comunidades pode explicar qual ingrediente pretende indicar, em vez de declarar uma única palavra universalmente correta. Em um relato ficcional, expressões regionais podem caracterizar o ambiente ou a voz de uma personagem. Identifique quais evidências seriam necessárias para atribuir um uso a determinada região, evitando generalização baseada em um único falante. Explique como a diversidade lexical contribui para o repertório linguístico."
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
        "A descrição dessas variedades não estabelece uma hierarquia de capacidade intelectual. O prestígio atribuído a determinadas formas depende de processos sociais e históricos.",
        "A variação social pode relacionar-se a redes de convivência, práticas profissionais, gerações, escolarização e outras condições de participação social. Essas associações são tendências contextuais, não classificações fixas de indivíduos. Vocabulários técnicos permitem precisão entre especialistas, mas podem exigir explicação para leitores não familiarizados. Formas de interação também mudam conforme vínculos e expectativas do grupo. A linguagem não deve servir de fundamento isolado para atribuir identidade ou capacidade a uma pessoa. O estudo sociolinguístico utiliza observação contextual e evita confundir diferença de repertório com deficiência linguística. Um mesmo falante pode participar de múltiplas comunidades."
      ],
      "worked": [
        "Profissionais de informática empregam termos como depuração em contextos técnicos.",
        "Grupos de estudantes podem compartilhar expressões próprias de sua convivência.",
        "Compare uma conversa entre programadores que emprega 'depurar o código' com uma orientação a iniciantes que explica 'identificar e corrigir problemas no programa'. A primeira utiliza vocabulário especializado, a segunda adapta a explicação ao público. Uma pessoa que desconhece o termo técnico pode dominar outros repertórios igualmente complexos. Analise uma conversa entre colegas e uma comunicação institucional da mesma pessoa, identificando mudanças situacionais e sociais sem atribuir estereótipos. Reescreva uma mensagem especializada para leitores iniciantes e explique quais termos precisam de definição. A adequação depende da finalidade e do conhecimento compartilhado."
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
        "A análise histórica deve distinguir mudanças efetivas na língua de reformas ortográficas, que alteram convenções de escrita sem necessariamente modificar a fala.",
        "A língua muda ao longo do tempo por transformações sonoras, gramaticais, lexicais e discursivas. Formas antigas podem desaparecer, adquirir novos sentidos ou permanecer em gêneros específicos. A mudança linguística não constitui simples deterioração: resulta de usos e transmissões entre gerações e comunidades. É preciso distinguir mudanças na língua de reformas ortográficas, que alteram convenções de escrita sem necessariamente modificar a pronúncia. Textos históricos devem ser interpretados considerando o contexto de produção e as acepções disponíveis naquele período. Modernizar a grafia para fins didáticos é diferente de reproduzir fielmente uma fonte."
      ],
      "worked": [
        "Vossa mercê passou por transformações históricas que contribuíram para a formação de você.",
        "Pharmacia e farmácia ilustram mudanças nas convenções ortográficas.",
        "Compare o desenvolvimento histórico de vossa mercê até formas como você, observando que mudanças de uso e pronúncia participam do processo. Já a passagem de idéia para ideia decorre de convenção ortográfica atual e não exige alteração correspondente na pronúncia. Em uma edição de documento antigo, preserve a forma original quando a finalidade for análise documental; em adaptação didática, informe a modernização realizada. Identifique palavras antigas cujo significado precise de contextualização antes da leitura. Explique por que julgar um texto de outra época exclusivamente pelas convenções atuais pode produzir interpretação inadequada."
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
        "A adequação não depende exclusivamente da formalidade: instruções técnicas exigem precisão, enquanto uma conversa informal pode favorecer espontaneidade e proximidade.",
        "O registro resulta de escolhas linguísticas relacionadas à finalidade, aos interlocutores, ao canal e às expectativas da situação. Conversas familiares, documentos administrativos e apresentações acadêmicas podem exigir graus diferentes de formalidade e explicitação. Não há correspondência absoluta entre formalidade e escrita, nem entre informalidade e fala. Uma mensagem escrita entre amigos pode ser informal, enquanto uma comunicação oral institucional pode ser altamente planejada. Adequar o registro implica selecionar vocabulário, tratamento e estrutura apropriados, preservando conteúdo e respeito. A formalidade excessiva também pode dificultar a compreensão quando o público necessita de linguagem direta."
      ],
      "worked": [
        "Oi, tudo bem? pode ser adequado em uma conversa entre amigos.",
        "Solicito informações sobre o prazo de entrega pode ser adequado em uma comunicação administrativa.",
        "Compare 'Oi, pode me mandar o arquivo?' e 'Solicito o envio do arquivo até o horário combinado'. As duas mensagens podem realizar pedido, mas diferem em registro e explicitação. Em uma comunicação profissional cordial, 'Por favor, envie o arquivo até as 15h' pode ser mais claro do que fórmula cerimoniosa. Reescreva um pedido de ajuda informal para um atendimento institucional, indicando o objeto e o prazo somente se fornecidos. Identifique interlocutores, finalidade e canal. Explique por que adaptar o registro não significa apagar a identidade linguística do falante nem utilizar linguagem rebuscada obrigatoriamente."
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
        "As modalidades formam um contínuo de práticas: uma palestra pode ser cuidadosamente planejada, enquanto uma mensagem escrita pode ser espontânea.",
        "Oralidade e escrita são modalidades de comunicação com recursos e condições de produção diferentes. A fala pode utilizar entonação, gestos, pausas e interação imediata, enquanto a escrita recorre a organização gráfica, pontuação e contextualização explícita. Entretanto, há fala planejada e escrita espontânea, como palestras e mensagens instantâneas. A transcrição de fala pode registrar hesitações, repetições e marcas de interação relevantes à análise. Editar uma transcrição para publicação exige preservar o sentido e informar o tratamento quando necessário. A presença de marcas de oralidade em texto literário pode ser escolha estilística, não erro involuntário."
      ],
      "worked": [
        "Uma palestra acadêmica é oral e pode apresentar registro formal.",
        "Uma mensagem instantânea entre amigos é escrita e pode apresentar registro informal.",
        "Compare uma explicação oral acompanhada de gesto, 'Coloque isso aqui', com uma instrução escrita que especifica objeto e posição: 'Coloque o formulário na pasta azul'. A escrita precisa recuperar referências que o gesto esclarecia. Em uma entrevista transcrita, hesitações podem ser mantidas se forem relevantes à análise; em publicação editada, pequenas repetições podem ser retiradas sem mudar o conteúdo. Compare uma palestra formal e uma conversa escrita informal para demonstrar que modalidade e registro são dimensões distintas. Reescreva uma instrução oral dependente do ambiente tornando-a compreensível para leitor ausente."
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
        "Distinguir os conceitos permite ensinar convenções formais sem ignorar a realidade linguística. A adequação textual considera o gênero e as exigências comunicativas.",
        "A norma-padrão é uma referência codificada para usos formais, sobretudo na escrita, ensinada por gramáticas e práticas escolares. Norma culta, em estudos sociolinguísticos, pode designar usos efetivos de falantes com determinados perfis de escolarização, não necessariamente idênticos ao modelo codificado. A terminologia varia conforme a abordagem. Reconhecer essa diferença permite explicar por que construções comuns na fala brasileira podem divergir de prescrições tradicionais. O ensino de convenções formais amplia possibilidades de participação comunicativa, mas não implica que outras variedades sejam desprovidas de gramática. A avaliação deve explicitar qual convenção está sendo solicitada."
      ],
      "worked": [
        "A tradição normativa recomenda Avisaram-me no início da oração.",
        "Me avisaram ocorre amplamente no português brasileiro, inclusive entre falantes escolarizados.",
        "Compare 'Me avisaram sobre a reunião', construção corrente no português brasileiro, com 'Avisaram-me sobre a reunião', opção tradicional de colocação pronominal em início de oração. Uma atividade de norma-padrão pode solicitar a segunda sem negar a existência e regularidade da primeira. Em um relatório, também seria possível escrever 'A equipe me avisou sobre a reunião', solução clara e compatível com registro formal. Identifique a diferença entre descrever os usos e prescrever uma convenção. Reescreva um exemplo conforme o padrão solicitado e explique por que a adequação não permite julgar a capacidade linguística de seus falantes."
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
        "É possível orientar uma adequação textual de maneira respeitosa, explicando as convenções exigidas pelo contexto sem atribuir inferioridade ao falante.",
        "Preconceito linguístico ocorre quando diferenças de uso são empregadas para desqualificar pessoas ou comunidades, frequentemente em associação com hierarquias sociais. É distinto de explicar convenções de determinado gênero ou corrigir uma redação segundo critérios previamente definidos. A análise linguística reconhece que variedades possuem padrões próprios, ainda que algumas tenham maior prestígio institucional. O ensino pode promover acesso à escrita formal sem ridicularizar falares, sotaques ou expressões locais. A avaliação deve incidir sobre o objetivo comunicativo e os critérios pertinentes, não sobre suposta inteligência ou valor pessoal do falante. Contextualizar diferenças favorece participação e aprendizagem."
      ],
      "worked": [
        "Orientar a revisão de um relatório segundo convenções formais é ensino de adequação.",
        "Ridicularizar alguém por seu sotaque é manifestação de preconceito linguístico.",
        "Compare duas devolutivas a um estudante: 'Nesta redação formal, revise a concordância do verbo com o sujeito' e 'Quem fala assim não sabe português'. A primeira identifica um critério e oferece oportunidade de adequação; a segunda desqualifica a pessoa com base no uso linguístico. Elabore uma explicação respeitosa sobre uma construção regional que difere do padrão solicitado, apresentando a variante formal como recurso adicional. Em uma narrativa, considere se as marcas de fala contribuem para caracterizar a personagem. Explique por que ensinar convenções não exige eliminar diversidade nem associar sotaque a capacidade intelectual."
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
        "A circulação de expressões pode ampliar seu alcance e modificar seu significado. A adequação depende do público, da finalidade e da possibilidade de compreensão.",
        "Gírias e expressões de grupo podem marcar proximidade, identidade, humor, pertencimento ou distanciamento. Seus sentidos podem mudar rapidamente e variar entre comunidades, gerações e situações. Nem toda linguagem de grupo é gíria: terminologias profissionais também apresentam vocabulário especializado, mas cumprem funções diferentes. A escolha de uma expressão depende do conhecimento compartilhado entre interlocutores e da finalidade. Em comunicação pública, termos pouco conhecidos podem exigir contextualização. Evite atribuir automaticamente idade, origem ou grupo social a uma pessoa pelo uso de uma palavra, pois expressões circulam amplamente e podem adquirir novos significados."
      ],
      "worked": [
        "Dar um rolê é uma expressão informal associada a passeio ou saída.",
        "Hemograma é um termo técnico empregado na área da saúde.",
        "Compare 'Vamos dar um rolê depois da aula' e 'Vamos passear depois da aula'. A primeira utiliza expressão informal que pode sinalizar proximidade; a segunda apresenta vocabulário mais amplamente compreensível. Em um documento institucional, a reformulação pode ser adequada ao público, sem que o uso informal seja inadequado em conversa entre colegas. Em 'O programa precisa de uma correção no código', a terminologia técnica cumpre função de precisão, não necessariamente de gíria. Identifique a finalidade e o público de cada enunciado. Explique quando manter uma expressão de grupo e quando apresentar uma paráfrase favorece compreensão."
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
        "Em textos escolares formais, revise as convenções solicitadas sem confundir diferenças de variedade com incapacidade linguística. Justifique cada alteração por sua função comunicativa.",
        "A revisão de adequação considera gênero, destinatário, finalidade, modalidade e convenções pertinentes. Primeiro determine o que o texto precisa comunicar; depois examine registro, vocabulário, referências e estrutura. Diferencie problemas que impedem compreensão de escolhas legítimas associadas à variedade do falante. Em citações e entrevistas, preservar marcas de oralidade pode ser essencial; em instruções institucionais, explicitar termos e condições costuma ser prioritário. A reescrita deve manter o sentido, sem inventar fatos nem eliminar marcas expressivas relevantes ao gênero. Quando houver uma norma específica de avaliação, indique qual convenção orienta a alteração."
      ],
      "worked": [
        "Uma entrevista pode preservar marcas de oralidade relevantes à voz do entrevistado.",
        "Um relatório técnico deve privilegiar terminologia precisa e referências inequívocas.",
        "Adapte a mensagem fictícia 'Oi, manda aí o trabalho quando der' para solicitação institucional: 'Por favor, envie o trabalho quando estiver disponível'. Se houver prazo definido, inclua-o; se não houver, não invente uma data. Em uma entrevista, a fala original pode ser preservada quando o objetivo for analisar interação espontânea. Compare uma versão técnica de instrução e uma versão voltada a iniciantes, explicando termos especializados na segunda. Identifique o propósito, o interlocutor e o que foi alterado na forma sem modificar o conteúdo. Justifique a adequação por critérios comunicativos, não por juízo sobre o falante."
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
        "Antes de escrever, identifique os limites da proposta, formule a posição e selecione argumentos diretamente relacionados. Em uma redação do ENEM, preserve todos os elementos do tema para evitar tangenciamento.",
        "Uma tese delimita a posição que será sustentada e estabelece critérios para selecionar informações. Em uma proposta sobre desafios para ampliar o acesso à leitura, discutir apenas a importância genérica da educação pode deslocar o foco. Identifique os termos centrais do enunciado, o problema específico, os grupos envolvidos e as condições relevantes. Uma tese pode defender uma medida ou explicar fatores de um problema, desde que apresente direção argumentativa. Recortar não significa eliminar exigências do tema, mas escolher aspectos que permitam aprofundamento. O desenvolvimento deve retornar à tese e demonstrar como cada argumento contribui para sustentá-la."
      ],
      "worked": [
        "Tema: inclusão digital. Tese: ampliar a conectividade escolar exige infraestrutura e formação docente.",
        "Tema: desperdício alimentar. Recorte: perdas no comércio varejista; tese: planejamento de estoque pode reduzir essas perdas.",
        "Tema hipotético: obstáculos ao acesso de estudantes a materiais digitais. Tese genérica: 'A tecnologia é importante'. Tese mais delimitada: 'O acesso a materiais digitais depende de conectividade e de condições adequadas de uso'. O primeiro parágrafo de desenvolvimento pode abordar infraestrutura; o segundo, formação e acessibilidade, conforme as evidências disponíveis. Evite desviar o texto para uma discussão exclusiva sobre redes sociais. Escreva uma tese alternativa que preserve o foco educacional e indique dois fatores distintos. Verifique se cada argumento responde ao problema e se a conclusão não promete resultados que o desenvolvimento não sustentou."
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
        "Organize argumentos complementares, evitando repetir a mesma ideia com palavras diferentes. Considere condições e limites para que a conclusão não ultrapasse o alcance das premissas.",
        "Um argumento relaciona premissas a uma conclusão por meio de uma justificativa explícita. A razão indica por que uma tese merece consideração; a evidência sustenta a razão; a explicação mostra a conexão entre esses elementos. Uma afirmação repetida com palavras diferentes não constitui novo argumento. Em questões sociais, a sustentação pode combinar mecanismos plausíveis, observações verificáveis e análise de condições. A força do argumento depende da pertinência da evidência e da proporcionalidade da conclusão. É útil considerar alternativas explicativas antes de afirmar que um fator é determinante, e reconhecer limites quando a informação disponível não permite generalizar."
      ],
      "worked": [
        "Tese: ampliar bibliotecas. Razão: reduzir barreiras econômicas à leitura; justificativa: o empréstimo gratuito dispensa a compra individual.",
        "Defender ciclovias exige explicar como sua integração à rede de transporte pode favorecer deslocamentos seguros.",
        "Defenda, em situação hipotética, a ampliação do empréstimo de livros. A razão é reduzir a necessidade de compra individual; a justificativa explica que o empréstimo permite acesso temporário a quem não possui a obra. Para avaliar a proposta, seriam pertinentes dados de demanda, disponibilidade e custo. Não conclua automaticamente que o desempenho escolar aumentará, pois outros fatores intervêm. Desenvolva um segundo argumento diferente, como flexibilidade de consulta fora da escola, explicitando o mecanismo. Depois identifique tese, razões, evidências disponíveis ou necessárias e conclusão. Elimine frases que apenas reiteram a importância da leitura sem acrescentar sustentação."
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
        "A interpretação deve respeitar os limites dos dados. Uma associação estatística não estabelece automaticamente causalidade, e uma amostra restrita não representa necessariamente toda a população.",
        "Dados precisam ser interpretados de acordo com aquilo que efetivamente medem. Uma porcentagem informa proporção em relação a uma base; uma diferença absoluta informa quantidade; uma variação relativa compara valores com determinada referência inicial. Comparar grupos exige verificar períodos, critérios e denominadores compatíveis. Dados qualitativos também podem oferecer evidências, por exemplo, relatos contextualizados sobre dificuldades, mas não representam automaticamente toda uma população. A fonte deve ser identificável e a interpretação deve respeitar o método de obtenção. Em redações, um número inventado não se torna confiável por ser preciso; quando não houver dados verificados, prefira uma explicação conceitual honesta."
      ],
      "worked": [
        "Em uma turma hipotética de 40 alunos, 10 faltaram: a proporção de ausentes é 25%.",
        "Uma pesquisa restrita a uma escola pode ilustrar um problema local, mas não demonstrar sua frequência nacional.",
        "Considere duas turmas hipotéticas: na primeira, 10 de 40 estudantes faltaram; na segunda, 8 de 20 faltaram. As proporções são 25% e 40%, respectivamente. A primeira possui maior número absoluto de ausentes, mas a segunda possui maior proporção. Não conclua que a segunda turma recebe ensino pior, pois os dados não informam causas. Para investigar a diferença, seria necessário examinar datas, condições de transporte e outras variáveis pertinentes. Redija uma frase que compare corretamente os percentuais e outra que indique o limite da conclusão. Identifique a população observada e não extrapole os valores fictícios para outras escolas."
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
        "Selecione referências pertinentes e verificáveis, contextualize seu significado e explicite a conexão com o problema. Uma paráfrase correta pode ser mais útil do que uma citação literal decorada.",
        "O repertório deve desempenhar função no raciocínio, como contextualizar historicamente um problema, explicar um conceito ou oferecer contraste relevante. Uma referência conhecida não é produtiva apenas por aparecer na introdução. É necessário indicar o que ela significa e como contribui para interpretar o tema. Obras literárias podem ilustrar conflitos sociais, mas não devem ser tratadas automaticamente como dados empíricos atuais. Referências legais estabelecem normas e direitos, sem demonstrar por si mesmas que estejam plenamente realizados. Evite citações decoradas cuja autoria ou redação não possa ser confirmada; uma paráfrase fiel e contextualizada pode sustentar melhor o argumento."
      ],
      "worked": [
        "A Constituição brasileira reconhece a educação como direito social; essa referência pode fundamentar uma discussão sobre barreiras educacionais.",
        "O conceito de exclusão digital pode explicar por que a falta de conectividade restringe determinadas oportunidades de estudo.",
        "Em uma redação hipotética sobre acesso à educação, a referência ao reconhecimento constitucional da educação como direito social pode estabelecer contraste entre o princípio e barreiras efetivamente discutidas. Desenvolva a relação: a garantia normativa orienta a análise de condições que dificultam o exercício do direito, mas não informa a frequência dessas barreiras. Compare com uma simples menção a um escritor famoso sem vínculo explicado. Escolha um conceito pertinente, como exclusão digital, defina-o no contexto e mostre como se relaciona à dificuldade de acessar materiais. Revise a referência para verificar pertinência, fidelidade e contribuição à tese."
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
        "Diferencie condições necessárias, suficientes e fatores contribuintes. Utilize evidências pertinentes e linguagem proporcional ao grau de certeza disponível.",
        "Uma explicação causal consistente descreve o mecanismo pelo qual uma condição pode contribuir para um resultado. É preciso distinguir fator de risco, causa suficiente, causa necessária e circunstância associada. A existência de uma associação ou sequência temporal não comprova causalidade isoladamente. Problemas sociais geralmente resultam de fatores combinados, cujos efeitos variam conforme contexto e recursos disponíveis. Uma formulação proporcional pode usar contribui para, pode dificultar ou tende a favorecer, quando a evidência não sustenta afirmação absoluta. O argumento deve indicar o resultado analisado e os passos intermediários, evitando saltos entre premissa e conclusão."
      ],
      "worked": [
        "A falta de transporte pode dificultar a frequência escolar ao aumentar o tempo e o custo do deslocamento.",
        "O descarte inadequado de resíduos pode obstruir sistemas de drenagem e agravar alagamentos, entre outros fatores.",
        "Considere a dificuldade de frequentar atividades escolares em determinado contexto. A ausência de transporte acessível pode aumentar tempo e custo de deslocamento; esse aumento pode dificultar a presença regular. O mecanismo é plausível, mas a frequência também pode depender de trabalho, saúde e organização escolar. Reescreva 'A falta de transporte é a única causa das faltas' como 'A dificuldade de transporte pode contribuir para as faltas ao limitar o deslocamento'. Indique quais dados ajudariam a verificar a relação. Compare com uma situação em que transporte está disponível, mas o horário é incompatível. Explique por que uma proposta deve enfrentar fatores identificados, não apenas supostos."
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
        "Exemplos isolados não demonstram automaticamente regras universais. Analogias precisam respeitar diferenças relevantes entre os elementos comparados.",
        "Exemplos concretizam conceitos e mostram como uma proposta poderia funcionar em circunstâncias específicas. Um caso hipotético deve ser identificado como tal, e um caso real exige informação verificável. A força de um exemplo depende de sua relação com a afirmação, não de seu apelo emocional. Analogias comparam estruturas ou relações semelhantes, mas não autorizam transferir todas as propriedades de uma situação para outra. Uma boa analogia explicita o aspecto comparado e reconhece diferenças relevantes. A exemplificação pode esclarecer uma possibilidade, enquanto uma conclusão sobre frequência ou eficácia normalmente exige evidências mais amplas."
      ],
      "worked": [
        "Uma biblioteca itinerante exemplifica uma estratégia de ampliação do acesso à leitura.",
        "Comparar a revisão espaçada à manutenção periódica ajuda a ilustrar a importância da regularidade, sem equiparar os mecanismos.",
        "Imagine uma biblioteca itinerante que leva livros a comunidades sem acervo próximo. O caso ilustra uma estratégia possível de redução de barreiras espaciais; não demonstra que qualquer programa semelhante produzirá os mesmos efeitos. Compare a organização de estudos à manutenção periódica: ambas envolvem regularidade, mas os processos de aprendizagem e funcionamento mecânico não são equivalentes. Escreva uma analogia para explicar a necessidade de revisar informações e indique seu limite. Depois transforme um exemplo isolado em ilustração claramente delimitada, evitando expressões como prova que todos. Identifique quais evidências adicionais seriam necessárias para avaliar a eficácia de uma medida."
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
        "Concessões podem delimitar o alcance da proposta. Refutar não exige negar todos os argumentos contrários, mas demonstrar seus limites ou oferecer soluções compatíveis.",
        "A contra-argumentação fortalece a análise quando enfrenta uma objeção real e relevante à tese. Primeiro formule a posição alternativa de modo fiel, sem atribuir motivações não demonstradas. Depois identifique aspectos válidos, limites e condições que podem alterar a conclusão. Uma concessão reconhece determinada dificuldade, mas permite manter uma tese delimitada. A resposta pode propor adaptação, comparar alternativas ou mostrar que a objeção não se aplica a todas as situações. Não é necessário apresentar falsa equivalência entre posições sustentadas por evidências de qualidade diferente. O objetivo é demonstrar que a tese resiste à análise ou precisa ser ajustada."
      ],
      "worked": [
        "Objeção: ampliar bibliotecas aumenta custos. Resposta: implantação gradual pode distribuir despesas e permitir avaliação dos resultados.",
        "Embora recursos digitais sejam úteis, a falta de conectividade justifica preservar alternativas impressas.",
        "Tese hipotética: ampliar o horário de uma biblioteca pode facilitar o acesso de estudantes que trabalham. Objeção: a ampliação exige recursos e pessoal. Resposta: a dificuldade é relevante; uma implantação piloto em dias de maior demanda permitiria avaliar utilização e custos antes de uma expansão. Essa resposta não garante viabilidade, mas enfrenta a objeção por meio de uma medida avaliável. Compare com 'Quem discorda não valoriza a educação', ataque que evita o argumento. Formule uma segunda objeção sobre segurança ou disponibilidade de acervo, sem inventar fatos locais. Desenvolva uma resposta que reconheça limites e preserve a proporcionalidade da proposta."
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
        "A avaliação deve examinar premissas, conclusão e conexão lógica. Identificar uma falácia em determinado argumento não demonstra automaticamente que sua conclusão seja falsa.",
        "Uma falácia compromete a relação entre premissas e conclusão, ainda que a formulação seja persuasiva. Generalização precipitada extrapola evidências restritas; falsa dicotomia apresenta alternativas como exaustivas sem justificativa; ataque pessoal desloca o debate da ideia para características do interlocutor. Também podem ocorrer falsa causalidade e raciocínio circular. A identificação exige analisar o argumento concreto, pois mencionar uma característica de fonte pode ser pertinente quando se avalia sua credibilidade. Nem toda simplificação constitui falácia, e demonstrar um defeito argumentativo não prova automaticamente a falsidade da conclusão. Uma revisão deve corrigir o vínculo lógico ou reconhecer insuficiência de informação."
      ],
      "worked": [
        "Um aluno faltou; portanto, todos os estudantes são irresponsáveis: generalização precipitada.",
        "Ou aceitamos esta proposta integralmente ou abandonamos qualquer melhoria: falsa dicotomia.",
        "Analise 'Uma ferramenta digital falhou durante a aula; portanto, toda tecnologia prejudica a aprendizagem'. A conclusão generaliza um caso isolado. Uma versão proporcional seria 'A falha mostra a necessidade de prever alternativas nesta atividade'. Em 'Ou usamos somente material impresso, ou abandonamos o ensino', a dicotomia ignora combinações possíveis. Em 'A proposta está errada porque seu autor é antipático', a crítica não examina o conteúdo. Identifique premissas, conclusão e defeito de ligação de cada argumento. Reescreva um deles oferecendo razões pertinentes e explique por que a conclusão original ainda poderia ser examinada com outras evidências."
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
        "A escolha do agente deve considerar suas atribuições e a viabilidade da medida. Evite soluções genéricas que não enfrentem os fatores analisados no desenvolvimento.",
        "Uma proposta de intervenção deve transformar o diagnóstico discutido em medida concreta e compreensível. A ação indica o que será feito; o agente identifica responsável compatível com a medida; o meio descreve a execução; a finalidade esclarece o efeito pretendido; o detalhamento especifica um elemento relevante. A proposta deve respeitar direitos humanos e não prometer eliminação imediata de problema complexo. É importante verificar a relação entre os fatores analisados e a ação escolhida, pois uma solução genérica pode não enfrentar a dificuldade central. O efeito é uma finalidade, não uma garantia de resultado."
      ],
      "worked": [
        "Secretarias municipais de educação podem promover oficinas de leitura em bibliotecas escolares, com mediadores capacitados, para ampliar o acesso a práticas leitoras.",
        "Uma campanha de descarte correto pode indicar responsáveis, canais de divulgação e locais de coleta, tornando a ação mais concreta.",
        "Problema hipotético: estudantes com dificuldade de consultar materiais fora da escola. A direção escolar, em articulação com a rede de ensino, poderia organizar empréstimo programado de livros, mediante cadastro simples e calendário de devolução, para ampliar oportunidades de consulta. O detalhamento pode prever orientação aos estudantes sobre funcionamento do serviço. A proposta identifica ação, agente, modo e finalidade, sem afirmar que todos terão melhora de notas. Se o problema discutido for ausência de conectividade, a medida precisará considerar recursos digitais ou alternativas acessíveis. Revise a compatibilidade entre diagnóstico e intervenção e explique como acompanhar a execução com indicadores pertinentes."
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
        "Por fim, examine precisão vocabular, pontuação e concordância. A revisão deve melhorar simultaneamente a clareza e a consistência lógica, sem introduzir informações não verificadas.",
        "A revisão deve identificar a função de cada frase: apresentação da ideia central, desenvolvimento da razão, evidência, explicação ou conclusão parcial. Um parágrafo pode conter mais de um elemento de sustentação, mas precisa manter unidade temática. Conectivos devem representar relações reais, e a escolha lexical precisa delimitar grupos e condições. Expressões absolutas como todos e nunca exigem sustentação adequada. Quando faltam dados, a revisão não deve preencher a lacuna com números inventados; pode indicar a necessidade de verificação ou formular hipótese proporcional. A qualidade argumentativa depende tanto da precisão lógica quanto da clareza linguística."
      ],
      "worked": [
        "A leitura é importante constitui afirmação genérica; explicar como o acesso a textos diversificados amplia oportunidades de aprendizagem desenvolve o argumento.",
        "Substituir todo estudante por estudantes sem acesso regular delimita uma afirmação quando essa é a população discutida.",
        "Revise o parágrafo fictício: 'A leitura é muito importante. Todos os alunos que leem têm boas notas. Portanto, comprar livros resolve a aprendizagem'. A versão apresenta generalização e conclusão não demonstrada. Uma reformulação é 'Ampliar o acesso a livros pode favorecer a aprendizagem ao oferecer oportunidades de consulta e prática de leitura. Esse acesso precisa ser acompanhado de condições adequadas de uso'. Identifique o mecanismo explicado e o limite da conclusão. Acrescente uma evidência apenas se estiver disponível e for pertinente. Revise conectivos, referência e concordância sem substituir um argumento insuficiente por afirmações aparentemente mais sofisticadas, mas igualmente sem fundamento."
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
        "A análise deve combinar contexto histórico e leitura formal, observando gênero, linguagem, voz enunciativa e procedimentos composicionais.",
        "A periodização literária organiza a leitura de tendências, mas obras concretas podem apresentar continuidades, rupturas e características que atravessam períodos. Para analisar uma escola, considere as condições históricas de produção, o público, os gêneros valorizados e as escolhas de linguagem. O contexto não determina mecanicamente o sentido de um texto; autores contemporâneos podem desenvolver projetos estéticos divergentes. Datas convencionais ajudam a organizar estudos, mas não tornam toda publicação posterior a um marco pertencente ao mesmo movimento. A interpretação deve partir de marcas textuais e estabelecer relações contextualizadas, evitando classificar apenas pela presença de um tema ou figura."
      ],
      "worked": [
        "O soneto aparece em diferentes períodos e não identifica sozinho uma escola.",
        "A industrialização ajuda a contextualizar temas sociais do século XIX, sem explicar mecanicamente toda obra.",
        "Compare um soneto de tendência classicista e outro de tendência parnasiana: ambos podem apresentar forma regular, mas a organização temática, o tratamento da linguagem e os contextos de produção podem diferir. Se um exercício apresenta uma paisagem idealizada, investigue se ela integra convenção pastoril, construção nacional ou outro projeto literário. Monte uma ficha de leitura com período, gênero, voz enunciativa, procedimentos formais e efeitos de sentido. Registre hipóteses como hipóteses quando o fragmento não permite classificação segura. Explique por que conhecer a data auxilia a leitura, mas não substitui a análise do texto."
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
        "Cantigas de escárnio e maldizer desenvolvem sátira, com distinções convencionais relativas à indireção e à explicitação da crítica.",
        "A lírica trovadoresca galego-portuguesa articula poesia, música e convenções sociais medievais. Cantigas de amor frequentemente apresentam relação assimétrica entre o sujeito lírico e a dama, expressa por sofrimento ou serviço amoroso. Cantigas de amigo constroem voz feminina que pode dialogar com mãe, amigas ou elementos naturais, utilizando paralelismo e refrão. Nas cantigas satíricas, a crítica pode explorar indireção e ambiguidade ou formas explícitas de censura. As categorias são convenções de leitura, não descrições automáticas da vida pessoal de quem escreveu. A análise considera voz, destinatário, estrutura repetitiva e objetivo comunicativo."
      ],
      "worked": [
        "Uma voz feminina que lamenta a ausência do amado exemplifica a convenção da cantiga de amigo.",
        "Uma sátira indireta baseada em duplo sentido aproxima-se do escárnio.",
        "Examine dois exemplos inventados para estudo: uma voz que lamenta a distância do amado diante das ondas e outra que declara devoção a uma dama inacessível. O primeiro aproxima-se da convenção da cantiga de amigo; o segundo, da cantiga de amor. Procure marcas de interlocução e repetição que reforcem a emoção. Compare com uma sátira que critica uma pessoa indiretamente por meio de duplo sentido, característica associada ao escárnio. Explique por que voz feminina não significa necessariamente autoria feminina e por que uma composição satírica deve ser interpretada considerando a forma da crítica, não apenas seu tom negativo."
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
        "Camões articula tradição clássica, experiência histórica e tensões humanas tanto na épica quanto na lírica. A valorização da razão não elimina conflitos e sentimentos.",
        "O Humanismo português reúne transformações culturais que ampliam a atenção às ações humanas, à história e à reflexão moral, sem eliminar tradições religiosas medievais. A historiografia e o teatro vicentino oferecem caminhos distintos de representação social. O Classicismo renascentista dialoga com modelos da Antiguidade, formas poéticas elaboradas e questões humanas, integrando experiências históricas de seu tempo. Em Camões, elementos mitológicos e referências históricas podem coexistir com reflexão crítica sobre poder, aventura e condição humana. A distinção entre períodos exige observar gênero, composição e projeto intelectual, não supor oposição absoluta entre religião e razão."
      ],
      "worked": [
        "O Auto da Barca do Inferno emprega alegoria e sátira social.",
        "Os Lusíadas combina narrativa da viagem marítima com elementos mitológicos.",
        "Compare a estrutura alegórica do Auto da Barca do Inferno, de Gil Vicente, com a dimensão épica de Os Lusíadas, de Camões. No primeiro, personagens e situações permitem examinar condutas e hierarquias sociais por meio de julgamento dramatizado. No segundo, a viagem marítima é narrada em diálogo com a tradição épica e mitológica. Identifique como cada gênero organiza sua representação e quais questões morais ou históricas podem emergir. Em uma questão de prova, não classifique todo uso de mitologia como fuga da realidade: avalie sua função composicional. Explique diferenças e continuidades entre os dois projetos sem reduzir cada obra a um único traço."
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
        "A leitura deve examinar como esses recursos produzem sentidos específicos, sem supor que toda obra barroca apresente as mesmas características.",
        "A estética barroca frequentemente explora tensões entre experiências terrenas, temporalidade, fé e conflito moral. A elaboração verbal pode produzir contrastes, ambiguidades e imagens complexas; a elaboração argumentativa pode organizar raciocínios, analogias e estratégias de persuasão. Cultismo e conceptismo são categorias didáticas úteis, mas não precisam ser considerados procedimentos mutuamente exclusivos. Contextos de disputa religiosa e organização colonial ajudam a interpretar certas obras, sem tornar a literatura simples reflexo histórico. A leitura precisa explicar como antíteses e paradoxos articulam o conflito específico e como a estrutura do texto orienta sua interpretação."
      ],
      "worked": [
        "A oposição entre prazer terreno e salvação espiritual exemplifica uma tensão recorrente.",
        "Nos sermões de Antônio Vieira, a argumentação organiza interpretações e persuade ouvintes.",
        "Considere o exemplo original para estudo 'O brilho do instante anuncia sua própria sombra'. A imagem aproxima luminosidade e sombra e pode sugerir transitoriedade, mas a frase isolada não comprova pertencimento a uma escola. Em um poema barroco contextualizado, examine como o contraste se relaciona a desejo, passagem do tempo ou reflexão espiritual. Compare com a organização argumentativa de um sermão de Vieira, observando a relação entre premissas, analogias e finalidade persuasiva. Identifique recursos expressivos e explique seus efeitos antes de aplicar rótulos como cultismo ou conceptismo. Diferencie característica recorrente de critério suficiente de classificação."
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
        "A idealização pastoril é uma construção literária, não necessariamente descrição fiel da vida rural. No Brasil, o movimento relaciona-se ao contexto colonial setecentista.",
        "A convenção árcade apresenta frequentemente espaços campestres idealizados, vozes pastoris e referências clássicas associadas a equilíbrio e simplicidade. Essa simplicidade constitui projeto estético elaborado, não ausência de técnica. Motivos como locus amoenus e fugere urbem podem organizar representações de natureza agradável e afastamento da vida urbana. No contexto brasileiro colonial, paisagens e experiências locais podem dialogar com modelos europeus de maneira não uniforme. É importante distinguir a personagem pastoril do autor histórico e analisar a função da idealização. Referências a natureza não bastam para classificar uma obra como árcade, pois aparecem também em outros movimentos."
      ],
      "worked": [
        "Pastores fictícios podem representar sujeitos letrados em cenário idealizado.",
        "Marília de Dirceu articula convenções pastoris e experiências afetivas.",
        "Imagine um poema em que uma voz pastoril convida a pessoa amada a desfrutar de um ambiente tranquilo distante da agitação urbana. Identifique o contraste entre campo idealizado e cidade e relacione-o a convenções árcades. Compare com uma descrição rural que expõe exploração do trabalho: embora ambas apresentem o campo, seus projetos podem ser diferentes. Na leitura de Marília de Dirceu, examine como a construção da voz pastoril articula afeto e expectativas de vida, sem tomar cada cena como relato biográfico literal. Justifique a classificação pela composição, motivos e contexto informado."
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
        "A poesia ultrarromântica e a poesia social apresentam diferenças temáticas importantes. A leitura deve reconhecer também os limites históricos das representações nacionais.",
        "O Romantismo reúne projetos que valorizam imaginação, individualidade, sentimentos, história e liberdade de criação, com diversidade interna. Na literatura brasileira, a construção simbólica da nacionalidade dialoga com o contexto posterior à Independência, mas não representa de maneira uniforme as populações do país. A idealização de personagens indígenas em obras indianistas deve ser distinguida das perspectivas de autoria indígena. Outras vertentes românticas exploram interioridade, sofrimento, vida urbana e denúncia social. A classificação precisa observar o tratamento da subjetividade e da realidade histórica em cada obra, evitando definir todo texto romântico exclusivamente como narrativa amorosa."
      ],
      "worked": [
        "O indianismo de José de Alencar participa da construção literária da nacionalidade.",
        "Castro Alves desenvolve poesia de denúncia da escravidão.",
        "Compare a função da paisagem nacional em uma narrativa indianista de José de Alencar com a denúncia da escravidão na poesia de Castro Alves. Ambas se inserem em projetos oitocentistas, mas a primeira pode mobilizar idealização simbólica da nacionalidade, enquanto a segunda confronta uma instituição social. Em uma passagem ultrarromântica, investigue como a voz lírica representa desejo, angústia ou evasão. Identifique procedimentos de idealização, intensificação emocional e representação histórica, quando presentes. Explique por que a diversidade dessas vertentes impede atribuir uma única temática a todo o movimento e por que o contexto crítico é necessário."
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
        "No Brasil, Machado de Assis explora ironia e instabilidade narrativa, enquanto Aluísio Azevedo desenvolve representações naturalistas de ambientes coletivos.",
        "O Realismo problematiza convenções idealizadoras e examina contradições sociais, relações de interesse e formas de percepção. O Naturalismo compartilha parte dessa atenção, mas frequentemente mobiliza modelos deterministas e cientificistas do século XIX na construção de personagens e ambientes. Essas concepções precisam ser interpretadas historicamente e não validadas como explicações científicas contemporâneas. Em Machado de Assis, ironia e narradores instáveis podem revelar limites da própria versão dos fatos. Em Aluísio Azevedo, ambientes coletivos e relações econômicas desempenham papel importante. A análise distingue procedimentos literários, crítica social e pressupostos históricos."
      ],
      "worked": [
        "Memórias Póstumas de Brás Cubas questiona convenções narrativas e valores sociais.",
        "O Cortiço representa relações coletivas em um espaço urbano marcado por desigualdades.",
        "Compare Memórias Póstumas de Brás Cubas e O Cortiço. Na primeira obra, a voz narrativa e sua maneira de justificar ações permitem investigar ironia e valores sociais. Na segunda, o espaço coletivo contribui para organizar relações de trabalho, exploração e convivência. Em um fragmento naturalista, examine como o narrador atribui efeitos ao ambiente, sem assumir que tais explicações sejam válidas fora da ficção. Em um fragmento machadiano, diferencie o que o narrador afirma da avaliação que a composição pode sugerir. Explique semelhanças na crítica às idealizações e diferenças nos procedimentos narrativos."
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
        "Ambas as tendências coexistiram no final do século XIX e desenvolveram formas distintas de elaboração poética. Métrica e sonoridade podem ocorrer em ambas.",
        "Parnasianismo e Simbolismo apresentam diferentes projetos de elaboração poética. A estética parnasiana frequentemente valoriza construção formal, precisão descritiva e imagens trabalhadas, enquanto a simbolista explora sugestão, musicalidade e associações sensoriais ou espirituais. Ambas podem utilizar métrica, rima e formas regulares; portanto, a presença desses recursos não resolve sozinha a classificação. O efeito de uma imagem depende do modo como é organizada: pode destacar contorno e matéria ou sugerir estados de percepção e relações menos diretas. A análise deve combinar sonoridade, escolha lexical, composição e contexto de circulação."
      ],
      "worked": [
        "Olavo Bilac exemplifica a elaboração formal parnasiana.",
        "Cruz e Sousa explora musicalidade e imagens sugestivas na poesia simbolista.",
        "Compare dois trechos inventados: um descreve os contornos de uma escultura com detalhes de superfície e proporção; outro associa sons, neblina e impressões difíceis de nomear. O primeiro pode aproximar-se de uma tendência descritiva parnasiana; o segundo, de procedimentos sugestivos simbolistas. Identifique como vocabulário e imagens constroem cada efeito. Ao estudar Olavo Bilac e Cruz e Sousa, considere características efetivamente presentes nos poemas escolhidos, sem supor que todos sejam idênticos. Explique por que um poema com rimas não é necessariamente parnasiano e por que musicalidade não pertence exclusivamente ao Simbolismo."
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
        "As fases modernistas apresentam projetos diversos, incluindo ruptura estética, romance social e aprofundamento da pesquisa poética. A análise deve respeitar as particularidades de cada autor.",
        "O Pré-Modernismo é uma categoria de organização historiográfica que reúne autores heterogêneos envolvidos com contradições sociais, políticas e culturais brasileiras. O Modernismo desenvolve projetos variados de experimentação formal, questionamento de convenções e reelaboração de tradições. A Semana de 1922 é referência didática, mas transformações estéticas não começam nem terminam de maneira abrupta em um evento. Nas décadas seguintes, narrativas sociais, investigações da linguagem e experiências poéticas ampliam a diversidade modernista. A leitura precisa relacionar recursos de composição e questões históricas, sem tratar todos os autores de transição como integrantes de um programa unificado."
      ],
      "worked": [
        "Os Sertões articula interpretação histórica e representação do conflito de Canudos.",
        "Macunaíma experimenta linguagem e problematiza representações da identidade brasileira.",
        "Compare Os Sertões, de Euclides da Cunha, e Macunaíma, de Mário de Andrade. O primeiro articula descrição, interpretação histórica e representação de conflitos nacionais; o segundo reelabora repertórios culturais e linguagem em uma construção ficcional experimental. Ambos permitem questionar imagens simplificadas do país, mas utilizam gêneros e procedimentos distintos. Em um romance social posterior, examine como perspectiva narrativa e ambiente representam desigualdades. Organize uma comparação por contexto, gênero, voz e estratégia formal. Explique por que compartilhar tema nacional não significa pertencer à mesma escola nem desenvolver uma estética idêntica."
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
        "Em questões de vestibular, relacione marcas concretas do fragmento ao contexto informado e justifique a classificação, reconhecendo possíveis continuidades e rupturas.",
        "Comparar escolas literárias requer relacionar características textuais a projetos históricos e estéticos. Utilize critérios como concepção de arte, tratamento da natureza, subjetividade, relação com sociedade, composição e voz enunciativa. Uma mesma forma pode ser reelaborada em períodos diferentes. A análise de fragmentos deve partir de evidências, reconhecer traços de continuidade e evitar cronologias rígidas que excluam sobreposições. Um movimento pode retomar uma tradição anterior para transformá-la criticamente. É importante explicar não somente o que aparece no texto, mas a função de determinada escolha formal dentro do projeto de composição."
      ],
      "worked": [
        "A idealização pastoril árcade distingue-se da exploração romântica da paisagem nacional em seus projetos predominantes.",
        "A crítica social realista pode reaparecer no Modernismo sob procedimentos narrativos diferentes.",
        "Compare três situações didáticas: paisagem pastoril idealizada, paisagem que participa de uma construção nacional e ambiente coletivo que organiza conflitos econômicos. Elas podem aproximar-se, respectivamente, de tendências árcades, românticas e naturalistas, mas a classificação depende de elementos adicionais. Em uma passagem poética, observe se a forma regular produz descrição minuciosa ou sugestão sensorial antes de distinguir Parnasianismo e Simbolismo. Monte uma tabela de traços recorrentes e exemplos, anotando que não são critérios exclusivos. Justifique cada comparação por recursos textuais e contexto, evitando identificar movimentos apenas pelo tema ou pela data."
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
        "A leitura crítica distingue a perspectiva colonial das experiências indígenas, cujas tradições orais não se reduzem aos registros europeus.",
        "Os textos coloniais do século XVI devem ser lidos considerando sua finalidade, destinatário e posição enunciativa. Cartas e relatos de viagem descrevem territórios e pessoas a partir de interesses europeus e podem misturar observação, avaliação e expectativas econômicas ou religiosas. Textos missionários recorrem a estratégias didáticas e performáticas vinculadas à catequese. Esses registros não oferecem acesso neutro ou completo às sociedades indígenas. Suas tradições orais e modos próprios de produção cultural não devem ser confundidos com a representação feita por viajantes. A análise precisa distinguir documento histórico, construção discursiva e perspectivas ausentes ou mediadas."
      ],
      "worked": [
        "Na carta de Caminha, a descrição da paisagem também comunica expectativas ao destinatário régio.",
        "Um auto catequético pode combinar representação teatral e ensino religioso.",
        "Ao estudar a Carta de Caminha, observe que a descrição da terra se dirige ao destinatário régio e seleciona informações consideradas relevantes para essa comunicação. Diferencie observação narrada de avaliação feita pelo enunciador. Em um texto catequético de Anchieta, examine como o gênero teatral pode apoiar uma finalidade religiosa e pedagógica. Compare a perspectiva colonial desses textos com a necessidade de reconhecer autoria e conhecimento próprios dos povos indígenas. Em uma questão interpretativa, fundamente a leitura em marcas do documento e não trate sua descrição como retrato integral de todas as comunidades existentes."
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
        "Antônio Vieira organiza sermões por meio de argumentos, analogias e interpretação bíblica, buscando persuadir públicos específicos.",
        "A produção barroca colonial brasileira articula elaboração formal, conflitos morais e religiosos e representação de hierarquias sociais. Na poesia associada a Gregório de Matos, sátira, lírica e reflexão religiosa podem explorar estratégias diferentes, incluindo contraste, ironia e imagens de transitoriedade. Nos sermões de Vieira, a organização de argumentos, analogias e referências religiosas contribui para persuadir o público. As obras precisam ser contextualizadas em uma sociedade colonial marcada por desigualdades e relações de poder. Não se deve confundir a representação de uma conduta pelo texto com sua aprovação, nem atribuir a todos os escritos uma única posição moral."
      ],
      "worked": [
        "Uma sátira de Gregório pode expor contradições da sociedade baiana.",
        "No Sermão da Sexagésima, Vieira examina a eficácia da pregação.",
        "Compare a construção de uma voz satírica que expõe contradições sociais com a estrutura de um sermão que desenvolve uma tese religiosa. Na primeira, ironia e contraste podem produzir crítica; na segunda, exemplos e raciocínios orientam a persuasão. Ao ler o Sermão da Sexagésima, investigue de que modo a reflexão sobre pregação organiza o argumento. Em um poema atribuído a Gregório de Matos, identifique a tensão específica expressa por antíteses ou paradoxos. Explique como os recursos se relacionam ao gênero e ao objetivo comunicativo, sem transformar os procedimentos barrocos em simples ornamento."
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
        "Tomás Antônio Gonzaga e Cláudio Manuel da Costa empregam convenções pastoris que podem coexistir com experiências pessoais e referências locais.",
        "A produção árcade brasileira dialoga com convenções pastorais e clássicas em um contexto colonial marcado pela mineração e por tensões políticas. A idealização de ambientes campestres pode conviver com referências a experiências pessoais e paisagens locais. A participação de alguns escritores na Inconfidência Mineira não permite interpretar toda composição árcade como documento direto de conspiração política. É necessário distinguir biografia, contexto histórico e construção da voz lírica. O uso de pseudônimos e personagens pastoris constitui procedimento estético. A leitura deve reconhecer a circulação de modelos europeus e as adaptações produzidas em circunstâncias coloniais específicas."
      ],
      "worked": [
        "Marília de Dirceu constrói uma voz pastoril amorosa.",
        "A paisagem montanhosa em Cláudio Manuel da Costa pode tensionar modelos europeus de natureza idealizada.",
        "Na leitura de Marília de Dirceu, observe como a voz pastoril constrói expectativas afetivas e imagens de tranquilidade, sem confundir automaticamente Dirceu com o autor em cada enunciado. Em um poema de Cláudio Manuel da Costa, examine como referências à paisagem local podem dialogar ou tensionar motivos clássicos. Compare esse tratamento com uma fonte histórica sobre a Inconfidência: os gêneros oferecem informações e perspectivas distintas. Identifique o que pertence à convenção literária e o que pode ser contextualizado historicamente. Explique por que a proximidade biográfica com acontecimentos políticos não basta para determinar o sentido de um poema."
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
        "A poesia social de Castro Alves e o romance urbano ampliam o repertório romântico, expondo conflitos que não se resumem à identidade nacional.",
        "A literatura romântica brasileira participa de debates sobre identidade nacional no século XIX, construindo imagens de território, passado e personagens. O indianismo de certos autores apresenta figuras indígenas idealizadas em narrativas e poemas vinculados a projetos simbólicos da nacionalidade. Essas representações não devem ser tomadas como descrição fiel da diversidade dos povos indígenas. Outras vertentes abordam conflitos urbanos, desigualdade, subjetividade e escravidão. A literatura pode simultaneamente construir símbolos nacionais e revelar tensões sociais. A leitura crítica investiga quem enuncia, quais perspectivas são representadas e quais ficam limitadas ou ausentes."
      ],
      "worked": [
        "Iracema associa narrativa amorosa e mito de origem nacional.",
        "A poesia abolicionista de Castro Alves denuncia a escravidão.",
        "Em Iracema, de José de Alencar, examine como narrativa amorosa e paisagem se articulam a uma representação simbólica de origem nacional. Compare com a poesia abolicionista de Castro Alves, que mobiliza recursos expressivos para denunciar a escravidão. As obras apresentam projetos distintos dentro de um contexto literário oitocentista. Ao analisar um trecho indianista, identifique marcas de idealização e evite equiparar a voz do narrador à experiência de populações indígenas reais. Em um poema social, explique como a intensificação retórica contribui para a denúncia. Justifique a comparação considerando gênero, finalidade e perspectiva."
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
        "Em Dom Casmurro, a perspectiva retrospectiva de Bentinho exige distinguir acontecimentos narrados de interpretações e suspeitas do narrador.",
        "A narrativa machadiana frequentemente coloca em questão a confiabilidade das versões apresentadas e os interesses envolvidos nas relações sociais. Ironia, comentários metanarrativos, interrupções e escolhas de perspectiva permitem ao leitor perceber diferenças entre o que um narrador declara e o que a composição sugere. Em Memórias Póstumas de Brás Cubas, a condição ficcional de narrador defunto favorece experimentação autobiográfica. Em Dom Casmurro, a reconstrução retrospectiva de Bentinho exige atenção aos limites de sua perspectiva. Não é suficiente aceitar todas as avaliações de uma voz narrativa como julgamento final da obra ou evidência independente dos acontecimentos."
      ],
      "worked": [
        "A autojustificação de Brás Cubas pode revelar egoísmo em vez de virtude.",
        "A suspeita de Bentinho não constitui prova independente da conduta de Capitu.",
        "Ao analisar uma passagem em que Brás Cubas procura justificar uma conduta, separe a justificativa oferecida dos elementos que podem revelar interesse próprio ou contradição. Em Dom Casmurro, diferencie ações narradas, lembranças e suspeitas de Bentinho; a narrativa não oferece necessariamente confirmação externa dessas suspeitas. Compare dois modos de contar um acontecimento, um com narrador participante e outro com perspectiva externa, observando como muda a informação acessível. Identifique marcas de ironia e limitação narrativa quando sustentadas pelo trecho. Explique por que uma interpretação crítica deve avaliar a construção da voz, e não simplesmente repetir suas conclusões."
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
        "A análise contemporânea deve reconhecer tanto a crítica às desigualdades quanto os preconceitos e reducionismos presentes em concepções históricas de raça e hereditariedade.",
        "O Naturalismo brasileiro representa frequentemente conflitos sociais em ambientes coletivos, mobilizando pressupostos científicos e deterministas de seu período. A leitura contemporânea deve distinguir a eficácia literária de determinada representação da validade dos modelos explicativos utilizados. Em O Cortiço, relações de moradia, trabalho e exploração econômica contribuem para organizar conflitos entre personagens. O ambiente não funciona apenas como cenário, pois participa da estrutura da narrativa. Ao mesmo tempo, concepções historicamente racializadas e reducionistas precisam ser analisadas criticamente, sem reproduzi-las como explicações legítimas de comportamento humano. A obra pode expor desigualdades e carregar preconceitos de sua época."
      ],
      "worked": [
        "A ascensão econômica de João Romão evidencia relações de exploração.",
        "O espaço coletivo do cortiço condiciona relações entre personagens.",
        "Ao estudar a ascensão econômica de João Romão em O Cortiço, examine as relações de trabalho e exploração que sustentam o percurso narrativo. Identifique como a habitação coletiva reúne personagens e condiciona possibilidades de interação. Compare essa construção com uma narrativa realista que enfatize a instabilidade de um narrador individual. Em uma questão sobre determinismo, descreva o pressuposto histórico mobilizado pela obra, mas esclareça que ele não constitui conclusão científica atual. Explique como espaço, economia e perspectiva narrativa contribuem para a representação social, evitando reduzir a complexidade das personagens a uma única causa."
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
        "Lima Barreto critica burocracia, racismo e nacionalismo idealizado; sua prosa oferece outra perspectiva sobre a modernização brasileira.",
        "A categoria Pré-Modernismo reúne projetos diversos que investigam contradições da República inicial e questionam representações simplificadas do país. Em Euclides da Cunha, descrição territorial, interpretação social e narrativa histórica articulam uma leitura complexa de Canudos, atravessada por concepções científicas de seu tempo. Em Lima Barreto, ironia e crítica institucional expõem desigualdades, racismo e limites de ideais nacionalistas. A diferença de gêneros e perspectivas impede tratar os autores como integrantes de estética homogênea. É importante distinguir as realidades históricas abordadas dos modos como a literatura seleciona, organiza e interpreta seus elementos."
      ],
      "worked": [
        "Triste Fim de Policarpo Quaresma confronta ideal patriótico e instituições republicanas.",
        "Os Sertões evidencia a distância entre interpretações oficiais e realidades sertanejas.",
        "Compare Os Sertões e Triste Fim de Policarpo Quaresma. O primeiro articula investigação territorial e interpretação de um conflito histórico; o segundo constrói trajetória ficcional que confronta ideal patriótico e funcionamento das instituições. Identifique como cada obra problematiza imagens oficiais ou idealizadas da realidade brasileira. Em um fragmento de Lima Barreto, observe se a ironia revela distância entre intenção da personagem e resultado de suas ações. Em Euclides, examine a relação entre descrição e interpretação, sem validar automaticamente pressupostos cientificistas históricos. Explique por que as duas obras permitem leituras sociais distintas."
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
        "A antropofagia cultural propõe reelaborar criticamente influências externas, não simplesmente rejeitá-las.",
        "A primeira fase do Modernismo brasileiro intensifica experiências de linguagem, revisão de convenções acadêmicas e debate sobre relações entre produção nacional e influências culturais externas. A experimentação pode envolver paródia, montagem, oralidade, humor e reelaboração de repertórios. A antropofagia cultural, como proposta estética, sugere apropriação transformadora, e não isolamento cultural. Os diferentes autores não desenvolvem um programa idêntico, e a ruptura com certos modelos pode coexistir com retomadas críticas de tradições. A análise deve examinar como a forma do texto participa da problematização de identidades e valores, sem limitar a interpretação ao marco cronológico de 1922."
      ],
      "worked": [
        "Macunaíma articula mitos, falares e deslocamentos para problematizar a identidade brasileira.",
        "A poesia Pau-Brasil reelabora cenas históricas por montagem e humor.",
        "Na leitura de Macunaíma, investigue como a combinação de repertórios narrativos e registros linguísticos questiona uma imagem única e estável de identidade brasileira. Compare com procedimentos de concisão, montagem e paródia na poesia Pau-Brasil de Oswald de Andrade. Identifique como a reorganização de materiais históricos pode produzir humor ou crítica. Em um fragmento experimental, avalie se a ruptura sintática ou gráfica contribui para o efeito de sentido, em vez de classificá-la automaticamente como falta de domínio formal. Explique a diferença entre rejeitar influências culturais e reelaborá-las criticamente dentro de um projeto estético."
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
        "A poesia de Carlos Drummond de Andrade articula experiência individual, vida cotidiana e tensões históricas, sem se limitar a um único tema.",
        "O romance brasileiro associado à década de 1930 apresenta projetos variados que exploram desigualdades regionais, relações de trabalho, conflitos psicológicos e transformações sociais. Em Vidas Secas, a organização narrativa aproxima o leitor de experiências de precariedade e limitações de expressão, sem reduzir personagens a tipos sociais simples. A poesia moderna de Drummond pode articular cotidiano, inquietações individuais e questões coletivas por meio de imagens, ironia e reflexão. Romance e poesia oferecem procedimentos distintos de investigação da experiência histórica. A análise deve observar perspectiva, ritmo, composição e escolha lexical, evitando tratar todo texto do período como denúncia social uniforme."
      ],
      "worked": [
        "A dificuldade de expressão de Fabiano evidencia relações de poder e exclusão.",
        "A poesia de Drummond pode transformar objetos cotidianos em problemas existenciais.",
        "Em Vidas Secas, examine como a dificuldade de expressão de Fabiano participa da representação de relações desiguais de poder. Distinga essa construção literária de um julgamento sobre sua capacidade humana. Observe como a perspectiva narrativa permite representar experiências que a personagem nem sempre formula verbalmente. Em um poema de Drummond, investigue de que modo uma cena cotidiana pode adquirir dimensão reflexiva ou histórica, conforme o texto escolhido. Compare a organização narrativa de um romance com a concentração expressiva de um poema. Identifique procedimentos específicos e explique por que compartilhar contexto histórico não implica identidade de forma ou tema."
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
        "Produções indígenas, periféricas e de outras tradições ampliam perspectivas de autoria e circulação; a análise deve considerar tanto contexto quanto escolhas formais.",
        "A literatura brasileira contemporânea abrange projetos estéticos, territórios, gêneros e experiências sociais variados. Não constitui escola homogênea com conjunto único de características. A ampliação de espaços de autoria e circulação permite questionar representações anteriormente dominadas por perspectivas externas. O conceito de escrevivência, desenvolvido por Conceição Evaristo, articula criação literária e experiências individuais e coletivas, sem tornar toda narrativa simples transcrição autobiográfica. Obras de autoria indígena, periférica e de outras tradições mobilizam estratégias formais diversas. A leitura crítica deve reconhecer contextos de produção e desigualdades de circulação, preservando a complexidade estética das obras."
      ],
      "worked": [
        "Ponciá Vicêncio articula memória familiar, deslocamento e desigualdade.",
        "A literatura indígena de autoria própria pode contestar representações coloniais e afirmar perspectivas específicas.",
        "Em Ponciá Vicêncio, examine como memória, deslocamento e relações familiares organizam a experiência narrativa e dialogam com desigualdades sociais. Diferencie acontecimentos da ficção de afirmações biográficas sobre sua autora. Ao ler uma obra indígena de autoria própria, identifique sua perspectiva específica e evite tratá-la como representante de todos os povos indígenas. Compare dois textos contemporâneos por voz, composição, temporalidade e questões abordadas, reconhecendo diferenças entre projetos. Explique por que contextualizar autoria não substitui a leitura literária e por que diversidade de perspectivas amplia possibilidades de interpretação sem exigir uniformidade temática ou formal."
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
