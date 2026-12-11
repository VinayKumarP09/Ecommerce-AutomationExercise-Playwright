
const { expect } = require('@playwright/test');
class ProductsPage {
  constructor(page) {
    this.page = page;
   this.searchInput = this.page.locator('#search_product');
   this.searchButton = this.page.locator('#submit_search');
   this.addedToCartModal = this.page.locator('#cartModal');
   this.blueTopAddToCart = this.page.locator('a[data-product-id="1"]').first();
   this.viewCartLink = this.page.getByRole('link', { name: 'View Cart' });
   this.cartQuantity = this.page.locator('#product-1 .cart_quantity button');
   this.cartTotalPrice = this.page.locator('#product-1 .cart_total_price');
   this.deleteCart = this.page.locator('#product-1 .cart_quantity_delete');
   this.checkoutButton = this.page.locator('a.check_out');
  }

  async searchProduct(productName) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
    
  }
  async addBlueTopToCart() {
  await this.blueTopAddToCart.click();
  await expect(this.addedToCartModal).toBeVisible();
  await expect(this.addedToCartModal.getByText('Your product has been added to cart.')).toBeVisible();
}
  async goToCart() {
  await this.viewCartLink.click();
 //await this.page.waitForTimeout(5000); 
}

async proceedToCheckout() {
  await this.checkoutButton.click();
}

async verifyCartQuantity() {
  await expect(this.cartQuantity).toBeVisible();
  await expect(this.cartQuantity).toHaveText('1');
  
}

async verifyCartTotalPrice() {
  await expect(this.cartTotalPrice).toHaveText('Rs. 500');
}
async removeBlueTopFromCart() {
  await this.deleteCart.click();
}

async clearBlueTopFromCart() {
  await this.page.goto('/view_cart');

  if (await this.deleteCart.isVisible()) {
    await this.deleteCart.click();
    await expect(
      this.page.getByText('Cart is empty!')
    ).toBeVisible();
  }
}
async verifyCheckoutNotVisible() {
  await expect(this.checkoutButton).toHaveCount(0);
}

}
module.exports = ProductsPage;