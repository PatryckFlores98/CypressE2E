import { BasePage } from "./BasePage";

export class ProductsListPage extends BasePage {
  search(productName) {
    cy.get("body").then(($body) => {
      if ($body.find('[data-testid="pesquisar"]').length) {
        cy.get('[data-testid="pesquisar"]')
          .should("be.visible")
          .clear()
          .type(productName);

        if ($body.find('[data-testid="botaoPesquisar"]').length) {
          cy.get('[data-testid="botaoPesquisar"]').click();
        } else {
          cy.get('[data-testid="pesquisar"]').type("{enter}");
        }
      }
    });
  }

  assertProductVisible(productName) {
    this.search(productName);
    cy.contains(productName, { timeout: 30000 }).should("be.visible");
  }
}