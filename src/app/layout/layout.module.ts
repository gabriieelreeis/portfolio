import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '@shared';
import { CursorComponent } from './cursor/cursor.component';
import { FooterComponent } from './footer/footer.component';
import { HeaderComponent } from './header/header.component';
import { LanguageSwitcherComponent } from './language-switcher/language-switcher.component';
import { MainLayoutComponent } from './main-layout/main-layout.component';
import { PreloaderComponent } from './preloader/preloader.component';

@NgModule({
  declarations: [
    CursorComponent,
    FooterComponent,
    HeaderComponent,
    LanguageSwitcherComponent,
    MainLayoutComponent,
    PreloaderComponent,
  ],
  imports: [SharedModule, RouterModule],
  exports: [MainLayoutComponent],
})
export class LayoutModule {}
