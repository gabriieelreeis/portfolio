import { Injectable, signal } from '@angular/core';

// Tells the page when the opening curtain has finished, so entrance animations can start.
@Injectable({ providedIn: 'root' })
export class IntroService {
  readonly done = signal(false);

  finish(): void {
    this.done.set(true);
  }
}
