// Static hosting helpers for GitHub Pages, run after `ng build`:
// 1. 404.html: copy of index.html, so unknown paths still boot the app (which shows its 404).
// 2. trabalhos/<slug>.html: one entry page per project with its own title, description and
//    Open Graph tags, so direct links answer 200 and link previews show the right project.
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const SITE_URL = 'https://gabrielreis.dev.br';
const SITE_NAME = 'Gabriel Reis';

const root = new URL('../', import.meta.url);
const dist = new URL('dist/portfolio/browser/', root);

const index = await readFile(new URL('index.html', dist), 'utf8');
const data = await readFile(new URL('src/app/modules/work/data/projects.data.ts', root), 'utf8');
const sitemap = await readFile(new URL('public/sitemap.xml', root), 'utf8');

const escapeHtml = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

const projects = [
  ...data.matchAll(/slug: '([^']+)',\s+name: (['"])(.+?)\2,[\s\S]*?summary:\s+(['"])(.+?)\4,\n/g),
].map((match) => ({ slug: match[1], name: match[3], summary: match[5] }));

const slugCount = [...data.matchAll(/^\s+slug: '/gm)].length;

if (projects.length === 0 || projects.length !== slugCount) {
  throw new Error(`postbuild: read ${projects.length} of ${slugCount} projects from the data file`);
}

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

await writeFile(new URL('404.html', dist), index);
await mkdir(new URL('trabalhos/', dist), { recursive: true });

for (const project of projects) {
  if (!sitemap.includes(`${SITE_URL}/trabalhos/${project.slug}</loc>`)) {
    throw new Error(`postbuild: ${project.slug} is missing from public/sitemap.xml`);
  }

  await writeFile(new URL(`trabalhos/${project.slug}.html`, dist), pageFor(project));
}

console.log(`postbuild: 404.html and ${projects.length} project pages written`);
