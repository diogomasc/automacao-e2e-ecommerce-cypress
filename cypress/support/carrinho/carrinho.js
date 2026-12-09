const camposCarrinho = {
  quantidadeItem: (indice = 0) =>
    `[data-testid="cart-item-quantity-${indice}"]`,
  botaoAumentarItem: (indice = 0) => `[data-testid="cart-item-plus-${indice}"]`,
  botaoDiminuirItem: (indice = 0) =>
    `[data-testid="cart-item-minus-${indice}"]`,
  campoCupom: '[data-testid="cart-coupon"]',
  botaoAplicarCupom: '[data-testid="apply-coupon-btn"]',
  mensagemCupom: '[data-testid="coupon-message"]',
  totalCarrinho: '[data-testid="cart-total"]',
};

function formatarReal(valor) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  })
    .format(Number(valor))
    .replace(/\u00a0/g, " ");
}

Cypress.Commands.add("irParaCarrinho", () => {
  cy.visit("/cart");
});

Cypress.Commands.add("aumentarQuantidadeItemCarrinho", (indice = 0) => {
  return cy.get(camposCarrinho.botaoAumentarItem(indice)).click();
});

Cypress.Commands.add("diminuirQuantidadeItemCarrinho", (indice = 0) => {
  return cy.get(camposCarrinho.botaoDiminuirItem(indice)).click();
});

Cypress.Commands.add("aplicarCupomDesconto", (cupom) => {
  if (cupom) {
    cy.get(camposCarrinho.campoCupom).clear().type(cupom);
  }
  return cy.get(camposCarrinho.botaoAplicarCupom).click();
});

Cypress.Commands.add("validarMensagemCupom", (mensagemEsperada) => {
  return cy
    .get(camposCarrinho.mensagemCupom)
    .should("have.text", mensagemEsperada);
});

Cypress.Commands.add(
  "validarQuantidadeItemCarrinho",
  (quantidadeEsperada, indice = 0) => {
    return cy
      .get(camposCarrinho.quantidadeItem(indice))
      .should("have.text", String(quantidadeEsperada));
  },
);

Cypress.Commands.add("validarValorTotalCarrinho", (valorEsperado) => {
  return cy.get(camposCarrinho.totalCarrinho).should(($el) => {
    const textoNormalizado = $el
      .text()
      .replace(/\u00a0/g, " ")
      .trim();
    expect(textoNormalizado).to.eq(formatarReal(valorEsperado));
  });
});
