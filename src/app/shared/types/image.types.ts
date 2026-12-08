export interface ResponsiveImage {
  // Path without the "-<width>.<ext>" suffix, e.g. "assets/images/projects/x/01-home".
  path: string;
  widths: readonly number[];
  width: number;
  height: number;
  alt: string;
}
