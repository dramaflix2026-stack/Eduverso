import type {ExpandedScene} from './expanded-data';
export const sceneOverrides:Record<number,Partial<ExpandedScene>&{blocked?:boolean}>={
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
    "label": "Hiatos diafragmáticos",
    "description": "Imagem recebida, retida para substituição: contém inscrições incorretas e não distingue os três orifícios de forma confiável.",
    "blocked": true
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
  }
};
