const {test, expect} = require('@playwright/test');


test ('Rahul Shetty Academy Shopping Website practical' , async ({page})=>
{

    //chrome - plugins/cookies
    
    await page.goto("https://rahulshettyacademy.com/client");
    //get the title  - assersion

    const userName = page.locator("#userEmail");
    const passWord = page.locator("#userPassword");

    console.log(await page.title());
    await expect (page).toHaveTitle("Let's Shop")

    await userName.fill("ameenchirayil@gmail.com");
    await passWord.fill("Abcd@1234");

    await page.locator("#login").click();

    await expect (page).toHaveTitle("Let's Shop");

    //waitForLoadState - to wait until all calls are available [this is flacky]
    await page.waitForLoadState('networkidle');


    //waitFor() - to wait until all calls are available , 'first()' - it will wait for first, 'last ()'- it will wait for last
    await page.locator(".card-body b").first().waitFor();
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);

}
);
