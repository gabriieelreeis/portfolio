import { NgModule } from '@angular/core';
import { SharedModule } from '@shared';
import { ServiceCardComponent } from './components/service-card/service-card.component';
import { ServiceIconComponent } from './components/service-icon/service-icon.component';
import { ServicesSectionComponent } from './components/services-section/services-section.component';

@NgModule({
  declarations: [ServicesSectionComponent, ServiceCardComponent, ServiceIconComponent],
  imports: [SharedModule],
  exports: [ServicesSectionComponent],
})
export class ServicesModule {}
