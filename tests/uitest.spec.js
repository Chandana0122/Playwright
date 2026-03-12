import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('http://www.uitestingplayground.com/');

  await expect(page).toHaveTitle(/UI Test /);
  console.log(await page.title());
});

// test('class attribute', async ({ page }) => {
//     await page.goto('http://www.uitestingplayground.com/');
//     await page.getByRole('link', { name: 'Class Attribute' }).click();
//     const btn = await page.locator('.class3');
//     await btn.click();
//     //handle alert
//     page.once('dialog', dialog => {
//     console.log(`Dialog message: ${dialog.message()}`);
//     dialog.dismiss().catch(() => {});
//   });
//   await page.getByRole('button', { name: 'Button' }).click();
    
// });

test('progress bar', async({ page }) => {
    await page.goto('http://www.uitestingplayground.com/');
     await page.getByRole('link', { name: 'Progress Bar' }).click();
  await page.getByRole('button', { name: 'Start' }).click();
  await page.getByRole('button', { name: 'Stop' }).click();
});

test('alert', async ({ page }) => {
  await page.goto('http://www.uitestingplayground.com/');
  await page.getByRole('link', { name: 'Alerts' }).click();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Alert' }).click();
});

test('input', async ({ page }) => {
  await page.goto('http://www.uitestingplayground.com/');
  await page.getByRole('link', { name: 'Shadow DOM' }).click();
  await page.locator('#editField').click();
  await page.locator('#editField').fill('input');
  await page.locator('#editField').press('Enter');
});

test('Auto wait dropdown', async ({ page }) => {
  await page.goto('http://www.uitestingplayground.com/');
  await page.getByRole('link', { name: 'Auto Wait' }).click();
  await page.getByLabel('Choose an element type:').selectOption('input');
  await page.locator('#target').click();
  await page.locator('#target').fill('gfklk');
  await page.getByLabel('Choose an element type:').selectOption('select');
  await page.locator('#target').selectOption('Item 2');
  await page.getByLabel('Choose an element type:').selectOption('label');
});