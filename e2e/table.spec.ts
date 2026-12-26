import { test, expect, RARE_COUNT, RARE_LAST_NAME } from './fixtures';

test.describe('Simple table', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/simple');
    await page.waitForSelector('tbody tr');
  });

  test('renders data rows', async ({ page }) => {
    const rows = page.locator('tbody tr');
    await expect(rows).toHaveCount(2);
    await expect(rows.first()).toContainText('Peter');
  });

  test('renders column headers', async ({ page }) => {
    const headers = page.locator('thead th');
    await expect(headers).toHaveCount(4);
  });
});

test.describe('Sorting', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/sorting');
    await page.waitForSelector('tbody tr');
  });

  test('sorts ascending on first click', async ({ page }) => {
    await page.locator('.gt-sort').first().click();
    const firstCell = page.locator('tbody tr:first-child td:first-child');
    const text = await firstCell.textContent();
    expect(text?.trim()).toBeTruthy();
    // Verify sort indicator appears
    await expect(page.locator('[aria-sort="ascending"]')).toHaveCount(1);
  });

  test('toggles to descending on second click', async ({ page }) => {
    const sortBtn = page.locator('.gt-sort').first();
    await sortBtn.click();
    await sortBtn.click();
    await expect(page.locator('[aria-sort="descending"]')).toHaveCount(1);
  });
});

test.describe('Pagination', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/pagination');
    // Wait for actual data rows (not the loading skeleton)
    await page.waitForSelector('tr[id^="tableRow_"]');
  });

  test('shows paginated rows', async ({ page }) => {
    // Default page length is 10
    await expect(page.locator('tbody tr')).toHaveCount(10);
  });

  test('changes page when clicking pagination link', async ({ page }) => {
    const firstCell = page.locator('tbody tr:first-child td:first-child');
    const before = await firstCell.innerText();
    await page.locator('.gt-pagination button', { hasText: /^\s*2\s*$/ }).click();
    await expect(page.locator('.gt-pagination li.active')).toHaveText('2');
    await expect(firstCell).not.toHaveText(before);
    await expect(page.locator('tbody tr')).toHaveCount(10);
  });

  test('updates rows when page size changes', async ({ page }) => {
    const input = page.locator('#length_input');
    await input.fill('5');
    await input.press('Tab');
    // Wait for re-render
    await page.waitForTimeout(200);
    const rows = page.locator('tbody tr');
    await expect(rows).toHaveCount(5);
  });
});

test.describe('Search', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/pagination');
    await page.waitForSelector('tr[id^="tableRow_"]');
  });

  test('filters rows by search term', async ({ page }) => {
    const rows = page.locator('tbody tr');
    await page.locator('#search_input').fill(RARE_LAST_NAME);
    await expect(rows).toHaveCount(RARE_COUNT);
    await expect(rows.filter({ hasText: RARE_LAST_NAME })).toHaveCount(RARE_COUNT);
  });

  test('highlights matched text', async ({ page }) => {
    const input = page.locator('#search_input');
    await input.fill('male');
    await page.waitForTimeout(200);
    const highlights = page.locator('.gt-highlight-search');
    await expect(highlights.first()).toBeVisible();
  });
});

test.describe('Row selection', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/row-select');
    // Wait for actual data rows (not the loading skeleton)
    await page.waitForSelector('tr[id^="tableRow_"]');
  });

  test('selects row on click', async ({ page }) => {
    const firstRow = page.locator('tr[id="tableRow_0"]');
    await firstRow.click();
    await expect(firstRow).toHaveAttribute('class', /table-active/, { timeout: 5000 });
  });

  test('shows active row on hover', async ({ page }) => {
    const secondRow = page.locator('tr[id="tableRow_1"]');
    await secondRow.hover();
    await expect(secondRow).toHaveAttribute('class', /gt-active/, { timeout: 5000 });
  });

  test('updates selected count', async ({ page }) => {
    await page.locator('tr[id="tableRow_0"]').click();
    await expect(page.getByText(/Selected rows:\s*1/)).toBeVisible({ timeout: 5000 });
    await page.locator('tr[id="tableRow_1"]').click();
    await expect(page.getByText(/Selected rows:\s*2/)).toBeVisible({ timeout: 5000 });
  });
});

test.describe('Keyboard navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/row-select');
    // Wait for actual data rows (not the loading skeleton)
    await page.waitForSelector('tr[id^="tableRow_"]');
  });

  test('activates rows with arrow keys', async ({ page }) => {
    const table = page.locator('table');
    await table.focus();
    await page.keyboard.press('ArrowDown');
    await expect(page.locator('tr[id="tableRow_0"]')).toHaveAttribute('class', /gt-active/, { timeout: 5000 });

    await page.keyboard.press('ArrowDown');
    await expect(page.locator('tr[id="tableRow_1"]')).toHaveAttribute('class', /gt-active/, { timeout: 5000 });
  });

  test('selects row with Enter key', async ({ page }) => {
    const table = page.locator('table');
    await table.focus();
    await page.keyboard.press('ArrowDown');
    // Wait for row activation before pressing Enter
    await expect(page.locator('tr[id="tableRow_0"]')).toHaveAttribute('class', /gt-active/, { timeout: 5000 });
    await page.keyboard.press('Enter');
    await expect(page.getByText(/Selected rows:\s*1/)).toBeVisible({ timeout: 5000 });
  });
});

test.describe('Server-side pagination', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/lazy-loading');
    // Wait for actual data rows (not the loading skeleton)
    await page.waitForSelector('tr[id^="tableRow_"]');
  });

  test('shows data from the server', async ({ page }) => {
    await expect(page.locator('tbody tr')).toHaveCount(10);
  });

  test('requests the next page from the server', async ({ page }) => {
    const pagination = page.locator('.gt-pagination');
    await expect(pagination).toBeVisible();

    const request = page.waitForRequest((req) => new URL(req.url()).searchParams.get('page') === '2');
    await pagination.locator('button', { hasText: /^\s*2\s*$/ }).click();
    await request;
    // Sorted by id, so page two starts at record 11
    await expect(page.locator('tbody tr:first-child td:first-child')).toHaveText('11');
  });
});

test.describe('Navigation', () => {
  test('sidebar shows all example links', async ({ page }) => {
    await page.goto('/');
    const navLinks = page.locator('nav .nav-link');
    await expect(navLinks).toHaveCount(17);
  });

  test('active link is highlighted', async ({ page }) => {
    await page.goto('/simple');
    await expect(page.locator('nav .nav-link.active')).toContainText('Simple');
  });

  test('navigates between examples', async ({ page }) => {
    await page.goto('/simple');
    await page.locator('nav .nav-link', { hasText: 'Sorting' }).click();
    await expect(page).toHaveURL(/\/sorting/);
    await page.waitForSelector('tbody tr');
  });
});
