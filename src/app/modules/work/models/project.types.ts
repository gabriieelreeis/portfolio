import { PaletteColor, ResponsiveImage } from '@shared';

export type ProjectDevice = 'phone' | 'tv' | 'browser';

export interface GalleryItem {
  image: ResponsiveImage;
  caption: string;
}

export interface Project {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  summary: string;
  problem: string;
  solution: string;
  features: readonly string[];
  highlights?: readonly string[];
  technologies: readonly string[];
  role: string;
  platforms: string;
  status?: string;
  year?: string;
  note?: string;
  repoUrl?: string;
  color: PaletteColor;
  device: ProjectDevice;
  featured: boolean;
  // Indexes of the gallery items used on the cover (front device first).
  cover: readonly number[];
  gallery: readonly GalleryItem[];
}
