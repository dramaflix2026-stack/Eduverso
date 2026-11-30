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
  }
};
