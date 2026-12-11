
require('dotenv').config();
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',


use: {
  baseURL: 'https://automationexercise.com',
  browserName: 'chromium',
  headless: false,
},

});


