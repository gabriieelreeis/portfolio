import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITE_CONFIG } from '../config/site-config.token';
import { I18nService } from '../i18n/i18n.service';
import { DEFAULT_LOCALE, LOCALE_OPTIONS } from '../i18n/locale.constants';
import { Locale } from '../i18n/locale.types';
import { absoluteUrl, pageUrl } from './schema';
import { PageMeta, SchemaNode } from './seo.types';

const SCHEMA_ID = 'page-schema';

// Head tags of the current page. They are written while the pages are pre-rendered, so crawlers
// get them without running any script.
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly config = inject(SITE_CONFIG);
  private readonly i18n = inject(I18nService);

  update(page: PageMeta): void {
    const locale = this.i18n.locale();
    const url = pageUrl(this.config, page.path, locale);
    const image = absoluteUrl(this.config, `/og/${locale}/${page.image}.jpg`);

    this.setTexts(page.title, page.description);
    this.meta.updateTag({ name: 'robots', content: 'index, follow, max-image-preview:large' });
    this.meta.updateTag({ property: 'og:type', content: page.type });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ property: 'og:image:alt', content: page.title });
    this.meta.updateTag({ name: 'twitter:image', content: image });
    this.meta.updateTag({ name: 'twitter:image:alt', content: page.title });
    this.setOgLocales(locale);
    this.setLinks(page.path, url);
    this.setSchema(page.schema);
  }

  // A missing page is not indexed and points nowhere.
  notFound(title: string, description: string): void {
    this.setTexts(title, description);
    this.meta.updateTag({ name: 'robots', content: 'noindex' });
    this.removeAll('link[rel="canonical"], link[rel="alternate"][hreflang]');
    this.removeAll(`#${SCHEMA_ID}`);
  }

  private setTexts(title: string, description: string): void {
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
  }

  private setOgLocales(current: Locale): void {
    this.removeAll('meta[property="og:locale:alternate"]');

    for (const option of LOCALE_OPTIONS) {
      if (option.locale === current) {
        this.meta.updateTag({ property: 'og:locale', content: option.ogLocale });
      } else {
        this.meta.addTag({ property: 'og:locale:alternate', content: option.ogLocale }, true);
      }
    }
  }

  private setLinks(path: string, canonical: string): void {
    this.removeAll('link[rel="canonical"], link[rel="alternate"][hreflang]');
    this.addLink({ rel: 'canonical', href: canonical });

    for (const option of LOCALE_OPTIONS) {
      this.addLink({
        rel: 'alternate',
        hreflang: option.locale,
        href: pageUrl(this.config, path, option.locale),
      });
    }

    this.addLink({
      rel: 'alternate',
      hreflang: 'x-default',
      href: pageUrl(this.config, path, DEFAULT_LOCALE),
    });
  }

  private addLink(attributes: Record<string, string>): void {
    const link = this.document.createElement('link');

    for (const [name, value] of Object.entries(attributes)) {
      link.setAttribute(name, value);
    }

    this.document.head.appendChild(link);
  }

  private setSchema(nodes: readonly SchemaNode[]): void {
    let script = this.document.getElementById(SCHEMA_ID);

    if (!script) {
      script = this.document.createElement('script');
      script.id = SCHEMA_ID;
      script.setAttribute('type', 'application/ld+json');
      this.document.head.appendChild(script);
    }

    // "<" is escaped so no text can close the script element.
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': nodes,
    }).replaceAll('<', '\\u003c');
  }

  private removeAll(selector: string): void {
    this.document.head.querySelectorAll(selector).forEach((element) => element.remove());
  }
}
