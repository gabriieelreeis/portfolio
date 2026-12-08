import { Service } from '../models/service.types';

export const SERVICES: readonly Service[] = [
  {
    id: 'apps',
    icon: 'mobile',
    title: 'Apps mobile',
    description:
      'Aplicativos para Android e iOS com uma base de código só, do protótipo à publicação nas lojas.',
    items: [
      'Funcionamento offline com sincronização',
      'Câmera, GPS, notificações e pagamentos',
      'Publicação na Google Play e na App Store',
    ],
    technologies: ['Flutter', 'React Native'],
    color: 'sun',
  },
  {
    id: 'sites',
    icon: 'website',
    title: 'Sites e landing pages',
    description:
      'Sites institucionais e páginas de venda rápidos, responsivos e prontos para receber contatos.',
    items: [
      'Layout que se adapta do celular ao monitor',
      'Carregamento rápido e código acessível',
      'Formulários e botões de contato integrados',
    ],
    technologies: ['Angular', 'React', 'Vue'],
    color: 'mint',
  },
  {
    id: 'ecommerce',
    icon: 'store',
    title: 'E-commerce',
    description:
      'Lojas virtuais do zero ou na plataforma que você já usa, com tudo o que a venda precisa.',
    items: [
      'Catálogo, carrinho e checkout',
      'Pagamento e frete integrados',
      'Painel para gerenciar pedidos e produtos',
    ],
    technologies: ['PHP', 'Node.js', 'Vue', 'React'],
    color: 'pink',
  },
  {
    id: 'systems',
    icon: 'dashboard',
    title: 'Sistemas web e painéis',
    description:
      'Painéis administrativos, sistemas sob medida e APIs que conectam o seu app ao que a empresa já usa.',
    items: [
      'Painéis com relatórios e permissões',
      'APIs REST e integrações com ERP',
      'Banco de dados, testes e ambiente em Docker',
    ],
    technologies: ['Angular', 'Node.js', 'NestJS', 'PHP', 'Laravel'],
    color: 'cobalt',
  },
];
