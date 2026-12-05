import 'package:flutter/material.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';

export 'package:pgcity/core/theme/appearance_tokens.dart'
    show AppearanceContextExtension;

/// PGCity Design System Color Tokens + SchoolzOk Liquid Glass Context Bridge
class AppColors {
  // Legacy & Brand Core Constants (preserved for backwards compatibility)
  static const Color navy = Color(0xFF0F172A);
  static const Color navy2 = Color(0xFF1E293B);
  static const Color cream = Color(0xFFF5F6F8);
  static const Color paper = Color(0xFFFFFFFF);
  static const Color marigold = Color(0xFF007AFF);
  static const Color marigoldDark = Color(0xFF005EC4);
  static const Color teal = Color(0xFF0D9488);
  static const Color tealLight = Color(0xFFE6F4F1);

  // Typography & Neutral (Light Mode)
  static const Color ink = Color(0xFF0F172A);
  static const Color inkSoft = Color(0xFF475569);
  static const Color line = Color(0xFFE2E8F0);
  static const Color lineDark = Color(0xFF334155);

  // Dark Mode Slate Core
  static const Color darkBg = Color(0xFF090A0D);
  static const Color darkSurface = Color(0xFF14161B);
  static const Color darkSurfaceAlt = Color(0xFF111827);
  static const Color darkBorder = Color(0xFF27272A);
  static const Color darkText = Color(0xFFF8FAFC);
  static const Color darkSubtext = Color(0xFFA1A7B3);

  // Status & Feedback
  static const Color success = Color(0xFF059669);
  static const Color successLight = Color(0xFFE6F7F1);
  static const Color warning = Color(0xFFD97706);
  static const Color warningLight = Color(0xFFFEF3C7);
  static const Color error = Color(0xFFE11D48);
  static const Color errorLight = Color(0xFFFFE4E6);
  static const Color likedRed = Color(0xFFE11D48);

  // Map & Surfaces
  static const Color mapBg = Color(0xFFDCE7DE);
  static const Color mapRoad = Color(0xFFEFE9D8);
  static const Color mapBlock = Color(0xFFD7CFAE);
  static const Color mapPark = Color(0xFFCFE0D4);

  // Dynamic Theme Helpers (backed by live AppearanceScope tokens)
  static bool isDark(BuildContext context) =>
      Theme.of(context).brightness == Brightness.dark;

  static Color bg(BuildContext context) => AppearanceScope.of(context).canvasBg;

  static Color surface(BuildContext context) =>
      AppearanceScope.of(context).surface;

  static Color surfaceAlt(BuildContext context) =>
      AppearanceScope.of(context).surfaceSubtle;

  static Color text(BuildContext context) =>
      AppearanceScope.of(context).foreground;

  static Color subtext(BuildContext context) =>
      AppearanceScope.of(context).fgMuted;

  static Color border(BuildContext context) =>
      AppearanceScope.of(context).border;

  // Shadows
  static const BoxShadow softShadow = BoxShadow(
    color: Color.fromRGBO(15, 23, 42, 0.08),
    blurRadius: 20,
    offset: Offset(0, 6),
  );

  static const BoxShadow cardShadow = BoxShadow(
    color: Color.fromRGBO(15, 23, 42, 0.12),
    blurRadius: 24,
    offset: Offset(0, 8),
  );

  static const BoxShadow pinShadow = BoxShadow(
    color: Color.fromRGBO(15, 23, 42, 0.25),
    blurRadius: 8,
    offset: Offset(0, 3),
  );
}

extension AppThemeContextExtension on BuildContext {
  bool get isDark => Theme.of(this).brightness == Brightness.dark;
  Color get appBg => AppearanceScope.of(this).canvasBg;
  Color get appSurface => AppearanceScope.of(this).surface;
  Color get appSurfaceElevated => AppearanceScope.of(this).surfaceElevated;
  Color get appSurfaceAlt => AppearanceScope.of(this).surfaceSubtle;
  Color get appSurfaceChrome => AppearanceScope.of(this).surfaceChrome;
  Color get appSurfacePopover => AppearanceScope.of(this).surfacePopover;
  Color get appSurfaceControl => AppearanceScope.of(this).surfaceControl;
  Color get appBorder => AppearanceScope.of(this).border;
  Color get appBorderStrong => AppearanceScope.of(this).borderStrong;
  Color get appHairline => AppearanceScope.of(this).hairline;
  Color get appText => AppearanceScope.of(this).foreground;
  Color get appSubtext => AppearanceScope.of(this).fgMuted;
  Color get appSubtleText => AppearanceScope.of(this).fgSubtle;
  Color get appPrimary => AppearanceScope.of(this).palette.solidBg;
  Color get appOnPrimary => AppearanceScope.of(this).palette.solidText;
  Color get appAccentText => AppearanceScope.of(this).palette.text;
  Color get appSoftBg => AppearanceScope.of(this).palette.softBg;
  Color get appSoftBorder => AppearanceScope.of(this).palette.softBorder;
  double get appCardRadius => AppearanceScope.of(this).cardRadius;
  double get appControlRadius => AppearanceScope.of(this).controlRadius;
  double get appCardPad => AppearanceScope.of(this).cardPad;
  double get appGridGap => AppearanceScope.of(this).gridGap;
  double get appPageGap => AppearanceScope.of(this).pageGap;
}
