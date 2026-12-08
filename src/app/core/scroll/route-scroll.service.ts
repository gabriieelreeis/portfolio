import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { NavigationEnd, NavigationStart, Router } from '@angular/router';
import { ScrollService } from './scroll.service';

const TARGET_RETRY_MS = 50;
const TARGET_ATTEMPTS = 40;

// Scroll behavior on navigation: anchors scroll smoothly, new pages start at the top,
// and back/forward is left to the browser's own restoration.
@Injectable({ providedIn: 'root' })
export class RouteScrollService {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly scroll = inject(ScrollService);

  private isPopState = false;
  private lastPath = '';
  private timer: ReturnType<typeof setTimeout> | null = null;

  init(): void {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        this.isPopState = event.navigationTrigger === 'popstate';
      }

      if (event instanceof NavigationEnd) {
        this.handle(event.urlAfterRedirects);
      }
    });
  }

  private handle(url: string): void {
    const tree = this.router.parseUrl(url);
    const fragment = tree.fragment;
    const path = url.split('#')[0];
    const samePage = path === this.lastPath;
    this.lastPath = path;

    if (fragment) {
      this.scrollToFragment(fragment, !samePage, TARGET_ATTEMPTS, 0);
      return;
    }

    if (!this.isPopState) {
      this.scroll.scrollTo(0, { immediate: !samePage ? true : undefined });
    }
  }

  // The target section may still be rendering (lazy route, staged home sections).
  private scrollToFragment(
    fragment: string,
    immediate: boolean,
    attempts: number,
    delay: number,
  ): void {
    if (this.timer) {
      clearTimeout(this.timer);
    }

    this.timer = setTimeout(() => {
      const target = this.document.getElementById(fragment);

      if (target) {
        this.scroll.scrollTo(target, { immediate: immediate ? true : undefined });
      } else if (attempts > 0) {
        this.scrollToFragment(fragment, immediate, attempts - 1, TARGET_RETRY_MS);
      }
    }, delay);
  }
}
