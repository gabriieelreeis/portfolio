import { Directive, ElementRef, inject } from '@angular/core';

// Lets the visitor drag a decorative sticker around with mouse or touch.
@Directive({
  selector: '[grDraggable]',
  standalone: false,
  host: {
    'data-cursor': 'drag',
    '[class.is-dragging]': 'dragging',
    '(pointerdown)': 'onPointerDown($event)',
    '(pointermove)': 'onPointerMove($event)',
    '(pointerup)': 'onPointerUp($event)',
    '(pointercancel)': 'onPointerUp($event)',
    '[style.touch-action]': '"none"',
    '[style.user-select]': '"none"',
    '[style.cursor]': 'dragging ? "grabbing" : "grab"',
  },
})
export class DraggableDirective {
  protected dragging = false;

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private startX = 0;
  private startY = 0;
  private offsetX = 0;
  private offsetY = 0;

  protected onPointerDown(event: PointerEvent): void {
    if (event.button !== 0) {
      return;
    }

    this.dragging = true;
    this.startX = event.clientX - this.offsetX;
    this.startY = event.clientY - this.offsetY;
    this.element.setPointerCapture(event.pointerId);
    event.preventDefault();
  }

  protected onPointerMove(event: PointerEvent): void {
    if (!this.dragging) {
      return;
    }

    this.offsetX = event.clientX - this.startX;
    this.offsetY = event.clientY - this.startY;
    this.element.style.translate = `${this.offsetX}px ${this.offsetY}px`;
  }

  protected onPointerUp(event: PointerEvent): void {
    if (!this.dragging) {
      return;
    }

    this.dragging = false;

    if (this.element.hasPointerCapture(event.pointerId)) {
      this.element.releasePointerCapture(event.pointerId);
    }
  }
}
