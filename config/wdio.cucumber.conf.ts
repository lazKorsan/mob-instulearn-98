import { sharedConfig } from './wdio.shared.conf';
import fs from 'node:fs';
import path from 'node:path';

const targetDir = path.join(process.cwd(), 'target');
const jsonDir = path.join(targetDir, 'cucumber-json');

// Eski target klasörünü temizle ve hazırla
if (fs.existsSync(targetDir)) {
    fs.rmSync(targetDir, { recursive: true, force: true });
}
fs.mkdirSync(jsonDir, { recursive: true });

export const config = {
    ...sharedConfig,
    specs: ['../src/features/**/*.feature'],
    framework: 'cucumber',

    cucumberOpts: {
        require: ['./src/steps/**/*.ts'],
        format: [`json:${path.join(jsonDir, 'cucumber-report.json')}`],
        backtrace: false,
        requireModule: [],
        dryRun: false,
        failFast: false,
        snippets: true,
        source: true,
        strict: false,
        tagExpression: '',
        timeout: 60000,
        ignoreUndefinedDefinitions: false,
    },
};