import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname } from 'node:path';
import { chromium } from 'playwright';

// A strict file server: unlike Vite's SPA fallback, missing routes return 404.
const root = resolve('dist');
const server = createServer(async (req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const file = resolve(root, `.${pathname}`, pathname.endsWith('/') ? 'index.html' : '');
  if (!file.startsWith(`${root}/`)) { res.writeHead(403).end(); return; }
  try {
    const body = await readFile(file);
    res.setHeader('Content-Type', { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' }[extname(file)] ?? 'application/octet-stream');
    res.end(body);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(await readFile(resolve(root, '404.html')));
  }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH || undefined });
  const staticContext = await browser.newContext({ javaScriptEnabled: false });
  const sitemap = await readFile(resolve(root, 'sitemap.xml'), 'utf8');
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
  assert(urls.includes('https://nick-2001.github.io/'));
  assert(!urls.some(url => /\/about|\/cheng-page/.test(url)));
  const titles = new Set();
  for (const url of urls) {
    const page = await staticContext.newPage();
    const response = await page.goto(origin + new URL(url).pathname);
    assert.equal(response.status(), 200, url);
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), url);
    assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'), 'index, follow');
    assert((await page.locator('main').innerText()).length > 20, `Empty content: ${url}`);
    assert.equal(await page.locator('main h1').count(), 1);
    const title = await page.title();
    assert(!titles.has(title), `Duplicate title: ${title}`);
    titles.add(title);
    assert(title.includes('倪城'));
    const schema = JSON.parse(await page.locator('#seo-structured-data').textContent());
    assert(schema['@graph'].some(item => item.url === url && item['@type'] !== 'Person' && item['@type'] !== 'WebSite'));
    console.log(`PASS static HTML: ${new URL(url).pathname}`);
    await page.close();
  }
  const context = await browser.newContext();
  await context.route('**/*', route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(origin);
  await page.locator('main[data-page-ready="true"]').waitFor();
  assert.equal(new URL(page.url()).pathname, '/');
  await page.locator('nav a[href="/blog/"]:visible').click();
  await page.waitForFunction(() => document.title.startsWith('博客'));
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://nick-2001.github.io/blog/');
  await page.locator('#blog-search').fill('no-such-article-unique-query');
  await page.getByRole('button', { name: '查看全部文章' }).waitFor();
  assert.equal(await page.locator('.blog-list-item').count(), 0);
  await page.getByRole('button', { name: '查看全部文章' }).click();
  await page.locator('.blog-list-item').first().waitFor();
  await page.locator('main a[href^="/blog/"]').first().click();
  await page.waitForFunction(() => JSON.parse(document.getElementById('seo-structured-data').textContent)['@graph'].some(item => item['@type'] === 'BlogPosting'));
  await page.getByRole('button', { name: 'Toggle language' }).click();
  await page.waitForFunction(() => document.documentElement.lang === 'en');
  await page.getByRole('button', { name: 'Toggle dark mode' }).click();
  await page.waitForFunction(() => document.documentElement.classList.contains('dark'));
  const missing = await page.goto(`${origin}/missing-page/`);
  assert.equal(missing.status(), 404);
  await page.waitForFunction(() => document.querySelector('meta[name="robots"]').content === 'noindex, follow');
  assert.deepEqual(errors, []);
  for (const alias of ['about', 'cheng-page', 'cheng-page/about']) {
    const html = await readFile(resolve(root, alias, 'index.html'), 'utf8');
    assert(html.includes('content="0;url=https://nick-2001.github.io/"'));
  }
  console.log('PASS navigation, metadata updates, language, theme, redirects and real 404.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
