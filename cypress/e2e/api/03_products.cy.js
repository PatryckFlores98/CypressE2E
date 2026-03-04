import { UsersApi } from "../../support/api/UsersApi";
import { AuthApi } from "../../support/api/AuthApi";
import { ProductsApi } from "../../support/api/ProductsApi";

describe("API - Produtos (admin)", () => {
  const usersApi = new UsersApi(Cypress.env("apiUrl"));
  const authApi = new AuthApi(Cypress.env("apiUrl"));
  const productsApi = new ProductsApi(Cypress.env("apiUrl"));

  it("deve criar, consultar e deletar um produto", () => {
    cy.makeRandomUser({ administrador: "true" }).then((admin) => {
      usersApi.createUser(admin).then((createUserRes) => {
        expect(createUserRes.status).to.eq(201);

        authApi.login({ email: admin.email, password: admin.password }).then((loginRes) => {
          expect(loginRes.status).to.eq(200);
          const token = loginRes.body.authorization;

          cy.makeRandomProduct().then((product) => {
            productsApi.create({ token, ...product }).then((createProductRes) => {
              expect(createProductRes.status).to.eq(201);
              const productId = createProductRes.body._id;

              productsApi.getById(productId).then((getRes) => {
                expect(getRes.status).to.eq(200);
                expect(getRes.body.nome).to.eq(product.nome);
              });

              productsApi.remove({ token, id: productId }).then((delRes) => {
                expect(delRes.status).to.eq(200);
              });
            });
          });
        });
      });
    });
  });
});
