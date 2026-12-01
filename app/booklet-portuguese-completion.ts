import type { DeepChapter } from "./booklet-rich-content";

export const portugueseCompletionEditorial: Record<string, Record<string, DeepChapter>> = {
  "Gramática": {
    "Classes de palavras": {
      "theory": [
        "Classes gramaticais agrupam palavras por características morfológicas, sintáticas e semânticas. Substantivos, artigos, adjetivos, numerais, pronomes e verbos apresentam flexões em diferentes graus; advérbios, preposições, conjunções e interjeições são usualmente invariáveis."
      ],
      "worked": [
        "Em «Os dois alunos atentos chegaram cedo», os é artigo, dois numeral, alunos substantivo, atentos adjetivo, chegaram verbo e cedo advérbio."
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
        "Sujeito é o constituinte sobre o qual se organiza a predicação, quando presente; o predicado contém o núcleo verbal e seus complementos ou predicativos. Identifique a concordância e a estrutura da oração, não apenas a posição dos termos."
      ],
      "worked": [
        "Em «Chegaram os convidados», o sujeito é os convidados, posposto ao verbo. Em «Houve problemas», haver com sentido de existir é impessoal."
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
        "O verbo concorda normalmente em pessoa e número com o sujeito. Verbos impessoais, como haver no sentido de existir e fazer indicando tempo decorrido, permanecem na terceira pessoa do singular."
      ],
      "worked": [
        "«Existem dúvidas» tem sujeito plural; «Há dúvidas» apresenta verbo impessoal. «Faz dois anos» mantém fazer no singular."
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
        "A pontuação indica organização sintática, relações discursivas e efeitos expressivos. Vírgulas isolam vocativos, apostos explicativos e certos elementos deslocados; não separam diretamente sujeito de verbo ou verbo de complemento sem motivo estrutural."
      ],
      "worked": [
        "«Ana, leia o relatório» apresenta vocativo. «Ana leu o relatório» não admite vírgula entre sujeito e verbo apenas por pausa de leitura."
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
        "Crase é a fusão de dois sons vocálicos idênticos; na escrita, o acento grave marca, entre outros casos, a união da preposição a com o artigo feminino a/as ou com o início de certos demonstrativos. Verifique regência e determinação do termo seguinte."
      ],
      "worked": [
        "«Fui à escola» resulta de ir a + a escola. A substituição por masculino («fui ao colégio») ajuda a identificar a fusão."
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
        "Pronomes podem retomar referentes anteriores (anáfora), antecipar elementos (catáfora) ou apontar para elementos da situação comunicativa. A escolha deve garantir identificação inequívoca e continuidade textual."
      ],
      "worked": [
        "Em «Lia encontrou Marta e lhe entregou o livro», lhe indica destinatária; em contextos mais complexos, repetir um nome pode evitar dupla interpretação."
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
        "Ortografia disciplina a grafia convencional; acentuação gráfica segue padrões de tonicidade, terminações e regras específicas. Todas as proparoxítonas recebem acento gráfico; paroxítonas e oxítonas seguem critérios próprios."
      ],
      "worked": [
        "«Lâmpada» é proparoxítona; «café» é oxítona terminada em e; «fácil» é paroxítona terminada em l."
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
        "Substantivos nomeiam seres, objetos, ações, estados e conceitos. Flexionam-se em número e apresentam gênero gramatical, que nem sempre corresponde a sexo biológico. Classificações incluem comuns, próprios, concretos e abstratos."
      ],
      "worked": [
        "«Cidadão» forma o plural cidadãos; «a criança» mantém gênero gramatical feminino independentemente do sexo da pessoa referida."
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
        "Artigos definidos e indefinidos delimitam substantivos e podem sinalizar identificação, novidade ou generalização. Outros determinantes, como demonstrativos e possessivos, especificam relações de referência."
      ],
      "worked": [
        "«Um estudante entrou. O estudante apresentou o trabalho»: um introduz referente; o permite retomá-lo como identificável."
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
        "Pronomes pessoais representam participantes do discurso ou referentes de terceira pessoa. Formas retas exercem frequentemente função de sujeito; formas oblíquas podem desempenhar funções complementares, conforme construção e norma empregada."
      ],
      "worked": [
        "«Ela me chamou»: ela é sujeito; me funciona como objeto direto. «Entreguei-lhe o documento»: lhe indica objeto indireto."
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
        "Tempos verbais situam eventos em relação a referências temporais; modos expressam, entre outras funções, afirmação, hipótese, desejo ou ordem. Aspecto distingue ações habituais, concluídas ou em desenvolvimento."
      ],
      "worked": [
        "«Eu estudava quando ele chegou»: o imperfeito indica situação em curso; o perfeito apresenta evento delimitado."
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
        "Advérbios modificam verbos, adjetivos, outros advérbios ou enunciados, indicando circunstâncias e avaliações. Em geral são invariáveis; locuções adverbiais exercem funções semelhantes."
      ],
      "worked": [
        "Em «Elas estavam muito cansadas», muito intensifica cansadas e permanece invariável. Em «Chegaram de manhã», de manhã é locução adverbial."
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
        "Preposições estabelecem relações entre termos, como origem, destino, instrumento, causa, posse e complemento exigido por regência. Podem combinar-se ou contrair-se com outras palavras."
      ],
      "worked": [
        "«Gosto de música»: de introduz complemento exigido pelo verbo. «Saí com amigos»: com indica companhia."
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
        "Conjunções conectam orações ou termos de função equivalente. Coordenativas estabelecem relações como adição e oposição; subordinativas introduzem orações dependentes, com funções ou valores como causa, condição e concessão."
      ],
      "worked": [
        "«Estudou, mas não passou» expressa oposição; «Embora estudasse, não passou» introduz concessão subordinada."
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
        "Artigos, adjetivos e certos determinantes concordam em gênero e número com substantivos aos quais se relacionam. Construções com mais de um núcleo ou palavras de emprego variável exigem análise específica."
      ],
      "worked": [
        "«As alunas dedicadas chegaram» apresenta concordância feminina plural. «É proibida a entrada» concorda com o sujeito determinado."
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
        "Regência descreve a relação entre verbo e complementos, inclusive preposições exigidas pela acepção. A mudança de sentido pode alterar a construção."
      ],
      "worked": [
        "Na norma-padrão, «Assisti ao filme» emprega assistir no sentido de ver com preposição a; «Assisti o paciente» pode significar prestar assistência."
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
        "Na voz ativa, o sujeito é frequentemente agente; na passiva, o sujeito recebe a ação. A passiva analítica emprega auxiliar e particípio; a sintética pode usar se apassivador com concordância."
      ],
      "worked": [
        "«A equipe revisou os textos» torna-se «Os textos foram revisados pela equipe». «Revisaram-se os textos» exemplifica passiva sintética."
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
        "Oração organiza-se em torno de verbo ou locução verbal. Período simples contém uma oração; composto contém duas ou mais, relacionadas por coordenação ou subordinação."
      ],
      "worked": [
        "«Ana vai estudar» possui uma oração com locução verbal. «Ana estudou e Pedro revisou» possui duas orações coordenadas."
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
        "Orações coordenadas são sintaticamente independentes entre si no nível considerado, embora possam manter relações semânticas. Podem ser assindéticas ou sindéticas, com valores aditivo, adversativo, alternativo, conclusivo ou explicativo."
      ],
      "worked": [
        "«Revisei o texto, portanto entregarei a versão final»: portanto introduz conclusão. «Cheguei, sentei, comecei» apresenta coordenação assindética."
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
        "Subordinadas exercem função sintática em relação a outra oração ou termo. Podem ser substantivas, adjetivas ou adverbiais, conforme a função desempenhada."
      ],
      "worked": [
        "«Desejo que você participe»: a subordinada funciona como objeto direto. «O livro que comprei chegou»: que comprei restringe livro."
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
        "Informação explícita é diretamente apresentada no texto, mesmo quando formulada com palavras diferentes das alternativas. A localização de trechos e a paráfrase fiel sustentam a resposta."
      ],
      "worked": [
        "Texto: «A biblioteca abre às oito e fecha às dezoito». Pergunta: horário de fechamento. Resposta: 18h, dado diretamente enunciado."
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
        "Inferir é construir conclusão apoiada em pistas textuais, conhecimentos pertinentes e relações lógicas, sem introduzir suposições arbitrárias. Diferencie inferência necessária, provável e não sustentada."
      ],
      "worked": [
        "«Ao chegar, Luís fechou o guarda-chuva e deixou os sapatos molhados na entrada.» É plausível inferir que esteve exposto à chuva, mas não saber onde ocorreu."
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
        "Tema é o assunto geral; ideia central expressa o que o texto afirma sobre esse assunto. Identifique recorrências, organização e posição discursiva, distinguindo detalhes exemplificadores."
      ],
      "worked": [
        "Texto sobre bibliotecas que oferecem internet, oficinas e empréstimos: tema bibliotecas; ideia central possível: bibliotecas ampliam acesso a conhecimento por serviços diversos."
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
        "Enunciado factual apresenta afirmação verificável por evidências; opinião expressa avaliação, interpretação ou preferência. Uma afirmação factual pode ser falsa; sua verificabilidade não assegura veracidade."
      ],
      "worked": [
        "«O evento recebeu 300 pessoas» é verificável; «foi o melhor evento do ano» expressa avaliação sem critério explicitado."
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
        "A finalidade de um texto pode ser informar, persuadir, instruir, entreter, criticar ou combinar funções. Gênero, público, recursos linguísticos e contexto de circulação ajudam a identificar sua intenção."
      ],
      "worked": [
        "Um anúncio que apresenta benefícios de um serviço e encerra com convite à compra utiliza informação a serviço de persuasão."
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
        "Palavras polissêmicas assumem sentidos conforme relações sintáticas, gênero e situação comunicativa. Substituição contextual e observação de pistas permitem selecionar a acepção adequada."
      ],
      "worked": [
        "«A medida foi dura» pode indicar severidade; «a superfície é dura» remete a propriedade física. O adjetivo muda de sentido segundo o referente."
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
        "Leitura seletiva permite localizar dados específicos por palavras-chave, equivalências semânticas, subtítulos e organização textual. Depois, leia o contexto para verificar condições e exceções."
      ],
      "worked": [
        "Em regulamento que diz «Inscrições até 20 de maio, exceto renovação até 25», a data depende do tipo de inscrição perguntado."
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
        "A ordem narrativa pode ser cronológica ou reorganizada por antecipações e retrospectivas. Marcadores temporais, tempos verbais e relações causais auxiliam a reconstrução da sequência."
      ],
      "worked": [
        "«Quando chegou ao trabalho, lembrou que esquecera as chaves ao sair»: esquecer ocorreu antes de chegar, embora seja narrado depois."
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
        "Causa é o fator apresentado como motivador de um efeito; consequência é o resultado. Conectivos e relações semânticas ajudam a identificar a direção do vínculo."
      ],
      "worked": [
        "«A pista estava molhada, por isso a corrida foi interrompida»: pista molhada é causa apresentada, interrupção é consequência."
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
        "Comparar textos exige critérios comuns: tema, tese, gênero, público, evidências e recursos expressivos. Dois textos podem tratar do mesmo assunto sob perspectivas distintas sem contradição direta."
      ],
      "worked": [
        "Uma notícia sobre reciclagem relata dados de coleta; um artigo defende políticas de reciclagem. Tema comum, finalidades e procedimentos argumentativos diferentes."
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
        "Argumento é a razão apresentada para sustentar conclusão ou tese; evidência fornece base observável ou documental. Avalie pertinência, suficiência e confiabilidade dos dados."
      ],
      "worked": [
        "Tese: ampliar horário de biblioteca. Argumento: trabalhadores precisam de acesso noturno. Evidência pertinente: pesquisa documentada sobre demanda de usuários."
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
        "Pressupostos são informações tomadas como dadas por determinadas construções linguísticas. Verbos de mudança de estado e certos advérbios podem introduzi-los; a informação permanece frequentemente sob negação."
      ],
      "worked": [
        "«Marta voltou a estudar» pressupõe que Marta estudava antes e havia interrompido. «Marta não voltou a estudar» pode conservar esse pressuposto."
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
        "Ironia produz efeito pela tensão entre o que é dito e uma avaliação ou sentido sugerido pelo contexto. Contraste situacional, exagero e incompatibilidade com fatos narrados podem sinalizá-la."
      ],
      "worked": [
        "Ao ver uma sala totalmente desorganizada, alguém diz «Que organização exemplar!». O elogio literal contrasta com a situação e comunica crítica."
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
        "Metáfora constrói sentido por aproximação entre domínios, sem estabelecer necessariamente uma comparação explícita. Sua interpretação depende das características transferidas e do contexto."
      ],
      "worked": [
        "«A esperança é uma ponte» aproxima esperança e ponte para sugerir conexão ou possibilidade de atravessar dificuldades, conforme o texto."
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
        "Coesão referencial liga expressões que remetem a entidades ou informações do texto, por pronomes, sinônimos, descrições, elipses e outros recursos. Identificar cadeias referenciais favorece compreensão."
      ],
      "worked": [
        "«A pesquisadora apresentou o estudo. A especialista explicou os resultados»: a especialista pode retomar a pesquisadora, se o contexto confirmar identidade."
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
        "Conectivos orientam relações de adição, contraste, concessão, causa, conclusão e exemplificação. Sua substituição pode preservar ou modificar a direção argumentativa."
      ],
      "worked": [
        "«O custo aumentou, contudo a qualidade melhorou»: contudo contrapõe fatos. «O custo aumentou, portanto devemos revisar o orçamento»: portanto marca conclusão."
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
        "Tese é a proposição central defendida em um texto argumentativo. Pode aparecer explicitamente ou ser reconstruída pela articulação de argumentos e conclusão; nem todo gênero apresenta tese defendida."
      ],
      "worked": [
        "Em artigo que sustenta ampliação de bibliotecas públicas com argumentos de acesso e inclusão, a tese é a necessidade dessa ampliação, não cada benefício isolado."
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
        "Público-alvo é o grupo de destinatários presumidos pelo texto. Vocabulário, explicações, exemplos, suporte e grau de formalidade fornecem pistas sobre conhecimento e interesses esperados."
      ],
      "worked": [
        "Uma cartilha que explica termos técnicos com desenhos e instruções simples pode visar leitores não especializados; um artigo acadêmico pressupõe repertório disciplinar maior."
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
        "Gêneros são formas de comunicação socialmente reconhecidas, organizadas segundo finalidade, contexto, composição e estilo. Uma mesma tipologia pode ocorrer em gêneros diferentes."
      ],
      "worked": [
        "Notícia relata acontecimentos de interesse público; editorial defende posição institucional; receita instrui um procedimento. Cada gênero pode combinar diferentes sequências textuais."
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
        "Resumir consiste em selecionar informações essenciais e rearticulá-las com fidelidade e concisão. Síntese pode integrar pontos de uma ou mais fontes, preservando relações relevantes e distinguindo posições."
      ],
      "worked": [
        "Se um texto afirma que uma biblioteca ampliou horários para atender trabalhadores e estudantes, um resumo preserva medida e finalidade, omitindo detalhes acessórios."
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
        "O tema estabelece o assunto solicitado e o recorte delimita a questão específica a desenvolver. A leitura cuidadosa do comando identifica limites, gênero e abordagem esperada."
      ],
      "worked": [
        "Tema amplo: mobilidade urbana. Recorte: dificuldades de acesso ao transporte público em periferias. A redação deve discutir esse problema, evitando desviar para trânsito em geral."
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
        "Tese é uma afirmação discutível que organiza o posicionamento do texto argumentativo. Deve responder ao recorte e permitir desenvolvimento por razões pertinentes."
      ],
      "worked": [
        "Para o recorte acesso à leitura, uma tese possível é «A desigualdade de acesso a livros exige políticas de distribuição e fortalecimento de bibliotecas públicas»."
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
        "Introdução apresenta a questão e orienta a leitura para o posicionamento e o desenvolvimento. Contextualização é útil quando conduz ao tema, não quando funciona como ornamento desconectado."
      ],
      "worked": [
        "«Embora recursos digitais ampliem a circulação de textos, o acesso desigual à internet limita seus benefícios. Por isso, inclusão digital e bibliotecas públicas devem integrar políticas de leitura.» A passagem contextualiza e apresenta tese."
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
        "Argumentos articulam razões para sustentar tese; evidências, exemplos e referências qualificadas ajudam a justificar as razões. Avalie fontes e explique como os dados se relacionam à proposição."
      ],
      "worked": [
        "Para defender acesso a bibliotecas, utilize levantamento verificável sobre distância e horários, explicando como essas barreiras restringem oportunidades de leitura."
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
        "O desenvolvimento articula argumentos em sequência inteligível, com unidades temáticas e relações explícitas. Coesão utiliza referências, conectivos e retomadas; coerência exige compatibilidade lógica entre ideias."
      ],
      "worked": [
        "Um parágrafo explica barreiras econômicas; outro aborda obstáculos territoriais. A transição «Além do custo, a localização dos serviços restringe o acesso» conecta e diferencia os argumentos."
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
        "Conclusão retoma a direção argumentativa e apresenta fechamento coerente com o desenvolvimento. Conforme o gênero e a proposta, pode sintetizar resultados, discutir implicações ou formular encaminhamentos."
      ],
      "worked": [
        "Após discutir exclusão digital e distância de bibliotecas, conclua pela integração de infraestrutura e serviços de acesso; não introduza causa inteiramente nova sem desenvolvimento."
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
        "Planejamento organiza tema, tese, argumentos, evidências, sequência e fechamento antes da escrita. Um esquema breve reduz repetição e ajuda a respeitar limites de extensão."
      ],
      "worked": [
        "Roteiro: tese sobre evasão escolar; argumento 1, obstáculos econômicos; argumento 2, necessidade de apoio pedagógico; conclusão, articulação de medidas correspondentes."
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
        "Gêneros possuem finalidades, convenções composicionais e expectativas de linguagem. Carta, artigo de opinião, relato e texto dissertativo-argumentativo podem exigir diferentes estratégias."
      ],
      "worked": [
        "Carta de solicitação identifica destinatário e pedido; artigo de opinião sustenta posição pública; relatório apresenta procedimentos e resultados conforme contexto."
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
        "Um parágrafo argumentativo pode conter proposição local, explicação, evidência e interpretação que a relaciona à tese. A ordem varia conforme estratégia, mas a unidade temática deve ser clara."
      ],
      "worked": [
        "«Horários restritos dificultam o acesso de trabalhadores às bibliotecas. Quando o expediente coincide com a jornada profissional, usuários ficam sem alternativa presencial; ampliar períodos de atendimento pode reduzir a barreira.»"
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
        "Exemplos tornam conceitos concretos e ilustram mecanismos ou situações. Para sustentar generalizações, é preciso considerar representatividade e evidências adicionais."
      ],
      "worked": [
        "Para explicar barreiras de acessibilidade, descreva uma plataforma sem legendas em vídeos. O exemplo esclarece como determinada interface pode excluir usuários."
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
        "Repertório sociocultural reúne conhecimentos mobilizados para contextualizar e sustentar raciocínios. Citações devem ser atribuídas corretamente e integradas à argumentação, evitando referências fictícias ou meramente decorativas."
      ],
      "worked": [
        "Ao discutir acesso à cultura, use o conceito de desigualdade de oportunidades e explique como localização e renda influenciam acesso a equipamentos culturais, sem inventar frases de autores."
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
        "Contra-argumentar é considerar uma objeção pertinente e responder a ela com razões, limites ou distinções. Isso pode fortalecer a tese quando reconhece argumentos rivais de forma justa."
      ],
      "worked": [
        "«Embora ampliar horários gere custos, planejamento por demanda e integração entre unidades podem tornar a medida mais eficiente.» A objeção financeira é reconhecida e respondida."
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
        "Progressão temática assegura continuidade do assunto e introdução ordenada de informações novas. Retomadas e desenvolvimento de subtemas devem evitar circularidade ou mudanças abruptas."
      ],
      "worked": [
        "Parágrafo 1 apresenta o problema de acesso; parágrafo 2 explica custos; parágrafo 3 desenvolve a distância física. Cada unidade mantém o eixo e acrescenta uma dimensão."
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
        "Conectivos causais introduzem justificativas ou causas, como porque, visto que e uma vez que. A construção deve distinguir relação causal de mera associação."
      ],
      "worked": [
        "«A participação diminuiu porque o serviço passou a funcionar em horário incompatível com a jornada dos usuários», se a relação estiver sustentada por evidências."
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
        "Conectivos conclusivos, como portanto, logo e assim, orientam o leitor para resultado lógico ou síntese. O conteúdo conclusivo precisa decorrer das premissas apresentadas."
      ],
      "worked": [
        "«O acesso exige conectividade e muitos estudantes não dispõem dela. Portanto, políticas digitais precisam considerar infraestrutura.» A conclusão retoma a relação estabelecida."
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
        "Clareza depende de referentes identificáveis, estrutura sintática legível, precisão vocabular e relações lógicas. Objetividade evita redundâncias e afirmações vagas sem eliminar complexidade necessária."
      ],
      "worked": [
        "Em vez de «A situação das coisas faz com que isso seja um problema», escreva «A falta de transporte noturno limita o acesso dos trabalhadores ao curso»."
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
        "A norma-padrão orienta convenções de escrita formal, incluindo ortografia, concordância, regência e pontuação. Seu emprego deve considerar gênero e situação comunicativa, reconhecendo diversidade linguística."
      ],
      "worked": [
        "Revise «Houveram muitas mudanças» para «Houve muitas mudanças» em texto formal, pois haver com sentido de existir é impessoal."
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
        "Título pode sintetizar enfoque, despertar interesse ou orientar leitura, de acordo com as exigências do gênero. Apresentação envolve legibilidade, organização de parágrafos e respeito às instruções da proposta."
      ],
      "worked": [
        "Para um artigo sobre barreiras de acesso a livros, «Leitura além das estantes» pode funcionar se o desenvolvimento esclarecer o recorte."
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
        "Revisão estrutural avalia se o texto cumpre o comando, sustenta a tese, organiza argumentos, evita contradições e conclui de forma coerente. Deve preceder ou acompanhar correções linguísticas."
      ],
      "worked": [
        "Se o segundo parágrafo repete o primeiro sem nova razão, reorganize-o em torno de outro aspecto pertinente ou reúna os trechos redundantes."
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
        "Reescrita modifica o texto a partir de objetivos definidos, feedback e evidências de problemas. Pode envolver reorganização, ampliação de justificativas, eliminação de ambiguidades e ajustes de estilo."
      ],
      "worked": [
        "Versão inicial: «A educação é importante e deve melhorar». Reescrita: «Ampliar apoio pedagógico e acesso a materiais pode reduzir barreiras à permanência escolar», se esse for o recorte discutido."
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
        "Texto literário explora recursos estéticos e construção de sentidos, frequentemente mobilizando ambiguidade, composição e trabalho expressivo com a linguagem. Literatura abrange gêneros e tradições diversos e se relaciona com contextos históricos."
      ],
      "worked": [
        "«A cidade acordou vestida de cinza» constrói imagem expressiva que pode sugerir atmosfera ou estado emocional conforme o contexto narrativo."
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
        "Narrador é a instância textual que relata acontecimentos, distinta do autor empírico. Focalização descreve o acesso a informações e perspectivas, podendo variar ao longo da narrativa."
      ],
      "worked": [
        "«Eu não sabia o que Ana pensava» apresenta narrador em primeira pessoa com acesso limitado à perspectiva alheia; narrador em terceira pessoa também pode ter foco limitado."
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
        "Personagens participam da ação; tempo envolve ordem, duração e frequência dos eventos; espaço compreende ambientes físicos e dimensões sociais ou simbólicas. Esses elementos interagem na composição narrativa."
      ],
      "worked": [
        "Uma história ambientada em estação deserta durante uma tempestade pode usar espaço e tempo para intensificar isolamento, conforme ações e descrições."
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
        "A tradição distingue gêneros lírico, narrativo ou épico e dramático, mas obras podem combinar procedimentos e desafiar fronteiras. Forma, voz e organização de ações ajudam a analisar cada caso."
      ],
      "worked": [
        "Poema lírico pode organizar uma voz expressiva; romance desenvolve narrativa; peça teatral articula ações e falas para representação ou leitura."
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
        "Figuras de linguagem produzem efeitos por relações semânticas, sintáticas e sonoras, como metáfora, metonímia, antítese, hipérbole e aliteração. A identificação deve explicar sua função no trecho."
      ],
      "worked": [
        "«Li Machado de Assis» usa metonímia ao referir-se às obras pelo autor. «Gritei um oceano de lágrimas» pode combinar hipérbole e metáfora."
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
        "Leitura crítica investiga como escolhas formais, narrativas e históricas constroem sentidos, considerando ambiguidades, vozes e relações de poder. Interpretações precisam de sustentação textual."
      ],
      "worked": [
        "Ao analisar narrador que contradiz suas próprias declarações, compare trechos para avaliar sua confiabilidade e os efeitos de ironia, sem confundir suas opiniões com as do autor."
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
        "Poesia mobiliza organização verbal expressiva e pode ocorrer em versos ou prosa poética. Verso é unidade gráfica e rítmica; estrofes agrupam versos, quando presentes. Métrica e rima são recursos possíveis."
      ],
      "worked": [
        "Em «No vidro, a chuva / desenha caminhos», a quebra de verso pode criar expectativa e destacar a imagem do segundo segmento."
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
        "Ritmo literário decorre de acentos, pausas, repetições, extensão de segmentos e organização sintática. Aliteração repete sons consonantais; assonância, sons vocálicos. Esses recursos podem reforçar efeitos expressivos."
      ],
      "worked": [
        "«Vento varre vales» repete o som inicial de v, criando unidade sonora. O efeito depende da leitura e do contexto."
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
        "Conto é forma narrativa frequentemente breve, com concentração de ação, personagens e efeitos. Pode utilizar conflito, elipse, mudança de perspectiva ou finais abertos, sem depender de fórmula única."
      ],
      "worked": [
        "Um conto pode acompanhar uma única decisão durante uma tarde, sugerindo a história anterior por detalhes e omitindo explicações extensas."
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
        "Romance é forma narrativa extensa e flexível, frequentemente capaz de desenvolver personagens, conflitos, temporalidades e ambientes diversos. Pode explorar perspectivas múltiplas e estruturas não lineares."
      ],
      "worked": [
        "Um romance pode alternar capítulos entre gerações de uma família para relacionar experiências individuais a transformações sociais."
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
        "Crônica é gênero associado à observação do cotidiano e à circulação em meios como jornais e revistas, podendo combinar relato, humor, reflexão e elaboração literária."
      ],
      "worked": [
        "Uma crônica sobre espera no ônibus pode transformar episódio banal em reflexão sobre convivência urbana, por seleção de detalhes e voz narrativa."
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
        "Texto dramático organiza ações e falas, frequentemente por diálogos e rubricas. Rubricas indicam elementos de encenação, gestos, espaço, iluminação ou tom, conforme a peça."
      ],
      "worked": [
        "«LIA — Não voltarei. (Fecha a porta lentamente.)» contém fala e rubrica; a ação indicada pode modificar a interpretação do enunciado."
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
        "Romantismo reúne tendências artísticas que valorizam subjetividade, imaginação, historicidade e, em muitos contextos, identidade nacional. No Brasil, poesia e prosa do século XIX desenvolveram vertentes indianistas, urbanas, regionalistas e sociais."
      ],
      "worked": [
        "A idealização do indígena em parte do indianismo romântico participa da construção de imagens nacionais; deve ser analisada criticamente em relação ao contexto colonial e pós-independência."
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
        "Realismo enfatiza observação crítica de relações sociais, motivações e convenções, frequentemente questionando idealizações românticas. No Brasil, Machado de Assis destaca-se por ironia, experimentação narrativa e análise das relações humanas."
      ],
      "worked": [
        "Em Memórias Póstumas de Brás Cubas, publicado em livro em 1881, o narrador defunto e a ironia desestabilizam convenções narrativas e avaliações sociais."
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
        "Modernismo brasileiro reuniu projetos de renovação estética, experimentação formal, crítica cultural e discussão de identidade. A Semana de Arte Moderna de 1922 é marco importante, não origem isolada de toda inovação."
      ],
      "worked": [
        "Macunaíma, de Mário de Andrade, publicado em 1928, combina registros linguísticos e referências culturais na construção de uma narrativa que problematiza identidade nacional."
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
        "Barroco literário frequentemente explora contrastes, paradoxos, tensão entre valores e elaboração retórica. No contexto colonial brasileiro, poesia de Gregório de Matos e sermões de Antônio Vieira exemplificam diferentes usos da linguagem."
      ],
      "worked": [
        "Antíteses entre matéria e espírito ou transitoriedade e eternidade podem organizar conflitos de sentido em textos barrocos."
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
        "Arcadismo ou Neoclassicismo valoriza referências clássicas, equilíbrio composicional e convenções pastoris, frequentemente associadas a ideais de simplicidade. No Brasil setecentista, autores como Tomás Antônio Gonzaga e Cláudio Manuel da Costa são referências."
      ],
      "worked": [
        "A voz pastoril pode idealizar vida campestre e contrastá-la com pressões urbanas, mesmo quando o autor vive em contexto social complexo."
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
        "Simbolismo explora sugestão, musicalidade, imagens sensoriais, subjetividade e dimensões não reduzíveis à descrição objetiva. No Brasil, Cruz e Sousa e Alphonsus de Guimaraens são referências."
      ],
      "worked": [
        "Sinestesias, como «som dourado», aproximam modalidades sensoriais e podem produzir atmosfera sugestiva em contexto poético."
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
        "Intertextualidade estabelece relações entre textos por citação, alusão, paródia, reescrita e outras formas. A relação pode modificar sentidos do texto anterior ou produzir novas perspectivas."
      ],
      "worked": [
        "Uma narrativa que reconta um mito pela perspectiva de personagem secundária dialoga com a tradição anterior e pode questionar seus valores."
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
        "Analisar personagem envolve investigar ações, falas, desejos, relações, transformações e modo como é apresentada pelo narrador ou por outras vozes. Distinga descrição explícita de caracterização inferida."
      ],
      "worked": [
        "Uma personagem que promete ajudar e repetidamente abandona compromissos pode ser caracterizada pela contradição entre fala e ação, se o texto sustentar a leitura."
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
  }
};
