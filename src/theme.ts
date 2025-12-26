export const Colors = {
  baseLight: '#F5F4F8', // warm off-white
  baseDark: '#0E0F11', // deep charcoal
  accentCyan: '#5FEED2', // muted neon cyan (use sparingly)
  accentLav: '#BDA7FF', // muted lavender for secondary accents
  glassTint: 'rgba(255,255,255,0.06)',
  glassTintDark: 'rgba(255,255,255,0.06)',
  glassTintLight: 'rgba(0,0,0,0.06)',
  subtleText: '#9AA0A6',
  success: '#7CD89C',
  warning: '#FFCE84',
  danger: '#FF8A80',
};

export const Typography = {
  display: { fontSize: 36, lineHeight: 44, fontWeight: '700' as const },
  heading: { fontSize: 22, lineHeight: 30, fontWeight: '600' as const },
  body: { fontSize: 16, lineHeight: 22, fontWeight: '300' as const },
  label: { fontSize: 12, lineHeight: 16, fontWeight: '500' as const },
  monoNumber: { fontFamily: 'System', fontWeight: '600' as const },
};

export const Layout = {
  radiusLarge: 20,
  radiusXL: 28,
  spacing: {
    xs: 8,
    sm: 12,
    md: 20,
    lg: 28,
    xl: 40,
  },
};

export const Motion = {
  durationShort: 220,
  durationMed: 420,
  durationLong: 800,
  easingSoft: 'cubic-bezier(0.22, 1, 0.36, 1)', // expressive and calm
  spring: { damping: 14, stiffness: 120 },
};

export const Z = {
  background: 0,
  surface: 1,
  overlay: 10,
  fab: 20,
};