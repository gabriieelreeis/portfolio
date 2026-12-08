import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnDestroy, inject, signal } from '@angular/core';
import { SITE_CONFIG, ScrollService } from '@core';

const HIDE_AFTER = 320;
const SCROLLED_AFTER = 24;

@Component({
  selector: 'gr-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.is-hidden]': 'hidden() && !menuOpen()',
    '[class.is-scrolled]': 'scrolled()',
    '[class.is-open]': 'menuOpen()',
    '(window:scroll)': 'onScroll()',
    '(document:keydown.escape)': 'closeMenu()',
  },
})
export class HeaderComponent implements OnDestroy {
  protected readonly config = inject(SITE_CONFIG);
  protected readonly menuOpen = signal(false);
  protected readonly hidden = signal(false);
  protected readonly scrolled = signal(false);

  private readonly document = inject(DOCUMENT);
  private readonly scroll = inject(ScrollService);
  private lastY = 0;

  ngOnDestroy(): void {
    this.setMenu(false);
  }

  protected toggleMenu(): void {
    this.setMenu(!this.menuOpen());
  }

  protected closeMenu(): void {
    this.setMenu(false);
  }

  protected onScroll(): void {
    const y = this.document.defaultView?.scrollY ?? 0;
    const delta = y - this.lastY;

    this.scrolled.set(y > SCROLLED_AFTER);

    if (Math.abs(delta) > 6) {
      this.hidden.set(delta > 0 && y > HIDE_AFTER);
      this.lastY = y;
    }
  }

  private setMenu(open: boolean): void {
    if (open === this.menuOpen()) {
      return;
    }

    this.menuOpen.set(open);
    this.scroll.lock(open);

    // Keep keyboard and screen readers inside the open menu.
    for (const selector of ['main', 'gr-footer']) {
      this.document.querySelector(selector)?.toggleAttribute('inert', open);
    }
  }
}
