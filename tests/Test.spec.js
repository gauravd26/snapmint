import {test, expect} from '@playwright/test';


test('Demo test', async ({page}) => {
    await page.goto('https://snapmint.com/');
    await page.waitForTimeout(2000);
    await page.locator('//span[contains(text(),"Mobiles")]').click();
    await page.pause();
    // Wait for products
    //const product = page.locator("(//img[@alt='Buy Redmi 15A 5G Amaze Purple 4 GB + 64 GB on EMI'])[2]").first();
    await page.locator("(//img[@alt='Buy Redmi 15A 5G Amaze Purple 4 GB + 64 GB on EMI'])[2]").click();
    await page.waitForTimeout(2000);//await product.waitFor();   // wait until visible
    const radio = page.locator('//input[@id="select_plan"]').nth(2);
    await radio.click();
});


////*[@id="__next"]/main/div/div[2]/div/div[2]/div[2]/div[1]/div[2]/div/div/div[2]/img
