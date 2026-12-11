import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { InjectionToken, PLATFORM_ID, inject } from '@angular/core';

// The window only in the browser: null while the pages are pre-rendered at build time, so
// scroll, animation and storage code stays off there.
export const BROWSER_WINDOW = new InjectionToken<(Window & typeof globalThis) | null>(
  'BROWSER_WINDOW',
  {
    providedIn: 'root',
    factory: () => (isPlatformBrowser(inject(PLATFORM_ID)) ? inject(DOCUMENT).defaultView : null),
  },
);
