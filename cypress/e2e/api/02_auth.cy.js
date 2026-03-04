import { UsersApi } from "../../support/api/UsersApi";
import { AuthApi } from "../../support/api/AuthApi";

describe("API - Login", () => {
  const usersApi = new UsersApi(Cypress.env("apiUrl"));
  const authApi = new AuthApi(Cypress.env("apiUrl"));

  it("deve realizar login com sucesso e retornar authorization", () => {
    cy.makeRandomUser({ administrador: "true" }).then((user) => {
      usersApi.createUser(user).then((createRes) => {
        expect(createRes.status).to.eq(201);

        authApi.login({ email: user.email, password: user.password }).then((loginRes) => {
          expect(loginRes.status).to.eq(200);
          expect(loginRes.body.authorization).to.be.a("string").and.not.be.empty;
        });
      });
    });
  });

  it("não deve logar com credenciais inválidas", () => {
    authApi.login({ email: "inexistente@qa.com", password: "123456" }).then((res) => {
      expect([400, 401]).to.include(res.status);
    });
  });
});
