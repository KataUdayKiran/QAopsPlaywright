import {expect, type Page,type Locator} from "@playwright/test";

export class CartPage{

    page:Page;
    cartList:Locator;
    checkout:Locator;

    constructor(page:any){
    this.page = page
    this.cartList=page.locator("div li");  
    this.checkout= page.locator("text=Checkout");
    }

  

    async checkProductVisibilityAndCheckout(productName:string){
       await this.cartList.first().waitFor();
       const bol:boolean=await this.page.locator("h3:has-text('"+productName+"')").isVisible();  // has-text actually checks all h3 tags if any h3 has text then that webelement will be returend
       expect(bol).toBeTruthy();
       await this.checkout.click();
    }

}



