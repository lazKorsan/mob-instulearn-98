import { driver } from '@wdio/globals';

it('Emulatorde InstuLearn uygulamasina basariyla giris yapar @STLogin', async () => {
    const loginButton = await driver.$(
        'android=new UiSelector().text("Login")'
    );
    await loginButton.waitForDisplayed({ timeout: 10000 });
    await loginButton.click();
    console.log('✅ Login butonuna tıklandı!');

    // Başında '//' olmalı (veya 'android=new UiSelector().resourceId("email")' kullanabilirsin)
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

    const coursesButton = await driver.$(
        '//android.widget.Button[@text="Courses"]'
    )

    await coursesButton.waitForDisplayed({ timeout: 10000 });
    await coursesButton.click();

    const newCoursesButton = await driver.$(
        '//android.widget.TextView[@text="New"]'
    )
    await newCoursesButton.waitForDisplayed({ timeout: 10000 });
    await newCoursesButton.click();

    const thumbnailButton = await driver.$(
        '//android.view.View[@resource-id="webinarForm"]/android.view.View/android.view.View[6]/android.widget.Button'
    )
    await thumbnailButton.waitForDisplayed({ timeout: 10000 });
    await thumbnailButton.click();
    await thumbnailButton.click();

    const math1Png= await driver.$(
        '//android.view.View[@content-desc="math1.png 12/11/2026, 8:35:20 PM"]'
    )
    await math1Png.waitForDisplayed({ timeout: 10000 });
    await math1Png.click();

    const target = await driver.$('//android.view.View[@resource-id="actions"]/android.view.View[2]');
    const location = await target.getLocation();
    const size = await target.getSize();

    await driver.execute('mobile: clickGesture', {
        x: Math.floor(location.x + size.width / 2),
        y: Math.floor(location.y + size.height / 2)
    });


    const titleField = await driver.$(
        'new UiSelector().className("android.widget.EditText").instance(0)'
    )
    await titleField.setValue('finish')








});