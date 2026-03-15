import { Product } from "../support/interfaces";

export const searchPhrase = "Blue Top";
export const nonExistingSearchPhrase = "NoProductShouldMatch_12345";
export const productQuantityToSet = 4;

export const expectedFirstProduct: Product = {
  id: 1,
  name: "Blue Top",
  price: "Rs. 500"
};
