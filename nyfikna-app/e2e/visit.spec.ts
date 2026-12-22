import { test, expect } from '@playwright/test';

test('gästen kan hitta öppetider och adress från menyn', async ({ page }) => {
  await page.goto('/meny');
});
