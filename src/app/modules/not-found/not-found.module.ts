import { NgModule } from '@angular/core';
import { SharedModule } from '@shared';
import { NotFoundRoutingModule } from './not-found-routing.module';
import { NotFoundPageComponent } from './pages/not-found-page/not-found-page.component';

@NgModule({
  declarations: [NotFoundPageComponent],
  imports: [SharedModule, NotFoundRoutingModule],
})
export class NotFoundModule {}
