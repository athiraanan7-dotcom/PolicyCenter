import { test } from '@playwright/test';

// Login the application

test('Login', async ({ page }) => {

await page.goto('http://172.24.98.25:8480/pc/PolicyCenter.do');
//await page.fill('input[name*="username"]', 'TA1');
const usernameField = page.locator("//div[@id='Login-LoginScreen-LoginDV-1']//input[@name='Login-LoginScreen-LoginDV-username']");
await usernameField.fill('TA1');
//await page.fill('input[type="password"]', 'gw');
const passwordfield = page.locator("//div[@id='Login-LoginScreen-LoginDV-password_Input']//input[@name='Login-LoginScreen-LoginDV-password']");
await passwordfield.fill('gw');
await page.getByRole('button', { name: 'Log In' }).click();

// Click Account tab
const accounttab = page.locator("//div[@id='TabBar-AccountTab']//div[@class='gw-action--expand-button']//div[contains(@class, 'gw-icon--expand')]");
await accounttab.click();
await page.getByRole('menuitem', { name: 'New Account'}).click();
//await page.getByRole('textbox', {name: 'NewAccount-NewAccountScreen-NewAccountSearchDV-GlobalPersonNameInputSet-FirstName'}).fill('Jame');
//await page.getByRole('generic', {name: 'First name'}).fill('Jame');
await page.fill('input[name$="FirstName"]', 'Jame');
await page.fill('input[name$="LastName"]', 'Anderson');
await page.getByRole('link', { name: 'Search' }).click()
await page.getByRole('button', {name: 'Create New Account'}).click()
await page.getByRole('menuitem', { name: 'Person'}).click();
//await page.getByRole('textbox', { name: 'Address 1' }).fill('Bangalore');
await page.fill('input[name$="AddressLine1"]', 'Tower A');
await page.fill('input[name$="City"]', 'Los Angeles');
await page.selectOption('select[name$="State"]', { label: 'California' });
await page.fill('input[name$="PostalCode"]', '91011');
await page.selectOption('select[name$="AddressType"]', { label: 'Billing' });
await page.fill('input[name$="Producer"]', 'ABC');
await page.getByRole('button', {name: 'Update'}).click()
await page.waitForTimeout(5000);
})