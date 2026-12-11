import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AboutModule } from '@modules/about/about.module';
import { ContactModule } from '@modules/contact/contact.module';
import { FaqModule } from '@modules/faq/faq.module';
import { ProcessModule } from '@modules/process/process.module';
import { ServicesModule } from '@modules/services/services.module';
import { WorkModule } from '@modules/work/work.module';
import { SharedModule } from '@shared';
import { HeroComponent } from './components/hero/hero.component';
import { HomePageComponent } from './pages/home-page/home-page.component';

// Eager: the home page is part of the first bundle. Its routes are in AppRoutingModule.
@NgModule({
  declarations: [HomePageComponent, HeroComponent],
  imports: [
    SharedModule,
    RouterModule,
    AboutModule,
    ServicesModule,
    WorkModule,
    ProcessModule,
    FaqModule,
    ContactModule,
  ],
})
export class HomeModule {}
