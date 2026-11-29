import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('home page renders and is accessible', async ({ page }) => {
  await page.goto('/en');

  await expect(
    page.getByRole('heading', { level: 1, name: /Dawit Hailu/i }),
  ).toBeVisible();
  await expect(
    page.getByRole('link', { name: /selected work/i }).first(),
  ).toBeVisible();

  for (const id of ['about', 'work', 'skills', 'experience', 'contact']) {
    await page.locator(`#${id}`).scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
  }

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
    .analyze();

  expect(results.violations).toEqual([]);
});

test('light theme is accessible', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.addInitScript(() => {
    window.localStorage.setItem('theme', 'light');
  });
  await page.goto('/en');

  for (const id of ['about', 'work', 'skills', 'experience', 'contact']) {
    await page.locator(`#${id}`).scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
  }

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
    .analyze();

  expect(results.violations).toEqual([]);
});

test('command palette opens with the keyboard', async ({ page }) => {
  await page.goto('/en');
  await page.keyboard.press('Control+k');

  await expect(page.getByPlaceholder('Type a command or search…')).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(page.getByPlaceholder('Type a command or search…')).toBeHidden();
});

test('case study route works and 404 has personality', async ({ page }) => {
  await page.goto('/en/projects/telegram-job-agent');
  await expect(
    page.getByRole('heading', { level: 1, name: /Telegram Job-Application Agent/i }),
  ).toBeVisible();

  await page.goto('/en/projects/does-not-exist');
  await expect(page.getByText(/signal lost/i)).toBeVisible();
});
