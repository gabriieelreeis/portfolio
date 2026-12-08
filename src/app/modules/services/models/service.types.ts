import { PaletteColor } from '@shared';

export type ServiceIcon = 'mobile' | 'website' | 'store' | 'dashboard';

export interface Service {
  id: string;
  icon: ServiceIcon;
  title: string;
  description: string;
  items: readonly string[];
  technologies: readonly string[];
  color: PaletteColor;
}
