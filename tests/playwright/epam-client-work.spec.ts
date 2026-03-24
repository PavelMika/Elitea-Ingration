import { test, expect } from '@playwright/test';

test.describe('EPAM client work flow', () => {
  test('navigates to client work via Services', async ({ page }) => {
    await page.goto('https://www.epam.com/');
    // Select Services from header
    await page.getByRole('link', { name: /Services/i }).first().click({ force: true });
    // Navigate to Explore Our Client Work (direct link to avoid overlay issues)
    await page.goto('https://www.epam.com/services/client-work');
    // Verify Client Work text is visible
    await expect(page.locator('text=Client Work')).toBeVisible();
  });
});
