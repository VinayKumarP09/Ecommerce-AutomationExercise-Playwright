
const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const CheckoutPage = require('../pages/CheckoutPage');
const PaymentPage = require('../pages/PaymentPage');

test('Verify checkout address and order summary', async ({ page }) => {
  test.setTimeout(60000);

  await page.goto('/login', { waitUntil: 'domcontentloaded' });

  const serverOverloaded = page.getByText(
    'This website is under heavy load (queue full)'
  );

  if (await serverOverloaded.isVisible().catch(() => false)) {
    throw new Error('Application unavailable: server is overloaded');
  }

  await expect(
    page.locator('input[data-qa="login-email"]')
  ).toBeVisible({ timeout: 15000 });

  const login = new LoginPage(page);
  await login.login(process.env.TEST_EMAIL, process.env.TEST_PASSWORD);
  await expect(login.logoutLink).toBeVisible();

  const products = new ProductsPage(page);
  await products.clearBlueTopFromCart();

  await page.goto('/products', { waitUntil: 'domcontentloaded' });
  await products.addBlueTopToCart();
  await products.goToCart();
  await products.proceedToCheckout();

  const checkout = new CheckoutPage(page);
  await checkout.verifyAddressDetails();
  await checkout.verifyOrderSummary();
  await checkout.placeOrder();

  const payment = new PaymentPage(page);
  await payment.verifyPaymentPage();
  await payment.enterPaymentDetails();
  await payment.payButton.click();
  await payment.verifyOrderSuccess();
  await payment.verifyDownloadInvoiceLink();

  const download = await payment.downloadInvoice();
  expect(download.suggestedFilename()).toContain('invoice');
});
