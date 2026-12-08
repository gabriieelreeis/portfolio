import {
  NgModule,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CoreModule, I18nService } from '@core';
import { LayoutModule } from '@layout/layout.module';
import { HomeModule } from '@modules/home/home.module';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

@NgModule({
  declarations: [AppComponent],
  // HomeModule comes before AppRoutingModule so its route is matched before the wildcard.
  imports: [BrowserModule, CoreModule, LayoutModule, HomeModule, AppRoutingModule],
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Loads the language of the browser before the first render.
    provideAppInitializer(() => inject(I18nService).init()),
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
