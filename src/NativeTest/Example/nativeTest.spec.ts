import {expect, test} from "@playwright/test";
import {ExamplePage} from "../../pages/ExamplePage";
import {LoggerHelper} from "../../utils/LoggerHelper";

test('EX005LoginTest TC03', async ({page}) => {


    // env dosysindan deger cekme
    const url = process.env.BASE_URL!;
    await page.goto('https://www.youtube.com/watch?v=WNDWzhUIRd8');



});