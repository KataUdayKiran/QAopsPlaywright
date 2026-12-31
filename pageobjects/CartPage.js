const {test,expect} = require("@playwright/test")

class CartPage{

    constructor(page){
    this.page = page
    this.cartList=page.locator("div li");  
    this.checkout= page.locator("text=Checkout");
    }

  

    async checkProductVisibilityAndCheckout(productName){
       await this.cartList.first().waitFor();
       const bol=await this.page.locator("h3:has-text('"+productName+"')").isVisible();  // has-text actually checks all h3 tags if any h3 has text then that webelement will be returend
       expect(bol).toBeTruthy();
       await this.checkout.click();
    }

}

module.exports={CartPage};

