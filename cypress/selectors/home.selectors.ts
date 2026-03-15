export const homeSelectors = {
  logo: "#header .logo.pull-left img[src*='logo.png']",
  productsMenuLink: "header .shop-menu a[href='/products']",
  testCasesMenuLink: "header .shop-menu a[href='/test_cases']",
  contactUsMenuLink: "header .shop-menu a[href='/contact_us']",
  categorySidebar: ".left-sidebar .panel-group.category-products",
  subscriptionTitle: "footer h2",
  subscriptionEmailInput: "#susbscribe_email",
  subscriptionButton: "#subscribe",
  subscriptionSuccessAlert: ".alert-success.alert"
} as const;
