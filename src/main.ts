import { platformBrowser } from '@angular/platform-browser';
import { AppModule } from './app/app.module';
import { isSiblingSitePath } from './app/core/config/sibling-sites.constants';

// GitHub Pages serves this site's 404.html for missing pages of the other sites that share
// the origin. The app stays off there: no router, no storage, just a plain message.
if (isSiblingSitePath(location.pathname)) {
  document.getElementById('foreign-path')?.removeAttribute('hidden');
} else {
  platformBrowser()
    .bootstrapModule(AppModule)
    .catch((err) => console.error(err));
}
