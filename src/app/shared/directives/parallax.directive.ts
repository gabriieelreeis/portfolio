import { Directive, ElementRef, OnDestroy, OnInit, effect, inject, input } from '@angular/core';
import { MotionService, ScrollService } from '@core';
import { InViewService } from '@core/viewport/in-view.service';

// Moves and/or rotates the element as it crosses the viewport.
// speed: vertical shift as a fraction of the distance to the viewport center.
// rotate: degrees of rotation across one full pass.
@Directive({
  selector: '[grParallax]',
  standalone: false,
})
export class ParallaxDirective implements OnInit, OnDestroy {
  readonly speed = input(0.15, { alias: 'grParallax' });
  readonly rotate = input(0, { alias: 'grParallaxRotate' });

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly scroll = inject(ScrollService);
  private readonly inView = inject(InViewService);
  private readonly motion = inject(MotionService);

  private stopFrame: (() => void) | null = null;
  private stopInView: (() => void) | null = null;
  private visible = false;
  private shift = 0;
  private lastScrollY = Number.NaN;
  private lastViewport = 0;

  constructor() {
    effect(() => {
      if (this.motion.reduced()) {
        this.detach();
        this.shift = 0;
        this.element.style.transform = '';
      } else if (this.visible) {
        this.attach();
      }
    });
  }

  ngOnInit(): void {
    this.stopInView = this.inView.observe(this.element, (visible) => {
      this.visible = visible;

      if (visible && !this.motion.reduced()) {
        this.attach();
      } else {
        this.detach();
      }
    });
  }

  ngOnDestroy(): void {
    this.detach();
    this.stopInView?.();
  }

  private attach(): void {
    if (this.stopFrame) {
      return;
    }

    this.lastScrollY = Number.NaN;

    this.stopFrame = this.scroll.onFrame(({ scrollY, viewportHeight }) => {
      if (scrollY === this.lastScrollY && viewportHeight === this.lastViewport) {
        return;
      }

      this.lastScrollY = scrollY;
      this.lastViewport = viewportHeight;

      // Read now, write after every listener has read: avoids layout thrashing.
      const rect = this.element.getBoundingClientRect();
      const center = rect.top - this.shift + rect.height / 2 - viewportHeight / 2;
      const shift = -center * this.speed();
      const angle = (center / viewportHeight) * this.rotate();

      this.shift = shift;
      queueMicrotask(() => {
        this.element.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) rotate(${angle.toFixed(2)}deg)`;
      });
    });
  }

  private detach(): void {
    this.stopFrame?.();
    this.stopFrame = null;
  }
}
