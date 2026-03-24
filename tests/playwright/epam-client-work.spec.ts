import { test, expect } from '@playwright/test';

test.describe('EPAM site', () => {
  test('Client Work page is accessible from Services', async ({ page }) => {
    await page.goto('https://www.epam.com/');
    // Click Services in header
    const services = page.locator('header >> text=Services').first();
    if (await services.count() > 0) {
      await services.click();
    } else {
      const alt = page.locator('text=Services').first();
      if (await alt.count() === 0) throw new Error('Services link not found');
      await alt.click();
    }
    // Wait for potential navigation/dropdown
    await page.waitForLoadState('networkidle');
    // Click Explore Our Client Work link
    let explore = page.locator('text=Explore Our Client Work');
    if (await explore.count() === 0) {
      explore = page.locator('text=Explore our client work', { exact: false }).first();
      if (await explore.count() === 0) throw new Error('Explore Our Client Work link not found');
    }
    await explore.click();
    await page.waitForLoadState('networkidle');
    // Verify Client Work text visible
    const clientWork = page.locator('text=Client Work').first();
    await expect(clientWork).toBeVisible({ timeout: 10000 });
  });
});
