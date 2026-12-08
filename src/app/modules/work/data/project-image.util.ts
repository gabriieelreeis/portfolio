import { ResponsiveImage } from '@shared';
import { GalleryItem } from '../models/project.types';

const BASE = 'assets/images/projects';

const PHONE_WIDTHS = [360, 720] as const;

export function phoneShot(
  slug: string,
  file: string,
  height: number,
  caption: string,
  widths: readonly number[] = PHONE_WIDTHS,
): GalleryItem {
  return shot(slug, file, widths[widths.length - 1], height, widths, caption);
}

export function wideShot(
  slug: string,
  file: string,
  width: number,
  height: number,
  caption: string,
): GalleryItem {
  return shot(slug, file, width, height, [800, width], caption);
}

function shot(
  slug: string,
  file: string,
  width: number,
  height: number,
  widths: readonly number[],
  caption: string,
): GalleryItem {
  const image: ResponsiveImage = {
    path: `${BASE}/${slug}/${file}`,
    widths,
    width,
    height,
    alt: caption,
  };

  return { image, caption };
}
