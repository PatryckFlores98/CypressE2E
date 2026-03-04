import { BasePage } from "./BasePage";

export class Navbar extends BasePage {
  logout() {
    return this.getByTestId("logout").should("be.visible").click();
  }

  goToCadastrarProdutos() {
    return this.getByTestId("cadastrarProdutos").should("be.visible").click();
  }

  goToListarProdutos() {
    return this.getByTestId("listar-produtos").should("be.visible").click();
  }
}
