import { BasePage } from "./BasePage";

export class CartPreviewPage extends BasePage {
  assertProductVisible(productName) {
    cy.contains(productName, { timeout: 30000 }).should("be.visible");
  }

  assertLoaded() {
    cy.url().should("include", "/minhaListaDeProdutos");
  }
}
