import {
  Locale,
  SchemaNode,
  SiteConfig,
  absoluteUrl,
  pageUrl,
  personNode,
  personRef,
  websiteNode,
  websiteRef,
} from '@core';
import { Project } from '@modules/work';

interface ProjectPage {
  locale: Locale;
  project: Project;
  jobTitle: string;
  about: string;
  // Name of the list of projects, used in the breadcrumb.
  workLabel: string;
}

export function projectSchema(config: SiteConfig, page: ProjectPage): SchemaNode[] {
  const { project, locale } = page;
  const url = pageUrl(config, `/trabalhos/${project.slug}`, locale);
  const home = pageUrl(config, '/', locale);
  const download = project.download;

  return [
    personNode(config, page.jobTitle, page.about),
    websiteNode(config),
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: project.seoTitle,
      description: project.seoDescription,
      inLanguage: locale,
      isPartOf: websiteRef(config),
      breadcrumb: { '@id': `${url}#breadcrumb` },
      mainEntity: { '@id': `${url}#project` },
    },
    {
      '@type': download ? 'SoftwareApplication' : 'CreativeWork',
      '@id': `${url}#project`,
      name: project.name,
      description: project.summary,
      url,
      image: absoluteUrl(config, `/og/${locale}/${project.slug}.jpg`),
      inLanguage: locale,
      author: personRef(config),
      keywords: project.technologies.join(', '),
      // Only the browser extension is offered for download.
      ...(download && {
        applicationCategory: 'BrowserApplication',
        operatingSystem: 'Google Chrome',
        softwareVersion: download.version,
        downloadUrl: absoluteUrl(config, `/${download.path}`),
        offers: { '@type': 'Offer', price: 0, priceCurrency: 'BRL' },
      }),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: config.name, item: home },
        { '@type': 'ListItem', position: 2, name: page.workLabel, item: `${home}#trabalhos` },
        { '@type': 'ListItem', position: 3, name: project.name, item: url },
      ],
    },
  ];
}
