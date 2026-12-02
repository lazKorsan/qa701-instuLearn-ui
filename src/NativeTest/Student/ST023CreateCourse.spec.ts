import { test, expect } from '@playwright/test';
import path from "path";

test('ST023CreateCourseTC01', async ({ page }) => {
    await page.goto(process.env.BASE_URL!);
    await expect(page.getByRole('link', { name: 'site logo' })).toBeVisible();
    await page.getByRole('link', { name: 'Login' }).click();
    await expect(page.getByRole('link', { name: 'site logo' })).toBeVisible();

    // emailBox
    await page.getByRole('textbox', { name: 'Email:' }).fill(process.env.MAIL!);

    await page.getByRole('textbox', { name: 'Password:' }).fill(process.env.PASSWORD!);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('button', { name: '3' })).toBeVisible();
    await page.getByRole('button', { name: 'Courses' }).click();
    await page.getByRole('link', { name: 'New' }).click();
    await page.locator('select[name="type"]').selectOption('course');

    // title
    await page.getByRole('textbox').first().fill('Biyoloji');

    //SEO descriptions
    await page.getByRole('textbox', { name: '- 160 characters preferred' }).fill('Biyoloji');

    const page1Promise = page.waitForEvent('popup');
    await page.locator('//button[@data-input="thumbnail"]').click();
    await page.locator('//button[@data-input="thumbnail"]').click();
    const page1 = await page1Promise;
    await page1.locator('.fab-button.fab-toggle').click();
    await page1.locator('#upload').click();
    await expect(page1.getByRole('dialog', { name: 'Upload File(s)' })).toBeVisible();
    await page1.getByText('Choose File(s)').click();

    // todo  dosya yolu

    const filePath1=path.join(process.cwd(), 'assests', 'math1.png');

    await page1.locator('.dz-hidden-input').setInputFiles(filePath1);
    await expect(page1.getByRole('img', { name: 'math1.png' })).toBeVisible();
    await page1.locator('#uploadModal').getByText('Close').click();
    await page1.locator('a').filter({ hasText: 'math1.png' }).click();
    await page1.locator('#actions').getByText('Confirm').click();


    await page.waitForTimeout(2000);

    const page2Promise = page.waitForEvent('popup');
    await page.locator('//button[@data-input="cover_image"]').click();
    await page.locator('//button[@data-input="cover_image"]').click();
    const page2 = await page2Promise;
    await page2.locator('.fab-button.fab-toggle').click();
    await page2.locator('#upload').click();
    await expect(page2.getByRole('dialog', { name: 'Upload File(s)' })).toBeVisible();
    await page2.getByText('Choose File(s)').click();

    //  todo dosya yolu girilecek
    const filePath2=path.join(process.cwd(), 'assests', 'math2.png');


    await page2.locator('.dz-hidden-input').setInputFiles(filePath2);
    await expect(page2.getByRole('img', { name: 'math2.png' })).toBeVisible();
    await page2.locator('#uploadModal').getByText('Close').click();
    await page2.locator('a').filter({ hasText: 'math2.png' }).click();
    await page2.locator('#actions').getByText('Confirm').click();
    await page.getByText('Minimum 300 words. HTML and').click();
    await page.getByRole('textbox').nth(5).fill('biyoloji');
    await page.getByRole('button', { name: 'Next' }).click();
    await page.goto('https://qa.instulearn.com/panel/webinars/4455/step/2');
});