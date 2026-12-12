import { Injectable, computed, inject, signal } from '@angular/core';
import { I18nService } from '@core';
import { PROJECT_BASES } from '../data/projects.data';
import { localizeProject } from '../data/localize-project';
import { Project } from '../models/project.types';

@Injectable({ providedIn: 'root' })
export class ProjectsService {
  private readonly i18n = inject(I18nService);

  // Slug whose cover takes part in the shared-element page transition.
  readonly activeSlug = signal<string | null>(null);

  readonly projects = computed<readonly Project[]>(() => {
    const texts = this.i18n.content().projects;

    return PROJECT_BASES.map((base) => localizeProject(base, texts[base.slug]));
  });

  // The design pieces are listed apart, after the apps and sites.
  readonly apps = computed(() => this.projects().filter((project) => project.device !== 'artwork'));
  readonly designs = computed(() =>
    this.projects().filter((project) => project.device === 'artwork'),
  );

  findBySlug(slug: string): Project | undefined {
    return this.projects().find((project) => project.slug === slug);
  }

  nextAfter(slug: string): Project {
    const projects = this.projects();
    const index = projects.findIndex((project) => project.slug === slug);

    return projects[(index + 1) % projects.length];
  }
}
