# Homologação da prévia Atlas Premium
Base auditada: 219be64ff7b3a075b5ad4ea479e71ad3d2cf02af. Escopo: branch preview/atlas-anatomico-lp, sem mudanças no main.
## Verificações anteriores à revisão
Railway: deploy do bloco 04 SUCCESS, uma réplica online, zero alertas e falhas recentes, domínio gerenciado pelo Railway. A inspeção externa do URL não foi possível nesta sessão.
## Testes automatizados incluídos
- preview.test.js: HTTP local, 12 seções, 96 tópicos, âncoras, rotas de assets e ETag/304, privacidade, ausência de checkout não confirmado e proteção contra acesso a arquivos internos; cabeçalhos de segurança e compressão gzip.
- interactions.test.js: execução dos scripts reais com DOM emulado (jsdom), estado do modelo 3D simulado, alternância de órgão, vista, marcador, zoom, quiz, galeria, busca, filtros, flashcards e opt-in/limpeza de eventos. Não comprova renderização WebGL, posicionamento real ou experiência visual.
- browser.test.js: Chromium e WebKit em 320, 375, 390, 768, 1024 e 1440 px; imagens decodificadas, overflow horizontal, controles, FAQ, navegação e erros JS; métricas básicas de laboratório. Usa instância local da mesma versão, ou ATLAS_TEST_URL explícito. Requer Playwright instalado. Não equivale a dispositivo físico ou Core Web Vitals de campo.
## Bloqueadores de publicação
Confirmar a execução dos testes de navegador e inspecionar visualmente os resultados, especialmente renderização 3D, composição, precisão anatômica e legibilidade. Ver COMMERCIAL-READINESS.md para preço, checkout, acesso, garantia e mensuração real. Validar procedência e licença do GLB, conforme MODEL-LICENSE.md. Não remover noindex antes de autorização de produção.

## Isolamento da execução
O primeiro build da homologação falhou em BUILD_IMAGE, sem diagnóstico detalhado. O workflow do GitHub terminou com falha sem etapas ou logs disponíveis. Os testes de DOM e navegador foram separados do build Railway: `npm test` executa somente o smoke test HTTP; o workflow instala jsdom e Playwright e executa `npm run test:interactions` e `npm run test:browser`. Não considerar aprovadas as suítes sem resultado de execução.

## Atualização comercial posterior
O usuário autorizou o checkout existente do plano Estudante (R$ 49,90). Smoke tests atualizados para aceitar somente esse endereço no card. A verificação de acesso ao Atlas após a compra, renderização real, licença e mensuração externa continuam pendentes.
