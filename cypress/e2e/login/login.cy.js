/// <reference types="cypress" />

describe("Cenário: Login", () => {
  const loginBase = {
    email: "test@example.com",
    senha: "password123",
    primeiroNome: "Test",
  };

  beforeEach(() => {
    cy.irParaLogin();
  });

  it("Não permitir login com credenciais inválidas", () => {
    cy.realizarLogin({
      ...loginBase,
      email: "testing@example.com",
    });
    cy.validarErroSenhaLogin("E-mail ou senha incorretos.");
  });

  it("Não permitir login sem informar e-mail e senha", () => {
    cy.realizarLogin();
    cy.validarErroEmailLogin("E-mail é obrigatório");
    cy.validarErroSenhaLogin("Senha é obrigatória");
  });

  it("Permitir login com credenciais válidas", () => {
    cy.realizarLogin(loginBase);
    cy.validarUsuarioLogado(loginBase.primeiroNome);
  });
});
