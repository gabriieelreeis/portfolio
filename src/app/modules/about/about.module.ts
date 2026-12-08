import { NgModule } from '@angular/core';
import { SharedModule } from '@shared';
import { AboutSectionComponent } from './components/about-section/about-section.component';

@NgModule({
  declarations: [AboutSectionComponent],
  imports: [SharedModule],
  exports: [AboutSectionComponent],
})
export class AboutModule {}
