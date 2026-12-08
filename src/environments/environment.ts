import site from './site.json';
import { Environment } from './environment.types';

export const environment: Environment = {
  production: true,
  siteUrl: site.url,
};
