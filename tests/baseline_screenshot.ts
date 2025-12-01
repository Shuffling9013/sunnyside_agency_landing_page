import { devices } from "playwright";
import { Utils } from "./utils.ts";

const config = {
  "mobile_sm.png": devices["iPhone SE"],
  "mobile_lg.png": devices["iPhone XR"],
  "tablet_sm.png": devices["iPad Mini"],
  "tablet_lg.png": devices["iPad Pro 11"],
};

if (import.meta.main) {
  const utils = new Utils();

  await utils.connectRemoteBrowser();
  await Promise.all(
    Object.entries(config).map((it) => utils.saveScreenshot(...it)),
  );
  await utils.teardown();
}

export { config };
