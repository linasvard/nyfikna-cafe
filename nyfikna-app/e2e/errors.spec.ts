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
