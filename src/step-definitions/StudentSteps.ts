import {Given} from "@cucumber/cucumber";
import {StudentPage} from "../pages/StudentPage";
import {ReusableMethods} from "../utils/ReusableMethods";
import {expect} from "@playwright/test";
import {AccountStorageHelper} from "../utils/AccountStorageHelper";


Given(/^Student kullanicisi "([^"]*)" sayfasina gider$/, async function (baseUrlKey: string) {

    const url = process.env[baseUrlKey]!;

    await this.page.goto(url, {waitUntil: "domcontentloaded"});


});
Given(/^Student kullanicisi "([^"]*)" ve "([^"]*)" degerleri ile sayfaya giris yapar$/, async function (mailKey: string, passwordKey: string) {

    const mail = process.env[mailKey]!;
    const password = process.env[passwordKey]!;

    const studentPage = new StudentPage(this.page);

    await studentPage.stLoginWithMethod(mail, password);


});
Given(/^Student kullanicisi "([^"]*)" sayfasinda oldugunu dogrular$/, async function (expectedUrl: string) {

    const methods = new ReusableMethods(this.page);

    await methods.verifyUrl(expectedUrl);

});
Given(/^Student kullanicisi "([^"]*)" ve "([^"]*)" degerleri ile siteye kayit olur$/, async function (nameKey: string, passwordKey: string) {

    const name = process.env[nameKey]!;
    const password = process.env[passwordKey]!;
    const studentPage = new StudentPage(this.page);
    const role = 'student';

    await studentPage.studentRegister(name, password);


});
Given(/^Student kullanicisi Become instructor butonun gorunulugunu dogrular$/, async function () {

    const page = this.page;
    await expect(page.getByRole('link', {name: 'Become instructor'})).toBeVisible();
});

function generatorIndex(minValue: number, maxValue: number) {

    return Math.floor(Math.random() * (maxValue - minValue + 1) + minValue);

}

Given(/^Student kullanicisi "([^"]*)" ve "([^"]*)" degerleri ile rondomly siteye kayit olur$/, async function (nameKey: string, passwordKey: string) {

    const name = process.env[nameKey]!;
    const password = process.env[passwordKey]!;
    const studentPage = new StudentPage(this.page);

    await studentPage.stRegisterMethod(name, password);


});
Given(/^Student kullanicisi Transform Your Future yazi elementinin gorunurlugu dogrular$/, async function () {

    await expect(this.page.getByText('Transform Your Future with InstuLearn... InstuLearn is a comprehensive')).toBeVisible();

});