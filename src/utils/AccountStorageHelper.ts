import * as fs from 'node:fs';
import * as path from 'node:path';
import { LoggerHelper } from './LoggerHelper';

export class AccountStorageHelper {
    private static storageDir = path.resolve(process.cwd(), 'Documents', 'accountInfo');
    private static phoneFilePath = path.join(AccountStorageHelper.storageDir, 'registered_phone_accounts.txt');
    private static emailFilePath = path.join(AccountStorageHelper.storageDir, 'registered_email_accounts.txt');

    private static ensureDirectoryExists(): void {
        if (!fs.existsSync(this.storageDir)) {
            fs.mkdirSync(this.storageDir, { recursive: true });
        }
    }

    private static getTimestamp(): string {
        const now = new Date();
        return `${now.toLocaleDateString('tr-TR')} ${now.toLocaleTimeString('tr-TR', { hour12: false })}`;
    }

    /**
     * Telefon numarası ile oluşturulan hesabı kaydeder: (İsim | Telefon | Şifre)
     */
    public static savePhoneAccount(name: string, phoneNumber: string, password: string): void {
        try {
            this.ensureDirectoryExists();

            const logEntry = `[${this.getTimestamp()}] Name: ${name || 'N/A'} | Phone: ${phoneNumber} | Password: ${password}\n`;
            fs.appendFileSync(this.phoneFilePath, logEntry, 'utf8');

            LoggerHelper.success(`Telefon hesabı kaydedildi (Documents/accountInfo): ${name} - ${phoneNumber}`);
        } catch (error) {
            LoggerHelper.error('Telefon hesabı kaydedilirken hata oluştu!', error);
        }
    }

    /**
     * E-posta ile oluşturulan hesabı kaydeder: (İsim | E-posta | Şifre)
     */
    public static saveEmailAccount(name: string, email: string, password: string): void {
        try {
            this.ensureDirectoryExists();

            const logEntry = `[${this.getTimestamp()}] Name: ${name || 'N/A'} | Email: ${email} | Password: ${password}\n`;
            fs.appendFileSync(this.emailFilePath, logEntry, 'utf8');

            LoggerHelper.success(`E-posta hesabı kaydedildi (Documents/accountInfo): ${name} - ${email}`);
        } catch (error) {
            LoggerHelper.error('E-posta hesabı kaydedilirken hata oluştu!', error);
        }
    }
}