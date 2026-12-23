import { test as base, type Browser } from '@playwright/test';

export const test = process.env.TESTMU_REMOTE === '1'
  ? base.extend({
    page: async ({ playwright }, use, testInfo) => {
      const username = process.env.LT_USERNAME;
      const accessKey = process.env.LT_ACCESS_KEY;
      if (!username || !accessKey) {
        throw new Error('Set LT_USERNAME and LT_ACCESS_KEY before running TestMu Automation tests.');
      }

      const capabilities = {
        browserName: 'Chrome',
        browserVersion: 'latest',
        'LT:Options': {
          platform: 'Windows 10',
          build: process.env.TESTMU_BUILD_NAME || 'Playwright 101',
          name: testInfo.title,
          user: username,
          accessKey,
          network: true,
          video: true,
          console: true,
        },
      };
      const endpoint = `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify(capabilities))}`;
      let browser: Browser;
      try {
        browser = await playwright.chromium.connect(endpoint);
      } catch {
        throw new Error('TestMu connection failed. Check credentials, network, account access, and browser support.');
      }
      try {
        const context = await browser.newContext({
          baseURL: process.env.PLAYGROUND_URL ?? 'https://www.testmuai.com/selenium-playground/',
          locale: 'en-US',
          viewport: { width: 1440, height: 900 },
        });
        const page = await context.newPage();
        page.setDefaultTimeout(15_000);
        page.setDefaultNavigationTimeout(30_000);
        try {
          await use(page);
        } finally {
          const status = testInfo.status === testInfo.expectedStatus ? 'passed' : 'failed';
          await page.evaluate(() => {}, `lambdatest_action: ${JSON.stringify({
            action: 'setTestStatus',
            arguments: { status, remark: `Playwright test ${status}` },
          })}`);
        }
      } finally {
        await browser.close();
      }
    },
  })
  : base;
