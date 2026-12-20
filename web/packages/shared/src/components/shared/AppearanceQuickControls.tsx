'use client';

import React from 'react';
import {
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownSection,
  DropdownTrigger,
} from '@heroui/react';
import {
  Check,
  ChevronDown,
  Laptop,
  Layers,
  Moon,
  Palette,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Type,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAppearance } from '../../context/AppearanceContext';
import { useLanguage } from '../../context/LanguageContext';
import {
  GLASS_TRANSPARENCY_PRESETS,
  THEME_COLORS,
  THEME_FONTS,
  type FontSize,
  type SurfaceStyle,
  type ThemeColor,
  type ThemeFont,
  type ThemeMode,
} from '../../lib/appearance';
import { getLocalizedFontCategory, getLocalizedThemeColor } from '../../lib/i18n';
import { notify } from '../../lib/notify';
import { AppButton } from '../ui/AppButton';

interface AppearanceQuickControlsProps {
  showExtendedOptions?: boolean;
  showThemeModeToggle?: boolean;
  translucent?: boolean;
  settingsHref?: string;
}

const MODE_OPTIONS: Array<{
  id: ThemeMode;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'light', label: 'Light Mode', icon: Sun },
  { id: 'dark', label: 'Dark Mode', icon: Moon },
  { id: 'system', label: 'System Preference', icon: Laptop },
];

const SURFACE_QUICK_OPTIONS: Array<{ id: SurfaceStyle; label: string; desc: string }> = [
  { id: 'glass', label: 'Glass UI', desc: 'Transparent frosted glass over theme light/dark canvas' },
  { id: 'ivory', label: 'Warm Ivory', desc: 'Signature cream paper canvas' },
  { id: 'crisp', label: 'Crisp Slate', desc: 'Neutral white & obsidian' },
  { id: 'tinted', label: 'Theme Tinted', desc: 'Ambient palette tint' },
];

export function AppearanceQuickControls({
  showExtendedOptions = true,
  showThemeModeToggle = true,
  translucent = false,
  settingsHref = '/settings',
}: AppearanceQuickControlsProps) {
  const router = useRouter();
  const { language, t } = useLanguage();
  const {
    theme,
    colorTheme,
    fontFamily,
    fontSize,
    surfaceStyle,
    glassTransparency,
    isGlassActive,
    activeColorOption,
    activeFontOption,
    setTheme,
    setColorTheme,
    setFontFamily,
    setFontSize,
    setSurfaceStyle,
    setGlassTransparency,
    applyGlassUiPreset,
    mounted,
  } = useAppearance();

  const btnSurface = translucent
    ? 'app-glass-control border-[var(--glass-border-strong)] dark:border-[var(--glass-border)] backdrop-blur-md'
    : 'app-glass-control border-[var(--glass-border-strong)] dark:border-[var(--glass-border)]';

  const localizedActiveColor = getLocalizedThemeColor(
    language,
    activeColorOption.id,
    activeColorOption.name,
    activeColorOption.description
  );

  return (
    <div className="flex items-center gap-1.5">
      {/* Surface & Palette Picker */}
      <Dropdown placement="bottom-end" disableAnimation>
        <DropdownTrigger>
          <Button
            size="sm"
            variant="bordered"
            className={`${btnSurface} text-slate-800 dark:text-[#E2EAE6] font-medium text-xs px-2.5 min-w-0 gap-1.5 rounded-full h-8`}
            aria-label={`${t('surfaceStyle')} & ${t('colorPalette')}`}
            title={
              mounted
                ? `${t('surfaceStyle')}: ${surfaceStyle} · ${t('colorPalette')}: ${localizedActiveColor.name}`
                : t('surfaceStyle')
            }
          >
            <Palette className="w-3.5 h-3.5 shrink-0 text-[var(--theme-text)]" />
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0 ring-1 ring-black/15 dark:ring-white/25"
              style={{
                backgroundColor: mounted ? activeColorOption.primary : 'var(--theme-solid-bg)',
              }}
            />
            <span className="hidden sm:inline whitespace-nowrap leading-normal">
              {mounted ? (
                <>
                  <span className="2xl:hidden">Theme</span>
                  <span className="hidden 2xl:inline">{localizedActiveColor.name}</span>
                </>
              ) : (
                'Theme'
              )}
            </span>
            <ChevronDown className="w-3 h-3 text-slate-500 dark:text-[#A1B0A9] shrink-0" />
          </Button>
        </DropdownTrigger>
        <DropdownMenu
          aria-label={t('surfaceStyle')}
          variant="flat"
          className="w-72 max-w-[calc(100vw-1.5rem)] max-h-[460px] overflow-y-auto p-1"
          onAction={(key) => {
            const k = String(key);
            if (k === 'preset:glass-ui') {
              applyGlassUiPreset();
              notify.success(t('glassUiActive'));
              return;
            }
            if (k.startsWith('surface:')) {
              const nextSurface = k.replace('surface:', '') as SurfaceStyle;
              setSurfaceStyle(nextSurface);
              const opt = SURFACE_QUICK_OPTIONS.find((s) => s.id === nextSurface);
              notify.info(`${t('surfaceStyle')}: ${opt?.label || nextSurface}`);
              return;
            }
            if (k.startsWith('transparency:')) {
              const nextVal = Number(k.replace('transparency:', ''));
              setGlassTransparency(nextVal);
              notify.info(`${t('glassTransparency')}: ${nextVal}%`);
              return;
            }
            const colorId = k as ThemeColor;
            const chosen = THEME_COLORS.find((c) => c.id === colorId);
            if (!chosen) return;
            setColorTheme(colorId);
            const loc = getLocalizedThemeColor(language, chosen.id, chosen.name, chosen.description);
            notify.info(`${t('colorPalette')}: ${loc.name}`);
          }}
        >
          <DropdownSection title={t('surfaceStyle')} showDivider>
            {SURFACE_QUICK_OPTIONS.map((surf) => {
              const isSelected = surfaceStyle === surf.id;
              return (
                <DropdownItem
                  key={`surface:${surf.id}`}
                  textValue={surf.label}
                  className={isSelected ? 'bg-[var(--theme-soft-bg)]' : ''}
                  startContent={
                    surf.id === 'glass' ? (
                      <Sparkles className="w-3.5 h-3.5 shrink-0 text-[var(--theme-text)]" />
                    ) : (
                      <Layers className="w-3.5 h-3.5 shrink-0 text-slate-500 dark:text-[#A1B0A9]" />
                    )
                  }
                  endContent={isSelected ? <Check className="w-3.5 h-3.5 shrink-0 text-[var(--theme-text)]" /> : null}
                  description={<span className="text-[11px] text-slate-500 dark:text-[#A1B0A9] line-clamp-1">{surf.desc}</span>}
                >
                  <span className={`text-xs ${isSelected ? 'font-semibold' : 'font-medium'}`}>{surf.label}</span>
                </DropdownItem>
              );
            })}
          </DropdownSection>
          <DropdownSection title={t('glassTransparency')} showDivider>
            {GLASS_TRANSPARENCY_PRESETS.map((preset) => {
              const isSelected = isGlassActive && glassTransparency === preset.value;
              return (
                <DropdownItem
                  key={`transparency:${preset.value}`}
                  textValue={`${preset.label} ${preset.value}%`}
                  className={isSelected ? 'bg-[var(--theme-soft-bg)]' : ''}
                  startContent={<SlidersHorizontal className="w-3.5 h-3.5 shrink-0 text-[var(--theme-text)]" />}
                  endContent={isSelected ? <Check className="w-3.5 h-3.5 shrink-0 text-[var(--theme-text)]" /> : null}
                >
                  <span className={`text-xs ${isSelected ? 'font-semibold' : 'font-medium'}`}>
                    {preset.label} ({preset.value}%)
                  </span>
                </DropdownItem>
              );
            })}
          </DropdownSection>
          <DropdownSection title={t('colorPalette')} showDivider={showExtendedOptions}>
            {THEME_COLORS.map((item) => {
              const loc = getLocalizedThemeColor(language, item.id, item.name, item.description);
              const isSelected = colorTheme === item.id;
              return (
                <DropdownItem
                  key={item.id}
                  textValue={loc.name}
                  className={isSelected ? 'bg-[var(--theme-soft-bg)]' : ''}
                  startContent={
                    <div className="flex items-center -space-x-1 shrink-0">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white dark:border-slate-900 shadow-2xs"
                        style={{ backgroundColor: item.primary }}
                      />
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white dark:border-slate-900 shadow-2xs"
                        style={{ backgroundColor: item.accent }}
                      />
                    </div>
                  }
                  endContent={isSelected ? <Check className="w-3.5 h-3.5 shrink-0 text-[var(--theme-text)]" /> : null}
                  description={<span className="text-[11px] text-slate-500 dark:text-[#A1B0A9] line-clamp-1">{loc.desc}</span>}
                >
                  <span className={`text-xs ${isSelected ? 'font-semibold' : 'font-medium'}`}>{loc.name}</span>
                </DropdownItem>
              );
            })}
          </DropdownSection>
        </DropdownMenu>
      </Dropdown>

      {/* Typography Font & Size Picker */}
      <Dropdown placement="bottom-end" disableAnimation>
        <DropdownTrigger>
          <Button
            size="sm"
            variant="bordered"
            className={`${btnSurface} text-slate-800 dark:text-[#E2EAE6] font-medium text-xs px-2.5 min-w-0 gap-1.5 rounded-full h-8`}
            aria-label={t('fontFamily')}
            title={mounted ? `${t('fontFamily')}: ${activeFontOption.name}` : t('fontFamily')}
          >
            <Type className="w-3.5 h-3.5 shrink-0 text-[var(--theme-text)]" />
            <span className="hidden sm:inline whitespace-nowrap text-xs leading-normal">
              {mounted ? (
                <>
                  <span className="2xl:hidden">Font</span>
                  <span className="hidden 2xl:inline">{activeFontOption.name}</span>
                </>
              ) : (
                'Font'
              )}
            </span>
          </Button>
        </DropdownTrigger>
        <DropdownMenu
          aria-label={t('fontFamily')}
          variant="flat"
          className="w-72 max-w-[calc(100vw-1.5rem)] max-h-[460px] overflow-y-auto p-1"
          onAction={(key) => {
            const k = String(key);
            if (k === 'open_appearance') {
              router.push(settingsHref);
              return;
            }
            if (THEME_FONTS.some((f) => f.id === k)) {
              const font = THEME_FONTS.find((f) => f.id === k)!;
              setFontFamily(k as ThemeFont);
              notify.info(`${t('fontFamily')}: ${font.name}`);
            } else if (k === 'sm' || k === 'md' || k === 'lg') {
              setFontSize(k as FontSize);
              const sizeLabel =
                k === 'sm' ? 'Compact (13px)' : k === 'md' ? 'Standard (14px)' : 'Comfortable (16px)';
              notify.info(`${t('fontSize')}: ${sizeLabel}`);
            }
          }}
        >
          <DropdownSection title={t('fontFamily')} showDivider={showExtendedOptions}>
            {THEME_FONTS.map((font) => {
              const isSelected = fontFamily === font.id;
              const cat = getLocalizedFontCategory(language, font.id, font.category);
              return (
                <DropdownItem
                  key={font.id}
                  textValue={font.name}
                  className={isSelected ? 'bg-[var(--theme-soft-bg)]' : ''}
                  endContent={isSelected ? <Check className="w-3.5 h-3.5 shrink-0 text-[var(--theme-text)]" /> : null}
                  description={<span className="text-[11px] text-slate-500 dark:text-[#A1B0A9]">{cat}</span>}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{ fontFamily: font.cssFamily }}
                      className={`text-xs ${isSelected ? 'font-bold' : 'font-semibold'}`}
                    >
                      {font.name}
                    </span>
                    <span
                      style={{ fontFamily: font.cssFamily }}
                      className="text-[11px] text-slate-400 dark:text-[#7D8F87] shrink-0"
                    >
                      {font.preview.split(' ')[0]}
                    </span>
                  </div>
                </DropdownItem>
              );
            })}
          </DropdownSection>

          {showExtendedOptions ? (
            <DropdownSection title={t('fontSize')} showDivider>
              {[
                { key: 'sm', label: 'Compact (13px)' },
                { key: 'md', label: 'Standard (14px)' },
                { key: 'lg', label: 'Comfortable (16px)' },
              ].map((sz) => {
                const isSelected = fontSize === sz.key;
                return (
                  <DropdownItem
                    key={sz.key}
                    textValue={sz.label}
                    className={isSelected ? 'bg-[var(--theme-soft-bg)]' : ''}
                    endContent={isSelected ? <Check className="w-3.5 h-3.5 shrink-0 text-[var(--theme-text)]" /> : null}
                  >
                    <span className={`text-xs ${isSelected ? 'font-semibold' : 'font-medium'}`}>{sz.label}</span>
                  </DropdownItem>
                );
              })}
            </DropdownSection>
          ) : null}

          {showExtendedOptions ? (
            <DropdownSection>
              <DropdownItem
                key="open_appearance"
                textValue={t('appearance')}
                startContent={<SlidersHorizontal className="w-3.5 h-3.5 shrink-0 text-[var(--theme-text)]" />}
                endContent={<Palette className="w-3.5 h-3.5 text-slate-400" />}
              >
                <span className="text-xs font-semibold">{t('appearance')}</span>
              </DropdownItem>
            </DropdownSection>
          ) : null}
        </DropdownMenu>
      </Dropdown>

      {/* Light / Dark / System Switcher */}
      {showThemeModeToggle && (
        <div role="group" aria-label={t('theme')} className={`hidden sm:flex items-center p-0.5 border rounded-full ${btnSurface}`}>
          {MODE_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const active = mounted ? theme === opt.id : opt.id === 'system';
            const label = opt.id === 'light' ? t('lightMode') : opt.id === 'dark' ? t('darkMode') : t('systemMode');
            return (
              <AppButton
                key={opt.id}
                type="button"
                variant="unstyled"
                size="unstyled"
                onClick={() => setTheme(opt.id)}
                title={label}
                aria-label={label}
                aria-pressed={active}
                className={`p-1.5 rounded-full transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-solid-bg)] ${
                  active
                    ? 'app-glass-pill-active text-slate-900 dark:text-[#F4F7F5] shadow-2xs'
                    : 'text-slate-600 dark:text-[#A1B0A9] hover:text-slate-900 dark:hover:text-[#F4F7F5]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
              </AppButton>
            );
          })}
        </div>
      )}
    </div>
  );
}
