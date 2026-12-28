import {Given} from "@wdio/cucumber-framework";
import {instuPage} from "../pages/InstuPage";
import {LoggerHelper} from "../utils/LoggerHelper";
import {ReusableMethods, waitForElementVisible} from "../utils/ReusableMethods";



Given(/^Student kullanicisi "([^"]*)" ve "([^"]*)" degerleri ile instructor hesabi olusturur$/,
    async function (nameKey: string, passwordKey: string): Promise<void> {

        const name = process.env[nameKey]!;
        const password = process.env[passwordKey];

        await instuPage.InstructorRegister(name, password);

    });

Given(/^Student kullanicisi CreateNewCourse butonunun gorunurlugu ile kayt olustugunu dogrular$/, async function () {


        const methods= new ReusableMethods();
        await methods.swipeUp(11)

        await methods.swipeUp(-11)

        await methods.swipeUp(11)

        await methods.swipeUp(-11)


        await waitForElementVisible(instuPage, 'CreateNewCourse', 24);


        LoggerHelper.info('Instructor kaydı başarılı, "Create a new course" butonu doğrulandı.');

});