import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { PaletteColor } from '@shared/types/palette.types';
import { StickerShape } from './sticker.types';

// Decorative SVG shapes drawn for this site (ink outline + flat fill).
@Component({
  selector: 'gr-sticker',
  standalone: false,
  templateUrl: './sticker.component.html',
  styleUrl: './sticker.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
    '[style.--sticker-fill]': '"var(--color-" + color() + ")"',
  },
})
export class StickerComponent {
  readonly shape = input.required<StickerShape>();
  readonly color = input<PaletteColor>('tangerine');
}
