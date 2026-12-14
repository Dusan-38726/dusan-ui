import type { Theme } from '../src';

// The values each app uses today (dark mode), read from the apps, and the values I'd pick for the shared
// design system. The gallery draws the same real components with each. Not used by the apps themselves.
export const setlistToday: Theme = {
  scheme: 'dark',
  foreground: '#f2f2f2',
  mutedForeground: '#a3a3a3',
  destructive: '#ff5a52',
  secondary: '#2d2d2d',
  secondaryForeground: '#f2f2f2',
  primary: '#ffffff',
  primaryForeground: '#000000',
  surface: '#121212',
  card: '#1d1d1d',
  popover: '#262626',
  border: '#313131',
  accent: '#313131',
  separator: '#474747',
  input: '#494949',
  outline: '#1d1d1d',
  shadowOpacity: 0.4,
};

export const mixerToday: Theme = {
  scheme: 'dark',
  foreground: '#F5F5F5',
  mutedForeground: '#9F9F9F',
  destructive: '#FF453A',
  secondary: '#000000',
  secondaryForeground: '#9F9F9F',
  primary: '#505050',
  primaryForeground: '#9F9F9F',
  surface: '#121212',
  card: '#1d1d1d',
  popover: '#262626',
  border: '#313131',
  accent: '#313131',
  separator: '#474747',
  input: '#494949',
  outline: '#1d1d1d',
  shadowOpacity: 0.4,
};

export const proposed: Theme = {
  scheme: 'dark',
  foreground: '#F5F5F5',
  mutedForeground: '#a3a3a3',
  destructive: '#FF453A',
  secondary: '#262626',
  secondaryForeground: '#F5F5F5',
  primary: '#ffffff',
  primaryForeground: '#000000',
  surface: '#121212',
  card: '#1d1d1d',
  popover: '#262626',
  border: '#313131',
  accent: '#313131',
  separator: '#474747',
  input: '#494949',
  outline: '#1d1d1d',
  shadowOpacity: 0.4,
};

// Why each proposed value, in plain words.
export const why: Record<keyof Theme, string> = {
  scheme: 'Dark first.',
  foreground: "The Mixer's. Three shades from Setlist's, so nobody will see it. Pick one.",
  mutedForeground: "Setlist's. A touch more contrast than #9F9F9F on black, otherwise the same look.",
  destructive: "The Mixer's #FF453A is Apple's own red for dark mode, so our red matches system alerts and the keyboard.",
  secondary: "#262626, the same raised grey as the menu card and the Mixer's slider and rows. One grey where there were two. Check it on a drawer (#1d1d1d): the gap is small.",
  secondaryForeground: "Full text color, not the Mixer's grey: grey on black reads as disabled, and a filter has to look tappable.",
  primary: "White. The chosen filter must be unmistakable. The Mixer's #505050 on black is faint and its text does not change.",
  primaryForeground: 'Black on the white fill.',
  surface: 'A drawer. The darkest step above the screen, so a card (#1d1d1d) inside it looks the same as on the screen.',
  card: 'A card on a screen, and a dialog. Setlist\'s card color; the Mixer\'s #1B1B1B goes away.',
  popover: 'Already the same in both apps. Keep.',
  border: 'Already the same. Keep.',
  accent: 'Already the same. Keep.',
  separator: 'Already the same. Keep.',
  input: "Setlist's outline around a text field.",
  outline: 'The line around an outlined card (a card that is finished with); the same grey as a filled card in the dark.',
  shadowOpacity: 'Already the same. Keep.',
};
