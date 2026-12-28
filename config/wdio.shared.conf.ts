import 'dotenv/config';
import type { Options, Capabilities } from '@wdio/types';
import path from 'node:path';

// ANDROID CAPABILITIES
export const androidCapabilities: Capabilities.RequestedStandaloneCapabilities[] = [
    {
        platformName: 'Android',
        'appium:automationName': 'UiAutomator2',
        'appium:deviceName': process.env.DEVICE_NAME || 'Pixel_Tablet',
        'appium:platformVersion': process.env.PLATFORM_VERSION || '16.0',
        ...(process.env.UDID ? { 'appium:udid': process.env.UDID } : {}),
        // Uygulama emülatörde zaten yüklü ise yorumda kalabilir.
        // Yeni bir cihaza sıfırdan kurulum gerekiyorsa yorumu kaldırın:
        // 'appium:app': path.join(
        //     process.cwd(),
        //     'apps',
        //     'instuLearn.apk'
        // ),
        //'appium:avd': 'Pixel_Tablet',
        //'appium:avdLaunchTimeout': 60000, // Emülatörün açılması için max 60 sn b
        'appium:appPackage': process.env.APP_PACKAGE || 'com.instulearn.qawebview',
        'appium:appActivity': 'com.instulearn.qawebview.MainActivity',
        'appium:noReset': process.env.APPIUM_NO_RESET === 'true',

        'appium:autoGrantPermissions': true,
        'appium:newCommandTimeout': 240,
        'appium:unicodeKeyboard': true,
        'appium:resetKeyboard': true,
    }
];

// SHARED WDIO CONFIGURATION
export const sharedConfig: Partial<Options.Testrunner> & {
    capabilities: Capabilities.RequestedStandaloneCapabilities[];
} = {
    runner: 'local',

    port: Number(process.env.APPIUM_PORT) || 4723,

    maxInstances: 1,

    capabilities: androidCapabilities,

    logLevel: 'info',

    bail: 0,

    waitforTimeout: 15000,

    connectionRetryTimeout: 120000,

    connectionRetryCount: 3,

    services: [
        [
            'appium',
            {
                args: {
                    relaxedSecurity: true
                },
                logPath: './'
            }
        ]
    ],

    reporters: ['spec']
};