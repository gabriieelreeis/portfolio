import { Injectable, inject } from '@angular/core';
import { BROWSER_WINDOW } from '../platform/browser-window.token';
import { InViewCallback, InViewOptions } from './in-view.types';

interface Entry {
  callback: InViewCallback;
  once: boolean;
}

// One shared IntersectionObserver for every reveal/parallax element on the page.
@Injectable({ providedIn: 'root' })
export class InViewService {
  private readonly window = inject(BROWSER_WINDOW);
  private readonly entries = new Map<Element, Entry>();
  private observer: IntersectionObserver | null = null;

  observe(element: Element, callback: InViewCallback, options: InViewOptions = {}): () => void {
    // While pre-rendering nothing is on screen yet.
    if (!this.window) {
      return () => undefined;
    }

    const observer = this.getObserver();

    if (!observer) {
      callback(true);
      return () => undefined;
    }

    this.entries.set(element, { callback, once: options.once ?? false });
    observer.observe(element);

    return () => this.unobserve(element);
  }

  private unobserve(element: Element): void {
    this.entries.delete(element);
    this.observer?.unobserve(element);
  }

  private getObserver(): IntersectionObserver | null {
    if (this.observer || !this.window || !('IntersectionObserver' in this.window)) {
      return this.observer;
    }

    this.observer = new IntersectionObserver(
      (records) => {
        for (const record of records) {
          const entry = this.entries.get(record.target);

          if (!entry) {
            continue;
          }

          entry.callback(record.isIntersecting);

          if (record.isIntersecting && entry.once) {
            this.unobserve(record.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
    );

    return this.observer;
  }
}
