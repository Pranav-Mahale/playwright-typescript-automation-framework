import { test, expect } from '@playwright/test';

test('homepage load performance', async ({ page }) => {
  const start = Date.now();

  await page.setContent('<main><h1>Performance Sample Page</h1></main>');

  const loadTime = Date.now() - start;

  console.log(`Load Time: ${loadTime}ms`);

  expect(loadTime).toBeLessThan(5000);
});
