import { test, expect } from '@playwright/test';

test.describe('Components Demo', () => {
  test('should load the demo page', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('VGX Components Demo');
  });

  test('should display compiled schema', async ({ page }) => {
    await page.goto('/');
    const output = page.locator('#output');
    await expect(output).toBeVisible();
    const text = await output.textContent();
    expect(text).toContain('Compiled Schema');
    expect(text).toContain('"kind": "component"');
    expect(text).toContain('"name": "rect"');
  });

  test('should display evaluated anchors', async ({ page }) => {
    await page.goto('/');
    const output = page.locator('#output');
    const text = await output.textContent();
    expect(text).toContain('Evaluated Anchors');
    expect(text).toContain('Width:');
    expect(text).toContain('Height:');
    expect(text).toContain('Center:');
  });

  test('should calculate correct width and height', async ({ page }) => {
    await page.goto('/');
    const output = page.locator('#output');
    const text = await output.textContent();
    expect(text).toMatch(/Width:\s*90/);
    expect(text).toMatch(/Height:\s*130/);
  });

  test('should calculate correct center point', async ({ page }) => {
    await page.goto('/');
    const output = page.locator('#output');
    const text = await output.textContent();
    expect(text).toMatch(/Center:\s*\(55,\s*85\)/);
  });
});
