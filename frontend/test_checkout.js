const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  console.log("Navigating to http://localhost:4200/menu...");
  await page.goto('http://localhost:4200/menu', { waitUntil: 'networkidle' });
  
  // Wait a moment for any API calls to finish and Angular to render
  await page.waitForTimeout(2000);
  
  console.log("Adding items to cart...");
  // Check specifically for menu cards
  const addButtons = await page.$$('.add-btn');
  console.log(`Found ${addButtons.length} 'Add to Order' buttons rendered.`);
  
  if (addButtons.length > 0) {
     // Handle alert popup
     page.on('dialog', dialog => {
        console.log('Dialog message:', dialog.message());
        dialog.accept();
     });

     await addButtons[0].click();
     await addButtons[1].click();
  } else {
     console.log("No items found to add.");
  }

  console.log("Navigating to http://localhost:4200/order...");
  await page.goto('http://localhost:4200/order', { waitUntil: 'networkidle' });
  
  await page.waitForTimeout(1000);

  console.log("Filling checkout form...");
  await page.fill('input#name', 'Test Customer');
  await page.fill('input#email', 'test@example.com');
  
  console.log("Placing order...");
  try {
     await page.click('button.btn-place-order', { timeout: 3000 });
     await page.waitForTimeout(2000);
  } catch(err) {
     console.log("Click failed:", err.message);
  }

  // Dump html content of the page
  const htmlContent = await page.$eval('app-root', el => el.innerHTML);
  console.log("----------------- FINAL PAGE HTML -----------------");
  console.log(htmlContent);

  await browser.close();
})();
