
const { expect } = require('@playwright/test');

class PaymentPage {
  constructor(page) {
    this.page = page;

    this.paymentHeading = this.page.getByRole('heading', { name: 'Payment' });

    this.nameOnCard = this.page.locator('[data-qa="name-on-card"]');
    this.cardNumber = this.page.locator('[data-qa="card-number"]');
    this.cvc = this.page.locator('[data-qa="cvc"]');
    this.expiryMonth = this.page.locator('[data-qa="expiry-month"]');
    this.expiryYear = this.page.locator('[data-qa="expiry-year"]');

    this.payButton = this.page.locator('[data-qa="pay-button"]');
    //this.orderSuccessMessage = this.page.locator('#success_message');
    this.orderPlacedHeading = this.page.locator('[data-qa="order-placed"]');

    this.orderConfirmedMessage = this.page.getByText('Congratulations! Your order has been confirmed!');
    this.downloadInvoiceLink = this.page.getByRole('link', {name: 'Download Invoice'});
  }

  async verifyPaymentPage() {
  await expect(this.paymentHeading).toBeVisible();
  await expect(this.nameOnCard).toBeVisible();
  await expect(this.cardNumber).toBeVisible();
  await expect(this.cvc).toBeVisible();
  await expect(this.expiryMonth).toBeVisible();
  await expect(this.expiryYear).toBeVisible();
  await expect(this.payButton).toBeVisible();
}

async enterPaymentDetails() {
  await this.nameOnCard.fill('Test User');
  await this.cardNumber.fill('4111111111111111');
  await this.cvc.fill('123');
  await this.expiryMonth.fill('12');
  await this.expiryYear.fill('2030');
}

async verifyOrderSuccess() {
  await expect(this.orderPlacedHeading).toBeVisible();
  await expect(this.orderPlacedHeading).toHaveText('Order Placed!');

  await expect(this.orderConfirmedMessage).toBeVisible();
}

async verifyDownloadInvoiceLink() {
  await expect(this.downloadInvoiceLink).toBeVisible();
}

async downloadInvoice() {
  const downloadPromise = this.page.waitForEvent('download');
  await this.downloadInvoiceLink.click();

  const download = await downloadPromise;

  console.log('Downloaded file:', download.suggestedFilename());

  return download;
}
}

module.exports = PaymentPage;