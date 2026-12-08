import { ServiceBase } from '../models/service.types';

// Copy lives in assets/i18n/<locale>/content.json, keyed by the service id.
export const SERVICE_BASES: readonly ServiceBase[] = [
  {
    id: 'apps',
    icon: 'mobile',
    technologies: ['Flutter', 'React Native'],
    color: 'sun',
  },
  {
    id: 'sites',
    icon: 'website',
    technologies: ['Angular', 'React', 'Vue'],
    color: 'mint',
  },
  {
    id: 'ecommerce',
    icon: 'store',
    technologies: ['PHP', 'Node.js', 'Vue', 'React'],
    color: 'pink',
  },
  {
    id: 'systems',
    icon: 'dashboard',
    technologies: ['Angular', 'Node.js', 'NestJS', 'PHP', 'Laravel'],
    color: 'cobalt',
  },
];
