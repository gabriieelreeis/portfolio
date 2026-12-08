import { ProcessStep } from '../models/process.types';

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    title: 'Entendo o seu objetivo',
    description:
      'Começo pela conversa: o que você precisa resolver, para quem e até quando. Sem termos difíceis.',
    color: 'card',
  },
  {
    title: 'Proponho o caminho mais simples',
    description: 'Sugiro a solução mais direta para o seu caso e explico por que ela faz sentido.',
    color: 'pink',
  },
  {
    title: 'Combinamos escopo e prazo',
    description:
      'Você sabe desde o início o que será entregue e em quanto tempo, sem surpresa no meio do caminho.',
    color: 'mint',
  },
  {
    title: 'Construo mostrando',
    description:
      'Compartilho versões de teste ao longo do desenvolvimento, para você acompanhar e ajustar cedo.',
    color: 'cobalt',
  },
  {
    title: 'Publico e acompanho',
    description:
      'Publico na Google Play, na App Store ou na web, entrego os acessos e fico por perto depois da entrega.',
    color: 'tangerine',
  },
];
