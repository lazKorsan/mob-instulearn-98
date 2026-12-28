import { sharedConfig } from './wdio.shared.conf';

export const config = {
    ...sharedConfig,

    specs: [
        '../src/native/**/*.spec.ts'
    ],

    framework: 'mocha',

    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },

    reporters: [
        'spec',
        ['allure', {
            outputDir: './target/allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: false,
        }]
    ],


};
