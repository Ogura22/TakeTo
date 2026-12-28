// Tokens de design do TakeTo (os mesmos do mockup aprovado).

export const colors = {
  brand: '#00A67E',
  brandSoft: '#E6F7F2',
  brandText: '#007A5C',
  ink: '#0F172A',
  text: '#0F172A',
  textMuted: '#64748B',
  textSubtle: '#94A3B8',
  background: '#F7F8FA',
  surface: '#FFFFFF',
  border: '#E2E8F0',
  track: '#E8EBF0',
  danger: '#EF4444',
} as const;

export const radius = { sm: 10, md: 14, lg: 18, xl: 22, pill: 999 } as const;

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 28 } as const;

export const shadow = {
  card: {
    shadowColor: '#0F172A',
    shadowOpacity: 0.08,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  soft: {
    shadowColor: '#0F172A',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
} as const;
