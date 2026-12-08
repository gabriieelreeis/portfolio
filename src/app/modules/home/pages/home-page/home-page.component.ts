import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  afterNextRender,
  effect,
  inject,
  signal,
} from '@angular/core';
import { I18nService, SeoService } from '@core';
import { IntroService } from '@core/motion/intro.service';
import { HOME_SECTION_COUNT, HOME_SECTION_STEP_MS } from './home-page.constants';

@Component({
  selector: 'gr-home-page',
  standalone: false,
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent implements OnDestroy {
  private readonly seo = inject(SeoService);
  private readonly i18n = inject(I18nService);
  private readonly intro = inject(IntroService);
  private timer: ReturnType<typeof setTimeout> | null = null;

  // On the first visit the sections below the hero are rendered one per task, right after the
  // first paint, so the page shows up sooner on slow devices. Later visits render everything.
  protected readonly visibleSections = signal(this.intro.done() ? HOME_SECTION_COUNT : 0);

  constructor() {
    afterNextRender(() => this.renderNextSection());

    effect(() =>
      this.seo.update({
        title: this.i18n.translate('seo.homeTitle'),
        description: this.i18n.translate('seo.homeDescription'),
        path: '/',
      }),
    );
  }

  ngOnDestroy(): void {
    if (this.timer) {
      clearTimeout(this.timer);
    }
  }

  private renderNextSection(): void {
    if (this.visibleSections() >= HOME_SECTION_COUNT) {
      return;
    }

    this.timer = setTimeout(() => {
      this.visibleSections.update((count) => count + 1);
      this.renderNextSection();
    }, HOME_SECTION_STEP_MS);
  }
}
