import type { Theme } from '../src';

// The values each app uses today (dark mode), read from the apps. The gallery shows the same real
// components in both, so the differences are visible. Not used by the apps themselves.
export const setlistToday: Theme = {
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

export const mixerToday: Theme = {
  scheme: 'dark',
  text: '#F5F5F5',
  textSecondary: '#9F9F9F',
  danger: '#FF453A',
  pill: '#000000',
  pillText: '#9F9F9F',
  pillActive: '#505050',
  pillActiveText: '#9F9F9F',
  menu: '#262626',
  menuEdge: '#313131',
  menuLit: '#313131',
  menuDivider: '#474747',
  menuShadowOpacity: 0.4,
};
