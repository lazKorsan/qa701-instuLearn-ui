import {test} from '@playwright/test';

test('DymaicMessage TC01', ()=>{

    const descriptionStudentRole='Student';
    const descriptionTeacherRole='Instructor';
    const descriptionOrganizationRole='Organization';

    const indexNumber=Math.floor((Math.random()*100)+1);
    console.log(indexNumber);

    // student 1 ile 39 arasinda
    // teacher 40 ile 89 arasinda
    // organization 90 ile 100 arasinda

    if(indexNumber<=40){
        console.log('Kullanici tipi: ', descriptionStudentRole);
    }else if(indexNumber<=90){
        console.log('Kullanici tipi: ', descriptionTeacherRole);
    }else{
        console.log('Kullanici tipi: ', descriptionOrganizationRole);
    }



});