import 'package:flutter/material.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/core/localization/app_strings.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';
import 'package:pgcity/presentation/controllers/app_state.dart';
import 'package:pgcity/presentation/widgets/appearance_quick_controls.dart';
import 'package:pgcity/presentation/widgets/glass_ui.dart';

/// Full-page SchoolzOk-style Appearance & Themes Settings screen.
class AppearanceSettingsScreen extends StatelessWidget {
  final AppState appState;

  const AppearanceSettingsScreen({super.key, required this.appState});

  @override
  Widget build(BuildContext context) {
    return ListenableBuilder(
      listenable: appState,
      builder: (context, _) {
        final t = context.tokens;

        return Scaffold(
          backgroundColor: t.canvasBg,
          body: AppShellCanvas(
            child: Column(
              children: [
                AppGlassChromeBar(
                  padding: EdgeInsets.fromLTRB(
                    8,
                    MediaQuery.of(context).padding.top + 8,
                    14,
                    10,
                  ),
                  child: Row(
                    children: [
                      IconButton(
                        icon: Icon(
                          Icons.arrow_back_rounded,
                          color: t.foreground,
                        ),
                        tooltip: 'Back',
                        onPressed: () => Navigator.pop(context),
                      ),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              'PGCITY / ACCOUNT / SETTINGS',
                              style: AppTypography.monoBadge(
                                color: t.palette.text,
                              ).copyWith(fontSize: 9.5, letterSpacing: 0.7),
                              overflow: TextOverflow.ellipsis,
                            ),
                            Text(
                              appState.tr('appearance'),
                              style: AppTypography.titleLarge(
                                color: t.foreground,
                              ),
                              overflow: TextOverflow.ellipsis,
                            ),
                          ],
                        ),
                      ),
                      ThemeTogglePill(appState: appState, compact: true),
                    ],
                  ),
                ),
                Expanded(
                  child: ListView(
                    padding: EdgeInsets.fromLTRB(
                      16,
                      16,
                      16,
                      MediaQuery.of(context).padding.bottom + 32,
                    ),
                    children: [AppearanceCustomizerView(appState: appState)],
                  ),
                ),
              ],
            ),
          ),
        );
      },
    );
  }
}

/// Complete SchoolzOk `ProfileAppearanceTab` customizer shared across full-page
/// Settings and quick bottom sheet modal.
class AppearanceCustomizerView extends StatelessWidget {
  final AppState appState;

  const AppearanceCustomizerView({super.key, required this.appState});

  void _showToast(BuildContext context, String message) {
    final t = context.tokens;
    ScaffoldMessenger.of(context).hideCurrentSnackBar();
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(
          message,
          style: AppTypography.bodySmall(
            color: t.palette.solidText,
          ).copyWith(fontWeight: FontWeight.w600),
        ),
        backgroundColor: t.palette.solidBg,
        behavior: SnackBarBehavior.floating,
        duration: const Duration(seconds: 2),
      ),
    );
  }

  String _surfaceLabel(AppSurfaceStyle style) {
    switch (style) {
      case AppSurfaceStyle.glass:
        return appState.tr('surfaceGlass');
      case AppSurfaceStyle.ivory:
        return appState.tr('surfaceIvory');
      case AppSurfaceStyle.crisp:
        return appState.tr('surfaceCrisp');
      case AppSurfaceStyle.tinted:
        return appState.tr('surfaceTinted');
    }
  }

  String _surfaceHint(AppSurfaceStyle style) {
    switch (style) {
      case AppSurfaceStyle.glass:
        return appState.tr('surfaceGlassHint');
      case AppSurfaceStyle.ivory:
        return appState.tr('surfaceIvoryHint');
      case AppSurfaceStyle.crisp:
        return appState.tr('surfaceCrispHint');
      case AppSurfaceStyle.tinted:
        return appState.tr('surfaceTintedHint');
    }
  }

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;
    final lang = appState.appLanguage;
    final activeColor = appState.colorTheme;
    final activeColorLoc = activeColor.localized(lang);
    final activeFont = appState.appFont;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // 1. Live Overview & Reset Bar
        AppGlassCard(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Container(
                    width: 44,
                    height: 44,
                    decoration: BoxDecoration(
                      color: t.palette.solidBg,
                      borderRadius: BorderRadius.circular(t.controlRadius),
                      boxShadow: [
                        BoxShadow(
                          color: t.colorTheme.primary.withValues(alpha: 0.28),
                          blurRadius: 12,
                          offset: const Offset(0, 4),
                        ),
                      ],
                    ),
                    child: Icon(
                      Icons.auto_awesome_rounded,
                      color: t.palette.solidText,
                      size: 22,
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          appState.tr('appearance'),
                          style: AppTypography.titleLarge(color: t.foreground),
                        ),
                        const SizedBox(height: 2),
                        Text(
                          appState.tr('appearanceSubtitle'),
                          style: AppTypography.bodySmall(color: t.fgMuted),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 12),
              Wrap(
                spacing: 8,
                runSpacing: 8,
                children: [
                  AppStatusChip(
                    label: _surfaceLabel(appState.surfaceStyle),
                    tone: AppStatusTone.primary,
                  ),
                  if (appState.isGlassActive)
                    _wellChip(
                      t,
                      '${appState.tr('glassTransparency')}: ${appState.glassTransparency}%',
                    ),
                  _wellChip(t, activeColorLoc.name),
                  _wellChip(
                    t,
                    activeFont.label,
                    style: AppTypography.styleFor(
                      activeFont,
                      fontSize: 11,
                      fontWeight: FontWeight.w600,
                      color: t.foreground,
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 14),
              Row(
                children: [
                  Expanded(
                    child: AppGlassButton(
                      label: appState.isGlassActive
                          ? appState.tr('glassUiActive')
                          : appState.tr('tryGlassUi'),
                      icon: Icons.auto_awesome_rounded,
                      variant: appState.isGlassActive
                          ? AppButtonVariant.flat
                          : AppButtonVariant.bordered,
                      tone: appState.isGlassActive
                          ? AppButtonTone.primary
                          : AppButtonTone.neutral,
                      isCompact: true,
                      expand: true,
                      onPressed: () async {
                        await appState.applyGlassUiPreset();
                        if (context.mounted) {
                          _showToast(context, appState.tr('glassUiActive'));
                        }
                      },
                    ),
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: AppGlassButton(
                      label: appState.tr('resetDefaults'),
                      icon: Icons.restart_alt_rounded,
                      variant: AppButtonVariant.bordered,
                      tone: AppButtonTone.neutral,
                      isCompact: true,
                      expand: true,
                      onPressed: () async {
                        await appState.resetAppearance();
                        if (context.mounted) {
                          _showToast(
                            context,
                            appState.tr('appearanceResetNotice'),
                          );
                        }
                      },
                    ),
                  ),
                ],
              ),
            ],
          ),
        ),
        SizedBox(height: t.pageGap),

        // 2. Display Mode (Light / Dark / System)
        AppGlassCard(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              _sectionTitle(t, Icons.light_mode_rounded, appState.tr('theme')),
              const SizedBox(height: 12),
              _responsiveGrid(
                minTileWidth: 160,
                spacing: 10,
                children: [
                  _modeOptionCard(
                    t: t,
                    icon: Icons.light_mode_rounded,
                    label: appState.tr('lightMode'),
                    hint: appState.tr('lightModeHint'),
                    active: appState.themeMode == ThemeMode.light,
                    onTap: () => appState.setThemeMode(ThemeMode.light),
                  ),
                  _modeOptionCard(
                    t: t,
                    icon: Icons.dark_mode_rounded,
                    label: appState.tr('darkMode'),
                    hint: appState.tr('darkModeHint'),
                    active: appState.themeMode == ThemeMode.dark,
                    onTap: () => appState.setThemeMode(ThemeMode.dark),
                  ),
                  _modeOptionCard(
                    t: t,
                    icon: Icons.laptop_mac_rounded,
                    label: appState.tr('systemMode'),
                    hint: appState.tr('systemModeHint'),
                    active: appState.themeMode == ThemeMode.system,
                    onTap: () => appState.setThemeMode(ThemeMode.system),
                  ),
                ],
              ),
            ],
          ),
        ),
        SizedBox(height: t.pageGap),

        // 3. Surface Backdrop (Glass UI, Warm Ivory, Crisp Slate, Theme Tinted)
        AppGlassCard(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              _sectionTitle(
                t,
                Icons.layers_rounded,
                appState.tr('surfaceStyle'),
              ),
              const SizedBox(height: 12),
              _responsiveGrid(
                minTileWidth: 145,
                spacing: 10,
                children: AppSurfaceStyle.values.map((style) {
                  final active = appState.surfaceStyle == style;
                  return _SelectableOptionCard(
                    tokens: t,
                    active: active,
                    onTap: () => appState.setSurfaceStyle(style),
                    leading: SizedBox(
                      width: 28,
                      height: 18,
                      child: Stack(
                        children: [
                          Positioned(
                            left: 0,
                            child: Container(
                              width: 16,
                              height: 16,
                              decoration: BoxDecoration(
                                color: style.swatchLight,
                                shape: BoxShape.circle,
                                border: Border.all(
                                  color: const Color(0xFFCBD5E1),
                                ),
                              ),
                            ),
                          ),
                          Positioned(
                            left: 10,
                            child: Container(
                              width: 16,
                              height: 16,
                              decoration: BoxDecoration(
                                color: style.swatchDark,
                                shape: BoxShape.circle,
                                border: Border.all(
                                  color: const Color(0xFF475569),
                                ),
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
                    title: _surfaceLabel(style),
                    hint: _surfaceHint(style),
                  );
                }).toList(),
              ),
            ],
          ),
        ),
        SizedBox(height: t.pageGap),

        // 4. Glass Transparency Control (10% - 80% Slider + 4 Presets)
        AppGlassCard(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        _sectionTitle(
                          t,
                          Icons.tune_rounded,
                          appState.tr('glassTransparency'),
                        ),
                        const SizedBox(height: 3),
                        Text(
                          appState.tr('glassTransparencyHint'),
                          style: AppTypography.bodySmall(color: t.fgMuted),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(width: 10),
                  AppStatusChip(
                    label: '${appState.glassTransparency}%',
                    tone: AppStatusTone.primary,
                  ),
                ],
              ),
              const SizedBox(height: 8),
              Slider(
                value: appState.glassTransparency.toDouble(),
                min: AppAppearanceDefaults.minGlassTransparency.toDouble(),
                max: AppAppearanceDefaults.maxGlassTransparency.toDouble(),
                divisions: 14,
                label: '${appState.glassTransparency}%',
                onChanged: (val) => appState.setGlassTransparency(val.round()),
              ),
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 6),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(
                      '${AppAppearanceDefaults.minGlassTransparency}%',
                      style: AppTypography.monoLabel(
                        color: t.fgSubtle,
                      ).copyWith(fontSize: 10),
                    ),
                    Text(
                      '${AppAppearanceDefaults.maxGlassTransparency}%',
                      style: AppTypography.monoLabel(
                        color: t.fgSubtle,
                      ).copyWith(fontSize: 10),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 12),
              _responsiveGrid(
                minTileWidth: 130,
                spacing: 8,
                children: AppAppearanceDefaults.glassTransparencyPresets.map((
                  preset,
                ) {
                  final active =
                      appState.isGlassActive &&
                      appState.glassTransparency == preset.value;
                  return _SelectableOptionCard(
                    tokens: t,
                    active: active,
                    onTap: () => appState.setGlassTransparency(preset.value),
                    title: preset.label,
                    hint: '${preset.value}%',
                  );
                }).toList(),
              ),
            ],
          ),
        ),
        SizedBox(height: t.pageGap),

        // 5. Preferred Language
        AppGlassCard(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              _sectionTitle(
                t,
                Icons.translate_rounded,
                appState.tr('language'),
              ),
              const SizedBox(height: 12),
              _responsiveGrid(
                minTileWidth: 150,
                spacing: 10,
                children:
                    [
                      (
                        lang: AppLanguage.english,
                        label: 'English (Global)',
                        native: 'Aa',
                      ),
                      (
                        lang: AppLanguage.hindi,
                        label: 'हिंदी (Hindi)',
                        native: 'अ आ',
                      ),
                      (
                        lang: AppLanguage.gujarati,
                        label: 'ગુજરાતી (Gujarati)',
                        native: 'અ આ',
                      ),
                    ].map((opt) {
                      final active = appState.appLanguage == opt.lang;
                      return AppGlassControl(
                        isSelected: active,
                        padding: const EdgeInsets.symmetric(
                          horizontal: 12,
                          vertical: 10,
                        ),
                        onTap: () => appState.setAppLanguage(opt.lang),
                        child: Row(
                          children: [
                            Container(
                              padding: const EdgeInsets.symmetric(
                                horizontal: 8,
                                vertical: 4,
                              ),
                              decoration: BoxDecoration(
                                color: t.surfaceSubtle,
                                borderRadius: BorderRadius.circular(6),
                                border: Border.all(color: t.hairline),
                              ),
                              child: Text(
                                opt.native,
                                style: AppTypography.bodySmall(
                                  color: t.foreground,
                                ).copyWith(fontWeight: FontWeight.w700),
                              ),
                            ),
                            const SizedBox(width: 8),
                            Expanded(
                              child: Text(
                                opt.label,
                                style: AppTypography.titleSmall(
                                  color: t.foreground,
                                ).copyWith(fontSize: 12),
                                overflow: TextOverflow.ellipsis,
                              ),
                            ),
                            if (active)
                              Icon(
                                Icons.check_rounded,
                                size: 16,
                                color: t.palette.text,
                              ),
                          ],
                        ),
                      );
                    }).toList(),
              ),
            ],
          ),
        ),
        SizedBox(height: t.pageGap),

        // 6. Color Palettes (13 WCAG 2.1 AA Palettes)
        AppGlassCard(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Expanded(
                    child: _sectionTitle(
                      t,
                      Icons.palette_outlined,
                      '${appState.tr('colorPalette')} (${AppColorTheme.values.length})',
                    ),
                  ),
                  Text(
                    appState.tr('wcagVerified'),
                    style: AppTypography.bodySmall(
                      color: t.fgSubtle,
                    ).copyWith(fontSize: 10.5),
                  ),
                ],
              ),
              const SizedBox(height: 12),
              _responsiveGrid(
                minTileWidth: 150,
                spacing: 10,
                children: AppColorTheme.values.map((palette) {
                  final loc = palette.localized(lang);
                  final active = appState.colorTheme == palette;
                  return AppGlassControl(
                    isSelected: active,
                    padding: const EdgeInsets.all(12),
                    onTap: () => appState.setColorTheme(palette),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            SizedBox(
                              width: 30,
                              height: 18,
                              child: Stack(
                                children: [
                                  Positioned(
                                    left: 0,
                                    child: Container(
                                      width: 18,
                                      height: 18,
                                      decoration: BoxDecoration(
                                        color: palette.primary,
                                        shape: BoxShape.circle,
                                        border: Border.all(
                                          color: t.isDark
                                              ? const Color(0xFF0F172A)
                                              : Colors.white,
                                          width: 1.5,
                                        ),
                                      ),
                                    ),
                                  ),
                                  Positioned(
                                    left: 11,
                                    child: Container(
                                      width: 18,
                                      height: 18,
                                      decoration: BoxDecoration(
                                        color: palette.accent,
                                        shape: BoxShape.circle,
                                        border: Border.all(
                                          color: t.isDark
                                              ? const Color(0xFF0F172A)
                                              : Colors.white,
                                          width: 1.5,
                                        ),
                                      ),
                                    ),
                                  ),
                                ],
                              ),
                            ),
                            const SizedBox(width: 6),
                            Expanded(
                              child: Text(
                                loc.name,
                                style: AppTypography.titleSmall(
                                  color: t.foreground,
                                ).copyWith(fontSize: 12),
                                overflow: TextOverflow.ellipsis,
                              ),
                            ),
                            if (active)
                              Container(
                                width: 18,
                                height: 18,
                                decoration: BoxDecoration(
                                  color: t.palette.solidBg,
                                  shape: BoxShape.circle,
                                ),
                                child: Icon(
                                  Icons.check_rounded,
                                  size: 12,
                                  color: t.palette.solidText,
                                ),
                              ),
                          ],
                        ),
                        const SizedBox(height: 8),
                        ClipRRect(
                          borderRadius: BorderRadius.circular(999),
                          child: SizedBox(
                            height: 5,
                            child: Row(
                              children: [
                                Expanded(
                                  child: ColoredBox(color: palette.primary),
                                ),
                                Expanded(
                                  child: ColoredBox(color: palette.accent),
                                ),
                              ],
                            ),
                          ),
                        ),
                        const SizedBox(height: 6),
                        Text(
                          loc.desc,
                          style: AppTypography.bodySmall(
                            color: t.fgMuted,
                          ).copyWith(fontSize: 10.5, height: 1.25),
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                        ),
                      ],
                    ),
                  );
                }).toList(),
              ),
            ],
          ),
        ),
        SizedBox(height: t.pageGap),

        // 7. Typography Fonts (SchoolzOk 10 Core + PGCity Classics)
        AppGlassCard(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              _sectionTitle(
                t,
                Icons.text_fields_rounded,
                '${appState.tr('fontFamily')} (${AppFontFamily.values.length})',
              ),
              const SizedBox(height: 12),
              _responsiveGrid(
                minTileWidth: 150,
                spacing: 10,
                children: AppFontFamily.values.map((font) {
                  final active = appState.appFont == font;
                  final category = font.localizedCategory(lang);
                  final desc = appState.tr(font.descKey);
                  return AppGlassControl(
                    isSelected: active,
                    padding: const EdgeInsets.all(12),
                    onTap: () => appState.setAppFont(font),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            Expanded(
                              child: Text(
                                font.label,
                                style: AppTypography.styleFor(
                                  font,
                                  fontSize: 13.5,
                                  fontWeight: FontWeight.w700,
                                  color: t.foreground,
                                ),
                                overflow: TextOverflow.ellipsis,
                              ),
                            ),
                            if (active)
                              Icon(
                                Icons.check_rounded,
                                size: 15,
                                color: t.palette.text,
                              ),
                          ],
                        ),
                        const SizedBox(height: 2),
                        Text(
                          category.toUpperCase(),
                          style: AppTypography.monoBadge(
                            color: t.palette.text,
                          ).copyWith(fontSize: 9.5, letterSpacing: 0.6),
                          overflow: TextOverflow.ellipsis,
                        ),
                        const SizedBox(height: 8),
                        Container(
                          width: double.infinity,
                          padding: const EdgeInsets.symmetric(
                            horizontal: 8,
                            vertical: 6,
                          ),
                          decoration: BoxDecoration(
                            color: t.surfaceSubtle,
                            borderRadius: BorderRadius.circular(6),
                            border: Border.all(color: t.hairline),
                          ),
                          child: Text(
                            font.preview,
                            style: AppTypography.styleFor(
                              font,
                              fontSize: 12,
                              fontWeight: FontWeight.w500,
                              color: t.foreground,
                            ),
                            overflow: TextOverflow.ellipsis,
                          ),
                        ),
                        const SizedBox(height: 6),
                        Text(
                          desc,
                          style: AppTypography.bodySmall(
                            color: t.fgMuted,
                          ).copyWith(fontSize: 10.5, height: 1.25),
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                        ),
                      ],
                    ),
                  );
                }).toList(),
              ),
            ],
          ),
        ),
        SizedBox(height: t.pageGap),

        // 8. Font Size (13px / 14px / 16px)
        AppGlassCard(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              _sectionTitle(
                t,
                Icons.format_size_rounded,
                appState.tr('fontSize'),
              ),
              const SizedBox(height: 12),
              _responsiveGrid(
                minTileWidth: 150,
                spacing: 10,
                children: [
                  _SelectableOptionCard(
                    tokens: t,
                    active: appState.fontSize == AppFontSizeScale.sm,
                    onTap: () => appState.setFontSize(AppFontSizeScale.sm),
                    title: appState.tr('fontSizeCompact'),
                    hint: appState.tr('fontSizeCompactHint'),
                  ),
                  _SelectableOptionCard(
                    tokens: t,
                    active: appState.fontSize == AppFontSizeScale.md,
                    onTap: () => appState.setFontSize(AppFontSizeScale.md),
                    title: appState.tr('fontSizeStandard'),
                    hint: appState.tr('fontSizeStandardHint'),
                  ),
                  _SelectableOptionCard(
                    tokens: t,
                    active: appState.fontSize == AppFontSizeScale.lg,
                    onTap: () => appState.setFontSize(AppFontSizeScale.lg),
                    title: appState.tr('fontSizeComfortable'),
                    hint: appState.tr('fontSizeComfortableHint'),
                  ),
                ],
              ),
            ],
          ),
        ),
        SizedBox(height: t.pageGap),

        // 9. Interface Density
        AppGlassCard(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              _sectionTitle(
                t,
                Icons.open_in_full_rounded,
                appState.tr('interfaceDensity'),
              ),
              const SizedBox(height: 12),
              _responsiveGrid(
                minTileWidth: 150,
                spacing: 10,
                children: [
                  _SelectableOptionCard(
                    tokens: t,
                    active: appState.density == AppInterfaceDensity.compact,
                    onTap: () =>
                        appState.setDensity(AppInterfaceDensity.compact),
                    title: appState.tr('densityCompact'),
                    hint: appState.tr('densityCompactHint'),
                  ),
                  _SelectableOptionCard(
                    tokens: t,
                    active: appState.density == AppInterfaceDensity.comfortable,
                    onTap: () =>
                        appState.setDensity(AppInterfaceDensity.comfortable),
                    title: appState.tr('densityComfortable'),
                    hint: appState.tr('densityComfortableHint'),
                  ),
                  _SelectableOptionCard(
                    tokens: t,
                    active: appState.density == AppInterfaceDensity.spacious,
                    onTap: () =>
                        appState.setDensity(AppInterfaceDensity.spacious),
                    title: appState.tr('densitySpacious'),
                    hint: appState.tr('densitySpaciousHint'),
                  ),
                ],
              ),
            ],
          ),
        ),
        SizedBox(height: t.pageGap),

        // 10. Corner Radius
        AppGlassCard(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              _sectionTitle(
                t,
                Icons.rounded_corner_rounded,
                appState.tr('cornerRadius'),
              ),
              const SizedBox(height: 12),
              _responsiveGrid(
                minTileWidth: 145,
                spacing: 10,
                children:
                    [
                      (
                        radius: AppCornerRadius.sharp,
                        title: appState.tr('radiusSharp'),
                        hint: appState.tr('radiusSharpHint'),
                        previewRadius: 3.0,
                      ),
                      (
                        radius: AppCornerRadius.rounded,
                        title: appState.tr('radiusRounded'),
                        hint: appState.tr('radiusRoundedHint'),
                        previewRadius: 7.0,
                      ),
                      (
                        radius: AppCornerRadius.soft,
                        title: appState.tr('radiusSoft'),
                        hint: appState.tr('radiusSoftHint'),
                        previewRadius: 11.0,
                      ),
                    ].map((opt) {
                      return _SelectableOptionCard(
                        tokens: t,
                        active: appState.cornerRadius == opt.radius,
                        onTap: () => appState.setCornerRadius(opt.radius),
                        leading: Container(
                          width: 18,
                          height: 18,
                          decoration: BoxDecoration(
                            borderRadius: BorderRadius.circular(
                              opt.previewRadius,
                            ),
                            border: Border.all(
                              color: appState.cornerRadius == opt.radius
                                  ? t.palette.text
                                  : t.fgMuted,
                              width: 2,
                            ),
                          ),
                        ),
                        title: opt.title,
                        hint: opt.hint,
                      );
                    }).toList(),
              ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _sectionTitle(AppAppearanceTokens t, IconData icon, String title) {
    return Row(
      children: [
        Icon(icon, size: 17, color: t.palette.text),
        const SizedBox(width: 8),
        Flexible(
          child: Text(
            title,
            style: AppTypography.titleMedium(
              color: t.foreground,
            ).copyWith(fontWeight: FontWeight.w700),
            overflow: TextOverflow.ellipsis,
          ),
        ),
      ],
    );
  }

  Widget _wellChip(AppAppearanceTokens t, String text, {TextStyle? style}) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
      decoration: BoxDecoration(
        color: t.surfaceSubtle,
        borderRadius: BorderRadius.circular(6),
        border: Border.all(color: t.hairline),
      ),
      child: Text(
        text,
        style:
            style ??
            AppTypography.bodySmall(
              color: t.foreground,
            ).copyWith(fontSize: 11, fontWeight: FontWeight.w600),
      ),
    );
  }

  Widget _modeOptionCard({
    required AppAppearanceTokens t,
    required IconData icon,
    required String label,
    required String hint,
    required bool active,
    required VoidCallback onTap,
  }) {
    return AppGlassControl(
      isSelected: active,
      padding: const EdgeInsets.all(12),
      onTap: onTap,
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            padding: const EdgeInsets.all(7),
            decoration: BoxDecoration(
              color: active ? t.palette.solidBg : t.surfaceSubtle,
              borderRadius: BorderRadius.circular(8),
            ),
            child: Icon(
              icon,
              size: 16,
              color: active ? t.palette.solidText : t.fgMuted,
            ),
          ),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Expanded(
                      child: Text(
                        label,
                        style: AppTypography.titleSmall(
                          color: t.foreground,
                        ).copyWith(fontSize: 12),
                        overflow: TextOverflow.ellipsis,
                      ),
                    ),
                    if (active)
                      Icon(
                        Icons.check_rounded,
                        size: 15,
                        color: t.palette.text,
                      ),
                  ],
                ),
                const SizedBox(height: 2),
                Text(
                  hint,
                  style: AppTypography.bodySmall(
                    color: t.fgMuted,
                  ).copyWith(fontSize: 10.5, height: 1.25),
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _responsiveGrid({
    required double minTileWidth,
    required double spacing,
    required List<Widget> children,
  }) {
    return LayoutBuilder(
      builder: (context, constraints) {
        final cols = (constraints.maxWidth / minTileWidth).floor().clamp(1, 3);
        final itemWidth = (constraints.maxWidth - spacing * (cols - 1)) / cols;
        return Wrap(
          spacing: spacing,
          runSpacing: spacing,
          children: children
              .map((child) => SizedBox(width: itemWidth, child: child))
              .toList(),
        );
      },
    );
  }
}

class _SelectableOptionCard extends StatelessWidget {
  final AppAppearanceTokens tokens;
  final bool active;
  final VoidCallback onTap;
  final Widget? leading;
  final String title;
  final String hint;

  const _SelectableOptionCard({
    required this.tokens,
    required this.active,
    required this.onTap,
    this.leading,
    required this.title,
    required this.hint,
  });

  @override
  Widget build(BuildContext context) {
    return AppGlassControl(
      isSelected: active,
      padding: const EdgeInsets.all(12),
      onTap: onTap,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              if (leading != null)
                leading!
              else
                Expanded(
                  child: Text(
                    title,
                    style: AppTypography.titleSmall(
                      color: tokens.foreground,
                    ).copyWith(fontSize: 12),
                    overflow: TextOverflow.ellipsis,
                  ),
                ),
              if (active)
                Icon(Icons.check_rounded, size: 15, color: tokens.palette.text),
            ],
          ),
          if (leading != null) ...[
            const SizedBox(height: 8),
            Text(
              title,
              style: AppTypography.titleSmall(
                color: tokens.foreground,
              ).copyWith(fontSize: 12),
              overflow: TextOverflow.ellipsis,
            ),
          ],
          const SizedBox(height: 3),
          Text(
            hint,
            style: AppTypography.bodySmall(
              color: tokens.fgMuted,
            ).copyWith(fontSize: 10.5, height: 1.25),
            maxLines: 2,
            overflow: TextOverflow.ellipsis,
          ),
        ],
      ),
    );
  }
}
