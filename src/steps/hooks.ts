import { Before, After } from '@wdio/cucumber-framework';
import { Status } from '@cucumber/cucumber';
import { driver } from '@wdio/globals';
import fs from 'node:fs';
import path from 'node:path';
import {LoggerHelper} from "../utils/LoggerHelper";


const APP_PACKAGE = process.env.APP_PACKAGE || 'com.instulearn.qawebview';

Before(async function (scenario) {
    LoggerHelper.banner(`SENARYO BAŞLIYOR: ${scenario.pickle.name}`);

    // Uygulama arka planda açıksa kapatıp temiz başlatır
    try {
        await driver.terminateApp(APP_PACKAGE);
        await driver.activateApp(APP_PACKAGE);
        LoggerHelper.info(`${APP_PACKAGE} temiz oturum ile başlatıldı.`);
    } catch {
        LoggerHelper.warn('Uygulama zaten kapalıydı, doğrudan devam ediliyor.');
    }
});

After(async function (scenario) {
    if (scenario.result?.status === Status.FAILED) {
        LoggerHelper.error(`SENARYO BAŞARISIZ OLDU: ${scenario.pickle.name}`);

        // Hata anında otomatik ekran görüntüsü kaydet
        const screenshotDir = path.join(process.cwd(), 'target', 'screenshots');
        if (!fs.existsSync(screenshotDir)) {
            fs.mkdirSync(screenshotDir, { recursive: true });
        }

        const safeName = scenario.pickle.name.replace(/[^a-zA-Z0-9_-]/g, '_');
        const filePath = path.join(screenshotDir, `${safeName}_${Date.now()}.png`);

        await driver.saveScreenshot(filePath);
        LoggerHelper.warn(`Hata ekran görüntüsü kaydedildi: ${filePath}`);
    } else {
        LoggerHelper.success(`SENARYO BAŞARIYLA TAMAMLANDI: ${scenario.pickle.name}`);
    }
});