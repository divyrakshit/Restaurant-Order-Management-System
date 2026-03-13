const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  console.log("Navigating to http://localhost:4200/menu...");
  
  // Listen for console events
  page.on('console', msg => console.log('BROWSER CONSOLE:', msg.text()));
  
  // Listen for network requests to see if the API call fails
  page.on('requestfailed', request => {
    console.log('NETWORK ERROR: ' + request.url() + ' - ' + request.failure().errorText);
  });
  
  await page.goto('http://localhost:4200/menu', { waitUntil: 'networkidle' });
  
  // Inject a fetch specifically to catch the error
  console.log("Running manual fetch inside browser...");
  const result = await page.evaluate(async () => {
      try {
          const response = await fetch('http://localhost:5184/api/menuitems');
          if (!response.ok) {
              return `HTTP Error: ${response.status}`;
          }
          const text = await response.text();
          return `Success. Length: ${text.length}`;
      } catch (e) {
          return `Fetch Exception: ${e.message}`;
      }
  });

  console.log("Fetch result:", result);

  await browser.close();
})();
