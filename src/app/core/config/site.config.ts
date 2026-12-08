import { environment } from '@env/environment';
import { SiteConfig } from './site-config.types';

export const SITE_CONFIG_VALUE: SiteConfig = {
  name: 'Gabriel Reis',
  shortName: 'GABRIEL.REIS',
  role: 'Desenvolvedor full stack mobile e web',
  url: environment.siteUrl,
  locale: 'pt-BR',
  location: {
    city: 'Belo Horizonte',
    region: 'MG',
    country: 'BR',
    timeZone: 'America/Sao_Paulo',
  },
  email: 'gabriieelreeis@gmail.com',
  whatsapp: {
    number: '5531935026130',
    display: '+55 31 93502-6130',
    message: 'Olá, Gabriel! Vi o seu portfólio e quero pedir um orçamento.',
  },
  social: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/gabriel-reis-b26193114/',
    },
    { id: 'github', label: 'GitHub', url: 'https://github.com/gabriieelreeis' },
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/gabriieelreeis' },
    { id: 'behance', label: 'Behance', url: 'https://behance.net/gabriieelreeis' },
  ],
  nav: [
    { fragment: 'sobre', labelKey: 'nav.about' },
    { fragment: 'servicos', labelKey: 'nav.services' },
    { fragment: 'trabalhos', labelKey: 'nav.work' },
    { fragment: 'processo', labelKey: 'nav.process' },
    { fragment: 'contato', labelKey: 'nav.contact' },
  ],
  ogImage: '/og-image.jpg',
};
