/// <reference types="cypress" />

import dataUser from "../../fixtures/dataUser.json";

describe("Cenário: Cadastro", () => {
  const usuarioBase = {
    nome: dataUser.primeiroNome,
    sobrenome: dataUser.segundoNome,
    email: dataUser.email,
    senha: dataUser.senha,
    confirmacaoSenha: dataUser.confirmacaoSenha,
  };

  beforeEach(() => {
    cy.irParaRegistro();
  });

  it("Não permitir cadastro com senhas diferentes", () => {
    cy.cadastrarUsuario({
      ...usuarioBase,
      confirmacaoSenha: "1234567",
    });
    cy.validarFeedbackCadastroComErro("Senhas não conferem");
  });

  it("Não permitir cadastro sem sobrenome", () => {
    cy.cadastrarUsuario({
      ...usuarioBase,
      sobrenome: undefined,
    });
    cy.validarFeedbackCadastroComErro("Sobrenome é obrigatório");
  });

  it("Não permitir cadastro sem email", () => {
    cy.cadastrarUsuario({
      ...usuarioBase,
      email: undefined,
    });
    cy.validarFeedbackCadastroComErro("E-mail é obrigatório");
  });

  it("Não permitir cadastro com email com formato invalido", () => {
    cy.cadastrarUsuario({
      ...usuarioBase,
      email: "diogomasc.com",
    });
    cy.validarFeedbackCadastroComErro(
      "E-mail inválido. Formato esperado: email@dominio.com",
    );
  });

  // Poderia-se manter o estado entre testes, para isso se configuraria no cypress.config.js "testIsolation" com valor "false" dentro da configuração e2e:{...}, desse modo todos os testes seriam executados no mesmo contexto, mantendo o localStorage, cookies e etc. Porém, isso não é uma boa prática, pois os testes devem ser independentes uns dos outros.
  it("Não permitir cadastro com e-mail já cadastrado", () => {
    // 1. Cadastra o usuário pela primeira vez
    cy.cadastrarUsuario(usuarioBase);

    // 2. Faz logout
    cy.acionarBotaoLogout();

    // 3. Volta para a tela de registro (mantendo o localStorage com os usuários salvos)
    // e tenta cadastrar novamente com o mesmo e-mail
    cy.irParaRegistro();
    cy.cadastrarUsuario(usuarioBase);

    cy.validarFeedbackCadastroComErro("E-mail já está em uso.");
  });

  it("Permitir cadastro com dados validos", () => {
    cy.cadastrarUsuario(usuarioBase);
    cy.validarUsuarioLogado(usuarioBase.nome);
  });
});
