export class ApiClient {
  constructor(baseUrl) {
    this.baseUrl = baseUrl;
  }

  request({ method, path, body, headers = {}, failOnStatusCode = false }) {
    return cy.request({
      method,
      url: `${this.baseUrl}${path}`,
      body,
      headers,
      failOnStatusCode
    });
  }
}
