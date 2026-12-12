import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { I18nService, SITE_CONFIG, SeoService } from '@core';
import { Project, ProjectsService } from '@modules/work';
import { INSTALL_STEP_KEYS } from './project-detail-page.constants';
import { projectSchema } from './project-detail-page.schema';

interface MetaEntry {
  label: string;
  value: string;
}

@Component({
  selector: 'gr-project-detail-page',
  standalone: false,
  templateUrl: './project-detail-page.component.html',
  styleUrl: './project-detail-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectDetailPageComponent {
  // Bound from the route resolver. It only tells which project is open: the text shown
  // comes from the projects service, so it follows the language.
  readonly resolved = input.required<Project>();

  private readonly projects = inject(ProjectsService);
  private readonly seo = inject(SeoService);
  private readonly i18n = inject(I18nService);
  private readonly config = inject(SITE_CONFIG);

  protected readonly installSteps = INSTALL_STEP_KEYS;

  protected readonly project = computed(
    () => this.projects.findBySlug(this.resolved().slug) ?? this.resolved(),
  );

  protected readonly design = computed(() => this.project().device === 'artwork');

  protected readonly next = computed(() => this.projects.nextAfter(this.project().slug));

  protected readonly meta = computed<readonly MetaEntry[]>(() => {
    const project = this.project();
    const entries: MetaEntry[] = [
      { label: this.i18n.translate('project.role'), value: project.role },
      {
        label: this.i18n.translate(
          this.design() ? 'project.design.platforms' : 'project.platforms',
        ),
        value: project.platforms,
      },
    ];

    if (project.year) {
      entries.push({ label: this.i18n.translate('project.year'), value: project.year });
    }

    if (project.status) {
      entries.push({ label: this.i18n.translate('project.status'), value: project.status });
    }

    return entries;
  });

  constructor() {
    effect(() => {
      const project = this.project();

      this.projects.activeSlug.set(project.slug);
      this.seo.update({
        title: project.seoTitle,
        description: project.seoDescription,
        path: `/trabalhos/${project.slug}`,
        image: project.slug,
        type: 'article',
        schema: projectSchema(this.config, {
          locale: this.i18n.locale(),
          project,
          jobTitle: this.i18n.translate('seo.jobTitle'),
          about: this.i18n.content().faq[0].answer,
          workLabel: this.i18n.translate('nav.work'),
        }),
      });
    });
  }

  protected activateNext(): void {
    this.projects.activeSlug.set(this.next().slug);
  }
}
