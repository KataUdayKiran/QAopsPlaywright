// @ts-check
import { defineConfig, devices } from '@playwright/test';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config =({
  testDir: './tests',

  timeout: 40*1000,
  expect: {
   timeout:5000, //global expect timeouts for all test cases
  },
  reporter: 'html',
  
  use: {
   browserName:'chromium',
   //channel: 'msedge',
    headless: true,
    // actionTimeout: 10000,  //action items timeouts such as click and fill
    // navigationTimeout: 20000 //naviagtion timeout as such as url launch
    screenshot:'on',
    //trace:'on',   //for evry test case traces are tracked
    trace:'retain-on-failure',  //for only failed test case trace will come
  },

 
});

module.exports=config