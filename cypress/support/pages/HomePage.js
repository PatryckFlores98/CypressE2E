import { BasePage } from "./BasePage";
import { Navbar } from "./Navbar";

export class HomePage extends BasePage {
  navbar = new Navbar();

  assertClientLoaded() {
    cy.url().should("include", "/home");
    this.getByTestId("logout").should("be.visible");
  }

  assertAdminLoaded() {
    cy.url().should("include", "/admin/home");
    this.getByTestId("logout").should("be.visible");
  }

  searchField() {
    return this.getByTestId("pesquisar");
  }

  searchButton() {
    return this.getByTestId("botaoPesquisar");
  }

  searchProduct(productName) {
    this.searchField().should("be.visible").clear().type(productName);
    this.searchButton().should("be.visible").click();
  }

  productCardTitle(productName) {
    return cy.contains("h5.card-title", productName, { timeout: 30000 });
  }

  addProductToCartFromCard(productName) {
    this.productCardTitle(productName)
      .should("be.visible")
      .parents(".card")
      .first()
      .within(() => {
        cy.get('[data-testid="adicionarNaLista"]').should("be.enabled").click();
      });
  }
}
