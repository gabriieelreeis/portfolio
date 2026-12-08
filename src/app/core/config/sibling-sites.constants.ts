// Other sites published under the same origin (https://gabriieelreeis.github.io/<name>/).
// This app must never use these names as routes nor run inside their paths.
export const SIBLING_SITE_PATHS: readonly string[] = [
  '/escala-motoristas',
  '/crud-angular-basico',
  '/snakes',
];

export function isSiblingSitePath(pathname: string): boolean {
  const path = pathname.toLowerCase();

  return SIBLING_SITE_PATHS.some((site) => path === site || path.startsWith(`${site}/`));
}
