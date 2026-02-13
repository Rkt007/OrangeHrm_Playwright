import { expect } from '@playwright/test';

export class MyInfo {

    constructor(page) {
        this.page = page;
        this.info = page.getByText('My Info');
        this.personalDetails = page.locator('.orangehrm-tabs-item.--active');
        this.firstname = page.getByPlaceholder('First Name');
        this.middleName = page.getByPlaceholder('Middle Name');
        this.lastname = page.getByPlaceholder('Last Name');
        this.dob = page.locator('input[placeholder="yyyy-mm-dd"]');
        this.saveButton = page.getByRole('button', { name: 'Save' });
    }

    async updatePersonalDetails() {

        await this.info.click();

        await expect(this.personalDetails).toBeVisible();

        await this.firstname.fill('Rahul');
        await this.middleName.fill('Kumar');
        await this.lastname.fill('Tiwari');
     //   await this.dob.fill('1998-09-08').click();

        await this.saveButton.click();
    }
}
