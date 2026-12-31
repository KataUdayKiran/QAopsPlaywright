const {test,expect,request} =require('@playwright/test')

const userpayload = {userEmail: "uk12345@gmail.com", userPassword: "Hello@630"};
const orderdetails=   {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let token;
let orderId;
test.beforeAll(async ()=>{
const apicontext =await request.newContext();
const loginResponse =await apicontext.post("https://rahulshettyacademy.com/api/ecom/auth/login",{data:userpayload});
 expect(loginResponse.ok()).toBeTruthy();
const loginResponseJson = await loginResponse.json();
 token = loginResponseJson.token;
console.log(token);

const orderResponse =await apicontext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",{
    data:orderdetails,
    headers:{
        'Authorization':token,
        'Content-Type': 'application/json'
    },
})

 const orderResponseJson =await orderResponse.json();
orderId=orderResponseJson.orders[0];
console.log(orderId);
})



test('Place the order ',async ({page})=>{

   await  page.addInitScript((value)=>{
        window.localStorage.setItem('token',value);
    },token);

    const email="uk12345@gmail.com";    
    await page.goto("https://rahulshettyacademy.com/client/");
   
    
 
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
   await page.pause();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
}
);

