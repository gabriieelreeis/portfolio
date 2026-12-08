import { GalleryShot } from '../models/project.types';

const BASE = 'assets/images/projects';

const PHONE_WIDTHS = [360, 720] as const;

export function phoneShot(
  slug: string,
  file: string,
  height: number,
  widths: readonly number[] = PHONE_WIDTHS,
): GalleryShot {
  return shot(slug, file, widths[widths.length - 1], height, widths);
}

export function wideShot(slug: string, file: string, width: number, height: number): GalleryShot {
  return shot(slug, file, width, height, [800, width]);
}

function shot(
  slug: string,
  file: string,
  width: number,
  height: number,
  widths: readonly number[],
): GalleryShot {
  return { path: `${BASE}/${slug}/${file}`, widths, width, height };
}
