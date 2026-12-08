import { ServiceTexts } from '@core';
import { PaletteColor } from '@shared';

export type ServiceIcon = 'mobile' | 'website' | 'store' | 'dashboard';

export interface ServiceBase {
  id: string;
  icon: ServiceIcon;
  technologies: readonly string[];
  color: PaletteColor;
}

export interface Service extends ServiceBase, ServiceTexts {}
