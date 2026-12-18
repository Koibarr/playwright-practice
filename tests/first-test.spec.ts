import {test} from '@playwright/test'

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
    page.locator('input[placeholder="Email"][nbinput]');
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