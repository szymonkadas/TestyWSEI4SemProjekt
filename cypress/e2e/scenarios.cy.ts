import { contactFormData } from "../data/contact.data";
import {
  invalidNewsletterEmail,
  newsletterEmail
} from "../data/newsletter.data";
import {
  expectedFirstProduct,
  nonExistingSearchPhrase,
  productQuantityToSet,
  searchPhrase
} from "../data/products.data";
import { CartPage } from "../page-objects/cart.page";
import { ContactPage } from "../page-objects/contact.page";
import { HomePage } from "../page-objects/home.page";
import { ProductsPage } from "../page-objects/products.page";

describe("Automation Exercise - scenariusze E2E", () => {
  const homePage = new HomePage();
  const productsPage = new ProductsPage();
  const contactPage = new ContactPage();
  const cartPage = new CartPage();

  beforeEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
    homePage.open();
  });

  after(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.window().then((win) => {
      win.sessionStorage.clear();
    });
  });

  it("SC01: wyswietla elementy strony glownej (bazówka/precondition)", () => {
    cy.url().should("eq", "https://www.automationexercise.com/");
    homePage.shouldDisplayHomeElements();
  });

  it("SC02: przechodzi do listy produktów i wyszukuje produkt (TC9)", () => {
    homePage.goToProducts();
    productsPage.shouldDisplayProductsList();
    productsPage.searchForProduct(searchPhrase);
    productsPage.shouldDisplaySearchedProductsHeader();
    productsPage.shouldContainProductName(searchPhrase);
  });

  it("SC03: otwiera szczegoly pierwszego produktu (+- TC8)", () => {
    homePage.goToProducts();

    productsPage.openFirstProductDetails();
    productsPage.shouldDisplayProductDetails();

    cy.contains("h2", expectedFirstProduct.name).should("be.visible");
  });

  it("SC04: dodaje pierwszy produkt do koszyka i sprawdza dane (+- TC12)", () => {
    homePage.goToProducts();
    productsPage.addFirstProductToCartAndOpenCart();

    cartPage.shouldDisplayCartWithRows();
    cy.assertProductInCart(expectedFirstProduct);
  });

  it("SC05: wysyla formularz kontaktowy (+- TC6)", () => {
    homePage.goToContactUs();
    contactPage.shouldDisplayForm();

    contactPage.confirmBrowserAlert();
    contactPage.submitContactForm(contactFormData);
    contactPage.shouldDisplaySuccessMessage();
  });

  it("SC06: subskrybuje i weryfikuje newsletter ze stopki (TC10)", () => {
    cy.scrollTo("bottom");

    homePage.subscribe(newsletterEmail);
    homePage.shouldDisplaySubscriptionSuccess();
  });

  it("SC07: subskrybuje i weryfikuje newsletter na stronie koszyka (TC11)", () => {
    cartPage.open();
    cy.get("footer").scrollIntoView();

    cartPage.subscribe(newsletterEmail);
    cartPage.shouldDisplaySubscriptionSuccess();
  });

  it("SC08 (edge): wyszukiwanie nieistniejacego produktu zwraca pustą listę (TC9 - edge case)", () => {
    homePage.goToProducts();
    productsPage.shouldDisplayProductsList();

    productsPage.searchForProduct(nonExistingSearchPhrase);
    productsPage.shouldDisplaySearchedProductsHeader();
    productsPage.shouldDisplayNoProducts();
  });

  it("SC09 (edge): newsletter blokuje niepoprawny format email (TC10 - edge case)", () => {
    cy.scrollTo("bottom");

    homePage.shouldBlockInvalidNewsletterEmail(invalidNewsletterEmail);
  });

  it("SC10: ustawia ilosc produktu i weryfikuje ja w koszyku (TC13)", () => {
    homePage.goToProducts();
    productsPage.openFirstProductDetails();
    productsPage.shouldDisplayProductDetails();

    productsPage.setProductQuantity(productQuantityToSet);
    productsPage.addCurrentProductDetailsToCartAndOpenCart();

    cartPage.shouldDisplayCartWithRows();
    cartPage.shouldContainProductQuantity(
      expectedFirstProduct.name,
      productQuantityToSet
    );
  });
});
