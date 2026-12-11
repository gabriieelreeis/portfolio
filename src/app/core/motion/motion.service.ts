import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { BROWSER_WINDOW } from '../platform/browser-window.token';
import {
  FINE_POINTER_QUERY,
  REDUCED_MOTION_CLASS,
  REDUCED_MOTION_QUERY,
  REDUCED_MOTION_STORAGE_KEY,
} from './motion.constants';

@Injectable({ providedIn: 'root' })
export class MotionService {
  private readonly document = inject(DOCUMENT);
  private readonly window = inject(BROWSER_WINDOW);

  private readonly systemReduced = signal(this.matches(REDUCED_MOTION_QUERY));
  private readonly userChoice = signal<boolean | null>(this.readChoice());

  readonly reduced = computed(() => this.userChoice() ?? this.systemReduced());
  readonly finePointer = signal(this.matches(FINE_POINTER_QUERY));

  constructor() {
    const query = this.window?.matchMedia?.(REDUCED_MOTION_QUERY);
    query?.addEventListener('change', (event) => this.systemReduced.set(event.matches));

    const pointer = this.window?.matchMedia?.(FINE_POINTER_QUERY);
    pointer?.addEventListener('change', (event) => this.finePointer.set(event.matches));

    effect(() => {
      this.document.documentElement.classList.toggle(REDUCED_MOTION_CLASS, this.reduced());
    });
  }

  toggle(): void {
    const next = !this.reduced();
    this.userChoice.set(next);

    try {
      this.window?.localStorage.setItem(REDUCED_MOTION_STORAGE_KEY, next ? '1' : '0');
    } catch {
      // Storage may be blocked; the choice then lasts for this visit only.
    }
  }

  private matches(query: string): boolean {
    return this.window?.matchMedia?.(query).matches ?? false;
  }

  private readChoice(): boolean | null {
    try {
      const stored = this.window?.localStorage.getItem(REDUCED_MOTION_STORAGE_KEY);
      return stored === '1' ? true : stored === '0' ? false : null;
    } catch {
      return null;
    }
  }
}
