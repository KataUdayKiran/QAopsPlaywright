import {type Page,type Locator} from "@playwright/test";

export class DashboardPage{
     page:Page;
     cardTitle:Locator;
     products:Locator;

 constructor(page:Page){
    this.page = page
   this.cardTitle =page.locator(".card-body b");
    this.products = page.locator(".card-body");
    
    }

    async searchProductAndAddToCart(productName:string){
    await this.cardTitle.first().waitFor();
    const allTitles:string[] = await this.cardTitle.allTextContents();//check
    console.log(allTitles);
    const productsCount:number = await this.products.count();
    for(let i=0;i<productsCount;i++){
       if(await this.products.nth(i).locator("b").textContent()==productName){
         await this.products.nth(i).locator("text= Add To Cart").click();
         break;
       }
    }
    }

    async navigateToCart(){
         await this.page.locator("[routerlink*='cart']").click();
    }

    async navigateToOrders(){
         await this.page.locator("button[routerlink*='myorders']").click();
    }
}

