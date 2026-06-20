import { Page } from '@playwright/test';

export class AccountOverviewPage {

    constructor(private page:Page){}

    async getBalance() {

        const balance =
            await this.page
            .locator(
              '#accountTable tbody tr:first-child td:nth-child(2)'
            )
            .textContent();

        return balance?.trim();
    }
}