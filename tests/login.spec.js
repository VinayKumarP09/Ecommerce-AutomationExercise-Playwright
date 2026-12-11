const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

test('Valid login', async ({ page }) => {
 // await page.goto('/login');
 await page.goto('/login', { waitUntil: 'domcontentloaded' });
await expect(page.locator('input[data-qa="login-email"]')).toBeVisible();
 const login= new LoginPage(page);

// await login.emailInput.fill('exampleemail.com');
 //await login.passwordInput.fill('Password123');
//await login.login('peddavinaykumar@gmail.com', 'Password@123');

await login.login(process.env.TEST_EMAIL,process.env.TEST_PASSWORD);
await expect(page.getByText('Vinay')).toBeVisible();

});


test('Invalid login', async ({ page }) => {
// await page.goto('/login');

await page.goto('/login', { waitUntil: 'domcontentloaded' });
await expect(page.locator('input[data-qa="login-email"]')).toBeVisible();
 const login= new LoginPage(page);
  await login.login('ExampleEmail@gmail.com', 'Password');
await expect(
  page.getByText('Your email or password is incorrect!')
).toBeVisible();


});

test('Logout', async ({ page }) => {
//  await page.goto('/login');
await page.goto('/login', { waitUntil: 'domcontentloaded' });
await expect(page.locator('input[data-qa="login-email"]')).toBeVisible();
 const login= new LoginPage(page);

// await login.login('peddavinaykumar@gmail.com', 'Password@123');
await login.login(process.env.TEST_EMAIL,process.env.TEST_PASSWORD);
await expect(page.getByText('Vinay')).toBeVisible();
await login.logout();

await expect(
  page.getByRole('link', { name: 'Signup / Login' })
).toBeVisible();

});