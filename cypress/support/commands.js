Cypress.Commands.add("realizarLogout", () => {
  cy.get('button[data-testid="logout-btn-desktop"]')
    .should("be.visible")
    .click();
});

Cypress.Commands.add("validarUsuarioLogado", (nome) => {
  cy.get('a[data-testid="user-greeting"]')
    .should("be.visible")
    .and("have.text", `Olá, ${nome}`);
});
