import { inject } from '@angular/core';
import { CanMatchFn } from '@angular/router';
import { ProjectsService } from '../services/projects.service';

// Unknown slugs fall through to the not-found route, keeping the typed URL.
export const projectExistsGuard: CanMatchFn = (_route, segments) => {
  const slug = segments[1]?.path ?? '';
  return inject(ProjectsService).findBySlug(slug) !== undefined;
};
