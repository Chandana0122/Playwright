import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://www.amazon.com/'); 

  await expect(page).toHaveTitle(/Amazon/);
    console.log(await page.title());
//   const title = await page.title();   
//   console.log(title);
  
});

test('search product', async({ page }) => {
    await page.goto('https://www.amazon.com/');

    const ele = page.getByPlaceholder('Search Amazon');
    await ele.fill('mobile phone');
    await ele.press('Enter');

});

test('apply filter', async({ page}) => {
   await page.goto('https://www.amazon.com/');
  await page.getByRole('searchbox', { name: 'Search Amazon' }).click();
  await page.getByRole('searchbox', { name: 'Search Amazon' }).fill('mobile phones');
  await page.getByRole('searchbox', { name: 'Search Amazon' }).press('Enter');
  //await page.getByRole('button', { name: 'Go', exact: true }).click();
  await page.getByRole('link', { name: 'Apply Samsung filter to' }).click();
    
});

test('add to cart', async ({ page }) => {
  await page.goto('https://www.amazon.com/');
  await page.getByRole('searchbox', { name: 'Search Amazon' }).click();
  await page.getByRole('searchbox', { name: 'Search Amazon' }).fill('mobile phones');
  await page.getByRole('searchbox', { name: 'Search Amazon' }).press('Enter');
  await page.getByRole('searchbox', { name: 'Search Amazon' }).press('Enter');
  await page.getByRole('button', { name: 'Go', exact: true }).click();
  await page.getByRole('link', { name: 'Apply Samsung filter to' }).click();
  await page.locator('div').filter({ hasText: /^Add to cart$/ }).nth(1).click();
  await page.locator('#a-autoid-18-announce').click();
});