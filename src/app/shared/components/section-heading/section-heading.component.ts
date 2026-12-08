import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { PaletteColor } from '@shared/types/palette.types';

@Component({
  selector: 'gr-section-heading',
  standalone: false,
  templateUrl: './section-heading.component.html',
  styleUrl: './section-heading.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionHeadingComponent {
  readonly index = input.required<string>();
  readonly eyebrow = input.required<string>();
  readonly heading = input.required<string>();
  readonly lead = input('');
  readonly headingId = input.required<string>();
  readonly tone = input<PaletteColor>('sun');
}
