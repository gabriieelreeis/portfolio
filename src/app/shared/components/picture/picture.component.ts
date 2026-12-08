import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ResponsiveImage } from '@shared/types/image.types';

@Component({
  selector: 'gr-picture',
  standalone: false,
  templateUrl: './picture.component.html',
  styleUrl: './picture.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PictureComponent {
  readonly image = input.required<ResponsiveImage>();
  readonly sizes = input('100vw');
  readonly priority = input(false);

  protected readonly avif = computed(() => this.srcset('avif'));
  protected readonly webp = computed(() => this.srcset('webp'));
  protected readonly fallback = computed(() => {
    const image = this.image();
    return `${image.path}-${image.widths[image.widths.length - 1]}.webp`;
  });

  private srcset(extension: 'avif' | 'webp'): string {
    const image = this.image();
    return image.widths.map((width) => `${image.path}-${width}.${extension} ${width}w`).join(', ');
  }
}
