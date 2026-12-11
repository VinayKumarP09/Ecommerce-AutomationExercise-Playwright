
const { test, expect } = require('@playwright/test');
const ProductsPage = require('../pages/ProductsPage');

test('Verify Products page', async ({ page }) => {
  await page.goto('/products');

  await expect(
    page.getByRole('heading', { name: 'ALL PRODUCTS' })).toBeVisible();
});


test('Search product - Blue Top', async ({ page }) => {
  await page.goto('/products');

  const products = new ProductsPage(page);
  await products.searchProduct('Blue Top');
  await expect(
   page.getByRole('heading', { name: 'SEARCHED PRODUCTS' })).toBeVisible();
  await expect(
  page.getByText('Blue Top', { exact: true }).first()).toBeVisible();
});


test('Add Blue Top to cart', async ({ page }) => {
    //await page.goto('/products');
    await page.goto('/products', { waitUntil: 'domcontentloaded' });
    const products = new ProductsPage(page);
    await products.addBlueTopToCart();  
    await expect(
  page.getByText('Your product has been added to cart.')).toBeVisible();

  await products.goToCart();
  await expect(page).toHaveURL('https://automationexercise.com/view_cart');
  
  
});

test('Verify cart quantity', async ({ page }) => {
  await page.goto('/products');

  const products = new ProductsPage(page);

  await products.addBlueTopToCart();
  await products.goToCart();

  await products.verifyCartQuantity();
   await products.verifyCartTotalPrice();
});




test('Remove Blue Top from cart', async ({ page }) => {
  await page.goto('/products');

  const products = new ProductsPage(page);

  await products.addBlueTopToCart();
  await products.goToCart();

  await products.removeBlueTopFromCart();

  //await expect(page.locator('#product-1')).toHaveCount(0);
  await expect(page.getByText('Cart is empty!')).toBeVisible();
});

test('Verify checkout option is not displayed for empty cart', async ({ page }) => {
  await page.goto('/view_cart');

  const products = new ProductsPage(page);

  await expect(page.getByText('Cart is empty!')).toBeVisible();

  await products.verifyCheckoutNotVisible();
});