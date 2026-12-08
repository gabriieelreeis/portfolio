import { ResponsiveImage } from '@shared';
import { AboutFact } from '../models/about.types';

export const ABOUT_PARAGRAPHS: readonly string[] = [
  'Sou fascinado por tudo o que envolve a internet, um interesse que surgiu quando ganhei o meu primeiro computador. Desde pequeno, a minha motivação sempre foi aprender como os programas funcionam e como os sites são feitos.',
  'No meu aniversário de 12 anos, pedi de presente para a minha mãe um curso de Web Master. De lá pra cá, nunca mais parei de estudar.',
  'Hoje trabalho de ponta a ponta, com foco em mobile: crio apps em Flutter para Android e iOS, sites e sistemas web, do primeiro rascunho à publicação na Google Play, na App Store ou na web.',
];

export const ABOUT_FACTS: readonly AboutFact[] = [
  { label: 'Programo desde os 12 anos', color: 'sun' },
  { label: 'Apps publicados na Google Play e na App Store', color: 'mint' },
  { label: 'Especialista em Flutter', color: 'pink' },
  { label: 'Belo Horizonte, MG', color: 'tangerine' },
];

export const ABOUT_PORTRAIT: Omit<ResponsiveImage, 'alt'> = {
  path: 'assets/images/profile/gabriel-reis',
  widths: [480, 900],
  width: 900,
  height: 900,
};

export const ABOUT_SNAPSHOT: Omit<ResponsiveImage, 'alt'> = {
  path: 'assets/images/profile/gabriel-reis-sofa',
  widths: [172],
  width: 172,
  height: 172,
};
