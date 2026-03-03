import { test, expect } from '@playwright/test';

test.describe('Form Submission and List Update', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/vanilla-js-web-app-example/');
  });

  test('should submit form with valid data and update the list', async ({ page }) => {
    // Check initial state
    await expect(page.locator('body')).toContainText('AI Alien');
    await expect(page.locator('body')).toContainText('Predator Night Vision');
    await expect(page.locator('body')).toContainText('ET Bilu');

    // Fill the form with valid data
    await page.fill('#title', 'Terminator');
    await page.fill('#imageUrl', 'https://example.com/terminator.jpg');
    
    // Submit the form
    await page.click('#btnSubmit');
    
    // Verify the new item appears in the list
    await expect(page.locator('body')).toContainText('Terminator');
    
    // Verify all original items are still there
    await expect(page.locator('body')).toContainText('AI Alien');
    await expect(page.locator('body')).toContainText('Predator Night Vision');
    await expect(page.locator('body')).toContainText('ET Bilu');
  });

  test('should clear form after successful submission', async ({ page }) => {
    // Fill the form
    await page.fill('#title', 'RoboCop');
    await page.fill('#imageUrl', 'https://example.com/robocop.jpg');
    
    // Submit the form
    await page.click('#btnSubmit');
    
    // Verify form fields are cleared
    await expect(page.locator('#title')).toHaveValue('');
    await expect(page.locator('#imageUrl')).toHaveValue('');
  });

  test('should add multiple items to the list', async ({ page }) => {
    const items = [
      { title: 'Optimus Prime', url: 'https://example.com/optimus.jpg' },
      { title: 'Megatron', url: 'https://example.com/megatron.jpg' },
      { title: 'Bumblebee', url: 'https://example.com/bumblebee.jpg' }
    ];

    // Add multiple items
    for (const item of items) {
      await page.fill('#title', item.title);
      await page.fill('#imageUrl', item.url);
      await page.click('#btnSubmit');
      
      // Wait a moment for the item to be added
      await page.waitForTimeout(100);
    }

    // Verify all items are in the list
    for (const item of items) {
      await expect(page.locator('body')).toContainText(item.title);
    }
  });
});
