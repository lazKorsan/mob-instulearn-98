// src/pages/LoginPage.ts
import { $ } from '@wdio/globals';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
    // 1. Accessibility ID ile locate (~ işareti kullanılır)
    get profileTab() {
        return driver.$('~Profile');
    }

    // 2. Android UiSelector ile dinamik/kısmi metin yakalama
    get signInButton() {
        return driver.$('new UiSelector().description("Sign In")');
    }

    // 3. Dinamik parametreli metot (Değişken metinler için)
    getInputByHint(hintText: string) {
        return driver.$(`android=new UiSelector().textContains("${hintText}")`);
    }

    // Sayfa aksiyon metodu
    async login(email: string, password: string) {
        await this.profileTab.click();
        await this.signInButton.click();
        await this.getInputByHint('Email').setValue(email);
        await this.getInputByHint('Password').setValue(password);
    }
}