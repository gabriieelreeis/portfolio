import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ContactLinksService, I18nService, SITE_CONFIG } from '@core';

const MARQUEE_REPEAT = 4;

@Component({
  selector: 'gr-contact-section',
  standalone: false,
  templateUrl: './contact-section.component.html',
  styleUrl: './contact-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactSectionComponent {
  protected readonly config = inject(SITE_CONFIG);
  protected readonly links = inject(ContactLinksService);

  private readonly i18n = inject(I18nService);

  protected readonly marquee = computed(() =>
    Array.from({ length: MARQUEE_REPEAT }, () => this.i18n.translate('contact.marquee')),
  );
}
