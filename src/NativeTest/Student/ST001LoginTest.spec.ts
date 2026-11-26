import { test, expect } from '@playwright/test';

test('ST001LoginTest TC01', async ({ page }) => {

    await page.goto('https://qa.loyalfriendcare.com/en');

    await page.getByRole('link', { name: ' Sign In' }).click();

    await expect(page.getByRole('heading', { name: 'LoyalFriendCare' })).toBeVisible();

    await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('em');

    await page.getByRole('textbox', { name: 'Password' }).fill('ps');

    await page.getByText('Remember Me').click();

    await page.getByRole('checkbox', { name: 'Remember Me' }).check();

    await page.getByRole('button', { name: 'Sign In' }).click();


});

test('US001LoginTest TC02', async ({ page }) => {

    await page.goto('https://qa.loyalfriendcare.com/en');

    await page.getByRole('link', { name: ' Sign In' }).click();

    await expect(page.getByRole('heading', { name: 'LoyalFriendCare' })).toBeVisible();

    await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('em');

    await page.getByRole('textbox', { name: 'Password' }).fill('ps');

    await page.getByText('Remember Me').click();

    await page.getByRole('checkbox', { name: 'Remember Me' }).check();

    await page.getByRole('button', { name: 'Sign In' }).click();


});