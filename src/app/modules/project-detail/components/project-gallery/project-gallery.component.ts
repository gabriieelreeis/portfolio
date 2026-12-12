import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { MotionService } from '@core';
import { GalleryItem, Project } from '@modules/work';

@Component({
  selector: 'gr-project-gallery',
  standalone: false,
  templateUrl: './project-gallery.component.html',
  styleUrl: './project-gallery.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectGalleryComponent {
  readonly project = input.required<Project>();

  protected readonly design = computed(() => this.project().device === 'artwork');

  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');
  private readonly motion = inject(MotionService);

  private dragging = false;
  private startX = 0;
  private startScroll = 0;

  protected ratio(item: GalleryItem): string {
    return `${item.image.width} / ${item.image.height}`;
  }

  protected step(direction: 1 | -1): void {
    const track = this.track().nativeElement;
    const item = track.querySelector<HTMLElement>('.gallery__item');
    const distance = item ? item.getBoundingClientRect().width + 32 : track.clientWidth * 0.8;

    track.scrollBy({
      left: direction * distance,
      behavior: this.motion.reduced() ? 'instant' : 'smooth',
    });
  }

  // Mouse drag scrolls the strip; touch uses native scrolling.
  protected onPointerDown(event: PointerEvent): void {
    if (event.pointerType !== 'mouse' || event.button !== 0) {
      return;
    }

    const track = this.track().nativeElement;
    this.dragging = true;
    this.startX = event.clientX;
    this.startScroll = track.scrollLeft;
    track.setPointerCapture(event.pointerId);
    track.classList.add('is-dragging');
  }

  protected onPointerMove(event: PointerEvent): void {
    if (this.dragging) {
      this.track().nativeElement.scrollLeft = this.startScroll - (event.clientX - this.startX);
    }
  }

  protected onPointerUp(event: PointerEvent): void {
    if (!this.dragging) {
      return;
    }

    const track = this.track().nativeElement;
    this.dragging = false;
    track.classList.remove('is-dragging');

    if (track.hasPointerCapture(event.pointerId)) {
      track.releasePointerCapture(event.pointerId);
    }
  }
}
