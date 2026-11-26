import {test, expect} from '@playwright/test';
import {StudentPage} from "../../pages/StudentPage";
import {MathFunctions} from "./MathFunctions";
import {AccountStorageHelper} from "../../utils/AccountStorageHelper";

test('ST003DynamicRegister TC01', async ({page}) => {

    // anaSayfaya gider
    await page.goto('https://qa.instulearn.com/');

    // logo testi
    await expect(page.getByRole('link', {name: 'site logo'})).toBeVisible();

    // register buton
    await page.getByRole('link', {name: 'Register'}).click();

    // emailBox

    // todo dynamic mail adresi olusturma adimlari
    const minValue = 11111;
    const maxValue = 99999;
    const index = Math.floor(Math.random() * (maxValue - minValue)) + minValue;

    const name = process.env.NAME!;
    const mail = `${name}.student${index}@instuLearn.com `;
    console.dir(`Uretilen mail adresi: ${mail} `);

    await page.getByRole('textbox', {name: 'Email :'}).fill(mail);


    // nameBox
    await page.getByRole('textbox').nth(2).fill(name);

    // passwordBox
    const password = process.env.PASSWORD!;
    await page.getByRole('textbox', {name: 'Password:', exact: true}).fill(password);

    // confirmPasswordBox
    await page.getByRole('textbox', {name: 'Retype Password:'}).fill(password);

    // checkBox
    await page.getByRole('checkbox', {name: 'I agree with terms & rules'}).check({force: true});

    // submitButton
    await page.getByRole('button', {name: 'Signup'}).click();

    await expect(page.getByRole('link', {name: 'Become instructor'})).toBeVisible();


});

test('ST003DynamicRegister TC02', async ({page}) => {

    await page.goto(process.env.BASE_URL!);

    const name = process.env.NAME!;
    const password = process.env.PASSWORD!;

    const studentPage = new StudentPage(page);
    await studentPage.studentRegister(name, password);

    await expect(page.getByRole('link', {name: 'Become instructor'})).toBeVisible();
    console.log('Student kullanicisi Became Instructor butonun gorunurlugu ile kayıt olundugunu dogrular');


})

test('ST003DynamicRegister TC03', async ({page}) => {

    // anaSayfaya gider
    await page.goto('https://qa.instulearn.com/');

    // logo testi
    await expect(page.getByRole('link', {name: 'site logo'})).toBeVisible();

    // register buton
    await page.getByRole('link', {name: 'Register'}).click();

    // emailBox

    // todo dynamic mail adresi olusturma adimlari
    const studentPage = new StudentPage(page);
    const index=studentPage.mailIndex(11111,99999);



    const name = process.env.NAME!;
    const mail = `${name}.student${index}@instuLearn.com `;
    console.dir(`Uretilen mail adresi: ${mail} `);

    await page.getByRole('textbox', {name: 'Email :'}).fill(mail);


    // nameBox
    await page.getByRole('textbox').nth(2).fill(name);

    // passwordBox
    const password = process.env.PASSWORD!;
    await page.getByRole('textbox', {name: 'Password:', exact: true}).fill(password);

    // confirmPasswordBox
    await page.getByRole('textbox', {name: 'Retype Password:'}).fill(password);

    // checkBox
    await page.getByRole('checkbox', {name: 'I agree with terms & rules'}).check({force: true});

    // submitButton
    await page.getByRole('button', {name: 'Signup'}).click();

    await expect(page.getByRole('link', {name: 'Become instructor'})).toBeVisible();


});

test('ST003DynamicRegister TC05', async ({page}) => {

    // anaSayfaya gider
    await page.goto('https://qa.instulearn.com/');

    // logo testi
    await expect(page.getByRole('link', {name: 'site logo'})).toBeVisible();

    // register buton
    await page.getByRole('link', {name: 'Register'}).click();

    // emailBox

    const index=MathFunctions.indexGenerator(111,22222);
    //const index=StudentPage.indexGenerator(11,22);

    const name = process.env.NAME!;
    const mail = `${name}.student${index}@instuLearn.com `;
    console.dir(`Uretilen mail adresi: ${mail} `);

    await page.getByRole('textbox', {name: 'Email :'}).fill(mail);


    // nameBox
    await page.getByRole('textbox').nth(2).fill(name);

    // passwordBox
    const password = process.env.PASSWORD!;
    await page.getByRole('textbox', {name: 'Password:', exact: true}).fill(password);

    // confirmPasswordBox
    await page.getByRole('textbox', {name: 'Retype Password:'}).fill(password);

    // checkBox
    await page.getByRole('checkbox', {name: 'I agree with terms & rules'}).check({force: true});

    // submitButton
    await page.getByRole('button', {name: 'Signup'}).click();

    AccountStorageHelper.saveAccount(
        'student',
        name,
        mail,
        password,

    );


    await expect(page.getByRole('link', {name: 'Become instructor'})).toBeVisible();


});




















