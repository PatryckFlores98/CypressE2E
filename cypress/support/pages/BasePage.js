export class BasePage {
  getByTestId(testId, options = {}) {
    return cy.get(`[data-testid="${testId}"]`, options);
  }
}
