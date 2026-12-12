// Draws the 1200x630 share image of every page and language into public/og/.
// Run after adding or renaming a project. It needs Chrome and puppeteer-core, which is not a
// dependency of the site:  npm install --no-save puppeteer-core && node tools/og-images.mjs
import { mkdir, readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const { default: puppeteer } = await import(process.env.PUPPETEER_MODULE ?? 'puppeteer-core');

const CHROME = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const LOCALES = ['pt-BR', 'en', 'es'];
const COLORS = {
  paper: '#f4eee2',
  cobalt: '#2b4bff',
  tangerine: '#ff5a1f',
  sun: '#ffc93c',
  mint: '#19c37d',
  pink: '#ff9bd2',
};

const root = new URL('../', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');
const dataUri = async (path, type) =>
  `data:${type};base64,${(await readFile(new URL(path, root))).toString('base64')}`;

const fonts = {
  display: await dataUri('src/assets/fonts/unbounded-latin-wght-normal.woff2', 'font/woff2'),
  text: await dataUri('src/assets/fonts/instrument-sans-latin-wght-normal.woff2', 'font/woff2'),
};

// Widest version of an image, e.g. "01-home" -> 01-home-720.webp
async function widest(folder, name) {
  const files = await readdir(new URL(folder, root));
  const widths = files
    .map((file) => file.match(new RegExp(`^${name}-(\\d+)\\.webp$`))?.[1])
    .filter(Boolean)
    .map(Number);

  return dataUri(`${folder}${name}-${Math.max(...widths)}.webp`, 'image/webp');
}

const data = await read('src/app/modules/work/data/projects.data.ts');
const projects = await Promise.all(
  data
    .split(/\n {2}\{\n/)
    .slice(1)
    .map(async (block) => {
      const slug = block.match(/slug: '([^']+)'/)[1];
      const [, kind, shot] = block.match(/(phoneShot|wideShot)\('[^']+', '([^']+)'/);
      const artwork = block.includes("device: 'artwork'");
      const size = block.match(/wideShot\('[^']+', '[^']+', (\d+), (\d+)\)/);

      return {
        slug,
        color: block.match(/color: '([^']+)'/)[1],
        shape: artwork ? 'art' : kind === 'wideShot' ? 'wide' : 'phone',
        ratio: artwork ? Number(size[1]) / Number(size[2]) : 0,
        image: await widest(`src/assets/images/projects/${slug}/`, shot),
      };
    }),
);

const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');

function template({ color, eyebrow, title, text, image, shape, ratio }) {
  const light = color === 'cobalt';
  // A design piece keeps its own shape.
  const width = Math.round(Math.min(440, 460 * ratio));
  const art =
    shape === 'art'
      ? `style="width:${width}px;height:${Math.round(width / ratio)}px;top:${Math.round((630 - width / ratio) / 2)}px"`
      : '';

  return `<!doctype html><meta charset="utf-8"><style>
    @font-face { font-family: Display; src: url(${fonts.display}); font-weight: 200 900; }
    @font-face { font-family: Text; src: url(${fonts.text}); font-weight: 400 700; }
    * { margin: 0; box-sizing: border-box; }
    body { width: 1200px; height: 630px; overflow: hidden; background: ${COLORS[color]};
      color: ${light ? '#f4eee2' : '#14120e'}; font-family: Text; position: relative; }
    .grid { position: absolute; inset: 0; background-size: 48px 48px; opacity: .12;
      background-image: linear-gradient(currentColor 1px, transparent 1px),
        linear-gradient(90deg, currentColor 1px, transparent 1px); }
    .copy { position: absolute; left: 64px; top: 56px; bottom: 56px; width: 660px;
      display: flex; flex-direction: column; justify-content: space-between; align-items: flex-start; }
    .logo { font: 900 24px Display; background: #14120e; color: #f4eee2; padding: 12px 18px;
      border-radius: 12px; rotate: -3deg; }
    .logo span { color: #ffc93c; }
    .eyebrow { font: 700 24px Text; text-transform: uppercase; letter-spacing: .08em; margin-bottom: 18px; }
    h1 { font: 900 84px/0.98 Display; text-transform: uppercase; letter-spacing: -0.045em; width: 660px; }
    p.text { font-size: 30px; line-height: 1.35; max-width: 620px; }
    .shot { position: absolute; border: 5px solid #14120e; border-radius: 28px; background: #fffdf8;
      box-shadow: 16px 16px 0 #14120e; overflow: hidden; rotate: 4deg; }
    .shot img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: top; }
    .phone { right: 112px; top: 62px; width: 262px; height: 540px; }
    .wide { right: 48px; top: 186px; width: 442px; height: 254px; }
    .art { right: 56px; }
    .photo { right: 84px; top: 112px; width: 340px; height: 410px; }
    .photo img { object-position: 46% 22%; }
  </style>
  <div class="grid"></div>
  <div class="copy">
    <div class="logo">GABRIEL<span>.</span>REIS</div>
    <div><div class="eyebrow">${escape(eyebrow)}</div><h1>${escape(title)}</h1></div>
    <p class="text">${escape(text)}</p>
  </div>
  <div class="shot ${shape}" ${art}><img src="${image}"></div>`;
}

const photo = await widest('src/assets/images/profile/', 'gabriel-reis');
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630 });

async function draw(file, card) {
  await page.setContent(template(card), { waitUntil: 'load' });
  // Shrinks long titles until they fit the column.
  await page.evaluate(async () => {
    await document.fonts.ready;
    const title = document.querySelector('h1');
    let size = 84;

    while (size > 36 && (title.scrollWidth > title.clientWidth || title.clientHeight > 250)) {
      size -= 2;
      title.style.fontSize = `${size}px`;
    }
  });
  await page.screenshot({ path: fileURLToPath(file), type: 'jpeg', quality: 82 });
}

for (const locale of LOCALES) {
  const ui = JSON.parse(await read(`src/assets/i18n/${locale}/ui.json`));
  const content = JSON.parse(await read(`src/assets/i18n/${locale}/content.json`));
  const folder = new URL(`public/og/${locale}/`, root);
  await mkdir(folder, { recursive: true });

  await draw(new URL('home.jpg', folder), {
    color: 'sun',
    eyebrow: ui.seo.jobTitle,
    title: 'Gabriel Reis',
    text: ui.hero.lead,
    image: photo,
    shape: 'photo',
  });

  for (const project of projects) {
    const texts = content.projects[project.slug];

    await draw(new URL(`${project.slug}.jpg`, folder), {
      color: project.color,
      eyebrow: texts.category,
      title: texts.name,
      text: texts.tagline,
      image: project.image,
      shape: project.shape,
      ratio: project.ratio,
    });
  }
}

await browser.close();
console.log(`og-images: ${LOCALES.length * (projects.length + 1)} images in public/og/`);
