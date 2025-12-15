export const colors = {
  primary: '#38BDF8', // Voice Glow Blue (Primary)
  primaryLight: '#7DD3FC',
  primaryDark: '#0284C7',
  secondary: '#A78BFA', // Soft Purple Glow (Secondary)
  accent: '#38BDF8', // Voice Glow Blue accent
  success: '#10B981', // Green
  warning: '#F59E0B', // Amber
  error: '#EF4444', // Red
  background: '#0F172A', // Soft dark navy
  surface: '#111827', // Dark surface/cards
  text: '#E5E7EB', // Text Primary (light)
  textSecondary: '#9CA3AF', // Text Muted (light gray)
  textLight: '#6B7280', // Light Muted (darker gray)
  border: '#1E293B', // Dark border
  calm: '#A78BFA', // Soft Purple Glow for calming states
  calmLight: '#C4B5FD', // Light purple glow
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: '700' as const,
    lineHeight: 40,
  },
  h2: {
    fontSize: 24,
    fontWeight: '600' as const,
    lineHeight: 32,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  bodyLarge: {
    fontSize: 18,
    fontWeight: '400' as const,
    lineHeight: 28,
  },
  caption: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
};

// Also provide a default export for compatibility with different import styles
const theme = {
  colors,
  spacing,
  borderRadius,
  typography,
};

// Small runtime check (helps diagnose Hermes import issues)
try {
  // eslint-disable-next-line no-console
  console.log('theme loaded:', Object.keys(theme));
} catch (e) {}

export default theme;

