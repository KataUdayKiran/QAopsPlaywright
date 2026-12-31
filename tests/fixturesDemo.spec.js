const {customtest} =require('../utils/fixture.js')
const {expect} =require("@playwright/test")

customtest('Fixtures demo', async({authenticatedPage,createOrder,TestData})=>{
await authenticatedPage.goto("https://rahulshettyacademy.com/client/#/dashboard/dash");
await authenticatedPage.locator("button[routerlink*='myorders']").click();
await authenticatedPage.locator("tbody").waitFor();
await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();
console.log(TestData.productName);
}

)