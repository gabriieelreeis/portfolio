import { NgModule, inject } from '@angular/core';
import {
  Router,
  RouterModule,
  Routes,
  UrlTree,
  ViewTransitionInfo,
  provideRouter,
  withComponentInputBinding,
  withEnabledBlockingInitialNavigation,
  withRouterConfig,
  withViewTransitions,
} from '@angular/router';
import { LOCALE_OPTIONS, localeGuard, stripLocale } from '@core';
import { HomePageComponent } from '@modules/home/pages/home-page/home-page.component';
import { projectExistsGuard } from '@modules/work/guards/project-exists.guard';

const pages: Routes = [
  // Eager, for a fast first paint.
  { path: '', pathMatch: 'full', component: HomePageComponent },
  {
    path: 'trabalhos/:slug',
    canMatch: [projectExistsGuard],
    loadChildren: () =>
      import('@modules/project-detail/project-detail.module').then((m) => m.ProjectDetailModule),
  },
];

// Every page exists once per language: Portuguese at the root, the others under a prefix.
const routes: Routes = [
  ...[...LOCALE_OPTIONS]
    .sort((a, b) => b.segment.length - a.segment.length)
    .map(({ segment }) => ({ path: segment, canActivate: [localeGuard], children: pages })),
  {
    path: '**',
    canActivate: [localeGuard],
    runGuardsAndResolvers: 'always',
    loadChildren: () => import('@modules/not-found/not-found.module').then((m) => m.NotFoundModule),
  },
];

// Section links (/#contato) and language changes stay on the same page: no page transition.
function skipSamePageTransition({ transition }: ViewTransitionInfo): void {
  const router = inject(Router);
  const navigation = router.currentNavigation();
  const pageOf = (tree?: UrlTree): string | null =>
    tree ? stripLocale(router.serializeUrl(tree)) : null;

  if (pageOf(navigation?.finalUrl) === pageOf(navigation?.previousNavigation?.finalUrl)) {
    transition.skipTransition();
  }
}

@NgModule({
  imports: [RouterModule],
  exports: [RouterModule],
  providers: [
    provideRouter(
      routes,
      withComponentInputBinding(),
      withEnabledBlockingInitialNavigation(),
      withRouterConfig({ onSameUrlNavigation: 'reload' }),
      withViewTransitions({
        skipInitialTransition: true,
        onViewTransitionCreated: skipSamePageTransition,
      }),
    ),
  ],
})
export class AppRoutingModule {}
