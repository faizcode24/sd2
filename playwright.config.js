const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: 1,

  use: {
    baseURL: 'https://reqres.in',
    screenshot: 'only-on-failure',
    trace: 'on-first-retry'
  },

  reporter: [
    ['html'],
    ['allure-playwright']
  ],

  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium' }
    },
    {
      name: 'firefox',
      use: { browserName: 'firefox' }
    }
  ]
});
