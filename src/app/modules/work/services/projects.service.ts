import { Injectable, signal } from '@angular/core';
import { PROJECTS } from '../data/projects.data';
import { Project } from '../models/project.types';

@Injectable({ providedIn: 'root' })
export class ProjectsService {
  readonly projects: readonly Project[] = PROJECTS;

  // Slug whose cover takes part in the shared-element page transition.
  readonly activeSlug = signal<string | null>(null);

  findBySlug(slug: string): Project | undefined {
    return this.projects.find((project) => project.slug === slug);
  }

  nextAfter(slug: string): Project {
    const index = this.projects.findIndex((project) => project.slug === slug);
    return this.projects[(index + 1) % this.projects.length];
  }
}
