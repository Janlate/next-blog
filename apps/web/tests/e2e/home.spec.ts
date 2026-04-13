import { test, expect } from '@playwright/test';

test.describe('Home page', () => {
  test('should load and display welcome message', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('สวัสดี');
  });

  test('should have correct page title', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/MyBlog/);
  });

  test('should have navigation links', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('nav a[href="/"]')).toBeVisible();
    await expect(page.locator('nav a[href="/blog"]')).toBeVisible();
    await expect(page.locator('nav a[href="/about"]')).toBeVisible();
  });

  test('should have "view all" link to blog', async ({ page }) => {
    await page.goto('/');
    const viewAllLink = page.locator('a[href="/blog"]').last();
    await expect(viewAllLink).toBeVisible();
  });

  test('should have theme toggle', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[aria-label="เปลี่ยนธีม"]')).toBeVisible();
  });
});
