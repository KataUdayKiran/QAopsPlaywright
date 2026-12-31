const {test,expect} = require('@playwright/test')




test("Popup validation",async ({page})=>{

await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
// await page.goto("https://google.com/");
// await page.goBack();
// await page.goForward();
await expect(page.locator("#displayed-text")).toBeVisible();
await page.locator("#hide-textbox").click();
await expect(page.locator("#displayed-text")).toBeHidden();
//await page.pause();
await page.locator("#confirmbtn").click();
page.on('dialog',dialog=>dialog.accept());  //dismiss to reject alert pop up
await page.locator("#mousehover").hover();
const framePage = page.frameLocator("#courses-iframe");
await framePage.locator("a[href*='lifetime-access']:visible").click();
const subscribers = await framePage.locator(".text h2").textContent();
console.log(subscribers.split(" ")[1]);
}
)

test("Screenshot & Visual confirmation",async ({page})=>{

await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

await expect(page.locator("#displayed-text")).toBeVisible();
await page.locator("#displayed-text").screenshot({path:'partialScreenShot.png'});
await page.locator("#hide-textbox").click();
await page.screenshot({path:'screenshot.png'});
await expect(page.locator("#displayed-text")).toBeHidden();

}
)


test("Visual screenshot confirmation",async ({page})=>{

await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

expect(await page.screenshot()).toMatchSnapshot("landing.png");


}
)


// we can configure test runs under scripts<package.json and run using npm run regression