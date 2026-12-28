import {driver} from '@wdio/globals';



it('US005LoginTest.spec.ts @Login', async ()=>{


    const loginButton= await driver.$('//android.widget.TextView[@text="Login"]');
    loginButton.waitForDisplayed({timeout: 10000})
    await loginButton.click();

    const emailBox= await driver.$('//android.widget.EditText[@resource-id="email"]');
    emailBox.click();

    const email= process.env.MAIL!
    emailBox.setValue(email);








})