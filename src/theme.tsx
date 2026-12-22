import { createContext, useContext, type ReactNode } from 'react';

// The colors the components read, by what they are for. An app gives its own values through a
// ThemeProvider (an app with light and dark modes gives the set for the mode on screen). Components
// never contain a color of their own.
export type Theme = {
  scheme: 'dark' | 'light';
  // Named as shadcn/ui names its colors: a fill, and the color of what is drawn on it ("...Foreground").
  // text and icons
  foreground: string;
  mutedForeground: string;
  // the color of what deletes something
  destructive: string;
  // the one main action, and the chosen filter: a fill, and the text on it
  primary: string;
  primaryForeground: string;
  // a raised pill: a button, a filter pill, a chip, a dropdown showing its choice
  secondary: string;
  secondaryForeground: string;
  // the steps of grey a layer sits on, darkest first: the screen (`background`), a drawer (`surface`), then a
  // card or a dialog (`card`), then a raised control, a menu or a card inside a dialog (`secondary` / `popover`)
  background: string;
  surface: string;
  card: string;
  // a menu card, its edge, and a pressed or highlighted row
  popover: string;
  border: string;
  accent: string;
  // the hairline between rows inside a card (Separator)
  separator: string;
  // the line between groups in a menu (DropdownMenuSeparator); on the lighter menu card it needs a brighter
  // line than `separator`. Leave it out and `separator` is used.
  menuSeparator?: string;
  // the faint see-through line along the edge of glass (a header, a tab bar, a sheet title); a `soft` Separator
  // draws it. Leave it out and `separator` is used.
  hairline?: string;
  // a solid green: a swipe button that confirms something. Leave it out and #22a855 is used.
  success?: string;
  // the line around a text field, and the line around an outlined card (a card that is finished with)
  input: string;
  outline: string;
  // a switch: the track when it is on, and when it is off (the web draws the switch; a phone draws Apple's own with these tracks)
  switchOn: string;
  switchOff: string;
  shadowOpacity: number;
};

// Used when an app has not given one: a neutral dark set.
export const defaultTheme: Theme = {
  scheme: 'dark',
  foreground: '#f2f2f2',
  mutedForeground: '#a3a3a3',
  destructive: '#ff5a52',
  primary: '#ffffff',
  primaryForeground: '#000000',
  secondary: '#2d2d2d',
  secondaryForeground: '#f2f2f2',
  background: '#000000',
  surface: '#121212',
  card: '#1d1d1d',
  popover: '#262626',
  border: '#313131',
  accent: '#313131',
  separator: '#474747',
  input: '#494949',
  outline: '#1d1d1d',
  switchOn: '#909090',
  switchOff: '#3a3a3a',
  shadowOpacity: 0.4,
};

const ThemeContext = createContext<Theme>(defaultTheme);

export function ThemeProvider({ theme, children }: { theme: Theme; children: ReactNode }) {
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
