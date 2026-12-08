import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { I18nService } from '@core';
import { PROCESS_STEP_COLORS } from '../../data/process.data';
import { ProcessStep } from '../../models/process.types';

@Component({
  selector: 'gr-process-section',
  standalone: false,
  templateUrl: './process-section.component.html',
  styleUrl: './process-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProcessSectionComponent {
  private readonly i18n = inject(I18nService);

  protected readonly steps = computed<readonly ProcessStep[]>(() =>
    this.i18n
      .content()
      .process.steps.map((step, index) => ({ ...step, color: PROCESS_STEP_COLORS[index] })),
  );
}
