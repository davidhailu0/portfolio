# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: portfolio.spec.ts >> case study route works and 404 has personality
- Location: tests/e2e/portfolio.spec.ts:57:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText(/signal lost/i)
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText(/signal lost/i) with timeout 5000ms
  - waiting for getByText(/signal lost/i)

```

```yaml
- img
- heading "This page couldn’t load" [level=1]
- paragraph: Reload to try again, or go back.
- button "Reload"
- button "Back"
```

# Test source

```ts
  1  | import AxeBuilder from '@axe-core/playwright';
  2  | import { expect, test } from '@playwright/test';
  3  |
  4  | test('home page renders and is accessible', async ({ page }) => {
  5  |   await page.goto('/en');
  6  |
  7  |   await expect(
  8  |     page.getByRole('heading', { level: 1, name: /Dawit Hailu/i }),
  9  |   ).toBeVisible();
  10 |   await expect(page.getByRole('link', { name: /selected work/i }).first()).toBeVisible();
  11 |
  12 |   for (const id of ['about', 'work', 'skills', 'experience', 'contact']) {
  13 |     await page.locator(`#${id}`).scrollIntoViewIfNeeded();
  14 |     await page.waitForTimeout(500);
  15 |   }
  16 |
  17 |   const results = await new AxeBuilder({ page })
  18 |     .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
  19 |     .analyze();
  20 |
  21 |   expect(results.violations).toEqual([]);
  22 | });
  23 |
  24 | test('light theme is accessible', async ({ page }) => {
  25 |   await page.emulateMedia({ colorScheme: 'light' });
  26 |   await page.addInitScript(() => {
  27 |     window.localStorage.setItem('theme', 'light');
  28 |   });
  29 |   await page.goto('/en');
  30 |
  31 |   for (const id of ['about', 'work', 'skills', 'experience', 'contact']) {
  32 |     await page.locator(`#${id}`).scrollIntoViewIfNeeded();
  33 |     await page.waitForTimeout(400);
  34 |   }
  35 |
  36 |   const results = await new AxeBuilder({ page })
  37 |     .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
  38 |     .analyze();
  39 |
  40 |   expect(results.violations).toEqual([]);
  41 | });
  42 |
  43 | test('command palette opens with the keyboard', async ({ page }) => {
  44 |   await page.goto('/en');
  45 |   await page.keyboard.press('Control+k');
  46 |
  47 |   await expect(
  48 |     page.getByPlaceholder('Type a command or search…'),
  49 |   ).toBeVisible();
  50 |
  51 |   await page.keyboard.press('Escape');
  52 |   await expect(
  53 |     page.getByPlaceholder('Type a command or search…'),
  54 |   ).toBeHidden();
  55 | });
  56 |
  57 | test('case study route works and 404 has personality', async ({ page }) => {
  58 |   await page.goto('/en/projects/telegram-job-agent');
  59 |   await expect(
  60 |     page.getByRole('heading', { level: 1, name: /Telegram Job-Application Agent/i }),
  61 |   ).toBeVisible();
  62 |
  63 |   await page.goto('/en/projects/does-not-exist');
> 64 |   await expect(page.getByText(/signal lost/i)).toBeVisible();
     |                                                ^ Error: expect(locator).toBeVisible() failed
  65 | });
  66 |
```
