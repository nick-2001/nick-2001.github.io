import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { preview } from 'vite';
import { readFile } from 'node:fs/promises';
const routes = JSON.parse(await readFile(new URL('../src/seo/pages.json', import.meta.url))).map(page => page.path);
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } });
const origin = `http://127.0.0.1:${server.httpServer.address().port}`;
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH || undefined });
  for (const language of ['zh', 'en']) {
    const context = await browser.newContext();
    await context.addInitScript(language => localStorage.setItem('language', language), language);
    await context.route('**/*', route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
    const page = await context.newPage();
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const route of routes) {
        await page.goto(origin + route, { waitUntil: 'networkidle' });
        await page.locator('main[data-page-ready="true"]').waitFor();
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
        assert(!overflow, `${language} ${width}px ${route}: horizontal overflow`);
        if (route === '/mentor/') {
          assert.equal(await page.locator('h1').innerText(), language === 'zh' ? '导师' : 'Mentor');
        }
      }
      if (width < 768) {
        await page.locator('summary').click();
        const mentorLink = page.locator('details a[href="/mentor/"]');
        assert(await mentorLink.isVisible());
        assert.equal(await mentorLink.innerText(), language === 'zh' ? '导师' : 'Mentor');
        await mentorLink.click();
        await page.waitForURL('**/mentor/');
        assert.equal(await page.locator('details').getAttribute('open'), null);
        await page.getByRole('button', { name: 'Toggle language' }).click();
        await page.waitForFunction(expected => document.querySelector('h1').textContent === expected, language === 'zh' ? 'Mentor' : '导师');
        await page.getByRole('button', { name: 'Toggle language' }).click();
      }
      console.log(`PASS ${language}, ${width}px: all pages, navigation and translated mentor heading`);
    }
    await context.close();
  }
} finally {
  await browser?.close();
  await new Promise(resolve => server.httpServer.close(resolve));
}
