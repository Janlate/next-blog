import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test('should navigate from home to blog', async ({ page }) => {
    await page.goto('/');
    await page.click('nav a[href="/blog"]');
    await expect(page).toHaveURL('/blog');
  });

  test('should navigate from home to about', async ({ page }) => {
    await page.goto('/');
    await page.click('nav a[href="/about"]');
    await expect(page).toHaveURL('/about');
  });

  test('should have skip-to-content link', async ({ page }) => {
    await page.goto('/');
    const skipLink = page.locator('a[href="#content"]');
    await expect(skipLink).toBeAttached();
  });

  test('should have RSS link in footer', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('a[href="/rss.xml"]')).toBeVisible();
  });
});
