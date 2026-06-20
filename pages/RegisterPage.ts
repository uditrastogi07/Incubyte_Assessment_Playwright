import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class RegisterPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    async register(user: any) {

        await this.fill(
            '#customer\\.firstName',
            user.firstName
        );

        await this.fill(
            '#customer\\.lastName',
            user.lastName
        );

        await this.fill(
            '#customer\\.address\\.street',
            user.street
        );

        await this.fill(
            '#customer\\.address\\.city',
            user.city
        );

        await this.fill(
            '#customer\\.address\\.state',
            user.state
        );

        await this.fill(
            '#customer\\.address\\.zipCode',
            user.zipCode
        );

        await this.fill(
            '#customer\\.phoneNumber',
            user.phone
        );

        await this.fill(
            '#customer\\.ssn',
            user.ssn
        );

        await this.fill(
            '#customer\\.username',
            user.username
        );

        await this.fill(
            '#customer\\.password',
            user.password
        );

        await this.fill(
            '#repeatedPassword',
            user.password
        );

        await this.click(
            'input[value="Register"]'
        );
    }
}