import { BasePage } from "./BasePage";

export class ProductCreatePage extends BasePage {
  nameField() {
    return this.getByTestId("nome");
  }

  priceField() {
    return this.getByTestId("preco");
  }

  descriptionField() {
    return this.getByTestId("descricao");
  }

  quantityField() {
    return cy.get("body").then(($body) => {
      if ($body.find('[data-testid="quantity"]').length) return cy.get('[data-testid="quantity"]');
      return cy.get('[data-testid="quantidade"]');
    });
  }

  submit() {
    return cy.get("body").then(($body) => {
      if ($body.find('[data-testid="cadastrarProduto"]').length) cy.get('[data-testid="cadastrarProduto"]').click();
      else cy.contains("button", /cadastrar/i).click();
    });
  }

  createProduct({ nome, preco, descricao, quantidade }) {
    this.nameField().should("be.visible").clear().type(nome);
    this.priceField().clear().type(String(preco));
    this.descriptionField().clear().type(descricao);

    this.quantityField().then(($field) => {
      cy.wrap($field).clear().type(String(quantidade));
    });

    this.submit();
  }
}
