export const Colors = {
  primary: '#0D2B4E',       // Deep navy
  primaryLight: '#1A3F6F',  // Lighter navy
  primaryMuted: '#E8EFF7',  // Navy tint background
  accent: '#1A7F5A',        // Deep teal/green CTA
  accentLight: '#E6F4EF',   // Accent tint
  background: '#F8F9FA',    // Off-white
  surface: '#FFFFFF',       // Card/surface white
  border: '#E2E8F0',        // Subtle border
  borderLight: '#F1F5F9',   // Very light border

  text: '#0D1B2A',          // Near black
  textSecondary: '#4A5568',  // Medium gray
  textMuted: '#8A9BB0',      // Muted gray
  textInverse: '#FFFFFF',

  success: '#1A7F5A',
  warning: '#B45309',
  warningLight: '#FEF3C7',
  error: '#B91C1C',
  errorLight: '#FEE2E2',

  alert: '#D97706',
  alertLight: '#FFFBEB',

  separator: '#E2E8F0',
  overlay: 'rgba(13, 43, 78, 0.5)',
};

export const Typography = {
  title: { fontSize: 24, fontFamily: 'Inter-Bold', lineHeight: 29 },
  heading: { fontSize: 18, fontFamily: 'Inter-SemiBold', lineHeight: 22 },
  subheading: { fontSize: 16, fontFamily: 'Inter-SemiBold', lineHeight: 19 },
  body: { fontSize: 15, fontFamily: 'Inter-Regular', lineHeight: 22 },
  bodyMedium: { fontSize: 15, fontFamily: 'Inter-Medium', lineHeight: 22 },
  caption: { fontSize: 13, fontFamily: 'Inter-Regular', lineHeight: 18 },
  captionMedium: { fontSize: 13, fontFamily: 'Inter-Medium', lineHeight: 18 },
  label: { fontSize: 12, fontFamily: 'Inter-Medium', lineHeight: 16 },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,
};

export const Radius = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  pill: 50,
};

export const Shadow = {
  card: {
    shadowColor: '#0D2B4E',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
};
