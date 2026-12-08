import { Directive, ElementRef, inject, input } from '@angular/core';
import { MotionService } from '@core';

const DEFAULT_TILT = 6;

// Exposes pointer position as CSS variables (--tilt-x, --tilt-y in degrees, --pointer-x/y in %)
// so the host stylesheet can tilt the card towards the pointer.
@Directive({
  selector: '[grTilt]',
  standalone: false,
  host: {
    '(pointermove)': 'onMove($event)',
    '(pointerleave)': 'onLeave()',
  },
})
export class TiltDirective {
  readonly max = input(DEFAULT_TILT, {
    alias: 'grTilt',
    transform: (value: number | string) => Number(value) || DEFAULT_TILT,
  });

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly motion = inject(MotionService);

  protected onMove(event: PointerEvent): void {
    if (event.pointerType !== 'mouse' || this.motion.reduced()) {
      return;
    }

    const rect = this.element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const max = this.max();

    this.element.style.setProperty('--tilt-x', `${((0.5 - y) * max).toFixed(2)}deg`);
    this.element.style.setProperty('--tilt-y', `${((x - 0.5) * max).toFixed(2)}deg`);
    this.element.style.setProperty('--pointer-x', `${(x * 100).toFixed(1)}%`);
    this.element.style.setProperty('--pointer-y', `${(y * 100).toFixed(1)}%`);
  }

  protected onLeave(): void {
    this.element.style.setProperty('--tilt-x', '0deg');
    this.element.style.setProperty('--tilt-y', '0deg');
  }
}
