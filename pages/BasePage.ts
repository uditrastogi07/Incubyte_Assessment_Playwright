import { Page, Locator, expect } from '@playwright/test';

export class BasePage {

    protected page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateTo(url: string) {
        await this.page.goto(url);
    }

    async click(locator: string) {
        await this.page.locator(locator).click();
    }

    async fill(locator: string, value: string) {
        await this.page.locator(locator).fill(value);
    }

    async getText(locator: string): Promise<string> {
        const text = await this.page.locator(locator).textContent();
        return text?.trim() || '';
    }

    async isVisible(locator: string): Promise<boolean> {
        return await this.page.locator(locator).isVisible();
    }

    async waitForElement(locator: string) {
        await this.page.locator(locator).waitFor({
            state: 'visible'
        });
    }

    async getLocator(locator: string): Promise<Locator> {
        return this.page.locator(locator);
    }

    async verifyText(locator: string, expectedText: string) {
        await expect(
            this.page.locator(locator)
        ).toContainText(expectedText);
    }

    async takeScreenshot(fileName: string) {
        await this.page.screenshot({
            path: `screenshots/${fileName}.png`,
            fullPage: true
        });
    }
}