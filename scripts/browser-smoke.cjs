const { chromium } = require("playwright");
(async () => {
 const browser = await chromium.launch({headless:true});
 try {
  for (const width of [360,768,1440]) {
   const page = await browser.newPage({viewport:{width,height:900}});
   for (const route of ["/","/inscription","/cv/creer"]) {
    const response = await page.goto("http://127.0.0.1:3000"+route);
    if (!response || !response.ok()) throw Error(route+" HTTP failure");
    await page.locator("h1").first().waitFor({state:"visible"});
    const overflow = await page.evaluate(()=>document.documentElement.scrollWidth > innerWidth+2);
    if (overflow) throw Error(route+" horizontal overflow at "+width);
   }
   await page.close();
  }
 } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});
