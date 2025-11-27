import { join } from "node:path";
import "dotenv/config";
import { devices, chromium, type BrowserContextOptions } from "playwright";

const appUrl = process.env.APP_URL;
const testServerUrl = process.env.TEST_SERVER_URL;

const browser = await chromium.connect(testServerUrl);

async function makeScreenshot(name: string, opts: BrowserContextOptions) {
  const context = await browser.newContext(opts);

  try {
    const page = await context.newPage();
    await page.goto(appUrl);
    await page.screenshot({
      path: join(import.meta.dirname, "screenshots", name),
    });
  } finally {
    await context.close();
  }
}

await Promise.all([
  makeScreenshot("mobile_sm.png", devices["iPhone SE"]),
  makeScreenshot("mobile_lg.png", devices["iPhone XR"]),
  makeScreenshot("tablet_sm.png", devices["iPad Mini"]),
  makeScreenshot("tablet_lg.png", devices["iPad Pro 11"]),
]);

await browser.close();
