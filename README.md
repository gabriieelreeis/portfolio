# Gabriel Reis — Portfolio

Personal portfolio of Gabriel Reis, full stack mobile and web developer.
Single page with sections plus one detail page per project, built with Angular.

- **Stack:** Angular 22 (NgModules, signals, zoneless), TypeScript strict, SCSS
- **Output:** static build, no SSR, no service worker
- **Address:** https://gabriieelreeis.github.io/ (served by the
  [gabriieelreeis.github.io](https://github.com/gabriieelreeis/gabriieelreeis.github.io)
  repository)

## Getting started

```bash
npm ci            # install the exact versions from package-lock.json
npm start         # dev server at http://localhost:4200
npm run start:lan # dev server reachable from the local network
npm run build     # production build in dist/portfolio/browser (+ 404.html and project pages)
npm run lint      # ESLint (angular-eslint) on .ts and .html
npm test          # unit tests (Vitest)
npm run format    # Prettier
```

Node 22+ and npm 11+ are required.

## Project structure

```
src/
├── app/
│   ├── core/                 Singletons, imported once by AppModule
│   │   ├── config/           Site config (name, contacts, socials, nav) + contact links
│   │   ├── i18n/             Typed translation service over assets/i18n
│   │   ├── motion/           Reduced motion preference and intro state
│   │   ├── scroll/           Smooth scroll (Lenis) and anchor/route scrolling
│   │   ├── seo/              Title, description, canonical and Open Graph per page
│   │   └── viewport/         Shared IntersectionObserver
│   ├── layout/               Shell: header, footer, preloader, cursor, main layout
│   ├── shared/               Reusable, stateless building blocks
│   │   ├── components/       picture, phone-frame, browser-frame, sticker, marquee, section-heading
│   │   ├── directives/       reveal, split-text, parallax, tilt, draggable
│   │   ├── pipes/            translate (`t`)
│   │   └── types/
│   ├── modules/              One module per area of the site
│   │   ├── home/             Home page (route "/") and hero
│   │   ├── about/            About section
│   │   ├── services/         Services section, cards and technology lists
│   │   ├── work/             Project data, cards, covers and the work section
│   │   ├── process/          Work process section
│   │   ├── contact/          Contact section
│   │   ├── project-detail/   Lazy route "/trabalhos/:slug"
│   │   └── not-found/        Lazy 404 route
│   ├── app.module.ts
│   └── app-routing.module.ts
├── assets/
│   ├── fonts/                Self-hosted fonts (OFL, see fonts/README.md)
│   ├── i18n/<locale>/        ui.json (interface) and content.json (about, services, process, projects)
│   └── images/               Project screens and photos (webp + avif)
├── environments/             environment.ts (production) and environment.development.ts
├── styles/
│   ├── abstracts/            Tokens, breakpoints, functions and mixins (no CSS output)
│   ├── base/                 Fonts, root variables, reset, typography
│   ├── components/           Global classes: buttons, pills, surfaces
│   └── utilities/            Accessibility helpers and motion utilities
└── styles.scss
public/                       Copied as is: robots.txt, sitemap.xml, icons, og-image
tools/postbuild.mjs           Writes 404.html and one entry page per project after the build
```

## Conventions

- **NgModules** with `standalone: false`. `CoreModule`, `SharedModule` and `LayoutModule`, plus
  one module per site area. Routed pages that are not needed for the first paint are lazy loaded.
- **Separate files:** every component has its own `.ts`, `.html` and `.scss`
  (`templateUrl` / `styleUrl`; inline templates and styles are blocked by ESLint).
- One component, directive, pipe or service per file, in kebab-case
  (`project-card.component.ts`). Types live in `<name>.types.ts` or `models/`,
  constants in `<name>.constants.ts`, static content in `data/`.
- **Signals** (`input()`, `signal`, `computed`, `effect`), `inject()`, the built-in control flow
  (`@if`, `@for`, `@switch`) and `ChangeDetectionStrategy.OnPush` everywhere.
- **Path aliases:** `@core`, `@shared`, `@layout/*`, `@modules/*`, `@env/*`, `@assets/*`.
- **Styles:** design tokens in `src/styles/abstracts`. Component stylesheets start with
  `@use 'abstracts' as *;` and use the mixins (`up()`, `down()`, `hover`, `motion`, `sticker`...).
- **Texts:** all copy is in `src/assets/i18n/<locale>/` (see Languages below). The data files
  in `modules/*/data` hold only what does not change with the language (ids, colors, images,
  years, links). Site-wide links and contacts are in `core/config/site.config.ts`.
- Code, file names and commits in English; site content in Brazilian Portuguese (default),
  English and Spanish.

## Languages

Portuguese (`pt-BR`, the default), English (`en`) and Spanish (`es`).

- On load the site picks the first language of the browser list (`navigator.languages`) that it
  has, and falls back to Portuguese. The PT / EN / ES switcher in the header and in the mobile
  menu changes it on the fly. The choice is not stored (no cookie, no storage): every visit
  starts from the browser language.
- `ui.json` holds the interface strings (pipe `t`, typed keys); `content.json` holds the copy of
  about, services, process and every project, keyed by service id and project slug.
- Portuguese is bundled with the app; English and Spanish are separate lazy chunks fetched only
  when needed. `I18nService` loads the language before the first render.
- To add a language: create `ui.json` and `content.json` in a new folder, add it to
  `LOCALE_OPTIONS` (`core/i18n/locale.constants.ts`) and to `DICTIONARY_LOADERS`. A test checks
  that every language has the same keys, list sizes and placeholders.
- The static page of each project written by `tools/postbuild.mjs` (title, description and
  Open Graph for link previews) is in Portuguese.

## Content

| What                            | Where                                        |
| ------------------------------- | -------------------------------------------- |
| Name, e-mail, WhatsApp, socials | `src/app/core/config/site.config.ts`         |
| Interface texts                 | `src/assets/i18n/<locale>/ui.json`           |
| About, services, process copy   | `src/assets/i18n/<locale>/content.json`      |
| Project copy (all languages)    | `src/assets/i18n/<locale>/content.json`      |
| Project ids, years, images      | `src/app/modules/work/data/projects.data.ts` |
| Colors, icons, technologies     | `src/app/modules/*/data/`                    |
| SEO defaults, JSON-LD, CSP      | `src/index.html`                             |
| Public address of the site      | `src/environments/site.json`                 |

To add a project: export the screens as `webp` and `avif` to
`src/assets/images/projects/<slug>/`, add an entry to `projects.data.ts` and the URL to
`public/sitemap.xml`.

## Animation and accessibility

- CSS, the Web Animations API and the View Transitions API (through the Angular router).
  The only extra library is [Lenis](https://github.com/darkroomengineering/lenis) (MIT) for
  smooth scrolling, enabled on mouse devices only.
- `prefers-reduced-motion` is respected and can also be toggled in the footer. The calm version
  has no preloader, no smooth scroll, no parallax and no entrance animations.
- Keyboard: skip link, visible focus, mobile menu with `inert` background and `Escape` to close.

## Security

The site is static and collects nothing. It shares its origin
(`https://gabriieelreeis.github.io`) with other apps published as project sites
(`/escala-motoristas/`, `/crud-angular-basico/`, `/snakes/`), so:

- No service worker and no PWA manifest. A worker at the root would take over the other apps.
- No third-party scripts, fonts or requests. Everything is served from the same origin.
- Strict Content Security Policy in `src/index.html` (`script-src 'self'`, no inline scripts).
- Browser storage: a single `localStorage` key, `gr-reduced-motion`, written only when the
  visitor uses the motion toggle.
- Templates never use `innerHTML`.
- Routes never use the names of the other apps (`core/config/sibling-sites.constants.ts`).
  GitHub Pages may serve this site's `404.html` for a missing page of those apps: there the
  Angular app does not start and a plain "not found" message is shown instead.

## Publishing

The site is published by hand to the root of the user site repository
(`gabriieelreeis/gabriieelreeis.github.io`, branch `main`):

1. `npm ci`, `npm run lint`, `npm test`, `npm run build`.
2. Copy the content of `dist/portfolio/browser/` to the root of that repository, replacing the
   previous build (keep its `README.md`).
3. Commit and push (a normal commit, never a force push). GitHub Pages updates in a few minutes.
4. Check the home page, a project page opened by its direct link, an unknown address and
   `https://gabriieelreeis.github.io/escala-motoristas/`.

To undo a release, `git revert` its commit in that repository and push.

After the Angular build, `tools/postbuild.mjs` applies the public address from
`src/environments/site.json` to `index.html`, `sitemap.xml` and `robots.txt`, then writes
`404.html` (a copy of `index.html`, so any unknown path still boots the app) and
`trabalhos/<slug>.html` for every project, so direct links such as `/trabalhos/mei-facil`
answer 200 with their own title, description and Open Graph tags.

### Moving to a custom domain later

1. Set the new address in `src/environments/site.json`.
2. DNS: `A` records for the apex pointing to `185.199.108.153`, `185.199.109.153`,
   `185.199.110.153` and `185.199.111.153`; `CNAME` for `www` pointing to
   `gabriieelreeis.github.io`.
3. In this repository: **Settings → Pages → Source: GitHub Actions** and
   **Custom domain**, then **Enforce HTTPS** once the certificate is issued.
4. Run `.github/workflows/deploy.yml` by hand ("Run workflow"). It builds, tests and publishes,
   and refuses to publish while the custom domain is not set: without it the site would be
   served from `gabriieelreeis.github.io/portfolio`.
