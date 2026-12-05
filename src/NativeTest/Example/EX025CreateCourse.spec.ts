import {test, expect, Locator} from '@playwright/test';
import path from "path";
import {AccountStorageHelper} from "../../utils/AccountStorageHelper";


test('EX025CreateCourseTC01', async ({page}) => {


    await page.goto('https://qa.instulearn.com/');
    await expect(page.getByRole('link', {name: 'site logo'})).toBeVisible();
    await page.getByRole('link', {name: 'Register'}).click();

    const locator = page.getByRole('link', {name: 'site logo'});

    await locator.evaluate((el) => {
        el.style.position = el.style.position || 'relative';

        const dot = document.createElement('span');
        Object.assign(dot.style, {
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '12px',
            height: '12px',
            background: 'red',
            borderRadius: '50%',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
            zIndex: '9999',
        });

        el.appendChild(dot);
    });


    await expect(page.getByRole('link', {name: 'site logo'})).toBeVisible();
    await page.getByText('Instructor', {exact: true}).click(


    );

    const style='position: absolute; top: 50%; left: 50%; width: 12px; height: 12px; background: red; border-radius: 50%; transform: translate(-50%, -50%); pointer-events: none; z-index: 9999;'

    await page.getByText('Instructor', { exact: true }).highlight({
        style
    });

    // todo ==========================================================
    const locator2 = page.getByText('Instructor', { exact: true });

    await locator2.evaluate((el) => {
        el.style.position = el.style.position || 'relative';

        const dot = document.createElement('span');
        Object.assign(dot.style, {
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '12px',
            height: '12px',
            background: 'red',
            borderRadius: '50%',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
            zIndex: '9999',
        });

        el.appendChild(dot);
    });
    // todo ====================================================================
    await page.getByText('Instructor', {exact: true}).check();
    await page.getByRole('textbox', {name: 'Email :'}).evaluate((el) => {
        el.style.position = el.style.position || 'relative';

        const dot = document.createElement('span');
        Object.assign(dot.style, {
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '12px',
            height: '12px',
            background: 'red',
            borderRadius: '50%',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
            zIndex: '9999',
        });

        el.appendChild(dot);
    });

    await page.getByRole('textbox', {name: 'Email :'}).click();

    const mailID = Math.floor(Math.random() * 9999999) + 111111;
    const mail = `ahmet.teacher.${mailID}@instuLearn.com`;


    await page.getByRole('textbox', {name: 'Email :'}).fill(mail);
    await page.getByRole('textbox').nth(2).click(


    );
    await page.getByRole('textbox').nth(2).fill('ahmet');

    await page.getByRole('textbox', {name: 'Password:', exact: true}).fill('Query.2026!');

    await page.getByRole('textbox', {name: 'Retype Password:'}).fill('Query.2026!');

    await page.getByRole('checkbox', {name: 'I agree with terms & rules'}).check({force: true});
    await page.getByRole('button', {name: 'Signup'}).evaluate((el) => {
        el.style.position = el.style.position || 'relative';

        const dot = document.createElement('span');
        Object.assign(dot.style, {
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '12px',
            height: '12px',
            background: 'red',
            borderRadius: '50%',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
            zIndex: '9999',
        });

        el.appendChild(dot);
    });
    await page.getByRole('button', {name: 'Signup'}).click();

    AccountStorageHelper.saveAccount(
        'teacher',
        'ahmet',
        mail,
        process.env.PASSWORD!
    );


    await expect(page.getByRole('link', {name: 'Create a new course'})).toBeVisible();
    await page.getByRole('link', {name: 'Create a new course'}).click();
    await page.locator('select[name="type"]').selectOption('course');
    await page.getByRole('textbox').first().click();
    await page.getByRole('textbox').first().fill('math');
    await page.getByRole('textbox', {name: '- 160 characters preferred'}).click();
    await page.getByRole('textbox', {name: '- 160 characters preferred'}).fill('math');
    const page1Promise = page.waitForEvent('popup');
    await page.locator('.input-group-text').first().dblclick();
    const page1 = await page1Promise;
    await page1.locator('.fab-button.fab-toggle').click();
    await page1.locator('#upload').click();
    await expect(page1.getByRole('dialog', {name: 'Upload File(s)'})).toBeVisible();
    await page1.getByText('Choose File(s)').click();

    // todo ==========================================================
    const filePath1 = path.join(process.cwd(), 'assests', 'math1.png')
    await page1.locator('.dz-hidden-input').setInputFiles(filePath1);
    await expect(page1.getByRole('img', {name: 'math1.png'})).toBeVisible();
    await page1.locator('#uploadModal').getByText('Close').click();
    await page1.locator('a').filter({hasText: 'math1.png'}).click();
    await page1.locator('#actions').getByText('Confirm').click();
    const page2Promise = page.waitForEvent('popup');
    // todo  =============================== satır 51
    await page.locator('svg.feather-arrow-up').nth(1).dblclick();
    const page2 = await page2Promise;
    await page2.locator('.fab-button.fab-toggle').click();
    await page2.locator('#upload').click();
    await expect(page2.getByRole('dialog', {name: 'Upload File(s)'})).toBeVisible();
    await page2.getByText('Choose File(s)').click();


    // todo =================================================================
    const filePath2 = path.join(process.cwd(), 'assests', 'math2.png')
    await page2.locator('.dz-hidden-input').setInputFiles(filePath2);
    await expect(page2.getByRole('img', {name: 'math2.png'})).toBeVisible();
    await page2.locator('#uploadModal').getByText('Close').click();
    await page2.locator('a').filter({hasText: 'math2.png'}).click();
    await page2.locator('#actions').getByText('Confirm').click();
    await page.getByText('Minimum 300 words. HTML and').click();
    await page.getByRole('textbox').nth(5).fill('online education');
    await page.getByRole('button', {name: 'Next'}).click();
});

async function highlightCenter(locator: Locator, color = 'red', size = '12px') {
    await locator.evaluate((el, { color, size }) => {
        const rect = el.getBoundingClientRect();
        const dot = document.createElement('span');
        Object.assign(dot.style, {
            position: 'fixed',
            top: `${rect.top + rect.height / 2}px`,
            left: `${rect.left + rect.width / 2}px`,
            width: size,
            height: size,
            background: color,
            borderRadius: '50%',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
            zIndex: '9999',
        });
        document.body.appendChild(dot);
    }, { color, size });
}