import { NgModule } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { AppComponent } from './app.component';
import { AppModule } from './app.module';
import { SERVER_ROUTES } from './app.routes.server';

// Used only at build time, to write every page as static HTML.
@NgModule({
  imports: [AppModule],
  providers: [provideServerRendering(withRoutes(SERVER_ROUTES))],
  bootstrap: [AppComponent],
})
export class AppServerModule {}
