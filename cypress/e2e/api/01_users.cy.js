import { UsersApi } from "../../support/api/UsersApi";

describe("API - Usuários", () => {
  const usersApi = new UsersApi(Cypress.env("apiUrl"));

  it("deve cadastrar usuário e consultar por ID", () => {
    cy.makeRandomUser({ administrador: "false" }).then((user) => {
      usersApi.createUser(user).then((createRes) => {
        expect(createRes.status).to.eq(201);
        const userId = createRes.body._id;

        usersApi.getById(userId).then((getRes) => {
          expect(getRes.status).to.eq(200);
          expect(getRes.body).to.include({
            nome: user.nome,
            email: user.email,
            administrador: "false"
          });
        });
      });
    });
  });
});
