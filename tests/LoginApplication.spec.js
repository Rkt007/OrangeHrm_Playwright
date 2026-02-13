import { test, expect } from '@playwright/test';
import { LoginHR } from '../Pages/LoginHR';
import { HomePage } from '../Pages/HomePage';
import { MyInfo} from '../Pages/MyInfo';

test('Login to OrangeHRM and verify dashboard and fill the details', async ({ page }) => {

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  const loginPage = new LoginHR(page);
  await loginPage.LoginToApplication();

  const homePage = new HomePage(page);
  await homePage.verifyDashboardLoaded();

  const FillInfo = new MyInfo(page);
  await FillInfo.updatePersonalDetails() ;

 // await expect(page).toHaveURL(/dashboard/);
});
