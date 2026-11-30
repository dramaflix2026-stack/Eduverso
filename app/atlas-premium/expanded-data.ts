export type AtlasPoint={name:string;x:number|null;y:number|null;description:string};
export type ExpandedScene={id:number;file:string;label:string;description:string;ready:boolean;mapped:boolean;points:AtlasPoint[]};
export type ExpandedLab={title:string;intro:string;scenes:ExpandedScene[];quiz:{q:string;answers:string[];correct:number;explain:string}[]};
export const expandedLabs:Record<string,Record<string,ExpandedLab>>={
  "cardiovascular": {
    "arterias": {
      "title": "Artérias",
      "intro": "Explore artérias por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 1,
          "file": "04-arterias-01.webp",
          "label": "Árvore arterial",
          "description": "Ilustração didática: Árvore arterial sistêmica de corpo inteiro, da aorta às artérias distais, com contexto corporal translúcido.",
          "ready": true,
          "mapped": true,
          "points": [
            {
              "name": "Aorta abdominal",
              "x": 50,
              "y": 38,
              "description": "Distribui sangue arterial aos órgãos abdominais e continua até a bifurcação ilíaca."
            },
            {
              "name": "Artérias carótidas",
              "x": 48,
              "y": 16,
              "description": "Conduzem sangue a regiões da cabeça e pescoço."
            },
            {
              "name": "Artérias ilíacas",
              "x": 54,
              "y": 47,
              "description": "Distribuem fluxo à pelve e aos membros inferiores."
            }
          ]
        },
        {
          "id": 2,
          "file": "04-arterias-02.webp",
          "label": "Arco aórtico",
          "description": "Ilustração didática: Arco aórtico e três ramos habituais em detalhe.",
          "ready": true,
          "mapped": true,
          "points": [
            {
              "name": "Arco aórtico",
              "x": 53,
              "y": 25,
              "description": "Conecta a aorta ascendente à descendente."
            },
            {
              "name": "Ramos supra-aórticos",
              "x": 56,
              "y": 13,
              "description": "Distribuem sangue para cabeça, pescoço e membros superiores."
            },
            {
              "name": "Tronco pulmonar",
              "x": 52,
              "y": 46,
              "description": "Conduz sangue do ventrículo direito às artérias pulmonares."
            }
          ]
        },
        {
          "id": 3,
          "file": "04-arterias-03.webp",
          "label": "Corte arterial",
          "description": "Ilustração didática: Corte transversal de artéria muscular com túnicas e lúmen.",
          "ready": true,
          "mapped": true,
          "points": [
            {
              "name": "Lúmen",
              "x": 42,
              "y": 48,
              "description": "Canal interno por onde circula o sangue."
            },
            {
              "name": "Parede arterial interna",
              "x": 56,
              "y": 32,
              "description": "A parede interna fica em contato com o sangue; as túnicas são representadas de modo estilizado."
            },
            {
              "name": "Parede externa",
              "x": 80,
              "y": 55,
              "description": "A adventícia normalmente contém tecido conjuntivo de sustentação."
            }
          ]
        },
        {
          "id": 4,
          "file": "04-arterias-04.webp",
          "label": "Coronárias",
          "description": "Ilustração didática: Artérias coronárias direita e esquerda sobre superfície cardíaca.",
          "ready": true,
          "mapped": true,
          "points": [
            {
              "name": "Vasos coronários anteriores",
              "x": 55,
              "y": 64,
              "description": "A rede coronariana irriga e drena o miocárdio."
            },
            {
              "name": "Aorta",
              "x": 46,
              "y": 23,
              "description": "Recebe sangue ejetado do ventrículo esquerdo."
            },
            {
              "name": "Miocárdio ventricular",
              "x": 65,
              "y": 80,
              "description": "Tecido muscular responsável pela contração cardíaca."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Distribui sangue do ventrículo esquerdo à circulação sistêmica. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Aorta",
            "Artérias carótidas",
            "Artérias ilíacas",
            "Artérias coronárias"
          ],
          "correct": 0,
          "explain": "Aorta: Distribui sangue do ventrículo esquerdo à circulação sistêmica."
        },
        {
          "q": "Conduzem sangue para regiões da cabeça e do pescoço. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Aorta",
            "Artérias carótidas",
            "Artérias ilíacas",
            "Artérias coronárias"
          ],
          "correct": 1,
          "explain": "Artérias carótidas: Conduzem sangue para regiões da cabeça e do pescoço."
        },
        {
          "q": "Distribuem fluxo à pelve e aos membros inferiores. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Aorta",
            "Artérias carótidas",
            "Artérias ilíacas",
            "Artérias coronárias"
          ],
          "correct": 2,
          "explain": "Artérias ilíacas: Distribuem fluxo à pelve e aos membros inferiores."
        },
        {
          "q": "Irrigam o miocárdio. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Aorta",
            "Artérias carótidas",
            "Artérias ilíacas",
            "Artérias coronárias"
          ],
          "correct": 3,
          "explain": "Artérias coronárias: Irrigam o miocárdio."
        },
        {
          "q": "Qual descrição corresponde a Aorta?",
          "answers": [
            "Distribui sangue do ventrículo esquerdo à circulação sistêmica.",
            "Conduzem sangue para regiões da cabeça e do pescoço.",
            "Distribuem fluxo à pelve e aos membros inferiores.",
            "Irrigam o miocárdio."
          ],
          "correct": 0,
          "explain": "Distribui sangue do ventrículo esquerdo à circulação sistêmica."
        },
        {
          "q": "Qual descrição corresponde a Artérias carótidas?",
          "answers": [
            "Distribui sangue do ventrículo esquerdo à circulação sistêmica.",
            "Conduzem sangue para regiões da cabeça e do pescoço.",
            "Distribuem fluxo à pelve e aos membros inferiores.",
            "Irrigam o miocárdio."
          ],
          "correct": 1,
          "explain": "Conduzem sangue para regiões da cabeça e do pescoço."
        }
      ]
    },
    "veias": {
      "title": "Veias",
      "intro": "Explore veias por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 5,
          "file": "05-veias-01.webp",
          "label": "Rede venosa",
          "description": "Ilustração didática: Rede venosa sistêmica de corpo inteiro com cavas e principais tributárias.",
          "ready": true,
          "mapped": true,
          "points": [
            {
              "name": "Rede venosa cervical",
              "x": 48,
              "y": 18,
              "description": "Conduz retorno venoso da cabeça e do pescoço."
            },
            {
              "name": "Rede venosa dos membros superiores",
              "x": 36,
              "y": 38,
              "description": "Drena tecidos dos braços e antebraços."
            },
            {
              "name": "Rede venosa dos membros inferiores",
              "x": 55,
              "y": 74,
              "description": "Conduz retorno venoso dos membros inferiores."
            }
          ]
        },
        {
          "id": 6,
          "file": "05-veias-02.webp",
          "label": "Retorno superior",
          "description": "Vista anterior; cava inferior não individualizada.",
          "ready": true,
          "mapped": true,
          "points": [
            {
              "name": "Veia cava superior",
              "x": 44,
              "y": 17,
              "description": "Conduz retorno venoso de regiões superiores do corpo."
            },
            {
              "name": "Região atrial direita",
              "x": 34,
              "y": 51,
              "description": "Recebe retorno sistêmico; a cava inferior não está claramente individualizada nesta imagem."
            },
            {
              "name": "Vasos cardíacos superficiais",
              "x": 55,
              "y": 68,
              "description": "Participam da circulação coronariana."
            }
          ]
        },
        {
          "id": 7,
          "file": "05-veias-03.webp",
          "label": "Válvula venosa",
          "description": "Tema previsto: Corte longitudinal de veia com válvula bicúspide e lúmen.",
          "ready": false,
          "mapped": false,
          "points": [
            {
              "name": "Veia cava superior",
              "description": "Conduz retorno venoso da cabeça, pescoço, membros superiores e parte do tórax.",
              "x": null,
              "y": null
            },
            {
              "name": "Veia cava inferior",
              "description": "Conduz retorno venoso de regiões abaixo do diafragma.",
              "x": null,
              "y": null
            },
            {
              "name": "Válvulas venosas",
              "description": "Limitam refluxo em muitas veias, especialmente dos membros.",
              "x": null,
              "y": null
            },
            {
              "name": "Veias superficiais",
              "description": "Drenam tecidos superficiais e comunicam-se com redes profundas.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 8,
          "file": "05-veias-04.webp",
          "label": "Membro inferior",
          "description": "Ilustração didática: Veias superficiais e profundas do membro inferior.",
          "ready": true,
          "mapped": true,
          "points": [
            {
              "name": "Rede venosa da perna",
              "x": 56,
              "y": 44,
              "description": "Drena sangue dos tecidos da perna; o plano superficial e profundo não está separado com precisão na ilustração."
            },
            {
              "name": "Rede venosa do tornozelo",
              "x": 51,
              "y": 77,
              "description": "Integra o retorno venoso do membro inferior."
            },
            {
              "name": "Rede venosa dorsal do pé",
              "x": 36,
              "y": 86,
              "description": "Recebe tributárias venosas do pé."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Conduz retorno venoso da cabeça, pescoço, membros superiores e parte do tórax. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Veia cava superior",
            "Veia cava inferior",
            "Válvulas venosas",
            "Veias superficiais"
          ],
          "correct": 0,
          "explain": "Veia cava superior: Conduz retorno venoso da cabeça, pescoço, membros superiores e parte do tórax."
        },
        {
          "q": "Conduz retorno venoso de regiões abaixo do diafragma. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Veia cava superior",
            "Veia cava inferior",
            "Válvulas venosas",
            "Veias superficiais"
          ],
          "correct": 1,
          "explain": "Veia cava inferior: Conduz retorno venoso de regiões abaixo do diafragma."
        },
        {
          "q": "Limitam refluxo em muitas veias, especialmente dos membros. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Veia cava superior",
            "Veia cava inferior",
            "Válvulas venosas",
            "Veias superficiais"
          ],
          "correct": 2,
          "explain": "Válvulas venosas: Limitam refluxo em muitas veias, especialmente dos membros."
        },
        {
          "q": "Drenam tecidos superficiais e comunicam-se com redes profundas. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Veia cava superior",
            "Veia cava inferior",
            "Válvulas venosas",
            "Veias superficiais"
          ],
          "correct": 3,
          "explain": "Veias superficiais: Drenam tecidos superficiais e comunicam-se com redes profundas."
        },
        {
          "q": "Qual descrição corresponde a Veia cava superior?",
          "answers": [
            "Conduz retorno venoso da cabeça, pescoço, membros superiores e parte do tórax.",
            "Conduz retorno venoso de regiões abaixo do diafragma.",
            "Limitam refluxo em muitas veias, especialmente dos membros.",
            "Drenam tecidos superficiais e comunicam-se com redes profundas."
          ],
          "correct": 0,
          "explain": "Conduz retorno venoso da cabeça, pescoço, membros superiores e parte do tórax."
        },
        {
          "q": "Qual descrição corresponde a Veia cava inferior?",
          "answers": [
            "Conduz retorno venoso da cabeça, pescoço, membros superiores e parte do tórax.",
            "Conduz retorno venoso de regiões abaixo do diafragma.",
            "Limitam refluxo em muitas veias, especialmente dos membros.",
            "Drenam tecidos superficiais e comunicam-se com redes profundas."
          ],
          "correct": 1,
          "explain": "Conduz retorno venoso de regiões abaixo do diafragma."
        }
      ]
    },
    "circulacao-pulmonar": {
      "title": "Circulação pulmonar",
      "intro": "Explore circulação pulmonar por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 9,
          "file": "06-circulacao-pulmonar-01.webp",
          "label": "Coração e pulmões",
          "description": "Ilustração didática: Coração e ambos os pulmões conectados pelo tronco pulmonar, artérias e veias pulmonares.",
          "ready": true,
          "mapped": true,
          "points": [
            {
              "name": "Tronco pulmonar",
              "x": 53,
              "y": 32,
              "description": "Conduz sangue do ventrículo direito aos pulmões."
            },
            {
              "name": "Vasos pulmonares ramificados",
              "x": 77,
              "y": 50,
              "description": "Distribuem e coletam fluxo nos pulmões; as cores são didáticas."
            },
            {
              "name": "Parênquima pulmonar",
              "x": 22,
              "y": 55,
              "description": "Abriga regiões de ventilação e troca gasosa."
            }
          ]
        },
        {
          "id": 10,
          "file": "06-circulacao-pulmonar-02.webp",
          "label": "Bifurcação pulmonar",
          "description": "Tema previsto: Tronco pulmonar e bifurcação para os pulmões.",
          "ready": false,
          "mapped": false,
          "points": [
            {
              "name": "Tronco pulmonar",
              "description": "Conduz sangue do ventrículo direito às artérias pulmonares.",
              "x": null,
              "y": null
            },
            {
              "name": "Capilares pulmonares",
              "description": "Participam das trocas gasosas na interface alveolar.",
              "x": null,
              "y": null
            },
            {
              "name": "Veias pulmonares",
              "description": "Retornam sangue dos pulmões ao átrio esquerdo.",
              "x": null,
              "y": null
            },
            {
              "name": "Alvéolos",
              "description": "Compartimentos aéreos nos quais ocorrem trocas gasosas.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 11,
          "file": "06-circulacao-pulmonar-03.webp",
          "label": "Rede alveolar",
          "description": "Ilustração didática: Capilares pulmonares envolvendo alvéolos e interface de troca gasosa.",
          "ready": true,
          "mapped": true,
          "points": [
            {
              "name": "Alvéolos",
              "x": 47,
              "y": 59,
              "description": "Unidades aéreas relacionadas às trocas gasosas."
            },
            {
              "name": "Rede capilar",
              "x": 76,
              "y": 62,
              "description": "Vasos finos em torno das unidades alveolares."
            },
            {
              "name": "Vaso de conexão",
              "x": 53,
              "y": 20,
              "description": "Representação esquemática de vaso conectado à rede capilar."
            }
          ]
        },
        {
          "id": 12,
          "file": "06-circulacao-pulmonar-04.webp",
          "label": "Retorno pulmonar",
          "description": "Vista anterior ilustrativa; conexões atriais posteriores não expostas.",
          "ready": true,
          "mapped": true,
          "points": [
            {
              "name": "Veias pulmonares representadas",
              "x": 76,
              "y": 43,
              "description": "Retornam sangue dos pulmões ao átrio esquerdo, situado posteriormente."
            },
            {
              "name": "Tronco pulmonar",
              "x": 53,
              "y": 35,
              "description": "Conduz sangue em direção aos pulmões."
            },
            {
              "name": "Aorta",
              "x": 50,
              "y": 21,
              "description": "Distribui sangue à circulação sistêmica."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Conduz sangue do ventrículo direito às artérias pulmonares. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Tronco pulmonar",
            "Capilares pulmonares",
            "Veias pulmonares",
            "Alvéolos"
          ],
          "correct": 0,
          "explain": "Tronco pulmonar: Conduz sangue do ventrículo direito às artérias pulmonares."
        },
        {
          "q": "Participam das trocas gasosas na interface alveolar. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Tronco pulmonar",
            "Capilares pulmonares",
            "Veias pulmonares",
            "Alvéolos"
          ],
          "correct": 1,
          "explain": "Capilares pulmonares: Participam das trocas gasosas na interface alveolar."
        },
        {
          "q": "Retornam sangue dos pulmões ao átrio esquerdo. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Tronco pulmonar",
            "Capilares pulmonares",
            "Veias pulmonares",
            "Alvéolos"
          ],
          "correct": 2,
          "explain": "Veias pulmonares: Retornam sangue dos pulmões ao átrio esquerdo."
        },
        {
          "q": "Compartimentos aéreos nos quais ocorrem trocas gasosas. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Tronco pulmonar",
            "Capilares pulmonares",
            "Veias pulmonares",
            "Alvéolos"
          ],
          "correct": 3,
          "explain": "Alvéolos: Compartimentos aéreos nos quais ocorrem trocas gasosas."
        },
        {
          "q": "Qual descrição corresponde a Tronco pulmonar?",
          "answers": [
            "Conduz sangue do ventrículo direito às artérias pulmonares.",
            "Participam das trocas gasosas na interface alveolar.",
            "Retornam sangue dos pulmões ao átrio esquerdo.",
            "Compartimentos aéreos nos quais ocorrem trocas gasosas."
          ],
          "correct": 0,
          "explain": "Conduz sangue do ventrículo direito às artérias pulmonares."
        },
        {
          "q": "Qual descrição corresponde a Capilares pulmonares?",
          "answers": [
            "Conduz sangue do ventrículo direito às artérias pulmonares.",
            "Participam das trocas gasosas na interface alveolar.",
            "Retornam sangue dos pulmões ao átrio esquerdo.",
            "Compartimentos aéreos nos quais ocorrem trocas gasosas."
          ],
          "correct": 1,
          "explain": "Participam das trocas gasosas na interface alveolar."
        }
      ]
    },
    "circulacao-sistemica": {
      "title": "Circulação sistêmica",
      "intro": "Explore circulação sistêmica por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 13,
          "file": "07-circulacao-sistemica-01.webp",
          "label": "Circuito sistêmico",
          "description": "Ilustração didática: Circuito sistêmico completo com coração, aorta, artérias, leitos capilares e veias cavas.",
          "ready": true,
          "mapped": true,
          "points": [
            {
              "name": "Coração",
              "x": 51,
              "y": 29,
              "description": "Impulsiona sangue nos circuitos pulmonar e sistêmico."
            },
            {
              "name": "Aorta abdominal",
              "x": 50,
              "y": 41,
              "description": "Distribui fluxo arterial à região abdominal e inferior."
            },
            {
              "name": "Rede vascular periférica",
              "x": 63,
              "y": 45,
              "description": "Conjunto de vasos que distribui e recolhe sangue dos tecidos."
            }
          ]
        },
        {
          "id": 14,
          "file": "07-circulacao-sistemica-02.webp",
          "label": "Grandes vasos",
          "description": "A imagem mostra grandes vasos cardíacos, não ramos viscerais individualizados.",
          "ready": true,
          "mapped": true,
          "points": [
            {
              "name": "Arco aórtico",
              "x": 48,
              "y": 20,
              "description": "Origem de ramos arteriais sistêmicos; a imagem não individualiza ramos viscerais."
            },
            {
              "name": "Aorta descendente representada",
              "x": 40,
              "y": 88,
              "description": "Conduz fluxo arterial para regiões inferiores."
            },
            {
              "name": "Tronco pulmonar",
              "x": 52,
              "y": 30,
              "description": "Pertence ao circuito pulmonar, não ao sistêmico."
            }
          ]
        },
        {
          "id": 15,
          "file": "07-circulacao-sistemica-03.webp",
          "label": "Microcirculação",
          "description": "Ilustração didática: Leito microcirculatório com arteríola, capilares e vênula.",
          "ready": true,
          "mapped": true,
          "points": [
            {
              "name": "Ramo arterial",
              "x": 27,
              "y": 45,
              "description": "Fornece sangue à microcirculação."
            },
            {
              "name": "Rede capilar esquemática",
              "x": 52,
              "y": 61,
              "description": "Representa a região de troca entre sangue e tecido."
            },
            {
              "name": "Ramo venoso",
              "x": 80,
              "y": 59,
              "description": "Recebe fluxo da rede microvascular."
            }
          ]
        },
        {
          "id": 16,
          "file": "07-circulacao-sistemica-04.webp",
          "label": "Retorno sistêmico",
          "description": "Ilustração didática: Retorno venoso sistêmico ao átrio direito.",
          "ready": true,
          "mapped": true,
          "points": [
            {
              "name": "Veia cava superior",
              "x": 33,
              "y": 19,
              "description": "Drena regiões superiores do corpo."
            },
            {
              "name": "Região atrial direita",
              "x": 31,
              "y": 45,
              "description": "Recebe o retorno sistêmico."
            },
            {
              "name": "Veia cava inferior representada",
              "x": 31,
              "y": 86,
              "description": "Drena regiões inferiores ao diafragma."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Impulsiona sangue para a aorta. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Ventrículo esquerdo",
            "Arteríolas",
            "Capilares sistêmicos",
            "Átrio direito"
          ],
          "correct": 0,
          "explain": "Ventrículo esquerdo: Impulsiona sangue para a aorta."
        },
        {
          "q": "Regulam resistência e distribuição do fluxo tecidual. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Ventrículo esquerdo",
            "Arteríolas",
            "Capilares sistêmicos",
            "Átrio direito"
          ],
          "correct": 1,
          "explain": "Arteríolas: Regulam resistência e distribuição do fluxo tecidual."
        },
        {
          "q": "Permitem trocas entre sangue e tecidos. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Ventrículo esquerdo",
            "Arteríolas",
            "Capilares sistêmicos",
            "Átrio direito"
          ],
          "correct": 2,
          "explain": "Capilares sistêmicos: Permitem trocas entre sangue e tecidos."
        },
        {
          "q": "Recebe retorno venoso sistêmico. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Ventrículo esquerdo",
            "Arteríolas",
            "Capilares sistêmicos",
            "Átrio direito"
          ],
          "correct": 3,
          "explain": "Átrio direito: Recebe retorno venoso sistêmico."
        },
        {
          "q": "Qual descrição corresponde a Ventrículo esquerdo?",
          "answers": [
            "Impulsiona sangue para a aorta.",
            "Regulam resistência e distribuição do fluxo tecidual.",
            "Permitem trocas entre sangue e tecidos.",
            "Recebe retorno venoso sistêmico."
          ],
          "correct": 0,
          "explain": "Impulsiona sangue para a aorta."
        },
        {
          "q": "Qual descrição corresponde a Arteríolas?",
          "answers": [
            "Impulsiona sangue para a aorta.",
            "Regulam resistência e distribuição do fluxo tecidual.",
            "Permitem trocas entre sangue e tecidos.",
            "Recebe retorno venoso sistêmico."
          ],
          "correct": 1,
          "explain": "Regulam resistência e distribuição do fluxo tecidual."
        }
      ]
    },
    "conducao-cardiaca": {
      "title": "Condução cardíaca",
      "intro": "Explore condução cardíaca por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 17,
          "file": "08-conducao-cardiaca-01.webp",
          "label": "Condução esquemática",
          "description": "Esquema de ativação na superfície; não é corte anatômico do sistema de condução.",
          "ready": true,
          "mapped": true,
          "points": [
            {
              "name": "Região do nó sinoatrial (esquema)",
              "x": 36,
              "y": 36,
              "description": "Localização aproximada na junção superior do átrio direito; a figura sobrepõe a condução à superfície."
            },
            {
              "name": "Trajeto elétrico esquemático",
              "x": 61,
              "y": 49,
              "description": "A ativação normal atravessa estruturas internas; este traçado não comprova posição do feixe de His."
            },
            {
              "name": "Rede ventricular esquemática",
              "x": 54,
              "y": 76,
              "description": "Representa propagação elétrica ventricular, não uma dissecção da rede subendocárdica."
            }
          ]
        },
        {
          "id": 18,
          "file": "08-conducao-cardiaca-02.webp",
          "label": "Junção cavoatrial",
          "description": "Vista externa; nó sinoatrial não diretamente visível.",
          "ready": true,
          "mapped": true,
          "points": [
            {
              "name": "Veia cava superior",
              "x": 35,
              "y": 20,
              "description": "Conecta-se ao átrio direito."
            },
            {
              "name": "Junção cavoatrial superior",
              "x": 32,
              "y": 36,
              "description": "Região próxima ao nó sinoatrial; o nó não está diretamente visível."
            },
            {
              "name": "Aurícula direita",
              "x": 30,
              "y": 48,
              "description": "Apêndice atrial visível na superfície anterior."
            }
          ]
        },
        {
          "id": 19,
          "file": "08-conducao-cardiaca-03.webp",
          "label": "Traçado ilustrativo",
          "description": "Traçado artístico externo; não demonstra nó AV ou feixe de His no septo.",
          "ready": true,
          "mapped": true,
          "points": [
            {
              "name": "Traçado de condução ilustrativo",
              "x": 45,
              "y": 44,
              "description": "Representação artística de tecido de condução, sem mostrar o nó AV ou o septo em corte."
            },
            {
              "name": "Traçado ventricular ilustrativo",
              "x": 55,
              "y": 65,
              "description": "O sistema His-Purkinje real distribui ativação pelo interior dos ventrículos."
            },
            {
              "name": "Miocárdio",
              "x": 70,
              "y": 75,
              "description": "Músculo cardíaco que responde à ativação elétrica."
            }
          ]
        },
        {
          "id": 20,
          "file": "08-conducao-cardiaca-04.webp",
          "label": "Ativação ventricular",
          "description": "Traçado artístico externo; não demonstra a rede subendocárdica diretamente.",
          "ready": true,
          "mapped": true,
          "points": [
            {
              "name": "Rede de ativação ilustrativa",
              "x": 35,
              "y": 45,
              "description": "O traçado é esquemático sobre a superfície cardíaca, não demonstra a posição anatômica das fibras."
            },
            {
              "name": "Trajeto ventricular ilustrativo",
              "x": 58,
              "y": 62,
              "description": "Os ramos de condução reais percorrem o septo e regiões subendocárdicas."
            },
            {
              "name": "Região apical",
              "x": 59,
              "y": 83,
              "description": "Porção inferior do coração, próxima ao ápice ventricular."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Inicia habitualmente a ativação elétrica em ritmo sinusal. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Nó sinoatrial",
            "Nó atrioventricular",
            "Feixe de His",
            "Fibras de Purkinje"
          ],
          "correct": 0,
          "explain": "Nó sinoatrial: Inicia habitualmente a ativação elétrica em ritmo sinusal."
        },
        {
          "q": "Retarda fisiologicamente a condução atrioventricular. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Nó sinoatrial",
            "Nó atrioventricular",
            "Feixe de His",
            "Fibras de Purkinje"
          ],
          "correct": 1,
          "explain": "Nó atrioventricular: Retarda fisiologicamente a condução atrioventricular."
        },
        {
          "q": "Conduz impulsos do sistema nodal aos ramos ventriculares. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Nó sinoatrial",
            "Nó atrioventricular",
            "Feixe de His",
            "Fibras de Purkinje"
          ],
          "correct": 2,
          "explain": "Feixe de His: Conduz impulsos do sistema nodal aos ramos ventriculares."
        },
        {
          "q": "Distribuem rapidamente a ativação pelo miocárdio ventricular. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Nó sinoatrial",
            "Nó atrioventricular",
            "Feixe de His",
            "Fibras de Purkinje"
          ],
          "correct": 3,
          "explain": "Fibras de Purkinje: Distribuem rapidamente a ativação pelo miocárdio ventricular."
        },
        {
          "q": "Qual descrição corresponde a Nó sinoatrial?",
          "answers": [
            "Inicia habitualmente a ativação elétrica em ritmo sinusal.",
            "Retarda fisiologicamente a condução atrioventricular.",
            "Conduz impulsos do sistema nodal aos ramos ventriculares.",
            "Distribuem rapidamente a ativação pelo miocárdio ventricular."
          ],
          "correct": 0,
          "explain": "Inicia habitualmente a ativação elétrica em ritmo sinusal."
        },
        {
          "q": "Qual descrição corresponde a Nó atrioventricular?",
          "answers": [
            "Inicia habitualmente a ativação elétrica em ritmo sinusal.",
            "Retarda fisiologicamente a condução atrioventricular.",
            "Conduz impulsos do sistema nodal aos ramos ventriculares.",
            "Distribuem rapidamente a ativação pelo miocárdio ventricular."
          ],
          "correct": 1,
          "explain": "Retarda fisiologicamente a condução atrioventricular."
        }
      ]
    }
  },
  "respiratorio": {
    "nariz": {
      "title": "Nariz",
      "intro": "Explore nariz por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 21,
          "file": "01-nariz-01.webp",
          "label": "Corte sagital",
          "description": "Ilustração didática: Cavidade nasal em corte sagital com conchas.",
          "ready": true,
          "mapped": true,
          "points": [
            {
              "name": "Conchas nasais",
              "x": 48,
              "y": 45,
              "description": "Projeções que aumentam contato do ar com a mucosa."
            },
            {
              "name": "Palato duro",
              "x": 45,
              "y": 57,
              "description": "Separa o assoalho nasal da cavidade oral."
            },
            {
              "name": "Nasofaringe",
              "x": 68,
              "y": 55,
              "description": "Passagem posterior à cavidade nasal."
            }
          ]
        },
        {
          "id": 22,
          "file": "01-nariz-02.webp",
          "label": "Conchas e meatos",
          "description": "Ilustração didática: Conchas nasais e meatos em vista lateral interna.",
          "ready": true,
          "mapped": true,
          "points": [
            {
              "name": "Concha nasal inferior",
              "x": 53,
              "y": 47,
              "description": "Projeção inferior da parede lateral da cavidade nasal."
            },
            {
              "name": "Meato inferior",
              "x": 52,
              "y": 54,
              "description": "Passagem abaixo da concha inferior."
            },
            {
              "name": "Concha nasal média",
              "x": 57,
              "y": 40,
              "description": "Projeção da parede lateral acima da concha inferior."
            }
          ]
        },
        {
          "id": 23,
          "file": "01-nariz-03.webp",
          "label": "Corte coronal",
          "description": "Ilustração didática: Corte coronal das fossas nasais e septo.",
          "ready": true,
          "mapped": true,
          "points": [
            {
              "name": "Septo nasal",
              "x": 50,
              "y": 44,
              "description": "Divide as cavidades nasais."
            },
            {
              "name": "Concha nasal",
              "x": 29,
              "y": 49,
              "description": "Projeção da parede lateral nasal; a ilustração não separa todas as conchas com precisão."
            },
            {
              "name": "Cavidade nasal",
              "x": 58,
              "y": 79,
              "description": "Espaço para a passagem do ar."
            }
          ]
        },
        {
          "id": 24,
          "file": "01-nariz-04.webp",
          "label": "Região olfatória",
          "description": "Ilustração didática: Mucosa olfatória no teto da cavidade nasal.",
          "ready": true,
          "mapped": true,
          "points": [
            {
              "name": "Região olfatória ilustrada",
              "x": 51,
              "y": 34,
              "description": "A mucosa olfatória ocupa regiões superiores da cavidade nasal."
            },
            {
              "name": "Concha nasal",
              "x": 49,
              "y": 45,
              "description": "Aumenta superfície de contato entre ar e mucosa."
            },
            {
              "name": "Palato duro",
              "x": 46,
              "y": 59,
              "description": "Forma a separação óssea entre nariz e boca."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Aumentam a superfície de contato do ar com a mucosa. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Conchas nasais",
            "Septo nasal",
            "Mucosa olfatória",
            "Palato duro"
          ],
          "correct": 0,
          "explain": "Conchas nasais: Aumentam a superfície de contato do ar com a mucosa."
        },
        {
          "q": "Separa as cavidades nasais direita e esquerda. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Conchas nasais",
            "Septo nasal",
            "Mucosa olfatória",
            "Palato duro"
          ],
          "correct": 1,
          "explain": "Septo nasal: Separa as cavidades nasais direita e esquerda."
        },
        {
          "q": "Contém receptores sensoriais relacionados ao olfato. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Conchas nasais",
            "Septo nasal",
            "Mucosa olfatória",
            "Palato duro"
          ],
          "correct": 2,
          "explain": "Mucosa olfatória: Contém receptores sensoriais relacionados ao olfato."
        },
        {
          "q": "Separa a cavidade oral do assoalho nasal. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Conchas nasais",
            "Septo nasal",
            "Mucosa olfatória",
            "Palato duro"
          ],
          "correct": 3,
          "explain": "Palato duro: Separa a cavidade oral do assoalho nasal."
        },
        {
          "q": "Qual descrição corresponde a Conchas nasais?",
          "answers": [
            "Aumentam a superfície de contato do ar com a mucosa.",
            "Separa as cavidades nasais direita e esquerda.",
            "Contém receptores sensoriais relacionados ao olfato.",
            "Separa a cavidade oral do assoalho nasal."
          ],
          "correct": 0,
          "explain": "Aumentam a superfície de contato do ar com a mucosa."
        },
        {
          "q": "Qual descrição corresponde a Septo nasal?",
          "answers": [
            "Aumentam a superfície de contato do ar com a mucosa.",
            "Separa as cavidades nasais direita e esquerda.",
            "Contém receptores sensoriais relacionados ao olfato.",
            "Separa a cavidade oral do assoalho nasal."
          ],
          "correct": 1,
          "explain": "Separa as cavidades nasais direita e esquerda."
        }
      ]
    },
    "faringe": {
      "title": "Faringe",
      "intro": "Explore faringe por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 25,
          "file": "02-faringe-01.webp",
          "label": "Regiões faríngeas",
          "description": "Ilustração didática: Nasofaringe, orofaringe e laringofaringe em corte sagital.",
          "ready": true,
          "mapped": true,
          "points": [
            {
              "name": "Nasofaringe",
              "x": 67,
              "y": 31,
              "description": "Porção faríngea posterior à cavidade nasal."
            },
            {
              "name": "Orofaringe",
              "x": 65,
              "y": 55,
              "description": "Porção posterior à cavidade oral."
            },
            {
              "name": "Laringofaringe",
              "x": 69,
              "y": 70,
              "description": "Região inferior da faringe, posterior à laringe."
            }
          ]
        },
        {
          "id": 26,
          "file": "02-faringe-02.webp",
          "label": "Nasofaringe",
          "description": "Vista sagital; abertura da tuba auditiva não individualizada.",
          "ready": true,
          "mapped": true,
          "points": [
            {
              "name": "Nasofaringe",
              "x": 68,
              "y": 38,
              "description": "Região posterior à cavidade nasal; o óstio da tuba auditiva não está claramente individualizado."
            },
            {
              "name": "Palato mole",
              "x": 62,
              "y": 47,
              "description": "Separa funcionalmente nasofaringe e orofaringe na deglutição."
            },
            {
              "name": "Língua",
              "x": 45,
              "y": 59,
              "description": "Participa da manipulação do alimento e da deglutição."
            }
          ]
        },
        {
          "id": 27,
          "file": "02-faringe-03.webp",
          "label": "Orofaringe",
          "description": "Ilustração didática: Orofaringe e istmo das fauces.",
          "ready": true,
          "mapped": true,
          "points": [
            {
              "name": "Orofaringe",
              "x": 68,
              "y": 56,
              "description": "Espaço posterior à cavidade oral."
            },
            {
              "name": "Língua",
              "x": 48,
              "y": 55,
              "description": "Estrutura muscular da cavidade oral."
            },
            {
              "name": "Palato",
              "x": 50,
              "y": 28,
              "description": "Teto da cavidade oral."
            }
          ]
        },
        {
          "id": 28,
          "file": "02-faringe-04.webp",
          "label": "Laringofaringe",
          "description": "Ilustração didática: Relações da laringofaringe com laringe e esôfago.",
          "ready": true,
          "mapped": true,
          "points": [
            {
              "name": "Laringofaringe",
              "x": 65,
              "y": 49,
              "description": "Região posterior à laringe que continua inferiormente em direção ao esôfago."
            },
            {
              "name": "Epiglote",
              "x": 61,
              "y": 45,
              "description": "Participa da proteção da entrada laríngea na deglutição."
            },
            {
              "name": "Traqueia",
              "x": 58,
              "y": 76,
              "description": "Via aérea inferior à laringe, sustentada por anéis cartilaginosos."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Situa-se posterior à cavidade nasal e superior ao palato mole. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Nasofaringe",
            "Orofaringe",
            "Laringofaringe",
            "Tuba auditiva"
          ],
          "correct": 0,
          "explain": "Nasofaringe: Situa-se posterior à cavidade nasal e superior ao palato mole."
        },
        {
          "q": "Situa-se atrás da cavidade oral e conduz ar e alimento. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Nasofaringe",
            "Orofaringe",
            "Laringofaringe",
            "Tuba auditiva"
          ],
          "correct": 1,
          "explain": "Orofaringe: Situa-se atrás da cavidade oral e conduz ar e alimento."
        },
        {
          "q": "Região inferior da faringe, contínua com o esôfago. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Nasofaringe",
            "Orofaringe",
            "Laringofaringe",
            "Tuba auditiva"
          ],
          "correct": 2,
          "explain": "Laringofaringe: Região inferior da faringe, contínua com o esôfago."
        },
        {
          "q": "Comunica a orelha média com a nasofaringe. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Nasofaringe",
            "Orofaringe",
            "Laringofaringe",
            "Tuba auditiva"
          ],
          "correct": 3,
          "explain": "Tuba auditiva: Comunica a orelha média com a nasofaringe."
        },
        {
          "q": "Qual descrição corresponde a Nasofaringe?",
          "answers": [
            "Situa-se posterior à cavidade nasal e superior ao palato mole.",
            "Situa-se atrás da cavidade oral e conduz ar e alimento.",
            "Região inferior da faringe, contínua com o esôfago.",
            "Comunica a orelha média com a nasofaringe."
          ],
          "correct": 0,
          "explain": "Situa-se posterior à cavidade nasal e superior ao palato mole."
        },
        {
          "q": "Qual descrição corresponde a Orofaringe?",
          "answers": [
            "Situa-se posterior à cavidade nasal e superior ao palato mole.",
            "Situa-se atrás da cavidade oral e conduz ar e alimento.",
            "Região inferior da faringe, contínua com o esôfago.",
            "Comunica a orelha média com a nasofaringe."
          ],
          "correct": 1,
          "explain": "Situa-se atrás da cavidade oral e conduz ar e alimento."
        }
      ]
    },
    "laringe": {
      "title": "Laringe",
      "intro": "Explore laringe por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 29,
          "file": "03-laringe-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Laringe anterior com cartilagens tireoide e cricoide.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Cartilagem tireoide",
              "description": "Forma parte importante da estrutura protetora laríngea.",
              "x": null,
              "y": null
            },
            {
              "name": "Cartilagem cricoide",
              "description": "Anel cartilaginoso completo na porção inferior da laringe.",
              "x": null,
              "y": null
            },
            {
              "name": "Pregas vocais",
              "description": "Vibram na fonação e participam da regulação da passagem do ar.",
              "x": null,
              "y": null
            },
            {
              "name": "Epiglote",
              "description": "Participa da proteção da entrada laríngea durante a deglutição.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 30,
          "file": "03-laringe-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Vista posterior das cartilagens laríngeas.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Cartilagem tireoide",
              "description": "Forma parte importante da estrutura protetora laríngea.",
              "x": null,
              "y": null
            },
            {
              "name": "Cartilagem cricoide",
              "description": "Anel cartilaginoso completo na porção inferior da laringe.",
              "x": null,
              "y": null
            },
            {
              "name": "Pregas vocais",
              "description": "Vibram na fonação e participam da regulação da passagem do ar.",
              "x": null,
              "y": null
            },
            {
              "name": "Epiglote",
              "description": "Participa da proteção da entrada laríngea durante a deglutição.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 31,
          "file": "03-laringe-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte coronal com pregas vocais verdadeiras e vestibulares.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Cartilagem tireoide",
              "description": "Forma parte importante da estrutura protetora laríngea.",
              "x": null,
              "y": null
            },
            {
              "name": "Cartilagem cricoide",
              "description": "Anel cartilaginoso completo na porção inferior da laringe.",
              "x": null,
              "y": null
            },
            {
              "name": "Pregas vocais",
              "description": "Vibram na fonação e participam da regulação da passagem do ar.",
              "x": null,
              "y": null
            },
            {
              "name": "Epiglote",
              "description": "Participa da proteção da entrada laríngea durante a deglutição.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 32,
          "file": "03-laringe-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Vista superior da glote e epiglote.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Cartilagem tireoide",
              "description": "Forma parte importante da estrutura protetora laríngea.",
              "x": null,
              "y": null
            },
            {
              "name": "Cartilagem cricoide",
              "description": "Anel cartilaginoso completo na porção inferior da laringe.",
              "x": null,
              "y": null
            },
            {
              "name": "Pregas vocais",
              "description": "Vibram na fonação e participam da regulação da passagem do ar.",
              "x": null,
              "y": null
            },
            {
              "name": "Epiglote",
              "description": "Participa da proteção da entrada laríngea durante a deglutição.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Forma parte importante da estrutura protetora laríngea. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Cartilagem tireoide",
            "Cartilagem cricoide",
            "Pregas vocais",
            "Epiglote"
          ],
          "correct": 0,
          "explain": "Cartilagem tireoide: Forma parte importante da estrutura protetora laríngea."
        },
        {
          "q": "Anel cartilaginoso completo na porção inferior da laringe. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Cartilagem tireoide",
            "Cartilagem cricoide",
            "Pregas vocais",
            "Epiglote"
          ],
          "correct": 1,
          "explain": "Cartilagem cricoide: Anel cartilaginoso completo na porção inferior da laringe."
        },
        {
          "q": "Vibram na fonação e participam da regulação da passagem do ar. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Cartilagem tireoide",
            "Cartilagem cricoide",
            "Pregas vocais",
            "Epiglote"
          ],
          "correct": 2,
          "explain": "Pregas vocais: Vibram na fonação e participam da regulação da passagem do ar."
        },
        {
          "q": "Participa da proteção da entrada laríngea durante a deglutição. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Cartilagem tireoide",
            "Cartilagem cricoide",
            "Pregas vocais",
            "Epiglote"
          ],
          "correct": 3,
          "explain": "Epiglote: Participa da proteção da entrada laríngea durante a deglutição."
        },
        {
          "q": "Qual descrição corresponde a Cartilagem tireoide?",
          "answers": [
            "Forma parte importante da estrutura protetora laríngea.",
            "Anel cartilaginoso completo na porção inferior da laringe.",
            "Vibram na fonação e participam da regulação da passagem do ar.",
            "Participa da proteção da entrada laríngea durante a deglutição."
          ],
          "correct": 0,
          "explain": "Forma parte importante da estrutura protetora laríngea."
        },
        {
          "q": "Qual descrição corresponde a Cartilagem cricoide?",
          "answers": [
            "Forma parte importante da estrutura protetora laríngea.",
            "Anel cartilaginoso completo na porção inferior da laringe.",
            "Vibram na fonação e participam da regulação da passagem do ar.",
            "Participa da proteção da entrada laríngea durante a deglutição."
          ],
          "correct": 1,
          "explain": "Anel cartilaginoso completo na porção inferior da laringe."
        }
      ]
    },
    "traqueia": {
      "title": "Traqueia",
      "intro": "Explore traqueia por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 33,
          "file": "04-traqueia-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Traqueia com anéis cartilaginosos e carina.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Anéis traqueais",
              "description": "Sustentam a via aérea e são incompletos posteriormente.",
              "x": null,
              "y": null
            },
            {
              "name": "Músculo traqueal",
              "description": "Ocupa a região posterior dos anéis cartilaginosos.",
              "x": null,
              "y": null
            },
            {
              "name": "Carina",
              "description": "Crista na bifurcação da traqueia.",
              "x": null,
              "y": null
            },
            {
              "name": "Epitélio ciliado",
              "description": "Participa do transporte mucociliar de partículas.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 34,
          "file": "04-traqueia-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Parede anterior com anéis e ligamentos anulares.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Anéis traqueais",
              "description": "Sustentam a via aérea e são incompletos posteriormente.",
              "x": null,
              "y": null
            },
            {
              "name": "Músculo traqueal",
              "description": "Ocupa a região posterior dos anéis cartilaginosos.",
              "x": null,
              "y": null
            },
            {
              "name": "Carina",
              "description": "Crista na bifurcação da traqueia.",
              "x": null,
              "y": null
            },
            {
              "name": "Epitélio ciliado",
              "description": "Participa do transporte mucociliar de partículas.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 35,
          "file": "04-traqueia-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte transversal com músculo traqueal posterior.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Anéis traqueais",
              "description": "Sustentam a via aérea e são incompletos posteriormente.",
              "x": null,
              "y": null
            },
            {
              "name": "Músculo traqueal",
              "description": "Ocupa a região posterior dos anéis cartilaginosos.",
              "x": null,
              "y": null
            },
            {
              "name": "Carina",
              "description": "Crista na bifurcação da traqueia.",
              "x": null,
              "y": null
            },
            {
              "name": "Epitélio ciliado",
              "description": "Participa do transporte mucociliar de partículas.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 36,
          "file": "04-traqueia-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Mucosa respiratória ciliada em detalhe.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Anéis traqueais",
              "description": "Sustentam a via aérea e são incompletos posteriormente.",
              "x": null,
              "y": null
            },
            {
              "name": "Músculo traqueal",
              "description": "Ocupa a região posterior dos anéis cartilaginosos.",
              "x": null,
              "y": null
            },
            {
              "name": "Carina",
              "description": "Crista na bifurcação da traqueia.",
              "x": null,
              "y": null
            },
            {
              "name": "Epitélio ciliado",
              "description": "Participa do transporte mucociliar de partículas.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Sustentam a via aérea e são incompletos posteriormente. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Anéis traqueais",
            "Músculo traqueal",
            "Carina",
            "Epitélio ciliado"
          ],
          "correct": 0,
          "explain": "Anéis traqueais: Sustentam a via aérea e são incompletos posteriormente."
        },
        {
          "q": "Ocupa a região posterior dos anéis cartilaginosos. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Anéis traqueais",
            "Músculo traqueal",
            "Carina",
            "Epitélio ciliado"
          ],
          "correct": 1,
          "explain": "Músculo traqueal: Ocupa a região posterior dos anéis cartilaginosos."
        },
        {
          "q": "Crista na bifurcação da traqueia. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Anéis traqueais",
            "Músculo traqueal",
            "Carina",
            "Epitélio ciliado"
          ],
          "correct": 2,
          "explain": "Carina: Crista na bifurcação da traqueia."
        },
        {
          "q": "Participa do transporte mucociliar de partículas. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Anéis traqueais",
            "Músculo traqueal",
            "Carina",
            "Epitélio ciliado"
          ],
          "correct": 3,
          "explain": "Epitélio ciliado: Participa do transporte mucociliar de partículas."
        },
        {
          "q": "Qual descrição corresponde a Anéis traqueais?",
          "answers": [
            "Sustentam a via aérea e são incompletos posteriormente.",
            "Ocupa a região posterior dos anéis cartilaginosos.",
            "Crista na bifurcação da traqueia.",
            "Participa do transporte mucociliar de partículas."
          ],
          "correct": 0,
          "explain": "Sustentam a via aérea e são incompletos posteriormente."
        },
        {
          "q": "Qual descrição corresponde a Músculo traqueal?",
          "answers": [
            "Sustentam a via aérea e são incompletos posteriormente.",
            "Ocupa a região posterior dos anéis cartilaginosos.",
            "Crista na bifurcação da traqueia.",
            "Participa do transporte mucociliar de partículas."
          ],
          "correct": 1,
          "explain": "Ocupa a região posterior dos anéis cartilaginosos."
        }
      ]
    },
    "bronquios": {
      "title": "Brônquios",
      "intro": "Explore brônquios por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 37,
          "file": "05-bronquios-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Árvore brônquica com brônquios principais, lobares e segmentares.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Brônquios principais",
              "description": "Conduzem ar da traqueia para cada pulmão.",
              "x": null,
              "y": null
            },
            {
              "name": "Brônquios lobares",
              "description": "Distribuem ar aos lobos pulmonares.",
              "x": null,
              "y": null
            },
            {
              "name": "Brônquios segmentares",
              "description": "Conduzem ar a segmentos broncopulmonares.",
              "x": null,
              "y": null
            },
            {
              "name": "Bronquíolos",
              "description": "Vias aéreas menores sem cartilagem na parede.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 38,
          "file": "05-bronquios-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Carina e assimetria dos brônquios principais.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Brônquios principais",
              "description": "Conduzem ar da traqueia para cada pulmão.",
              "x": null,
              "y": null
            },
            {
              "name": "Brônquios lobares",
              "description": "Distribuem ar aos lobos pulmonares.",
              "x": null,
              "y": null
            },
            {
              "name": "Brônquios segmentares",
              "description": "Conduzem ar a segmentos broncopulmonares.",
              "x": null,
              "y": null
            },
            {
              "name": "Bronquíolos",
              "description": "Vias aéreas menores sem cartilagem na parede.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 39,
          "file": "05-bronquios-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte transversal de brônquio intrapulmonar.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Brônquios principais",
              "description": "Conduzem ar da traqueia para cada pulmão.",
              "x": null,
              "y": null
            },
            {
              "name": "Brônquios lobares",
              "description": "Distribuem ar aos lobos pulmonares.",
              "x": null,
              "y": null
            },
            {
              "name": "Brônquios segmentares",
              "description": "Conduzem ar a segmentos broncopulmonares.",
              "x": null,
              "y": null
            },
            {
              "name": "Bronquíolos",
              "description": "Vias aéreas menores sem cartilagem na parede.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 40,
          "file": "05-bronquios-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Transição de brônquios para bronquíolos.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Brônquios principais",
              "description": "Conduzem ar da traqueia para cada pulmão.",
              "x": null,
              "y": null
            },
            {
              "name": "Brônquios lobares",
              "description": "Distribuem ar aos lobos pulmonares.",
              "x": null,
              "y": null
            },
            {
              "name": "Brônquios segmentares",
              "description": "Conduzem ar a segmentos broncopulmonares.",
              "x": null,
              "y": null
            },
            {
              "name": "Bronquíolos",
              "description": "Vias aéreas menores sem cartilagem na parede.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Conduzem ar da traqueia para cada pulmão. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Brônquios principais",
            "Brônquios lobares",
            "Brônquios segmentares",
            "Bronquíolos"
          ],
          "correct": 0,
          "explain": "Brônquios principais: Conduzem ar da traqueia para cada pulmão."
        },
        {
          "q": "Distribuem ar aos lobos pulmonares. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Brônquios principais",
            "Brônquios lobares",
            "Brônquios segmentares",
            "Bronquíolos"
          ],
          "correct": 1,
          "explain": "Brônquios lobares: Distribuem ar aos lobos pulmonares."
        },
        {
          "q": "Conduzem ar a segmentos broncopulmonares. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Brônquios principais",
            "Brônquios lobares",
            "Brônquios segmentares",
            "Bronquíolos"
          ],
          "correct": 2,
          "explain": "Brônquios segmentares: Conduzem ar a segmentos broncopulmonares."
        },
        {
          "q": "Vias aéreas menores sem cartilagem na parede. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Brônquios principais",
            "Brônquios lobares",
            "Brônquios segmentares",
            "Bronquíolos"
          ],
          "correct": 3,
          "explain": "Bronquíolos: Vias aéreas menores sem cartilagem na parede."
        },
        {
          "q": "Qual descrição corresponde a Brônquios principais?",
          "answers": [
            "Conduzem ar da traqueia para cada pulmão.",
            "Distribuem ar aos lobos pulmonares.",
            "Conduzem ar a segmentos broncopulmonares.",
            "Vias aéreas menores sem cartilagem na parede."
          ],
          "correct": 0,
          "explain": "Conduzem ar da traqueia para cada pulmão."
        },
        {
          "q": "Qual descrição corresponde a Brônquios lobares?",
          "answers": [
            "Conduzem ar da traqueia para cada pulmão.",
            "Distribuem ar aos lobos pulmonares.",
            "Conduzem ar a segmentos broncopulmonares.",
            "Vias aéreas menores sem cartilagem na parede."
          ],
          "correct": 1,
          "explain": "Distribuem ar aos lobos pulmonares."
        }
      ]
    },
    "pulmoes": {
      "title": "Pulmões",
      "intro": "Explore pulmões por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 41,
          "file": "06-pulmoes-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Pulmões direito e esquerdo com lobos e fissuras.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Pulmão direito",
              "description": "Apresenta habitualmente três lobos.",
              "x": null,
              "y": null
            },
            {
              "name": "Pulmão esquerdo",
              "description": "Apresenta habitualmente dois lobos e incisura cardíaca.",
              "x": null,
              "y": null
            },
            {
              "name": "Hilo pulmonar",
              "description": "Região de passagem de estruturas da raiz pulmonar.",
              "x": null,
              "y": null
            },
            {
              "name": "Pleura visceral",
              "description": "Reveste a superfície do pulmão.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 42,
          "file": "06-pulmoes-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Face medial e hilo do pulmão direito.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Pulmão direito",
              "description": "Apresenta habitualmente três lobos.",
              "x": null,
              "y": null
            },
            {
              "name": "Pulmão esquerdo",
              "description": "Apresenta habitualmente dois lobos e incisura cardíaca.",
              "x": null,
              "y": null
            },
            {
              "name": "Hilo pulmonar",
              "description": "Região de passagem de estruturas da raiz pulmonar.",
              "x": null,
              "y": null
            },
            {
              "name": "Pleura visceral",
              "description": "Reveste a superfície do pulmão.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 43,
          "file": "06-pulmoes-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Face medial e hilo do pulmão esquerdo.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Pulmão direito",
              "description": "Apresenta habitualmente três lobos.",
              "x": null,
              "y": null
            },
            {
              "name": "Pulmão esquerdo",
              "description": "Apresenta habitualmente dois lobos e incisura cardíaca.",
              "x": null,
              "y": null
            },
            {
              "name": "Hilo pulmonar",
              "description": "Região de passagem de estruturas da raiz pulmonar.",
              "x": null,
              "y": null
            },
            {
              "name": "Pleura visceral",
              "description": "Reveste a superfície do pulmão.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 44,
          "file": "06-pulmoes-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Corte pulmonar com árvore broncovascular.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Pulmão direito",
              "description": "Apresenta habitualmente três lobos.",
              "x": null,
              "y": null
            },
            {
              "name": "Pulmão esquerdo",
              "description": "Apresenta habitualmente dois lobos e incisura cardíaca.",
              "x": null,
              "y": null
            },
            {
              "name": "Hilo pulmonar",
              "description": "Região de passagem de estruturas da raiz pulmonar.",
              "x": null,
              "y": null
            },
            {
              "name": "Pleura visceral",
              "description": "Reveste a superfície do pulmão.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Apresenta habitualmente três lobos. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Pulmão direito",
            "Pulmão esquerdo",
            "Hilo pulmonar",
            "Pleura visceral"
          ],
          "correct": 0,
          "explain": "Pulmão direito: Apresenta habitualmente três lobos."
        },
        {
          "q": "Apresenta habitualmente dois lobos e incisura cardíaca. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Pulmão direito",
            "Pulmão esquerdo",
            "Hilo pulmonar",
            "Pleura visceral"
          ],
          "correct": 1,
          "explain": "Pulmão esquerdo: Apresenta habitualmente dois lobos e incisura cardíaca."
        },
        {
          "q": "Região de passagem de estruturas da raiz pulmonar. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Pulmão direito",
            "Pulmão esquerdo",
            "Hilo pulmonar",
            "Pleura visceral"
          ],
          "correct": 2,
          "explain": "Hilo pulmonar: Região de passagem de estruturas da raiz pulmonar."
        },
        {
          "q": "Reveste a superfície do pulmão. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Pulmão direito",
            "Pulmão esquerdo",
            "Hilo pulmonar",
            "Pleura visceral"
          ],
          "correct": 3,
          "explain": "Pleura visceral: Reveste a superfície do pulmão."
        },
        {
          "q": "Qual descrição corresponde a Pulmão direito?",
          "answers": [
            "Apresenta habitualmente três lobos.",
            "Apresenta habitualmente dois lobos e incisura cardíaca.",
            "Região de passagem de estruturas da raiz pulmonar.",
            "Reveste a superfície do pulmão."
          ],
          "correct": 0,
          "explain": "Apresenta habitualmente três lobos."
        },
        {
          "q": "Qual descrição corresponde a Pulmão esquerdo?",
          "answers": [
            "Apresenta habitualmente três lobos.",
            "Apresenta habitualmente dois lobos e incisura cardíaca.",
            "Região de passagem de estruturas da raiz pulmonar.",
            "Reveste a superfície do pulmão."
          ],
          "correct": 1,
          "explain": "Apresenta habitualmente dois lobos e incisura cardíaca."
        }
      ]
    },
    "alveolos": {
      "title": "Alvéolos",
      "intro": "Explore alvéolos por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 45,
          "file": "07-alveolos-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Conjunto de sacos alveolares e bronquíolo respiratório.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Pneumócitos tipo I",
              "description": "Formam grande parte da superfície alveolar de troca.",
              "x": null,
              "y": null
            },
            {
              "name": "Pneumócitos tipo II",
              "description": "Secretam surfactante pulmonar.",
              "x": null,
              "y": null
            },
            {
              "name": "Capilares perialveolares",
              "description": "Recebem gases através da barreira alveolocapilar.",
              "x": null,
              "y": null
            },
            {
              "name": "Ductos alveolares",
              "description": "Conduzem ar aos compartimentos alveolares distais.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 46,
          "file": "07-alveolos-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Alvéolos e rede capilar perialveolar.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Pneumócitos tipo I",
              "description": "Formam grande parte da superfície alveolar de troca.",
              "x": null,
              "y": null
            },
            {
              "name": "Pneumócitos tipo II",
              "description": "Secretam surfactante pulmonar.",
              "x": null,
              "y": null
            },
            {
              "name": "Capilares perialveolares",
              "description": "Recebem gases através da barreira alveolocapilar.",
              "x": null,
              "y": null
            },
            {
              "name": "Ductos alveolares",
              "description": "Conduzem ar aos compartimentos alveolares distais.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 47,
          "file": "07-alveolos-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte da barreira alvéolo-capilar com pneumócitos.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Pneumócitos tipo I",
              "description": "Formam grande parte da superfície alveolar de troca.",
              "x": null,
              "y": null
            },
            {
              "name": "Pneumócitos tipo II",
              "description": "Secretam surfactante pulmonar.",
              "x": null,
              "y": null
            },
            {
              "name": "Capilares perialveolares",
              "description": "Recebem gases através da barreira alveolocapilar.",
              "x": null,
              "y": null
            },
            {
              "name": "Ductos alveolares",
              "description": "Conduzem ar aos compartimentos alveolares distais.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 48,
          "file": "07-alveolos-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Ducto alveolar, sacos e septos interalveolares.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Pneumócitos tipo I",
              "description": "Formam grande parte da superfície alveolar de troca.",
              "x": null,
              "y": null
            },
            {
              "name": "Pneumócitos tipo II",
              "description": "Secretam surfactante pulmonar.",
              "x": null,
              "y": null
            },
            {
              "name": "Capilares perialveolares",
              "description": "Recebem gases através da barreira alveolocapilar.",
              "x": null,
              "y": null
            },
            {
              "name": "Ductos alveolares",
              "description": "Conduzem ar aos compartimentos alveolares distais.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Formam grande parte da superfície alveolar de troca. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Pneumócitos tipo I",
            "Pneumócitos tipo II",
            "Capilares perialveolares",
            "Ductos alveolares"
          ],
          "correct": 0,
          "explain": "Pneumócitos tipo I: Formam grande parte da superfície alveolar de troca."
        },
        {
          "q": "Secretam surfactante pulmonar. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Pneumócitos tipo I",
            "Pneumócitos tipo II",
            "Capilares perialveolares",
            "Ductos alveolares"
          ],
          "correct": 1,
          "explain": "Pneumócitos tipo II: Secretam surfactante pulmonar."
        },
        {
          "q": "Recebem gases através da barreira alveolocapilar. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Pneumócitos tipo I",
            "Pneumócitos tipo II",
            "Capilares perialveolares",
            "Ductos alveolares"
          ],
          "correct": 2,
          "explain": "Capilares perialveolares: Recebem gases através da barreira alveolocapilar."
        },
        {
          "q": "Conduzem ar aos compartimentos alveolares distais. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Pneumócitos tipo I",
            "Pneumócitos tipo II",
            "Capilares perialveolares",
            "Ductos alveolares"
          ],
          "correct": 3,
          "explain": "Ductos alveolares: Conduzem ar aos compartimentos alveolares distais."
        },
        {
          "q": "Qual descrição corresponde a Pneumócitos tipo I?",
          "answers": [
            "Formam grande parte da superfície alveolar de troca.",
            "Secretam surfactante pulmonar.",
            "Recebem gases através da barreira alveolocapilar.",
            "Conduzem ar aos compartimentos alveolares distais."
          ],
          "correct": 0,
          "explain": "Formam grande parte da superfície alveolar de troca."
        },
        {
          "q": "Qual descrição corresponde a Pneumócitos tipo II?",
          "answers": [
            "Formam grande parte da superfície alveolar de troca.",
            "Secretam surfactante pulmonar.",
            "Recebem gases através da barreira alveolocapilar.",
            "Conduzem ar aos compartimentos alveolares distais."
          ],
          "correct": 1,
          "explain": "Secretam surfactante pulmonar."
        }
      ]
    },
    "diafragma": {
      "title": "Diafragma",
      "intro": "Explore diafragma por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 49,
          "file": "08-diafragma-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Diafragma em vista inferior com centro tendíneo.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Centro tendíneo",
              "description": "Região aponeurótica central do diafragma.",
              "x": null,
              "y": null
            },
            {
              "name": "Cúpulas diafragmáticas",
              "description": "Separam cavidades torácica e abdominal e deslocam-se na respiração.",
              "x": null,
              "y": null
            },
            {
              "name": "Hiato esofágico",
              "description": "Permite passagem do esôfago.",
              "x": null,
              "y": null
            },
            {
              "name": "Nervo frênico",
              "description": "Fornece a principal inervação motora diafragmática.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 50,
          "file": "08-diafragma-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Vista superior com cúpulas.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Centro tendíneo",
              "description": "Região aponeurótica central do diafragma.",
              "x": null,
              "y": null
            },
            {
              "name": "Cúpulas diafragmáticas",
              "description": "Separam cavidades torácica e abdominal e deslocam-se na respiração.",
              "x": null,
              "y": null
            },
            {
              "name": "Hiato esofágico",
              "description": "Permite passagem do esôfago.",
              "x": null,
              "y": null
            },
            {
              "name": "Nervo frênico",
              "description": "Fornece a principal inervação motora diafragmática.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 51,
          "file": "08-diafragma-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Hiatos aórtico, esofágico e forame da cava.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Centro tendíneo",
              "description": "Região aponeurótica central do diafragma.",
              "x": null,
              "y": null
            },
            {
              "name": "Cúpulas diafragmáticas",
              "description": "Separam cavidades torácica e abdominal e deslocam-se na respiração.",
              "x": null,
              "y": null
            },
            {
              "name": "Hiato esofágico",
              "description": "Permite passagem do esôfago.",
              "x": null,
              "y": null
            },
            {
              "name": "Nervo frênico",
              "description": "Fornece a principal inervação motora diafragmática.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 52,
          "file": "08-diafragma-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Relação do diafragma com pulmões e fígado.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Centro tendíneo",
              "description": "Região aponeurótica central do diafragma.",
              "x": null,
              "y": null
            },
            {
              "name": "Cúpulas diafragmáticas",
              "description": "Separam cavidades torácica e abdominal e deslocam-se na respiração.",
              "x": null,
              "y": null
            },
            {
              "name": "Hiato esofágico",
              "description": "Permite passagem do esôfago.",
              "x": null,
              "y": null
            },
            {
              "name": "Nervo frênico",
              "description": "Fornece a principal inervação motora diafragmática.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Região aponeurótica central do diafragma. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Centro tendíneo",
            "Cúpulas diafragmáticas",
            "Hiato esofágico",
            "Nervo frênico"
          ],
          "correct": 0,
          "explain": "Centro tendíneo: Região aponeurótica central do diafragma."
        },
        {
          "q": "Separam cavidades torácica e abdominal e deslocam-se na respiração. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Centro tendíneo",
            "Cúpulas diafragmáticas",
            "Hiato esofágico",
            "Nervo frênico"
          ],
          "correct": 1,
          "explain": "Cúpulas diafragmáticas: Separam cavidades torácica e abdominal e deslocam-se na respiração."
        },
        {
          "q": "Permite passagem do esôfago. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Centro tendíneo",
            "Cúpulas diafragmáticas",
            "Hiato esofágico",
            "Nervo frênico"
          ],
          "correct": 2,
          "explain": "Hiato esofágico: Permite passagem do esôfago."
        },
        {
          "q": "Fornece a principal inervação motora diafragmática. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Centro tendíneo",
            "Cúpulas diafragmáticas",
            "Hiato esofágico",
            "Nervo frênico"
          ],
          "correct": 3,
          "explain": "Nervo frênico: Fornece a principal inervação motora diafragmática."
        },
        {
          "q": "Qual descrição corresponde a Centro tendíneo?",
          "answers": [
            "Região aponeurótica central do diafragma.",
            "Separam cavidades torácica e abdominal e deslocam-se na respiração.",
            "Permite passagem do esôfago.",
            "Fornece a principal inervação motora diafragmática."
          ],
          "correct": 0,
          "explain": "Região aponeurótica central do diafragma."
        },
        {
          "q": "Qual descrição corresponde a Cúpulas diafragmáticas?",
          "answers": [
            "Região aponeurótica central do diafragma.",
            "Separam cavidades torácica e abdominal e deslocam-se na respiração.",
            "Permite passagem do esôfago.",
            "Fornece a principal inervação motora diafragmática."
          ],
          "correct": 1,
          "explain": "Separam cavidades torácica e abdominal e deslocam-se na respiração."
        }
      ]
    }
  },
  "digestorio": {
    "cavidade-oral": {
      "title": "Cavidade oral",
      "intro": "Explore cavidade oral por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 53,
          "file": "01-cavidade-oral-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Cavidade oral aberta com dentes, língua e palato.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Língua",
              "description": "Manipula alimento, participa da deglutição e da fala.",
              "x": null,
              "y": null
            },
            {
              "name": "Palato duro",
              "description": "Forma parte óssea do teto da boca.",
              "x": null,
              "y": null
            },
            {
              "name": "Dentes",
              "description": "Participam da fragmentação mecânica do alimento.",
              "x": null,
              "y": null
            },
            {
              "name": "Glândulas salivares",
              "description": "Produzem secreções que umedecem e lubrificam a cavidade oral.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 54,
          "file": "01-cavidade-oral-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Língua em vista dorsal com papilas.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Língua",
              "description": "Manipula alimento, participa da deglutição e da fala.",
              "x": null,
              "y": null
            },
            {
              "name": "Palato duro",
              "description": "Forma parte óssea do teto da boca.",
              "x": null,
              "y": null
            },
            {
              "name": "Dentes",
              "description": "Participam da fragmentação mecânica do alimento.",
              "x": null,
              "y": null
            },
            {
              "name": "Glândulas salivares",
              "description": "Produzem secreções que umedecem e lubrificam a cavidade oral.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 55,
          "file": "01-cavidade-oral-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte sagital de cavidade oral e palato.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Língua",
              "description": "Manipula alimento, participa da deglutição e da fala.",
              "x": null,
              "y": null
            },
            {
              "name": "Palato duro",
              "description": "Forma parte óssea do teto da boca.",
              "x": null,
              "y": null
            },
            {
              "name": "Dentes",
              "description": "Participam da fragmentação mecânica do alimento.",
              "x": null,
              "y": null
            },
            {
              "name": "Glândulas salivares",
              "description": "Produzem secreções que umedecem e lubrificam a cavidade oral.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 56,
          "file": "01-cavidade-oral-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Glândulas salivares maiores e ductos.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Língua",
              "description": "Manipula alimento, participa da deglutição e da fala.",
              "x": null,
              "y": null
            },
            {
              "name": "Palato duro",
              "description": "Forma parte óssea do teto da boca.",
              "x": null,
              "y": null
            },
            {
              "name": "Dentes",
              "description": "Participam da fragmentação mecânica do alimento.",
              "x": null,
              "y": null
            },
            {
              "name": "Glândulas salivares",
              "description": "Produzem secreções que umedecem e lubrificam a cavidade oral.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Manipula alimento, participa da deglutição e da fala. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Língua",
            "Palato duro",
            "Dentes",
            "Glândulas salivares"
          ],
          "correct": 0,
          "explain": "Língua: Manipula alimento, participa da deglutição e da fala."
        },
        {
          "q": "Forma parte óssea do teto da boca. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Língua",
            "Palato duro",
            "Dentes",
            "Glândulas salivares"
          ],
          "correct": 1,
          "explain": "Palato duro: Forma parte óssea do teto da boca."
        },
        {
          "q": "Participam da fragmentação mecânica do alimento. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Língua",
            "Palato duro",
            "Dentes",
            "Glândulas salivares"
          ],
          "correct": 2,
          "explain": "Dentes: Participam da fragmentação mecânica do alimento."
        },
        {
          "q": "Produzem secreções que umedecem e lubrificam a cavidade oral. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Língua",
            "Palato duro",
            "Dentes",
            "Glândulas salivares"
          ],
          "correct": 3,
          "explain": "Glândulas salivares: Produzem secreções que umedecem e lubrificam a cavidade oral."
        },
        {
          "q": "Qual descrição corresponde a Língua?",
          "answers": [
            "Manipula alimento, participa da deglutição e da fala.",
            "Forma parte óssea do teto da boca.",
            "Participam da fragmentação mecânica do alimento.",
            "Produzem secreções que umedecem e lubrificam a cavidade oral."
          ],
          "correct": 0,
          "explain": "Manipula alimento, participa da deglutição e da fala."
        },
        {
          "q": "Qual descrição corresponde a Palato duro?",
          "answers": [
            "Manipula alimento, participa da deglutição e da fala.",
            "Forma parte óssea do teto da boca.",
            "Participam da fragmentação mecânica do alimento.",
            "Produzem secreções que umedecem e lubrificam a cavidade oral."
          ],
          "correct": 1,
          "explain": "Forma parte óssea do teto da boca."
        }
      ]
    },
    "esofago": {
      "title": "Esôfago",
      "intro": "Explore esôfago por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 57,
          "file": "02-esofago-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Esôfago cervical, torácico e abdominal.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Mucosa esofágica",
              "description": "Reveste o lúmen e resiste ao atrito do bolo alimentar.",
              "x": null,
              "y": null
            },
            {
              "name": "Musculatura esofágica",
              "description": "Propulsiona o bolo por movimentos coordenados.",
              "x": null,
              "y": null
            },
            {
              "name": "Junção gastroesofágica",
              "description": "Região de transição entre esôfago e estômago.",
              "x": null,
              "y": null
            },
            {
              "name": "Esfíncter esofágico superior",
              "description": "Regula a passagem da faringe ao esôfago.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 58,
          "file": "02-esofago-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Relação com traqueia e arco aórtico.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Mucosa esofágica",
              "description": "Reveste o lúmen e resiste ao atrito do bolo alimentar.",
              "x": null,
              "y": null
            },
            {
              "name": "Musculatura esofágica",
              "description": "Propulsiona o bolo por movimentos coordenados.",
              "x": null,
              "y": null
            },
            {
              "name": "Junção gastroesofágica",
              "description": "Região de transição entre esôfago e estômago.",
              "x": null,
              "y": null
            },
            {
              "name": "Esfíncter esofágico superior",
              "description": "Regula a passagem da faringe ao esôfago.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 59,
          "file": "02-esofago-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte transversal da parede esofágica.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Mucosa esofágica",
              "description": "Reveste o lúmen e resiste ao atrito do bolo alimentar.",
              "x": null,
              "y": null
            },
            {
              "name": "Musculatura esofágica",
              "description": "Propulsiona o bolo por movimentos coordenados.",
              "x": null,
              "y": null
            },
            {
              "name": "Junção gastroesofágica",
              "description": "Região de transição entre esôfago e estômago.",
              "x": null,
              "y": null
            },
            {
              "name": "Esfíncter esofágico superior",
              "description": "Regula a passagem da faringe ao esôfago.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 60,
          "file": "02-esofago-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Junção gastroesofágica e hiato.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Mucosa esofágica",
              "description": "Reveste o lúmen e resiste ao atrito do bolo alimentar.",
              "x": null,
              "y": null
            },
            {
              "name": "Musculatura esofágica",
              "description": "Propulsiona o bolo por movimentos coordenados.",
              "x": null,
              "y": null
            },
            {
              "name": "Junção gastroesofágica",
              "description": "Região de transição entre esôfago e estômago.",
              "x": null,
              "y": null
            },
            {
              "name": "Esfíncter esofágico superior",
              "description": "Regula a passagem da faringe ao esôfago.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Reveste o lúmen e resiste ao atrito do bolo alimentar. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Mucosa esofágica",
            "Musculatura esofágica",
            "Junção gastroesofágica",
            "Esfíncter esofágico superior"
          ],
          "correct": 0,
          "explain": "Mucosa esofágica: Reveste o lúmen e resiste ao atrito do bolo alimentar."
        },
        {
          "q": "Propulsiona o bolo por movimentos coordenados. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Mucosa esofágica",
            "Musculatura esofágica",
            "Junção gastroesofágica",
            "Esfíncter esofágico superior"
          ],
          "correct": 1,
          "explain": "Musculatura esofágica: Propulsiona o bolo por movimentos coordenados."
        },
        {
          "q": "Região de transição entre esôfago e estômago. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Mucosa esofágica",
            "Musculatura esofágica",
            "Junção gastroesofágica",
            "Esfíncter esofágico superior"
          ],
          "correct": 2,
          "explain": "Junção gastroesofágica: Região de transição entre esôfago e estômago."
        },
        {
          "q": "Regula a passagem da faringe ao esôfago. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Mucosa esofágica",
            "Musculatura esofágica",
            "Junção gastroesofágica",
            "Esfíncter esofágico superior"
          ],
          "correct": 3,
          "explain": "Esfíncter esofágico superior: Regula a passagem da faringe ao esôfago."
        },
        {
          "q": "Qual descrição corresponde a Mucosa esofágica?",
          "answers": [
            "Reveste o lúmen e resiste ao atrito do bolo alimentar.",
            "Propulsiona o bolo por movimentos coordenados.",
            "Região de transição entre esôfago e estômago.",
            "Regula a passagem da faringe ao esôfago."
          ],
          "correct": 0,
          "explain": "Reveste o lúmen e resiste ao atrito do bolo alimentar."
        },
        {
          "q": "Qual descrição corresponde a Musculatura esofágica?",
          "answers": [
            "Reveste o lúmen e resiste ao atrito do bolo alimentar.",
            "Propulsiona o bolo por movimentos coordenados.",
            "Região de transição entre esôfago e estômago.",
            "Regula a passagem da faringe ao esôfago."
          ],
          "correct": 1,
          "explain": "Propulsiona o bolo por movimentos coordenados."
        }
      ]
    },
    "estomago": {
      "title": "Estômago",
      "intro": "Explore estômago por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 61,
          "file": "03-estomago-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Estômago externo com regiões e curvaturas.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Cárdia",
              "description": "Região gástrica adjacente à entrada esofágica.",
              "x": null,
              "y": null
            },
            {
              "name": "Fundo gástrico",
              "description": "Porção superior do estômago.",
              "x": null,
              "y": null
            },
            {
              "name": "Pregas gástricas",
              "description": "Permitem acomodação da expansão da mucosa.",
              "x": null,
              "y": null
            },
            {
              "name": "Piloro",
              "description": "Regula a passagem do conteúdo para o duodeno.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 62,
          "file": "03-estomago-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Cárdia, fundo, corpo e piloro.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Cárdia",
              "description": "Região gástrica adjacente à entrada esofágica.",
              "x": null,
              "y": null
            },
            {
              "name": "Fundo gástrico",
              "description": "Porção superior do estômago.",
              "x": null,
              "y": null
            },
            {
              "name": "Pregas gástricas",
              "description": "Permitem acomodação da expansão da mucosa.",
              "x": null,
              "y": null
            },
            {
              "name": "Piloro",
              "description": "Regula a passagem do conteúdo para o duodeno.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 63,
          "file": "03-estomago-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte interno com pregas gástricas.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Cárdia",
              "description": "Região gástrica adjacente à entrada esofágica.",
              "x": null,
              "y": null
            },
            {
              "name": "Fundo gástrico",
              "description": "Porção superior do estômago.",
              "x": null,
              "y": null
            },
            {
              "name": "Pregas gástricas",
              "description": "Permitem acomodação da expansão da mucosa.",
              "x": null,
              "y": null
            },
            {
              "name": "Piloro",
              "description": "Regula a passagem do conteúdo para o duodeno.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 64,
          "file": "03-estomago-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Parede gástrica em detalhe e camadas musculares.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Cárdia",
              "description": "Região gástrica adjacente à entrada esofágica.",
              "x": null,
              "y": null
            },
            {
              "name": "Fundo gástrico",
              "description": "Porção superior do estômago.",
              "x": null,
              "y": null
            },
            {
              "name": "Pregas gástricas",
              "description": "Permitem acomodação da expansão da mucosa.",
              "x": null,
              "y": null
            },
            {
              "name": "Piloro",
              "description": "Regula a passagem do conteúdo para o duodeno.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Região gástrica adjacente à entrada esofágica. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Cárdia",
            "Fundo gástrico",
            "Pregas gástricas",
            "Piloro"
          ],
          "correct": 0,
          "explain": "Cárdia: Região gástrica adjacente à entrada esofágica."
        },
        {
          "q": "Porção superior do estômago. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Cárdia",
            "Fundo gástrico",
            "Pregas gástricas",
            "Piloro"
          ],
          "correct": 1,
          "explain": "Fundo gástrico: Porção superior do estômago."
        },
        {
          "q": "Permitem acomodação da expansão da mucosa. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Cárdia",
            "Fundo gástrico",
            "Pregas gástricas",
            "Piloro"
          ],
          "correct": 2,
          "explain": "Pregas gástricas: Permitem acomodação da expansão da mucosa."
        },
        {
          "q": "Regula a passagem do conteúdo para o duodeno. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Cárdia",
            "Fundo gástrico",
            "Pregas gástricas",
            "Piloro"
          ],
          "correct": 3,
          "explain": "Piloro: Regula a passagem do conteúdo para o duodeno."
        },
        {
          "q": "Qual descrição corresponde a Cárdia?",
          "answers": [
            "Região gástrica adjacente à entrada esofágica.",
            "Porção superior do estômago.",
            "Permitem acomodação da expansão da mucosa.",
            "Regula a passagem do conteúdo para o duodeno."
          ],
          "correct": 0,
          "explain": "Região gástrica adjacente à entrada esofágica."
        },
        {
          "q": "Qual descrição corresponde a Fundo gástrico?",
          "answers": [
            "Região gástrica adjacente à entrada esofágica.",
            "Porção superior do estômago.",
            "Permitem acomodação da expansão da mucosa.",
            "Regula a passagem do conteúdo para o duodeno."
          ],
          "correct": 1,
          "explain": "Porção superior do estômago."
        }
      ]
    },
    "figado": {
      "title": "Fígado",
      "intro": "Explore fígado por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 65,
          "file": "04-figado-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Fígado em vista anterior com lobos.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Veia porta hepática",
              "description": "Conduz sangue de grande parte do tubo digestivo ao fígado.",
              "x": null,
              "y": null
            },
            {
              "name": "Artéria hepática",
              "description": "Fornece suprimento arterial ao fígado.",
              "x": null,
              "y": null
            },
            {
              "name": "Sinusoides hepáticos",
              "description": "Conduzem sangue entre placas de hepatócitos.",
              "x": null,
              "y": null
            },
            {
              "name": "Ductos biliares",
              "description": "Transportam bile produzida pelos hepatócitos.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 66,
          "file": "04-figado-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Face visceral com hilo e vesícula.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Veia porta hepática",
              "description": "Conduz sangue de grande parte do tubo digestivo ao fígado.",
              "x": null,
              "y": null
            },
            {
              "name": "Artéria hepática",
              "description": "Fornece suprimento arterial ao fígado.",
              "x": null,
              "y": null
            },
            {
              "name": "Sinusoides hepáticos",
              "description": "Conduzem sangue entre placas de hepatócitos.",
              "x": null,
              "y": null
            },
            {
              "name": "Ductos biliares",
              "description": "Transportam bile produzida pelos hepatócitos.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 67,
          "file": "04-figado-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte mostrando distribuição portal e venosa.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Veia porta hepática",
              "description": "Conduz sangue de grande parte do tubo digestivo ao fígado.",
              "x": null,
              "y": null
            },
            {
              "name": "Artéria hepática",
              "description": "Fornece suprimento arterial ao fígado.",
              "x": null,
              "y": null
            },
            {
              "name": "Sinusoides hepáticos",
              "description": "Conduzem sangue entre placas de hepatócitos.",
              "x": null,
              "y": null
            },
            {
              "name": "Ductos biliares",
              "description": "Transportam bile produzida pelos hepatócitos.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 68,
          "file": "04-figado-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Lóbulo hepático com sinusoides e tríades portais.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Veia porta hepática",
              "description": "Conduz sangue de grande parte do tubo digestivo ao fígado.",
              "x": null,
              "y": null
            },
            {
              "name": "Artéria hepática",
              "description": "Fornece suprimento arterial ao fígado.",
              "x": null,
              "y": null
            },
            {
              "name": "Sinusoides hepáticos",
              "description": "Conduzem sangue entre placas de hepatócitos.",
              "x": null,
              "y": null
            },
            {
              "name": "Ductos biliares",
              "description": "Transportam bile produzida pelos hepatócitos.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Conduz sangue de grande parte do tubo digestivo ao fígado. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Veia porta hepática",
            "Artéria hepática",
            "Sinusoides hepáticos",
            "Ductos biliares"
          ],
          "correct": 0,
          "explain": "Veia porta hepática: Conduz sangue de grande parte do tubo digestivo ao fígado."
        },
        {
          "q": "Fornece suprimento arterial ao fígado. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Veia porta hepática",
            "Artéria hepática",
            "Sinusoides hepáticos",
            "Ductos biliares"
          ],
          "correct": 1,
          "explain": "Artéria hepática: Fornece suprimento arterial ao fígado."
        },
        {
          "q": "Conduzem sangue entre placas de hepatócitos. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Veia porta hepática",
            "Artéria hepática",
            "Sinusoides hepáticos",
            "Ductos biliares"
          ],
          "correct": 2,
          "explain": "Sinusoides hepáticos: Conduzem sangue entre placas de hepatócitos."
        },
        {
          "q": "Transportam bile produzida pelos hepatócitos. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Veia porta hepática",
            "Artéria hepática",
            "Sinusoides hepáticos",
            "Ductos biliares"
          ],
          "correct": 3,
          "explain": "Ductos biliares: Transportam bile produzida pelos hepatócitos."
        },
        {
          "q": "Qual descrição corresponde a Veia porta hepática?",
          "answers": [
            "Conduz sangue de grande parte do tubo digestivo ao fígado.",
            "Fornece suprimento arterial ao fígado.",
            "Conduzem sangue entre placas de hepatócitos.",
            "Transportam bile produzida pelos hepatócitos."
          ],
          "correct": 0,
          "explain": "Conduz sangue de grande parte do tubo digestivo ao fígado."
        },
        {
          "q": "Qual descrição corresponde a Artéria hepática?",
          "answers": [
            "Conduz sangue de grande parte do tubo digestivo ao fígado.",
            "Fornece suprimento arterial ao fígado.",
            "Conduzem sangue entre placas de hepatócitos.",
            "Transportam bile produzida pelos hepatócitos."
          ],
          "correct": 1,
          "explain": "Fornece suprimento arterial ao fígado."
        }
      ]
    },
    "vesicula": {
      "title": "Vesícula",
      "intro": "Explore vesícula por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 69,
          "file": "05-vesicula-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Vesícula biliar e vias biliares extra-hepáticas.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Fundo da vesícula",
              "description": "Extremidade arredondada do reservatório biliar.",
              "x": null,
              "y": null
            },
            {
              "name": "Corpo da vesícula",
              "description": "Região principal de armazenamento e concentração de bile.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto cístico",
              "description": "Conecta a vesícula às vias biliares extra-hepáticas.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto colédoco",
              "description": "Conduz bile em direção ao duodeno.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 70,
          "file": "05-vesicula-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Fundo, corpo e colo da vesícula.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Fundo da vesícula",
              "description": "Extremidade arredondada do reservatório biliar.",
              "x": null,
              "y": null
            },
            {
              "name": "Corpo da vesícula",
              "description": "Região principal de armazenamento e concentração de bile.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto cístico",
              "description": "Conecta a vesícula às vias biliares extra-hepáticas.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto colédoco",
              "description": "Conduz bile em direção ao duodeno.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 71,
          "file": "05-vesicula-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte da parede e mucosa vesicular.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Fundo da vesícula",
              "description": "Extremidade arredondada do reservatório biliar.",
              "x": null,
              "y": null
            },
            {
              "name": "Corpo da vesícula",
              "description": "Região principal de armazenamento e concentração de bile.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto cístico",
              "description": "Conecta a vesícula às vias biliares extra-hepáticas.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto colédoco",
              "description": "Conduz bile em direção ao duodeno.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 72,
          "file": "05-vesicula-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Ducto cístico, hepático comum e colédoco em contexto.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Fundo da vesícula",
              "description": "Extremidade arredondada do reservatório biliar.",
              "x": null,
              "y": null
            },
            {
              "name": "Corpo da vesícula",
              "description": "Região principal de armazenamento e concentração de bile.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto cístico",
              "description": "Conecta a vesícula às vias biliares extra-hepáticas.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto colédoco",
              "description": "Conduz bile em direção ao duodeno.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Extremidade arredondada do reservatório biliar. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Fundo da vesícula",
            "Corpo da vesícula",
            "Ducto cístico",
            "Ducto colédoco"
          ],
          "correct": 0,
          "explain": "Fundo da vesícula: Extremidade arredondada do reservatório biliar."
        },
        {
          "q": "Região principal de armazenamento e concentração de bile. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Fundo da vesícula",
            "Corpo da vesícula",
            "Ducto cístico",
            "Ducto colédoco"
          ],
          "correct": 1,
          "explain": "Corpo da vesícula: Região principal de armazenamento e concentração de bile."
        },
        {
          "q": "Conecta a vesícula às vias biliares extra-hepáticas. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Fundo da vesícula",
            "Corpo da vesícula",
            "Ducto cístico",
            "Ducto colédoco"
          ],
          "correct": 2,
          "explain": "Ducto cístico: Conecta a vesícula às vias biliares extra-hepáticas."
        },
        {
          "q": "Conduz bile em direção ao duodeno. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Fundo da vesícula",
            "Corpo da vesícula",
            "Ducto cístico",
            "Ducto colédoco"
          ],
          "correct": 3,
          "explain": "Ducto colédoco: Conduz bile em direção ao duodeno."
        },
        {
          "q": "Qual descrição corresponde a Fundo da vesícula?",
          "answers": [
            "Extremidade arredondada do reservatório biliar.",
            "Região principal de armazenamento e concentração de bile.",
            "Conecta a vesícula às vias biliares extra-hepáticas.",
            "Conduz bile em direção ao duodeno."
          ],
          "correct": 0,
          "explain": "Extremidade arredondada do reservatório biliar."
        },
        {
          "q": "Qual descrição corresponde a Corpo da vesícula?",
          "answers": [
            "Extremidade arredondada do reservatório biliar.",
            "Região principal de armazenamento e concentração de bile.",
            "Conecta a vesícula às vias biliares extra-hepáticas.",
            "Conduz bile em direção ao duodeno."
          ],
          "correct": 1,
          "explain": "Região principal de armazenamento e concentração de bile."
        }
      ]
    },
    "pancreas": {
      "title": "Pâncreas",
      "intro": "Explore pâncreas por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 73,
          "file": "06-pancreas-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Pâncreas com cabeça, corpo e cauda junto ao duodeno.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Cabeça pancreática",
              "description": "Situa-se junto à concavidade duodenal.",
              "x": null,
              "y": null
            },
            {
              "name": "Cauda pancreática",
              "description": "Estende-se em direção ao baço.",
              "x": null,
              "y": null
            },
            {
              "name": "Ácinos pancreáticos",
              "description": "Produzem enzimas digestivas.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto pancreático",
              "description": "Conduz secreções exócrinas ao duodeno.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 74,
          "file": "06-pancreas-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Ducto pancreático e desembocadura duodenal.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Cabeça pancreática",
              "description": "Situa-se junto à concavidade duodenal.",
              "x": null,
              "y": null
            },
            {
              "name": "Cauda pancreática",
              "description": "Estende-se em direção ao baço.",
              "x": null,
              "y": null
            },
            {
              "name": "Ácinos pancreáticos",
              "description": "Produzem enzimas digestivas.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto pancreático",
              "description": "Conduz secreções exócrinas ao duodeno.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 75,
          "file": "06-pancreas-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte de parênquima com ácinos e ilhotas.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Cabeça pancreática",
              "description": "Situa-se junto à concavidade duodenal.",
              "x": null,
              "y": null
            },
            {
              "name": "Cauda pancreática",
              "description": "Estende-se em direção ao baço.",
              "x": null,
              "y": null
            },
            {
              "name": "Ácinos pancreáticos",
              "description": "Produzem enzimas digestivas.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto pancreático",
              "description": "Conduz secreções exócrinas ao duodeno.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 76,
          "file": "06-pancreas-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Relação com duodeno, baço e vasos esplênicos.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Cabeça pancreática",
              "description": "Situa-se junto à concavidade duodenal.",
              "x": null,
              "y": null
            },
            {
              "name": "Cauda pancreática",
              "description": "Estende-se em direção ao baço.",
              "x": null,
              "y": null
            },
            {
              "name": "Ácinos pancreáticos",
              "description": "Produzem enzimas digestivas.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto pancreático",
              "description": "Conduz secreções exócrinas ao duodeno.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Situa-se junto à concavidade duodenal. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Cabeça pancreática",
            "Cauda pancreática",
            "Ácinos pancreáticos",
            "Ducto pancreático"
          ],
          "correct": 0,
          "explain": "Cabeça pancreática: Situa-se junto à concavidade duodenal."
        },
        {
          "q": "Estende-se em direção ao baço. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Cabeça pancreática",
            "Cauda pancreática",
            "Ácinos pancreáticos",
            "Ducto pancreático"
          ],
          "correct": 1,
          "explain": "Cauda pancreática: Estende-se em direção ao baço."
        },
        {
          "q": "Produzem enzimas digestivas. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Cabeça pancreática",
            "Cauda pancreática",
            "Ácinos pancreáticos",
            "Ducto pancreático"
          ],
          "correct": 2,
          "explain": "Ácinos pancreáticos: Produzem enzimas digestivas."
        },
        {
          "q": "Conduz secreções exócrinas ao duodeno. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Cabeça pancreática",
            "Cauda pancreática",
            "Ácinos pancreáticos",
            "Ducto pancreático"
          ],
          "correct": 3,
          "explain": "Ducto pancreático: Conduz secreções exócrinas ao duodeno."
        },
        {
          "q": "Qual descrição corresponde a Cabeça pancreática?",
          "answers": [
            "Situa-se junto à concavidade duodenal.",
            "Estende-se em direção ao baço.",
            "Produzem enzimas digestivas.",
            "Conduz secreções exócrinas ao duodeno."
          ],
          "correct": 0,
          "explain": "Situa-se junto à concavidade duodenal."
        },
        {
          "q": "Qual descrição corresponde a Cauda pancreática?",
          "answers": [
            "Situa-se junto à concavidade duodenal.",
            "Estende-se em direção ao baço.",
            "Produzem enzimas digestivas.",
            "Conduz secreções exócrinas ao duodeno."
          ],
          "correct": 1,
          "explain": "Estende-se em direção ao baço."
        }
      ]
    },
    "intestino-delgado": {
      "title": "Intestino delgado",
      "intro": "Explore intestino delgado por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 77,
          "file": "07-intestino-delgado-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Duodeno, jejuno e íleo em contexto abdominal.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Duodeno",
              "description": "Recebe quimo gástrico e secreções biliares e pancreáticas.",
              "x": null,
              "y": null
            },
            {
              "name": "Jejuno",
              "description": "Apresenta pregas circulares frequentemente desenvolvidas.",
              "x": null,
              "y": null
            },
            {
              "name": "Íleo",
              "description": "Porção distal do intestino delgado, com agregados linfoides característicos.",
              "x": null,
              "y": null
            },
            {
              "name": "Vilosidades intestinais",
              "description": "Ampliam superfície de absorção.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 78,
          "file": "07-intestino-delgado-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Duodeno e papila maior.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Duodeno",
              "description": "Recebe quimo gástrico e secreções biliares e pancreáticas.",
              "x": null,
              "y": null
            },
            {
              "name": "Jejuno",
              "description": "Apresenta pregas circulares frequentemente desenvolvidas.",
              "x": null,
              "y": null
            },
            {
              "name": "Íleo",
              "description": "Porção distal do intestino delgado, com agregados linfoides característicos.",
              "x": null,
              "y": null
            },
            {
              "name": "Vilosidades intestinais",
              "description": "Ampliam superfície de absorção.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 79,
          "file": "07-intestino-delgado-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte da parede com pregas circulares.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Duodeno",
              "description": "Recebe quimo gástrico e secreções biliares e pancreáticas.",
              "x": null,
              "y": null
            },
            {
              "name": "Jejuno",
              "description": "Apresenta pregas circulares frequentemente desenvolvidas.",
              "x": null,
              "y": null
            },
            {
              "name": "Íleo",
              "description": "Porção distal do intestino delgado, com agregados linfoides característicos.",
              "x": null,
              "y": null
            },
            {
              "name": "Vilosidades intestinais",
              "description": "Ampliam superfície de absorção.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 80,
          "file": "07-intestino-delgado-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Vilosidades e criptas intestinais em detalhe.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Duodeno",
              "description": "Recebe quimo gástrico e secreções biliares e pancreáticas.",
              "x": null,
              "y": null
            },
            {
              "name": "Jejuno",
              "description": "Apresenta pregas circulares frequentemente desenvolvidas.",
              "x": null,
              "y": null
            },
            {
              "name": "Íleo",
              "description": "Porção distal do intestino delgado, com agregados linfoides característicos.",
              "x": null,
              "y": null
            },
            {
              "name": "Vilosidades intestinais",
              "description": "Ampliam superfície de absorção.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Recebe quimo gástrico e secreções biliares e pancreáticas. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Duodeno",
            "Jejuno",
            "Íleo",
            "Vilosidades intestinais"
          ],
          "correct": 0,
          "explain": "Duodeno: Recebe quimo gástrico e secreções biliares e pancreáticas."
        },
        {
          "q": "Apresenta pregas circulares frequentemente desenvolvidas. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Duodeno",
            "Jejuno",
            "Íleo",
            "Vilosidades intestinais"
          ],
          "correct": 1,
          "explain": "Jejuno: Apresenta pregas circulares frequentemente desenvolvidas."
        },
        {
          "q": "Porção distal do intestino delgado, com agregados linfoides característicos. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Duodeno",
            "Jejuno",
            "Íleo",
            "Vilosidades intestinais"
          ],
          "correct": 2,
          "explain": "Íleo: Porção distal do intestino delgado, com agregados linfoides característicos."
        },
        {
          "q": "Ampliam superfície de absorção. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Duodeno",
            "Jejuno",
            "Íleo",
            "Vilosidades intestinais"
          ],
          "correct": 3,
          "explain": "Vilosidades intestinais: Ampliam superfície de absorção."
        },
        {
          "q": "Qual descrição corresponde a Duodeno?",
          "answers": [
            "Recebe quimo gástrico e secreções biliares e pancreáticas.",
            "Apresenta pregas circulares frequentemente desenvolvidas.",
            "Porção distal do intestino delgado, com agregados linfoides característicos.",
            "Ampliam superfície de absorção."
          ],
          "correct": 0,
          "explain": "Recebe quimo gástrico e secreções biliares e pancreáticas."
        },
        {
          "q": "Qual descrição corresponde a Jejuno?",
          "answers": [
            "Recebe quimo gástrico e secreções biliares e pancreáticas.",
            "Apresenta pregas circulares frequentemente desenvolvidas.",
            "Porção distal do intestino delgado, com agregados linfoides característicos.",
            "Ampliam superfície de absorção."
          ],
          "correct": 1,
          "explain": "Apresenta pregas circulares frequentemente desenvolvidas."
        }
      ]
    },
    "intestino-grosso": {
      "title": "Intestino grosso",
      "intro": "Explore intestino grosso por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 81,
          "file": "08-intestino-grosso-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Ceco, cólons ascendente, transverso, descendente, sigmoide e reto.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Ceco",
              "description": "Recebe conteúdo do íleo na região ileocecal.",
              "x": null,
              "y": null
            },
            {
              "name": "Cólon",
              "description": "Participa da absorção de água e eletrólitos.",
              "x": null,
              "y": null
            },
            {
              "name": "Haustrações",
              "description": "Saculações características de segmentos do cólon.",
              "x": null,
              "y": null
            },
            {
              "name": "Reto",
              "description": "Segmento terminal antes do canal anal.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 82,
          "file": "08-intestino-grosso-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Ceco e apêndice vermiforme.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Ceco",
              "description": "Recebe conteúdo do íleo na região ileocecal.",
              "x": null,
              "y": null
            },
            {
              "name": "Cólon",
              "description": "Participa da absorção de água e eletrólitos.",
              "x": null,
              "y": null
            },
            {
              "name": "Haustrações",
              "description": "Saculações características de segmentos do cólon.",
              "x": null,
              "y": null
            },
            {
              "name": "Reto",
              "description": "Segmento terminal antes do canal anal.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 83,
          "file": "08-intestino-grosso-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte da parede colônica com criptas e sem vilosidades.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Ceco",
              "description": "Recebe conteúdo do íleo na região ileocecal.",
              "x": null,
              "y": null
            },
            {
              "name": "Cólon",
              "description": "Participa da absorção de água e eletrólitos.",
              "x": null,
              "y": null
            },
            {
              "name": "Haustrações",
              "description": "Saculações características de segmentos do cólon.",
              "x": null,
              "y": null
            },
            {
              "name": "Reto",
              "description": "Segmento terminal antes do canal anal.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 84,
          "file": "08-intestino-grosso-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Haustra, tênias e apêndices epiploicos.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Ceco",
              "description": "Recebe conteúdo do íleo na região ileocecal.",
              "x": null,
              "y": null
            },
            {
              "name": "Cólon",
              "description": "Participa da absorção de água e eletrólitos.",
              "x": null,
              "y": null
            },
            {
              "name": "Haustrações",
              "description": "Saculações características de segmentos do cólon.",
              "x": null,
              "y": null
            },
            {
              "name": "Reto",
              "description": "Segmento terminal antes do canal anal.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Recebe conteúdo do íleo na região ileocecal. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Ceco",
            "Cólon",
            "Haustrações",
            "Reto"
          ],
          "correct": 0,
          "explain": "Ceco: Recebe conteúdo do íleo na região ileocecal."
        },
        {
          "q": "Participa da absorção de água e eletrólitos. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Ceco",
            "Cólon",
            "Haustrações",
            "Reto"
          ],
          "correct": 1,
          "explain": "Cólon: Participa da absorção de água e eletrólitos."
        },
        {
          "q": "Saculações características de segmentos do cólon. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Ceco",
            "Cólon",
            "Haustrações",
            "Reto"
          ],
          "correct": 2,
          "explain": "Haustrações: Saculações características de segmentos do cólon."
        },
        {
          "q": "Segmento terminal antes do canal anal. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Ceco",
            "Cólon",
            "Haustrações",
            "Reto"
          ],
          "correct": 3,
          "explain": "Reto: Segmento terminal antes do canal anal."
        },
        {
          "q": "Qual descrição corresponde a Ceco?",
          "answers": [
            "Recebe conteúdo do íleo na região ileocecal.",
            "Participa da absorção de água e eletrólitos.",
            "Saculações características de segmentos do cólon.",
            "Segmento terminal antes do canal anal."
          ],
          "correct": 0,
          "explain": "Recebe conteúdo do íleo na região ileocecal."
        },
        {
          "q": "Qual descrição corresponde a Cólon?",
          "answers": [
            "Recebe conteúdo do íleo na região ileocecal.",
            "Participa da absorção de água e eletrólitos.",
            "Saculações características de segmentos do cólon.",
            "Segmento terminal antes do canal anal."
          ],
          "correct": 1,
          "explain": "Participa da absorção de água e eletrólitos."
        }
      ]
    }
  },
  "urinario": {
    "rins": {
      "title": "Rins",
      "intro": "Explore rins por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 85,
          "file": "01-rins-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Rins, vasos renais e ureteres proximais.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Córtex renal",
              "description": "Contém corpúsculos renais e partes tubulares.",
              "x": null,
              "y": null
            },
            {
              "name": "Medula renal",
              "description": "Contém pirâmides, alças e ductos coletores.",
              "x": null,
              "y": null
            },
            {
              "name": "Cálices renais",
              "description": "Recebem urina das papilas.",
              "x": null,
              "y": null
            },
            {
              "name": "Pelve renal",
              "description": "Conduz a urina coletada ao ureter.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 86,
          "file": "01-rins-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Face medial com hilo renal.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Córtex renal",
              "description": "Contém corpúsculos renais e partes tubulares.",
              "x": null,
              "y": null
            },
            {
              "name": "Medula renal",
              "description": "Contém pirâmides, alças e ductos coletores.",
              "x": null,
              "y": null
            },
            {
              "name": "Cálices renais",
              "description": "Recebem urina das papilas.",
              "x": null,
              "y": null
            },
            {
              "name": "Pelve renal",
              "description": "Conduz a urina coletada ao ureter.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 87,
          "file": "01-rins-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte coronal com córtex, medula, cálices e pelve.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Córtex renal",
              "description": "Contém corpúsculos renais e partes tubulares.",
              "x": null,
              "y": null
            },
            {
              "name": "Medula renal",
              "description": "Contém pirâmides, alças e ductos coletores.",
              "x": null,
              "y": null
            },
            {
              "name": "Cálices renais",
              "description": "Recebem urina das papilas.",
              "x": null,
              "y": null
            },
            {
              "name": "Pelve renal",
              "description": "Conduz a urina coletada ao ureter.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 88,
          "file": "01-rins-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Pirâmides renais e papilas em detalhe.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Córtex renal",
              "description": "Contém corpúsculos renais e partes tubulares.",
              "x": null,
              "y": null
            },
            {
              "name": "Medula renal",
              "description": "Contém pirâmides, alças e ductos coletores.",
              "x": null,
              "y": null
            },
            {
              "name": "Cálices renais",
              "description": "Recebem urina das papilas.",
              "x": null,
              "y": null
            },
            {
              "name": "Pelve renal",
              "description": "Conduz a urina coletada ao ureter.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Contém corpúsculos renais e partes tubulares. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Córtex renal",
            "Medula renal",
            "Cálices renais",
            "Pelve renal"
          ],
          "correct": 0,
          "explain": "Córtex renal: Contém corpúsculos renais e partes tubulares."
        },
        {
          "q": "Contém pirâmides, alças e ductos coletores. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Córtex renal",
            "Medula renal",
            "Cálices renais",
            "Pelve renal"
          ],
          "correct": 1,
          "explain": "Medula renal: Contém pirâmides, alças e ductos coletores."
        },
        {
          "q": "Recebem urina das papilas. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Córtex renal",
            "Medula renal",
            "Cálices renais",
            "Pelve renal"
          ],
          "correct": 2,
          "explain": "Cálices renais: Recebem urina das papilas."
        },
        {
          "q": "Conduz a urina coletada ao ureter. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Córtex renal",
            "Medula renal",
            "Cálices renais",
            "Pelve renal"
          ],
          "correct": 3,
          "explain": "Pelve renal: Conduz a urina coletada ao ureter."
        },
        {
          "q": "Qual descrição corresponde a Córtex renal?",
          "answers": [
            "Contém corpúsculos renais e partes tubulares.",
            "Contém pirâmides, alças e ductos coletores.",
            "Recebem urina das papilas.",
            "Conduz a urina coletada ao ureter."
          ],
          "correct": 0,
          "explain": "Contém corpúsculos renais e partes tubulares."
        },
        {
          "q": "Qual descrição corresponde a Medula renal?",
          "answers": [
            "Contém corpúsculos renais e partes tubulares.",
            "Contém pirâmides, alças e ductos coletores.",
            "Recebem urina das papilas.",
            "Conduz a urina coletada ao ureter."
          ],
          "correct": 1,
          "explain": "Contém pirâmides, alças e ductos coletores."
        }
      ]
    },
    "nefrons": {
      "title": "Néfrons",
      "intro": "Explore néfrons por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 89,
          "file": "02-nefrons-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Néfron completo com corpúsculo, túbulos e alça.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Glomérulo",
              "description": "Rede capilar onde ocorre a filtração inicial.",
              "x": null,
              "y": null
            },
            {
              "name": "Cápsula glomerular",
              "description": "Recebe o filtrado glomerular.",
              "x": null,
              "y": null
            },
            {
              "name": "Túbulo proximal",
              "description": "Reabsorve grande parte do filtrado.",
              "x": null,
              "y": null
            },
            {
              "name": "Alça de Henle",
              "description": "Contribui para o gradiente osmótico medular.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 90,
          "file": "02-nefrons-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Glomérulo e cápsula de Bowman.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Glomérulo",
              "description": "Rede capilar onde ocorre a filtração inicial.",
              "x": null,
              "y": null
            },
            {
              "name": "Cápsula glomerular",
              "description": "Recebe o filtrado glomerular.",
              "x": null,
              "y": null
            },
            {
              "name": "Túbulo proximal",
              "description": "Reabsorve grande parte do filtrado.",
              "x": null,
              "y": null
            },
            {
              "name": "Alça de Henle",
              "description": "Contribui para o gradiente osmótico medular.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 91,
          "file": "02-nefrons-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Alça de Henle e vasos retos.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Glomérulo",
              "description": "Rede capilar onde ocorre a filtração inicial.",
              "x": null,
              "y": null
            },
            {
              "name": "Cápsula glomerular",
              "description": "Recebe o filtrado glomerular.",
              "x": null,
              "y": null
            },
            {
              "name": "Túbulo proximal",
              "description": "Reabsorve grande parte do filtrado.",
              "x": null,
              "y": null
            },
            {
              "name": "Alça de Henle",
              "description": "Contribui para o gradiente osmótico medular.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 92,
          "file": "02-nefrons-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Túbulo distal e ducto coletor.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Glomérulo",
              "description": "Rede capilar onde ocorre a filtração inicial.",
              "x": null,
              "y": null
            },
            {
              "name": "Cápsula glomerular",
              "description": "Recebe o filtrado glomerular.",
              "x": null,
              "y": null
            },
            {
              "name": "Túbulo proximal",
              "description": "Reabsorve grande parte do filtrado.",
              "x": null,
              "y": null
            },
            {
              "name": "Alça de Henle",
              "description": "Contribui para o gradiente osmótico medular.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Rede capilar onde ocorre a filtração inicial. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Glomérulo",
            "Cápsula glomerular",
            "Túbulo proximal",
            "Alça de Henle"
          ],
          "correct": 0,
          "explain": "Glomérulo: Rede capilar onde ocorre a filtração inicial."
        },
        {
          "q": "Recebe o filtrado glomerular. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Glomérulo",
            "Cápsula glomerular",
            "Túbulo proximal",
            "Alça de Henle"
          ],
          "correct": 1,
          "explain": "Cápsula glomerular: Recebe o filtrado glomerular."
        },
        {
          "q": "Reabsorve grande parte do filtrado. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Glomérulo",
            "Cápsula glomerular",
            "Túbulo proximal",
            "Alça de Henle"
          ],
          "correct": 2,
          "explain": "Túbulo proximal: Reabsorve grande parte do filtrado."
        },
        {
          "q": "Contribui para o gradiente osmótico medular. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Glomérulo",
            "Cápsula glomerular",
            "Túbulo proximal",
            "Alça de Henle"
          ],
          "correct": 3,
          "explain": "Alça de Henle: Contribui para o gradiente osmótico medular."
        },
        {
          "q": "Qual descrição corresponde a Glomérulo?",
          "answers": [
            "Rede capilar onde ocorre a filtração inicial.",
            "Recebe o filtrado glomerular.",
            "Reabsorve grande parte do filtrado.",
            "Contribui para o gradiente osmótico medular."
          ],
          "correct": 0,
          "explain": "Rede capilar onde ocorre a filtração inicial."
        },
        {
          "q": "Qual descrição corresponde a Cápsula glomerular?",
          "answers": [
            "Rede capilar onde ocorre a filtração inicial.",
            "Recebe o filtrado glomerular.",
            "Reabsorve grande parte do filtrado.",
            "Contribui para o gradiente osmótico medular."
          ],
          "correct": 1,
          "explain": "Recebe o filtrado glomerular."
        }
      ]
    },
    "ureteres": {
      "title": "Ureteres",
      "intro": "Explore ureteres por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 93,
          "file": "03-ureteres-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Dois ureteres da pelve renal até bexiga.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Ureter",
              "description": "Conduz urina da pelve renal à bexiga.",
              "x": null,
              "y": null
            },
            {
              "name": "Urotélio",
              "description": "Reveste as vias urinárias e permite distensão.",
              "x": null,
              "y": null
            },
            {
              "name": "Musculatura lisa ureteral",
              "description": "Produz movimentos peristálticos.",
              "x": null,
              "y": null
            },
            {
              "name": "Junção ureterovesical",
              "description": "Entrada oblíqua na bexiga que ajuda a limitar refluxo.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 94,
          "file": "03-ureteres-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Ureter proximal e junção ureteropélvica.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Ureter",
              "description": "Conduz urina da pelve renal à bexiga.",
              "x": null,
              "y": null
            },
            {
              "name": "Urotélio",
              "description": "Reveste as vias urinárias e permite distensão.",
              "x": null,
              "y": null
            },
            {
              "name": "Musculatura lisa ureteral",
              "description": "Produz movimentos peristálticos.",
              "x": null,
              "y": null
            },
            {
              "name": "Junção ureterovesical",
              "description": "Entrada oblíqua na bexiga que ajuda a limitar refluxo.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 95,
          "file": "03-ureteres-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte da parede ureteral com urotélio.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Ureter",
              "description": "Conduz urina da pelve renal à bexiga.",
              "x": null,
              "y": null
            },
            {
              "name": "Urotélio",
              "description": "Reveste as vias urinárias e permite distensão.",
              "x": null,
              "y": null
            },
            {
              "name": "Musculatura lisa ureteral",
              "description": "Produz movimentos peristálticos.",
              "x": null,
              "y": null
            },
            {
              "name": "Junção ureterovesical",
              "description": "Entrada oblíqua na bexiga que ajuda a limitar refluxo.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 96,
          "file": "03-ureteres-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Junção ureterovesical oblíqua.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Ureter",
              "description": "Conduz urina da pelve renal à bexiga.",
              "x": null,
              "y": null
            },
            {
              "name": "Urotélio",
              "description": "Reveste as vias urinárias e permite distensão.",
              "x": null,
              "y": null
            },
            {
              "name": "Musculatura lisa ureteral",
              "description": "Produz movimentos peristálticos.",
              "x": null,
              "y": null
            },
            {
              "name": "Junção ureterovesical",
              "description": "Entrada oblíqua na bexiga que ajuda a limitar refluxo.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Conduz urina da pelve renal à bexiga. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Ureter",
            "Urotélio",
            "Musculatura lisa ureteral",
            "Junção ureterovesical"
          ],
          "correct": 0,
          "explain": "Ureter: Conduz urina da pelve renal à bexiga."
        },
        {
          "q": "Reveste as vias urinárias e permite distensão. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Ureter",
            "Urotélio",
            "Musculatura lisa ureteral",
            "Junção ureterovesical"
          ],
          "correct": 1,
          "explain": "Urotélio: Reveste as vias urinárias e permite distensão."
        },
        {
          "q": "Produz movimentos peristálticos. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Ureter",
            "Urotélio",
            "Musculatura lisa ureteral",
            "Junção ureterovesical"
          ],
          "correct": 2,
          "explain": "Musculatura lisa ureteral: Produz movimentos peristálticos."
        },
        {
          "q": "Entrada oblíqua na bexiga que ajuda a limitar refluxo. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Ureter",
            "Urotélio",
            "Musculatura lisa ureteral",
            "Junção ureterovesical"
          ],
          "correct": 3,
          "explain": "Junção ureterovesical: Entrada oblíqua na bexiga que ajuda a limitar refluxo."
        },
        {
          "q": "Qual descrição corresponde a Ureter?",
          "answers": [
            "Conduz urina da pelve renal à bexiga.",
            "Reveste as vias urinárias e permite distensão.",
            "Produz movimentos peristálticos.",
            "Entrada oblíqua na bexiga que ajuda a limitar refluxo."
          ],
          "correct": 0,
          "explain": "Conduz urina da pelve renal à bexiga."
        },
        {
          "q": "Qual descrição corresponde a Urotélio?",
          "answers": [
            "Conduz urina da pelve renal à bexiga.",
            "Reveste as vias urinárias e permite distensão.",
            "Produz movimentos peristálticos.",
            "Entrada oblíqua na bexiga que ajuda a limitar refluxo."
          ],
          "correct": 1,
          "explain": "Reveste as vias urinárias e permite distensão."
        }
      ]
    },
    "bexiga": {
      "title": "Bexiga",
      "intro": "Explore bexiga por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 97,
          "file": "04-bexiga-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Bexiga em contexto pélvico.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Detrusor",
              "description": "Musculatura lisa da parede vesical.",
              "x": null,
              "y": null
            },
            {
              "name": "Trígono vesical",
              "description": "Região delimitada pelos óstios ureterais e uretral interno.",
              "x": null,
              "y": null
            },
            {
              "name": "Urotélio vesical",
              "description": "Reveste e acomoda distensão da bexiga.",
              "x": null,
              "y": null
            },
            {
              "name": "Colo vesical",
              "description": "Região de continuidade com a uretra.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 98,
          "file": "04-bexiga-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Vista interna com trígono e óstios ureterais.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Detrusor",
              "description": "Musculatura lisa da parede vesical.",
              "x": null,
              "y": null
            },
            {
              "name": "Trígono vesical",
              "description": "Região delimitada pelos óstios ureterais e uretral interno.",
              "x": null,
              "y": null
            },
            {
              "name": "Urotélio vesical",
              "description": "Reveste e acomoda distensão da bexiga.",
              "x": null,
              "y": null
            },
            {
              "name": "Colo vesical",
              "description": "Região de continuidade com a uretra.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 99,
          "file": "04-bexiga-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte da parede com detrusor e urotélio.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Detrusor",
              "description": "Musculatura lisa da parede vesical.",
              "x": null,
              "y": null
            },
            {
              "name": "Trígono vesical",
              "description": "Região delimitada pelos óstios ureterais e uretral interno.",
              "x": null,
              "y": null
            },
            {
              "name": "Urotélio vesical",
              "description": "Reveste e acomoda distensão da bexiga.",
              "x": null,
              "y": null
            },
            {
              "name": "Colo vesical",
              "description": "Região de continuidade com a uretra.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 100,
          "file": "04-bexiga-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Colo vesical e uretra proximal.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Detrusor",
              "description": "Musculatura lisa da parede vesical.",
              "x": null,
              "y": null
            },
            {
              "name": "Trígono vesical",
              "description": "Região delimitada pelos óstios ureterais e uretral interno.",
              "x": null,
              "y": null
            },
            {
              "name": "Urotélio vesical",
              "description": "Reveste e acomoda distensão da bexiga.",
              "x": null,
              "y": null
            },
            {
              "name": "Colo vesical",
              "description": "Região de continuidade com a uretra.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Musculatura lisa da parede vesical. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Detrusor",
            "Trígono vesical",
            "Urotélio vesical",
            "Colo vesical"
          ],
          "correct": 0,
          "explain": "Detrusor: Musculatura lisa da parede vesical."
        },
        {
          "q": "Região delimitada pelos óstios ureterais e uretral interno. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Detrusor",
            "Trígono vesical",
            "Urotélio vesical",
            "Colo vesical"
          ],
          "correct": 1,
          "explain": "Trígono vesical: Região delimitada pelos óstios ureterais e uretral interno."
        },
        {
          "q": "Reveste e acomoda distensão da bexiga. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Detrusor",
            "Trígono vesical",
            "Urotélio vesical",
            "Colo vesical"
          ],
          "correct": 2,
          "explain": "Urotélio vesical: Reveste e acomoda distensão da bexiga."
        },
        {
          "q": "Região de continuidade com a uretra. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Detrusor",
            "Trígono vesical",
            "Urotélio vesical",
            "Colo vesical"
          ],
          "correct": 3,
          "explain": "Colo vesical: Região de continuidade com a uretra."
        },
        {
          "q": "Qual descrição corresponde a Detrusor?",
          "answers": [
            "Musculatura lisa da parede vesical.",
            "Região delimitada pelos óstios ureterais e uretral interno.",
            "Reveste e acomoda distensão da bexiga.",
            "Região de continuidade com a uretra."
          ],
          "correct": 0,
          "explain": "Musculatura lisa da parede vesical."
        },
        {
          "q": "Qual descrição corresponde a Trígono vesical?",
          "answers": [
            "Musculatura lisa da parede vesical.",
            "Região delimitada pelos óstios ureterais e uretral interno.",
            "Reveste e acomoda distensão da bexiga.",
            "Região de continuidade com a uretra."
          ],
          "correct": 1,
          "explain": "Região delimitada pelos óstios ureterais e uretral interno."
        }
      ]
    },
    "uretra": {
      "title": "Uretra",
      "intro": "Explore uretra por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 101,
          "file": "05-uretra-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Uretra feminina em corte sagital pélvico.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Uretra",
              "description": "Conduz urina da bexiga ao exterior.",
              "x": null,
              "y": null
            },
            {
              "name": "Esfíncter uretral externo",
              "description": "Componente muscular estriado do controle miccional.",
              "x": null,
              "y": null
            },
            {
              "name": "Óstio uretral interno",
              "description": "Abertura da bexiga para a uretra.",
              "x": null,
              "y": null
            },
            {
              "name": "Óstio uretral externo",
              "description": "Abertura terminal da uretra.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 102,
          "file": "05-uretra-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Uretra masculina e seus segmentos em corte sagital.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Uretra",
              "description": "Conduz urina da bexiga ao exterior.",
              "x": null,
              "y": null
            },
            {
              "name": "Esfíncter uretral externo",
              "description": "Componente muscular estriado do controle miccional.",
              "x": null,
              "y": null
            },
            {
              "name": "Óstio uretral interno",
              "description": "Abertura da bexiga para a uretra.",
              "x": null,
              "y": null
            },
            {
              "name": "Óstio uretral externo",
              "description": "Abertura terminal da uretra.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 103,
          "file": "05-uretra-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte transversal de parede uretral.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Uretra",
              "description": "Conduz urina da bexiga ao exterior.",
              "x": null,
              "y": null
            },
            {
              "name": "Esfíncter uretral externo",
              "description": "Componente muscular estriado do controle miccional.",
              "x": null,
              "y": null
            },
            {
              "name": "Óstio uretral interno",
              "description": "Abertura da bexiga para a uretra.",
              "x": null,
              "y": null
            },
            {
              "name": "Óstio uretral externo",
              "description": "Abertura terminal da uretra.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 104,
          "file": "05-uretra-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Esfíncteres uretrais e colo vesical.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Uretra",
              "description": "Conduz urina da bexiga ao exterior.",
              "x": null,
              "y": null
            },
            {
              "name": "Esfíncter uretral externo",
              "description": "Componente muscular estriado do controle miccional.",
              "x": null,
              "y": null
            },
            {
              "name": "Óstio uretral interno",
              "description": "Abertura da bexiga para a uretra.",
              "x": null,
              "y": null
            },
            {
              "name": "Óstio uretral externo",
              "description": "Abertura terminal da uretra.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Conduz urina da bexiga ao exterior. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Uretra",
            "Esfíncter uretral externo",
            "Óstio uretral interno",
            "Óstio uretral externo"
          ],
          "correct": 0,
          "explain": "Uretra: Conduz urina da bexiga ao exterior."
        },
        {
          "q": "Componente muscular estriado do controle miccional. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Uretra",
            "Esfíncter uretral externo",
            "Óstio uretral interno",
            "Óstio uretral externo"
          ],
          "correct": 1,
          "explain": "Esfíncter uretral externo: Componente muscular estriado do controle miccional."
        },
        {
          "q": "Abertura da bexiga para a uretra. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Uretra",
            "Esfíncter uretral externo",
            "Óstio uretral interno",
            "Óstio uretral externo"
          ],
          "correct": 2,
          "explain": "Óstio uretral interno: Abertura da bexiga para a uretra."
        },
        {
          "q": "Abertura terminal da uretra. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Uretra",
            "Esfíncter uretral externo",
            "Óstio uretral interno",
            "Óstio uretral externo"
          ],
          "correct": 3,
          "explain": "Óstio uretral externo: Abertura terminal da uretra."
        },
        {
          "q": "Qual descrição corresponde a Uretra?",
          "answers": [
            "Conduz urina da bexiga ao exterior.",
            "Componente muscular estriado do controle miccional.",
            "Abertura da bexiga para a uretra.",
            "Abertura terminal da uretra."
          ],
          "correct": 0,
          "explain": "Conduz urina da bexiga ao exterior."
        },
        {
          "q": "Qual descrição corresponde a Esfíncter uretral externo?",
          "answers": [
            "Conduz urina da bexiga ao exterior.",
            "Componente muscular estriado do controle miccional.",
            "Abertura da bexiga para a uretra.",
            "Abertura terminal da uretra."
          ],
          "correct": 1,
          "explain": "Componente muscular estriado do controle miccional."
        }
      ]
    },
    "filtracao": {
      "title": "Filtração",
      "intro": "Explore filtração por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 105,
          "file": "06-filtracao-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Corpúsculo renal e circulação glomerular.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Endotélio glomerular",
              "description": "Componente fenestrado da barreira de filtração.",
              "x": null,
              "y": null
            },
            {
              "name": "Membrana basal glomerular",
              "description": "Integra a barreira seletiva de filtração.",
              "x": null,
              "y": null
            },
            {
              "name": "Podócitos",
              "description": "Formam fendas de filtração por seus prolongamentos.",
              "x": null,
              "y": null
            },
            {
              "name": "Espaço capsular",
              "description": "Recebe o ultrafiltrado.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 106,
          "file": "06-filtracao-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Capilares glomerulares e arteríolas aferente/eferente.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Endotélio glomerular",
              "description": "Componente fenestrado da barreira de filtração.",
              "x": null,
              "y": null
            },
            {
              "name": "Membrana basal glomerular",
              "description": "Integra a barreira seletiva de filtração.",
              "x": null,
              "y": null
            },
            {
              "name": "Podócitos",
              "description": "Formam fendas de filtração por seus prolongamentos.",
              "x": null,
              "y": null
            },
            {
              "name": "Espaço capsular",
              "description": "Recebe o ultrafiltrado.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 107,
          "file": "06-filtracao-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Barreira de filtração com endotélio, membrana basal e podócitos.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Endotélio glomerular",
              "description": "Componente fenestrado da barreira de filtração.",
              "x": null,
              "y": null
            },
            {
              "name": "Membrana basal glomerular",
              "description": "Integra a barreira seletiva de filtração.",
              "x": null,
              "y": null
            },
            {
              "name": "Podócitos",
              "description": "Formam fendas de filtração por seus prolongamentos.",
              "x": null,
              "y": null
            },
            {
              "name": "Espaço capsular",
              "description": "Recebe o ultrafiltrado.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 108,
          "file": "06-filtracao-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Espaço de Bowman e continuidade com túbulo proximal.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Endotélio glomerular",
              "description": "Componente fenestrado da barreira de filtração.",
              "x": null,
              "y": null
            },
            {
              "name": "Membrana basal glomerular",
              "description": "Integra a barreira seletiva de filtração.",
              "x": null,
              "y": null
            },
            {
              "name": "Podócitos",
              "description": "Formam fendas de filtração por seus prolongamentos.",
              "x": null,
              "y": null
            },
            {
              "name": "Espaço capsular",
              "description": "Recebe o ultrafiltrado.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Componente fenestrado da barreira de filtração. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Endotélio glomerular",
            "Membrana basal glomerular",
            "Podócitos",
            "Espaço capsular"
          ],
          "correct": 0,
          "explain": "Endotélio glomerular: Componente fenestrado da barreira de filtração."
        },
        {
          "q": "Integra a barreira seletiva de filtração. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Endotélio glomerular",
            "Membrana basal glomerular",
            "Podócitos",
            "Espaço capsular"
          ],
          "correct": 1,
          "explain": "Membrana basal glomerular: Integra a barreira seletiva de filtração."
        },
        {
          "q": "Formam fendas de filtração por seus prolongamentos. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Endotélio glomerular",
            "Membrana basal glomerular",
            "Podócitos",
            "Espaço capsular"
          ],
          "correct": 2,
          "explain": "Podócitos: Formam fendas de filtração por seus prolongamentos."
        },
        {
          "q": "Recebe o ultrafiltrado. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Endotélio glomerular",
            "Membrana basal glomerular",
            "Podócitos",
            "Espaço capsular"
          ],
          "correct": 3,
          "explain": "Espaço capsular: Recebe o ultrafiltrado."
        },
        {
          "q": "Qual descrição corresponde a Endotélio glomerular?",
          "answers": [
            "Componente fenestrado da barreira de filtração.",
            "Integra a barreira seletiva de filtração.",
            "Formam fendas de filtração por seus prolongamentos.",
            "Recebe o ultrafiltrado."
          ],
          "correct": 0,
          "explain": "Componente fenestrado da barreira de filtração."
        },
        {
          "q": "Qual descrição corresponde a Membrana basal glomerular?",
          "answers": [
            "Componente fenestrado da barreira de filtração.",
            "Integra a barreira seletiva de filtração.",
            "Formam fendas de filtração por seus prolongamentos.",
            "Recebe o ultrafiltrado."
          ],
          "correct": 1,
          "explain": "Integra a barreira seletiva de filtração."
        }
      ]
    },
    "reabsorcao": {
      "title": "Reabsorção",
      "intro": "Explore reabsorção por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 109,
          "file": "07-reabsorcao-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Túbulo proximal e capilares peritubulares.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Túbulo proximal",
              "description": "Reabsorve grande fração de água e solutos filtrados.",
              "x": null,
              "y": null
            },
            {
              "name": "Ramo ascendente espesso",
              "description": "Reabsorve sais e tem baixa permeabilidade à água.",
              "x": null,
              "y": null
            },
            {
              "name": "Túbulo distal",
              "description": "Participa de ajustes do transporte de eletrólitos.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto coletor",
              "description": "Ajusta reabsorção de água conforme regulação hormonal.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 110,
          "file": "07-reabsorcao-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Epitélio proximal com borda em escova.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Túbulo proximal",
              "description": "Reabsorve grande fração de água e solutos filtrados.",
              "x": null,
              "y": null
            },
            {
              "name": "Ramo ascendente espesso",
              "description": "Reabsorve sais e tem baixa permeabilidade à água.",
              "x": null,
              "y": null
            },
            {
              "name": "Túbulo distal",
              "description": "Participa de ajustes do transporte de eletrólitos.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto coletor",
              "description": "Ajusta reabsorção de água conforme regulação hormonal.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 111,
          "file": "07-reabsorcao-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Alça de Henle em contexto medular.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Túbulo proximal",
              "description": "Reabsorve grande fração de água e solutos filtrados.",
              "x": null,
              "y": null
            },
            {
              "name": "Ramo ascendente espesso",
              "description": "Reabsorve sais e tem baixa permeabilidade à água.",
              "x": null,
              "y": null
            },
            {
              "name": "Túbulo distal",
              "description": "Participa de ajustes do transporte de eletrólitos.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto coletor",
              "description": "Ajusta reabsorção de água conforme regulação hormonal.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 112,
          "file": "07-reabsorcao-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Túbulo distal e ducto coletor em contexto capilar.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Túbulo proximal",
              "description": "Reabsorve grande fração de água e solutos filtrados.",
              "x": null,
              "y": null
            },
            {
              "name": "Ramo ascendente espesso",
              "description": "Reabsorve sais e tem baixa permeabilidade à água.",
              "x": null,
              "y": null
            },
            {
              "name": "Túbulo distal",
              "description": "Participa de ajustes do transporte de eletrólitos.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto coletor",
              "description": "Ajusta reabsorção de água conforme regulação hormonal.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Reabsorve grande fração de água e solutos filtrados. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Túbulo proximal",
            "Ramo ascendente espesso",
            "Túbulo distal",
            "Ducto coletor"
          ],
          "correct": 0,
          "explain": "Túbulo proximal: Reabsorve grande fração de água e solutos filtrados."
        },
        {
          "q": "Reabsorve sais e tem baixa permeabilidade à água. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Túbulo proximal",
            "Ramo ascendente espesso",
            "Túbulo distal",
            "Ducto coletor"
          ],
          "correct": 1,
          "explain": "Ramo ascendente espesso: Reabsorve sais e tem baixa permeabilidade à água."
        },
        {
          "q": "Participa de ajustes do transporte de eletrólitos. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Túbulo proximal",
            "Ramo ascendente espesso",
            "Túbulo distal",
            "Ducto coletor"
          ],
          "correct": 2,
          "explain": "Túbulo distal: Participa de ajustes do transporte de eletrólitos."
        },
        {
          "q": "Ajusta reabsorção de água conforme regulação hormonal. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Túbulo proximal",
            "Ramo ascendente espesso",
            "Túbulo distal",
            "Ducto coletor"
          ],
          "correct": 3,
          "explain": "Ducto coletor: Ajusta reabsorção de água conforme regulação hormonal."
        },
        {
          "q": "Qual descrição corresponde a Túbulo proximal?",
          "answers": [
            "Reabsorve grande fração de água e solutos filtrados.",
            "Reabsorve sais e tem baixa permeabilidade à água.",
            "Participa de ajustes do transporte de eletrólitos.",
            "Ajusta reabsorção de água conforme regulação hormonal."
          ],
          "correct": 0,
          "explain": "Reabsorve grande fração de água e solutos filtrados."
        },
        {
          "q": "Qual descrição corresponde a Ramo ascendente espesso?",
          "answers": [
            "Reabsorve grande fração de água e solutos filtrados.",
            "Reabsorve sais e tem baixa permeabilidade à água.",
            "Participa de ajustes do transporte de eletrólitos.",
            "Ajusta reabsorção de água conforme regulação hormonal."
          ],
          "correct": 1,
          "explain": "Reabsorve sais e tem baixa permeabilidade à água."
        }
      ]
    },
    "equilibrio-hidrico": {
      "title": "Equilíbrio hídrico",
      "intro": "Explore equilíbrio hídrico por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 113,
          "file": "08-equilibrio-hidrico-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Rins e néfron em contexto de regulação hídrica.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Osmorreceptores",
              "description": "Detectam mudanças relacionadas à osmolalidade.",
              "x": null,
              "y": null
            },
            {
              "name": "Vasopressina",
              "description": "Modula a permeabilidade à água nos ductos coletores.",
              "x": null,
              "y": null
            },
            {
              "name": "Aquaporinas",
              "description": "Canais de membrana que permitem passagem de água.",
              "x": null,
              "y": null
            },
            {
              "name": "Aldosterona",
              "description": "Participa da regulação renal do sódio e potássio.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 114,
          "file": "08-equilibrio-hidrico-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Ducto coletor e células principais.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Osmorreceptores",
              "description": "Detectam mudanças relacionadas à osmolalidade.",
              "x": null,
              "y": null
            },
            {
              "name": "Vasopressina",
              "description": "Modula a permeabilidade à água nos ductos coletores.",
              "x": null,
              "y": null
            },
            {
              "name": "Aquaporinas",
              "description": "Canais de membrana que permitem passagem de água.",
              "x": null,
              "y": null
            },
            {
              "name": "Aldosterona",
              "description": "Participa da regulação renal do sódio e potássio.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 115,
          "file": "08-equilibrio-hidrico-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Alça de Henle e gradiente medular ilustrado sem texto.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Osmorreceptores",
              "description": "Detectam mudanças relacionadas à osmolalidade.",
              "x": null,
              "y": null
            },
            {
              "name": "Vasopressina",
              "description": "Modula a permeabilidade à água nos ductos coletores.",
              "x": null,
              "y": null
            },
            {
              "name": "Aquaporinas",
              "description": "Canais de membrana que permitem passagem de água.",
              "x": null,
              "y": null
            },
            {
              "name": "Aldosterona",
              "description": "Participa da regulação renal do sódio e potássio.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 116,
          "file": "08-equilibrio-hidrico-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Hipotálamo, neuro-hipófise e rins em composição anatômica única.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Osmorreceptores",
              "description": "Detectam mudanças relacionadas à osmolalidade.",
              "x": null,
              "y": null
            },
            {
              "name": "Vasopressina",
              "description": "Modula a permeabilidade à água nos ductos coletores.",
              "x": null,
              "y": null
            },
            {
              "name": "Aquaporinas",
              "description": "Canais de membrana que permitem passagem de água.",
              "x": null,
              "y": null
            },
            {
              "name": "Aldosterona",
              "description": "Participa da regulação renal do sódio e potássio.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Detectam mudanças relacionadas à osmolalidade. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Osmorreceptores",
            "Vasopressina",
            "Aquaporinas",
            "Aldosterona"
          ],
          "correct": 0,
          "explain": "Osmorreceptores: Detectam mudanças relacionadas à osmolalidade."
        },
        {
          "q": "Modula a permeabilidade à água nos ductos coletores. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Osmorreceptores",
            "Vasopressina",
            "Aquaporinas",
            "Aldosterona"
          ],
          "correct": 1,
          "explain": "Vasopressina: Modula a permeabilidade à água nos ductos coletores."
        },
        {
          "q": "Canais de membrana que permitem passagem de água. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Osmorreceptores",
            "Vasopressina",
            "Aquaporinas",
            "Aldosterona"
          ],
          "correct": 2,
          "explain": "Aquaporinas: Canais de membrana que permitem passagem de água."
        },
        {
          "q": "Participa da regulação renal do sódio e potássio. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Osmorreceptores",
            "Vasopressina",
            "Aquaporinas",
            "Aldosterona"
          ],
          "correct": 3,
          "explain": "Aldosterona: Participa da regulação renal do sódio e potássio."
        },
        {
          "q": "Qual descrição corresponde a Osmorreceptores?",
          "answers": [
            "Detectam mudanças relacionadas à osmolalidade.",
            "Modula a permeabilidade à água nos ductos coletores.",
            "Canais de membrana que permitem passagem de água.",
            "Participa da regulação renal do sódio e potássio."
          ],
          "correct": 0,
          "explain": "Detectam mudanças relacionadas à osmolalidade."
        },
        {
          "q": "Qual descrição corresponde a Vasopressina?",
          "answers": [
            "Detectam mudanças relacionadas à osmolalidade.",
            "Modula a permeabilidade à água nos ductos coletores.",
            "Canais de membrana que permitem passagem de água.",
            "Participa da regulação renal do sódio e potássio."
          ],
          "correct": 1,
          "explain": "Modula a permeabilidade à água nos ductos coletores."
        }
      ]
    }
  },
  "endocrino": {
    "hipotalamo": {
      "title": "Hipotálamo",
      "intro": "Explore hipotálamo por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 117,
          "file": "01-hipotalamo-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Hipotálamo em corte sagital encefálico.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Hipotálamo",
              "description": "Integra controle neuroendócrino e funções homeostáticas.",
              "x": null,
              "y": null
            },
            {
              "name": "Infundíbulo",
              "description": "Conecta hipotálamo e hipófise.",
              "x": null,
              "y": null
            },
            {
              "name": "Núcleo supraóptico",
              "description": "Contém neurônios magnocelulares produtores de hormônios neuro-hipofisários.",
              "x": null,
              "y": null
            },
            {
              "name": "Núcleo paraventricular",
              "description": "Participa de regulação neuroendócrina e autonômica.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 118,
          "file": "01-hipotalamo-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Região hipotalâmica e terceiro ventrículo.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Hipotálamo",
              "description": "Integra controle neuroendócrino e funções homeostáticas.",
              "x": null,
              "y": null
            },
            {
              "name": "Infundíbulo",
              "description": "Conecta hipotálamo e hipófise.",
              "x": null,
              "y": null
            },
            {
              "name": "Núcleo supraóptico",
              "description": "Contém neurônios magnocelulares produtores de hormônios neuro-hipofisários.",
              "x": null,
              "y": null
            },
            {
              "name": "Núcleo paraventricular",
              "description": "Participa de regulação neuroendócrina e autonômica.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 119,
          "file": "01-hipotalamo-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Infundíbulo e conexões com hipófise.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Hipotálamo",
              "description": "Integra controle neuroendócrino e funções homeostáticas.",
              "x": null,
              "y": null
            },
            {
              "name": "Infundíbulo",
              "description": "Conecta hipotálamo e hipófise.",
              "x": null,
              "y": null
            },
            {
              "name": "Núcleo supraóptico",
              "description": "Contém neurônios magnocelulares produtores de hormônios neuro-hipofisários.",
              "x": null,
              "y": null
            },
            {
              "name": "Núcleo paraventricular",
              "description": "Participa de regulação neuroendócrina e autonômica.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 120,
          "file": "01-hipotalamo-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Sistema porta hipofisário em contexto.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Hipotálamo",
              "description": "Integra controle neuroendócrino e funções homeostáticas.",
              "x": null,
              "y": null
            },
            {
              "name": "Infundíbulo",
              "description": "Conecta hipotálamo e hipófise.",
              "x": null,
              "y": null
            },
            {
              "name": "Núcleo supraóptico",
              "description": "Contém neurônios magnocelulares produtores de hormônios neuro-hipofisários.",
              "x": null,
              "y": null
            },
            {
              "name": "Núcleo paraventricular",
              "description": "Participa de regulação neuroendócrina e autonômica.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Integra controle neuroendócrino e funções homeostáticas. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Hipotálamo",
            "Infundíbulo",
            "Núcleo supraóptico",
            "Núcleo paraventricular"
          ],
          "correct": 0,
          "explain": "Hipotálamo: Integra controle neuroendócrino e funções homeostáticas."
        },
        {
          "q": "Conecta hipotálamo e hipófise. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Hipotálamo",
            "Infundíbulo",
            "Núcleo supraóptico",
            "Núcleo paraventricular"
          ],
          "correct": 1,
          "explain": "Infundíbulo: Conecta hipotálamo e hipófise."
        },
        {
          "q": "Contém neurônios magnocelulares produtores de hormônios neuro-hipofisários. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Hipotálamo",
            "Infundíbulo",
            "Núcleo supraóptico",
            "Núcleo paraventricular"
          ],
          "correct": 2,
          "explain": "Núcleo supraóptico: Contém neurônios magnocelulares produtores de hormônios neuro-hipofisários."
        },
        {
          "q": "Participa de regulação neuroendócrina e autonômica. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Hipotálamo",
            "Infundíbulo",
            "Núcleo supraóptico",
            "Núcleo paraventricular"
          ],
          "correct": 3,
          "explain": "Núcleo paraventricular: Participa de regulação neuroendócrina e autonômica."
        },
        {
          "q": "Qual descrição corresponde a Hipotálamo?",
          "answers": [
            "Integra controle neuroendócrino e funções homeostáticas.",
            "Conecta hipotálamo e hipófise.",
            "Contém neurônios magnocelulares produtores de hormônios neuro-hipofisários.",
            "Participa de regulação neuroendócrina e autonômica."
          ],
          "correct": 0,
          "explain": "Integra controle neuroendócrino e funções homeostáticas."
        },
        {
          "q": "Qual descrição corresponde a Infundíbulo?",
          "answers": [
            "Integra controle neuroendócrino e funções homeostáticas.",
            "Conecta hipotálamo e hipófise.",
            "Contém neurônios magnocelulares produtores de hormônios neuro-hipofisários.",
            "Participa de regulação neuroendócrina e autonômica."
          ],
          "correct": 1,
          "explain": "Conecta hipotálamo e hipófise."
        }
      ]
    },
    "hipofise": {
      "title": "Hipófise",
      "intro": "Explore hipófise por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 121,
          "file": "02-hipofise-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Hipófise na sela túrcica em corte sagital.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Adeno-hipófise",
              "description": "Produz hormônios como GH, ACTH e TSH.",
              "x": null,
              "y": null
            },
            {
              "name": "Neuro-hipófise",
              "description": "Libera vasopressina e ocitocina sintetizadas no hipotálamo.",
              "x": null,
              "y": null
            },
            {
              "name": "Sela túrcica",
              "description": "Depressão do esfenoide que abriga a hipófise.",
              "x": null,
              "y": null
            },
            {
              "name": "Sistema porta hipofisário",
              "description": "Transporta fatores hipotalâmicos à adeno-hipófise.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 122,
          "file": "02-hipofise-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Adeno-hipófise e neuro-hipófise em corte.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Adeno-hipófise",
              "description": "Produz hormônios como GH, ACTH e TSH.",
              "x": null,
              "y": null
            },
            {
              "name": "Neuro-hipófise",
              "description": "Libera vasopressina e ocitocina sintetizadas no hipotálamo.",
              "x": null,
              "y": null
            },
            {
              "name": "Sela túrcica",
              "description": "Depressão do esfenoide que abriga a hipófise.",
              "x": null,
              "y": null
            },
            {
              "name": "Sistema porta hipofisário",
              "description": "Transporta fatores hipotalâmicos à adeno-hipófise.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 123,
          "file": "02-hipofise-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Infundíbulo e vasos porta.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Adeno-hipófise",
              "description": "Produz hormônios como GH, ACTH e TSH.",
              "x": null,
              "y": null
            },
            {
              "name": "Neuro-hipófise",
              "description": "Libera vasopressina e ocitocina sintetizadas no hipotálamo.",
              "x": null,
              "y": null
            },
            {
              "name": "Sela túrcica",
              "description": "Depressão do esfenoide que abriga a hipófise.",
              "x": null,
              "y": null
            },
            {
              "name": "Sistema porta hipofisário",
              "description": "Transporta fatores hipotalâmicos à adeno-hipófise.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 124,
          "file": "02-hipofise-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Relação com quiasma óptico e seios cavernosos.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Adeno-hipófise",
              "description": "Produz hormônios como GH, ACTH e TSH.",
              "x": null,
              "y": null
            },
            {
              "name": "Neuro-hipófise",
              "description": "Libera vasopressina e ocitocina sintetizadas no hipotálamo.",
              "x": null,
              "y": null
            },
            {
              "name": "Sela túrcica",
              "description": "Depressão do esfenoide que abriga a hipófise.",
              "x": null,
              "y": null
            },
            {
              "name": "Sistema porta hipofisário",
              "description": "Transporta fatores hipotalâmicos à adeno-hipófise.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Produz hormônios como GH, ACTH e TSH. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Adeno-hipófise",
            "Neuro-hipófise",
            "Sela túrcica",
            "Sistema porta hipofisário"
          ],
          "correct": 0,
          "explain": "Adeno-hipófise: Produz hormônios como GH, ACTH e TSH."
        },
        {
          "q": "Libera vasopressina e ocitocina sintetizadas no hipotálamo. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Adeno-hipófise",
            "Neuro-hipófise",
            "Sela túrcica",
            "Sistema porta hipofisário"
          ],
          "correct": 1,
          "explain": "Neuro-hipófise: Libera vasopressina e ocitocina sintetizadas no hipotálamo."
        },
        {
          "q": "Depressão do esfenoide que abriga a hipófise. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Adeno-hipófise",
            "Neuro-hipófise",
            "Sela túrcica",
            "Sistema porta hipofisário"
          ],
          "correct": 2,
          "explain": "Sela túrcica: Depressão do esfenoide que abriga a hipófise."
        },
        {
          "q": "Transporta fatores hipotalâmicos à adeno-hipófise. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Adeno-hipófise",
            "Neuro-hipófise",
            "Sela túrcica",
            "Sistema porta hipofisário"
          ],
          "correct": 3,
          "explain": "Sistema porta hipofisário: Transporta fatores hipotalâmicos à adeno-hipófise."
        },
        {
          "q": "Qual descrição corresponde a Adeno-hipófise?",
          "answers": [
            "Produz hormônios como GH, ACTH e TSH.",
            "Libera vasopressina e ocitocina sintetizadas no hipotálamo.",
            "Depressão do esfenoide que abriga a hipófise.",
            "Transporta fatores hipotalâmicos à adeno-hipófise."
          ],
          "correct": 0,
          "explain": "Produz hormônios como GH, ACTH e TSH."
        },
        {
          "q": "Qual descrição corresponde a Neuro-hipófise?",
          "answers": [
            "Produz hormônios como GH, ACTH e TSH.",
            "Libera vasopressina e ocitocina sintetizadas no hipotálamo.",
            "Depressão do esfenoide que abriga a hipófise.",
            "Transporta fatores hipotalâmicos à adeno-hipófise."
          ],
          "correct": 1,
          "explain": "Libera vasopressina e ocitocina sintetizadas no hipotálamo."
        }
      ]
    },
    "tireoide": {
      "title": "Tireoide",
      "intro": "Explore tireoide por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 125,
          "file": "03-tireoide-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Tireoide anterior com dois lobos e istmo.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Lobos tireoidianos",
              "description": "Porções glandulares laterais à traqueia.",
              "x": null,
              "y": null
            },
            {
              "name": "Istmo",
              "description": "Conecta os lobos no padrão anatômico habitual.",
              "x": null,
              "y": null
            },
            {
              "name": "Folículos tireoidianos",
              "description": "Armazenam coloide e participam da síntese hormonal.",
              "x": null,
              "y": null
            },
            {
              "name": "Células parafoliculares",
              "description": "Produzem calcitonina.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 126,
          "file": "03-tireoide-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Relação com laringe e traqueia.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Lobos tireoidianos",
              "description": "Porções glandulares laterais à traqueia.",
              "x": null,
              "y": null
            },
            {
              "name": "Istmo",
              "description": "Conecta os lobos no padrão anatômico habitual.",
              "x": null,
              "y": null
            },
            {
              "name": "Folículos tireoidianos",
              "description": "Armazenam coloide e participam da síntese hormonal.",
              "x": null,
              "y": null
            },
            {
              "name": "Células parafoliculares",
              "description": "Produzem calcitonina.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 127,
          "file": "03-tireoide-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte de folículos tireoidianos com coloide.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Lobos tireoidianos",
              "description": "Porções glandulares laterais à traqueia.",
              "x": null,
              "y": null
            },
            {
              "name": "Istmo",
              "description": "Conecta os lobos no padrão anatômico habitual.",
              "x": null,
              "y": null
            },
            {
              "name": "Folículos tireoidianos",
              "description": "Armazenam coloide e participam da síntese hormonal.",
              "x": null,
              "y": null
            },
            {
              "name": "Células parafoliculares",
              "description": "Produzem calcitonina.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 128,
          "file": "03-tireoide-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Vascularização tireoidiana em contexto cervical.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Lobos tireoidianos",
              "description": "Porções glandulares laterais à traqueia.",
              "x": null,
              "y": null
            },
            {
              "name": "Istmo",
              "description": "Conecta os lobos no padrão anatômico habitual.",
              "x": null,
              "y": null
            },
            {
              "name": "Folículos tireoidianos",
              "description": "Armazenam coloide e participam da síntese hormonal.",
              "x": null,
              "y": null
            },
            {
              "name": "Células parafoliculares",
              "description": "Produzem calcitonina.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Porções glandulares laterais à traqueia. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Lobos tireoidianos",
            "Istmo",
            "Folículos tireoidianos",
            "Células parafoliculares"
          ],
          "correct": 0,
          "explain": "Lobos tireoidianos: Porções glandulares laterais à traqueia."
        },
        {
          "q": "Conecta os lobos no padrão anatômico habitual. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Lobos tireoidianos",
            "Istmo",
            "Folículos tireoidianos",
            "Células parafoliculares"
          ],
          "correct": 1,
          "explain": "Istmo: Conecta os lobos no padrão anatômico habitual."
        },
        {
          "q": "Armazenam coloide e participam da síntese hormonal. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Lobos tireoidianos",
            "Istmo",
            "Folículos tireoidianos",
            "Células parafoliculares"
          ],
          "correct": 2,
          "explain": "Folículos tireoidianos: Armazenam coloide e participam da síntese hormonal."
        },
        {
          "q": "Produzem calcitonina. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Lobos tireoidianos",
            "Istmo",
            "Folículos tireoidianos",
            "Células parafoliculares"
          ],
          "correct": 3,
          "explain": "Células parafoliculares: Produzem calcitonina."
        },
        {
          "q": "Qual descrição corresponde a Lobos tireoidianos?",
          "answers": [
            "Porções glandulares laterais à traqueia.",
            "Conecta os lobos no padrão anatômico habitual.",
            "Armazenam coloide e participam da síntese hormonal.",
            "Produzem calcitonina."
          ],
          "correct": 0,
          "explain": "Porções glandulares laterais à traqueia."
        },
        {
          "q": "Qual descrição corresponde a Istmo?",
          "answers": [
            "Porções glandulares laterais à traqueia.",
            "Conecta os lobos no padrão anatômico habitual.",
            "Armazenam coloide e participam da síntese hormonal.",
            "Produzem calcitonina."
          ],
          "correct": 1,
          "explain": "Conecta os lobos no padrão anatômico habitual."
        }
      ]
    },
    "paratireoides": {
      "title": "Paratireoides",
      "intro": "Explore paratireoides por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 129,
          "file": "04-paratireoides-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Vista posterior da tireoide com quatro paratireoides típicas.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Paratireoides",
              "description": "Pequenas glândulas frequentemente posteriores à tireoide.",
              "x": null,
              "y": null
            },
            {
              "name": "Células principais",
              "description": "Secretam paratormônio.",
              "x": null,
              "y": null
            },
            {
              "name": "Paratormônio",
              "description": "Participa da regulação do cálcio extracelular.",
              "x": null,
              "y": null
            },
            {
              "name": "Células oxífilas",
              "description": "População celular presente nas paratireoides.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 130,
          "file": "04-paratireoides-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Paratireoide superior em contexto.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Paratireoides",
              "description": "Pequenas glândulas frequentemente posteriores à tireoide.",
              "x": null,
              "y": null
            },
            {
              "name": "Células principais",
              "description": "Secretam paratormônio.",
              "x": null,
              "y": null
            },
            {
              "name": "Paratormônio",
              "description": "Participa da regulação do cálcio extracelular.",
              "x": null,
              "y": null
            },
            {
              "name": "Células oxífilas",
              "description": "População celular presente nas paratireoides.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 131,
          "file": "04-paratireoides-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Paratireoide inferior em contexto.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Paratireoides",
              "description": "Pequenas glândulas frequentemente posteriores à tireoide.",
              "x": null,
              "y": null
            },
            {
              "name": "Células principais",
              "description": "Secretam paratormônio.",
              "x": null,
              "y": null
            },
            {
              "name": "Paratormônio",
              "description": "Participa da regulação do cálcio extracelular.",
              "x": null,
              "y": null
            },
            {
              "name": "Células oxífilas",
              "description": "População celular presente nas paratireoides.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 132,
          "file": "04-paratireoides-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Corte de parênquima paratireoidiano.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Paratireoides",
              "description": "Pequenas glândulas frequentemente posteriores à tireoide.",
              "x": null,
              "y": null
            },
            {
              "name": "Células principais",
              "description": "Secretam paratormônio.",
              "x": null,
              "y": null
            },
            {
              "name": "Paratormônio",
              "description": "Participa da regulação do cálcio extracelular.",
              "x": null,
              "y": null
            },
            {
              "name": "Células oxífilas",
              "description": "População celular presente nas paratireoides.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Pequenas glândulas frequentemente posteriores à tireoide. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Paratireoides",
            "Células principais",
            "Paratormônio",
            "Células oxífilas"
          ],
          "correct": 0,
          "explain": "Paratireoides: Pequenas glândulas frequentemente posteriores à tireoide."
        },
        {
          "q": "Secretam paratormônio. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Paratireoides",
            "Células principais",
            "Paratormônio",
            "Células oxífilas"
          ],
          "correct": 1,
          "explain": "Células principais: Secretam paratormônio."
        },
        {
          "q": "Participa da regulação do cálcio extracelular. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Paratireoides",
            "Células principais",
            "Paratormônio",
            "Células oxífilas"
          ],
          "correct": 2,
          "explain": "Paratormônio: Participa da regulação do cálcio extracelular."
        },
        {
          "q": "População celular presente nas paratireoides. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Paratireoides",
            "Células principais",
            "Paratormônio",
            "Células oxífilas"
          ],
          "correct": 3,
          "explain": "Células oxífilas: População celular presente nas paratireoides."
        },
        {
          "q": "Qual descrição corresponde a Paratireoides?",
          "answers": [
            "Pequenas glândulas frequentemente posteriores à tireoide.",
            "Secretam paratormônio.",
            "Participa da regulação do cálcio extracelular.",
            "População celular presente nas paratireoides."
          ],
          "correct": 0,
          "explain": "Pequenas glândulas frequentemente posteriores à tireoide."
        },
        {
          "q": "Qual descrição corresponde a Células principais?",
          "answers": [
            "Pequenas glândulas frequentemente posteriores à tireoide.",
            "Secretam paratormônio.",
            "Participa da regulação do cálcio extracelular.",
            "População celular presente nas paratireoides."
          ],
          "correct": 1,
          "explain": "Secretam paratormônio."
        }
      ]
    },
    "suprarrenais": {
      "title": "Suprarrenais",
      "intro": "Explore suprarrenais por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 133,
          "file": "05-suprarrenais-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Suprarrenais sobre os polos renais.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Zona glomerulosa",
              "description": "Produz predominantemente mineralocorticoides.",
              "x": null,
              "y": null
            },
            {
              "name": "Zona fasciculada",
              "description": "Produz predominantemente glicocorticoides.",
              "x": null,
              "y": null
            },
            {
              "name": "Zona reticular",
              "description": "Produz predominantemente androgênios adrenais.",
              "x": null,
              "y": null
            },
            {
              "name": "Medula adrenal",
              "description": "Contém células cromafins secretoras de catecolaminas.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 134,
          "file": "05-suprarrenais-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Glândula direita e esquerda em detalhe.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Zona glomerulosa",
              "description": "Produz predominantemente mineralocorticoides.",
              "x": null,
              "y": null
            },
            {
              "name": "Zona fasciculada",
              "description": "Produz predominantemente glicocorticoides.",
              "x": null,
              "y": null
            },
            {
              "name": "Zona reticular",
              "description": "Produz predominantemente androgênios adrenais.",
              "x": null,
              "y": null
            },
            {
              "name": "Medula adrenal",
              "description": "Contém células cromafins secretoras de catecolaminas.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 135,
          "file": "05-suprarrenais-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte com cápsula, três zonas corticais e medula.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Zona glomerulosa",
              "description": "Produz predominantemente mineralocorticoides.",
              "x": null,
              "y": null
            },
            {
              "name": "Zona fasciculada",
              "description": "Produz predominantemente glicocorticoides.",
              "x": null,
              "y": null
            },
            {
              "name": "Zona reticular",
              "description": "Produz predominantemente androgênios adrenais.",
              "x": null,
              "y": null
            },
            {
              "name": "Medula adrenal",
              "description": "Contém células cromafins secretoras de catecolaminas.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 136,
          "file": "05-suprarrenais-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Vasos suprarrenais em contexto renal.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Zona glomerulosa",
              "description": "Produz predominantemente mineralocorticoides.",
              "x": null,
              "y": null
            },
            {
              "name": "Zona fasciculada",
              "description": "Produz predominantemente glicocorticoides.",
              "x": null,
              "y": null
            },
            {
              "name": "Zona reticular",
              "description": "Produz predominantemente androgênios adrenais.",
              "x": null,
              "y": null
            },
            {
              "name": "Medula adrenal",
              "description": "Contém células cromafins secretoras de catecolaminas.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Produz predominantemente mineralocorticoides. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Zona glomerulosa",
            "Zona fasciculada",
            "Zona reticular",
            "Medula adrenal"
          ],
          "correct": 0,
          "explain": "Zona glomerulosa: Produz predominantemente mineralocorticoides."
        },
        {
          "q": "Produz predominantemente glicocorticoides. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Zona glomerulosa",
            "Zona fasciculada",
            "Zona reticular",
            "Medula adrenal"
          ],
          "correct": 1,
          "explain": "Zona fasciculada: Produz predominantemente glicocorticoides."
        },
        {
          "q": "Produz predominantemente androgênios adrenais. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Zona glomerulosa",
            "Zona fasciculada",
            "Zona reticular",
            "Medula adrenal"
          ],
          "correct": 2,
          "explain": "Zona reticular: Produz predominantemente androgênios adrenais."
        },
        {
          "q": "Contém células cromafins secretoras de catecolaminas. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Zona glomerulosa",
            "Zona fasciculada",
            "Zona reticular",
            "Medula adrenal"
          ],
          "correct": 3,
          "explain": "Medula adrenal: Contém células cromafins secretoras de catecolaminas."
        },
        {
          "q": "Qual descrição corresponde a Zona glomerulosa?",
          "answers": [
            "Produz predominantemente mineralocorticoides.",
            "Produz predominantemente glicocorticoides.",
            "Produz predominantemente androgênios adrenais.",
            "Contém células cromafins secretoras de catecolaminas."
          ],
          "correct": 0,
          "explain": "Produz predominantemente mineralocorticoides."
        },
        {
          "q": "Qual descrição corresponde a Zona fasciculada?",
          "answers": [
            "Produz predominantemente mineralocorticoides.",
            "Produz predominantemente glicocorticoides.",
            "Produz predominantemente androgênios adrenais.",
            "Contém células cromafins secretoras de catecolaminas."
          ],
          "correct": 1,
          "explain": "Produz predominantemente glicocorticoides."
        }
      ]
    },
    "pancreas": {
      "title": "Pâncreas",
      "intro": "Explore pâncreas por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 137,
          "file": "06-pancreas-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Pâncreas com ilhotas endócrinas em detalhe seletivo.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Ilhotas pancreáticas",
              "description": "Agrupamentos de células endócrinas.",
              "x": null,
              "y": null
            },
            {
              "name": "Células beta",
              "description": "Secretam insulina.",
              "x": null,
              "y": null
            },
            {
              "name": "Células alfa",
              "description": "Secretam glucagon.",
              "x": null,
              "y": null
            },
            {
              "name": "Células delta",
              "description": "Secretam somatostatina.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 138,
          "file": "06-pancreas-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Ilhota pancreática e rede capilar.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Ilhotas pancreáticas",
              "description": "Agrupamentos de células endócrinas.",
              "x": null,
              "y": null
            },
            {
              "name": "Células beta",
              "description": "Secretam insulina.",
              "x": null,
              "y": null
            },
            {
              "name": "Células alfa",
              "description": "Secretam glucagon.",
              "x": null,
              "y": null
            },
            {
              "name": "Células delta",
              "description": "Secretam somatostatina.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 139,
          "file": "06-pancreas-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte com ácinos exócrinos e ilhotas.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Ilhotas pancreáticas",
              "description": "Agrupamentos de células endócrinas.",
              "x": null,
              "y": null
            },
            {
              "name": "Células beta",
              "description": "Secretam insulina.",
              "x": null,
              "y": null
            },
            {
              "name": "Células alfa",
              "description": "Secretam glucagon.",
              "x": null,
              "y": null
            },
            {
              "name": "Células delta",
              "description": "Secretam somatostatina.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 140,
          "file": "06-pancreas-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Ilhota com populações celulares diferenciadas de modo ilustrativo.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Ilhotas pancreáticas",
              "description": "Agrupamentos de células endócrinas.",
              "x": null,
              "y": null
            },
            {
              "name": "Células beta",
              "description": "Secretam insulina.",
              "x": null,
              "y": null
            },
            {
              "name": "Células alfa",
              "description": "Secretam glucagon.",
              "x": null,
              "y": null
            },
            {
              "name": "Células delta",
              "description": "Secretam somatostatina.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Agrupamentos de células endócrinas. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Ilhotas pancreáticas",
            "Células beta",
            "Células alfa",
            "Células delta"
          ],
          "correct": 0,
          "explain": "Ilhotas pancreáticas: Agrupamentos de células endócrinas."
        },
        {
          "q": "Secretam insulina. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Ilhotas pancreáticas",
            "Células beta",
            "Células alfa",
            "Células delta"
          ],
          "correct": 1,
          "explain": "Células beta: Secretam insulina."
        },
        {
          "q": "Secretam glucagon. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Ilhotas pancreáticas",
            "Células beta",
            "Células alfa",
            "Células delta"
          ],
          "correct": 2,
          "explain": "Células alfa: Secretam glucagon."
        },
        {
          "q": "Secretam somatostatina. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Ilhotas pancreáticas",
            "Células beta",
            "Células alfa",
            "Células delta"
          ],
          "correct": 3,
          "explain": "Células delta: Secretam somatostatina."
        },
        {
          "q": "Qual descrição corresponde a Ilhotas pancreáticas?",
          "answers": [
            "Agrupamentos de células endócrinas.",
            "Secretam insulina.",
            "Secretam glucagon.",
            "Secretam somatostatina."
          ],
          "correct": 0,
          "explain": "Agrupamentos de células endócrinas."
        },
        {
          "q": "Qual descrição corresponde a Células beta?",
          "answers": [
            "Agrupamentos de células endócrinas.",
            "Secretam insulina.",
            "Secretam glucagon.",
            "Secretam somatostatina."
          ],
          "correct": 1,
          "explain": "Secretam insulina."
        }
      ]
    },
    "pineal": {
      "title": "Pineal",
      "intro": "Explore pineal por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 141,
          "file": "07-pineal-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Pineal em corte sagital do encéfalo.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Glândula pineal",
              "description": "Órgão endócrino associado ao epitálamo.",
              "x": null,
              "y": null
            },
            {
              "name": "Pinealócitos",
              "description": "Células envolvidas na produção de melatonina.",
              "x": null,
              "y": null
            },
            {
              "name": "Melatonina",
              "description": "Sinal hormonal relacionado à regulação temporal circadiana.",
              "x": null,
              "y": null
            },
            {
              "name": "Núcleo supraquiasmático",
              "description": "Estrutura hipotalâmica importante para ritmos circadianos.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 142,
          "file": "07-pineal-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Pineal junto ao teto do terceiro ventrículo.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Glândula pineal",
              "description": "Órgão endócrino associado ao epitálamo.",
              "x": null,
              "y": null
            },
            {
              "name": "Pinealócitos",
              "description": "Células envolvidas na produção de melatonina.",
              "x": null,
              "y": null
            },
            {
              "name": "Melatonina",
              "description": "Sinal hormonal relacionado à regulação temporal circadiana.",
              "x": null,
              "y": null
            },
            {
              "name": "Núcleo supraquiasmático",
              "description": "Estrutura hipotalâmica importante para ritmos circadianos.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 143,
          "file": "07-pineal-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte de tecido pineal.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Glândula pineal",
              "description": "Órgão endócrino associado ao epitálamo.",
              "x": null,
              "y": null
            },
            {
              "name": "Pinealócitos",
              "description": "Células envolvidas na produção de melatonina.",
              "x": null,
              "y": null
            },
            {
              "name": "Melatonina",
              "description": "Sinal hormonal relacionado à regulação temporal circadiana.",
              "x": null,
              "y": null
            },
            {
              "name": "Núcleo supraquiasmático",
              "description": "Estrutura hipotalâmica importante para ritmos circadianos.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 144,
          "file": "07-pineal-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Relação com epitálamo e colículos superiores.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Glândula pineal",
              "description": "Órgão endócrino associado ao epitálamo.",
              "x": null,
              "y": null
            },
            {
              "name": "Pinealócitos",
              "description": "Células envolvidas na produção de melatonina.",
              "x": null,
              "y": null
            },
            {
              "name": "Melatonina",
              "description": "Sinal hormonal relacionado à regulação temporal circadiana.",
              "x": null,
              "y": null
            },
            {
              "name": "Núcleo supraquiasmático",
              "description": "Estrutura hipotalâmica importante para ritmos circadianos.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Órgão endócrino associado ao epitálamo. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Glândula pineal",
            "Pinealócitos",
            "Melatonina",
            "Núcleo supraquiasmático"
          ],
          "correct": 0,
          "explain": "Glândula pineal: Órgão endócrino associado ao epitálamo."
        },
        {
          "q": "Células envolvidas na produção de melatonina. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Glândula pineal",
            "Pinealócitos",
            "Melatonina",
            "Núcleo supraquiasmático"
          ],
          "correct": 1,
          "explain": "Pinealócitos: Células envolvidas na produção de melatonina."
        },
        {
          "q": "Sinal hormonal relacionado à regulação temporal circadiana. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Glândula pineal",
            "Pinealócitos",
            "Melatonina",
            "Núcleo supraquiasmático"
          ],
          "correct": 2,
          "explain": "Melatonina: Sinal hormonal relacionado à regulação temporal circadiana."
        },
        {
          "q": "Estrutura hipotalâmica importante para ritmos circadianos. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Glândula pineal",
            "Pinealócitos",
            "Melatonina",
            "Núcleo supraquiasmático"
          ],
          "correct": 3,
          "explain": "Núcleo supraquiasmático: Estrutura hipotalâmica importante para ritmos circadianos."
        },
        {
          "q": "Qual descrição corresponde a Glândula pineal?",
          "answers": [
            "Órgão endócrino associado ao epitálamo.",
            "Células envolvidas na produção de melatonina.",
            "Sinal hormonal relacionado à regulação temporal circadiana.",
            "Estrutura hipotalâmica importante para ritmos circadianos."
          ],
          "correct": 0,
          "explain": "Órgão endócrino associado ao epitálamo."
        },
        {
          "q": "Qual descrição corresponde a Pinealócitos?",
          "answers": [
            "Órgão endócrino associado ao epitálamo.",
            "Células envolvidas na produção de melatonina.",
            "Sinal hormonal relacionado à regulação temporal circadiana.",
            "Estrutura hipotalâmica importante para ritmos circadianos."
          ],
          "correct": 1,
          "explain": "Células envolvidas na produção de melatonina."
        }
      ]
    },
    "gonadas": {
      "title": "Gônadas",
      "intro": "Explore gônadas por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 145,
          "file": "08-gonadas-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Ovários e útero em contexto anatômico feminino.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Ovários",
              "description": "Produzem oócitos e hormônios esteroides.",
              "x": null,
              "y": null
            },
            {
              "name": "Testículos",
              "description": "Produzem espermatozoides e hormônios.",
              "x": null,
              "y": null
            },
            {
              "name": "Células de Leydig",
              "description": "Produzem testosterona nos testículos.",
              "x": null,
              "y": null
            },
            {
              "name": "Corpo lúteo",
              "description": "Estrutura ovariana que secreta progesterona após ovulação.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 146,
          "file": "08-gonadas-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Testículos em contexto anatômico masculino.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Ovários",
              "description": "Produzem oócitos e hormônios esteroides.",
              "x": null,
              "y": null
            },
            {
              "name": "Testículos",
              "description": "Produzem espermatozoides e hormônios.",
              "x": null,
              "y": null
            },
            {
              "name": "Células de Leydig",
              "description": "Produzem testosterona nos testículos.",
              "x": null,
              "y": null
            },
            {
              "name": "Corpo lúteo",
              "description": "Estrutura ovariana que secreta progesterona após ovulação.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 147,
          "file": "08-gonadas-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Folículo ovariano em corte.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Ovários",
              "description": "Produzem oócitos e hormônios esteroides.",
              "x": null,
              "y": null
            },
            {
              "name": "Testículos",
              "description": "Produzem espermatozoides e hormônios.",
              "x": null,
              "y": null
            },
            {
              "name": "Células de Leydig",
              "description": "Produzem testosterona nos testículos.",
              "x": null,
              "y": null
            },
            {
              "name": "Corpo lúteo",
              "description": "Estrutura ovariana que secreta progesterona após ovulação.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 148,
          "file": "08-gonadas-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Túbulos seminíferos e células intersticiais em corte.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Ovários",
              "description": "Produzem oócitos e hormônios esteroides.",
              "x": null,
              "y": null
            },
            {
              "name": "Testículos",
              "description": "Produzem espermatozoides e hormônios.",
              "x": null,
              "y": null
            },
            {
              "name": "Células de Leydig",
              "description": "Produzem testosterona nos testículos.",
              "x": null,
              "y": null
            },
            {
              "name": "Corpo lúteo",
              "description": "Estrutura ovariana que secreta progesterona após ovulação.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Produzem oócitos e hormônios esteroides. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Ovários",
            "Testículos",
            "Células de Leydig",
            "Corpo lúteo"
          ],
          "correct": 0,
          "explain": "Ovários: Produzem oócitos e hormônios esteroides."
        },
        {
          "q": "Produzem espermatozoides e hormônios. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Ovários",
            "Testículos",
            "Células de Leydig",
            "Corpo lúteo"
          ],
          "correct": 1,
          "explain": "Testículos: Produzem espermatozoides e hormônios."
        },
        {
          "q": "Produzem testosterona nos testículos. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Ovários",
            "Testículos",
            "Células de Leydig",
            "Corpo lúteo"
          ],
          "correct": 2,
          "explain": "Células de Leydig: Produzem testosterona nos testículos."
        },
        {
          "q": "Estrutura ovariana que secreta progesterona após ovulação. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Ovários",
            "Testículos",
            "Células de Leydig",
            "Corpo lúteo"
          ],
          "correct": 3,
          "explain": "Corpo lúteo: Estrutura ovariana que secreta progesterona após ovulação."
        },
        {
          "q": "Qual descrição corresponde a Ovários?",
          "answers": [
            "Produzem oócitos e hormônios esteroides.",
            "Produzem espermatozoides e hormônios.",
            "Produzem testosterona nos testículos.",
            "Estrutura ovariana que secreta progesterona após ovulação."
          ],
          "correct": 0,
          "explain": "Produzem oócitos e hormônios esteroides."
        },
        {
          "q": "Qual descrição corresponde a Testículos?",
          "answers": [
            "Produzem oócitos e hormônios esteroides.",
            "Produzem espermatozoides e hormônios.",
            "Produzem testosterona nos testículos.",
            "Estrutura ovariana que secreta progesterona após ovulação."
          ],
          "correct": 1,
          "explain": "Produzem espermatozoides e hormônios."
        }
      ]
    }
  },
  "linfatico": {
    "vasos-linfaticos": {
      "title": "Vasos linfáticos",
      "intro": "Explore vasos linfáticos por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 149,
          "file": "01-vasos-linfaticos-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Rede de vasos linfáticos em corpo translúcido.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Capilares linfáticos",
              "description": "Recebem fluido intersticial.",
              "x": null,
              "y": null
            },
            {
              "name": "Vasos coletores",
              "description": "Transportam linfa com auxílio de válvulas e contrações.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto torácico",
              "description": "Drena linfa de grande parte do corpo.",
              "x": null,
              "y": null
            },
            {
              "name": "Válvulas linfáticas",
              "description": "Limitam refluxo nos vasos coletores.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 150,
          "file": "01-vasos-linfaticos-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Capilares linfáticos de fundo cego em tecido.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Capilares linfáticos",
              "description": "Recebem fluido intersticial.",
              "x": null,
              "y": null
            },
            {
              "name": "Vasos coletores",
              "description": "Transportam linfa com auxílio de válvulas e contrações.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto torácico",
              "description": "Drena linfa de grande parte do corpo.",
              "x": null,
              "y": null
            },
            {
              "name": "Válvulas linfáticas",
              "description": "Limitam refluxo nos vasos coletores.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 151,
          "file": "01-vasos-linfaticos-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte longitudinal de vaso linfático com válvulas.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Capilares linfáticos",
              "description": "Recebem fluido intersticial.",
              "x": null,
              "y": null
            },
            {
              "name": "Vasos coletores",
              "description": "Transportam linfa com auxílio de válvulas e contrações.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto torácico",
              "description": "Drena linfa de grande parte do corpo.",
              "x": null,
              "y": null
            },
            {
              "name": "Válvulas linfáticas",
              "description": "Limitam refluxo nos vasos coletores.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 152,
          "file": "01-vasos-linfaticos-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Ductos linfáticos e junções venosas cervicais.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Capilares linfáticos",
              "description": "Recebem fluido intersticial.",
              "x": null,
              "y": null
            },
            {
              "name": "Vasos coletores",
              "description": "Transportam linfa com auxílio de válvulas e contrações.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto torácico",
              "description": "Drena linfa de grande parte do corpo.",
              "x": null,
              "y": null
            },
            {
              "name": "Válvulas linfáticas",
              "description": "Limitam refluxo nos vasos coletores.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Recebem fluido intersticial. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Capilares linfáticos",
            "Vasos coletores",
            "Ducto torácico",
            "Válvulas linfáticas"
          ],
          "correct": 0,
          "explain": "Capilares linfáticos: Recebem fluido intersticial."
        },
        {
          "q": "Transportam linfa com auxílio de válvulas e contrações. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Capilares linfáticos",
            "Vasos coletores",
            "Ducto torácico",
            "Válvulas linfáticas"
          ],
          "correct": 1,
          "explain": "Vasos coletores: Transportam linfa com auxílio de válvulas e contrações."
        },
        {
          "q": "Drena linfa de grande parte do corpo. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Capilares linfáticos",
            "Vasos coletores",
            "Ducto torácico",
            "Válvulas linfáticas"
          ],
          "correct": 2,
          "explain": "Ducto torácico: Drena linfa de grande parte do corpo."
        },
        {
          "q": "Limitam refluxo nos vasos coletores. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Capilares linfáticos",
            "Vasos coletores",
            "Ducto torácico",
            "Válvulas linfáticas"
          ],
          "correct": 3,
          "explain": "Válvulas linfáticas: Limitam refluxo nos vasos coletores."
        },
        {
          "q": "Qual descrição corresponde a Capilares linfáticos?",
          "answers": [
            "Recebem fluido intersticial.",
            "Transportam linfa com auxílio de válvulas e contrações.",
            "Drena linfa de grande parte do corpo.",
            "Limitam refluxo nos vasos coletores."
          ],
          "correct": 0,
          "explain": "Recebem fluido intersticial."
        },
        {
          "q": "Qual descrição corresponde a Vasos coletores?",
          "answers": [
            "Recebem fluido intersticial.",
            "Transportam linfa com auxílio de válvulas e contrações.",
            "Drena linfa de grande parte do corpo.",
            "Limitam refluxo nos vasos coletores."
          ],
          "correct": 1,
          "explain": "Transportam linfa com auxílio de válvulas e contrações."
        }
      ]
    },
    "linfonodos": {
      "title": "Linfonodos",
      "intro": "Explore linfonodos por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 153,
          "file": "02-linfonodos-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Grupos cervicais, axilares e inguinais.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Córtex linfonodal",
              "description": "Contém folículos ricos em linfócitos B.",
              "x": null,
              "y": null
            },
            {
              "name": "Paracórtex",
              "description": "Região associada principalmente a linfócitos T.",
              "x": null,
              "y": null
            },
            {
              "name": "Medula linfonodal",
              "description": "Contém cordões e seios medulares.",
              "x": null,
              "y": null
            },
            {
              "name": "Hilo",
              "description": "Região de passagem de vasos e linfáticos eferentes.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 154,
          "file": "02-linfonodos-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Linfonodo isolado com vasos aferentes e eferente.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Córtex linfonodal",
              "description": "Contém folículos ricos em linfócitos B.",
              "x": null,
              "y": null
            },
            {
              "name": "Paracórtex",
              "description": "Região associada principalmente a linfócitos T.",
              "x": null,
              "y": null
            },
            {
              "name": "Medula linfonodal",
              "description": "Contém cordões e seios medulares.",
              "x": null,
              "y": null
            },
            {
              "name": "Hilo",
              "description": "Região de passagem de vasos e linfáticos eferentes.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 155,
          "file": "02-linfonodos-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte com córtex, paracórtex e medula.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Córtex linfonodal",
              "description": "Contém folículos ricos em linfócitos B.",
              "x": null,
              "y": null
            },
            {
              "name": "Paracórtex",
              "description": "Região associada principalmente a linfócitos T.",
              "x": null,
              "y": null
            },
            {
              "name": "Medula linfonodal",
              "description": "Contém cordões e seios medulares.",
              "x": null,
              "y": null
            },
            {
              "name": "Hilo",
              "description": "Região de passagem de vasos e linfáticos eferentes.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 156,
          "file": "02-linfonodos-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Seios linfáticos e folículos em detalhe.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Córtex linfonodal",
              "description": "Contém folículos ricos em linfócitos B.",
              "x": null,
              "y": null
            },
            {
              "name": "Paracórtex",
              "description": "Região associada principalmente a linfócitos T.",
              "x": null,
              "y": null
            },
            {
              "name": "Medula linfonodal",
              "description": "Contém cordões e seios medulares.",
              "x": null,
              "y": null
            },
            {
              "name": "Hilo",
              "description": "Região de passagem de vasos e linfáticos eferentes.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Contém folículos ricos em linfócitos B. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Córtex linfonodal",
            "Paracórtex",
            "Medula linfonodal",
            "Hilo"
          ],
          "correct": 0,
          "explain": "Córtex linfonodal: Contém folículos ricos em linfócitos B."
        },
        {
          "q": "Região associada principalmente a linfócitos T. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Córtex linfonodal",
            "Paracórtex",
            "Medula linfonodal",
            "Hilo"
          ],
          "correct": 1,
          "explain": "Paracórtex: Região associada principalmente a linfócitos T."
        },
        {
          "q": "Contém cordões e seios medulares. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Córtex linfonodal",
            "Paracórtex",
            "Medula linfonodal",
            "Hilo"
          ],
          "correct": 2,
          "explain": "Medula linfonodal: Contém cordões e seios medulares."
        },
        {
          "q": "Região de passagem de vasos e linfáticos eferentes. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Córtex linfonodal",
            "Paracórtex",
            "Medula linfonodal",
            "Hilo"
          ],
          "correct": 3,
          "explain": "Hilo: Região de passagem de vasos e linfáticos eferentes."
        },
        {
          "q": "Qual descrição corresponde a Córtex linfonodal?",
          "answers": [
            "Contém folículos ricos em linfócitos B.",
            "Região associada principalmente a linfócitos T.",
            "Contém cordões e seios medulares.",
            "Região de passagem de vasos e linfáticos eferentes."
          ],
          "correct": 0,
          "explain": "Contém folículos ricos em linfócitos B."
        },
        {
          "q": "Qual descrição corresponde a Paracórtex?",
          "answers": [
            "Contém folículos ricos em linfócitos B.",
            "Região associada principalmente a linfócitos T.",
            "Contém cordões e seios medulares.",
            "Região de passagem de vasos e linfáticos eferentes."
          ],
          "correct": 1,
          "explain": "Região associada principalmente a linfócitos T."
        }
      ]
    },
    "baco": {
      "title": "Baço",
      "intro": "Explore baço por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 157,
          "file": "03-baco-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Baço em face visceral com hilo.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Polpa branca",
              "description": "Tecido linfoide associado a vasos arteriais.",
              "x": null,
              "y": null
            },
            {
              "name": "Polpa vermelha",
              "description": "Participa da remoção de hemácias alteradas ou envelhecidas.",
              "x": null,
              "y": null
            },
            {
              "name": "Cápsula esplênica",
              "description": "Envoltório conjuntivo do órgão.",
              "x": null,
              "y": null
            },
            {
              "name": "Hilo esplênico",
              "description": "Região de entrada e saída dos vasos.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 158,
          "file": "03-baco-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Relações com estômago e rim esquerdo.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Polpa branca",
              "description": "Tecido linfoide associado a vasos arteriais.",
              "x": null,
              "y": null
            },
            {
              "name": "Polpa vermelha",
              "description": "Participa da remoção de hemácias alteradas ou envelhecidas.",
              "x": null,
              "y": null
            },
            {
              "name": "Cápsula esplênica",
              "description": "Envoltório conjuntivo do órgão.",
              "x": null,
              "y": null
            },
            {
              "name": "Hilo esplênico",
              "description": "Região de entrada e saída dos vasos.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 159,
          "file": "03-baco-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte com polpa vermelha e branca.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Polpa branca",
              "description": "Tecido linfoide associado a vasos arteriais.",
              "x": null,
              "y": null
            },
            {
              "name": "Polpa vermelha",
              "description": "Participa da remoção de hemácias alteradas ou envelhecidas.",
              "x": null,
              "y": null
            },
            {
              "name": "Cápsula esplênica",
              "description": "Envoltório conjuntivo do órgão.",
              "x": null,
              "y": null
            },
            {
              "name": "Hilo esplênico",
              "description": "Região de entrada e saída dos vasos.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 160,
          "file": "03-baco-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Polpa branca ao redor de arteríola central.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Polpa branca",
              "description": "Tecido linfoide associado a vasos arteriais.",
              "x": null,
              "y": null
            },
            {
              "name": "Polpa vermelha",
              "description": "Participa da remoção de hemácias alteradas ou envelhecidas.",
              "x": null,
              "y": null
            },
            {
              "name": "Cápsula esplênica",
              "description": "Envoltório conjuntivo do órgão.",
              "x": null,
              "y": null
            },
            {
              "name": "Hilo esplênico",
              "description": "Região de entrada e saída dos vasos.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Tecido linfoide associado a vasos arteriais. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Polpa branca",
            "Polpa vermelha",
            "Cápsula esplênica",
            "Hilo esplênico"
          ],
          "correct": 0,
          "explain": "Polpa branca: Tecido linfoide associado a vasos arteriais."
        },
        {
          "q": "Participa da remoção de hemácias alteradas ou envelhecidas. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Polpa branca",
            "Polpa vermelha",
            "Cápsula esplênica",
            "Hilo esplênico"
          ],
          "correct": 1,
          "explain": "Polpa vermelha: Participa da remoção de hemácias alteradas ou envelhecidas."
        },
        {
          "q": "Envoltório conjuntivo do órgão. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Polpa branca",
            "Polpa vermelha",
            "Cápsula esplênica",
            "Hilo esplênico"
          ],
          "correct": 2,
          "explain": "Cápsula esplênica: Envoltório conjuntivo do órgão."
        },
        {
          "q": "Região de entrada e saída dos vasos. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Polpa branca",
            "Polpa vermelha",
            "Cápsula esplênica",
            "Hilo esplênico"
          ],
          "correct": 3,
          "explain": "Hilo esplênico: Região de entrada e saída dos vasos."
        },
        {
          "q": "Qual descrição corresponde a Polpa branca?",
          "answers": [
            "Tecido linfoide associado a vasos arteriais.",
            "Participa da remoção de hemácias alteradas ou envelhecidas.",
            "Envoltório conjuntivo do órgão.",
            "Região de entrada e saída dos vasos."
          ],
          "correct": 0,
          "explain": "Tecido linfoide associado a vasos arteriais."
        },
        {
          "q": "Qual descrição corresponde a Polpa vermelha?",
          "answers": [
            "Tecido linfoide associado a vasos arteriais.",
            "Participa da remoção de hemácias alteradas ou envelhecidas.",
            "Envoltório conjuntivo do órgão.",
            "Região de entrada e saída dos vasos."
          ],
          "correct": 1,
          "explain": "Participa da remoção de hemácias alteradas ou envelhecidas."
        }
      ]
    },
    "timo": {
      "title": "Timo",
      "intro": "Explore timo por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 161,
          "file": "04-timo-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Timo bilobado no mediastino anterior.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Córtex tímico",
              "description": "Contém muitos timócitos em desenvolvimento.",
              "x": null,
              "y": null
            },
            {
              "name": "Medula tímica",
              "description": "Participa de etapas de seleção e maturação dos linfócitos T.",
              "x": null,
              "y": null
            },
            {
              "name": "Corpúsculos de Hassall",
              "description": "Estruturas epiteliais características da medula.",
              "x": null,
              "y": null
            },
            {
              "name": "Cápsula tímica",
              "description": "Envoltório conjuntivo que emite septos.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 162,
          "file": "04-timo-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Timo isolado com lobulações.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Córtex tímico",
              "description": "Contém muitos timócitos em desenvolvimento.",
              "x": null,
              "y": null
            },
            {
              "name": "Medula tímica",
              "description": "Participa de etapas de seleção e maturação dos linfócitos T.",
              "x": null,
              "y": null
            },
            {
              "name": "Corpúsculos de Hassall",
              "description": "Estruturas epiteliais características da medula.",
              "x": null,
              "y": null
            },
            {
              "name": "Cápsula tímica",
              "description": "Envoltório conjuntivo que emite septos.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 163,
          "file": "04-timo-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte de lóbulo com córtex e medula.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Córtex tímico",
              "description": "Contém muitos timócitos em desenvolvimento.",
              "x": null,
              "y": null
            },
            {
              "name": "Medula tímica",
              "description": "Participa de etapas de seleção e maturação dos linfócitos T.",
              "x": null,
              "y": null
            },
            {
              "name": "Corpúsculos de Hassall",
              "description": "Estruturas epiteliais características da medula.",
              "x": null,
              "y": null
            },
            {
              "name": "Cápsula tímica",
              "description": "Envoltório conjuntivo que emite septos.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 164,
          "file": "04-timo-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Corpúsculos tímicos em detalhe medular.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Córtex tímico",
              "description": "Contém muitos timócitos em desenvolvimento.",
              "x": null,
              "y": null
            },
            {
              "name": "Medula tímica",
              "description": "Participa de etapas de seleção e maturação dos linfócitos T.",
              "x": null,
              "y": null
            },
            {
              "name": "Corpúsculos de Hassall",
              "description": "Estruturas epiteliais características da medula.",
              "x": null,
              "y": null
            },
            {
              "name": "Cápsula tímica",
              "description": "Envoltório conjuntivo que emite septos.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Contém muitos timócitos em desenvolvimento. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Córtex tímico",
            "Medula tímica",
            "Corpúsculos de Hassall",
            "Cápsula tímica"
          ],
          "correct": 0,
          "explain": "Córtex tímico: Contém muitos timócitos em desenvolvimento."
        },
        {
          "q": "Participa de etapas de seleção e maturação dos linfócitos T. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Córtex tímico",
            "Medula tímica",
            "Corpúsculos de Hassall",
            "Cápsula tímica"
          ],
          "correct": 1,
          "explain": "Medula tímica: Participa de etapas de seleção e maturação dos linfócitos T."
        },
        {
          "q": "Estruturas epiteliais características da medula. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Córtex tímico",
            "Medula tímica",
            "Corpúsculos de Hassall",
            "Cápsula tímica"
          ],
          "correct": 2,
          "explain": "Corpúsculos de Hassall: Estruturas epiteliais características da medula."
        },
        {
          "q": "Envoltório conjuntivo que emite septos. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Córtex tímico",
            "Medula tímica",
            "Corpúsculos de Hassall",
            "Cápsula tímica"
          ],
          "correct": 3,
          "explain": "Cápsula tímica: Envoltório conjuntivo que emite septos."
        },
        {
          "q": "Qual descrição corresponde a Córtex tímico?",
          "answers": [
            "Contém muitos timócitos em desenvolvimento.",
            "Participa de etapas de seleção e maturação dos linfócitos T.",
            "Estruturas epiteliais características da medula.",
            "Envoltório conjuntivo que emite septos."
          ],
          "correct": 0,
          "explain": "Contém muitos timócitos em desenvolvimento."
        },
        {
          "q": "Qual descrição corresponde a Medula tímica?",
          "answers": [
            "Contém muitos timócitos em desenvolvimento.",
            "Participa de etapas de seleção e maturação dos linfócitos T.",
            "Estruturas epiteliais características da medula.",
            "Envoltório conjuntivo que emite septos."
          ],
          "correct": 1,
          "explain": "Participa de etapas de seleção e maturação dos linfócitos T."
        }
      ]
    },
    "medula-ossea": {
      "title": "Medula óssea",
      "intro": "Explore medula óssea por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 165,
          "file": "05-medula-ossea-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Osso longo com medula e tecido trabecular.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Medula óssea vermelha",
              "description": "Local importante de hematopoese.",
              "x": null,
              "y": null
            },
            {
              "name": "Células-tronco hematopoéticas",
              "description": "Originam diferentes linhagens de células sanguíneas.",
              "x": null,
              "y": null
            },
            {
              "name": "Sinusoides medulares",
              "description": "Vasos relacionados à passagem de células para a circulação.",
              "x": null,
              "y": null
            },
            {
              "name": "Medula óssea amarela",
              "description": "Apresenta maior proporção de tecido adiposo.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 166,
          "file": "05-medula-ossea-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Medula vermelha em osso esponjoso.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Medula óssea vermelha",
              "description": "Local importante de hematopoese.",
              "x": null,
              "y": null
            },
            {
              "name": "Células-tronco hematopoéticas",
              "description": "Originam diferentes linhagens de células sanguíneas.",
              "x": null,
              "y": null
            },
            {
              "name": "Sinusoides medulares",
              "description": "Vasos relacionados à passagem de células para a circulação.",
              "x": null,
              "y": null
            },
            {
              "name": "Medula óssea amarela",
              "description": "Apresenta maior proporção de tecido adiposo.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 167,
          "file": "05-medula-ossea-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte de nicho hematopoético com sinusoides.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Medula óssea vermelha",
              "description": "Local importante de hematopoese.",
              "x": null,
              "y": null
            },
            {
              "name": "Células-tronco hematopoéticas",
              "description": "Originam diferentes linhagens de células sanguíneas.",
              "x": null,
              "y": null
            },
            {
              "name": "Sinusoides medulares",
              "description": "Vasos relacionados à passagem de células para a circulação.",
              "x": null,
              "y": null
            },
            {
              "name": "Medula óssea amarela",
              "description": "Apresenta maior proporção de tecido adiposo.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 168,
          "file": "05-medula-ossea-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Medula amarela adiposa em cavidade medular.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Medula óssea vermelha",
              "description": "Local importante de hematopoese.",
              "x": null,
              "y": null
            },
            {
              "name": "Células-tronco hematopoéticas",
              "description": "Originam diferentes linhagens de células sanguíneas.",
              "x": null,
              "y": null
            },
            {
              "name": "Sinusoides medulares",
              "description": "Vasos relacionados à passagem de células para a circulação.",
              "x": null,
              "y": null
            },
            {
              "name": "Medula óssea amarela",
              "description": "Apresenta maior proporção de tecido adiposo.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Local importante de hematopoese. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Medula óssea vermelha",
            "Células-tronco hematopoéticas",
            "Sinusoides medulares",
            "Medula óssea amarela"
          ],
          "correct": 0,
          "explain": "Medula óssea vermelha: Local importante de hematopoese."
        },
        {
          "q": "Originam diferentes linhagens de células sanguíneas. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Medula óssea vermelha",
            "Células-tronco hematopoéticas",
            "Sinusoides medulares",
            "Medula óssea amarela"
          ],
          "correct": 1,
          "explain": "Células-tronco hematopoéticas: Originam diferentes linhagens de células sanguíneas."
        },
        {
          "q": "Vasos relacionados à passagem de células para a circulação. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Medula óssea vermelha",
            "Células-tronco hematopoéticas",
            "Sinusoides medulares",
            "Medula óssea amarela"
          ],
          "correct": 2,
          "explain": "Sinusoides medulares: Vasos relacionados à passagem de células para a circulação."
        },
        {
          "q": "Apresenta maior proporção de tecido adiposo. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Medula óssea vermelha",
            "Células-tronco hematopoéticas",
            "Sinusoides medulares",
            "Medula óssea amarela"
          ],
          "correct": 3,
          "explain": "Medula óssea amarela: Apresenta maior proporção de tecido adiposo."
        },
        {
          "q": "Qual descrição corresponde a Medula óssea vermelha?",
          "answers": [
            "Local importante de hematopoese.",
            "Originam diferentes linhagens de células sanguíneas.",
            "Vasos relacionados à passagem de células para a circulação.",
            "Apresenta maior proporção de tecido adiposo."
          ],
          "correct": 0,
          "explain": "Local importante de hematopoese."
        },
        {
          "q": "Qual descrição corresponde a Células-tronco hematopoéticas?",
          "answers": [
            "Local importante de hematopoese.",
            "Originam diferentes linhagens de células sanguíneas.",
            "Vasos relacionados à passagem de células para a circulação.",
            "Apresenta maior proporção de tecido adiposo."
          ],
          "correct": 1,
          "explain": "Originam diferentes linhagens de células sanguíneas."
        }
      ]
    },
    "celulas-imunes": {
      "title": "Células imunes",
      "intro": "Explore células imunes por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 169,
          "file": "06-celulas-imunes-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Neutrófilo isolado com núcleo multilobulado.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Neutrófilos",
              "description": "Participam da resposta inata e fagocitose.",
              "x": null,
              "y": null
            },
            {
              "name": "Linfócitos B",
              "description": "Podem originar células produtoras de anticorpos.",
              "x": null,
              "y": null
            },
            {
              "name": "Linfócitos T",
              "description": "Participam de respostas adaptativas celulares e regulatórias.",
              "x": null,
              "y": null
            },
            {
              "name": "Macrófagos",
              "description": "Fagocitam materiais e participam da sinalização imune.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 170,
          "file": "06-celulas-imunes-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Linfócito com núcleo denso e citoplasma estreito.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Neutrófilos",
              "description": "Participam da resposta inata e fagocitose.",
              "x": null,
              "y": null
            },
            {
              "name": "Linfócitos B",
              "description": "Podem originar células produtoras de anticorpos.",
              "x": null,
              "y": null
            },
            {
              "name": "Linfócitos T",
              "description": "Participam de respostas adaptativas celulares e regulatórias.",
              "x": null,
              "y": null
            },
            {
              "name": "Macrófagos",
              "description": "Fagocitam materiais e participam da sinalização imune.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 171,
          "file": "06-celulas-imunes-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Monócito com núcleo reniforme.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Neutrófilos",
              "description": "Participam da resposta inata e fagocitose.",
              "x": null,
              "y": null
            },
            {
              "name": "Linfócitos B",
              "description": "Podem originar células produtoras de anticorpos.",
              "x": null,
              "y": null
            },
            {
              "name": "Linfócitos T",
              "description": "Participam de respostas adaptativas celulares e regulatórias.",
              "x": null,
              "y": null
            },
            {
              "name": "Macrófagos",
              "description": "Fagocitam materiais e participam da sinalização imune.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 172,
          "file": "06-celulas-imunes-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Macrófago tecidual em interação fagocítica.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Neutrófilos",
              "description": "Participam da resposta inata e fagocitose.",
              "x": null,
              "y": null
            },
            {
              "name": "Linfócitos B",
              "description": "Podem originar células produtoras de anticorpos.",
              "x": null,
              "y": null
            },
            {
              "name": "Linfócitos T",
              "description": "Participam de respostas adaptativas celulares e regulatórias.",
              "x": null,
              "y": null
            },
            {
              "name": "Macrófagos",
              "description": "Fagocitam materiais e participam da sinalização imune.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Participam da resposta inata e fagocitose. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Neutrófilos",
            "Linfócitos B",
            "Linfócitos T",
            "Macrófagos"
          ],
          "correct": 0,
          "explain": "Neutrófilos: Participam da resposta inata e fagocitose."
        },
        {
          "q": "Podem originar células produtoras de anticorpos. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Neutrófilos",
            "Linfócitos B",
            "Linfócitos T",
            "Macrófagos"
          ],
          "correct": 1,
          "explain": "Linfócitos B: Podem originar células produtoras de anticorpos."
        },
        {
          "q": "Participam de respostas adaptativas celulares e regulatórias. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Neutrófilos",
            "Linfócitos B",
            "Linfócitos T",
            "Macrófagos"
          ],
          "correct": 2,
          "explain": "Linfócitos T: Participam de respostas adaptativas celulares e regulatórias."
        },
        {
          "q": "Fagocitam materiais e participam da sinalização imune. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Neutrófilos",
            "Linfócitos B",
            "Linfócitos T",
            "Macrófagos"
          ],
          "correct": 3,
          "explain": "Macrófagos: Fagocitam materiais e participam da sinalização imune."
        },
        {
          "q": "Qual descrição corresponde a Neutrófilos?",
          "answers": [
            "Participam da resposta inata e fagocitose.",
            "Podem originar células produtoras de anticorpos.",
            "Participam de respostas adaptativas celulares e regulatórias.",
            "Fagocitam materiais e participam da sinalização imune."
          ],
          "correct": 0,
          "explain": "Participam da resposta inata e fagocitose."
        },
        {
          "q": "Qual descrição corresponde a Linfócitos B?",
          "answers": [
            "Participam da resposta inata e fagocitose.",
            "Podem originar células produtoras de anticorpos.",
            "Participam de respostas adaptativas celulares e regulatórias.",
            "Fagocitam materiais e participam da sinalização imune."
          ],
          "correct": 1,
          "explain": "Podem originar células produtoras de anticorpos."
        }
      ]
    },
    "circulacao-linfatica": {
      "title": "Circulação linfática",
      "intro": "Explore circulação linfática por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 173,
          "file": "07-circulacao-linfatica-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Rede linfática regional até ducto torácico.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Fluido intersticial",
              "description": "Líquido presente entre as células dos tecidos.",
              "x": null,
              "y": null
            },
            {
              "name": "Capilar linfático",
              "description": "Recebe parte do fluido intersticial.",
              "x": null,
              "y": null
            },
            {
              "name": "Linfonodo",
              "description": "Filtra linfa e organiza interações imunes.",
              "x": null,
              "y": null
            },
            {
              "name": "Ângulo venoso",
              "description": "Região de retorno da linfa à circulação venosa.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 174,
          "file": "07-circulacao-linfatica-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Capilar linfático e fluido intersticial.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Fluido intersticial",
              "description": "Líquido presente entre as células dos tecidos.",
              "x": null,
              "y": null
            },
            {
              "name": "Capilar linfático",
              "description": "Recebe parte do fluido intersticial.",
              "x": null,
              "y": null
            },
            {
              "name": "Linfonodo",
              "description": "Filtra linfa e organiza interações imunes.",
              "x": null,
              "y": null
            },
            {
              "name": "Ângulo venoso",
              "description": "Região de retorno da linfa à circulação venosa.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 175,
          "file": "07-circulacao-linfatica-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Vaso coletor com válvulas e musculatura.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Fluido intersticial",
              "description": "Líquido presente entre as células dos tecidos.",
              "x": null,
              "y": null
            },
            {
              "name": "Capilar linfático",
              "description": "Recebe parte do fluido intersticial.",
              "x": null,
              "y": null
            },
            {
              "name": "Linfonodo",
              "description": "Filtra linfa e organiza interações imunes.",
              "x": null,
              "y": null
            },
            {
              "name": "Ângulo venoso",
              "description": "Região de retorno da linfa à circulação venosa.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 176,
          "file": "07-circulacao-linfatica-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Ducto torácico e ângulo venoso esquerdo.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Fluido intersticial",
              "description": "Líquido presente entre as células dos tecidos.",
              "x": null,
              "y": null
            },
            {
              "name": "Capilar linfático",
              "description": "Recebe parte do fluido intersticial.",
              "x": null,
              "y": null
            },
            {
              "name": "Linfonodo",
              "description": "Filtra linfa e organiza interações imunes.",
              "x": null,
              "y": null
            },
            {
              "name": "Ângulo venoso",
              "description": "Região de retorno da linfa à circulação venosa.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Líquido presente entre as células dos tecidos. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Fluido intersticial",
            "Capilar linfático",
            "Linfonodo",
            "Ângulo venoso"
          ],
          "correct": 0,
          "explain": "Fluido intersticial: Líquido presente entre as células dos tecidos."
        },
        {
          "q": "Recebe parte do fluido intersticial. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Fluido intersticial",
            "Capilar linfático",
            "Linfonodo",
            "Ângulo venoso"
          ],
          "correct": 1,
          "explain": "Capilar linfático: Recebe parte do fluido intersticial."
        },
        {
          "q": "Filtra linfa e organiza interações imunes. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Fluido intersticial",
            "Capilar linfático",
            "Linfonodo",
            "Ângulo venoso"
          ],
          "correct": 2,
          "explain": "Linfonodo: Filtra linfa e organiza interações imunes."
        },
        {
          "q": "Região de retorno da linfa à circulação venosa. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Fluido intersticial",
            "Capilar linfático",
            "Linfonodo",
            "Ângulo venoso"
          ],
          "correct": 3,
          "explain": "Ângulo venoso: Região de retorno da linfa à circulação venosa."
        },
        {
          "q": "Qual descrição corresponde a Fluido intersticial?",
          "answers": [
            "Líquido presente entre as células dos tecidos.",
            "Recebe parte do fluido intersticial.",
            "Filtra linfa e organiza interações imunes.",
            "Região de retorno da linfa à circulação venosa."
          ],
          "correct": 0,
          "explain": "Líquido presente entre as células dos tecidos."
        },
        {
          "q": "Qual descrição corresponde a Capilar linfático?",
          "answers": [
            "Líquido presente entre as células dos tecidos.",
            "Recebe parte do fluido intersticial.",
            "Filtra linfa e organiza interações imunes.",
            "Região de retorno da linfa à circulação venosa."
          ],
          "correct": 1,
          "explain": "Recebe parte do fluido intersticial."
        }
      ]
    },
    "resposta-imune": {
      "title": "Resposta imune",
      "intro": "Explore resposta imune por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 177,
          "file": "08-resposta-imune-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Macrófago fagocitando partícula em tecido.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Antígeno",
              "description": "Estrutura molecular reconhecível pelo sistema imune adaptativo.",
              "x": null,
              "y": null
            },
            {
              "name": "Célula apresentadora de antígeno",
              "description": "Apresenta fragmentos antigênicos a linfócitos em contextos apropriados.",
              "x": null,
              "y": null
            },
            {
              "name": "Anticorpo",
              "description": "Proteína produzida por células da linhagem B que reconhece antígenos.",
              "x": null,
              "y": null
            },
            {
              "name": "Células de memória",
              "description": "Contribuem para resposta adaptativa subsequente.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 178,
          "file": "08-resposta-imune-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Célula dendrítica em contato com linfócito T.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Antígeno",
              "description": "Estrutura molecular reconhecível pelo sistema imune adaptativo.",
              "x": null,
              "y": null
            },
            {
              "name": "Célula apresentadora de antígeno",
              "description": "Apresenta fragmentos antigênicos a linfócitos em contextos apropriados.",
              "x": null,
              "y": null
            },
            {
              "name": "Anticorpo",
              "description": "Proteína produzida por células da linhagem B que reconhece antígenos.",
              "x": null,
              "y": null
            },
            {
              "name": "Células de memória",
              "description": "Contribuem para resposta adaptativa subsequente.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 179,
          "file": "08-resposta-imune-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Plasmócito secretando anticorpos em contexto celular.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Antígeno",
              "description": "Estrutura molecular reconhecível pelo sistema imune adaptativo.",
              "x": null,
              "y": null
            },
            {
              "name": "Célula apresentadora de antígeno",
              "description": "Apresenta fragmentos antigênicos a linfócitos em contextos apropriados.",
              "x": null,
              "y": null
            },
            {
              "name": "Anticorpo",
              "description": "Proteína produzida por células da linhagem B que reconhece antígenos.",
              "x": null,
              "y": null
            },
            {
              "name": "Células de memória",
              "description": "Contribuem para resposta adaptativa subsequente.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 180,
          "file": "08-resposta-imune-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Linfócito citotóxico em contato com célula-alvo.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Antígeno",
              "description": "Estrutura molecular reconhecível pelo sistema imune adaptativo.",
              "x": null,
              "y": null
            },
            {
              "name": "Célula apresentadora de antígeno",
              "description": "Apresenta fragmentos antigênicos a linfócitos em contextos apropriados.",
              "x": null,
              "y": null
            },
            {
              "name": "Anticorpo",
              "description": "Proteína produzida por células da linhagem B que reconhece antígenos.",
              "x": null,
              "y": null
            },
            {
              "name": "Células de memória",
              "description": "Contribuem para resposta adaptativa subsequente.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Estrutura molecular reconhecível pelo sistema imune adaptativo. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Antígeno",
            "Célula apresentadora de antígeno",
            "Anticorpo",
            "Células de memória"
          ],
          "correct": 0,
          "explain": "Antígeno: Estrutura molecular reconhecível pelo sistema imune adaptativo."
        },
        {
          "q": "Apresenta fragmentos antigênicos a linfócitos em contextos apropriados. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Antígeno",
            "Célula apresentadora de antígeno",
            "Anticorpo",
            "Células de memória"
          ],
          "correct": 1,
          "explain": "Célula apresentadora de antígeno: Apresenta fragmentos antigênicos a linfócitos em contextos apropriados."
        },
        {
          "q": "Proteína produzida por células da linhagem B que reconhece antígenos. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Antígeno",
            "Célula apresentadora de antígeno",
            "Anticorpo",
            "Células de memória"
          ],
          "correct": 2,
          "explain": "Anticorpo: Proteína produzida por células da linhagem B que reconhece antígenos."
        },
        {
          "q": "Contribuem para resposta adaptativa subsequente. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Antígeno",
            "Célula apresentadora de antígeno",
            "Anticorpo",
            "Células de memória"
          ],
          "correct": 3,
          "explain": "Células de memória: Contribuem para resposta adaptativa subsequente."
        },
        {
          "q": "Qual descrição corresponde a Antígeno?",
          "answers": [
            "Estrutura molecular reconhecível pelo sistema imune adaptativo.",
            "Apresenta fragmentos antigênicos a linfócitos em contextos apropriados.",
            "Proteína produzida por células da linhagem B que reconhece antígenos.",
            "Contribuem para resposta adaptativa subsequente."
          ],
          "correct": 0,
          "explain": "Estrutura molecular reconhecível pelo sistema imune adaptativo."
        },
        {
          "q": "Qual descrição corresponde a Célula apresentadora de antígeno?",
          "answers": [
            "Estrutura molecular reconhecível pelo sistema imune adaptativo.",
            "Apresenta fragmentos antigênicos a linfócitos em contextos apropriados.",
            "Proteína produzida por células da linhagem B que reconhece antígenos.",
            "Contribuem para resposta adaptativa subsequente."
          ],
          "correct": 1,
          "explain": "Apresenta fragmentos antigênicos a linfócitos em contextos apropriados."
        }
      ]
    }
  },
  "reprodutor": {
    "anatomia-feminina": {
      "title": "Anatomia feminina",
      "intro": "Explore anatomia feminina por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 181,
          "file": "01-anatomia-feminina-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Órgãos reprodutores internos femininos em vista anterior.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Útero",
              "description": "Órgão muscular que abriga desenvolvimento gestacional.",
              "x": null,
              "y": null
            },
            {
              "name": "Ovários",
              "description": "Produzem oócitos e hormônios.",
              "x": null,
              "y": null
            },
            {
              "name": "Tubas uterinas",
              "description": "Conduzem oócito ou embrião inicial em direção ao útero.",
              "x": null,
              "y": null
            },
            {
              "name": "Vagina",
              "description": "Canal fibromuscular que comunica colo uterino e vestíbulo.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 182,
          "file": "01-anatomia-feminina-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Corte sagital pélvico feminino.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Útero",
              "description": "Órgão muscular que abriga desenvolvimento gestacional.",
              "x": null,
              "y": null
            },
            {
              "name": "Ovários",
              "description": "Produzem oócitos e hormônios.",
              "x": null,
              "y": null
            },
            {
              "name": "Tubas uterinas",
              "description": "Conduzem oócito ou embrião inicial em direção ao útero.",
              "x": null,
              "y": null
            },
            {
              "name": "Vagina",
              "description": "Canal fibromuscular que comunica colo uterino e vestíbulo.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 183,
          "file": "01-anatomia-feminina-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Relações de útero, bexiga e reto.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Útero",
              "description": "Órgão muscular que abriga desenvolvimento gestacional.",
              "x": null,
              "y": null
            },
            {
              "name": "Ovários",
              "description": "Produzem oócitos e hormônios.",
              "x": null,
              "y": null
            },
            {
              "name": "Tubas uterinas",
              "description": "Conduzem oócito ou embrião inicial em direção ao útero.",
              "x": null,
              "y": null
            },
            {
              "name": "Vagina",
              "description": "Canal fibromuscular que comunica colo uterino e vestíbulo.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 184,
          "file": "01-anatomia-feminina-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Vulva em representação médica não sexualizada.",
          "ready": false,
          "mapped": false,
          "points": [
            {
              "name": "Útero",
              "description": "Órgão muscular que abriga desenvolvimento gestacional.",
              "x": null,
              "y": null
            },
            {
              "name": "Ovários",
              "description": "Produzem oócitos e hormônios.",
              "x": null,
              "y": null
            },
            {
              "name": "Tubas uterinas",
              "description": "Conduzem oócito ou embrião inicial em direção ao útero.",
              "x": null,
              "y": null
            },
            {
              "name": "Vagina",
              "description": "Canal fibromuscular que comunica colo uterino e vestíbulo.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Órgão muscular que abriga desenvolvimento gestacional. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Útero",
            "Ovários",
            "Tubas uterinas",
            "Vagina"
          ],
          "correct": 0,
          "explain": "Útero: Órgão muscular que abriga desenvolvimento gestacional."
        },
        {
          "q": "Produzem oócitos e hormônios. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Útero",
            "Ovários",
            "Tubas uterinas",
            "Vagina"
          ],
          "correct": 1,
          "explain": "Ovários: Produzem oócitos e hormônios."
        },
        {
          "q": "Conduzem oócito ou embrião inicial em direção ao útero. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Útero",
            "Ovários",
            "Tubas uterinas",
            "Vagina"
          ],
          "correct": 2,
          "explain": "Tubas uterinas: Conduzem oócito ou embrião inicial em direção ao útero."
        },
        {
          "q": "Canal fibromuscular que comunica colo uterino e vestíbulo. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Útero",
            "Ovários",
            "Tubas uterinas",
            "Vagina"
          ],
          "correct": 3,
          "explain": "Vagina: Canal fibromuscular que comunica colo uterino e vestíbulo."
        },
        {
          "q": "Qual descrição corresponde a Útero?",
          "answers": [
            "Órgão muscular que abriga desenvolvimento gestacional.",
            "Produzem oócitos e hormônios.",
            "Conduzem oócito ou embrião inicial em direção ao útero.",
            "Canal fibromuscular que comunica colo uterino e vestíbulo."
          ],
          "correct": 0,
          "explain": "Órgão muscular que abriga desenvolvimento gestacional."
        },
        {
          "q": "Qual descrição corresponde a Ovários?",
          "answers": [
            "Órgão muscular que abriga desenvolvimento gestacional.",
            "Produzem oócitos e hormônios.",
            "Conduzem oócito ou embrião inicial em direção ao útero.",
            "Canal fibromuscular que comunica colo uterino e vestíbulo."
          ],
          "correct": 1,
          "explain": "Produzem oócitos e hormônios."
        }
      ]
    },
    "utero": {
      "title": "Útero",
      "intro": "Explore útero por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 185,
          "file": "02-utero-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Útero anterior com corpo, fundo e colo.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Endométrio",
              "description": "Mucosa uterina que sofre alterações cíclicas.",
              "x": null,
              "y": null
            },
            {
              "name": "Miométrio",
              "description": "Camada muscular lisa da parede uterina.",
              "x": null,
              "y": null
            },
            {
              "name": "Fundo uterino",
              "description": "Porção superior do útero.",
              "x": null,
              "y": null
            },
            {
              "name": "Colo uterino",
              "description": "Região inferior que comunica cavidade uterina e vagina.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 186,
          "file": "02-utero-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Corte coronal da cavidade uterina.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Endométrio",
              "description": "Mucosa uterina que sofre alterações cíclicas.",
              "x": null,
              "y": null
            },
            {
              "name": "Miométrio",
              "description": "Camada muscular lisa da parede uterina.",
              "x": null,
              "y": null
            },
            {
              "name": "Fundo uterino",
              "description": "Porção superior do útero.",
              "x": null,
              "y": null
            },
            {
              "name": "Colo uterino",
              "description": "Região inferior que comunica cavidade uterina e vagina.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 187,
          "file": "02-utero-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte da parede com endométrio e miométrio.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Endométrio",
              "description": "Mucosa uterina que sofre alterações cíclicas.",
              "x": null,
              "y": null
            },
            {
              "name": "Miométrio",
              "description": "Camada muscular lisa da parede uterina.",
              "x": null,
              "y": null
            },
            {
              "name": "Fundo uterino",
              "description": "Porção superior do útero.",
              "x": null,
              "y": null
            },
            {
              "name": "Colo uterino",
              "description": "Região inferior que comunica cavidade uterina e vagina.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 188,
          "file": "02-utero-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Colo uterino e fórnices vaginais.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Endométrio",
              "description": "Mucosa uterina que sofre alterações cíclicas.",
              "x": null,
              "y": null
            },
            {
              "name": "Miométrio",
              "description": "Camada muscular lisa da parede uterina.",
              "x": null,
              "y": null
            },
            {
              "name": "Fundo uterino",
              "description": "Porção superior do útero.",
              "x": null,
              "y": null
            },
            {
              "name": "Colo uterino",
              "description": "Região inferior que comunica cavidade uterina e vagina.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Mucosa uterina que sofre alterações cíclicas. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Endométrio",
            "Miométrio",
            "Fundo uterino",
            "Colo uterino"
          ],
          "correct": 0,
          "explain": "Endométrio: Mucosa uterina que sofre alterações cíclicas."
        },
        {
          "q": "Camada muscular lisa da parede uterina. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Endométrio",
            "Miométrio",
            "Fundo uterino",
            "Colo uterino"
          ],
          "correct": 1,
          "explain": "Miométrio: Camada muscular lisa da parede uterina."
        },
        {
          "q": "Porção superior do útero. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Endométrio",
            "Miométrio",
            "Fundo uterino",
            "Colo uterino"
          ],
          "correct": 2,
          "explain": "Fundo uterino: Porção superior do útero."
        },
        {
          "q": "Região inferior que comunica cavidade uterina e vagina. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Endométrio",
            "Miométrio",
            "Fundo uterino",
            "Colo uterino"
          ],
          "correct": 3,
          "explain": "Colo uterino: Região inferior que comunica cavidade uterina e vagina."
        },
        {
          "q": "Qual descrição corresponde a Endométrio?",
          "answers": [
            "Mucosa uterina que sofre alterações cíclicas.",
            "Camada muscular lisa da parede uterina.",
            "Porção superior do útero.",
            "Região inferior que comunica cavidade uterina e vagina."
          ],
          "correct": 0,
          "explain": "Mucosa uterina que sofre alterações cíclicas."
        },
        {
          "q": "Qual descrição corresponde a Miométrio?",
          "answers": [
            "Mucosa uterina que sofre alterações cíclicas.",
            "Camada muscular lisa da parede uterina.",
            "Porção superior do útero.",
            "Região inferior que comunica cavidade uterina e vagina."
          ],
          "correct": 1,
          "explain": "Camada muscular lisa da parede uterina."
        }
      ]
    },
    "tubas-uterinas": {
      "title": "Tubas uterinas",
      "intro": "Explore tubas uterinas por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 189,
          "file": "03-tubas-uterinas-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Tubas uterinas bilaterais em contexto útero-ovário.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Fímbrias",
              "description": "Projeções próximas ao ovário que auxiliam captura do oócito.",
              "x": null,
              "y": null
            },
            {
              "name": "Infundíbulo",
              "description": "Extremidade lateral da tuba uterina.",
              "x": null,
              "y": null
            },
            {
              "name": "Ampola",
              "description": "Segmento dilatado, local frequente de fecundação.",
              "x": null,
              "y": null
            },
            {
              "name": "Istmo",
              "description": "Segmento estreito próximo ao útero.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 190,
          "file": "03-tubas-uterinas-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Infundíbulo e fímbrias em detalhe.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Fímbrias",
              "description": "Projeções próximas ao ovário que auxiliam captura do oócito.",
              "x": null,
              "y": null
            },
            {
              "name": "Infundíbulo",
              "description": "Extremidade lateral da tuba uterina.",
              "x": null,
              "y": null
            },
            {
              "name": "Ampola",
              "description": "Segmento dilatado, local frequente de fecundação.",
              "x": null,
              "y": null
            },
            {
              "name": "Istmo",
              "description": "Segmento estreito próximo ao útero.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 191,
          "file": "03-tubas-uterinas-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte de ampola com pregas mucosas.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Fímbrias",
              "description": "Projeções próximas ao ovário que auxiliam captura do oócito.",
              "x": null,
              "y": null
            },
            {
              "name": "Infundíbulo",
              "description": "Extremidade lateral da tuba uterina.",
              "x": null,
              "y": null
            },
            {
              "name": "Ampola",
              "description": "Segmento dilatado, local frequente de fecundação.",
              "x": null,
              "y": null
            },
            {
              "name": "Istmo",
              "description": "Segmento estreito próximo ao útero.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 192,
          "file": "03-tubas-uterinas-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Istmo e porção intramural em contexto.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Fímbrias",
              "description": "Projeções próximas ao ovário que auxiliam captura do oócito.",
              "x": null,
              "y": null
            },
            {
              "name": "Infundíbulo",
              "description": "Extremidade lateral da tuba uterina.",
              "x": null,
              "y": null
            },
            {
              "name": "Ampola",
              "description": "Segmento dilatado, local frequente de fecundação.",
              "x": null,
              "y": null
            },
            {
              "name": "Istmo",
              "description": "Segmento estreito próximo ao útero.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Projeções próximas ao ovário que auxiliam captura do oócito. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Fímbrias",
            "Infundíbulo",
            "Ampola",
            "Istmo"
          ],
          "correct": 0,
          "explain": "Fímbrias: Projeções próximas ao ovário que auxiliam captura do oócito."
        },
        {
          "q": "Extremidade lateral da tuba uterina. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Fímbrias",
            "Infundíbulo",
            "Ampola",
            "Istmo"
          ],
          "correct": 1,
          "explain": "Infundíbulo: Extremidade lateral da tuba uterina."
        },
        {
          "q": "Segmento dilatado, local frequente de fecundação. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Fímbrias",
            "Infundíbulo",
            "Ampola",
            "Istmo"
          ],
          "correct": 2,
          "explain": "Ampola: Segmento dilatado, local frequente de fecundação."
        },
        {
          "q": "Segmento estreito próximo ao útero. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Fímbrias",
            "Infundíbulo",
            "Ampola",
            "Istmo"
          ],
          "correct": 3,
          "explain": "Istmo: Segmento estreito próximo ao útero."
        },
        {
          "q": "Qual descrição corresponde a Fímbrias?",
          "answers": [
            "Projeções próximas ao ovário que auxiliam captura do oócito.",
            "Extremidade lateral da tuba uterina.",
            "Segmento dilatado, local frequente de fecundação.",
            "Segmento estreito próximo ao útero."
          ],
          "correct": 0,
          "explain": "Projeções próximas ao ovário que auxiliam captura do oócito."
        },
        {
          "q": "Qual descrição corresponde a Infundíbulo?",
          "answers": [
            "Projeções próximas ao ovário que auxiliam captura do oócito.",
            "Extremidade lateral da tuba uterina.",
            "Segmento dilatado, local frequente de fecundação.",
            "Segmento estreito próximo ao útero."
          ],
          "correct": 1,
          "explain": "Extremidade lateral da tuba uterina."
        }
      ]
    },
    "ovarios": {
      "title": "Ovários",
      "intro": "Explore ovários por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 193,
          "file": "04-ovarios-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Ovários em contexto pélvico.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Córtex ovariano",
              "description": "Região que contém folículos em diferentes estágios.",
              "x": null,
              "y": null
            },
            {
              "name": "Medula ovariana",
              "description": "Contém tecido conjuntivo, vasos e nervos.",
              "x": null,
              "y": null
            },
            {
              "name": "Folículo ovariano",
              "description": "Estrutura que envolve o oócito em desenvolvimento.",
              "x": null,
              "y": null
            },
            {
              "name": "Corpo lúteo",
              "description": "Forma-se após a ovulação e secreta hormônios.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 194,
          "file": "04-ovarios-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Ovário isolado e hilo.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Córtex ovariano",
              "description": "Região que contém folículos em diferentes estágios.",
              "x": null,
              "y": null
            },
            {
              "name": "Medula ovariana",
              "description": "Contém tecido conjuntivo, vasos e nervos.",
              "x": null,
              "y": null
            },
            {
              "name": "Folículo ovariano",
              "description": "Estrutura que envolve o oócito em desenvolvimento.",
              "x": null,
              "y": null
            },
            {
              "name": "Corpo lúteo",
              "description": "Forma-se após a ovulação e secreta hormônios.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 195,
          "file": "04-ovarios-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte mostrando folículos em diferentes estágios.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Córtex ovariano",
              "description": "Região que contém folículos em diferentes estágios.",
              "x": null,
              "y": null
            },
            {
              "name": "Medula ovariana",
              "description": "Contém tecido conjuntivo, vasos e nervos.",
              "x": null,
              "y": null
            },
            {
              "name": "Folículo ovariano",
              "description": "Estrutura que envolve o oócito em desenvolvimento.",
              "x": null,
              "y": null
            },
            {
              "name": "Corpo lúteo",
              "description": "Forma-se após a ovulação e secreta hormônios.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 196,
          "file": "04-ovarios-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Folículo antral e oócito em detalhe.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Córtex ovariano",
              "description": "Região que contém folículos em diferentes estágios.",
              "x": null,
              "y": null
            },
            {
              "name": "Medula ovariana",
              "description": "Contém tecido conjuntivo, vasos e nervos.",
              "x": null,
              "y": null
            },
            {
              "name": "Folículo ovariano",
              "description": "Estrutura que envolve o oócito em desenvolvimento.",
              "x": null,
              "y": null
            },
            {
              "name": "Corpo lúteo",
              "description": "Forma-se após a ovulação e secreta hormônios.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Região que contém folículos em diferentes estágios. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Córtex ovariano",
            "Medula ovariana",
            "Folículo ovariano",
            "Corpo lúteo"
          ],
          "correct": 0,
          "explain": "Córtex ovariano: Região que contém folículos em diferentes estágios."
        },
        {
          "q": "Contém tecido conjuntivo, vasos e nervos. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Córtex ovariano",
            "Medula ovariana",
            "Folículo ovariano",
            "Corpo lúteo"
          ],
          "correct": 1,
          "explain": "Medula ovariana: Contém tecido conjuntivo, vasos e nervos."
        },
        {
          "q": "Estrutura que envolve o oócito em desenvolvimento. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Córtex ovariano",
            "Medula ovariana",
            "Folículo ovariano",
            "Corpo lúteo"
          ],
          "correct": 2,
          "explain": "Folículo ovariano: Estrutura que envolve o oócito em desenvolvimento."
        },
        {
          "q": "Forma-se após a ovulação e secreta hormônios. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Córtex ovariano",
            "Medula ovariana",
            "Folículo ovariano",
            "Corpo lúteo"
          ],
          "correct": 3,
          "explain": "Corpo lúteo: Forma-se após a ovulação e secreta hormônios."
        },
        {
          "q": "Qual descrição corresponde a Córtex ovariano?",
          "answers": [
            "Região que contém folículos em diferentes estágios.",
            "Contém tecido conjuntivo, vasos e nervos.",
            "Estrutura que envolve o oócito em desenvolvimento.",
            "Forma-se após a ovulação e secreta hormônios."
          ],
          "correct": 0,
          "explain": "Região que contém folículos em diferentes estágios."
        },
        {
          "q": "Qual descrição corresponde a Medula ovariana?",
          "answers": [
            "Região que contém folículos em diferentes estágios.",
            "Contém tecido conjuntivo, vasos e nervos.",
            "Estrutura que envolve o oócito em desenvolvimento.",
            "Forma-se após a ovulação e secreta hormônios."
          ],
          "correct": 1,
          "explain": "Contém tecido conjuntivo, vasos e nervos."
        }
      ]
    },
    "anatomia-masculina": {
      "title": "Anatomia masculina",
      "intro": "Explore anatomia masculina por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 197,
          "file": "05-anatomia-masculina-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Sistema reprodutor masculino em corte sagital médico.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Testículos",
              "description": "Órgãos de produção de gametas masculinos e hormônios.",
              "x": null,
              "y": null
            },
            {
              "name": "Epidídimo",
              "description": "Participa da maturação e armazenamento de espermatozoides.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto deferente",
              "description": "Conduz espermatozoides do epidídimo ao trajeto ejaculatório.",
              "x": null,
              "y": null
            },
            {
              "name": "Próstata",
              "description": "Glândula que contribui para o líquido seminal.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 198,
          "file": "05-anatomia-masculina-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Testículos, epidídimos e ductos deferentes.",
          "ready": false,
          "mapped": false,
          "points": [
            {
              "name": "Testículos",
              "description": "Órgãos de produção de gametas masculinos e hormônios.",
              "x": null,
              "y": null
            },
            {
              "name": "Epidídimo",
              "description": "Participa da maturação e armazenamento de espermatozoides.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto deferente",
              "description": "Conduz espermatozoides do epidídimo ao trajeto ejaculatório.",
              "x": null,
              "y": null
            },
            {
              "name": "Próstata",
              "description": "Glândula que contribui para o líquido seminal.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 199,
          "file": "05-anatomia-masculina-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Próstata e vesículas seminais em contexto.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Testículos",
              "description": "Órgãos de produção de gametas masculinos e hormônios.",
              "x": null,
              "y": null
            },
            {
              "name": "Epidídimo",
              "description": "Participa da maturação e armazenamento de espermatozoides.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto deferente",
              "description": "Conduz espermatozoides do epidídimo ao trajeto ejaculatório.",
              "x": null,
              "y": null
            },
            {
              "name": "Próstata",
              "description": "Glândula que contribui para o líquido seminal.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 200,
          "file": "05-anatomia-masculina-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Anatomia interna peniana em corte médico não sexualizado.",
          "ready": false,
          "mapped": false,
          "points": [
            {
              "name": "Testículos",
              "description": "Órgãos de produção de gametas masculinos e hormônios.",
              "x": null,
              "y": null
            },
            {
              "name": "Epidídimo",
              "description": "Participa da maturação e armazenamento de espermatozoides.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto deferente",
              "description": "Conduz espermatozoides do epidídimo ao trajeto ejaculatório.",
              "x": null,
              "y": null
            },
            {
              "name": "Próstata",
              "description": "Glândula que contribui para o líquido seminal.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Órgãos de produção de gametas masculinos e hormônios. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Testículos",
            "Epidídimo",
            "Ducto deferente",
            "Próstata"
          ],
          "correct": 0,
          "explain": "Testículos: Órgãos de produção de gametas masculinos e hormônios."
        },
        {
          "q": "Participa da maturação e armazenamento de espermatozoides. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Testículos",
            "Epidídimo",
            "Ducto deferente",
            "Próstata"
          ],
          "correct": 1,
          "explain": "Epidídimo: Participa da maturação e armazenamento de espermatozoides."
        },
        {
          "q": "Conduz espermatozoides do epidídimo ao trajeto ejaculatório. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Testículos",
            "Epidídimo",
            "Ducto deferente",
            "Próstata"
          ],
          "correct": 2,
          "explain": "Ducto deferente: Conduz espermatozoides do epidídimo ao trajeto ejaculatório."
        },
        {
          "q": "Glândula que contribui para o líquido seminal. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Testículos",
            "Epidídimo",
            "Ducto deferente",
            "Próstata"
          ],
          "correct": 3,
          "explain": "Próstata: Glândula que contribui para o líquido seminal."
        },
        {
          "q": "Qual descrição corresponde a Testículos?",
          "answers": [
            "Órgãos de produção de gametas masculinos e hormônios.",
            "Participa da maturação e armazenamento de espermatozoides.",
            "Conduz espermatozoides do epidídimo ao trajeto ejaculatório.",
            "Glândula que contribui para o líquido seminal."
          ],
          "correct": 0,
          "explain": "Órgãos de produção de gametas masculinos e hormônios."
        },
        {
          "q": "Qual descrição corresponde a Epidídimo?",
          "answers": [
            "Órgãos de produção de gametas masculinos e hormônios.",
            "Participa da maturação e armazenamento de espermatozoides.",
            "Conduz espermatozoides do epidídimo ao trajeto ejaculatório.",
            "Glândula que contribui para o líquido seminal."
          ],
          "correct": 1,
          "explain": "Participa da maturação e armazenamento de espermatozoides."
        }
      ]
    },
    "testiculos": {
      "title": "Testículos",
      "intro": "Explore testículos por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 201,
          "file": "06-testiculos-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Testículo e epidídimo isolados.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Túbulos seminíferos",
              "description": "Local de formação de espermatozoides.",
              "x": null,
              "y": null
            },
            {
              "name": "Células de Sertoli",
              "description": "Sustentam e regulam células germinativas.",
              "x": null,
              "y": null
            },
            {
              "name": "Células de Leydig",
              "description": "Secretam testosterona.",
              "x": null,
              "y": null
            },
            {
              "name": "Rede testicular",
              "description": "Conduz espermatozoides dos túbulos para ductos eferentes.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 202,
          "file": "06-testiculos-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Corte testicular com lobos e túbulos seminíferos.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Túbulos seminíferos",
              "description": "Local de formação de espermatozoides.",
              "x": null,
              "y": null
            },
            {
              "name": "Células de Sertoli",
              "description": "Sustentam e regulam células germinativas.",
              "x": null,
              "y": null
            },
            {
              "name": "Células de Leydig",
              "description": "Secretam testosterona.",
              "x": null,
              "y": null
            },
            {
              "name": "Rede testicular",
              "description": "Conduz espermatozoides dos túbulos para ductos eferentes.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 203,
          "file": "06-testiculos-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Túbulo seminífero e tecido intersticial.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Túbulos seminíferos",
              "description": "Local de formação de espermatozoides.",
              "x": null,
              "y": null
            },
            {
              "name": "Células de Sertoli",
              "description": "Sustentam e regulam células germinativas.",
              "x": null,
              "y": null
            },
            {
              "name": "Células de Leydig",
              "description": "Secretam testosterona.",
              "x": null,
              "y": null
            },
            {
              "name": "Rede testicular",
              "description": "Conduz espermatozoides dos túbulos para ductos eferentes.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 204,
          "file": "06-testiculos-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Rede testicular e ductos eferentes.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Túbulos seminíferos",
              "description": "Local de formação de espermatozoides.",
              "x": null,
              "y": null
            },
            {
              "name": "Células de Sertoli",
              "description": "Sustentam e regulam células germinativas.",
              "x": null,
              "y": null
            },
            {
              "name": "Células de Leydig",
              "description": "Secretam testosterona.",
              "x": null,
              "y": null
            },
            {
              "name": "Rede testicular",
              "description": "Conduz espermatozoides dos túbulos para ductos eferentes.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Local de formação de espermatozoides. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Túbulos seminíferos",
            "Células de Sertoli",
            "Células de Leydig",
            "Rede testicular"
          ],
          "correct": 0,
          "explain": "Túbulos seminíferos: Local de formação de espermatozoides."
        },
        {
          "q": "Sustentam e regulam células germinativas. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Túbulos seminíferos",
            "Células de Sertoli",
            "Células de Leydig",
            "Rede testicular"
          ],
          "correct": 1,
          "explain": "Células de Sertoli: Sustentam e regulam células germinativas."
        },
        {
          "q": "Secretam testosterona. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Túbulos seminíferos",
            "Células de Sertoli",
            "Células de Leydig",
            "Rede testicular"
          ],
          "correct": 2,
          "explain": "Células de Leydig: Secretam testosterona."
        },
        {
          "q": "Conduz espermatozoides dos túbulos para ductos eferentes. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Túbulos seminíferos",
            "Células de Sertoli",
            "Células de Leydig",
            "Rede testicular"
          ],
          "correct": 3,
          "explain": "Rede testicular: Conduz espermatozoides dos túbulos para ductos eferentes."
        },
        {
          "q": "Qual descrição corresponde a Túbulos seminíferos?",
          "answers": [
            "Local de formação de espermatozoides.",
            "Sustentam e regulam células germinativas.",
            "Secretam testosterona.",
            "Conduz espermatozoides dos túbulos para ductos eferentes."
          ],
          "correct": 0,
          "explain": "Local de formação de espermatozoides."
        },
        {
          "q": "Qual descrição corresponde a Células de Sertoli?",
          "answers": [
            "Local de formação de espermatozoides.",
            "Sustentam e regulam células germinativas.",
            "Secretam testosterona.",
            "Conduz espermatozoides dos túbulos para ductos eferentes."
          ],
          "correct": 1,
          "explain": "Sustentam e regulam células germinativas."
        }
      ]
    },
    "prostata": {
      "title": "Próstata",
      "intro": "Explore próstata por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 205,
          "file": "07-prostata-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Próstata em relação com bexiga e uretra.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Zona periférica",
              "description": "Região glandular predominante em grande parte da próstata.",
              "x": null,
              "y": null
            },
            {
              "name": "Zona de transição",
              "description": "Circunda parte proximal da uretra prostática.",
              "x": null,
              "y": null
            },
            {
              "name": "Uretra prostática",
              "description": "Segmento uretral que atravessa a próstata.",
              "x": null,
              "y": null
            },
            {
              "name": "Ductos prostáticos",
              "description": "Conduzem secreção glandular para a uretra.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 206,
          "file": "07-prostata-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Corte sagital da próstata e uretra prostática.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Zona periférica",
              "description": "Região glandular predominante em grande parte da próstata.",
              "x": null,
              "y": null
            },
            {
              "name": "Zona de transição",
              "description": "Circunda parte proximal da uretra prostática.",
              "x": null,
              "y": null
            },
            {
              "name": "Uretra prostática",
              "description": "Segmento uretral que atravessa a próstata.",
              "x": null,
              "y": null
            },
            {
              "name": "Ductos prostáticos",
              "description": "Conduzem secreção glandular para a uretra.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 207,
          "file": "07-prostata-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte axial com zonas prostáticas.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Zona periférica",
              "description": "Região glandular predominante em grande parte da próstata.",
              "x": null,
              "y": null
            },
            {
              "name": "Zona de transição",
              "description": "Circunda parte proximal da uretra prostática.",
              "x": null,
              "y": null
            },
            {
              "name": "Uretra prostática",
              "description": "Segmento uretral que atravessa a próstata.",
              "x": null,
              "y": null
            },
            {
              "name": "Ductos prostáticos",
              "description": "Conduzem secreção glandular para a uretra.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 208,
          "file": "07-prostata-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Glândulas prostáticas em detalhe.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Zona periférica",
              "description": "Região glandular predominante em grande parte da próstata.",
              "x": null,
              "y": null
            },
            {
              "name": "Zona de transição",
              "description": "Circunda parte proximal da uretra prostática.",
              "x": null,
              "y": null
            },
            {
              "name": "Uretra prostática",
              "description": "Segmento uretral que atravessa a próstata.",
              "x": null,
              "y": null
            },
            {
              "name": "Ductos prostáticos",
              "description": "Conduzem secreção glandular para a uretra.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Região glandular predominante em grande parte da próstata. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Zona periférica",
            "Zona de transição",
            "Uretra prostática",
            "Ductos prostáticos"
          ],
          "correct": 0,
          "explain": "Zona periférica: Região glandular predominante em grande parte da próstata."
        },
        {
          "q": "Circunda parte proximal da uretra prostática. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Zona periférica",
            "Zona de transição",
            "Uretra prostática",
            "Ductos prostáticos"
          ],
          "correct": 1,
          "explain": "Zona de transição: Circunda parte proximal da uretra prostática."
        },
        {
          "q": "Segmento uretral que atravessa a próstata. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Zona periférica",
            "Zona de transição",
            "Uretra prostática",
            "Ductos prostáticos"
          ],
          "correct": 2,
          "explain": "Uretra prostática: Segmento uretral que atravessa a próstata."
        },
        {
          "q": "Conduzem secreção glandular para a uretra. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Zona periférica",
            "Zona de transição",
            "Uretra prostática",
            "Ductos prostáticos"
          ],
          "correct": 3,
          "explain": "Ductos prostáticos: Conduzem secreção glandular para a uretra."
        },
        {
          "q": "Qual descrição corresponde a Zona periférica?",
          "answers": [
            "Região glandular predominante em grande parte da próstata.",
            "Circunda parte proximal da uretra prostática.",
            "Segmento uretral que atravessa a próstata.",
            "Conduzem secreção glandular para a uretra."
          ],
          "correct": 0,
          "explain": "Região glandular predominante em grande parte da próstata."
        },
        {
          "q": "Qual descrição corresponde a Zona de transição?",
          "answers": [
            "Região glandular predominante em grande parte da próstata.",
            "Circunda parte proximal da uretra prostática.",
            "Segmento uretral que atravessa a próstata.",
            "Conduzem secreção glandular para a uretra."
          ],
          "correct": 1,
          "explain": "Circunda parte proximal da uretra prostática."
        }
      ]
    },
    "desenvolvimento-inicial": {
      "title": "Desenvolvimento inicial",
      "intro": "Explore desenvolvimento inicial por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 209,
          "file": "08-desenvolvimento-inicial-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Zigoto com dois pronúcleos.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Zigoto",
              "description": "Célula resultante da fecundação.",
              "x": null,
              "y": null
            },
            {
              "name": "Mórula",
              "description": "Conjunto compacto de blastômeros após clivagens.",
              "x": null,
              "y": null
            },
            {
              "name": "Blastocisto",
              "description": "Estágio com cavidade, massa celular interna e trofectoderma.",
              "x": null,
              "y": null
            },
            {
              "name": "Implantação",
              "description": "Processo de associação do blastocisto ao endométrio.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 210,
          "file": "08-desenvolvimento-inicial-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Embrião em estágio de clivagem.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Zigoto",
              "description": "Célula resultante da fecundação.",
              "x": null,
              "y": null
            },
            {
              "name": "Mórula",
              "description": "Conjunto compacto de blastômeros após clivagens.",
              "x": null,
              "y": null
            },
            {
              "name": "Blastocisto",
              "description": "Estágio com cavidade, massa celular interna e trofectoderma.",
              "x": null,
              "y": null
            },
            {
              "name": "Implantação",
              "description": "Processo de associação do blastocisto ao endométrio.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 211,
          "file": "08-desenvolvimento-inicial-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Blastocisto com massa celular interna e trofoblasto.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Zigoto",
              "description": "Célula resultante da fecundação.",
              "x": null,
              "y": null
            },
            {
              "name": "Mórula",
              "description": "Conjunto compacto de blastômeros após clivagens.",
              "x": null,
              "y": null
            },
            {
              "name": "Blastocisto",
              "description": "Estágio com cavidade, massa celular interna e trofectoderma.",
              "x": null,
              "y": null
            },
            {
              "name": "Implantação",
              "description": "Processo de associação do blastocisto ao endométrio.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 212,
          "file": "08-desenvolvimento-inicial-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Implantação inicial do blastocisto no endométrio.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Zigoto",
              "description": "Célula resultante da fecundação.",
              "x": null,
              "y": null
            },
            {
              "name": "Mórula",
              "description": "Conjunto compacto de blastômeros após clivagens.",
              "x": null,
              "y": null
            },
            {
              "name": "Blastocisto",
              "description": "Estágio com cavidade, massa celular interna e trofectoderma.",
              "x": null,
              "y": null
            },
            {
              "name": "Implantação",
              "description": "Processo de associação do blastocisto ao endométrio.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Célula resultante da fecundação. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Zigoto",
            "Mórula",
            "Blastocisto",
            "Implantação"
          ],
          "correct": 0,
          "explain": "Zigoto: Célula resultante da fecundação."
        },
        {
          "q": "Conjunto compacto de blastômeros após clivagens. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Zigoto",
            "Mórula",
            "Blastocisto",
            "Implantação"
          ],
          "correct": 1,
          "explain": "Mórula: Conjunto compacto de blastômeros após clivagens."
        },
        {
          "q": "Estágio com cavidade, massa celular interna e trofectoderma. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Zigoto",
            "Mórula",
            "Blastocisto",
            "Implantação"
          ],
          "correct": 2,
          "explain": "Blastocisto: Estágio com cavidade, massa celular interna e trofectoderma."
        },
        {
          "q": "Processo de associação do blastocisto ao endométrio. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Zigoto",
            "Mórula",
            "Blastocisto",
            "Implantação"
          ],
          "correct": 3,
          "explain": "Implantação: Processo de associação do blastocisto ao endométrio."
        },
        {
          "q": "Qual descrição corresponde a Zigoto?",
          "answers": [
            "Célula resultante da fecundação.",
            "Conjunto compacto de blastômeros após clivagens.",
            "Estágio com cavidade, massa celular interna e trofectoderma.",
            "Processo de associação do blastocisto ao endométrio."
          ],
          "correct": 0,
          "explain": "Célula resultante da fecundação."
        },
        {
          "q": "Qual descrição corresponde a Mórula?",
          "answers": [
            "Célula resultante da fecundação.",
            "Conjunto compacto de blastômeros após clivagens.",
            "Estágio com cavidade, massa celular interna e trofectoderma.",
            "Processo de associação do blastocisto ao endométrio."
          ],
          "correct": 1,
          "explain": "Conjunto compacto de blastômeros após clivagens."
        }
      ]
    }
  },
  "tegumentar": {
    "epiderme": {
      "title": "Epiderme",
      "intro": "Explore epiderme por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 213,
          "file": "01-epiderme-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Corte de pele com epiderme destacada.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Estrato basal",
              "description": "Camada germinativa profunda da epiderme.",
              "x": null,
              "y": null
            },
            {
              "name": "Estrato espinhoso",
              "description": "Camada de queratinócitos unidos por junções celulares.",
              "x": null,
              "y": null
            },
            {
              "name": "Estrato granuloso",
              "description": "Região de diferenciação associada à formação da barreira.",
              "x": null,
              "y": null
            },
            {
              "name": "Estrato córneo",
              "description": "Camada superficial de células queratinizadas.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 214,
          "file": "01-epiderme-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Estratos epidérmicos de pele espessa.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Estrato basal",
              "description": "Camada germinativa profunda da epiderme.",
              "x": null,
              "y": null
            },
            {
              "name": "Estrato espinhoso",
              "description": "Camada de queratinócitos unidos por junções celulares.",
              "x": null,
              "y": null
            },
            {
              "name": "Estrato granuloso",
              "description": "Região de diferenciação associada à formação da barreira.",
              "x": null,
              "y": null
            },
            {
              "name": "Estrato córneo",
              "description": "Camada superficial de células queratinizadas.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 215,
          "file": "01-epiderme-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Junção dermoepidérmica e camada basal.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Estrato basal",
              "description": "Camada germinativa profunda da epiderme.",
              "x": null,
              "y": null
            },
            {
              "name": "Estrato espinhoso",
              "description": "Camada de queratinócitos unidos por junções celulares.",
              "x": null,
              "y": null
            },
            {
              "name": "Estrato granuloso",
              "description": "Região de diferenciação associada à formação da barreira.",
              "x": null,
              "y": null
            },
            {
              "name": "Estrato córneo",
              "description": "Camada superficial de células queratinizadas.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 216,
          "file": "01-epiderme-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Camada córnea e queratinócitos em detalhe.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Estrato basal",
              "description": "Camada germinativa profunda da epiderme.",
              "x": null,
              "y": null
            },
            {
              "name": "Estrato espinhoso",
              "description": "Camada de queratinócitos unidos por junções celulares.",
              "x": null,
              "y": null
            },
            {
              "name": "Estrato granuloso",
              "description": "Região de diferenciação associada à formação da barreira.",
              "x": null,
              "y": null
            },
            {
              "name": "Estrato córneo",
              "description": "Camada superficial de células queratinizadas.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Camada germinativa profunda da epiderme. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Estrato basal",
            "Estrato espinhoso",
            "Estrato granuloso",
            "Estrato córneo"
          ],
          "correct": 0,
          "explain": "Estrato basal: Camada germinativa profunda da epiderme."
        },
        {
          "q": "Camada de queratinócitos unidos por junções celulares. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Estrato basal",
            "Estrato espinhoso",
            "Estrato granuloso",
            "Estrato córneo"
          ],
          "correct": 1,
          "explain": "Estrato espinhoso: Camada de queratinócitos unidos por junções celulares."
        },
        {
          "q": "Região de diferenciação associada à formação da barreira. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Estrato basal",
            "Estrato espinhoso",
            "Estrato granuloso",
            "Estrato córneo"
          ],
          "correct": 2,
          "explain": "Estrato granuloso: Região de diferenciação associada à formação da barreira."
        },
        {
          "q": "Camada superficial de células queratinizadas. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Estrato basal",
            "Estrato espinhoso",
            "Estrato granuloso",
            "Estrato córneo"
          ],
          "correct": 3,
          "explain": "Estrato córneo: Camada superficial de células queratinizadas."
        },
        {
          "q": "Qual descrição corresponde a Estrato basal?",
          "answers": [
            "Camada germinativa profunda da epiderme.",
            "Camada de queratinócitos unidos por junções celulares.",
            "Região de diferenciação associada à formação da barreira.",
            "Camada superficial de células queratinizadas."
          ],
          "correct": 0,
          "explain": "Camada germinativa profunda da epiderme."
        },
        {
          "q": "Qual descrição corresponde a Estrato espinhoso?",
          "answers": [
            "Camada germinativa profunda da epiderme.",
            "Camada de queratinócitos unidos por junções celulares.",
            "Região de diferenciação associada à formação da barreira.",
            "Camada superficial de células queratinizadas."
          ],
          "correct": 1,
          "explain": "Camada de queratinócitos unidos por junções celulares."
        }
      ]
    },
    "derme": {
      "title": "Derme",
      "intro": "Explore derme por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 217,
          "file": "02-derme-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Corte cutâneo com derme papilar e reticular.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Derme papilar",
              "description": "Região superficial de tecido conjuntivo.",
              "x": null,
              "y": null
            },
            {
              "name": "Derme reticular",
              "description": "Região profunda rica em fibras conjuntivas.",
              "x": null,
              "y": null
            },
            {
              "name": "Vasos dérmicos",
              "description": "Participam da nutrição e termorregulação da pele.",
              "x": null,
              "y": null
            },
            {
              "name": "Fibras colágenas",
              "description": "Contribuem para resistência mecânica.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 218,
          "file": "02-derme-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Papilas dérmicas e capilares.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Derme papilar",
              "description": "Região superficial de tecido conjuntivo.",
              "x": null,
              "y": null
            },
            {
              "name": "Derme reticular",
              "description": "Região profunda rica em fibras conjuntivas.",
              "x": null,
              "y": null
            },
            {
              "name": "Vasos dérmicos",
              "description": "Participam da nutrição e termorregulação da pele.",
              "x": null,
              "y": null
            },
            {
              "name": "Fibras colágenas",
              "description": "Contribuem para resistência mecânica.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 219,
          "file": "02-derme-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Feixes colágenos na derme reticular.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Derme papilar",
              "description": "Região superficial de tecido conjuntivo.",
              "x": null,
              "y": null
            },
            {
              "name": "Derme reticular",
              "description": "Região profunda rica em fibras conjuntivas.",
              "x": null,
              "y": null
            },
            {
              "name": "Vasos dérmicos",
              "description": "Participam da nutrição e termorregulação da pele.",
              "x": null,
              "y": null
            },
            {
              "name": "Fibras colágenas",
              "description": "Contribuem para resistência mecânica.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 220,
          "file": "02-derme-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Derme com folículo, glândulas e vasos.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Derme papilar",
              "description": "Região superficial de tecido conjuntivo.",
              "x": null,
              "y": null
            },
            {
              "name": "Derme reticular",
              "description": "Região profunda rica em fibras conjuntivas.",
              "x": null,
              "y": null
            },
            {
              "name": "Vasos dérmicos",
              "description": "Participam da nutrição e termorregulação da pele.",
              "x": null,
              "y": null
            },
            {
              "name": "Fibras colágenas",
              "description": "Contribuem para resistência mecânica.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Região superficial de tecido conjuntivo. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Derme papilar",
            "Derme reticular",
            "Vasos dérmicos",
            "Fibras colágenas"
          ],
          "correct": 0,
          "explain": "Derme papilar: Região superficial de tecido conjuntivo."
        },
        {
          "q": "Região profunda rica em fibras conjuntivas. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Derme papilar",
            "Derme reticular",
            "Vasos dérmicos",
            "Fibras colágenas"
          ],
          "correct": 1,
          "explain": "Derme reticular: Região profunda rica em fibras conjuntivas."
        },
        {
          "q": "Participam da nutrição e termorregulação da pele. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Derme papilar",
            "Derme reticular",
            "Vasos dérmicos",
            "Fibras colágenas"
          ],
          "correct": 2,
          "explain": "Vasos dérmicos: Participam da nutrição e termorregulação da pele."
        },
        {
          "q": "Contribuem para resistência mecânica. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Derme papilar",
            "Derme reticular",
            "Vasos dérmicos",
            "Fibras colágenas"
          ],
          "correct": 3,
          "explain": "Fibras colágenas: Contribuem para resistência mecânica."
        },
        {
          "q": "Qual descrição corresponde a Derme papilar?",
          "answers": [
            "Região superficial de tecido conjuntivo.",
            "Região profunda rica em fibras conjuntivas.",
            "Participam da nutrição e termorregulação da pele.",
            "Contribuem para resistência mecânica."
          ],
          "correct": 0,
          "explain": "Região superficial de tecido conjuntivo."
        },
        {
          "q": "Qual descrição corresponde a Derme reticular?",
          "answers": [
            "Região superficial de tecido conjuntivo.",
            "Região profunda rica em fibras conjuntivas.",
            "Participam da nutrição e termorregulação da pele.",
            "Contribuem para resistência mecânica."
          ],
          "correct": 1,
          "explain": "Região profunda rica em fibras conjuntivas."
        }
      ]
    },
    "hipoderme": {
      "title": "Hipoderme",
      "intro": "Explore hipoderme por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 221,
          "file": "03-hipoderme-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Corte de pele e hipoderme adiposa.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Tecido adiposo",
              "description": "Armazena energia e participa de isolamento e proteção.",
              "x": null,
              "y": null
            },
            {
              "name": "Septos conjuntivos",
              "description": "Organizam lóbulos adiposos.",
              "x": null,
              "y": null
            },
            {
              "name": "Vasos subcutâneos",
              "description": "Transportam sangue pelo tecido subcutâneo.",
              "x": null,
              "y": null
            },
            {
              "name": "Fáscia profunda",
              "description": "Estrutura conjuntiva relacionada aos planos abaixo do subcutâneo.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 222,
          "file": "03-hipoderme-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Lóbulos adiposos e septos conjuntivos.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Tecido adiposo",
              "description": "Armazena energia e participa de isolamento e proteção.",
              "x": null,
              "y": null
            },
            {
              "name": "Septos conjuntivos",
              "description": "Organizam lóbulos adiposos.",
              "x": null,
              "y": null
            },
            {
              "name": "Vasos subcutâneos",
              "description": "Transportam sangue pelo tecido subcutâneo.",
              "x": null,
              "y": null
            },
            {
              "name": "Fáscia profunda",
              "description": "Estrutura conjuntiva relacionada aos planos abaixo do subcutâneo.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 223,
          "file": "03-hipoderme-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Adipócitos em detalhe.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Tecido adiposo",
              "description": "Armazena energia e participa de isolamento e proteção.",
              "x": null,
              "y": null
            },
            {
              "name": "Septos conjuntivos",
              "description": "Organizam lóbulos adiposos.",
              "x": null,
              "y": null
            },
            {
              "name": "Vasos subcutâneos",
              "description": "Transportam sangue pelo tecido subcutâneo.",
              "x": null,
              "y": null
            },
            {
              "name": "Fáscia profunda",
              "description": "Estrutura conjuntiva relacionada aos planos abaixo do subcutâneo.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 224,
          "file": "03-hipoderme-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Relação da hipoderme com fáscia profunda.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Tecido adiposo",
              "description": "Armazena energia e participa de isolamento e proteção.",
              "x": null,
              "y": null
            },
            {
              "name": "Septos conjuntivos",
              "description": "Organizam lóbulos adiposos.",
              "x": null,
              "y": null
            },
            {
              "name": "Vasos subcutâneos",
              "description": "Transportam sangue pelo tecido subcutâneo.",
              "x": null,
              "y": null
            },
            {
              "name": "Fáscia profunda",
              "description": "Estrutura conjuntiva relacionada aos planos abaixo do subcutâneo.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Armazena energia e participa de isolamento e proteção. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Tecido adiposo",
            "Septos conjuntivos",
            "Vasos subcutâneos",
            "Fáscia profunda"
          ],
          "correct": 0,
          "explain": "Tecido adiposo: Armazena energia e participa de isolamento e proteção."
        },
        {
          "q": "Organizam lóbulos adiposos. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Tecido adiposo",
            "Septos conjuntivos",
            "Vasos subcutâneos",
            "Fáscia profunda"
          ],
          "correct": 1,
          "explain": "Septos conjuntivos: Organizam lóbulos adiposos."
        },
        {
          "q": "Transportam sangue pelo tecido subcutâneo. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Tecido adiposo",
            "Septos conjuntivos",
            "Vasos subcutâneos",
            "Fáscia profunda"
          ],
          "correct": 2,
          "explain": "Vasos subcutâneos: Transportam sangue pelo tecido subcutâneo."
        },
        {
          "q": "Estrutura conjuntiva relacionada aos planos abaixo do subcutâneo. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Tecido adiposo",
            "Septos conjuntivos",
            "Vasos subcutâneos",
            "Fáscia profunda"
          ],
          "correct": 3,
          "explain": "Fáscia profunda: Estrutura conjuntiva relacionada aos planos abaixo do subcutâneo."
        },
        {
          "q": "Qual descrição corresponde a Tecido adiposo?",
          "answers": [
            "Armazena energia e participa de isolamento e proteção.",
            "Organizam lóbulos adiposos.",
            "Transportam sangue pelo tecido subcutâneo.",
            "Estrutura conjuntiva relacionada aos planos abaixo do subcutâneo."
          ],
          "correct": 0,
          "explain": "Armazena energia e participa de isolamento e proteção."
        },
        {
          "q": "Qual descrição corresponde a Septos conjuntivos?",
          "answers": [
            "Armazena energia e participa de isolamento e proteção.",
            "Organizam lóbulos adiposos.",
            "Transportam sangue pelo tecido subcutâneo.",
            "Estrutura conjuntiva relacionada aos planos abaixo do subcutâneo."
          ],
          "correct": 1,
          "explain": "Organizam lóbulos adiposos."
        }
      ]
    },
    "pelos": {
      "title": "Pelos",
      "intro": "Explore pelos por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 225,
          "file": "04-pelos-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Folículo piloso em corte longitudinal.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Haste pilosa",
              "description": "Porção queratinizada que se projeta acima da pele.",
              "x": null,
              "y": null
            },
            {
              "name": "Folículo piloso",
              "description": "Estrutura que envolve a raiz do pelo.",
              "x": null,
              "y": null
            },
            {
              "name": "Bulbo piloso",
              "description": "Região inferior com células relacionadas ao crescimento.",
              "x": null,
              "y": null
            },
            {
              "name": "Músculo eretor do pelo",
              "description": "Músculo liso associado ao folículo.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 226,
          "file": "04-pelos-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Bulbo e papila dérmica.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Haste pilosa",
              "description": "Porção queratinizada que se projeta acima da pele.",
              "x": null,
              "y": null
            },
            {
              "name": "Folículo piloso",
              "description": "Estrutura que envolve a raiz do pelo.",
              "x": null,
              "y": null
            },
            {
              "name": "Bulbo piloso",
              "description": "Região inferior com células relacionadas ao crescimento.",
              "x": null,
              "y": null
            },
            {
              "name": "Músculo eretor do pelo",
              "description": "Músculo liso associado ao folículo.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 227,
          "file": "04-pelos-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Haste do pelo em corte transversal.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Haste pilosa",
              "description": "Porção queratinizada que se projeta acima da pele.",
              "x": null,
              "y": null
            },
            {
              "name": "Folículo piloso",
              "description": "Estrutura que envolve a raiz do pelo.",
              "x": null,
              "y": null
            },
            {
              "name": "Bulbo piloso",
              "description": "Região inferior com células relacionadas ao crescimento.",
              "x": null,
              "y": null
            },
            {
              "name": "Músculo eretor do pelo",
              "description": "Músculo liso associado ao folículo.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 228,
          "file": "04-pelos-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Folículo com glândula sebácea e músculo eretor.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Haste pilosa",
              "description": "Porção queratinizada que se projeta acima da pele.",
              "x": null,
              "y": null
            },
            {
              "name": "Folículo piloso",
              "description": "Estrutura que envolve a raiz do pelo.",
              "x": null,
              "y": null
            },
            {
              "name": "Bulbo piloso",
              "description": "Região inferior com células relacionadas ao crescimento.",
              "x": null,
              "y": null
            },
            {
              "name": "Músculo eretor do pelo",
              "description": "Músculo liso associado ao folículo.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Porção queratinizada que se projeta acima da pele. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Haste pilosa",
            "Folículo piloso",
            "Bulbo piloso",
            "Músculo eretor do pelo"
          ],
          "correct": 0,
          "explain": "Haste pilosa: Porção queratinizada que se projeta acima da pele."
        },
        {
          "q": "Estrutura que envolve a raiz do pelo. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Haste pilosa",
            "Folículo piloso",
            "Bulbo piloso",
            "Músculo eretor do pelo"
          ],
          "correct": 1,
          "explain": "Folículo piloso: Estrutura que envolve a raiz do pelo."
        },
        {
          "q": "Região inferior com células relacionadas ao crescimento. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Haste pilosa",
            "Folículo piloso",
            "Bulbo piloso",
            "Músculo eretor do pelo"
          ],
          "correct": 2,
          "explain": "Bulbo piloso: Região inferior com células relacionadas ao crescimento."
        },
        {
          "q": "Músculo liso associado ao folículo. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Haste pilosa",
            "Folículo piloso",
            "Bulbo piloso",
            "Músculo eretor do pelo"
          ],
          "correct": 3,
          "explain": "Músculo eretor do pelo: Músculo liso associado ao folículo."
        },
        {
          "q": "Qual descrição corresponde a Haste pilosa?",
          "answers": [
            "Porção queratinizada que se projeta acima da pele.",
            "Estrutura que envolve a raiz do pelo.",
            "Região inferior com células relacionadas ao crescimento.",
            "Músculo liso associado ao folículo."
          ],
          "correct": 0,
          "explain": "Porção queratinizada que se projeta acima da pele."
        },
        {
          "q": "Qual descrição corresponde a Folículo piloso?",
          "answers": [
            "Porção queratinizada que se projeta acima da pele.",
            "Estrutura que envolve a raiz do pelo.",
            "Região inferior com células relacionadas ao crescimento.",
            "Músculo liso associado ao folículo."
          ],
          "correct": 1,
          "explain": "Estrutura que envolve a raiz do pelo."
        }
      ]
    },
    "unhas": {
      "title": "Unhas",
      "intro": "Explore unhas por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 229,
          "file": "05-unhas-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Unidade ungueal em vista dorsal.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Lâmina ungueal",
              "description": "Estrutura queratinizada visível da unha.",
              "x": null,
              "y": null
            },
            {
              "name": "Matriz ungueal",
              "description": "Região responsável pela maior parte da produção da lâmina.",
              "x": null,
              "y": null
            },
            {
              "name": "Leito ungueal",
              "description": "Tecido situado sob a lâmina.",
              "x": null,
              "y": null
            },
            {
              "name": "Cutícula",
              "description": "Estrutura queratinizada relacionada à proteção da região proximal.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 230,
          "file": "05-unhas-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Corte longitudinal com matriz e leito.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Lâmina ungueal",
              "description": "Estrutura queratinizada visível da unha.",
              "x": null,
              "y": null
            },
            {
              "name": "Matriz ungueal",
              "description": "Região responsável pela maior parte da produção da lâmina.",
              "x": null,
              "y": null
            },
            {
              "name": "Leito ungueal",
              "description": "Tecido situado sob a lâmina.",
              "x": null,
              "y": null
            },
            {
              "name": "Cutícula",
              "description": "Estrutura queratinizada relacionada à proteção da região proximal.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 231,
          "file": "05-unhas-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte transversal da lâmina ungueal.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Lâmina ungueal",
              "description": "Estrutura queratinizada visível da unha.",
              "x": null,
              "y": null
            },
            {
              "name": "Matriz ungueal",
              "description": "Região responsável pela maior parte da produção da lâmina.",
              "x": null,
              "y": null
            },
            {
              "name": "Leito ungueal",
              "description": "Tecido situado sob a lâmina.",
              "x": null,
              "y": null
            },
            {
              "name": "Cutícula",
              "description": "Estrutura queratinizada relacionada à proteção da região proximal.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 232,
          "file": "05-unhas-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Prega proximal e eponíquio em detalhe.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Lâmina ungueal",
              "description": "Estrutura queratinizada visível da unha.",
              "x": null,
              "y": null
            },
            {
              "name": "Matriz ungueal",
              "description": "Região responsável pela maior parte da produção da lâmina.",
              "x": null,
              "y": null
            },
            {
              "name": "Leito ungueal",
              "description": "Tecido situado sob a lâmina.",
              "x": null,
              "y": null
            },
            {
              "name": "Cutícula",
              "description": "Estrutura queratinizada relacionada à proteção da região proximal.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Estrutura queratinizada visível da unha. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Lâmina ungueal",
            "Matriz ungueal",
            "Leito ungueal",
            "Cutícula"
          ],
          "correct": 0,
          "explain": "Lâmina ungueal: Estrutura queratinizada visível da unha."
        },
        {
          "q": "Região responsável pela maior parte da produção da lâmina. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Lâmina ungueal",
            "Matriz ungueal",
            "Leito ungueal",
            "Cutícula"
          ],
          "correct": 1,
          "explain": "Matriz ungueal: Região responsável pela maior parte da produção da lâmina."
        },
        {
          "q": "Tecido situado sob a lâmina. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Lâmina ungueal",
            "Matriz ungueal",
            "Leito ungueal",
            "Cutícula"
          ],
          "correct": 2,
          "explain": "Leito ungueal: Tecido situado sob a lâmina."
        },
        {
          "q": "Estrutura queratinizada relacionada à proteção da região proximal. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Lâmina ungueal",
            "Matriz ungueal",
            "Leito ungueal",
            "Cutícula"
          ],
          "correct": 3,
          "explain": "Cutícula: Estrutura queratinizada relacionada à proteção da região proximal."
        },
        {
          "q": "Qual descrição corresponde a Lâmina ungueal?",
          "answers": [
            "Estrutura queratinizada visível da unha.",
            "Região responsável pela maior parte da produção da lâmina.",
            "Tecido situado sob a lâmina.",
            "Estrutura queratinizada relacionada à proteção da região proximal."
          ],
          "correct": 0,
          "explain": "Estrutura queratinizada visível da unha."
        },
        {
          "q": "Qual descrição corresponde a Matriz ungueal?",
          "answers": [
            "Estrutura queratinizada visível da unha.",
            "Região responsável pela maior parte da produção da lâmina.",
            "Tecido situado sob a lâmina.",
            "Estrutura queratinizada relacionada à proteção da região proximal."
          ],
          "correct": 1,
          "explain": "Região responsável pela maior parte da produção da lâmina."
        }
      ]
    },
    "glandulas": {
      "title": "Glândulas",
      "intro": "Explore glândulas por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 233,
          "file": "06-glandulas-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Glândulas cutâneas em corte de pele.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Glândula sebácea",
              "description": "Produz sebo associado à superfície cutânea.",
              "x": null,
              "y": null
            },
            {
              "name": "Glândula sudorípara écrina",
              "description": "Secreta suor importante à termorregulação.",
              "x": null,
              "y": null
            },
            {
              "name": "Glândula apócrina",
              "description": "Glândula com distribuição corporal característica e secreção própria.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto sudoríparo",
              "description": "Conduz secreção glandular em direção à superfície.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 234,
          "file": "06-glandulas-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Glândula sudorípara écrina e ducto.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Glândula sebácea",
              "description": "Produz sebo associado à superfície cutânea.",
              "x": null,
              "y": null
            },
            {
              "name": "Glândula sudorípara écrina",
              "description": "Secreta suor importante à termorregulação.",
              "x": null,
              "y": null
            },
            {
              "name": "Glândula apócrina",
              "description": "Glândula com distribuição corporal característica e secreção própria.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto sudoríparo",
              "description": "Conduz secreção glandular em direção à superfície.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 235,
          "file": "06-glandulas-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Glândula apócrina associada ao folículo.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Glândula sebácea",
              "description": "Produz sebo associado à superfície cutânea.",
              "x": null,
              "y": null
            },
            {
              "name": "Glândula sudorípara écrina",
              "description": "Secreta suor importante à termorregulação.",
              "x": null,
              "y": null
            },
            {
              "name": "Glândula apócrina",
              "description": "Glândula com distribuição corporal característica e secreção própria.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto sudoríparo",
              "description": "Conduz secreção glandular em direção à superfície.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 236,
          "file": "06-glandulas-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Glândula sebácea e ducto folicular.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Glândula sebácea",
              "description": "Produz sebo associado à superfície cutânea.",
              "x": null,
              "y": null
            },
            {
              "name": "Glândula sudorípara écrina",
              "description": "Secreta suor importante à termorregulação.",
              "x": null,
              "y": null
            },
            {
              "name": "Glândula apócrina",
              "description": "Glândula com distribuição corporal característica e secreção própria.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto sudoríparo",
              "description": "Conduz secreção glandular em direção à superfície.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Produz sebo associado à superfície cutânea. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Glândula sebácea",
            "Glândula sudorípara écrina",
            "Glândula apócrina",
            "Ducto sudoríparo"
          ],
          "correct": 0,
          "explain": "Glândula sebácea: Produz sebo associado à superfície cutânea."
        },
        {
          "q": "Secreta suor importante à termorregulação. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Glândula sebácea",
            "Glândula sudorípara écrina",
            "Glândula apócrina",
            "Ducto sudoríparo"
          ],
          "correct": 1,
          "explain": "Glândula sudorípara écrina: Secreta suor importante à termorregulação."
        },
        {
          "q": "Glândula com distribuição corporal característica e secreção própria. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Glândula sebácea",
            "Glândula sudorípara écrina",
            "Glândula apócrina",
            "Ducto sudoríparo"
          ],
          "correct": 2,
          "explain": "Glândula apócrina: Glândula com distribuição corporal característica e secreção própria."
        },
        {
          "q": "Conduz secreção glandular em direção à superfície. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Glândula sebácea",
            "Glândula sudorípara écrina",
            "Glândula apócrina",
            "Ducto sudoríparo"
          ],
          "correct": 3,
          "explain": "Ducto sudoríparo: Conduz secreção glandular em direção à superfície."
        },
        {
          "q": "Qual descrição corresponde a Glândula sebácea?",
          "answers": [
            "Produz sebo associado à superfície cutânea.",
            "Secreta suor importante à termorregulação.",
            "Glândula com distribuição corporal característica e secreção própria.",
            "Conduz secreção glandular em direção à superfície."
          ],
          "correct": 0,
          "explain": "Produz sebo associado à superfície cutânea."
        },
        {
          "q": "Qual descrição corresponde a Glândula sudorípara écrina?",
          "answers": [
            "Produz sebo associado à superfície cutânea.",
            "Secreta suor importante à termorregulação.",
            "Glândula com distribuição corporal característica e secreção própria.",
            "Conduz secreção glandular em direção à superfície."
          ],
          "correct": 1,
          "explain": "Secreta suor importante à termorregulação."
        }
      ]
    },
    "receptores": {
      "title": "Receptores",
      "intro": "Explore receptores por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 237,
          "file": "07-receptores-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Receptores sensoriais em diferentes camadas da pele.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Corpúsculos de Meissner",
              "description": "Relacionam-se à percepção de toque leve.",
              "x": null,
              "y": null
            },
            {
              "name": "Corpúsculos de Pacini",
              "description": "Respondem especialmente a vibração e mudanças rápidas de pressão.",
              "x": null,
              "y": null
            },
            {
              "name": "Discos de Merkel",
              "description": "Participam da discriminação tátil sustentada.",
              "x": null,
              "y": null
            },
            {
              "name": "Terminações nervosas livres",
              "description": "Participam de modalidades como dor e temperatura.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 238,
          "file": "07-receptores-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Corpúsculo de Meissner em papila dérmica.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Corpúsculos de Meissner",
              "description": "Relacionam-se à percepção de toque leve.",
              "x": null,
              "y": null
            },
            {
              "name": "Corpúsculos de Pacini",
              "description": "Respondem especialmente a vibração e mudanças rápidas de pressão.",
              "x": null,
              "y": null
            },
            {
              "name": "Discos de Merkel",
              "description": "Participam da discriminação tátil sustentada.",
              "x": null,
              "y": null
            },
            {
              "name": "Terminações nervosas livres",
              "description": "Participam de modalidades como dor e temperatura.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 239,
          "file": "07-receptores-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corpúsculo de Pacini na derme profunda.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Corpúsculos de Meissner",
              "description": "Relacionam-se à percepção de toque leve.",
              "x": null,
              "y": null
            },
            {
              "name": "Corpúsculos de Pacini",
              "description": "Respondem especialmente a vibração e mudanças rápidas de pressão.",
              "x": null,
              "y": null
            },
            {
              "name": "Discos de Merkel",
              "description": "Participam da discriminação tátil sustentada.",
              "x": null,
              "y": null
            },
            {
              "name": "Terminações nervosas livres",
              "description": "Participam de modalidades como dor e temperatura.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 240,
          "file": "07-receptores-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Complexo célula de Merkel e terminação nervosa.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Corpúsculos de Meissner",
              "description": "Relacionam-se à percepção de toque leve.",
              "x": null,
              "y": null
            },
            {
              "name": "Corpúsculos de Pacini",
              "description": "Respondem especialmente a vibração e mudanças rápidas de pressão.",
              "x": null,
              "y": null
            },
            {
              "name": "Discos de Merkel",
              "description": "Participam da discriminação tátil sustentada.",
              "x": null,
              "y": null
            },
            {
              "name": "Terminações nervosas livres",
              "description": "Participam de modalidades como dor e temperatura.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Relacionam-se à percepção de toque leve. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Corpúsculos de Meissner",
            "Corpúsculos de Pacini",
            "Discos de Merkel",
            "Terminações nervosas livres"
          ],
          "correct": 0,
          "explain": "Corpúsculos de Meissner: Relacionam-se à percepção de toque leve."
        },
        {
          "q": "Respondem especialmente a vibração e mudanças rápidas de pressão. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Corpúsculos de Meissner",
            "Corpúsculos de Pacini",
            "Discos de Merkel",
            "Terminações nervosas livres"
          ],
          "correct": 1,
          "explain": "Corpúsculos de Pacini: Respondem especialmente a vibração e mudanças rápidas de pressão."
        },
        {
          "q": "Participam da discriminação tátil sustentada. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Corpúsculos de Meissner",
            "Corpúsculos de Pacini",
            "Discos de Merkel",
            "Terminações nervosas livres"
          ],
          "correct": 2,
          "explain": "Discos de Merkel: Participam da discriminação tátil sustentada."
        },
        {
          "q": "Participam de modalidades como dor e temperatura. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Corpúsculos de Meissner",
            "Corpúsculos de Pacini",
            "Discos de Merkel",
            "Terminações nervosas livres"
          ],
          "correct": 3,
          "explain": "Terminações nervosas livres: Participam de modalidades como dor e temperatura."
        },
        {
          "q": "Qual descrição corresponde a Corpúsculos de Meissner?",
          "answers": [
            "Relacionam-se à percepção de toque leve.",
            "Respondem especialmente a vibração e mudanças rápidas de pressão.",
            "Participam da discriminação tátil sustentada.",
            "Participam de modalidades como dor e temperatura."
          ],
          "correct": 0,
          "explain": "Relacionam-se à percepção de toque leve."
        },
        {
          "q": "Qual descrição corresponde a Corpúsculos de Pacini?",
          "answers": [
            "Relacionam-se à percepção de toque leve.",
            "Respondem especialmente a vibração e mudanças rápidas de pressão.",
            "Participam da discriminação tátil sustentada.",
            "Participam de modalidades como dor e temperatura."
          ],
          "correct": 1,
          "explain": "Respondem especialmente a vibração e mudanças rápidas de pressão."
        }
      ]
    },
    "cicatrizacao": {
      "title": "Cicatrização",
      "intro": "Explore cicatrização por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 241,
          "file": "08-cicatrizacao-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Ferida superficial com coágulo inicial ilustrativo não gráfico.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Hemostasia",
              "description": "Limita sangramento após lesão.",
              "x": null,
              "y": null
            },
            {
              "name": "Inflamação",
              "description": "Envolve células e mediadores associados à resposta à lesão.",
              "x": null,
              "y": null
            },
            {
              "name": "Fibroblastos",
              "description": "Produzem componentes da matriz extracelular durante reparo.",
              "x": null,
              "y": null
            },
            {
              "name": "Remodelamento",
              "description": "Reorganiza matriz e características do tecido cicatricial.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 242,
          "file": "08-cicatrizacao-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Fase inflamatória em corte tecidual.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Hemostasia",
              "description": "Limita sangramento após lesão.",
              "x": null,
              "y": null
            },
            {
              "name": "Inflamação",
              "description": "Envolve células e mediadores associados à resposta à lesão.",
              "x": null,
              "y": null
            },
            {
              "name": "Fibroblastos",
              "description": "Produzem componentes da matriz extracelular durante reparo.",
              "x": null,
              "y": null
            },
            {
              "name": "Remodelamento",
              "description": "Reorganiza matriz e características do tecido cicatricial.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 243,
          "file": "08-cicatrizacao-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Tecido de granulação e reepitelização.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Hemostasia",
              "description": "Limita sangramento após lesão.",
              "x": null,
              "y": null
            },
            {
              "name": "Inflamação",
              "description": "Envolve células e mediadores associados à resposta à lesão.",
              "x": null,
              "y": null
            },
            {
              "name": "Fibroblastos",
              "description": "Produzem componentes da matriz extracelular durante reparo.",
              "x": null,
              "y": null
            },
            {
              "name": "Remodelamento",
              "description": "Reorganiza matriz e características do tecido cicatricial.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 244,
          "file": "08-cicatrizacao-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Cicatriz remodelada com fibras colágenas.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Hemostasia",
              "description": "Limita sangramento após lesão.",
              "x": null,
              "y": null
            },
            {
              "name": "Inflamação",
              "description": "Envolve células e mediadores associados à resposta à lesão.",
              "x": null,
              "y": null
            },
            {
              "name": "Fibroblastos",
              "description": "Produzem componentes da matriz extracelular durante reparo.",
              "x": null,
              "y": null
            },
            {
              "name": "Remodelamento",
              "description": "Reorganiza matriz e características do tecido cicatricial.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Limita sangramento após lesão. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Hemostasia",
            "Inflamação",
            "Fibroblastos",
            "Remodelamento"
          ],
          "correct": 0,
          "explain": "Hemostasia: Limita sangramento após lesão."
        },
        {
          "q": "Envolve células e mediadores associados à resposta à lesão. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Hemostasia",
            "Inflamação",
            "Fibroblastos",
            "Remodelamento"
          ],
          "correct": 1,
          "explain": "Inflamação: Envolve células e mediadores associados à resposta à lesão."
        },
        {
          "q": "Produzem componentes da matriz extracelular durante reparo. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Hemostasia",
            "Inflamação",
            "Fibroblastos",
            "Remodelamento"
          ],
          "correct": 2,
          "explain": "Fibroblastos: Produzem componentes da matriz extracelular durante reparo."
        },
        {
          "q": "Reorganiza matriz e características do tecido cicatricial. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Hemostasia",
            "Inflamação",
            "Fibroblastos",
            "Remodelamento"
          ],
          "correct": 3,
          "explain": "Remodelamento: Reorganiza matriz e características do tecido cicatricial."
        },
        {
          "q": "Qual descrição corresponde a Hemostasia?",
          "answers": [
            "Limita sangramento após lesão.",
            "Envolve células e mediadores associados à resposta à lesão.",
            "Produzem componentes da matriz extracelular durante reparo.",
            "Reorganiza matriz e características do tecido cicatricial."
          ],
          "correct": 0,
          "explain": "Limita sangramento após lesão."
        },
        {
          "q": "Qual descrição corresponde a Inflamação?",
          "answers": [
            "Limita sangramento após lesão.",
            "Envolve células e mediadores associados à resposta à lesão.",
            "Produzem componentes da matriz extracelular durante reparo.",
            "Reorganiza matriz e características do tecido cicatricial."
          ],
          "correct": 1,
          "explain": "Envolve células e mediadores associados à resposta à lesão."
        }
      ]
    }
  },
  "sentidos": {
    "olho": {
      "title": "Olho",
      "intro": "Explore olho por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 245,
          "file": "01-olho-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Globo ocular em vista externa com músculos.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Córnea",
              "description": "Superfície transparente anterior importante à refração.",
              "x": null,
              "y": null
            },
            {
              "name": "Íris",
              "description": "Regula a abertura pupilar.",
              "x": null,
              "y": null
            },
            {
              "name": "Cristalino",
              "description": "Participa da focalização da imagem.",
              "x": null,
              "y": null
            },
            {
              "name": "Retina",
              "description": "Tecido nervoso sensível à luz.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 246,
          "file": "01-olho-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Corte sagital com córnea, cristalino, retina e nervo óptico.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Córnea",
              "description": "Superfície transparente anterior importante à refração.",
              "x": null,
              "y": null
            },
            {
              "name": "Íris",
              "description": "Regula a abertura pupilar.",
              "x": null,
              "y": null
            },
            {
              "name": "Cristalino",
              "description": "Participa da focalização da imagem.",
              "x": null,
              "y": null
            },
            {
              "name": "Retina",
              "description": "Tecido nervoso sensível à luz.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 247,
          "file": "01-olho-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Segmento anterior com íris e câmara anterior.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Córnea",
              "description": "Superfície transparente anterior importante à refração.",
              "x": null,
              "y": null
            },
            {
              "name": "Íris",
              "description": "Regula a abertura pupilar.",
              "x": null,
              "y": null
            },
            {
              "name": "Cristalino",
              "description": "Participa da focalização da imagem.",
              "x": null,
              "y": null
            },
            {
              "name": "Retina",
              "description": "Tecido nervoso sensível à luz.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 248,
          "file": "01-olho-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Fundo ocular com disco óptico e mácula.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Córnea",
              "description": "Superfície transparente anterior importante à refração.",
              "x": null,
              "y": null
            },
            {
              "name": "Íris",
              "description": "Regula a abertura pupilar.",
              "x": null,
              "y": null
            },
            {
              "name": "Cristalino",
              "description": "Participa da focalização da imagem.",
              "x": null,
              "y": null
            },
            {
              "name": "Retina",
              "description": "Tecido nervoso sensível à luz.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Superfície transparente anterior importante à refração. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Córnea",
            "Íris",
            "Cristalino",
            "Retina"
          ],
          "correct": 0,
          "explain": "Córnea: Superfície transparente anterior importante à refração."
        },
        {
          "q": "Regula a abertura pupilar. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Córnea",
            "Íris",
            "Cristalino",
            "Retina"
          ],
          "correct": 1,
          "explain": "Íris: Regula a abertura pupilar."
        },
        {
          "q": "Participa da focalização da imagem. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Córnea",
            "Íris",
            "Cristalino",
            "Retina"
          ],
          "correct": 2,
          "explain": "Cristalino: Participa da focalização da imagem."
        },
        {
          "q": "Tecido nervoso sensível à luz. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Córnea",
            "Íris",
            "Cristalino",
            "Retina"
          ],
          "correct": 3,
          "explain": "Retina: Tecido nervoso sensível à luz."
        },
        {
          "q": "Qual descrição corresponde a Córnea?",
          "answers": [
            "Superfície transparente anterior importante à refração.",
            "Regula a abertura pupilar.",
            "Participa da focalização da imagem.",
            "Tecido nervoso sensível à luz."
          ],
          "correct": 0,
          "explain": "Superfície transparente anterior importante à refração."
        },
        {
          "q": "Qual descrição corresponde a Íris?",
          "answers": [
            "Superfície transparente anterior importante à refração.",
            "Regula a abertura pupilar.",
            "Participa da focalização da imagem.",
            "Tecido nervoso sensível à luz."
          ],
          "correct": 1,
          "explain": "Regula a abertura pupilar."
        }
      ]
    },
    "retina": {
      "title": "Retina",
      "intro": "Explore retina por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 249,
          "file": "02-retina-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Retina em contexto de corte do globo.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Cones",
              "description": "Participam de visão cromática e alta resolução em condições de luz adequadas.",
              "x": null,
              "y": null
            },
            {
              "name": "Bastonetes",
              "description": "Apresentam alta sensibilidade em baixa iluminação.",
              "x": null,
              "y": null
            },
            {
              "name": "Células bipolares",
              "description": "Transmitem sinais entre fotorreceptores e outras células retinianas.",
              "x": null,
              "y": null
            },
            {
              "name": "Células ganglionares",
              "description": "Seus axônios formam o nervo óptico.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 250,
          "file": "02-retina-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Camadas da retina em corte ampliado.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Cones",
              "description": "Participam de visão cromática e alta resolução em condições de luz adequadas.",
              "x": null,
              "y": null
            },
            {
              "name": "Bastonetes",
              "description": "Apresentam alta sensibilidade em baixa iluminação.",
              "x": null,
              "y": null
            },
            {
              "name": "Células bipolares",
              "description": "Transmitem sinais entre fotorreceptores e outras células retinianas.",
              "x": null,
              "y": null
            },
            {
              "name": "Células ganglionares",
              "description": "Seus axônios formam o nervo óptico.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 251,
          "file": "02-retina-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Cones e bastonetes em detalhe.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Cones",
              "description": "Participam de visão cromática e alta resolução em condições de luz adequadas.",
              "x": null,
              "y": null
            },
            {
              "name": "Bastonetes",
              "description": "Apresentam alta sensibilidade em baixa iluminação.",
              "x": null,
              "y": null
            },
            {
              "name": "Células bipolares",
              "description": "Transmitem sinais entre fotorreceptores e outras células retinianas.",
              "x": null,
              "y": null
            },
            {
              "name": "Células ganglionares",
              "description": "Seus axônios formam o nervo óptico.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 252,
          "file": "02-retina-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Fóvea central e região macular.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Cones",
              "description": "Participam de visão cromática e alta resolução em condições de luz adequadas.",
              "x": null,
              "y": null
            },
            {
              "name": "Bastonetes",
              "description": "Apresentam alta sensibilidade em baixa iluminação.",
              "x": null,
              "y": null
            },
            {
              "name": "Células bipolares",
              "description": "Transmitem sinais entre fotorreceptores e outras células retinianas.",
              "x": null,
              "y": null
            },
            {
              "name": "Células ganglionares",
              "description": "Seus axônios formam o nervo óptico.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Participam de visão cromática e alta resolução em condições de luz adequadas. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Cones",
            "Bastonetes",
            "Células bipolares",
            "Células ganglionares"
          ],
          "correct": 0,
          "explain": "Cones: Participam de visão cromática e alta resolução em condições de luz adequadas."
        },
        {
          "q": "Apresentam alta sensibilidade em baixa iluminação. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Cones",
            "Bastonetes",
            "Células bipolares",
            "Células ganglionares"
          ],
          "correct": 1,
          "explain": "Bastonetes: Apresentam alta sensibilidade em baixa iluminação."
        },
        {
          "q": "Transmitem sinais entre fotorreceptores e outras células retinianas. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Cones",
            "Bastonetes",
            "Células bipolares",
            "Células ganglionares"
          ],
          "correct": 2,
          "explain": "Células bipolares: Transmitem sinais entre fotorreceptores e outras células retinianas."
        },
        {
          "q": "Seus axônios formam o nervo óptico. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Cones",
            "Bastonetes",
            "Células bipolares",
            "Células ganglionares"
          ],
          "correct": 3,
          "explain": "Células ganglionares: Seus axônios formam o nervo óptico."
        },
        {
          "q": "Qual descrição corresponde a Cones?",
          "answers": [
            "Participam de visão cromática e alta resolução em condições de luz adequadas.",
            "Apresentam alta sensibilidade em baixa iluminação.",
            "Transmitem sinais entre fotorreceptores e outras células retinianas.",
            "Seus axônios formam o nervo óptico."
          ],
          "correct": 0,
          "explain": "Participam de visão cromática e alta resolução em condições de luz adequadas."
        },
        {
          "q": "Qual descrição corresponde a Bastonetes?",
          "answers": [
            "Participam de visão cromática e alta resolução em condições de luz adequadas.",
            "Apresentam alta sensibilidade em baixa iluminação.",
            "Transmitem sinais entre fotorreceptores e outras células retinianas.",
            "Seus axônios formam o nervo óptico."
          ],
          "correct": 1,
          "explain": "Apresentam alta sensibilidade em baixa iluminação."
        }
      ]
    },
    "nervo-optico": {
      "title": "Nervo óptico",
      "intro": "Explore nervo óptico por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 253,
          "file": "03-nervo-optico-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Nervo óptico desde o globo até o quiasma.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Disco óptico",
              "description": "Região de saída dos axônios ganglionares da retina.",
              "x": null,
              "y": null
            },
            {
              "name": "Nervo óptico",
              "description": "Conduz informação visual de cada olho.",
              "x": null,
              "y": null
            },
            {
              "name": "Quiasma óptico",
              "description": "Local de cruzamento parcial das fibras ópticas.",
              "x": null,
              "y": null
            },
            {
              "name": "Trato óptico",
              "description": "Conduz fibras após o quiasma a estruturas encefálicas.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 254,
          "file": "03-nervo-optico-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Disco óptico e emergência do nervo.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Disco óptico",
              "description": "Região de saída dos axônios ganglionares da retina.",
              "x": null,
              "y": null
            },
            {
              "name": "Nervo óptico",
              "description": "Conduz informação visual de cada olho.",
              "x": null,
              "y": null
            },
            {
              "name": "Quiasma óptico",
              "description": "Local de cruzamento parcial das fibras ópticas.",
              "x": null,
              "y": null
            },
            {
              "name": "Trato óptico",
              "description": "Conduz fibras após o quiasma a estruturas encefálicas.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 255,
          "file": "03-nervo-optico-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Corte transversal do nervo óptico e bainhas.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Disco óptico",
              "description": "Região de saída dos axônios ganglionares da retina.",
              "x": null,
              "y": null
            },
            {
              "name": "Nervo óptico",
              "description": "Conduz informação visual de cada olho.",
              "x": null,
              "y": null
            },
            {
              "name": "Quiasma óptico",
              "description": "Local de cruzamento parcial das fibras ópticas.",
              "x": null,
              "y": null
            },
            {
              "name": "Trato óptico",
              "description": "Conduz fibras após o quiasma a estruturas encefálicas.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 256,
          "file": "03-nervo-optico-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Quiasma óptico e tratos ópticos.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Disco óptico",
              "description": "Região de saída dos axônios ganglionares da retina.",
              "x": null,
              "y": null
            },
            {
              "name": "Nervo óptico",
              "description": "Conduz informação visual de cada olho.",
              "x": null,
              "y": null
            },
            {
              "name": "Quiasma óptico",
              "description": "Local de cruzamento parcial das fibras ópticas.",
              "x": null,
              "y": null
            },
            {
              "name": "Trato óptico",
              "description": "Conduz fibras após o quiasma a estruturas encefálicas.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Região de saída dos axônios ganglionares da retina. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Disco óptico",
            "Nervo óptico",
            "Quiasma óptico",
            "Trato óptico"
          ],
          "correct": 0,
          "explain": "Disco óptico: Região de saída dos axônios ganglionares da retina."
        },
        {
          "q": "Conduz informação visual de cada olho. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Disco óptico",
            "Nervo óptico",
            "Quiasma óptico",
            "Trato óptico"
          ],
          "correct": 1,
          "explain": "Nervo óptico: Conduz informação visual de cada olho."
        },
        {
          "q": "Local de cruzamento parcial das fibras ópticas. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Disco óptico",
            "Nervo óptico",
            "Quiasma óptico",
            "Trato óptico"
          ],
          "correct": 2,
          "explain": "Quiasma óptico: Local de cruzamento parcial das fibras ópticas."
        },
        {
          "q": "Conduz fibras após o quiasma a estruturas encefálicas. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Disco óptico",
            "Nervo óptico",
            "Quiasma óptico",
            "Trato óptico"
          ],
          "correct": 3,
          "explain": "Trato óptico: Conduz fibras após o quiasma a estruturas encefálicas."
        },
        {
          "q": "Qual descrição corresponde a Disco óptico?",
          "answers": [
            "Região de saída dos axônios ganglionares da retina.",
            "Conduz informação visual de cada olho.",
            "Local de cruzamento parcial das fibras ópticas.",
            "Conduz fibras após o quiasma a estruturas encefálicas."
          ],
          "correct": 0,
          "explain": "Região de saída dos axônios ganglionares da retina."
        },
        {
          "q": "Qual descrição corresponde a Nervo óptico?",
          "answers": [
            "Região de saída dos axônios ganglionares da retina.",
            "Conduz informação visual de cada olho.",
            "Local de cruzamento parcial das fibras ópticas.",
            "Conduz fibras após o quiasma a estruturas encefálicas."
          ],
          "correct": 1,
          "explain": "Conduz informação visual de cada olho."
        }
      ]
    },
    "visao": {
      "title": "Visão",
      "intro": "Explore visão por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 257,
          "file": "04-visao-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Via óptica do olho ao córtex visual em composição anatômica.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Fotorreceptores",
              "description": "Convertem luz em sinais celulares.",
              "x": null,
              "y": null
            },
            {
              "name": "Quiasma óptico",
              "description": "Permite cruzamento das fibras de hemirretinas nasais.",
              "x": null,
              "y": null
            },
            {
              "name": "Corpo geniculado lateral",
              "description": "Núcleo talâmico importante na via visual.",
              "x": null,
              "y": null
            },
            {
              "name": "Córtex visual",
              "description": "Região cortical que processa informações visuais.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 258,
          "file": "04-visao-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Córnea e cristalino em eixo óptico.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Fotorreceptores",
              "description": "Convertem luz em sinais celulares.",
              "x": null,
              "y": null
            },
            {
              "name": "Quiasma óptico",
              "description": "Permite cruzamento das fibras de hemirretinas nasais.",
              "x": null,
              "y": null
            },
            {
              "name": "Corpo geniculado lateral",
              "description": "Núcleo talâmico importante na via visual.",
              "x": null,
              "y": null
            },
            {
              "name": "Córtex visual",
              "description": "Região cortical que processa informações visuais.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 259,
          "file": "04-visao-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Quiasma, trato óptico e corpo geniculado lateral.",
          "ready": false,
          "mapped": false,
          "points": [
            {
              "name": "Fotorreceptores",
              "description": "Convertem luz em sinais celulares.",
              "x": null,
              "y": null
            },
            {
              "name": "Quiasma óptico",
              "description": "Permite cruzamento das fibras de hemirretinas nasais.",
              "x": null,
              "y": null
            },
            {
              "name": "Corpo geniculado lateral",
              "description": "Núcleo talâmico importante na via visual.",
              "x": null,
              "y": null
            },
            {
              "name": "Córtex visual",
              "description": "Região cortical que processa informações visuais.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 260,
          "file": "04-visao-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Radiações ópticas e córtex visual occipital.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Fotorreceptores",
              "description": "Convertem luz em sinais celulares.",
              "x": null,
              "y": null
            },
            {
              "name": "Quiasma óptico",
              "description": "Permite cruzamento das fibras de hemirretinas nasais.",
              "x": null,
              "y": null
            },
            {
              "name": "Corpo geniculado lateral",
              "description": "Núcleo talâmico importante na via visual.",
              "x": null,
              "y": null
            },
            {
              "name": "Córtex visual",
              "description": "Região cortical que processa informações visuais.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Convertem luz em sinais celulares. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Fotorreceptores",
            "Quiasma óptico",
            "Corpo geniculado lateral",
            "Córtex visual"
          ],
          "correct": 0,
          "explain": "Fotorreceptores: Convertem luz em sinais celulares."
        },
        {
          "q": "Permite cruzamento das fibras de hemirretinas nasais. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Fotorreceptores",
            "Quiasma óptico",
            "Corpo geniculado lateral",
            "Córtex visual"
          ],
          "correct": 1,
          "explain": "Quiasma óptico: Permite cruzamento das fibras de hemirretinas nasais."
        },
        {
          "q": "Núcleo talâmico importante na via visual. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Fotorreceptores",
            "Quiasma óptico",
            "Corpo geniculado lateral",
            "Córtex visual"
          ],
          "correct": 2,
          "explain": "Corpo geniculado lateral: Núcleo talâmico importante na via visual."
        },
        {
          "q": "Região cortical que processa informações visuais. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Fotorreceptores",
            "Quiasma óptico",
            "Corpo geniculado lateral",
            "Córtex visual"
          ],
          "correct": 3,
          "explain": "Córtex visual: Região cortical que processa informações visuais."
        },
        {
          "q": "Qual descrição corresponde a Fotorreceptores?",
          "answers": [
            "Convertem luz em sinais celulares.",
            "Permite cruzamento das fibras de hemirretinas nasais.",
            "Núcleo talâmico importante na via visual.",
            "Região cortical que processa informações visuais."
          ],
          "correct": 0,
          "explain": "Convertem luz em sinais celulares."
        },
        {
          "q": "Qual descrição corresponde a Quiasma óptico?",
          "answers": [
            "Convertem luz em sinais celulares.",
            "Permite cruzamento das fibras de hemirretinas nasais.",
            "Núcleo talâmico importante na via visual.",
            "Região cortical que processa informações visuais."
          ],
          "correct": 1,
          "explain": "Permite cruzamento das fibras de hemirretinas nasais."
        }
      ]
    },
    "ouvido": {
      "title": "Ouvido",
      "intro": "Explore ouvido por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 261,
          "file": "05-ouvido-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Corte do ouvido externo, médio e interno.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Pavilhão auricular",
              "description": "Auxilia captação do som.",
              "x": null,
              "y": null
            },
            {
              "name": "Membrana timpânica",
              "description": "Vibra em resposta a ondas sonoras.",
              "x": null,
              "y": null
            },
            {
              "name": "Ossículos",
              "description": "Transmitem vibração na orelha média.",
              "x": null,
              "y": null
            },
            {
              "name": "Cóclea",
              "description": "Estrutura da orelha interna relacionada à audição.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 262,
          "file": "05-ouvido-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Pavilhão auricular e conduto auditivo.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Pavilhão auricular",
              "description": "Auxilia captação do som.",
              "x": null,
              "y": null
            },
            {
              "name": "Membrana timpânica",
              "description": "Vibra em resposta a ondas sonoras.",
              "x": null,
              "y": null
            },
            {
              "name": "Ossículos",
              "description": "Transmitem vibração na orelha média.",
              "x": null,
              "y": null
            },
            {
              "name": "Cóclea",
              "description": "Estrutura da orelha interna relacionada à audição.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 263,
          "file": "05-ouvido-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Ossículos da orelha média e membrana timpânica.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Pavilhão auricular",
              "description": "Auxilia captação do som.",
              "x": null,
              "y": null
            },
            {
              "name": "Membrana timpânica",
              "description": "Vibra em resposta a ondas sonoras.",
              "x": null,
              "y": null
            },
            {
              "name": "Ossículos",
              "description": "Transmitem vibração na orelha média.",
              "x": null,
              "y": null
            },
            {
              "name": "Cóclea",
              "description": "Estrutura da orelha interna relacionada à audição.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 264,
          "file": "05-ouvido-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Labirinto ósseo e nervo vestibulococlear.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Pavilhão auricular",
              "description": "Auxilia captação do som.",
              "x": null,
              "y": null
            },
            {
              "name": "Membrana timpânica",
              "description": "Vibra em resposta a ondas sonoras.",
              "x": null,
              "y": null
            },
            {
              "name": "Ossículos",
              "description": "Transmitem vibração na orelha média.",
              "x": null,
              "y": null
            },
            {
              "name": "Cóclea",
              "description": "Estrutura da orelha interna relacionada à audição.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Auxilia captação do som. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Pavilhão auricular",
            "Membrana timpânica",
            "Ossículos",
            "Cóclea"
          ],
          "correct": 0,
          "explain": "Pavilhão auricular: Auxilia captação do som."
        },
        {
          "q": "Vibra em resposta a ondas sonoras. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Pavilhão auricular",
            "Membrana timpânica",
            "Ossículos",
            "Cóclea"
          ],
          "correct": 1,
          "explain": "Membrana timpânica: Vibra em resposta a ondas sonoras."
        },
        {
          "q": "Transmitem vibração na orelha média. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Pavilhão auricular",
            "Membrana timpânica",
            "Ossículos",
            "Cóclea"
          ],
          "correct": 2,
          "explain": "Ossículos: Transmitem vibração na orelha média."
        },
        {
          "q": "Estrutura da orelha interna relacionada à audição. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Pavilhão auricular",
            "Membrana timpânica",
            "Ossículos",
            "Cóclea"
          ],
          "correct": 3,
          "explain": "Cóclea: Estrutura da orelha interna relacionada à audição."
        },
        {
          "q": "Qual descrição corresponde a Pavilhão auricular?",
          "answers": [
            "Auxilia captação do som.",
            "Vibra em resposta a ondas sonoras.",
            "Transmitem vibração na orelha média.",
            "Estrutura da orelha interna relacionada à audição."
          ],
          "correct": 0,
          "explain": "Auxilia captação do som."
        },
        {
          "q": "Qual descrição corresponde a Membrana timpânica?",
          "answers": [
            "Auxilia captação do som.",
            "Vibra em resposta a ondas sonoras.",
            "Transmitem vibração na orelha média.",
            "Estrutura da orelha interna relacionada à audição."
          ],
          "correct": 1,
          "explain": "Vibra em resposta a ondas sonoras."
        }
      ]
    },
    "coclea": {
      "title": "Cóclea",
      "intro": "Explore cóclea por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 265,
          "file": "06-coclea-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Cóclea espiral isolada.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Rampa vestibular",
              "description": "Compartimento coclear preenchido por perilinfa.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto coclear",
              "description": "Compartimento com endolinfa.",
              "x": null,
              "y": null
            },
            {
              "name": "Órgão de Corti",
              "description": "Contém células sensoriais auditivas.",
              "x": null,
              "y": null
            },
            {
              "name": "Membrana basilar",
              "description": "Participa da organização mecânica e tonotópica coclear.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 266,
          "file": "06-coclea-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Corte mostrando rampas vestibular, média e timpânica.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Rampa vestibular",
              "description": "Compartimento coclear preenchido por perilinfa.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto coclear",
              "description": "Compartimento com endolinfa.",
              "x": null,
              "y": null
            },
            {
              "name": "Órgão de Corti",
              "description": "Contém células sensoriais auditivas.",
              "x": null,
              "y": null
            },
            {
              "name": "Membrana basilar",
              "description": "Participa da organização mecânica e tonotópica coclear.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 267,
          "file": "06-coclea-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Órgão de Corti com células ciliadas.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Rampa vestibular",
              "description": "Compartimento coclear preenchido por perilinfa.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto coclear",
              "description": "Compartimento com endolinfa.",
              "x": null,
              "y": null
            },
            {
              "name": "Órgão de Corti",
              "description": "Contém células sensoriais auditivas.",
              "x": null,
              "y": null
            },
            {
              "name": "Membrana basilar",
              "description": "Participa da organização mecânica e tonotópica coclear.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 268,
          "file": "06-coclea-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Membrana basilar e gânglio espiral.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Rampa vestibular",
              "description": "Compartimento coclear preenchido por perilinfa.",
              "x": null,
              "y": null
            },
            {
              "name": "Ducto coclear",
              "description": "Compartimento com endolinfa.",
              "x": null,
              "y": null
            },
            {
              "name": "Órgão de Corti",
              "description": "Contém células sensoriais auditivas.",
              "x": null,
              "y": null
            },
            {
              "name": "Membrana basilar",
              "description": "Participa da organização mecânica e tonotópica coclear.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Compartimento coclear preenchido por perilinfa. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Rampa vestibular",
            "Ducto coclear",
            "Órgão de Corti",
            "Membrana basilar"
          ],
          "correct": 0,
          "explain": "Rampa vestibular: Compartimento coclear preenchido por perilinfa."
        },
        {
          "q": "Compartimento com endolinfa. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Rampa vestibular",
            "Ducto coclear",
            "Órgão de Corti",
            "Membrana basilar"
          ],
          "correct": 1,
          "explain": "Ducto coclear: Compartimento com endolinfa."
        },
        {
          "q": "Contém células sensoriais auditivas. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Rampa vestibular",
            "Ducto coclear",
            "Órgão de Corti",
            "Membrana basilar"
          ],
          "correct": 2,
          "explain": "Órgão de Corti: Contém células sensoriais auditivas."
        },
        {
          "q": "Participa da organização mecânica e tonotópica coclear. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Rampa vestibular",
            "Ducto coclear",
            "Órgão de Corti",
            "Membrana basilar"
          ],
          "correct": 3,
          "explain": "Membrana basilar: Participa da organização mecânica e tonotópica coclear."
        },
        {
          "q": "Qual descrição corresponde a Rampa vestibular?",
          "answers": [
            "Compartimento coclear preenchido por perilinfa.",
            "Compartimento com endolinfa.",
            "Contém células sensoriais auditivas.",
            "Participa da organização mecânica e tonotópica coclear."
          ],
          "correct": 0,
          "explain": "Compartimento coclear preenchido por perilinfa."
        },
        {
          "q": "Qual descrição corresponde a Ducto coclear?",
          "answers": [
            "Compartimento coclear preenchido por perilinfa.",
            "Compartimento com endolinfa.",
            "Contém células sensoriais auditivas.",
            "Participa da organização mecânica e tonotópica coclear."
          ],
          "correct": 1,
          "explain": "Compartimento com endolinfa."
        }
      ]
    },
    "vestibular": {
      "title": "Vestibular",
      "intro": "Explore vestibular por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 269,
          "file": "07-vestibular-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Labirinto vestibular com três canais semicirculares.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Canais semicirculares",
              "description": "Detectam movimentos angulares da cabeça.",
              "x": null,
              "y": null
            },
            {
              "name": "Utrículo",
              "description": "Órgão otolítico sensível à aceleração linear e inclinação.",
              "x": null,
              "y": null
            },
            {
              "name": "Sáculo",
              "description": "Órgão otolítico sensível à aceleração linear.",
              "x": null,
              "y": null
            },
            {
              "name": "Nervo vestibular",
              "description": "Conduz informação de equilíbrio ao sistema nervoso central.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 270,
          "file": "07-vestibular-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Utrículo e sáculo.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Canais semicirculares",
              "description": "Detectam movimentos angulares da cabeça.",
              "x": null,
              "y": null
            },
            {
              "name": "Utrículo",
              "description": "Órgão otolítico sensível à aceleração linear e inclinação.",
              "x": null,
              "y": null
            },
            {
              "name": "Sáculo",
              "description": "Órgão otolítico sensível à aceleração linear.",
              "x": null,
              "y": null
            },
            {
              "name": "Nervo vestibular",
              "description": "Conduz informação de equilíbrio ao sistema nervoso central.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 271,
          "file": "07-vestibular-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Crista ampular e cúpula em corte.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Canais semicirculares",
              "description": "Detectam movimentos angulares da cabeça.",
              "x": null,
              "y": null
            },
            {
              "name": "Utrículo",
              "description": "Órgão otolítico sensível à aceleração linear e inclinação.",
              "x": null,
              "y": null
            },
            {
              "name": "Sáculo",
              "description": "Órgão otolítico sensível à aceleração linear.",
              "x": null,
              "y": null
            },
            {
              "name": "Nervo vestibular",
              "description": "Conduz informação de equilíbrio ao sistema nervoso central.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 272,
          "file": "07-vestibular-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Mácula vestibular com membrana otolítica.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Canais semicirculares",
              "description": "Detectam movimentos angulares da cabeça.",
              "x": null,
              "y": null
            },
            {
              "name": "Utrículo",
              "description": "Órgão otolítico sensível à aceleração linear e inclinação.",
              "x": null,
              "y": null
            },
            {
              "name": "Sáculo",
              "description": "Órgão otolítico sensível à aceleração linear.",
              "x": null,
              "y": null
            },
            {
              "name": "Nervo vestibular",
              "description": "Conduz informação de equilíbrio ao sistema nervoso central.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Detectam movimentos angulares da cabeça. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Canais semicirculares",
            "Utrículo",
            "Sáculo",
            "Nervo vestibular"
          ],
          "correct": 0,
          "explain": "Canais semicirculares: Detectam movimentos angulares da cabeça."
        },
        {
          "q": "Órgão otolítico sensível à aceleração linear e inclinação. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Canais semicirculares",
            "Utrículo",
            "Sáculo",
            "Nervo vestibular"
          ],
          "correct": 1,
          "explain": "Utrículo: Órgão otolítico sensível à aceleração linear e inclinação."
        },
        {
          "q": "Órgão otolítico sensível à aceleração linear. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Canais semicirculares",
            "Utrículo",
            "Sáculo",
            "Nervo vestibular"
          ],
          "correct": 2,
          "explain": "Sáculo: Órgão otolítico sensível à aceleração linear."
        },
        {
          "q": "Conduz informação de equilíbrio ao sistema nervoso central. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Canais semicirculares",
            "Utrículo",
            "Sáculo",
            "Nervo vestibular"
          ],
          "correct": 3,
          "explain": "Nervo vestibular: Conduz informação de equilíbrio ao sistema nervoso central."
        },
        {
          "q": "Qual descrição corresponde a Canais semicirculares?",
          "answers": [
            "Detectam movimentos angulares da cabeça.",
            "Órgão otolítico sensível à aceleração linear e inclinação.",
            "Órgão otolítico sensível à aceleração linear.",
            "Conduz informação de equilíbrio ao sistema nervoso central."
          ],
          "correct": 0,
          "explain": "Detectam movimentos angulares da cabeça."
        },
        {
          "q": "Qual descrição corresponde a Utrículo?",
          "answers": [
            "Detectam movimentos angulares da cabeça.",
            "Órgão otolítico sensível à aceleração linear e inclinação.",
            "Órgão otolítico sensível à aceleração linear.",
            "Conduz informação de equilíbrio ao sistema nervoso central."
          ],
          "correct": 1,
          "explain": "Órgão otolítico sensível à aceleração linear e inclinação."
        }
      ]
    },
    "olfato-e-paladar": {
      "title": "Olfato e paladar",
      "intro": "Explore olfato e paladar por meio de quatro cenas de estudo, estruturas e desafios comentados.",
      "scenes": [
        {
          "id": 273,
          "file": "08-olfato-e-paladar-01.webp",
          "label": "Cena 01",
          "description": "Tema previsto: Corte sagital nasal com epitélio e bulbo olfatórios.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Epitélio olfatório",
              "description": "Contém neurônios receptores relacionados ao olfato.",
              "x": null,
              "y": null
            },
            {
              "name": "Bulbo olfatório",
              "description": "Recebe e processa sinais olfatórios iniciais.",
              "x": null,
              "y": null
            },
            {
              "name": "Botões gustativos",
              "description": "Contêm células receptoras gustativas.",
              "x": null,
              "y": null
            },
            {
              "name": "Papilas linguais",
              "description": "Estruturas da língua, algumas contendo botões gustativos.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 274,
          "file": "08-olfato-e-paladar-02.webp",
          "label": "Cena 02",
          "description": "Tema previsto: Epitélio olfatório e axônios em detalhe.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Epitélio olfatório",
              "description": "Contém neurônios receptores relacionados ao olfato.",
              "x": null,
              "y": null
            },
            {
              "name": "Bulbo olfatório",
              "description": "Recebe e processa sinais olfatórios iniciais.",
              "x": null,
              "y": null
            },
            {
              "name": "Botões gustativos",
              "description": "Contêm células receptoras gustativas.",
              "x": null,
              "y": null
            },
            {
              "name": "Papilas linguais",
              "description": "Estruturas da língua, algumas contendo botões gustativos.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 275,
          "file": "08-olfato-e-paladar-03.webp",
          "label": "Cena 03",
          "description": "Tema previsto: Língua em vista dorsal com distinção visual das papilas fungiformes, foliadas e circunvaladas, enfatizando estruturas relacionadas à gustação, sem mapa de zonas de sabor.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Epitélio olfatório",
              "description": "Contém neurônios receptores relacionados ao olfato.",
              "x": null,
              "y": null
            },
            {
              "name": "Bulbo olfatório",
              "description": "Recebe e processa sinais olfatórios iniciais.",
              "x": null,
              "y": null
            },
            {
              "name": "Botões gustativos",
              "description": "Contêm células receptoras gustativas.",
              "x": null,
              "y": null
            },
            {
              "name": "Papilas linguais",
              "description": "Estruturas da língua, algumas contendo botões gustativos.",
              "x": null,
              "y": null
            }
          ]
        },
        {
          "id": 276,
          "file": "08-olfato-e-paladar-04.webp",
          "label": "Cena 04",
          "description": "Tema previsto: Botão gustativo em corte microscópico.",
          "ready": true,
          "mapped": false,
          "points": [
            {
              "name": "Epitélio olfatório",
              "description": "Contém neurônios receptores relacionados ao olfato.",
              "x": null,
              "y": null
            },
            {
              "name": "Bulbo olfatório",
              "description": "Recebe e processa sinais olfatórios iniciais.",
              "x": null,
              "y": null
            },
            {
              "name": "Botões gustativos",
              "description": "Contêm células receptoras gustativas.",
              "x": null,
              "y": null
            },
            {
              "name": "Papilas linguais",
              "description": "Estruturas da língua, algumas contendo botões gustativos.",
              "x": null,
              "y": null
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Contém neurônios receptores relacionados ao olfato. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Epitélio olfatório",
            "Bulbo olfatório",
            "Botões gustativos",
            "Papilas linguais"
          ],
          "correct": 0,
          "explain": "Epitélio olfatório: Contém neurônios receptores relacionados ao olfato."
        },
        {
          "q": "Recebe e processa sinais olfatórios iniciais. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Epitélio olfatório",
            "Bulbo olfatório",
            "Botões gustativos",
            "Papilas linguais"
          ],
          "correct": 1,
          "explain": "Bulbo olfatório: Recebe e processa sinais olfatórios iniciais."
        },
        {
          "q": "Contêm células receptoras gustativas. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Epitélio olfatório",
            "Bulbo olfatório",
            "Botões gustativos",
            "Papilas linguais"
          ],
          "correct": 2,
          "explain": "Botões gustativos: Contêm células receptoras gustativas."
        },
        {
          "q": "Estruturas da língua, algumas contendo botões gustativos. Qual estrutura ou conceito corresponde a essa descrição?",
          "answers": [
            "Epitélio olfatório",
            "Bulbo olfatório",
            "Botões gustativos",
            "Papilas linguais"
          ],
          "correct": 3,
          "explain": "Papilas linguais: Estruturas da língua, algumas contendo botões gustativos."
        },
        {
          "q": "Qual descrição corresponde a Epitélio olfatório?",
          "answers": [
            "Contém neurônios receptores relacionados ao olfato.",
            "Recebe e processa sinais olfatórios iniciais.",
            "Contêm células receptoras gustativas.",
            "Estruturas da língua, algumas contendo botões gustativos."
          ],
          "correct": 0,
          "explain": "Contém neurônios receptores relacionados ao olfato."
        },
        {
          "q": "Qual descrição corresponde a Bulbo olfatório?",
          "answers": [
            "Contém neurônios receptores relacionados ao olfato.",
            "Recebe e processa sinais olfatórios iniciais.",
            "Contêm células receptoras gustativas.",
            "Estruturas da língua, algumas contendo botões gustativos."
          ],
          "correct": 1,
          "explain": "Recebe e processa sinais olfatórios iniciais."
        }
      ]
    }
  }
};
