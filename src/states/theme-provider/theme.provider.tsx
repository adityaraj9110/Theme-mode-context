import { useState, type ReactNode } from 'react';
import type { ThemeContextData } from './theme.type';
import { ThemeContext } from './theme.context';

type Props = {
  children: ReactNode;
};
export const ThemeProvider = ({ children }: Props) => {
  const [mode, setMode] = useState<ThemeContextData['mode']>('dark');

  const toggleTheme = () => {
    setMode((prev) => {
      if (prev === 'dark') return 'light';
      return 'dark';
    });
  };

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
