export class ClientHomePage {
  assertLoaded() {
    cy.url().should("include", "/home");
    cy.get('[data-testid="logout"]').should("be.visible");
  }
}
