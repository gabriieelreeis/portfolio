export interface ScrollFrame {
  scrollY: number;
  velocity: number;
  viewportHeight: number;
  time: number;
}

export type ScrollFrameListener = (frame: ScrollFrame) => void;

export interface ScrollToOptions {
  immediate?: boolean;
  offset?: number;
}
