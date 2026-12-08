import { TestBed } from '@angular/core/testing';
import { I18nService } from '@core';
import { ProjectsService } from './projects.service';

describe('ProjectsService', () => {
  let service: ProjectsService;

  beforeEach(() => {
    service = TestBed.inject(ProjectsService);
  });

  it('finds a project by slug', () => {
    const [first] = service.projects();

    expect(service.findBySlug(first.slug)).toBe(first);
    expect(service.findBySlug('does-not-exist')).toBeUndefined();
  });

  it('cycles to the first project after the last one', () => {
    const projects = service.projects();
    const last = projects[projects.length - 1];

    expect(service.nextAfter(projects[0].slug)).toBe(projects[1]);
    expect(service.nextAfter(last.slug)).toBe(projects[0]);
  });

  it('follows the language', async () => {
    const slug = 'streaming-tv';

    expect(service.findBySlug(slug)?.name).toBe('Streaming para TV');

    await TestBed.inject(I18nService).use('en');

    expect(service.findBySlug(slug)?.name).toBe('TV Streaming');
    expect(service.findBySlug(slug)?.slug).toBe(slug);
  });
});
