import type {nervosoLabs} from './nervoso-data';
export const cardiovascularLabs:typeof nervosoLabs = {
  "anatomia-cardiaca": {
    "title": "Anatomia cardíaca",
    "intro": "Explore a superfície do coração, seus grandes vasos e a organização interna.",
    "scenes": [
      {
        "file": "anterior-1.webp",
        "label": "Vista anterior",
        "description": "Superfície anterior ilustrativa.",
        "ready": true,
        "points": [
          {
            "name": "Aorta",
            "x": 53,
            "y": 19,
            "description": "Conduz sangue do ventrículo esquerdo à circulação sistêmica."
          },
          {
            "name": "Tronco pulmonar",
            "x": 65,
            "y": 32,
            "description": "Conduz sangue do ventrículo direito às artérias pulmonares."
          },
          {
            "name": "Ápice",
            "x": 59,
            "y": 86,
            "description": "Formado principalmente pelo ventrículo esquerdo."
          }
        ]
      },
      {
        "file": "posterior-1.webp",
        "label": "Vista posterior",
        "description": "Superfície posterior ilustrativa.",
        "ready": true,
        "points": [
          {
            "name": "Região atrial",
            "x": 45,
            "y": 38,
            "description": "A base cardíaca é formada predominantemente pelo átrio esquerdo."
          },
          {
            "name": "Sulco coronário",
            "x": 45,
            "y": 53,
            "description": "Separa externamente as regiões atriais e ventriculares."
          },
          {
            "name": "Região ventricular",
            "x": 52,
            "y": 75,
            "description": "Os ventrículos ocupam a maior parte da massa cardíaca."
          }
        ]
      },
      {
        "file": "corte-interno-1.webp",
        "label": "Corte interno",
        "description": "Organização das cavidades; cores convencionais.",
        "ready": true,
        "points": [
          {
            "name": "Átrio direito",
            "x": 33,
            "y": 40,
            "description": "Recebe sangue das veias cavas e do seio coronário."
          },
          {
            "name": "Ventrículo esquerdo",
            "x": 70,
            "y": 71,
            "description": "Impulsiona sangue para a aorta."
          },
          {
            "name": "Septo interventricular",
            "x": 52,
            "y": 66,
            "description": "Separa as cavidades ventriculares."
          }
        ]
      },
      {
        "file": "obliqua-anterior-1.webp",
        "label": "Vista oblíqua",
        "description": "Perspectiva externa complementar.",
        "ready": true,
        "points": [
          {
            "name": "Aorta",
            "x": 57,
            "y": 19,
            "description": "Grande artéria da circulação sistêmica."
          },
          {
            "name": "Superfície ventricular",
            "x": 51,
            "y": 67,
            "description": "Contém miocárdio contrátil."
          },
          {
            "name": "Vasos coronários",
            "x": 53,
            "y": 53,
            "description": "Participam da irrigação e drenagem do coração."
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Qual câmara forma principalmente o ápice?",
        "answers": [
          "Ventrículo esquerdo",
          "Átrio direito",
          "Átrio esquerdo",
          "Ventrículo direito"
        ],
        "correct": 0,
        "explain": "O ventrículo esquerdo forma a maior parte do ápice."
      },
      {
        "q": "Qual vaso recebe sangue do ventrículo esquerdo?",
        "answers": [
          "Veia cava",
          "Aorta",
          "Tronco pulmonar",
          "Seio coronário"
        ],
        "correct": 1,
        "explain": "A aorta distribui sangue à circulação sistêmica."
      },
      {
        "q": "Qual tecido promove a contração cardíaca?",
        "answers": [
          "Epiderme",
          "Cartilagem",
          "Miocárdio",
          "Osso"
        ],
        "correct": 2,
        "explain": "O miocárdio contém músculo cardíaco."
      },
      {
        "q": "Quantas câmaras possui o coração normal?",
        "answers": [
          "Duas",
          "Três",
          "Cinco",
          "Quatro"
        ],
        "correct": 3,
        "explain": "São dois átrios e dois ventrículos."
      },
      {
        "q": "O que separa os ventrículos?",
        "answers": [
          "Septo interventricular",
          "Pleura",
          "Diafragma",
          "Aorta"
        ],
        "correct": 0,
        "explain": "O septo divide as cavidades ventriculares."
      },
      {
        "q": "Qual circulação irriga o miocárdio?",
        "answers": [
          "Linfática",
          "Coronariana",
          "Portal hepática",
          "Liquórica"
        ],
        "correct": 1,
        "explain": "As artérias coronárias irrigam o músculo cardíaco."
      }
    ]
  },
  "camaras": {
    "title": "Câmaras cardíacas",
    "intro": "Estude os dois átrios e os dois ventrículos, suas paredes e conexões.",
    "scenes": [
      {
        "file": "atrio-direito-1.webp",
        "label": "Átrio direito",
        "description": "Interior atrial ilustrativo.",
        "ready": true,
        "points": [
          {
            "name": "Cavidade atrial",
            "x": 51,
            "y": 43,
            "description": "Recebe o retorno venoso sistêmico."
          },
          {
            "name": "Veia cava superior",
            "x": 45,
            "y": 12,
            "description": "Drena sangue da parte superior do corpo."
          },
          {
            "name": "Região tricúspide",
            "x": 72,
            "y": 73,
            "description": "Comunica o átrio com o ventrículo direito."
          }
        ]
      },
      {
        "file": "atrio-esquerdo.webp",
        "label": "Átrio esquerdo",
        "description": "Interior atrial e conexões pulmonares.",
        "ready": true,
        "points": [
          {
            "name": "Cavidade atrial",
            "x": 49,
            "y": 44,
            "description": "Recebe sangue das veias pulmonares."
          },
          {
            "name": "Óstio venoso pulmonar",
            "x": 73,
            "y": 31,
            "description": "Entrada de sangue proveniente dos pulmões."
          },
          {
            "name": "Região mitral",
            "x": 51,
            "y": 74,
            "description": "Comunica o átrio com o ventrículo esquerdo."
          }
        ]
      },
      {
        "file": "ventriculo-direito.webp",
        "label": "Ventrículo direito",
        "description": "Interior ventricular e via de saída.",
        "ready": true,
        "points": [
          {
            "name": "Cavidade ventricular",
            "x": 51,
            "y": 65,
            "description": "Ejeta sangue para o tronco pulmonar."
          },
          {
            "name": "Aparelho atrioventricular",
            "x": 38,
            "y": 34,
            "description": "A tricúspide limita o refluxo para o átrio direito."
          },
          {
            "name": "Via de saída",
            "x": 76,
            "y": 16,
            "description": "Conduz sangue à válvula pulmonar."
          }
        ]
      },
      {
        "file": "ventriculo-esquerdo.webp",
        "label": "Ventrículo esquerdo",
        "description": "Parede muscular e aparelho mitral.",
        "ready": true,
        "points": [
          {
            "name": "Miocárdio ventricular",
            "x": 77,
            "y": 65,
            "description": "Parede espessa adaptada à pressão sistêmica."
          },
          {
            "name": "Cordas tendíneas",
            "x": 49,
            "y": 39,
            "description": "Ligam folhetos aos músculos papilares."
          },
          {
            "name": "Cavidade ventricular",
            "x": 53,
            "y": 74,
            "description": "Recebe sangue do átrio esquerdo e ejeta para a aorta."
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Qual câmara recebe as veias cavas?",
        "answers": [
          "Átrio direito",
          "Átrio esquerdo",
          "Ventrículo direito",
          "Ventrículo esquerdo"
        ],
        "correct": 0,
        "explain": "O retorno sistêmico chega ao átrio direito."
      },
      {
        "q": "Qual câmara recebe as veias pulmonares?",
        "answers": [
          "Átrio direito",
          "Átrio esquerdo",
          "Ventrículo direito",
          "Ventrículo esquerdo"
        ],
        "correct": 1,
        "explain": "As veias pulmonares chegam ao átrio esquerdo."
      },
      {
        "q": "Qual câmara impulsiona sangue aos pulmões?",
        "answers": [
          "Átrio direito",
          "Átrio esquerdo",
          "Ventrículo direito",
          "Ventrículo esquerdo"
        ],
        "correct": 2,
        "explain": "O ventrículo direito ejeta para o tronco pulmonar."
      },
      {
        "q": "Qual ventrículo possui parede geralmente mais espessa?",
        "answers": [
          "Direito",
          "Ambos sempre iguais",
          "Nenhum",
          "Esquerdo"
        ],
        "correct": 3,
        "explain": "O ventrículo esquerdo enfrenta maior pressão sistêmica."
      },
      {
        "q": "Qual válvula liga átrio e ventrículo esquerdos?",
        "answers": [
          "Mitral",
          "Tricúspide",
          "Pulmonar",
          "Aórtica"
        ],
        "correct": 0,
        "explain": "A mitral é a válvula atrioventricular esquerda."
      },
      {
        "q": "Qual estrutura separa os átrios?",
        "answers": [
          "Septo interventricular",
          "Septo interatrial",
          "Aorta",
          "Pericárdio"
        ],
        "correct": 1,
        "explain": "O septo interatrial separa as cavidades atriais."
      }
    ]
  },
  "valvulas": {
    "title": "Válvulas cardíacas",
    "intro": "Compare as válvulas atrioventriculares e semilunares e seus mecanismos de fechamento.",
    "scenes": [
      {
        "file": "mitral.webp",
        "label": "Mitral",
        "description": "Aparelho valvar atrioventricular esquerdo.",
        "ready": true,
        "points": [
          {
            "name": "Folhetos",
            "x": 50,
            "y": 31,
            "description": "A mitral possui dois folhetos principais."
          },
          {
            "name": "Cordas tendíneas",
            "x": 54,
            "y": 57,
            "description": "Limitam o prolapso dos folhetos durante a sístole."
          },
          {
            "name": "Músculo papilar",
            "x": 65,
            "y": 77,
            "description": "Auxilia na sustentação do aparelho valvar."
          }
        ]
      },
      {
        "file": "tricuspide.webp",
        "label": "Tricúspide",
        "description": "Aparelho atrioventricular direito ilustrativo.",
        "ready": true,
        "points": [
          {
            "name": "Região dos folhetos",
            "x": 49,
            "y": 34,
            "description": "A tricúspide apresenta habitualmente três folhetos principais."
          },
          {
            "name": "Cordas tendíneas",
            "x": 68,
            "y": 58,
            "description": "Conectam folhetos e músculos papilares."
          },
          {
            "name": "Músculo papilar",
            "x": 70,
            "y": 77,
            "description": "Contribui para evitar o prolapso valvar."
          }
        ]
      },
      {
        "file": "aortica-1.webp",
        "label": "Aórtica",
        "description": "Vista superior de válvula semilunar.",
        "ready": true,
        "points": [
          {
            "name": "Cúspide",
            "x": 35,
            "y": 39,
            "description": "Uma das três cúspides habituais da válvula aórtica."
          },
          {
            "name": "Coaptação",
            "x": 53,
            "y": 48,
            "description": "Contato entre cúspides durante o fechamento."
          },
          {
            "name": "Parede arterial",
            "x": 89,
            "y": 65,
            "description": "A raiz aórtica sustenta as cúspides."
          }
        ]
      },
      {
        "file": "pulmonar-1.webp",
        "label": "Pulmonar",
        "description": "Vista superior ilustrativa da válvula semilunar pulmonar.",
        "ready": true,
        "points": [
          {
            "name": "Cúspide",
            "x": 33,
            "y": 36,
            "description": "A válvula pulmonar possui habitualmente três cúspides."
          },
          {
            "name": "Coaptação",
            "x": 51,
            "y": 49,
            "description": "O fechamento limita o retorno ao ventrículo direito."
          },
          {
            "name": "Parede do vaso",
            "x": 86,
            "y": 70,
            "description": "A válvula situa-se na origem do tronco pulmonar."
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Quantos folhetos principais possui a mitral?",
        "answers": [
          "Dois",
          "Três",
          "Quatro",
          "Um"
        ],
        "correct": 0,
        "explain": "A mitral é bicúspide."
      },
      {
        "q": "Qual válvula é atrioventricular direita?",
        "answers": [
          "Mitral",
          "Tricúspide",
          "Aórtica",
          "Pulmonar"
        ],
        "correct": 1,
        "explain": "A tricúspide separa átrio e ventrículo direitos."
      },
      {
        "q": "Qual válvula está na saída do ventrículo esquerdo?",
        "answers": [
          "Pulmonar",
          "Mitral",
          "Aórtica",
          "Tricúspide"
        ],
        "correct": 2,
        "explain": "A válvula aórtica comunica o ventrículo esquerdo com a aorta."
      },
      {
        "q": "Qual válvula está na saída do ventrículo direito?",
        "answers": [
          "Aórtica",
          "Mitral",
          "Tricúspide",
          "Pulmonar"
        ],
        "correct": 3,
        "explain": "A pulmonar comunica o ventrículo direito com o tronco pulmonar."
      },
      {
        "q": "Quais válvulas possuem cordas tendíneas?",
        "answers": [
          "Mitral e tricúspide",
          "Aórtica e pulmonar",
          "Todas",
          "Nenhuma"
        ],
        "correct": 0,
        "explain": "As cordas sustentam as válvulas atrioventriculares."
      },
      {
        "q": "O que determina a abertura e o fechamento valvar?",
        "answers": [
          "Contração voluntária",
          "Diferenças de pressão",
          "Impulsos externos",
          "Gravidade exclusivamente"
        ],
        "correct": 1,
        "explain": "As válvulas respondem aos gradientes de pressão."
      }
    ]
  }
};
