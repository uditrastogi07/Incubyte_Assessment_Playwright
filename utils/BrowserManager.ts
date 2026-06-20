import {
chromium,
Browser,
BrowserContext,
Page
} from '@playwright/test';

export class BrowserManager {

private static browser: Browser;
private static context: BrowserContext;
private static page: Page;

static async launchBrowser() {

    console.log('Launching browser...');

    this.browser = await chromium.launch({
        headless: false
    });

    console.log('Browser launched');

    // Video Recording
    this.context = await this.browser.newContext({
        recordVideo: {
            dir: 'videos/'
        }
    });

    console.log('Context created');

    this.page = await this.context.newPage();

    console.log('Page created');

    return this.page;
}

static getPage(): Page {
    return this.page;
}

static async closeBrowser() {

    await this.page.close();

    await this.context.close();

    await this.browser.close();
}

}