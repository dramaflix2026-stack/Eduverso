import type {ExpandedScene} from './expanded-data';
export const sceneOverrides:Record<number,Partial<ExpandedScene>&{blocked?:boolean}>={
  "7": {
    "file": "05-veias-03-schematic.svg",
    "label": "Válvula venosa bicúspide",
    "description": "Esquema anatômico vetorial original, sem escala. Corte longitudinal de veia com folhetos abertos em direção ao coração, na parte superior do desenho.",
    "ready": true,
    "mapped": true,
    "blocked": false,
    "points": [
      {
        "name": "Parede venosa",
        "x": 30,
        "y": 29,
        "description": "A parede delimita o vaso e suporta o retorno venoso."
      },
      {
        "name": "Folheto valvar",
        "x": 40,
        "y": 51,
        "description": "Abre com o fluxo em direção ao coração e ajuda a impedir refluxo."
      },
      {
        "name": "Luz da veia",
        "x": 50,
        "y": 76,
        "description": "Canal pelo qual o sangue retorna ao coração."
      }
    ]
  },
  "10": {
    "file": "06-circulacao-pulmonar-02-schematic.svg",
    "label": "Tronco pulmonar e bifurcação",
    "description": "Esquema anatômico vetorial original, sem escala. Vista frontal esquemática, com pulmão direito do paciente à esquerda da figura. O tronco divide-se em duas artérias pulmonares; o restante do coração não está representado.",
    "ready": true,
    "mapped": true,
    "blocked": false,
    "points": [
      {
        "name": "Tronco pulmonar",
        "x": 50,
        "y": 69,
        "description": "Recebe sangue ejetado pelo ventrículo direito."
      },
      {
        "name": "Artéria pulmonar direita",
        "x": 30,
        "y": 43,
        "description": "Conduz sangue ao pulmão direito."
      },
      {
        "name": "Artéria pulmonar esquerda",
        "x": 70,
        "y": 43,
        "description": "Conduz sangue ao pulmão esquerdo."
      }
    ]
  },
  "29": {
    "label": "Vista anterior",
    "description": "Vista didática: Vista anterior. ",
    "mapped": true,
    "points": [
      {
        "name": "Cartilagem tireoide",
        "x": 50,
        "y": 41,
        "description": "Protege a laringe anteriormente."
      },
      {
        "name": "Região cricoide",
        "x": 50,
        "y": 66,
        "description": "Cartilagem em anel na porção inferior da laringe."
      },
      {
        "name": "Anéis traqueais",
        "x": 50,
        "y": 83,
        "description": "Sustentam a via aérea."
      }
    ]
  },
  "30": {
    "label": "Cartilagens laríngeas",
    "description": "Vista didática: Cartilagens laríngeas. A imagem não individualiza todos os detalhes previstos no roteiro original.",
    "mapped": true,
    "points": [
      {
        "name": "Epiglote representada",
        "x": 50,
        "y": 18,
        "description": "Participa da proteção da entrada laríngea."
      },
      {
        "name": "Cartilagem laríngea",
        "x": 50,
        "y": 48,
        "description": "Sustenta e protege a via aérea."
      },
      {
        "name": "Lobos tireoidianos",
        "x": 70,
        "y": 53,
        "description": "Porções glandulares laterais à laringe e traqueia."
      }
    ]
  },
  "31": {
    "label": "Pregas e glote",
    "description": "Vista didática: Pregas e glote. ",
    "mapped": true,
    "points": [
      {
        "name": "Pregas vocais representadas",
        "x": 46,
        "y": 54,
        "description": "Vibram durante a fonação."
      },
      {
        "name": "Rima da glote",
        "x": 50,
        "y": 56,
        "description": "Abertura entre pregas vocais."
      },
      {
        "name": "Epiglote",
        "x": 50,
        "y": 16,
        "description": "Protege a entrada laríngea durante a deglutição."
      }
    ]
  },
  "32": {
    "label": "Abertura laríngea",
    "description": "Vista didática: Abertura laríngea. ",
    "mapped": true,
    "points": [
      {
        "name": "Epiglote",
        "x": 51,
        "y": 24,
        "description": "Auxilia na proteção da entrada laríngea."
      },
      {
        "name": "Pregas laríngeas",
        "x": 42,
        "y": 54,
        "description": "As pregas vocais participam da fonação."
      },
      {
        "name": "Luz laríngea",
        "x": 50,
        "y": 54,
        "description": "Passagem aérea entre estruturas laríngeas."
      }
    ]
  },
  "33": {
    "label": "Traqueia e bifurcação",
    "description": "Vista didática: Traqueia e bifurcação. ",
    "mapped": true,
    "points": [
      {
        "name": "Anéis traqueais",
        "x": 50,
        "y": 28,
        "description": "Estruturas de sustentação cartilaginosa."
      },
      {
        "name": "Bifurcação traqueal",
        "x": 50,
        "y": 47,
        "description": "Divisão em brônquios principais; a carina interna não está exposta."
      },
      {
        "name": "Brônquio principal",
        "x": 57,
        "y": 52,
        "description": "Conduz ar ao pulmão."
      }
    ]
  },
  "34": {
    "label": "Parede anterior",
    "description": "Vista didática: Parede anterior. ",
    "mapped": true,
    "points": [
      {
        "name": "Anel cartilaginoso",
        "x": 50,
        "y": 34,
        "description": "Mantém a abertura traqueal."
      },
      {
        "name": "Região interanular",
        "x": 50,
        "y": 40,
        "description": "Ligamentos unem anéis adjacentes."
      },
      {
        "name": "Bifurcação",
        "x": 50,
        "y": 56,
        "description": "Divide a via aérea em dois brônquios."
      }
    ]
  },
  "35": {
    "label": "Visão traqueobrônquica",
    "description": "Vista didática: Visão traqueobrônquica. A imagem não individualiza todos os detalhes previstos no roteiro original.",
    "mapped": true,
    "points": [
      {
        "name": "Luz traqueal",
        "x": 50,
        "y": 8,
        "description": "Espaço interno de passagem aérea."
      },
      {
        "name": "Anéis traqueais",
        "x": 50,
        "y": 25,
        "description": "Sustentam a parede; músculo posterior não individualizado."
      },
      {
        "name": "Brônquio principal",
        "x": 63,
        "y": 43,
        "description": "Conduz ar a um pulmão."
      }
    ]
  },
  "36": {
    "label": "Mucosa esquemática",
    "description": "Vista didática: Mucosa esquemática. ",
    "mapped": true,
    "points": [
      {
        "name": "Projeções ciliares ilustradas",
        "x": 50,
        "y": 15,
        "description": "Cílios participam do transporte mucociliar."
      },
      {
        "name": "Epitélio ilustrado",
        "x": 49,
        "y": 38,
        "description": "Revestimento celular; esquema sem precisão histológica."
      },
      {
        "name": "Parede do tubo",
        "x": 19,
        "y": 70,
        "description": "Sustentação representada em corte esquemático."
      }
    ]
  },
  "37": {
    "label": "Árvore brônquica",
    "description": "Vista didática: Árvore brônquica. ",
    "mapped": true,
    "points": [
      {
        "name": "Traqueia",
        "x": 50,
        "y": 22,
        "description": "Conduz ar à bifurcação."
      },
      {
        "name": "Brônquio principal",
        "x": 58,
        "y": 39,
        "description": "Conduz ar a um pulmão."
      },
      {
        "name": "Ramificações distais",
        "x": 76,
        "y": 73,
        "description": "Vias menores conduzem ar às regiões distais."
      }
    ]
  },
  "38": {
    "label": "Bifurcação e brônquios",
    "description": "Vista didática: Bifurcação e brônquios. A imagem não individualiza todos os detalhes previstos no roteiro original.",
    "mapped": true,
    "points": [
      {
        "name": "Traqueia",
        "x": 50,
        "y": 24,
        "description": "Via aérea proximal."
      },
      {
        "name": "Bifurcação",
        "x": 50,
        "y": 37,
        "description": "Região de divisão; a carina é interna."
      },
      {
        "name": "Brônquio principal",
        "x": 41,
        "y": 43,
        "description": "Conduz ar ao pulmão; a assimetria real não está demonstrada."
      }
    ]
  },
  "39": {
    "label": "Luz e parede brônquica",
    "description": "Vista didática: Luz e parede brônquica. ",
    "mapped": true,
    "points": [
      {
        "name": "Lúmen brônquico",
        "x": 41,
        "y": 51,
        "description": "Canal de passagem aérea."
      },
      {
        "name": "Parede brônquica",
        "x": 56,
        "y": 53,
        "description": "Contém revestimento, músculo e cartilagem, não individualizados aqui."
      },
      {
        "name": "Parênquima pulmonar",
        "x": 79,
        "y": 72,
        "description": "Tecido ao redor das vias aéreas."
      }
    ]
  },
  "40": {
    "label": "Ramificação distal",
    "description": "Vista didática: Ramificação distal. A imagem não individualiza todos os detalhes previstos no roteiro original.",
    "mapped": true,
    "points": [
      {
        "name": "Brônquio principal",
        "x": 57,
        "y": 39,
        "description": "Grande ramificação da traqueia."
      },
      {
        "name": "Ramificações intrapulmonares",
        "x": 69,
        "y": 55,
        "description": "Distribuem ar às regiões pulmonares."
      },
      {
        "name": "Ramos distais",
        "x": 83,
        "y": 77,
        "description": "Representam vias menores; transição histológica não demonstrada."
      }
    ]
  },
  "41": {
    "label": "Pulmões e fissuras",
    "description": "Vista didática: Pulmões e fissuras. ",
    "mapped": true,
    "points": [
      {
        "name": "Pulmão direito representado",
        "x": 24,
        "y": 36,
        "description": "Habitualmente possui três lobos."
      },
      {
        "name": "Pulmão esquerdo representado",
        "x": 76,
        "y": 32,
        "description": "Habitualmente possui dois lobos."
      },
      {
        "name": "Fissura pulmonar",
        "x": 23,
        "y": 53,
        "description": "Separa lobos."
      }
    ]
  },
  "42": {
    "label": "Região hilar ilustrada",
    "description": "Vista didática: Região hilar ilustrada. A imagem não individualiza todos os detalhes previstos no roteiro original.",
    "mapped": true,
    "points": [
      {
        "name": "Parênquima pulmonar",
        "x": 75,
        "y": 62,
        "description": "Contém vias aéreas distais e unidades de troca gasosa."
      },
      {
        "name": "Região hilar",
        "x": 57,
        "y": 40,
        "description": "Passagem de estruturas da raiz pulmonar."
      },
      {
        "name": "Vasos ramificados",
        "x": 63,
        "y": 49,
        "description": "Distribuem e recolhem fluxo; lateralidade exata requer revisão."
      }
    ]
  },
  "43": {
    "label": "Relações hiliares",
    "description": "Vista didática: Relações hiliares. A imagem não individualiza todos os detalhes previstos no roteiro original.",
    "mapped": true,
    "points": [
      {
        "name": "Traqueia",
        "x": 51,
        "y": 23,
        "description": "Conduz ar aos brônquios."
      },
      {
        "name": "Região hilar",
        "x": 64,
        "y": 39,
        "description": "Passagem de brônquios e vasos."
      },
      {
        "name": "Parênquima pulmonar",
        "x": 76,
        "y": 76,
        "description": "Tecido pulmonar; esta vista não isola o hilo esquerdo."
      }
    ]
  },
  "44": {
    "label": "Árvore broncovascular",
    "description": "Vista didática: Árvore broncovascular. ",
    "mapped": true,
    "points": [
      {
        "name": "Traqueia",
        "x": 50,
        "y": 23,
        "description": "Conduz ar aos brônquios principais."
      },
      {
        "name": "Brônquio principal representado",
        "x": 42,
        "y": 39,
        "description": "Distribui ar às ramificações."
      },
      {
        "name": "Rede vascular pulmonar",
        "x": 76,
        "y": 60,
        "description": "Participa da circulação pulmonar."
      }
    ]
  },
  "45": {
    "label": "Sacos alveolares",
    "description": "Vista didática: Sacos alveolares. ",
    "mapped": true,
    "points": [
      {
        "name": "Via aérea distal ilustrada",
        "x": 35,
        "y": 34,
        "description": "Conduz ar aos compartimentos alveolares."
      },
      {
        "name": "Sacos alveolares",
        "x": 60,
        "y": 52,
        "description": "Agrupamentos de unidades aéreas."
      },
      {
        "name": "Rede superficial",
        "x": 56,
        "y": 65,
        "description": "Representa vasos relacionados às trocas gasosas."
      }
    ]
  },
  "46": {
    "label": "Rede capilar alveolar",
    "description": "Vista didática: Rede capilar alveolar. ",
    "mapped": true,
    "points": [
      {
        "name": "Alvéolos",
        "x": 31,
        "y": 26,
        "description": "Unidades aéreas de troca gasosa."
      },
      {
        "name": "Rede capilar",
        "x": 76,
        "y": 61,
        "description": "Vasos de troca em torno dos alvéolos."
      },
      {
        "name": "Vaso de conexão",
        "x": 51,
        "y": 43,
        "description": "Conecta-se à rede representada."
      }
    ]
  },
  "47": {
    "label": "Interface alveolocapilar",
    "description": "Vista didática: Interface alveolocapilar. A imagem não individualiza todos os detalhes previstos no roteiro original.",
    "mapped": true,
    "points": [
      {
        "name": "Espaço alveolar",
        "x": 33,
        "y": 46,
        "description": "Compartimento que recebe ar."
      },
      {
        "name": "Parede alveolar ilustrada",
        "x": 51,
        "y": 62,
        "description": "A interface real inclui epitélio, lâminas basais e endotélio; tipos celulares não individualizados."
      },
      {
        "name": "Hemácias no capilar",
        "x": 52,
        "y": 76,
        "description": "Transportam gases, principalmente por hemoglobina."
      }
    ]
  },
  "48": {
    "label": "Compartimentos alveolares",
    "description": "Vista didática: Compartimentos alveolares. ",
    "mapped": true,
    "points": [
      {
        "name": "Via aérea distal",
        "x": 47,
        "y": 17,
        "description": "Conduz ar aos compartimentos distais."
      },
      {
        "name": "Unidades alveolares",
        "x": 19,
        "y": 63,
        "description": "Regiões aéreas de troca gasosa."
      },
      {
        "name": "Vasos associados",
        "x": 59,
        "y": 74,
        "description": "Integram rede vascular perialveolar."
      }
    ]
  },
  "49": {
    "label": "Diafragma em perspectiva",
    "description": "Vista didática: Diafragma em perspectiva. A imagem não individualiza todos os detalhes previstos no roteiro original.",
    "mapped": true,
    "points": [
      {
        "name": "Fibras diafragmáticas",
        "x": 29,
        "y": 65,
        "description": "Convergem para a região tendínea central."
      },
      {
        "name": "Região central ilustrada",
        "x": 50,
        "y": 58,
        "description": "Representação simplificada do centro tendíneo, cuja forma real não é circular."
      },
      {
        "name": "Pulmão",
        "x": 23,
        "y": 29,
        "description": "Situa-se acima do diafragma."
      }
    ]
  },
  "50": {
    "label": "Cúpulas diafragmáticas",
    "description": "Vista didática: Cúpulas diafragmáticas. ",
    "mapped": true,
    "points": [
      {
        "name": "Cúpula diafragmática",
        "x": 33,
        "y": 72,
        "description": "Separa tórax e abdome e move-se na respiração."
      },
      {
        "name": "Região central",
        "x": 50,
        "y": 63,
        "description": "Relacionada à inserção de fibras musculares."
      },
      {
        "name": "Base pulmonar",
        "x": 76,
        "y": 65,
        "description": "Superfície inferior relacionada ao diafragma."
      }
    ]
  },
  "51": {
    "label": "Aberturas do diafragma",
    "description": "Esquema vetorial didático original, sem escala. Vista esquemática orientada com a porção anterior acima e o lado direito do paciente à esquerda da figura. O hiato aórtico está posterior aos pilares; as posições são projeções em um plano.",
    "blocked": false,
    "file": "08-diafragma-03-schematic.svg",
    "ready": true,
    "mapped": true,
    "points": [
      {
        "name": "Forame da veia cava",
        "x": 37,
        "y": 41,
        "description": "Abertura no centro tendíneo direito, aproximadamente em T8."
      },
      {
        "name": "Hiato esofágico",
        "x": 55,
        "y": 58,
        "description": "Abertura muscular por onde passa o esôfago, aproximadamente em T10."
      },
      {
        "name": "Hiato aórtico",
        "x": 50,
        "y": 80,
        "description": "Passagem posterior ao diafragma entre os pilares, aproximadamente em T12."
      }
    ]
  },
  "52": {
    "label": "Relações toracoabdominais",
    "description": "Vista didática: Relações toracoabdominais. ",
    "mapped": true,
    "points": [
      {
        "name": "Diafragma",
        "x": 50,
        "y": 50,
        "description": "Principal músculo inspiratório e separação toracoabdominal."
      },
      {
        "name": "Pulmão",
        "x": 30,
        "y": 31,
        "description": "Situa-se acima do diafragma."
      },
      {
        "name": "Fígado representado",
        "x": 35,
        "y": 73,
        "description": "Situa-se principalmente abaixo da cúpula direita."
      }
    ]
  },
  "53": {
    "label": "Cavidade oral aberta",
    "description": "Vista didática: Vista frontal esquemática.",
    "mapped": true,
    "points": [
      {
        "name": "Incisivos superiores",
        "x": 46,
        "y": 18,
        "description": "Cortam os alimentos."
      },
      {
        "name": "Úvula palatina",
        "x": 50,
        "y": 45,
        "description": "Projeção do palato mole que participa da deglutição."
      },
      {
        "name": "Dorso da língua",
        "x": 50,
        "y": 69,
        "description": "Manipula o alimento e participa da gustação e deglutição."
      }
    ]
  },
  "54": {
    "label": "Dorso da língua",
    "description": "Vista didática: Papilas estilizadas; não permite distinguir seus subtipos.",
    "mapped": true,
    "points": [
      {
        "name": "Dorso lingual",
        "x": 36,
        "y": 57,
        "description": "Superfície superior da língua."
      },
      {
        "name": "Sulco mediano ilustrado",
        "x": 50,
        "y": 48,
        "description": "Marca a linha mediana da superfície dorsal."
      },
      {
        "name": "Ápice da língua",
        "x": 50,
        "y": 88,
        "description": "Extremidade anterior móvel."
      }
    ]
  },
  "55": {
    "label": "Corte sagital oral",
    "description": "Vista didática: Relações esquemáticas da boca e faringe.",
    "mapped": true,
    "points": [
      {
        "name": "Palato duro",
        "x": 38,
        "y": 35,
        "description": "Separa as cavidades oral e nasal anteriormente."
      },
      {
        "name": "Palato mole",
        "x": 67,
        "y": 43,
        "description": "Eleva-se durante a deglutição."
      },
      {
        "name": "Língua",
        "x": 48,
        "y": 58,
        "description": "Participa da formação e propulsão do bolo alimentar."
      }
    ]
  },
  "56": {
    "label": "Glândulas salivares ilustradas",
    "description": "Vista didática: Os ductos e a topografia são simplificados.",
    "mapped": true,
    "points": [
      {
        "name": "Parótida representada",
        "x": 82,
        "y": 35,
        "description": "Glândula salivar maior de secreção predominantemente serosa."
      },
      {
        "name": "Ducto salivar representado",
        "x": 62,
        "y": 48,
        "description": "Conduz secreção em direção à cavidade oral; trajeto esquemático."
      },
      {
        "name": "Língua",
        "x": 33,
        "y": 46,
        "description": "Auxilia a mistura de saliva e alimento."
      }
    ]
  },
  "57": {
    "label": "Esôfago e estômago",
    "description": "Vista didática: Vista isolada; limites cervical, torácico e abdominal não demonstrados.",
    "mapped": true,
    "points": [
      {
        "name": "Luz esofágica",
        "x": 49,
        "y": 4,
        "description": "Canal de trânsito do bolo alimentar."
      },
      {
        "name": "Corpo esofágico",
        "x": 48,
        "y": 39,
        "description": "Transporta o bolo por peristaltismo."
      },
      {
        "name": "Junção gastroesofágica",
        "x": 52,
        "y": 72,
        "description": "Transição entre esôfago e estômago."
      }
    ]
  },
  "58": {
    "label": "Esôfago e relações no mediastino",
    "description": "Esquema vetorial didático original, sem escala. Esquema lateral simplificado: anterior à esquerda; traqueia anterior ao esôfago e arco aórtico projetado lateralmente. Os órgãos são separados para facilitar a identificação.",
    "blocked": false,
    "file": "02-esofago-02-schematic.svg",
    "ready": true,
    "mapped": true,
    "points": [
      {
        "name": "Traqueia",
        "x": 35,
        "y": 36,
        "description": "Via aérea situada à frente do esôfago na região cervical e no mediastino superior."
      },
      {
        "name": "Esôfago",
        "x": 67,
        "y": 72,
        "description": "Tubo muscular que conduz o alimento ao estômago."
      },
      {
        "name": "Arco aórtico",
        "x": 39,
        "y": 23,
        "description": "Curvatura da aorta torácica que mantém relação com o esôfago."
      }
    ]
  },
  "59": {
    "label": "Corte da parede esofágica",
    "description": "Vista didática: Camadas representadas esquematicamente.",
    "mapped": true,
    "points": [
      {
        "name": "Lúmen",
        "x": 49,
        "y": 47,
        "description": "Espaço interno de passagem do bolo."
      },
      {
        "name": "Mucosa representada",
        "x": 33,
        "y": 65,
        "description": "Revestimento interno; a histologia não está individualizada."
      },
      {
        "name": "Camada muscular representada",
        "x": 47,
        "y": 81,
        "description": "Promove o transporte por contrações coordenadas."
      }
    ]
  },
  "60": {
    "label": "Junção gastroesofágica",
    "description": "Vista didática: O hiato diafragmático não aparece.",
    "mapped": true,
    "points": [
      {
        "name": "Esôfago distal",
        "x": 45,
        "y": 17,
        "description": "Segmento que desemboca no estômago."
      },
      {
        "name": "Junção gastroesofágica",
        "x": 47,
        "y": 31,
        "description": "Região de transição para a cárdia."
      },
      {
        "name": "Cavidade gástrica",
        "x": 65,
        "y": 54,
        "description": "Recebe e mistura o alimento."
      }
    ]
  },
  "61": {
    "label": "Estômago aberto",
    "description": "Vista didática: Corte didático com curvaturas.",
    "mapped": true,
    "points": [
      {
        "name": "Curvatura menor",
        "x": 51,
        "y": 48,
        "description": "Borda medial côncava do estômago."
      },
      {
        "name": "Curvatura maior",
        "x": 74,
        "y": 72,
        "description": "Borda lateral convexa."
      },
      {
        "name": "Pregas gástricas",
        "x": 63,
        "y": 57,
        "description": "Permitem expansão da mucosa e submucosa."
      }
    ]
  },
  "62": {
    "label": "Regiões gástricas",
    "description": "Vista didática: Vista esquemática das regiões do estômago.",
    "mapped": true,
    "points": [
      {
        "name": "Fundo gástrico",
        "x": 66,
        "y": 20,
        "description": "Porção superior em cúpula."
      },
      {
        "name": "Corpo gástrico",
        "x": 68,
        "y": 51,
        "description": "Região principal do estômago."
      },
      {
        "name": "Região pilórica",
        "x": 32,
        "y": 60,
        "description": "Região distal que conduz ao duodeno."
      }
    ]
  },
  "63": {
    "label": "Pregas gástricas",
    "description": "Vista didática: Vista interna da mucosa.",
    "mapped": true,
    "points": [
      {
        "name": "Pregas gástricas",
        "x": 66,
        "y": 48,
        "description": "Dobras que se atenuam com a distensão."
      },
      {
        "name": "Parede gástrica",
        "x": 82,
        "y": 26,
        "description": "Contém as camadas de sustentação e contração."
      },
      {
        "name": "Região de saída gástrica",
        "x": 27,
        "y": 56,
        "description": "Conduz o quimo para o duodeno."
      }
    ]
  },
  "64": {
    "label": "Parede gástrica em corte",
    "description": "Vista didática: Não diferencia de forma confiável as três orientações da musculatura.",
    "mapped": true,
    "points": [
      {
        "name": "Mucosa gástrica",
        "x": 68,
        "y": 48,
        "description": "Revestimento secretor interno."
      },
      {
        "name": "Parede muscular representada",
        "x": 82,
        "y": 69,
        "description": "Participa da mistura e propulsão do quimo."
      },
      {
        "name": "Luz gástrica",
        "x": 59,
        "y": 38,
        "description": "Compartimento que recebe o alimento."
      }
    ]
  },
  "65": {
    "label": "Fígado em vista anterior",
    "description": "Vista didática: Vista macroscópica esquemática.",
    "mapped": true,
    "points": [
      {
        "name": "Lobo direito",
        "x": 29,
        "y": 43,
        "description": "Maior lobo anatômico."
      },
      {
        "name": "Lobo esquerdo",
        "x": 72,
        "y": 39,
        "description": "Porção anatômica à esquerda do ligamento falciforme."
      },
      {
        "name": "Ligamento falciforme representado",
        "x": 54,
        "y": 38,
        "description": "Marca a divisão anatômica anterior dos lobos."
      }
    ]
  },
  "66": {
    "label": "Fígado e vesícula",
    "description": "Vista didática: Vista anterior inferior; não corresponde a uma face visceral isolada.",
    "mapped": true,
    "points": [
      {
        "name": "Parênquima hepático",
        "x": 29,
        "y": 39,
        "description": "Participa do metabolismo e da produção de bile."
      },
      {
        "name": "Vesícula biliar",
        "x": 34,
        "y": 65,
        "description": "Armazena e concentra bile."
      },
      {
        "name": "Via biliar representada",
        "x": 53,
        "y": 72,
        "description": "Conduz bile; não individualiza todos os ductos."
      }
    ]
  },
  "67": {
    "label": "Rede vascular hepática ilustrada",
    "description": "Vista didática: Corte esquemático; não distingue com segurança sistemas portal e venoso hepático.",
    "mapped": true,
    "points": [
      {
        "name": "Parênquima hepático",
        "x": 26,
        "y": 73,
        "description": "Tecido funcional do fígado."
      },
      {
        "name": "Ramos vasculares azuis",
        "x": 62,
        "y": 43,
        "description": "Representação vascular sem identificação inequívoca do circuito."
      },
      {
        "name": "Ramos vasculares vermelhos",
        "x": 36,
        "y": 59,
        "description": "Representação de irrigação; conexões simplificadas."
      }
    ]
  },
  "68": {
    "label": "Fígado e arquitetura lobular esquemática",
    "description": "Vista simplificada com ampliação conceitual do lóbulo, sem escala anatômica. Sinusoides e tríades portais não são individualizáveis.",
    "blocked": false,
    "points": [
      {
        "name": "Parênquima hepático",
        "x": 20,
        "y": 36,
        "description": "Tecido hepático responsável por funções metabólicas e produção de bile."
      },
      {
        "name": "Região lobular ilustrada",
        "x": 36,
        "y": 49,
        "description": "Representação conceitual da organização lobular, não um corte histológico."
      },
      {
        "name": "Rede vascular ilustrada",
        "x": 48,
        "y": 36,
        "description": "A circulação hepática recebe sangue da veia porta e da artéria hepática; não é possível distinguir os vasos nesta figura."
      }
    ],
    "mapped": true,
    "ready": true
  },
  "69": {
    "label": "Vesícula e vias biliares",
    "description": "Vista didática: Esquema com ramificações adicionais não individualizadas.",
    "mapped": true,
    "points": [
      {
        "name": "Corpo da vesícula",
        "x": 30,
        "y": 49,
        "description": "Armazena bile."
      },
      {
        "name": "Ducto cístico representado",
        "x": 53,
        "y": 23,
        "description": "Conecta a vesícula à via biliar principal."
      },
      {
        "name": "Via biliar principal",
        "x": 65,
        "y": 43,
        "description": "Conduz bile em direção ao duodeno."
      }
    ]
  },
  "70": {
    "label": "Regiões da vesícula",
    "description": "Vista didática: Vista parcialmente aberta; conexões ductais simplificadas.",
    "mapped": true,
    "points": [
      {
        "name": "Fundo vesicular",
        "x": 34,
        "y": 84,
        "description": "Extremidade arredondada."
      },
      {
        "name": "Corpo vesicular",
        "x": 38,
        "y": 66,
        "description": "Principal região de armazenamento."
      },
      {
        "name": "Colo vesicular",
        "x": 46,
        "y": 36,
        "description": "Estreitamento que continua no ducto cístico."
      }
    ]
  },
  "71": {
    "label": "Corte da vesícula",
    "description": "Vista didática: Camadas histológicas não individualizadas.",
    "mapped": true,
    "points": [
      {
        "name": "Mucosa representada",
        "x": 39,
        "y": 53,
        "description": "Revestimento interno relacionado à concentração da bile."
      },
      {
        "name": "Parede vesicular",
        "x": 17,
        "y": 47,
        "description": "A musculatura contribui para o esvaziamento."
      },
      {
        "name": "Região do colo",
        "x": 68,
        "y": 21,
        "description": "Transição para o ducto cístico."
      }
    ]
  },
  "72": {
    "label": "Ductos biliares",
    "description": "Vista didática: Representação simplificada das vias extra-hepáticas.",
    "mapped": true,
    "points": [
      {
        "name": "Vesícula biliar",
        "x": 26,
        "y": 54,
        "description": "Reserva bile."
      },
      {
        "name": "Ducto cístico representado",
        "x": 60,
        "y": 36,
        "description": "Comunica a vesícula com a via biliar."
      },
      {
        "name": "Via biliar principal abaixo da junção",
        "x": 61,
        "y": 78,
        "description": "O colédoco conduz bile ao duodeno."
      }
    ]
  },
  "73": {
    "label": "Pâncreas e duodeno",
    "description": "Vista didática: Vista macroscópica; vasos superficiais estilizados.",
    "mapped": true,
    "points": [
      {
        "name": "Cabeça pancreática",
        "x": 34,
        "y": 60,
        "description": "Aloja-se na curva duodenal."
      },
      {
        "name": "Corpo pancreático",
        "x": 56,
        "y": 43,
        "description": "Região intermediária da glândula."
      },
      {
        "name": "Cauda pancreática",
        "x": 86,
        "y": 33,
        "description": "Estende-se em direção ao baço."
      }
    ]
  },
  "74": {
    "label": "Ducto pancreático",
    "description": "Vista didática: Esquema ductal; papila maior não individualizada.",
    "mapped": true,
    "points": [
      {
        "name": "Ducto pancreático representado",
        "x": 59,
        "y": 34,
        "description": "Conduz secreção exócrina ao duodeno."
      },
      {
        "name": "Parênquima pancreático",
        "x": 24,
        "y": 30,
        "description": "Contém componentes exócrinos e endócrinos."
      },
      {
        "name": "Luz duodenal",
        "x": 57,
        "y": 77,
        "description": "Recebe secreções digestivas."
      }
    ]
  },
  "75": {
    "label": "Parênquima pancreático esquemático",
    "description": "Vista didática: Representação conceitual; não é corte histológico fiel.",
    "mapped": true,
    "points": [
      {
        "name": "Ácinos representados",
        "x": 46,
        "y": 43,
        "description": "Produzem enzimas digestivas."
      },
      {
        "name": "Ilhota pancreática representada",
        "x": 34,
        "y": 59,
        "description": "Contém células produtoras de hormônios."
      },
      {
        "name": "Canal representado",
        "x": 66,
        "y": 72,
        "description": "O sistema ductal transporta secreções exócrinas."
      }
    ]
  },
  "76": {
    "label": "Relações pancreáticas",
    "description": "Vista didática: Vista esquemática de relações regionais.",
    "mapped": true,
    "points": [
      {
        "name": "Pâncreas",
        "x": 49,
        "y": 48,
        "description": "Glândula com funções endócrina e exócrina."
      },
      {
        "name": "Duodeno",
        "x": 14,
        "y": 61,
        "description": "Abraça a cabeça pancreática."
      },
      {
        "name": "Baço",
        "x": 84,
        "y": 40,
        "description": "Relaciona-se com a cauda do pâncreas."
      }
    ]
  },
  "77": {
    "label": "Alças intestinais em contexto",
    "description": "Vista didática: Trajeto e limites entre duodeno, jejuno e íleo não individualizados.",
    "mapped": true,
    "points": [
      {
        "name": "Alças do intestino delgado",
        "x": 48,
        "y": 49,
        "description": "Região de digestão e absorção de nutrientes."
      },
      {
        "name": "Cólon transverso representado",
        "x": 52,
        "y": 29,
        "description": "Porção do intestino grosso acima das alças."
      },
      {
        "name": "Vaso mesentérico representado",
        "x": 57,
        "y": 55,
        "description": "Participa do suprimento e retorno sanguíneo intestinal."
      }
    ]
  },
  "78": {
    "label": "Duodeno e papila duodenal maior",
    "description": "Esquema vetorial didático original, sem escala. Corte aberto simplificado da porção descendente, à direita da figura. Uma pequena papila assinala a região de abertura da ampola hepatopancreática, quando presente.",
    "blocked": false,
    "file": "07-intestino-delgado-02-schematic.svg",
    "ready": true,
    "mapped": true,
    "points": [
      {
        "name": "Duodeno descendente",
        "x": 79,
        "y": 65,
        "description": "Porção do intestino delgado que recebe secreções biliares e pancreáticas."
      },
      {
        "name": "Papila duodenal maior",
        "x": 70,
        "y": 49,
        "description": "Elevação discreta da mucosa onde habitualmente desemboca a ampola hepatopancreática."
      },
      {
        "name": "Ducto colédoco",
        "x": 25,
        "y": 28,
        "description": "Conduz bile em direção ao duodeno."
      }
    ]
  },
  "79": {
    "label": "Pregas circulares intestinais",
    "description": "Vista didática: Corte didático; camadas simplificadas.",
    "mapped": true,
    "points": [
      {
        "name": "Pregas circulares",
        "x": 37,
        "y": 57,
        "description": "Aumentam a superfície de absorção."
      },
      {
        "name": "Luz intestinal",
        "x": 56,
        "y": 43,
        "description": "Espaço de passagem do conteúdo."
      },
      {
        "name": "Parede muscular representada",
        "x": 47,
        "y": 82,
        "description": "Gera movimentos de mistura e propulsão."
      }
    ]
  },
  "80": {
    "label": "Vilosidades e criptas intestinais",
    "description": "Esquema vetorial didático original, sem escala. Corte ampliado conceitual da mucosa. As vilosidades projetam-se para a luz e as criptas são invaginações entre elas; o centro das vilosidades contém tecido conjuntivo e vasos.",
    "blocked": false,
    "file": "07-intestino-delgado-04-schematic.svg",
    "ready": true,
    "mapped": true,
    "points": [
      {
        "name": "Vilosidade intestinal",
        "x": 19,
        "y": 22,
        "description": "Projeção da mucosa que aumenta a superfície absortiva."
      },
      {
        "name": "Cripta intestinal",
        "x": 56,
        "y": 66,
        "description": "Invaginação epitelial entre vilosidades, com células secretoras e células-tronco."
      },
      {
        "name": "Vaso quilífero central",
        "x": 71,
        "y": 43,
        "description": "Capilar linfático que participa da absorção de lipídios."
      }
    ]
  },
  "81": {
    "label": "Intestino grosso",
    "description": "Vista didática: Vista anterior esquemática.",
    "mapped": true,
    "points": [
      {
        "name": "Cólon ascendente",
        "x": 22,
        "y": 37,
        "description": "Conduz conteúdo do ceco à flexura direita."
      },
      {
        "name": "Cólon transverso",
        "x": 49,
        "y": 24,
        "description": "Atravessa a região superior do abdome."
      },
      {
        "name": "Cólon descendente",
        "x": 80,
        "y": 43,
        "description": "Conduz conteúdo em direção ao sigmoide."
      }
    ]
  },
  "82": {
    "label": "Ceco e apêndice",
    "description": "Vista didática: Vista geral com destaque possível para o ceco.",
    "mapped": true,
    "points": [
      {
        "name": "Ceco",
        "x": 23,
        "y": 52,
        "description": "Recebe conteúdo proveniente do íleo."
      },
      {
        "name": "Apêndice vermiforme",
        "x": 31,
        "y": 68,
        "description": "Estrutura tubular ligada ao ceco com tecido linfoide."
      },
      {
        "name": "Cólon ascendente",
        "x": 22,
        "y": 32,
        "description": "Continuação superior do ceco."
      }
    ]
  },
  "83": {
    "label": "Parede colônica em corte",
    "description": "Vista didática: Esquema macroscópico; criptas não individualizadas.",
    "mapped": true,
    "points": [
      {
        "name": "Mucosa colônica representada",
        "x": 35,
        "y": 40,
        "description": "Absorve água e eletrólitos; não possui vilosidades como as do delgado."
      },
      {
        "name": "Luz colônica",
        "x": 49,
        "y": 55,
        "description": "Compartimento de passagem do conteúdo."
      },
      {
        "name": "Parede colônica",
        "x": 81,
        "y": 52,
        "description": "Participa da motilidade intestinal."
      }
    ]
  },
  "84": {
    "label": "Haustras e tênias",
    "description": "Vista didática: Apêndices epiploicos não individualizados com segurança.",
    "mapped": true,
    "points": [
      {
        "name": "Haustrações",
        "x": 45,
        "y": 26,
        "description": "Saculações características do cólon."
      },
      {
        "name": "Tênia cólica representada",
        "x": 52,
        "y": 22,
        "description": "Faixa longitudinal de musculatura do cólon."
      },
      {
        "name": "Apêndice vermiforme",
        "x": 32,
        "y": 71,
        "description": "Prolongamento tubular do ceco."
      }
    ]
  },
  "85": {
    "label": "Rins em corte bilateral",
    "description": "Vista didática: Vista esquemática; trajetos vasculares simplificados, sem inferir relações vasculares exatas.",
    "mapped": true,
    "points": [
      {
        "name": "Córtex renal",
        "x": 13,
        "y": 32,
        "description": "Região periférica onde se localizam os corpúsculos renais."
      },
      {
        "name": "Pirâmide renal",
        "x": 75,
        "y": 28,
        "description": "Região medular com túbulos e ductos coletores."
      },
      {
        "name": "Ureter proximal",
        "x": 40,
        "y": 69,
        "description": "Conduz urina da pelve renal até a bexiga."
      }
    ]
  },
  "86": {
    "label": "Hilo renal em corte",
    "description": "Vista didática: Vista isolada, com vasos e sistema coletor estilizados.",
    "mapped": true,
    "points": [
      {
        "name": "Artéria renal representada",
        "x": 23,
        "y": 44,
        "description": "Leva sangue arterial ao rim."
      },
      {
        "name": "Veia renal representada",
        "x": 22,
        "y": 51,
        "description": "Drena o sangue renal em direção à veia cava inferior."
      },
      {
        "name": "Pelve renal",
        "x": 46,
        "y": 49,
        "description": "Recebe urina dos cálices maiores e continua no ureter."
      }
    ]
  },
  "87": {
    "label": "Corte do parênquima renal",
    "description": "Vista didática: Corte coronal esquemático.",
    "mapped": true,
    "points": [
      {
        "name": "Córtex renal",
        "x": 70,
        "y": 13,
        "description": "Camada periférica do parênquima renal."
      },
      {
        "name": "Pirâmide medular",
        "x": 70,
        "y": 39,
        "description": "Contém segmentos tubulares e ductos coletores."
      },
      {
        "name": "Pelve renal",
        "x": 46,
        "y": 50,
        "description": "Reúne a urina dos cálices e a conduz ao ureter."
      }
    ]
  },
  "88": {
    "label": "Pirâmides e papilas renais",
    "description": "Vista didática: A arquitetura do sistema coletor está simplificada.",
    "mapped": true,
    "points": [
      {
        "name": "Pirâmide renal",
        "x": 44,
        "y": 23,
        "description": "Estrutura medular cônica."
      },
      {
        "name": "Papila renal representada",
        "x": 48,
        "y": 31,
        "description": "Extremidade da pirâmide voltada para um cálice menor."
      },
      {
        "name": "Córtex renal",
        "x": 82,
        "y": 56,
        "description": "Parênquima periférico do rim."
      }
    ]
  },
  "89": {
    "label": "Néfron completo — esquema",
    "description": "Esquema anatômico vetorial original, sem escala. Trajeto contínuo do filtrado desde o espaço capsular até o ducto coletor. Os vasos e túbulos estão separados; a disposição é conceitual.",
    "blocked": false,
    "mapped": true,
    "file": "02-nefrons-01-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Corpúsculo renal",
        "x": 25,
        "y": 24,
        "description": "Glomérulo e cápsula glomerular formam o corpúsculo renal."
      },
      {
        "name": "Túbulo proximal",
        "x": 44,
        "y": 21,
        "description": "Reabsorve grande parte do filtrado."
      },
      {
        "name": "Alça de Henle",
        "x": 53,
        "y": 87,
        "description": "Contribui para a formação do gradiente osmótico medular."
      },
      {
        "name": "Ducto coletor",
        "x": 86,
        "y": 67,
        "description": "Recebe fluido de vários néfrons e participa do ajuste da concentração urinária."
      }
    ]
  },
  "90": {
    "label": "Glomérulo e cápsula de Bowman",
    "description": "Esquema anatômico vetorial original, sem escala. Vista esquemática do corpúsculo: arteríolas no mesmo polo vascular; espaço capsular separado e saída tubular inferior.",
    "blocked": false,
    "mapped": true,
    "file": "02-nefrons-02-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Glomérulo",
        "x": 47,
        "y": 44,
        "description": "Rede capilar responsável pela filtração inicial."
      },
      {
        "name": "Cápsula de Bowman",
        "x": 76,
        "y": 56,
        "description": "Envolve o glomérulo e delimita o espaço capsular."
      },
      {
        "name": "Polo urinário",
        "x": 50,
        "y": 86,
        "description": "O espaço capsular continua com o túbulo proximal."
      }
    ]
  },
  "91": {
    "label": "Alça de Henle e vasos retos",
    "description": "Esquema anatômico vetorial original, sem escala. Corte funcional esquemático da medula, com alça tubular em U separada da alça vascular. Os segmentos continuam além do limite superior.",
    "blocked": false,
    "mapped": true,
    "file": "02-nefrons-03-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Ramo descendente",
        "x": 30,
        "y": 53,
        "description": "Segmento tubular com permeabilidade à água variável conforme a porção."
      },
      {
        "name": "Ramo ascendente",
        "x": 54,
        "y": 53,
        "description": "Reabsorve solutos; a porção espessa tem baixa permeabilidade à água."
      },
      {
        "name": "Vasos retos",
        "x": 73,
        "y": 77,
        "description": "Capilares medulares em alça que participam da troca por contracorrente."
      }
    ]
  },
  "92": {
    "label": "Túbulo distal e ducto coletor",
    "description": "Esquema anatômico vetorial original, sem escala. Esquema simplificado da transição do ramo ascendente ao túbulo distal e sua drenagem no coletor através de um segmento conector.",
    "blocked": false,
    "mapped": true,
    "file": "02-nefrons-04-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Túbulo distal",
        "x": 45,
        "y": 23,
        "description": "Participa da regulação da composição do fluido tubular."
      },
      {
        "name": "Segmento conector",
        "x": 65,
        "y": 43,
        "description": "Conduz fluido em direção ao sistema coletor."
      },
      {
        "name": "Ducto coletor",
        "x": 77,
        "y": 72,
        "description": "Recebe fluido de vários néfrons."
      }
    ]
  },
  "93": {
    "label": "Trajeto dos ureteres",
    "description": "Vista didática: Vista isolada do trato urinário; a posição dos óstios intramurais não é demonstrada.",
    "mapped": true,
    "points": [
      {
        "name": "Pelve renal representada",
        "x": 33,
        "y": 21,
        "description": "Recebe a urina proveniente dos cálices."
      },
      {
        "name": "Ureter",
        "x": 35,
        "y": 49,
        "description": "Transporta urina por ondas peristálticas."
      },
      {
        "name": "Bexiga urinária",
        "x": 51,
        "y": 75,
        "description": "Reservatório muscular de urina."
      }
    ]
  },
  "94": {
    "label": "Pelve renal e ureter proximal",
    "description": "Esquema vetorial didático original, sem escala. A pelve renal converge em um único ureter; corte simplificado do rim.",
    "blocked": false,
    "mapped": true,
    "file": "03-ureteres-02-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Pelve renal",
        "x": 45,
        "y": 47,
        "description": "Recebe urina dos cálices renais."
      },
      {
        "name": "Junção ureteropélvica",
        "x": 54,
        "y": 55,
        "description": "Transição entre a pelve renal e o ureter."
      },
      {
        "name": "Ureter proximal",
        "x": 55,
        "y": 74,
        "description": "Conduz urina em direção à bexiga."
      }
    ]
  },
  "95": {
    "label": "Parede ureteral — esquema",
    "description": "Corte estilizado para reconhecimento de luz, revestimento e parede muscular; não discrimina estratos celulares do urotélio.",
    "blocked": false,
    "mapped": true,
    "points": [
      {
        "name": "Luz ureteral",
        "x": 55,
        "y": 41,
        "description": "Espaço de passagem da urina."
      },
      {
        "name": "Revestimento interno",
        "x": 65,
        "y": 55,
        "description": "Na anatomia normal, o urotélio reveste a luz do ureter."
      },
      {
        "name": "Parede muscular",
        "x": 55,
        "y": 26,
        "description": "A musculatura lisa promove o transporte da urina por peristaltismo."
      }
    ],
    "ready": true
  },
  "96": {
    "label": "Junção ureterovesical oblíqua",
    "description": "Esquema vetorial didático original, sem escala. Corte localizado da parede vesical com um ureter atravessando obliquamente o músculo e desembocando na luz.",
    "blocked": false,
    "mapped": true,
    "file": "03-ureteres-04-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Ureter",
        "x": 23,
        "y": 20,
        "description": "Conduz a urina até a bexiga."
      },
      {
        "name": "Trajeto intramural oblíquo",
        "x": 47,
        "y": 44,
        "description": "O túnel oblíquo auxilia o mecanismo antirrefluxo."
      },
      {
        "name": "Óstio ureteral",
        "x": 66,
        "y": 62,
        "description": "Abertura do ureter para a luz vesical."
      }
    ]
  },
  "97": {
    "label": "Bexiga, trígono e ureteres",
    "description": "Esquema vetorial didático original, sem escala. Vista anterior simplificada dentro da pelve; os dois ureteres entram na região inferoposterior, projetada no corte.",
    "blocked": false,
    "mapped": true,
    "file": "04-bexiga-01-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Óstio ureteral",
        "x": 32,
        "y": 63,
        "description": "Uma das aberturas dos ureteres na base da bexiga."
      },
      {
        "name": "Trígono vesical",
        "x": 50,
        "y": 68,
        "description": "Região triangular entre os óstios ureterais e o uretral interno."
      },
      {
        "name": "Uretra",
        "x": 50,
        "y": 86,
        "description": "Conduz urina para fora da bexiga."
      }
    ]
  },
  "98": {
    "label": "Trígono vesical",
    "description": "Vista didática: Vista aberta esquemática; o colo encontra-se inferiormente.",
    "mapped": true,
    "points": [
      {
        "name": "Óstio ureteral à esquerda da imagem",
        "x": 37,
        "y": 54,
        "description": "Abertura pela qual um ureter desemboca na bexiga."
      },
      {
        "name": "Óstio ureteral à direita da imagem",
        "x": 63,
        "y": 54,
        "description": "Abertura do ureter contralateral."
      },
      {
        "name": "Trígono vesical",
        "x": 50,
        "y": 59,
        "description": "Região delimitada pelos dois óstios ureterais e pelo óstio uretral interno."
      }
    ]
  },
  "99": {
    "label": "Parede da bexiga em corte",
    "description": "Vista didática: Representação macroscópica; as camadas histológicas não estão individualizadas.",
    "mapped": true,
    "points": [
      {
        "name": "Parede muscular",
        "x": 43,
        "y": 15,
        "description": "O músculo detrusor contrai-se durante a micção."
      },
      {
        "name": "Superfície mucosa",
        "x": 54,
        "y": 38,
        "description": "Revestimento interno distensível, constituído por urotélio e tecido subjacente."
      },
      {
        "name": "Colo vesical",
        "x": 42,
        "y": 75,
        "description": "Região inferior que se continua com a uretra."
      }
    ]
  },
  "100": {
    "label": "Bexiga aberta e vascularização",
    "description": "Vista didática: Vasos esquemáticos; não permite identificar ramos arteriais específicos.",
    "mapped": true,
    "points": [
      {
        "name": "Parede vesical",
        "x": 50,
        "y": 12,
        "description": "Estrutura muscular responsável pelo esvaziamento da bexiga."
      },
      {
        "name": "Vasos representados",
        "x": 58,
        "y": 46,
        "description": "Participam da irrigação e drenagem da parede vesical."
      },
      {
        "name": "Colo vesical",
        "x": 50,
        "y": 67,
        "description": "Região de transição para a uretra."
      }
    ]
  },
  "101": {
    "label": "Uretra feminina em corte sagital",
    "description": "Esquema vetorial didático original, sem escala. Vista sagital esquemática, anterior à esquerda. Bexiga e uretra situam-se anteriormente à vagina; reto posteriormente.",
    "blocked": false,
    "mapped": true,
    "file": "05-uretra-01-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Bexiga",
        "x": 30,
        "y": 42,
        "description": "Armazena a urina anteriormente ao útero e à vagina."
      },
      {
        "name": "Uretra feminina",
        "x": 33,
        "y": 62,
        "description": "Canal curto que se abre no vestíbulo, anteriormente à abertura vaginal."
      },
      {
        "name": "Vagina",
        "x": 50,
        "y": 64,
        "description": "Canal situado posteriormente à uretra."
      }
    ]
  },
  "102": {
    "label": "Segmentos da uretra masculina",
    "description": "Esquema vetorial didático original, sem escala. Esquema sagital com bexiga, próstata, segmento membranáceo e trajeto esponjoso. Anterior à esquerda.",
    "blocked": false,
    "mapped": true,
    "file": "05-uretra-02-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Uretra prostática",
        "x": 31,
        "y": 59,
        "description": "Atravessa a próstata."
      },
      {
        "name": "Uretra membranácea",
        "x": 31,
        "y": 70,
        "description": "Segmento curto que atravessa a região do esfíncter externo."
      },
      {
        "name": "Uretra esponjosa",
        "x": 19,
        "y": 81,
        "description": "Percorre o corpo esponjoso do pênis."
      }
    ]
  },
  "103": {
    "label": "Parede do canal urinário — esquema",
    "description": "Esquema de luz e parede do canal urinário. O segmento uretral e os esfíncteres não são individualizáveis.",
    "blocked": false,
    "mapped": true,
    "points": [
      {
        "name": "Luz do canal",
        "x": 47,
        "y": 40,
        "description": "Espaço de passagem da urina."
      },
      {
        "name": "Revestimento interno",
        "x": 32,
        "y": 40,
        "description": "O epitélio uretral varia conforme o segmento."
      },
      {
        "name": "Parede circundante",
        "x": 68,
        "y": 42,
        "description": "Tecido de sustentação da luz; as camadas específicas não são separáveis na figura."
      }
    ],
    "ready": true
  },
  "104": {
    "label": "Uretra prostática",
    "description": "Vista didática: Vista frontal esquemática da bexiga e próstata.",
    "mapped": true,
    "points": [
      {
        "name": "Colo vesical",
        "x": 50,
        "y": 56,
        "description": "Transição da bexiga para a uretra."
      },
      {
        "name": "Próstata representada",
        "x": 42,
        "y": 69,
        "description": "Glândula que envolve a porção prostática da uretra."
      },
      {
        "name": "Uretra prostática",
        "x": 50,
        "y": 71,
        "description": "Segmento uretral que atravessa a próstata."
      }
    ]
  },
  "105": {
    "label": "Corpúsculo renal e circulação glomerular",
    "description": "Esquema vetorial didático original, sem escala. O sangue entra e sai pelo polo vascular; o filtrado segue pelo polo urinário separado.",
    "blocked": false,
    "mapped": true,
    "file": "06-filtracao-01-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Glomérulo",
        "x": 56,
        "y": 40,
        "description": "Tufo de capilares envolvido pela cápsula."
      },
      {
        "name": "Polo vascular",
        "x": 34,
        "y": 32,
        "description": "Região das arteríolas aferente e eferente."
      },
      {
        "name": "Saída tubular",
        "x": 53,
        "y": 74,
        "description": "O filtrado passa do espaço capsular ao túbulo proximal."
      }
    ]
  },
  "106": {
    "label": "Capilares e arteríolas glomerulares",
    "description": "Esquema vetorial didático original, sem escala. Esquema da rede capilar; o vaso aferente entra e o eferente sai do mesmo polo. Diâmetros são ilustrativos.",
    "blocked": false,
    "mapped": true,
    "file": "06-filtracao-02-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Arteríola aferente",
        "x": 19,
        "y": 32,
        "description": "Leva sangue ao glomérulo."
      },
      {
        "name": "Capilares glomerulares",
        "x": 59,
        "y": 43,
        "description": "Filtram parte do plasma através da barreira glomerular."
      },
      {
        "name": "Arteríola eferente",
        "x": 18,
        "y": 48,
        "description": "Leva sangue para fora do glomérulo."
      }
    ]
  },
  "107": {
    "label": "Barreira de filtração glomerular",
    "description": "Esquema vetorial didático original, sem escala. Esquema ampliado da sequência sangue, endotélio fenestrado, membrana basal e pedicelos dos podócitos. Não é imagem histológica.",
    "blocked": false,
    "mapped": true,
    "file": "06-filtracao-03-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Endotélio fenestrado",
        "x": 32,
        "y": 35,
        "description": "Primeira camada da barreira, voltada ao sangue."
      },
      {
        "name": "Membrana basal glomerular",
        "x": 50,
        "y": 44,
        "description": "Camada extracelular seletiva entre endotélio e podócitos."
      },
      {
        "name": "Pedicelos dos podócitos",
        "x": 67,
        "y": 55,
        "description": "Delimitam fendas de filtração entre prolongamentos."
      },
      {
        "name": "Espaço urinário",
        "x": 15,
        "y": 77,
        "description": "Recebe o ultrafiltrado."
      }
    ]
  },
  "108": {
    "label": "Espaço capsular e túbulo proximal",
    "description": "Esquema vetorial didático original, sem escala. Vista ampliada do polo urinário. A cavidade que recebe o filtrado continua com o túbulo proximal.",
    "blocked": false,
    "mapped": true,
    "file": "06-filtracao-04-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Espaço de Bowman",
        "x": 61,
        "y": 47,
        "description": "Região entre o tufo capilar e a cápsula parietal que recebe o filtrado."
      },
      {
        "name": "Polo urinário",
        "x": 48,
        "y": 58,
        "description": "Continuidade com o túbulo proximal."
      },
      {
        "name": "Túbulo proximal",
        "x": 66,
        "y": 76,
        "description": "Inicia a reabsorção tubular do filtrado."
      }
    ]
  },
  "109": {
    "label": "Túbulo proximal e capilares peritubulares",
    "description": "Esquema vetorial didático original, sem escala. Túbulo convoluto e rede sanguínea adjacente, sem comunicação direta entre as luzes.",
    "blocked": false,
    "mapped": true,
    "file": "07-reabsorcao-01-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Túbulo proximal",
        "x": 57,
        "y": 18,
        "description": "Reabsorve a maior parte de água e solutos filtrados."
      },
      {
        "name": "Capilar peritubular",
        "x": 87,
        "y": 40,
        "description": "Recebe substâncias reabsorvidas pelo epitélio tubular."
      },
      {
        "name": "Interstício",
        "x": 34,
        "y": 55,
        "description": "Espaço entre túbulo e capilares pelo qual passam substâncias reabsorvidas."
      }
    ]
  },
  "110": {
    "label": "Epitélio tubular e capilares",
    "description": "Vista didática: Ampliação esquemática da borda em escova; não representa proporções histológicas reais.",
    "mapped": true,
    "points": [
      {
        "name": "Microvilosidades representadas",
        "x": 33,
        "y": 23,
        "description": "Aumentam a superfície de absorção do epitélio tubular proximal."
      },
      {
        "name": "Célula epitelial",
        "x": 39,
        "y": 53,
        "description": "Participa do transporte seletivo de água e solutos."
      },
      {
        "name": "Capilar representado",
        "x": 59,
        "y": 80,
        "description": "Recebe substâncias reabsorvidas após passagem pelo interstício."
      }
    ]
  },
  "111": {
    "label": "Alça de Henle em contexto medular",
    "description": "Esquema vetorial didático original, sem escala. Córtex acima e medula abaixo da divisão horizontal; os ramos tubulares continuam para fora da vista superior.",
    "blocked": false,
    "mapped": true,
    "file": "07-reabsorcao-03-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Ramo descendente",
        "x": 29,
        "y": 60,
        "description": "Conduz fluido tubular em direção à medula."
      },
      {
        "name": "Curvatura da alça",
        "x": 42,
        "y": 84,
        "description": "Conecta os ramos descendente e ascendente."
      },
      {
        "name": "Ramo ascendente espesso",
        "x": 55,
        "y": 25,
        "description": "Transporta sais para o interstício e é pouco permeável à água."
      }
    ]
  },
  "112": {
    "label": "Túbulo distal, coletor e capilares",
    "description": "Esquema vetorial didático original, sem escala. Representação funcional do segmento distal e do coletor com capilares vizinhos; os vasos permanecem independentes.",
    "blocked": false,
    "mapped": true,
    "file": "07-reabsorcao-04-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Túbulo distal",
        "x": 31,
        "y": 39,
        "description": "Ajusta a composição eletrolítica do fluido tubular."
      },
      {
        "name": "Ducto coletor",
        "x": 78,
        "y": 63,
        "description": "Recebe fluido tubular de néfrons."
      },
      {
        "name": "Capilares peritubulares",
        "x": 40,
        "y": 71,
        "description": "Participam da troca de água e solutos com o tecido renal."
      }
    ]
  },
  "113": {
    "label": "Rim e néfron: regulação hídrica",
    "description": "Esquema vetorial didático original, sem escala. Composição em dois painéis separados: rim à esquerda e ampliação conceitual do néfron à direita. Não existe conexão vascular entre o rim e o desenho ampliado.",
    "blocked": false,
    "mapped": true,
    "file": "08-equilibrio-hidrico-01-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Rim",
        "x": 25,
        "y": 46,
        "description": "Órgão que regula o balanço de água e eletrólitos."
      },
      {
        "name": "Corpúsculo renal",
        "x": 63,
        "y": 29,
        "description": "Local da filtração inicial."
      },
      {
        "name": "Ducto coletor",
        "x": 90,
        "y": 59,
        "description": "A permeabilidade à água pode variar com a ação hormonal."
      }
    ]
  },
  "114": {
    "label": "Célula principal do ducto coletor",
    "description": "Esquema vetorial didático original, sem escala. Esquema de transporte de água: luz à esquerda, célula central e interstício à direita; canais representados em azul.",
    "blocked": false,
    "mapped": true,
    "file": "08-equilibrio-hidrico-02-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Luz do coletor",
        "x": 17,
        "y": 50,
        "description": "Contém o fluido tubular."
      },
      {
        "name": "Aquaporina apical",
        "x": 30,
        "y": 42,
        "description": "A vasopressina aumenta a inserção de aquaporina-2 na membrana apical."
      },
      {
        "name": "Membrana basolateral",
        "x": 72,
        "y": 56,
        "description": "Aquaporinas basolaterais permitem passagem de água para o interstício."
      }
    ]
  },
  "115": {
    "label": "Alça de Henle e gradiente medular",
    "description": "Esquema vetorial didático original, sem escala. O sombreado crescente representa qualitativamente o gradiente osmótico em direção à medula profunda; não indica valores quantitativos.",
    "blocked": false,
    "mapped": true,
    "file": "08-equilibrio-hidrico-03-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Ramo descendente",
        "x": 24,
        "y": 54,
        "description": "A água pode sair do ramo descendente fino conforme o gradiente."
      },
      {
        "name": "Ramo ascendente",
        "x": 56,
        "y": 44,
        "description": "O transporte de sais contribui para o gradiente medular."
      },
      {
        "name": "Medula profunda",
        "x": 67,
        "y": 82,
        "description": "O interstício medular profundo apresenta maior osmolaridade em condições de concentração urinária."
      }
    ]
  },
  "116": {
    "label": "Hipotálamo, neuro-hipófise e rins",
    "description": "Esquema vetorial didático original, sem escala. Diagrama funcional do eixo da vasopressina. Estruturas encefálicas e rins são mostrados separadamente; a seta representa transporte hormonal pelo sangue, não conexão anatômica direta.",
    "blocked": false,
    "mapped": true,
    "file": "08-equilibrio-hidrico-04-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Região hipotalâmica",
        "x": 47,
        "y": 33,
        "description": "Produz vasopressina em neurônios especializados."
      },
      {
        "name": "Neuro-hipófise",
        "x": 47,
        "y": 46,
        "description": "Libera vasopressina para a circulação."
      },
      {
        "name": "Rim",
        "x": 21,
        "y": 75,
        "description": "A vasopressina atua principalmente na regulação da permeabilidade à água nos ductos coletores."
      }
    ]
  },
  "117": {
    "label": "Região hipotalâmica no encéfalo",
    "description": "Vista didática: Corte sagital esquemático; limites e núcleos hipotalâmicos não individualizados.",
    "mapped": true,
    "points": [
      {
        "name": "Região hipotalâmica aproximada",
        "x": 42,
        "y": 48,
        "description": "Localiza-se inferiormente ao tálamo e participa da regulação neuroendócrina."
      },
      {
        "name": "Tálamo representado",
        "x": 49,
        "y": 43,
        "description": "Estrutura diencefálica superior ao hipotálamo, envolvida na integração de informações."
      },
      {
        "name": "Corpo caloso",
        "x": 48,
        "y": 31,
        "description": "Comissura que interliga os hemisférios cerebrais."
      }
    ]
  },
  "118": {
    "label": "Hipotálamo e terceiro ventrículo",
    "description": "Esquema vetorial didático original, sem escala. Corte sagital medial esquemático, anterior à esquerda. O terceiro ventrículo está representado pela cavidade azul no diencéfalo, entre regiões talâmicas e hipotalâmicas.",
    "blocked": false,
    "mapped": true,
    "file": "01-hipotalamo-02-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Terceiro ventrículo",
        "x": 50,
        "y": 36,
        "description": "Cavidade mediana do diencéfalo que contém líquido cerebrospinal."
      },
      {
        "name": "Hipotálamo",
        "x": 43,
        "y": 53,
        "description": "Região inferior ao tálamo que participa da homeostase e do controle endócrino."
      },
      {
        "name": "Infundíbulo",
        "x": 46,
        "y": 65,
        "description": "Haste que conecta o hipotálamo à hipófise."
      }
    ]
  },
  "119": {
    "label": "Eixo hipotálamo-hipófise esquemático",
    "description": "Vista didática: Modelo conceitual isolado, sem escala real ou orientação dos lobos; não representa a forma encefálica do hipotálamo.",
    "mapped": true,
    "points": [
      {
        "name": "Região hipotalâmica simbolizada",
        "x": 51,
        "y": 18,
        "description": "Produz fatores que regulam a adeno-hipófise e sintetiza vasopressina e ocitocina."
      },
      {
        "name": "Haste hipofisária representada",
        "x": 50,
        "y": 44,
        "description": "Conecta a hipófise à base do hipotálamo."
      },
      {
        "name": "Hipófise representada",
        "x": 47,
        "y": 76,
        "description": "Glândula que participa do controle de múltiplos eixos hormonais."
      }
    ]
  },
  "120": {
    "label": "Eixo hipotálamo-hipófise — esquema",
    "description": "Representação conceitual da conexão entre região hipotalâmica e hipófise. Rede vascular estilizada, sem individualização de vasos e plexos porta.",
    "blocked": false,
    "mapped": true,
    "points": [
      {
        "name": "Região hipotalâmica representada",
        "x": 47,
        "y": 18,
        "description": "O hipotálamo regula a secreção de hormônios hipofisários."
      },
      {
        "name": "Haste hipofisária representada",
        "x": 49,
        "y": 38,
        "description": "Conecta a hipófise à região hipotalâmica."
      },
      {
        "name": "Região glandular hipofisária",
        "x": 36,
        "y": 70,
        "description": "A hipófise participa da regulação endócrina; os lobos não estão separados nesta vista."
      }
    ],
    "ready": true
  },
  "121": {
    "label": "Região selar em corte sagital",
    "description": "Vista sagital de contexto craniano. Localiza a região selar, mas não individualiza os limites da hipófise ou do quiasma óptico.",
    "blocked": false,
    "mapped": true,
    "points": [
      {
        "name": "Região selar",
        "x": 44,
        "y": 44,
        "description": "A sela túrcica do esfenoide aloja a hipófise; a glândula não está delimitada."
      },
      {
        "name": "Região do seio esfenoidal",
        "x": 41,
        "y": 48,
        "description": "O seio esfenoidal situa-se inferiormente à região selar."
      },
      {
        "name": "Tronco encefálico",
        "x": 56,
        "y": 59,
        "description": "Referência anatômica posterior à região selar."
      }
    ],
    "ready": true
  },
  "122": {
    "label": "Lobos da hipófise — esquema",
    "description": "Vista esquemática dos dois lobos, sem detalhamento histológico. As inscrições originais omitem acentos; os termos corretos estão nos marcadores.",
    "blocked": false,
    "mapped": true,
    "points": [
      {
        "name": "Adeno-hipófise",
        "x": 30,
        "y": 55,
        "description": "Lobo anterior glandular que produz hormônios como GH e TSH."
      },
      {
        "name": "Neuro-hipófise",
        "x": 64,
        "y": 65,
        "description": "Lobo posterior que armazena e libera ADH e ocitocina produzidos no hipotálamo."
      },
      {
        "name": "Haste hipofisária",
        "x": 56,
        "y": 29,
        "description": "Conexão anatômica com a região hipotalâmica."
      }
    ],
    "ready": true
  },
  "123": {
    "label": "Infundíbulo e sistema porta hipofisário",
    "description": "Esquema vetorial didático original, sem escala. Esquema do eixo hipotálamo-hipófise. Os vasos em vermelho representam plexos capilares e vasos porta que chegam à adeno-hipófise; a via axonal posterior está separada.",
    "blocked": false,
    "mapped": true,
    "file": "02-hipofise-03-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Plexo capilar primário",
        "x": 45,
        "y": 27,
        "description": "Recebe hormônios reguladores hipotalâmicos na eminência mediana."
      },
      {
        "name": "Vasos porta hipofisários",
        "x": 43,
        "y": 49,
        "description": "Conduzem sangue do plexo primário ao secundário na adeno-hipófise."
      },
      {
        "name": "Plexo capilar secundário",
        "x": 35,
        "y": 79,
        "description": "Distribui os hormônios reguladores às células da adeno-hipófise."
      }
    ]
  },
  "124": {
    "label": "Hipófise e relações selares",
    "description": "Esquema vetorial didático original, sem escala. Corte coronal esquemático da região selar, com quiasma superior e seios cavernosos laterais. As carótidas internas estão representadas em vermelho no interior dos seios.",
    "blocked": false,
    "mapped": true,
    "file": "02-hipofise-04-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Quiasma óptico",
        "x": 50,
        "y": 30,
        "description": "Estrutura situada superiormente à hipófise, onde ocorre cruzamento parcial de fibras ópticas."
      },
      {
        "name": "Hipófise",
        "x": 50,
        "y": 60,
        "description": "Glândula localizada na sela túrcica."
      },
      {
        "name": "Seio cavernoso",
        "x": 75,
        "y": 68,
        "description": "Seio venoso lateral à sela, relacionado à carótida interna e a nervos cranianos."
      }
    ]
  },
  "125": {
    "label": "Tireoide isolada",
    "description": "Vista didática: Representação anterior esquemática, com superfície lobulada estilizada.",
    "mapped": true,
    "points": [
      {
        "name": "Lobo direito representado",
        "x": 29,
        "y": 46,
        "description": "Em vista anterior, corresponde ao lado direito do corpo, à esquerda da imagem."
      },
      {
        "name": "Istmo tireoidiano",
        "x": 50,
        "y": 53,
        "description": "Une os lobos e geralmente cruza anteriormente a traqueia."
      },
      {
        "name": "Lobo esquerdo representado",
        "x": 71,
        "y": 49,
        "description": "Porção lateral da glândula que contém tecido produtor de hormônios tireoidianos."
      }
    ]
  },
  "126": {
    "label": "Tireoide e vias aéreas",
    "description": "Vista didática: Vista anterior; cartilagens laríngeas estilizadas.",
    "mapped": true,
    "points": [
      {
        "name": "Laringe representada",
        "x": 50,
        "y": 28,
        "description": "Estrutura cervical superior à traqueia, associada à fonação e proteção da via aérea."
      },
      {
        "name": "Istmo da tireoide",
        "x": 50,
        "y": 57,
        "description": "Porção glandular que une os lobos anteriormente à traqueia."
      },
      {
        "name": "Traqueia",
        "x": 50,
        "y": 85,
        "description": "Via aérea sustentada por anéis cartilaginosos."
      }
    ]
  },
  "127": {
    "label": "Folículos tireoidianos esquemáticos",
    "description": "Vista didática: Ampliação conceitual incorporada ao contorno macroscópico; não equivale a corte histológico nem demonstra células individuais.",
    "mapped": true,
    "points": [
      {
        "name": "Folículo representado",
        "x": 39,
        "y": 50,
        "description": "Unidade funcional constituída por epitélio folicular e lúmen."
      },
      {
        "name": "Coloide simbolizado",
        "x": 55,
        "y": 53,
        "description": "Material luminal rico em tireoglobulina, precursor dos hormônios tireoidianos."
      },
      {
        "name": "Limite folicular representado",
        "x": 39,
        "y": 57,
        "description": "O epitélio folicular circunda o coloide; células individuais não são distinguíveis."
      }
    ]
  },
  "128": {
    "label": "Tireoide em contexto vascular",
    "description": "Vista didática: Vasos estilizados; não permite nomear ramos tireoidianos específicos.",
    "mapped": true,
    "points": [
      {
        "name": "Tireoide",
        "x": 39,
        "y": 58,
        "description": "Produz principalmente tiroxina e triiodotironina."
      },
      {
        "name": "Rede venosa representada",
        "x": 59,
        "y": 57,
        "description": "A drenagem tireoidiana ocorre por veias que desembocam no sistema venoso cervical."
      },
      {
        "name": "Traqueia",
        "x": 50,
        "y": 85,
        "description": "Situa-se posteriormente ao istmo tireoidiano."
      }
    ]
  },
  "129": {
    "label": "Paratireoides em vista posterior",
    "description": "Vista didática: Quatro glândulas típicas representadas em tamanho ampliado; posição real variável.",
    "mapped": true,
    "points": [
      {
        "name": "Paratireoide superior representada",
        "x": 31,
        "y": 39,
        "description": "Produz PTH, que participa da regulação da concentração de cálcio."
      },
      {
        "name": "Paratireoide inferior representada",
        "x": 68,
        "y": 64,
        "description": "Produz PTH e apresenta maior variabilidade topográfica."
      },
      {
        "name": "Tireoide",
        "x": 50,
        "y": 53,
        "description": "Glândula que serve de referência topográfica para as paratireoides."
      }
    ]
  },
  "130": {
    "label": "Paratireoides superiores",
    "description": "Esquema vetorial didático original, sem escala. Vista posterior esquemática da tireoide, com quatro paratireoides em posição usual; a localização individual varia.",
    "blocked": false,
    "mapped": true,
    "file": "04-paratireoides-02-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Paratireoide superior esquerda da figura",
        "x": 31,
        "y": 30,
        "description": "Usualmente localizada na face posterior do lobo tireoidiano, na região superior ou média."
      },
      {
        "name": "Paratireoide superior direita da figura",
        "x": 69,
        "y": 30,
        "description": "Integra o conjunto de glândulas que secretam PTH."
      },
      {
        "name": "Lobo tireoidiano",
        "x": 24,
        "y": 47,
        "description": "Referência anatômica para a localização posterior das paratireoides."
      }
    ]
  },
  "131": {
    "label": "Paratireoides inferiores",
    "description": "Esquema vetorial didático original, sem escala. Vista posterior esquemática. As glândulas inferiores estão próximas aos polos inferiores na posição ilustrada; sua localização é variável.",
    "blocked": false,
    "mapped": true,
    "file": "04-paratireoides-03-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Paratireoide inferior esquerda da figura",
        "x": 31,
        "y": 64,
        "description": "Frequentemente encontrada próxima ao polo inferior da tireoide; pode ter localização ectópica."
      },
      {
        "name": "Paratireoide inferior direita da figura",
        "x": 69,
        "y": 64,
        "description": "Secreta PTH, que participa da regulação do cálcio."
      },
      {
        "name": "Polo inferior tireoidiano",
        "x": 76,
        "y": 69,
        "description": "Referência para a posição usual, não invariável, da paratireoide inferior."
      }
    ]
  },
  "132": {
    "label": "Parênquima paratireoidiano",
    "description": "Esquema vetorial didático original, sem escala. Esquema microscópico conceitual de células principais, grupo de células oxífilas em laranja e capilares. Cores são convenções didáticas, não coloração histológica real.",
    "blocked": false,
    "mapped": true,
    "file": "04-paratireoides-04-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Células principais",
        "x": 22,
        "y": 27,
        "description": "São as principais produtoras de hormônio paratireoidiano."
      },
      {
        "name": "Células oxífilas",
        "x": 55.3,
        "y": 47,
        "description": "População celular com citoplasma rico em mitocôndrias, aqui destacada por cor."
      },
      {
        "name": "Capilar",
        "x": 75,
        "y": 46,
        "description": "Permite a comunicação das células endócrinas com a circulação."
      }
    ]
  },
  "133": {
    "label": "Suprarrenais sobre os rins",
    "description": "Vista didática: Vista bilateral esquemática, sem escala real; não diferencia com segurança a morfologia direita da esquerda.",
    "mapped": true,
    "points": [
      {
        "name": "Suprarrenal à esquerda da imagem",
        "x": 33,
        "y": 23,
        "description": "Glândula endócrina cujo córtex produz esteroides e cuja medula secreta catecolaminas."
      },
      {
        "name": "Suprarrenal à direita da imagem",
        "x": 68,
        "y": 24,
        "description": "Localiza-se superior e medialmente ao rim correspondente."
      },
      {
        "name": "Polo superior renal",
        "x": 77,
        "y": 32,
        "description": "Região do rim adjacente à glândula suprarrenal."
      }
    ]
  },
  "134": {
    "label": "Relação suprarrenal-renal",
    "description": "Vista didática: Glândulas desproporcionalmente ampliadas para destaque; vasos e lateralidade não individualizados.",
    "mapped": true,
    "points": [
      {
        "name": "Suprarrenal representada",
        "x": 30,
        "y": 28,
        "description": "Participa da regulação do metabolismo e da resposta ao estresse."
      },
      {
        "name": "Suprarrenal contralateral representada",
        "x": 67,
        "y": 29,
        "description": "Produz hormônios esteroides e catecolaminas em compartimentos distintos."
      },
      {
        "name": "Rim representado",
        "x": 75,
        "y": 66,
        "description": "Órgão adjacente à suprarrenal, responsável pela filtração e homeostase."
      }
    ]
  },
  "135": {
    "label": "Corte da suprarrenal",
    "description": "Vista didática: Modelo de camadas simplificado; não distingue as três zonas corticais com segurança.",
    "mapped": true,
    "points": [
      {
        "name": "Cápsula representada",
        "x": 61,
        "y": 12,
        "description": "Revestimento conjuntivo da glândula."
      },
      {
        "name": "Córtex representado",
        "x": 65,
        "y": 30,
        "description": "Produz mineralocorticoides, glicocorticoides e andrógenos."
      },
      {
        "name": "Medula representada",
        "x": 53,
        "y": 51,
        "description": "Produz principalmente adrenalina e noradrenalina."
      }
    ]
  },
  "136": {
    "label": "Suprarrenal em contexto renal",
    "description": "Vista didática: Relações vasculares estilizadas; não identifica especificamente artérias ou veias suprarrenais.",
    "mapped": true,
    "points": [
      {
        "name": "Suprarrenal",
        "x": 39,
        "y": 16,
        "description": "Glândula endócrina superior ao rim."
      },
      {
        "name": "Rim",
        "x": 28,
        "y": 50,
        "description": "Órgão retroperitoneal que participa do equilíbrio hidroeletrolítico."
      },
      {
        "name": "Vaso venoso principal representado",
        "x": 62,
        "y": 70,
        "description": "Integra o contexto de drenagem venosa regional, sem identificação específica."
      }
    ]
  },
  "137": {
    "label": "Pâncreas com destaque endócrino",
    "description": "Vista didática: Ilhota simbolizada em roxo e fora de escala; não representa a distribuição microscópica real.",
    "mapped": true,
    "points": [
      {
        "name": "Ilhota pancreática simbolizada",
        "x": 47,
        "y": 47,
        "description": "Agrupamento endócrino que contém células produtoras de insulina, glucagon e outros hormônios."
      },
      {
        "name": "Tecido exócrino representado",
        "x": 23,
        "y": 66,
        "description": "Secreta enzimas digestivas por meio de ácinos e ductos."
      },
      {
        "name": "Cauda pancreática representada",
        "x": 83,
        "y": 30,
        "description": "Extremidade do pâncreas próxima ao baço."
      }
    ]
  },
  "138": {
    "label": "Ilhota pancreática e capilares",
    "description": "Esquema vetorial didático original, sem escala. Esquema ampliado da ilhota endócrina rodeada por ácinos exócrinos, com rede capilar no interior da ilhota.",
    "blocked": false,
    "mapped": true,
    "file": "06-pancreas-02-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Ilhota pancreática",
        "x": 52,
        "y": 53,
        "description": "Agrupamento de células endócrinas que liberam hormônios na circulação."
      },
      {
        "name": "Capilar intra-ilhota",
        "x": 56,
        "y": 42,
        "description": "Permite o transporte dos hormônios produzidos na ilhota."
      },
      {
        "name": "Ácinos exócrinos",
        "x": 85,
        "y": 50,
        "description": "Produzem secreções digestivas, diferentemente das ilhotas endócrinas."
      }
    ]
  },
  "139": {
    "label": "Pâncreas endócrino e exócrino — esquema",
    "description": "Contraste conceitual entre agrupamento endócrino e tecido exócrino em escala ampliada. A disposição ductal estilizada não representa comunicação entre ilhotas e ductos.",
    "blocked": false,
    "mapped": true,
    "points": [
      {
        "name": "Ilhota endócrina representada",
        "x": 67,
        "y": 42,
        "description": "Ilhotas liberam hormônios, como insulina e glucagon, na circulação sanguínea."
      },
      {
        "name": "Tecido exócrino representado",
        "x": 29,
        "y": 47,
        "description": "Ácinos pancreáticos produzem secreções digestivas."
      },
      {
        "name": "Rede ductal ilustrada",
        "x": 35,
        "y": 56,
        "description": "Ductos conduzem secreções exócrinas; ilhotas não secretam hormônios por ductos."
      }
    ],
    "ready": true
  },
  "140": {
    "label": "Populações celulares das ilhotas",
    "description": "Esquema vetorial didático original, sem escala. Modelo conceitual de células endócrinas intercaladas, sem reproduzir proporções reais. Roxo: beta; laranja: alfa; verde: delta. A distribuição humana é heterogênea.",
    "blocked": false,
    "mapped": true,
    "file": "06-pancreas-04-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Célula beta",
        "x": 37.233970625422025,
        "y": 55.27006565866384,
        "description": "Produz insulina, importante na regulação da glicemia."
      },
      {
        "name": "Célula alfa",
        "x": 63.918354643022205,
        "y": 61.729173955488974,
        "description": "Produz glucagon, que favorece a elevação da glicemia."
      },
      {
        "name": "Célula delta",
        "x": 32.55371789673839,
        "y": 62.14050850070814,
        "description": "Produz somatostatina, que modula secreções das células vizinhas."
      }
    ]
  },
  "141": {
    "label": "Contexto encefálico da região pineal",
    "description": "Corte sagital esquemático do encéfalo. Permite estudar referências de localização da pineal, que não é individualizada na figura.",
    "blocked": false,
    "mapped": true,
    "points": [
      {
        "name": "Região talâmica",
        "x": 50,
        "y": 40,
        "description": "A pineal situa-se posteriormente ao tálamo, na região do epitálamo."
      },
      {
        "name": "Corpo caloso",
        "x": 50,
        "y": 25,
        "description": "Referência superior de orientação no corte sagital."
      },
      {
        "name": "Cerebelo",
        "x": 73,
        "y": 61,
        "description": "Referência posterior e inferior; a pineal não pertence ao cerebelo."
      }
    ],
    "ready": true
  },
  "142": {
    "label": "Pineal e teto posterior do terceiro ventrículo",
    "description": "Esquema vetorial didático original, sem escala. Corte sagital medial esquemático com anterior à esquerda. A pineal está junto à parede posterior do terceiro ventrículo, acima dos colículos.",
    "blocked": false,
    "mapped": true,
    "file": "07-pineal-02-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Glândula pineal",
        "x": 74,
        "y": 41,
        "description": "Estrutura do epitálamo que secreta melatonina."
      },
      {
        "name": "Terceiro ventrículo",
        "x": 53,
        "y": 38,
        "description": "Cavidade do diencéfalo; seu recesso pineal estende-se na região da haste."
      },
      {
        "name": "Recesso pineal",
        "x": 63,
        "y": 41,
        "description": "Projeção da cavidade ventricular na região de implantação da pineal."
      }
    ]
  },
  "143": {
    "label": "Parênquima pineal",
    "description": "Esquema vetorial didático original, sem escala. Esquema histológico conceitual com pinealócitos, células de suporte glial em lilás e concreção calcificada. A escala e as cores são ilustrativas.",
    "blocked": false,
    "mapped": true,
    "file": "07-pineal-03-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Pinealócitos",
        "x": 38,
        "y": 47,
        "description": "Células secretoras predominantes da pineal, relacionadas à produção de melatonina."
      },
      {
        "name": "Célula glial de suporte",
        "x": 15.3,
        "y": 67,
        "description": "Componente de suporte do parênquima pineal; representação conceitual."
      },
      {
        "name": "Corpora arenacea",
        "x": 69,
        "y": 65,
        "description": "Concreções mineralizadas que podem ocorrer na glândula pineal."
      }
    ]
  },
  "144": {
    "label": "Pineal, epitálamo e colículo superior",
    "description": "Esquema vetorial didático original, sem escala. Vista sagital esquemática enfatizando relações da pineal com o diencéfalo posterior e o teto mesencefálico. Anterior à esquerda.",
    "blocked": false,
    "mapped": true,
    "file": "07-pineal-04-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Epitálamo",
        "x": 62,
        "y": 34,
        "description": "Região dorsal posterior do diencéfalo da qual a pineal faz parte."
      },
      {
        "name": "Pineal",
        "x": 74,
        "y": 41,
        "description": "Projeta-se posteriormente junto ao terceiro ventrículo."
      },
      {
        "name": "Colículo superior",
        "x": 70,
        "y": 54,
        "description": "Estrutura do teto mesencefálico inferior à região pineal, relacionada a reflexos visuais."
      }
    ]
  },
  "145": {
    "label": "Ovários e útero",
    "description": "Vista didática: Vista frontal esquemática; proporções e superfície ovariana estilizadas.",
    "mapped": true,
    "points": [
      {
        "name": "Ovário à esquerda da imagem",
        "x": 20,
        "y": 44,
        "description": "Produz oócitos e hormônios como estradiol e progesterona."
      },
      {
        "name": "Ovário à direita da imagem",
        "x": 80,
        "y": 44,
        "description": "Contém folículos ovarianos em diferentes estágios ao longo da vida reprodutiva."
      },
      {
        "name": "Útero",
        "x": 50,
        "y": 39,
        "description": "Órgão cuja mucosa responde aos hormônios ovarianos."
      }
    ]
  },
  "146": {
    "label": "Testículos e vias espermáticas",
    "description": "Esquema vetorial didático original, sem escala. Vista bilateral esquemática das gônadas no escroto, com epidídimos e ductos deferentes separados. Não representa o trajeto pélvico completo.",
    "blocked": false,
    "mapped": true,
    "file": "08-gonadas-02-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Testículo",
        "x": 30,
        "y": 66,
        "description": "Produz espermatozoides e hormônios, incluindo testosterona."
      },
      {
        "name": "Epidídimo",
        "x": 14,
        "y": 64,
        "description": "Ducto associado à maturação e armazenamento de espermatozoides."
      },
      {
        "name": "Ducto deferente",
        "x": 79,
        "y": 29,
        "description": "Conduz espermatozoides do epidídimo em direção à pelve."
      }
    ]
  },
  "147": {
    "label": "Folículo ovariano antral",
    "description": "Esquema vetorial didático original, sem escala. Corte esquemático de folículo antral. O oócito está ligado à parede folicular pelo cúmulo oóforo, com zona pelúcida e corona radiata; o antro ocupa a cavidade azul.",
    "blocked": false,
    "mapped": true,
    "file": "08-gonadas-03-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Oócito",
        "x": 36,
        "y": 50,
        "description": "Célula germinativa feminina em desenvolvimento."
      },
      {
        "name": "Cúmulo oóforo",
        "x": 26,
        "y": 55,
        "description": "Conjunto de células da granulosa que mantém o complexo do oócito ligado à parede folicular."
      },
      {
        "name": "Antro folicular",
        "x": 66,
        "y": 50,
        "description": "Cavidade preenchida por líquido folicular."
      }
    ]
  },
  "148": {
    "label": "Organização tubular testicular — esquema",
    "description": "Representação conceitual de túbulos e tecido intersticial; não permite distinguir estágios celulares específicos ou identificar células de Leydig isoladas.",
    "blocked": false,
    "mapped": true,
    "points": [
      {
        "name": "Compartimento tubular",
        "x": 36,
        "y": 34,
        "description": "Os túbulos seminíferos abrigam a espermatogênese."
      },
      {
        "name": "Luz tubular representada",
        "x": 52,
        "y": 42,
        "description": "A luz recebe células germinativas em estágios avançados da diferenciação."
      },
      {
        "name": "Região intersticial",
        "x": 72,
        "y": 55,
        "description": "O interstício normal contém vasos e células produtoras de testosterona; tipos celulares não são discrimináveis nesta figura."
      }
    ],
    "ready": true
  },
  "149": {
    "label": "Rede linfática do tórax",
    "description": "Vista didática: Vista conceitual regional; a rede verde é estilizada e não reproduz o trajeto preciso dos ductos.",
    "mapped": true,
    "points": [
      {
        "name": "Vasos linfáticos cervicais representados",
        "x": 45,
        "y": 15,
        "description": "Participam da drenagem da cabeça e do pescoço."
      },
      {
        "name": "Vasos linfáticos do membro superior representados",
        "x": 13,
        "y": 39,
        "description": "Conduzem a linfa em direção aos coletores regionais."
      },
      {
        "name": "Linfonodo representado",
        "x": 55,
        "y": 45,
        "description": "Filtra a linfa e participa da vigilância imunológica."
      }
    ]
  },
  "150": {
    "label": "Rede de coletores linfáticos",
    "description": "Vista didática: Modelo de rede tecidual, sem escala real; não demonstra a microanatomia dos capilares de fundo cego.",
    "mapped": true,
    "points": [
      {
        "name": "Vaso linfático de maior calibre representado",
        "x": 53,
        "y": 52,
        "description": "Conduz a linfa proveniente de vasos menores."
      },
      {
        "name": "Ramo linfático representado",
        "x": 27,
        "y": 45,
        "description": "Participa da drenagem do líquido intersticial."
      },
      {
        "name": "Linfonodo simbolizado",
        "x": 65,
        "y": 54,
        "description": "Estrutura linfoide interposta no trajeto dos vasos linfáticos."
      }
    ]
  },
  "151": {
    "label": "Válvulas de um coletor linfático",
    "description": "Vista didática: Corte longitudinal esquemático; estruturas verdes externas não demonstram relações anatômicas exatas.",
    "mapped": true,
    "points": [
      {
        "name": "Válvula bicúspide representada",
        "x": 46,
        "y": 43,
        "description": "Ajuda a impedir o refluxo da linfa."
      },
      {
        "name": "Lúmen do vaso",
        "x": 41,
        "y": 51,
        "description": "Espaço interno pelo qual a linfa circula."
      },
      {
        "name": "Parede vascular representada",
        "x": 57,
        "y": 58,
        "description": "Nos vasos coletores, inclui musculatura lisa que auxilia a propulsão da linfa."
      }
    ]
  },
  "152": {
    "label": "Drenagem linfática cervical",
    "description": "Vista didática: Vista lateral esquemática; o ângulo venoso e a desembocadura dos ductos não estão demonstrados.",
    "mapped": true,
    "points": [
      {
        "name": "Linfonodo cervical representado",
        "x": 41,
        "y": 39,
        "description": "Participa da filtragem da linfa da região cervical."
      },
      {
        "name": "Linfonodo supraclavicular representado",
        "x": 21,
        "y": 74,
        "description": "Recebe drenagem de territórios que variam conforme o lado e as vias linfáticas."
      },
      {
        "name": "Vaso linfático cervical representado",
        "x": 32,
        "y": 30,
        "description": "Transporta linfa para coletores maiores."
      }
    ]
  },
  "153": {
    "label": "Linfonodos e vasos do tronco superior",
    "description": "Vista didática: Rede conceitual; região inguinal não aparece, e os níveis ganglionares não são individualizados.",
    "mapped": true,
    "points": [
      {
        "name": "Linfonodo cervical representado",
        "x": 54,
        "y": 15,
        "description": "Integra as cadeias de drenagem linfática da cabeça e do pescoço."
      },
      {
        "name": "Linfonodo da região axilar representado",
        "x": 28,
        "y": 41,
        "description": "Participa da drenagem do membro superior e de parte da parede torácica."
      },
      {
        "name": "Vasos da parede torácica representados",
        "x": 34,
        "y": 67,
        "description": "Conduzem a linfa de tecidos regionais."
      }
    ]
  },
  "154": {
    "label": "Linfonodo isolado",
    "description": "Vista didática: Modelo externo simplificado; sem hilo identificado ou indicação de sentido, não distingue vasos aferentes de eferentes.",
    "mapped": true,
    "points": [
      {
        "name": "Corpo do linfonodo",
        "x": 52,
        "y": 44,
        "description": "Órgão linfoide secundário que filtra a linfa."
      },
      {
        "name": "Vaso linfático representado",
        "x": 31,
        "y": 39,
        "description": "Conecta o linfonodo à rede de drenagem."
      },
      {
        "name": "Ramo linfático representado",
        "x": 76,
        "y": 56,
        "description": "Conduz linfa; o sentido do fluxo não é demonstrado."
      }
    ]
  },
  "155": {
    "label": "Linfonodo em corte — esquema",
    "description": "Vista estilizada de cápsula, tecido linfoide e vasos adjacentes. Não demonstra com precisão o paracórtex ou os seios medulares.",
    "blocked": false,
    "mapped": true,
    "points": [
      {
        "name": "Cápsula",
        "x": 28,
        "y": 28,
        "description": "Envoltório de tecido conjuntivo do linfonodo."
      },
      {
        "name": "Tecido linfoide periférico",
        "x": 30,
        "y": 42,
        "description": "O córtex normalmente contém folículos linfoides."
      },
      {
        "name": "Vaso linfático ilustrado",
        "x": 72,
        "y": 24,
        "description": "Os vasos transportam linfa; o sentido do fluxo não é estabelecido pela imagem."
      }
    ],
    "ready": true
  },
  "156": {
    "label": "Seios e folículos linfáticos",
    "description": "Esquema vetorial didático original, sem escala. Corte esquemático com folículos corticais periféricos, seio subcapsular e região medular junto ao hilo. O fluxo linfático é representado de modo simplificado.",
    "blocked": false,
    "mapped": true,
    "file": "02-linfonodos-04-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Seio subcapsular",
        "x": 22,
        "y": 36,
        "description": "Espaço imediatamente abaixo da cápsula que recebe linfa dos vasos aferentes."
      },
      {
        "name": "Folículo cortical",
        "x": 43,
        "y": 24,
        "description": "Agregado de linfócitos B; pode desenvolver centro germinativo."
      },
      {
        "name": "Seio medular",
        "x": 58,
        "y": 54,
        "description": "Via de circulação da linfa em direção ao hilo."
      }
    ]
  },
  "157": {
    "label": "Baço: face visceral e hilo",
    "description": "Esquema vetorial didático original, sem escala. Face visceral esquemática do baço, com vasos que entram e saem pelo hilo. O contorno não representa um rim.",
    "blocked": false,
    "mapped": true,
    "file": "03-baco-01-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Parênquima esplênico",
        "x": 33,
        "y": 46,
        "description": "Tecido linfoide e vascular que participa da filtragem do sangue."
      },
      {
        "name": "Hilo esplênico",
        "x": 61,
        "y": 48,
        "description": "Região de passagem de vasos e nervos na face visceral."
      },
      {
        "name": "Veia esplênica",
        "x": 83,
        "y": 54,
        "description": "Drena sangue do baço em direção ao sistema porta hepático."
      }
    ]
  },
  "158": {
    "label": "Relações do baço com estômago e rim esquerdo",
    "description": "Esquema vetorial didático original, sem escala. Projeção oblíqua esquemática de órgãos do quadrante superior esquerdo. A região posterior é parcialmente exposta para demonstrar o rim; os órgãos não apresentam comunicação tubular entre si.",
    "blocked": false,
    "mapped": true,
    "file": "03-baco-02-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Estômago",
        "x": 37,
        "y": 46,
        "description": "Relaciona-se com a face visceral do baço."
      },
      {
        "name": "Baço",
        "x": 72,
        "y": 24,
        "description": "Localiza-se no hipocôndrio esquerdo, lateral ao estômago."
      },
      {
        "name": "Rim esquerdo",
        "x": 82,
        "y": 68,
        "description": "Órgão posterior relacionado à face renal do baço."
      }
    ]
  },
  "159": {
    "label": "Polpas vermelha e branca",
    "description": "Esquema vetorial didático original, sem escala. Corte esquemático do baço. A polpa vermelha é o fundo vascular avermelhado; os nódulos linfoides claros representam polpa branca associada a arteríolas.",
    "blocked": false,
    "mapped": true,
    "file": "03-baco-03-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Polpa vermelha",
        "x": 42,
        "y": 43,
        "description": "Contém cordões e sinusoides que participam da remoção de células sanguíneas envelhecidas."
      },
      {
        "name": "Polpa branca",
        "x": 46,
        "y": 55,
        "description": "Tecido linfoide associado aos vasos arteriais."
      },
      {
        "name": "Cápsula",
        "x": 24,
        "y": 20,
        "description": "Envoltório conjuntivo do baço."
      }
    ]
  },
  "160": {
    "label": "Polpa branca e arteríola central",
    "description": "Esquema vetorial didático original, sem escala. Ampliação conceitual da polpa branca, distinguindo bainha linfoide periarteriolar e folículo B adjacente; a posição da arteríola pode ser excêntrica ao folículo.",
    "blocked": false,
    "mapped": true,
    "file": "03-baco-04-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Arteríola central",
        "x": 40,
        "y": 52,
        "description": "Vaso arterial associado à organização da polpa branca."
      },
      {
        "name": "Bainha linfoide periarteriolar",
        "x": 31,
        "y": 49,
        "description": "Região predominantemente ocupada por linfócitos T."
      },
      {
        "name": "Folículo linfoide",
        "x": 64,
        "y": 52,
        "description": "Região predominantemente ocupada por linfócitos B."
      }
    ]
  },
  "161": {
    "label": "Timo no mediastino anterior",
    "description": "Esquema vetorial didático original, sem escala. Vista frontal esquemática com esterno omitido. O timo aparece superiormente ao coração, anterior aos grandes vasos e entre os pulmões.",
    "blocked": false,
    "mapped": true,
    "file": "04-timo-01-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Lobo tímico",
        "x": 43,
        "y": 30,
        "description": "Um dos lobos do órgão linfoide primário em que amadurecem linfócitos T."
      },
      {
        "name": "Coração",
        "x": 51,
        "y": 67,
        "description": "Referência inferior à região tímica nesta projeção."
      },
      {
        "name": "Pulmão",
        "x": 25,
        "y": 49,
        "description": "Referência lateral do mediastino."
      }
    ]
  },
  "162": {
    "label": "Timo bilobado esquemático",
    "description": "Vista didática: Modelo isolado estilizado; a rede verde é apenas contextual e não representa trajetos aferentes ou eferentes específicos.",
    "mapped": true,
    "points": [
      {
        "name": "Lobo tímico representado",
        "x": 40,
        "y": 35,
        "description": "Contém lóbulos que sustentam o desenvolvimento e a seleção dos linfócitos T."
      },
      {
        "name": "Lobo contralateral representado",
        "x": 66,
        "y": 66,
        "description": "Integra o órgão linfoide primário."
      },
      {
        "name": "Lobulação superficial representada",
        "x": 53,
        "y": 21,
        "description": "O tecido tímico é organizado em lóbulos parcialmente separados por septos conjuntivos."
      }
    ]
  },
  "163": {
    "label": "Lóbulo tímico em corte",
    "description": "Esquema vetorial didático original, sem escala. Modelo conceitual de lóbulo com córtex mais densamente celular e medula mais clara. O tecido não corresponde a uma lâmina histológica.",
    "blocked": false,
    "mapped": true,
    "file": "04-timo-03-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Córtex tímico",
        "x": 23,
        "y": 49,
        "description": "Região periférica rica em timócitos em desenvolvimento."
      },
      {
        "name": "Medula tímica",
        "x": 45,
        "y": 50,
        "description": "Região central relativamente menos densa, associada à maturação e seleção dos linfócitos T."
      },
      {
        "name": "Corpúsculo de Hassall",
        "x": 60,
        "y": 56,
        "description": "Estrutura epitelial característica da medula do timo."
      }
    ]
  },
  "164": {
    "label": "Corpúsculo tímico de Hassall",
    "description": "Esquema vetorial didático original, sem escala. Ampliação conceitual das lamelas concêntricas de células epiteliais reticulares na medula tímica.",
    "blocked": false,
    "mapped": true,
    "file": "04-timo-04-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Corpúsculo de Hassall",
        "x": 50,
        "y": 50,
        "description": "Estrutura formada por células epiteliais reticulares organizadas em camadas concêntricas."
      },
      {
        "name": "Lamelas epiteliais",
        "x": 63,
        "y": 51,
        "description": "Camadas de células epiteliais, frequentemente com queratinização central."
      },
      {
        "name": "Tecido medular adjacente",
        "x": 23,
        "y": 33,
        "description": "Contém células de suporte e linfócitos T em diferentes estados de maturação."
      }
    ]
  },
  "165": {
    "label": "Medula óssea em osso longo",
    "description": "Vista didática: Corte macroscópico esquemático; a rede verde externa é contextual, e a distribuição da medula varia com a idade e o osso.",
    "mapped": true,
    "points": [
      {
        "name": "Osso trabecular",
        "x": 56,
        "y": 16,
        "description": "Rede de trabéculas que delimita espaços ocupados por medula."
      },
      {
        "name": "Medula óssea representada",
        "x": 49,
        "y": 44,
        "description": "A medula vermelha contém tecido hematopoético responsável pela produção de células sanguíneas."
      },
      {
        "name": "Osso cortical",
        "x": 42,
        "y": 61,
        "description": "Camada compacta que confere resistência mecânica ao osso."
      }
    ]
  },
  "166": {
    "label": "Medula vermelha em osso esponjoso",
    "description": "Esquema vetorial didático original, sem escala. Corte conceitual com trabéculas ósseas claras e tecido hematopoético nos espaços entre elas. Não contém linfonodos.",
    "blocked": false,
    "mapped": true,
    "file": "05-medula-ossea-02-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Trabécula óssea",
        "x": 31,
        "y": 37,
        "description": "Estrutura mineralizada que compõe a rede do osso esponjoso."
      },
      {
        "name": "Medula vermelha",
        "x": 45,
        "y": 48,
        "description": "Tecido hematopoético localizado nos espaços intertrabeculares."
      },
      {
        "name": "Espaço intertrabecular",
        "x": 76,
        "y": 47,
        "description": "Compartimento ocupado por medula e vasos."
      }
    ]
  },
  "167": {
    "label": "Nicho hematopoético e sinusoide",
    "description": "Esquema vetorial didático original, sem escala. Modelo conceitual microscópico com células hematopoéticas, sinusoide vascular e superfície óssea. Cores não identificam linhagens celulares específicas.",
    "blocked": false,
    "mapped": true,
    "file": "05-medula-ossea-03-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Células hematopoéticas",
        "x": 44,
        "y": 28,
        "description": "População de células em desenvolvimento que origina os elementos figurados do sangue."
      },
      {
        "name": "Sinusoide medular",
        "x": 56,
        "y": 52,
        "description": "Canal vascular especializado que participa da entrada das células sanguíneas maduras na circulação."
      },
      {
        "name": "Superfície óssea",
        "x": 40,
        "y": 84,
        "description": "Componente estrutural do ambiente medular."
      }
    ]
  },
  "168": {
    "label": "Medula amarela na cavidade medular",
    "description": "Esquema vetorial didático original, sem escala. Corte longitudinal parcial esquemático de osso longo, com adipócitos na cavidade medular da diáfise. Não representa tecido linfoide.",
    "blocked": false,
    "mapped": true,
    "file": "05-medula-ossea-04-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Cavidade medular",
        "x": 50,
        "y": 54,
        "description": "Espaço interno da diáfise que pode conter medula amarela no adulto."
      },
      {
        "name": "Adipócitos medulares",
        "x": 39,
        "y": 43.4,
        "description": "Células armazenadoras de lipídios, abundantes na medula amarela."
      },
      {
        "name": "Osso compacto",
        "x": 29,
        "y": 63,
        "description": "Parede cortical que delimita a cavidade medular."
      }
    ]
  },
  "169": {
    "label": "Neutrófilo esquemático",
    "description": "Vista didática: Modelo celular ampliado, com núcleo exposto para fins didáticos; a rede verde de fundo não está na mesma escala.",
    "mapped": true,
    "points": [
      {
        "name": "Núcleo multilobulado",
        "x": 40,
        "y": 33,
        "description": "A segmentação nuclear é característica dos neutrófilos maduros."
      },
      {
        "name": "Ponte nuclear",
        "x": 44,
        "y": 48,
        "description": "Conexão estreita de cromatina entre lobos do núcleo."
      },
      {
        "name": "Citoplasma representado",
        "x": 77,
        "y": 48,
        "description": "Contém grânulos e componentes envolvidos na resposta imune inata."
      }
    ]
  },
  "170": {
    "label": "Linfócito esquemático",
    "description": "Vista didática: Modelo celular ampliado; não distingue subpopulações B, T ou NK por aparência.",
    "mapped": true,
    "points": [
      {
        "name": "Núcleo",
        "x": 49,
        "y": 47,
        "description": "Ocupa parte substancial do volume dos linfócitos típicos."
      },
      {
        "name": "Citoplasma periférico",
        "x": 67,
        "y": 65,
        "description": "Contém componentes necessários à função celular."
      },
      {
        "name": "Contorno celular representado",
        "x": 26,
        "y": 36,
        "description": "Delimita a célula; receptores específicos não estão visíveis."
      }
    ]
  },
  "171": {
    "label": "Monócito esquemático",
    "description": "Vista didática: Modelo celular ampliado com núcleo exposto; a rede de fundo é simbólica.",
    "mapped": true,
    "points": [
      {
        "name": "Núcleo reniforme",
        "x": 39,
        "y": 43,
        "description": "Forma nuclear típica, embora variável, dos monócitos."
      },
      {
        "name": "Citoplasma",
        "x": 67,
        "y": 48,
        "description": "Contém componentes associados à fagocitose e à resposta inflamatória."
      },
      {
        "name": "Contorno celular",
        "x": 20,
        "y": 47,
        "description": "Delimita a célula que pode migrar para tecidos e originar macrófagos em determinados contextos."
      }
    ]
  },
  "172": {
    "label": "Fagocitose em modelo conceitual",
    "description": "Vista didática: Representação de captura de uma partícula; não demonstra escala real ou identidade molecular do alvo.",
    "mapped": true,
    "points": [
      {
        "name": "Célula fagocítica simbolizada",
        "x": 55,
        "y": 29,
        "description": "Macrófagos podem reconhecer e internalizar partículas e microrganismos."
      },
      {
        "name": "Projeção celular representada",
        "x": 50,
        "y": 54,
        "description": "Pseudópodes podem envolver o material durante a fagocitose."
      },
      {
        "name": "Partícula-alvo simbolizada",
        "x": 37,
        "y": 63,
        "description": "Material em processo de captura; sua identidade não é determinada pela cor."
      }
    ]
  },
  "173": {
    "label": "Rede linfática regional — esquema",
    "description": "Vista conceitual da rede de vasos e linfonodos. O trajeto central superficial não representa o curso profundo real do ducto torácico.",
    "blocked": false,
    "mapped": true,
    "points": [
      {
        "name": "Vasos do membro superior",
        "x": 13,
        "y": 52,
        "description": "Transportam linfa dos tecidos do membro superior."
      },
      {
        "name": "Rede da parede torácica",
        "x": 31,
        "y": 39,
        "description": "A drenagem regional converge para coletores e linfonodos."
      },
      {
        "name": "Linfonodo ilustrado",
        "x": 29,
        "y": 55,
        "description": "Os linfonodos filtram a linfa e participam da resposta imune."
      }
    ],
    "ready": true
  },
  "174": {
    "label": "Capilar linfático inicial",
    "description": "Esquema vetorial didático original, sem escala. Corte esquemático de capilar em fundo cego. Abas de células endoteliais sobrepostas e filamentos de ancoragem são representados de forma ampliada.",
    "blocked": false,
    "mapped": true,
    "file": "07-circulacao-linfatica-02-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Fundo cego",
        "x": 19,
        "y": 49,
        "description": "Extremidade inicial do capilar linfático."
      },
      {
        "name": "Sobreposição endotelial",
        "x": 55,
        "y": 34,
        "description": "As abas endoteliais favorecem a entrada do líquido intersticial quando a pressão externa aumenta."
      },
      {
        "name": "Luz linfática",
        "x": 73,
        "y": 49,
        "description": "Compartimento que recebe líquido intersticial, agora denominado linfa."
      }
    ]
  },
  "175": {
    "label": "Coletor linfático com válvulas",
    "description": "Vista didática: Modelo longitudinal esquemático; a musculatura da parede vascular não está individualizada.",
    "mapped": true,
    "points": [
      {
        "name": "Válvula linfática superior representada",
        "x": 48,
        "y": 35,
        "description": "Limita o refluxo durante a propulsão da linfa."
      },
      {
        "name": "Segmento entre válvulas",
        "x": 44,
        "y": 55,
        "description": "O segmento funcional entre válvulas é denominado linfangion."
      },
      {
        "name": "Válvula linfática inferior representada",
        "x": 39,
        "y": 73,
        "description": "Contribui para o fluxo predominantemente unidirecional."
      }
    ]
  },
  "176": {
    "label": "Ducto torácico e ângulo venoso esquerdo",
    "description": "Esquema vetorial didático original, sem escala. Esquema localizado da confluência da jugular interna esquerda com a subclávia esquerda, com terminação típica do ducto torácico. A anatomia terminal apresenta variações.",
    "blocked": false,
    "mapped": true,
    "file": "07-circulacao-linfatica-04-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Veia jugular interna esquerda",
        "x": 69,
        "y": 20,
        "description": "Veia que drena principalmente estruturas da cabeça e pescoço."
      },
      {
        "name": "Ângulo venoso esquerdo",
        "x": 69,
        "y": 48,
        "description": "Confluência da jugular interna com a subclávia, próxima à desembocadura usual do ducto torácico."
      },
      {
        "name": "Ducto torácico",
        "x": 41,
        "y": 66,
        "description": "Transporta a linfa de grande parte do corpo até a circulação venosa."
      }
    ]
  },
  "177": {
    "label": "Fagocitose por macrófago",
    "description": "Esquema vetorial didático original, sem escala. Esquema conceitual de macrófago com pseudópodes envolvendo uma partícula e um fagossomo já internalizado.",
    "blocked": false,
    "mapped": true,
    "file": "08-resposta-imune-01-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Pseudópodes",
        "x": 75,
        "y": 41,
        "description": "Prolongamentos celulares que envolvem partículas durante a fagocitose."
      },
      {
        "name": "Partícula extracelular",
        "x": 80,
        "y": 50,
        "description": "Material a ser englobado pelo fagócito."
      },
      {
        "name": "Fagossomo",
        "x": 60,
        "y": 63,
        "description": "Compartimento intracelular que contém material fagocitado."
      }
    ]
  },
  "178": {
    "label": "Apresentação de antígeno em modelo conceitual",
    "description": "Vista didática: Identidades celulares simbolizadas, sem escala ou detalhes de receptores; a interação molecular não está desenhada.",
    "mapped": true,
    "points": [
      {
        "name": "Célula dendrítica simbolizada",
        "x": 30,
        "y": 45,
        "description": "Pode apresentar antígenos e fornecer sinais de ativação a linfócitos T."
      },
      {
        "name": "Linfócito T simbolizado",
        "x": 69,
        "y": 47,
        "description": "Reconhece complexos peptídeo-MHC por meio do receptor de célula T."
      },
      {
        "name": "Área de aproximação celular",
        "x": 51,
        "y": 51,
        "description": "A interação funcional envolve contato e sinais moleculares específicos, não individualizados nesta figura."
      }
    ]
  },
  "179": {
    "label": "Secreção de anticorpos em modelo conceitual",
    "description": "Vista didática: A célula simboliza um plasmócito; não demonstra sua morfologia histológica típica nem a via secretora.",
    "mapped": true,
    "points": [
      {
        "name": "Célula produtora simbolizada",
        "x": 43,
        "y": 60,
        "description": "Plasmócitos derivados de linfócitos B secretam imunoglobulinas."
      },
      {
        "name": "Núcleo simbolizado",
        "x": 48,
        "y": 45,
        "description": "Contém o material genético; a cromatina típica do plasmócito não está representada."
      },
      {
        "name": "Anticorpo simbolizado",
        "x": 31,
        "y": 18,
        "description": "Imunoglobulina capaz de reconhecer antígenos específicos."
      }
    ]
  },
  "180": {
    "label": "Linfócito T citotóxico e célula-alvo",
    "description": "Esquema vetorial didático original, sem escala. Representação de contato celular direto, com região de sinapse imunológica e grânulos citotóxicos na célula efetora. Não há conexão vascular entre as células.",
    "blocked": false,
    "mapped": true,
    "file": "08-resposta-imune-04-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Linfócito T citotóxico",
        "x": 29,
        "y": 47,
        "description": "Célula T CD8 efetora que reconhece antígenos apresentados em MHC I."
      },
      {
        "name": "Sinapse imunológica",
        "x": 50,
        "y": 50,
        "description": "Interface de contato entre o linfócito e a célula-alvo, associada ao reconhecimento e à ação efetora."
      },
      {
        "name": "Célula-alvo",
        "x": 76,
        "y": 51,
        "description": "Célula reconhecida pelo linfócito; pode sofrer morte celular programada."
      }
    ]
  },
  "181": {
    "label": "Útero, tubas e ovários",
    "description": "Vista didática: Modelo frontal simplificado; relações ligamentares e camadas histológicas não são individualizadas.",
    "mapped": true,
    "points": [
      {
        "name": "Corpo uterino",
        "x": 49,
        "y": 23,
        "description": "Porção superior do útero, onde se desenvolve a gestação."
      },
      {
        "name": "Tuba uterina representada",
        "x": 15,
        "y": 19,
        "description": "Conduz o oócito em direção à cavidade uterina."
      },
      {
        "name": "Ovário",
        "x": 82,
        "y": 39,
        "description": "Gônada responsável pela produção de oócitos e hormônios."
      }
    ]
  },
  "182": {
    "label": "Relações pélvicas femininas",
    "description": "Vista didática: Corte sagital esquemático; não individualiza ligamentos ou anexos.",
    "mapped": true,
    "points": [
      {
        "name": "Útero",
        "x": 46,
        "y": 28,
        "description": "Órgão muscular situado entre a bexiga e o reto."
      },
      {
        "name": "Bexiga urinária",
        "x": 40,
        "y": 50,
        "description": "Reservatório de urina anterior ao útero."
      },
      {
        "name": "Reto",
        "x": 70,
        "y": 50,
        "description": "Segmento distal do intestino grosso, posterior à vagina."
      }
    ]
  },
  "183": {
    "label": "Útero, bexiga e reto",
    "description": "Esquema vetorial didático original, sem escala. Vista sagital esquemática da pelve feminina adulta, com anterior à esquerda; útero entre bexiga e reto. A orientação uterina é variável.",
    "blocked": false,
    "mapped": true,
    "file": "01-anatomia-feminina-03-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Bexiga urinária",
        "x": 29,
        "y": 43,
        "description": "Reservatório urinário situado anteriormente ao útero."
      },
      {
        "name": "Útero",
        "x": 54,
        "y": 28,
        "description": "Órgão muscular situado entre a bexiga e o reto."
      },
      {
        "name": "Reto",
        "x": 74,
        "y": 57,
        "description": "Segmento distal do intestino grosso posterior ao útero e à vagina."
      }
    ]
  },
  "184": {
    "file": "01-anatomia-feminina-04-schematic.svg",
    "label": "Vulva — vista anatômica",
    "description": "Esquema anatômico vetorial original, sem escala. Representação médica frontal da genitália externa adulta, sem contexto sexual; formas e proporções variam entre indivíduos.",
    "ready": true,
    "mapped": true,
    "blocked": false,
    "points": [
      {
        "name": "Lábio maior",
        "x": 30,
        "y": 49,
        "description": "Prega externa de proteção do vestíbulo."
      },
      {
        "name": "Glande do clitóris",
        "x": 50,
        "y": 30,
        "description": "Porção externa do clitóris."
      },
      {
        "name": "Óstio externo da uretra",
        "x": 50,
        "y": 44,
        "description": "Abertura por onde a urina deixa o corpo."
      },
      {
        "name": "Óstio vaginal",
        "x": 50,
        "y": 59,
        "description": "Abertura da vagina no vestíbulo."
      }
    ]
  },
  "185": {
    "label": "Regiões macroscópicas do útero",
    "description": "Vista didática: Vista frontal aberta; cavidade ampliada para fins didáticos.",
    "mapped": true,
    "points": [
      {
        "name": "Fundo uterino",
        "x": 50,
        "y": 17,
        "description": "Porção superior do útero, acima da inserção das tubas."
      },
      {
        "name": "Cavidade uterina",
        "x": 50,
        "y": 36,
        "description": "Espaço revestido pelo endométrio."
      },
      {
        "name": "Colo uterino representado",
        "x": 56,
        "y": 61,
        "description": "Porção inferior que comunica a cavidade uterina com a vagina."
      }
    ]
  },
  "186": {
    "label": "Corte frontal uterino",
    "description": "Vista didática: Modelo macroscópico; não diferencia as fases do endométrio.",
    "mapped": true,
    "points": [
      {
        "name": "Parede muscular uterina",
        "x": 35,
        "y": 39,
        "description": "O miométrio é composto predominantemente por músculo liso."
      },
      {
        "name": "Cavidade uterina",
        "x": 48,
        "y": 31,
        "description": "Espaço interno do corpo uterino."
      },
      {
        "name": "Canal vaginal representado",
        "x": 50,
        "y": 81,
        "description": "Canal muscular que se comunica com o colo uterino."
      }
    ]
  },
  "187": {
    "label": "Parede e cavidade uterinas",
    "description": "Vista didática: Corte esquemático centrado no útero; os anexos são incompletos e as camadas não estão em escala.",
    "mapped": true,
    "points": [
      {
        "name": "Parede uterina",
        "x": 39,
        "y": 46,
        "description": "Contém o miométrio, responsável pelas contrações uterinas."
      },
      {
        "name": "Cavidade uterina",
        "x": 48,
        "y": 37,
        "description": "É revestida internamente pelo endométrio."
      },
      {
        "name": "Região do canal cervical",
        "x": 49,
        "y": 64,
        "description": "Permite comunicação entre a cavidade uterina e a vagina."
      }
    ]
  },
  "188": {
    "label": "Colo uterino e vagina em corte",
    "description": "O centro da ilustração permite estudar o colo e o canal vaginal. As tubas laterais são imprecisas: normalmente suas extremidades não se fundem aos ovários; os fórnices anterior e posterior não são distinguíveis neste plano.",
    "blocked": false,
    "mapped": true,
    "points": [
      {
        "name": "Canal cervical",
        "x": 50,
        "y": 58,
        "description": "Comunica a cavidade uterina com a vagina."
      },
      {
        "name": "Colo uterino",
        "x": 44,
        "y": 65,
        "description": "Porção inferior do útero que se projeta na vagina."
      },
      {
        "name": "Canal vaginal",
        "x": 50,
        "y": 82,
        "description": "Canal situado inferiormente ao colo uterino."
      }
    ],
    "ready": true
  },
  "189": {
    "label": "Tubas uterinas em vista frontal",
    "description": "Vista didática: Tubas destacadas em roxo; a cor é convencional e não identifica vasos.",
    "mapped": true,
    "points": [
      {
        "name": "Tuba uterina representada",
        "x": 15,
        "y": 20,
        "description": "Transporta o oócito e normalmente recebe o encontro dos gametas."
      },
      {
        "name": "Fímbrias representadas",
        "x": 90,
        "y": 39,
        "description": "Projeções que auxiliam a captação do oócito."
      },
      {
        "name": "Ovário",
        "x": 81,
        "y": 42,
        "description": "Libera o oócito na ovulação."
      }
    ]
  },
  "190": {
    "label": "Extremidade fimbriada da tuba",
    "description": "Vista didática: Modelo isolado; os segmentos proximais e o lúmen não são individualizados.",
    "mapped": true,
    "points": [
      {
        "name": "Segmento tubular",
        "x": 28,
        "y": 47,
        "description": "A musculatura e o epitélio ciliado contribuem para o transporte tubário."
      },
      {
        "name": "Região infundibular",
        "x": 73,
        "y": 42,
        "description": "Extremidade distal da tuba que se abre na cavidade peritoneal."
      },
      {
        "name": "Fímbrias",
        "x": 63,
        "y": 69,
        "description": "Projeções da extremidade infundibular que auxiliam na captação do oócito."
      }
    ]
  },
  "191": {
    "label": "Pregas internas em modelo tubário",
    "description": "Vista didática: Modelo ampliado simplificado; cílios, epitélio e camadas musculares não são distinguíveis.",
    "mapped": true,
    "points": [
      {
        "name": "Pregas mucosas representadas",
        "x": 43,
        "y": 51,
        "description": "A mucosa tubária forma pregas que variam conforme o segmento."
      },
      {
        "name": "Espaço luminal representado",
        "x": 50,
        "y": 27,
        "description": "Via interna de transporte do oócito e do embrião inicial."
      },
      {
        "name": "Parede tubular",
        "x": 78,
        "y": 34,
        "description": "Inclui tecido conjuntivo e musculatura lisa; as camadas não são individualizadas."
      }
    ]
  },
  "192": {
    "label": "Istmo e porção intramural da tuba",
    "description": "Esquema vetorial didático original, sem escala. Corte ampliado da junção uterotubária, mostrando continuidade da luz da tuba com a cavidade uterina. O istmo é mais estreito que a ampola.",
    "blocked": false,
    "mapped": true,
    "file": "03-tubas-uterinas-04-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Porção intramural",
        "x": 43,
        "y": 37,
        "description": "Segmento que atravessa a parede muscular do útero."
      },
      {
        "name": "Istmo tubário",
        "x": 60,
        "y": 30,
        "description": "Porção relativamente estreita da tuba próxima ao útero."
      },
      {
        "name": "Ampola",
        "x": 80,
        "y": 31,
        "description": "Porção mais dilatada da tuba, onde frequentemente ocorre a fecundação."
      }
    ]
  },
  "193": {
    "label": "Ovários e relações pélvicas",
    "description": "Vista didática: Vista frontal conceitual; vasos e ossos são contextuais, sem relações topográficas precisas.",
    "mapped": true,
    "points": [
      {
        "name": "Ovário representado",
        "x": 13,
        "y": 39,
        "description": "Contém folículos e exerce funções endócrinas e reprodutivas."
      },
      {
        "name": "Ovário contralateral",
        "x": 85,
        "y": 39,
        "description": "Gônada feminina situada na pelve."
      },
      {
        "name": "Fímbrias tubárias representadas",
        "x": 94,
        "y": 31,
        "description": "Auxiliam na captação do oócito liberado."
      }
    ]
  },
  "194": {
    "label": "Superfície ovariana vascularizada",
    "description": "Vista didática: Modelo externo estilizado; vasos não individualizados por origem e drenagem.",
    "mapped": true,
    "points": [
      {
        "name": "Superfície ovariana",
        "x": 75,
        "y": 44,
        "description": "Recobre a gônada; não permite identificar estágios foliculares."
      },
      {
        "name": "Ramo vascular vermelho",
        "x": 57,
        "y": 48,
        "description": "Simboliza o suprimento sanguíneo do ovário."
      },
      {
        "name": "Ramo vascular azul",
        "x": 59,
        "y": 62,
        "description": "Simboliza a drenagem venosa."
      }
    ]
  },
  "195": {
    "label": "Folículos ovarianos em modelo conceitual",
    "description": "Vista didática: Tamanhos ilustrativos; não demonstra antro nem critérios histológicos para classificar estágios.",
    "mapped": true,
    "points": [
      {
        "name": "Folículo menor simbolizado",
        "x": 26,
        "y": 39,
        "description": "Folículos abrigam oócitos em desenvolvimento."
      },
      {
        "name": "Folículo maior simbolizado",
        "x": 72,
        "y": 49,
        "description": "O crescimento folicular envolve mudanças celulares e estruturais."
      },
      {
        "name": "Estroma ovariano representado",
        "x": 49,
        "y": 40,
        "description": "Tecido conjuntivo de sustentação do ovário."
      }
    ]
  },
  "196": {
    "label": "Oócito e envoltórios foliculares",
    "description": "Vista didática: Ampliação esquemática; não permite classificar o estágio do folículo.",
    "mapped": true,
    "points": [
      {
        "name": "Oócito simbolizado",
        "x": 47,
        "y": 50,
        "description": "Célula germinativa feminina em desenvolvimento."
      },
      {
        "name": "Zona pelúcida representada",
        "x": 47,
        "y": 35,
        "description": "Envoltório glicoproteico que circunda o oócito."
      },
      {
        "name": "Células foliculares representadas",
        "x": 65,
        "y": 54,
        "description": "Células da granulosa participam do suporte e da função endócrina folicular."
      }
    ]
  },
  "197": {
    "label": "Pelve masculina em corte sagital",
    "description": "Vista didática: Modelo esquemático; ductos deferentes e vesículas seminais não são individualizados.",
    "mapped": true,
    "points": [
      {
        "name": "Próstata",
        "x": 49,
        "y": 47,
        "description": "Glândula situada inferiormente à bexiga, ao redor da uretra proximal."
      },
      {
        "name": "Testículo",
        "x": 30,
        "y": 77,
        "description": "Produz espermatozoides e hormônios androgênicos."
      },
      {
        "name": "Uretra peniana representada",
        "x": 19,
        "y": 66,
        "description": "Canal que conduz urina e, durante a ejaculação, sêmen."
      }
    ]
  },
  "198": {
    "file": "05-anatomia-masculina-02-schematic.svg",
    "label": "Testículos, epidídimos e ductos deferentes",
    "description": "Esquema anatômico vetorial original, sem escala. Vista esquemática bilateral dos testículos com epidídimos laterais e continuidade dos ductos deferentes a partir das caudas.",
    "ready": true,
    "mapped": true,
    "blocked": false,
    "points": [
      {
        "name": "Testículo",
        "x": 32,
        "y": 65,
        "description": "Produz espermatozoides e hormônios testiculares."
      },
      {
        "name": "Epidídimo",
        "x": 15,
        "y": 58,
        "description": "Participa da maturação e do armazenamento dos espermatozoides."
      },
      {
        "name": "Ducto deferente",
        "x": 18,
        "y": 29,
        "description": "Conduz espermatozoides a partir da cauda do epidídimo."
      }
    ]
  },
  "199": {
    "label": "Próstata e vesícula seminal",
    "description": "Esquema vetorial didático original, sem escala. Vista lateral esquemática, com anterior à esquerda. Uma vesícula seminal posterior à bexiga e um ducto deferente estão representados; as vesículas seminais e os ductos deferentes são pares.",
    "blocked": false,
    "mapped": true,
    "file": "05-anatomia-masculina-03-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Bexiga",
        "x": 42,
        "y": 36,
        "description": "Situa-se superiormente à próstata."
      },
      {
        "name": "Próstata",
        "x": 32,
        "y": 58,
        "description": "Glândula que envolve a uretra prostática e contribui para o líquido seminal."
      },
      {
        "name": "Vesícula seminal",
        "x": 74,
        "y": 38,
        "description": "Glândula posterior à bexiga; seu ducto une-se ao deferente para formar o ducto ejaculatório."
      }
    ]
  },
  "200": {
    "file": "05-anatomia-masculina-04-schematic.svg",
    "label": "Anatomia interna peniana — corte transversal",
    "description": "Esquema anatômico vetorial original, sem escala. Corte transversal esquemático do corpo peniano, com dois corpos cavernosos dorsais e corpo esponjoso ventral circundando a uretra.",
    "ready": true,
    "mapped": true,
    "blocked": false,
    "points": [
      {
        "name": "Corpo cavernoso",
        "x": 33,
        "y": 34,
        "description": "Um dos dois compartimentos eréteis dorsais."
      },
      {
        "name": "Corpo esponjoso",
        "x": 59,
        "y": 71,
        "description": "Tecido erétil ventral que circunda a uretra."
      },
      {
        "name": "Uretra esponjosa",
        "x": 50,
        "y": 70,
        "description": "Canal que atravessa o corpo esponjoso."
      }
    ]
  },
  "201": {
    "label": "Testículo em vista externa",
    "description": "Vista didática: Modelo estilizado; os segmentos do epidídimo e o ducto deferente não são individualizados com segurança.",
    "mapped": true,
    "points": [
      {
        "name": "Corpo testicular",
        "x": 43,
        "y": 64,
        "description": "Contém túbulos seminíferos e tecido intersticial."
      },
      {
        "name": "Superfície testicular",
        "x": 42,
        "y": 41,
        "description": "Revestimento externo do órgão; as túnicas não são individualizadas."
      },
      {
        "name": "Vasos superficiais representados",
        "x": 57,
        "y": 49,
        "description": "Simbolizam a circulação sanguínea do testículo."
      }
    ]
  },
  "202": {
    "label": "Lóbulos testiculares em corte",
    "description": "Vista didática: Modelo macroscópico estilizado; não demonstra a histologia nem o trajeto preciso da rede testicular.",
    "mapped": true,
    "points": [
      {
        "name": "Lóbulo testicular representado",
        "x": 33,
        "y": 43,
        "description": "Compartimento que abriga túbulos seminíferos."
      },
      {
        "name": "Tecido de separação representado",
        "x": 46,
        "y": 51,
        "description": "Os septos conjuntivos delimitam lóbulos testiculares."
      },
      {
        "name": "Envoltório testicular representado",
        "x": 71,
        "y": 80,
        "description": "A túnica albugínea é uma cápsula fibrosa de proteção."
      }
    ]
  },
  "203": {
    "label": "Túbulo seminífero e interstício",
    "description": "Esquema vetorial didático original, sem escala. Corte microscópico conceitual com epitélio germinativo estratificado, célula de Sertoli em azul e células intersticiais destacadas. Não é preparação histológica.",
    "blocked": false,
    "mapped": true,
    "file": "06-testiculos-03-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Epitélio germinativo",
        "x": 24,
        "y": 49,
        "description": "Contém células germinativas em diferentes estágios da espermatogênese."
      },
      {
        "name": "Célula de Sertoli",
        "x": 37,
        "y": 66,
        "description": "Célula de suporte que participa da nutrição e do desenvolvimento das células germinativas."
      },
      {
        "name": "Células de Leydig",
        "x": 85,
        "y": 54,
        "description": "Células intersticiais produtoras de testosterona."
      }
    ]
  },
  "204": {
    "label": "Rede testicular e ductos eferentes",
    "description": "Esquema vetorial didático original, sem escala. Corte conceitual do testículo com túbulos seminíferos convergindo para a região mediastinal, rede testicular e ductos eferentes chegando à cabeça do epidídimo.",
    "blocked": false,
    "mapped": true,
    "file": "06-testiculos-04-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Túbulos seminíferos",
        "x": 33,
        "y": 54,
        "description": "Locais da espermatogênese; drenam por túbulos retos em direção à rede testicular."
      },
      {
        "name": "Rede testicular",
        "x": 55,
        "y": 49,
        "description": "Rede de canais do mediastino testicular que recebe o conteúdo dos túbulos retos."
      },
      {
        "name": "Ductos eferentes",
        "x": 67,
        "y": 32,
        "description": "Conectam a rede testicular à cabeça do epidídimo."
      }
    ]
  },
  "205": {
    "label": "Próstata e colo vesical",
    "description": "Vista didática: Modelo frontal simplificado; não identifica zonas prostáticas.",
    "mapped": true,
    "points": [
      {
        "name": "Bexiga urinária",
        "x": 51,
        "y": 34,
        "description": "Armazena urina acima da próstata."
      },
      {
        "name": "Próstata representada",
        "x": 35,
        "y": 67,
        "description": "Produz parte do líquido seminal."
      },
      {
        "name": "Uretra prostática representada",
        "x": 49,
        "y": 68,
        "description": "Segmento uretral que atravessa a próstata."
      }
    ]
  },
  "206": {
    "label": "Próstata e relações posteriores",
    "description": "Vista didática: Corte esquemático; não individualiza zonas glandulares, ductos ejaculatórios ou esfíncteres.",
    "mapped": true,
    "points": [
      {
        "name": "Bexiga urinária",
        "x": 45,
        "y": 30,
        "description": "Reservatório de urina superior à próstata."
      },
      {
        "name": "Próstata representada",
        "x": 54,
        "y": 60,
        "description": "Glândula que circunda a porção proximal da uretra."
      },
      {
        "name": "Reto representado",
        "x": 74,
        "y": 56,
        "description": "Segmento intestinal posterior à próstata."
      }
    ]
  },
  "207": {
    "label": "Próstata e uretra em corte frontal",
    "description": "Vista esquemática da próstata inferior à bexiga e da passagem uretral. Não é corte axial nem demonstra as zonas prostáticas; as aberturas vesicais adicionais são artefatos da ilustração.",
    "blocked": false,
    "mapped": true,
    "points": [
      {
        "name": "Bexiga",
        "x": 50,
        "y": 30,
        "description": "Reservatório de urina superior à próstata."
      },
      {
        "name": "Próstata",
        "x": 35,
        "y": 69,
        "description": "Glândula que circunda a porção prostática da uretra."
      },
      {
        "name": "Uretra prostática",
        "x": 50,
        "y": 75,
        "description": "Canal uretral que atravessa a próstata."
      }
    ],
    "ready": true
  },
  "208": {
    "label": "Glândulas prostáticas e estroma",
    "description": "Esquema vetorial didático original, sem escala. Modelo microscópico de glândulas túbulo-alveolares, luzes secretoras e ducto de drenagem imersos em estroma fibromuscular. Cores são ilustrativas.",
    "blocked": false,
    "mapped": true,
    "file": "07-prostata-04-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Epitélio glandular",
        "x": 30,
        "y": 20,
        "description": "Células secretoras que produzem componentes do líquido prostático."
      },
      {
        "name": "Luz glandular",
        "x": 67,
        "y": 29,
        "description": "Compartimento que recebe secreções do epitélio glandular."
      },
      {
        "name": "Estroma fibromuscular",
        "x": 18,
        "y": 51,
        "description": "Tecido conjuntivo e músculo liso entre glândulas e ductos."
      }
    ]
  },
  "209": {
    "label": "Zigoto em estágio pronuclear",
    "description": "Vista didática: Modelo conceitual; não demonstra corpúsculos polares ou origem parental de cada pronúcleo.",
    "mapped": true,
    "points": [
      {
        "name": "Pronúcleo simbolizado",
        "x": 38,
        "y": 45,
        "description": "Contém material genético haploide de um dos gametas antes da primeira divisão."
      },
      {
        "name": "Segundo pronúcleo simbolizado",
        "x": 60,
        "y": 50,
        "description": "Contém material genético do outro gameta; a imagem não distingue a origem parental."
      },
      {
        "name": "Citoplasma do zigoto",
        "x": 49,
        "y": 67,
        "description": "Ambiente celular que sustenta os eventos iniciais do desenvolvimento."
      }
    ]
  },
  "210": {
    "label": "Embrião em clivagem: quatro blastômeros",
    "description": "Esquema vetorial didático original, sem escala. Esquema de estágio de quatro células dentro da zona pelúcida intacta; o desenvolvimento real apresenta variabilidade de forma e sincronia.",
    "blocked": false,
    "mapped": true,
    "file": "08-desenvolvimento-inicial-02-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Zona pelúcida",
        "x": 50,
        "y": 13,
        "description": "Envoltório glicoproteico que circunda o embrião nos estágios iniciais."
      },
      {
        "name": "Blastômero",
        "x": 38,
        "y": 38,
        "description": "Célula originada por divisão mitótica do zigoto durante a clivagem."
      },
      {
        "name": "Interface entre blastômeros",
        "x": 50,
        "y": 60,
        "description": "Contato entre células embrionárias em um estágio inicial anterior à formação do blastocisto."
      }
    ]
  },
  "211": {
    "label": "Blastocisto e massa celular interna",
    "description": "Esquema vetorial didático original, sem escala. Corte conceitual de blastocisto com trofectoderma periférico, cavidade blastocística e massa celular interna aderida ao polo embrionário.",
    "blocked": false,
    "mapped": true,
    "file": "08-desenvolvimento-inicial-03-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Massa celular interna",
        "x": 50,
        "y": 30,
        "description": "Grupo celular que dá origem ao embrião propriamente dito e a algumas estruturas extraembrionárias."
      },
      {
        "name": "Trofectoderma",
        "x": 81,
        "y": 50,
        "description": "Camada celular externa que contribui para o componente fetal da placenta."
      },
      {
        "name": "Cavidade blastocística",
        "x": 50,
        "y": 65,
        "description": "Espaço preenchido por líquido no interior do blastocisto."
      }
    ]
  },
  "212": {
    "label": "Implantação inicial no endométrio",
    "description": "Esquema vetorial didático original, sem escala. Blastocisto com polo embrionário orientado para a mucosa uterina; região trofoblástica em contato e início de invasão do endométrio. A progressão temporal não está em escala.",
    "blocked": false,
    "mapped": true,
    "file": "08-desenvolvimento-inicial-04-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Blastocisto",
        "x": 50,
        "y": 35,
        "description": "Estágio embrionário que pode aderir ao endométrio após sair da zona pelúcida."
      },
      {
        "name": "Região trofoblástica de implantação",
        "x": 43,
        "y": 60,
        "description": "Tecido derivado do trofectoderma que participa da adesão e invasão inicial da mucosa."
      },
      {
        "name": "Endométrio",
        "x": 76,
        "y": 74,
        "description": "Mucosa uterina que recebe o embrião durante a implantação."
      }
    ]
  },
  "213": {
    "label": "Camadas da pele com pelo",
    "description": "Vista didática: Corte esquemático sem escala; os anexos menores não são individualizados.",
    "mapped": true,
    "points": [
      {
        "name": "Epiderme",
        "x": 43,
        "y": 39,
        "description": "Epitélio estratificado pavimentoso queratinizado que atua como barreira."
      },
      {
        "name": "Derme",
        "x": 45,
        "y": 58,
        "description": "Tecido conjuntivo que sustenta a epiderme e abriga vasos e anexos."
      },
      {
        "name": "Hipoderme",
        "x": 39,
        "y": 82,
        "description": "Tecido subcutâneo rico em gordura, com funções de proteção e isolamento."
      }
    ]
  },
  "214": {
    "label": "Epiderme e junção dermoepidérmica",
    "description": "Vista didática: Modelo de camadas; não distingue todos os estratos epidérmicos nem identifica o tipo de glândula.",
    "mapped": true,
    "points": [
      {
        "name": "Camada superficial queratinizada",
        "x": 36,
        "y": 22,
        "description": "O estrato córneo reduz a perda de água e protege contra agentes externos."
      },
      {
        "name": "Epiderme representada",
        "x": 43,
        "y": 32,
        "description": "Contém principalmente queratinócitos em diferentes estágios de diferenciação."
      },
      {
        "name": "Junção dermoepidérmica",
        "x": 49,
        "y": 38,
        "description": "Interface ondulada que contribui para a adesão entre epiderme e derme."
      }
    ]
  },
  "215": {
    "label": "Junção dermoepidérmica — esquema",
    "description": "Corte estilizado da pele com limite ondulado entre epiderme e derme. Espessuras e anexos são ilustrativos; não é uma preparação histológica.",
    "blocked": false,
    "mapped": true,
    "points": [
      {
        "name": "Epiderme",
        "x": 32,
        "y": 28,
        "description": "Camada epitelial superficial protetora."
      },
      {
        "name": "Junção dermoepidérmica",
        "x": 46,
        "y": 42,
        "description": "Interface entre epiderme e derme; a camada basal acompanha o limite."
      },
      {
        "name": "Derme subjacente",
        "x": 33,
        "y": 50,
        "description": "Tecido conjuntivo que sustenta a epiderme."
      }
    ],
    "ready": true
  },
  "216": {
    "label": "Camada córnea e epiderme — esquema",
    "description": "Vista didática das camadas superficiais e tecido de suporte. Células e anexos estão ampliados e não permitem diferenciar todos os estratos.",
    "blocked": false,
    "mapped": true,
    "points": [
      {
        "name": "Camada córnea",
        "x": 40,
        "y": 20,
        "description": "Camada superficial formada principalmente por corneócitos."
      },
      {
        "name": "Epiderme subjacente",
        "x": 30,
        "y": 27,
        "description": "Contém queratinócitos em diferentes estágios de diferenciação."
      },
      {
        "name": "Derme",
        "x": 32,
        "y": 55,
        "description": "Tecido conjuntivo abaixo da epiderme."
      }
    ],
    "ready": true
  },
  "217": {
    "label": "Derme e anexos cutâneos",
    "description": "Vista didática: Corte estilizado; não permite diferenciar todos os tipos de receptores e glândulas.",
    "mapped": true,
    "points": [
      {
        "name": "Papila dérmica representada",
        "x": 41,
        "y": 31,
        "description": "Projeção do tecido conjuntivo em direção à epiderme."
      },
      {
        "name": "Tecido conjuntivo dérmico",
        "x": 31,
        "y": 46,
        "description": "Sustenta a pele e contém matriz extracelular, vasos e nervos."
      },
      {
        "name": "Folículo piloso representado",
        "x": 55,
        "y": 59,
        "description": "Invaginação epitelial que abriga a raiz do pelo."
      }
    ]
  },
  "218": {
    "label": "Rede vascular dérmica",
    "description": "Vista didática: A vascularização é esquemática e as cores não identificam vasos específicos.",
    "mapped": true,
    "points": [
      {
        "name": "Vaso arterial simbolizado",
        "x": 36,
        "y": 60,
        "description": "Contribui para a perfusão da derme e nutrição indireta da epiderme avascular."
      },
      {
        "name": "Vaso venoso simbolizado",
        "x": 67,
        "y": 64,
        "description": "Participa do retorno sanguíneo e da regulação térmica."
      },
      {
        "name": "Região papilar da derme",
        "x": 24,
        "y": 32,
        "description": "A derme superficial contém pequenos vasos que nutrem tecidos adjacentes."
      }
    ]
  },
  "219": {
    "label": "Fibras do tecido conjuntivo dérmico",
    "description": "Vista didática: Feixes ampliados simbolicamente; não diferencia colágeno de elastina por aparência.",
    "mapped": true,
    "points": [
      {
        "name": "Feixe fibroso representado",
        "x": 32,
        "y": 48,
        "description": "O colágeno dérmico contribui para resistência à tração."
      },
      {
        "name": "Feixe fibroso oblíquo",
        "x": 61,
        "y": 53,
        "description": "A disposição irregular dos feixes ajuda a resistir a forças em várias direções."
      },
      {
        "name": "Matriz conjuntiva representada",
        "x": 58,
        "y": 42,
        "description": "A matriz extracelular fornece suporte estrutural às células dérmicas."
      }
    ]
  },
  "220": {
    "label": "Derme, folículo e glândulas",
    "description": "Vista didática: Corte esquemático; os trajetos vasculares e glandulares são simplificados.",
    "mapped": true,
    "points": [
      {
        "name": "Derme",
        "x": 48,
        "y": 63,
        "description": "Abriga anexos, vasos e terminações nervosas."
      },
      {
        "name": "Glândula sebácea representada",
        "x": 44,
        "y": 54,
        "description": "Produz sebo, geralmente liberado no folículo piloso."
      },
      {
        "name": "Porção secretora sudorípara representada",
        "x": 16,
        "y": 62,
        "description": "A porção enovelada de uma glândula sudorípara produz suor."
      }
    ]
  },
  "221": {
    "label": "Hipoderme em corte da pele",
    "description": "Vista didática: Modelo de camadas sem escala; não individualiza vasos pelo nome.",
    "mapped": true,
    "points": [
      {
        "name": "Tecido adiposo subcutâneo",
        "x": 49,
        "y": 72,
        "description": "Armazena energia e contribui para isolamento térmico."
      },
      {
        "name": "Região dérmica",
        "x": 52,
        "y": 49,
        "description": "Camada conjuntiva situada acima da hipoderme."
      },
      {
        "name": "Vaso subcutâneo representado",
        "x": 24,
        "y": 72,
        "description": "A hipoderme contém vasos que participam da circulação cutânea."
      }
    ]
  },
  "222": {
    "label": "Lóbulos adiposos subcutâneos",
    "description": "Vista didática: Modelo ampliado; células individuais não são distinguíveis.",
    "mapped": true,
    "points": [
      {
        "name": "Lóbulo adiposo representado",
        "x": 24,
        "y": 42,
        "description": "Agrupamento de adipócitos que armazena lipídios."
      },
      {
        "name": "Septo conjuntivo representado",
        "x": 44,
        "y": 41,
        "description": "Separa compartimentos adiposos e fornece sustentação."
      },
      {
        "name": "Lóbulo adiposo adjacente",
        "x": 70,
        "y": 60,
        "description": "O tecido adiposo também contribui para amortecimento mecânico."
      }
    ]
  },
  "223": {
    "label": "Organização do tecido adiposo",
    "description": "Vista didática: Representação conceitual de unidades adiposas; não identifica membranas ou núcleos celulares.",
    "mapped": true,
    "points": [
      {
        "name": "Unidade adiposa simbolizada",
        "x": 42,
        "y": 35,
        "description": "O tecido adiposo branco armazena triglicerídeos."
      },
      {
        "name": "Tecido conjuntivo entre unidades",
        "x": 54,
        "y": 44,
        "description": "A rede de sustentação organiza o tecido e abriga vasos."
      },
      {
        "name": "Vaso azul simbolizado",
        "x": 77,
        "y": 43,
        "description": "Representa a circulação que irriga e drena o tecido adiposo."
      }
    ]
  },
  "224": {
    "label": "Relação entre derme e hipoderme",
    "description": "Vista didática: Corte estilizado; a camada profunda não permite identificar uma fáscia ou músculo específico.",
    "mapped": true,
    "points": [
      {
        "name": "Hipoderme",
        "x": 48,
        "y": 69,
        "description": "Camada subcutânea rica em tecido adiposo."
      },
      {
        "name": "Derme",
        "x": 54,
        "y": 51,
        "description": "Tecido conjuntivo que sustenta a epiderme."
      },
      {
        "name": "Rede vascular profunda representada",
        "x": 33,
        "y": 60,
        "description": "Vasos na região de transição participam da perfusão cutânea."
      }
    ]
  },
  "225": {
    "label": "Folículo e haste pilosa",
    "description": "Vista didática: Modelo longitudinal; não distingue as bainhas microscópicas do folículo.",
    "mapped": true,
    "points": [
      {
        "name": "Haste do pelo",
        "x": 55,
        "y": 18,
        "description": "Porção queratinizada que emerge acima da superfície cutânea."
      },
      {
        "name": "Raiz do pelo",
        "x": 40,
        "y": 57,
        "description": "Porção situada dentro do folículo."
      },
      {
        "name": "Bulbo piloso representado",
        "x": 36,
        "y": 69,
        "description": "Região dilatada inferior associada à formação do pelo."
      }
    ]
  },
  "226": {
    "label": "Bulbo e raiz pilosa",
    "description": "Vista didática: Modelo ampliado; a vascularização do bulbo é estilizada e não mostra a microanatomia da matriz.",
    "mapped": true,
    "points": [
      {
        "name": "Haste pilosa",
        "x": 53,
        "y": 23,
        "description": "Estrutura queratinizada que se projeta acima da pele."
      },
      {
        "name": "Bulbo piloso representado",
        "x": 43,
        "y": 66,
        "description": "Contém a região de crescimento do pelo."
      },
      {
        "name": "Parede folicular representada",
        "x": 53,
        "y": 63,
        "description": "Envoltório epitelial e conjuntivo que circunda a raiz."
      }
    ]
  },
  "227": {
    "label": "Folículo piloso em corte",
    "description": "Vista didática: As camadas e os anexos são estilizados; não diferencia bainhas internas e externas.",
    "mapped": true,
    "points": [
      {
        "name": "Raiz pilosa",
        "x": 42,
        "y": 55,
        "description": "Porção do pelo localizada no interior do folículo."
      },
      {
        "name": "Bulbo piloso",
        "x": 38,
        "y": 67,
        "description": "Extremidade inferior dilatada relacionada à formação da haste."
      },
      {
        "name": "Papila dérmica representada",
        "x": 37,
        "y": 74,
        "description": "Projeção conjuntiva na base do bulbo que participa da regulação do crescimento."
      }
    ]
  },
  "228": {
    "label": "Folículo piloso e glândula sebácea",
    "description": "Vista didática da unidade pilossebácea. A inserção do feixe muscular vermelho é incorreta nesta arte e não deve ser usada para localizar o músculo eretor.",
    "blocked": false,
    "mapped": true,
    "points": [
      {
        "name": "Haste do pelo",
        "x": 48,
        "y": 26,
        "description": "Porção do pelo que emerge da superfície."
      },
      {
        "name": "Folículo piloso",
        "x": 40,
        "y": 68,
        "description": "Estrutura epitelial que envolve a raiz do pelo."
      },
      {
        "name": "Glândula sebácea",
        "x": 27,
        "y": 51,
        "description": "Produz sebo e geralmente desemboca no folículo."
      }
    ],
    "ready": true
  },
  "229": {
    "label": "Superfície da unha",
    "description": "Vista didática: Apenas a superfície ungueal é interpretável; o recorte inferior não representa a anatomia profunda do dedo.",
    "mapped": true,
    "points": [
      {
        "name": "Lâmina ungueal",
        "x": 48,
        "y": 27,
        "description": "Placa de queratina rígida que protege a extremidade do dedo."
      },
      {
        "name": "Lúnula representada",
        "x": 49,
        "y": 43,
        "description": "Região esbranquiçada proximal associada à porção visível da matriz."
      },
      {
        "name": "Prega lateral da unha",
        "x": 68,
        "y": 29,
        "description": "Pele que delimita lateralmente a lâmina ungueal."
      }
    ]
  },
  "230": {
    "label": "Lâmina ungueal e tecidos adjacentes",
    "description": "Vista simplificada da unha e do tecido abaixo dela. Não individualiza a matriz ungueal nem a falange; a orientação do corte não é longitudinal anatômica precisa.",
    "blocked": false,
    "mapped": true,
    "points": [
      {
        "name": "Lâmina ungueal",
        "x": 49,
        "y": 35,
        "description": "Estrutura queratinizada que recobre o leito ungueal."
      },
      {
        "name": "Região do leito ungueal",
        "x": 32,
        "y": 51,
        "description": "Tecido situado sob a lâmina; a matriz não é demonstrada."
      },
      {
        "name": "Pele periungueal",
        "x": 71,
        "y": 44,
        "description": "Pele que delimita e protege a unidade ungueal."
      }
    ],
    "ready": true
  },
  "231": {
    "label": "Lâmina ungueal em vista oblíqua",
    "description": "Vista didática: Modelo de superfície e borda; não individualiza matriz, leito profundo ou falange.",
    "mapped": true,
    "points": [
      {
        "name": "Lâmina ungueal",
        "x": 48,
        "y": 32,
        "description": "Estrutura queratinizada que protege a extremidade digital."
      },
      {
        "name": "Borda livre representada",
        "x": 26,
        "y": 43,
        "description": "Extremidade distal da lâmina que ultrapassa o leito ungueal."
      },
      {
        "name": "Prega lateral representada",
        "x": 68,
        "y": 42,
        "description": "Pele adjacente que delimita e protege a margem da unha."
      }
    ]
  },
  "232": {
    "label": "Unha em vista dorsal",
    "description": "Vista didática: Modelo externo; matriz e leito não estão expostos.",
    "mapped": true,
    "points": [
      {
        "name": "Lâmina ungueal",
        "x": 51,
        "y": 37,
        "description": "Placa rígida constituída principalmente por queratina."
      },
      {
        "name": "Lúnula",
        "x": 36,
        "y": 49,
        "description": "Área clara proximal da lâmina, de visibilidade variável."
      },
      {
        "name": "Prega proximal",
        "x": 40,
        "y": 58,
        "description": "Pele que recobre a região proximal da unha e protege a matriz."
      }
    ]
  },
  "233": {
    "label": "Glândulas associadas ao folículo",
    "description": "Vista didática: Modelo de unidades glandulares; a desembocadura e o tipo celular não estão detalhados.",
    "mapped": true,
    "points": [
      {
        "name": "Glândula sebácea simbolizada",
        "x": 30,
        "y": 50,
        "description": "Produz sebo que lubrifica a pele e o pelo."
      },
      {
        "name": "Glândula lobulada representada",
        "x": 49,
        "y": 54,
        "description": "O aspecto lobulado é compatível com representação esquemática de glândula sebácea."
      },
      {
        "name": "Folículo piloso",
        "x": 38,
        "y": 58,
        "description": "Estrutura cutânea à qual se associam frequentemente glândulas sebáceas."
      }
    ]
  },
  "234": {
    "label": "Glândula écrina e ducto — esquema",
    "description": "Representação ampliada da porção enovelada e do ducto. O prolongamento acima da pele é recurso esquemático incorreto para a anatomia normal: o ducto termina em um poro na superfície.",
    "blocked": false,
    "mapped": true,
    "points": [
      {
        "name": "Porção secretora enovelada",
        "x": 47,
        "y": 66,
        "description": "Produz suor na derme profunda ou no tecido subcutâneo."
      },
      {
        "name": "Ducto sudoríparo",
        "x": 46,
        "y": 44,
        "description": "Conduz suor em direção à superfície."
      },
      {
        "name": "Superfície da pele",
        "x": 59,
        "y": 30,
        "description": "Local de abertura do poro sudoríparo normal."
      }
    ],
    "ready": true
  },
  "235": {
    "label": "Glândula apócrina e folículo piloso",
    "description": "Esquema vetorial didático original, sem escala. Corte da pele com glândula tubular enovelada na região profunda, ligada ao folículo por um ducto. A unidade não se confunde com a glândula sebácea.",
    "blocked": false,
    "mapped": true,
    "file": "06-glandulas-03-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Porção secretora apócrina",
        "x": 74,
        "y": 70,
        "description": "Glândula sudorípara profunda, presente em regiões específicas do corpo."
      },
      {
        "name": "Ducto apócrino",
        "x": 61,
        "y": 35,
        "description": "Conduz a secreção até o folículo piloso."
      },
      {
        "name": "Folículo piloso",
        "x": 46,
        "y": 53,
        "description": "Estrutura que envolve a raiz do pelo."
      }
    ]
  },
  "236": {
    "label": "Unidade pilossebácea em modelo conceitual",
    "description": "Vista didática: Glândula desproporcional e estilizada; não individualiza ácinos ou ducto histológico.",
    "mapped": true,
    "points": [
      {
        "name": "Glândula sebácea simbolizada",
        "x": 31,
        "y": 56,
        "description": "Produz secreção lipídica que contribui para a lubrificação cutânea."
      },
      {
        "name": "Raiz do pelo",
        "x": 46,
        "y": 61,
        "description": "Parte do pelo que se encontra no interior da pele."
      },
      {
        "name": "Parede do folículo",
        "x": 48,
        "y": 80,
        "description": "Envolve a raiz e integra a unidade pilossebácea."
      }
    ]
  },
  "237": {
    "label": "Receptores cutâneos em modelo conceitual",
    "description": "Vista didática: Símbolos ampliados sem escala; profundidade e forma não permitem classificar com segurança os tipos específicos de corpúsculos.",
    "mapped": true,
    "points": [
      {
        "name": "Receptor encapsulado simbolizado",
        "x": 33,
        "y": 43,
        "description": "Receptores mecanossensoriais podem possuir envoltórios especializados."
      },
      {
        "name": "Segundo receptor encapsulado simbolizado",
        "x": 53,
        "y": 44,
        "description": "Diferentes mecanorreceptores respondem a padrões distintos de deformação."
      },
      {
        "name": "Ramificação nervosa simbolizada",
        "x": 69,
        "y": 49,
        "description": "Terminações nervosas cutâneas participam da percepção sensorial."
      }
    ]
  },
  "238": {
    "label": "Corpúsculo de Meissner",
    "description": "Esquema vetorial didático original, sem escala. Ampliação didática da papila dérmica, com receptor oval superficial abaixo da epiderme e fibra aferente que chega pela derme.",
    "blocked": false,
    "mapped": true,
    "file": "07-receptores-02-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Corpúsculo de Meissner",
        "x": 37,
        "y": 28,
        "description": "Mecanorreceptor sensível ao toque leve e a vibrações de baixa frequência."
      },
      {
        "name": "Papila dérmica",
        "x": 37,
        "y": 43,
        "description": "Projeção do tecido conjuntivo da derme em direção à epiderme."
      },
      {
        "name": "Fibra aferente",
        "x": 47,
        "y": 67,
        "description": "Conduz sinais sensoriais em direção ao sistema nervoso."
      }
    ]
  },
  "239": {
    "label": "Corpúsculo de Pacini ampliado",
    "description": "Representação conceitual das lamelas e do axônio do receptor. A posição superficial e o tamanho nesta figura não correspondem à localização normal, predominantemente profunda.",
    "blocked": false,
    "mapped": true,
    "points": [
      {
        "name": "Lamelas concêntricas",
        "x": 62,
        "y": 35,
        "description": "Camadas que envolvem o receptor e participam de sua resposta mecânica."
      },
      {
        "name": "Região central do receptor",
        "x": 50,
        "y": 35,
        "description": "Contém a terminação nervosa sensorial."
      },
      {
        "name": "Fibra nervosa",
        "x": 35,
        "y": 72,
        "description": "Conduz sinais de pressão e vibração ao sistema nervoso."
      }
    ],
    "ready": true
  },
  "240": {
    "label": "Complexo célula de Merkel e terminação nervosa",
    "description": "Esquema vetorial didático original, sem escala. Ampliação esquemática da junção dermoepidérmica. Uma célula especializada na camada basal faz contato com a terminação sensorial.",
    "blocked": false,
    "mapped": true,
    "file": "07-receptores-04-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Célula de Merkel",
        "x": 45.5,
        "y": 47,
        "description": "Célula mecanossensível associada à percepção de pressão leve sustentada."
      },
      {
        "name": "Disco sensorial",
        "x": 45.5,
        "y": 53.5,
        "description": "Terminação nervosa que forma o complexo com a célula de Merkel."
      },
      {
        "name": "Fibra aferente",
        "x": 60,
        "y": 70,
        "description": "Transmite a informação tátil."
      }
    ]
  },
  "241": {
    "label": "Ferida superficial e hemostasia inicial",
    "description": "Esquema vetorial didático original, sem escala. Corte didático não gráfico de lesão superficial que alcança a derme, com coágulo localizado no defeito e margens preservadas. Representa a fase inicial da cicatrização, sem escala temporal.",
    "blocked": false,
    "mapped": true,
    "file": "08-cicatrizacao-01-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Coágulo inicial",
        "x": 50,
        "y": 39,
        "description": "Plaquetas e fibrina contribuem para a hemostasia e formam uma matriz provisória."
      },
      {
        "name": "Margem epidérmica",
        "x": 37,
        "y": 23,
        "description": "Epitélio adjacente à lesão, que participa da reepitelização."
      },
      {
        "name": "Derme",
        "x": 69,
        "y": 54,
        "description": "Tecido conjuntivo que participa da resposta inflamatória e do reparo."
      }
    ]
  },
  "242": {
    "label": "Inflamação em ferida cutânea",
    "description": "Vista didática: Modelo conceitual; a identidade das células e a fase exata não podem ser determinadas pela aparência.",
    "mapped": true,
    "points": [
      {
        "name": "Área de lesão representada",
        "x": 47,
        "y": 35,
        "description": "A interrupção da barreira cutânea desencadeia respostas de reparo."
      },
      {
        "name": "Células inflamatórias simbolizadas",
        "x": 30,
        "y": 52,
        "description": "Leucócitos participam da resposta inflamatória e remoção de detritos."
      },
      {
        "name": "Vaso sanguíneo representado",
        "x": 35,
        "y": 67,
        "description": "A circulação local contribui para o recrutamento celular e suprimento de nutrientes."
      }
    ]
  },
  "243": {
    "label": "Reparo tecidual vascularizado",
    "description": "Vista didática: Modelo conceitual; não demonstra em escala a angiogênese, os fibroblastos ou o estágio exato de reepitelização.",
    "mapped": true,
    "points": [
      {
        "name": "Tecido de reparo simbolizado",
        "x": 50,
        "y": 48,
        "description": "O tecido de granulação envolve matriz extracelular, fibroblastos e novos vasos."
      },
      {
        "name": "Rede vascular representada",
        "x": 52,
        "y": 66,
        "description": "A angiogênese contribui para fornecer oxigênio e nutrientes ao tecido em reparação."
      },
      {
        "name": "Cobertura epitelial representada",
        "x": 50,
        "y": 27,
        "description": "A reepitelização restaura progressivamente a barreira cutânea."
      }
    ]
  },
  "244": {
    "label": "Cicatriz cutânea em vista superficial",
    "description": "Vista didática: Modelo de superfície; não permite determinar o tipo de cicatriz ou a organização microscópica do colágeno.",
    "mapped": true,
    "points": [
      {
        "name": "Região cicatricial",
        "x": 51,
        "y": 40,
        "description": "O tecido cicatricial resulta da deposição e remodelamento da matriz durante o reparo."
      },
      {
        "name": "Pele adjacente",
        "x": 70,
        "y": 48,
        "description": "A pele ao redor fornece contexto para observar a alteração superficial."
      },
      {
        "name": "Vasos profundos simbolizados",
        "x": 64,
        "y": 69,
        "description": "A circulação cutânea fornece nutrientes aos tecidos; a vascularização da cicatriz não é individualizada."
      }
    ]
  },
  "245": {
    "label": "Globo ocular em vista externa",
    "description": "Vista didática: Modelo estilizado; os músculos extrínsecos não apresentam origens e inserções suficientemente precisas para identificação individual.",
    "mapped": true,
    "points": [
      {
        "name": "Íris",
        "x": 30,
        "y": 44,
        "description": "Estrutura pigmentada que regula o diâmetro da pupila."
      },
      {
        "name": "Pupila",
        "x": 24,
        "y": 49,
        "description": "Abertura central da íris pela qual a luz entra no olho."
      },
      {
        "name": "Esclera",
        "x": 39,
        "y": 49,
        "description": "Túnica fibrosa externa que protege o globo ocular."
      }
    ]
  },
  "246": {
    "label": "Globo ocular em corte",
    "description": "Vista didática: Corte esquemático com exposição da retina; as túnicas e os meios transparentes não estão em escala.",
    "mapped": true,
    "points": [
      {
        "name": "Cristalino",
        "x": 30,
        "y": 48,
        "description": "Lente transparente que contribui para a focalização da luz na retina."
      },
      {
        "name": "Superfície retiniana representada",
        "x": 65,
        "y": 37,
        "description": "Contém circuitos neurais e fotorreceptores que participam da transdução luminosa."
      },
      {
        "name": "Nervo óptico representado",
        "x": 88,
        "y": 59,
        "description": "Conduz sinais provenientes dos axônios das células ganglionares da retina."
      }
    ]
  },
  "247": {
    "label": "Segmento anterior ocular — vista esquemática",
    "description": "Vista didática do globo ocular com perspectiva anterior estilizada. A posição e as relações entre íris e cristalino não estão em um plano anatômico fiel; a câmara anterior não é delimitada.",
    "blocked": false,
    "mapped": true,
    "points": [
      {
        "name": "Córnea",
        "x": 12,
        "y": 49,
        "description": "Superfície transparente anterior que refrata a luz."
      },
      {
        "name": "Íris representada",
        "x": 30,
        "y": 52,
        "description": "Diafragma pigmentado que regula a abertura pupilar."
      },
      {
        "name": "Pupila",
        "x": 24,
        "y": 50,
        "description": "Abertura central da íris por onde passa a luz."
      }
    ],
    "ready": true
  },
  "248": {
    "label": "Fundo de olho esquemático",
    "description": "Vista didática: Representação de fundoscopia; não é fotografia clínica e não permite distinguir com segurança artérias de veias.",
    "mapped": true,
    "points": [
      {
        "name": "Disco óptico",
        "x": 32,
        "y": 49,
        "description": "Local de convergência dos axônios ganglionares e passagem dos vasos retinianos; não contém fotorreceptores."
      },
      {
        "name": "Região macular",
        "x": 60,
        "y": 49,
        "description": "Área central da retina associada à visão de detalhes; a fóvea ocupa sua região central."
      },
      {
        "name": "Vaso retiniano representado",
        "x": 48,
        "y": 66,
        "description": "Integra a circulação que nutre as camadas internas da retina."
      }
    ]
  },
  "249": {
    "label": "Retina e circulação retiniana",
    "description": "Vista didática: Vista esquemática da superfície interna do globo; vasos e espessuras são ilustrativos.",
    "mapped": true,
    "points": [
      {
        "name": "Superfície retiniana",
        "x": 48,
        "y": 39,
        "description": "Tecido neural sensível à luz que inicia o processamento visual."
      },
      {
        "name": "Ramo vascular retiniano representado",
        "x": 65,
        "y": 65,
        "description": "Os vasos retinianos contribuem para a nutrição das camadas internas."
      },
      {
        "name": "Região de saída do nervo óptico",
        "x": 75,
        "y": 53,
        "description": "Local em que axônios ganglionares deixam o globo ocular."
      }
    ]
  },
  "250": {
    "label": "Circuito retiniano em modelo conceitual",
    "description": "Vista didática: Esquema simplificado de três populações neuronais; não representa as dez camadas histológicas, sinapses individuais ou proporções reais.",
    "mapped": true,
    "points": [
      {
        "name": "Fotorreceptores simbolizados",
        "x": 42,
        "y": 21,
        "description": "Cones e bastonetes convertem estímulos luminosos em sinais elétricos."
      },
      {
        "name": "Neurônios bipolares simbolizados",
        "x": 49,
        "y": 43,
        "description": "Participam da transmissão de sinais dos fotorreceptores para as células ganglionares."
      },
      {
        "name": "Células ganglionares simbolizadas",
        "x": 56,
        "y": 56,
        "description": "Seus axônios constituem o nervo óptico."
      }
    ]
  },
  "251": {
    "label": "Fotorreceptores — esquema conceitual",
    "description": "As cores ilustram dois grupos de fotorreceptores; não identificam tipos celulares com precisão morfológica. Os segmentos externos e as sinapses não são detalhados.",
    "blocked": false,
    "mapped": true,
    "points": [
      {
        "name": "Grupo de fotorreceptores à esquerda",
        "x": 26,
        "y": 29,
        "description": "Bastonetes participam da visão em baixa luminosidade; a cor não identifica o tipo nesta arte."
      },
      {
        "name": "Grupo de fotorreceptores à direita",
        "x": 69,
        "y": 29,
        "description": "Cones participam da visão de cores e da acuidade visual; a forma e a cor são estilizadas."
      },
      {
        "name": "Rede neuronal ilustrada",
        "x": 50,
        "y": 70,
        "description": "As células da retina transmitem e processam informação visual."
      }
    ],
    "ready": true
  },
  "252": {
    "label": "Mácula e fóvea central",
    "description": "Esquema vetorial didático original, sem escala. Vista esquemática do fundo ocular, com disco óptico nasal e mácula temporal. Vasos principais emergem do disco e contornam a região foveal central.",
    "blocked": false,
    "mapped": true,
    "file": "02-retina-04-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Fóvea central",
        "x": 63,
        "y": 51,
        "description": "Área central da mácula, especializada em visão de alta acuidade."
      },
      {
        "name": "Mácula",
        "x": 72,
        "y": 47,
        "description": "Região retiniana especializada na visão central detalhada."
      },
      {
        "name": "Disco óptico",
        "x": 28,
        "y": 49,
        "description": "Ponto de saída dos axônios das células ganglionares; não possui fotorreceptores."
      }
    ]
  },
  "253": {
    "label": "Nervos ópticos e quiasma",
    "description": "Esquema vetorial didático original, sem escala. Vista superior conceitual da trajetória bilateral, da região posterior dos globos até o quiasma; as cores distinguem fibras por destino cerebral.",
    "blocked": false,
    "mapped": true,
    "file": "03-nervo-optico-01-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Globo ocular",
        "x": 26,
        "y": 18,
        "description": "Contém a retina, onde se inicia a transdução visual."
      },
      {
        "name": "Nervo óptico",
        "x": 33,
        "y": 43,
        "description": "Conduz axônios de células ganglionares da retina ao quiasma."
      },
      {
        "name": "Quiasma óptico",
        "x": 50,
        "y": 53,
        "description": "Região de cruzamento parcial das fibras provenientes das hemirretinas nasais."
      }
    ]
  },
  "254": {
    "label": "Disco óptico e saída do nervo",
    "description": "Esquema vetorial didático original, sem escala. Corte longitudinal esquemático da parede posterior ocular. Os axônios das células ganglionares convergem no disco e atravessam a parede ocular formando o nervo óptico.",
    "blocked": false,
    "mapped": true,
    "file": "03-nervo-optico-02-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Retina",
        "x": 47,
        "y": 27,
        "description": "Tecido sensorial que contém células fotorreceptoras e neurônios associados."
      },
      {
        "name": "Disco óptico",
        "x": 63,
        "y": 49,
        "description": "Região de convergência das fibras ganglionares e de passagem dos vasos centrais."
      },
      {
        "name": "Nervo óptico",
        "x": 83,
        "y": 54,
        "description": "Feixe de axônios que deixa o globo ocular posteriormente."
      }
    ]
  },
  "255": {
    "label": "Nervo óptico e bainhas meníngeas",
    "description": "Esquema vetorial didático original, sem escala. Corte transversal esquemático. De fora para dentro: dura-máter, aracnoide, espaço subaracnoideo e pia-máter junto ao tecido nervoso. O desenho não tem escala histológica.",
    "blocked": false,
    "mapped": true,
    "file": "03-nervo-optico-03-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Dura-máter",
        "x": 86,
        "y": 50,
        "description": "Bainha conjuntiva externa do nervo óptico."
      },
      {
        "name": "Espaço subaracnoideo",
        "x": 77,
        "y": 50,
        "description": "Espaço entre aracnoide e pia que contém líquido cerebrospinal."
      },
      {
        "name": "Fibras do nervo óptico",
        "x": 43,
        "y": 44,
        "description": "Axônios de células ganglionares retinianas organizados em feixes."
      }
    ]
  },
  "256": {
    "label": "Decussação no quiasma óptico",
    "description": "Esquema vetorial didático original, sem escala. Esquema funcional em vista superior, com fibras nasais cruzando para o trato contralateral e fibras temporais mantendo-se ipsilaterais. As cores representam o lado de destino.",
    "blocked": false,
    "mapped": true,
    "file": "03-nervo-optico-04-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Quiasma óptico",
        "x": 50,
        "y": 53,
        "description": "Local de decussação parcial das fibras nasais."
      },
      {
        "name": "Trato óptico à esquerda da figura",
        "x": 36,
        "y": 66,
        "description": "Contém fibras da retina temporal ipsilateral e nasal contralateral."
      },
      {
        "name": "Trato óptico à direita da figura",
        "x": 64,
        "y": 66,
        "description": "Conduz informação do hemicampo visual contralateral."
      }
    ]
  },
  "257": {
    "label": "Via visual até o córtex occipital",
    "description": "Esquema vetorial didático original, sem escala. Composição funcional bilateral do trajeto visual, com decussação parcial, retransmissão talâmica e projeção posterior. Os hemisférios estão estilizados.",
    "blocked": false,
    "mapped": true,
    "file": "04-visao-01-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Quiasma óptico",
        "x": 50,
        "y": 36,
        "description": "Separa as informações de acordo com o hemicampo visual."
      },
      {
        "name": "Corpo geniculado lateral",
        "x": 39.1,
        "y": 50,
        "description": "Núcleo do tálamo que retransmite a maior parte da informação visual consciente."
      },
      {
        "name": "Córtex visual primário",
        "x": 66,
        "y": 85,
        "description": "Região occipital que recebe as projeções das radiações ópticas."
      }
    ]
  },
  "258": {
    "label": "Meios ópticos e retina",
    "description": "Vista didática: Corte simplificado; não ilustra raios luminosos, acomodação ou trajetórias ópticas.",
    "mapped": true,
    "points": [
      {
        "name": "Córnea representada",
        "x": 12,
        "y": 49,
        "description": "Superfície transparente anterior responsável por grande parte da refração ocular."
      },
      {
        "name": "Cristalino",
        "x": 37,
        "y": 49,
        "description": "Ajusta a focalização por meio de alterações de sua curvatura durante a acomodação."
      },
      {
        "name": "Retina representada",
        "x": 71,
        "y": 35,
        "description": "Converte a informação luminosa em sinais neurais."
      }
    ]
  },
  "259": {
    "file": "04-visao-03-schematic.svg",
    "label": "Quiasma, tratos e corpos geniculados laterais",
    "description": "Esquema anatômico vetorial original, sem escala. Esquema funcional bilateral. As fibras das hemirretinas nasais cruzam; as temporais permanecem ipsilaterais. As cores indicam o lado de destino, não a composição real dos nervos.",
    "ready": true,
    "mapped": true,
    "blocked": false,
    "points": [
      {
        "name": "Quiasma óptico",
        "x": 50,
        "y": 47,
        "description": "Local da decussação parcial de fibras das retinas nasais."
      },
      {
        "name": "Trato óptico",
        "x": 35,
        "y": 61,
        "description": "Conduz fibras ipsilaterais temporais e contralaterais nasais."
      },
      {
        "name": "Corpo geniculado lateral",
        "x": 73,
        "y": 75,
        "description": "Núcleo talâmico de retransmissão visual."
      }
    ]
  },
  "260": {
    "label": "Radiações ópticas e córtex visual",
    "description": "Esquema vetorial didático original, sem escala. Vista lateral esquemática de um hemisfério, com anterior à esquerda. Feixes superiores e inferiores seguem do corpo geniculado lateral ao córtex occipital, incluindo um trajeto temporal curvo.",
    "blocked": false,
    "mapped": true,
    "file": "04-visao-04-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Corpo geniculado lateral",
        "x": 44,
        "y": 48,
        "description": "Estação talâmica de retransmissão da informação visual."
      },
      {
        "name": "Radiação óptica inferior",
        "x": 35,
        "y": 70,
        "description": "Fibras que passam pelo lobo temporal, incluindo a alça de Meyer."
      },
      {
        "name": "Córtex visual primário",
        "x": 77,
        "y": 61,
        "description": "Área occipital em torno do sulco calcarino; o desenho mostra sua projeção conceitual."
      }
    ]
  },
  "261": {
    "label": "Orelha externa, média e interna",
    "description": "Vista didática: Corte esquemático; a cadeia ossicular, os canais semicirculares e os limites ósseos não estão em escala.",
    "mapped": true,
    "points": [
      {
        "name": "Meato acústico externo",
        "x": 38,
        "y": 49,
        "description": "Conduz ondas sonoras em direção à membrana timpânica."
      },
      {
        "name": "Membrana timpânica",
        "x": 54,
        "y": 49,
        "description": "Vibra em resposta às variações de pressão acústica."
      },
      {
        "name": "Cóclea representada",
        "x": 77,
        "y": 50,
        "description": "Estrutura espiral da orelha interna relacionada à audição."
      }
    ]
  },
  "262": {
    "label": "Pavilhão auricular",
    "description": "Vista didática: Modelo externo estilizado; vasos e nervos não estão individualizados por trajeto.",
    "mapped": true,
    "points": [
      {
        "name": "Hélice",
        "x": 28,
        "y": 25,
        "description": "Margem cartilaginosa curva do pavilhão auricular."
      },
      {
        "name": "Entrada do meato acústico externo",
        "x": 58,
        "y": 53,
        "description": "Abertura que comunica o pavilhão auricular com o canal auditivo externo."
      },
      {
        "name": "Lóbulo",
        "x": 54,
        "y": 82,
        "description": "Região inferior do pavilhão, constituída principalmente por tecido mole."
      }
    ]
  },
  "263": {
    "label": "Ossículos da orelha média",
    "description": "Esquema vetorial didático original, sem escala. Corte conceitual da cadeia de transmissão entre membrana timpânica e janela oval. As três peças estão separadas visualmente, mas mantêm a sequência de articulação.",
    "blocked": false,
    "mapped": true,
    "file": "05-ouvido-03-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Martelo",
        "x": 51,
        "y": 33,
        "description": "Ossículo ligado à membrana timpânica que transmite suas vibrações."
      },
      {
        "name": "Bigorna",
        "x": 65,
        "y": 36,
        "description": "Ossículo intermediário articulado com martelo e estribo."
      },
      {
        "name": "Estribo",
        "x": 78,
        "y": 51,
        "description": "Ossículo cuja base transmite vibrações à janela oval."
      }
    ]
  },
  "264": {
    "label": "Labirinto da orelha interna",
    "description": "Vista didática: Modelo simplificado que mostra apenas duas alças; o labirinto normal possui três canais semicirculares. Não distingue os órgãos otolíticos.",
    "mapped": true,
    "points": [
      {
        "name": "Alça semicircular representada",
        "x": 38,
        "y": 12,
        "description": "Os canais semicirculares participam da detecção de acelerações angulares."
      },
      {
        "name": "Cóclea",
        "x": 71,
        "y": 48,
        "description": "Estrutura espiral responsável pela transdução de vibrações sonoras por meio do órgão de Corti."
      },
      {
        "name": "Feixe vestibulococlear simbolizado",
        "x": 64,
        "y": 75,
        "description": "O nervo vestibulococlear transmite informações auditivas e vestibulares ao tronco encefálico."
      }
    ]
  },
  "265": {
    "label": "Espiral coclear — esquema",
    "description": "Vista conceitual da forma espiral da cóclea. Não demonstra a geometria tridimensional do modíolo, as três rampas ou a distribuição real das fibras nervosas.",
    "blocked": false,
    "mapped": true,
    "points": [
      {
        "name": "Região apical representada",
        "x": 50,
        "y": 43,
        "description": "O ápice corresponde à extremidade interna da espiral coclear."
      },
      {
        "name": "Volta coclear ilustrada",
        "x": 34,
        "y": 49,
        "description": "A cóclea apresenta voltas em torno de um eixo central."
      },
      {
        "name": "Região basal representada",
        "x": 69,
        "y": 78,
        "description": "A base da cóclea relaciona-se com a região das janelas oval e redonda."
      }
    ],
    "ready": true
  },
  "266": {
    "label": "Rampas cocleares em corte",
    "description": "Esquema vetorial didático original, sem escala. Corte esquemático de uma volta da cóclea. A rampa média (ducto coclear) separa-se da vestibular pela membrana vestibular e da timpânica pela membrana basilar.",
    "blocked": false,
    "mapped": true,
    "file": "06-coclea-02-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Rampa vestibular",
        "x": 54,
        "y": 34,
        "description": "Compartimento preenchido por perilinfa, superior ao ducto coclear."
      },
      {
        "name": "Ducto coclear (rampa média)",
        "x": 61,
        "y": 53,
        "description": "Compartimento com endolinfa e órgão de Corti."
      },
      {
        "name": "Rampa timpânica",
        "x": 53,
        "y": 71,
        "description": "Compartimento inferior preenchido por perilinfa."
      }
    ]
  },
  "267": {
    "label": "Células ciliadas em modelo do órgão de Corti",
    "description": "Vista didática: Modelo conceitual ampliado; não distingue a organização normal em uma fileira interna e três externas, nem todas as células de sustentação.",
    "mapped": true,
    "points": [
      {
        "name": "Feixes de estereocílios simbolizados",
        "x": 56,
        "y": 30,
        "description": "A deflexão dos estereocílios participa da mecanotransdução auditiva."
      },
      {
        "name": "Célula ciliada simbolizada",
        "x": 53,
        "y": 50,
        "description": "Converte estímulos mecânicos em alterações do potencial elétrico celular."
      },
      {
        "name": "Membrana tectória representada",
        "x": 55,
        "y": 15,
        "description": "Estrutura acelular que participa da interação mecânica com os feixes ciliados."
      }
    ]
  },
  "268": {
    "label": "Membrana basilar e gânglio espiral",
    "description": "Esquema vetorial didático original, sem escala. Ampliação conceitual de uma volta coclear com região medial à esquerda. As células do gânglio espiral estão no modíolo; fibras dirigem-se às células sensoriais sobre a membrana basilar.",
    "blocked": false,
    "mapped": true,
    "file": "06-coclea-04-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Gânglio espiral",
        "x": 30,
        "y": 54,
        "description": "Conjunto de corpos celulares dos neurônios aferentes cocleares."
      },
      {
        "name": "Órgão de Corti",
        "x": 53,
        "y": 58,
        "description": "Estrutura sensorial apoiada na membrana basilar, contendo células ciliadas."
      },
      {
        "name": "Membrana basilar",
        "x": 67,
        "y": 60,
        "description": "Suporte mecânico do órgão de Corti, com propriedades que variam ao longo da cóclea."
      }
    ]
  },
  "269": {
    "label": "Aparelho vestibular em modelo conceitual",
    "description": "Vista didática: As três alças são estilizadas; não permite distinguir nominalmente os canais nem a anatomia do utrículo, sáculo e máculas.",
    "mapped": true,
    "points": [
      {
        "name": "Canal semicircular simbolizado",
        "x": 60,
        "y": 9,
        "description": "Participa da detecção de acelerações angulares da cabeça."
      },
      {
        "name": "Outra alça semicircular simbolizada",
        "x": 27,
        "y": 20,
        "description": "Canais orientados em planos distintos contribuem para detectar rotações em diferentes direções."
      },
      {
        "name": "Fibras vestibulares simbolizadas",
        "x": 48,
        "y": 83,
        "description": "Conduzem informações relacionadas ao equilíbrio ao sistema nervoso central."
      }
    ]
  },
  "270": {
    "label": "Órgãos otolíticos — esquema",
    "description": "Representação conceitual dos dois sacos vestibulares e ductos associados, sem proporção anatômica fiel. Não demonstra todos os ductos semicirculares ou as máculas.",
    "blocked": false,
    "mapped": true,
    "points": [
      {
        "name": "Utrículo representado",
        "x": 34,
        "y": 46,
        "description": "Órgão otolítico associado à percepção de acelerações lineares e inclinação da cabeça."
      },
      {
        "name": "Sáculo representado",
        "x": 55,
        "y": 67,
        "description": "Órgão otolítico sensível a acelerações lineares."
      },
      {
        "name": "Ductos semicirculares ilustrados",
        "x": 72,
        "y": 13,
        "description": "Participam da percepção de aceleração angular; o conjunto completo não está representado."
      }
    ],
    "ready": true
  },
  "271": {
    "label": "Crista ampular e cúpula",
    "description": "Esquema vetorial didático original, sem escala. Corte conceitual da ampola de um ducto semicircular, com cúpula gelatinosa projetada na endolinfa sobre as células sensoriais da crista.",
    "blocked": false,
    "mapped": true,
    "file": "07-vestibular-03-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Cúpula",
        "x": 50,
        "y": 40,
        "description": "Estrutura gelatinosa deslocada pelo movimento relativo da endolinfa durante aceleração angular."
      },
      {
        "name": "Crista ampular",
        "x": 50,
        "y": 71,
        "description": "Epitélio sensorial com células ciliadas associado à percepção de rotação."
      },
      {
        "name": "Fibra vestibular",
        "x": 50,
        "y": 86,
        "description": "Via aferente que conduz informação ao sistema nervoso central."
      }
    ]
  },
  "272": {
    "label": "Mácula vestibular — modelo conceitual",
    "description": "Esquema ampliado do conjunto otolítico e das células sensoriais. A massa granular tem dimensão exagerada; membrana e otocônios não são individualizáveis.",
    "blocked": false,
    "mapped": true,
    "points": [
      {
        "name": "Material otolítico representado",
        "x": 52,
        "y": 32,
        "description": "Os otocônios normalmente repousam sobre a membrana otolítica."
      },
      {
        "name": "Células sensoriais ilustradas",
        "x": 38,
        "y": 53,
        "description": "Células ciliadas transformam estímulos mecânicos em sinais."
      },
      {
        "name": "Fibras aferentes ilustradas",
        "x": 27,
        "y": 77,
        "description": "Transmitem informação vestibular ao sistema nervoso."
      }
    ],
    "ready": true
  },
  "273": {
    "label": "Epitélio e bulbo olfatórios",
    "description": "Esquema vetorial didático original, sem escala. Corte sagital simplificado da região nasal, com anterior à esquerda. A mucosa olfatória é destacada no teto nasal; seus axônios atravessam a lâmina cribriforme e chegam ao bulbo.",
    "blocked": false,
    "mapped": true,
    "file": "08-olfato-e-paladar-01-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Epitélio olfatório",
        "x": 43,
        "y": 33,
        "description": "Região sensorial superior da cavidade nasal, com neurônios receptores olfatórios."
      },
      {
        "name": "Lâmina cribriforme",
        "x": 42,
        "y": 25,
        "description": "Parte do etmoide com aberturas para a passagem dos axônios olfatórios."
      },
      {
        "name": "Bulbo olfatório",
        "x": 44,
        "y": 20,
        "description": "Recebe e organiza sinais provenientes dos receptores olfatórios."
      }
    ]
  },
  "274": {
    "label": "Epitélio olfatório e fibras — esquema",
    "description": "Vista conceitual de camada celular e fibras nervosas basais. Não individualiza cílios, células basais e de sustentação; não equivale a corte histológico.",
    "blocked": false,
    "mapped": true,
    "points": [
      {
        "name": "Superfície apical",
        "x": 47,
        "y": 15,
        "description": "Na mucosa olfatória normal, os cílios dos neurônios receptores encontram-se junto à superfície."
      },
      {
        "name": "Camada celular representada",
        "x": 40,
        "y": 29,
        "description": "O epitélio olfatório contém neurônios receptores e células de suporte."
      },
      {
        "name": "Fibras nervosas ilustradas",
        "x": 49,
        "y": 63,
        "description": "Axônios dos neurônios olfatórios seguem para o bulbo olfatório."
      }
    ],
    "ready": true
  },
  "275": {
    "label": "Papilas linguais em vista dorsal",
    "description": "Esquema vetorial didático original, sem escala. Vista dorsal conceitual com ápice inferior. Papilas fungiformes dispersas, foliadas nas margens posterolaterais e circunvaladas em V com vértice posterior. Não representa zonas exclusivas de sabores.",
    "blocked": false,
    "mapped": true,
    "file": "08-olfato-e-paladar-03-schematic.svg",
    "ready": true,
    "points": [
      {
        "name": "Papila fungiforme",
        "x": 37,
        "y": 55,
        "description": "Papilas arredondadas dispersas principalmente na porção anterior da língua; podem conter botões gustativos."
      },
      {
        "name": "Papilas foliadas",
        "x": 20,
        "y": 40,
        "description": "Pregas posterolaterais que podem abrigar botões gustativos."
      },
      {
        "name": "Papilas circunvaladas",
        "x": 50,
        "y": 25,
        "description": "Papilas maiores organizadas anteriormente ao sulco terminal, contendo botões gustativos."
      }
    ]
  },
  "276": {
    "label": "Botão gustativo ampliado — esquema",
    "description": "Modelo conceitual de células alongadas e fibras basais. A protrusão acima da superfície é estilizada e incorreta como localização normal: o botão gustativo fica no epitélio e comunica-se por um poro apical.",
    "blocked": false,
    "mapped": true,
    "points": [
      {
        "name": "Células alongadas ilustradas",
        "x": 48,
        "y": 39,
        "description": "As células gustativas detectam estímulos químicos dissolvidos."
      },
      {
        "name": "Região apical ilustrada",
        "x": 51,
        "y": 20,
        "description": "Na anatomia real, microvilosidades alcançam o poro gustativo; a protrusão desenhada não é um poro fiel."
      },
      {
        "name": "Fibras nervosas basais",
        "x": 48,
        "y": 79,
        "description": "Transmitem informação gustativa ao sistema nervoso."
      }
    ],
    "ready": true
  }
};
