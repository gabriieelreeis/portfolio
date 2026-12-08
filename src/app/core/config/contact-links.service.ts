import { Injectable, computed, inject } from '@angular/core';
import { I18nService } from '../i18n/i18n.service';
import { SITE_CONFIG } from './site-config.token';

@Injectable({ providedIn: 'root' })
export class ContactLinksService {
  private readonly config = inject(SITE_CONFIG);
  private readonly i18n = inject(I18nService);

  readonly whatsappUrl = computed(
    () =>
      `https://wa.me/${this.config.whatsapp.number}?text=${encodeURIComponent(
        this.i18n.translate('contact.whatsappMessage'),
      )}`,
  );

  readonly emailUrl = computed(
    () =>
      `mailto:${this.config.email}?subject=${encodeURIComponent(
        this.i18n.translate('contact.emailSubject'),
      )}`,
  );
}
