import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROCESS_STEPS } from '../../data/process.data';

@Component({
  selector: 'gr-process-section',
  standalone: false,
  templateUrl: './process-section.component.html',
  styleUrl: './process-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProcessSectionComponent {
  protected readonly steps = PROCESS_STEPS;
}
