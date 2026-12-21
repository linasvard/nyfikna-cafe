import { test, expect } from '@playwright/test';

test('gästen kan navigera till menyn från startsidan', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Se hela menyn' }).click();
  await expect(page).toHaveURL('/meny');
  await expect(page.getByRole('heading', { name: 'Hela menyn' })).toBeVisible();

  const rad = page.locator('dl > div').filter({ hasText: 'Kardemummabulle' });

  await expect(rad).toContainText(/42 kr/);
});

test('gästen kan navigera till startsidan från menyn', async ({ page }) => {
  await page.goto('/meny');
  await page.getByRole('link', { name: 'Tillbaka till startsidan' }).click();
  await expect(page).toHaveURL('/#meny');
  await expect(
    page.getByRole('heading', { name: 'Några favoriter' }),
  ).toBeInViewport();
});
