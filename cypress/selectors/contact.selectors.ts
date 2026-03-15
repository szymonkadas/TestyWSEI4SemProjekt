export const contactSelectors = {
  getInTouchTitle: ".contact-form h2.title.text-center",
  nameInput: "input[data-qa='name']",
  emailInput: "input[data-qa='email']",
  subjectInput: "input[data-qa='subject']",
  messageTextArea: "textarea[data-qa='message']",
  submitButton: "input[data-qa='submit-button']",
  successAlert: ".status.alert.alert-success"
} as const;
