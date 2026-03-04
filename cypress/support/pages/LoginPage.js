import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  visit() {
    cy.visit("/");
  }

  emailField() {
    return this.getByTestId("email");
  }

  passwordField() {
    return this.getByTestId("senha");
  }

  submitButton() {
    return this.getByTestId("entrar");
  }

  login(email, password) {
    this.emailField().should("be.visible").clear().type(email);
    this.passwordField().should("be.visible").clear().type(password, { log: false });
    this.submitButton().should("be.enabled").click();
  }
}
