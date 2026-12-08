import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ServiceIcon } from '../../models/service.types';

// Line illustrations drawn for this site.
@Component({
  selector: 'gr-service-icon',
  standalone: false,
  templateUrl: './service-icon.component.html',
  styleUrl: './service-icon.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class ServiceIconComponent {
  readonly icon = input.required<ServiceIcon>();
}
