import { Page } from "@playwright/test";

export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.setContent(`
      <main>
        <h1>Login</h1>
        <input id="username" />
        <input id="password" type="password" />
        <button id="login">Login</button>
        <div id="error"></div>
      </main>
    `);
  }

  async login(username: string, password: string) {
    await this.page.fill("#username", username);
    await this.page.fill("#password", password);
    await this.page.click("#login");
    const error = username === "admin" && password === "1234" ? "" : "Invalid credentials";
    await this.page.evaluate((message) => {
      const errorElement = document.querySelector("#error");
      if (errorElement) {
        errorElement.textContent = message;
      }
    }, error);
  }

  async getError(): Promise<string | null> {
    return this.page.textContent("#error");
  }
}
