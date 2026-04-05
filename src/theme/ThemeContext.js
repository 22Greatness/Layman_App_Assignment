import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const DARK_MODE_KEY = '@layman_dark_mode';

const LightTheme = {
  dark: false,
  colors: {
    cream: '#FDF6EE',
    creamLight: '#FFF8F0',
    white: '#FFFFFF',
    brownDark: '#2A1500',
    brownMedium: '#8B5A2B',
    brownLight: '#C4A080',
    grayLight: '#F5E8D6',
    border: '#F0E0CC',
    orange: '#E8722A',
    orangeLight: '#F5A04A',
    orangeDark: '#C45E1A',
    peachLight: '#FDE8CC',
    cardBg: '#FFFFFF',
    textPrimary: '#2A1500',
    textSecondary: '#C4A080',
    statusBar: 'dark',
  },
};

const DarkTheme = {
  dark: true,
  colors: {
    cream: '#121212',
    creamLight: '#1A1A1A',
    white: '#1E1E1E',
    brownDark: '#F5E8D6',
    brownMedium: '#C4A080',
    brownLight: '#8B7355',
    grayLight: '#2A2A2A',
    border: '#333333',
    orange: '#E8722A',
    orangeLight: '#F5A04A',
    orangeDark: '#F5A04A',
    peachLight: '#2A1500',
    cardBg: '#1E1E1E',
    textPrimary: '#F5E8D6',
    textSecondary: '#8B7355',
    statusBar: 'light',
  },
};

const ThemeContext = createContext({
  theme: LightTheme,
  isDark: false,
  toggleDarkMode: () => {},
});

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(DARK_MODE_KEY).then((val) => {
      if (val === 'true') setIsDark(true);
    });
  }, []);

  const toggleDarkMode = useCallback((value) => {
    const newVal = typeof value === 'boolean' ? value : !isDark;
    setIsDark(newVal);
    AsyncStorage.setItem(DARK_MODE_KEY, String(newVal));
  }, [isDark]);

  const theme = isDark ? DarkTheme : LightTheme;

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

export { LightTheme, DarkTheme };
