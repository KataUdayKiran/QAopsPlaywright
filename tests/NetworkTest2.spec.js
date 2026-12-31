const {test,expect,request} =require('@playwright/test')
const {customtest} = require("../utils/fixture.js")



customtest("Network  response interception",async ({authenticatedPage})=>{

     await authenticatedPage.locator("button[routerlink*='myorders']").click();

 authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*", (route)=>{
  route.continue({url:'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6'})
 })

 await authenticatedPage.locator("button:has-text('View')").first().click();
 await expect(authenticatedPage.getByText("You are not authorize to view this order")).toBeVisible();

})