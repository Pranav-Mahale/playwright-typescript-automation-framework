import { test, expect } from "@playwright/test";
import { HomePage } from "../../pages/home.page";
import { ProductPage } from "../../pages/product.page";
import { CartPage } from "../../pages/cart.page";

test("E2E: search to add to cart", async ({ page }) => {
  const home = new HomePage(page);
  const product = new ProductPage(page);
  const cart = new CartPage(page);

  await home.goto();
  await home.search("iPhone");

  await product.selectFirstProduct();
  await product.addToCart();

  const count = await cart.getCartCount();

  expect(count).toBe("1");
});
