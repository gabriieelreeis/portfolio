import { ProjectTexts } from '@core';
import { PaletteColor, ResponsiveImage } from '@shared';

export type ProjectDevice = 'phone' | 'tv' | 'browser';

// A gallery image before its description is known (the text depends on the language).
export type GalleryShot = Omit<ResponsiveImage, 'alt'>;

export interface GalleryItem {
  image: ResponsiveImage;
  caption: string;
}

// Everything about a project that does not change with the language.
export interface ProjectBase {
  slug: string;
  year?: string;
  repoUrl?: string;
  color: PaletteColor;
  device: ProjectDevice;
  featured: boolean;
  // Indexes of the gallery items used on the cover (front device first).
  cover: readonly number[];
  gallery: readonly GalleryShot[];
}

export interface Project extends Omit<ProjectBase, 'gallery'>, Omit<ProjectTexts, 'gallery'> {
  gallery: readonly GalleryItem[];
}
