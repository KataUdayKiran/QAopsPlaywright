
import { defineConfig, devices } from '@playwright/test';



/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config =({
  testDir: './tests',
  retries:1,  // execute failed test cases based on num given
  workers:4, // 4 means here 4 test files will be executed parallely but the test cases in that file run sequentialy
  timeout: 40*1000,
  expect: {
   timeout:5000, //global expect timeouts for all test cases
  },
  reporter: 'html',
  //we use projects to store multiple configurations instead of creating separate file for each 
  //npx playwright test tests/ClientAppPo.spec.js --config playwright.config1.js --project=edge to run specific project
  //npx playwright test tests/ClientAppPo.spec.js --config playwright.config1.js , if we remove --project=edge it runs on both browsers
  projects: [
  {
    name:"chrome",
   use: {
   browserName:'chromium',   
    headless: false,  
    screenshot:'on',
    video:'retain-on-failure',
    //trace:'on',   //for evry test case traces are tracked
    trace:'retain-on-failure',  //for only failed test case trace will come
    //viewport:{width:720,height:720}   //changing demensions to check the web responsive ness for mobile screen while shrinking
   // ...devices['iPhone 17 Pro Max'],   //if we give device name based on it changes the dimensions
   //ignoreHttpsErrors:true, // this ignores ssl certification errors and open website
   //permissions:['geolocation'], // this accept any popup asking allow location
  }
  },
  {
    name:"edge",
   use: {
   browserName:'chromium',
   channel: 'msedge',
    headless: false,  
    screenshot:'on',
    //trace:'on',   //for evry test case traces are tracked
    trace:'retain-on-failure',  //for only failed test case trace will come
  }
}

  ]
  
  

 
});

module.exports=config


//npx playwright test tests/ClientAppPO.spec.js --config playwright.config1.js  [ to run customized config file instead of default]