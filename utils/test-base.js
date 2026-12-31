const base =require("@playwright/test")



exports.customtest=base.test.extend(
    {
        testData:{
             email:"uk12345@gmail.com",
   password :"Hello@630",
   productName:"ZARA COAT 3"
        }
    }
)