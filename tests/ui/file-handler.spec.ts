import { test, expect } from '@playwright/test';

test('Skenario Upload dan Download Dokumen', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/upload');

  // --- ADVANCED UPLOAD ---
  const fileChooserPromise = page.waitForEvent('filechooser');
  await page.locator('#file-upload').click();
  const fileChooser = await fileChooserPromise;
  
  // Karena Playwright berjalan dari root (tempat playwright.config.ts berada),
  // kita bisa langsung memanggil foldernya menggunakan './'
  await fileChooser.setFiles('./test-data/user-data.json');
  await page.locator('#file-submit').click();
  
  // --- ADVANCED DOWNLOAD ---
  await page.goto('https://the-internet.herokuapp.com/download');
  
  const downloadPromise = page.waitForEvent('download');
  await page.locator('text="some-file.txt"').click(); 
  const download = await downloadPromise;

  // Simpan hasil download langsung ke folder test-results di root
  await download.saveAs('./test-results/downloaded_file.txt');
  
  expect(download.suggestedFilename()).toBe('some-file.txt');
});