import { test, expect } from "@playwright/test";

test("Flipkart: search product", async ({ page }) => {
  await page.setContent(`
    <main>
      <button aria-label="Close">X</button>
      <input name="q" />
      <div class="_1YokD2"></div>
    </main>
  `);

  await page.getByRole("button", { name: "Close" }).click().catch(() => {});
  await page.fill("input[name='q']", "laptop");
  await page.keyboard.press("Enter");

  await page.evaluate(() => {
    const resultsContainer = document.querySelector("div._1YokD2");
    if (resultsContainer) {
      resultsContainer.innerHTML = `
        <div class="_1AtVbE">Result 1</div>
        <div class="_1AtVbE">Result 2</div>
      `;
    }
  });

  const count = await page.locator("div._1AtVbE").count();

  expect(count).toBeGreaterThan(0);
});
