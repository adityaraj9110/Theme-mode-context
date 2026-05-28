import { useContext } from 'react';
import { ThemeContext } from './theme.context';

export const useThemeState = () => {
  const { mode, toggleTheme } = useContext(ThemeContext);

  return {
    mode,
    toggleTheme,
  };
};
