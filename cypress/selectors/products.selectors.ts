export const productsSelectors = {
  productsHeader: ".features_items .title.text-center",
  productCards: ".features_items .product-image-wrapper",
  searchInput: "#search_product",
  searchButton: "#submit_search",
  searchedProductsHeader: ".features_items .title.text-center",
  firstProductAddToCartButton:
    ".features_items .product-image-wrapper:first .overlay-content a[data-product-id]",
  continueShoppingButton: ".modal-footer .btn.btn-success.close-modal",
  viewCartLink: "div.modal-content a[href='/view_cart']",
  firstProductViewProductLink:
    ".features_items .product-image-wrapper:first a[href^='/product_details/']",
  productDetailsContainer: ".product-information",
  quantityInput: "#quantity",
  productDetailsAddToCartButton: ".product-information button.cart"
} as const;
