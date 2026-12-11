import { SiteConfig } from '../config/site-config.types';
import { publicPath } from '../i18n/locale-path';
import { LOCALES } from '../i18n/locale.constants';
import { Locale } from '../i18n/locale.types';
import { SchemaNode } from './seo.types';

export function absoluteUrl(config: SiteConfig, path: string): string {
  return new URL(path, config.url).toString();
}

export function pageUrl(config: SiteConfig, path: string, locale: Locale): string {
  return absoluteUrl(config, publicPath(path, locale));
}

// The same ids on every page, so search engines join them into one person and one site.
export const personRef = (config: SiteConfig): SchemaNode => ({
  '@id': absoluteUrl(config, '/#person'),
});

export const websiteRef = (config: SiteConfig): SchemaNode => ({
  '@id': absoluteUrl(config, '/#website'),
});

export function personNode(config: SiteConfig, jobTitle: string, description: string): SchemaNode {
  return {
    '@type': 'Person',
    ...personRef(config),
    name: config.name,
    url: absoluteUrl(config, '/'),
    image: absoluteUrl(config, config.photo),
    jobTitle,
    description,
    email: `mailto:${config.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: config.location.city,
      addressRegion: config.location.region,
      addressCountry: config.location.country,
    },
    knowsAbout: config.skills,
    sameAs: config.social.map((link) => link.url),
  };
}

export function websiteNode(config: SiteConfig): SchemaNode {
  return {
    '@type': 'WebSite',
    ...websiteRef(config),
    url: absoluteUrl(config, '/'),
    name: config.name,
    inLanguage: LOCALES,
    publisher: personRef(config),
  };
}
