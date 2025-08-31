import { DefaultTheme } from 'react-native-paper';

export const colors = {
  primary: '#6200EE',
  primaryVariant: '#3700B3',
  secondary: '#03DAC6',
  secondaryVariant: '#018786',
  background: '#FFFFFF',
  surface: '#FFFFFF',
  error: '#B00020',
  onPrimary: '#FFFFFF',
  onSecondary: '#000000',
  onBackground: '#000000',
  onSurface: '#000000',
  onError: '#FFFFFF',
  
  // Custom colors
  success: '#4CAF50',
  warning: '#FF9800',
  info: '#2196F3',
  lightGray: '#F5F5F5',
  mediumGray: '#9E9E9E',
  darkGray: '#424242',
  
  // Platform colors
  whatsapp: '#25D366',
  gmail: '#EA4335',
  instagram: '#E4405F',
  facebook: '#1877F2',
  viber: '#665CAC',
};

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    ...colors,
  },
};