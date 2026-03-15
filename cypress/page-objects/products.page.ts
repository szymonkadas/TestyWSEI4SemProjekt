import { productsSelectors } from "../selectors/products.selectors";
import { BasePage } from "./base.page";

export class ProductsPage extends BasePage {
  shouldDisplayProductsList(): void {
    this.getBySelector(productsSelectors.productsHeader).should(
      "contain",
      "All Products"
    );
    this.getBySelector(productsSelectors.productCards).should("have.length.greaterThan", 1);
  }

  searchForProduct(phrase: string): void {
    this.typeBySelector(productsSelectors.searchInput, phrase);
    this.clickBySelector(productsSelectors.searchButton);
  }

  shouldDisplaySearchedProductsHeader(): void {
    this.getBySelector(productsSelectors.searchedProductsHeader).should(
      "contain",
      "Searched Products"
    );
  }

  shouldContainProductName(productName: string): void {
    cy.contains(productsSelectors.productCards, productName).should("be.visible");
  }

  shouldDisplayNoProducts(): void {
    this.getBySelector(productsSelectors.productCards).should("have.length", 0);
  }

  openFirstProductDetails(): void {
    this.clickBySelector(productsSelectors.firstProductViewProductLink);
  }

  shouldDisplayProductDetails(): void {
    this.getBySelector(productsSelectors.productDetailsContainer).should("be.visible");
  }

  setProductQuantity(quantity: number): void {
    this.getBySelector(productsSelectors.quantityInput).clear().type(String(quantity));
  }

  addCurrentProductDetailsToCartAndOpenCart(): void {
    this.clickBySelector(productsSelectors.productDetailsAddToCartButton);
    this.clickBySelector(productsSelectors.viewCartLink);
  }

  addFirstProductToCartAndOpenCart(): void {
    this.getBySelector(productsSelectors.productCards).first().scrollIntoView().within(() => {
      cy.root().trigger("mouseover");
      cy.get(".overlay-content a[data-product-id]").click({ force: true });
    });

    this.clickBySelector(productsSelectors.viewCartLink);
  }
}
