import { ApiClient } from "./ApiClient";

export class ProductsApi {
  constructor(baseUrl) {
    this.client = new ApiClient(baseUrl);
  }

  create({ token, ...product }) {
    return this.client.request({
      method: "POST",
      path: "/produtos",
      body: product,
      headers: { Authorization: token },
      failOnStatusCode: false
    });
  }

  getById(id) {
    return this.client.request({ method: "GET", path: `/produtos/${id}`, failOnStatusCode: false });
  }

  remove({ token, id }) {
    return this.client.request({
      method: "DELETE",
      path: `/produtos/${id}`,
      headers: { Authorization: token },
      failOnStatusCode: false
    });
  }
}
