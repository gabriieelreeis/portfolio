import { NgModule } from '@angular/core';
import { SharedModule } from '@shared';
import { FaqSectionComponent } from './components/faq-section/faq-section.component';

@NgModule({
  declarations: [FaqSectionComponent],
  imports: [SharedModule],
  exports: [FaqSectionComponent],
})
export class FaqModule {}
