import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { I18nService } from '@core';
import { ResponsiveImage } from '@shared';
import {
  ABOUT_FACTS,
  ABOUT_PARAGRAPHS,
  ABOUT_PORTRAIT,
  ABOUT_SNAPSHOT,
} from '../../data/about.data';

@Component({
  selector: 'gr-about-section',
  standalone: false,
  templateUrl: './about-section.component.html',
  styleUrl: './about-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutSectionComponent {
  protected readonly paragraphs = ABOUT_PARAGRAPHS;
  protected readonly facts = ABOUT_FACTS;

  private readonly i18n = inject(I18nService);

  protected readonly portrait = computed<ResponsiveImage>(() => ({
    ...ABOUT_PORTRAIT,
    alt: this.i18n.translate('hero.photoAlt'),
  }));

  protected readonly snapshot = computed<ResponsiveImage>(() => ({
    ...ABOUT_SNAPSHOT,
    alt: this.i18n.translate('about.photoAlt'),
  }));
}
