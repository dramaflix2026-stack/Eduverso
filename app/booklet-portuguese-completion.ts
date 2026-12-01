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
  }
};
