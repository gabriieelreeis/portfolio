import { Location } from '@angular/common';
import {
  NgModule,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import {
  BrowserModule,
  provideClientHydration,
  withNoIncrementalHydration,
} from '@angular/platform-browser';
import { CoreModule, I18nService, localeFromUrl } from '@core';
import { LayoutModule } from '@layout/layout.module';
import { HomeModule } from '@modules/home/home.module';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, CoreModule, LayoutModule, HomeModule, AppRoutingModule],
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Reuses the pre-rendered page instead of drawing it again. Without incremental hydration
    // Angular adds no inline script of its own, which the CSP would block.
    provideClientHydration(withNoIncrementalHydration()),
    // Loads the language of the address before the first render.
    provideAppInitializer(() => inject(I18nService).use(localeFromUrl(inject(Location).path()))),
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
