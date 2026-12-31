class DashboardPage{

 constructor(page){
    this.page = page
   this.cardTitle =page.locator(".card-body b");
    this.products = page.locator(".card-body");
    
    }

    async searchProductAndAddToCart(productName){
    await this.cardTitle.first().waitFor();
    const allTitles = await this.cardTitle.allTextContents();
    console.log(allTitles);
    const productsCount = await this.products.count();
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

module.exports ={DashboardPage};