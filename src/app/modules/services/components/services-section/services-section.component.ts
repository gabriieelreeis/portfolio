import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { I18nService } from '@core';
import { SERVICE_BASES } from '../../data/services.data';
import { TECHNOLOGIES, TECHNOLOGIES_SECONDARY } from '../../data/technologies.data';
import { Service } from '../../models/service.types';

@Component({
  selector: 'gr-services-section',
  standalone: false,
  templateUrl: './services-section.component.html',
  styleUrl: './services-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicesSectionComponent {
  private readonly i18n = inject(I18nService);

  protected readonly services = computed<readonly Service[]>(() => {
    const texts = this.i18n.content().services;

    return SERVICE_BASES.map((base) => ({ ...base, ...texts[base.id] }));
  });
  protected readonly technologies = TECHNOLOGIES;
  protected readonly technologiesSecondary = TECHNOLOGIES_SECONDARY;
}
