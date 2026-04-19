import { Page } from "@playwright/test";

export class CartPage {
  constructor(private page: Page) {}

  async getCartCount(): Promise<string | null> {
    return this.page.textContent("#cart-count");
  }
}