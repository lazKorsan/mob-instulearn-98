import {driver} from '@wdio/globals';
import {instuPage} from "../../pages/InstuPage";
import {methods, ReusableMethods, waitForElementVisible} from "../../utils/ReusableMethods";
import {LoggerHelper} from "../../utils/LoggerHelper";


it('RegisterTesti @FinalFinalFinalRegister', async () => {

    await instuPage.click('Register');
    await instuPage.click('Instructor');

    const mailID = Math.floor(Math.random() * (999999 - 111111)) + 111111;
    const name = process.env.NAME!;
    const password = process.env.PASSWORD!;

    const dynamicEmail = `${name}.instructor.${mailID}@instuLearn.com`;
    console.dir(`Uretilen dinamik mail adresi ${dynamicEmail}`);

    await instuPage.setValue('Email', dynamicEmail);
    //await methods.hideKeyboardIfShown();

    await instuPage.setValue('FullName', name);
    //await methods.hideKeyboardIfShown();

    await instuPage.setValue('Password', password);
    //await methods.hideKeyboardIfShown();

    await methods.swipeUp(25);

    await instuPage.setValue('PasswordConfirm', password);
    //await methods.hideKeyboardIfShown();

    await instuPage.click('CheckBox');
    await instuPage.click('Submit');


    await methods.swipeUp(25);
    await methods.swipeUp(-25);


    // Sayfa geçişi + element görünmesi için doğrudan bekle

    await waitForElementVisible(instuPage, 'CreateNewCourse', 24);


    LoggerHelper.info('Instructor kaydı başarılı, "Create a new course" butonu doğrulandı.');


})

it('RegisterTesti @FinalFinalRegistet', async () => {

    await instuPage.click('Register');
    await instuPage.click('Instructor');

    const mailID = Math.floor(Math.random() * (999999 - 111111)) + 111111;
    const name = process.env.NAME!;
    const password = process.env.PASSWORD!;

    const dynamicEmail = `${name}.instructor.${mailID}@instuLearn.com`;
    console.dir(`Uretilen dinamik mail adresi ${dynamicEmail}`);

    await instuPage.setValue('Email', dynamicEmail);
    //await methods.hideKeyboardIfShown();

    await instuPage.setValue('FullName', name);
    //await methods.hideKeyboardIfShown();

    await instuPage.setValue('Password', password);
    //await methods.hideKeyboardIfShown();

    await methods.swipeUp(25);

    await instuPage.setValue('PasswordConfirm', password);
    //await methods.hideKeyboardIfShown();

    await instuPage.click('CheckBox');
    await instuPage.click('Submit');


    await methods.swipeUp(25);
    await methods.swipeUp(-25);


    // Sayfa geçişi + element görünmesi için doğrudan bekle


    const targetElementName = 'CreateNewCourse'; // Kontrol edilecek elementin adı
    const waitSeconds = 24;                      // Toplam bekleme süresi (saniye)
// ----------------------------------

    let isVisible = false;

    for (let i = 0; i < waitSeconds; i++) {
        const targetElement = await instuPage.getElement(targetElementName);

        if (await targetElement.isDisplayed()) {
            isVisible = true;
            break; // Görünür olduğu an döngüden çıkar ve test devam eder
        }

        await browser.pause(1000); // Her döngüde 1 saniye bekle
    }

    if (!isVisible) {
        throw new Error(`${targetElementName} elementi ${waitSeconds} saniye boyunca görünür olmadı.`);
    }


    LoggerHelper.info('Instructor kaydı başarılı, "Create a new course" butonu doğrulandı.');

})

it('Registertesti @FinalRegister', async () => {

    await instuPage.click('Register');
    await instuPage.click('Instructor');

    const mailID = Math.floor(Math.random() * (999999 - 111111)) + 111111;
    const name = process.env.NAME!;
    const password = process.env.PASSWORD!;

    const dynamicEmail = `${name}.instructor.${mailID}@instuLearn.com`;
    console.dir(`Uretilen dinamik mail adresi ${dynamicEmail}`);

    await instuPage.setValue('Email', dynamicEmail);
    //await methods.hideKeyboardIfShown();

    await instuPage.setValue('FullName', name);
    //await methods.hideKeyboardIfShown();

    await instuPage.setValue('Password', password);
    //await methods.hideKeyboardIfShown();

    await methods.swipeUp(25);

    await instuPage.setValue('PasswordConfirm', password);
    //await methods.hideKeyboardIfShown();

    await instuPage.click('CheckBox');
    await instuPage.click('Submit');


    await methods.swipeUp(25);
    await methods.swipeUp(-25);


    // Sayfa geçişi + element görünmesi için doğrudan bekle


    const createCourseBtn = await instuPage.getElement('CreateNewCourse');

    await createCourseBtn.waitForDisplayed({
        timeout: 12000,   // Toplam 12 saniye bekler (12 deneme x 1 sn)
        interval: 1000,   // Her 1000 ms (1 saniye) aralıkla kontrol eder
        timeoutMsg: 'CreateNewCourse butonu 12 saniye boyunca görünür olmadı.'
    });
    await createCourseBtn.waitForDisplayed({timeout: 30000});


    LoggerHelper.info('Instructor kaydı başarılı, "Create a new course" butonu doğrulandı.');

})

it('US004Registest.spec.ts @Registerenternasyomel', async () => {
    const methods = new ReusableMethods();

    await instuPage.click('Register');
    await instuPage.click('Instructor');

    const mailID = Math.floor(Math.random() * (999999 - 111111)) + 111111;
    const name = process.env.NAME!;
    const password = process.env.PASSWORD!;

    const dynamicEmail = `${name}.instructor.${mailID}@instuLearn.com`;
    console.dir(`Uretilen dinamik mail adresi ${dynamicEmail}`);

    await instuPage.setValue('Email', dynamicEmail);
    //await methods.hideKeyboardIfShown();

    await instuPage.setValue('FullName', name);
    //await methods.hideKeyboardIfShown();

    await instuPage.setValue('Password', password);
    //await methods.hideKeyboardIfShown();

    await methods.swipeUp(25);

    await instuPage.setValue('PasswordConfirm', password);
    //await methods.hideKeyboardIfShown();

    await instuPage.click('CheckBox');
    await instuPage.click('Submit');


    await methods.swipeUp(25);
    await methods.swipeUp(-25);


    // Sayfa geçişi + element görünmesi için doğrudan bekle


    const createCourseBtn = await instuPage.getElement('CreateNewCourse');

    await createCourseBtn.waitForDisplayed({
        timeout: 12000,   // Toplam 12 saniye bekler (12 deneme x 1 sn)
        interval: 1000,   // Her 1000 ms (1 saniye) aralıkla kontrol eder
        timeoutMsg: 'CreateNewCourse butonu 12 saniye boyunca görünür olmadı.'
    });
    await createCourseBtn.waitForDisplayed({timeout: 30000});

    // Metin doğrulaması: text veya content-desc
    const text = await createCourseBtn.getText();
    const contentDesc = await createCourseBtn.getAttribute('content-desc');
    const actualText = text || contentDesc || '';
    expect(actualText).toContain('Create a new course');

    await expect(createCourseBtn).toBeEnabled();

    LoggerHelper.info('Instructor kaydı başarılı, "Create a new course" butonu doğrulandı.');
});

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