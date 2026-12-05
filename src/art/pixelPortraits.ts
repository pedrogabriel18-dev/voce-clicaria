import type {
  CaseDefinition,
  CrossCheckRule,
  DomainAnalysisRecord,
  IdentityCheckRecord,
} from '../types/game';

export type HairStyle =
  | 'short_part'
  | 'curly_full'
  | 'locs'
  | 'bob'
  | 'fade'
  | 'waves_long'
  | 'bun'
  | 'messy_tech'
  | 'silver_neat'
  | 'cap_forward'
  | 'beanie';

export type OutfitStyle =
  | 'hoodie'
  | 'collar_shirt'
  | 'blazer'
  | 'tee_crew'
  | 'knit_sweater'
  | 'apron'
  | 'workshop_vest';

export type GlassesStyle = 'none' | 'round' | 'square' | 'tinted';

export type CharacterExpression = 'calm' | 'warm' | 'focused' | 'cheerful' | 'serious';
export type PortraitMood = CharacterExpression | 'worried' | 'alert' | 'relieved';

export interface PixelCharacterSpec {
  id: string;
  label: string;
  bgBase: string;
  bgAccent: string;
  skin: string;
  skinShadow: string;
  hairColor: string;
  hairHighlight: string;
  hairStyle: HairStyle;
  eyeColor: string;
  outfitStyle: OutfitStyle;
  outfitColor: string;
  outfitTrim: string;
  glasses: GlassesStyle;
  headset?: boolean;
  beard?: boolean;
  earrings?: boolean;
  expression: CharacterExpression;
}

/**
 * Curated, diverse, contemporary 2D illustrated character cast.
 * Every character preserves consistent identity across Mesa OS apps, smartphone, and TelaFio scenes.
 */
export const PIXEL_CHARACTERS: Record<string, PixelCharacterSpec> = {
  'alex-menezes': {
    id: 'alex-menezes',
    label: 'Alex Menezes',
    bgBase: '#131720',
    bgAccent: '#222A39',
    skin: '#D6A17E',
    skinShadow: '#AE7755',
    hairColor: '#231B18',
    hairHighlight: '#47362F',
    hairStyle: 'short_part',
    eyeColor: '#241B16',
    outfitStyle: 'knit_sweater',
    outfitColor: '#92400E',
    outfitTrim: '#FDE68A',
    glasses: 'round',
    expression: 'focused',
  },
  'rafael-costa': {
    id: 'rafael-costa',
    label: 'Investigador Local',
    bgBase: '#151922',
    bgAccent: '#232B3A',
    skin: '#C88D68',
    skinShadow: '#9F6947',
    hairColor: '#1E1B1A',
    hairHighlight: '#36302E',
    hairStyle: 'messy_tech',
    eyeColor: '#2B1F1A',
    outfitStyle: 'hoodie',
    outfitColor: '#2E3440',
    outfitTrim: '#E5E9F0',
    glasses: 'square',
    beard: true,
    expression: 'focused',
  },
  'tia-cleide': {
    id: 'tia-cleide',
    label: 'Tia Cleide',
    bgBase: '#271D1B',
    bgAccent: '#3F2D28',
    skin: '#8C583B',
    skinShadow: '#663D26',
    hairColor: '#9CA3AF',
    hairHighlight: '#D1D5DB',
    hairStyle: 'bun',
    eyeColor: '#2A1D17',
    outfitStyle: 'knit_sweater',
    outfitColor: '#9A3412',
    outfitTrim: '#FDBA74',
    glasses: 'round',
    earrings: true,
    expression: 'warm',
  },
  'tia-lucia': {
    id: 'tia-lucia',
    label: 'Tia Lúcia',
    bgBase: '#1F1B24',
    bgAccent: '#33293B',
    skin: '#C88D68',
    skinShadow: '#9B6544',
    hairColor: '#52525B',
    hairHighlight: '#A1A1AA',
    hairStyle: 'bob',
    eyeColor: '#291D18',
    outfitStyle: 'knit_sweater',
    outfitColor: '#0F766E',
    outfitTrim: '#CCFBF1',
    glasses: 'round',
    earrings: true,
    expression: 'warm',
  },
  'tio-nelson': {
    id: 'tio-nelson',
    label: 'Tio Nelson',
    bgBase: '#182027',
    bgAccent: '#29353F',
    skin: '#D9A787',
    skinShadow: '#B27E5E',
    hairColor: '#64748B',
    hairHighlight: '#94A3B8',
    hairStyle: 'silver_neat',
    eyeColor: '#3B2F2F',
    outfitStyle: 'collar_shirt',
    outfitColor: '#334155',
    outfitTrim: '#CBD5E1',
    glasses: 'none',
    beard: true,
    expression: 'warm',
  },
  'bia-martins': {
    id: 'bia-martins',
    label: 'Bia Martins',
    bgBase: '#16221F',
    bgAccent: '#233630',
    skin: '#6F412A',
    skinShadow: '#4E2B1A',
    hairColor: '#141110',
    hairHighlight: '#2E2623',
    hairStyle: 'locs',
    eyeColor: '#1F140E',
    outfitStyle: 'hoodie',
    outfitColor: '#0F766E',
    outfitTrim: '#5EEAD4',
    glasses: 'none',
    earrings: true,
    expression: 'cheerful',
  },
  'clara-mendes': {
    id: 'clara-mendes',
    label: 'Clara Mendes',
    bgBase: '#1F1B29',
    bgAccent: '#332C44',
    skin: '#E8BFA7',
    skinShadow: '#C6967D',
    hairColor: '#5B3420',
    hairHighlight: '#854D30',
    hairStyle: 'waves_long',
    eyeColor: '#3D5A45',
    outfitStyle: 'blazer',
    outfitColor: '#312E81',
    outfitTrim: '#E0E7FF',
    glasses: 'none',
    earrings: true,
    expression: 'calm',
  },
  'lucas-prado': {
    id: 'lucas-prado',
    label: 'Lucas Prado',
    bgBase: '#161F2A',
    bgAccent: '#253347',
    skin: '#DFB089',
    skinShadow: '#B8845D',
    hairColor: '#1C1917',
    hairHighlight: '#3B342F',
    hairStyle: 'short_part',
    eyeColor: '#241B16',
    outfitStyle: 'tee_crew',
    outfitColor: '#1D4ED8',
    outfitTrim: '#BFDBFE',
    glasses: 'none',
    expression: 'cheerful',
  },
  'marcos-viana': {
    id: 'marcos-viana',
    label: 'Marcos Viana',
    bgBase: '#1B1D25',
    bgAccent: '#2B303E',
    skin: '#9E6B4B',
    skinShadow: '#734B32',
    hairColor: '#18181B',
    hairHighlight: '#3F3F46',
    hairStyle: 'fade',
    eyeColor: '#1E1B18',
    outfitStyle: 'collar_shirt',
    outfitColor: '#475569',
    outfitTrim: '#F8FAFC',
    glasses: 'square',
    expression: 'serious',
  },
  'ch-lucia-explica': {
    id: 'ch-lucia-explica',
    label: 'Lúcia Explica',
    bgBase: '#26141C',
    bgAccent: '#40202F',
    skin: '#E6BCA2',
    skinShadow: '#BF9074',
    hairColor: '#2B1B17',
    hairHighlight: '#4E312A',
    hairStyle: 'bob',
    eyeColor: '#263238',
    outfitStyle: 'blazer',
    outfitColor: '#9F1239',
    outfitTrim: '#FECDD3',
    glasses: 'round',
    headset: true,
    expression: 'focused',
  },
  'ch-oficina-caico': {
    id: 'ch-oficina-caico',
    label: 'Veridia Hardware Lab',
    bgBase: '#10202B',
    bgAccent: '#1C364B',
    skin: '#B97D56',
    skinShadow: '#8F5B3A',
    hairColor: '#18181B',
    hairHighlight: '#3F3F46',
    hairStyle: 'cap_forward',
    eyeColor: '#291D16',
    outfitStyle: 'workshop_vest',
    outfitColor: '#0369A1',
    outfitTrim: '#BAE6FD',
    glasses: 'none',
    beard: true,
    expression: 'warm',
  },
  'ch-arquivo-sonoro': {
    id: 'ch-arquivo-sonoro',
    label: 'Estação 23h',
    bgBase: '#1C182B',
    bgAccent: '#2F2848',
    skin: '#F0CAB8',
    skinShadow: '#CC9E8A',
    hairColor: '#374151',
    hairHighlight: '#6B7280',
    hairStyle: 'beanie',
    eyeColor: '#334155',
    outfitStyle: 'hoodie',
    outfitColor: '#4C1D95',
    outfitTrim: '#DDD6FE',
    glasses: 'none',
    headset: true,
    expression: 'calm',
  },
  'ch-sertao-maker': {
    id: 'ch-sertao-maker',
    label: 'Sertão Maker',
    bgBase: '#0F241E',
    bgAccent: '#183A31',
    skin: '#7A4930',
    skinShadow: '#54301E',
    hairColor: '#141212',
    hairHighlight: '#2D2727',
    hairStyle: 'curly_full',
    eyeColor: '#1E1612',
    outfitStyle: 'workshop_vest',
    outfitColor: '#047857',
    outfitTrim: '#A7F3D0',
    glasses: 'square',
    expression: 'cheerful',
  },
  'ch-ponto-digital': {
    id: 'ch-ponto-digital',
    label: 'Ponto Digital BR',
    bgBase: '#271E13',
    bgAccent: '#3E301D',
    skin: '#D6A382',
    skinShadow: '#AD7959',
    hairColor: '#9CA3AF',
    hairHighlight: '#E5E7EB',
    hairStyle: 'silver_neat',
    eyeColor: '#292524',
    outfitStyle: 'blazer',
    outfitColor: '#B45309',
    outfitTrim: '#FDE68A',
    glasses: 'square',
    expression: 'serious',
  },
  'ch-cozinha-quarta': {
    id: 'ch-cozinha-quarta',
    label: 'Cozinha de Quarta',
    bgBase: '#271C15',
    bgAccent: '#422E21',
    skin: '#B27652',
    skinShadow: '#875436',
    hairColor: '#291D18',
    hairHighlight: '#4A342B',
    hairStyle: 'bun',
    eyeColor: '#231712',
    outfitStyle: 'apron',
    outfitColor: '#D97706',
    outfitTrim: '#FEF3C7',
    glasses: 'none',
    earrings: true,
    expression: 'cheerful',
  },
  'ch-pixel-arena': {
    id: 'ch-pixel-arena',
    label: 'Zero Delay',
    bgBase: '#13182B',
    bgAccent: '#212B4E',
    skin: '#F3D2BE',
    skinShadow: '#CCA088',
    hairColor: '#1E293B',
    hairHighlight: '#475569',
    hairStyle: 'messy_tech',
    eyeColor: '#1E293B',
    outfitStyle: 'tee_crew',
    outfitColor: '#4338CA',
    outfitTrim: '#A5B4FC',
    glasses: 'none',
    headset: true,
    expression: 'cheerful',
  },
  'ch-rua-noturna': {
    id: 'ch-rua-noturna',
    label: 'Mari na Rua',
    bgBase: '#152128',
    bgAccent: '#223540',
    skin: '#5D3624',
    skinShadow: '#3D2216',
    hairColor: '#161110',
    hairHighlight: '#2E2320',
    hairStyle: 'curly_full',
    eyeColor: '#1C1410',
    outfitStyle: 'knit_sweater',
    outfitColor: '#0E7490',
    outfitTrim: '#A5F3FC',
    glasses: 'round',
    earrings: true,
    expression: 'warm',
  },
  'pedro-gabriel': {
    id: 'pedro-gabriel',
    label: 'Pedro Gabriel',
    bgBase: '#12161E',
    bgAccent: '#202634',
    skin: '#C48A67',
    skinShadow: '#9A6646',
    hairColor: '#181514',
    hairHighlight: '#332C2A',
    hairStyle: 'short_part',
    eyeColor: '#241B16',
    outfitStyle: 'hoodie',
    outfitColor: '#1F2937',
    outfitTrim: '#E5E7EB',
    glasses: 'none',
    expression: 'warm',
  },
  'henrique-bastos': {
    id: 'henrique-bastos',
    label: 'Henrique Bastos',
    bgBase: '#151E27',
    bgAccent: '#233140',
    skin: '#DFB089',
    skinShadow: '#B5845D',
    hairColor: '#2B1F19',
    hairHighlight: '#4E3A30',
    hairStyle: 'short_part',
    eyeColor: '#241B16',
    outfitStyle: 'collar_shirt',
    outfitColor: '#0F766E',
    outfitTrim: '#CCFBF1',
    glasses: 'none',
    expression: 'cheerful',
  },
  'sergio-antunes': {
    id: 'sergio-antunes',
    label: 'Sérgio Antunes',
    bgBase: '#1A1E24',
    bgAccent: '#2A2F38',
    skin: '#B47956',
    skinShadow: '#8A583B',
    hairColor: '#9CA3AF',
    hairHighlight: '#D1D5DB',
    hairStyle: 'silver_neat',
    eyeColor: '#231712',
    outfitStyle: 'knit_sweater',
    outfitColor: '#334155',
    outfitTrim: '#E2E8F0',
    glasses: 'square',
    beard: true,
    expression: 'calm',
  },
  'danilo-rocha': {
    id: 'danilo-rocha',
    label: 'Danilo Rocha',
    bgBase: '#141B27',
    bgAccent: '#212B3D',
    skin: '#9A6343',
    skinShadow: '#70442B',
    hairColor: '#161414',
    hairHighlight: '#332E2D',
    hairStyle: 'fade',
    eyeColor: '#1E1612',
    outfitStyle: 'hoodie',
    outfitColor: '#1D4ED8',
    outfitTrim: '#DBEAFE',
    glasses: 'square',
    expression: 'focused',
  },
  'rogerio-peixoto': {
    id: 'rogerio-peixoto',
    label: 'Rogério Peixoto',
    bgBase: '#201A19',
    bgAccent: '#332A28',
    skin: '#D49E7A',
    skinShadow: '#A97352',
    hairColor: '#1E1B18',
    hairHighlight: '#3D3731',
    hairStyle: 'cap_forward',
    eyeColor: '#241B16',
    outfitStyle: 'tee_crew',
    outfitColor: '#475569',
    outfitTrim: '#F8FAFC',
    glasses: 'none',
    beard: true,
    expression: 'serious',
  },
  'seu-eduardo': {
    id: 'seu-eduardo',
    label: 'Seu Eduardo',
    bgBase: '#162027',
    bgAccent: '#25333E',
    skin: '#C68C69',
    skinShadow: '#9B6748',
    hairColor: '#CBD5E1',
    hairHighlight: '#F1F5F9',
    hairStyle: 'silver_neat',
    eyeColor: '#2C221E',
    outfitStyle: 'collar_shirt',
    outfitColor: '#1E3A8A',
    outfitTrim: '#E0E7FF',
    glasses: 'round',
    beard: true,
    expression: 'warm',
  },
  'julia-ferreira': {
    id: 'julia-ferreira',
    label: 'Júlia Ferreira',
    bgBase: '#1E1927',
    bgAccent: '#31283F',
    skin: '#6A3E29',
    skinShadow: '#492819',
    hairColor: '#141110',
    hairHighlight: '#2D2523',
    hairStyle: 'curly_full',
    eyeColor: '#1F140E',
    outfitStyle: 'knit_sweater',
    outfitColor: '#7C2D12',
    outfitTrim: '#FED7AA',
    glasses: 'round',
    earrings: true,
    expression: 'warm',
  },
  'alerta-urbano': {
    id: 'alerta-urbano',
    label: 'Alerta Urbano Agora',
    bgBase: '#241217',
    bgAccent: '#3C1E26',
    skin: '#DFB18D',
    skinShadow: '#B58561',
    hairColor: '#1E1B1A',
    hairHighlight: '#3F3936',
    hairStyle: 'messy_tech',
    eyeColor: '#261D19',
    outfitStyle: 'tee_crew',
    outfitColor: '#B91C1C',
    outfitTrim: '#FEE2E2',
    glasses: 'none',
    headset: true,
    expression: 'serious',
  },
  'gabi-nogueira': {
    id: 'gabi-nogueira',
    label: 'Gabi Nogueira',
    bgBase: '#15201E',
    bgAccent: '#233531',
    skin: '#E6BCA3',
    skinShadow: '#BD8F75',
    hairColor: '#3A2319',
    hairHighlight: '#613D2C',
    hairStyle: 'bob',
    eyeColor: '#2E3B2F',
    outfitStyle: 'blazer',
    outfitColor: '#047857',
    outfitTrim: '#D1FAE5',
    glasses: 'round',
    earrings: true,
    expression: 'focused',
  },
  'prof-caio': {
    id: 'prof-caio',
    label: 'Prof. Caio Linhares',
    bgBase: '#161C29',
    bgAccent: '#232D42',
    skin: '#8F5A3D',
    skinShadow: '#663D27',
    hairColor: '#18181B',
    hairHighlight: '#3F3F46',
    hairStyle: 'short_part',
    eyeColor: '#1F1612',
    outfitStyle: 'workshop_vest',
    outfitColor: '#312E81',
    outfitTrim: '#C7D2FE',
    glasses: 'square',
    beard: true,
    expression: 'calm',
  },
  'mateus-r': {
    id: 'mateus-r',
    label: 'Mateus Ribeiro',
    bgBase: '#18202A',
    bgAccent: '#273242',
    skin: '#D8A380',
    skinShadow: '#AE7A58',
    hairColor: '#1F1A17',
    hairHighlight: '#3D322D',
    hairStyle: 'beanie',
    eyeColor: '#241B16',
    outfitStyle: 'hoodie',
    outfitColor: '#0284C7',
    outfitTrim: '#BAE6FD',
    glasses: 'none',
    expression: 'cheerful',
  },
  'renata-lima': {
    id: 'renata-lima',
    label: 'Renata Lima',
    bgBase: '#1D1A26',
    bgAccent: '#2F2A3C',
    skin: '#C48A67',
    skinShadow: '#9A6646',
    hairColor: '#231B18',
    hairHighlight: '#47362F',
    hairStyle: 'waves_long',
    eyeColor: '#2B1F1A',
    outfitStyle: 'collar_shirt',
    outfitColor: '#4338CA',
    outfitTrim: '#E0E7FF',
    glasses: 'none',
    earrings: true,
    expression: 'calm',
  },
};

const GENERATED_POOL_PALETTES = [
  { skin: '#643A26', skinShadow: '#452517', hair: '#121010', hairHi: '#2B2525' },
  { skin: '#996544', skinShadow: '#6E452C', hair: '#1C1817', hairHi: '#3B3230' },
  { skin: '#C88D68', skinShadow: '#9C6645', hair: '#2B1D17', hairHi: '#4D352B' },
  { skin: '#E5B99E', skinShadow: '#BA8B70', hair: '#3F281D', hairHi: '#694432' },
  { skin: '#F2D0BD', skinShadow: '#C79F8A', hair: '#1F2937', hairHi: '#4B5563' },
  { skin: '#DFB18A', skinShadow: '#B5845E', hair: '#6B7280', hairHi: '#9CA3AF' },
];

const GENERATED_OUTFIT_COLORS = [
  ['#1E3A8A', '#DBEAFE'],
  ['#0F766E', '#CCFBF1'],
  ['#7C2D12', '#FFEDD5'],
  ['#374151', '#E5E7EB'],
  ['#4C1D95', '#EDE9FE'],
  ['#047857', '#D1FAE5'],
];

function hashKey(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

const NAME_ALIAS_MAP: Record<string, string> = {
  'alex menezes': 'alex-menezes',
  '@alex.m': 'alex-menezes',
  alex: 'alex-menezes',
  'rafael costa': 'rafael-costa',
  rafael: 'rafael-costa',
  'tia cleide': 'tia-cleide',
  'aunt cleide': 'tia-cleide',
  cleide: 'tia-cleide',
  'tia lúcia': 'tia-lucia',
  'tia lucia': 'tia-lucia',
  'aunt lúcia': 'tia-lucia',
  'aunt lucia': 'tia-lucia',
  lucia: 'tia-lucia',
  'lúcia': 'tia-lucia',
  'tio nelson': 'tio-nelson',
  'uncle nelson': 'tio-nelson',
  nelson: 'tio-nelson',
  'bia martins': 'bia-martins',
  bia: 'bia-martins',
  'clara mendes': 'clara-mendes',
  'clara mendes · investidora': 'clara-mendes',
  'clara mendes · investor': 'clara-mendes',
  'investor clara mendes': 'clara-mendes',
  'clara mendes (@clara.mendes.vc)': 'clara-mendes',
  'clara mendes (perfil @clara.mendes.vc)': 'clara-mendes',
  '@clara.mendes.vc': 'clara-mendes',
  'lucas prado': 'lucas-prado',
  lucas: 'lucas-prado',
  'marcos v. (rh)': 'marcos-viana',
  'marcos v. (suposto rh)': 'marcos-viana',
  'marcos v. (supposed hr)': 'marcos-viana',
  'marcos viana': 'marcos-viana',
  'lúcia explica': 'ch-lucia-explica',
  'lucia explica': 'ch-lucia-explica',
  'oficina seridó tech': 'ch-oficina-caico',
  'oficina serido tech': 'ch-oficina-caico',
  'estação 23h': 'ch-arquivo-sonoro',
  'estacao 23h': 'ch-arquivo-sonoro',
  'sertão maker': 'ch-sertao-maker',
  'sertao maker': 'ch-sertao-maker',
  'ponto digital br': 'ch-ponto-digital',
  'cozinha de quarta': 'ch-cozinha-quarta',
  'zero delay': 'ch-pixel-arena',
  'mari na rua': 'ch-rua-noturna',
  'pedro gabriel': 'pedro-gabriel',
  'henrique bastos': 'henrique-bastos',
  'henrique (voluntário)': 'henrique-bastos',
  'henrique (voluntario)': 'henrique-bastos',
  'henrique (volunteer)': 'henrique-bastos',
  'sérgio antunes': 'sergio-antunes',
  'sergio antunes': 'sergio-antunes',
  'danilo rocha': 'danilo-rocha',
  danilo: 'danilo-rocha',
  'rogério peixoto': 'rogerio-peixoto',
  'rogerio peixoto': 'rogerio-peixoto',
  'seu eduardo': 'seu-eduardo',
  'mr. eduardo': 'seu-eduardo',
  eduardo: 'seu-eduardo',
  'júlia ferreira': 'julia-ferreira',
  'julia ferreira': 'julia-ferreira',
  'alerta urbano agora': 'alerta-urbano',
  '@alerta_urbano_agora': 'alerta-urbano',
  'gabi nogueira': 'gabi-nogueira',
  gabi: 'gabi-nogueira',
  'prof. caio linhares': 'prof-caio',
  'prof. caio': 'prof-caio',
  'caio linhares': 'prof-caio',
  'mateus ribeiro': 'mateus-r',
  'renata lima': 'renata-lima',
};

export function resolveCharacterSpec(
  characterId?: string,
  fallbackName?: string
): PixelCharacterSpec {
  if (characterId) {
    if (PIXEL_CHARACTERS[characterId]) {
      return PIXEL_CHARACTERS[characterId];
    }
    const rawId = characterId.trim().toLowerCase();
    if (PIXEL_CHARACTERS[rawId]) {
      return PIXEL_CHARACTERS[rawId];
    }
    const canonical = CANONICAL_CHAR_ALIASES[rawId];
    if (canonical && PIXEL_CHARACTERS[canonical]) {
      return PIXEL_CHARACTERS[canonical];
    }
  }
  const normalizedName = (fallbackName ?? characterId ?? '').trim().toLowerCase();
  const alias = NAME_ALIAS_MAP[normalizedName];
  if (alias && PIXEL_CHARACTERS[alias]) {
    return PIXEL_CHARACTERS[alias];
  }

  const key = normalizedName || 'resident-01';
  const h = hashKey(key);
  const pal = GENERATED_POOL_PALETTES[h % GENERATED_POOL_PALETTES.length];
  const outfitPair = GENERATED_OUTFIT_COLORS[(h >> 3) % GENERATED_OUTFIT_COLORS.length];
  const hairStyles: HairStyle[] = [
    'short_part',
    'curly_full',
    'locs',
    'bob',
    'fade',
    'waves_long',
    'bun',
    'messy_tech',
  ];
  const outfitStyles: OutfitStyle[] = [
    'hoodie',
    'collar_shirt',
    'tee_crew',
    'knit_sweater',
    'blazer',
  ];
  const glassesOpts: GlassesStyle[] = ['none', 'none', 'round', 'square'];

  return {
    id: `gen-${h.toString(16)}`,
    label: fallbackName || characterId || 'Usuário Local',
    bgBase: '#141923',
    bgAccent: '#222938',
    skin: pal.skin,
    skinShadow: pal.skinShadow,
    hairColor: pal.hair,
    hairHighlight: pal.hairHi,
    hairStyle: hairStyles[(h >> 5) % hairStyles.length],
    eyeColor: '#1E1B18',
    outfitStyle: outfitStyles[(h >> 7) % outfitStyles.length],
    outfitColor: outfitPair[0],
    outfitTrim: outfitPair[1],
    glasses: glassesOpts[(h >> 9) % glassesOpts.length],
    earrings: (h >> 11) % 4 === 0,
    beard: (h >> 12) % 5 === 0,
    expression: (h >> 13) % 2 === 0 ? 'calm' : 'warm',
  };
}

const CANONICAL_CHAR_ALIASES: Record<string, string> = {
  lucia: 'tia-lucia',
  'tia-lucia': 'tia-lucia',
  'chat-lucia-tutorial': 'tia-lucia',
  nelson: 'tio-nelson',
  bia: 'bia-martins',
  lucas: 'lucas-prado',
  recruiter: 'marcos-viana',
  clara_clone: 'clara-mendes',
  'chat-nelson-c1': 'tio-nelson',
  'chat-bia-c1': 'bia-martins',
  'chat-bia-c2': 'bia-martins',
  'chat-lucas-c3': 'lucas-prado',
  'chat-recruiter-c4': 'marcos-viana',
  'chat-bia-c5': 'bia-martins',
  'chat-nelson-c6': 'tio-nelson',
};

function canonicalCharacterKey(characterId?: string, contactName?: string): string {
  if (characterId) {
    const raw = characterId.trim().toLowerCase();
    if (PIXEL_CHARACTERS[raw]) return raw;
    if (CANONICAL_CHAR_ALIASES[raw]) return CANONICAL_CHAR_ALIASES[raw];
  }
  if (contactName) {
    const norm = contactName.trim().toLowerCase();
    if (NAME_ALIAS_MAP[norm]) return NAME_ALIAS_MAP[norm];
  }
  return (characterId ?? contactName ?? '').trim().toLowerCase();
}

export interface InvestigationMoodContext {
  discoveredEvidenceIds: string[];
  domainLookups: DomainAnalysisRecord[];
  identityLookups: IdentityCheckRecord[];
  discoveredCrossChecks: CrossCheckRule[];
}

export function deriveCharacterMood(params: {
  characterId?: string;
  contactName?: string;
  caseDef?: CaseDefinition | null;
  investigation?: InvestigationMoodContext | null;
  isFreeRoam?: boolean;
}): PortraitMood | undefined {
  const { characterId, contactName, caseDef, investigation, isFreeRoam } = params;
  if (isFreeRoam || !caseDef || !investigation) {
    return undefined;
  }

  const targetKey = canonicalCharacterKey(characterId, contactName);
  const callerKey = canonicalCharacterKey(caseDef.callerCharacterId);
  if (!targetKey) return undefined;

  const hasRiskFound =
    investigation.domainLookups.some((d) => d.riskNotes.length > 0) ||
    investigation.identityLookups.some((i) => i.status === 'mismatch' || i.status === 'unregistered') ||
    investigation.discoveredCrossChecks.some((c) => c.resultType === 'contradiction');

  const hasTrustConfirmed =
    investigation.domainLookups.some((d) => d.riskNotes.length === 0) ||
    investigation.identityLookups.some((i) => i.status === 'verified') ||
    investigation.discoveredCrossChecks.some((c) => c.resultType === 'confirmation');

  const discoveredCount = investigation.discoveredEvidenceIds.length;

  if (targetKey === callerKey) {
    if (caseDef.expectedVerdict === 'legitimate') {
      return hasTrustConfirmed && !hasRiskFound ? 'relieved' : 'worried';
    }
    if (caseDef.expectedVerdict === 'inconclusive') {
      return discoveredCount >= 2 ? 'focused' : 'worried';
    }
    return hasRiskFound || discoveredCount >= 2 ? 'alert' : 'worried';
  }

  const suspectKeys = new Set([
    'marcos-viana',
    'clara-mendes',
    'henrique-bastos',
    'rogerio-peixoto',
    'alerta-urbano',
  ]);
  if (suspectKeys.has(targetKey) && hasRiskFound) {
    return 'serious';
  }

  if (caseDef.expectedVerdict === 'legitimate' && hasTrustConfirmed) {
    return 'warm';
  }

  return undefined;
}

/**
 * Renders a smooth, contemporary stylized 2D editorial vector portrait onto a 2D Canvas context
 * so TelaFio hosts match the modern vector portraits used across Mesa OS and Smartphone.
 */
export function drawPixelCharacterToRect(
  ctx: CanvasRenderingContext2D,
  spec: PixelCharacterSpec,
  x: number,
  y: number,
  size: number,
  options?: { blink?: boolean; talkOpen?: boolean; withBackground?: boolean; expression?: PortraitMood }
) {
  ctx.save();
  ctx.imageSmoothingEnabled = true;

  const s = size / 64;
  ctx.translate(x, y);
  ctx.scale(s, s);

  const mood: PortraitMood = options?.expression ?? spec.expression;

  // Clip region
  ctx.beginPath();
  ctx.rect(0, 0, 64, 64);
  ctx.clip();

  if (options?.withBackground !== false) {
    const bgGrad = ctx.createLinearGradient(0, 0, 64, 64);
    bgGrad.addColorStop(0, spec.bgAccent);
    bgGrad.addColorStop(1, spec.bgBase);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 64, 64);

    const halo = ctx.createRadialGradient(32, 24, 4, 32, 26, 34);
    halo.addColorStop(0, 'rgba(255,255,255,0.09)');
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, 64, 64);
  }

  // Back hair silhouettes
  ctx.fillStyle = spec.hairColor;
  if (spec.hairStyle === 'waves_long') {
    ctx.beginPath();
    ctx.moveTo(15, 22);
    ctx.quadraticCurveTo(11, 38, 13, 55);
    ctx.lineTo(51, 55);
    ctx.quadraticCurveTo(53, 38, 49, 22);
    ctx.quadraticCurveTo(32, 10, 15, 22);
    ctx.fill();
  } else if (spec.hairStyle === 'locs') {
    for (const lx of [14, 17.5, 43, 46.5]) {
      ctx.beginPath();
      ctx.roundRect(lx, 18, 3.5, 34, 1.7);
      ctx.fill();
    }
  } else if (spec.hairStyle === 'bob') {
    ctx.beginPath();
    ctx.roundRect(14, 15, 36, 30, 14);
    ctx.fill();
  } else if (spec.hairStyle === 'curly_full') {
    ctx.beginPath();
    ctx.arc(20, 21, 10, 0, Math.PI * 2);
    ctx.arc(44, 21, 10, 0, Math.PI * 2);
    ctx.arc(32, 16, 12, 0, Math.PI * 2);
    ctx.fill();
  }

  // Shoulders & Outfit
  ctx.fillStyle = spec.outfitColor;
  ctx.beginPath();
  ctx.moveTo(7, 64);
  ctx.quadraticCurveTo(10, 46, 25, 45);
  ctx.lineTo(39, 45);
  ctx.quadraticCurveTo(54, 46, 57, 64);
  ctx.closePath();
  ctx.fill();

  if (spec.outfitStyle === 'collar_shirt' || spec.outfitStyle === 'blazer') {
    ctx.fillStyle = spec.outfitTrim;
    ctx.beginPath();
    ctx.moveTo(24, 45);
    ctx.lineTo(32, 59);
    ctx.lineTo(40, 45);
    ctx.closePath();
    ctx.fill();
  } else if (spec.outfitStyle === 'hoodie') {
    ctx.strokeStyle = spec.outfitTrim;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(32, 46, 8, 0.15, Math.PI - 0.15);
    ctx.stroke();
  } else if (spec.outfitStyle === 'apron' || spec.outfitStyle === 'workshop_vest') {
    ctx.fillStyle = spec.outfitTrim;
    ctx.fillRect(20, 48, 3.5, 16);
    ctx.fillRect(40.5, 48, 3.5, 16);
  }

  // Neck & shadow
  ctx.fillStyle = spec.skinShadow;
  ctx.beginPath();
  ctx.roundRect(27, 37, 10, 12, 4);
  ctx.fill();

  // Ears
  ctx.fillStyle = spec.skinShadow;
  ctx.beginPath();
  ctx.ellipse(18.5, 29.5, 2.6, 4.2, 0, 0, Math.PI * 2);
  ctx.ellipse(45.5, 29.5, 2.6, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();

  if (spec.earrings) {
    ctx.fillStyle = '#FBBF24';
    ctx.beginPath();
    ctx.arc(18.2, 34, 1.4, 0, Math.PI * 2);
    ctx.arc(45.8, 34, 1.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Head shape
  ctx.fillStyle = spec.skin;
  ctx.beginPath();
  ctx.moveTo(19.5, 23);
  ctx.quadraticCurveTo(19.5, 14, 32, 14);
  ctx.quadraticCurveTo(44.5, 14, 44.5, 23);
  ctx.lineTo(44, 32);
  ctx.quadraticCurveTo(43.5, 42, 32, 43.2);
  ctx.quadraticCurveTo(20.5, 42, 20, 32);
  ctx.closePath();
  ctx.fill();

  // Jaw subtle shading
  ctx.fillStyle = spec.skinShadow;
  ctx.globalAlpha = 0.35;
  ctx.beginPath();
  ctx.ellipse(32, 34.5, 1.6, 1.1, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Beard
  if (spec.beard) {
    ctx.fillStyle = spec.hairColor;
    ctx.beginPath();
    ctx.moveTo(20.5, 31);
    ctx.quadraticCurveTo(21, 42.8, 32, 43.4);
    ctx.quadraticCurveTo(43, 42.8, 43.5, 31);
    ctx.quadraticCurveTo(40, 36.2, 32, 35.8);
    ctx.quadraticCurveTo(24, 36.2, 20.5, 31);
    ctx.fill();
  }

  // Eyes
  if (options?.blink) {
    ctx.strokeStyle = spec.eyeColor;
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(23.5, 28.5);
    ctx.lineTo(28.5, 28.5);
    ctx.moveTo(35.5, 28.5);
    ctx.lineTo(40.5, 28.5);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#F8FAFC';
    ctx.beginPath();
    ctx.ellipse(26, 28.2, 2.8, 2.2, 0, 0, Math.PI * 2);
    ctx.ellipse(38, 28.2, 2.8, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = spec.eyeColor;
    ctx.beginPath();
    ctx.arc(26.2, 28.2, 1.65, 0, Math.PI * 2);
    ctx.arc(38.2, 28.2, 1.65, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(26.8, 27.6, 0.55, 0, Math.PI * 2);
    ctx.arc(38.8, 27.6, 0.55, 0, Math.PI * 2);
    ctx.fill();
  }

  // Eyebrows
  ctx.strokeStyle = spec.hairColor;
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (mood === 'worried') {
    ctx.moveTo(23, 24.8);
    ctx.lineTo(28.5, 23.6);
    ctx.moveTo(35.5, 23.6);
    ctx.lineTo(41, 24.8);
  } else if (mood === 'alert' || mood === 'serious') {
    ctx.moveTo(23, 23.6);
    ctx.lineTo(28.8, 25);
    ctx.moveTo(35.2, 25);
    ctx.lineTo(41, 23.6);
  } else {
    ctx.moveTo(23, 24.2);
    ctx.quadraticCurveTo(26, 23.4, 28.8, 24.2);
    ctx.moveTo(35.2, 24.2);
    ctx.quadraticCurveTo(38, 23.4, 41, 24.2);
  }
  ctx.stroke();

  // Mouth
  if (options?.talkOpen) {
    ctx.fillStyle = '#7F1D1D';
    ctx.beginPath();
    ctx.ellipse(32, 37.5, 3, 2.1, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.strokeStyle = spec.skinShadow;
    ctx.lineWidth = 1.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    if (mood === 'cheerful' || mood === 'warm' || mood === 'relieved') {
      ctx.moveTo(28.5, 36.8);
      ctx.quadraticCurveTo(32, 39.6, 35.5, 36.8);
    } else if (mood === 'worried') {
      ctx.moveTo(28.8, 38.4);
      ctx.quadraticCurveTo(32, 36.6, 35.2, 38.4);
    } else if (mood === 'alert') {
      ctx.moveTo(28.5, 37.6);
      ctx.lineTo(35.5, 37.6);
    } else {
      ctx.moveTo(29.2, 37.5);
      ctx.quadraticCurveTo(32, 38.1, 34.8, 37.5);
    }
    ctx.stroke();
  }

  // Front Hair / Headwear
  if (spec.hairStyle === 'cap_forward') {
    ctx.fillStyle = '#0284C7';
    ctx.beginPath();
    ctx.arc(32, 19, 13.5, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#0369A1';
    ctx.beginPath();
    ctx.roundRect(18, 17.5, 31, 4, 2);
    ctx.fill();
  } else if (spec.hairStyle === 'beanie') {
    ctx.fillStyle = '#5B21B6';
    ctx.beginPath();
    ctx.arc(32, 18.5, 13.5, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#7C3AED';
    ctx.beginPath();
    ctx.roundRect(18, 16.5, 28, 4.5, 2.2);
    ctx.fill();
  } else if (spec.hairStyle === 'bun') {
    ctx.fillStyle = spec.hairColor;
    ctx.beginPath();
    ctx.arc(32, 9.5, 6.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(19, 23);
    ctx.quadraticCurveTo(19, 12, 32, 12);
    ctx.quadraticCurveTo(45, 12, 45, 23);
    ctx.quadraticCurveTo(32, 17.5, 19, 23);
    ctx.fill();
  } else if (spec.hairStyle === 'messy_tech') {
    ctx.fillStyle = spec.hairColor;
    ctx.beginPath();
    ctx.moveTo(18.5, 24);
    ctx.quadraticCurveTo(18, 11, 32, 11);
    ctx.quadraticCurveTo(46, 11, 45.5, 24);
    ctx.lineTo(41, 18);
    ctx.lineTo(35, 21);
    ctx.lineTo(30, 17);
    ctx.lineTo(24, 21);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.fillStyle = spec.hairColor;
    ctx.beginPath();
    ctx.moveTo(19, 23);
    ctx.quadraticCurveTo(19, 11.5, 32, 11.5);
    ctx.quadraticCurveTo(45, 11.5, 45, 23);
    ctx.quadraticCurveTo(37, 17, 32, 18);
    ctx.quadraticCurveTo(25, 17, 19, 23);
    ctx.fill();
  }

  // Glasses
  if (spec.glasses === 'square' || spec.glasses === 'round') {
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1.35;
    if (spec.glasses === 'round') {
      ctx.beginPath();
      ctx.arc(26, 28.2, 4.4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(38, 28.2, 4.4, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.roundRect(21.4, 24.4, 9.2, 7.2, 1.6);
      ctx.roundRect(33.4, 24.4, 9.2, 7.2, 1.6);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(30.6, 27.6);
    ctx.lineTo(33.4, 27.6);
    ctx.stroke();
  }

  // Headset
  if (spec.headset) {
    ctx.strokeStyle = '#64748B';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(32, 26, 15.5, Math.PI * 1.08, -0.08 * Math.PI);
    ctx.stroke();
    ctx.fillStyle = '#0EA5E9';
    ctx.beginPath();
    ctx.roundRect(14.5, 24.5, 4, 8.5, 2);
    ctx.roundRect(45.5, 24.5, 4, 8.5, 2);
    ctx.fill();
  }

  ctx.restore();
}
