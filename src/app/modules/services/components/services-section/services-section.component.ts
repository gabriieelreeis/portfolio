import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SERVICES } from '../../data/services.data';
import { TECHNOLOGIES, TECHNOLOGIES_SECONDARY } from '../../data/technologies.data';

@Component({
  selector: 'gr-services-section',
  standalone: false,
  templateUrl: './services-section.component.html',
  styleUrl: './services-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicesSectionComponent {
  protected readonly services = SERVICES;
  protected readonly technologies = TECHNOLOGIES;
  protected readonly technologiesSecondary = TECHNOLOGIES_SECONDARY;
}
