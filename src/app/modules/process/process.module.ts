import { NgModule } from '@angular/core';
import { SharedModule } from '@shared';
import { ProcessSectionComponent } from './components/process-section/process-section.component';

@NgModule({
  declarations: [ProcessSectionComponent],
  imports: [SharedModule],
  exports: [ProcessSectionComponent],
})
export class ProcessModule {}
