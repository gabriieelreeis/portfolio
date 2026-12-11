export interface ServiceTexts {
  title: string;
  description: string;
  items: readonly string[];
}

export interface ProcessStepTexts {
  title: string;
  description: string;
}

export interface FaqTexts {
  question: string;
  answer: string;
}

export interface ProjectTexts {
  name: string;
  // Title and description shown by search engines.
  seoTitle: string;
  seoDescription: string;
  category: string;
  tagline: string;
  summary: string;
  problem: string;
  solution: string;
  features: readonly string[];
  highlights?: readonly string[];
  technologies: readonly string[];
  role: string;
  platforms: string;
  status?: string;
  note?: string;
  // Caption and alternative text of each gallery image, in gallery order.
  gallery: readonly string[];
}

// Copy of the sections whose text lives in data files (assets/i18n/<locale>/content.json).
export interface Content {
  about: {
    paragraphs: readonly string[];
    facts: readonly string[];
    snapshotCaption: string;
  };
  services: Readonly<Record<string, ServiceTexts>>;
  process: { steps: readonly ProcessStepTexts[] };
  // The first answer introduces the person; it is also used in the structured data.
  faq: readonly FaqTexts[];
  projects: Readonly<Record<string, ProjectTexts>>;
}
