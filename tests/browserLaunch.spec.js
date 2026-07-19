import { webkit, chromium, test } from '@playwright/test';
test('Launch Edge and Webkit browsers', async () => {


const browser = await chromium.launch({channel :"msedge", headless : false}); 
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://www.redbus.in/");

console.log(await page.url());
console.log(await page.title());

const browser1 = await webkit.launch({ headless : false});
const context1 = (await browser1.newContext());
const page1 = await context1.newPage();
await page1.goto("https://www.flipkart.com/");

console.log(await page1.url());
console.log(await page1.title());
});