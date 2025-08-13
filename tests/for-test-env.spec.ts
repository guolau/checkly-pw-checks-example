import { test, expect } from '@playwright/test';

test('first example', async ({ page }) => {
  console.log(process.env.E2E_CLERK_USER_PASSWORD)
  console.log(process.env.E2E_CLERK_USER_USERNAME)
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('second example', async ({ page }) => {
  console.log(process.env.E2E_CLERK_USER_PASSWORD)
  console.log(process.env.E2E_CLERK_USER_USERNAME)
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});