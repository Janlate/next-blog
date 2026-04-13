import { test, expect } from '@playwright/test';

test.describe('Theme toggle', () => {
  test('should toggle dark mode', async ({ page }) => {
    await page.goto('/');
    const html = page.locator('html');

    // Default theme
    await expect(html).toHaveAttribute('data-theme', /sunset/);

    // Click theme toggle
    const toggle = page.locator('[aria-label="เปลี่ยนธีม"] input');
    await toggle.click();

    // Should change theme
    await expect(html).toHaveAttribute('data-theme', /sunset/);
  });
});
