import { test, expect } from '@playwright/test';
import path from "path";

test('ST024CreateCourseTC02', async ({ page }) => {

    const filePath1=path.join(process.cwd(), 'assests', 'math1.png');
    const filePath2=path.join(process.cwd(), 'assests', 'math2.png');

    await page.goto('https://qa.instulearn.com/');
    await expect(page.getByRole('link', { name: 'site logo' })).toBeVisible();
    await page.getByRole('link', { name: 'Register' }).click();
    await page.goto('https://qa.instulearn.com/register');
    await expect(page.getByRole('link', { name: 'site logo' })).toBeVisible();
    await page.getByText('Instructor', { exact: true }).click();
    await page.getByText('Instructor', { exact: true }).check();

    const mailID=Math.floor(Math.random()*999999)+111111;
    const mail=`ahmet.teacher.${mailID}@instuLearn.com`;

    await page.getByRole('textbox', { name: 'Email :' }).fill(mail);
    await page.getByRole('textbox').nth(2).click();
    await page.getByRole('textbox').nth(2).fill('ahmet');
    await page.getByRole('textbox', { name: 'Password:', exact: true }).click();

    await page.getByRole('textbox', { name: 'Password:', exact: true }).fill(process.env.PASSWORD!);

    await page.getByRole('textbox', { name: 'Retype Password:' }).fill(process.env.PASSWORD!);

    await page.getByRole('checkbox', { name: 'I agree with terms & rules' }).check({force: true});
    await page.getByRole('button', { name: 'Signup' }).click();
    await expect(page.getByRole('link', { name: 'Create a new course' })).toBeVisible();
    await page.getByRole('link', { name: 'Create a new course' }).click();
    await page.locator('select[name="type"]').selectOption('course');
    await page.getByRole('textbox').first().click();

    await page.getByRole('textbox').first().fill('Math');

    await page.getByRole('textbox', { name: '- 160 characters preferred' }).fill('Math');
    await page.locator('svg.feather-arrow-up').first().click();
    const page1Promise = page.waitForEvent('popup');
    await page.locator('.input-group-text').first().dblclick();
    const page1 = await page1Promise;
    await page1.locator('.fab-button.fab-toggle').click();
    await page1.locator('#upload').click();
    await expect(page1.getByRole('dialog', { name: 'Upload File(s)' })).toBeVisible();
    await page1.getByText('Choose File(s)').click();
    await page1.locator('.dz-hidden-input').setInputFiles(filePath1);
    await expect(page1.getByRole('img', { name: 'math1.png' })).toBeVisible();
    await page1.locator('#uploadModal').getByText('Close').click();
    await page1.locator('a').filter({ hasText: 'math1.png'}).click();
    await page1.locator('#actions').getByText('Confirm').click();

    // buradan itibaren ikinci yukleme alanının butonunu bulamıyor. Selenium dan getiridiğimde de bulamıyor.
    // laravel alanı kapanıyor. Acaba onun için bir sure bekletmek mi gerekir
    // tıklanacak buton  await page.locator('html > .pace-done > #panel_app > dıv:nth-child(3) > .panel-content > dıv > #webinarForm > dıv:nth-child(7) > .col-12 > dıv:nth-child(6) > .input-group > .input-group-prepend > .input-group-text').last().dblclick();
    const page2Promise = page.waitForEvent('popup');
    await page.locator('svg.feather-arrow-up').nth(1).dblclick();
    const page2 = await page2Promise;
    await page2.locator('.fab-button.fab-toggle').click();
    await page2.locator('#upload').click();
    await expect(page2.getByRole('dialog', { name: 'Upload File(s)' })).toBeVisible();
    await page2.getByText('Choose File(s)').click();
    await page2.locator('.dz-hidden-input').setInputFiles(filePath2);
    await expect(page2.getByRole('img', { name: 'math2.png' })).toBeVisible();
    await page2.locator('#uploadModal').getByText('Close').click();
    await page2.locator('a').filter({ hasText: 'math2.png' }).click();
    await page2.locator('#actions').getByText('Confirm').click();
    await page.getByText('Minimum 300 words. HTML and').click();
    await page.getByRole('textbox').nth(5).fill('dosya yukleme dersi');
    await page.getByRole('button', { name: 'Next' }).click();
    await page.goto('https://qa.instulearn.com/panel/webinars/4456/step/2');
});