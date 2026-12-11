import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { BrowserFrameComponent } from './components/browser-frame/browser-frame.component';
import { MarqueeComponent } from './components/marquee/marquee.component';
import { PhoneFrameComponent } from './components/phone-frame/phone-frame.component';
import { PictureComponent } from './components/picture/picture.component';
import { SectionHeadingComponent } from './components/section-heading/section-heading.component';
import { StickerComponent } from './components/sticker/sticker.component';
import { DraggableDirective } from './directives/draggable.directive';
import { ParallaxDirective } from './directives/parallax.directive';
import { RevealDirective } from './directives/reveal.directive';
import { SplitTextDirective } from './directives/split-text.directive';
import { TiltDirective } from './directives/tilt.directive';
import { LocalePathPipe } from './pipes/locale-path.pipe';
import { TranslatePipe } from './pipes/translate.pipe';

const DECLARATIONS = [
  BrowserFrameComponent,
  MarqueeComponent,
  PhoneFrameComponent,
  PictureComponent,
  SectionHeadingComponent,
  StickerComponent,
  DraggableDirective,
  ParallaxDirective,
  RevealDirective,
  SplitTextDirective,
  TiltDirective,
  LocalePathPipe,
  TranslatePipe,
];

@NgModule({
  declarations: DECLARATIONS,
  imports: [CommonModule],
  exports: [CommonModule, ...DECLARATIONS],
})
export class SharedModule {}
