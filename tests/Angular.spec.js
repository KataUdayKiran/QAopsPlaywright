const {test,expect} = require("@playwright/test")

test('@Web Client App login',async ({page})=>{  
  
    // test level autowait timeots for button, fill etc //
    test.setTimeout(6000);
    page.setDefaultTimeout(9000);
    //test level expect timout
    const softExpect = expect.configure({timeout:9000});
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();  //check can check box or radio button
    await page.getByLabel("Gender").selectOption("Male");
    await page.getByPlaceholder("Password").fill("hnw");
    await page.getByRole("button",{name:'Submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    // by default expect assertions waits upto 5 secs for element -- override time for single step {timeout:10_000} step level
    await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({timeout:10_000});
    await page.getByRole("link",{name:"Shop"}).click();
    await softExpect(page.locator(".my-4").first()).toHaveText("Shop Name");
    // suppose 2 more asserts than we need to configure for each instead of it, we can do it by test level expect timeout
    // global > test> step [ step has more priority]
    //step level timeout for auto wait click
    await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole("button").click({timeout:5000});    
});
