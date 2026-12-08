const camposProduto = {
  cor: (cor) => `[data-color="${cor}"]`,
  tamanho: (tamanho) => `[data-testid="size-${tamanho}"]`,
  botaoAdicionarAoCarrinho: '[data-testid="add-to-cart-btn"]',
  contadorDoCarrinho: '[data-testid="cart-counter"]',
  avisoDeIndisponibilidade: '[data-testid="product-unavailable-warning"]',
  feedbackAdicaoAoCarrinho: '[data-testid="add-to-cart-feedback"]',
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

Cypress.Commands.add("acionarClickAdicionarAoCarrinho", () => {
  return cy.get(camposProduto.botaoAdicionarAoCarrinho).click();
});

Cypress.Commands.add("adicionarProdutoAoCarrinho", ({ cor, tamanho } = {}) => {
  if (cor) {
    cy.selecionarCor(cor);
  }
  if (tamanho) {
    cy.selecionarTamanho(tamanho);
  }
  cy.acionarClickAdicionarAoCarrinho();
});

Cypress.Commands.add("validarContadorDoCarrinho", (quantidadeEsperada) => {
  return cy
    .get(camposProduto.contadorDoCarrinho)
    .should("have.text", String(quantidadeEsperada));
});

Cypress.Commands.add("validarAvisoDeIndisponibilidade", (mensagemEsperada) => {
  return (
    cy
      .get(camposProduto.avisoDeIndisponibilidade)
      .should("be.visible")
      // Para validar apenas um trecho, use .and('contain.text', trechoEsperado).
      .and("have.text", mensagemEsperada)
  );
});

Cypress.Commands.add("validarAvisoDeAdicaoAoCarrinho", (mensagemEsperada) => {
  return cy
    .get(camposProduto.feedbackAdicaoAoCarrinho)
    .should("be.visible")
    .and("have.text", mensagemEsperada);
});
