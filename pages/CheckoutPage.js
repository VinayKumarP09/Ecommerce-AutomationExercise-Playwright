
const { expect } = require('@playwright/test');

class CheckoutPage {
  constructor(page) {
    this.page = page;

    // Address Details
    this.addressDetailsHeading = this.page.getByRole('heading', { name: 'Address Details' });
    this.deliveryAddressTitle = this.page.getByRole('heading', { name: 'Your delivery address' });
    this.billingAddressTitle = this.page.getByRole('heading', { name: 'Your billing address' });

    // Address Containers
    this.deliveryAddress = this.page.locator('#address_delivery');
    this.billingAddress = this.page.locator('#address_invoice');
    
    // Order Summary
    this.reviewOrderTitle = this.page.getByRole('heading', { name: 'Review Your Order' });
    this.blueTopName = this.page.getByRole('heading', { name: 'Blue Top' });
    this.quantity = this.page.locator('#product-1 .cart_quantity button');
    this.productTotal = this.page.locator('#product-1 .cart_total_price');

    // Order Comment and Place Order
    this.orderComment = this.page.locator('textarea[name="message"]');
    this.placeOrderButton = this.page.locator('a.check_out');

    
  }

  async verifyAddressDetails() {
await expect(this.addressDetailsHeading).toBeVisible();
await expect(this.deliveryAddressTitle).toBeVisible();
await expect(this.deliveryAddress).toBeVisible();
await expect(this.billingAddress).toBeVisible();
}

async verifyOrderSummary() {
  await expect(this.reviewOrderTitle).toBeVisible();
  await expect(this.blueTopName).toBeVisible();
  await expect(this.quantity).toHaveText('1');
  await expect(this.productTotal).toHaveText('Rs. 500');
}
async placeOrder() {
  await expect(this.placeOrderButton).toBeVisible();
  await expect(this.placeOrderButton).toBeEnabled();
  await this.placeOrderButton.click();
}

}

module.exports = CheckoutPage;
