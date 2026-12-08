import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';
import { InViewService } from '@core/viewport/in-view.service';
import { RevealEffect } from './reveal.types';

// Adds .is-inview the first time the element enters the viewport (see styles/utilities/_motion.scss).
@Directive({
  selector: '[grReveal]',
  standalone: false,
  host: {
    '[attr.data-reveal]': 'effect() || "rise"',
    '[style.--reveal-delay.ms]': 'delay()',
  },
})
export class RevealDirective implements OnInit, OnDestroy {
  readonly effect = input<RevealEffect | ''>('rise', { alias: 'grReveal' });
  readonly delay = input(0, { alias: 'grRevealDelay' });

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly inView = inject(InViewService);
  private stop: (() => void) | null = null;

  ngOnInit(): void {
    this.stop = this.inView.observe(
      this.element,
      (visible) => {
        if (visible) {
          this.element.classList.add('is-inview');
        }
      },
      { once: true },
    );
  }

  ngOnDestroy(): void {
    this.stop?.();
  }
}
