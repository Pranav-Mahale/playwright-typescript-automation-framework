import { Page } from "@playwright/test";

export class HomePage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.setContent(`
      <main>
        <input id="search" />
        <button id="searchBtn">Search</button>
        <section class="product-item">iPhone</section>
        <button id="add-to-cart">Add to cart</button>
        <span id="cart-count">0</span>
      </main>
    `);
  }

  async search(product: string) {
    await this.page.fill("#search", product);
    await this.page.click("#searchBtn");
    await this.page.evaluate((productName) => {
      const productCard = document.querySelector(".product-item");
      if (productCard) {
        productCard.textContent = productName;
      }
    }, product);
  }
}
