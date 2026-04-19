import { expect, test } from "../../fixtures/test.fixture";

test("login API returns a token contract", async ({ authApi }) => {
  const response = await authApi.login({
    username: "admin",
    password: "1234",
  });

  expect(response).toHaveProperty("token");
});
