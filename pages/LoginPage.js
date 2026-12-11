
class LoginPage {
  constructor(page) {
  this.page = page;
 this.emailInput=this.page.locator('input[data-qa="login-email"]');
 this.passwordInput=this.page.locator('input[data-qa="login-password"]');
 this.loginButton =this.page.locator('button[data-qa="login-button"]');
 this.logoutLink = this.page.getByRole('link', { name: 'Logout' });
  }
  async login(email, password) {
  await this.emailInput.fill(email);
  await this.passwordInput.fill(password);
  await this.loginButton.click();
}

async logout() {
  await this.logoutLink.click();
}
}
module.exports = LoginPage;