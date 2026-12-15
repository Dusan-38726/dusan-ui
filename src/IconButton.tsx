import type { ReactNode } from 'react';
import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { parts } from './tokens';
import { useTheme } from './theme';

// A round button with an icon, drawn solid (the glass one is GlassButton). shadcn/ui's Button size="icon", with
// Toggle's on state: `on` shows it switched on, either filled with the main color (`onStyle="fill"`, the mute
// button, the search button while the field shows) or with a 2pt ring (`onStyle="ring"`, the chosen vote).
// `size` is its diameter (40 usual, 36 small, or a number). The child is an `Icon`, which should be drawn in
// `theme.foreground`, or in `theme.primaryForeground` while it is filled on.
export function IconButton({
  children,
  label,
  onPress,
  on,
  onStyle = 'fill',
  size = parts.iconButton.size,
  style,
}: {
  children: ReactNode;
  label: string;
  onPress: () => void;
  on?: boolean;
  onStyle?: 'fill' | 'ring';
  size?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();
  const filled = on && onStyle === 'fill';
  const ringed = on && onStyle === 'ring';
  return (
    <Pressable
      onPress={onPress}
      hitSlop={4}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={on === undefined ? undefined : { selected: on }}
      style={({ pressed }) => [
        styles.circle,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: filled ? theme.primary : theme.secondary },
        ringed && { borderWidth: 2, borderColor: theme.primary },
        pressed && { opacity: 0.7 },
        style,
      ]}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  circle: { alignItems: 'center', justifyContent: 'center', borderCurve: 'continuous' },
});
