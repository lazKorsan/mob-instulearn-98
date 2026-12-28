// src/pages/BasePage.ts
import { $, driver } from '@wdio/globals';

export class BasePage {
    // Ortak tıklama metodu (önce görünmesini bekler, sonra tıklar)
    async clickElement(selector: string) {
        const el = await $(selector);
        await el.waitForDisplayed({ timeout: 15000 });
        await el.click();
    }

    // Ortak metin yazma metodu
    async typeText(selector: string, text: string) {
        const el = await $(selector);
        await el.waitForDisplayed({ timeout: 15000 });
        await el.setValue(text);
    }

    // Android'de metne kadar ekranı aşağı kaydırma (UiScrollable)
    async scrollToText(text: string) {
        return await $(`android=new UiScrollable(new UiSelector().scrollable(true)).scrollTextIntoView("${text}")`);
    }
}