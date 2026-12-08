import { NgModule, inject } from '@angular/core';
import {
  Router,
  RouterModule,
  Routes,
  UrlTree,
  ViewTransitionInfo,
  provideRouter,
  withComponentInputBinding,
  withRouterConfig,
  withViewTransitions,
} from '@angular/router';
import { projectExistsGuard } from '@modules/work/guards/project-exists.guard';

// The home route is registered by HomeModule (eager, for a fast first paint).
const routes: Routes = [
  {
    path: 'trabalhos/:slug',
    canMatch: [projectExistsGuard],
    loadChildren: () =>
      import('@modules/project-detail/project-detail.module').then((m) => m.ProjectDetailModule),
  },
  {
    path: '**',
    loadChildren: () => import('@modules/not-found/not-found.module').then((m) => m.NotFoundModule),
  },
];

// Section links (/#contato) stay on the same page: scroll there without a page transition.
function skipSamePageTransition({ transition }: ViewTransitionInfo): void {
  const router = inject(Router);
  const navigation = router.currentNavigation();
  const pathOf = (tree?: UrlTree): string | null =>
    tree ? router.serializeUrl(tree).split(/[?#]/)[0] : null;

  if (pathOf(navigation?.finalUrl) === pathOf(navigation?.previousNavigation?.finalUrl)) {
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
      withRouterConfig({ onSameUrlNavigation: 'reload' }),
      withViewTransitions({
        skipInitialTransition: true,
        onViewTransitionCreated: skipSamePageTransition,
      }),
    ),
  ],
})
export class AppRoutingModule {}
