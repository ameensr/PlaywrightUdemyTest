const {test, expect} = require('@playwright/test');

test ('Browser Context Playwright test' , async ({browser})=>
{

   

    //chrome - plugins/cookies
    const context = await browser.newContext();
    const page = await context.newPage();

     const userName = page.locator("#username");
    //const passWord = page.locator("#password");
    const signIn = page.locator("#signInBtn");
    const cardTitles = page.locator(".card-body a");


    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log (await page.title());

    //css    type  fill
    await userName.fill("rahulshetty");
    await page.locator("#password").fill("Learning@830$3mK2");
    await signIn.click();

    //wait until this locator shown up on the page
    //use console.log is to print
    console.log (await page.locator("[style*='block']").textContent());

    await expect(page.locator("[style*='block']")).toContainText('Incorrect');

    //type - fill => to input elemets in the page
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await signIn.click();

   // Locator to fetch from multiple elemets

   console.log (await cardTitles.first().textContent()); 
   console.log (await cardTitles.nth(1).textContent());   
   // .nth(0) means first, .nth(1) means second elemet

   // to read all cards titles
   const allCardTitles = await cardTitles.allTextContents();
   console.log(allCardTitles);







}
);

test ('UI Controls test' , async ({page})=>
{
 
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const userName = page.locator("#username");
    const passWord = page.locator("#password");
    const signIn = page.locator("#signInBtn");
    const dropDown = page.locator("select.form-control ");
    const documentLink = page.locator("[href*=documents-request]");

    await dropDown.selectOption("consult");
    //await page.pause();
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();

    //assersion
   await expect(page.locator(".radiotextsty").last()).toBeChecked();

    //to print true or false
   console.log (await page.locator(".radiotextsty").last().isChecked());

    await page.locator("#terms").click();
    // await page.locator("#terms").uncheck();    //to uncheck

    await expect(page.locator("#terms").last()).toBeChecked();

    await page.locator("#terms").uncheck();
   expect (await page.locator("#terms").isChecked()).toBeFalsy();

   await expect (documentLink).toHaveAttribute("class" , "blinkingText");

    //await page.pause();

}
);

test.only ('Child windows handling', async ({browser})=>

    {
         const context = await browser.newContext();
         const page = await context.newPage();

         await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
         const documentLink = page.locator("[href*=documents-request]");
         const userName = page.locator("#username");
         

         const [newPage] = await Promise.all(
         [
            context.waitForEvent('page'), //listen for any new pages to open // pending, rejected,fulfilled
         
            documentLink.click() // new page open
        ]
         )

        const text = await  newPage.locator(".red").textContent();
        const arrayText = text.split("@");
        const domain = arrayText[1].split(" ")[0];

         console.log(domain);

         await page.locator("#username").type(domain);
         await page.pause();
         console.log (await page.locator("#username").textContent());












    }



)
