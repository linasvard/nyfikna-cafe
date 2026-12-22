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

test.describe('i mobilvy', () => {
  test.use({ viewport: { width: 375, height: 667 } });
  test('menyn syns vid skrollning', async ({ page }) => {
    await page.goto('/');
    await page.mouse.wheel(0, 1500);
    const meny = page.getByRole('navigation', { name: 'Huvudmeny' });
    await expect(meny).toBeInViewport();
    await meny.getByRole('link', { name: 'Besök oss' }).click();
    await expect(page).toHaveURL('/#besok');
    await expect(
      page.getByRole('heading', { name: 'Välkommen in!' }),
    ).toBeInViewport();
  });
});
