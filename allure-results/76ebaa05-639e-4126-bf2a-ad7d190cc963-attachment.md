# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\ecommerce.spec.ts >> E2E: search → add to cart
- Location: tests\ui\ecommerce.spec.ts:6:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('.product-item:first-child')

```

# Page snapshot

```yaml
- main [ref=e2]:
  - textbox [ref=e3]: iPhone
  - button "Search" [active] [ref=e4]
  - generic [ref=e5]: iPhone
  - button "Add to cart" [ref=e6]
  - text: "0"
```

# Test source

```ts
  1  | import { Page } from "@playwright/test";
  2  | 
  3  | export class ProductPage {
  4  |   constructor(private page: Page) {}
  5  | 
  6  |   async selectFirstProduct() {
> 7  |     await this.page.click(".product-item:first-child");
     |                     ^ Error: page.click: Test timeout of 30000ms exceeded.
  8  |   }
  9  | 
  10 |   async addToCart() {
  11 |     await this.page.click("#add-to-cart");
  12 |     await this.page.evaluate(() => {
  13 |       const cartCount = document.querySelector("#cart-count");
  14 |       if (cartCount) {
  15 |         cartCount.textContent = "1";
  16 |       }
  17 |     });
  18 |   }
  19 | }
  20 | 
```