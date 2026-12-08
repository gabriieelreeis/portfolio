import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { I18nService, SITE_CONFIG } from '@core';
import { IntroService } from '@core/motion/intro.service';
import { TECHNOLOGIES } from '@modules/services/data/technologies.data';
import { ResponsiveImage } from '@shared';
import { HERO_FIRST_NAME, HERO_LAST_NAME, HERO_PHOTO } from './hero.constants';

@Component({
  selector: 'gr-hero',
  standalone: false,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent {
  protected readonly intro = inject(IntroService);
  protected readonly config = inject(SITE_CONFIG);
  protected readonly firstName = HERO_FIRST_NAME;
  protected readonly lastName = HERO_LAST_NAME;
  protected readonly technologies = TECHNOLOGIES;

  private readonly i18n = inject(I18nService);

  protected readonly photo = computed<ResponsiveImage>(() => ({
    ...HERO_PHOTO,
    alt: this.i18n.translate('hero.photoAlt'),
  }));
}
