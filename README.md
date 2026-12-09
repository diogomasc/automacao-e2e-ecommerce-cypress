# Testes E2E de E-commerce · Cypress

## Sobre

Testes automatizados de ponta a ponta (E2E) para uma aplicação web de e-commerce, cobrindo os fluxos de **cadastro**, **login**, **produto** e **carrinho de compras** (incluindo atualização de quantidades e aplicação de cupons de desconto). Os testes interagem diretamente com a interface, simulando o comportamento real de uma pessoa usuária, com gravação de vídeo nas execuções em modo headless.

Além de servir como projeto de automação, este repositório também é utilizado como **referência e material prático nas aulas de mentoria da disciplina de Qualidade de Software**.

## Materiais de apoio e templates

- **Templates e trabalho prático (Google Drive)**: os modelos de artefatos relacionados à documentação técnica — **Plano de Teste**, **Cenários e Casos de Teste** e **Relatórios de Bugs** —, além do trabalho prático de testes funcionais com Cypress, estão disponíveis em [Pasta de Materiais e Templates no Google Drive](https://drive.google.com/drive/folders/1yxQNJD4P8W1ObBkriNdRFjcyYpYkT-0p?usp=sharing).
- **Guia teórico e prático (Notion)**: [Introdução à Qualidade de Software e Testes Automatizados de Caixa Preta em Interfaces com Cypress](https://app.notion.com/p/Introdu-o-Qualidade-de-Software-e-Testes-Automatizados-de-Caixa-Preta-em-Interfaces-com-Cypress-3dd7f810616e801c923dd96c3873722c).

## App testado

Os testes executam contra a aplicação de laboratório [e-commerce-e2e-testing-lab](https://diogomasc.github.io/e-commerce-e2e-testing-lab), configurada como `baseUrl` no arquivo `cypress.config.js`.

## Tecnologias

- [Cypress](https://www.cypress.io/) `^16.3.0`
- JavaScript
- Node.js

## Cenários de teste

| ID | Funcionalidade | Cenário | Tipo | Resultado esperado |
| --- | --- | --- | --- | --- |
| CT01 | Cadastro | Não permitir cadastro com senhas diferentes | Negativo | Exibe a mensagem `"Senhas não conferem"` |
| CT02 | Cadastro | Não permitir cadastro sem sobrenome | Negativo | Exibe a mensagem `"Sobrenome é obrigatório"` |
| CT03 | Cadastro | Não permitir cadastro sem e-mail | Negativo | Exibe a mensagem `"E-mail é obrigatório"` |
| CT04 | Cadastro | Não permitir cadastro com e-mail em formato inválido | Negativo | Exibe a mensagem `"E-mail inválido. Formato esperado: email@dominio.com"` |
| CT05 | Cadastro | Não permitir cadastro com e-mail já cadastrado | Negativo | Exibe a mensagem `"E-mail já está em uso."` |
| CT06 | Cadastro | Permitir cadastro com dados válidos | Positivo | Usuário é cadastrado e a saudação exibe `"Olá, <nome>"` |
| CT07 | Login | Não permitir login com credenciais inválidas | Negativo | Exibe a mensagem `"E-mail ou senha incorretos."` |
| CT08 | Login | Não permitir login sem informar e-mail e senha | Negativo | Exibe `"E-mail é obrigatório"` e `"Senha é obrigatória"` |
| CT09 | Login | Permitir login com credenciais válidas | Positivo | Usuário é autenticado e a saudação exibe `"Olá, Test"` |
| CT10 | Produto | Não permitir adicionar produto indisponível | Negativo | Contador do carrinho permanece em `0` e exibe `"O item, tamanho ou cor desejado encontra-se indisponível."` |
| CT11 | Produto | Permitir adicionar produto disponível | Positivo | Contador do carrinho sobe para `1` e exibe `"Produto adicionado!"` |
| CT12 | Carrinho | Permitir aumentar a quantidade do item e atualizar o valor total | Positivo | Quantidade passa para `2` e o total é atualizado para o dobro do valor unitário |
| CT13 | Carrinho | Permitir diminuir a quantidade do item e atualizar o valor total | Positivo | Quantidade volta para `1` e o total é atualizado para o valor unitário |
| CT14 | Carrinho | Permitir aplicar cupom de desconto válido (`DESCONTO10`) | Positivo | Exibe `"Cupom aplicado!"` e reduz `R$ 10,00` do total |
| CT15 | Carrinho | Permitir aplicar cupom de desconto válido (`DESCONTO20`) | Positivo | Exibe `"Cupom aplicado!"` e reduz `R$ 20,00` do total |
| CT16 | Carrinho | Não permitir aplicar cupom de desconto quando o valor mínimo não for atingido (`DESCONTO30`) | Negativo | Total permanece inalterado e exibe `"Compra acima de R$ 150 para este cupom."` |

## Estrutura do projeto

```text
automacao-e2e-ecommerce-cypress/
├── .github/
│   └── workflows/
│       └── tests.yml             # Pipeline de CI no GitHub Actions
├── cypress/
│   ├── e2e/
│   │   ├── cadastro/
│   │   │   └── cadastro.cy.js    # Cenários de cadastro (CT01 a CT06)
│   │   ├── login/
│   │   │   └── login.cy.js       # Cenários de login (CT07 a CT09)
│   │   ├── produto/
│   │   │   └── produto.cy.js     # Cenários de produto (CT10 a CT11)
│   │   └── carrinho/
│   │       └── carrinho.cy.js    # Cenários de carrinho e cupons (CT12 a CT16)
│   ├── fixtures/
│   │   ├── dataProduct.json      # Massa de dados de produtos e cupons
│   │   └── dataUser.json         # Massa de dados de usuário
│   └── support/
│       ├── cadastro/
│       │   └── cadastro.js       # Seletores e comandos de cadastro
│       ├── login/
│       │   └── login.js          # Seletores e comandos de login
│       ├── produto/
│       │   └── produto.js        # Seletores e comandos de produto
│       ├── carrinho/
│       │   └── carrinho.js       # Seletores e comandos de carrinho
│       ├── commands.js           # Comandos globais (logout e validação de usuário logado)
│       └── e2e.js                # Carrega os comandos antes dos testes
├── cypress.config.js             # Configurações do Cypress (baseUrl e vídeo)
└── package.json                  # Dependências e scripts
```

## Decisões de projeto

- **Comandos customizados**: ações como `cy.cadastrarUsuario()`, `cy.realizarLogin()`, `cy.adicionarProdutoAoCarrinho()` e `cy.aplicarCupomDesconto()` mantêm os arquivos `.cy.js` curtos, semânticos e legíveis.
- **Seletores centralizados por módulo**: os mapeamentos (`camposCadastro`, `camposLogin`, `camposProduto`, `camposCarrinho` e `elementosGlobais`) ficam nos respectivos arquivos de suporte. Se um seletor mudar na interface, a manutenção é feita em um único ponto.
- **Massa de dados em fixtures**: os dados de usuário, produtos, preços e cupons ficam isolados em `dataUser.json` e `dataProduct.json`.
- **Testes independentes**: cada caso de teste parte de um estado limpo (com isolamento de sessão padrão do Cypress), permitindo execução em qualquer ordem.
- **Evidências em vídeo**: a opção `video: true` em `cypress.config.js` garante a gravação dos testes ao rodar via `cypress run`.

## Como rodar

Pré-requisito: [Node.js](https://nodejs.org/) instalado.

```bash
# 1. Clonar o repositório
git clone https://github.com/diogomasc/automacao-e2e-ecommerce-cypress.git
cd automacao-e2e-ecommerce-cypress

# 2. Instalar as dependências
npm install

# 3a. Abrir a interface do Cypress para acompanhar os testes ao vivo
npm run cy:open

# 3b. Ou rodar todos os testes em modo headless pelo terminal (gera vídeos)
npm run cy:run
```

Caso encontre algum problema ao abrir ou executar o Cypress, force a reinstalação do binário e valide a instalação:

```bash
npx cypress install
npx cypress verify
```

## CI

O workflow em `.github/workflows/tests.yml` roda a cada `push` e `pull request` na branch `main`, além de poder ser disparado manualmente pela aba **Actions**. Ele executa os testes em `ubuntu-24.04` com Node.js 20 e salva os vídeos (`videos-cypress`) e, em caso de falha, os prints (`prints-cypress`) como artefatos para download.

## Autor

**Diogo Mascarenhas**  
[Site](https://diogomasc.github.io/) · [GitHub](https://github.com/diogomasc) · [LinkedIn](https://www.linkedin.com/in/diogomasc)
