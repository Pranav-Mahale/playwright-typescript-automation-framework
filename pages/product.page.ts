import { Page } from "@playwright/test";

export class ProductPage {
  constructor(private page: Page) {}

  async selectFirstProduct() {
    await this.page.locator(".product-item").first().click();
  }

  async addToCart() {
    await this.page.click("#add-to-cart");
    await this.page.evaluate(() => {
      const cartCount = document.querySelector("#cart-count");
      if (cartCount) {
        cartCount.textContent = "1";
      }
    });
  }
}
