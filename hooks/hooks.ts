import {
  Before,
  After,
  setDefaultTimeout
} from '@cucumber/cucumber';

import { BrowserManager } from '../utils/BrowserManager';

setDefaultTimeout(60000);

Before(async function () {

    await BrowserManager.launchBrowser();
});

After(async function () {

    await BrowserManager.closeBrowser();
});