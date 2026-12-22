import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { parts, type as scale } from './tokens';
import { useTheme } from './theme';

// The plain row for inside a card, a drawer or a form (shadcn/ui's Item without the pill `Item` draws): from
// left to right
//   ItemMedia     an optional picture or icon, as wide as it is
//   ItemContent   the text: a title (16 semibold) and a description under it (14 gray); either may be left out
//   ItemActions   an optional action at the right end (an icon button, a chevron, a spinner)
// The row is as tall as its content (no minimum; the card around it adds the padding) and centers its slots. The
// title and description wrap, so a long name makes the row taller. Give `onPress` to make the whole row a button.
export function ItemRow({
  children,
  onPress,
  accessibilityLabel,
  style,
}: {
  children: ReactNode;
  onPress?: () => void;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}) {
  const row = [styles.row, style];
  if (!onPress) return <View style={row}>{children}</View>;
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={accessibilityLabel} style={({ pressed }) => [row, pressed && { opacity: 0.7 }]}>
      {children}
    </Pressable>
  );
}

export function ItemMedia({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={style}>{children}</View>;
}

/**
 * The text of a row: a title and a description under it. The description wraps by default; give `descriptionLines`
 * to cut it to that many lines with an ellipsis (a note that can be long, on a row that should stay short). The title
 * is semibold; give `titleWeight="regular"` for a row that should read as plain text, like the lists on a home screen.
 */
export function ItemContent({
  title,
  description,
  descriptionLines,
  titleWeight = 'strong',
}: {
  title?: string;
  description?: string;
  descriptionLines?: number;
  titleWeight?: 'strong' | 'regular';
}) {
  const theme = useTheme();
  return (
    <View style={styles.content}>
      {title ? (
        <Text style={[titleWeight === 'regular' ? scale.body : scale.strong, { color: theme.foreground }]}>
          {title}
        </Text>
      ) : null}
      {description ? (
        <Text numberOfLines={descriptionLines} style={[scale.note, { color: theme.mutedForeground }]}>
          {description}
        </Text>
      ) : null}
    </View>
  );
}

export function ItemActions({ children }: { children: ReactNode }) {
  return <View style={styles.actions}>{children}</View>;
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: parts.itemRow.gap },
  content: { flex: 1, gap: 2 },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
});
