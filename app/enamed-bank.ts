export const enamedAreas = ["Clínica Médica","Cirurgia Geral","Ginecologia e Obstetrícia","Pediatria","Medicina de Família e Comunidade","Saúde Mental","Saúde Coletiva"] as const;
export type EnamedQuestion = {id:string;area:string;stem:string;options:string[];key:string;explanation:string};
export const enamedQuestions:EnamedQuestion[] = [
  {
    "id": "e1",
    "area": "Clínica Médica",
    "stem": "Homem de 58 anos, diabético, apresenta dor retroesternal opressiva há 40 minutos, sudorese e supradesnivelamento de ST em DII, DIII e aVF. Qual é a prioridade assistencial?",
    "options": [
      "Encaminhar imediatamente para estratégia de reperfusão",
      "Aguardar nova troponina antes de definir conduta",
      "Solicitar teste ergométrico após analgesia",
      "Programar investigação ambulatorial"
    ],
    "key": "A",
    "explanation": "O ECG e o quadro clínico caracterizam infarto com supradesnivelamento de ST. A reperfusão não deve aguardar biomarcadores."
  },
  {
    "id": "e2",
    "area": "Clínica Médica",
    "stem": "Mulher de 67 anos tem dispneia aos esforços, ortopneia, estertores bibasais, edema de membros inferiores e turgência jugular. Qual síndrome explica melhor o conjunto?",
    "options": [
      "Síndrome nefrítica isolada",
      "Insuficiência cardíaca congestiva",
      "Asma brônquica",
      "Pneumotórax espontâneo"
    ],
    "key": "B",
    "explanation": "A associação de congestão pulmonar e sistêmica favorece insuficiência cardíaca."
  },
  {
    "id": "e3",
    "area": "Clínica Médica",
    "stem": "Paciente de 25 anos com diabetes tipo 1 chega com vômitos, dor abdominal, respiração profunda, glicemia de 420 mg/dL, pH 7,12 e cetonemia elevada. Qual diagnóstico é mais provável?",
    "options": [
      "Estado hiperosmolar sem cetose",
      "Hipoglicemia grave",
      "Cetoacidose diabética",
      "Acidose respiratória isolada"
    ],
    "key": "C",
    "explanation": "Hiperglicemia, cetose e acidose metabólica são a tríade da cetoacidose diabética."
  },
  {
    "id": "e4",
    "area": "Cirurgia Geral",
    "stem": "Homem de 24 anos apresenta dor inicialmente periumbilical, migrando para a fossa ilíaca direita, anorexia, febre e dor à descompressão local. Qual hipótese deve ser priorizada?",
    "options": [
      "Diverticulite sigmoide",
      "Cólica biliar",
      "Gastrite erosiva",
      "Apendicite aguda"
    ],
    "key": "D",
    "explanation": "A migração da dor e os sinais de irritação peritoneal localizada são típicos de apendicite."
  },
  {
    "id": "e5",
    "area": "Cirurgia Geral",
    "stem": "Após acidente de trânsito, paciente apresenta hipotensão, dispneia grave, ausência de murmúrio vesicular à direita e sinais de choque obstrutivo. Suspeita-se de pneumotórax hipertensivo. Qual princípio deve orientar o atendimento?",
    "options": [
      "Descompressão imediata, sem aguardar imagem",
      "Tomografia antes de qualquer intervenção",
      "Observação clínica até repetir radiografia",
      "Antibioticoterapia como medida inicial exclusiva"
    ],
    "key": "A",
    "explanation": "O pneumotórax hipertensivo com instabilidade é diagnóstico clínico e exige descompressão emergencial."
  },
  {
    "id": "e6",
    "area": "Cirurgia Geral",
    "stem": "Mulher de 49 anos apresenta dor no hipocôndrio direito há 12 horas, febre, náuseas e sinal de Murphy positivo. A ultrassonografia mostra cálculos e espessamento da parede vesicular. Qual é a hipótese principal?",
    "options": [
      "Pancreatite crônica",
      "Colecistite aguda calculosa",
      "Hepatite viral aguda",
      "Cólica renal"
    ],
    "key": "B",
    "explanation": "A dor persistente, a febre, o Murphy positivo e a inflamação vesicular indicam colecistite."
  },
  {
    "id": "e7",
    "area": "Ginecologia e Obstetrícia",
    "stem": "Gestante de 32 semanas apresenta pressão arterial de 170/110 mmHg, cefaleia intensa e alterações visuais. Qual a interpretação prioritária?",
    "options": [
      "Hipertensão fisiológica da gestação",
      "Hipertensão gestacional sem sinais de gravidade",
      "Suspeita de pré-eclâmpsia com sinais de gravidade",
      "Enxaqueca isolada sem indicação obstétrica"
    ],
    "key": "C",
    "explanation": "Hipertensão grave após 20 semanas e sintomas neurológicos exigem avaliação obstétrica urgente por suspeita de pré-eclâmpsia grave."
  },
  {
    "id": "e8",
    "area": "Ginecologia e Obstetrícia",
    "stem": "Mulher com atraso menstrual, dor pélvica unilateral, sangramento vaginal, teste de gravidez positivo e instabilidade hemodinâmica. Qual diagnóstico potencialmente fatal deve ser considerado primeiro?",
    "options": [
      "Dismenorreia primária",
      "Vaginose bacteriana",
      "Mioma assintomático",
      "Gestação ectópica rota"
    ],
    "key": "D",
    "explanation": "Dor, sangramento e instabilidade na gravidez inicial são sinais de possível hemorragia por gestação ectópica."
  },
  {
    "id": "e9",
    "area": "Ginecologia e Obstetrícia",
    "stem": "Após parto vaginal, puérpera apresenta sangramento volumoso e útero aumentado e flácido à palpação. Qual causa é mais provável?",
    "options": [
      "Atonia uterina",
      "Laceração cervical isolada",
      "Coagulopatia hereditária isolada",
      "Inversão uterina completa"
    ],
    "key": "A",
    "explanation": "O útero flácido e aumentado no contexto de hemorragia pós-parto aponta para atonia uterina."
  },
  {
    "id": "e10",
    "area": "Pediatria",
    "stem": "Lactente de 8 meses apresenta diarreia aquosa, irritabilidade, olhos fundos e sede intensa, mas consegue beber e não tem sinais de choque. Qual estratégia inicial é apropriada?",
    "options": [
      "Suspender alimentação por 24 horas",
      "Reidratação oral supervisionada e reavaliação",
      "Prescrever antidiarreico de rotina",
      "Manter apenas água livre sem eletrólitos"
    ],
    "key": "B",
    "explanation": "Na desidratação sem choque e com capacidade de beber, a solução de reidratação oral é a estratégia inicial."
  },
  {
    "id": "e11",
    "area": "Pediatria",
    "stem": "Criança de 3 anos tem febre, tosse ladrante, rouquidão e estridor inspiratório, sem sialorreia. Qual hipótese é mais provável?",
    "options": [
      "Bronquiolite",
      "Asma",
      "Crupe viral",
      "Coqueluche"
    ],
    "key": "C",
    "explanation": "Tosse ladrante, rouquidão e estridor inspiratório são característicos do crupe."
  },
  {
    "id": "e12",
    "area": "Pediatria",
    "stem": "Recém-nascido a termo apresenta icterícia nas primeiras 12 horas de vida. Qual conduta conceitual é adequada?",
    "options": [
      "Considerar fisiológica e dispensar avaliação",
      "Aguardar uma semana para dosar bilirrubina",
      "Interromper aleitamento de rotina",
      "Avaliar prontamente possível icterícia patológica"
    ],
    "key": "D",
    "explanation": "Icterícia nas primeiras 24 horas é sinal de alerta e exige investigação e quantificação da bilirrubina."
  },
  {
    "id": "e13",
    "area": "Medicina de Família e Comunidade",
    "stem": "Pessoa com hipertensão e diabetes acompanha-se na UBS e precisa de avaliação especializada. Após encaminhamento, a equipe continua coordenando o cuidado e recebendo informações do especialista. Qual atributo da APS é demonstrado?",
    "options": [
      "Coordenação do cuidado",
      "Acesso de primeiro contato exclusivamente",
      "Competência cultural exclusivamente",
      "Vigilância sanitária"
    ],
    "key": "A",
    "explanation": "Coordenação integra informações e cuidados entre serviços e níveis de atenção."
  },
  {
    "id": "e14",
    "area": "Medicina de Família e Comunidade",
    "stem": "Paciente com doença crônica relata dificuldade para aderir ao tratamento por horário de trabalho e custo de transporte. Qual abordagem é mais centrada na pessoa?",
    "options": [
      "Repetir orientações sem explorar barreiras",
      "Construir plano compartilhado adaptado às barreiras",
      "Encerrar acompanhamento por baixa adesão",
      "Transferir toda responsabilidade ao especialista"
    ],
    "key": "B",
    "explanation": "O plano compartilhado considera contexto social, preferências e viabilidade do cuidado."
  },
  {
    "id": "e15",
    "area": "Medicina de Família e Comunidade",
    "stem": "Uma equipe de saúde identifica que idosos frágeis do território não conseguem comparecer à UBS. Qual intervenção favorece acesso e continuidade?",
    "options": [
      "Restringir atendimento a demanda espontânea presencial",
      "Aguardar encaminhamento hospitalar",
      "Organizar visitas domiciliares conforme necessidade e risco",
      "Oferecer exclusivamente consultas por aplicativo"
    ],
    "key": "C",
    "explanation": "O cuidado domiciliar planejado conforme necessidades reduz barreiras e preserva acompanhamento longitudinal."
  },
  {
    "id": "e16",
    "area": "Saúde Mental",
    "stem": "Pessoa de 30 anos relata ideação suicida com plano definido, acesso ao meio e intenção atual. Qual prioridade na avaliação?",
    "options": [
      "Agendar revisão eletiva em um mês",
      "Limitar-se a um questionário escrito",
      "Orientar apenas exercícios físicos",
      "Garantir segurança e avaliação urgente do risco"
    ],
    "key": "D",
    "explanation": "Plano, acesso e intenção indicam alto risco; a proteção imediata e avaliação urgente são prioritárias."
  },
  {
    "id": "e17",
    "area": "Saúde Mental",
    "stem": "Paciente de 27 anos apresenta redução da necessidade de sono, fala acelerada, grandiosidade e comportamento de risco durante oito dias, com prejuízo funcional importante. Qual síndrome é mais provável?",
    "options": [
      "Episódio maníaco",
      "Transtorno de ansiedade generalizada",
      "Episódio depressivo maior",
      "Transtorno de pânico"
    ],
    "key": "A",
    "explanation": "Elevação patológica da energia, menor necessidade de sono, grandiosidade e prejuízo importante sustentam episódio maníaco."
  },
  {
    "id": "e18",
    "area": "Saúde Mental",
    "stem": "Idoso internado desenvolve desatenção, desorientação e flutuação do nível de consciência ao longo do dia, iniciadas há 24 horas. Qual hipótese é prioritária?",
    "options": [
      "Demência de evolução lenta",
      "Delirium",
      "Transtorno obsessivo-compulsivo",
      "Transtorno de personalidade"
    ],
    "key": "B",
    "explanation": "Início agudo, curso flutuante e desatenção são características centrais do delirium."
  },
  {
    "id": "e19",
    "area": "Saúde Coletiva",
    "stem": "Uma equipe investiga um surto de gastroenterite após evento comunitário. Para identificar alimentos associados à doença, calcula a proporção de pessoas que adoeceram entre as que consumiram cada alimento. Qual medida está sendo utilizada?",
    "options": [
      "Prevalência pontual populacional",
      "Letalidade específica",
      "Taxa de ataque",
      "Mortalidade proporcional"
    ],
    "key": "C",
    "explanation": "A taxa de ataque expressa a proporção de expostos que desenvolvem o evento em um surto."
  },
  {
    "id": "e20",
    "area": "Saúde Coletiva",
    "stem": "Um teste de rastreamento apresenta sensibilidade elevada. Qual característica se espera dessa propriedade?",
    "options": [
      "Alta proporção de verdadeiros negativos entre não doentes",
      "Alta prevalência da doença entre os testados",
      "Ausência de falsos positivos em qualquer população",
      "Alta proporção de verdadeiros positivos entre doentes"
    ],
    "key": "D",
    "explanation": "Sensibilidade é a proporção de indivíduos com doença corretamente identificados pelo teste."
  },
  {
    "id": "e21",
    "area": "Saúde Coletiva",
    "stem": "Um município prioriza recursos adicionais para bairros com maior vulnerabilidade e piores indicadores de saúde, mantendo o acesso universal aos serviços. Qual princípio do SUS orienta essa diferenciação?",
    "options": [
      "Equidade",
      "Descentralização administrativa exclusivamente",
      "Hierarquização exclusivamente",
      "Participação social exclusivamente"
    ],
    "key": "A",
    "explanation": "Equidade orienta a alocação de recursos conforme necessidades distintas, buscando reduzir desigualdades."
  }
];
// Inep, ENAMED 2025 Caderno 01, gabarito definitivo v2. X=anulada, E=excluída.
export const official2025Key = "AEADCBXBXXXDCBABDDDCAABDACDBACBDCBDCDDDECDXBBCCDBCCACCADDABCABBDAACBCBBACAAXBDBADDCBDBBEACBACABDCCAX";
export const official2025Paper = "https://download.inep.gov.br/enamed/provas_e_gabaritos/2025_caderno_1_preliminar.pdf";
export const official2025Answers = "https://download.inep.gov.br/enamed/provas_e_gabaritos/2025_gabarito_caderno_1_v2.pdf";
