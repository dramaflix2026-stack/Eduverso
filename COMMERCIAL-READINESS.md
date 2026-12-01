# Atlas Premium — comercial e mensuração (prévia)
A página permanece noindex e sem eventos externos. Por instrução expressa do proprietário, o card utiliza a oferta do plano Eduverso Estudante da LP principal (app/landing-pricing.tsx): R$ 49,90, pagamento único, sem mensalidades, checkout https://pay.kiwify.com.br/pE7Jcf1, ID 2ff451d0-e6c6-11f1-8587-35b29347523e. Não é um checkout separado do Atlas. O controle de acesso ao Atlas é independente (app/api/atlas-premium/status/route.ts); validar o acesso efetivo de compradores do plano antes da campanha. Não foi alterado. WhatsApp permanece apenas no suporte/rodapé.
## Antes do lançamento
- Validar o fluxo completo de compra e liberação do plano Estudante e a disponibilidade do Atlas para o comprador. Não executar compra de teste real sem autorização.
- Confirmar documentos de termos e privacidade e licença do GLB. Garantia de 7 dias reproduz a oferta principal.
- Integrar atribuição, GA4/GTM e Meta após consentimento, evitando duplicações. Clarity apenas com autorização explícita e as restrições do componente principal.
## Eventos locais
page_view, offer_view, offer_click, demo_click, demo_interaction, faq_open, support_click, checkout_click. Dados somente em memória após opt-in, sem rede. Checkout click não equivale a InitiateCheckout, Purchase ou venda. O checkout externo é responsável pelos eventos de pagamento. Nenhum pixel real ativado.
