import { NgModule } from '@angular/core';
import { AboutModule } from '@modules/about/about.module';
import { ContactModule } from '@modules/contact/contact.module';
import { ProcessModule } from '@modules/process/process.module';
import { ServicesModule } from '@modules/services/services.module';
import { WorkModule } from '@modules/work/work.module';
import { SharedModule } from '@shared';
import { HeroComponent } from './components/hero/hero.component';
import { HomeRoutingModule } from './home-routing.module';
import { HomePageComponent } from './pages/home-page/home-page.component';

@NgModule({
  declarations: [HomePageComponent, HeroComponent],
  imports: [
    SharedModule,
    HomeRoutingModule,
    AboutModule,
    ServicesModule,
    WorkModule,
    ProcessModule,
    ContactModule,
  ],
})
export class HomeModule {}
