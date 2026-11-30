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
    "label": "Relações mediastinais",
    "description": "Imagem retida: estruturas tubulares parecem fundidas e não distinguem esôfago, traqueia e arco aórtico com segurança.",
    "blocked": true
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
    "label": "Lóbulo hepático",
    "description": "Imagem retida: não demonstra de modo confiável a microarquitetura do lóbulo, sinusoides e tríades portais.",
    "blocked": true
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
    "label": "Papila duodenal maior",
    "description": "Imagem retida: a projeção esférica exagerada não representa a papila duodenal com segurança.",
    "blocked": true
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
    "label": "Vilosidades e criptas",
    "description": "Imagem retida: projeções aparentam cavidades internas abertas; não distingue vilosidades e criptas histológicas corretamente.",
    "blocked": true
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
    "label": "Néfron completo",
    "description": "Imagem retida: O desenho mistura o rim inteiro com estruturas tubulares sem corpúsculo renal identificável e sem continuidade confiável.",
    "blocked": true,
    "mapped": false
  },
  "90": {
    "label": "Corpúsculo renal",
    "description": "Imagem retida: Os vasos aparecem em polos opostos e um vaso ocupa o trajeto de saída do filtrado; revisar a separação entre polos vascular e urinário.",
    "blocked": true,
    "mapped": false
  },
  "91": {
    "label": "Segmentos tubulares",
    "description": "Imagem retida: As extremidades tubulares não demonstram continuidade de um néfron nem conexão segura ao ducto coletor.",
    "blocked": true,
    "mapped": false
  },
  "92": {
    "label": "Ducto coletor",
    "description": "Imagem retida: O tubo isolado não apresenta relações suficientes para distinguir o segmento tubular previsto.",
    "blocked": true,
    "mapped": false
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
    "label": "Junção pieloureteral",
    "description": "Imagem retida: A pelve se divide em dois ramos descendentes de maneira incompatível com a junção normal.",
    "blocked": true,
    "mapped": false
  },
  "95": {
    "label": "Parede ureteral",
    "description": "Imagem retida: O corte exibe cavidades e estruturas celulares exageradas, sem distinção confiável das camadas ureterais.",
    "blocked": true,
    "mapped": false
  },
  "96": {
    "label": "Junção ureterovesical",
    "description": "Imagem retida: A inserção tubular superior não demonstra a entrada posterolateral oblíqua típica do ureter na bexiga.",
    "blocked": true,
    "mapped": false
  },
  "97": {
    "label": "Bexiga na pelve",
    "description": "Imagem retida: Os ureteres aparecem inseridos superiormente na bexiga, incompatíveis com a topografia dos óstios do trígono.",
    "blocked": true,
    "mapped": false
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
    "label": "Uretra masculina em corte sagital",
    "description": "Imagem retida: A estrutura volumosa posterior à bexiga e as relações prostáticas não correspondem de forma confiável à anatomia masculina normal.",
    "blocked": true,
    "mapped": false
  },
  "102": {
    "label": "Trajeto uretral masculino",
    "description": "Imagem retida: A topografia dos órgãos e o trajeto uretral aparecem deformados e não permitem delimitar os segmentos corretamente.",
    "blocked": true,
    "mapped": false
  },
  "103": {
    "label": "Esfíncteres uretrais",
    "description": "Imagem retida: O corte não diferencia com segurança o colo vesical e o esfíncter uretral externo.",
    "blocked": true,
    "mapped": false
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
    "label": "Vascularização glomerular",
    "description": "Imagem retida: A rede vascular inclui saída venosa diretamente do corpúsculo e múltiplas conexões que não demonstram a circulação glomerular normal.",
    "blocked": true,
    "mapped": false
  },
  "106": {
    "label": "Polos do corpúsculo renal",
    "description": "Imagem retida: O desenho contém vaso atravessando a região oposta ao polo vascular, comprometendo a identificação do trajeto do filtrado.",
    "blocked": true,
    "mapped": false
  },
  "107": {
    "label": "Barreira de filtração glomerular",
    "description": "Imagem retida: As camadas e os prolongamentos celulares são ambíguos; não se distinguem com segurança endotélio fenestrado, membrana basal e fendas de filtração.",
    "blocked": true,
    "mapped": false
  },
  "108": {
    "label": "Trajeto do filtrado",
    "description": "Imagem retida: A estrutura representada se assemelha a um órgão macroscópico e não a um corpúsculo renal funcional.",
    "blocked": true,
    "mapped": false
  },
  "109": {
    "label": "Reabsorção tubular",
    "description": "Imagem retida: A estrutura tubular espessada e a rede vascular não permitem reconhecer o segmento do néfron com segurança.",
    "blocked": true,
    "mapped": false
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
    "label": "Alça de Henle e vasos",
    "description": "Imagem retida: A estrutura tubular forma um circuito fechado sem continuidade com outros segmentos, o que contraria a organização do néfron.",
    "blocked": true,
    "mapped": false
  },
  "112": {
    "label": "Capilares peritubulares",
    "description": "Imagem retida: Os tubos e vasos apresentam conexões e morfologia incompatíveis com uma representação inequívoca da rede peritubular.",
    "blocked": true,
    "mapped": false
  },
  "113": {
    "label": "Rim e néfron integrados",
    "description": "Imagem retida: O néfron aparece fora do rim e conectado de forma enganosa aos vasos renais macroscópicos, sem distinção dos trajetos sanguíneo e urinário.",
    "blocked": true,
    "mapped": false
  },
  "114": {
    "label": "Controle hormonal renal",
    "description": "Imagem retida: O agrupamento celular não identifica glândula, receptor ou segmento tubular de forma confiável.",
    "blocked": true,
    "mapped": false
  },
  "115": {
    "label": "Ducto coletor e equilíbrio hídrico",
    "description": "Imagem retida: A ilustração apresenta conexões tubulares anômalas e tecido não identificável; não demonstra o mecanismo de regulação hídrica.",
    "blocked": true,
    "mapped": false
  },
  "116": {
    "label": "Regulação hormonal dos rins",
    "description": "Imagem retida: A representação liga diretamente uma estrutura semelhante à hipófise aos vasos renais, sem correspondência anatômica; requer nova ilustração.",
    "blocked": true,
    "mapped": false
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
    "description": "Imagem retida: A forma lobulada isolada e a cavidade envolvente não permitem reconhecer as relações diencefálicas.",
    "blocked": true,
    "mapped": false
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
    "label": "Sistema porta hipofisário",
    "description": "Imagem retida: Os vasos não apresentam dois plexos capilares conectados por veias porta de modo reconhecível.",
    "blocked": true,
    "mapped": false
  },
  "121": {
    "label": "Hipófise e sela túrcica",
    "description": "Imagem retida: A glândula não se distingue da estrutura espiralada na região selar; a relação com o seio esfenoidal é imprecisa.",
    "blocked": true,
    "mapped": false
  },
  "122": {
    "label": "Lobos hipofisários",
    "description": "Imagem retida: Há inscrições incorporadas à imagem, com grafia incorreta; requer versão sem texto para o padrão interativo.",
    "blocked": true,
    "mapped": false
  },
  "123": {
    "label": "Infundíbulo e vasos porta",
    "description": "Imagem retida: A haste e os plexos capilares não são individualizáveis na rede vascular ilustrada.",
    "blocked": true,
    "mapped": false
  },
  "124": {
    "label": "Quiasma óptico e seios cavernosos",
    "description": "Imagem retida: As cavidades laterais e a configuração das vias ópticas não reproduzem relações anatômicas confiáveis.",
    "blocked": true,
    "mapped": false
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
    "label": "Paratireoide superior",
    "description": "Imagem retida: A estrutura amarela ocupa a região central anterior do istmo, sem demonstrar a localização posterior típica.",
    "blocked": true,
    "mapped": false
  },
  "131": {
    "label": "Paratireoide inferior",
    "description": "Imagem retida: A estrutura lobulada não oferece referência confiável de posição ou tamanho em relação à tireoide.",
    "blocked": true,
    "mapped": false
  },
  "132": {
    "label": "Parênquima paratireoidiano",
    "description": "Imagem retida: O corte macroscópico não demonstra células principais, oxífilas ou organização histológica identificável.",
    "blocked": true,
    "mapped": false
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
    "description": "Imagem retida: A massa lobulada com grandes vasos não demonstra a rede capilar intra-ilhota nem a organização microscópica.",
    "blocked": true,
    "mapped": false
  },
  "139": {
    "label": "Ácinos e ilhota pancreática",
    "description": "Imagem retida: O trajeto tubular aparenta conectar-se à ilhota, sugerindo indevidamente secreção endócrina por ductos.",
    "blocked": true,
    "mapped": false
  },
  "140": {
    "label": "Populações celulares das ilhotas",
    "description": "Imagem retida: As massas coloridas macroscópicas não permitem distinguir tipos celulares; cores sem legenda não identificam células alfa ou beta.",
    "blocked": true,
    "mapped": false
  },
  "141": {
    "label": "Pineal em corte sagital",
    "description": "Imagem retida: A glândula pineal não está individualizada posteriormente ao tálamo.",
    "blocked": true,
    "mapped": false
  },
  "142": {
    "label": "Pineal e terceiro ventrículo",
    "description": "Imagem retida: A massa central não apresenta relação reconhecível com o teto posterior do terceiro ventrículo.",
    "blocked": true,
    "mapped": false
  },
  "143": {
    "label": "Tecido pineal",
    "description": "Imagem retida: O corte lobulado não demonstra pinealócitos, glia ou outros elementos histológicos reconhecíveis.",
    "blocked": true,
    "mapped": false
  },
  "144": {
    "label": "Pineal e colículos superiores",
    "description": "Imagem retida: A forma das estruturas encefálicas e a posição da massa central não permitem localizar a pineal com segurança.",
    "blocked": true,
    "mapped": false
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
    "description": "Imagem retida: Os trajetos tubulares superiores parecem confluir em uma estrutura comum sem correspondência anatômica normal.",
    "blocked": true,
    "mapped": false
  },
  "147": {
    "label": "Folículo ovariano em corte",
    "description": "Imagem retida: O oócito aparece livre em uma cavidade ampla, sem relações confiáveis com zona pelúcida, corona radiata e cúmulo.",
    "blocked": true,
    "mapped": false
  },
  "148": {
    "label": "Túbulos seminíferos e interstício",
    "description": "Imagem retida: Os compartimentos lobulados não demonstram organização tubular, epitélio germinativo ou células de Leydig distinguíveis.",
    "blocked": true,
    "mapped": false
  }
};
