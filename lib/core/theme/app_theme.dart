import 'package:flutter/material.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';
import '../constants/app_typography.dart';

class AppTheme {
  static ThemeData lightTheme([
    AppFontFamily font = AppFontFamily.plusJakartaSans,
    AppAppearanceTokens? tokens,
  ]) {
    final resolved =
        tokens ??
        AppAppearanceTokens.resolve(
          isDark: false,
          colorTheme: AppAppearanceDefaults.colorTheme,
          surfaceStyle: AppAppearanceDefaults.surfaceStyle,
          glassTransparency: AppAppearanceDefaults.defaultGlassTransparency,
          fontSize: AppAppearanceDefaults.fontSize,
          density: AppAppearanceDefaults.density,
          cornerRadius: AppAppearanceDefaults.cornerRadius,
        );
    return _buildTheme(
      brightness: Brightness.light,
      font: font,
      tokens: resolved,
    );
  }

  static ThemeData darkTheme([
    AppFontFamily font = AppFontFamily.plusJakartaSans,
    AppAppearanceTokens? tokens,
  ]) {
    final resolved =
        tokens ??
        AppAppearanceTokens.resolve(
          isDark: true,
          colorTheme: AppAppearanceDefaults.colorTheme,
          surfaceStyle: AppAppearanceDefaults.surfaceStyle,
          glassTransparency: AppAppearanceDefaults.defaultGlassTransparency,
          fontSize: AppAppearanceDefaults.fontSize,
          density: AppAppearanceDefaults.density,
          cornerRadius: AppAppearanceDefaults.cornerRadius,
        );
    return _buildTheme(
      brightness: Brightness.dark,
      font: font,
      tokens: resolved,
    );
  }

  static ThemeData _buildTheme({
    required Brightness brightness,
    required AppFontFamily font,
    required AppAppearanceTokens tokens,
  }) {
    final isDark = brightness == Brightness.dark;
    final palette = tokens.palette;
    final cardSurface = tokens.isGlass
        ? (isDark ? const Color(0xFF14161B) : Colors.white)
        : tokens.surface;

    return ThemeData(
      useMaterial3: true,
      brightness: brightness,
      scaffoldBackgroundColor: tokens.canvasBg,
      colorScheme: ColorScheme(
        brightness: brightness,
        primary: palette.solidBg,
        onPrimary: palette.solidText,
        secondary: tokens.colorTheme.accent,
        onSecondary: isDark ? const Color(0xFF04152B) : Colors.white,
        tertiary: tokens.colorTheme.primary,
        onTertiary: Colors.white,
        error: tokens.danger.fg,
        onError: isDark ? Colors.black : Colors.white,
        surface: cardSurface,
        onSurface: tokens.foreground,
        surfaceContainerHighest: tokens.surfaceSubtle,
      ),
      textTheme: AppTypography.textThemeFor(
        font,
        tokens.foreground,
        tokens.fgMuted,
      ),
      appBarTheme: AppBarTheme(
        backgroundColor: Colors.transparent,
        foregroundColor: tokens.foreground,
        elevation: 0,
        scrolledUnderElevation: 0,
        centerTitle: false,
        iconTheme: IconThemeData(color: tokens.foreground),
      ),
      cardTheme: CardThemeData(
        color: tokens.surface,
        elevation: 0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(tokens.cardRadius),
          side: BorderSide(color: tokens.border, width: 1),
        ),
      ),
      chipTheme: ChipThemeData(
        backgroundColor: tokens.surfaceControl,
        disabledColor: tokens.hairline,
        selectedColor: palette.solidBg,
        secondarySelectedColor: palette.solidBg,
        checkmarkColor: palette.solidText,
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(999),
          side: BorderSide(color: tokens.borderStrong, width: 1),
        ),
        labelStyle: TextStyle(
          color: tokens.fgMuted,
          fontSize: 12,
          fontWeight: FontWeight.w600,
        ),
        secondaryLabelStyle: TextStyle(
          color: palette.solidText,
          fontSize: 12,
          fontWeight: FontWeight.w600,
        ),
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: tokens.surfaceControl,
        contentPadding: const EdgeInsets.symmetric(
          horizontal: 14,
          vertical: 12,
        ),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(tokens.controlRadius),
          borderSide: BorderSide(color: tokens.borderStrong, width: 1),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(tokens.controlRadius),
          borderSide: BorderSide(color: tokens.borderStrong, width: 1),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(tokens.controlRadius),
          borderSide: BorderSide(color: palette.solidBg, width: 1.5),
        ),
        hintStyle: TextStyle(color: tokens.fgMuted, fontSize: 13),
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: palette.solidBg,
          foregroundColor: palette.solidText,
          elevation: 0,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(tokens.controlRadius),
          ),
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
          textStyle: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700),
        ),
      ),
      outlinedButtonTheme: OutlinedButtonThemeData(
        style: OutlinedButton.styleFrom(
          foregroundColor: palette.text,
          backgroundColor: tokens.surfaceControl,
          side: BorderSide(color: palette.softBorder, width: 1.2),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(tokens.controlRadius),
          ),
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
          textStyle: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700),
        ),
      ),
      textButtonTheme: TextButtonThemeData(
        style: TextButton.styleFrom(
          foregroundColor: palette.text,
          textStyle: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600),
        ),
      ),
      switchTheme: SwitchThemeData(
        thumbColor: WidgetStateProperty.resolveWith((states) {
          if (states.contains(WidgetState.selected)) return palette.solidText;
          return tokens.fgMuted;
        }),
        trackColor: WidgetStateProperty.resolveWith((states) {
          if (states.contains(WidgetState.selected)) return palette.solidBg;
          return tokens.surfaceControl;
        }),
        trackOutlineColor: WidgetStatePropertyAll(tokens.borderStrong),
      ),
      sliderTheme: SliderThemeData(
        activeTrackColor: palette.solidBg,
        inactiveTrackColor: palette.softBg,
        thumbColor: palette.solidBg,
        overlayColor: palette.ring,
        trackHeight: 6,
      ),
      bottomSheetTheme: BottomSheetThemeData(
        backgroundColor: tokens.surfacePopover,
        surfaceTintColor: Colors.transparent,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.vertical(
            top: Radius.circular(tokens.cardRadius),
          ),
        ),
      ),
      dialogTheme: DialogThemeData(
        backgroundColor: tokens.surfacePopover,
        surfaceTintColor: Colors.transparent,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(tokens.cardRadius),
          side: BorderSide(color: tokens.borderStrong),
        ),
      ),
      dividerTheme: DividerThemeData(
        color: tokens.hairline,
        thickness: 1,
        space: 1,
      ),
    );
  }
}
