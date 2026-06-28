import { test, expect } from '@playwright/test';

test('Akses Dashboard Tanpa Login Lagi', async ({ page }) => {
  // Langsung tembak URL dalam, browser otomatis sudah berstatus "Logged In"
  await page.goto('https://www.saucedemo.com/inventory.html');
  await expect(page.locator('.title')).toContainText('Products');
});