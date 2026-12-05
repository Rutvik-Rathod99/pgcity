import { en } from './en';
import { hi } from './hi';
import { gu } from './gu';
import type { Language, LocaleCode, Translations } from './types';

export type { Language, LocaleCode, Translations } from './types';

export const translations: Record<Language, Translations> = {
  en,
  hi,
  gu,
};

export const LANGUAGE_LOCALE_MAP: Record<Language, LocaleCode> = {
  en: 'en-IN',
  hi: 'hi-IN',
  gu: 'gu-IN',
};

export function getLocaleForLanguage(lang: Language): LocaleCode {
  return LANGUAGE_LOCALE_MAP[lang] || 'en-IN';
}

export function translateMessage(lang: Language, key: keyof Translations): string {
  const dict = translations[lang] || translations.en;
  return dict[key] || translations.en[key] || String(key);
}

export function formatLocaleDate(
  lang: Language,
  value?: string | Date | null,
  options: Intl.DateTimeFormatOptions = { day: '2-digit', month: 'short', year: 'numeric' }
): string {
  if (!value) return translateMessage(lang, 'notAvailable');
  const parsed = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(parsed.getTime())) return String(value);
  try {
    return parsed.toLocaleDateString(getLocaleForLanguage(lang), options);
  } catch {
    return parsed.toLocaleDateString('en-IN', options);
  }
}

export function formatLocaleCurrency(lang: Language, value?: number | null): string {
  const num = Number(value ?? 0);
  if (Number.isNaN(num)) return '₹0';
  try {
    return `₹${num.toLocaleString(getLocaleForLanguage(lang))}`;
  } catch {
    return `₹${num.toLocaleString('en-IN')}`;
  }
}

const STATUS_MAP: Record<string, keyof Translations> = {
  PUBLISHED: 'published',
  DRAFT: 'draft',
  PENDINGVERIFICATION: 'pendingVerification',
  PENDING_VERIFICATION: 'pendingVerification',
  VERIFIED: 'verified',
  SUSPENDED: 'suspended',
  ARCHIVED: 'archived',
  AVAILABLE: 'available',
  LIMITED: 'limited',
  FULL: 'full',
  SUBMITTED: 'submitted',
  UNDERREVIEW: 'underReview',
  UNDER_REVIEW: 'underReview',
  ACCEPTED: 'accepted',
  REJECTED: 'rejected',
  CANCELLED: 'cancelled',
  PAID: 'paid',
  PENDING: 'pending',
  ACTIVE: 'active',
};

export function translateStatusValue(lang: Language, rawStatus?: string | null): string {
  if (!rawStatus) return translateMessage(lang, 'notAvailable');
  const norm = rawStatus.replace(/[\s-]/g, '_').toUpperCase();
  const key = STATUS_MAP[norm];
  return key ? translateMessage(lang, key) : rawStatus;
}

export const localizedThemeColors: Record<Language, Record<string, { name: string; desc: string }>> = {
  en: {
    gold: { name: 'Royal Gold', desc: 'Signature warm gold & sovereign champagne' },
    maroon: { name: 'Crimson Velvet', desc: 'Deep heritage burgundy & rose scarlet' },
    emerald: { name: 'Emerald Silk', desc: 'Rich ceremonial jade & forest emerald' },
    indigo: { name: 'Midnight Indigo', desc: 'Deep navy sapphire & electric cobalt' },
    ruby: { name: 'Royal Ruby', desc: 'Vibrant bridal scarlet & crimson sheen' },
    bronze: { name: 'Warm Bronze', desc: 'Aged brass copper & caramel tone' },
    amethyst: { name: 'Deep Amethyst', desc: 'Imperial plum & soft orchid violet' },
    teal: { name: 'Peacock Teal', desc: 'Regal turquoise & radiant aqua gleam' },
    rose: { name: 'Magenta Rose', desc: 'Deep magenta pink & warm coral rose' },
    sapphire: { name: 'Sapphire Blue', desc: 'Royal oceanic cobalt & crisp cyan sky' },
    champagne: { name: 'Champagne Silk', desc: 'Soft ivory champagne & warm cream gold' },
    burgundy: { name: 'Royal Burgundy', desc: 'Deep wine velvet & imperial plum' },
    azure: { name: 'Glass Azure', desc: 'Crystal azure & frosted ice cyan' },
  },
  hi: {
    gold: { name: 'रॉयल गोल्ड', desc: 'सिग्नेचर वार्म गोल्ड और शैंपेन' },
    maroon: { name: 'क्रिमसन वेलवेट', desc: 'गहरा बरगंडी और गुलाबी लाल' },
    emerald: { name: 'एमरल्ड सिल्क', desc: 'समृद्ध जेड और पन्ना हरा' },
    indigo: { name: 'मिडनाइट इंडिगो', desc: 'गहरा नीला और कोबाल्ट' },
    ruby: { name: 'रॉयल रूबी', desc: 'चमकीला रूबी लाल और किरमिजी' },
    bronze: { name: 'वार्म ब्रॉन्ज', desc: 'तांबा पीतल और कैरामेल टोन' },
    amethyst: { name: 'डीप एमेथिस्ट', desc: 'शाही बैंगनी और ऑर्किड टोन' },
    teal: { name: 'पीकॉक टील', desc: 'मोरपंखी फ़िरोज़ा और एक्वा चमक' },
    rose: { name: 'मैजेंटा रोज़', desc: 'गहरा गुलाबी और कोरल रोज़' },
    sapphire: { name: 'सैफायर ब्लू', desc: 'समुद्री नीलम और सियान स्काई' },
    champagne: { name: 'शैंपेन सिल्क', desc: 'सॉफ्ट आइवरी और क्रीम गोल्ड' },
    burgundy: { name: 'रॉयल बरगंडी', desc: 'गहरा वाइन वेलवेट और प्लम' },
    azure: { name: 'ग्लास एज़्योर', desc: 'क्रिस्टल नीला और फ्रॉस्टेड आइस सियान' },
  },
  gu: {
    gold: { name: 'રોયલ ગોલ્ડ', desc: 'સિગ્નેચર ગોલ્ડ અને શેમ્પેઈન' },
    maroon: { name: 'ક્રિમસન વેલ્વેટ', desc: 'ઘેરો બર્ગન્ડી અને ગુલાબી લાલ' },
    emerald: { name: 'એમરાલ્ડ સિલ્ક', desc: 'સમૃદ્ધ જેડ અને નીલમણિ લીલો' },
    indigo: { name: 'મિડનાઈટ ઈન્ડિગો', desc: 'ઘેરો નેવી અને કોબાલ્ટ બ્લુ' },
    ruby: { name: 'રોયલ રૂબી', desc: 'ચમકદાર રૂબી લાલ અને કિરમજી' },
    bronze: { name: 'વોર્મ બ્રોન્ઝ', desc: 'તાંબુ-પિત્તળ અને કેરામેલ ટોન' },
    amethyst: { name: 'ડીપ એમેથિસ્ટ', desc: 'શાહી જાંબલી અને ઓર્કિડ ટોન' },
    teal: { name: 'પીકોક ટીલ', desc: 'મોરપીંછ ફિરોઝી અને એક્વા ચમક' },
    rose: { name: 'મેજેન્ટા રોઝ', desc: 'ઘેરો ગુલાબી અને કોરલ રોઝ' },
    sapphire: { name: 'સેફાયર બ્લુ', desc: 'શાહી દરિયાઈ કોબાલ્ટ અને સ્યાન' },
    champagne: { name: 'શેમ્પેઈન સિલ્ક', desc: 'સોફ્ટ આઇવરી અને ક્રીમ ગોલ્ડ' },
    burgundy: { name: 'રોયલ બર્ગન્ડી', desc: 'ઘેરો વાઇન વેલ્વેટ અને પ્લમ' },
    azure: { name: 'ગ્લાસ એઝ્યુર', desc: 'ક્રિસ્ટલ બ્લુ અને ફ્રોસ્ટેડ આઈસ સ્યાન' },
  },
};

export const localizedFontCategories: Record<Language, Record<string, string>> = {
  en: {
    inter: 'Standard Clean',
    outfit: 'Modern Geometric',
    poppins: 'Clean Rounded',
    jakarta: 'Atelier UI',
    playfair: 'Luxury Editorial',
    cinzel: 'Royal Inscription',
    cormorant: 'Haute Serif',
    roboto: 'Compact Crisp',
    indic: 'Regional Script',
    mono: 'Tabular Precision',
  },
  hi: {
    inter: 'मानक साफ़',
    outfit: 'आधुनिक ज्यामितीय',
    poppins: 'गोल साफ़',
    jakarta: 'एटेलियर UI',
    playfair: 'लक्ज़री सेरिफ़',
    cinzel: 'शाही शिलालेख',
    cormorant: 'एडिटोरियल सेरिफ़',
    roboto: 'कॉम्पैक्ट क्रिस्प',
    indic: 'क्षेत्रीय देवनागरी व गुजराती',
    mono: 'तालिका मोनोस्पेस',
  },
  gu: {
    inter: 'માનક સ્વચ્છ',
    outfit: 'આધુનિક ભૌમિતિક',
    poppins: 'ગોળાકાર સ્વચ્છ',
    jakarta: 'એટેલિયર UI',
    playfair: 'લક્ઝરી સેરીફ',
    cinzel: 'શાહી શિલાલેખ',
    cormorant: 'એડિટોરિયલ સેરીફ',
    roboto: 'કોમ્પેક્ટ ક્રિસ્પ',
    indic: 'પ્રાદેશિક ગુજરાતી અને હિન્દી',
    mono: 'ટેબ્યુલર મોનોસ્પેસ',
  },
};

export function getLocalizedThemeColor(lang: Language, colorId: string, fallbackName: string, fallbackDesc: string) {
  const entry = localizedThemeColors[lang]?.[colorId];
  return {
    name: entry?.name || fallbackName,
    desc: entry?.desc || fallbackDesc,
  };
}

export function getLocalizedFontCategory(lang: Language, fontId: string, fallbackCategory: string) {
  return localizedFontCategories[lang]?.[fontId] || fallbackCategory;
}
