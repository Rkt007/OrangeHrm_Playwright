import { expect } from '@playwright/test';

export class HomePage {

    constructor(page) {
        this.page = page;
        this.dashboardMenu = page.locator('.oxd-main-menu-item.active');
        this.dashboardHeader = page.locator('h6:has-text("Dashboard")');
    }

    async verifyDashboardLoaded() {

        await expect(this.dashboardHeader).toBeVisible();
    }
}
