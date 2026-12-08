import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Project } from '../../models/project.types';
import { ProjectsService } from '../../services/projects.service';

const VISIBLE_TECHNOLOGIES = 4;

@Component({
  selector: 'gr-project-card',
  standalone: false,
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.is-featured]': 'project().featured' },
})
export class ProjectCardComponent {
  readonly project = input.required<Project>();
  readonly index = input.required<number>();

  private readonly projects = inject(ProjectsService);

  protected readonly number = computed(() => String(this.index() + 1).padStart(2, '0'));
  protected readonly technologies = computed(() =>
    this.project().technologies.slice(0, VISIBLE_TECHNOLOGIES),
  );
  protected readonly active = computed(() => this.projects.activeSlug() === this.project().slug);

  protected activate(): void {
    this.projects.activeSlug.set(this.project().slug);
  }
}
