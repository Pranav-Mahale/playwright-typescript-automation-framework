type LocatorMap = {
  primary: string;
  fallback: string[];
};

export async function findElement(page: any, locators: LocatorMap) {
  try {
    return await page.locator(locators.primary);
  } catch {
    for (const alt of locators.fallback) {
      const el = page.locator(alt);
      if (await el.count()) return el;
    }
    throw new Error("Element not found");
  }
}