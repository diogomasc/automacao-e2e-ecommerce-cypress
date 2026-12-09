/// <reference types="cypress" />

import dataProduct from "../../fixtures/dataProduct.json";

describe("Cenário: Carrinho de Compras", () => {
  const tamanhoBase = dataProduct.tamanhoDisponivel[0];
  const precoBase = dataProduct.precoUnitarioPorTamanho.find(
    (item) => item.tamanho === tamanhoBase,
  ).preco;

  const produtoBase = {
    cor: dataProduct.cores[0],
    tamanho: tamanhoBase,
    precoUnidade: precoBase,
    quantidade: 1,
  };

  beforeEach(() => {
    // Pré-condição: adicionar produto ao carrinho e navegar para o carrinho
    cy.irParaProduto(dataProduct.id);
    cy.validarContadorCarrinho("0");
    cy.adicionarProdutoAoCarrinho(produtoBase);
    cy.validarContadorCarrinho("1");
    cy.validarFeedbackProdutoComSucesso("Produto adicionado!");

    cy.irParaCarrinho();
  });

  it("Permitir aumentar a quantidade do item e atualizar o valor total", () => {
    // Valida que tem apenas um produto no carrinho
    cy.validarQuantidadeItemCarrinho(1);
    cy.validarValorTotalCarrinho(precoBase);

    cy.aumentarQuantidadeItemCarrinho();
    cy.validarQuantidadeItemCarrinho(2);
    cy.validarValorTotalCarrinho(precoBase * 2);
  });

  it("Permitir diminuir a quantidade do item e atualizar o valor total", () => {
    // Adiciona mais um produto ao carrinho para que seja possível decrescer a quantidade
    cy.irParaProduto(dataProduct.id);
    cy.validarContadorCarrinho("1");
    cy.adicionarProdutoAoCarrinho(produtoBase);
    cy.validarContadorCarrinho("2");
    cy.validarFeedbackProdutoComSucesso("Produto adicionado!");

    // Valida que tem dois produtos no carrinho
    cy.irParaCarrinho();
    cy.validarQuantidadeItemCarrinho(2);
    cy.validarValorTotalCarrinho(precoBase * 2);

    cy.diminuirQuantidadeItemCarrinho();
    cy.validarQuantidadeItemCarrinho(1);
    cy.validarValorTotalCarrinho(precoBase);
  });

  it("Permitir aplicar cupom de desconto válido (DESCONTO10)", () => {
    const { cupom, desconto } = dataProduct.cupomDescontoValido[0];

    cy.validarValorTotalCarrinho(precoBase);
    cy.aplicarCupomDesconto(cupom);
    cy.validarMensagemCupom("Cupom aplicado!");
    cy.validarValorTotalCarrinho(precoBase - desconto);
  });

  it("Permitir aplicar cupom de desconto válido (DESCONTO20)", () => {
    const { cupom, desconto } = dataProduct.cupomDescontoValido[1];

    cy.validarValorTotalCarrinho(precoBase);
    cy.aplicarCupomDesconto(cupom);
    cy.validarMensagemCupom("Cupom aplicado!");
    cy.validarValorTotalCarrinho(precoBase - desconto);
  });

  it("Não permitir aplicar cupom de desconto quando o valor mínimo não for atingido (DESCONTO30)", () => {
    const { cupom } = dataProduct.cupomDescontoInvalido[0];

    cy.validarValorTotalCarrinho(precoBase);
    cy.aplicarCupomDesconto(cupom);
    cy.validarValorTotalCarrinho(precoBase);
    cy.validarMensagemCupom("Compra acima de R$ 150 para este cupom.");
  });
});
