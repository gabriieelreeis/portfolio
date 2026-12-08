import { ProjectTexts } from '@core';
import { GalleryItem, Project, ProjectBase } from '../models/project.types';

export function localizeProject(base: ProjectBase, texts: ProjectTexts): Project {
  const { gallery: shots, ...rest } = base;
  const { gallery: captions, ...copy } = texts;

  const gallery: readonly GalleryItem[] = shots.map((shot, index) => ({
    image: { ...shot, alt: captions[index] },
    caption: captions[index],
  }));

  return { ...rest, ...copy, gallery };
}
