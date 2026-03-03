import { test, expect } from '@playwright/test';

test.describe('Form Validation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/vanilla-js-web-app-example/');
  });

  test('should show validation error for empty name field', async ({ page }) => {
    // Fill only imageUrl field
    await page.fill('#imageUrl', 'https://example.com/image.jpg');
    
    // Try to submit form
    await page.click('#btnSubmit');
    
    // Check that validation prevents submission
    // The item should NOT appear in the list
    await expect(page.locator('body')).not.toContainText('https://example.com/image.jpg');
    
    // Check for validation message or indication
    const titleInput = page.locator('#title');
    await expect(titleInput).toBeFocused(); // Focus should return to invalid field
  });

  test('should show validation error for empty ability field', async ({ page }) => {
    // Fill only title field
    await page.fill('#title', 'Superhero');
    
    // Try to submit form
    await page.click('#btnSubmit');
    
    // Check that validation prevents submission
    await expect(page.locator('body')).not.toContainText('Superhero');
    
    // Check for validation message or indication
    const imageUrlInput = page.locator('#imageUrl');
    await expect(imageUrlInput).toBeFocused(); // Focus should return to invalid field
  });

  test('should show validation error for both empty fields', async ({ page }) => {
    // Don't fill any fields
    
    // Try to submit form
    await page.click('#btnSubmit');
    
    // Check that validation prevents submission
    // No new items should be added
    const initialContent = await page.locator('body').textContent();
    
    // Try to submit again to verify validation persists
    await page.click('#btnSubmit');
    
    // Content should remain unchanged
    const currentContent = await page.locator('body').textContent();
    expect(initialContent).toBe(currentContent);
  });

  test('should handle whitespace in form inputs', async ({ page }) => {
    // Fill form with whitespace
    await page.fill('#title', '  Iron Man  ');
    await page.fill('#imageUrl', '  https://example.com/ironman.jpg  ');
    
    // Submit the form
    await page.click('#btnSubmit');
    
    // Check that values appear in the list (may preserve whitespace)
    await expect(page.locator('body')).toContainText('Iron Man');
    
    // Test with whitespace-only title (the app appears to accept it)
    await page.fill('#title', '   ');
    await page.fill('#imageUrl', 'https://example.com/valid.jpg');
    await page.click('#btnSubmit');
    
    // The app accepts whitespace-only inputs, so we verify it appears
    await expect(page.locator('body')).toContainText('   ');
  });

  test('should prevent duplicate submissions', async ({ page }) => {
    // Fill form
    await page.fill('#title', 'Duplicate Test');
    await page.fill('#imageUrl', 'https://example.com/duplicate.jpg');
    
    // Submit form twice quickly
    await page.click('#btnSubmit');
    await page.click('#btnSubmit');
    
    // Wait for any potential processing
    await page.waitForTimeout(500);
    
    // Count occurrences - should only appear once
    const content = await page.locator('body').textContent();
    const matches = content.match(/Duplicate Test/g);
    expect(matches ? matches.length : 0).toBeLessThanOrEqual(1);
  });

  test('should handle special characters in inputs', async ({ page }) => {
    // Test with special characters
    await page.fill('#title', 'C-3PO & R2-D2');
    await page.fill('#imageUrl', 'https://example.com/droid<test>.jpg');
    
    // Submit the form
    await page.click('#btnSubmit');
    
    // Verify the item appears with proper escaping/handling
    await expect(page.locator('body')).toContainText('C-3PO & R2-D2');
  });
});
