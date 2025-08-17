import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';


// Locators base
const locators = {
  firstName:'#input-firstname',
  lastName: '#input-lastname',
  email: '#input-email',
  telephone: '#input-telephone',
  password: '#input-password',
  confirmPassword: '#input-confirm',
  subscribeYes: 'input[name="newsletter"][value="1"]',
  subscribeNo: 'input[name="newsletter"][value="0"]',
  privacyPolicy: 'input[name="agree"]',
  continueButton: 'input[type="submit"]',
  alertDanger: '.alert-danger',
  fieldErrors: '.text-danger',
  successMessage: 'h1'
};

// Background
Given('the user navigates to the registration page', async function () {
  await this.page.goTo('https://ecommerce-playground.lambdatest.io/index.php?route=account/register');
});

// Empty form submission
When('the user submits the registration form without filling any fields', async function () {
  await this.page.click(locators.continueButton );
});

Then('validation messages should appear for all required fields', async function () {
  const errors = await this.page.locator(locators.fieldErrors).allTextContents();
  expect(errors.length).toBeGreaterThanOrEqual(6);
});

// Fill form with data
When('the user fills the registration form with the following data:', async function (dataTable) {
  const data = dataTable.rowsHash();

  await this.page.fill(locators.firstName, data['First Name']);
  await this.page.fill(locators.lastName, data['Last Name']);
  await this.page.fill(locators.email, data['E-Mail']);
  await this.page.fill(locators.telephone, data['Telephone']);
  await this.page.fill(locators.password, data['Password']);
  await this.page.fill(locators.confirmPassword, data['Password Confirm']);

  if (data['Subscribe'] === 'Yes') {
    await this.page.check(locators.subscribeYes);
  } else {
    await this.page.check(locators.subscribeNo);
  }
});

// Accept Privacy Policy
When('the user accepts the Privacy Policy', async function () {
  await this.page.check(locators.privacyPolicy);
});

// Submit form
When('the user submits the registration form', async function () {
  await this.page.click(locators.continueButton);
});

// Email format error
Then('an error message should appear indicating an invalid email format', async function () {
  const alert = await this.page.textContent(locators.alertDanger);
  expect(alert).toContain('E-Mail Address does not appear to be valid!');
});

// Password mismatch error
Then('an error message should appear indicating that the password confirmation does not match', async function () {
  const alert = await this.page.textContent(locators.alertDanger);
  expect(alert).toContain('Password confirmation does not match password!');
});

// Privacy Policy error
Then('an error message should appear indicating that the Privacy Policy must be accepted', async function () {
  const alert = await this.page.textContent(locators.alertDanger);
  expect(alert).toContain('Warning: You must agree to the Privacy Policy!');
});

// Successful registration
Then('the account should be created and the success message {string} should be displayed', async function (message: string) {
  const success = await this.page.textContent(locators.successMessage);
  expect(success).toContain(message);
});



