const {test,expect} = require('@playwright/test');

test.describe.configure({mode:"parallel"});  // this makes test cases run parallely based on available workers, 
// if you serial here and suppose 3 tests present 1 test passed 2 test failed then it skips 3 rd test

test('@Web Browser Playwright test',async ({browser})=>{ 

   
    
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

     const username=page.locator("#username");
    const password=page.locator("[type='password']");
    const submitbtn= page.locator("#signInBtn");
    const cardTitle =page.locator(".card-title a");

    console.log(await page.title());
    await username.fill("rahulshetty");
    await  password.fill("Learning@830$3mK2");
    await submitbtn.click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText("Incorrect");
    await username.fill("");
    await username.fill("rahulshettyacademy");
    await submitbtn.click();
    // you can use first and last and for middle elements nth(1),nth(2)
    //console.log(await cardTitle.nth(0).textContent());
    // for one elements it waits automatically for 40 sec but for group elements it doesn't wait automatically because it doesn;t know how many elements present to wait
    const allTitles = await cardTitle.allTextContents();
    console.log(allTitles);
}
);
//if we use test.only it skips all other tests from any file and run only this [1 test/51]
test('Page Playwright test',async ({page})=>{
 
    // This two lines not required if you want to open normal browser without cookies by using page parameter
    // const context = await browser.newContext();
    // const page = await context.newPage();
    await page.goto("https://google.com/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");
}
);

test('Dropdown , UI control Playwright test',async ({page})=>{
 await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
     const username=page.locator("#username");
    const password=page.locator("[type='password']");
    const documentLink= page.locator("[href*='documents-request']");
     await username.fill("rahulshettyacademy");
    await  password.fill("Learning@830$3mK2");
    const dropdown = page.locator("select.form-control");
    await dropdown.selectOption("Consultant");
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
    console.log(await  page.locator(".radiotextsty").last().isChecked());
    expect(page.locator(".radiotextsty").last()).toBeChecked()
    //await page.pause();
    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy();
    await expect(documentLink).toHaveAttribute("class","blinkingText")
}
);

test('Child window handles',async ({browser})=>{
     const context = await browser.newContext();
    const page = await context.newPage();
 await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
 const documentLink= page.locator("[href*='documents-request']");
 const [newPage]=await Promise.all(
    [context.waitForEvent('page'), //listen for any new page pending, rejected, fullfilled
     documentLink.click(),
    ]
 )  // new page open
  
 let text= await newPage.locator(".red").textContent();
 console.log(text);
 let domain =text.split("@")[1].split(" ")[0];
 console.log(domain);
 await page.locator("#username").fill(domain);
console.log(await page.locator("#username").inputValue()) ; //use inputValue for input box text , for others textContent
 }
);