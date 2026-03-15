import { homeSelectors } from "../selectors/home.selectors";
import { BasePage } from "./base.page";

export class HomePage extends BasePage {
  open(): void {
    this.visit("/");
  }

  shouldDisplayHomeElements(): void {
    this.getBySelector(homeSelectors.logo).should("be.visible");
    this.getBySelector(homeSelectors.categorySidebar).should("be.visible");
  }

  goToProducts(): void {
    this.clickBySelector(homeSelectors.productsMenuLink);
  }

  goToTestCases(): void {
    this.clickBySelector(homeSelectors.testCasesMenuLink);
  }

  goToContactUs(): void {
    this.clickBySelector(homeSelectors.contactUsMenuLink);
  }

  subscribe(email: string): void {
    this.getBySelector(homeSelectors.subscriptionTitle).should(
      "contain",
      "Subscription"
    );
    this.typeBySelector(homeSelectors.subscriptionEmailInput, email);
    this.clickBySelector(homeSelectors.subscriptionButton);
  }

  shouldDisplaySubscriptionSuccess(): void {
    this.getBySelector(homeSelectors.subscriptionSuccessAlert)
      .should("be.visible")
      .and("contain", "You have been successfully subscribed");
  }

  shouldBlockInvalidNewsletterEmail(invalidEmail: string): void {
    this.typeBySelector(homeSelectors.subscriptionEmailInput, invalidEmail);

    this.getBySelector(homeSelectors.subscriptionEmailInput).then(($input) => {
      const emailInput = $input[0] as HTMLInputElement;
      expect(emailInput.checkValidity()).to.eq(false);
      expect(emailInput.validationMessage).to.not.equal("");
    });

    this.clickBySelector(homeSelectors.subscriptionButton);
    this.getBySelector(homeSelectors.subscriptionSuccessAlert).should("not.be.visible");
  }
}
