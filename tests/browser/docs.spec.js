import { expect, test } from '@playwright/test';

async function scrollTo(page, name) {
  await page.locator('#observer-root').evaluate((root, id) => {
    const target = document.getElementById(id);
    root.scrollTop += target.getBoundingClientRect().top - root.getBoundingClientRect().top;
  }, name);
}

test('real scrolling updates reveal, one-shot and lazy states in the playground', async ({
  page,
}) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/sentinal/playground/');
  const visibility = page.locator('#visibility');
  const count = page.locator('#once-count');
  const image = page.getByAltText('Lazy-loaded Sentinal sample');
  await expect(visibility).toHaveText('Outside');
  await expect(image).not.toHaveAttribute('src', /./);
  await scrollTo(page, 'reveal');
  await expect(visibility).toHaveText('Inside');
  await expect(page.locator('#reveal')).toHaveClass(/visible/);
  await scrollTo(page, 'once');
  await expect(count).toHaveText('1');
  await expect(page.locator('#counter-value')).toHaveText('120');
  await expect(visibility).toHaveText('Outside');
  await scrollTo(page, 'lazy');
  await expect(image).toHaveAttribute('src', '/sentinal/assets/lazy-sample.png');
  await expect(page.locator('#lazy-state')).toHaveText('Loaded');
  await scrollTo(page, 'once');
  await expect(page.locator('#events').getByText('One-shot fired')).toHaveCount(1);
  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(count).toHaveText('0');
  await expect(page.locator('#counter-value')).toHaveText('0');
  await expect(image).not.toHaveAttribute('src', /./);
  expect(errors).toEqual([]);
});

test('changing the real observer threshold re-evaluates a partially visible target', async ({
  page,
}) => {
  await page.goto('/sentinal/playground/');
  const slider = page.getByRole('slider', { name: /threshold/i });
  await slider.press('End');
  await expect(page.locator('#threshold-value')).toHaveText('90%');
  await page.locator('#observer-root').evaluate((root) => {
    const reveal = document.getElementById('reveal');
    root.scrollTop += reveal.getBoundingClientRect().top - root.getBoundingClientRect().bottom + 70;
  });
  await expect(page.locator('#visibility')).toHaveText('Outside');
  await slider.press('Home');
  await expect(page.locator('#visibility')).toHaveText('Inside');
});

test('Pagefind searches the built index and navigates within the Pages project path', async ({
  page,
}) => {
  await page.goto('/sentinal/');
  await page.getByRole('searchbox', { name: 'Search docs' }).fill('rootMargin');
  await page.getByRole('button', { name: 'Find' }).click();
  const result = page.locator('#search-results').getByRole('link', { name: 'API reference' });
  await expect(result).toHaveAttribute('href', /\/sentinal\/api\//);
  await result.click();
  await expect(page).toHaveURL(/\/sentinal\/api\//);
  await expect(page.getByRole('heading', { name: 'API reference' })).toBeVisible();
});

test('mobile pages expose navigation and usable controls without horizontal scrolling', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/sentinal/');
  const nav = page.getByRole('navigation', { name: 'Documentation' });
  await nav.getByRole('link', { name: 'Playground' }).click();
  await expect(page.getByRole('heading', { name: 'Live playground' })).toBeVisible();
  await expect(page.getByRole('slider', { name: /threshold/i })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  await nav.getByRole('link', { name: 'Downloads' }).click();
  await expect(page.getByRole('heading', { name: 'Downloads' })).toBeVisible();
  await nav.getByRole('link', { name: 'Changelog' }).click();
  await expect(page.getByText('Establish Sentinal', { exact: false })).toBeVisible();
});

test('the playground counter respects reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/sentinal/playground/');
  await scrollTo(page, 'once');
  await expect(page.locator('#counter-value')).toHaveText('120');
});
