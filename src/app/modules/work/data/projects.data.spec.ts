import { DICTIONARY_LOADERS, LOCALES } from '@core';
import { PROJECT_BASES } from './projects.data';
import { localizeProject } from './localize-project';

describe('PROJECT_BASES', () => {
  it('has unique, url-safe slugs', () => {
    const slugs = PROJECT_BASES.map((project) => project.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
    slugs.forEach((slug) => expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/));
  });

  it('lists the design pieces after the apps and sites', () => {
    const designs = PROJECT_BASES.map((project) => project.device === 'artwork');

    expect(designs).toEqual([...designs].sort((a, b) => Number(a) - Number(b)));
  });

  it('points every cover index at an existing gallery item', () => {
    PROJECT_BASES.forEach((project) => {
      expect(project.cover.length).toBeGreaterThan(0);
      project.cover.forEach((index) => expect(project.gallery[index]).toBeDefined());
    });
  });

  it('gives every gallery image at least one width', () => {
    PROJECT_BASES.forEach((project) =>
      project.gallery.forEach((shot) => expect(shot.widths.length).toBeGreaterThan(0)),
    );
  });
});

describe('project copy', () => {
  it.each(LOCALES)('is complete and describes every image in %s', async (locale) => {
    const { content } = await DICTIONARY_LOADERS[locale]();

    expect(Object.keys(content.projects).sort()).toEqual(
      PROJECT_BASES.map((project) => project.slug).sort(),
    );

    PROJECT_BASES.forEach((base) => {
      const project = localizeProject(base, content.projects[base.slug]);

      [project.name, project.tagline, project.summary, project.problem, project.solution].forEach(
        (text) => expect(text.trim().length).toBeGreaterThan(0),
      );
      expect(project.features.length).toBeGreaterThan(0);
      expect(project.technologies.length).toBeGreaterThan(0);
      expect(project.gallery).toHaveLength(base.gallery.length);
      project.gallery.forEach((item) => {
        expect(item.image.alt.trim().length).toBeGreaterThan(0);
        expect(item.caption).toBe(item.image.alt);
      });
    });
  });
});
