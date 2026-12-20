import 'dart:ui';

import 'package:flutter/material.dart';
import 'package:pgcity/core/localization/app_strings.dart';

/// All 13 WCAG 2.1 AA color palettes from SchoolzOk's Liquid Glass design system.
enum AppColorTheme {
  azure(
    id: 'azure',
    name: 'Glass Azure',
    description: 'Crystal azure & frosted ice cyan',
    primary: Color(0xFF007AFF),
    accent: Color(0xFF5AC8FA),
    light: ThemeColorVariantTokens(
      solidBg: Color(0xFF005EC4),
      solidHover: Color(0xFF004DA3),
      solidText: Color(0xFFFFFFFF),
      text: Color(0xFF0055B3),
      softBg: Color.fromRGBO(0, 122, 255, 0.11),
      softHover: Color.fromRGBO(0, 122, 255, 0.18),
      softBorder: Color.fromRGBO(0, 122, 255, 0.34),
      ring: Color.fromRGBO(0, 122, 255, 0.25),
    ),
    dark: ThemeColorVariantTokens(
      solidBg: Color(0xFF3898FF),
      solidHover: Color(0xFF5AA9FF),
      solidText: Color(0xFF04152B),
      text: Color(0xFF7CC4FF),
      softBg: Color.fromRGBO(56, 152, 255, 0.16),
      softHover: Color.fromRGBO(56, 152, 255, 0.26),
      softBorder: Color.fromRGBO(124, 196, 255, 0.34),
      ring: Color.fromRGBO(56, 152, 255, 0.28),
    ),
  ),
  emerald(
    id: 'emerald',
    name: 'Emerald Silk',
    description: 'Forest emerald & luminous sage highlight',
    primary: Color(0xFF059669),
    accent: Color(0xFF10B981),
    light: ThemeColorVariantTokens(
      solidBg: Color(0xFF047857),
      solidHover: Color(0xFF065F46),
      solidText: Color(0xFFFFFFFF),
      text: Color(0xFF047857),
      softBg: Color.fromRGBO(5, 150, 105, 0.11),
      softHover: Color.fromRGBO(5, 150, 105, 0.18),
      softBorder: Color.fromRGBO(5, 150, 105, 0.30),
      ring: Color.fromRGBO(4, 120, 87, 0.28),
    ),
    dark: ThemeColorVariantTokens(
      solidBg: Color(0xFF10B981),
      solidHover: Color(0xFF34D399),
      solidText: Color(0xFF022C22),
      text: Color(0xFF6EE7B7),
      softBg: Color.fromRGBO(16, 185, 129, 0.16),
      softHover: Color.fromRGBO(16, 185, 129, 0.24),
      softBorder: Color.fromRGBO(52, 211, 153, 0.34),
      ring: Color.fromRGBO(52, 211, 153, 0.32),
    ),
  ),
  gold(
    id: 'gold',
    name: 'Royal Gold',
    description: 'Signature warm gold & sovereign champagne',
    primary: Color(0xFFC5A059),
    accent: Color(0xFFE2B755),
    light: ThemeColorVariantTokens(
      solidBg: Color(0xFF8B5E14),
      solidHover: Color(0xFF734D0E),
      solidText: Color(0xFFFFFFFF),
      text: Color(0xFF855810),
      softBg: Color.fromRGBO(197, 160, 89, 0.14),
      softHover: Color.fromRGBO(197, 160, 89, 0.22),
      softBorder: Color.fromRGBO(197, 160, 89, 0.42),
      ring: Color.fromRGBO(139, 94, 20, 0.25),
    ),
    dark: ThemeColorVariantTokens(
      solidBg: Color(0xFFE2B755),
      solidHover: Color(0xFFECC973),
      solidText: Color(0xFF0A192F),
      text: Color(0xFFF2CE74),
      softBg: Color.fromRGBO(226, 183, 85, 0.15),
      softHover: Color.fromRGBO(226, 183, 85, 0.24),
      softBorder: Color.fromRGBO(226, 183, 85, 0.36),
      ring: Color.fromRGBO(226, 183, 85, 0.28),
    ),
  ),
  maroon(
    id: 'maroon',
    name: 'Crimson Velvet',
    description: 'Deep heritage burgundy & rose scarlet',
    primary: Color(0xFF7A1F3D),
    accent: Color(0xFFA31535),
    light: ThemeColorVariantTokens(
      solidBg: Color(0xFF7A1F3D),
      solidHover: Color(0xFF611730),
      solidText: Color(0xFFFFFFFF),
      text: Color(0xFF7A1F3D),
      softBg: Color.fromRGBO(122, 31, 61, 0.10),
      softHover: Color.fromRGBO(122, 31, 61, 0.16),
      softBorder: Color.fromRGBO(122, 31, 61, 0.32),
      ring: Color.fromRGBO(122, 31, 61, 0.22),
    ),
    dark: ThemeColorVariantTokens(
      solidBg: Color(0xFFB91C4A),
      solidHover: Color(0xFFCE2456),
      solidText: Color(0xFFFFFFFF),
      text: Color(0xFFFDA4AF),
      softBg: Color.fromRGBO(185, 28, 74, 0.18),
      softHover: Color.fromRGBO(185, 28, 74, 0.28),
      softBorder: Color.fromRGBO(253, 164, 175, 0.32),
      ring: Color.fromRGBO(251, 113, 133, 0.26),
    ),
  ),
  indigo(
    id: 'indigo',
    name: 'Midnight Indigo',
    description: 'Deep navy sapphire & electric cobalt',
    primary: Color(0xFF4338CA),
    accent: Color(0xFF6366F1),
    light: ThemeColorVariantTokens(
      solidBg: Color(0xFF4338CA),
      solidHover: Color(0xFF3730A3),
      solidText: Color(0xFFFFFFFF),
      text: Color(0xFF4338CA),
      softBg: Color.fromRGBO(67, 56, 202, 0.10),
      softHover: Color.fromRGBO(67, 56, 202, 0.16),
      softBorder: Color.fromRGBO(67, 56, 202, 0.32),
      ring: Color.fromRGBO(67, 56, 202, 0.22),
    ),
    dark: ThemeColorVariantTokens(
      solidBg: Color(0xFF4F46E5),
      solidHover: Color(0xFF6366F1),
      solidText: Color(0xFFFFFFFF),
      text: Color(0xFFA5B4FC),
      softBg: Color.fromRGBO(99, 102, 241, 0.16),
      softHover: Color.fromRGBO(99, 102, 241, 0.26),
      softBorder: Color.fromRGBO(165, 180, 252, 0.34),
      ring: Color.fromRGBO(129, 140, 248, 0.28),
    ),
  ),
  ruby(
    id: 'ruby',
    name: 'Royal Ruby',
    description: 'Vibrant bridal scarlet & crimson sheen',
    primary: Color(0xFF9E1B32),
    accent: Color(0xFFE63946),
    light: ThemeColorVariantTokens(
      solidBg: Color(0xFF9E1B32),
      solidHover: Color(0xFF821428),
      solidText: Color(0xFFFFFFFF),
      text: Color(0xFF9E1B32),
      softBg: Color.fromRGBO(158, 27, 50, 0.10),
      softHover: Color.fromRGBO(158, 27, 50, 0.17),
      softBorder: Color.fromRGBO(158, 27, 50, 0.32),
      ring: Color.fromRGBO(158, 27, 50, 0.22),
    ),
    dark: ThemeColorVariantTokens(
      solidBg: Color(0xFFC81E32),
      solidHover: Color(0xFFDC263C),
      solidText: Color(0xFFFFFFFF),
      text: Color(0xFFFCA5A5),
      softBg: Color.fromRGBO(230, 57, 70, 0.16),
      softHover: Color.fromRGBO(230, 57, 70, 0.25),
      softBorder: Color.fromRGBO(252, 165, 165, 0.32),
      ring: Color.fromRGBO(248, 113, 113, 0.26),
    ),
  ),
  bronze(
    id: 'bronze',
    name: 'Warm Bronze',
    description: 'Aged brass copper & caramel tone',
    primary: Color(0xFF8C582B),
    accent: Color(0xFFD49A5B),
    light: ThemeColorVariantTokens(
      solidBg: Color(0xFF7C4D24),
      solidHover: Color(0xFF653E1C),
      solidText: Color(0xFFFFFFFF),
      text: Color(0xFF7C4D24),
      softBg: Color.fromRGBO(140, 88, 43, 0.11),
      softHover: Color.fromRGBO(140, 88, 43, 0.18),
      softBorder: Color.fromRGBO(140, 88, 43, 0.34),
      ring: Color.fromRGBO(124, 77, 36, 0.22),
    ),
    dark: ThemeColorVariantTokens(
      solidBg: Color(0xFFD49A5B),
      solidHover: Color(0xFFE2AE74),
      solidText: Color(0xFF1A0F05),
      text: Color(0xFFECC292),
      softBg: Color.fromRGBO(212, 154, 91, 0.16),
      softHover: Color.fromRGBO(212, 154, 91, 0.25),
      softBorder: Color.fromRGBO(212, 154, 91, 0.36),
      ring: Color.fromRGBO(212, 154, 91, 0.26),
    ),
  ),
  amethyst(
    id: 'amethyst',
    name: 'Deep Amethyst',
    description: 'Imperial plum & soft orchid violet',
    primary: Color(0xFF6B21A8),
    accent: Color(0xFFA855F7),
    light: ThemeColorVariantTokens(
      solidBg: Color(0xFF6B21A8),
      solidHover: Color(0xFF581C87),
      solidText: Color(0xFFFFFFFF),
      text: Color(0xFF6B21A8),
      softBg: Color.fromRGBO(107, 33, 168, 0.10),
      softHover: Color.fromRGBO(107, 33, 168, 0.17),
      softBorder: Color.fromRGBO(107, 33, 168, 0.32),
      ring: Color.fromRGBO(107, 33, 168, 0.22),
    ),
    dark: ThemeColorVariantTokens(
      solidBg: Color(0xFF9333EA),
      solidHover: Color(0xFFA855F7),
      solidText: Color(0xFFFFFFFF),
      text: Color(0xFFD8B4FE),
      softBg: Color.fromRGBO(168, 85, 247, 0.16),
      softHover: Color.fromRGBO(168, 85, 247, 0.25),
      softBorder: Color.fromRGBO(216, 180, 254, 0.34),
      ring: Color.fromRGBO(192, 132, 252, 0.26),
    ),
  ),
  teal(
    id: 'teal',
    name: 'Peacock Teal',
    description: 'Regal turquoise & radiant aqua gleam',
    primary: Color(0xFF0D9488),
    accent: Color(0xFF2DD4BF),
    light: ThemeColorVariantTokens(
      solidBg: Color(0xFF0E7490),
      solidHover: Color(0xFF155E75),
      solidText: Color(0xFFFFFFFF),
      text: Color(0xFF0E7490),
      softBg: Color.fromRGBO(13, 148, 136, 0.11),
      softHover: Color.fromRGBO(13, 148, 136, 0.18),
      softBorder: Color.fromRGBO(13, 148, 136, 0.34),
      ring: Color.fromRGBO(14, 116, 144, 0.22),
    ),
    dark: ThemeColorVariantTokens(
      solidBg: Color(0xFF2DD4BF),
      solidHover: Color(0xFF5EEAD4),
      solidText: Color(0xFF042F2E),
      text: Color(0xFF5EEAD4),
      softBg: Color.fromRGBO(45, 212, 191, 0.15),
      softHover: Color.fromRGBO(45, 212, 191, 0.24),
      softBorder: Color.fromRGBO(94, 234, 212, 0.34),
      ring: Color.fromRGBO(45, 212, 191, 0.25),
    ),
  ),
  rose(
    id: 'rose',
    name: 'Magenta Rose',
    description: 'Deep magenta pink & warm coral rose',
    primary: Color(0xFFBE185D),
    accent: Color(0xFFFB7185),
    light: ThemeColorVariantTokens(
      solidBg: Color(0xFFBE185D),
      solidHover: Color(0xFF9D174D),
      solidText: Color(0xFFFFFFFF),
      text: Color(0xFFBE185D),
      softBg: Color.fromRGBO(190, 24, 93, 0.10),
      softHover: Color.fromRGBO(190, 24, 93, 0.17),
      softBorder: Color.fromRGBO(190, 24, 93, 0.32),
      ring: Color.fromRGBO(190, 24, 93, 0.22),
    ),
    dark: ThemeColorVariantTokens(
      solidBg: Color(0xFFC81E68),
      solidHover: Color(0xFFDB2777),
      solidText: Color(0xFFFFFFFF),
      text: Color(0xFFF9A8D4),
      softBg: Color.fromRGBO(251, 113, 133, 0.16),
      softHover: Color.fromRGBO(251, 113, 133, 0.25),
      softBorder: Color.fromRGBO(249, 168, 212, 0.32),
      ring: Color.fromRGBO(244, 114, 182, 0.26),
    ),
  ),
  sapphire(
    id: 'sapphire',
    name: 'Sapphire Blue',
    description: 'Royal oceanic cobalt & crisp cyan sky',
    primary: Color(0xFF1D4ED8),
    accent: Color(0xFF3B82F6),
    light: ThemeColorVariantTokens(
      solidBg: Color(0xFF1D4ED8),
      solidHover: Color(0xFF1E40AF),
      solidText: Color(0xFFFFFFFF),
      text: Color(0xFF1D4ED8),
      softBg: Color.fromRGBO(29, 78, 216, 0.10),
      softHover: Color.fromRGBO(29, 78, 216, 0.17),
      softBorder: Color.fromRGBO(29, 78, 216, 0.32),
      ring: Color.fromRGBO(29, 78, 216, 0.22),
    ),
    dark: ThemeColorVariantTokens(
      solidBg: Color(0xFF2563EB),
      solidHover: Color(0xFF3B82F6),
      solidText: Color(0xFFFFFFFF),
      text: Color(0xFF93C5FD),
      softBg: Color.fromRGBO(59, 130, 246, 0.16),
      softHover: Color.fromRGBO(59, 130, 246, 0.25),
      softBorder: Color.fromRGBO(147, 197, 253, 0.34),
      ring: Color.fromRGBO(96, 165, 250, 0.28),
    ),
  ),
  champagne(
    id: 'champagne',
    name: 'Champagne Silk',
    description: 'Soft ivory champagne & warm cream gold',
    primary: Color(0xFFB4975A),
    accent: Color(0xFFDFC07A),
    light: ThemeColorVariantTokens(
      solidBg: Color(0xFF7A6331),
      solidHover: Color(0xFF635026),
      solidText: Color(0xFFFFFFFF),
      text: Color(0xFF7A6331),
      softBg: Color.fromRGBO(180, 151, 90, 0.14),
      softHover: Color.fromRGBO(180, 151, 90, 0.22),
      softBorder: Color.fromRGBO(180, 151, 90, 0.42),
      ring: Color.fromRGBO(122, 99, 49, 0.24),
    ),
    dark: ThemeColorVariantTokens(
      solidBg: Color(0xFFDFC07A),
      solidHover: Color(0xFFEBD195),
      solidText: Color(0xFF141007),
      text: Color(0xFFEDE0B3),
      softBg: Color.fromRGBO(223, 192, 122, 0.15),
      softHover: Color.fromRGBO(223, 192, 122, 0.24),
      softBorder: Color.fromRGBO(223, 192, 122, 0.36),
      ring: Color.fromRGBO(223, 192, 122, 0.28),
    ),
  ),
  burgundy(
    id: 'burgundy',
    name: 'Royal Burgundy',
    description: 'Deep wine velvet & imperial plum',
    primary: Color(0xFF581845),
    accent: Color(0xFF900C3F),
    light: ThemeColorVariantTokens(
      solidBg: Color(0xFF581845),
      solidHover: Color(0xFF441236),
      solidText: Color(0xFFFFFFFF),
      text: Color(0xFF6D1B54),
      softBg: Color.fromRGBO(88, 24, 69, 0.10),
      softHover: Color.fromRGBO(88, 24, 69, 0.17),
      softBorder: Color.fromRGBO(88, 24, 69, 0.34),
      ring: Color.fromRGBO(88, 24, 69, 0.22),
    ),
    dark: ThemeColorVariantTokens(
      solidBg: Color(0xFFA9144E),
      solidHover: Color(0xFFC21B5C),
      solidText: Color(0xFFFFFFFF),
      text: Color(0xFFF5A3C7),
      softBg: Color.fromRGBO(169, 20, 78, 0.18),
      softHover: Color.fromRGBO(169, 20, 78, 0.28),
      softBorder: Color.fromRGBO(245, 163, 199, 0.32),
      ring: Color.fromRGBO(219, 39, 119, 0.28),
    ),
  );

  final String id;
  final String name;
  final String description;
  final Color primary;
  final Color accent;
  final ThemeColorVariantTokens light;
  final ThemeColorVariantTokens dark;

  const AppColorTheme({
    required this.id,
    required this.name,
    required this.description,
    required this.primary,
    required this.accent,
    required this.light,
    required this.dark,
  });

  ThemeColorVariantTokens tokensFor(bool isDark) => isDark ? dark : light;

  LinearGradient get gradient => LinearGradient(
    colors: [primary, accent],
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
  );

  ({String name, String desc}) localized(AppLanguage lang) {
    final map =
        _localizedColors[lang] ?? _localizedColors[AppLanguage.english]!;
    return map[id] ?? (name: name, desc: description);
  }

  static const Map<AppLanguage, Map<String, ({String name, String desc})>>
  _localizedColors = {
    AppLanguage.english: {
      'azure': (name: 'Glass Azure', desc: 'Crystal azure & frosted ice cyan'),
      'emerald': (
        name: 'Emerald Silk',
        desc: 'Forest emerald & luminous sage highlight',
      ),
      'gold': (
        name: 'Royal Gold',
        desc: 'Signature warm gold & sovereign champagne',
      ),
      'maroon': (
        name: 'Crimson Velvet',
        desc: 'Deep heritage burgundy & rose scarlet',
      ),
      'indigo': (
        name: 'Midnight Indigo',
        desc: 'Deep navy sapphire & electric cobalt',
      ),
      'ruby': (
        name: 'Royal Ruby',
        desc: 'Vibrant bridal scarlet & crimson sheen',
      ),
      'bronze': (name: 'Warm Bronze', desc: 'Aged brass copper & caramel tone'),
      'amethyst': (
        name: 'Deep Amethyst',
        desc: 'Imperial plum & soft orchid violet',
      ),
      'teal': (
        name: 'Peacock Teal',
        desc: 'Regal turquoise & radiant aqua gleam',
      ),
      'rose': (
        name: 'Magenta Rose',
        desc: 'Deep magenta pink & warm coral rose',
      ),
      'sapphire': (
        name: 'Sapphire Blue',
        desc: 'Royal oceanic cobalt & crisp cyan sky',
      ),
      'champagne': (
        name: 'Champagne Silk',
        desc: 'Soft ivory champagne & warm cream gold',
      ),
      'burgundy': (
        name: 'Royal Burgundy',
        desc: 'Deep wine velvet & imperial plum',
      ),
    },
    AppLanguage.hindi: {
      'azure': (
        name: 'ग्लास एज़्योर',
        desc: 'क्रिस्टल नीला और फ्रॉस्टेड आइस सियान',
      ),
      'emerald': (name: 'एमरल्ड सिल्क', desc: 'समृद्ध जेड और पन्ना हरा'),
      'gold': (name: 'रॉयल गोल्ड', desc: 'सिग्नेचर वार्म गोल्ड और शैंपेन'),
      'maroon': (name: 'क्रिमसन वेलवेट', desc: 'गहरा बरगंडी और गुलाबी लाल'),
      'indigo': (name: 'मिडनाइट इंडिगो', desc: 'गहरा नीला और कोबाल्ट'),
      'ruby': (name: 'रॉयल रूबी', desc: 'चमकीला रूबी लाल और किरमिजी'),
      'bronze': (name: 'वार्म ब्रॉन्ज', desc: 'तांबा पीतल और कैरामेल टोन'),
      'amethyst': (name: 'डीप एमेथिस्ट', desc: 'शाही बैंगनी और ऑर्किड टोन'),
      'teal': (name: 'पीकॉक टील', desc: 'मोरपंखी फ़िरोज़ा और एक्वा चमक'),
      'rose': (name: 'मैजेंटा रोज़', desc: 'गहरा गुलाबी और कोरल रोज़'),
      'sapphire': (name: 'सैफायर ब्लू', desc: 'समुद्री नीलम और सियान स्काई'),
      'champagne': (name: 'शैंपेन सिल्क', desc: 'सॉफ्ट आइवरी और क्रीम गोल्ड'),
      'burgundy': (name: 'रॉयल बरगंडी', desc: 'गहरा वाइन वेलवेट और प्लम'),
    },
    AppLanguage.gujarati: {
      'azure': (
        name: 'ગ્લાસ એઝ્યુર',
        desc: 'ક્રિસ્ટલ બ્લુ અને ફ્રોસ્ટેડ આઈસ સ્યાન',
      ),
      'emerald': (name: 'એમરાલ્ડ સિલ્ક', desc: 'સમૃદ્ધ જેડ અને નીલમણિ લીલો'),
      'gold': (name: 'રોયલ ગોલ્ડ', desc: 'સિગ્નેચર ગોલ્ડ અને શેમ્પેઈન'),
      'maroon': (name: 'ક્રિમસન વેલ્વેટ', desc: 'ઘેરો બર્ગન્ડી અને ગુલાબી લાલ'),
      'indigo': (name: 'મિડનાઈટ ઈન્ડિગો', desc: 'ઘેરો નેવી અને કોબાલ્ટ બ્લુ'),
      'ruby': (name: 'રોયલ રૂબી', desc: 'ચમકદાર રૂબી લાલ અને કિરમજી'),
      'bronze': (name: 'વોર્મ બ્રોન્ઝ', desc: 'તાંબુ-પિત્તળ અને કેરામેલ ટોન'),
      'amethyst': (name: 'ડીપ એમેથિસ્ટ', desc: 'શાહી જાંબલી અને ઓર્કિડ ટોન'),
      'teal': (name: 'પીકોક ટીલ', desc: 'મોરપીંછ ફિરોઝી અને એક્વા ચમક'),
      'rose': (name: 'મેજેન્ટા રોઝ', desc: 'ઘેરો ગુલાબી અને કોરલ રોઝ'),
      'sapphire': (name: 'સેફાયર બ્લુ', desc: 'શાહી દરિયાઈ કોબાલ્ટ અને સ્યાન'),
      'champagne': (
        name: 'શેમ્પેઈન સિલ્ક',
        desc: 'સોફ્ટ આઇવરી અને ક્રીમ ગોલ્ડ',
      ),
      'burgundy': (name: 'રોયલ બર્ગન્ડી', desc: 'ઘેરો વાઇન વેલ્વેટ અને પ્લમ'),
    },
  };
}

class ThemeColorVariantTokens {
  final Color solidBg;
  final Color solidHover;
  final Color solidText;
  final Color text;
  final Color softBg;
  final Color softHover;
  final Color softBorder;
  final Color ring;

  const ThemeColorVariantTokens({
    required this.solidBg,
    required this.solidHover,
    required this.solidText,
    required this.text,
    required this.softBg,
    required this.softHover,
    required this.softBorder,
    required this.ring,
  });
}

/// Four selectable surface backdrops matching SchoolzOk.
enum AppSurfaceStyle {
  glass(
    id: 'glass',
    swatchLight: Color(0xFFF5F6F8),
    swatchDark: Color(0xFF181A20),
  ),
  ivory(
    id: 'ivory',
    swatchLight: Color(0xFFFDFBF7),
    swatchDark: Color(0xFF070D17),
  ),
  crisp(
    id: 'crisp',
    swatchLight: Color(0xFFF8FAFC),
    swatchDark: Color(0xFF09090B),
  ),
  tinted(
    id: 'tinted',
    swatchLight: Color(0xFFF4F1EA),
    swatchDark: Color(0xFF0B1322),
  );

  final String id;
  final Color swatchLight;
  final Color swatchDark;

  const AppSurfaceStyle({
    required this.id,
    required this.swatchLight,
    required this.swatchDark,
  });

  bool get isGlass => this == AppSurfaceStyle.glass;
}

/// Three selectable reading scales matching SchoolzOk (13px / 14px / 16px).
enum AppFontSizeScale {
  sm(id: 'sm', px: 13.0),
  md(id: 'md', px: 14.0),
  lg(id: 'lg', px: 16.0);

  final String id;
  final double px;

  const AppFontSizeScale({required this.id, required this.px});

  double get factor => px / 14.0;
}

/// Three selectable interface densities matching SchoolzOk.
enum AppInterfaceDensity {
  compact(id: 'compact', pageGap: 14.0, gridGap: 10.0, cardPad: 12.0),
  comfortable(id: 'comfortable', pageGap: 20.0, gridGap: 14.0, cardPad: 16.0),
  spacious(id: 'spacious', pageGap: 26.0, gridGap: 18.0, cardPad: 20.0);

  final String id;
  final double pageGap;
  final double gridGap;
  final double cardPad;

  const AppInterfaceDensity({
    required this.id,
    required this.pageGap,
    required this.gridGap,
    required this.cardPad,
  });
}

/// Three selectable corner radius presets matching SchoolzOk.
enum AppCornerRadius {
  sharp(id: 'sharp', cardRadius: 6.0, controlRadius: 4.0),
  rounded(id: 'rounded', cardRadius: 12.0, controlRadius: 8.0),
  soft(id: 'soft', cardRadius: 22.0, controlRadius: 14.0);

  final String id;
  final double cardRadius;
  final double controlRadius;

  const AppCornerRadius({
    required this.id,
    required this.cardRadius,
    required this.controlRadius,
  });
}

class GlassTransparencyPreset {
  final int value;
  final String label;

  const GlassTransparencyPreset(this.value, this.label);
}

class AppAppearanceDefaults {
  static const int minGlassTransparency = 10;
  static const int maxGlassTransparency = 80;
  static const int defaultGlassTransparency = 55;

  static const AppColorTheme colorTheme = AppColorTheme.azure;
  static const AppSurfaceStyle surfaceStyle = AppSurfaceStyle.glass;
  static const AppFontSizeScale fontSize = AppFontSizeScale.md;
  static const AppInterfaceDensity density = AppInterfaceDensity.comfortable;
  static const AppCornerRadius cornerRadius = AppCornerRadius.soft;

  static const List<GlassTransparencyPreset> glassTransparencyPresets = [
    GlassTransparencyPreset(15, 'Frosted'),
    GlassTransparencyPreset(35, 'Balanced'),
    GlassTransparencyPreset(55, 'Crystal'),
    GlassTransparencyPreset(75, 'Sheer'),
  ];

  static int normalizeGlassTransparency(num? value) {
    if (value == null || !value.isFinite) return defaultGlassTransparency;
    return value.round().clamp(minGlassTransparency, maxGlassTransparency);
  }
}

class SemanticStatusTokens {
  final Color bg;
  final Color border;
  final Color fg;

  const SemanticStatusTokens({
    required this.bg,
    required this.border,
    required this.fg,
  });
}

/// Resolved design tokens for the active theme mode, surface backdrop,
/// color palette, glass transparency, density, corner radius, and font scale.
class AppAppearanceTokens {
  final bool isDark;
  final AppColorTheme colorTheme;
  final AppSurfaceStyle surfaceStyle;
  final int glassTransparency;
  final AppFontSizeScale fontSize;
  final AppInterfaceDensity density;
  final AppCornerRadius cornerRadius;
  final ThemeColorVariantTokens palette;

  // Surfaces
  final Color canvasBg;
  final Color surface;
  final Color surfaceElevated;
  final Color surfaceSubtle;
  final Color surfaceChrome;
  final Color surfacePopover;
  final Color surfaceControl;
  final Color surfaceControlHover;
  final Color pillBg;
  final Color pillActiveBg;
  final Color pillActiveBorder;

  // Borders & Hairlines
  final Color border;
  final Color borderStrong;
  final Color hairline;

  // Foreground
  final Color foreground;
  final Color fgMuted;
  final Color fgSubtle;

  // Blur intensities (0 when non-glass)
  final double blurSigma;
  final double blurOverlaySigma;
  final double blurControlSigma;

  // Semantic Status Tokens
  final SemanticStatusTokens success;
  final SemanticStatusTokens warning;
  final SemanticStatusTokens danger;
  final SemanticStatusTokens info;

  const AppAppearanceTokens._({
    required this.isDark,
    required this.colorTheme,
    required this.surfaceStyle,
    required this.glassTransparency,
    required this.fontSize,
    required this.density,
    required this.cornerRadius,
    required this.palette,
    required this.canvasBg,
    required this.surface,
    required this.surfaceElevated,
    required this.surfaceSubtle,
    required this.surfaceChrome,
    required this.surfacePopover,
    required this.surfaceControl,
    required this.surfaceControlHover,
    required this.pillBg,
    required this.pillActiveBg,
    required this.pillActiveBorder,
    required this.border,
    required this.borderStrong,
    required this.hairline,
    required this.foreground,
    required this.fgMuted,
    required this.fgSubtle,
    required this.blurSigma,
    required this.blurOverlaySigma,
    required this.blurControlSigma,
    required this.success,
    required this.warning,
    required this.danger,
    required this.info,
  });

  bool get isGlass => surfaceStyle == AppSurfaceStyle.glass;
  double get cardRadius => cornerRadius.cardRadius;
  double get controlRadius => cornerRadius.controlRadius;
  double get pageGap => density.pageGap;
  double get gridGap => density.gridGap;
  double get cardPad => density.cardPad;
  double get fontScale => fontSize.factor;

  factory AppAppearanceTokens.resolve({
    required bool isDark,
    required AppColorTheme colorTheme,
    required AppSurfaceStyle surfaceStyle,
    required int glassTransparency,
    required AppFontSizeScale fontSize,
    required AppInterfaceDensity density,
    required AppCornerRadius cornerRadius,
  }) {
    final palette = colorTheme.tokensFor(isDark);
    final clampedGt = AppAppearanceDefaults.normalizeGlassTransparency(
      glassTransparency,
    );
    final t =
        (clampedGt - AppAppearanceDefaults.minGlassTransparency) /
        (AppAppearanceDefaults.maxGlassTransparency -
            AppAppearanceDefaults.minGlassTransparency);

    double lerpNum(double a, double b) => lerpDouble(a, b, t) ?? a;

    final success = isDark
        ? const SemanticStatusTokens(
            bg: Color.fromRGBO(16, 185, 129, 0.16),
            border: Color.fromRGBO(52, 211, 153, 0.30),
            fg: Color(0xFFA7F3D0),
          )
        : const SemanticStatusTokens(
            bg: Color.fromRGBO(16, 185, 129, 0.12),
            border: Color.fromRGBO(5, 150, 105, 0.25),
            fg: Color(0xFF065F46),
          );

    final warning = isDark
        ? const SemanticStatusTokens(
            bg: Color.fromRGBO(245, 158, 11, 0.18),
            border: Color.fromRGBO(251, 191, 36, 0.32),
            fg: Color(0xFFFDE68A),
          )
        : const SemanticStatusTokens(
            bg: Color.fromRGBO(245, 158, 11, 0.14),
            border: Color.fromRGBO(217, 119, 6, 0.28),
            fg: Color(0xFF78350F),
          );

    final danger = isDark
        ? const SemanticStatusTokens(
            bg: Color.fromRGBO(244, 63, 94, 0.16),
            border: Color.fromRGBO(251, 113, 133, 0.30),
            fg: Color(0xFFFECDD3),
          )
        : const SemanticStatusTokens(
            bg: Color.fromRGBO(244, 63, 94, 0.12),
            border: Color.fromRGBO(225, 29, 72, 0.25),
            fg: Color(0xFF9F1239),
          );

    final info = isDark
        ? const SemanticStatusTokens(
            bg: Color.fromRGBO(56, 189, 248, 0.16),
            border: Color.fromRGBO(56, 189, 248, 0.30),
            fg: Color(0xFFBAE6FD),
          )
        : const SemanticStatusTokens(
            bg: Color.fromRGBO(14, 165, 233, 0.12),
            border: Color.fromRGBO(2, 132, 199, 0.25),
            fg: Color(0xFF0C4A6E),
          );

    switch (surfaceStyle) {
      case AppSurfaceStyle.glass:
        if (isDark) {
          return AppAppearanceTokens._(
            isDark: true,
            colorTheme: colorTheme,
            surfaceStyle: surfaceStyle,
            glassTransparency: clampedGt,
            fontSize: fontSize,
            density: density,
            cornerRadius: cornerRadius,
            palette: palette,
            canvasBg: const Color(0xFF090A0D),
            surface: Colors.white.withValues(alpha: lerpNum(0.18, 0.045)),
            surfaceElevated: Colors.white.withValues(
              alpha: lerpNum(0.24, 0.065),
            ),
            surfaceSubtle: Colors.white.withValues(alpha: lerpNum(0.12, 0.03)),
            surfaceChrome: Colors.white.withValues(alpha: lerpNum(0.22, 0.05)),
            surfacePopover: const Color(
              0xFF14161B,
            ).withValues(alpha: lerpNum(0.96, 0.88)),
            surfaceControl: Colors.white.withValues(alpha: lerpNum(0.16, 0.05)),
            surfaceControlHover: Colors.white.withValues(
              alpha: lerpNum(0.24, 0.095),
            ),
            pillBg: Colors.white.withValues(alpha: 0.08),
            pillActiveBg: Colors.white.withValues(alpha: 0.16),
            pillActiveBorder: Colors.white.withValues(alpha: 0.36),
            border: Colors.white.withValues(alpha: 0.18),
            borderStrong: Colors.white.withValues(alpha: 0.28),
            hairline: Colors.white.withValues(alpha: 0.10),
            foreground: const Color(0xFFF8FAFC),
            fgMuted: const Color(0xFFA1A7B3),
            fgSubtle: const Color(0xFF78808E),
            blurSigma: lerpNum(14.0, 24.0),
            blurOverlaySigma: lerpNum(18.0, 28.0),
            blurControlSigma: lerpNum(8.0, 14.0),
            success: success,
            warning: warning,
            danger: danger,
            info: info,
          );
        } else {
          return AppAppearanceTokens._(
            isDark: false,
            colorTheme: colorTheme,
            surfaceStyle: surfaceStyle,
            glassTransparency: clampedGt,
            fontSize: fontSize,
            density: density,
            cornerRadius: cornerRadius,
            palette: palette,
            canvasBg: const Color(0xFFF5F6F8),
            surface: Colors.white.withValues(alpha: lerpNum(0.68, 0.28)),
            surfaceElevated: Colors.white.withValues(
              alpha: lerpNum(0.78, 0.36),
            ),
            surfaceSubtle: Colors.white.withValues(alpha: lerpNum(0.50, 0.18)),
            surfaceChrome: Colors.white.withValues(alpha: lerpNum(0.66, 0.28)),
            surfacePopover: Colors.white.withValues(alpha: lerpNum(0.97, 0.90)),
            surfaceControl: Colors.white.withValues(alpha: lerpNum(0.60, 0.24)),
            surfaceControlHover: Colors.white.withValues(
              alpha: lerpNum(0.76, 0.38),
            ),
            pillBg: Colors.white.withValues(alpha: 0.44),
            pillActiveBg: Colors.white.withValues(alpha: 0.82),
            pillActiveBorder: Colors.white.withValues(alpha: 0.96),
            border: Colors.white.withValues(alpha: 0.84),
            borderStrong: Colors.white.withValues(alpha: 0.94),
            hairline: const Color(0xFF0F172A).withValues(alpha: 0.08),
            foreground: const Color(0xFF0F172A),
            fgMuted: const Color(0xFF475569),
            fgSubtle: const Color(0xFF64748B),
            blurSigma: lerpNum(14.0, 24.0),
            blurOverlaySigma: lerpNum(18.0, 28.0),
            blurControlSigma: lerpNum(8.0, 14.0),
            success: success,
            warning: warning,
            danger: danger,
            info: info,
          );
        }

      case AppSurfaceStyle.ivory:
        if (isDark) {
          return AppAppearanceTokens._(
            isDark: true,
            colorTheme: colorTheme,
            surfaceStyle: surfaceStyle,
            glassTransparency: clampedGt,
            fontSize: fontSize,
            density: density,
            cornerRadius: cornerRadius,
            palette: palette,
            canvasBg: const Color(0xFF070D17),
            surface: const Color(0xFF0D1626),
            surfaceElevated: const Color(0xFF111C30),
            surfaceSubtle: const Color(0xFF1E293B).withValues(alpha: 0.72),
            surfaceChrome: const Color(0xFF0D1626).withValues(alpha: 0.94),
            surfacePopover: const Color(0xFF0F172A),
            surfaceControl: const Color(0xFF0F172A),
            surfaceControlHover: const Color(0xFF1E293B),
            pillBg: const Color(0xFF111C30),
            pillActiveBg: const Color(0xFF1E293B),
            pillActiveBorder: const Color(0xFF334155),
            border: const Color(0xFF1E293B).withValues(alpha: 0.90),
            borderStrong: const Color(0xFF334155).withValues(alpha: 0.95),
            hairline: const Color(0xFF1E293B).withValues(alpha: 0.85),
            foreground: const Color(0xFFF8FAFC),
            fgMuted: const Color(0xFF94A3B8),
            fgSubtle: const Color(0xFF64748B),
            blurSigma: 0,
            blurOverlaySigma: 0,
            blurControlSigma: 0,
            success: success,
            warning: warning,
            danger: danger,
            info: info,
          );
        } else {
          return AppAppearanceTokens._(
            isDark: false,
            colorTheme: colorTheme,
            surfaceStyle: surfaceStyle,
            glassTransparency: clampedGt,
            fontSize: fontSize,
            density: density,
            cornerRadius: cornerRadius,
            palette: palette,
            canvasBg: const Color(0xFFFDFBF7),
            surface: const Color(0xFFFFFFFF),
            surfaceElevated: const Color(0xFFFFFFFF),
            surfaceSubtle: const Color(0xFFF8FAFC),
            surfaceChrome: const Color(0xFFFFFFFF).withValues(alpha: 0.94),
            surfacePopover: const Color(0xFFFFFFFF),
            surfaceControl: const Color(0xFFFFFFFF),
            surfaceControlHover: const Color(0xFFF8FAFC),
            pillBg: const Color(0xFFF8FAFC),
            pillActiveBg: const Color(0xFFFFFFFF),
            pillActiveBorder: const Color(0xFFCBD5E1),
            border: const Color(0xFFE2E8F0).withValues(alpha: 0.90),
            borderStrong: const Color(0xFFCBD5E1).withValues(alpha: 0.95),
            hairline: const Color(0xFFE2E8F0).withValues(alpha: 0.85),
            foreground: const Color(0xFF0F172A),
            fgMuted: const Color(0xFF64748B),
            fgSubtle: const Color(0xFF94A3B8),
            blurSigma: 0,
            blurOverlaySigma: 0,
            blurControlSigma: 0,
            success: success,
            warning: warning,
            danger: danger,
            info: info,
          );
        }

      case AppSurfaceStyle.crisp:
        if (isDark) {
          return AppAppearanceTokens._(
            isDark: true,
            colorTheme: colorTheme,
            surfaceStyle: surfaceStyle,
            glassTransparency: clampedGt,
            fontSize: fontSize,
            density: density,
            cornerRadius: cornerRadius,
            palette: palette,
            canvasBg: const Color(0xFF09090B),
            surface: const Color(0xFF111827),
            surfaceElevated: const Color(0xFF161F30),
            surfaceSubtle: const Color(0xFF1E293B),
            surfaceChrome: const Color(0xFF111827).withValues(alpha: 0.94),
            surfacePopover: const Color(0xFF111827),
            surfaceControl: const Color(0xFF0F172A),
            surfaceControlHover: const Color(0xFF1E293B),
            pillBg: const Color(0xFF161F30),
            pillActiveBg: const Color(0xFF1E293B),
            pillActiveBorder: const Color(0xFF3F3F46),
            border: const Color(0xFF27272A).withValues(alpha: 0.90),
            borderStrong: const Color(0xFF3F3F46).withValues(alpha: 0.95),
            hairline: const Color(0xFF27272A).withValues(alpha: 0.85),
            foreground: const Color(0xFFF8FAFC),
            fgMuted: const Color(0xFF94A3B8),
            fgSubtle: const Color(0xFF64748B),
            blurSigma: 0,
            blurOverlaySigma: 0,
            blurControlSigma: 0,
            success: success,
            warning: warning,
            danger: danger,
            info: info,
          );
        } else {
          return AppAppearanceTokens._(
            isDark: false,
            colorTheme: colorTheme,
            surfaceStyle: surfaceStyle,
            glassTransparency: clampedGt,
            fontSize: fontSize,
            density: density,
            cornerRadius: cornerRadius,
            palette: palette,
            canvasBg: const Color(0xFFF8FAFC),
            surface: const Color(0xFFFFFFFF),
            surfaceElevated: const Color(0xFFFFFFFF),
            surfaceSubtle: const Color(0xFFF1F5F9),
            surfaceChrome: const Color(0xFFFFFFFF).withValues(alpha: 0.94),
            surfacePopover: const Color(0xFFFFFFFF),
            surfaceControl: const Color(0xFFFFFFFF),
            surfaceControlHover: const Color(0xFFF8FAFC),
            pillBg: const Color(0xFFF1F5F9),
            pillActiveBg: const Color(0xFFFFFFFF),
            pillActiveBorder: const Color(0xFFCBD5E1),
            border: const Color(0xFFE2E8F0).withValues(alpha: 0.90),
            borderStrong: const Color(0xFFCBD5E1).withValues(alpha: 0.95),
            hairline: const Color(0xFFE2E8F0).withValues(alpha: 0.85),
            foreground: const Color(0xFF0F172A),
            fgMuted: const Color(0xFF64748B),
            fgSubtle: const Color(0xFF94A3B8),
            blurSigma: 0,
            blurOverlaySigma: 0,
            blurControlSigma: 0,
            success: success,
            warning: warning,
            danger: danger,
            info: info,
          );
        }

      case AppSurfaceStyle.tinted:
        if (isDark) {
          final tintedBg = Color.lerp(
            const Color(0xFF070D17),
            colorTheme.accent,
            0.07,
          )!;
          final tintedSurface = Color.lerp(
            const Color(0xFF0D1626),
            colorTheme.accent,
            0.04,
          )!;
          final tintedElevated = Color.lerp(
            const Color(0xFF111C30),
            colorTheme.accent,
            0.06,
          )!;
          return AppAppearanceTokens._(
            isDark: true,
            colorTheme: colorTheme,
            surfaceStyle: surfaceStyle,
            glassTransparency: clampedGt,
            fontSize: fontSize,
            density: density,
            cornerRadius: cornerRadius,
            palette: palette,
            canvasBg: tintedBg,
            surface: tintedSurface,
            surfaceElevated: tintedElevated,
            surfaceSubtle: const Color(0xFF1E293B).withValues(alpha: 0.72),
            surfaceChrome: tintedSurface.withValues(alpha: 0.95),
            surfacePopover: const Color(0xFF0F172A),
            surfaceControl: const Color(0xFF0F172A),
            surfaceControlHover: const Color(0xFF1E293B),
            pillBg: tintedElevated,
            pillActiveBg: const Color(0xFF1E293B),
            pillActiveBorder: const Color(0xFF334155),
            border: const Color(0xFF1E293B).withValues(alpha: 0.85),
            borderStrong: const Color(0xFF334155).withValues(alpha: 0.90),
            hairline: const Color(0xFF1E293B).withValues(alpha: 0.80),
            foreground: const Color(0xFFF8FAFC),
            fgMuted: const Color(0xFF94A3B8),
            fgSubtle: const Color(0xFF64748B),
            blurSigma: 0,
            blurOverlaySigma: 0,
            blurControlSigma: 0,
            success: success,
            warning: warning,
            danger: danger,
            info: info,
          );
        } else {
          final tintedBg = Color.lerp(
            const Color(0xFFFDFBF7),
            colorTheme.primary,
            0.05,
          )!;
          final tintedSurface = Color.lerp(
            const Color(0xFFFFFFFF),
            colorTheme.primary,
            0.02,
          )!;
          final tintedSubtle = Color.lerp(
            const Color(0xFFF8FAFC),
            colorTheme.primary,
            0.04,
          )!;
          return AppAppearanceTokens._(
            isDark: false,
            colorTheme: colorTheme,
            surfaceStyle: surfaceStyle,
            glassTransparency: clampedGt,
            fontSize: fontSize,
            density: density,
            cornerRadius: cornerRadius,
            palette: palette,
            canvasBg: tintedBg,
            surface: tintedSurface,
            surfaceElevated: const Color(0xFFFFFFFF),
            surfaceSubtle: tintedSubtle,
            surfaceChrome: tintedSurface.withValues(alpha: 0.95),
            surfacePopover: const Color(0xFFFFFFFF),
            surfaceControl: const Color(0xFFFFFFFF),
            surfaceControlHover: const Color(0xFFF8FAFC),
            pillBg: tintedSubtle,
            pillActiveBg: const Color(0xFFFFFFFF),
            pillActiveBorder: const Color(0xFFCBD5E1),
            border: const Color(0xFFE2E8F0).withValues(alpha: 0.85),
            borderStrong: const Color(0xFFCBD5E1).withValues(alpha: 0.95),
            hairline: const Color(0xFFE2E8F0).withValues(alpha: 0.80),
            foreground: const Color(0xFF0F172A),
            fgMuted: const Color(0xFF64748B),
            fgSubtle: const Color(0xFF94A3B8),
            blurSigma: 0,
            blurOverlaySigma: 0,
            blurControlSigma: 0,
            success: success,
            warning: warning,
            danger: danger,
            info: info,
          );
        }
    }
  }

  /// Specular + ambient box shadows matching SchoolzOk light and dark glass tokens.
  List<BoxShadow> get cardShadows {
    if (isGlass) {
      return isDark
          ? [
              BoxShadow(
                color: Colors.black.withValues(alpha: 0.45),
                blurRadius: 28,
                offset: const Offset(0, 12),
              ),
              BoxShadow(
                color: Colors.black.withValues(alpha: 0.25),
                blurRadius: 8,
                offset: const Offset(0, 3),
              ),
            ]
          : [
              BoxShadow(
                color: const Color(0xFF0F172A).withValues(alpha: 0.08),
                blurRadius: 24,
                offset: const Offset(0, 10),
              ),
              BoxShadow(
                color: const Color(0xFF0F172A).withValues(alpha: 0.04),
                blurRadius: 6,
                offset: const Offset(0, 2),
              ),
            ];
    }

    return [
      BoxShadow(
        color: isDark
            ? Colors.black.withValues(alpha: 0.28)
            : Colors.black.withValues(alpha: 0.04),
        blurRadius: isDark ? 10 : 4,
        offset: const Offset(0, 1),
      ),
    ];
  }

  List<BoxShadow> get overlayShadows {
    return isDark
        ? [
            BoxShadow(
              color: Colors.black.withValues(alpha: 0.65),
              blurRadius: 40,
              offset: const Offset(0, 18),
            ),
          ]
        : [
            BoxShadow(
              color: const Color(0xFF0F172A).withValues(alpha: 0.14),
              blurRadius: 36,
              offset: const Offset(0, 14),
            ),
          ];
  }

  List<BoxShadow> get pillShadows {
    return isDark
        ? [
            BoxShadow(
              color: Colors.black.withValues(alpha: 0.40),
              blurRadius: 14,
              offset: const Offset(0, 6),
            ),
          ]
        : [
            BoxShadow(
              color: const Color(0xFF0F172A).withValues(alpha: 0.09),
              blurRadius: 14,
              offset: const Offset(0, 4),
            ),
          ];
  }

  @override
  bool operator ==(Object other) {
    if (identical(this, other)) return true;
    return other is AppAppearanceTokens &&
        other.isDark == isDark &&
        other.colorTheme == colorTheme &&
        other.surfaceStyle == surfaceStyle &&
        other.glassTransparency == glassTransparency &&
        other.fontSize == fontSize &&
        other.density == density &&
        other.cornerRadius == cornerRadius;
  }

  @override
  int get hashCode => Object.hash(
    isDark,
    colorTheme,
    surfaceStyle,
    glassTransparency,
    fontSize,
    density,
    cornerRadius,
  );
}

/// InheritedWidget propagating live SchoolzOk Liquid Glass tokens down the widget tree.
class AppearanceScope extends InheritedWidget {
  final AppAppearanceTokens tokens;

  const AppearanceScope({
    super.key,
    required this.tokens,
    required super.child,
  });

  static AppAppearanceTokens? maybeOf(BuildContext context) {
    return context
        .dependOnInheritedWidgetOfExactType<AppearanceScope>()
        ?.tokens;
  }

  static AppAppearanceTokens of(BuildContext context) {
    final scoped = maybeOf(context);
    if (scoped != null) return scoped;
    final brightness = Theme.of(context).brightness;
    return AppAppearanceTokens.resolve(
      isDark: brightness == Brightness.dark,
      colorTheme: AppAppearanceDefaults.colorTheme,
      surfaceStyle: AppAppearanceDefaults.surfaceStyle,
      glassTransparency: AppAppearanceDefaults.defaultGlassTransparency,
      fontSize: AppAppearanceDefaults.fontSize,
      density: AppAppearanceDefaults.density,
      cornerRadius: AppAppearanceDefaults.cornerRadius,
    );
  }

  @override
  bool updateShouldNotify(AppearanceScope oldWidget) =>
      tokens != oldWidget.tokens;
}

extension AppearanceContextExtension on BuildContext {
  AppAppearanceTokens get tokens => AppearanceScope.of(this);
}
