import type { ComponentType } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import type { LucideProps } from 'lucide-react-native';
import { icon as tokens } from './tokens';

// The stroke (in Lucide's 24-point grid) that draws a line `lineWidth` points thick at `size`.
export const iconStroke = (size: number, lineWidth: number = tokens.lineWidth) =>
  Math.min(tokens.maxStroke, Math.max(tokens.minStroke, (24 * lineWidth) / size));

// A circle or square icon is drawn 20 of its 24 grid points wide, plus its line: the share of the icon's
// size the drawing takes up at `size`, for things that line the drawing up with something else.
export const iconInk = (size: number, lineWidth: number = tokens.lineWidth) => (20 + iconStroke(size, lineWidth)) / 24;

// One Lucide icon, drawn the design system's way. `as` is the Lucide component. `color` is a plain
// color value (an app that uses self-changing colors resolves them first). `filled` colors the inside
// of a closed shape (a heart, a play triangle). `strokeWidth` overrides the shared line weight.
export function Icon({
  as: Glyph,
  size = 24,
  color,
  filled,
  strokeWidth,
  style,
}: {
  as: ComponentType<LucideProps>;
  size?: number;
  color?: string;
  filled?: boolean;
  strokeWidth?: number;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Glyph
      size={size}
      color={color}
      strokeWidth={strokeWidth ?? iconStroke(size)}
      fill={filled ? color : 'none'}
      style={style as never}
    />
  );
}
