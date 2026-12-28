import {expect, browser, $, $$, driver} from '@wdio/globals';



describe('InstuLearn Login Testleri', () => {
    it('Geçerli bilgilerle giriş yapılabilmeli', async () => {
        // Test adımları
        const loginButton = await driver.$(
            'android=new UiSelector().text("Login")'
        );
        await loginButton.waitForDisplayed({ timeout: 10000 });
        await loginButton.click();
        console.log('✅ Login butonuna tıklandı!');

    });

    it('Hatalı şifre ile uyarı görünmeli', async () => {
        // Test adımları
        const emailBox = await driver.$(
            '//android.widget.EditText[@resource-id="email"]'
        );
        await emailBox.waitForDisplayed({ timeout: 10000 });
        await emailBox.setValue('ahmet486@instulearn.com');

        const passwordBox = await driver.$(
            '//android.widget.EditText[@resource-id="password"]'
        );
        await passwordBox.waitForDisplayed({ timeout: 10000 });
        await passwordBox.setValue('Query.2026!');

        const submitButton = await driver.$(
            '//android.widget.Button[@text="Login"]'
        );
        await submitButton.waitForDisplayed({ timeout: 10000 });
        await submitButton.click();
    });
});