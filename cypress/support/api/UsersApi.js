import { ApiClient } from "./ApiClient";

export class UsersApi {
  constructor(baseUrl) {
    this.client = new ApiClient(baseUrl);
  }

  createUser(payload) {
    return this.client.request({ method: "POST", path: "/usuarios", body: payload, failOnStatusCode: false });
  }

  getById(id) {
    return this.client.request({ method: "GET", path: `/usuarios/${id}`, failOnStatusCode: false });
  }
}
