export class LoginHR {

  constructor(page) {
    this.page = page;

    // Locators
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('button[type="submit"]');
  }

  // method
  async LoginToApplication() {
    await this.usernameInput.fill('Admin');
    await this.passwordInput.fill('admin123');
    await this.loginButton.click();
  }
}

