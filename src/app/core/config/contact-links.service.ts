import { Injectable, inject } from '@angular/core';
import { SITE_CONFIG } from './site-config.token';

@Injectable({ providedIn: 'root' })
export class ContactLinksService {
  private readonly config = inject(SITE_CONFIG);

  readonly whatsappUrl = `https://wa.me/${this.config.whatsapp.number}?text=${encodeURIComponent(
    this.config.whatsapp.message,
  )}`;

  readonly emailUrl = `mailto:${this.config.email}?subject=${encodeURIComponent(
    'Orçamento de projeto',
  )}`;
}
