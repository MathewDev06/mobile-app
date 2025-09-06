import { DefaultTheme, DarkTheme } from '@react-navigation/native';

export const Colors = {
  primary: '#3b82f6', // Blue color from your web app
  secondary: '#10b981', // Green color from your web app
  background: {
    light: '#ffffff',
    dark: '#121212',
  },
  text: {
    light: '#1f2937',
    dark: '#f3f4f6',
  },
  muted: {
    light: '#6b7280',
    dark: '#9ca3af',
  },
  card: {
    light: '#ffffff',
    dark: '#1e1e1e',
  },
  border: {
    light: '#e5e7eb',
    dark: '#2e2e2e',
  },
};

export const LightTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: Colors.primary,
    background: Colors.background.light,
    card: Colors.card.light,
    text: Colors.text.light,
    border: Colors.border.light,
  },
};

export const DarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: Colors.primary,
    background: Colors.background.dark,
    card: Colors.card.dark,
    text: Colors.text.dark,
    border: Colors.border.dark,
  },
};