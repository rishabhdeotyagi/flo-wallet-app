// src/theme/colors.ts
export const COLORS = {
  // Backgrounds
  bg:              '#0A0A0F',
  bgCard:          '#12121E',
  bgElevated:      '#1A1A2E',
  bgGlass:         'rgba(255,255,255,0.05)',

  // Purple/Blue accent palette
  primary:         '#7C3AED',    // Vivid purple
  primaryLight:    '#9F67FF',    // Light purple
  primaryDark:     '#5B21B6',    // Dark purple
  primaryMuted:    'rgba(124,58,237,0.15)',
  primaryGlow:     'rgba(124,58,237,0.30)',

  secondary:       '#2563EB',    // Blue
  secondaryLight:  '#60A5FA',    // Light blue
  secondaryMuted:  'rgba(37,99,235,0.15)',

  // Gradients
  gradientPrimary: ['#7C3AED', '#2563EB'] as const,
  gradientCard:    ['#1A1A2E', '#12121E'] as const,
  gradientSuccess: ['#059669', '#10B981'] as const,

  // Text
  textPrimary:     '#F4F1FF',
  textSecondary:   '#9896B0',
  textMuted:       '#4A4860',

  // Borders
  border:          'rgba(255,255,255,0.08)',
  borderAccent:    'rgba(124,58,237,0.30)',

  // Semantic
  success:         '#10B981',
  successMuted:    'rgba(16,185,129,0.15)',
  error:           '#EF4444',
  errorMuted:      'rgba(239,68,68,0.15)',
  warning:         '#F59E0B',
  warningMuted:    'rgba(245,158,11,0.15)',

  // Transaction types
  credit:          '#10B981',
  debit:           '#EF4444',

  white:           '#FFFFFF',
  black:           '#000000',
};