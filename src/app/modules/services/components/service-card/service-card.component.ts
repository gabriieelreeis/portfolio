import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Service } from '../../models/service.types';

@Component({
  selector: 'gr-service-card',
  standalone: false,
  templateUrl: './service-card.component.html',
  styleUrl: './service-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServiceCardComponent {
  readonly service = input.required<Service>();
  readonly index = input.required<number>();

  protected readonly number = computed(() => String(this.index() + 1).padStart(2, '0'));
}
