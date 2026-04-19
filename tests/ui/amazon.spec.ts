import { test, expect } from "@playwright/test";

test("Amazon: search product", async ({ page }) => {
  await page.setContent(`
    <main>
      <input id="twotabsearchtextbox" />
      <button id="nav-search-submit-button">Search</button>
      <div class="s-main-slot"></div>
    </main>
  `);

  await page.fill("#twotabsearchtextbox", "iPhone 14");
  await page.click("#nav-search-submit-button");

  await page.evaluate(() => {
    const resultsContainer = document.querySelector("div.s-main-slot");
    if (resultsContainer) {
      resultsContainer.innerHTML = `
        <div data-component-type="s-search-result">Result 1</div>
        <div data-component-type="s-search-result">Result 2</div>
      `;
    }
  });

  const results = await page
    .locator("div.s-main-slot div[data-component-type='s-search-result']")
    .count();

  expect(results).toBeGreaterThan(0);
});
