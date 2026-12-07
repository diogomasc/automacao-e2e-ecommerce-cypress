/// <reference types="cypress" />

import dataUser from "../../fixtures/dataUser.json";

describe("Cenário: Cadastro", () => {
  beforeEach(() => {
    cy.irParaRegistro();
  });

  it("Não permitir cadastro com senhas diferentes", () => {
    cy.cadastrarUsuario({
      nome: "Victor",
      sobrenome: "Augusto",
      email: "victor@testing.com",
      senha: "123456",
      confirmacaoSenha: "1234567",
    });
    cy.validarMensagemError("Senhas não conferem");
  });

  it("Não permitir cadastro sem sobrenome", () => {
    cy.cadastrarUsuario({
      nome: "Victor",
      email: "victor@testing.com",
      senha: "123456",
      confirmacaoSenha: "123456",
    });
    cy.validarMensagemError("Sobrenome é obrigatório");
  });

  it("Não permitir cadastro sem email", () => {
    cy.cadastrarUsuario({
      nome: "Victor",
      sobrenome: "Augusto",
      senha: "123456",
      confirmacaoSenha: "123456",
    });
    cy.validarMensagemError("E-mail é obrigatório");
  });

  it("Não permitir cadastro com email com formato invalido", () => {
    cy.cadastrarUsuario({
      nome: "Victor",
      sobrenome: "Augusto",
      email: "victortesting.com",
      senha: "123456",
      confirmacaoSenha: "123456",
    });
    cy.validarMensagemError(
      "E-mail inválido. Formato esperado: email@dominio.com",
    );
  });

  // Poderia-se manter o estado entre testes, para isso se configuraria no cypress.config.js "testIsolation" com valor "false" dentro da configuração e2e:{...}, desse modo todos os testes seriam executados no mesmo contexto, mantendo o localStorage, cookies e etc. Porém, isso não é uma boa prática, pois os testes devem ser independentes uns dos outros.
  it("Não permitir cadastro com e-mail já cadastrado", () => {
    const user = {
      nome: "Victor",
      sobrenome: "Augusto",
      email: "victor@testing.com",
      senha: "123456",
      confirmacaoSenha: "123456",
    };

    // 1. Cadastra o usuário pela primeira vez
    cy.cadastrarUsuario(user);

    // 2. Faz logout
    cy.realizarLogout();

    // 3. Volta para a tela de registro (mantendo o localStorage com os usuários salvos)
    // e tenta cadastrar novamente com "victor@testing.com"
    cy.irParaRegistro();
    cy.cadastrarUsuario(user);

    cy.validarMensagemError("E-mail já está em uso.");
  });

  it("Permitir cadastro com dados validos", () => {
    cy.cadastrarUsuario({
      nome: "Victor",
      sobrenome: "Augusto",
      email: "victor@testing.com",
      senha: "123456",
      confirmacaoSenha: "123456",
    });
    cy.get('a[data-testid="user-greeting"]')
      .should("be.visible")
      .and("have.text", "Olá, Victor");
  });
});
