import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

async function prerender() {
  const templatePath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf-8');

  const ssrEntry = fs.existsSync(path.join(ssrDir, 'entry-server.js'))
    ? path.join(ssrDir, 'entry-server.js')
    : path.join(ssrDir, 'entry-server.mjs');

  const { render, prerenderRoutes } = await import(pathToFileURL(ssrEntry).href);

  for (const route of prerenderRoutes) {
    const { html: rawHtml, head: helmetHead } = render(route);

    // React 19 hoists <title>, <meta>, and <link> tags to the beginning of renderToString output
    const appStartIdx = rawHtml.indexOf('<div class="min-h-screen">');
    let hoistedHead = '';
    let bodyHtml = rawHtml;
    if (appStartIdx > 0) {
      hoistedHead = rawHtml.slice(0, appStartIdx);
      bodyHtml = rawHtml.slice(appStartIdx);
    }

    const headTags = (helmetHead || hoistedHead).trim();

    let pageHtml = template;
    if (headTags) {
      pageHtml = pageHtml
        .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
        .replace(/<link\s+rel="canonical"[^>]*>\s*/i, '')
        .replace(/<meta\s+name="description"[\s\S]*?\/>\s*/i, '')
        .replace(/<meta\s+property="og:(?:type|title|description|image|url)"[\s\S]*?\/>\s*/gi, '')
        .replace(/<meta\s+name="twitter:(?:card|title|description|image|url)"[\s\S]*?\/>\s*/gi, '')
        .replace('</head>', `  ${headTags}\n</head>`);
    }

    pageHtml = pageHtml.replace(
      '<div id="root"></div>',
      `<div id="root">${bodyHtml}</div>`
    );

    const outPath =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.replace(/^\//, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, pageHtml, 'utf-8');
    console.log(`[prerender] ${route} -> ${path.relative(rootDir, outPath)}`);
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });
}

prerender().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
