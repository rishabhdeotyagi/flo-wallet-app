// src/theme/typography.ts
export const FONTS = {
  // Sizes
  xs:   10,
  sm:   12,
  base: 14,
  md:   16,
  lg:   20,
  xl:   24,
  xxl:  32,
  xxxl: 40,
  hero: 52,

  // Weights
  thin:     '100' as const,
  light:    '300' as const,
  regular:  '400' as const,
  medium:   '500' as const,
  semibold: '600' as const,
  bold:     '700' as const,
  black:    '900' as const,

  // Line heights
  tight:   1.2,
  normal:  1.5,
  relaxed: 1.75,
};

export const SPACING = {
  xs:   4,
  sm:   8,
  md:   16,
  lg:   24,
  xl:   32,
  xxl:  48,
  xxxl: 64,
};

export const RADIUS = {
  sm:   8,
  md:   14,
  lg:   20,
  xl:   28,
  full: 999,
};

export const SHADOWS = {
  primary: {
    shadowColor:   '#7C3AED',
    shadowOffset:  { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius:  20,
    elevation:     12,
  },
  soft: {
    shadowColor:   '#000',
    shadowOffset:  { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius:  12,
    elevation:     6,
  },
};