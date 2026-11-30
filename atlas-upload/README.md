# Entrada única — Atlas Premium

Coloque todos os arquivos WebP nesta pasta, sem subpastas. Mantenha o nome original do Image Studio (`atlas_001_attempt_123.webp`) ou nomeie por ID (`001.webp` a `276.webp`). Envie somente uma versão escolhida por ID. O número da tentativa não é o número da cena.

Não achate o ZIP de exportação convencional por nome de tema: há nomes repetidos (pâncreas em sistemas diferentes). Use o ID único de cena.

O arquivo `manifest.json` registra os 276 destinos e cenas. A pasta é de entrada, não de publicação. Após conferência dos arquivos, eles serão organizados em `public/atlas-premium/<sistema>/`, preservando os conteúdos anteriores. Imagens faltantes ou não revisadas não devem ser tratadas como pranchas finais.

## Reposição das cenas retidas

Mantenha os arquivos originais de tentativa. Extraia apenas o ZIP de reposições aprovadas e envie os novos WebP com nomes numéricos (`007.webp`, etc.) ao mesmo diretório. Não envie o manifesto do ZIP por cima do manifesto de 276 cenas. A fila de pendências está em `replacement-queue.json`.

Na raiz do repositório, execute `node atlas-upload/replacement-preflight.mjs` para verificar IDs, cabeçalhos WebP, dimensões e duplicação por SHA-256. Execute `node --test atlas-upload/replacement-preflight.test.mjs` para os testes unitários. A conferência é somente leitura, não publica imagens e não altera marcadores. Mesmo os arquivos aceitos tecnicamente precisam de revisão anatômica, atribuição/licença quando aplicável e remapeamento antes de liberar a cena.
