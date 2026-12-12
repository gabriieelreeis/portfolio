import { ProjectTexts } from '@core';
import { PaletteColor, ResponsiveImage } from '@shared';

// 'artwork' is a design piece shown as it is, without a device around it.
export type ProjectDevice = 'phone' | 'tv' | 'browser' | 'artwork';

// A gallery image before its description is known (the text depends on the language).
export type GalleryShot = Omit<ResponsiveImage, 'alt'>;

export interface GalleryItem {
  image: ResponsiveImage;
  caption: string;
}

// A file offered for download on the project page.
export interface ProjectDownload {
  // Path under the site root, e.g. downloads/name.zip.
  path: string;
  version: string;
  // Size as shown to the visitor, e.g. "101 kB".
  size: string;
}

// Everything about a project that does not change with the language.
export interface ProjectBase {
  slug: string;
  year?: string;
  repoUrl?: string;
  download?: ProjectDownload;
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
