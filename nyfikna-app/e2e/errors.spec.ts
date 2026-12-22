import { test, expect } from '@playwright/test';

test('gästen får ett felmeddelande vid ogiltig e-postadress', async ({
  page,
}) => {
  await page.goto('/');
  const emailInput = page.getByRole('textbox', { name: 'E-postadress' });
  await emailInput.fill('ogiltig-e-post');
  await page.getByRole('button', { name: 'Prenumerera' }).click();
  await expect(page.getByText('Ange en giltig e-postadress.')).toBeVisible();
  await expect(page.getByText('Tack! Du är nu anmäld.')).not.toBeVisible();
});

test('gästen får en 404-sida vid ogiltig URL', async ({ page }) => {
  await page.goto('/finns-inte');
  await expect(
    page.getByRole('heading', { name: '404 - Sidan finns inte' }),
  ).toBeVisible();
  await page.getByRole('link', { name: 'Tillbaka till startsidan' }).click();
  await expect(page).toHaveURL('/');
  await expect(
    page.getByRole('heading', { name: 'Fika för nyfikna.' }),
  ).toBeVisible();
});
