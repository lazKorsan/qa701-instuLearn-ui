import {test} from "@playwright/test";
import {MathFunctions} from "./MathFunctions";
import {StudentPage} from "../../pages/StudentPage";


test('Index Sayisi Uretme tc01', () => {

    const indexNumber = Math.random();

    console.log('Uretilen index sayisi: ', indexNumber);

});

test('Index Sayisi Uretme tc02', () => {

    const indexNumber = Math.random() * 100;

    console.log('Uretilen index sayisi: ', indexNumber);
});

test('Index Sayisi Uretme tc03', () => {


    const index = Math.floor(Math.random() * 100);

    console.log('Uretilen index sayisi: ', index);
});

test('Index Sayisi Uretme tc04', () => {

    const minValue = 1111;
    const maxValue = 9999;

    const index = Math.floor((Math.random() * (maxValue - minValue) - minValue) + minValue);

    console.log('Uretilen index sayisi: ', index);


});
test('Index Sayisi Uretme tc05', () => {

    const name = 'ahmet';

    const minValue = 1111;
    const maxValue = 9999;
    const index = Math.floor((Math.random() * (maxValue - minValue) + minValue) + minValue);

    const mail = `${name}${index}@instuLearn.com`;

    console.log('Uretilen dinamik mail adresi: ', mail);


});
test('Index Sayisi Uretme tc06', () => {

    const name = process.env.NAME!;

    const minValue = 1111;
    const maxValue = 9999;
    const index = Math.floor((Math.random() * (maxValue - minValue) + 1) + minValue);

    const mail = `${name}.student.${index}@instuLearn.com`;

    //console.log('Uretilen dinamik mail adresi: ',mail);

    console.dir(`Uretilen dinamik mail adresi: ${mail} `);


});

function generatorIndex(minValue: number, maxValue: number){

    return Math.floor(Math.random() * (maxValue - minValue+1) + minValue);

}
test('Index Sayisi Uretme tc07', () => {

    const index=generatorIndex(11,22);
    console.log(index)

});

test('Index Sayisi Uretme tc08', () => {

    const index= MathFunctions.indexGenerator(32,36);
    console.log(index);

})



test('Index Sayisi Uretme tc10', () => {

    const indexNumber= StudentPage.indexGenerator(99,100);
    console.log(indexNumber)

})












































































