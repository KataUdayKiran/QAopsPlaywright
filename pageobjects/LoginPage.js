

class LoginPage{

    constructor(page){
    this.page = page
    this.username=page.locator("[formcontrolname='userEmail']");
    this.password=page.locator("[formcontrolname='userPassword']");
    this.submitbtn= page.locator("[name='login']");
    }

    async goTo(){
        await this.page.goto("https://rahulshettyacademy.com/client/");
    }

    async validLogin(email,password){
    await this.username.fill(email);
    await  this.password.fill(password);
    await this.submitbtn.click();
    await this.page.waitForLoadState('networkidle');
    }

}

module.exports={LoginPage};

