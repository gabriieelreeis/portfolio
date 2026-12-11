import { DOCUMENT } from '@angular/common';
import { Injectable, effect, inject, untracked } from '@angular/core';
import Lenis from 'lenis';
import { MotionService } from '../motion/motion.service';
import { BROWSER_WINDOW } from '../platform/browser-window.token';
import { ScrollFrame, ScrollFrameListener, ScrollToOptions } from './scroll.types';

@Injectable({ providedIn: 'root' })
export class ScrollService {
  private readonly document = inject(DOCUMENT);
  private readonly window = inject(BROWSER_WINDOW);
  private readonly motion = inject(MotionService);

  private readonly listeners = new Set<ScrollFrameListener>();
  private lenis: Lenis | null = null;
  private rafId = 0;
  private lastY = 0;
  private lastTime = 0;
  private smoothedVelocity = 0;

  constructor() {
    effect(() => {
      const smooth = !this.motion.reduced() && this.motion.finePointer();
      untracked(() => this.configure(smooth));
    });
  }

  // Runs the listener on every animation frame while at least one listener exists.
  onFrame(listener: ScrollFrameListener): () => void {
    this.listeners.add(listener);
    this.ensureLoop();

    return () => {
      this.listeners.delete(listener);
    };
  }

  scrollTo(target: number | HTMLElement, options: ScrollToOptions = {}): void {
    const immediate = options.immediate ?? this.motion.reduced();
    const offset = options.offset ?? 0;

    if (this.lenis) {
      // After a page change Lenis may still hold the height of the previous page.
      this.lenis.resize();
      this.lenis.scrollTo(target, { immediate, offset, force: true });
      return;
    }

    const top =
      typeof target === 'number'
        ? target
        : target.getBoundingClientRect().top + (this.window?.scrollY ?? 0) + offset;

    this.window?.scrollTo({ top, behavior: immediate ? 'instant' : 'smooth' });
  }

  lock(locked: boolean): void {
    if (locked) {
      this.lenis?.stop();
    } else {
      this.lenis?.start();
    }

    this.document.documentElement.classList.toggle('scroll-locked', locked);
  }

  private configure(smooth: boolean): void {
    if (!this.window) {
      return;
    }

    if (smooth && !this.lenis) {
      this.lenis = new Lenis({ autoRaf: false, lerp: 0.11, anchors: false });
      this.ensureLoop();
    } else if (!smooth && this.lenis) {
      this.lenis.destroy();
      this.lenis = null;
    }
  }

  private ensureLoop(): void {
    if (this.rafId || !this.window) {
      return;
    }

    const tick = (time: number): void => {
      this.lenis?.raf(time);
      this.emit(time);

      this.rafId =
        this.lenis || this.listeners.size > 0 ? this.window!.requestAnimationFrame(tick) : 0;
    };

    this.rafId = this.window.requestAnimationFrame(tick);
  }

  private emit(time: number): void {
    if (this.listeners.size === 0 || !this.window) {
      return;
    }

    const scrollY = this.window.scrollY;
    const elapsed = Math.max(time - this.lastTime, 1);
    const raw = ((scrollY - this.lastY) / elapsed) * 16.67;

    this.smoothedVelocity += (raw - this.smoothedVelocity) * 0.18;
    this.lastY = scrollY;
    this.lastTime = time;

    const frame: ScrollFrame = {
      scrollY,
      velocity: this.smoothedVelocity,
      viewportHeight: this.window.innerHeight,
      time,
    };

    this.listeners.forEach((listener) => listener(frame));
  }
}
