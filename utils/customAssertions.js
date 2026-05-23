const { expect } = require('@playwright/test');

async function verifyStatus(response, code) {
  expect(response.status()).toBe(code);
}

module.exports = { verifyStatus };
