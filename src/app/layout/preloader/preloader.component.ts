import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import { BROWSER_WINDOW, MotionService, ScrollService } from '@core';
import { IntroService } from '@core/motion/intro.service';
import { PRELOADER_COLORS, PRELOADER_COUNT_MS, PRELOADER_LEAVE_MS } from './preloader.constants';

// Opening curtain: counts to 100, then the color blocks lift one after the other.
@Component({
  selector: 'gr-preloader',
  standalone: false,
  templateUrl: './preloader.component.html',
  styleUrl: './preloader.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PreloaderComponent implements OnInit, OnDestroy {
  protected readonly colors = PRELOADER_COLORS;
  protected readonly count = signal(0);
  protected readonly leaving = signal(false);
  protected readonly removed = signal(false);

  private readonly window = inject(BROWSER_WINDOW);
  private readonly motion = inject(MotionService);
  private readonly intro = inject(IntroService);
  private readonly scroll = inject(ScrollService);
  private rafId = 0;
  private timer: ReturnType<typeof setTimeout> | null = null;

  ngOnInit(): void {
    // The curtain is part of the pre-rendered page; it only moves in the browser.
    if (!this.window) {
      return;
    }

    if (this.motion.reduced()) {
      this.removed.set(true);
      this.intro.finish();
      return;
    }

    this.scroll.lock(true);

    const start = performance.now();

    const tick = (now: number): void => {
      const progress = Math.min((now - start) / PRELOADER_COUNT_MS, 1);
      this.count.set(Math.round((1 - Math.pow(1 - progress, 3)) * 100));

      if (progress < 1) {
        this.rafId = this.window!.requestAnimationFrame(tick);
      } else {
        this.leave();
      }
    };

    this.rafId = this.window.requestAnimationFrame(tick);
  }

  ngOnDestroy(): void {
    this.window?.cancelAnimationFrame(this.rafId);

    if (this.timer) {
      clearTimeout(this.timer);
    }
  }

  private leave(): void {
    this.leaving.set(true);
    this.intro.finish();
    this.scroll.lock(false);
    this.timer = setTimeout(() => this.removed.set(true), PRELOADER_LEAVE_MS);
  }
}
