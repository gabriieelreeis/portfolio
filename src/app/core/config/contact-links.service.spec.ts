import { TestBed } from '@angular/core/testing';
import { ContactLinksService } from './contact-links.service';
import { SITE_CONFIG } from './site-config.token';

describe('ContactLinksService', () => {
  it('builds the WhatsApp and e-mail links from the site config', () => {
    const config = TestBed.inject(SITE_CONFIG);
    const links = TestBed.inject(ContactLinksService);

    expect(links.whatsappUrl.startsWith(`https://wa.me/${config.whatsapp.number}?text=`)).toBe(
      true,
    );
    expect(links.whatsappUrl).not.toContain(' ');
    expect(links.emailUrl.startsWith(`mailto:${config.email}?subject=`)).toBe(true);
  });
});
