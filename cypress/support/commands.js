import { faker } from "@faker-js/faker";

// API commands (ServeRest API)
const apiUrl = () => Cypress.env("apiUrl");

Cypress.Commands.add("apiCreateUser", ({ nome, email, password, administrador }) => {
  return cy.request({
    method: "POST",
    url: `${apiUrl()}/usuarios`,
    body: { nome, email, password, administrador },
    failOnStatusCode: false
  });
});

Cypress.Commands.add("apiLogin", ({ email, password }) => {
  return cy.request({
    method: "POST",
    url: `${apiUrl()}/login`,
    body: { email, password },
    failOnStatusCode: false
  });
});

Cypress.Commands.add("apiCreateProduct", ({ token, nome, preco, descricao, quantidade }) => {
  return cy.request({
    method: "POST",
    url: `${apiUrl()}/produtos`,
    headers: { Authorization: token },
    body: { nome, preco, descricao, quantidade },
    failOnStatusCode: false
  });
});

Cypress.Commands.add("makeRandomUser", (overrides = {}) => {
  const user = {
    nome: faker.person.fullName(),
    email: faker.internet.email({ provider: "qa.com" }).toLowerCase(),
    password: faker.internet.password({ length: 12 }),
    administrador: "false",
    ...overrides
  };
  return cy.wrap(user, { log: false });
});

Cypress.Commands.add("makeRandomProduct", (overrides = {}) => {
  const product = {
    nome: `Produto ${faker.commerce.productName()} ${faker.string.alphanumeric(6)}`,
    preco: faker.number.int({ min: 10, max: 999 }),
    descricao: faker.commerce.productDescription(),
    quantidade: faker.number.int({ min: 1, max: 10 }),
    ...overrides
  };
  return cy.wrap(product, { log: false });
});
