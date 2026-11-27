import { test, expect } from '@playwright/test';

test('mở trang hiện ảnh mẫu đang chuyển động, không có lỗi console', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  await page.goto('/');
  await expect(page.locator('canvas')).toBeVisible({ timeout: 5000 });
  await page.waitForTimeout(2000);
  expect(errors).toEqual([]);
});

test('xuất video ra file MP4/WebM và hiện trình phát kết quả', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Xuất video' }).click();
  await expect(page.getByRole('button', { name: 'Tải về' })).toBeVisible({ timeout: 20000 });
  const sizeText = await page.locator('.result p').first().textContent();
  expect(sizeText).toMatch(/MB · (MP4|WebM) · \d+×\d+/);
});

test('bật/tắt hiệu ứng có tác dụng ngay', async ({ page }) => {
  await page.goto('/');
  const chip = page.getByRole('button', { name: 'Lấp lánh' });
  await expect(chip).toHaveAttribute('aria-pressed', 'true');
  await chip.click();
  await expect(chip).toHaveAttribute('aria-pressed', 'false');
});
