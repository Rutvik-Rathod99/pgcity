import 'package:flutter/material.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';
import 'package:pgcity/presentation/controllers/app_state.dart';

/// Hydration-safe segmented Light / Dark switcher styled as SchoolzOk's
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
    final resolvedMode = t.isDark ? ThemeMode.dark : ThemeMode.light;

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
          final active = resolvedMode == opt.mode;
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

/// Compact navbar controls exposing only Light / Dark mode toggle
/// (full theme, palette, and typography studio remain in Appearance Settings).
class AppearanceQuickControls extends StatelessWidget {
  final AppState appState;

  const AppearanceQuickControls({super.key, required this.appState});

  @override
  Widget build(BuildContext context) {
    return ThemeTogglePill(appState: appState, compact: true);
  }
}
