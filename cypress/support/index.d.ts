import { FormField, Product } from "./interfaces";

declare global {
  namespace Cypress {
    interface Chainable {
      fillForm(fields: FormField[]): Chainable<void>;
      assertProductInCart(product: Product): Chainable<void>;
    }
  }
}

export {};
