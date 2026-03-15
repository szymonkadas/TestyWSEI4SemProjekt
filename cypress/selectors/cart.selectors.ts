export const cartSelectors = {
  cartTable: "#cart_info_table",
  cartRows: "#cart_info_table tbody tr",
  checkoutButton: ".check_out",
  // Dziady zrobiły literówkę w id hah -> już w celowo failujące scenariusze się bawić nie będę - bo potem będzie że coś źle jest u mnie :D
  subscriptionEmailInput: "#susbscribe_email",
  subscriptionButton: "#subscribe",
  subscriptionSuccessAlert: ".alert-success.alert"
} as const;
