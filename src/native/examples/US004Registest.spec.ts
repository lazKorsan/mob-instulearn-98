import {driver} from '@wdio/globals';
import {InstuLocators, instuPage} from "../../pages/InstuPage";
import {LoggerHelper} from "../../utils/LoggerHelper";
import {ReusableMethods} from "../../utils/ReusableMethods";


it('US004Registest.spec.ts @Register', async () => {


    await instuPage.click('Register');

    await instuPage.click('Instructor');

    const mailID = Math.floor(Math.random() * (999999 - 111111)) + 111111;
    const name = process.env.NAME!;
    const password = process.env.PASSWORD!;

    const dynamicEmail = `${name}.instructor.${mailID}@instuLearn.com`;
    console.dir(`Uretilen dinamik mail adresi ${dynamicEmail}`);

    await instuPage.setValue('Email', dynamicEmail);

    await instuPage.setValue('FullName', name);

    await instuPage.setValue('Password', password);

    const methods = new ReusableMethods();
    await methods.swipeUp(25)

    await instuPage.setValue('PasswordConfirm', password);

    await instuPage.click('CheckBox');

    await instuPage.click('Submit');

    const createCourseBtn = await instuPage.getElement('CreateNewCourse');
    await expect(createCourseBtn).toBeDisplayed({wait: 20000});
    await expect(createCourseBtn).toHaveText('Create a new course');
    await expect(createCourseBtn).toBeEnabled();


    LoggerHelper.info('Instructor kaydı başarılı, "Create a new course" butonu doğrulandı.');


})

export async function instRuctorRegisterMethod(name: string, password: string): Promise<void> {
    await instuPage.click('Register');

    await instuPage.click('Instructor');

    const mailID = Math.floor(Math.random() * (999999 - 111111)) + 111111;


    const dynamicEmail = `${name}.instructor.${mailID}@instuLearn.com`;
    console.dir(`Uretilen dinamik mail adresi ${dynamicEmail}`);

    await instuPage.setValue('Email', dynamicEmail);

    await instuPage.setValue('FullName', name);

    await instuPage.setValue('Password', password);

    const methods = new ReusableMethods();
    await methods.swipeUp(25)

    await instuPage.setValue('PasswordConfirm', password);

    await instuPage.click('CheckBox');

    await instuPage.click('Submit');

    const createCourseBtn = await instuPage.getElement('CreateNewCourse');
    await expect(createCourseBtn).toBeDisplayed({wait: 20000});
    await expect(createCourseBtn).toHaveText('Create a new course');
    await expect(createCourseBtn).toBeEnabled();


    LoggerHelper.info('Instructor kaydı başarılı, "Create a new course" butonu doğrulandı.');
}

it('Register with method @elime ', async () => {

    const name = process.env.NAME!;
    const password = process.env.PASSWORD!;

    await instRuctorRegisterMethod(name, password);

})