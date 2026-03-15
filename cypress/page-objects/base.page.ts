export abstract class BasePage {
  protected visit(path = ""): void {
    cy.visit(path);
  }

  protected getBySelector(selector: string): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get(selector);
  }

  protected clickBySelector(selector: string): void {
    this.getBySelector(selector).click();
  }

  protected typeBySelector(selector: string, value: string): void {
    this.getBySelector(selector).clear().type(value);
  }
}
