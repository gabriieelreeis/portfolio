// Prepares the pre-rendered build for GitHub Pages, run after `ng build`:
// - replaces the __SITE_URL__ token;
// - turns trabalhos/<slug>/index.html into trabalhos/<slug>.html (address without trailing slash);
// - writes 404.html, sitemap.xml, robots.txt and llms.txt;
// - fails the build when a page would reach crawlers incomplete.
import { createHash } from 'node:crypto';
import { access, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises';

const SITE_URL_TOKEN = '__SITE_URL__';
const LOCALES = [
  { locale: 'pt-BR', prefix: '' },
  { locale: 'en', prefix: 'en/' },
  { locale: 'es', prefix: 'es/' },
];

const root = new URL('../', import.meta.url);
const dist = new URL('dist/portfolio/browser/', root);

const source = (path) => readFile(new URL(path, root), 'utf8');
const built = (path) => readFile(new URL(path, dist), 'utf8');
const write = (path, text) => writeFile(new URL(path, dist), text);
const fail = (message) => {
  throw new Error(`postbuild: ${message}`);
};
const mustExist = (path) =>
  access(new URL(path, dist)).catch(() => fail(`missing from the build: ${path}`));

// The public address lives in one place: src/environments/site.json.
const SITE_URL = JSON.parse(await source('src/environments/site.json')).url.replace(/\/$/, '');
const withSiteUrl = (text) => text.replaceAll(SITE_URL_TOKEN, SITE_URL);

const data = await source('src/app/modules/work/data/projects.data.ts');
const slugs = [...data.matchAll(/^\s+slug: ['"]([^'"]+)['"],/gm)].map((match) => match[1]);

if (slugs.length === 0) {
  fail('no project found in projects.data.ts');
}

// Every file offered for download must have been copied to the build.
for (const [, file] of data.matchAll(/path: '(downloads\/[^']+)'/g)) {
  await mustExist(file);
}

// "" is the home page; the others are projects.
const pages = ['', ...slugs.map((slug) => `trabalhos/${slug}`)];
const urlOf = (page, prefix) => `${SITE_URL}/${prefix}${page}`;
const fileOf = (page, prefix) => (page ? `${prefix}${page}.html` : `${prefix}index.html`);

for (const { prefix } of LOCALES) {
  for (const slug of slugs) {
    const folder = `${prefix}trabalhos/${slug}`;
    await rename(new URL(`${folder}/index.html`, dist), new URL(`${folder}.html`, dist));
    await rm(new URL(`${folder}/`, dist), { recursive: true });
  }
}

// The inline script of index.html only runs if its hash is the one allowed by the CSP.
function checkBootScript(html, file) {
  const script = html.match(/<script data-boot(?:="")?>([\s\S]*?)<\/script>/)?.[1];

  if (!script) {
    fail(`${file}: boot script not found`);
  }

  const hash = createHash('sha256').update(script.replaceAll('\r\n', '\n')).digest('base64');

  if (!html.includes(`'sha256-${hash}'`)) {
    fail(`${file}: put 'sha256-${hash}' in the CSP of src/index.html`);
  }

  // Any other inline script would be blocked by the CSP.
  const blocked = [...html.matchAll(/<script(?![^>]*(?:\ssrc=|data-boot|json"))[^>]*>/g)];

  if (blocked.length > 0) {
    fail(`${file}: inline script not allowed by the CSP: ${blocked[0][0]}`);
  }

  return script;
}

function only(html, pattern, file, what) {
  const found = [...html.matchAll(pattern)];

  if (found.length !== 1) {
    fail(`${file}: expected one ${what}, found ${found.length}`);
  }

  return found[0];
}

const titles = new Map();

for (const { locale, prefix } of LOCALES) {
  for (const page of pages) {
    const file = fileOf(page, prefix);
    const html = withSiteUrl(await built(file));

    checkBootScript(html, file);
    only(html, /<h1[\s>]/g, file, '<h1>');
    only(html, /<script[^>]*type="application\/ld\+json"/g, file, 'JSON-LD block');
    only(html, new RegExp(`<html[^>]*lang="${locale}"`, 'g'), file, `lang="${locale}"`);

    const canonical = only(html, /<link rel="canonical" href="([^"]+)"/g, file, 'canonical')[1];

    if (canonical !== urlOf(page, prefix)) {
      fail(`${file}: canonical is ${canonical}, expected ${urlOf(page, prefix)}`);
    }

    const title = only(html, /<title>([^<]+)<\/title>/g, file, '<title>')[1];

    if (titles.has(title)) {
      fail(`${file}: same title as ${titles.get(title)}`);
    }

    titles.set(title, file);

    const image = only(html, /<meta property="og:image" content="([^"]+)"/g, file, 'og:image')[1];
    await mustExist(image.replace(`${SITE_URL}/`, ''));

    await write(file, html);
  }
}

// 404.html: the empty shell, which boots the app and shows its "not found" page.
const shell = withSiteUrl(await built('index.csr.html'));
const bootScript = checkBootScript(shell, '404.html');
const siblings = [
  ...(await source('src/app/core/config/sibling-sites.constants.ts')).matchAll(/'\/([a-z0-9-]+)'/g),
].map((match) => match[1]);

if (siblings.length === 0 || siblings.some((name) => !bootScript.includes(name))) {
  fail(`the boot script must skip the sibling sites: ${siblings.join(', ')}`);
}

await write(
  '404.html',
  shell
    .replace(/<meta charset="utf-8"\s*\/?>/i, '$&<meta name="robots" content="noindex">')
    .replace(
      '</body>',
      '<noscript><p style="padding: 2rem; font-family: system-ui, sans-serif">Página não encontrada. <a href="/">Ir para o site de Gabriel Reis</a></p></noscript></body>',
    ),
);

if (!(await built('404.html')).includes('content="noindex"')) {
  fail('404.html: noindex was not added');
}

await rm(new URL('index.csr.html', dist));

const today = new Date().toISOString().slice(0, 10);
const entries = pages.flatMap((page) => {
  const alternates = [
    ...LOCALES.map(({ locale, prefix }) => [locale, urlOf(page, prefix)]),
    ['x-default', urlOf(page, '')],
  ]
    .map(([lang, url]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${url}" />`)
    .join('\n');

  return LOCALES.map(
    ({ prefix }) =>
      `  <url>\n    <loc>${urlOf(page, prefix)}</loc>\n    <lastmod>${today}</lastmod>\n${alternates}\n  </url>`,
  );
});

await write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`,
);
await write('robots.txt', withSiteUrl(await source('public/robots.txt')));

// llms.txt: a plain summary for AI assistants, built from the texts of the site.
const content = JSON.parse(await source('src/assets/i18n/en/content.json'));
const projects = slugs.map((slug) => {
  const { name, summary } = content.projects[slug] ?? fail(`no English texts for ${slug}`);

  return `- [${name}](${urlOf(`trabalhos/${slug}`, 'en/')}): ${summary}`;
});
const [about, ...questions] = content.faq;

await write(
  'llms.txt',
  `# Gabriel Reis

> ${about.answer}

Portfolio in Portuguese (${SITE_URL}/), English (${SITE_URL}/en/) and Spanish (${SITE_URL}/es/).

## Projects

${projects.join('\n')}

## Questions

${questions.map(({ question, answer }) => `### ${question}\n\n${answer}`).join('\n\n')}
`,
);

const leftovers = (await readdir(new URL('trabalhos/', dist))).filter((n) => !n.endsWith('.html'));

if (leftovers.length > 0) {
  fail(`unexpected folders in trabalhos/: ${leftovers.join(', ')}`);
}

console.log(`postbuild: ${SITE_URL} | ${titles.size} pages, sitemap.xml, 404.html, llms.txt`);
