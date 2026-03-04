import { LoginPage } from "../../support/pages/LoginPage";
import { HomePage } from "../../support/pages/HomePage";
import { Navbar } from "../../support/pages/Navbar";
import { ProductCreatePage } from "../../support/pages/ProductCreatePage";
import { ProductsListPage } from "../../support/pages/ProductsListPage";

describe("UI - Admin cadastra produto", () => {
  const loginPage = new LoginPage();
  const homePage = new HomePage();
  const navbar = new Navbar();
  const createProductPage = new ProductCreatePage();
  const productsList = new ProductsListPage();

  it("deve cadastrar um novo produto via UI", () => {
    cy.makeRandomUser({ administrador: "true" }).then((admin) => {
      cy.apiCreateUser(admin).then((createRes) => {
        expect(createRes.status).to.eq(201);

        loginPage.visit();
        loginPage.login(admin.email, admin.password);

        homePage.assertAdminLoaded();

        cy.makeRandomProduct().then((product) => {
          navbar.goToCadastrarProdutos();
          createProductPage.createProduct(product);

          // Aguarda o carregamento da listagem de produtos
          cy.intercept("GET", "**/produtos**").as("getProdutos");

          navbar.goToListarProdutos();
          cy.wait("@getProdutos", { timeout: 30000 });

          // Valida que o produto recém-criado aparece na listagem
          productsList.assertProductVisible(product.nome);
        });
      });
    });
  });
});