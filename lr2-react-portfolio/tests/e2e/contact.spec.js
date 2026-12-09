import { test, expect } from '@playwright/test';

test('visitor uses the contact form and receives confirmation', async ({ page }) => {
  await page.goto('/#contact');
  await page.getByLabel('Name', { exact: true }).fill('Andrei');
  await page.getByLabel('Email', { exact: true }).fill('andrei@example.org');
  await page.getByLabel('Message', { exact: true }).fill('I would like to discuss a new project.');
  await page.getByRole('button', { name: 'Send Message' }).click();
  await expect(page.getByText('Message sent successfully.')).toBeVisible();
  await expect(page.getByLabel('Message', { exact: true })).toBeEmpty();
});
