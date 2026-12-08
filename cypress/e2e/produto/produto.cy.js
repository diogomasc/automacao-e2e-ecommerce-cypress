/// <reference types="cypress" />

import dataProduct from "../../fixtures/dataProduct.json";

describe("Cenário: Produto", () => {
  const produtoBase = {
    cor: dataProduct.cores[0],
    tamanho: dataProduct.tamanhoDisponivel,
  };

  beforeEach(() => {
    cy.irParaProduto(dataProduct.id);
  });

  it("Não permitir adicionar produto indisponível", () => {
    cy.validarContadorDoCarrinho("0");
    cy.adicionarProdutoAoCarrinho({
      ...produtoBase,
      tamanho: dataProduct.tamanhoIndisponivel,
    });
    cy.validarContadorDoCarrinho("0");
    cy.validarAvisoDeIndisponibilidade(
      "O item, tamanho ou cor desejado encontra-se indisponível.",
    );
  });

  it("Permitir adicionar produto disponível", () => {
    cy.validarContadorDoCarrinho("0");
    cy.adicionarProdutoAoCarrinho(produtoBase);
    cy.validarContadorDoCarrinho("1");
    cy.validarAvisoDeAdicaoAoCarrinho("Produto adicionado!");
  });
});
