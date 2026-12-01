# Refinamento editorial final — prévia
- Folha CSS centralizada em assets/atlas.css, ordem original preservada; entrega com cache, ETag e gzip. Não houve remoção agressiva de regras potencialmente dependentes da cascata.
- Vitrines de provas e faculdade mais editoriais; filtros, 13 objetivos e 18 disciplinas preservados.
- Flashcard cardíaco sobre septo interventricular, distinto do quiz sobre a aorta.
- Modelo 3D existente: exposição, material e iluminação ajustados; licença/procedência e aparência em WebGL ainda requerem validação.
- prepare-cutouts.js gera candidatos transparentes a partir dos arquivos existentes, removendo somente fundo conectado às bordas. Não substitui os arquivos transparentes criados anteriormente; inspeção visual obrigatória antes da publicação. Se o recorte falhar, fallback original permanece. Upload manual de arte final tem precedência.
- Oferta de R$ 49,90 refere-se ao Estudante. app/api/atlas-premium/status/route.ts em main libera o Atlas a autenticados quando ATLAS_FREE_ACCESS não é false; caso contrário exige entitlement separado. Configuração efetiva e fluxo pós-compra ainda não verificados. Nenhuma alteração na produção.
