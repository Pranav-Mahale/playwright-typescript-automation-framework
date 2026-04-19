import { expect, test } from "../../fixtures/test.fixture";

test("valid login", async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.login("admin", "1234");

  const error = await loginPage.getError();
  expect(error).not.toContain("Invalid");
});
