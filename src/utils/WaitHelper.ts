import { driver } from '@wdio/globals';
import { LoggerHelper } from './LoggerHelper';

export interface WaitForVisibleOptions {
    /** Toplam bekleme süresi (ms). Varsayılan: 30000 */
    timeout?: number;
    /** Her deneme arası bekleme (ms). Varsayılan: 1000 */
    pollInterval?: number;
    /** Loglarda görünecek element adı */
    elementName?: string;
}

export class WaitHelper {
    /**
     * Elementin görünür olmasını bekler.
     * Görünür olduysa true döner, olmadıysa hata fırlatır.
     */
    static async waitForVisible(
        selector: string,
        options: WaitForVisibleOptions = {}
    ): Promise<boolean> {
        const {
            timeout = 30000,
            pollInterval = 1000,
            elementName = selector,
        } = options;

        const maxAttempts = Math.ceil(timeout / pollInterval);
        let isVisible = false;

        for (let i = 0; i < maxAttempts; i++) {
            try {
                const element = await driver.$(selector);

                if ((await element.isExisting()) && (await element.isDisplayed())) {
                    isVisible = true;
                    LoggerHelper.info(
                        `"${elementName}" elementi ${(i + 1) * pollInterval}ms içinde görünür oldu.`
                    );
                    break;
                }
            } catch {
                // Element henüz DOM'da yoksa hata yut, döngü devam etsin
            }

            await driver.pause(pollInterval);
        }

        if (!isVisible) {
            throw new Error(
                `"${elementName}" elementi ${timeout}ms (${maxAttempts} deneme) boyunca görünür olmadı.`
            );
        }

        return true;
    }
}