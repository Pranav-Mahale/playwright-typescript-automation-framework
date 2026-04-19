# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: data-driven\login-data.spec.ts >> login test - admin
- Location: tests\data-driven\login-data.spec.ts:5:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#user')

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - heading "Example Domain" [level=1] [ref=e3]
  - paragraph [ref=e4]: This domain is for use in documentation examples without needing permission. Avoid use in operations.
  - paragraph [ref=e5]:
    - link "Learn more" [ref=e6] [cursor=pointer]:
      - /url: https://iana.org/domains/example
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | import users from "../../data/users.json";
  3  | 
  4  | users.forEach((user) => {
  5  |   test(`login test - ${user.username}`, async ({ page }) => {
  6  |     await page.goto("/login");
  7  | 
> 8  |     await page.fill("#user", user.username);
     |                ^ Error: page.fill: Test timeout of 30000ms exceeded.
  9  |     await page.fill("#pass", user.password);
  10 |     await page.click("#login");
  11 | 
  12 |     const msg = await page.textContent("#msg");
  13 | 
  14 |     expect(msg).toBeTruthy();
  15 |   });
  16 | });
```