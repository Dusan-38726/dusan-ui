import type { ComponentProps } from 'react';
import { Text as NativeText } from 'react-native';
import { type as scale } from './tokens';
import { useTheme } from './theme';

// Text set in the design system's type scale (see `type` in tokens). `variant` picks the size and weight;
// `tone` the color: 'default' (the text color), 'muted' (gray) or 'destructive' (red). Anything else (an
// alignment, a margin, a line limit) goes in `style` and `numberOfLines` as usual.
export type TextVariant = keyof typeof scale;

export function Text({
  variant = 'body',
  tone = 'default',
  style,
  ...props
}: ComponentProps<typeof NativeText> & { variant?: TextVariant; tone?: 'default' | 'muted' | 'destructive' }) {
  const theme = useTheme();
  const color = tone === 'muted' ? theme.mutedForeground : tone === 'destructive' ? theme.destructive : theme.foreground;
  return <NativeText {...props} style={[scale[variant], { color }, style]} />;
}
