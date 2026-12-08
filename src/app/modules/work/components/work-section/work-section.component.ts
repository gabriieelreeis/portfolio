import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ProjectsService } from '../../services/projects.service';

@Component({
  selector: 'gr-work-section',
  standalone: false,
  templateUrl: './work-section.component.html',
  styleUrl: './work-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorkSectionComponent {
  protected readonly projects = inject(ProjectsService).projects;
}
