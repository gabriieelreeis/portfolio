import { DOCUMENT } from '@angular/common';
import { Directive, ElementRef, OnDestroy, effect, inject, input } from '@angular/core';
import { BROWSER_WINDOW } from '@core';
import { InViewService } from '@core/viewport/in-view.service';
import { SplitMode } from './split-text.types';

// Renders the text as masked units that rise one by one. The full text stays available to
// assistive technology through a visually hidden copy.
@Directive({
  selector: '[grSplitText]',
  standalone: false,
  host: { 'data-split': '' },
})
export class SplitTextDirective implements OnDestroy {
  readonly text = input.required<string>({ alias: 'grSplitText' });
  readonly mode = input<SplitMode>('words', { alias: 'grSplitTextMode' });

  private readonly document = inject(DOCUMENT);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly inView = inject(InViewService);
  private readonly window = inject(BROWSER_WINDOW);
  private readonly stop: () => void;

  constructor() {
    effect(() => this.render(this.text(), this.mode()));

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
    this.stop();
  }

  private render(text: string, mode: SplitMode): void {
    // The pre-rendered page carries the plain text, once, for crawlers.
    if (!this.window) {
      this.element.textContent = text;
      return;
    }

    const label = this.document.createElement('span');
    label.className = 'visually-hidden';
    label.textContent = text;

    const visual = this.document.createElement('span');
    visual.setAttribute('aria-hidden', 'true');

    let index = 0;

    text.split(' ').forEach((word, wordIndex, words) => {
      const mask = this.document.createElement('span');
      mask.className = 'split-mask';

      const units = mode === 'chars' ? Array.from(word) : [word];

      for (const unit of units) {
        const span = this.document.createElement('span');
        span.className = 'split-unit';
        span.style.setProperty('--i', String(index++));
        span.textContent = unit;
        mask.appendChild(span);
      }

      visual.appendChild(mask);

      if (wordIndex < words.length - 1) {
        visual.appendChild(this.document.createTextNode(' '));
      }
    });

    this.element.replaceChildren(label, visual);
  }
}
