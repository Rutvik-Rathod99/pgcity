'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import {
  APPEARANCE_STORAGE_KEYS,
  computeGlassCssVars,
  DEFAULT_APPEARANCE,
  FONT_SIZE_PX,
  hexToRgb,
  normalizeGlassTransparency,
  normalizeSurfaceStyle,
  normalizeThemeColor,
  normalizeThemeFont,
  THEME_COLORS,
  THEME_FONTS,
  THEME_SCHEMA_VERSION,
  type CornerRadius,
  type FontFamily,
  type FontSize,
  type InterfaceDensity,
  type SurfaceStyle,
  type ThemeColor,
  type ThemeColorOption,
  type ThemeFont,
  type ThemeFontOption,
  type ThemeMode,
} from '../lib/appearance';

export interface AppearanceContextType {
  theme: ThemeMode;
  resolvedTheme: 'light' | 'dark';
  colorTheme: ThemeColor;
  fontFamily: ThemeFont;
  fontSize: FontSize;
  density: InterfaceDensity;
  cornerRadius: CornerRadius;
  surfaceStyle: SurfaceStyle;
  glassTransparency: number;
  isGlassActive: boolean;
  activeColorOption: ThemeColorOption;
  activeFontOption: ThemeFontOption;
  setTheme: (mode: ThemeMode) => void;
  setColorTheme: (color: ThemeColor) => void;
  setFontFamily: (font: FontFamily) => void;
  setFontSize: (size: FontSize) => void;
  setDensity: (density: InterfaceDensity) => void;
  setCornerRadius: (radius: CornerRadius) => void;
  setSurfaceStyle: (surface: SurfaceStyle) => void;
  setGlassTransparency: (transparency: number) => void;
  applyGlassUiPreset: () => void;
  resetAppearance: () => void;
  mounted: boolean;
}

const AppearanceContext = createContext<AppearanceContextType | undefined>(undefined);

export function AppearanceProvider({
  children,
  lockAppearanceDefaults = false,
}: {
  children: React.ReactNode;
  lockAppearanceDefaults?: boolean;
}) {
  const { theme: nextTheme, setTheme: setNextTheme, resolvedTheme: nextResolvedTheme } = useTheme();

  const [colorTheme, setColorThemeState] = useState<ThemeColor>(DEFAULT_APPEARANCE.colorTheme);
  const [fontFamily, setFontFamilyState] = useState<ThemeFont>(DEFAULT_APPEARANCE.fontFamily);
  const [fontSize, setFontSizeState] = useState<FontSize>(DEFAULT_APPEARANCE.fontSize);
  const [density, setDensityState] = useState<InterfaceDensity>(DEFAULT_APPEARANCE.density);
  const [cornerRadius, setCornerRadiusState] = useState<CornerRadius>(DEFAULT_APPEARANCE.cornerRadius);
  const [surfaceStyle, setSurfaceStyleState] = useState<SurfaceStyle>(DEFAULT_APPEARANCE.surfaceStyle);
  const [glassTransparency, setGlassTransparencyState] = useState<number>(
    DEFAULT_APPEARANCE.glassTransparency
  );
  const [mounted, setMounted] = useState(false);

  const resolvedTheme: 'light' | 'dark' = nextResolvedTheme === 'dark' ? 'dark' : 'light';
  const themeMode: ThemeMode =
    nextTheme === 'light' || nextTheme === 'dark' || nextTheme === 'system' ? nextTheme : 'system';
  const isGlassActive = surfaceStyle === 'glass';

  const applyToDocument = useCallback(
    (
      nextColor: ThemeColor,
      nextFont: ThemeFont,
      nextSize: FontSize,
      nextDensity: InterfaceDensity,
      nextRadius: CornerRadius,
      nextSurface: SurfaceStyle,
      nextTransparency: number,
      isDark: boolean
    ) => {
      if (typeof document === 'undefined') return;
      const root = document.documentElement;
      const glassMode = nextSurface === 'glass';

      const colorObj = THEME_COLORS.find((c) => c.id === nextColor) || THEME_COLORS[0];
      const fontObj = THEME_FONTS.find((f) => f.id === nextFont) || THEME_FONTS[0];
      const tokens = isDark ? colorObj.dark : colorObj.light;

      root.setAttribute('data-surface', nextSurface);
      root.setAttribute('data-glass-locked', 'false');
      root.setAttribute('data-glass-transparency', String(normalizeGlassTransparency(nextTransparency)));
      root.setAttribute('data-color-theme', colorObj.id);
      root.setAttribute('data-font', fontObj.id);
      root.setAttribute('data-font-size', nextSize);
      root.setAttribute('data-density', nextDensity);
      root.setAttribute('data-radius', nextRadius);

      root.style.setProperty('--theme-primary', colorObj.primary);
      root.style.setProperty('--theme-accent', colorObj.accent);
      root.style.setProperty('--theme-primary-rgb', hexToRgb(colorObj.primary));
      root.style.setProperty('--theme-accent-rgb', hexToRgb(colorObj.accent));
      root.style.setProperty('--theme-gradient', colorObj.gradient);
      root.style.setProperty('--theme-solid-bg', tokens.solidBg);
      root.style.setProperty('--theme-solid-hover', tokens.solidHover);
      root.style.setProperty('--theme-solid-text', tokens.solidText);
      root.style.setProperty('--theme-text', tokens.text);
      root.style.setProperty('--theme-soft-bg', tokens.softBg);
      root.style.setProperty('--theme-soft-hover', tokens.softHover);
      root.style.setProperty('--theme-soft-border', tokens.softBorder);
      root.style.setProperty('--theme-ring', tokens.ring);

      root.style.setProperty('--app-font-family', fontObj.cssFamily);
      root.style.setProperty('--app-font-size', FONT_SIZE_PX[nextSize]);

      const glassVars = computeGlassCssVars(nextTransparency, isDark);
      Object.entries(glassVars).forEach(([cssVar, val]) => {
        if (glassMode) {
          root.style.setProperty(cssVar, val);
        } else {
          root.style.removeProperty(cssVar);
        }
      });

      root.classList.remove(
        'font-sans',
        'font-indic',
        'font-serif',
        'font-mono',
        'font-humanist',
        'text-scale-sm',
        'text-scale-md',
        'text-scale-lg'
      );
      root.classList.add(`text-scale-${nextSize}`);
    },
    []
  );

  useEffect(() => {
    if (lockAppearanceDefaults) {
      setMounted(true);
      return;
    }
    try {
      const schemaVersion = localStorage.getItem(APPEARANCE_STORAGE_KEYS.schemaVersion);
      if (schemaVersion !== THEME_SCHEMA_VERSION) {
        localStorage.setItem(APPEARANCE_STORAGE_KEYS.schemaVersion, THEME_SCHEMA_VERSION);
        localStorage.setItem(APPEARANCE_STORAGE_KEYS.surfaceStyle, DEFAULT_APPEARANCE.surfaceStyle);
        localStorage.setItem(APPEARANCE_STORAGE_KEYS.colorTheme, DEFAULT_APPEARANCE.colorTheme);
        localStorage.setItem(APPEARANCE_STORAGE_KEYS.fontFamily, DEFAULT_APPEARANCE.fontFamily);
        localStorage.setItem(APPEARANCE_STORAGE_KEYS.fontSize, DEFAULT_APPEARANCE.fontSize);
        localStorage.setItem(APPEARANCE_STORAGE_KEYS.density, DEFAULT_APPEARANCE.density);
        localStorage.setItem(APPEARANCE_STORAGE_KEYS.cornerRadius, DEFAULT_APPEARANCE.cornerRadius);
        localStorage.setItem(
          APPEARANCE_STORAGE_KEYS.glassTransparency,
          String(DEFAULT_APPEARANCE.glassTransparency)
        );
      } else {
        setColorThemeState(normalizeThemeColor(localStorage.getItem(APPEARANCE_STORAGE_KEYS.colorTheme)));
        setFontFamilyState(normalizeThemeFont(localStorage.getItem(APPEARANCE_STORAGE_KEYS.fontFamily)));
        const rawSize = localStorage.getItem(APPEARANCE_STORAGE_KEYS.fontSize);
        if (rawSize === 'sm' || rawSize === 'md' || rawSize === 'lg') setFontSizeState(rawSize);
        const rawDensity = localStorage.getItem(APPEARANCE_STORAGE_KEYS.density);
        if (rawDensity === 'compact' || rawDensity === 'comfortable' || rawDensity === 'spacious') {
          setDensityState(rawDensity);
        }
        const rawRadius = localStorage.getItem(APPEARANCE_STORAGE_KEYS.cornerRadius);
        if (rawRadius === 'sharp' || rawRadius === 'rounded' || rawRadius === 'soft') {
          setCornerRadiusState(rawRadius);
        }
        setSurfaceStyleState(
          normalizeSurfaceStyle(localStorage.getItem(APPEARANCE_STORAGE_KEYS.surfaceStyle))
        );
        setGlassTransparencyState(
          normalizeGlassTransparency(localStorage.getItem(APPEARANCE_STORAGE_KEYS.glassTransparency))
        );
      }
    } catch {
      // ignore localStorage failures
    } finally {
      setMounted(true);
    }
  }, [lockAppearanceDefaults]);

  useEffect(() => {
    if (!mounted) return;
    if (lockAppearanceDefaults) {
      applyToDocument(
        DEFAULT_APPEARANCE.colorTheme,
        DEFAULT_APPEARANCE.fontFamily,
        DEFAULT_APPEARANCE.fontSize,
        DEFAULT_APPEARANCE.density,
        DEFAULT_APPEARANCE.cornerRadius,
        DEFAULT_APPEARANCE.surfaceStyle,
        DEFAULT_APPEARANCE.glassTransparency,
        resolvedTheme === 'dark'
      );
      return;
    }
    applyToDocument(
      colorTheme,
      fontFamily,
      fontSize,
      density,
      cornerRadius,
      surfaceStyle,
      glassTransparency,
      resolvedTheme === 'dark'
    );
  }, [
    mounted,
    lockAppearanceDefaults,
    colorTheme,
    fontFamily,
    fontSize,
    density,
    cornerRadius,
    surfaceStyle,
    glassTransparency,
    resolvedTheme,
    applyToDocument,
  ]);

  useEffect(() => {
    if (lockAppearanceDefaults) return;
    const onStorage = (e: StorageEvent) => {
      if (e.key === APPEARANCE_STORAGE_KEYS.colorTheme) {
        setColorThemeState(normalizeThemeColor(e.newValue));
      }
      if (e.key === APPEARANCE_STORAGE_KEYS.fontFamily) {
        setFontFamilyState(normalizeThemeFont(e.newValue));
      }
      if (
        e.key === APPEARANCE_STORAGE_KEYS.fontSize &&
        (e.newValue === 'sm' || e.newValue === 'md' || e.newValue === 'lg')
      ) {
        setFontSizeState(e.newValue);
      }
      if (
        e.key === APPEARANCE_STORAGE_KEYS.density &&
        (e.newValue === 'compact' || e.newValue === 'comfortable' || e.newValue === 'spacious')
      ) {
        setDensityState(e.newValue);
      }
      if (
        e.key === APPEARANCE_STORAGE_KEYS.cornerRadius &&
        (e.newValue === 'sharp' || e.newValue === 'rounded' || e.newValue === 'soft')
      ) {
        setCornerRadiusState(e.newValue);
      }
      if (e.key === APPEARANCE_STORAGE_KEYS.surfaceStyle) {
        setSurfaceStyleState(normalizeSurfaceStyle(e.newValue));
      }
      if (e.key === APPEARANCE_STORAGE_KEYS.glassTransparency) {
        setGlassTransparencyState(normalizeGlassTransparency(e.newValue));
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [lockAppearanceDefaults]);

  const persist = (key: string, value: string) => {
    try {
      localStorage.setItem(key, value);
    } catch {
      // ignore
    }
  };

  const setTheme = useCallback(
    (mode: ThemeMode) => {
      setNextTheme(mode);
    },
    [setNextTheme]
  );

  const setColorTheme = useCallback((color: ThemeColor) => {
    const normalized = normalizeThemeColor(color);
    setColorThemeState(normalized);
    persist(APPEARANCE_STORAGE_KEYS.colorTheme, normalized);
  }, []);

  const setFontFamily = useCallback((font: FontFamily) => {
    const normalized = normalizeThemeFont(font);
    setFontFamilyState(normalized);
    persist(APPEARANCE_STORAGE_KEYS.fontFamily, normalized);
  }, []);

  const setFontSize = useCallback((size: FontSize) => {
    setFontSizeState(size);
    persist(APPEARANCE_STORAGE_KEYS.fontSize, size);
  }, []);

  const setDensity = useCallback((next: InterfaceDensity) => {
    setDensityState(next);
    persist(APPEARANCE_STORAGE_KEYS.density, next);
  }, []);

  const setCornerRadius = useCallback((next: CornerRadius) => {
    setCornerRadiusState(next);
    persist(APPEARANCE_STORAGE_KEYS.cornerRadius, next);
  }, []);

  const setSurfaceStyle = useCallback((next: SurfaceStyle) => {
    const normalized = normalizeSurfaceStyle(next);
    setSurfaceStyleState(normalized);
    persist(APPEARANCE_STORAGE_KEYS.schemaVersion, THEME_SCHEMA_VERSION);
    persist(APPEARANCE_STORAGE_KEYS.surfaceStyle, normalized);
  }, []);

  const applyGlassUiPreset = useCallback(() => {
    setSurfaceStyleState('glass');
    persist(APPEARANCE_STORAGE_KEYS.schemaVersion, THEME_SCHEMA_VERSION);
    persist(APPEARANCE_STORAGE_KEYS.surfaceStyle, 'glass');
  }, []);

  const setGlassTransparency = useCallback((next: number) => {
    const normalized = normalizeGlassTransparency(next);
    setGlassTransparencyState(normalized);
    setSurfaceStyleState('glass');
    persist(APPEARANCE_STORAGE_KEYS.schemaVersion, THEME_SCHEMA_VERSION);
    persist(APPEARANCE_STORAGE_KEYS.surfaceStyle, 'glass');
    persist(APPEARANCE_STORAGE_KEYS.glassTransparency, String(normalized));
  }, []);

  const resetAppearance = useCallback(() => {
    setNextTheme('system');
    setColorThemeState(DEFAULT_APPEARANCE.colorTheme);
    setFontFamilyState(DEFAULT_APPEARANCE.fontFamily);
    setFontSizeState(DEFAULT_APPEARANCE.fontSize);
    setDensityState(DEFAULT_APPEARANCE.density);
    setCornerRadiusState(DEFAULT_APPEARANCE.cornerRadius);
    setSurfaceStyleState(DEFAULT_APPEARANCE.surfaceStyle);
    setGlassTransparencyState(DEFAULT_APPEARANCE.glassTransparency);

    persist(APPEARANCE_STORAGE_KEYS.schemaVersion, THEME_SCHEMA_VERSION);
    persist(APPEARANCE_STORAGE_KEYS.colorTheme, DEFAULT_APPEARANCE.colorTheme);
    persist(APPEARANCE_STORAGE_KEYS.fontFamily, DEFAULT_APPEARANCE.fontFamily);
    persist(APPEARANCE_STORAGE_KEYS.fontSize, DEFAULT_APPEARANCE.fontSize);
    persist(APPEARANCE_STORAGE_KEYS.density, DEFAULT_APPEARANCE.density);
    persist(APPEARANCE_STORAGE_KEYS.cornerRadius, DEFAULT_APPEARANCE.cornerRadius);
    persist(APPEARANCE_STORAGE_KEYS.surfaceStyle, DEFAULT_APPEARANCE.surfaceStyle);
    persist(
      APPEARANCE_STORAGE_KEYS.glassTransparency,
      String(DEFAULT_APPEARANCE.glassTransparency)
    );
  }, [setNextTheme]);

  const activeColorOption = THEME_COLORS.find((c) => c.id === colorTheme) || THEME_COLORS[0];
  const activeFontOption = THEME_FONTS.find((f) => f.id === fontFamily) || THEME_FONTS[0];

  return (
    <AppearanceContext.Provider
      value={{
        theme: themeMode,
        resolvedTheme,
        colorTheme,
        fontFamily,
        fontSize,
        density,
        cornerRadius,
        surfaceStyle,
        glassTransparency,
        isGlassActive,
        activeColorOption,
        activeFontOption,
        setTheme,
        setColorTheme,
        setFontFamily,
        setFontSize,
        setDensity,
        setCornerRadius,
        setSurfaceStyle,
        setGlassTransparency,
        applyGlassUiPreset,
        resetAppearance,
        mounted,
      }}
    >
      {children}
    </AppearanceContext.Provider>
  );
}

export function useAppearance(): AppearanceContextType {
  const ctx = useContext(AppearanceContext);
  if (!ctx) throw new Error('useAppearance must be used inside AppearanceProvider');
  return ctx;
}
