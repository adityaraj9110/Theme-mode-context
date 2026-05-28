import type { ThemeContextData } from './theme.type';
import { createContext } from 'react';

export const ThemeContext = createContext<ThemeContextData>({
  mode: 'dark',
  toggleTheme: () => {},
});
