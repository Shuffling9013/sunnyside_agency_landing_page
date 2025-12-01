import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import "dotenv/config";
import pixelmatch from "pixelmatch";
import { chromium, type Browser, type BrowserContextOptions } from "playwright";
import { PNG } from "pngjs";

class Utils {
  #isDebug = process.env.NODE_ENV === "debug";
  #appUrl = process.env.APP_URL;
  #testServerUrl = process.env.TEST_SERVER_URL;
  #capDir = join(import.meta.dirname, "screenshots");
  #browser?: Browser;

  private get browser() {
    if (this.#browser) {
      return this.#browser;
    }
    throw Error("Remote browser not connected");
  }

  async connectRemoteBrowser() {
    this.#browser = await chromium.connect(this.#testServerUrl);
  }

  async teardown() {
    await this.#browser?.close();
  }

  async makeScreenshot(opts: BrowserContextOptions) {
    const context = await this.browser.newContext(opts);

    try {
      const page = await context.newPage();
      await page.goto(this.#appUrl);
      return await page.screenshot({ fullPage: true });
    } finally {
      await context.close();
    }
  }

  async saveScreenshot(filename: string, opts: BrowserContextOptions) {
    const context = await this.browser.newContext(opts);

    try {
      const page = await context.newPage();
      await page.goto(this.#appUrl);
      await page.screenshot({
        path: join(this.#capDir, filename),
        fullPage: true,
      });
    } finally {
      await context.close();
    }
  }

  async matchScreenshot(imgBuff: Buffer, filename: string) {
    const fileBuff = await readFile(join(this.#capDir, filename));
    const img1 = PNG.sync.read(imgBuff);
    const img2 = PNG.sync.read(fileBuff);
    const { width, height } = img1;

    const debugImg = this.#isDebug ? new PNG({ width, height }) : undefined;
    const result = pixelmatch(
      img1.data,
      img2.data,
      debugImg?.data,
      width,
      height,
    );

    if (0 !== result) {
      if (undefined !== debugImg) {
        await writeFile(
          join(this.#capDir, `debug_${filename}`),
          PNG.sync.write(debugImg),
        );
      }

      throw Error(`${filename} not matched`);
    }
  }
}

export { Utils };
