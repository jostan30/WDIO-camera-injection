'use strict';

describe('QR Code Generator - Camera Injection Test', () => {

    it('should load the QR scanner page and inject a QR code video via camera', async () => {
        // Step 1: Navigate to the QR code scanner page
        await browser.url('https://www.the-qrcode-generator.com/scan');

        // Step 2: Verify the page title
        const title = await browser.getTitle();
        expect(title).toContain('Scan QR Codes');

        // Step 3: Dismiss the app download prompt by clicking "Continue on web"
        // Observed: button with text "Continue on web" (class: w-full rounded-lg border...)
        const continueBtn = await $('button=Continue on web');
        await continueBtn.waitForExist({ timeout: 10000 });
        await continueBtn.click();

        // Step 4: Click "Use your webcam to Scan" to activate the camera
        // Observed: button[type="button"] with text "Use your webcam to Scan"
        const webcamBtn = await $('button=Use your webcam to Scan');
        await webcamBtn.waitForExist({ timeout: 10000 });
        await webcamBtn.click();

        // Step 5: Verify the video element appears (camera feed is active)
        // Observed: video element with class "block w-full min-h-80"
        const videoEl = await $('video.block');
        await videoEl.waitForExist({ timeout: 10000 });
        const isVideoPresent = await videoEl.isExisting();
        expect(isVideoPresent).toBe(true);

        // Step 6: Wait for the injected camera feed to be processed
        await browser.pause(5000);

        // Step 7: Mark the BrowserStack session as passed
        await browser.executeScript(
            'browserstack_executor: {"action": "setSessionStatus", "arguments": {"status": "passed", "reason": "Camera injection test completed — QR code video injected into the-qrcode-generator.com scanner"}}',
            []
        );
    });
});