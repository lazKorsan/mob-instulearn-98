import { driver } from '@wdio/globals';
import { BasePage } from "./BasePage";
import {ReusableMethods} from "../utils/ReusableMethods";

// Tüm element isimleri tek bir yerde ve tip güvenli (autocomplete çalışır)
export const InstuLocators = {
    Profile: '~Profile',
    Register: '//android.view.View[@content-desc="Register"]',
    Instructor: '//android.view.View[@text="Instructor"]',
    Email: '//android.widget.EditText[@resource-id="email"]',
    FullName: '//android.view.View[@resource-id="app"]/android.view.View[8]/android.view.View/android.widget.EditText[2]',
    Password: '//android.widget.EditText[@resource-id="password"]',
    PasswordConfirm: '//android.widget.EditText[@resource-id="confirm_password"]',
    CheckBox: '//android.widget.CheckBox[@resource-id="term"]',
    Submit: '//android.widget.Button[@text="Signup"]',
    CreateNewCourse: '//*[@text="Create a new course" or @content-desc="Create a new course"]',
    Login: '//android.view.View[@content-desc="Login"]',
} as const;

export type InstuLocatorKey = keyof typeof InstuLocators;


class InstuPage extends BasePage {

    // Tek merkezden güçlü bekleme: Var olmasını ve görünmesini bekler
    async getElement(name: InstuLocatorKey, timeout = 20000) {
        const locator = InstuLocators[name];
        const element = await driver.$(locator);

        // 1. Önce DOM/ekran ağacında var olmasını bekle
        await element.waitForExist({
            timeout,
            timeoutMsg: `"${name}" elementi ${timeout}ms içinde sayfada bulunamadı!`
        });

        // 2. Görünür olmasını bekle
        await element.waitForDisplayed({
            timeout,
            timeoutMsg: `"${name}" elementi ${timeout}ms içinde görünür olmadı!`
        });

        return element;
    }

    // Tıklamadan önce tıklanabilir/aktif olmasını da bekler
    async click(name: InstuLocatorKey, timeout = 20000) {
        const element = await this.getElement(name, timeout);

        await element.waitForEnabled({
            timeout,
            timeoutMsg: `"${name}" elementi ${timeout}ms içinde aktif (enabled) olmadı!`
        });

        await element.click();
    }

    // Yazmadan önce alanı kontrol eder, tıklar ve temizleyip yazar
    async setValue(name: InstuLocatorKey, value: string, timeout = 20000) {
        const element = await this.getElement(name, timeout);

        await element.waitForEnabled({
            timeout,
            timeoutMsg: `"${name}" alanı ${timeout}ms içinde yazmaya hazır olmadı!`
        });

        // WebView'larda odaklanmayı garantiye almak için önce tıklamak iyi sonuç verir
        await element.click();
        await element.clearValue();
        await element.setValue(value);
    }

    async scrollToElement(name: InstuLocatorKey, timeout = 20000) {
        const locator = InstuLocators[name];
        const element = await driver.$(locator);

        // Önce DOM'da var olmasını bekle (ekranda görünmek zorunda değil)
        await element.waitForExist({
            timeout,
            timeoutMsg: `"${name}" elementi ${timeout}ms içinde sayfada bulunamadı!`
        });

        // Elementi görünür alana kaydır
        await element.scrollIntoView();

        // Kaydırma sonrası görünür olmasını bekle
        await element.waitForDisplayed({ timeout });

        return element;
    }
    async scrollUntilVisible(name: InstuLocatorKey, maxSwipes = 6) {
        const locator = InstuLocators[name];

        for (let i = 0; i < maxSwipes; i++) {
            const element = await driver.$(locator);
            if (await element.isDisplayed().catch(() => false)) {
                return element;
            }

            const { width, height } = await driver.getWindowSize();
            const startX = Math.floor(width / 2);
            const startY = Math.floor(height * 0.8);
            const endY = Math.floor(height * 0.2);

            await driver.action('pointer')
                .move({ x: startX, y: startY })
                .down()
                .move({ x: startX, y: endY, duration: 500 })
                .up()
                .perform();

            await driver.pause(400); // Yavaş site/animasyon için kısa nefes
        }

        throw new Error(`"${name}" elementi ${maxSwipes} kez kaydırmaya rağmen görünür olmadı!`);
    }

    // Elementin merkezine veya hafif soluna (checkbox kutusunun olduğu yere) gerçek parmak dokunuşu yapar
    async tapElement(name: InstuLocatorKey, offsetX = 0, offsetY = 0, timeout = 20000) {
        const element = await this.getElement(name, timeout);

        const { x, y } = await element.getLocation();
        const { width, height } = await element.getSize();

        // Elementin tam ortası + isteğe bağlı kaydırma (offset)
        const tapX = Math.floor(x + width / 2) + offsetX;
        const tapY = Math.floor(y + height / 2) + offsetY;

        await driver.action('pointer')
            .move({ x: tapX, y: tapY })
            .down()
            .pause(100) // Çok hızlı tıklama WebView'da kaçabiliyor
            .up()
            .perform();

        await driver.pause(300);
    }

    async  InstructorRegister(name: string, password: string) {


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
    }


}



export const instuPage = new InstuPage();