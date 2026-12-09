/// <reference types="cypress" />

import dataProduct from "../../fixtures/dataProduct.json";

describe("Cenário: Produto", () => {
  const produtoBase = {
    cor: dataProduct.cores[0],
    tamanho: dataProduct.tamanhoDisponivel[0],
  };

  beforeEach(() => {
    cy.irParaProduto(dataProduct.id);
  });

  it("Não permitir adicionar produto indisponível", () => {
    cy.validarContadorCarrinho("0");
    cy.adicionarProdutoAoCarrinho({
      ...produtoBase,
      tamanho: dataProduct.tamanhoIndisponivel[0],
    });
    cy.validarContadorCarrinho("0");
    cy.validarFeedbackProdutoComErro(
      "O item, tamanho ou cor desejado encontra-se indisponível.",
    );
  });

  it("Permitir adicionar produto disponível", () => {
    cy.validarContadorCarrinho("0");
    cy.adicionarProdutoAoCarrinho(produtoBase);
    cy.validarContadorCarrinho("1");
    cy.validarFeedbackProdutoComSucesso("Produto adicionado!");
  });
});
