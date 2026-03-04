import { ApiClient } from "./ApiClient";

export class AuthApi {
  constructor(baseUrl) {
    this.client = new ApiClient(baseUrl);
  }

  login({ email, password }) {
    return this.client.request({ method: "POST", path: "/login", body: { email, password }, failOnStatusCode: false });
  }
}
