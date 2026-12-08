import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { BrowserFrameVariant } from './browser-frame.types';

@Component({
  selector: 'gr-browser-frame',
  standalone: false,
  templateUrl: './browser-frame.component.html',
  styleUrl: './browser-frame.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.is-tv]': 'variant() === "tv"' },
})
export class BrowserFrameComponent {
  readonly variant = input<BrowserFrameVariant>('browser');
  readonly label = input('');
}
