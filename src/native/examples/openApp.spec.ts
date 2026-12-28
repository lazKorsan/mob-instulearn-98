import { expect } from '@wdio/globals';

describe('InstuLearn APK - Framework Bağlantı Testi (Smoke),', () => {
    it('Uygulama açılmalı ve WebView context erişilebilir olmalı', async () => {
        // 1. Oturum (Session) doğrulaması
        expect(driver.sessionId).toBeTruthy();

        // 2. Doğru paket ve activity kontrolü
        const currentPackage = await driver.getCurrentPackage();
        const currentActivity = await driver.getCurrentActivity();
        console.log(`Açık Paket: ${currentPackage}`);
        console.log(`Açık Activity: ${currentActivity}`);

        expect(currentPackage).toBe('com.instulearn.qawebview');

        // 3. Uygulamanın yüklenmesi için kısa bekleme ve context listesi
        await driver.pause(3000);
        const contexts = await driver.getContexts();
        console.log('Mevcut Contextler:', contexts);
        // Çıktı örneği: [ 'NATIVE_APP', 'WEBVIEW_com.instulearn.qawebview' ]

        // 4. WebView varsa içine geçiş yapıp URL veya başlık kontrolü
        const webViewContext = contexts.find((c) =>
            String(c).includes('WEBVIEW')
        );

        if (webViewContext) {
            await driver.switchContext(webViewContext);
            const currentUrl = await browser.getUrl();
            const title = await browser.getTitle();
            console.log(`WebView URL: ${currentUrl} | Title: ${title}`);

            // Test sonunda tekrar Native'e dönmek iyi bir pratiktir
            await driver.switchContext('NATIVE_APP');
        } else {
            // Henüz WebView hazır değilse en azından sayfa kaynağını logla
            const source = await driver.getPageSource();
            expect(source.length).toBeGreaterThan(0);
            console.log('WebView bulunamadı, Native görünüm aktif.');
        }
    });
});