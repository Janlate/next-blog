import { test, expect } from '@playwright/test';

test.describe('Blog listing page', () => {
  test('should load blog page', async ({ page }) => {
    await page.goto('/blog');
    await expect(page).toHaveTitle(/บทความ|Blog/);
  });

  test('should display content section', async ({ page }) => {
    await page.goto('/blog');
    // Should have main content area
    await expect(page.locator('main')).toBeVisible();
  });
});
