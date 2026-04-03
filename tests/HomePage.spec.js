import {test,expect} from '@playwright/test';
import { HomePage } from '../Pages/HomePage';


test('Verify that home page load successfully', async ({page}) => {
    const homePage = new HomePage(page);
    await page.goto('https://snapmint.com/');
    await page.pause();
      // Assert page loaded (URL check)
    await expect(page).toHaveURL(/snapmint/);

    await homePage.Search('laptop');
    await homePage.SearchButton.click();
    
});