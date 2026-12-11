import { RenderMode, ServerRoute } from '@angular/ssr';
import { LOCALE_OPTIONS } from '@core';
import { PROJECT_BASES } from '@modules/work/data/projects.data';

const projectSlugs = () => Promise.resolve(PROJECT_BASES.map(({ slug }) => ({ slug })));

export const SERVER_ROUTES: ServerRoute[] = [
  ...LOCALE_OPTIONS.flatMap(({ segment }): ServerRoute[] => [
    { path: segment, renderMode: RenderMode.Prerender },
    {
      path: segment ? `${segment}/trabalhos/:slug` : 'trabalhos/:slug',
      renderMode: RenderMode.Prerender,
      getPrerenderParams: projectSlugs,
    },
  ]),
  // Anything else is rendered in the browser (it becomes 404.html).
  { path: '**', renderMode: RenderMode.Client },
];
