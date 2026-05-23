const { test, expect } = require('@playwright/test');

test('Create User via API and Verify UI', async ({ request, page }) => {

  const apiResponse = await request.post('https://reqres.in/api/users', {
    data: {
      name: 'Faiz',
      job: 'Engineer'
    }
  });

  expect(apiResponse.status()).toBe(201);

  await page.goto('https://example.com/users');

  await expect(page.locator('text=Faiz')).toBeVisible();
});
