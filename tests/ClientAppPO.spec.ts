import {test, expect} from "@playwright/test"
import {LoginPage} from "../pageobjects_ts/LoginPage"
import {DashboardPage} from "../pageobjects_ts/DashboardPage"
import {CartPage} from "../pageobjects_ts/CartPage"
import {OrdersReviewPage} from "../pageobjects_ts/OrdersReviewPage"
import {OrdersHistoryPage} from "../pageobjects_ts/OrdersHistoryPage"
import {customtest} from "../utils_ts/test-base"

const testData = JSON.parse(JSON.stringify(require("../utils_ts/placeordertestData.json")));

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
    const orderId:any = await ordersReviewPage.SubmitAndGetOrderId();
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
    const orderId:any = await ordersReviewPage.SubmitAndGetOrderId();
   console.log(orderId);
   await dashboardPage.navigateToOrders();
   const ordersHistoryPage = new OrdersHistoryPage(page);
   await ordersHistoryPage.searchOrderAndSelect(orderId);
   expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();


}
);