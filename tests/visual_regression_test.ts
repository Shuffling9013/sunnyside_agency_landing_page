import test from "node:test";
import { Utils } from "./utils.ts";
import { config } from "./baseline_screenshot.ts";

const utils = new Utils();

test.before(() => utils.connectRemoteBrowser());
test.after(() => utils.teardown());

test("visual regression", async () => {
  const mobile: keyof typeof config = "mobile_sm.png";
  const mobileBuff = await utils.makeScreenshot(config[mobile]);
  await utils.matchScreenshot(mobileBuff, mobile);

  const tablet: keyof typeof config = "tablet_sm.png";
  const tabletBuff = await utils.makeScreenshot(config[tablet]);
  await utils.matchScreenshot(tabletBuff, tablet);
});
