import {type Page,type Locator} from "@playwright/test";

export class LoginPage{
    page:Page;
     username:Locator;
     password:Locator;
     submitbtn:Locator;

    constructor(page:any){
    this.page = page
    this.username=page.locator("[formcontrolname='userEmail']");
    this.password=page.locator("[formcontrolname='userPassword']");
    this.submitbtn= page.locator("[name='login']");
    }

    async goTo(){
        await this.page.goto("https://rahulshettyacademy.com/client/");
    }

    async validLogin(email:string,password:string){
    await this.username.fill(email);
    await  this.password.fill(password);
    await this.submitbtn.click();
    await this.page.waitForLoadState('networkidle');
    }

}


