const camposCadastro = {
  nome: '[data-testid="register-firstname"]',
  sobrenome: '[data-testid="register-lastname"]',
  email: '[data-testid="register-email"]',
  senha: '[data-testid="register-password"]',
  confirmacaoSenha: '[data-testid="register-confirm-password"]',
  botaoCadastro: '[data-testid="register-submit"]',
  feedbackErro: ".form-error",
};

Cypress.Commands.add("irParaRegistro", () => {
  cy.visit("/register.html");
});

Cypress.Commands.add("preencherPrimeiroNome", (primeiroNome) => {
  cy.get(camposCadastro.nome).type(primeiroNome);
});

Cypress.Commands.add("preencherSobrenome", (sobrenome) => {
  cy.get(camposCadastro.sobrenome).type(sobrenome);
});

Cypress.Commands.add("preencherEmail", (email) => {
  cy.get(camposCadastro.email).type(email);
});

Cypress.Commands.add("preencherSenha", (senha) => {
  cy.get(camposCadastro.senha).type(senha);
});

Cypress.Commands.add("preencherConfirmacaoSenha", (confirmacaoSenha) => {
  cy.get(camposCadastro.confirmacaoSenha).type(confirmacaoSenha);
});

Cypress.Commands.add("acionarBotaoCadastro", () => {
  cy.get(camposCadastro.botaoCadastro).click();
});

Cypress.Commands.add(
  "cadastrarUsuario",
  ({ nome, sobrenome, email, senha, confirmacaoSenha } = {}) => {
    if (nome) {
      cy.preencherPrimeiroNome(nome);
    }
    if (sobrenome) {
      cy.preencherSobrenome(sobrenome);
    }
    if (email) {
      cy.preencherEmail(email);
    }
    if (senha) {
      cy.preencherSenha(senha);
    }
    if (confirmacaoSenha) {
      cy.preencherConfirmacaoSenha(confirmacaoSenha);
    }
    cy.acionarBotaoCadastro();
  },
);

// Cypress.Commands.add('validarFeedbackCadastroComErro', (mensagemEsperada) => {
// cy.get('.form-error').should("be.visible").and("contains", mensagemEsperada)
// })

Cypress.Commands.add("validarFeedbackCadastroComErro", (mensagemEsperada) => {
  // A classe .form-error encontra os cinco elementos de erro do cadastro.
  // O filtro seleciona o erro visível antes de ler seu texto.
  return (
    cy
      .get(camposCadastro.feedbackErro)
      .filter(":visible")
      .should("have.length", 1)
      // Para comparar apenas um trecho, use .and('contain.text', trechoEsperado).
      .then(($erro) => {
        expect($erro.text().trim()).to.equal(mensagemEsperada);
      })
  );
});
