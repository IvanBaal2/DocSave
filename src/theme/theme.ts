import { Platform } from 'react-native';

/**
 * Blue and white: professional blue for actions, active states and icons;
 * white and light grey for backgrounds and content areas.
 */
const LIGHT = {
  bg: '#F8FAFC', // light grey background
  bgElevated: '#FFFFFF',
  surface: '#F1F5F9', // soft grey cards
  surfaceAlt: '#E2E8F0',
  surfacePressed: '#E2E8F0',
  border: '#E2E8F0',
  borderStrong: '#CBD5E1',
  text: '#0F172A', // dark navy
  textSecondary: '#64748B', // slate grey
  textMuted: '#64748B',
  primary: '#2563EB', // professional blue
  primaryBright: '#2563EB',
  primaryDeep: '#1D4ED8',
  primarySoft: '#EFF6FF', // pale blue (upload areas, selected states)
  primaryBorder: 'rgba(37,99,235,0.30)',
  onPrimary: '#FFFFFF', // text and icons on blue
  success: '#16A34A',
  successSoft: 'rgba(22,163,74,0.10)',
  danger: '#DC2626',
  dangerSoft: 'rgba(220,38,38,0.08)',
  warning: '#B45309',
  warningSoft: 'rgba(217,119,6,0.12)',
  info: '#2563EB',
  overlay: 'rgba(15,23,42,0.55)',
};

export const colors = LIGHT;

export const gradients = {
  primary: ['#2563EB', '#1D4ED8'] as const,
  hero: ['#EFF6FF', '#F8FAFC'] as const,
  card: ['#FFFFFF', '#F1F5F9'] as const,
  danger: ['#EF4444', '#DC2626'] as const,
};

export const radius = { sm: 10, md: 14, lg: 20, xl: 28, pill: 999 };
export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };

const family = Platform.select({ ios: 'System', android: 'sans-serif', default: 'System' });
const familyMedium = Platform.select({ ios: 'System', android: 'sans-serif-medium', default: 'System' });

export const type = {
  display: { fontFamily: family, fontSize: 30, fontWeight: '700' as const, letterSpacing: -0.6, color: colors.text },
  h1: { fontFamily: family, fontSize: 24, fontWeight: '700' as const, letterSpacing: -0.4, color: colors.text },
  h2: { fontFamily: familyMedium, fontSize: 18, fontWeight: '600' as const, letterSpacing: -0.2, color: colors.text },
  h3: { fontFamily: familyMedium, fontSize: 16, fontWeight: '600' as const, color: colors.text },
  body: { fontFamily: family, fontSize: 15, lineHeight: 22, color: colors.text },
  bodySecondary: { fontFamily: family, fontSize: 14, lineHeight: 20, color: colors.textSecondary },
  caption: { fontFamily: family, fontSize: 12, lineHeight: 16, color: colors.textMuted },
  overline: {
    fontFamily: familyMedium,
    fontSize: 11,
    fontWeight: '600' as const,
    letterSpacing: 1.2,
    textTransform: 'uppercase' as const,
    color: colors.textMuted,
  },
  button: { fontFamily: familyMedium, fontSize: 16, fontWeight: '600' as const, letterSpacing: 0.1 },
};

export const shadow = Platform.select({
  ios: { shadowColor: '#0F172A', shadowOpacity: 0.12, shadowRadius: 16, shadowOffset: { width: 0, height: 8 } },
  android: { elevation: 3 },
  default: {},
});
