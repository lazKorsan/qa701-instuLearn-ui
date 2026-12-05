import { test, expect } from '@playwright/test';

test('ST001LoginTest TC01', async ({ page }) => {

    await page.goto('https://qa.loyalfriendcare.com/en');

    const locator = page.getByRole('link', { name: 'Sign In' });

    await locator.evaluate((el) => {
        el.style.position = 'relative';
        el.classList.add('pw-center-dot');
    });

// 2) Stili sayfaya bir kez enjekte et
    await page.addStyleTag({
        content: `
    .pw-center-dot::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      width: 12px;
      height: 12px;
      background: red;
      border-radius: 50%;
      transform: translate(-50%, -50%);
      pointer-events: none; /* tıklamayı engellemesin */
      z-index: 9999;
    }
  `
    });

    await locator.highlight({ style: 'outline: 3px solid red;' });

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



    await page.getByRole('link', { name: ' Sign In' }).highlight({
        //style: 'outline: 2px dashed red'
       // style: 'outline: 2px solid red'
        //style: 'background: yellow; border: 3px solid blue; box-shadow: 0 0 10px red;'
        //style: 'outline: 3px solid red;'
        style: 'outline: 3px solid red; border-radius: 50%;'
    });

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