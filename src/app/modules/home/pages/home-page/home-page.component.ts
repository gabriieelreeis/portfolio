import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { I18nService, SITE_CONFIG, SeoService } from '@core';
import { homeSchema } from './home-page.schema';

@Component({
  selector: 'gr-home-page',
  standalone: false,
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {
  private readonly seo = inject(SeoService);
  private readonly i18n = inject(I18nService);
  private readonly config = inject(SITE_CONFIG);

  constructor() {
    effect(() => {
      const title = this.i18n.translate('seo.homeTitle');
      const description = this.i18n.translate('seo.homeDescription');

      this.seo.update({
        title,
        description,
        path: '/',
        image: 'home',
        type: 'website',
        schema: homeSchema(this.config, {
          locale: this.i18n.locale(),
          title,
          description,
          jobTitle: this.i18n.translate('seo.jobTitle'),
          faq: this.i18n.content().faq,
        }),
      });
    });
  }
}
