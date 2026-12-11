# Ecommerce Automation – Playwright

An end-to-end UI automation framework built using **Playwright, JavaScript, and Page Object Model (POM)** to automate key workflows of the [Automation Exercise](https://automationexercise.com/) ecommerce application.

## Tech Stack

- Playwright Test
- JavaScript (Node.js)
- Page Object Model (POM)
- dotenv for environment variable management
- Git and GitHub

## Project Structure

```text
Ecommerce-AutomationExercise-Playwright/
│
├── pages/
│   ├── LoginPage.js
│   ├── ProductsPage.js
│   ├── CheckoutPage.js
│   └── PaymentPage.js
│
├── tests/
│   ├── login.spec.js
│   ├── products.spec.js
│   └── checkout.spec.js
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js
└── README.md
```

## Automated Test Scenarios

### Login
- Verify login with valid credentials.
- Verify login with invalid credentials.
- Verify logout functionality.

### Products and Cart
- Verify products page.
- Search for products.
- Add products to cart.
- Verify cart quantity and price.
- Remove products from cart.
- Verify empty cart behaviour.

### Checkout and Payment
- Verify delivery and billing addresses.
- Validate order summary.
- Verify product quantity and total price.
- Validate payment page.
- Complete the order using test payment data.
- Verify successful order placement.
- Verify invoice download.

## Framework Design

- Implemented Page Object Model for reusable page classes and maintainable test code.
- Used Playwright locators and auto-waiting for reliable browser interactions.
- Organized test scenarios into separate specification files.
- Used environment variables to manage test credentials securely.
- Added assertions to validate application behaviour and test outcomes.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/VinayKumarP09/Ecommerce-AutomationExercise-Playwright.git
```

### 2. Navigate to the project

```bash
cd Ecommerce-AutomationExercise-Playwright
```

### 3. Install dependencies

```bash
npm install
```

### 4. Install Playwright browser

```bash
npx playwright install chromium
```

### 5. Configure environment variables

Create a `.env` file in the project root using `.env.example` as a template.

Add your registered test account credentials:

```env
TEST_EMAIL=your_test_email
TEST_PASSWORD=your_test_password
```

Never commit your actual `.env` file or credentials to GitHub.

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run a specific test file:

```bash
npx playwright test tests/login.spec.js
```

Run checkout tests:

```bash
npx playwright test tests/checkout.spec.js --headed
```

Run tests sequentially:

```bash
npx playwright test --workers=1
```

## Test Reports

Generate and view the Playwright HTML report:

```bash
npx playwright test
npx playwright show-report
```

## Application Under Test

[Automation Exercise](https://automationexercise.com/)

## Author

**Vinay Kumar Pedda**

QA Automation Engineer | Playwright | JavaScript | Selenium | API Testing

[GitHub Profile](https://github.com/VinayKumarP09)