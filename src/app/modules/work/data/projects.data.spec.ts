import { PROJECTS } from './projects.data';

describe('PROJECTS', () => {
  it('has unique, url-safe slugs', () => {
    const slugs = PROJECTS.map((project) => project.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
    slugs.forEach((slug) => expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/));
  });

  it('points every cover index at an existing gallery item', () => {
    PROJECTS.forEach((project) => {
      expect(project.cover.length).toBeGreaterThan(0);
      project.cover.forEach((index) => expect(project.gallery[index]).toBeDefined());
    });
  });

  it('describes every gallery image for assistive technology', () => {
    PROJECTS.forEach((project) => {
      project.gallery.forEach((item) => {
        expect(item.image.alt.trim().length).toBeGreaterThan(0);
        expect(item.caption.trim().length).toBeGreaterThan(0);
        expect(item.image.widths.length).toBeGreaterThan(0);
      });
    });
  });

  it('fills the required copy of every project', () => {
    PROJECTS.forEach((project) => {
      [project.name, project.tagline, project.summary, project.problem, project.solution].forEach(
        (text) => expect(text.trim().length).toBeGreaterThan(0),
      );
      expect(project.features.length).toBeGreaterThan(0);
      expect(project.technologies.length).toBeGreaterThan(0);
    });
  });
});
