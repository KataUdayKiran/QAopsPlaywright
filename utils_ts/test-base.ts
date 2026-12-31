import {test as base} from "@playwright/test"

interface TestData{
    email:string,
    password:string,
    productName:string
}

export const customtest=base.extend<{testData:TestData}>(
    {
        testData:{
             email:"uk12345@gmail.com",
   password :"Hello@630",
   productName:"ZARA COAT 3"
        }
    }
)