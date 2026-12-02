export const enamedAreas = ["Clínica Médica","Cirurgia Geral","Ginecologia e Obstetrícia","Pediatria","Medicina de Família e Comunidade","Saúde Mental","Saúde Coletiva"] as const;
export type EnamedQuestion = {id:string;area:string;stem:string;options:string[];key:string;explanation:string;difficulty?:"básica"|"intermediária"|"avançada"};
export const enamedQuestions:EnamedQuestion[] = [
  {
    "id": "e1","difficulty":"intermediária",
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
    "id": "e2","difficulty":"básica",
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
    "id": "e3","difficulty":"intermediária",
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
    "id": "e4","difficulty":"básica",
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
    "id": "e5","difficulty":"intermediária",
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
    "id": "e6","difficulty":"básica",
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
    "id": "e7","difficulty":"intermediária",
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
    "id": "e8","difficulty":"intermediária",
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
    "id": "e9","difficulty":"básica",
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
    "id": "e10","difficulty":"intermediária",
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
    "id": "e11","difficulty":"básica",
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
    "id": "e12","difficulty":"intermediária",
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
    "id": "e13","difficulty":"básica",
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
    "id": "e14","difficulty":"básica",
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
    "id": "e15","difficulty":"básica",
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
    "id": "e16","difficulty":"intermediária",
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
    "id": "e17","difficulty":"básica",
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
    "id": "e18","difficulty":"intermediária",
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
    "id": "e19","difficulty":"intermediária",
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
    "id": "e20","difficulty":"básica",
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
    "id": "e21","difficulty":"básica",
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
,
{"id":"e22","difficulty":"intermediária","area":"Clínica Médica","stem":"Paciente com anemia microcítica, ferritina baixa e saturação de transferrina reduzida. Qual diagnóstico é mais provável?","options":["Anemia megaloblástica","Anemia ferropriva","Anemia hemolítica autoimune","Policitemia"],"key":"B","explanation":"A ferritina reduzida indica depleção das reservas de ferro."},
{"id":"e23","difficulty":"intermediária","area":"Clínica Médica","stem":"Paciente apresenta poliúria, hipernatremia e urina persistentemente diluída. Qual alteração fisiológica deve ser investigada?","options":["Excesso de aldosterona isolado","Excesso de insulina","Deficiência ou resistência à vasopressina","Deficiência de eritropoetina"],"key":"C","explanation":"A vasopressina regula a concentração urinária."},
{"id":"e24","difficulty":"básica","area":"Clínica Médica","stem":"Paciente com fraqueza proximal, intolerância ao frio, constipação, TSH elevado e T4 livre reduzido. Qual diagnóstico?","options":["Hipertireoidismo primário","Hipotireoidismo central","Síndrome de Cushing","Hipotireoidismo primário"],"key":"D","explanation":"O TSH elevado com T4 livre baixo caracteriza falência tireoidiana primária."},
{"id":"e25","difficulty":"intermediária","area":"Clínica Médica","stem":"Paciente com edema, proteinúria de 5 g/dia e hipoalbuminemia. Qual síndrome predomina?","options":["Síndrome nefrótica","Síndrome nefrítica isolada","Diabetes insípido","Cistite"],"key":"A","explanation":"Proteinúria intensa e hipoalbuminemia caracterizam síndrome nefrótica."},
{"id":"e26","difficulty":"básica","area":"Clínica Médica","stem":"Paciente com dor torácica pleurítica que melhora ao inclinar o tronco para frente e atrito pericárdico. Qual hipótese?","options":["Angina estável","Pericardite aguda","Refluxo gastroesofágico","Estenose aórtica"],"key":"B","explanation":"Dor posicional e atrito são achados sugestivos de inflamação pericárdica."},
{"id":"e27","difficulty":"intermediária","area":"Cirurgia Geral","stem":"Paciente operado previamente apresenta distensão abdominal, vômitos e parada de eliminação de gases. Qual hipótese deve ser investigada?","options":["Hemorroidas","Fissura anal","Obstrução intestinal por aderências","Hepatite crônica"],"key":"C","explanation":"Cirurgia abdominal prévia aumenta o risco de obstrução por aderências."},
{"id":"e28","difficulty":"intermediária","area":"Cirurgia Geral","stem":"Paciente com hérnia inguinal dolorosa, irredutível e sinais sistêmicos apresenta suspeita de qual complicação?","options":["Hidrocele simples","Varicocele","Lipoma subcutâneo","Estrangulamento herniário"],"key":"D","explanation":"Dor, irreducibilidade e sinais sistêmicos levantam suspeita de comprometimento vascular."},
{"id":"e29","difficulty":"básica","area":"Cirurgia Geral","stem":"Paciente apresenta dor epigástrica irradiada para dorso e lipase superior a três vezes o limite normal. Qual hipótese?","options":["Pancreatite aguda","Apendicite","Cistite","Fissura anal"],"key":"A","explanation":"Dor típica e elevação importante de lipase sustentam o diagnóstico."},
{"id":"e30","difficulty":"básica","area":"Cirurgia Geral","stem":"Após cirurgia, ferida apresenta secreção purulenta e eritema local. Qual complicação é mais provável?","options":["Cicatrização fisiológica","Infecção do sítio cirúrgico","Queloide maduro","Hérnia hiatal"],"key":"B","explanation":"Secreção purulenta e inflamação local sugerem infecção."},
{"id":"e31","difficulty":"básica","area":"Cirurgia Geral","stem":"Paciente com dor anal intensa durante evacuação e pequena quantidade de sangue vivo no papel. Qual hipótese?","options":["Obstrução de intestino delgado","Colelitíase","Fissura anal","Pancreatite"],"key":"C","explanation":"Dor associada à evacuação e sangramento discreto são típicos de fissura."},
{"id":"e32","difficulty":"intermediária","area":"Ginecologia e Obstetrícia","stem":"Gestante Rh negativo não sensibilizada apresenta preocupação com aloimunização. Qual é o objetivo da imunoglobulina anti-D?","options":["Tratar anemia ferropriva","Induzir maturação pulmonar fetal","Prevenir diabetes gestacional","Prevenir sensibilização materna ao antígeno D"],"key":"D","explanation":"A profilaxia anti-D reduz a sensibilização materna em situações indicadas."},
{"id":"e33","difficulty":"básica","area":"Ginecologia e Obstetrícia","stem":"Mulher com corrimento fino homogêneo, odor característico e células-guia na microscopia. Qual hipótese?","options":["Vaginose bacteriana","Candidíase vulvovaginal","Herpes genital","Endometriose"],"key":"A","explanation":"Células-guia e corrimento homogêneo favorecem vaginose bacteriana."},
{"id":"e34","difficulty":"básica","area":"Ginecologia e Obstetrícia","stem":"Mulher com dor pélvica cíclica, dispareunia profunda e infertilidade. Qual hipótese?","options":["Cistite aguda","Endometriose","Vaginose bacteriana","Prolapso uterino isolado"],"key":"B","explanation":"A associação é sugestiva de endometriose."},
{"id":"e35","difficulty":"intermediária","area":"Ginecologia e Obstetrícia","stem":"Gestante no terceiro trimestre apresenta sangramento vaginal indolor. Qual diagnóstico placentário deve ser considerado?","options":["Atonia uterina pós-parto","Gestação ectópica tubária","Placenta prévia","Dismenorreia"],"key":"C","explanation":"Placenta prévia pode manifestar-se por sangramento indolor na segunda metade da gestação."},
{"id":"e36","difficulty":"básica","area":"Ginecologia e Obstetrícia","stem":"Mulher na pós-menopausa relata novo sangramento vaginal. Qual princípio de avaliação é adequado?","options":["Considerar sempre fisiológico","Dispensar investigação se indolor","Atribuir automaticamente à infecção urinária","Investigar causas endometriais, inclusive malignidade"],"key":"D","explanation":"Sangramento pós-menopausa exige avaliação etiológica."},
{"id":"e37","difficulty":"básica","area":"Pediatria","stem":"Lactente apresenta coriza, tosse, sibilos e primeiro episódio de dificuldade respiratória após infecção viral. Qual hipótese?","options":["Bronquiolite","Fibrose pulmonar idiopática","Tuberculose miliar obrigatoriamente","Crupe"],"key":"A","explanation":"O primeiro episódio de sibilância em lactente após pródromo viral sugere bronquiolite."},
{"id":"e38","difficulty":"intermediária","area":"Pediatria","stem":"Criança com edema periorbitário, urina escura e hipertensão após infecção de garganta. Qual síndrome?","options":["Síndrome nefrótica pura","Síndrome nefrítica","Diabetes insípido","Cólica biliar"],"key":"B","explanation":"Hematúria, edema e hipertensão sugerem inflamação glomerular."},
{"id":"e39","difficulty":"básica","area":"Pediatria","stem":"Criança com febre prolongada, conjuntivite bilateral não purulenta, alterações orais e exantema. Qual doença deve ser considerada?","options":["Varicela típica","Escabiose","Doença de Kawasaki","Dermatite de contato"],"key":"C","explanation":"O conjunto de sinais mucocutâneos e febre persistente sugere Kawasaki."},
{"id":"e40","difficulty":"intermediária","area":"Pediatria","stem":"Lactente com palidez e alimentação complementar pobre em ferro apresenta microcitose. Qual deficiência é mais provável?","options":["Vitamina B12","Vitamina D","Vitamina K","Ferro"],"key":"D","explanation":"A deficiência de ferro é causa frequente de anemia microcítica."},
{"id":"e41","difficulty":"básica","area":"Pediatria","stem":"Criança com episódios de dor abdominal intensa intermitente, vômitos e massa abdominal palpável. Qual hipótese?","options":["Invaginação intestinal","Refluxo fisiológico","Faringite viral","Constipação funcional obrigatoriamente"],"key":"A","explanation":"Dor episódica e massa abdominal sugerem invaginação."},
{"id":"e42","difficulty":"básica","area":"Medicina de Família e Comunidade","stem":"Uma UBS acompanha a mesma família durante vários anos, inclusive em períodos sem doença. Qual atributo da APS?","options":["Centralização hospitalar","Longitudinalidade","Vigilância de fronteiras","Atenção exclusivamente episódica"],"key":"B","explanation":"Longitudinalidade é a relação continuada entre equipe e pessoa ao longo do tempo."},
{"id":"e43","difficulty":"intermediária","area":"Medicina de Família e Comunidade","stem":"Equipe identifica múltiplas necessidades clínicas e sociais de uma pessoa e articula ações preventivas e terapêuticas. Qual atributo?","options":["Especialização exclusiva","Fragmentação","Integralidade","Acesso exclusivamente digital"],"key":"C","explanation":"Integralidade considera necessidades diversas e oferta articulada de cuidados."},
{"id":"e44","difficulty":"básica","area":"Medicina de Família e Comunidade","stem":"Paciente deseja interromper um tratamento após discutir riscos e benefícios. Qual princípio bioético orienta o respeito à decisão informada?","options":["Paternalismo obrigatório","Sigilo absoluto em qualquer situação","Hierarquia administrativa","Autonomia"],"key":"D","explanation":"Autonomia protege decisões informadas de pessoas capazes."},
{"id":"e45","difficulty":"básica","area":"Medicina de Família e Comunidade","stem":"Equipe analisa mapas de vulnerabilidade e necessidades de famílias cadastradas. Qual processo está realizando?","options":["Territorialização","Auditoria contábil","Internação compulsória","Triagem exclusivamente hospitalar"],"key":"A","explanation":"Territorialização identifica características e necessidades da população adscrita."},
{"id":"e46","difficulty":"intermediária","area":"Medicina de Família e Comunidade","stem":"Paciente usa vários medicamentos prescritos por diferentes profissionais. Qual ação reduz discrepâncias?","options":["Suspensão indiscriminada","Reconciliação medicamentosa","Duplicação das prescrições","Ignorar medicamentos sem receita"],"key":"B","explanation":"Reconciliação compara listas e identifica divergências."},
{"id":"e47","difficulty":"básica","area":"Saúde Mental","stem":"Paciente apresenta crises súbitas de medo intenso, palpitações e sensação de morte iminente, com pico em minutos. Qual fenômeno?","options":["Episódio maníaco","Delirium","Ataque de pânico","Compulsão isolada"],"key":"C","explanation":"Ataques de pânico têm início abrupto e pico rápido."},
{"id":"e48","difficulty":"básica","area":"Saúde Mental","stem":"Pessoa apresenta pensamentos intrusivos indesejados e rituais repetitivos para aliviar ansiedade. Qual hipótese?","options":["Transtorno bipolar necessariamente","Delirium","Demência vascular","Transtorno obsessivo-compulsivo"],"key":"D","explanation":"Obsessões e compulsões são características centrais do TOC."},
{"id":"e49","difficulty":"intermediária","area":"Saúde Mental","stem":"Paciente com humor deprimido e perda de interesse persistentes apresenta prejuízo funcional. Qual dimensão precisa ser avaliada prioritariamente junto à investigação diagnóstica?","options":["Risco de suicídio","Preferência musical","Dominância manual","Tipo sanguíneo"],"key":"A","explanation":"A avaliação de segurança integra a investigação de sintomas depressivos."},
{"id":"e50","difficulty":"básica","area":"Saúde Mental","stem":"Paciente após evento traumático apresenta revivescências, evitação e hipervigilância persistentes por meses. Qual hipótese?","options":["Fobia específica obrigatoriamente","Transtorno de estresse pós-traumático","Mania","Delirium"],"key":"B","explanation":"Esses grupos de sintomas após trauma sugerem TEPT."},
{"id":"e51","difficulty":"básica","area":"Saúde Mental","stem":"Pessoa apresenta preocupação excessiva em múltiplos domínios, difícil de controlar, por mais de seis meses. Qual hipótese?","options":["Ataque de pânico isolado","Delirium","Transtorno de ansiedade generalizada","Episódio maníaco"],"key":"C","explanation":"Preocupação persistente e abrangente é característica de ansiedade generalizada."},
{"id":"e52","difficulty":"intermediária","area":"Saúde Coletiva","stem":"Estudo acompanha pessoas expostas e não expostas ao longo do tempo para medir novos casos. Qual desenho?","options":["Caso-controle","Transversal","Relato de caso","Coorte"],"key":"D","explanation":"Coortes acompanham grupos para estimar incidência e associação com exposição."},
{"id":"e53","difficulty":"básica","area":"Saúde Coletiva","stem":"Pesquisadores selecionam pessoas com e sem uma doença e investigam exposições anteriores. Qual desenho?","options":["Caso-controle","Ensaio clínico randomizado","Coorte prospectiva","Série temporal exclusivamente"],"key":"A","explanation":"A seleção pelo desfecho caracteriza estudo caso-controle."},
{"id":"e54","difficulty":"básica","area":"Saúde Coletiva","stem":"Em uma população de 1000 pessoas inicialmente sem doença, surgem 20 casos em um ano. Qual a incidência acumulada?","options":["20%","2%","0,2%","50%"],"key":"B","explanation":"A incidência acumulada é 20 dividido por 1000, ou 2%."},
{"id":"e55","difficulty":"intermediária","area":"Saúde Coletiva","stem":"Um teste identifica corretamente 90 de 100 indivíduos sem a doença. Qual propriedade corresponde a 90%?","options":["Sensibilidade","Incidência","Especificidade","Letalidade"],"key":"C","explanation":"Especificidade é a proporção de verdadeiros negativos entre não doentes."},
{"id":"e56","difficulty":"intermediária","area":"Saúde Coletiva","stem":"Uma intervenção reduz o risco de um evento de 10% para 5%. Qual a redução absoluta do risco?","options":["50 pontos percentuais","95 pontos percentuais","0,5 ponto percentual","5 pontos percentuais"],"key":"D","explanation":"A redução absoluta é a diferença entre os riscos: 10% menos 5%."}
,
{"id":"e57","area":"Clínica Médica","difficulty":"intermediária","stem":"Paciente com dispneia, hemoglobina 8 g/dL, VCM 112 fL, parestesias e perda de sensibilidade vibratória. Qual deficiência integra melhor os achados?","options":["Ferro","Folato isoladamente","Vitamina B12","Vitamina C"],"key":"C","explanation":"A deficiência de B12 pode causar anemia macrocítica e manifestações neurológicas."},
{"id":"e58","area":"Clínica Médica","difficulty":"avançada","stem":"Paciente com sódio 122 mmol/L, osmolaridade plasmática baixa, urina concentrada e euvolemia clínica. Funções adrenal, renal e tireoidiana preservadas. Qual hipótese?","options":["Diabetes insípido central","Hipernatremia por perda de água","Polidipsia primária com urina maximamente diluída","Síndrome de secreção inapropriada de ADH"],"key":"D","explanation":"Hiponatremia hipotônica euvolêmica com concentração urinária inadequada sugere SIADH."},
{"id":"e59","area":"Cirurgia Geral","difficulty":"intermediária","stem":"Paciente com fibrilação atrial apresenta dor abdominal súbita intensa, inicialmente desproporcional ao exame físico. Qual hipótese vascular deve ser priorizada?","options":["Isquemia mesentérica aguda","Diverticulite não complicada","Dispepsia funcional","Colecistite crônica"],"key":"A","explanation":"A fibrilação atrial é fator de risco embólico; dor desproporcional sugere isquemia mesentérica."},
{"id":"e60","area":"Cirurgia Geral","difficulty":"avançada","stem":"Após trauma abdominal fechado, paciente estável apresenta lesão esplênica na tomografia, sem sinais de peritonite. Qual fator é central para decidir entre observação monitorada e intervenção?","options":["Idade isoladamente","Estabilidade hemodinâmica e características da lesão","Presença de equimose superficial isolada","Grupo sanguíneo"],"key":"B","explanation":"A decisão depende da estabilidade, anatomia da lesão e capacidade de monitorização e intervenção."},
{"id":"e61","area":"Ginecologia e Obstetrícia","difficulty":"intermediária","stem":"Gestante apresenta hipertensão após 20 semanas, plaquetopenia, elevação de transaminases e evidências de hemólise. Qual síndrome explica o conjunto?","options":["Colestase gestacional isolada","Hiperêmese gravídica","HELLP","Diabetes gestacional"],"key":"C","explanation":"HELLP reúne hemólise, elevação de enzimas hepáticas e plaquetopenia."},
{"id":"e62","area":"Ginecologia e Obstetrícia","difficulty":"avançada","stem":"Mulher com amenorreia, galactorreia, teste de gravidez negativo e prolactina elevada usa antagonista dopaminérgico. Qual mecanismo explica a alteração?","options":["Estimulação direta dos receptores de insulina","Aumento da secreção de aldosterona","Bloqueio da síntese de cortisol","Redução da inibição dopaminérgica da secreção de prolactina"],"key":"D","explanation":"A dopamina exerce inibição tônica sobre a secreção de prolactina."},
{"id":"e63","area":"Pediatria","difficulty":"intermediária","stem":"Criança com poliúria, polidipsia, emagrecimento e hiperglicemia apresenta respiração profunda e cetonemia. Qual exame caracteriza o componente ácido-base da complicação?","options":["Gasometria com avaliação de pH e bicarbonato","Dosagem isolada de colesterol","Hemograma isolado","Radiografia de tórax"],"key":"A","explanation":"A gasometria permite avaliar a acidose metabólica associada à cetose."},
{"id":"e64","area":"Pediatria","difficulty":"avançada","stem":"Criança com anemia, icterícia, reticulocitose e esplenomegalia apresenta teste direto de antiglobulina negativo e esferócitos. Qual hipótese hereditária deve ser investigada?","options":["Anemia ferropriva","Esferocitose hereditária","Anemia aplástica","Deficiência isolada de folato"],"key":"B","explanation":"Esferócitos com hemólise e teste de antiglobulina negativo sugerem defeito hereditário de membrana."},
{"id":"e65","area":"Medicina de Família e Comunidade","difficulty":"intermediária","stem":"Pessoa idosa com multimorbidade recebe recomendações conflitantes de especialistas. Qual abordagem melhor concilia segurança e preferências?","options":["Aplicar todas as recomendações sem conciliação","Escolher apenas a recomendação mais recente","Revisão compartilhada das prioridades e coordenação das condutas","Interromper acompanhamento na APS"],"key":"C","explanation":"A coordenação centrada na pessoa permite avaliar benefícios, riscos e carga terapêutica."},
{"id":"e66","area":"Medicina de Família e Comunidade","difficulty":"avançada","stem":"Pessoa assintomática solicita rastreamento sem indicação estabelecida. Qual abordagem favorece decisão informada?","options":["Solicitar todos os exames disponíveis","Garantir que qualquer rastreamento reduz mortalidade","Recusar diálogo sobre o exame","Discutir benefícios, falsos positivos e sobrediagnóstico"],"key":"D","explanation":"A decisão compartilhada considera benefícios e danos do rastreamento."},
{"id":"e67","area":"Saúde Mental","difficulty":"intermediária","stem":"Paciente internado com uso crônico de álcool desenvolve tremores, sudorese e agitação após interrupção abrupta. Qual hipótese deve ser avaliada?","options":["Síndrome de abstinência alcoólica","Intoxicação por opioides","Transtorno obsessivo-compulsivo","Demência de evolução insidiosa"],"key":"A","explanation":"A relação temporal com a interrupção e hiperatividade autonômica sugere abstinência."},
{"id":"e68","area":"Saúde Mental","difficulty":"avançada","stem":"Pessoa com sintomas psicóticos apresenta febre, rigidez intensa e instabilidade autonômica após introdução de antipsicótico. Qual complicação deve ser considerada urgentemente?","options":["Transtorno de pânico","Síndrome neuroléptica maligna","Distimia","Acatisia isolada"],"key":"B","explanation":"Febre, rigidez e disfunção autonômica após exposição a antipsicótico sugerem síndrome neuroléptica maligna."},
{"id":"e69","area":"Saúde Coletiva","difficulty":"intermediária","stem":"Em estudo de coorte, 40 de 200 expostos e 10 de 200 não expostos adoecem. Qual o risco relativo?","options":["2","0,25","4","0,15"],"key":"C","explanation":"Os riscos são 20% e 5%; a razão é 4."},
{"id":"e70","area":"Saúde Coletiva","difficulty":"avançada","stem":"Um teste com sensibilidade e especificidade constantes é aplicado a população com prevalência menor. Qual mudança é esperada?","options":["Aumento obrigatório da sensibilidade","Redução obrigatória da especificidade","Aumento da incidência causada pelo teste","Redução do valor preditivo positivo"],"key":"D","explanation":"Com menor prevalência, a proporção de verdadeiros positivos entre resultados positivos tende a cair."}
,
{"id":"e71","area":"Clínica Médica","difficulty":"avançada","stem":"Paciente com febre, sopro cardíaco novo e hemoculturas repetidamente positivas para Staphylococcus aureus. Qual investigação cardíaca é prioritária?","options":["Teste ergométrico","Escore de cálcio coronariano","Holter isolado","Ecocardiografia para investigar endocardite"],"key":"D","explanation":"Bacteremia por S. aureus associada a sopro exige investigação de endocardite."},
{"id":"e72","area":"Clínica Médica","difficulty":"intermediária","stem":"Paciente com cirrose apresenta ascite e febre. Líquido ascítico contém 350 neutrófilos/mm³. Qual diagnóstico deve ser considerado?","options":["Peritonite bacteriana espontânea","Ascite não infectada","Síndrome hepatorrenal isolada","Encefalopatia hepática isolada"],"key":"A","explanation":"Contagem de neutrófilos igual ou superior a 250/mm³ sustenta o diagnóstico no contexto apropriado."},
{"id":"e73","area":"Clínica Médica","difficulty":"intermediária","stem":"Paciente com fraqueza flutuante, ptose e diplopia que pioram ao longo do dia, sem déficit sensitivo. Qual hipótese?","options":["Polineuropatia sensitiva","Miastenia gravis","Doença de Parkinson","Esclerose lateral amiotrófica necessariamente"],"key":"B","explanation":"Fatigabilidade e comprometimento ocular sugerem disfunção da junção neuromuscular."},
{"id":"e74","area":"Cirurgia Geral","difficulty":"avançada","stem":"Paciente com icterícia, febre e dor no hipocôndrio direito apresenta dilatação de vias biliares. Qual hipótese prioritária?","options":["Hepatite crônica assintomática","Cólica biliar simples","Colangite aguda","Gastrite"],"key":"C","explanation":"A tríade de Charcot sugere infecção biliar associada à obstrução."},
{"id":"e75","area":"Cirurgia Geral","difficulty":"intermediária","stem":"Paciente com dor súbita em membro inferior, palidez, ausência de pulso e parestesias. Qual hipótese?","options":["Insuficiência venosa crônica","Linfedema primário","Dermatite de contato","Isquemia arterial aguda"],"key":"D","explanation":"Déficit súbito de perfusão e sinais neurológicos sugerem isquemia arterial ameaçadora do membro."},
{"id":"e76","area":"Cirurgia Geral","difficulty":"intermediária","stem":"Paciente com dor abdominal e rigidez difusa apresenta ar livre subdiafragmático. Qual mecanismo explica melhor o achado?","options":["Perfuração de víscera oca","Obstrução urinária baixa","Hepatite viral","Ascite por hipertensão portal"],"key":"A","explanation":"Pneumoperitônio associado a peritonismo sugere perfuração gastrointestinal."},
{"id":"e77","area":"Ginecologia e Obstetrícia","difficulty":"avançada","stem":"Gestante de 35 semanas apresenta prurido predominante em palmas e plantas, sem lesões cutâneas primárias. Qual exame auxilia na investigação de colestase gestacional?","options":["Troponina","Ácidos biliares séricos","Amilase urinária","Hemoglobina glicada isolada"],"key":"B","explanation":"A dosagem de ácidos biliares auxilia no diagnóstico de colestase intra-hepática da gestação."},
{"id":"e78","area":"Ginecologia e Obstetrícia","difficulty":"intermediária","stem":"Mulher com ciclos irregulares e hiperandrogenismo clínico procura avaliação. Qual condição deve ser considerada após exclusão de outras causas?","options":["Insuficiência ovariana obrigatoriamente","Endometrite aguda","Síndrome dos ovários policísticos","Gestação ectópica"],"key":"C","explanation":"Disfunção ovulatória e hiperandrogenismo são critérios relevantes para SOP."},
{"id":"e79","area":"Ginecologia e Obstetrícia","difficulty":"intermediária","stem":"Gestante apresenta dor abdominal súbita, sangramento vaginal e hipertonia uterina. Qual hipótese obstétrica é prioritária?","options":["Placenta prévia típica","Vaginose bacteriana","Hiperêmese gravídica","Descolamento prematuro de placenta"],"key":"D","explanation":"Dor e hipertonia uterina associadas a sangramento sugerem descolamento placentário."},
{"id":"e80","area":"Pediatria","difficulty":"avançada","stem":"Recém-nascido apresenta vômitos biliosos e distensão abdominal. Qual princípio deve orientar a avaliação?","options":["Investigar urgentemente obstrução intestinal","Considerar refluxo fisiológico sem investigação","Iniciar alimentação complementar","Aguardar consulta de rotina"],"key":"A","explanation":"Vômitos biliosos neonatais são sinal de alerta para obstrução, inclusive volvo."},
{"id":"e81","area":"Pediatria","difficulty":"intermediária","stem":"Criança com febre, petéquias disseminadas e sinais de hipoperfusão. Qual prioridade?","options":["Aguardar resolução espontânea","Avaliação e tratamento emergencial de possível sepse","Agendar avaliação dermatológica eletiva","Investigar apenas alergia alimentar"],"key":"B","explanation":"Febre com petéquias e instabilidade exige avaliação emergencial de infecção invasiva."},
{"id":"e82","area":"Pediatria","difficulty":"intermediária","stem":"Criança com baixa estatura apresenta desaceleração da velocidade de crescimento em medidas seriadas. Qual informação é especialmente relevante?","options":["Uma medida isolada de peso ao nascer","Cor dos olhos","Curva longitudinal de crescimento","Grupo sanguíneo"],"key":"C","explanation":"A trajetória e a velocidade de crescimento ajudam a identificar alterações patológicas."},
{"id":"e83","area":"Medicina de Família e Comunidade","difficulty":"avançada","stem":"Paciente com doença avançada deseja priorizar conforto e permanecer em casa. Qual abordagem é apropriada?","options":["Suspender automaticamente todo tratamento","Excluir a família de qualquer discussão","Adiar controle de sintomas até internação","Planejamento compartilhado de cuidados paliativos"],"key":"D","explanation":"Cuidados paliativos integram controle de sintomas e objetivos definidos com a pessoa."},
{"id":"e84","area":"Medicina de Família e Comunidade","difficulty":"intermediária","stem":"Equipe identifica faltas recorrentes de pacientes em tratamento de tuberculose. Qual estratégia favorece continuidade?","options":["Investigar barreiras e organizar busca ativa respeitosa","Excluir pacientes faltosos do cadastro","Restringir acesso a consultas","Divulgar nomes publicamente"],"key":"A","explanation":"Busca ativa e apoio individualizado favorecem continuidade sem violar confidencialidade."},
{"id":"e85","area":"Medicina de Família e Comunidade","difficulty":"intermediária","stem":"Pessoa relata violência doméstica em consulta privada. Qual abordagem inicial é adequada?","options":["Confrontar imediatamente o agressor sem avaliar risco","Acolher, avaliar segurança e orientar rede de proteção conforme deveres legais","Exigir denúncia como condição de atendimento","Desconsiderar relato sem lesões visíveis"],"key":"B","explanation":"A abordagem deve ser acolhedora, avaliar riscos e respeitar obrigações legais de proteção."},
{"id":"e86","area":"Saúde Mental","difficulty":"avançada","stem":"Paciente apresenta inquietação motora e necessidade irresistível de se movimentar após início de antipsicótico. Qual efeito adverso é provável?","options":["Discinesia tardia obrigatoriamente","Catatonia","Acatisia","Delirium hipoativo"],"key":"C","explanation":"Acatisia caracteriza-se por inquietação subjetiva e motora."},
{"id":"e87","area":"Saúde Mental","difficulty":"intermediária","stem":"Pessoa apresenta medo intenso de avaliação negativa em situações sociais, com evitação persistente e prejuízo funcional. Qual hipótese?","options":["Transtorno de pânico necessariamente","Mania","Transtorno neurocognitivo maior","Transtorno de ansiedade social"],"key":"D","explanation":"Medo de escrutínio e evitação de situações sociais caracterizam ansiedade social."},
{"id":"e88","area":"Saúde Mental","difficulty":"intermediária","stem":"Paciente com uso prolongado de lítio apresenta vômitos, tremor grosseiro e ataxia após desidratação. Qual hipótese exige avaliação urgente?","options":["Toxicidade por lítio","Abstinência de nicotina","Fobia específica","Episódio hipomaníaco isolado"],"key":"A","explanation":"Desidratação pode reduzir a depuração de lítio; sintomas gastrointestinais e neurológicos sugerem toxicidade."},
{"id":"e89","area":"Saúde Coletiva","difficulty":"avançada","stem":"Em ensaio clínico, o risco de evento é 12% no controle e 8% na intervenção. Qual o número necessário para tratar no período estudado?","options":["4","25","12","50"],"key":"B","explanation":"A redução absoluta é 0,04; seu inverso é 25."},
{"id":"e90","area":"Saúde Coletiva","difficulty":"intermediária","stem":"Em estudo transversal, exposição e desfecho são medidos simultaneamente. Qual limitação é particularmente importante?","options":["Impossibilidade de estimar prevalência","Obrigatoriedade de randomização","Dificuldade de estabelecer temporalidade","Impossibilidade de estudar associações"],"key":"C","explanation":"A simultaneidade dificulta determinar se a exposição precedeu o desfecho."},
{"id":"e91","area":"Saúde Coletiva","difficulty":"intermediária","stem":"Estudo sobre café e doença cardiovascular encontra associação que diminui após ajuste por tabagismo. Qual fenômeno pode explicar a diferença?","options":["Erro aleatório necessariamente","Efeito placebo","Viés de publicação necessariamente","Confundimento"],"key":"D","explanation":"Tabagismo pode estar associado à exposição e ao desfecho, distorcendo a associação bruta."}
,
{"id":"e92","area":"Clínica Médica","difficulty":"intermediária","stem":"Paciente com tosse crônica, tabagismo e dispneia apresenta relação VEF1/CVF pós-broncodilatador de 0,58. Qual padrão ventilatório é demonstrado?","options":["Obstrução persistente ao fluxo aéreo","Restrição confirmada","Espirometria normal","Hiperventilação isolada"],"key":"A","explanation":"A relação reduzida após broncodilatador indica obstrução persistente; a etiologia depende do contexto clínico."},
{"id":"e93","area":"Clínica Médica","difficulty":"intermediária","stem":"Paciente com insuficiência renal apresenta potássio de 6,8 mmol/L e ondas T apiculadas. Qual risco imediato justifica atendimento emergencial?","options":["Anemia megaloblástica","Arritmia cardíaca potencialmente fatal","Hipertensão portal","Hipoglicemia crônica"],"key":"B","explanation":"Hipercalemia com alterações eletrocardiográficas indica risco de arritmias graves."},
{"id":"e94","area":"Clínica Médica","difficulty":"intermediária","stem":"Paciente com hipercalcemia persistente e PTH inadequadamente elevado. Qual mecanismo é mais provável?","options":["Hipercalcemia por PTHrP com supressão de PTH","Hipocalcemia por deficiência de vitamina D","Hipercalcemia dependente de PTH","Hipoparatireoidismo"],"key":"C","explanation":"Na hipercalcemia, o PTH deveria estar suprimido; elevação inadequada sugere mecanismo dependente de PTH."},
{"id":"e95","area":"Cirurgia Geral","difficulty":"intermediária","stem":"Paciente com dor em flanco irradiada para virilha, febre e hidronefrose associada a cálculo ureteral. Qual princípio é prioritário?","options":["Litotripsia eletiva sem tratar infecção","Observação domiciliar exclusiva","Restrição hídrica isolada","Avaliação urgente para drenagem da via urinária infectada e tratamento antimicrobiano"],"key":"D","explanation":"Obstrução urinária infectada é emergência que requer controle da infecção e descompressão."},
{"id":"e96","area":"Cirurgia Geral","difficulty":"intermediária","stem":"Paciente apresenta abaulamento em cicatriz abdominal que aumenta com esforço e é redutível. Qual diagnóstico?","options":["Hérnia incisional","Abscesso intra-abdominal","Hematoma retroperitoneal","Diástase sem defeito fascial necessariamente"],"key":"A","explanation":"A protrusão redutível em cicatriz operatória sugere defeito fascial incisional."},
{"id":"e97","area":"Cirurgia Geral","difficulty":"intermediária","stem":"Paciente com dor e edema unilateral de perna após cirurgia apresenta suspeita de trombose venosa profunda. Qual exame de imagem é usualmente inicial?","options":["Radiografia simples da perna","Ultrassonografia venosa com compressão","Endoscopia digestiva","Cintilografia óssea"],"key":"B","explanation":"A ultrassonografia compressiva avalia a compressibilidade venosa e auxilia no diagnóstico de TVP."},
{"id":"e98","area":"Ginecologia e Obstetrícia","difficulty":"intermediária","stem":"Gestante com ruptura de membranas apresenta febre, taquicardia fetal e dor uterina. Qual complicação deve ser considerada?","options":["Placenta prévia isolada","Diabetes gestacional","Infecção intra-amniótica","Colestase gestacional"],"key":"C","explanation":"Febre materna associada a sinais uterinos e fetais sugere infecção intra-amniótica."},
{"id":"e99","area":"Ginecologia e Obstetrícia","difficulty":"intermediária","stem":"Puérpera apresenta dor mamária localizada, eritema e febre durante amamentação. Qual hipótese é mais provável?","options":["Fibroadenoma assintomático","Galactorreia fisiológica isolada","Endometriose","Mastite lactacional"],"key":"D","explanation":"Inflamação mamária localizada com sintomas sistêmicos durante lactação sugere mastite."},
{"id":"e100","area":"Ginecologia e Obstetrícia","difficulty":"intermediária","stem":"Mulher com dor pélvica aguda unilateral, náuseas e massa anexial apresenta suspeita de torção ovariana. Qual princípio orienta a conduta?","options":["Avaliação ginecológica urgente","Aguardar resolução por vários ciclos","Iniciar rastreamento cervical como única medida","Excluir torção apenas por fluxo Doppler presente"],"key":"A","explanation":"Torção ameaça a viabilidade ovariana e fluxo Doppler preservado não a exclui."},
{"id":"e101","area":"Pediatria","difficulty":"intermediária","stem":"Lactente com tosse paroxística, guincho inspiratório e vômitos após tosse. Qual hipótese infecciosa?","options":["Crupe","Coqueluche","Rinite alérgica isolada","Otite externa"],"key":"B","explanation":"Paroxismos de tosse e vômitos pós-tosse são característicos de coqueluche."},
{"id":"e102","area":"Pediatria","difficulty":"intermediária","stem":"Criança apresenta febre, odinofagia, exantema áspero e língua em framboesa. Qual hipótese?","options":["Rubéola necessariamente","Dermatite atópica","Escarlatina","Molusco contagioso"],"key":"C","explanation":"Exantema escarlatiniforme associado a faringite sugere infecção estreptocócica."},
{"id":"e103","area":"Pediatria","difficulty":"intermediária","stem":"Recém-nascido com dificuldade de sucção, letargia e instabilidade térmica. Qual condição deve ser excluída urgentemente?","options":["Cólica fisiológica isolada","Dentição","Rinite alérgica","Sepse neonatal"],"key":"D","explanation":"Sinais inespecíficos de deterioração neonatal podem indicar infecção sistêmica grave."},
{"id":"e104","area":"Medicina de Família e Comunidade","difficulty":"intermediária","stem":"Paciente com baixa escolaridade recebe orientações complexas sobre medicamentos. Qual técnica verifica a compreensão sem constrangimento?","options":["Pedir que explique com suas palavras como utilizará os medicamentos","Perguntar apenas se entendeu","Entregar bula sem diálogo","Transferir responsabilidade ao acompanhante"],"key":"A","explanation":"A técnica teach-back verifica a clareza da comunicação e permite corrigir mal-entendidos."},
{"id":"e105","area":"Medicina de Família e Comunidade","difficulty":"intermediária","stem":"Equipe de APS acompanha pessoa com tabagismo que não deseja parar neste momento. Qual abordagem respeita autonomia e favorece mudança futura?","options":["Encerrar acompanhamento","Explorar ambivalência e oferecer apoio sem coerção","Exigir abstinência antes de consultas","Prescrever tratamento sem consentimento"],"key":"B","explanation":"Entrevista motivacional explora razões e disposição para mudança respeitando autonomia."},
{"id":"e106","area":"Medicina de Família e Comunidade","difficulty":"intermediária","stem":"Pessoa com diabetes apresenta insegurança alimentar e dificuldade de seguir plano alimentar. Qual intervenção é mais adequada?","options":["Prescrever dieta inacessível sem discussão","Classificar automaticamente como não aderente","Adaptar o plano à realidade e articular apoio social","Suspender acompanhamento"],"key":"C","explanation":"Determinantes sociais interferem na viabilidade terapêutica e devem integrar o plano de cuidado."},
{"id":"e107","area":"Saúde Mental","difficulty":"intermediária","stem":"Pessoa apresenta alucinações auditivas e delírios após uso recente de estimulantes. Qual informação é essencial para o diagnóstico diferencial?","options":["Preferência alimentar","Tipo sanguíneo","Dominância manual","Relação temporal entre sintomas e uso da substância"],"key":"D","explanation":"A cronologia auxilia a diferenciar psicose induzida por substância de transtorno psicótico primário."},
{"id":"e108","area":"Saúde Mental","difficulty":"intermediária","stem":"Paciente com depressão relata períodos anteriores de energia elevada e redução da necessidade de sono. Qual investigação é relevante antes de definir tratamento?","options":["História de mania ou hipomania","Apenas presença de fobia específica","Apenas hábitos alimentares","Apenas desempenho escolar infantil"],"key":"A","explanation":"História de elevação patológica do humor pode indicar transtorno bipolar e modificar a estratégia terapêutica."},
{"id":"e109","area":"Saúde Mental","difficulty":"intermediária","stem":"Idoso apresenta declínio cognitivo progressivo que compromete administração de finanças e medicamentos. Qual característica diferencia transtorno neurocognitivo maior do leve?","options":["Presença obrigatória de alucinações","Interferência na independência funcional","Início necessariamente abrupto","Ausência de queixas de memória"],"key":"B","explanation":"O comprometimento da independência nas atividades cotidianas é critério central de gravidade."},
{"id":"e110","area":"Saúde Coletiva","difficulty":"avançada","stem":"Em estudo diagnóstico, 80 de 100 doentes têm teste positivo e 10 de 100 não doentes têm teste positivo. Qual a razão de verossimilhança positiva?","options":["0,8","0,1","8","0,125"],"key":"C","explanation":"A razão positiva é sensibilidade dividida por um menos especificidade: 0,8/0,1 = 8."},
{"id":"e111","area":"Saúde Coletiva","difficulty":"avançada","stem":"Um estudo de rastreamento encontra maior sobrevida desde o diagnóstico sem redução da mortalidade populacional. Qual viés pode explicar o achado?","options":["Confundimento por indicação necessariamente","Viés de memória necessariamente","Erro de digitação","Viés de antecipação diagnóstica"],"key":"D","explanation":"Diagnosticar mais cedo pode aumentar o tempo medido de sobrevida sem alterar o momento da morte."},
{"id":"e112","area":"Saúde Coletiva","difficulty":"avançada","stem":"Ensaio randomizado analisa participantes conforme o grupo originalmente atribuído, independentemente da adesão. Qual estratégia analítica?","options":["Intenção de tratar","Análise por protocolo exclusivamente","Estudo ecológico","Pareamento retrospectivo"],"key":"A","explanation":"A intenção de tratar preserva a atribuição original e ajuda a manter benefícios da randomização."}
,
{"id":"e113","area":"Clínica Médica","difficulty":"intermediária","stem":"Paciente com dispneia súbita, taquicardia e dor pleurítica após imobilização prolongada. Qual hipótese vascular pulmonar deve ser investigada?","options":["Fibrose pulmonar crônica","Embolia pulmonar","Bronquite crônica isolada","Estenose mitral crônica"],"key":"B","explanation":"Imobilização aumenta o risco tromboembólico; início súbito e dor pleurítica são compatíveis com embolia pulmonar."},
{"id":"e114","area":"Clínica Médica","difficulty":"intermediária","stem":"Paciente com artrite simétrica de pequenas articulações das mãos, rigidez matinal prolongada e anticorpos anti-CCP positivos. Qual hipótese?","options":["Osteoartrose isolada","Artrite séptica monoarticular","Artrite reumatoide","Gota tofácea necessariamente"],"key":"C","explanation":"Poliartrite inflamatória simétrica e anti-CCP favorecem artrite reumatoide."},
{"id":"e115","area":"Clínica Médica","difficulty":"intermediária","stem":"Paciente com hipotensão, hiperpigmentação, hiponatremia e hipercalemia apresenta cortisol baixo e ACTH elevado. Qual diagnóstico?","options":["Insuficiência adrenal central","Hipercortisolismo","Hiperaldosteronismo primário","Insuficiência adrenal primária"],"key":"D","explanation":"ACTH elevado indica falência adrenal primária; deficiência mineralocorticoide explica a hipercalemia."},
{"id":"e116","area":"Cirurgia Geral","difficulty":"intermediária","stem":"Paciente apresenta disfagia progressiva inicialmente para sólidos, depois líquidos, associada a emagrecimento. Qual exame permite investigar lesão esofágica e obter biópsia?","options":["Endoscopia digestiva alta","Colonoscopia","Ultrassonografia renal","Espirometria"],"key":"A","explanation":"A endoscopia permite visualizar lesões esofágicas e coletar tecido para análise."},
{"id":"e117","area":"Cirurgia Geral","difficulty":"intermediária","stem":"Após queimadura em ambiente fechado, paciente apresenta rouquidão progressiva e fuligem na cavidade oral. Qual prioridade de avaliação?","options":["Avaliação estética da cicatriz","Permeabilidade e proteção da via aérea","Investigação de osteoporose","Teste ergométrico"],"key":"B","explanation":"Lesão inalatória pode produzir edema progressivo e comprometer a via aérea."},
{"id":"e118","area":"Cirurgia Geral","difficulty":"intermediária","stem":"Paciente com dor em fossa ilíaca esquerda, febre e tomografia mostrando inflamação pericólica junto a divertículos sigmoides. Qual diagnóstico?","options":["Apendicite típica","Colecistite","Diverticulite aguda","Pancreatite"],"key":"C","explanation":"Inflamação pericólica associada a divertículos é característica de diverticulite."},
{"id":"e119","area":"Ginecologia e Obstetrícia","difficulty":"intermediária","stem":"Mulher apresenta prurido vulvar intenso, corrimento grumoso e pH vaginal de 4,2. Qual hipótese?","options":["Vaginose bacteriana","Tricomoníase típica","Cervicite gonocócica necessariamente","Candidíase vulvovaginal"],"key":"D","explanation":"Prurido, corrimento grumoso e pH preservado favorecem candidíase."},
{"id":"e120","area":"Ginecologia e Obstetrícia","difficulty":"intermediária","stem":"Gestante com convulsão generalizada e hipertensão grave, sem outra causa identificada. Qual diagnóstico obstétrico?","options":["Eclâmpsia","Hipertensão gestacional não complicada","Diabetes gestacional","Hiperêmese gravídica"],"key":"A","explanation":"Convulsão associada à doença hipertensiva gestacional, sem causa alternativa, caracteriza eclâmpsia."},
{"id":"e121","area":"Ginecologia e Obstetrícia","difficulty":"intermediária","stem":"Mulher com infertilidade apresenta ondas de calor, amenorreia e FSH persistentemente elevado antes dos 40 anos. Qual hipótese?","options":["Amenorreia hipotalâmica típica","Insuficiência ovariana prematura","Hiperprolactinemia necessariamente","Síndrome dos ovários policísticos típica"],"key":"B","explanation":"FSH elevado indica redução da função ovariana; idade inferior a 40 anos sugere insuficiência ovariana prematura."},
{"id":"e122","area":"Pediatria","difficulty":"intermediária","stem":"Criança apresenta edema generalizado, proteinúria intensa, albumina baixa e função renal preservada. Qual síndrome?","options":["Síndrome nefrítica isolada","Infecção urinária baixa","Síndrome nefrótica","Diabetes insípido"],"key":"C","explanation":"Perda urinária intensa de proteínas com hipoalbuminemia e edema caracteriza síndrome nefrótica."},
{"id":"e123","area":"Pediatria","difficulty":"intermediária","stem":"Criança com febre, claudicação e dor intensa à mobilização passiva do quadril apresenta suspeita de artrite séptica. Qual princípio?","options":["Retorno eletivo em seis meses","Repouso domiciliar como única medida","Excluir infecção pela ausência de trauma","Avaliação urgente para confirmação e tratamento da infecção articular"],"key":"D","explanation":"Infecção articular pode causar dano rápido e exige avaliação urgente."},
{"id":"e124","area":"Pediatria","difficulty":"intermediária","stem":"Lactente apresenta hipotonia, constipação, macroglossia e icterícia prolongada. Qual alteração endócrina deve ser investigada?","options":["Hipotireoidismo congênito","Hipertireoidismo neonatal típico","Hiperaldosteronismo","Diabetes insípido"],"key":"A","explanation":"Esses achados são compatíveis com deficiência de hormônios tireoidianos no período neonatal."},
{"id":"e125","area":"Medicina de Família e Comunidade","difficulty":"intermediária","stem":"Pessoa com perda auditiva encontra dificuldade para compreender orientações na UBS. Qual adaptação favorece acessibilidade?","options":["Falar exclusivamente com o acompanhante","Perguntar a preferência comunicacional e disponibilizar recursos adequados","Aumentar a velocidade da fala","Dispensar consentimento informado"],"key":"B","explanation":"Acessibilidade comunicacional permite participação autônoma nas decisões."},
{"id":"e126","area":"Medicina de Família e Comunidade","difficulty":"intermediária","stem":"Equipe revisa prescrições de idoso com quedas recorrentes e uso de sedativos. Qual objetivo da desprescrição planejada?","options":["Suspender todos os medicamentos simultaneamente","Eliminar apenas medicamentos de baixo custo","Reduzir medicamentos cujo risco supera o benefício individual","Substituir automaticamente todos por fitoterápicos"],"key":"C","explanation":"Desprescrição envolve revisão individualizada, retirada segura e monitoramento."},
{"id":"e127","area":"Medicina de Família e Comunidade","difficulty":"intermediária","stem":"Paciente solicita antibiótico para quadro compatível com resfriado viral sem sinais de complicação. Qual abordagem favorece uso racional?","options":["Prescrever para evitar qualquer retorno","Solicitar antibiótico de amplo espectro de rotina","Recusar atendimento","Explicar ausência de benefício esperado e orientar sinais de alerta"],"key":"D","explanation":"Comunicação sobre evolução esperada e sinais de alerta reduz uso desnecessário de antimicrobianos."},
{"id":"e128","area":"Saúde Mental","difficulty":"intermediária","stem":"Paciente apresenta mutismo, estupor e manutenção prolongada de posturas incomuns. Qual síndrome deve ser avaliada?","options":["Catatonia","Ataque de pânico","Fobia social","Insônia primária"],"key":"A","explanation":"Alterações psicomotoras como mutismo e posturas sustentadas sugerem catatonia."},
{"id":"e129","area":"Saúde Mental","difficulty":"intermediária","stem":"Pessoa apresenta episódios recorrentes de ingestão alimentar excessiva com perda de controle e comportamentos compensatórios. Qual hipótese?","options":["Transtorno de compulsão alimentar sem compensação","Bulimia nervosa","Transtorno de pânico","Delirium"],"key":"B","explanation":"Episódios de compulsão associados a compensação recorrente favorecem bulimia, após avaliação dos demais critérios."},
{"id":"e130","area":"Saúde Mental","difficulty":"intermediária","stem":"Paciente apresenta movimentos involuntários orofaciais após anos de exposição a antipsicóticos. Qual efeito adverso é provável?","options":["Acatisia isolada","Distonia aguda necessariamente","Discinesia tardia","Síndrome de abstinência alcoólica"],"key":"C","explanation":"Movimentos involuntários tardios, especialmente orofaciais, são compatíveis com discinesia tardia."},
{"id":"e131","area":"Saúde Coletiva","difficulty":"avançada","stem":"Município registra 30 óbitos entre 600 pessoas diagnosticadas com determinada doença. Qual a letalidade observada?","options":["0,5%","20%","30%","5%"],"key":"D","explanation":"Letalidade corresponde à proporção de óbitos entre casos: 30/600 = 5%."},
{"id":"e132","area":"Saúde Coletiva","difficulty":"avançada","stem":"Em estudo caso-controle, 60 casos e 30 controles foram expostos; 40 casos e 70 controles não foram expostos. Qual a razão de chances?","options":["3,5","2","0,29","1,5"],"key":"A","explanation":"A razão de chances é (60 × 70)/(40 × 30) = 3,5."},
{"id":"e133","area":"Saúde Coletiva","difficulty":"avançada","stem":"Um intervalo de confiança de 95% para risco relativo vai de 0,75 a 1,20. Qual interpretação é adequada?","options":["O efeito protetor está comprovado","O intervalo inclui o valor nulo de associação","O risco está comprovadamente aumentado","A equivalência clínica está demonstrada"],"key":"B","explanation":"O valor nulo do risco relativo é 1; sua inclusão impede rejeitar a hipótese nula no teste bilateral correspondente."}
,
{"id":"e134","area":"Clínica Médica","difficulty":"intermediária","stem":"Hemoptise, hematúria glomerular e infiltrados pulmonares bilaterais com anticorpo anti-MBG positivo. Qual hipótese?","options":["Asma","Cistite","Doença anti-membrana basal glomerular","Embolia isolada"],"key":"C","explanation":"O anticorpo anti-MBG associado à síndrome pulmão-rim favorece esse diagnóstico."},
{"id":"e135","area":"Clínica Médica","difficulty":"intermediária","stem":"Paciente com febre, artralgia e eritema malar apresenta proteinúria e complemento reduzido. Qual complicação investigar?","options":["Cistite simples","Litíase isolada","Diabetes insípido","Nefrite lúpica"],"key":"D","explanation":"Proteinúria e consumo de complemento no contexto de lúpus sugerem comprometimento renal."},
{"id":"e136","area":"Clínica Médica","difficulty":"intermediária","stem":"Paciente com icterícia, reticulocitose, LDH elevada e haptoglobina reduzida. Qual processo explica os exames?","options":["Hemólise","Deficiência isolada de ferro","Hipoplasia medular isolada","Hemoconcentração"],"key":"A","explanation":"A destruição eritrocitária eleva LDH e reticulócitos e reduz haptoglobina."},
{"id":"e137","area":"Clínica Médica","difficulty":"intermediária","stem":"Paciente com bradicinesia, rigidez e tremor de repouso assimétrico. Qual síndrome?","options":["Síndrome cerebelar pura","Parkinsonismo","Síndrome piramidal pura","Miopatia proximal"],"key":"B","explanation":"Bradicinesia associada a rigidez ou tremor de repouso caracteriza parkinsonismo."},
{"id":"e138","area":"Clínica Médica","difficulty":"intermediária","stem":"Paciente com febre, cefaleia, rigidez nucal e alteração de consciência. Qual hipótese exige avaliação imediata?","options":["Cefaleia tensional","Rinite alérgica","Meningite aguda","Neuralgia isolada"],"key":"C","explanation":"Sinais meníngeos associados a febre e alteração de consciência exigem avaliação urgente."},
{"id":"e139","area":"Clínica Médica","difficulty":"intermediária","stem":"Paciente com dor articular súbita e cristais aciculares com birrefringência negativa no líquido sinovial. Qual diagnóstico favorecido?","options":["Pseudogota","Osteoartrose","Artrite reumatoide","Gota"],"key":"D","explanation":"Cristais de urato monossódico apresentam birrefringência negativa; infecção concomitante deve ser considerada quando indicada."},
{"id":"e140","area":"Clínica Médica","difficulty":"intermediária","stem":"Paciente com hipocalemia, hipertensão resistente e renina suprimida. Qual condição investigar?","options":["Hiperaldosteronismo primário","Insuficiência adrenal primária","Diabetes insípido","Hipoparatireoidismo"],"key":"A","explanation":"Excesso autônomo de aldosterona pode causar hipertensão, hipocalemia e supressão da renina."},
{"id":"e141","area":"Cirurgia Geral","difficulty":"intermediária","stem":"Paciente com hematêmese e hipotensão apresenta suspeita de hemorragia digestiva alta. Qual prioridade inicial?","options":["Endoscopia eletiva sem estabilização","Estabilização hemodinâmica e avaliação urgente","Dieta oral imediata","Pesquisa de sangue oculto"],"key":"B","explanation":"A estabilização precede ou acompanha a investigação definitiva da hemorragia."},
{"id":"e142","area":"Cirurgia Geral","difficulty":"intermediária","stem":"Paciente apresenta massa cervical anterior que se move com deglutição. Qual exame inicial caracteriza nódulo tireoidiano?","options":["Colonoscopia","Radiografia de joelho","Ultrassonografia cervical","Espirometria"],"key":"C","explanation":"A ultrassonografia caracteriza tamanho e sinais de risco do nódulo."},
{"id":"e143","area":"Cirurgia Geral","difficulty":"intermediária","stem":"Após fratura de tíbia, paciente apresenta dor desproporcional e dor ao alongamento passivo dos músculos. Qual complicação?","options":["Tendinopatia crônica","Linfedema primário","Artrose","Síndrome compartimental aguda"],"key":"D","explanation":"Dor desproporcional e ao estiramento passivo são sinais de alerta para síndrome compartimental."},
{"id":"e144","area":"Cirurgia Geral","difficulty":"intermediária","stem":"Paciente com lesão cutânea pigmentada assimétrica, bordas irregulares e crescimento recente. Qual hipótese deve ser excluída?","options":["Melanoma","Lipoma","Acrocórdon","Cisto epidérmico típico"],"key":"A","explanation":"Assimetria, bordas irregulares e evolução são sinais de alerta para melanoma."},
{"id":"e145","area":"Cirurgia Geral","difficulty":"intermediária","stem":"Paciente com dor testicular súbita, náuseas e testículo elevado. Qual hipótese exige avaliação imediata?","options":["Hidrocele crônica","Torção testicular","Varicocele assintomática","Hiperplasia prostática"],"key":"B","explanation":"Torção compromete a perfusão testicular e é emergência."},
{"id":"e146","area":"Cirurgia Geral","difficulty":"intermediária","stem":"Paciente apresenta dor e tumoração perianal flutuante com febre. Qual hipótese?","options":["Hemorroida interna não complicada","Fissura crônica isolada","Abscesso perianal","Prolapso retal assintomático"],"key":"C","explanation":"Flutuação dolorosa e febre sugerem coleção infecciosa."},
{"id":"e147","area":"Cirurgia Geral","difficulty":"intermediária","stem":"Paciente com ferida traumática apresenta perda de sensibilidade distal e ausência de pulso. Qual avaliação é prioritária?","options":["Resultado estético tardio","Densitometria óssea","Teste de alergia","Integridade neurovascular do membro"],"key":"D","explanation":"Déficits de perfusão e sensibilidade podem indicar lesão vascular ou nervosa urgente."},
{"id":"e148","area":"Ginecologia e Obstetrícia","difficulty":"intermediária","stem":"Gestante com vômitos persistentes, perda ponderal e desidratação no primeiro trimestre. Qual hipótese?","options":["Hiperêmese gravídica","Colestase gestacional","Placenta prévia","Atonia uterina"],"key":"A","explanation":"Vômitos graves com comprometimento nutricional e hídrico sugerem hiperêmese."},
{"id":"e149","area":"Ginecologia e Obstetrícia","difficulty":"intermediária","stem":"Mulher apresenta corrimento espumoso, irritação vaginal e protozoários móveis na microscopia. Qual diagnóstico?","options":["Candidíase","Tricomoníase","Endometriose","Vaginose citolítica"],"key":"B","explanation":"Protozoários móveis compatíveis com T. vaginalis sustentam o diagnóstico."},
{"id":"e150","area":"Ginecologia e Obstetrícia","difficulty":"intermediária","stem":"Mulher com dor pélvica, febre e dor à mobilização cervical apresenta suspeita de qual síndrome?","options":["Dismenorreia primária","Menopausa fisiológica","Doença inflamatória pélvica","Mioma assintomático"],"key":"C","explanation":"Dor à mobilização cervical e sinais infecciosos favorecem DIP."},
{"id":"e151","area":"Ginecologia e Obstetrícia","difficulty":"intermediária","stem":"Gestante com crescimento fetal abaixo do esperado e Doppler umbilical alterado. Qual mecanismo deve ser investigado?","options":["Macrossomia constitucional","Polidrâmnio isolado","Gestação molar necessariamente","Insuficiência placentária"],"key":"D","explanation":"Alterações do fluxo umbilical podem indicar resistência placentária elevada."},
{"id":"e152","area":"Ginecologia e Obstetrícia","difficulty":"intermediária","stem":"Mulher com perda urinária ao tossir e espirrar, sem urgência precedente. Qual tipo de incontinência?","options":["De esforço","De urgência","Por transbordamento necessariamente","Funcional exclusivamente"],"key":"A","explanation":"Perda associada ao aumento da pressão abdominal caracteriza incontinência de esforço."},
{"id":"e153","area":"Ginecologia e Obstetrícia","difficulty":"intermediária","stem":"Puérpera apresenta febre, dor uterina e lóquios fétidos. Qual hipótese?","options":["Ingurgitamento mamário isolado","Endometrite puerperal","Depressão pós-parto","Cistite necessariamente"],"key":"B","explanation":"Febre e sensibilidade uterina com lóquios alterados sugerem infecção endometrial."},
{"id":"e154","area":"Ginecologia e Obstetrícia","difficulty":"intermediária","stem":"Mulher com sangramento menstrual intenso apresenta útero aumentado e irregular e nódulos miometriais ao ultrassom. Qual hipótese?","options":["Vaginose bacteriana","Cervicite isolada","Leiomiomas uterinos","Insuficiência ovariana"],"key":"C","explanation":"Nódulos miometriais e aumento uterino irregular são compatíveis com leiomiomas."},
{"id":"e155","area":"Pediatria","difficulty":"intermediária","stem":"Criança com diarreia sanguinolenta recente evolui com anemia hemolítica microangiopática, plaquetopenia e lesão renal aguda. Qual síndrome?","options":["Nefrótica pura","Anemia ferropriva isolada","Púrpura imune isolada","Hemolítico-urêmica"],"key":"D","explanation":"A tríade de hemólise microangiopática, plaquetopenia e lesão renal caracteriza SHU."},
{"id":"e156","area":"Pediatria","difficulty":"intermediária","stem":"Criança com púrpura palpável em pernas, artralgia e dor abdominal. Qual diagnóstico considerar?","options":["Vasculite por IgA","Hemofilia A necessariamente","Escarlatina","Dermatite seborreica"],"key":"A","explanation":"Púrpura palpável, sintomas articulares e gastrointestinais são típicos da vasculite por IgA."},
{"id":"e157","area":"Pediatria","difficulty":"intermediária","stem":"Lactente com vômitos não biliosos em jato e alcalose metabólica hipoclorêmica. Qual hipótese?","options":["Volvo intestinal típico","Estenose hipertrófica do piloro","Gastroenterite com acidose necessariamente","Invaginação intestinal"],"key":"B","explanation":"Obstrução da saída gástrica causa vômitos não biliosos e perda de ácido clorídrico."},
{"id":"e158","area":"Pediatria","difficulty":"intermediária","stem":"Criança com febre, dor de ouvido e membrana timpânica abaulada à otoscopia. Qual hipótese?","options":["Otite externa isolada","Rinite alérgica","Otite média aguda","Sinusite crônica"],"key":"C","explanation":"Abaulamento timpânico é achado importante de otite média aguda."},
{"id":"e159","area":"Pediatria","difficulty":"intermediária","stem":"Criança apresenta atraso de linguagem e ausência de resposta consistente a sons. Qual avaliação é essencial?","options":["Densitometria óssea","Endoscopia","Teste ergométrico","Avaliação auditiva"],"key":"D","explanation":"Perda auditiva pode comprometer aquisição da linguagem e deve ser investigada."},
{"id":"e160","area":"Pediatria","difficulty":"intermediária","stem":"Criança com febre alta seguida de exantema após desaparecimento da febre. Qual hipótese clássica?","options":["Exantema súbito","Escarlatina típica","Impetigo","Escabiose"],"key":"A","explanation":"A sequência de febre seguida de exantema na defervescência é característica do exantema súbito."},
{"id":"e161","area":"Pediatria","difficulty":"intermediária","stem":"Adolescente com dor no quadril e joelho, claudicação e limitação de rotação interna. Qual diagnóstico ortopédico considerar?","options":["Entorse de tornozelo","Epifisiólise proximal do fêmur","Escoliose isolada","Doença de Osgood-Schlatter necessariamente"],"key":"B","explanation":"Dor referida ao joelho e limitação do quadril podem indicar epifisiólise."},
{"id":"e162","area":"Medicina de Família e Comunidade","difficulty":"intermediária","stem":"Equipe deseja avaliar relações familiares, vínculos e doenças em diferentes gerações. Qual instrumento é apropriado?","options":["Curva ROC","Escala de Glasgow","Genograma","Espirometria"],"key":"C","explanation":"Genograma representa estrutura familiar e relações entre gerações."},
{"id":"e163","area":"Medicina de Família e Comunidade","difficulty":"intermediária","stem":"Equipe deseja representar vínculos de uma família com escola, trabalho e serviços comunitários. Qual instrumento?","options":["Hemograma","Partograma","Forest plot","Ecomapa"],"key":"D","explanation":"Ecomapa representa relações entre família e redes externas."},
{"id":"e164","area":"Medicina de Família e Comunidade","difficulty":"intermediária","stem":"Pessoa com doença crônica apresenta metas terapêuticas incompatíveis com suas prioridades. Qual estratégia?","options":["Negociar metas individualizadas","Impor metas uniformes","Excluir a pessoa das decisões","Encerrar cuidado"],"key":"A","explanation":"Metas compartilhadas consideram contexto, benefícios e preferências."},
{"id":"e165","area":"Medicina de Família e Comunidade","difficulty":"intermediária","stem":"Paciente relata sintomas novos após introdução de medicamento. Qual abordagem inicial favorece segurança?","options":["Ignorar relação temporal","Revisar cronologia, possíveis reações adversas e outras causas","Dobrar dose automaticamente","Atribuir tudo à doença original"],"key":"B","explanation":"A avaliação de causalidade considera temporalidade, alternativas e perfil do medicamento."},
{"id":"e166","area":"Medicina de Família e Comunidade","difficulty":"intermediária","stem":"Equipe planeja atendimento a pessoas em situação de rua. Qual princípio reduz barreiras de acesso?","options":["Exigir endereço fixo para todo atendimento","Restringir atendimento a urgências","Oferta flexível e articulação intersetorial","Condicionar cuidado à abstinência"],"key":"C","explanation":"Flexibilidade e integração de serviços favorecem acesso equitativo."},
{"id":"e167","area":"Medicina de Família e Comunidade","difficulty":"intermediária","stem":"Paciente com doença crônica estável recebe alta do especialista com plano de acompanhamento. Qual ação da UBS favorece continuidade?","options":["Reiniciar investigação sem consultar registros","Suspender toda medicação","Encerrar cadastro","Revisar contrarreferência e pactuar seguimento"],"key":"D","explanation":"Contrarreferência permite integrar informações e coordenar o cuidado."},
{"id":"e168","area":"Medicina de Família e Comunidade","difficulty":"intermediária","stem":"Equipe identifica baixa cobertura vacinal no território. Qual ação inicial permite intervenção direcionada?","options":["Identificar grupos não vacinados e barreiras de acesso","Repetir vacinação indiscriminadamente sem consultar registros","Divulgar dados pessoais","Aguardar surto"],"key":"A","explanation":"Conhecer lacunas e barreiras orienta busca ativa e oferta de vacinação."},
{"id":"e169","area":"Saúde Mental","difficulty":"intermediária","stem":"Pessoa apresenta dificuldade persistente para iniciar o sono e prejuízo diurno. Qual abordagem diagnóstica inicial?","options":["Solicitar neuroimagem para todos","Investigar padrão de sono, hábitos, comorbidades e substâncias","Diagnosticar mania automaticamente","Prescrever sedativo sem avaliação"],"key":"B","explanation":"Insônia requer avaliação clínica de fatores associados e impacto funcional."},
{"id":"e170","area":"Saúde Mental","difficulty":"intermediária","stem":"Paciente com uso de opioides apresenta miose, depressão respiratória e rebaixamento de consciência. Qual síndrome?","options":["Abstinência de opioides típica","Mania","Intoxicação por opioides","Crise de pânico"],"key":"C","explanation":"Depressão respiratória e miose são achados sugestivos de intoxicação por opioides."},
{"id":"e171","area":"Saúde Mental","difficulty":"intermediária","stem":"Pessoa com medo intenso de locais onde escapar seria difícil evita transporte público e multidões. Qual hipótese?","options":["Fobia de sangue exclusivamente","Transtorno obsessivo-compulsivo necessariamente","Delirium","Agorafobia"],"key":"D","explanation":"Medo de situações em que fuga ou ajuda parecem difíceis caracteriza agorafobia."},
{"id":"e172","area":"Saúde Mental","difficulty":"intermediária","stem":"Paciente após aumento de medicamento serotoninérgico apresenta agitação, hiperreflexia e clônus. Qual síndrome?","options":["Síndrome serotoninérgica","Síndrome neuroléptica maligna típica","Acatisia isolada","Hipotireoidismo"],"key":"A","explanation":"Clônus e hiperreflexia após exposição serotoninérgica favorecem síndrome serotoninérgica."},
{"id":"e173","area":"Saúde Mental","difficulty":"intermediária","stem":"Pessoa em luto relata tristeza em ondas associadas a lembranças, preservando autoestima. Qual abordagem?","options":["Diagnosticar depressão maior em todo luto","Avaliar contexto, duração, funcionamento e risco sem patologizar automaticamente","Excluir possibilidade de depressão concomitante","Prescrever antipsicótico de rotina"],"key":"B","explanation":"Luto não equivale automaticamente a transtorno mental, mas requer avaliação contextual."},
{"id":"e174","area":"Saúde Mental","difficulty":"intermediária","stem":"Paciente com crença fixa de perseguição, resistente a evidências contrárias e não compartilhada culturalmente. Qual fenômeno psicopatológico?","options":["Ilusão perceptiva","Compulsão","Delírio","Amnésia"],"key":"C","explanation":"Delírio é uma crença fixa não modificada por evidências contrárias, considerada em seu contexto cultural."},
{"id":"e175","area":"Saúde Mental","difficulty":"intermediária","stem":"Paciente ouve vozes sem estímulo sonoro externo correspondente. Qual fenômeno?","options":["Ilusão auditiva","Despersonalização","Fuga de ideias","Alucinação auditiva"],"key":"D","explanation":"Alucinação é experiência perceptiva sem estímulo externo correspondente."},
{"id":"e176","area":"Saúde Coletiva","difficulty":"intermediária","stem":"Estudo compara médias de exposição e mortalidade entre municípios, sem dados individuais. Qual desenho?","options":["Ecológico","Caso-controle individual","Ensaio clínico individual","Coorte individual"],"key":"A","explanation":"Estudos ecológicos utilizam grupos como unidades de análise."},
{"id":"e177","area":"Saúde Coletiva","difficulty":"intermediária","stem":"Associação observada entre municípios é atribuída diretamente a cada morador. Qual erro inferencial?","options":["Viés de antecipação","Falácia ecológica","Efeito placebo","Regressão à média necessariamente"],"key":"B","explanation":"Associações agregadas não permitem concluir automaticamente associações individuais."},
{"id":"e178","area":"Saúde Coletiva","difficulty":"intermediária","stem":"Teste apresenta sensibilidade de 95% entre 200 doentes. Quantos falsos negativos são esperados?","options":["190","95","10","5"],"key":"C","explanation":"Cinco por cento dos doentes não são identificados: 0,05 × 200 = 10."},
{"id":"e179","area":"Saúde Coletiva","difficulty":"intermediária","stem":"Estudo com amostra muito pequena não detecta diferença clinicamente relevante existente. Qual erro pode ocorrer?","options":["Erro tipo I necessariamente","Confundimento necessariamente","Viés de publicação necessariamente","Erro tipo II"],"key":"D","explanation":"Erro tipo II consiste em não rejeitar uma hipótese nula falsa."},
{"id":"e180","area":"Saúde Coletiva","difficulty":"intermediária","stem":"Pesquisador rejeita hipótese nula verdadeira. Qual erro estatístico?","options":["Erro tipo I","Erro tipo II","Erro de cobertura vacinal","Falácia ecológica necessariamente"],"key":"A","explanation":"Erro tipo I é rejeitar uma hipótese nula verdadeira."},
{"id":"e181","area":"Saúde Coletiva","difficulty":"intermediária","stem":"Em revisão sistemática, estudos pequenos com resultados negativos parecem ausentes da literatura. Qual viés investigar?","options":["Viés de memória individual","Viés de publicação","Viés de aferição necessariamente","Confundimento por idade necessariamente"],"key":"B","explanation":"A publicação seletiva de resultados pode distorcer estimativas sintetizadas."},
{"id":"e182","area":"Saúde Coletiva","difficulty":"intermediária","stem":"Município compara mortalidade entre populações com estruturas etárias muito diferentes. Qual método melhora comparabilidade?","options":["Comparação exclusiva de números absolutos","Exclusão de todos os idosos","Padronização por idade","Uso de letalidade como substituto universal"],"key":"C","explanation":"Padronização reduz influência de diferenças na composição etária."}
];
// Inep, ENAMED 2025 Caderno 01, gabarito definitivo v2. X=anulada, E=excluída.
export const official2025Key = "AEADCBXBXXXDCBABDDDCAABDACDBACBDCBDCDDDECDXBBCCDBCCACCADDABCABBDAACBCBBACAAXBDBADDCBDBBEACBACABDCCAX";
export const official2025Paper = "https://download.inep.gov.br/enamed/provas_e_gabaritos/2025_caderno_1_preliminar.pdf";
export const official2025Answers = "https://download.inep.gov.br/enamed/provas_e_gabaritos/2025_gabarito_caderno_1_v2.pdf";
