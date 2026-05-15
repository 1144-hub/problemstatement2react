/**
 * Design Tokens — Connection Obligation Terms
 * Maps the original CSS :root variables to React Native constants.
 */

export const Colors = {
  primary: '#2196F3',
  primaryLight: '#64B5F6',
  primaryDark: '#1976D2',
  primarySurface: '#E3F2FD',
  secondary: '#4CAF50',

  bg: '#F5F5F5',
  surface: '#FFFFFF',

  textPrimary: '#212121',
  textSecondary: '#757575',
  textHint: '#9E9E9E',
  textBody: '#333333',

  border: '#E0E0E0',
  borderDark: '#BDBDBD',

  error: '#F44336',
  warning: '#FF9800',
  success: '#4CAF50',

  // Toast
  toastBg: '#1e293b',
  toastText: '#f1f5f9',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const Radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

export const Typography = {
  fontFamily: 'Inter_400Regular',
  fontFamilyMedium: 'Inter_500Medium',
  fontFamilySemiBold: 'Inter_600SemiBold',
  fontFamilyBold: 'Inter_700Bold',
  fontFamilyExtraBold: 'Inter_800ExtraBold',
};

export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
  },
};
