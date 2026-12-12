import type { Theme } from '../src';

// The values each app uses today (dark mode), read from the apps, and the values I'd pick for the shared
// design system. The gallery draws the same real components with each. Not used by the apps themselves.
export const setlistToday: Theme = {
  scheme: 'dark',
  text: '#f2f2f2',
  textSecondary: '#a3a3a3',
  danger: '#ff5a52',
  pill: '#2d2d2d',
  pillText: '#f2f2f2',
  pillActive: '#ffffff',
  pillActiveText: '#000000',
  action: '#2d2d2d',
  actionText: '#f2f2f2',
  actionPrimary: '#ffffff',
  actionPrimaryText: '#000000',
  menu: '#262626',
  menuEdge: '#313131',
  menuLit: '#313131',
  menuDivider: '#474747',
  menuShadowOpacity: 0.4,
};

export const mixerToday: Theme = {
  scheme: 'dark',
  text: '#F5F5F5',
  textSecondary: '#9F9F9F',
  danger: '#FF453A',
  pill: '#000000',
  pillText: '#9F9F9F',
  pillActive: '#505050',
  pillActiveText: '#9F9F9F',
  action: '#000000',
  actionText: '#9F9F9F',
  actionPrimary: '#505050',
  actionPrimaryText: '#9F9F9F',
  menu: '#262626',
  menuEdge: '#313131',
  menuLit: '#313131',
  menuDivider: '#474747',
  menuShadowOpacity: 0.4,
};

export const proposed: Theme = {
  scheme: 'dark',
  text: '#F5F5F5',
  textSecondary: '#a3a3a3',
  danger: '#FF453A',
  pill: '#262626',
  pillText: '#F5F5F5',
  pillActive: '#ffffff',
  pillActiveText: '#000000',
  action: '#262626',
  actionText: '#F5F5F5',
  actionPrimary: '#ffffff',
  actionPrimaryText: '#000000',
  menu: '#262626',
  menuEdge: '#313131',
  menuLit: '#313131',
  menuDivider: '#474747',
  menuShadowOpacity: 0.4,
};

// Why each proposed value, in plain words.
export const why: Record<keyof Theme, string> = {
  scheme: 'Dark first.',
  text: "The Mixer's. Three shades from Setlist's, so nobody will see it. Pick one.",
  textSecondary: "Setlist's. A touch more contrast than #9F9F9F on black, otherwise the same look.",
  danger: "The Mixer's #FF453A is Apple's own red for dark mode, so our red matches system alerts and the keyboard.",
  pill: "#262626, the same raised grey as the menu card and the Mixer's slider and rows. One grey where there were two. Check it on a drawer (#1d1d1d): the gap is small.",
  pillText: "Full text color, not the Mixer's grey: grey on black reads as disabled, and a filter has to look tappable.",
  pillActive: "White. The chosen filter must be unmistakable. The Mixer's #505050 on black is faint and its text does not change.",
  pillActiveText: 'Black on the white fill.',
  action: 'Same raised grey as the filter pill, so plain buttons and filters belong together.',
  actionText: 'Full text color, like filters.',
  actionPrimary: "White for the one main action on a screen. The Mixer has no primary button today, only a dimmer 'chosen' state.",
  actionPrimaryText: 'Black on the white fill.',
  menu: 'Already the same in both apps. Keep.',
  menuEdge: 'Already the same. Keep.',
  menuLit: 'Already the same. Keep.',
  menuDivider: 'Already the same. Keep.',
  menuShadowOpacity: 'Already the same. Keep.',
};
