import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { Project, ProjectsService } from '@modules/work';

// The route only matches known slugs (see projectExistsGuard), so the project always exists.
export const projectResolver: ResolveFn<Project> = (route) =>
  inject(ProjectsService).findBySlug(route.paramMap.get('slug') ?? '') as Project;
