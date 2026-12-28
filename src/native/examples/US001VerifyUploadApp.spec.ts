import { driver } from '@wdio/globals';
import { LoggerHelper } from "../../utils/LoggerHelper";
import {WaitHelper} from "../../utils/WaitHelper";
import {VerifyUploadApp, waitForElementVisible} from "../../utils/ReusableMethods";
import {instuPage} from "../../pages/InstuPage";

it('US001VerifyUploadApp --> @VerfiyUploadApp', async () => {
    const waitSeconds = 32;
    const targetElementName = 'Transform Your Future with InstuLearn...';
    const selector = '//android.widget.TextView[@text="Transform Your Future with InstuLearn..."]';

    let isVisible = false;

    for (let i = 0; i < waitSeconds; i++) {
        try {
            const targetElement = await driver.$(selector);

            // Element DOM'da var mı ve görünür mü?
            if (await targetElement.isExisting() && await targetElement.isDisplayed()) {
                isVisible = true;
                LoggerHelper.info(`"${targetElementName}" elementi ${i + 1}. saniyede görünür oldu.`);
                break;
            }
        } catch (error) {
            // Element henüz yoksa hata yut, döngü devam etsin
            LoggerHelper.info(`Deneme ${i + 1}: element henüz bulunamadı.`);
        }

        await driver.pause(1000);
    }

    if (!isVisible) {
        throw new Error(`"${targetElementName}" elementi ${waitSeconds} saniye boyunca görünür olmadı.`);
    }

    LoggerHelper.info('Instructor kaydı başarılı, hedef element doğrulandı.');
});

it('US001VerifyUploadApp2 --> @VerfiyUploadApp2', async () => {

    await WaitHelper.waitForVisible('//android.widget.TextView[@text="Transform Your Future with InstuLearn..."]');

})

it('VerfiyApp wtih method  @apkVeri', async ()=>{

    await VerifyUploadApp(34);

    await instuPage.click('Login');

    await waitForElementVisible(instuPage, 'Email', 32)

    await instuPage.setValue('Email', 'HelloWorld');

    await instuPage.setValue('Password', 'HelloWorld')

    await instuPage.click('Submit')




})

export async function VerifyUploadApp2(waiteTime: number) {

    const waitSeconds = waiteTime;
    const targetElementName = 'Transform Your Future with InstuLearn...';
    const selector = '//android.widget.TextView[@text="Transform Your Future with InstuLearn..."]';

    let isVisible = false;

    for (let i = 0; i < waitSeconds; i++) {
        try {
            const targetElement = await driver.$(selector);

            // Element DOM'da var mı ve görünür mü?
            if (await targetElement.isExisting() && await targetElement.isDisplayed()) {
                isVisible = true;
                LoggerHelper.info(`"${targetElementName}" elementi ${i + 1}. saniyede görünür oldu.`);
                break;
            }
        } catch (error) {
            // Element henüz yoksa hata yut, döngü devam etsin
            LoggerHelper.info(`Deneme ${i + 1}: element henüz bulunamadı.`);
        }

        await driver.pause(1000);
    }

    if (!isVisible) {
        throw new Error(`"${targetElementName}" elementi ${waitSeconds} saniye boyunca görünür olmadı.`);
    }

    LoggerHelper.info('Instructor kaydı başarılı, hedef element doğrulandı.');



}