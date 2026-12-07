const camposCadastro = {
  nome: '[data-testid="register-firstname"]',
  sobrenome: '[data-testid="register-lastname"]',
  email: '[data-testid="register-email"]',
  senha: '[data-testid="register-password"]',
  confirmacaoSenha: '[data-testid="register-confirm-password"]',
  botaoRegistro: '[data-testid="register-submit"]',
  classeErro: ".form-error",
};

Cypress.Commands.add("irParaRegistro", () => {
  cy.visit("/register.html");
});

Cypress.Commands.add("prencherPrimeiroNome", (primeiroNome) => {
  cy.get(camposCadastro.nome).type(primeiroNome);
});

Cypress.Commands.add("prencherPrimeiroSegundoNome", (segundoNome) => {
  cy.get(camposCadastro.sobrenome).type(segundoNome);
});

Cypress.Commands.add("prencherEmail", (email) => {
  cy.get(camposCadastro.email).type(email);
});

Cypress.Commands.add("prencherSenha", (senha) => {
  cy.get(camposCadastro.senha).type(senha);
});

Cypress.Commands.add("prencherConfirmacaoSenha", (confirmacaoSenha) => {
  cy.get(camposCadastro.confirmacaoSenha).type(confirmacaoSenha);
});

Cypress.Commands.add("clicarNoBotaoDeRegistro", () => {
  cy.get(camposCadastro.botaoRegistro).click();
});

Cypress.Commands.add(
  "cadastrarUsuario",
  ({ nome, sobrenome, email, senha, confirmacaoSenha } = {}) => {
    if (nome) {
      cy.prencherPrimeiroNome(nome);
    }
    if (sobrenome) {
      cy.prencherPrimeiroSegundoNome(sobrenome);
    }
    if (email) {
      cy.prencherEmail(email);
    }
    if (senha) {
      cy.prencherSenha(senha);
    }
    if (confirmacaoSenha) {
      cy.prencherConfirmacaoSenha(confirmacaoSenha);
    }
    cy.clicarNoBotaoDeRegistro();
  },
);

// Cypress.Commands.add('validarMensagemError', (mensagem) => {
// cy.get('.form-error').should("be.visible").and("contains", mensagem)
// })

Cypress.Commands.add("validarMensagemErro", (mensagemEsperada) => {
  // A classe .form-error encontra os cinco elementos de erro do cadastro.
  // O filtro seleciona o erro visível antes de ler seu texto.
  return (
    cy
      .get(camposCadastro.classeErro)
      .filter(":visible")
      .should("have.length", 1)
      // Para comparar apenas um trecho, use .and('contain.text', trechoEsperado).
      .then(($erro) => {
        expect($erro.text().trim()).to.equal(mensagemEsperada);
      })
  );
});
