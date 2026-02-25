import { expect, test } from '@playwright/test';

test.describe('TODO app e2e', () => {
  test('shows empty state', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { name: 'TODOアプリ' })).toBeVisible();
    await expect(page.getByText('タスクがありません')).toBeVisible();
    await expect(page.locator('li')).toHaveCount(0);
  });

  test('adds a todo and toggles it complete', async ({ page }) => {
    await page.goto('/');

    const title = `e2e-${Date.now()}`;

    await page.getByPlaceholder('新しいタスクを追加').fill(title);
    await page.getByRole('button', { name: '追加' }).click();

    const todoItem = page.locator('li', { hasText: title });
    await expect(todoItem).toBeVisible();

    const checkbox = todoItem.getByRole('checkbox');
    await checkbox.check();
    await expect(checkbox).toBeChecked();

    await expect(todoItem.locator('span', { hasText: title })).toHaveClass(/line-through/);
  });
});
