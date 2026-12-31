const {test,expect} = require("@playwright/test")





// test('@Web Client App login',async ({page})=>{
//     const email="uk12345@gmail.com";
 
//     await page.goto("https://rahulshettyacademy.com/client/");
//     console.log(await page.title());
//     const username=page.locator("[formcontrolname='userEmail']");
//     const password=page.locator("[formcontrolname='userPassword']");
//     const submitbtn= page.locator("[name='login']");
//     const cardTitle =page.locator(".card-body b");
//     const products = page.locator(".card-body");
//     const productName = "ZARA COAT 3";
//     await username.fill(email);
//     await  password.fill("Hello@630");
//     await submitbtn.click();
//     // Wait until the network become idle , because once it becomes idle then all elements will be loaded
//     await page.waitForLoadState('networkidle');
//     // alterenate for network idle , this waits until that parcticular element loaded
//     await cardTitle.first().waitFor();
//     await page.products.filter({hasText:"ZARA COAT 3"}).getByRole("button",{name:" Add To Cart"}).click();    
//     await page.locator("[routerlink*='cart']").click();
//     await page.locator("div li").first().waitFor();
//     const bol=await page.locator("h3:has-text('ZARA COAT 3')").isVisible();  // has-text actually checks all h3 tags if any h3 has text then that webelement will be returend
//     expect(bol).toBeTruthy();
//     await page.locator("text=Checkout").click();
//     await page.locator("[placeholder*='Select Country']").pressSequentially("Ind",{ delay: 150 }); // pressSequentially enters each string value one by one so dropdown appears
//     const dropdown = page.locator(".ta-results");
//     await dropdown.waitFor();
//     const dropdownCount = await dropdown.locator("button").count();
//     for(let i=0;i<dropdownCount;i++){
//         if(await dropdown.locator("button").nth(i).textContent()==" India"){
//            await  dropdown.locator("button").nth(i).click();
//             break;
//         }
//     }
   
// await expect(page.locator(".user__name  [type='text']").first()).toHaveText(email);
// await page.locator(".action__submit").click();
// await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
// let orderId = await page.locator(".em-spacer-1 .ng-star-inserted").first().textContent();
// // orderId = orderId.split(" ")[1];
// // console.log(orderId);    

//  await page.locator("button[routerlink*='myorders']").click();
//    await page.locator("tbody").waitFor();
//    const rows =  page.locator("tbody tr");
 
 
//    for (let i = 0; i < await rows.count(); ++i) {
//       const rowOrderId = await rows.nth(i).locator("th").textContent();
//       if (orderId.includes(rowOrderId)) {
//          await rows.nth(i).locator("button").first().click();
//          break;
//       }
//    }
//    const orderIdDetails = await page.locator(".col-text").textContent();
//    expect(orderId.includes(orderIdDetails)).toBeTruthy();
// }
// );

 
//other simple way of doing
test('@Webst Client App login', async ({ page }) => {
   //js file- Login js, DashboardPage
   const email = "anshika@gmail.com";
   const productName = 'ZARA COAT 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.getByPlaceholder("email@example.com").fill(email);
   await page.getByPlaceholder("enter your passsword").fill("Iamking@000");
   await page.getByRole('button',{name:"Login"}).click();
   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   
   await page.locator(".card-body").filter({hasText:"ZARA COAT 3"})
   .getByRole("button",{name:"Add to Cart"}).click();
 
   await page.getByRole("listitem").getByRole('button',{name:"Cart"}).click();
 
   //await page.pause();
   await page.locator("div li").first().waitFor();
   await expect(page.getByText("ZARA COAT 3")).toBeVisible();
 
   await page.getByRole("button",{name :"Checkout"}).click();
 
   await page.getByPlaceholder("Select Country").pressSequentially("ind");
 
   await page.getByRole("button",{name :"India"}).nth(1).click();
   await page.getByText("PLACE ORDER").click();
 
   await expect(page.getByText("Thankyou for the order.")).toBeVisible();
})
