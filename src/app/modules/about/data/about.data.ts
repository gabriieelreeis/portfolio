import { PaletteColor, ResponsiveImage } from '@shared';

// Copy lives in assets/i18n/<locale>/content.json; the colors follow the order of the facts.
export const ABOUT_FACT_COLORS: readonly PaletteColor[] = ['sun', 'mint', 'pink', 'tangerine'];

export const ABOUT_PORTRAIT: Omit<ResponsiveImage, 'alt'> = {
  path: 'assets/images/profile/gabriel-reis',
  widths: [480, 900],
  width: 900,
  height: 900,
};

export const ABOUT_SNAPSHOT: Omit<ResponsiveImage, 'alt'> = {
  path: 'assets/images/profile/gabriel-reis-sofa',
  widths: [172],
  width: 172,
  height: 172,
};
