import { NgModule } from '@angular/core';
import { SharedModule } from '@shared';
import { ContactSectionComponent } from './components/contact-section/contact-section.component';

@NgModule({
  declarations: [ContactSectionComponent],
  imports: [SharedModule],
  exports: [ContactSectionComponent],
})
export class ContactModule {}
