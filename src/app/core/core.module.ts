import { NgModule, inject, provideAppInitializer } from '@angular/core';
import { MotionService } from './motion/motion.service';
import { RouteScrollService } from './scroll/route-scroll.service';

// App-wide singletons. Import only once, in AppModule.
@NgModule({
  providers: [
    provideAppInitializer(() => {
      inject(MotionService);
      inject(RouteScrollService).init();
    }),
  ],
})
export class CoreModule {
  constructor() {
    const parent = inject(CoreModule, { optional: true, skipSelf: true });

    if (parent) {
      throw new Error('CoreModule is already loaded. Import it in AppModule only.');
    }
  }
}
