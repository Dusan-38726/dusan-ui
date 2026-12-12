import { createContext, useContext, type ReactNode } from 'react';

// The colors the components read, by what they are for. An app gives its own values through a
// ThemeProvider (an app with light and dark modes gives the set for the mode on screen). Components
// never contain a color of their own.
export type Theme = {
  scheme: 'dark' | 'light';
  // text and icons
  text: string;
  textSecondary: string;
  danger: string;
  // a pill (filter, chip, small action button)
  pill: string;
  pillText: string;
  pillActive: string;
  pillActiveText: string;
  // a menu card, and the rows and lines inside it
  menu: string;
  menuEdge: string;
  menuLit: string;
  menuDivider: string;
  menuShadowOpacity: number;
};

// Used when an app has not given one: a neutral dark set.
export const defaultTheme: Theme = {
  scheme: 'dark',
  text: '#f2f2f2',
  textSecondary: '#a3a3a3',
  danger: '#ff5a52',
  pill: '#2d2d2d',
  pillText: '#f2f2f2',
  pillActive: '#ffffff',
  pillActiveText: '#000000',
  menu: '#262626',
  menuEdge: '#313131',
  menuLit: '#313131',
  menuDivider: '#474747',
  menuShadowOpacity: 0.4,
};

const ThemeContext = createContext<Theme>(defaultTheme);

export function ThemeProvider({ theme, children }: { theme: Theme; children: ReactNode }) {
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
