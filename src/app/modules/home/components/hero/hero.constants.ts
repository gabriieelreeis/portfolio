import { ResponsiveImage } from '@shared';

export const HERO_FIRST_NAME = Array.from('GABRIEL');
export const HERO_LAST_NAME = Array.from('REIS');

export const HERO_PHOTO: Omit<ResponsiveImage, 'alt'> = {
  path: 'assets/images/profile/gabriel-reis',
  widths: [480, 900],
  width: 900,
  height: 900,
};
