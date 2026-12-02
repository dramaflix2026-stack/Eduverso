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
,
{"id":"e22","area":"Clínica Médica","stem":"Paciente com anemia microcítica, ferritina baixa e saturação de transferrina reduzida. Qual diagnóstico é mais provável?","options":["Anemia megaloblástica","Anemia ferropriva","Anemia hemolítica autoimune","Policitemia"],"key":"B","explanation":"A ferritina reduzida indica depleção das reservas de ferro."},
{"id":"e23","area":"Clínica Médica","stem":"Paciente apresenta poliúria, hipernatremia e urina persistentemente diluída. Qual alteração fisiológica deve ser investigada?","options":["Excesso de aldosterona isolado","Excesso de insulina","Deficiência ou resistência à vasopressina","Deficiência de eritropoetina"],"key":"C","explanation":"A vasopressina regula a concentração urinária."},
{"id":"e24","area":"Clínica Médica","stem":"Paciente com fraqueza proximal, intolerância ao frio, constipação, TSH elevado e T4 livre reduzido. Qual diagnóstico?","options":["Hipertireoidismo primário","Hipotireoidismo central","Síndrome de Cushing","Hipotireoidismo primário"],"key":"D","explanation":"O TSH elevado com T4 livre baixo caracteriza falência tireoidiana primária."},
{"id":"e25","area":"Clínica Médica","stem":"Paciente com edema, proteinúria de 5 g/dia e hipoalbuminemia. Qual síndrome predomina?","options":["Síndrome nefrótica","Síndrome nefrítica isolada","Diabetes insípido","Cistite"],"key":"A","explanation":"Proteinúria intensa e hipoalbuminemia caracterizam síndrome nefrótica."},
{"id":"e26","area":"Clínica Médica","stem":"Paciente com dor torácica pleurítica que melhora ao inclinar o tronco para frente e atrito pericárdico. Qual hipótese?","options":["Angina estável","Pericardite aguda","Refluxo gastroesofágico","Estenose aórtica"],"key":"B","explanation":"Dor posicional e atrito são achados sugestivos de inflamação pericárdica."},
{"id":"e27","area":"Cirurgia Geral","stem":"Paciente operado previamente apresenta distensão abdominal, vômitos e parada de eliminação de gases. Qual hipótese deve ser investigada?","options":["Hemorroidas","Fissura anal","Obstrução intestinal por aderências","Hepatite crônica"],"key":"C","explanation":"Cirurgia abdominal prévia aumenta o risco de obstrução por aderências."},
{"id":"e28","area":"Cirurgia Geral","stem":"Paciente com hérnia inguinal dolorosa, irredutível e sinais sistêmicos apresenta suspeita de qual complicação?","options":["Hidrocele simples","Varicocele","Lipoma subcutâneo","Estrangulamento herniário"],"key":"D","explanation":"Dor, irreducibilidade e sinais sistêmicos levantam suspeita de comprometimento vascular."},
{"id":"e29","area":"Cirurgia Geral","stem":"Paciente apresenta dor epigástrica irradiada para dorso e lipase superior a três vezes o limite normal. Qual hipótese?","options":["Pancreatite aguda","Apendicite","Cistite","Fissura anal"],"key":"A","explanation":"Dor típica e elevação importante de lipase sustentam o diagnóstico."},
{"id":"e30","area":"Cirurgia Geral","stem":"Após cirurgia, ferida apresenta secreção purulenta e eritema local. Qual complicação é mais provável?","options":["Cicatrização fisiológica","Infecção do sítio cirúrgico","Queloide maduro","Hérnia hiatal"],"key":"B","explanation":"Secreção purulenta e inflamação local sugerem infecção."},
{"id":"e31","area":"Cirurgia Geral","stem":"Paciente com dor anal intensa durante evacuação e pequena quantidade de sangue vivo no papel. Qual hipótese?","options":["Obstrução de intestino delgado","Colelitíase","Fissura anal","Pancreatite"],"key":"C","explanation":"Dor associada à evacuação e sangramento discreto são típicos de fissura."},
{"id":"e32","area":"Ginecologia e Obstetrícia","stem":"Gestante Rh negativo não sensibilizada apresenta preocupação com aloimunização. Qual é o objetivo da imunoglobulina anti-D?","options":["Tratar anemia ferropriva","Induzir maturação pulmonar fetal","Prevenir diabetes gestacional","Prevenir sensibilização materna ao antígeno D"],"key":"D","explanation":"A profilaxia anti-D reduz a sensibilização materna em situações indicadas."},
{"id":"e33","area":"Ginecologia e Obstetrícia","stem":"Mulher com corrimento fino homogêneo, odor característico e células-guia na microscopia. Qual hipótese?","options":["Vaginose bacteriana","Candidíase vulvovaginal","Herpes genital","Endometriose"],"key":"A","explanation":"Células-guia e corrimento homogêneo favorecem vaginose bacteriana."},
{"id":"e34","area":"Ginecologia e Obstetrícia","stem":"Mulher com dor pélvica cíclica, dispareunia profunda e infertilidade. Qual hipótese?","options":["Cistite aguda","Endometriose","Vaginose bacteriana","Prolapso uterino isolado"],"key":"B","explanation":"A associação é sugestiva de endometriose."},
{"id":"e35","area":"Ginecologia e Obstetrícia","stem":"Gestante no terceiro trimestre apresenta sangramento vaginal indolor. Qual diagnóstico placentário deve ser considerado?","options":["Atonia uterina pós-parto","Gestação ectópica tubária","Placenta prévia","Dismenorreia"],"key":"C","explanation":"Placenta prévia pode manifestar-se por sangramento indolor na segunda metade da gestação."},
{"id":"e36","area":"Ginecologia e Obstetrícia","stem":"Mulher na pós-menopausa relata novo sangramento vaginal. Qual princípio de avaliação é adequado?","options":["Considerar sempre fisiológico","Dispensar investigação se indolor","Atribuir automaticamente à infecção urinária","Investigar causas endometriais, inclusive malignidade"],"key":"D","explanation":"Sangramento pós-menopausa exige avaliação etiológica."},
{"id":"e37","area":"Pediatria","stem":"Lactente apresenta coriza, tosse, sibilos e primeiro episódio de dificuldade respiratória após infecção viral. Qual hipótese?","options":["Bronquiolite","Fibrose pulmonar idiopática","Tuberculose miliar obrigatoriamente","Crupe"],"key":"A","explanation":"O primeiro episódio de sibilância em lactente após pródromo viral sugere bronquiolite."},
{"id":"e38","area":"Pediatria","stem":"Criança com edema periorbitário, urina escura e hipertensão após infecção de garganta. Qual síndrome?","options":["Síndrome nefrótica pura","Síndrome nefrítica","Diabetes insípido","Cólica biliar"],"key":"B","explanation":"Hematúria, edema e hipertensão sugerem inflamação glomerular."},
{"id":"e39","area":"Pediatria","stem":"Criança com febre prolongada, conjuntivite bilateral não purulenta, alterações orais e exantema. Qual doença deve ser considerada?","options":["Varicela típica","Escabiose","Doença de Kawasaki","Dermatite de contato"],"key":"C","explanation":"O conjunto de sinais mucocutâneos e febre persistente sugere Kawasaki."},
{"id":"e40","area":"Pediatria","stem":"Lactente com palidez e alimentação complementar pobre em ferro apresenta microcitose. Qual deficiência é mais provável?","options":["Vitamina B12","Vitamina D","Vitamina K","Ferro"],"key":"D","explanation":"A deficiência de ferro é causa frequente de anemia microcítica."},
{"id":"e41","area":"Pediatria","stem":"Criança com episódios de dor abdominal intensa intermitente, vômitos e massa abdominal palpável. Qual hipótese?","options":["Invaginação intestinal","Refluxo fisiológico","Faringite viral","Constipação funcional obrigatoriamente"],"key":"A","explanation":"Dor episódica e massa abdominal sugerem invaginação."},
{"id":"e42","area":"Medicina de Família e Comunidade","stem":"Uma UBS acompanha a mesma família durante vários anos, inclusive em períodos sem doença. Qual atributo da APS?","options":["Centralização hospitalar","Longitudinalidade","Vigilância de fronteiras","Atenção exclusivamente episódica"],"key":"B","explanation":"Longitudinalidade é a relação continuada entre equipe e pessoa ao longo do tempo."},
{"id":"e43","area":"Medicina de Família e Comunidade","stem":"Equipe identifica múltiplas necessidades clínicas e sociais de uma pessoa e articula ações preventivas e terapêuticas. Qual atributo?","options":["Especialização exclusiva","Fragmentação","Integralidade","Acesso exclusivamente digital"],"key":"C","explanation":"Integralidade considera necessidades diversas e oferta articulada de cuidados."},
{"id":"e44","area":"Medicina de Família e Comunidade","stem":"Paciente deseja interromper um tratamento após discutir riscos e benefícios. Qual princípio bioético orienta o respeito à decisão informada?","options":["Paternalismo obrigatório","Sigilo absoluto em qualquer situação","Hierarquia administrativa","Autonomia"],"key":"D","explanation":"Autonomia protege decisões informadas de pessoas capazes."},
{"id":"e45","area":"Medicina de Família e Comunidade","stem":"Equipe analisa mapas de vulnerabilidade e necessidades de famílias cadastradas. Qual processo está realizando?","options":["Territorialização","Auditoria contábil","Internação compulsória","Triagem exclusivamente hospitalar"],"key":"A","explanation":"Territorialização identifica características e necessidades da população adscrita."},
{"id":"e46","area":"Medicina de Família e Comunidade","stem":"Paciente usa vários medicamentos prescritos por diferentes profissionais. Qual ação reduz discrepâncias?","options":["Suspensão indiscriminada","Reconciliação medicamentosa","Duplicação das prescrições","Ignorar medicamentos sem receita"],"key":"B","explanation":"Reconciliação compara listas e identifica divergências."},
{"id":"e47","area":"Saúde Mental","stem":"Paciente apresenta crises súbitas de medo intenso, palpitações e sensação de morte iminente, com pico em minutos. Qual fenômeno?","options":["Episódio maníaco","Delirium","Ataque de pânico","Compulsão isolada"],"key":"C","explanation":"Ataques de pânico têm início abrupto e pico rápido."},
{"id":"e48","area":"Saúde Mental","stem":"Pessoa apresenta pensamentos intrusivos indesejados e rituais repetitivos para aliviar ansiedade. Qual hipótese?","options":["Transtorno bipolar necessariamente","Delirium","Demência vascular","Transtorno obsessivo-compulsivo"],"key":"D","explanation":"Obsessões e compulsões são características centrais do TOC."},
{"id":"e49","area":"Saúde Mental","stem":"Paciente com humor deprimido e perda de interesse persistentes apresenta prejuízo funcional. Qual dimensão precisa ser avaliada prioritariamente junto à investigação diagnóstica?","options":["Risco de suicídio","Preferência musical","Dominância manual","Tipo sanguíneo"],"key":"A","explanation":"A avaliação de segurança integra a investigação de sintomas depressivos."},
{"id":"e50","area":"Saúde Mental","stem":"Paciente após evento traumático apresenta revivescências, evitação e hipervigilância persistentes por meses. Qual hipótese?","options":["Fobia específica obrigatoriamente","Transtorno de estresse pós-traumático","Mania","Delirium"],"key":"B","explanation":"Esses grupos de sintomas após trauma sugerem TEPT."},
{"id":"e51","area":"Saúde Mental","stem":"Pessoa apresenta preocupação excessiva em múltiplos domínios, difícil de controlar, por mais de seis meses. Qual hipótese?","options":["Ataque de pânico isolado","Delirium","Transtorno de ansiedade generalizada","Episódio maníaco"],"key":"C","explanation":"Preocupação persistente e abrangente é característica de ansiedade generalizada."},
{"id":"e52","area":"Saúde Coletiva","stem":"Estudo acompanha pessoas expostas e não expostas ao longo do tempo para medir novos casos. Qual desenho?","options":["Caso-controle","Transversal","Relato de caso","Coorte"],"key":"D","explanation":"Coortes acompanham grupos para estimar incidência e associação com exposição."},
{"id":"e53","area":"Saúde Coletiva","stem":"Pesquisadores selecionam pessoas com e sem uma doença e investigam exposições anteriores. Qual desenho?","options":["Caso-controle","Ensaio clínico randomizado","Coorte prospectiva","Série temporal exclusivamente"],"key":"A","explanation":"A seleção pelo desfecho caracteriza estudo caso-controle."},
{"id":"e54","area":"Saúde Coletiva","stem":"Em uma população de 1000 pessoas inicialmente sem doença, surgem 20 casos em um ano. Qual a incidência acumulada?","options":["20%","2%","0,2%","50%"],"key":"B","explanation":"A incidência acumulada é 20 dividido por 1000, ou 2%."},
{"id":"e55","area":"Saúde Coletiva","stem":"Um teste identifica corretamente 90 de 100 indivíduos sem a doença. Qual propriedade corresponde a 90%?","options":["Sensibilidade","Incidência","Especificidade","Letalidade"],"key":"C","explanation":"Especificidade é a proporção de verdadeiros negativos entre não doentes."},
{"id":"e56","area":"Saúde Coletiva","stem":"Uma intervenção reduz o risco de um evento de 10% para 5%. Qual a redução absoluta do risco?","options":["50 pontos percentuais","95 pontos percentuais","0,5 ponto percentual","5 pontos percentuais"],"key":"D","explanation":"A redução absoluta é a diferença entre os riscos: 10% menos 5%."}
];
// Inep, ENAMED 2025 Caderno 01, gabarito definitivo v2. X=anulada, E=excluída.
export const official2025Key = "AEADCBXBXXXDCBABDDDCAABDACDBACBDCBDCDDDECDXBBCCDBCCACCADDABCABBDAACBCBBACAAXBDBADDCBDBBEACBACABDCCAX";
export const official2025Paper = "https://download.inep.gov.br/enamed/provas_e_gabaritos/2025_caderno_1_preliminar.pdf";
export const official2025Answers = "https://download.inep.gov.br/enamed/provas_e_gabaritos/2025_gabarito_caderno_1_v2.pdf";
