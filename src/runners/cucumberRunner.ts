import { execSync } from 'node:child_process';
import path from 'node:path';

import console from 'node:console';

const __dirname = path.dirname(__filename);

// Proje kök dizini: src/runners klasöründen 2 üst dizin
const projectRoot = path.resolve(__dirname, '../../');
const configPath = path.join(projectRoot, 'config', 'wdio.cucumber.conf.ts');

// Çalıştırmak istediğin Cucumber tag'i (Tüm testler için boş bırak: '')
const TAG = '@US004Register';

// Belirli bir feature dosyası çalıştırmak istersen adını yaz (Tümü için boş bırak: '')
const FEATURE_FILE = '';

const tagArg = TAG ? `--cucumberOpts.tagExpression="${TAG}"` : '';
const specArg = FEATURE_FILE ? `--spec ${FEATURE_FILE}` : '';

const command = `npx wdio run "${configPath}" ${specArg} ${tagArg}`.trim();

console.log(`Cucumber Runner Başlatılıyor...\nKomut: ${command}\n`);
execSync(command, { stdio: 'inherit', cwd: projectRoot });