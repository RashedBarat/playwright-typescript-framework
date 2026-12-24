import { test, expect } from '../fixtures/pages';
import formData from '../test-data/formData.json';

test.beforeEach(async ({ loginPage, formPage }) => {
    await loginPage.goto();
    await loginPage.login('admin', 'Pass@9211');
    await formPage.openFormPage();
});


test('Fill Form Test', async ({ formPage }) => {


    await expect(formPage.formPageMessage).toBeVisible();
    await formPage.fillForm(formData.fullName, formData.email, formData.password, formData.phone, formData.website, formData.age);
});

test('Choose Primary Role Test', async ({ formPage }) => {

    await expect(formPage.selectTag).toBeVisible();
    await formPage.choosePrimaryRole(formData.role);
    await expect(formPage.primaryRole.locator('option:checked')).toHaveText(formData.role);

});

test('Choose Gender Test', async ({ formPage }) => {

    await formPage.genderOption(formData.gender).check();
    await expect(formPage.genderOption(formData.gender)).toBeChecked();

});

test('User can choose interests', async ({ formPage }) => {

    for (const interest of formData.interests) {

        await formPage.interestOption(interest).check();
        await expect(formPage.interestOption(interest)).toBeChecked();

    }
});

test('user can turn off email notifications', async ({ formPage }) => {

    await expect(formPage.notifications).toBeChecked();
    await formPage.notifications.uncheck({ force: true });
    await expect(formPage.notifications).not.toBeChecked();

});

test('user can upload a resume', async ({ formPage, page }) => {
    await formPage.uploadResume('test-data/resume.pdf');
    await expect(formPage.resume).toHaveValue(/resume\.pdf/);

});


test('user can write a bio', async ({ formPage }) => {
    await formPage.bio.fill(formData.bio);
    await expect(formPage.bio).toHaveValue(formData.bio);


});


test('submitted payload shows all the form data', async ({ formPage }) => {
    
    await formPage.fillForm(formData.fullName, formData.email, formData.password, formData.phone, formData.website, formData.age);
    await formPage.choosePrimaryRole(formData.role);
    await formPage.genderOption(formData.gender).check();
    for (const interest of formData.interests) {
        await formPage.interestOption(interest).check();
    }
    await formPage.notifications.uncheck({ force: true });
    await formPage.uploadResume('test-data/Resume.pdf');
    await formPage.bio.fill(formData.bio);
    await formPage.submitButton.click();

    await expect(formPage.payload).toContainText(formData.email);
    await expect(formPage.payload).toContainText(formData.bio);
    for (const interest of formData.interests) {
        await expect(formPage.payload).toContainText(interest);
    }
});