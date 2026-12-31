const {test,expect,request} =require('@playwright/test')
const {customtest} = require("../utils/fixture.js")
const fakePayloadOrders = { data: [], message: "No Orders"};


customtest("Network  response interception",async ({authenticatedPage})=>{

 authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",async (route)=>{
  const response = await route.fetch();
  await route.fulfill({response,json: fakePayloadOrders});
 })
 await authenticatedPage.locator("button[routerlink*='myorders']").click();
 await authenticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
 console.log(await authenticatedPage.locator(".mt-4").textContent());

})