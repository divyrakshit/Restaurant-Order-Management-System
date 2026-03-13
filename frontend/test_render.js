const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  console.log("Navigating to http://localhost:4200/menu...");
  await page.goto('http://localhost:4200/menu', { waitUntil: 'networkidle' });
  
  // Wait a moment for any API calls to finish and Angular to render
  await page.waitForTimeout(2000);
  
  // Check the DOM
  const html = await page.content();
  console.log("----------------- DOM -----------------");
  console.log(html.substring(0, 1500));
  console.log("...");
  
  // Check specifically for menu cards
  const cards = await page.$$('.menu-card');
  console.log(`Found ${cards.length} menu cards rendered.`);
  
  // Dump text content of the page
  const textContent = await page.$eval('app-root', el => el.innerText);
  console.log("----------------- PAGE TEXT -----------------");
  console.log(textContent);

  await browser.close();
})();
