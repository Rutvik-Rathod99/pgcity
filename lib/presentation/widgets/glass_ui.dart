import 'dart:ui';

import 'package:flutter/material.dart';
import 'package:pgcity/core/constants/app_typography.dart';
import 'package:pgcity/core/theme/appearance_tokens.dart';

/// Neutral canvas with subtle corner radial mist matching SchoolzOk's `.app-shell-canvas`.
class AppShellCanvas extends StatelessWidget {
  final Widget child;

  const AppShellCanvas({super.key, required this.child});

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;
    final primaryMistAlpha = t.isDark ? 0.16 : 0.09;
    final accentMistAlpha = t.isDark ? 0.11 : 0.07;

    return ColoredBox(
      color: t.canvasBg,
      child: Stack(
        fit: StackFit.expand,
        children: [
          if (t.isGlass) ...[
            Positioned(
              top: -120,
              right: -100,
              child: IgnorePointer(
                child: Container(
                  width: 340,
                  height: 340,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    gradient: RadialGradient(
                      colors: [
                        t.colorTheme.primary.withValues(
                          alpha: primaryMistAlpha,
                        ),
                        t.colorTheme.primary.withValues(alpha: 0),
                      ],
                    ),
                  ),
                ),
              ),
            ),
            Positioned(
              bottom: -140,
              left: -110,
              child: IgnorePointer(
                child: Container(
                  width: 360,
                  height: 360,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    gradient: RadialGradient(
                      colors: [
                        t.colorTheme.accent.withValues(alpha: accentMistAlpha),
                        t.colorTheme.accent.withValues(alpha: 0),
                      ],
                    ),
                  ),
                ),
              ),
            ),
          ],
          child,
        ],
      ),
    );
  }
}

enum AppGlassCardTone { standard, elevated, subtle, accent }

/// Unified Liquid Glass card surface mirroring SchoolzOk's `AppCard`.
class AppGlassCard extends StatelessWidget {
  final Widget child;
  final AppGlassCardTone tone;
  final EdgeInsetsGeometry? padding;
  final EdgeInsetsGeometry? margin;
  final double? borderRadius;
  final Color? borderColor;
  final double borderWidth;
  final VoidCallback? onTap;
  final bool enableBlur;

  const AppGlassCard({
    super.key,
    required this.child,
    this.tone = AppGlassCardTone.standard,
    this.padding,
    this.margin,
    this.borderRadius,
    this.borderColor,
    this.borderWidth = 1,
    this.onTap,
    this.enableBlur = true,
  });

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;
    final radius = borderRadius ?? t.cardRadius;

    Color bgColor;
    Color resolvedBorder;
    List<BoxShadow>? shadows;

    switch (tone) {
      case AppGlassCardTone.elevated:
        bgColor = t.surfaceElevated;
        resolvedBorder = borderColor ?? t.border;
        shadows = t.cardShadows;
        break;
      case AppGlassCardTone.subtle:
        bgColor = t.surfaceSubtle;
        resolvedBorder = borderColor ?? t.hairline;
        shadows = null;
        break;
      case AppGlassCardTone.accent:
        bgColor = t.palette.softBg;
        resolvedBorder = borderColor ?? t.palette.softBorder;
        shadows = t.isGlass ? t.cardShadows : null;
        break;
      case AppGlassCardTone.standard:
        bgColor = t.surface;
        resolvedBorder = borderColor ?? t.border;
        shadows = t.cardShadows;
        break;
    }

    final specularTopAlpha = t.isGlass ? (t.isDark ? 0.14 : 0.55) : 0.0;

    Widget content = Container(
      padding: padding ?? EdgeInsets.all(t.cardPad),
      decoration: BoxDecoration(
        color: bgColor,
        borderRadius: BorderRadius.circular(radius),
        border: Border.all(color: resolvedBorder, width: borderWidth),
        gradient: t.isGlass
            ? LinearGradient(
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
                colors: [
                  Colors.white.withValues(alpha: specularTopAlpha * 0.35),
                  Colors.transparent,
                ],
              )
            : null,
      ),
      child: child,
    );

    if (t.isGlass && enableBlur && t.blurSigma > 0) {
      content = ClipRRect(
        borderRadius: BorderRadius.circular(radius),
        child: BackdropFilter(
          filter: ImageFilter.blur(sigmaX: t.blurSigma, sigmaY: t.blurSigma),
          child: content,
        ),
      );
    }

    Widget shell = Container(
      margin: margin,
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(radius),
        boxShadow: shadows,
      ),
      child: content,
    );

    if (onTap != null) {
      return Material(
        color: Colors.transparent,
        child: InkWell(
          onTap: onTap,
          borderRadius: BorderRadius.circular(radius),
          child: shell,
        ),
      );
    }

    return shell;
  }
}

/// Frosted translucent chrome bar for app bars, sticky footers, and bottom nav.
class AppGlassChromeBar extends StatelessWidget {
  final Widget child;
  final EdgeInsetsGeometry? padding;
  final Border? border;
  final BorderRadius? borderRadius;
  final List<BoxShadow>? boxShadow;

  const AppGlassChromeBar({
    super.key,
    required this.child,
    this.padding,
    this.border,
    this.borderRadius,
    this.boxShadow,
  });

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;
    final resolvedRadius = borderRadius ?? BorderRadius.zero;

    Widget bar = Container(
      padding: padding,
      decoration: BoxDecoration(
        color: t.surfaceChrome,
        borderRadius: resolvedRadius,
        border:
            border ??
            Border(
              bottom: BorderSide(color: t.isGlass ? t.border : t.hairline),
            ),
      ),
      child: child,
    );

    if (t.isGlass && t.blurSigma > 0) {
      bar = ClipRRect(
        borderRadius: resolvedRadius,
        child: BackdropFilter(
          filter: ImageFilter.blur(sigmaX: t.blurSigma, sigmaY: t.blurSigma),
          child: bar,
        ),
      );
    }

    if (boxShadow != null) {
      return DecoratedBox(
        decoration: BoxDecoration(
          borderRadius: resolvedRadius,
          boxShadow: boxShadow,
        ),
        child: bar,
      );
    }

    return bar;
  }
}

/// Frosted interactive control pill / container mirroring `.app-glass-control`.
class AppGlassControl extends StatelessWidget {
  final Widget child;
  final EdgeInsetsGeometry? padding;
  final bool isSelected;
  final bool isPill;
  final VoidCallback? onTap;
  final double? borderRadius;

  const AppGlassControl({
    super.key,
    required this.child,
    this.padding,
    this.isSelected = false,
    this.isPill = false,
    this.onTap,
    this.borderRadius,
  });

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;
    final radius = isPill ? 999.0 : (borderRadius ?? t.controlRadius);

    Widget box = AnimatedContainer(
      duration: const Duration(milliseconds: 160),
      padding:
          padding ?? const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
      decoration: BoxDecoration(
        color: isSelected ? t.palette.softBg : t.surfaceControl,
        borderRadius: BorderRadius.circular(radius),
        border: Border.all(
          color: isSelected
              ? t.palette.solidBg
              : (t.isGlass ? t.borderStrong : t.border),
          width: isSelected ? 1.4 : 1,
        ),
        boxShadow: isSelected ? t.pillShadows : null,
      ),
      child: child,
    );

    if (onTap != null) {
      return Material(
        color: Colors.transparent,
        child: InkWell(
          onTap: onTap,
          borderRadius: BorderRadius.circular(radius),
          child: box,
        ),
      );
    }
    return box;
  }
}

enum AppButtonVariant { solid, flat, bordered, light }

enum AppButtonTone { primary, secondary, success, warning, danger, neutral }

/// Unified accessible button mirroring SchoolzOk's `AppButton`.
class AppGlassButton extends StatelessWidget {
  final String label;
  final IconData? icon;
  final VoidCallback? onPressed;
  final AppButtonVariant variant;
  final AppButtonTone tone;
  final bool isPill;
  final bool isCompact;
  final bool expand;
  final bool isLoading;

  const AppGlassButton({
    super.key,
    required this.label,
    this.icon,
    this.onPressed,
    this.variant = AppButtonVariant.solid,
    this.tone = AppButtonTone.primary,
    this.isPill = false,
    this.isCompact = false,
    this.expand = false,
    this.isLoading = false,
  });

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;
    final radius = isPill ? 999.0 : t.controlRadius;
    final enabled = onPressed != null && !isLoading;

    Color bg;
    Color fg;
    Color? border;

    switch (variant) {
      case AppButtonVariant.solid:
        switch (tone) {
          case AppButtonTone.primary:
            bg = t.palette.solidBg;
            fg = t.palette.solidText;
            break;
          case AppButtonTone.danger:
            bg = t.isDark ? const Color(0xFFF43F5E) : const Color(0xFFE11D48);
            fg = t.isDark ? const Color(0xFF4C0519) : Colors.white;
            break;
          case AppButtonTone.success:
            bg = t.isDark ? const Color(0xFF10B981) : const Color(0xFF047857);
            fg = t.isDark ? const Color(0xFF022C22) : Colors.white;
            break;
          case AppButtonTone.warning:
            bg = t.isDark ? const Color(0xFFFBBF24) : const Color(0xFFF59E0B);
            fg = const Color(0xFF0F172A);
            break;
          case AppButtonTone.secondary:
            bg = t.isDark ? const Color(0xFF2DD4BF) : const Color(0xFF0F766E);
            fg = t.isDark ? const Color(0xFF042F2E) : Colors.white;
            break;
          case AppButtonTone.neutral:
            bg = t.isDark
                ? Colors.white.withValues(alpha: 0.15)
                : const Color(0xFFE2E8F0);
            fg = t.foreground;
            break;
        }
        break;

      case AppButtonVariant.flat:
        switch (tone) {
          case AppButtonTone.primary:
            bg = t.palette.softBg;
            border = t.palette.softBorder;
            fg = t.palette.text;
            break;
          case AppButtonTone.danger:
            bg = t.danger.bg;
            border = t.danger.border;
            fg = t.danger.fg;
            break;
          case AppButtonTone.success:
            bg = t.success.bg;
            border = t.success.border;
            fg = t.success.fg;
            break;
          case AppButtonTone.warning:
            bg = t.warning.bg;
            border = t.warning.border;
            fg = t.warning.fg;
            break;
          case AppButtonTone.secondary:
            bg = t.info.bg;
            border = t.info.border;
            fg = t.info.fg;
            break;
          case AppButtonTone.neutral:
            bg = t.surfaceControl;
            border = t.borderStrong;
            fg = t.foreground;
            break;
        }
        break;

      case AppButtonVariant.bordered:
        bg = t.surfaceControl;
        switch (tone) {
          case AppButtonTone.primary:
            border = t.palette.softBorder;
            fg = t.palette.text;
            break;
          case AppButtonTone.danger:
            border = t.danger.border;
            fg = t.danger.fg;
            break;
          case AppButtonTone.success:
            border = t.success.border;
            fg = t.success.fg;
            break;
          case AppButtonTone.warning:
            border = t.warning.border;
            fg = t.warning.fg;
            break;
          case AppButtonTone.secondary:
            border = t.info.border;
            fg = t.info.fg;
            break;
          case AppButtonTone.neutral:
            border = t.isGlass ? t.borderStrong : t.border;
            fg = t.foreground;
            break;
        }
        break;

      case AppButtonVariant.light:
        bg = Colors.transparent;
        fg = tone == AppButtonTone.danger
            ? t.danger.fg
            : (tone == AppButtonTone.primary ? t.palette.text : t.foreground);
        break;
    }

    final padH = isCompact ? 12.0 : 16.0;
    final padV = isCompact ? 8.0 : 12.0;

    final inner = Row(
      mainAxisSize: expand ? MainAxisSize.max : MainAxisSize.min,
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        if (isLoading) ...[
          SizedBox(
            width: 14,
            height: 14,
            child: CircularProgressIndicator(strokeWidth: 2, color: fg),
          ),
          const SizedBox(width: 8),
        ] else if (icon != null) ...[
          Icon(icon, size: isCompact ? 15 : 17, color: fg),
          const SizedBox(width: 6),
        ],
        Flexible(
          child: Text(
            label,
            style: AppTypography.button(color: fg).copyWith(
              fontSize: isCompact ? 12 : 13,
              fontWeight: FontWeight.w700,
            ),
            overflow: TextOverflow.ellipsis,
            maxLines: 1,
          ),
        ),
      ],
    );

    return Opacity(
      opacity: enabled ? 1.0 : 0.55,
      child: Material(
        color: Colors.transparent,
        child: InkWell(
          onTap: enabled ? onPressed : null,
          borderRadius: BorderRadius.circular(radius),
          child: AnimatedContainer(
            duration: const Duration(milliseconds: 150),
            width: expand ? double.infinity : null,
            padding: EdgeInsets.symmetric(horizontal: padH, vertical: padV),
            decoration: BoxDecoration(
              color: bg,
              borderRadius: BorderRadius.circular(radius),
              border: border != null ? Border.all(color: border) : null,
              boxShadow:
                  variant == AppButtonVariant.solid &&
                      tone == AppButtonTone.primary
                  ? [
                      BoxShadow(
                        color: t.colorTheme.primary.withValues(alpha: 0.30),
                        blurRadius: 14,
                        offset: const Offset(0, 4),
                      ),
                    ]
                  : null,
            ),
            child: inner,
          ),
        ),
      ),
    );
  }
}

enum AppStatusTone { success, warning, danger, info, primary, neutral }

/// Pill status badge mirroring SchoolzOk's `AppStatusChip`.
class AppStatusChip extends StatelessWidget {
  final String label;
  final AppStatusTone tone;
  final IconData? icon;

  const AppStatusChip({
    super.key,
    required this.label,
    this.tone = AppStatusTone.neutral,
    this.icon,
  });

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;

    Color bg;
    Color border;
    Color fg;

    switch (tone) {
      case AppStatusTone.success:
        bg = t.success.bg;
        border = t.success.border;
        fg = t.success.fg;
        break;
      case AppStatusTone.warning:
        bg = t.warning.bg;
        border = t.warning.border;
        fg = t.warning.fg;
        break;
      case AppStatusTone.danger:
        bg = t.danger.bg;
        border = t.danger.border;
        fg = t.danger.fg;
        break;
      case AppStatusTone.info:
        bg = t.info.bg;
        border = t.info.border;
        fg = t.info.fg;
        break;
      case AppStatusTone.primary:
        bg = t.palette.softBg;
        border = t.palette.softBorder;
        fg = t.palette.text;
        break;
      case AppStatusTone.neutral:
        bg = t.surfaceSubtle;
        border = t.hairline;
        fg = t.fgMuted;
        break;
    }

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
      decoration: BoxDecoration(
        color: bg,
        borderRadius: BorderRadius.circular(999),
        border: Border.all(color: border),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          if (icon != null) ...[
            Icon(icon, size: 11, color: fg),
            const SizedBox(width: 4),
          ],
          Text(
            label,
            style: AppTypography.monoBadge(color: fg).copyWith(
              fontSize: 10,
              fontWeight: FontWeight.w700,
              letterSpacing: 0.4,
            ),
          ),
        ],
      ),
    );
  }
}

/// High-legibility popover glass container for bottom sheets & overlays.
class AppGlassModalSheet extends StatelessWidget {
  final Widget child;
  final EdgeInsetsGeometry? padding;
  final double? maxHeightFraction;

  const AppGlassModalSheet({
    super.key,
    required this.child,
    this.padding,
    this.maxHeightFraction,
  });

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;
    final topRadius = t.cardRadius;

    Widget sheet = Container(
      constraints: maxHeightFraction != null
          ? BoxConstraints(
              maxHeight:
                  MediaQuery.of(context).size.height * maxHeightFraction!,
            )
          : null,
      padding: padding,
      decoration: BoxDecoration(
        color: t.surfacePopover,
        borderRadius: BorderRadius.vertical(top: Radius.circular(topRadius)),
        border: Border(
          top: BorderSide(color: t.borderStrong),
          left: BorderSide(color: t.borderStrong),
          right: BorderSide(color: t.borderStrong),
        ),
        boxShadow: t.overlayShadows,
      ),
      child: child,
    );

    if (t.isGlass && t.blurOverlaySigma > 0) {
      return ClipRRect(
        borderRadius: BorderRadius.vertical(top: Radius.circular(topRadius)),
        child: BackdropFilter(
          filter: ImageFilter.blur(
            sigmaX: t.blurOverlaySigma,
            sigmaY: t.blurOverlaySigma,
          ),
          child: sheet,
        ),
      );
    }

    return sheet;
  }
}

/// Standard modal drag handle bar.
class AppSheetDragHandle extends StatelessWidget {
  const AppSheetDragHandle({super.key});

  @override
  Widget build(BuildContext context) {
    final t = context.tokens;
    return Center(
      child: Container(
        margin: const EdgeInsets.only(top: 10, bottom: 8),
        width: 40,
        height: 4,
        decoration: BoxDecoration(
          color: t.fgSubtle.withValues(alpha: 0.45),
          borderRadius: BorderRadius.circular(999),
        ),
      ),
    );
  }
}
