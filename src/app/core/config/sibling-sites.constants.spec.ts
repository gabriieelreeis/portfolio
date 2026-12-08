import { PROJECT_BASES } from '@modules/work/data/projects.data';
import { SIBLING_SITE_PATHS, isSiblingSitePath } from './sibling-sites.constants';

describe('isSiblingSitePath', () => {
  it('matches the other sites of the shared origin', () => {
    expect(isSiblingSitePath('/escala-motoristas/')).toBe(true);
    expect(isSiblingSitePath('/escala-motoristas/qualquer/rota')).toBe(true);
    expect(isSiblingSitePath('/snakes')).toBe(true);
    expect(isSiblingSitePath('/CRUD-angular-basico/index.html')).toBe(true);
  });

  it('lets the pages of this site through', () => {
    expect(isSiblingSitePath('/')).toBe(false);
    expect(isSiblingSitePath('/trabalhos/mei-facil')).toBe(false);
    expect(isSiblingSitePath('/escala-motoristas-novo')).toBe(false);
  });

  it('keeps this site routes away from the sibling names', () => {
    const paths = ['/trabalhos', ...PROJECT_BASES.map((project) => `/${project.slug}`)];

    paths.forEach((path) => expect(SIBLING_SITE_PATHS).not.toContain(path));
  });
});
