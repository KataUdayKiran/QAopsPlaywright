const base=require("@playwright/test")
const {request} =require('@playwright/test')

const userpayload = {userEmail: "uk12345@gmail.com", userPassword: "Hello@630"};
const orderdetails=   {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let token;
let orderId;

 exports.customtest =base.test.extend( 
    
    {authenticatedPage: async ({browser},use)=>{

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
    await page.waitForLoadState('networkidle');   
    await use(page);
     // tier down after returning page
    await context.close();
}
, createOrder: async({},use)=>{
    const apicontext =await request.newContext();
    const loginResponse =await apicontext.post("https://rahulshettyacademy.com/api/ecom/auth/login",{data:userpayload});
    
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
    await use({orderId,token});
    console.log(orderId);
   

    },
    TestData: {
     productName:"Zara",
     username:"uday",
     password:"kuk"
    }
}

)