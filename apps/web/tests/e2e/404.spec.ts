import { test, expect } from '@playwright/test';

test.describe('404 page', () => {
  test('should show 404 for invalid URL', async ({ page }) => {
    await page.goto('/this-page-does-not-exist');
    await expect(page.locator('text=404')).toBeVisible();
  });

  test('should have link back to home', async ({ page }) => {
    await page.goto('/this-page-does-not-exist');
    await expect(page.locator('a[href="/"]')).toBeVisible();
  });

  test('should have link to blog', async ({ page }) => {
    await page.goto('/this-page-does-not-exist');
    await expect(page.locator('a[href="/blog"]')).toBeVisible();
  });
});
