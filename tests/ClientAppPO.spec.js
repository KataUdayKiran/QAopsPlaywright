const {test,expect} = require("@playwright/test")
const {LoginPage} = require("../pageobjects/LoginPage.js")
const {DashboardPage} = require("../pageobjects/DashboardPage.js")
const {CartPage} = require("../pageobjects/CartPage.js")
const {OrdersReviewPage} = require("../pageobjects/OrdersReviewPage.js")
const {OrdersHistoryPage} = require("../pageobjects/OrdersHistoryPage.js")
const testData = JSON.parse(JSON.stringify(require("../utils/placeordertestData.json")));
const {customtest} = require("../utils/test-base.js")

for(const data of testData){
test(`@Web Client App login ${data.productName}`,async ({page})=>{    
   
    const loginpage = new LoginPage(page);
    await loginpage.goTo();
    await loginpage.validLogin(data.email,data.password);
 
   const dashboardPage = new DashboardPage(page);
   await dashboardPage.searchProductAndAddToCart(data.productName);
   await dashboardPage.navigateToCart();
   const cartPage = new CartPage(page);
   await cartPage.checkProductVisibilityAndCheckout(data.productName);
   
    const ordersReviewPage = new OrdersReviewPage(page);
    await ordersReviewPage.searchCountryAndSelect("ind","India");
    const orderId = await ordersReviewPage.SubmitAndGetOrderId();
   console.log(orderId);
   await dashboardPage.navigateToOrders();
   const ordersHistoryPage = new OrdersHistoryPage(page);
   await ordersHistoryPage.searchOrderAndSelect(orderId);
   expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();


}
);
}



customtest(`@Web Client App login `,async ({page,testData})=>{    
   
    const loginpage = new LoginPage(page);
    await loginpage.goTo();
    await loginpage.validLogin(testData.email,testData.password);
 
   const dashboardPage = new DashboardPage(page);
   await dashboardPage.searchProductAndAddToCart(testData.productName);
   await dashboardPage.navigateToCart();
   const cartPage = new CartPage(page);
   await cartPage.checkProductVisibilityAndCheckout(testData.productName);
   
    const ordersReviewPage = new OrdersReviewPage(page);
    await ordersReviewPage.searchCountryAndSelect("ind","India");
    const orderId = await ordersReviewPage.SubmitAndGetOrderId();
   console.log(orderId);
   await dashboardPage.navigateToOrders();
   const ordersHistoryPage = new OrdersHistoryPage(page);
   await ordersHistoryPage.searchOrderAndSelect(orderId);
   expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();


}
);