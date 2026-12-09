const camposLogin = {
  email: '[data-testid="login-email"]',
  senha: '[data-testid="login-password"]',
  botaoEntrar: '[data-testid="login-submit"]',
  erroEmail: '[data-testid="login-email-error"]',
  erroSenha: '[data-testid="login-password-error"]',
};

Cypress.Commands.add("irParaLogin", () => {
  cy.visit("/login");
});

Cypress.Commands.add("preencherEmailLogin", (email) => {
  cy.get(camposLogin.email).type(email);
});

Cypress.Commands.add("preencherSenhaLogin", (senha) => {
  cy.get(camposLogin.senha).type(senha);
});

Cypress.Commands.add("acionarBotaoLogin", () => {
  cy.get(camposLogin.botaoEntrar).click();
});

Cypress.Commands.add("realizarLogin", ({ email, senha } = {}) => {
  if (email) {
    cy.preencherEmailLogin(email);
  }
  if (senha) {
    cy.preencherSenhaLogin(senha);
  }
  cy.acionarBotaoLogin();
});

Cypress.Commands.add("validarErroEmailLogin", (mensagemEsperada) => {
  return cy.get(camposLogin.erroEmail).should("have.text", mensagemEsperada);
});

Cypress.Commands.add("validarErroSenhaLogin", (mensagemEsperada) => {
  return cy.get(camposLogin.erroSenha).should("have.text", mensagemEsperada);
});
