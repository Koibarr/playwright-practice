
import {test, expect} from '@playwright/test'

test.beforeEach(async ({page}) => {
    await page.goto('https://playground.bondaracademy.com/')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
})

/*
test.describe('suite 1', () => {
    test.beforeEach(async ({page}) => {
        await page.getByText('Forms').click()
    })

    test('this is a first test', async ({page}) => {
        await page.getByText('Form Layouts').click()
    })

    test('this is a first test to datepicker', async ({page}) => {
        await page.getByText('Datepicker').click()
    })
})

test.describe('suite 2', () => {
    test.beforeEach(async ({page}) => {
        await page.getByText('Charts').click()
    })
/*
    test('this is a first test', async ({page}) => {
        await page.getByText('Form Layouts').click()
    })

    test('this is a first test to datepicker', async ({page}) => {
        await page.getByText('Datepicker').click()
    })
*/
//})

test('locator syntax rule', async({page}) => {
    //Tag Name
    page.locator('input');
    //ID
    page.locator('#inputEmail1');
    //Class Name
    page.locator('.shape-rectangle');
    //Attribute
    page.locator('[placeholder="Email"]');
    //class value full
    page.locator('[class="input-class input-class-active status-basic"]');
    //combine selector
    page.locator('input[placeholder="Email"][nb-input]');
    //xpath (not recommended)
    page.locator('//*[@id="Email1"]');
    //partial text match
    page.locator(':text("Using")');
    //exact text match
    page.locator(':text-is("Using the grid")');
})

test('User facing/visible locators', async({page}) => {
    await page.getByRole('button', {name: "Sign in"}).first().click();
    await page.getByRole('textbox', {name: "Email"}).first().click();

    await page.getByLabel('Email').first().click();

    await page.getByPlaceholder('Jane Doe').click();

    await page.getByText('Using the grid').click();

    await page.getByTestId('inputEmail1').fill('test@test.com');

    await page.getByTitle('IoT Dashboard').click();
})

test('locating child elements', async({page}) => {
    await page.locator('nb-card').locator('nb-radio-group').locator(':text-is("Option 1")').click();
    await page.locator('nb-card nb-radio-group :text-is("Option 2")').click();

    await page.locator('nb-card').getByRole('button', {name: "Sign in"}).first().click();

    await page.locator('nb-card').nth(3).getByRole('button').click();
})

test('locating parent elements', async({page}) => {
    await page.locator('nb-card', {hasText: "Using the Grid"}).getByRole('button').click();
    await page.locator('nb-card', {has: page.locator('#inputEmail1')}).getByRole('button').click();

    await page.locator('nb-card').filter({hasText: "Using the Grid"}).getByRole('button').click();

    await page.locator('nb-card')
        .filter({has: page.locator('nb-checkbox')})
        .filter({hasText: "Sign in"})
        .getByLabel('Email')
        .fill('test@test.com');

    await page.getByText('Using the Grid').locator('...').getByRole('button').click();
})


test('Reusing the locators', async({page}) => {
    //await page.locator('nb-card').filter({hasText: "Basic form"}).getByLabel('Email').fill('test@test.com');
    //await page.locator('nb-card').filter({hasText: "Basic form"}).getByLabel('Password').fill('Playwright');
    //await page.locator('nb-card').filter({hasText: "Basic form"}).locator('nb-checkbox').click();
    //await page.locator('nb-card').filter({hasText: "Basic form"}).getByRole('button').click();
    
    //create a reusable locator for the basic form to clean up the code
    const basicFormSection = page.locator('nb-card').filter({hasText: "Basic form"});
    const emailInputField = basicFormSection.getByLabel('Email');

    await emailInputField.fill('test@test.com');
    await basicFormSection.getByLabel('Password').fill('Playwright');
    await basicFormSection.locator('nb-checkbox').click();
    await basicFormSection.getByRole('button').click();

    await expect(emailInputField).toHaveValue('test@test.com');
})

test('extracting values', async({page}) => {
    // single test value
    const basicForm = page.locator('nb-card').filter({hasText: "Basic form"});
    const buttonText = await basicForm.locator('button').textContent();
    expect(buttonText).toEqual('Submit');

    // all text values
    const allRadioButtonsLabels = await page.locator('nb-radio').allTextContents();
    expect(allRadioButtonsLabels).toContain('Option 1');

    // Input Value
    const emailField = basicForm.getByRole('textbox', {name: "Email"});
    await emailField.fill('test@example.com');
    const emailValue = await emailField.inputValue();
    expect(emailValue).toEqual('test@example.com');
})