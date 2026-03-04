import { LoginPage } from "../../support/pages/LoginPage";
import { HomePage } from "../../support/pages/HomePage";
import { Navbar } from "../../support/pages/Navbar";
import { CartPreviewPage } from "../../support/pages/CartPreviewPage";

describe("UI - Cliente adiciona produto ao carrinho", () => {
  const loginPage = new LoginPage();
  const homePage = new HomePage();
  const navbar = new Navbar();
  const cartPreviewPage = new CartPreviewPage();

  it("deve adicionar um produto ao carrinho", () => {
    cy.makeRandomUser({ administrador: "true" }).then((admin) => {
      cy.apiCreateUser(admin).then((createAdminRes) => {
        expect(createAdminRes.status).to.eq(201);

        cy.apiLogin({ email: admin.email, password: admin.password }).then((loginRes) => {
          expect(loginRes.status).to.eq(200);
          const token = loginRes.body.authorization;

          cy.makeRandomProduct().then((product) => {
            cy.apiCreateProduct({ token, ...product }).then((createProdRes) => {
              expect(createProdRes.status).to.eq(201);

              cy.makeRandomUser({ administrador: "false" }).then((client) => {
                cy.apiCreateUser(client).then((createClientRes) => {
                  expect(createClientRes.status).to.eq(201);

                  loginPage.visit();
                  loginPage.login(client.email, client.password);
                  homePage.assertClientLoaded();

                  homePage.searchProduct(product.nome);
                  homePage.addProductToCartFromCard(product.nome);

                  cartPreviewPage.assertLoaded();
                  cartPreviewPage.assertProductVisible(product.nome);
                });
              });
            });
          });
        });
      });
    });
  });
});
