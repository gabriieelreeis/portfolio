import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  effect,
  inject,
} from '@angular/core';
import { I18nService, SeoService } from '@core';

@Component({
  selector: 'gr-not-found-page',
  standalone: false,
  templateUrl: './not-found-page.component.html',
  styleUrl: './not-found-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundPageComponent implements OnInit, OnDestroy {
  private readonly seo = inject(SeoService);
  private readonly i18n = inject(I18nService);

  constructor() {
    effect(() =>
      this.seo.update({
        title: this.i18n.translate('seo.notFoundTitle'),
        description: this.i18n.translate('notFound.lead'),
        path: '/',
      }),
    );
  }

  ngOnInit(): void {
    this.seo.setNoIndex(true);
  }

  ngOnDestroy(): void {
    this.seo.setNoIndex(false);
  }
}
