const {test,expect,request} =require('@playwright/test')

let contextNew;
test.beforeAll(async ({browser})=>{
    const context = await browser.newContext();
    const page =await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/");
    console.log(await page.title());
    const username=page.locator("[formcontrolname='userEmail']");
    const password=page.locator("[formcontrolname='userPassword']");
    const submitbtn= page.locator("[name='login']");
   
    await username.fill("uk12345@gmail.com");
    await  password.fill("Hello@630");
    await submitbtn.click();
    // Wait until the network become idle , because once it becomes idle then all elements will be loaded
    await page.waitForLoadState('networkidle');   
    await context.storageState({path:'state.json'});
   contextNew = await browser.newContext({storageState:'state.json'});

})




test('@Web Client App login',async ()=>{
    const email="uk12345@gmail.com";
 
    const page=await contextNew.newPage();
    await page.goto("https://rahulshettyacademy.com/client/");
    
    const cardTitle =page.locator(".card-body b");
    const products = page.locator(".card-body");
    const productName = "ZARA COAT 3";

    // Wait until the network become idle , because once it becomes idle then all elements will be loaded
    await page.waitForLoadState('networkidle');
    // alterenate for network idle , this waits until that parcticular element loaded
    await cardTitle.first().waitFor();
    const allTitles = await cardTitle.allTextContents();
    console.log(allTitles);
    const productsCount = await products.count();
    for(let i=0;i<productsCount;i++){
       if(await products.nth(i).locator("b").textContent()==productName){
         await products.nth(i).locator("text= Add To Cart").click();
         break;
       }
    }
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bol=await page.locator("h3:has-text('ZARA COAT 3')").isVisible();  // has-text actually checks all h3 tags if any h3 has text then that webelement will be returend
    expect(bol).toBeTruthy();
    await page.locator("text=Checkout").click();
    await page.locator("[placeholder*='Select Country']").pressSequentially("Ind",{ delay: 150 }); // pressSequentially enters each string value one by one so dropdown appears
    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const dropdownCount = await dropdown.locator("button").count();
    for(let i=0;i<dropdownCount;i++){
        if(await dropdown.locator("button").nth(i).textContent()==" India"){
           await  dropdown.locator("button").nth(i).click();
            break;
        }
    }
   
await expect(page.locator(".user__name  [type='text']").first()).toHaveText(email);
await page.locator(".action__submit").click();
await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
let orderId = await page.locator(".em-spacer-1 .ng-star-inserted").first().textContent();
// orderId = orderId.split(" ")[1];
// console.log(orderId);    

 await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows =  page.locator("tbody tr");
 
 
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
}
);

