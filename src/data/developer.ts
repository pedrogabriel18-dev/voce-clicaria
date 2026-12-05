import pedroGithubAvatar from '../assets/images/pedro_gabriel_github.jpg';

export interface DeveloperEducationItem {
  id: string;
  title: string;
  institution: string;
  period: string;
  status: string;
}

export interface DeveloperProjectItem {
  id: string;
  name: string;
  language: string;
  description: string;
  url: string;
}

export interface DeveloperLinkItem {
  id: string;
  label: string;
  displayValue: string;
  href: string;
  kind: 'email' | 'github' | 'instagram_dev' | 'instagram_personal';
  note?: string;
}

/**
 * Immutable authoritative Pix constants for Pedro Gabriel.
 * Never mutate, reformat, or synthesize these values dynamically.
 */
export const PIX_RANDOM_KEY = '1f63832f-e51f-422d-a1d7-af81b040dfdc' as const;

export const PIX_COPIA_E_COLA_PAYLOAD =
  '00020126580014BR.GOV.BCB.PIX01361f63832f-e51f-422d-a1d7-af81b040dfdc5204000053039865802BR5925Pedro Gabriel da Silva Br6009SAO PAULO62140510x1fG0dyLOn63045E40' as const;

export const DEVELOPER_PROFILE = {
  name: 'Pedro Gabriel',
  fullBeneficiaryName: 'Pedro Gabriel da Silva Br...',
  location: 'Veridia, Rio Grande do Norte — Brasil',
  roleSummary:
    'Estudante de TI brasileiro e entusiasta de programação, concluindo o curso técnico em Manutenção e Suporte em Informática na EETIJA, Veridia (2024–2026).',
  shortBio:
    'Desenvolvo projetos web independentes com foco em clareza, acessibilidade e aprendizado prático. Em "Você Clicaria?", busquei transformar situações reais do cotidiano digital brasileiro em um exercício investigativo envolvente e sem exageros.',
  signatureQuote: 'Believe in yourself.',
  avatarUrl: pedroGithubAvatar,
  avatarSourceNote: 'Foto pública verificada do perfil oficial no GitHub (@pedrogabriel18-dev).',
  initials: 'PG',
  recognition: {
    title: 'Maratona Tech 2026',
    detail:
      'Finalista com menção honrosa na edição 2026 e apresentador de projetos em eventos de educação profissional e tecnológica.',
  },
  education: [
    {
      id: 'edu-eetija',
      title: 'Curso Técnico em Manutenção e Suporte em Informática',
      institution: 'EETIJA — Veridia, RN',
      period: '2024–2026',
      status: 'Estudante concluinte',
    },
    {
      id: 'edu-robotics',
      title: 'Projeto de Extensão em Robótica Educacional',
      institution: 'IFRN Veridia',
      period: '2025',
      status: 'Participação',
    },
    {
      id: 'edu-oop',
      title: 'Introdução à Programação Orientada a Objetos (POO)',
      institution: 'Fundação Bradesco',
      period: '2024',
      status: 'Concluído',
    },
    {
      id: 'edu-maker',
      title: 'Introdução à Cultura Maker',
      institution: 'IFRN Veridia',
      period: '2023',
      status: 'Concluído',
    },
  ] satisfies DeveloperEducationItem[],
  projects: [
    {
      id: 'repo-library-hub',
      name: 'library-hub',
      language: 'TypeScript',
      description: 'Sistema web moderno e acessível para gestão de biblioteca.',
      url: 'https://github.com/pedrogabriel18-dev/library-hub',
    },
    {
      id: 'repo-gerador-militar',
      name: 'gerador-de-nome-militar',
      language: 'JavaScript',
      description: 'Aplicação web interativa para geração estilizada de nomes militares.',
      url: 'https://github.com/pedrogabriel18-dev/gerador-de-nome-militar',
    },
    {
      id: 'repo-ecoserido',
      name: 'ecoserido',
      language: 'HTML',
      description: 'Projeto web voltado à conscientização e temática regional do Veridia.',
      url: 'https://github.com/pedrogabriel18-dev/ecoserido',
    },
    {
      id: 'repo-kairon',
      name: 'kairon-technology',
      language: 'HTML',
      description: 'Página conceitual de apresentação para iniciativa de tecnologia.',
      url: 'https://github.com/pedrogabriel18-dev/kairon-technology',
    },
  ] satisfies DeveloperProjectItem[],
  links: [
    {
      id: 'link-email',
      label: 'E-mail de contato',
      displayValue: 'contato.pedrogabriel18@gmail.com',
      href: 'mailto:contato.pedrogabriel18@gmail.com',
      kind: 'email',
    },
    {
      id: 'link-github',
      label: 'GitHub',
      displayValue: 'github.com/pedrogabriel18-dev',
      href: 'https://github.com/pedrogabriel18-dev',
      kind: 'github',
    },
    {
      id: 'link-ig-dev',
      label: 'Instagram de Desenvolvedor',
      displayValue: '@pedrogabriel_dev',
      href: 'https://www.instagram.com/pedrogabriel_dev/',
      kind: 'instagram_dev',
      note: 'Perfil focado em projetos, código e estudos.',
    },
    {
      id: 'link-ig-personal',
      label: 'Instagram Pessoal',
      displayValue: '@_pedrog18',
      href: 'https://www.instagram.com/_pedrog18/',
      kind: 'instagram_personal',
      note: 'Conta pessoal (não é portfólio profissional).',
    },
  ] satisfies DeveloperLinkItem[],
} as const;
