import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import { MotionService, SITE_CONFIG, ScrollService } from '@core';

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
  protected readonly localTime = signal('');

  private readonly scroll = inject(ScrollService);
  private readonly formatter = new Intl.DateTimeFormat(this.config.locale, {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: this.config.location.timeZone,
  });
  private timer: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    this.updateTime();
    this.timer = setInterval(() => this.updateTime(), 20_000);
  }

  ngOnDestroy(): void {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }

  protected backToTop(): void {
    this.scroll.scrollTo(0);
  }

  private updateTime(): void {
    this.localTime.set(this.formatter.format(new Date()));
  }
}
