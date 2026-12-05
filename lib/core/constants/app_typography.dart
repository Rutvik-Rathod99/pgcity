import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:pgcity/core/localization/app_strings.dart';

/// Supported typography styles combining SchoolzOk's 10 Liquid Glass fonts
/// and PGCity's legacy presets.
enum AppFontFamily {
  plusJakartaSans(
    'Plus Jakarta Sans',
    'Crisp modern UI precision with soft curves',
    id: 'jakarta',
    category: 'Atelier UI',
    preview: '12345 — Abc',
    descKey: 'fontDescJakarta',
  ),
  inter(
    'Inter',
    'Balanced universal interface sans-serif',
    id: 'inter',
    category: 'Standard Clean',
    preview: '12345 — Abc',
    descKey: 'fontDescInter',
  ),
  outfit(
    'Outfit',
    'Sleek, contemporary geometric sans-serif',
    id: 'outfit',
    category: 'Modern Geometric',
    preview: '12345 — Abc',
    descKey: 'fontDescOutfit',
  ),
  poppins(
    'Poppins',
    'Friendly rounded geometric display font',
    id: 'poppins',
    category: 'Clean Rounded',
    preview: '12345 — Abc',
    descKey: 'fontDescPoppins',
  ),
  playfairDisplay(
    'Playfair Display',
    'Classic high-contrast editorial serif',
    id: 'playfair',
    category: 'Luxury Editorial',
    preview: '12345 — Abc',
    descKey: 'fontDescPlayfair',
  ),
  cinzel(
    'Cinzel',
    'Crest & emblem inspired imperial serif',
    id: 'cinzel',
    category: 'Royal Inscription',
    preview: '12345 — ABC',
    descKey: 'fontDescCinzel',
  ),
  cormorantGaramond(
    'Cormorant Garamond',
    'Refined scholarly & heritage serif typography',
    id: 'cormorant',
    category: 'Haute Serif',
    preview: '12345 — Abc',
    descKey: 'fontDescCormorant',
  ),
  roboto(
    'Roboto',
    'Ultra-legible neutral interface typeface',
    id: 'roboto',
    category: 'Compact Crisp',
    preview: '12345 — Abc',
    descKey: 'fontDescRoboto',
  ),
  notoSansIndic(
    'Noto Sans Indic',
    'Optimized for English, Hindi & Gujarati legibility',
    id: 'indic',
    category: 'Regional Script',
    preview: '૧૨૩ — कखग',
    descKey: 'fontDescIndic',
  ),
  jetBrainsMono(
    'JetBrains Mono',
    'Monospace alignment for ledgers, IDs & reports',
    id: 'mono',
    category: 'Tabular Precision',
    preview: '₹48,500 — ID',
    descKey: 'fontDescMono',
  ),
  sfPro(
    'SF Pro (Apple/Mac)',
    'Cupertino Elegance',
    id: 'sfPro',
    category: 'Cupertino Sans',
    preview: '12345 — Abc',
    descKey: 'fontDescSfPro',
  ),
  ubuntu(
    'Ubuntu',
    'Canonical Ubuntu Linux',
    id: 'ubuntu',
    category: 'Humanist Sans',
    preview: '12345 — Abc',
    descKey: 'fontDescUbuntu',
  ),
  dmSans(
    'DM Sans',
    'Editorial & Crisp',
    id: 'dmSans',
    category: 'Editorial Sans',
    preview: '12345 — Abc',
    descKey: 'fontDescDmSans',
  ),
  montserrat(
    'Montserrat',
    'Modern Urban Sans',
    id: 'montserrat',
    category: 'Urban Display',
    preview: '12345 — Abc',
    descKey: 'fontDescMontserrat',
  ),
  nunito(
    'Nunito',
    'Soft & Rounded',
    id: 'nunito',
    category: 'Soft Rounded',
    preview: '12345 — Abc',
    descKey: 'fontDescNunito',
  ),
  firaSans(
    'Fira Sans',
    'Mozilla Technical',
    id: 'firaSans',
    category: 'Technical Sans',
    preview: '12345 — Abc',
    descKey: 'fontDescFira',
  );

  final String label;
  final String subtitle;
  final String id;
  final String category;
  final String preview;
  final String descKey;

  const AppFontFamily(
    this.label,
    this.subtitle, {
    required this.id,
    required this.category,
    required this.preview,
    required this.descKey,
  });

  /// Primary 10 fonts shown in SchoolzOk's Appearance Settings grid.
  static const List<AppFontFamily> schoolzOkCore = [
    plusJakartaSans,
    inter,
    outfit,
    poppins,
    playfairDisplay,
    cinzel,
    cormorantGaramond,
    roboto,
    notoSansIndic,
    jetBrainsMono,
  ];

  String localizedCategory(AppLanguage lang) {
    final map =
        _localizedCategories[lang] ??
        _localizedCategories[AppLanguage.english]!;
    return map[id] ?? category;
  }

  static const Map<AppLanguage, Map<String, String>> _localizedCategories = {
    AppLanguage.english: {
      'jakarta': 'Atelier UI',
      'inter': 'Standard Clean',
      'outfit': 'Modern Geometric',
      'poppins': 'Clean Rounded',
      'playfair': 'Luxury Editorial',
      'cinzel': 'Royal Inscription',
      'cormorant': 'Haute Serif',
      'roboto': 'Compact Crisp',
      'indic': 'Regional Script',
      'mono': 'Tabular Precision',
    },
    AppLanguage.hindi: {
      'jakarta': 'एटेलियर UI',
      'inter': 'मानक साफ़',
      'outfit': 'आधुनिक ज्यामितीय',
      'poppins': 'गोल साफ़',
      'playfair': 'लक्ज़री सेरिफ़',
      'cinzel': 'शाही शिलालेख',
      'cormorant': 'एडिटोरियल सेरिफ़',
      'roboto': 'कॉम्पैक्ट क्रिस्प',
      'indic': 'क्षेत्रीय देवनागरी व गुजराती',
      'mono': 'तालिका मोनोस्पेस',
    },
    AppLanguage.gujarati: {
      'jakarta': 'એટેલિયર UI',
      'inter': 'માનક સ્વચ્છ',
      'outfit': 'આધુનિક ભૌમિતિક',
      'poppins': 'ગોળાકાર સ્વચ્છ',
      'playfair': 'લક્ઝરી સેરીફ',
      'cinzel': 'શાહી શિલાલેખ',
      'cormorant': 'એડિટોરિયલ સેરીફ',
      'roboto': 'કોમ્પેક્ટ ક્રિસ્પ',
      'indic': 'પ્રાદેશિક ગુજરાતી અને હિન્દી',
      'mono': 'ટેબ્યુલર મોનોસ્પેસ',
    },
  };
}

class AppTypography {
  static AppFontFamily currentFont = AppFontFamily.plusJakartaSans;
  static AppLanguage currentLanguage = AppLanguage.english;
  static double currentFontScale = 1.0;

  /// Builds a [TextStyle] for an explicit [font] family (used by both the active
  /// theme and per-swatch previews in Appearance Settings).
  static TextStyle styleFor(
    AppFontFamily font, {
    double? fontSize,
    FontWeight? fontWeight,
    Color? color,
    double? height,
    double? letterSpacing,
  }) {
    switch (font) {
      case AppFontFamily.sfPro:
        return GoogleFonts.manrope(
          fontSize: fontSize,
          fontWeight: fontWeight,
          color: color,
          height: height,
          letterSpacing: letterSpacing ?? -0.2,
        );
      case AppFontFamily.ubuntu:
        return GoogleFonts.ubuntu(
          fontSize: fontSize,
          fontWeight: fontWeight,
          color: color,
          height: height,
          letterSpacing: letterSpacing,
        );
      case AppFontFamily.dmSans:
        return GoogleFonts.dmSans(
          fontSize: fontSize,
          fontWeight: fontWeight,
          color: color,
          height: height,
          letterSpacing: letterSpacing,
        );
      case AppFontFamily.montserrat:
        return GoogleFonts.montserrat(
          fontSize: fontSize,
          fontWeight: fontWeight,
          color: color,
          height: height,
          letterSpacing: letterSpacing,
        );
      case AppFontFamily.nunito:
        return GoogleFonts.nunito(
          fontSize: fontSize,
          fontWeight: fontWeight,
          color: color,
          height: height,
          letterSpacing: letterSpacing,
        );
      case AppFontFamily.firaSans:
        return GoogleFonts.firaSans(
          fontSize: fontSize,
          fontWeight: fontWeight,
          color: color,
          height: height,
          letterSpacing: letterSpacing,
        );
      case AppFontFamily.jetBrainsMono:
        return GoogleFonts.jetBrainsMono(
          fontSize: fontSize,
          fontWeight: fontWeight,
          color: color,
          height: height,
          letterSpacing: letterSpacing,
        );
      case AppFontFamily.outfit:
        return GoogleFonts.outfit(
          fontSize: fontSize,
          fontWeight: fontWeight,
          color: color,
          height: height,
          letterSpacing: letterSpacing,
        );
      case AppFontFamily.plusJakartaSans:
        return GoogleFonts.plusJakartaSans(
          fontSize: fontSize,
          fontWeight: fontWeight,
          color: color,
          height: height,
          letterSpacing: letterSpacing,
        );
      case AppFontFamily.roboto:
        return GoogleFonts.roboto(
          fontSize: fontSize,
          fontWeight: fontWeight,
          color: color,
          height: height,
          letterSpacing: letterSpacing,
        );
      case AppFontFamily.poppins:
        return GoogleFonts.poppins(
          fontSize: fontSize,
          fontWeight: fontWeight,
          color: color,
          height: height,
          letterSpacing: letterSpacing,
        );
      case AppFontFamily.playfairDisplay:
        return GoogleFonts.playfairDisplay(
          fontSize: fontSize,
          fontWeight: fontWeight,
          color: color,
          height: height,
          letterSpacing: letterSpacing,
        );
      case AppFontFamily.cinzel:
        return GoogleFonts.cinzel(
          fontSize: fontSize,
          fontWeight: fontWeight,
          color: color,
          height: height,
          letterSpacing: letterSpacing,
        );
      case AppFontFamily.cormorantGaramond:
        return GoogleFonts.cormorantGaramond(
          fontSize: fontSize,
          fontWeight: fontWeight,
          color: color,
          height: height,
          letterSpacing: letterSpacing,
        );
      case AppFontFamily.notoSansIndic:
        if (currentLanguage == AppLanguage.hindi) {
          return GoogleFonts.notoSansDevanagari(
            fontSize: fontSize,
            fontWeight: fontWeight,
            color: color,
            height: height,
            letterSpacing: letterSpacing,
          );
        }
        return GoogleFonts.notoSansGujarati(
          fontSize: fontSize,
          fontWeight: fontWeight,
          color: color,
          height: height,
          letterSpacing: letterSpacing,
        );
      case AppFontFamily.inter:
        return GoogleFonts.inter(
          fontSize: fontSize,
          fontWeight: fontWeight,
          color: color,
          height: height,
          letterSpacing: letterSpacing,
        );
    }
  }

  static TextTheme textThemeFor(
    AppFontFamily font,
    Color textColor,
    Color subtextColor,
  ) {
    TextTheme base;
    switch (font) {
      case AppFontFamily.sfPro:
        base = GoogleFonts.manropeTextTheme();
        break;
      case AppFontFamily.ubuntu:
        base = GoogleFonts.ubuntuTextTheme();
        break;
      case AppFontFamily.dmSans:
        base = GoogleFonts.dmSansTextTheme();
        break;
      case AppFontFamily.montserrat:
        base = GoogleFonts.montserratTextTheme();
        break;
      case AppFontFamily.nunito:
        base = GoogleFonts.nunitoTextTheme();
        break;
      case AppFontFamily.firaSans:
        base = GoogleFonts.firaSansTextTheme();
        break;
      case AppFontFamily.jetBrainsMono:
        base = GoogleFonts.jetBrainsMonoTextTheme();
        break;
      case AppFontFamily.outfit:
        base = GoogleFonts.outfitTextTheme();
        break;
      case AppFontFamily.plusJakartaSans:
        base = GoogleFonts.plusJakartaSansTextTheme();
        break;
      case AppFontFamily.roboto:
        base = GoogleFonts.robotoTextTheme();
        break;
      case AppFontFamily.poppins:
        base = GoogleFonts.poppinsTextTheme();
        break;
      case AppFontFamily.playfairDisplay:
        base = GoogleFonts.playfairDisplayTextTheme();
        break;
      case AppFontFamily.cinzel:
        base = GoogleFonts.cinzelTextTheme();
        break;
      case AppFontFamily.cormorantGaramond:
        base = GoogleFonts.cormorantGaramondTextTheme();
        break;
      case AppFontFamily.notoSansIndic:
        base = currentLanguage == AppLanguage.hindi
            ? GoogleFonts.notoSansDevanagariTextTheme()
            : GoogleFonts.notoSansGujaratiTextTheme();
        break;
      case AppFontFamily.inter:
        base = GoogleFonts.interTextTheme();
        break;
    }

    return base.apply(bodyColor: textColor, displayColor: textColor);
  }

  static TextStyle _font({
    required double fontSize,
    required FontWeight fontWeight,
    Color? color,
    double? height,
    double? letterSpacing,
  }) {
    return styleFor(
      currentFont,
      fontSize: fontSize,
      fontWeight: fontWeight,
      color: color,
      height: height,
      letterSpacing: letterSpacing,
    );
  }

  // Headings & Brand (reacts dynamically to selected Typography Font)
  static TextStyle displayLarge({Color? color}) => _font(
    fontSize: 26,
    fontWeight: FontWeight.w700,
    color: color,
    height: 1.18,
    letterSpacing: -0.4,
  );

  static TextStyle displayMedium({Color? color}) => _font(
    fontSize: 22,
    fontWeight: FontWeight.w700,
    color: color,
    height: 1.22,
    letterSpacing: -0.3,
  );

  static TextStyle displaySmall({Color? color}) => _font(
    fontSize: 18,
    fontWeight: FontWeight.w700,
    color: color,
    height: 1.25,
    letterSpacing: -0.2,
  );

  static TextStyle brand({Color? color}) => _font(
    fontSize: 18,
    fontWeight: FontWeight.w700,
    letterSpacing: -0.2,
    color: color,
  );

  // Dynamic Body & UI
  static TextStyle titleLarge({Color? color}) =>
      _font(fontSize: 16, fontWeight: FontWeight.w700, color: color);

  static TextStyle titleMedium({Color? color}) =>
      _font(fontSize: 14, fontWeight: FontWeight.w600, color: color);

  static TextStyle titleSmall({Color? color}) =>
      _font(fontSize: 13, fontWeight: FontWeight.w600, color: color);

  static TextStyle bodyLarge({Color? color}) => _font(
    fontSize: 15,
    fontWeight: FontWeight.w400,
    color: color,
    height: 1.5,
  );

  static TextStyle bodyMedium({Color? color}) => _font(
    fontSize: 13,
    fontWeight: FontWeight.w400,
    color: color,
    height: 1.45,
  );

  static TextStyle bodySmall({Color? color}) =>
      _font(fontSize: 12, fontWeight: FontWeight.w400, color: color);

  static TextStyle button({Color? color}) =>
      _font(fontSize: 13, fontWeight: FontWeight.w700, color: color);

  // Monospace (JetBrains Mono) - Badges, Prices, Status, Tabular Numbers
  static TextStyle monoBadge({Color? color}) => GoogleFonts.jetBrainsMono(
    fontSize: 10,
    fontWeight: FontWeight.w600,
    letterSpacing: 0.5,
    color: color,
  );

  static TextStyle monoPrice({Color? color}) => GoogleFonts.jetBrainsMono(
    fontSize: 13,
    fontWeight: FontWeight.w700,
    color: color,
  );

  static TextStyle monoLabel({Color? color}) => GoogleFonts.jetBrainsMono(
    fontSize: 11,
    fontWeight: FontWeight.w500,
    letterSpacing: 0.4,
    color: color,
  );

  static TextStyle monoStatus({Color? color}) => GoogleFonts.jetBrainsMono(
    fontSize: 10,
    fontWeight: FontWeight.w700,
    color: color,
  );
}
