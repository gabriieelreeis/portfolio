import {
  FaqTexts,
  Locale,
  SchemaNode,
  SiteConfig,
  pageUrl,
  personNode,
  personRef,
  websiteNode,
  websiteRef,
} from '@core';

interface HomePage {
  locale: Locale;
  title: string;
  description: string;
  jobTitle: string;
  faq: readonly FaqTexts[];
}

export function homeSchema(config: SiteConfig, page: HomePage): SchemaNode[] {
  const url = pageUrl(config, '/', page.locale);

  return [
    personNode(config, page.jobTitle, page.faq[0].answer),
    websiteNode(config),
    {
      '@type': 'ProfilePage',
      '@id': `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      inLanguage: page.locale,
      isPartOf: websiteRef(config),
      mainEntity: personRef(config),
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      url,
      inLanguage: page.locale,
      mainEntity: page.faq.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ];
}
