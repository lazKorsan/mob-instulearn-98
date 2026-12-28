import { driver } from '@wdio/globals';
import { LoggerHelper } from './LoggerHelper';

export class ReusableMethods {
    // =========================================================
    // 1. ID BAZLI TIKLAMA METOTLARI (Butonlar İçin)
    // =========================================================

    /**
     * Accessibility ID (~id) ile butona tıklar
     */
    static async clickByAccessibilityId(id: string, timeout = 15000): Promise<void> {
        LoggerHelper.info(`Accessibility ID ile tıklanıyor: [~${id}]`);
        const element = await driver.$(`~${id}`);
        await element.waitForDisplayed({ timeout });
        await element.click();
        LoggerHelper.success(`Tıklandı: [~${id}]`);
    }

    /**
     * Android resource-id ile butona tıklar (Örn: "com.wise.querycart:id/btnSubmit")
     */
    static async clickByResourceId(resourceId: string, timeout = 15000): Promise<void> {
        LoggerHelper.info(`Resource ID ile tıklanıyor: [${resourceId}]`);
        const element = await driver.$(`android=new UiSelector().resourceId("${resourceId}")`);
        await element.waitForDisplayed({ timeout });
        await element.click();
        LoggerHelper.success(`Tıklandı: [${resourceId}]`);
    }

    /**
     * content-desc veya text içeriğine göre tıklanabilir elemente tıklar
     */
    static async clickByDescription(desc: string, index = 0, timeout = 15000): Promise<void> {
        LoggerHelper.info(`Description ile tıklanıyor: ["${desc}" | instance: ${index}]`);
        const element = await driver.$(`android=new UiSelector().description("${desc}").instance(${index})`);
        await element.waitForDisplayed({ timeout });
        await element.click();
        LoggerHelper.success(`Tıklandı: ["${desc}"]`);
    }

    // =========================================================
    // 2. INDEX BAZLI METİN GÖNDERME METOTLARI (Input Kutuları İçin)
    // =========================================================

    /**
     * Ekrandaki N. sıradaki EditText kutusuna (1'den başlar) odaklanır ve metin gönderir
     */
    static async typeByInputIndex(index: number, text: string, hideKeyboardAfter = false): Promise<void> {
        LoggerHelper.info(`${index}. sıradaki input kutusuna değer yazılıyor: "${text}"`);
        const inputElement = await driver.$(`(//android.widget.EditText)[${index}]`);
        await inputElement.waitForDisplayed({ timeout: 15000 });
        await inputElement.click(); // Flutter/Mobile odaklanma garantisi
        await inputElement.clearValue();
        await inputElement.setValue(text);
        LoggerHelper.success(`${index}. input kutusuna "${text}" yazıldı.`);

        if (hideKeyboardAfter) {
            await this.safeHideKeyboard();
        }
    }

    /**
     * Üstündeki etikete (content-desc) göre hemen altındaki EditText kutusuna değer yazar
     */
    static async typeByLabel(labelDesc: string, text: string): Promise<void> {
        LoggerHelper.info(`"${labelDesc}" etiketli kutuya değer yazılıyor: "${text}"`);
        const inputElement = await driver.$(
            `//android.view.View[@content-desc="${labelDesc}"]/following-sibling::android.widget.EditText[1]`
        );
        await inputElement.waitForDisplayed({ timeout: 15000 });
        await inputElement.click();
        await inputElement.setValue(text);
        LoggerHelper.success(`"${labelDesc}" alanına "${text}" yazıldı.`);
    }

    // =========================================================
    // 3. KAYDIRMA (SCROLL) VE KLAVYE YÖNETİMİ
    // =========================================================

    /**
     * Ekranda belirtilen metni görene kadar aşağı kaydırır
     */
    static async scrollToText(text: string): Promise<void> {
        LoggerHelper.info(`"${text}" metnine kadar ekran kaydırılıyor...`);
        await driver.$(
            `android=new UiScrollable(new UiSelector().scrollable(true)).scrollTextIntoView("${text}")`
        );
        LoggerHelper.success(`"${text}" görünür hale getirildi.`);
    }

    /**
     * Ekranda belirtilen content-desc değerini görene kadar aşağı kaydırır
     */
    static async scrollToDescription(desc: string): Promise<void> {
        LoggerHelper.info(`"${desc}" açıklamasına kadar ekran kaydırılıyor...`);
        await driver.$(
            `android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().descriptionContains("${desc}"))`
        );
        LoggerHelper.success(`"${desc}" görünür hale getirildi.`);
    }

    /**
     * Klavye açıksa güvenli şekilde kapatır, kapalıysa hata fırlatmaz
     */
    static async safeHideKeyboard(): Promise<void> {
        try {
            await driver.hideKeyboard();
            LoggerHelper.info('Klavye kapatıldı.');
        } catch {
            // Klavye zaten kapalıysa sessizce geç
        }
    }

    // =========================================================
    // 4. DOĞRULAMA (ASSERTION) VE BEKLEME METOTLARI
    // =========================================================

    /**
     * Elementin ekranda görünür olduğunu doğrular
     */
    static async verifyElementDisplayed(selector: string, elementName: string, timeout = 15000): Promise<void> {
        LoggerHelper.info(`Görünürlük kontrol ediliyor: ${elementName}`);
        const el = await driver.$(selector);
        await el.waitForDisplayed({ timeout });
        const isVisible = await el.isDisplayed();
        if (!isVisible) {
            LoggerHelper.error(`${elementName} ekranda görünmedi!`);
            throw new Error(`${elementName} ekranda bulunamadı: ${selector}`);
        }
        LoggerHelper.success(`${elementName} ekranda doğrulandı.`);
    }

    /**
     * Android Toast / Snackbar uyarı mesajını yakalar ve metnini döner
     */
    static async getToastMessage(timeout = 5000): Promise<string> {
        const toast = await driver.$('//android.widget.Toast[1]');
        await toast.waitForExist({ timeout });
        const message = await toast.getText();
        LoggerHelper.info(`Yakalanan Toast mesajı: "${message}"`);
        return message;
    }

    static async pause(ms: number): Promise<void> {
        LoggerHelper.info(`${ms} ms bekleniyor...`);
        await driver.pause(ms);
    }

    // =========================================================
    // 5. DİNAMİK TEST VERİSİ ÜRETİCİLER
    // =========================================================

    /**
     * İki kez tekrarlanan 6 haneli dinamik telefon numarası üretir (Örn: "487487")
     */
    static generateRepeatedPhoneNumber(min = 111, max = 999): string {
        const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
        const phone = `${randomNum}${randomNum}`;
        LoggerHelper.info(`Üretilen dinamik telefon numarası: ${phone}`);
        return phone;
    }

    /**
     * Rastgele benzersiz e-posta adresi üretir
     */
    static generateRandomEmail(prefix = 'student'): string {
        const randomId = Math.floor(10000 + Math.random() * 90000);
        const email = `${prefix}${randomId}@instuLearn.com`;
        LoggerHelper.info(`Üretilen dinamik e-posta: ${email}`);
        return email;
    }

    // Pozitif (örn. 25): aşağıdan yukarı %25 kaydırır (sayfada aşağı iner)
// Negatif (örn. -35): yukarıdan aşağı %35 kaydırır (sayfada yukarı çıkar)
    async swipeUp(percent = 35, duration = 600, repeat = 1) {
        const { width, height } = await driver.getWindowSize();

        // 0'dan farklı bir değer gelmezse işlem yapma
        if (percent === 0) return;

        const distanceRatio = Math.min(Math.abs(percent), 70) / 100; // Ekran dışına taşmayı engeller
        const startX = Math.floor(width / 2);

        let startY: number;
        let endY: number;

        if (percent > 0) {
            // Pozitif: parmak alttan (%70) yukarıya kayar
            startY = Math.floor(height * 0.70);
            endY = Math.floor(height * (0.70 - distanceRatio));
        } else {
            // Negatif: parmak üstten (%30) aşağıya kayar
            startY = Math.floor(height * 0.30);
            endY = Math.floor(height * (0.30 + distanceRatio));
        }

        for (let i = 0; i < repeat; i++) {
            await driver.action('pointer')
                .move({ x: startX, y: startY })
                .down()
                .move({ x: startX, y: endY, duration })
                .up()
                .perform();

            await driver.pause(400);
        }
    }

    async tapAt(x: number, y: number) {
        await driver.action('pointer')
            .move({ x, y })
            .down()
            .up()
            .perform();
    }

    async tapByBounds(bounds: string, pressMs = 100) {
        const { x1, y1, x2, y2 } = parseBounds(bounds);
        const x = Math.floor((x1 + x2) / 2);
        const y = Math.floor((y1 + y2) / 2);

        await driver.action('pointer')
            .move({ x, y })
            .down()
            .pause(pressMs)
            .up()
            .perform();
    }

    async  hideKeyboardIfShown(): Promise<void> {
        try {
            const isShown = await driver.execute('mobile: isKeyboardShown');
            if (isShown) {
                await driver.execute('mobile: hideKeyboard');
            }
        } catch {
            // Klavye durumu alınamadıysa sessizce devam et
        }
    }







}

function parseBounds(bounds: string): { x1: number; y1: number; x2: number; y2: number } {
    const match = bounds.match(/\[(\d+),(\d+)\]\[(\d+),(\d+)\]/);
    if (!match) {
        throw new Error(`Geçersiz bounds formatı: ${bounds}`);
    }
    const [, x1, y1, x2, y2] = match.map(Number);
    return { x1, y1, x2, y2 };
}


export async function VerifyUploadApp(waitTime: number) {

    const waitSeconds = waitTime;
    const targetElementName = 'Transform Your Future with InstuLearn...';
    const selector = '//android.widget.TextView[@text="Transform Your Future with InstuLearn..."]';

    let isVisible = false;

    for (let i = 0; i < waitSeconds; i++) {
        try {
            const targetElement = await driver.$(selector);

            // Element DOM'da var mı ve görünür mü?
            if (await targetElement.isExisting() && await targetElement.isDisplayed()) {
                isVisible = true;
                LoggerHelper.info(`"${targetElementName}" elementi ${i + 1}. saniyede görünür oldu.`);
                break;
            }
        } catch (error) {
            // Element henüz yoksa hata yut, döngü devam etsin
            LoggerHelper.info(`Deneme ${i + 1}: element henüz bulunamadı.`);
        }

        await driver.pause(1000);
    }

    if (!isVisible) {
        throw new Error(`"${targetElementName}" elementi ${waitSeconds} saniye boyunca görünür olmadı.`);
    }

    LoggerHelper.info('Instructor kaydı başarılı, hedef element doğrulandı.');



}

export async function waitForElementVisible(
    page: any, // instuPage sınıfının tipini (örn: InstuPage) yazabilirsin
    targetElementName: string,
    waitSeconds: number = 24
) {
    for (let i = 0; i < waitSeconds; i++) {
        const targetElement = await page.getElement(targetElementName);

        if (await targetElement.isDisplayed()) {
            return targetElement; // Görünür olduğu an elementi döndürür ve döngü biter
        }

        await browser.pause(1000); // Her döngüde 1 saniye bekle
    }

    throw new Error(`${targetElementName} elementi ${waitSeconds} saniye boyunca görünür olmadı.`);
}

export const methods = new ReusableMethods();