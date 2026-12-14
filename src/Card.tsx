import { Pressable, StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import type { ReactNode } from 'react';
import { useTheme } from './theme';
import { card as tokens } from './tokens';

// One thing in a list (a song, an event, an entry) or a block inside a dialog. Named after shadcn/ui's
// Card, with its CardTitle and CardDescription. `variant`:
//   'default'  the card color, for cards on a screen or in a drawer
//   'muted'    one step lighter, for a card inside a dialog (which is itself card-colored)
//   'outline'  no fill, a 1pt line (the theme's `outline`): a card that is finished with, such as a past event
// Give `onPress` to make the whole card a button.
export function Card({
  children,
  variant = 'default',
  onPress,
  selected,
  style,
}: {
  children: ReactNode;
  variant?: 'default' | 'muted' | 'outline';
  onPress?: () => void;
  // the card in a group that is chosen: a 2pt outline in the text color
  selected?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();
  const surface = [
    styles.card,
    variant === 'default' && { backgroundColor: theme.card },
    variant === 'muted' && { backgroundColor: theme.secondary },
    variant === 'outline' && { borderWidth: 1, borderColor: theme.outline },
    selected && { borderWidth: 2, borderColor: theme.foreground },
    style,
  ];
  if (!onPress) return <View style={surface}>{children}</View>;
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={({ pressed }) => [surface, pressed && styles.pressed]}>
      {children}
    </Pressable>
  );
}

export function CardTitle({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  const theme = useTheme();
  return <Text style={[styles.title, { color: theme.foreground }, style]}>{children}</Text>;
}

export function CardDescription({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  const theme = useTheme();
  return <Text style={[styles.description, { color: theme.mutedForeground }, style]}>{children}</Text>;
}

const styles = StyleSheet.create({
  card: { borderRadius: tokens.radius, borderCurve: 'continuous', padding: tokens.padding },
  pressed: { opacity: 0.7 },
  title: { fontSize: 16, fontWeight: '600' },
  description: { fontSize: 14, marginTop: 4 },
});
