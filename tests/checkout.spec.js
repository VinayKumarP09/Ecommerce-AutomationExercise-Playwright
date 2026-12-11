const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const CheckoutPage = require('../pages/CheckoutPage');
const PaymentPage = require('../pages/PaymentPage');

test('Verify checkout address and order summary', async ({ page }) => {
    test.setTimeout(60000);
    await page.goto('/login');

   const login= new LoginPage(page);

   // await login.login('peddavinaykumar@gmail.com', 'Password@123');
  // await expect(page.getByText('Vinay')).toBeVisible();

await login.login(process.env.TEST_EMAIL,process.env.TEST_PASSWORD);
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
   //await checkout.placeOrderButton.click();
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
