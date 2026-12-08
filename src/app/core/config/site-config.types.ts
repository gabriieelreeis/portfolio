export interface SocialLink {
  id: 'linkedin' | 'github' | 'instagram' | 'behance';
  label: string;
  url: string;
}

export interface NavItem {
  fragment: string;
  labelKey: 'nav.about' | 'nav.services' | 'nav.work' | 'nav.process' | 'nav.contact';
}

export interface SiteConfig {
  name: string;
  shortName: string;
  role: string;
  url: string;
  locale: string;
  location: {
    city: string;
    region: string;
    country: string;
    timeZone: string;
  };
  email: string;
  whatsapp: {
    number: string;
    display: string;
    message: string;
  };
  social: readonly SocialLink[];
  nav: readonly NavItem[];
  ogImage: string;
}
