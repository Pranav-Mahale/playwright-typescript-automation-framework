import { expect, test } from "@playwright/test";

test("has title", async ({ page }) => {
  await page.setContent(`
    <html>
      <head>
        <title>Playwright Framework Demo</title>
      </head>
      <body>
        <a href="#installation">Get started</a>
        <h1 id="installation">Installation</h1>
      </body>
    </html>
  `);

  await expect(page).toHaveTitle(/Playwright Framework Demo/);
});

test("get started link", async ({ page }) => {
  await page.setContent(`
    <main>
      <a href="#installation">Get started</a>
      <h1 id="installation">Installation</h1>
    </main>
  `);

  await page.getByRole("link", { name: "Get started" }).click();
  await expect(
    page.getByRole("heading", { name: "Installation" })
  ).toBeVisible();
});
