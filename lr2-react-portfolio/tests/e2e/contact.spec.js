import { test, expect } from '@playwright/test';

test('visitor uses the contact form and receives confirmation', async ({ page }) => {
  await page.route('**/api/contact', async route => {
    expect(route.request().method()).toBe('POST');
    expect(route.request().postDataJSON()).toEqual({
      name: 'Andrei', email: 'andrei@example.org', message: 'I would like to discuss a new project.',
    });
    await route.fulfill({ status: 201, json: { accepted: true } });
  });
  await page.goto('/#contact');
  await page.getByLabel('Name', { exact: true }).fill('Andrei');
  await page.getByLabel('Email', { exact: true }).fill('andrei@example.org');
  await page.getByLabel('Message', { exact: true }).fill('I would like to discuss a new project.');
  await page.getByRole('button', { name: 'Send Message' }).click();
  await expect(page.getByText('Message sent successfully.')).toBeVisible();
  await expect(page.getByLabel('Message', { exact: true })).toBeEmpty();
});

