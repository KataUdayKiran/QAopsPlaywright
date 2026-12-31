const {test,expect,request} =require('@playwright/test')
const {customtest} = require("../utils/fixture.js")


customtest('Place the order ',async ({page,createOrder})=>{

   await  page.addInitScript((value)=>{
        window.localStorage.setItem('token',value);
    },createOrder.token);

    const email="uk12345@gmail.com";    
    await page.goto("https://rahulshettyacademy.com/client/");

 await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();

   const rows =  page.locator("tbody tr");
   await rows.filter({hasText:createOrder.orderId}).getByRole("button",{name:'View'}).click();
 
  
   const orderIdDetails = await page.locator(".col-text").textContent();
   
   expect(createOrder.orderId.includes(orderIdDetails)).toBeTruthy();
}
);

