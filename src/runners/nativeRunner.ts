import { execSync } from 'node:child_process';
import path from 'node:path';

import console from 'node:console';

const __dirname = path.dirname(__filename);

// Proje kök dizini: src/runners klasöründen 2 üst dizin
const projectRoot = path.resolve(__dirname, '../../');
const configPath = path.join(projectRoot, 'config', 'wdio.native.conf.ts');

// Test başlığında (describe veya it) geçen tag veya kelime (Tümü için boş bırak: '')
// todo
const TAG = '@apkVeri';

// Belirli bir spec dosyası çalıştırmak istersen adını yaz (Tümü için boş bırak: '')
const SPEC_FILE = '';

const grepArg = TAG ? `--mochaOpts.grep="${TAG}"` : '';
const specArg = SPEC_FILE ? `--spec ${SPEC_FILE}` : '';

const command = `npx wdio run "${configPath}" ${specArg} ${grepArg}`.trim();

console.log(`Native Runner Başlatılıyor...\nKomut: ${command}\n`);
execSync(command, { stdio: 'inherit', cwd: projectRoot });