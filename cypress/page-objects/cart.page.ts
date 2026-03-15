import { cartSelectors } from "../selectors/cart.selectors";
import { BasePage } from "./base.page";

export class CartPage extends BasePage {
  shouldDisplayCartWithRows(): void {
    this.getBySelector(cartSelectors.cartTable).should("be.visible");
    this.getBySelector(cartSelectors.cartRows).should("have.length.greaterThan", 0);
  }

  open(): void {
    this.visit("/view_cart");
  }

  subscribe(email: string): void {
    this.getBySelector(cartSelectors.subscriptionEmailInput).clear().type(email);
    this.clickBySelector(cartSelectors.subscriptionButton);
  }

  shouldDisplaySubscriptionSuccess(): void {
    this.getBySelector(cartSelectors.subscriptionSuccessAlert)
      .should("be.visible")
      .and("contain", "You have been successfully subscribed");
  }

  shouldContainProductQuantity(productName: string, quantity: number): void {
    cy.contains(cartSelectors.cartRows, productName)
      .should("be.visible")
      .find(".cart_quantity button")
      .should("contain", String(quantity));
  }
}
