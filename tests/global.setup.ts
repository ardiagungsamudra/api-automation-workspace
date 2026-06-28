import { test as setup } from '@playwright/test';

setup('Do Login and Save State', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Simpan state session ke folder .auth
  await page.context().storageState({ path: '.auth/user.json' });
});