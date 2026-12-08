import { TestBed } from '@angular/core/testing';
import { ProjectsService } from './projects.service';

describe('ProjectsService', () => {
  let service: ProjectsService;

  beforeEach(() => {
    service = TestBed.inject(ProjectsService);
  });

  it('finds a project by slug', () => {
    const [first] = service.projects;

    expect(service.findBySlug(first.slug)).toBe(first);
    expect(service.findBySlug('does-not-exist')).toBeUndefined();
  });

  it('cycles to the first project after the last one', () => {
    const { projects } = service;
    const last = projects[projects.length - 1];

    expect(service.nextAfter(projects[0].slug)).toBe(projects[1]);
    expect(service.nextAfter(last.slug)).toBe(projects[0]);
  });
});
