import 'package:flutter/material.dart';
import 'package:pgcity/core/constants/app_colors.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/presentation/controllers/app_state.dart';
import 'package:pgcity/presentation/screens/profile/theme_font_settings_modal.dart';

/// Hydration-safe segmented Light / Dark / System switcher styled as SchoolzOk's
/// translucent glass capsule (`ThemeToggle.tsx`).
class ThemeTogglePill extends StatelessWidget {
  final AppState appState;
  final bool compact;

  const ThemeTogglePill({
    super.key,
    required this.appState,
    this.compact = true,
  });

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;

    final modes = [
      (
        mode: ThemeMode.light,
        icon: Icons.light_mode_rounded,
        tooltip: appState.tr('lightMode'),
        shortLabel: 'Light',
      ),
      (
        mode: ThemeMode.dark,
        icon: Icons.dark_mode_rounded,
        tooltip: appState.tr('darkMode'),
        shortLabel: 'Dark',
      ),
      (
        mode: ThemeMode.system,
        icon: Icons.laptop_mac_rounded,
        tooltip: appState.tr('systemMode'),
        shortLabel: 'Auto',
      ),
    ];

    return Container(
      padding: const EdgeInsets.all(2.5),
      decoration: BoxDecoration(
        color: t.surfaceControl,
        borderRadius: BorderRadius.circular(999),
        border: Border.all(color: t.isGlass ? t.borderStrong : t.border),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: modes.map((opt) {
          final active = appState.themeMode == opt.mode;
          return Tooltip(
            message: opt.tooltip,
            child: InkWell(
              onTap: () => appState.setThemeMode(opt.mode),
              borderRadius: BorderRadius.circular(999),
              child: AnimatedContainer(
                duration: const Duration(milliseconds: 160),
                padding: EdgeInsets.symmetric(
                  horizontal: compact ? 7 : 10,
                  vertical: 5,
                ),
                decoration: BoxDecoration(
                  color: active ? t.pillActiveBg : Colors.transparent,
                  borderRadius: BorderRadius.circular(999),
                  border: active
                      ? Border.all(color: t.pillActiveBorder)
                      : Border.all(color: Colors.transparent),
                  boxShadow: active ? t.pillShadows : null,
                ),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Icon(
                      opt.icon,
                      size: 14,
                      color: active ? t.palette.text : t.fgMuted,
                    ),
                    if (!compact) ...[
                      const SizedBox(width: 4),
                      Text(
                        opt.shortLabel,
                        style:
                            AppTypography.bodySmall(
                              color: active ? t.foreground : t.fgMuted,
                            ).copyWith(
                              fontSize: 11,
                              fontWeight: active
                                  ? FontWeight.w700
                                  : FontWeight.w500,
                            ),
                      ),
                    ],
                  ],
                ),
              ),
            ),
          );
        }).toList(),
      ),
    );
  }
}

/// Compact navbar controls mirroring SchoolzOk's `AppearanceQuickControls.tsx`
/// (Color Palette / Surface dot trigger + Light/Dark/System capsule).
class AppearanceQuickControls extends StatelessWidget {
  final AppState appState;

  const AppearanceQuickControls({super.key, required this.appState});

  void _openAppearanceCustomizer(BuildContext context) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (_) => ThemeFontSettingsModal(appState: appState),
    );
  }

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;

    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        // Quick Palette & Surface Pill
        Tooltip(
          message: appState.tr('appearance'),
          child: InkWell(
            onTap: () => _openAppearanceCustomizer(context),
            borderRadius: BorderRadius.circular(999),
            child: Container(
              height: 32,
              padding: const EdgeInsets.symmetric(horizontal: 8),
              decoration: BoxDecoration(
                color: t.surfaceControl,
                borderRadius: BorderRadius.circular(999),
                border: Border.all(
                  color: t.isGlass ? t.borderStrong : t.border,
                ),
              ),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Container(
                    width: 14,
                    height: 14,
                    decoration: BoxDecoration(
                      shape: BoxShape.circle,
                      gradient: appState.colorTheme.gradient,
                      border: Border.all(
                        color: t.isDark
                            ? Colors.white.withValues(alpha: 0.35)
                            : Colors.black.withValues(alpha: 0.12),
                      ),
                    ),
                  ),
                  const SizedBox(width: 4),
                  Icon(
                    Icons.keyboard_arrow_down_rounded,
                    size: 14,
                    color: t.fgMuted,
                  ),
                ],
              ),
            ),
          ),
        ),
        const SizedBox(width: 6),
        ThemeTogglePill(appState: appState, compact: true),
      ],
    );
  }
}
