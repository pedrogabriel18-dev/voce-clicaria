import wallpaperMonochromeRain from '../assets/images/wallpaper_monochrome_rain_1795736630156.jpg';
import type { GameLanguage } from '../types/game';

export interface DesktopWallpaperPreset {
  id: string;
  title: Record<GameLanguage, string>;
  subtitle: Record<GameLanguage, string>;
  category: Record<GameLanguage, string>;
  kind: 'image' | 'pattern' | 'custom';
  imageSrc?: string;
  patternCss?: string;
  previewBg: string;
  defaultDim: number;
}

export const DESKTOP_WALLPAPERS: DesktopWallpaperPreset[] = [
  {
    id: 'nocturnal-desk',
    title: {
      'pt-BR': 'Estúdio Noturno',
      en: 'Nocturnal Studio',
    },
    subtitle: {
      'pt-BR': 'Luz neutra de estúdio e camadas foscas de grafite para foco investigativo',
      en: 'Neutral studio diffusion and matte graphite layers built for focused analysis',
    },
    category: {
      'pt-BR': 'Atmosférico',
      en: 'Atmospheric',
    },
    kind: 'pattern',
    patternCss:
      'radial-gradient(ellipse 68% 58% at 22% 18%, rgba(233, 234, 236, 0.075), transparent 62%), radial-gradient(ellipse 60% 62% at 84% 78%, rgba(133, 138, 144, 0.08), transparent 60%), linear-gradient(155deg, #111214 0%, #191B1E 52%, #0D0E10 100%)',
    previewBg: '#111214',
    defaultDim: 0.14,
  },
  {
    id: 'monochrome-rain',
    title: {
      'pt-BR': 'Vidro na Chuva',
      en: 'Monochrome Rain Glass',
    },
    subtitle: {
      'pt-BR': 'Gotas de chuva na janela noturna e bokeh discreto de baixa fadiga',
      en: 'Night window raindrops and subtle bokeh tailored for calm focus',
    },
    category: {
      'pt-BR': 'Fotografia',
      en: 'Photography',
    },
    kind: 'image',
    imageSrc: wallpaperMonochromeRain,
    previewBg: '#090A0D',
    defaultDim: 0.44,
  },
  {
    id: 'obsidian-minimal',
    title: {
      'pt-BR': 'Obsidiana Fosca',
      en: 'Matte Obsidian',
    },
    subtitle: {
      'pt-BR': 'Fundo acetinado sem ruído visual para longas sessões de leitura',
      en: 'Quiet matte surface crafted for extended reading sessions',
    },
    category: {
      'pt-BR': 'Minimalista',
      en: 'Minimalist',
    },
    kind: 'pattern',
    patternCss:
      'radial-gradient(circle at 72% 24%, rgba(63, 72, 92, 0.24), transparent 52%), linear-gradient(160deg, #090B0F 0%, #0E1219 55%, #07080B 100%)',
    previewBg: '#090B0F',
    defaultDim: 0.14,
  },
  {
    id: 'urban-twilight',
    title: {
      'pt-BR': 'Horizonte Urbano',
      en: 'Urban Twilight',
    },
    subtitle: {
      'pt-BR': 'Camadas frias de entardecer metropolitano com contraste equilibrado',
      en: 'Cool metropolitan dusk layers with balanced contrast',
    },
    category: {
      'pt-BR': 'Atmosférico',
      en: 'Atmospheric',
    },
    kind: 'pattern',
    patternCss:
      'radial-gradient(ellipse 75% 50% at 50% 0%, rgba(95, 168, 211, 0.18), transparent 65%), radial-gradient(circle at 18% 85%, rgba(82, 183, 136, 0.08), transparent 45%), linear-gradient(180deg, #0D1420 0%, #0A0E16 62%, #07090D 100%)',
    previewBg: '#0C121D',
    defaultDim: 0.18,
  },
  {
    id: 'serido-amber',
    title: {
      'pt-BR': 'Neblina de Carvão',
      en: 'Charcoal Mist',
    },
    subtitle: {
      'pt-BR': 'Gradiente discreto entre cinza chumbo e preto fosco',
      en: 'Restrained gradient blending brushed slate and matte black',
    },
    category: {
      'pt-BR': 'Minimalista',
      en: 'Minimalist',
    },
    kind: 'pattern',
    patternCss:
      'radial-gradient(ellipse 70% 48% at 76% 86%, rgba(180, 183, 186, 0.09), transparent 62%), radial-gradient(circle at 22% 24%, rgba(233, 234, 236, 0.06), transparent 50%), linear-gradient(165deg, #111214 0%, #191B1E 55%, #0D0E10 100%)',
    previewBg: '#16181B',
    defaultDim: 0.16,
  },
  {
    id: 'blueprint-grid',
    title: {
      'pt-BR': 'Grade Analítica',
      en: 'Analytical Grid',
    },
    subtitle: {
      'pt-BR': 'Malha milimetrada de precisão em baixíssima luminância',
      en: 'Low-luminance architectural drafting grid for crisp window alignment',
    },
    category: {
      'pt-BR': 'Técnico',
      en: 'Technical',
    },
    kind: 'pattern',
    patternCss:
      'linear-gradient(rgba(148, 163, 184, 0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.045) 1px, transparent 1px), radial-gradient(circle at 28% 72%, rgba(82, 183, 136, 0.08), transparent 48%), #070A0F',
    previewBg: '#070A0F',
    defaultDim: 0.18,
  },
];

const LEGACY_WALLPAPER_MAP: Record<string, string> = {
  'pixel-desk': 'nocturnal-desk',
  'pixel-city': 'monochrome-rain',
  'pixel-sertao': 'serido-amber',
  'crt-scan-grid': 'blueprint-grid',
};

export function getWallpaperById(id: string): DesktopWallpaperPreset {
  const mappedId = LEGACY_WALLPAPER_MAP[id] ?? id;
  return DESKTOP_WALLPAPERS.find((w) => w.id === mappedId) ?? DESKTOP_WALLPAPERS[0];
}
