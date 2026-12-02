# Calibração de redação ENEM — protocolo v1

## Fontes oficiais identificadas
- Cartilhas e manuais (incluindo 2026 e situações de nota zero): https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/outros-documentos
- Cartilha 2026, apresentação oficial e exemplos de 2025: https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/enem/enem-2026-cartilha-da-redacao-esta-disponivel
- Microdados e notas detalhadas: https://www.gov.br/inep/pt-br/acesso-a-informacao/dados-abertos/microdados/enem

Microdados de notas não são automaticamente um corpus de textos pareados. Não assumir acesso a redações individuais nem licença comercial. Nenhum texto coletado ou validado nesta etapa.

## Registro de cada amostra
ID anonimizado; ano; tema; referência aos motivadores; texto autorizado; URL e evidência da nota; natureza da nota (oficial INEP, avaliação humana externa ou sintética); notas C1–C5 quando comprovadas; total; licença, consentimento ou autorização documentada; grupo de duplicidade; partição; revisão humana. Não importar textos sem autorização adequada. Não inferir competências ausentes. Não misturar notas sintéticas com oficiais.

## Protocolo
Meta de 50 amostras por faixa: 0–99, 100–199, 200–299, 300–399, 400–499, 500–599, 600–699, 700–799, 800–899, 900–999, 1000. Total desejado 550, condicionado à disponibilidade.
Separar 60% referências, 20% desenvolvimento, 20% teste retido, estratificando por faixa e agrupando duplicatas e temas relacionados para reduzir vazamento. Fixar teste antes de ajustar prompt. Registrar versão de rubrica, modelo e prompt. Não enviar notas de referência ao avaliador durante testes. Manter corpus de teste fora do contexto de produção.
Cada avaliador oficial usa níveis 0,40,80,120,160,200 por competência; nota final oficial pode resultar da média de avaliações, portanto não exigir múltiplo de 40 na nota oficial agregada. Avaliar situações de nota zero separadamente; limites de linhas manuscritas não são inferíveis com exatidão a partir de caracteres.
Métricas: MAE, viés assinado, RMSE, percentual de erro absoluto <=40 e <=80, erro por faixa e competência (quando houver nota), falsos zeros e falhas de detecção de zero; repetibilidade em três execuções. Reportar tamanho amostral e cobertura; não afirmar equivalência ao INEP.
Metas propostas: MAE <=40, pelo menos 90% dentro de 80 pontos; publicar resultados por faixa e revisão humana antes de ativar alterações. Não alterar o corretor em produção nesta fase.

## Amostragem estratificada (v1)
O script `scripts/enem-calibracao-amostragem.cjs` recebe exclusivamente candidatos sem partição, já revisados e autorizados, de uma única origem de nota. Executar separadamente para official-enem e external-human. Dados sintéticos exigem opt-in e não contam como evidência real. Fixar seed e meta; padrão 50 por faixa (30/10/10). O algoritmo determinístico agrupa temas normalizados e grupos de duplicidade conectados, respeita quotas e registra lacunas sem preenchimento artificial. Agrupamento semântico de temas e duplicatas aproximadas deve ser revisado antes da entrada. A alocação gulosa não garante solução ótima. Congelar o plano e não refazer a partição após observar resultados; armazenar arquivos localmente fora do Git, com acesso restrito. O digest do holdout serve para auditoria de integridade, não anonimização. Não enviar o acervo sem autorização específica de processamento. O relatório não contém redações. Nenhuma chamada de API é feita pelo script.

## Entrada controlada do acervo (v1)
O registro público fontes.json v2 contém apenas fontes candidatas; todas as aprovações permanecem nulas. O arquivo privado de aprovação, revisado por pessoa responsável, deve conter status approved, origem da nota definida, autorização de uso comercial interno, processamento por fornecedor de IA e armazenamento, evidência, revisor e data. Cada registro exige evidência da nota, chave de origem, revisão de anonimização, direitos do texto e duplicidade. O script enem-calibracao-acervo.cjs prepara candidatos sem partição, exclui metadados não permitidos e gera relatório agregado sem texto. Lote com qualquer rejeição não gera arquivo de candidatos; revisar e repetir com novos caminhos. O script verifica declarações e consistência, não determina direitos legais nem anonimiza automaticamente. Guardar registros, aprovações e resultados fora do repositório; não usar dados pessoais como sampleKey. IDs hash não garantem anonimato. Separar os candidatos por gradeType antes da amostragem. Testes usam somente fixtures sintéticas, que simulam os campos de origem para testar o fluxo; não são dados de calibração. Nenhum acervo real autorizado foi importado.
