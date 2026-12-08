import { InjectionToken } from '@angular/core';
import { SITE_CONFIG_VALUE } from './site.config';
import { SiteConfig } from './site-config.types';

export const SITE_CONFIG = new InjectionToken<SiteConfig>('SITE_CONFIG', {
  providedIn: 'root',
  factory: () => SITE_CONFIG_VALUE,
});
