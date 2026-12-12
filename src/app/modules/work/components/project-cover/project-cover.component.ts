import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { StickerShape } from '@shared';
import { GalleryItem, Project } from '../../models/project.types';
import { ProjectCoverLayout } from './project-cover.types';

const MAX_DEVICES: Record<ProjectCoverLayout, number> = { card: 2, featured: 3, hero: 3 };

// Color block with device mockups, used on the cards and on the project page.
@Component({
  selector: 'gr-project-cover',
  standalone: false,
  templateUrl: './project-cover.component.html',
  styleUrl: './project-cover.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectCoverComponent {
  readonly project = input.required<Project>();
  readonly layout = input<ProjectCoverLayout>('card');
  readonly priority = input(false);

  protected readonly items = computed<readonly GalleryItem[]>(() => {
    const project = this.project();

    return project.cover
      .slice(0, MAX_DEVICES[this.layout()])
      .map((index) => project.gallery[index]);
  });

  protected readonly sticker = computed<StickerShape>(() =>
    this.project().device === 'phone' ? 'burst' : 'spark',
  );

  protected readonly sizes = computed(() => {
    if (this.project().device === 'phone') {
      return '(min-width: 64rem) 16rem, 34vw';
    }

    return this.project().device === 'artwork' && this.layout() === 'card'
      ? '(min-width: 64rem) 22rem, 80vw'
      : '(min-width: 64rem) 44rem, 84vw';
  });

  protected ratio(item: GalleryItem): string {
    return `${item.image.width} / ${item.image.height}`;
  }
}
