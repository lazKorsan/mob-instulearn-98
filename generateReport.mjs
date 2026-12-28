import 'dotenv/config';
import path from 'node:path';
import * as report from 'multiple-cucumber-html-reporter';

const deviceName = process.env.DEVICE_NAME || 'Pixel_Tablet';
const platformVersion = process.env.PLATFORM_VERSION || '16.0';
const testerName = process.env.NAME || 'QA Team';

report.generate({
    jsonDir: path.join(process.cwd(), 'target', 'cucumber-json'),
    reportPath: path.join(process.cwd(), 'target', 'cucumber-report'),
    reportName: 'InstuLearn Mobil Otomasyon Raporu',
    pageTitle: 'InstuLearn Test Raporu',
    displayDuration: true,
    metadata: {
        device: deviceName,
        platform: {
            name: 'Android',
            version: platformVersion,
        },
    },
    customData: {
        title: 'Test Koşum Bilgileri',
        data: [
            { label: 'Proje', value: 'InstuLearn Mobile QA' },
            { label: 'Çalıştıran', value: testerName },
            { label: 'Tarih', value: new Date().toLocaleString('tr-TR') },
        ],
    },
});