import { LoginPage } from "../../support/pages/LoginPage";
import { HomePage } from "../../support/pages/HomePage";
import { Navbar } from "../../support/pages/Navbar";

describe("UI - Login (cliente) e Logout", () => {
  const loginPage = new LoginPage();
  const homePage = new HomePage();
  const navbar = new Navbar();

  it("deve logar como cliente e deslogar com sucesso", () => {
    cy.makeRandomUser({ administrador: "false" }).then((user) => {
      cy.apiCreateUser(user).then((createRes) => {
        expect(createRes.status).to.eq(201);

        loginPage.visit();
        loginPage.login(user.email, user.password);

        homePage.assertClientLoaded();

        navbar.logout();
        cy.url().should("include", "/login");
      });
    });
  });
});
