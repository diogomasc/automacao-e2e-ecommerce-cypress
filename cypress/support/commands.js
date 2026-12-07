Cypress.Commands.add("realizarLogout", () => {
  cy.get('button[data-testid="logout-btn-desktop"]')
    .should("be.visible")
    .click();
});
