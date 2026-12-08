import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  effect,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { MotionService, ScrollService } from '@core';
import { InViewService } from '@core/viewport/in-view.service';
import { PaletteColor } from '@shared/types/palette.types';
import { MarqueeDirection } from './marquee.types';

// Infinite ticker driven by the Web Animations API. It speeds up with the scroll velocity
// and stands still when the visitor prefers reduced motion.
@Component({
  selector: 'gr-marquee',
  standalone: false,
  templateUrl: './marquee.component.html',
  styleUrl: './marquee.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MarqueeComponent implements AfterViewInit, OnDestroy {
  readonly items = input.required<readonly string[]>();
  readonly direction = input<MarqueeDirection>('left');
  readonly speed = input(70);
  readonly accent = input<PaletteColor>('sun');

  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly motion = inject(MotionService);
  private readonly scroll = inject(ScrollService);
  private readonly inView = inject(InViewService);

  private animation: Animation | null = null;
  private stopFrame: (() => void) | null = null;
  private stopInView: (() => void) | null = null;
  private ready = false;

  constructor() {
    effect(() => {
      const reduced = this.motion.reduced();

      if (this.ready) {
        this.setup(reduced);
      }
    });
  }

  ngAfterViewInit(): void {
    this.ready = true;
    this.setup(this.motion.reduced());

    this.stopInView = this.inView.observe(this.host, (visible) => {
      if (!this.animation) {
        return;
      }

      if (visible) {
        this.animation.play();
        this.attachFrame();
      } else {
        this.animation.pause();
        this.detachFrame();
      }
    });
  }

  ngOnDestroy(): void {
    this.teardown();
    this.stopInView?.();
  }

  private setup(reduced: boolean): void {
    this.teardown();

    const track = this.track().nativeElement;

    if (reduced || typeof track.animate !== 'function') {
      return;
    }

    const distance = track.scrollWidth / 2;
    const from = this.direction() === 'left' ? 0 : -distance;
    const to = this.direction() === 'left' ? -distance : 0;

    this.animation = track.animate(
      [{ transform: `translate3d(${from}px, 0, 0)` }, { transform: `translate3d(${to}px, 0, 0)` }],
      { duration: (distance / this.speed()) * 1000, iterations: Infinity, easing: 'linear' },
    );
  }

  private attachFrame(): void {
    if (this.stopFrame) {
      return;
    }

    this.stopFrame = this.scroll.onFrame(({ velocity }) => {
      const rate = 1 + Math.min(Math.abs(velocity) / 10, 4);

      if (this.animation && Math.abs(rate - this.animation.playbackRate) > 0.02) {
        this.animation.playbackRate = rate;
      }
    });
  }

  private detachFrame(): void {
    this.stopFrame?.();
    this.stopFrame = null;
  }

  private teardown(): void {
    this.detachFrame();
    this.animation?.cancel();
    this.animation = null;
  }
}
