import { ContactFormData, FormField } from "../support/interfaces";
import { contactSelectors } from "../selectors/contact.selectors";
import { BasePage } from "./base.page";

export class ContactPage extends BasePage {
  shouldDisplayForm(): void {
    this.getBySelector(contactSelectors.getInTouchTitle)
      .should("be.visible")
      .and("contain", "Get In Touch");
  }

  submitContactForm(data: ContactFormData): void {
    const fields: FormField[] = [
      { selector: contactSelectors.nameInput, value: data.name },
      { selector: contactSelectors.emailInput, value: data.email },
      { selector: contactSelectors.subjectInput, value: data.subject },
      { selector: contactSelectors.messageTextArea, value: data.message }
    ];

    cy.fillForm(fields);
    this.clickBySelector(contactSelectors.submitButton);
  }

  confirmBrowserAlert(): void {
    cy.on("window:confirm", () => true);
  }

  shouldDisplaySuccessMessage(): void {
    this.getBySelector(contactSelectors.successAlert)
      .should("be.visible")
      .and("contain", "Success");
  }
}
