export type ThemeMode = 'light' | 'dark' | 'system';

export type ThemeColor =
  | 'azure'
  | 'emerald'
  | 'gold'
  | 'maroon'
  | 'indigo'
  | 'ruby'
  | 'bronze'
  | 'amethyst'
  | 'teal'
  | 'rose'
  | 'sapphire'
  | 'champagne'
  | 'burgundy';

export type ThemeFont =
  | 'jakarta'
  | 'inter'
  | 'outfit'
  | 'poppins'
  | 'playfair'
  | 'cinzel'
  | 'cormorant'
  | 'roboto'
  | 'indic'
  | 'mono';

export type FontFamily = ThemeFont | 'sans' | 'serif' | 'humanist';
export type FontSize = 'sm' | 'md' | 'lg';
export type InterfaceDensity = 'compact' | 'comfortable' | 'spacious';
export type CornerRadius = 'sharp' | 'rounded' | 'soft';
export type SurfaceStyle = 'glass' | 'ivory' | 'crisp' | 'tinted';

export interface ThemeColorVariantTokens {
  solidBg: string;
  solidHover: string;
  solidText: string;
  text: string;
  softBg: string;
  softHover: string;
  softBorder: string;
  ring: string;
}

export interface ThemeColorOption {
  id: ThemeColor;
  name: string;
  description: string;
  primary: string;
  accent: string;
  gradient: string;
  light: ThemeColorVariantTokens;
  dark: ThemeColorVariantTokens;
}

export interface ThemeFontOption {
  id: ThemeFont;
  name: string;
  category: string;
  description: string;
  preview: string;
  cssFamily: string;
}

export const THEME_COLORS: ThemeColorOption[] = [
  {
    id: 'azure',
    name: 'Glass Azure',
    description: 'Crystal azure & frosted ice cyan',
    primary: '#007AFF',
    accent: '#5AC8FA',
    gradient: 'linear-gradient(135deg, #007AFF 0%, #5AC8FA 100%)',
    light: {
      solidBg: '#005EC4',
      solidHover: '#004DA3',
      solidText: '#FFFFFF',
      text: '#0055B3',
      softBg: 'rgba(0, 122, 255, 0.11)',
      softHover: 'rgba(0, 122, 255, 0.18)',
      softBorder: 'rgba(0, 122, 255, 0.34)',
      ring: 'rgba(0, 122, 255, 0.25)',
    },
    dark: {
      solidBg: '#3898FF',
      solidHover: '#5AA9FF',
      solidText: '#04152B',
      text: '#7CC4FF',
      softBg: 'rgba(56, 152, 255, 0.16)',
      softHover: 'rgba(56, 152, 255, 0.26)',
      softBorder: 'rgba(124, 196, 255, 0.34)',
      ring: 'rgba(56, 152, 255, 0.28)',
    },
  },
  {
    id: 'emerald',
    name: 'Emerald Silk',
    description: 'Forest emerald & luminous sage highlight',
    primary: '#0F766E',
    accent: '#14B8A6',
    gradient: 'linear-gradient(135deg, #0F766E 0%, #14B8A6 100%)',
    light: {
      solidBg: '#0F766E',
      solidHover: '#115E59',
      solidText: '#FFFFFF',
      text: '#0F766E',
      softBg: 'rgba(15, 118, 110, 0.10)',
      softHover: 'rgba(15, 118, 110, 0.17)',
      softBorder: 'rgba(15, 118, 110, 0.32)',
      ring: 'rgba(15, 118, 110, 0.22)',
    },
    dark: {
      solidBg: '#14B8A6',
      solidHover: '#2DD4BF',
      solidText: '#042F2E',
      text: '#5EEAD4',
      softBg: 'rgba(20, 184, 166, 0.15)',
      softHover: 'rgba(20, 184, 166, 0.24)',
      softBorder: 'rgba(45, 212, 191, 0.34)',
      ring: 'rgba(45, 212, 191, 0.25)',
    },
  },
  {
    id: 'gold',
    name: 'Royal Gold',
    description: 'Signature warm gold & sovereign champagne',
    primary: '#C5A059',
    accent: '#E2B755',
    gradient: 'linear-gradient(135deg, #B88E3D 0%, #E2B755 100%)',
    light: {
      solidBg: '#8B5E14',
      solidHover: '#734D0E',
      solidText: '#FFFFFF',
      text: '#855810',
      softBg: 'rgba(197, 160, 89, 0.14)',
      softHover: 'rgba(197, 160, 89, 0.22)',
      softBorder: 'rgba(197, 160, 89, 0.42)',
      ring: 'rgba(139, 94, 20, 0.25)',
    },
    dark: {
      solidBg: '#E2B755',
      solidHover: '#ECC973',
      solidText: '#0A192F',
      text: '#F2CE74',
      softBg: 'rgba(226, 183, 85, 0.15)',
      softHover: 'rgba(226, 183, 85, 0.24)',
      softBorder: 'rgba(226, 183, 85, 0.36)',
      ring: 'rgba(226, 183, 85, 0.28)',
    },
  },
  {
    id: 'maroon',
    name: 'Crimson Velvet',
    description: 'Deep heritage burgundy & rose scarlet',
    primary: '#7A1F3D',
    accent: '#A31535',
    gradient: 'linear-gradient(135deg, #7A1F3D 0%, #A31535 100%)',
    light: {
      solidBg: '#7A1F3D',
      solidHover: '#611730',
      solidText: '#FFFFFF',
      text: '#7A1F3D',
      softBg: 'rgba(122, 31, 61, 0.10)',
      softHover: 'rgba(122, 31, 61, 0.16)',
      softBorder: 'rgba(122, 31, 61, 0.32)',
      ring: 'rgba(122, 31, 61, 0.22)',
    },
    dark: {
      solidBg: '#B91C4A',
      solidHover: '#CE2456',
      solidText: '#FFFFFF',
      text: '#FDA4AF',
      softBg: 'rgba(185, 28, 74, 0.18)',
      softHover: 'rgba(185, 28, 74, 0.28)',
      softBorder: 'rgba(253, 164, 175, 0.32)',
      ring: 'rgba(251, 113, 133, 0.26)',
    },
  },
  {
    id: 'indigo',
    name: 'Midnight Indigo',
    description: 'Deep navy sapphire & electric cobalt',
    primary: '#4338CA',
    accent: '#6366F1',
    gradient: 'linear-gradient(135deg, #4338CA 0%, #6366F1 100%)',
    light: {
      solidBg: '#4338CA',
      solidHover: '#3730A3',
      solidText: '#FFFFFF',
      text: '#4338CA',
      softBg: 'rgba(67, 56, 202, 0.10)',
      softHover: 'rgba(67, 56, 202, 0.16)',
      softBorder: 'rgba(67, 56, 202, 0.32)',
      ring: 'rgba(67, 56, 202, 0.22)',
    },
    dark: {
      solidBg: '#4F46E5',
      solidHover: '#6366F1',
      solidText: '#FFFFFF',
      text: '#A5B4FC',
      softBg: 'rgba(99, 102, 241, 0.16)',
      softHover: 'rgba(99, 102, 241, 0.26)',
      softBorder: 'rgba(165, 180, 252, 0.34)',
      ring: 'rgba(129, 140, 248, 0.28)',
    },
  },
  {
    id: 'ruby',
    name: 'Royal Ruby',
    description: 'Vibrant bridal scarlet & crimson sheen',
    primary: '#9E1B32',
    accent: '#E63946',
    gradient: 'linear-gradient(135deg, #9E1B32 0%, #E63946 100%)',
    light: {
      solidBg: '#9E1B32',
      solidHover: '#821428',
      solidText: '#FFFFFF',
      text: '#9E1B32',
      softBg: 'rgba(158, 27, 50, 0.10)',
      softHover: 'rgba(158, 27, 50, 0.17)',
      softBorder: 'rgba(158, 27, 50, 0.32)',
      ring: 'rgba(158, 27, 50, 0.22)',
    },
    dark: {
      solidBg: '#C81E32',
      solidHover: '#DC263C',
      solidText: '#FFFFFF',
      text: '#FCA5A5',
      softBg: 'rgba(230, 57, 70, 0.16)',
      softHover: 'rgba(230, 57, 70, 0.25)',
      softBorder: 'rgba(252, 165, 165, 0.32)',
      ring: 'rgba(248, 113, 113, 0.26)',
    },
  },
  {
    id: 'bronze',
    name: 'Warm Bronze',
    description: 'Aged brass copper & caramel tone',
    primary: '#8C582B',
    accent: '#D49A5B',
    gradient: 'linear-gradient(135deg, #8C582B 0%, #D49A5B 100%)',
    light: {
      solidBg: '#7C4D24',
      solidHover: '#653E1C',
      solidText: '#FFFFFF',
      text: '#7C4D24',
      softBg: 'rgba(140, 88, 43, 0.11)',
      softHover: 'rgba(140, 88, 43, 0.18)',
      softBorder: 'rgba(140, 88, 43, 0.34)',
      ring: 'rgba(124, 77, 36, 0.22)',
    },
    dark: {
      solidBg: '#D49A5B',
      solidHover: '#E2AE74',
      solidText: '#1A0F05',
      text: '#ECC292',
      softBg: 'rgba(212, 154, 91, 0.16)',
      softHover: 'rgba(212, 154, 91, 0.25)',
      softBorder: 'rgba(212, 154, 91, 0.36)',
      ring: 'rgba(212, 154, 91, 0.26)',
    },
  },
  {
    id: 'amethyst',
    name: 'Deep Amethyst',
    description: 'Imperial plum & soft orchid violet',
    primary: '#6B21A8',
    accent: '#A855F7',
    gradient: 'linear-gradient(135deg, #6B21A8 0%, #A855F7 100%)',
    light: {
      solidBg: '#6B21A8',
      solidHover: '#581C87',
      solidText: '#FFFFFF',
      text: '#6B21A8',
      softBg: 'rgba(107, 33, 168, 0.10)',
      softHover: 'rgba(107, 33, 168, 0.17)',
      softBorder: 'rgba(107, 33, 168, 0.32)',
      ring: 'rgba(107, 33, 168, 0.22)',
    },
    dark: {
      solidBg: '#9333EA',
      solidHover: '#A855F7',
      solidText: '#FFFFFF',
      text: '#D8B4FE',
      softBg: 'rgba(168, 85, 247, 0.16)',
      softHover: 'rgba(168, 85, 247, 0.25)',
      softBorder: 'rgba(216, 180, 254, 0.34)',
      ring: 'rgba(192, 132, 252, 0.26)',
    },
  },
  {
    id: 'teal',
    name: 'Peacock Teal',
    description: 'Regal turquoise & radiant aqua gleam',
    primary: '#0D9488',
    accent: '#2DD4BF',
    gradient: 'linear-gradient(135deg, #0D9488 0%, #2DD4BF 100%)',
    light: {
      solidBg: '#0E7490',
      solidHover: '#155E75',
      solidText: '#FFFFFF',
      text: '#0E7490',
      softBg: 'rgba(13, 148, 136, 0.11)',
      softHover: 'rgba(13, 148, 136, 0.18)',
      softBorder: 'rgba(13, 148, 136, 0.34)',
      ring: 'rgba(14, 116, 144, 0.22)',
    },
    dark: {
      solidBg: '#2DD4BF',
      solidHover: '#5EEAD4',
      solidText: '#042F2E',
      text: '#5EEAD4',
      softBg: 'rgba(45, 212, 191, 0.15)',
      softHover: 'rgba(45, 212, 191, 0.24)',
      softBorder: 'rgba(94, 234, 212, 0.34)',
      ring: 'rgba(45, 212, 191, 0.25)',
    },
  },
  {
    id: 'rose',
    name: 'Magenta Rose',
    description: 'Deep magenta pink & warm coral rose',
    primary: '#BE185D',
    accent: '#FB7185',
    gradient: 'linear-gradient(135deg, #BE185D 0%, #FB7185 100%)',
    light: {
      solidBg: '#BE185D',
      solidHover: '#9D174D',
      solidText: '#FFFFFF',
      text: '#BE185D',
      softBg: 'rgba(190, 24, 93, 0.10)',
      softHover: 'rgba(190, 24, 93, 0.17)',
      softBorder: 'rgba(190, 24, 93, 0.32)',
      ring: 'rgba(190, 24, 93, 0.22)',
    },
    dark: {
      solidBg: '#C81E68',
      solidHover: '#DB2777',
      solidText: '#FFFFFF',
      text: '#F9A8D4',
      softBg: 'rgba(251, 113, 133, 0.16)',
      softHover: 'rgba(251, 113, 133, 0.25)',
      softBorder: 'rgba(249, 168, 212, 0.32)',
      ring: 'rgba(244, 114, 182, 0.26)',
    },
  },
  {
    id: 'sapphire',
    name: 'Sapphire Blue',
    description: 'Royal oceanic cobalt & crisp cyan sky',
    primary: '#1D4ED8',
    accent: '#3B82F6',
    gradient: 'linear-gradient(135deg, #1D4ED8 0%, #3B82F6 100%)',
    light: {
      solidBg: '#1D4ED8',
      solidHover: '#1E40AF',
      solidText: '#FFFFFF',
      text: '#1D4ED8',
      softBg: 'rgba(29, 78, 216, 0.10)',
      softHover: 'rgba(29, 78, 216, 0.17)',
      softBorder: 'rgba(29, 78, 216, 0.32)',
      ring: 'rgba(29, 78, 216, 0.22)',
    },
    dark: {
      solidBg: '#2563EB',
      solidHover: '#3B82F6',
      solidText: '#FFFFFF',
      text: '#93C5FD',
      softBg: 'rgba(59, 130, 246, 0.16)',
      softHover: 'rgba(59, 130, 246, 0.25)',
      softBorder: 'rgba(147, 197, 253, 0.34)',
      ring: 'rgba(96, 165, 250, 0.28)',
    },
  },
  {
    id: 'champagne',
    name: 'Champagne Silk',
    description: 'Soft ivory champagne & warm cream gold',
    primary: '#B4975A',
    accent: '#DFC07A',
    gradient: 'linear-gradient(135deg, #B4975A 0%, #DFC07A 100%)',
    light: {
      solidBg: '#7A6331',
      solidHover: '#635026',
      solidText: '#FFFFFF',
      text: '#7A6331',
      softBg: 'rgba(180, 151, 90, 0.14)',
      softHover: 'rgba(180, 151, 90, 0.22)',
      softBorder: 'rgba(180, 151, 90, 0.42)',
      ring: 'rgba(122, 99, 49, 0.24)',
    },
    dark: {
      solidBg: '#DFC07A',
      solidHover: '#EBD195',
      solidText: '#141007',
      text: '#EDE0B3',
      softBg: 'rgba(223, 192, 122, 0.15)',
      softHover: 'rgba(223, 192, 122, 0.24)',
      softBorder: 'rgba(223, 192, 122, 0.36)',
      ring: 'rgba(223, 192, 122, 0.28)',
    },
  },
  {
    id: 'burgundy',
    name: 'Royal Burgundy',
    description: 'Deep wine velvet & imperial plum',
    primary: '#581845',
    accent: '#900C3F',
    gradient: 'linear-gradient(135deg, #581845 0%, #900C3F 100%)',
    light: {
      solidBg: '#581845',
      solidHover: '#441236',
      solidText: '#FFFFFF',
      text: '#6D1B54',
      softBg: 'rgba(88, 24, 69, 0.10)',
      softHover: 'rgba(88, 24, 69, 0.17)',
      softBorder: 'rgba(88, 24, 69, 0.34)',
      ring: 'rgba(88, 24, 69, 0.22)',
    },
    dark: {
      solidBg: '#A9144E',
      solidHover: '#C21B5C',
      solidText: '#FFFFFF',
      text: '#F5A3C7',
      softBg: 'rgba(169, 20, 78, 0.18)',
      softHover: 'rgba(169, 20, 78, 0.28)',
      softBorder: 'rgba(245, 163, 199, 0.32)',
      ring: 'rgba(219, 39, 119, 0.28)',
    },
  },
];

export const THEME_FONTS: ThemeFontOption[] = [
  {
    id: 'jakarta',
    name: 'Plus Jakarta Sans',
    category: 'Atelier UI',
    description: 'Crisp modern UI precision with soft curves',
    preview: '12345 — Abc',
    cssFamily: "'Plus Jakarta Sans', 'Inter', 'Noto Sans Gujarati', 'Noto Sans Devanagari', sans-serif",
  },
  {
    id: 'inter',
    name: 'Inter',
    category: 'Standard Clean',
    description: 'Balanced universal interface sans-serif',
    preview: '12345 — Abc',
    cssFamily: "'Inter', 'Noto Sans Gujarati', 'Noto Sans Devanagari', -apple-system, BlinkMacSystemFont, sans-serif",
  },
  {
    id: 'outfit',
    name: 'Outfit',
    category: 'Modern Geometric',
    description: 'Sleek, contemporary geometric sans-serif',
    preview: '12345 — Abc',
    cssFamily: "'Outfit', 'Noto Sans Gujarati', 'Noto Sans Devanagari', sans-serif",
  },
  {
    id: 'poppins',
    name: 'Poppins',
    category: 'Clean Rounded',
    description: 'Friendly rounded geometric display font',
    preview: '12345 — Abc',
    cssFamily: "'Poppins', 'Noto Sans Gujarati', 'Noto Sans Devanagari', sans-serif",
  },
  {
    id: 'playfair',
    name: 'Playfair Display',
    category: 'Luxury Editorial',
    description: 'Classic high-contrast editorial serif',
    preview: '12345 — Abc',
    cssFamily: "'Playfair Display', 'Newsreader', 'Noto Serif Gujarati', 'Noto Serif Devanagari', Georgia, serif",
  },
  {
    id: 'cinzel',
    name: 'Cinzel',
    category: 'Royal Inscription',
    description: 'Crest & emblem inspired imperial serif',
    preview: '12345 — ABC',
    cssFamily: "'Cinzel', 'Playfair Display', 'Noto Serif Gujarati', 'Noto Serif Devanagari', serif",
  },
  {
    id: 'cormorant',
    name: 'Cormorant Garamond',
    category: 'Haute Serif',
    description: 'Refined scholarly & heritage serif typography',
    preview: '12345 — Abc',
    cssFamily: "'Cormorant Garamond', 'Newsreader', 'Noto Serif Gujarati', 'Noto Serif Devanagari', serif",
  },
  {
    id: 'roboto',
    name: 'Roboto',
    category: 'Compact Crisp',
    description: 'Ultra-legible neutral interface typeface',
    preview: '12345 — Abc',
    cssFamily: "'Roboto', 'Noto Sans Gujarati', 'Noto Sans Devanagari', sans-serif",
  },
  {
    id: 'indic',
    name: 'Noto Sans Indic',
    category: 'Regional Script',
    description: 'Optimized for English, Hindi & Gujarati legibility',
    preview: '૧૨૩ — कखग',
    cssFamily: "'Noto Sans Gujarati', 'Noto Sans Devanagari', 'Inter', sans-serif",
  },
  {
    id: 'mono',
    name: 'JetBrains Mono',
    category: 'Tabular Precision',
    description: 'Monospace alignment for ledgers, IDs & reports',
    preview: '₹8,500 — ID',
    cssFamily: "'JetBrains Mono', 'Inter', monospace",
  },
];

export const FONT_SIZE_PX: Record<FontSize, string> = {
  sm: '13px',
  md: '14px',
  lg: '16px',
};

export const THEME_SCHEMA_VERSION = 'v4-liquid-glass-unlocked';
export const MIN_GLASS_TRANSPARENCY = 10;
export const MAX_GLASS_TRANSPARENCY = 80;
export const DEFAULT_GLASS_TRANSPARENCY = 55;

export const GLASS_TRANSPARENCY_PRESETS = [
  { value: 15, label: 'Frosted' },
  { value: 35, label: 'Balanced' },
  { value: 55, label: 'Crystal' },
  { value: 75, label: 'Sheer' },
] as const;

export const APPEARANCE_STORAGE_KEYS = {
  schemaVersion: 'pgcity_theme_schema',
  colorTheme: 'pgcity_color_theme',
  fontFamily: 'pgcity_font_family',
  fontSize: 'pgcity_font_size',
  density: 'pgcity_interface_density',
  cornerRadius: 'pgcity_corner_radius',
  surfaceStyle: 'pgcity_surface_style',
  glassTransparency: 'pgcity_glass_transparency',
} as const;

export const DEFAULT_APPEARANCE = {
  colorTheme: 'azure' as ThemeColor,
  fontFamily: 'jakarta' as ThemeFont,
  fontSize: 'md' as FontSize,
  density: 'comfortable' as InterfaceDensity,
  cornerRadius: 'soft' as CornerRadius,
  surfaceStyle: 'glass' as SurfaceStyle,
  glassTransparency: DEFAULT_GLASS_TRANSPARENCY,
};

const LEGACY_FONT_MAP: Record<string, ThemeFont> = {
  sans: 'inter',
  serif: 'playfair',
  humanist: 'jakarta',
};

export function hexToRgb(hex: string): string {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `${r}, ${g}, ${b}`;
}

export function normalizeThemeFont(value: string | null | undefined): ThemeFont {
  if (!value) return 'jakarta';
  if (value in LEGACY_FONT_MAP) return LEGACY_FONT_MAP[value];
  if (THEME_FONTS.some((f) => f.id === value)) return value as ThemeFont;
  return 'jakarta';
}

export function normalizeThemeColor(value: string | null | undefined): ThemeColor {
  if (value === 'apple') return 'azure';
  if (value && THEME_COLORS.some((c) => c.id === value)) {
    return value as ThemeColor;
  }
  return 'azure';
}

export function normalizeGlassTransparency(value: string | number | null | undefined): number {
  const num = typeof value === 'number' ? value : value != null ? Number(value) : NaN;
  if (!Number.isFinite(num)) return DEFAULT_GLASS_TRANSPARENCY;
  return Math.min(MAX_GLASS_TRANSPARENCY, Math.max(MIN_GLASS_TRANSPARENCY, Math.round(num)));
}

export function normalizeSurfaceStyle(value: string | null | undefined): SurfaceStyle {
  if (value === 'glass' || value === 'ivory' || value === 'crisp' || value === 'tinted') {
    return value;
  }
  return 'glass';
}

export function computeGlassCssVars(transparency: number, isDark: boolean): Record<string, string> {
  const clamped = normalizeGlassTransparency(transparency);
  const t = (clamped - MIN_GLASS_TRANSPARENCY) / (MAX_GLASS_TRANSPARENCY - MIN_GLASS_TRANSPARENCY);
  const lerp = (start: number, end: number) => (start + (end - start) * t).toFixed(3);
  const px = (start: number, end: number) => `${Math.round(start + (end - start) * t)}px`;

  if (isDark) {
    return {
      '--glass-alpha': lerp(0.18, 0.045),
      '--glass-alpha-elevated': lerp(0.24, 0.065),
      '--glass-alpha-subtle': lerp(0.12, 0.03),
      '--glass-alpha-chrome': lerp(0.22, 0.05),
      '--glass-alpha-popover': lerp(0.8, 0.52),
      '--glass-alpha-control': lerp(0.16, 0.05),
      '--glass-alpha-control-hover': lerp(0.24, 0.095),
      '--glass-blur-px': px(20, 32),
      '--glass-blur-overlay-px': px(24, 38),
      '--glass-blur-control-px': px(12, 20),
    };
  }

  return {
    '--glass-alpha': lerp(0.62, 0.22),
    '--glass-alpha-elevated': lerp(0.74, 0.3),
    '--glass-alpha-subtle': lerp(0.46, 0.14),
    '--glass-alpha-chrome': lerp(0.6, 0.22),
    '--glass-alpha-popover': lerp(0.88, 0.62),
    '--glass-alpha-control': lerp(0.56, 0.2),
    '--glass-alpha-control-hover': lerp(0.72, 0.34),
    '--glass-blur-px': px(20, 32),
    '--glass-blur-overlay-px': px(24, 38),
    '--glass-blur-control-px': px(12, 20),
  };
}

/** Flicker-free pre-hydration script injected into RootLayout <head>. */
export const APPEARANCE_INIT_SCRIPT = `(function(){try{var d=document.documentElement;var v=localStorage.getItem('pgcity_theme_schema');if(v!=='v4-liquid-glass-unlocked'){localStorage.setItem('pgcity_theme_schema','v4-liquid-glass-unlocked');localStorage.setItem('pgcity_surface_style','glass');localStorage.setItem('pgcity_color_theme','azure');localStorage.setItem('pgcity_font_family','jakarta');localStorage.setItem('pgcity_font_size','md');localStorage.setItem('pgcity_interface_density','comfortable');localStorage.setItem('pgcity_corner_radius','soft');localStorage.setItem('pgcity_glass_transparency','55');}var sf=localStorage.getItem('pgcity_surface_style')||'glass';if(sf!=='glass'&&sf!=='ivory'&&sf!=='crisp'&&sf!=='tinted')sf='glass';var isG=sf==='glass';var c=localStorage.getItem('pgcity_color_theme')||'azure';if(c==='apple'){c='azure';localStorage.setItem('pgcity_color_theme','azure');}var f=localStorage.getItem('pgcity_font_family')||'jakarta';var lm={sans:'inter',serif:'playfair',humanist:'jakarta'};if(lm[f])f=lm[f];var sz=localStorage.getItem('pgcity_font_size')||'md';var dn=localStorage.getItem('pgcity_interface_density')||'comfortable';var rd=localStorage.getItem('pgcity_corner_radius')||'soft';var rawGt=Number(localStorage.getItem('pgcity_glass_transparency'));var gt=isFinite(rawGt)?Math.min(80,Math.max(10,Math.round(rawGt))):55;var lg=localStorage.getItem('pgcity_language')||'en';d.setAttribute('data-surface',sf);d.setAttribute('data-glass-locked','false');d.setAttribute('data-glass-transparency',String(gt));d.setAttribute('data-color-theme',c);d.setAttribute('data-font',f);d.setAttribute('data-font-size',sz);d.setAttribute('data-density',dn);d.setAttribute('data-radius',rd);d.setAttribute('data-language',lg);d.lang=lg;if(isG){var tm=localStorage.getItem('theme')||'system';var dk=tm==='dark'||(tm!=='light'&&window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches);var t=(gt-10)/70;var lr=function(a,b){return(a+(b-a)*t).toFixed(3);};var px=function(a,b){return Math.round(a+(b-a)*t)+'px';};d.style.setProperty('--glass-alpha',dk?lr(0.18,0.045):lr(0.62,0.22));d.style.setProperty('--glass-alpha-elevated',dk?lr(0.24,0.065):lr(0.74,0.3));d.style.setProperty('--glass-alpha-subtle',dk?lr(0.12,0.03):lr(0.46,0.14));d.style.setProperty('--glass-alpha-chrome',dk?lr(0.22,0.05):lr(0.6,0.22));d.style.setProperty('--glass-alpha-popover',dk?lr(0.8,0.52):lr(0.88,0.62));d.style.setProperty('--glass-alpha-control',dk?lr(0.16,0.05):lr(0.56,0.2));d.style.setProperty('--glass-alpha-control-hover',dk?lr(0.24,0.095):lr(0.72,0.34));d.style.setProperty('--glass-blur-px',px(20,32));d.style.setProperty('--glass-blur-overlay-px',px(24,38));d.style.setProperty('--glass-blur-control-px',px(12,20));}}catch(e){}})();`;

/** Pre-hydration init script for public landing pages: allows Light/Dark and Language only, locking fixed brand defaults. */
export const LANDING_APPEARANCE_INIT_SCRIPT = `(function(){try{var d=document.documentElement;var lg=localStorage.getItem('pgcity_language')||'en';var gt=55;d.setAttribute('data-surface','glass');d.setAttribute('data-glass-locked','true');d.setAttribute('data-glass-transparency',String(gt));d.setAttribute('data-color-theme','azure');d.setAttribute('data-font','jakarta');d.setAttribute('data-font-size','md');d.setAttribute('data-density','comfortable');d.setAttribute('data-radius','soft');d.setAttribute('data-language',lg);d.lang=lg;var tm=localStorage.getItem('theme')||'system';var dk=tm==='dark'||(tm!=='light'&&window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches);var t=(gt-10)/70;var lr=function(a,b){return(a+(b-a)*t).toFixed(3);};var px=function(a,b){return Math.round(a+(b-a)*t)+'px';};d.style.setProperty('--glass-alpha',dk?lr(0.18,0.045):lr(0.62,0.22));d.style.setProperty('--glass-alpha-elevated',dk?lr(0.24,0.065):lr(0.74,0.3));d.style.setProperty('--glass-alpha-subtle',dk?lr(0.12,0.03):lr(0.46,0.14));d.style.setProperty('--glass-alpha-chrome',dk?lr(0.22,0.05):lr(0.6,0.22));d.style.setProperty('--glass-alpha-popover',dk?lr(0.8,0.52):lr(0.88,0.62));d.style.setProperty('--glass-alpha-control',dk?lr(0.16,0.05):lr(0.56,0.2));d.style.setProperty('--glass-alpha-control-hover',dk?lr(0.24,0.095):lr(0.72,0.34));d.style.setProperty('--glass-blur-px',px(20,32));d.style.setProperty('--glass-blur-overlay-px',px(24,38));d.style.setProperty('--glass-blur-control-px',px(12,20));}catch(e){}})();`;
