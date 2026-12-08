// Static hosting helpers for GitHub Pages, run after `ng build`:
// 0. Site address: replaces the __SITE_URL__ token in index.html, sitemap.xml and robots.txt.
// 1. 404.html: copy of index.html, so unknown paths still boot the app (which shows its 404).
// 2. trabalhos/<slug>.html: one entry page per project with its own title, description and
//    Open Graph tags, so direct links answer 200 and link previews show the right project.
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';

const SITE_NAME = 'Gabriel Reis';
const SITE_URL_TOKEN = '__SITE_URL__';

const root = new URL('../', import.meta.url);
const dist = new URL('dist/portfolio/browser/', root);

// The public address lives in one place: src/environments/site.json.
const site = JSON.parse(await readFile(new URL('src/environments/site.json', root), 'utf8'));
const SITE_URL = site.url.replace(/\/$/, '');

const withSiteUrl = (text) => text.replaceAll(SITE_URL_TOKEN, SITE_URL);

const index = withSiteUrl(await readFile(new URL('index.html', dist), 'utf8'));
const data = await readFile(new URL('src/app/modules/work/data/projects.data.ts', root), 'utf8');
// The static project pages are in Portuguese, the default language of the site.
const copy = JSON.parse(
  await readFile(new URL('src/assets/i18n/pt-BR/content.json', root), 'utf8'),
).projects;
const sitemap = withSiteUrl(await readFile(new URL('public/sitemap.xml', root), 'utf8'));
const robots = withSiteUrl(await readFile(new URL('public/robots.txt', root), 'utf8'));

const escapeHtml = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

const slugs = [...data.matchAll(/^\s+slug: ['"]([^'"]+)['"],/gm)].map((match) => match[1]);

if (slugs.length === 0 || slugs.some((slug) => !copy[slug])) {
  throw new Error(`postbuild: could not match the projects of ${slugs.join(', ')} to their copy`);
}

// Every file offered for download must have been copied to the build.
for (const [, file] of data.matchAll(/path: '(downloads\/[^']+)'/g)) {
  await access(new URL(file, dist)).catch(() => {
    throw new Error(`postbuild: download missing from the build: ${file}`);
  });
}

const projects = slugs.map((slug) => ({
  slug,
  name: copy[slug].name,
  summary: copy[slug].summary,
}));

function replaceOnce(html, pattern, replacement) {
  if (!pattern.test(html)) {
    throw new Error(`postbuild: pattern not found in index.html: ${pattern}`);
  }

  return html.replace(pattern, replacement);
}

function pageFor({ slug, name, summary }) {
  const title = escapeHtml(`${name} | ${SITE_NAME}`);
  const description = escapeHtml(summary);
  const url = `${SITE_URL}/trabalhos/${slug}`;
  let html = index;

  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
  html = replaceOnce(html, /(<meta name="description" content=")[^"]*"/, `$1${description}"`);
  html = replaceOnce(html, /(<link rel="canonical" href=")[^"]*"/, `$1${url}"`);
  html = replaceOnce(html, /(<meta property="og:url" content=")[^"]*"/, `$1${url}"`);
  html = replaceOnce(html, /(<meta property="og:type" content=")[^"]*"/, '$1article"');
  html = replaceOnce(html, /(<meta property="og:title" content=")[^"]*"/, `$1${title}"`);
  html = replaceOnce(
    html,
    /(<meta property="og:description" content=")[^"]*"/,
    `$1${description}"`,
  );
  html = replaceOnce(html, /(<meta name="twitter:title" content=")[^"]*"/, `$1${title}"`);
  html = replaceOnce(
    html,
    /(<meta name="twitter:description" content=")[^"]*"/,
    `$1${description}"`,
  );

  return html;
}

if (index.includes(SITE_URL_TOKEN) || !index.includes(`${SITE_URL}/`)) {
  throw new Error('postbuild: the site address was not applied to index.html');
}

await writeFile(new URL('index.html', dist), index);
await writeFile(new URL('404.html', dist), index);
await writeFile(new URL('sitemap.xml', dist), sitemap);
await writeFile(new URL('robots.txt', dist), robots);
await mkdir(new URL('trabalhos/', dist), { recursive: true });

for (const project of projects) {
  if (!sitemap.includes(`${SITE_URL}/trabalhos/${project.slug}</loc>`)) {
    throw new Error(`postbuild: ${project.slug} is missing from public/sitemap.xml`);
  }

  await writeFile(new URL(`trabalhos/${project.slug}.html`, dist), pageFor(project));
}

console.log(`postbuild: ${SITE_URL} | 404.html and ${projects.length} project pages written`);
