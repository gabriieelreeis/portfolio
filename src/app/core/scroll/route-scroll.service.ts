import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { NavigationEnd, NavigationStart, Router } from '@angular/router';
import { localeFromUrl, stripLocale } from '../i18n/locale-path';
import { BROWSER_WINDOW } from '../platform/browser-window.token';
import { ScrollService } from './scroll.service';

const TARGET_RETRY_MS = 50;
const TARGET_ATTEMPTS = 40;

// Scroll behavior on navigation: anchors scroll smoothly, new pages start at the top, a language
// change keeps the position and back/forward is left to the browser's own restoration.
@Injectable({ providedIn: 'root' })
export class RouteScrollService {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly scroll = inject(ScrollService);
  private readonly window = inject(BROWSER_WINDOW);

  private isPopState = false;
  private lastUrl: string | null = null;
  private timer: ReturnType<typeof setTimeout> | null = null;

  init(): void {
    if (!this.window) {
      return;
    }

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
    const previous = this.lastUrl;
    const samePage = previous !== null && stripLocale(url) === stripLocale(previous);
    this.lastUrl = url;

    if (fragment) {
      this.scrollToFragment(fragment, !samePage, TARGET_ATTEMPTS, 0);
      return;
    }

    // The first page is already where the browser put it, possibly scrolled by the visitor.
    const languageChange = samePage && localeFromUrl(url) !== localeFromUrl(previous);

    if (previous !== null && !languageChange && !this.isPopState) {
      this.scroll.scrollTo(0, { immediate: !samePage ? true : undefined });
    }
  }

  // The target section may still be rendering (lazy route).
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
