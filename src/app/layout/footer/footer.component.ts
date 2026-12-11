import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { BROWSER_WINDOW, I18nService, MotionService, SITE_CONFIG, ScrollService } from '@core';

@Component({
  selector: 'gr-footer',
  standalone: false,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent implements OnInit, OnDestroy {
  protected readonly config = inject(SITE_CONFIG);
  protected readonly motion = inject(MotionService);
  protected readonly year = new Date().getFullYear();

  private readonly scroll = inject(ScrollService);
  private readonly i18n = inject(I18nService);
  private readonly window = inject(BROWSER_WINDOW);
  private readonly now = signal(new Date());
  private readonly formatter = computed(
    () =>
      new Intl.DateTimeFormat(this.i18n.locale(), {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: this.config.location.timeZone,
      }),
  );

  // The pre-rendered page cannot know the time of the visit.
  protected readonly localTime = computed(() =>
    this.window ? this.formatter().format(this.now()) : '--:--',
  );
  private timer: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    if (!this.window) {
      return;
    }

    this.timer = setInterval(() => this.now.set(new Date()), 20_000);
  }

  ngOnDestroy(): void {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }

  protected backToTop(): void {
    this.scroll.scrollTo(0);
  }
}
