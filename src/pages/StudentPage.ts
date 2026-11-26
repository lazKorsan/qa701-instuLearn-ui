import {BasePage} from "./BasePage";
import {expect, Locator, Page} from "@playwright/test";
import {AccountStorageHelper} from "../utils/AccountStorageHelper";

export class StudentPage extends BasePage {
    private elementMap: Record<string, Locator>;

    constructor(page: Page) {
        super(page);

        // Tek yer: Map. Field'lar yok!
        this.elementMap = {
            'login': page.getByRole('link', {name: 'Login'}),
            'email': page.getByRole('textbox', {name: 'Email:'}),
            'password': page.getByRole('textbox', {name: 'Password:'}),
            'submit': page.getByRole('button', {name: 'Login'})
        };
    }

    getElementByName(elementName: string): Locator {
        if (!elementName || !elementName.trim()) {
            throw new Error(`[HATA] Element adı boş olamaz! Geçerli değerler: ${Object.keys(this.elementMap).join(', ')}`);
        }

        const key = elementName.trim().replace(/:+$/, '').toLowerCase();
        const locator = this.elementMap[key];

        if (!locator) {
            throw new Error(
                `[HATA] '${elementName}' StudentPage içinde bulunamadı! ` +
                `Geçerli değerler: ${Object.keys(this.elementMap).join(', ')}`
            );
        }
        return locator;
    }

    async stLoginWithMethod(mail: string, password: string) {

        const page = this.page;

        await page.getByRole('link', {name: 'Login'}).click();


        await page.getByRole('textbox', {name: 'Email:'}).fill(mail);


        await page.getByRole('textbox', {name: 'Password:'}).fill(password);

        await page.getByRole('button', {name: 'Login'}).click();


    };

    mailIndex(minValue: number, maxValue: number): number {
        return Math.floor(Math.random() * (maxValue - minValue + 1)) + minValue;
    }

    async studentRegister(name: string, password: string) {


        const page = this.page;

        const role = 'student';


        await page.getByRole('link', {name: 'Register'}).click();

        // emailBox

        // todo dynamic mail adresi olusturma adimlari
        const index = StudentPage.indexGenerator(11111, 22222);


        const mail = `${name}.student${index}@instuLearn.com `;
        console.dir(`Uretilen mail adresi: ${mail} `);

        await page.getByRole('textbox', {name: 'Email :'}).fill(mail);


        // nameBox
        await page.getByRole('textbox').nth(2).fill(name);

        // passwordBox

        await page.getByRole('textbox', {name: 'Password:', exact: true}).fill(password);

        // confirmPasswordBox
        await page.getByRole('textbox', {name: 'Retype Password:'}).fill(password);

        // checkBox
        await page.getByRole('checkbox', {name: 'I agree with terms & rules'}).check({force: true});

        // submitButton
        await page.getByRole('button', {name: 'Signup'}).click();

        AccountStorageHelper.saveAccount(role, name, mail, password);


    };

    static indexGenerator(minValue: number, maxValue: number) {
        return Math.floor(Math.random() * (maxValue - minValue + 1)) + minValue;
    };

    async stRegisterMethod(name: string, password: string) {

        const page=this.page;

        const descriptionStudentRole = 'Student';
        const descriptionTeacherRole = 'Instructor';
        const descriptionOrganizationRole = 'Organization';
        let role = '';

        const minValue = 111111;
        const maxValue = 999999;
        const mailID = Math.floor(Math.random() * (maxValue - minValue)) + minValue;
        console.log('Benzersiz mail ID si : ', mailID);





        // REGİSTERbUTTON
        await page.getByRole('link', {name: 'Register'}).click();


        const userTypeIndex = Math.floor(Math.random() * 100) + 1;
        console.log('Kullanici icin olustuurlulan index degeri: ', userTypeIndex);

        if (userTypeIndex <= 40) {

            role = descriptionStudentRole;
            console.log('Ramdomly olusan kullanici tipi:', role);

        } else if (userTypeIndex <= 90) {

            role = descriptionTeacherRole;
            console.log('Ramdomly olusan kullanici tipi:', role);
            await page.getByText('Instructor', {exact: true}).click();

        } else {
            role = descriptionOrganizationRole;
            console.log('Ramdomly olusan kullanici tipi:', role);
            await page.getByText('Organization').click();
        }



        const mail = `${name}.${role}.${mailID}@instuLearn.com`;
        console.log('Test icin uretilen mail adresi: ', mail);


        await page.getByRole('textbox', {name: 'Email :'}).fill(mail);

        await page.getByRole('textbox').nth(2).fill(name);



        await page.getByRole('textbox', {name: 'Password:', exact: true}).fill(password);

        await page.getByRole('textbox', {name: 'Retype Password:'}).fill(password);


        await page.getByRole('checkbox', {name: 'I agree with terms & rules'}).check({force: true});
        await page.getByRole('button', {name: 'Signup'}).click();

        await expect(page.getByText('Transform Your Future with InstuLearn... InstuLearn is a comprehensive')).toBeVisible();
        AccountStorageHelper.saveAccount(
            role,
            name,
            mail,
            password
        );


    }


}