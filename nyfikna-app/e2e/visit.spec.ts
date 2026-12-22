import { test, expect } from '@playwright/test';

test('gästen kan hitta öppettider och adress från menyn', async ({ page }) => {
  await page.goto('/meny');
  await page.getByRole('link', { name: 'Besök oss' }).click();
  await expect(page).toHaveURL('/#besok');
  await expect(
    page.getByRole('heading', { name: 'Välkommen in!' }),
  ).toBeInViewport();

  await expect(page.getByText('Måndag–fredag')).toBeVisible();
  await expect(page.getByText('08.00–17.00')).toBeVisible();
  await expect(page.locator('address')).toContainText('Viktoriagatan 7');
});
