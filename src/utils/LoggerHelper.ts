import console from 'node:console';
import fs from 'node:fs';
import path from 'node:path';

const COLORS = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    cyan: '\x1b[36m',
    brightCyan: '\x1b[96m',
    brightYellow: '\x1b[93m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    red: '\x1b[31m',
    magenta: '\x1b[35m',
    bgBlue: '\x1b[44m',
    bgCyan: '\x1b[46m',
    black: '\x1b[30m',
    white: '\x1b[37m',
};

export class LoggerHelper {
    // Kök dizinde logs/execution.log yolunu tanımlar
    private static logDir = path.join(process.cwd(), 'logs');
    private static logFilePath = path.join(LoggerHelper.logDir, 'execution.log');

    private static getTimestamp(): string {
        return new Date().toLocaleTimeString('tr-TR', { hour12: false });
    }

    private static getFullDateTime(): string {
        const now = new Date();
        const date = now.toLocaleDateString('tr-TR');
        const time = now.toLocaleTimeString('tr-TR', { hour12: false });
        return `${date} ${time}`;
    }

    /**
     * Dosyaya renk kodları olmadan temiz metin yazar
     */
    private static writeToFile(level: string, message: string): void {
        try {
            if (!fs.existsSync(this.logDir)) {
                fs.mkdirSync(this.logDir, { recursive: true });
            }
            const logLine = `[${this.getFullDateTime()}] [${level.padEnd(5)}] ${message}\n`;
            fs.appendFileSync(this.logFilePath, logLine, 'utf-8');
        } catch (err) {
            console.error('Log dosyasına yazılırken hata oluştu:', err);
        }
    }

    /**
     * Yeni koşum başladığında eski execution.log dosyasını temizlemek istersen
     * Hooks.ts içinde BeforeAll'da çağırabilirsin
     */
    static clearLogFile(): void {
        try {
            if (!fs.existsSync(this.logDir)) {
                fs.mkdirSync(this.logDir, { recursive: true });
            }
            fs.writeFileSync(this.logFilePath, `=== TEST KOŞUMU BAŞLADI: ${this.getFullDateTime()} ===\n`, 'utf-8');
        } catch (err) {
            console.error('Log dosyası sıfırlanırken hata oluştu:', err);
        }
    }

    static step(stepTitle: string): void {
        const time = this.getTimestamp();
        console.log(
            `\n${COLORS.bgBlue}${COLORS.white}${COLORS.bright} ▶ ADIM [${time}] ${COLORS.reset} ${COLORS.brightCyan}${COLORS.bright}${stepTitle}${COLORS.reset}`
        );
        this.writeToFile('STEP', `▶ ${stepTitle}`);
    }

    static info(message: string): void {
        const time = this.getTimestamp();
        // Kalabalıkta hemen seçilmesi için dolgulu etiket + parlak sarı metin
        console.log(
            `${COLORS.bgCyan}${COLORS.black}${COLORS.bright} INFO | ${time} ${COLORS.reset} ${COLORS.brightYellow}${COLORS.bright}➤ ${message}${COLORS.reset}`
        );
        this.writeToFile('INFO', message);
    }

    static success(message: string): void {
        const time = this.getTimestamp();
        console.log(`${COLORS.green}${COLORS.bright}[PASS  | ${time}] ✅ ${message}${COLORS.reset}`);
        this.writeToFile('PASS', `✅ ${message}`);
    }

    static warn(message: string): void {
        const time = this.getTimestamp();
        console.log(`${COLORS.yellow}${COLORS.bright}[WARN  | ${time}] ⚠️  ${message}${COLORS.reset}`);
        this.writeToFile('WARN', `⚠️ ${message}`);
    }

    static error(message: string, err?: unknown): void {
        const time = this.getTimestamp();
        console.log(`${COLORS.red}${COLORS.bright}[FAIL  | ${time}] ❌ ${message}${COLORS.reset}`);
        this.writeToFile('FAIL', `❌ ${message}`);
        if (err) {
            console.error(`${COLORS.red}${err}${COLORS.reset}`);
            this.writeToFile('ERROR', String(err));
        }
    }

    static banner(title: string): void {
        const line = '═'.repeat(title.length + 8);
        console.log(`\n${COLORS.magenta}${COLORS.bright}╔${line}╗`);
        console.log(`║    ${title}    ║`);
        console.log(`╚${line}╝${COLORS.reset}\n`);
        this.writeToFile('START', `=== ${title} ===`);
    }
}