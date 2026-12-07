/// <reference types="cypress" />

import dataUser from "../../fixtures/dataUser.json";

describe("Cenário: Cadastro", () => {
  beforeEach(() => {
    cy.irParaRegistro();
  });

  it("Não permitir cadastro com senhas diferentes", () => {
    cy.prencherPrimeiroNome("Victor");
    cy.prencherPrimeiroSegundoNome("Augusto");
    cy.prencherEmail("victor@testing.com");
    cy.prencherSenha("123456");
    cy.prencherConfirmacaoSenha("1234567");
    cy.clicarNoBotaoDeRegistro();
    cy.validarMensagemError("Senhas não conferem");
  });

  it("Não permitir cadastro sem sobrenome", () => {
    cy.prencherPrimeiroNome("Victor");
    // cy.prencherPrimeiroSegundoNome("Augusto")
    cy.prencherEmail("victor@testing.com");
    cy.prencherSenha("123456");
    cy.prencherConfirmacaoSenha("123456");
    cy.clicarNoBotaoDeRegistro();
    cy.validarMensagemError("Sobrenome é obrigatório");
  });

  it("Não permitir cadastro sem email", () => {
    cy.prencherPrimeiroNome("Victor");
    cy.prencherPrimeiroSegundoNome("Augusto");
    // cy.prencherEmail("victortesting.com")
    cy.prencherSenha("123456");
    cy.prencherConfirmacaoSenha("123456");
    cy.clicarNoBotaoDeRegistro();
    cy.validarMensagemError("E-mail é obrigatório");
  });

  it("Não permitir cadastro com email com formato invalido", () => {
    cy.prencherPrimeiroNome("Victor");
    cy.prencherPrimeiroSegundoNome("Augusto");
    cy.prencherEmail("victortesting.com");
    cy.prencherSenha("123456");
    cy.prencherConfirmacaoSenha("123456");
    cy.clicarNoBotaoDeRegistro();
    cy.validarMensagemError(
      "E-mail inválido. Formato esperado: email@dominio.com",
    );
  });

  // Poderia-se manter o estado entre testes, para isso se configuraria no cypress.config.js "testIsolation" com valor "false" dentro da configuração e2e:{...}, desse modo todos os testes seriam executados no mesmo contexto, mantendo o localStorage, cookies e etc. Porém, isso não é uma boa prática, pois os testes devem ser independentes uns dos outros.
  it.only("Não permitir cadastro com e-mail já cadastrado", () => {
    // 1. Cadastra o usuário pela primeira vez
    cy.cadastrarUsuario(
      "Victor",
      "Augusto",
      "victor@testing.com",
      "123456",
      "123456",
    );

    // 2. Faz logout
    cy.realizarLogout();

    // 3. Volta para a tela de registro (mantendo o localStorage com os usuários salvos)
    // e tenta cadastrar novamente com "victor@testing.com"
    cy.irParaRegistro();
    cy.prencherPrimeiroNome("Victor");
    cy.prencherPrimeiroSegundoNome("Augusto");
    cy.prencherEmail("victor@testing.com");
    cy.prencherSenha("123456");
    cy.prencherConfirmacaoSenha("123456");
    cy.clicarNoBotaoDeRegistro();

    cy.validarMensagemError("E-mail já está em uso.");
  });

  it("Permitir cadastro com dados validos", () => {
    cy.prencherPrimeiroNome("Victor");
    cy.prencherPrimeiroSegundoNome("Augusto");
    cy.prencherEmail("victor@testing.com");
    cy.prencherSenha("123456");
    cy.prencherConfirmacaoSenha("123456");
    cy.clicarNoBotaoDeRegistro();
    cy.get('a[data-testid="user-greeting"]')
      .should("be.visible")
      .and("have.text", "Olá, Victor");
  });
});
