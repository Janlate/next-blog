import { test, expect } from '@playwright/test';

test.describe('About page', () => {
  test('should load about page', async ({ page }) => {
    await page.goto('/about');
    await expect(page).toHaveTitle(/เกี่ยวกับ|About/);
  });

  test('should display personal info', async ({ page }) => {
    await page.goto('/about');
    await expect(page.locator('main')).toBeVisible();
  });
});
