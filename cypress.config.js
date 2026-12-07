const { defineConfig } = require("cypress");

module.exports = defineConfig({
  // Cypress grava vídeos somente quando é executado os testes via cypress run (modo CLI/headless).
  // Obs: Apartir do Cypress 13+ o padrão é false,
  // O package.json tem dois scripts:
  // npm run cy:open (npx cypress open) → não grava vídeo.
  // npm run cy:run (npx cypress run) → grava os vídeos.
  video: true,
  e2e: {
    baseUrl: "https://diogomasc.github.io/e-commerce-e2e-testing-lab",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
