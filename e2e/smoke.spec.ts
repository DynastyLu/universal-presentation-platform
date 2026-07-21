import { expect, test } from '@playwright/test';

test.describe('app smoke', () => {
  test('renders the home page', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/Universal/);
    await expect(page.getByText('Welcome')).toBeVisible();
  });
});
