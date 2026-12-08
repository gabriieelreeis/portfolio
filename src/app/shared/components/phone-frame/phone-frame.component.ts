import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'gr-phone-frame',
  standalone: false,
  templateUrl: './phone-frame.component.html',
  styleUrl: './phone-frame.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PhoneFrameComponent {}
