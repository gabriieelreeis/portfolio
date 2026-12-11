import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { BROWSER_WINDOW, I18nService, MotionService } from '@core';
import { filter } from 'rxjs';
import { CursorState } from './cursor.types';

const FOLLOW = 0.2;

// A sticker that follows the pointer (mouse only). The native cursor stays visible.
@Component({
  selector: 'gr-cursor',
  standalone: false,
  templateUrl: './cursor.component.html',
  styleUrl: './cursor.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
    '[class.is-visible]': 'visible()',
    '[attr.data-state]': 'state()',
  },
})
export class CursorComponent implements OnDestroy {
  protected readonly state = signal<CursorState>('default');
  protected readonly visible = signal(false);
  protected readonly label = computed(() => {
    switch (this.state()) {
      case 'view':
        return this.i18n.translate('common.view');
      case 'drag':
        return this.i18n.translate('common.drag');
      default:
        return '';
    }
  });

  private readonly document = inject(DOCUMENT);
  private readonly window = inject(BROWSER_WINDOW);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly motion = inject(MotionService);
  private readonly i18n = inject(I18nService);

  private targetX = 0;
  private targetY = 0;
  private x = 0;
  private y = 0;
  private rafId = 0;
  private listening = false;

  private readonly onMove = (event: PointerEvent): void => {
    if (event.pointerType !== 'mouse') {
      return;
    }

    this.targetX = event.clientX;
    this.targetY = event.clientY;

    if (!this.visible()) {
      this.x = this.targetX;
      this.y = this.targetY;
      this.visible.set(true);
    }

    this.state.set(this.resolveState(event.target));
    this.ensureLoop();
  };

  private readonly onLeave = (): void => this.visible.set(false);

  constructor() {
    // The element under the pointer changes with the page: drop the previous label.
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.state.set('default'));

    effect(() => {
      const enabled = this.motion.finePointer() && !this.motion.reduced();

      if (enabled) {
        this.listen();
      } else {
        this.unlisten();
      }
    });
  }

  ngOnDestroy(): void {
    this.unlisten();
  }

  private listen(): void {
    if (this.listening) {
      return;
    }

    this.listening = true;
    this.document.addEventListener('pointermove', this.onMove, { passive: true });
    this.document.documentElement.addEventListener('pointerleave', this.onLeave);
  }

  private unlisten(): void {
    this.listening = false;
    this.visible.set(false);
    this.document.removeEventListener('pointermove', this.onMove);
    this.document.documentElement.removeEventListener('pointerleave', this.onLeave);
    this.window?.cancelAnimationFrame(this.rafId);
    this.rafId = 0;
  }

  private resolveState(target: EventTarget | null): CursorState {
    if (!(target instanceof Element)) {
      return 'default';
    }

    const marked = target.closest<HTMLElement>('[data-cursor]');

    if (marked) {
      return marked.dataset['cursor'] === 'drag' ? 'drag' : 'view';
    }

    return target.closest('a, button') ? 'link' : 'default';
  }

  private ensureLoop(): void {
    if (this.rafId || !this.window) {
      return;
    }

    const tick = (): void => {
      this.x += (this.targetX - this.x) * FOLLOW;
      this.y += (this.targetY - this.y) * FOLLOW;
      this.element.style.transform = `translate3d(${this.x.toFixed(1)}px, ${this.y.toFixed(1)}px, 0)`;

      const settled =
        Math.abs(this.targetX - this.x) < 0.1 && Math.abs(this.targetY - this.y) < 0.1;

      this.rafId = settled ? 0 : this.window!.requestAnimationFrame(tick);
    };

    this.rafId = this.window.requestAnimationFrame(tick);
  }
}
