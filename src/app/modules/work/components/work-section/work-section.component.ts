import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SITE_CONFIG } from '@core';
import { ProjectsService } from '../../services/projects.service';

@Component({
  selector: 'gr-work-section',
  standalone: false,
  templateUrl: './work-section.component.html',
  styleUrl: './work-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorkSectionComponent {
  private readonly projects = inject(ProjectsService);

  protected readonly apps = this.projects.apps;
  protected readonly designs = this.projects.designs;
  protected readonly behance = inject(SITE_CONFIG).social.find((link) => link.id === 'behance');
}
