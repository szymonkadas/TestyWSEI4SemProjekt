import { FormField, Product } from "./interfaces";

declare global {
  namespace Cypress {
    interface Chainable {
      fillForm(fields: FormField[]): Chainable<void>;
      assertProductInCart(product: Product): Chainable<void>;
    }
  }
}

Cypress.Commands.add("fillForm", (fields: FormField[]) => {
  fields.forEach((field) => {
    const input = cy.get(field.selector);

    if (field.clearBeforeType !== false) {
      input.clear();
    }

    input.type(field.value);
  });
});

Cypress.Commands.add("assertProductInCart", (product: Product) => {
  cy.contains("tr", product.name)
    .should("be.visible")
    .find(".cart_price p")
    .should("contain", product.price)
    .then(($price) => {
      expect($price.text().trim()).to.contain(product.price);
    });
});

export {};
