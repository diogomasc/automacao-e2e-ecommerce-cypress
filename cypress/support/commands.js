const elementosGlobais = {
  botaoLogout: 'button[data-testid="logout-btn-desktop"]',
  saudacaoUsuario: 'a[data-testid="user-greeting"]',
};

Cypress.Commands.add("acionarBotaoLogout", () => {
  cy.get(elementosGlobais.botaoLogout).should("be.visible").click();
});

Cypress.Commands.add("validarUsuarioLogado", (nome) => {
  cy.get(elementosGlobais.saudacaoUsuario)
    .should("be.visible")
    .and("have.text", `Olá, ${nome}`);
});
