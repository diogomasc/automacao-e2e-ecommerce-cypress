const camposProduto = {
  cor: (cor) => `[data-color="${cor}"]`,
  tamanho: (tamanho) => `[data-testid="size-${tamanho}"]`,
  botaoAdicionarAoCarrinho: '[data-testid="add-to-cart-btn"]',
  contadorCarrinho: '[data-testid="cart-counter"]',
  feedbackErro: '[data-testid="product-unavailable-warning"]',
  feedbackSucesso: '[data-testid="add-to-cart-feedback"]',
};

Cypress.Commands.add("irParaProduto", (id) => {
  cy.visit(`/product.html?id=${id}`);
});

Cypress.Commands.add("selecionarCor", (cor) => {
  return cy.get(camposProduto.cor(cor)).click();
});

Cypress.Commands.add("selecionarTamanho", (tamanho) => {
  return cy.get(camposProduto.tamanho(tamanho)).click();
});

Cypress.Commands.add("acionarBotaoAdicionarAoCarrinho", () => {
  return cy.get(camposProduto.botaoAdicionarAoCarrinho).click();
});

Cypress.Commands.add("adicionarProdutoAoCarrinho", ({ cor, tamanho } = {}) => {
  if (cor) {
    cy.selecionarCor(cor);
  }
  if (tamanho) {
    cy.selecionarTamanho(tamanho);
  }
  cy.acionarBotaoAdicionarAoCarrinho();
});

Cypress.Commands.add("validarContadorCarrinho", (quantidadeEsperada) => {
  return cy
    .get(camposProduto.contadorCarrinho)
    .should("have.text", String(quantidadeEsperada));
});

Cypress.Commands.add("validarFeedbackProdutoComErro", (mensagemEsperada) => {
  return (
    cy
      .get(camposProduto.feedbackErro)
      .should("be.visible")
      // Para validar apenas um trecho, use .and('contain.text', trechoEsperado).
      .and("have.text", mensagemEsperada)
  );
});

Cypress.Commands.add("validarFeedbackProdutoComSucesso", (mensagemEsperada) => {
  return cy
    .get(camposProduto.feedbackSucesso)
    .should("be.visible")
    .and("have.text", mensagemEsperada);
});
