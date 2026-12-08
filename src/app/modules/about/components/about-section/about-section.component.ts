import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { I18nService } from '@core';
import { ResponsiveImage } from '@shared';
import { ABOUT_FACT_COLORS, ABOUT_PORTRAIT, ABOUT_SNAPSHOT } from '../../data/about.data';
import { AboutFact } from '../../models/about.types';

@Component({
  selector: 'gr-about-section',
  standalone: false,
  templateUrl: './about-section.component.html',
  styleUrl: './about-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutSectionComponent {
  private readonly i18n = inject(I18nService);

  protected readonly paragraphs = computed(() => this.i18n.content().about.paragraphs);
  protected readonly snapshotCaption = computed(() => this.i18n.content().about.snapshotCaption);
  protected readonly facts = computed<readonly AboutFact[]>(() =>
    this.i18n
      .content()
      .about.facts.map((label, index) => ({ label, color: ABOUT_FACT_COLORS[index] })),
  );

  protected readonly portrait = computed<ResponsiveImage>(() => ({
    ...ABOUT_PORTRAIT,
    alt: this.i18n.translate('hero.photoAlt'),
  }));

  protected readonly snapshot = computed<ResponsiveImage>(() => ({
    ...ABOUT_SNAPSHOT,
    alt: this.i18n.translate('about.photoAlt'),
  }));
}
