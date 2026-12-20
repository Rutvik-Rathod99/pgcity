'use client';

import React from 'react';
import {
  Check,
  Languages,
  Laptop,
  Layers,
  Maximize2,
  Moon,
  Palette,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Square,
  Sun,
  Type,
} from 'lucide-react';
import { AppButton } from '../ui/AppButton';
import { AppRangeSlider } from '../ui/AppRangeSlider';
import { useAppearance } from '../../context/AppearanceContext';
import { useLanguage } from '../../context/LanguageContext';
import {
  GLASS_TRANSPARENCY_PRESETS,
  MAX_GLASS_TRANSPARENCY,
  MIN_GLASS_TRANSPARENCY,
  THEME_COLORS,
  THEME_FONTS,
  type CornerRadius,
  type FontSize,
  type InterfaceDensity,
  type SurfaceStyle,
  type ThemeFont,
  type ThemeMode,
} from '../../lib/appearance';
import {
  getLocalizedFontCategory,
  getLocalizedThemeColor,
  type Language,
  type Translations,
} from '../../lib/i18n';
import { notify } from '../../lib/notify';

interface OptionItem<T extends string> {
  id: T;
  label: string;
  hint: string;
}

const FONT_DESC_KEYS: Record<ThemeFont, keyof Translations> = {
  inter: 'fontDescInter',
  outfit: 'fontDescOutfit',
  poppins: 'fontDescPoppins',
  jakarta: 'fontDescJakarta',
  playfair: 'fontDescPlayfair',
  cinzel: 'fontDescCinzel',
  cormorant: 'fontDescCormorant',
  roboto: 'fontDescRoboto',
  indic: 'fontDescIndic',
  mono: 'fontDescMono',
};

const LANGUAGE_OPTIONS: Array<{ id: Language; label: string; native: string }> = [
  { id: 'en', label: 'English (Global)', native: 'Aa' },
  { id: 'hi', label: 'हिंदी (Hindi)', native: 'अ आ' },
  { id: 'gu', label: 'ગુજરાતી (Gujarati)', native: 'અ આ' },
];

function PreferenceSegmentedRow<T extends string>({
  title,
  icon: Icon,
  options,
  value,
  onChange,
}: {
  title: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  options: Array<OptionItem<T>>;
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div className="app-card p-5 space-y-3.5 [container-type:inline-size]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4 shrink-0" style={{ color: 'var(--theme-text)' }} />
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{title}</h3>
        </div>
      </div>
      <div className="app-segmented-3">
        {options.map((opt) => {
          const active = value === opt.id;
          return (
            <AppButton
              key={opt.id}
              type="button"
              variant="unstyled"
              size="unstyled"
              onClick={() => onChange(opt.id)}
              aria-pressed={active}
              className={`block w-full text-left p-3 rounded-[var(--app-radius-control)] border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-solid-bg)] ${
                active
                  ? 'border-[var(--theme-solid-bg)] bg-[var(--theme-soft-bg)] shadow-2xs'
                  : 'app-glass-control border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-900 dark:text-slate-100">{opt.label}</span>
                {active && <Check className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--theme-text)' }} />}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-snug">{opt.hint}</p>
            </AppButton>
          );
        })}
      </div>
    </div>
  );
}

export function ProfileAppearanceTab() {
  const { language, setLanguage, t } = useLanguage();
  const {
    theme,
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
  } = useAppearance();

  const displayModes: Array<OptionItem<ThemeMode> & { icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'light', label: t('lightMode'), hint: t('lightModeHint'), icon: Sun },
    { id: 'dark', label: t('darkMode'), hint: t('darkModeHint'), icon: Moon },
    { id: 'system', label: t('systemMode'), hint: t('systemModeHint'), icon: Laptop },
  ];

  const fontSizeOptions: Array<OptionItem<FontSize>> = [
    { id: 'sm', label: t('fontSizeCompact'), hint: t('fontSizeCompactHint') },
    { id: 'md', label: t('fontSizeStandard'), hint: t('fontSizeStandardHint') },
    { id: 'lg', label: t('fontSizeComfortable'), hint: t('fontSizeComfortableHint') },
  ];

  const densityOptions: Array<OptionItem<InterfaceDensity>> = [
    { id: 'compact', label: t('densityCompact'), hint: t('densityCompactHint') },
    { id: 'comfortable', label: t('densityComfortable'), hint: t('densityComfortableHint') },
    { id: 'spacious', label: t('densitySpacious'), hint: t('densitySpaciousHint') },
  ];

  const radiusOptions: Array<OptionItem<CornerRadius> & { radiusPreview: string }> = [
    { id: 'sharp', label: t('radiusSharp'), hint: t('radiusSharpHint'), radiusPreview: '4px' },
    { id: 'rounded', label: t('radiusRounded'), hint: t('radiusRoundedHint'), radiusPreview: '10px' },
    { id: 'soft', label: t('radiusSoft'), hint: t('radiusSoftHint'), radiusPreview: '16px' },
  ];

  const surfaceOptions: Array<OptionItem<SurfaceStyle> & { swatchLight: string; swatchDark: string }> = [
    {
      id: 'glass',
      label: t('surfaceGlass'),
      hint: t('surfaceGlassHint'),
      swatchLight: '#F5F6F8',
      swatchDark: '#181A20',
    },
    {
      id: 'ivory',
      label: t('surfaceIvory'),
      hint: t('surfaceIvoryHint'),
      swatchLight: '#FDFBF7',
      swatchDark: '#070D17',
    },
    {
      id: 'crisp',
      label: t('surfaceCrisp'),
      hint: t('surfaceCrispHint'),
      swatchLight: '#F8FAFC',
      swatchDark: '#09090B',
    },
    {
      id: 'tinted',
      label: t('surfaceTinted'),
      hint: t('surfaceTintedHint'),
      swatchLight: '#F4F1EA',
      swatchDark: '#0B1322',
    },
  ];

  const activeColorLocalized = getLocalizedThemeColor(
    language,
    activeColorOption.id,
    activeColorOption.name,
    activeColorOption.description
  );

  return (
    <div className="space-y-6 pt-2">
      {/* Live Overview & Reset Bar */}
      <div className="app-card p-5 [container-type:inline-size]">
        <div className="app-split-bar">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
            <div
              className="w-11 h-11 rounded-[var(--app-radius-control)] shrink-0 shadow-sm flex items-center justify-center"
              style={{
                backgroundColor: 'var(--theme-solid-bg)',
                color: 'var(--theme-solid-text)',
              }}
            >
              <Sparkles className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <div className="space-y-0.5 min-w-0 flex-1">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">{t('appearance')}</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t('appearanceSubtitle')}</p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2 py-0.5 rounded-md border theme-soft-badge whitespace-nowrap">
                  {surfaceOptions.find((s) => s.id === surfaceStyle)?.label ?? t('surfaceGlass')}
                </span>
                {isGlassActive && (
                  <span className="app-glass-well inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-md text-slate-700 dark:text-slate-200 tabular-nums whitespace-nowrap">
                    {t('glassTransparency')}: {glassTransparency}%
                  </span>
                )}
                <span className="app-glass-well inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-md text-slate-700 dark:text-slate-200 whitespace-nowrap">
                  {activeColorLocalized.name}
                </span>
                <span
                  className="app-glass-well inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-md text-slate-700 dark:text-slate-200 whitespace-nowrap"
                  style={{ fontFamily: activeFontOption.cssFamily }}
                >
                  {activeFontOption.name}
                </span>
              </div>
            </div>
          </div>
          <div className="app-split-bar-actions">
            <AppButton
              variant={isGlassActive ? 'flat' : 'bordered'}
              color={isGlassActive ? 'primary' : 'default'}
              size="sm"
              startContent={<Sparkles className="w-3.5 h-3.5" strokeWidth={1.75} />}
              onPress={() => {
                applyGlassUiPreset();
                notify.success(t('glassUiActive'), { description: t('surfaceGlassHint') });
              }}
              aria-pressed={isGlassActive}
            >
              {isGlassActive ? t('glassUiActive') : t('tryGlassUi')}
            </AppButton>
            <AppButton
              variant="bordered"
              size="sm"
              startContent={<RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />}
              onPress={() => {
                resetAppearance();
                notify.info(t('appearanceResetNotice'));
              }}
            >
              {t('resetDefaults')}
            </AppButton>
          </div>
        </div>
      </div>

      {/* Display Mode & Surface Backdrop */}
      <div className="app-form-grid-2">
        <div className="app-card p-5 space-y-3.5 [container-type:inline-size]">
          <div className="flex items-center gap-2">
            <Sun className="w-4 h-4 shrink-0" style={{ color: 'var(--theme-text)' }} />
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{t('theme')}</h3>
          </div>
          <div className="app-segmented-3">
            {displayModes.map((mode) => {
              const Icon = mode.icon;
              const active = theme === mode.id;
              return (
                <AppButton
                  key={mode.id}
                  type="button"
                  variant="unstyled"
                  size="unstyled"
                  onClick={() => setTheme(mode.id)}
                  aria-pressed={active}
                  className={`flex items-start gap-2.5 p-3 text-left rounded-[var(--app-radius-control)] border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-solid-bg)] ${
                    active
                      ? 'border-[var(--theme-solid-bg)] bg-[var(--theme-soft-bg)] shadow-xs'
                      : 'app-glass-control border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div
                    className={`p-1.5 rounded-lg shrink-0 ${
                      active
                        ? 'bg-[var(--theme-solid-bg)] text-[var(--theme-solid-text)]'
                        : 'bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-xs font-bold text-slate-900 dark:text-slate-100">{mode.label}</span>
                      {active && <Check className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--theme-text)' }} />}
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">{mode.hint}</p>
                  </div>
                </AppButton>
              );
            })}
          </div>
        </div>

        <div className="app-card p-5 space-y-3.5 [container-type:inline-size]">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 shrink-0" style={{ color: 'var(--theme-text)' }} />
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{t('surfaceStyle')}</h3>
          </div>
          <div className="app-segmented-4">
            {surfaceOptions.map((opt) => {
              const active = surfaceStyle === opt.id;
              return (
                <AppButton
                  key={opt.id}
                  type="button"
                  variant="unstyled"
                  size="unstyled"
                  onClick={() => setSurfaceStyle(opt.id)}
                  aria-pressed={active}
                  className={`block w-full text-left p-3 rounded-[var(--app-radius-control)] border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-solid-bg)] ${
                    active
                      ? 'border-[var(--theme-solid-bg)] bg-[var(--theme-soft-bg)] shadow-2xs'
                      : 'app-glass-control border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center -space-x-1">
                      <span
                        className="w-4 h-4 rounded-full border border-slate-300 dark:border-white/25"
                        style={{ background: opt.swatchLight }}
                      />
                      <span
                        className="w-4 h-4 rounded-full border border-slate-600 dark:border-white/30"
                        style={{ background: opt.swatchDark }}
                      />
                    </div>
                    {active && <Check className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--theme-text)' }} />}
                  </div>
                  <div className="text-xs font-bold text-slate-900 dark:text-slate-100 mt-2">{opt.label}</div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">{opt.hint}</p>
                </AppButton>
              );
            })}
          </div>
        </div>
      </div>

      {/* Glass Transparency Control */}
      <div className="app-card p-5 space-y-4 [container-type:inline-size]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 shrink-0" style={{ color: 'var(--theme-text)' }} />
              <label
                htmlFor="glass-transparency-range"
                className="text-sm font-bold text-slate-900 dark:text-slate-100"
              >
                {t('glassTransparency')}
              </label>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">{t('glassTransparencyHint')}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full border theme-soft-badge tabular-nums">
            {glassTransparency}%
          </span>
        </div>

        <div className="space-y-2">
          <AppRangeSlider
            id="glass-transparency-range"
            min={MIN_GLASS_TRANSPARENCY}
            max={MAX_GLASS_TRANSPARENCY}
            step={5}
            value={glassTransparency}
            onChange={setGlassTransparency}
            ariaLabel={t('glassTransparency')}
            ariaValueText={`${glassTransparency}%`}
          />
          <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400 tabular-nums">
            <span>{MIN_GLASS_TRANSPARENCY}%</span>
            <span>{MAX_GLASS_TRANSPARENCY}%</span>
          </div>
        </div>

        <div className="app-segmented-4">
          {GLASS_TRANSPARENCY_PRESETS.map((preset) => {
            const active = isGlassActive && glassTransparency === preset.value;
            return (
              <AppButton
                key={preset.value}
                type="button"
                variant="unstyled"
                size="unstyled"
                onClick={() => setGlassTransparency(preset.value)}
                aria-pressed={active}
                className={`block w-full text-left p-3 rounded-[var(--app-radius-control)] border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-solid-bg)] ${
                  active
                    ? 'border-[var(--theme-solid-bg)] bg-[var(--theme-soft-bg)] shadow-2xs'
                    : 'app-glass-control border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100">{preset.label}</span>
                  {active && <Check className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--theme-text)' }} />}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">{preset.value}%</p>
              </AppButton>
            );
          })}
        </div>
      </div>

      {/* Preferred Language */}
      <div className="app-card p-5 space-y-3.5 [container-type:inline-size]">
        <div className="flex items-center gap-2">
          <Languages className="w-4 h-4 shrink-0" style={{ color: 'var(--theme-text)' }} />
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{t('language')}</h3>
        </div>
        <div className="app-segmented-3">
          {LANGUAGE_OPTIONS.map((langOpt) => {
            const active = language === langOpt.id;
            return (
              <AppButton
                key={langOpt.id}
                type="button"
                variant="unstyled"
                size="unstyled"
                onClick={() => setLanguage(langOpt.id)}
                aria-pressed={active}
                className={`flex items-center justify-between gap-3 p-3 rounded-[var(--app-radius-control)] border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-solid-bg)] ${
                  active
                    ? 'border-[var(--theme-solid-bg)] bg-[var(--theme-soft-bg)] shadow-2xs'
                    : 'app-glass-control border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="app-glass-well text-xs font-bold px-2 py-1 rounded text-slate-700 dark:text-slate-200">
                    {langOpt.native}
                  </span>
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100">{langOpt.label}</span>
                </div>
                {active && <Check className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--theme-text)' }} />}
              </AppButton>
            );
          })}
        </div>
      </div>

      {/* Color Palettes (13) */}
      <div className="app-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Palette className="w-4 h-4 shrink-0" style={{ color: 'var(--theme-text)' }} />
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('colorPalette')} ({THEME_COLORS.length})
            </h3>
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">{t('wcagVerified')}</span>
        </div>

        <div className="app-swatch-grid">
          {THEME_COLORS.map((item) => {
            const loc = getLocalizedThemeColor(language, item.id, item.name, item.description);
            const active = colorTheme === item.id;
            return (
              <AppButton
                key={item.id}
                type="button"
                variant="unstyled"
                size="unstyled"
                onClick={() => setColorTheme(item.id)}
                aria-pressed={active}
                className={`group flex flex-col gap-2.5 p-3.5 text-left rounded-[var(--app-radius-control)] border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-solid-bg)] ${
                  active
                    ? 'border-[var(--theme-solid-bg)] bg-[var(--theme-soft-bg)] shadow-xs'
                    : 'app-glass-control border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="flex items-center -space-x-1.5 shrink-0">
                      <span
                        className="w-5 h-5 rounded-full border-2 border-white dark:border-slate-900 shadow-2xs"
                        style={{ backgroundColor: item.primary }}
                      />
                      <span
                        className="w-5 h-5 rounded-full border-2 border-white dark:border-slate-900 shadow-2xs"
                        style={{ backgroundColor: item.accent }}
                      />
                    </div>
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                      {loc.name}
                    </span>
                  </div>
                  {active && (
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-[10px]"
                      style={{
                        backgroundColor: 'var(--theme-solid-bg)',
                        color: 'var(--theme-solid-text)',
                      }}
                    >
                      <Check className="w-3 h-3" />
                    </span>
                  )}
                </div>

                <div className="flex h-1.5 w-full rounded-full overflow-hidden">
                  <span className="flex-1" style={{ backgroundColor: item.primary }} />
                  <span className="flex-1" style={{ backgroundColor: item.accent }} />
                </div>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">{loc.desc}</p>
              </AppButton>
            );
          })}
        </div>
      </div>

      {/* Typography Fonts (10) */}
      <div className="app-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Type className="w-4 h-4 shrink-0" style={{ color: 'var(--theme-text)' }} />
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t('fontFamily')} ({THEME_FONTS.length})
            </h3>
          </div>
        </div>

        <div className="app-swatch-grid">
          {THEME_FONTS.map((font) => {
            const active = fontFamily === font.id;
            const category = getLocalizedFontCategory(language, font.id, font.category);
            const descKey = FONT_DESC_KEYS[font.id];
            const localizedDesc = descKey ? t(descKey) : font.description;
            return (
              <AppButton
                key={font.id}
                type="button"
                variant="unstyled"
                size="unstyled"
                onClick={() => setFontFamily(font.id)}
                aria-pressed={active}
                className={`flex flex-col gap-2 p-3.5 text-left rounded-[var(--app-radius-control)] border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-solid-bg)] ${
                  active
                    ? 'border-[var(--theme-solid-bg)] bg-[var(--theme-soft-bg)] shadow-xs'
                    : 'app-glass-control border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <span
                    className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate"
                    style={{ fontFamily: font.cssFamily }}
                  >
                    {font.name}
                  </span>
                  {active && <Check className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--theme-text)' }} />}
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--theme-text)' }}>
                  {category}
                </span>
                <div
                  className="app-glass-well text-xs px-2.5 py-1.5 rounded-md text-slate-800 dark:text-slate-200"
                  style={{ fontFamily: font.cssFamily }}
                >
                  {font.preview}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">{localizedDesc}</p>
              </AppButton>
            );
          })}
        </div>
      </div>

      {/* Text Scale & Interface Density */}
      <div className="app-form-grid-2">
        <PreferenceSegmentedRow
          title={t('fontSize')}
          icon={Type}
          options={fontSizeOptions}
          value={fontSize}
          onChange={setFontSize}
        />
        <PreferenceSegmentedRow
          title={t('interfaceDensity')}
          icon={Maximize2}
          options={densityOptions}
          value={density}
          onChange={setDensity}
        />
      </div>

      {/* Corner Radius */}
      <div className="app-card p-5 space-y-3.5 [container-type:inline-size]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Square className="w-4 h-4 shrink-0" style={{ color: 'var(--theme-text)' }} />
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{t('cornerRadius')}</h3>
          </div>
        </div>
        <div className="app-segmented-3">
          {radiusOptions.map((opt) => {
            const active = cornerRadius === opt.id;
            return (
              <AppButton
                key={opt.id}
                type="button"
                variant="unstyled"
                size="unstyled"
                onClick={() => setCornerRadius(opt.id)}
                aria-pressed={active}
                className={`block w-full text-left p-3 rounded-[var(--app-radius-control)] border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-solid-bg)] ${
                  active
                    ? 'border-[var(--theme-solid-bg)] bg-[var(--theme-soft-bg)] shadow-2xs'
                    : 'app-glass-control border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="w-4 h-4 border-2 border-slate-500 dark:border-slate-400 shrink-0"
                    style={{ borderRadius: opt.radiusPreview }}
                  />
                  {active && <Check className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--theme-text)' }} />}
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-slate-100 mt-2">{opt.label}</div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{opt.hint}</p>
              </AppButton>
            );
          })}
        </div>
      </div>
    </div>
  );
}
