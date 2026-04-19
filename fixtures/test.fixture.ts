import { test as base } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { APIClient } from "../api/apiClient";
import { AuthAPI } from "../api/auth.api";

type Fixtures = {
  loginPage: LoginPage;
  authApi: AuthAPI;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  authApi: async ({}, use) => {
    const client = new APIClient("https://api.example.com");
    await use(new AuthAPI(client));
  }
});

export const expect = test.expect;