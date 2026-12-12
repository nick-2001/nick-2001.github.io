import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { chromium } from 'playwright';
import { preview } from 'vite';

// Render the actual app so crawlers and visitors without JavaScript receive
// the same content. External counters and map services must not block builds.
const site = 'https://nick-2001.github.io';
const pages = JSON.parse(await readFile(new URL('../src/seo/pages.json', import.meta.url)));
const blogs = JSON.parse(await readFile(new URL('../../backend/app/data/blogs_zh.json', import.meta.url)));
const paths = [...pages.map(page => page.path), ...blogs.items.map(post => `/blog/${encodeURIComponent(post.id)}/`)];
const server = await preview({ preview: { host: '127.0.0.1', port: 0, open: false } });
const origin = `http://127.0.0.1:${server.httpServer.address().port}`;
let browser;
const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const save = async (path, html) => {
  const file = resolve('dist', path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
};

try {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH || undefined });
  const context = await browser.newContext({ locale: 'zh-CN', colorScheme: 'light' });
  await context.route('**/*', route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  // Capture all routes before replacing the SPA shell in dist/index.html.
  const rendered = [];
  for (const path of [...paths, '/404.html']) {
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(`${origin}${path}`, { waitUntil: 'networkidle' });
    await page.locator('main[data-page-ready="true"]').waitFor();
    if (errors.length) throw new Error(`${path}: ${errors.join('; ')}`);
    if (path !== '/404.html' && new URL(page.url()).pathname !== path) throw new Error(`Unexpected redirect: ${path} -> ${page.url()}`);
    await page.evaluate(() => {
      document.querySelectorAll('noscript, #busuanzi-script').forEach(element => element.remove());
    });
    const html = await page.content();
    const expected = `${site}${path === '/404.html' ? '/404.html/' : path}`;
    if (await page.locator('link[rel="canonical"]').getAttribute('href') !== expected) throw new Error(`Wrong canonical: ${path}`);
    if (path === '/' && !(await page.locator('main').innerText()).includes('倪城')) throw new Error('Missing homepage content');
    rendered.push([path === '/404.html' ? '404.html' : `${path.slice(1)}index.html`, html]);
    await page.close();
  }
  for (const [path, html] of rendered) await save(path, html);
  // Preserve the previous about and project URLs without listing aliases in sitemap.
  const aliases = [['about/', '/'], ['cheng-page/about/', '/'], ...paths.map(path => [`cheng-page${path}`, path])];
  for (const [alias, path] of aliases) {
    const url = escape(`${site}${path}`);
    await save(`${alias}index.html`, `<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><title>倪城 Cheng Ni</title><link rel="canonical" href="${url}"><meta http-equiv="refresh" content="0;url=${url}"></head><body><a href="${url}">前往倪城的主页</a></body></html>`);
  }
  await save('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(path => `  <url><loc>${escape(site + path)}</loc></url>`).join('\n')}\n</urlset>\n`);
  await save('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
  console.log(`Prerendered ${paths.length} pages, redirects, sitemap and 404 page.`);
} finally {
  await browser?.close();
  await new Promise(resolve => server.httpServer.close(resolve));
}
