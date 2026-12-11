import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { I18nService } from '@core';

@Component({
  selector: 'gr-faq-section',
  standalone: false,
  templateUrl: './faq-section.component.html',
  styleUrl: './faq-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FaqSectionComponent {
  private readonly i18n = inject(I18nService);

  protected readonly entries = computed(() => this.i18n.content().faq);
}
