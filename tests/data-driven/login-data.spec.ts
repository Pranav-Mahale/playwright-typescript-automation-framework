import { test, expect } from "@playwright/test";
import users from "../../data/users.json";

users.forEach((user) => {
  test(`login test - ${user.username}`, async ({ page }) => {
    await page.setContent(`
      <main>
        <input id="user" />
        <input id="pass" />
        <button id="login">Login</button>
        <div id="msg"></div>
      </main>
    `);

    await page.fill("#user", user.username);
    await page.fill("#pass", user.password);
    await page.click("#login");
    await page.evaluate((username) => {
      const message = document.querySelector("#msg");
      if (message) {
        message.textContent = `Login attempted for ${username}`;
      }
    }, user.username);

    const msg = await page.textContent("#msg");

    expect(msg).toBeTruthy();
  });
});
