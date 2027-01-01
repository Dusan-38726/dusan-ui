import { Platform, Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { ChevronDown, ChevronUp } from 'lucide-react-native';
import { rgbOf } from './color';
import { Icon } from './Icon';
import { useTheme } from './theme';

// The heading above a group in a list: "UPCOMING" in small gray capitals at the left, and a line that starts
// next to the word, is solid there and fades to nothing at the right edge. Give `onPress` and the word gets a
// chevron (down when `collapsed`, up when open) and the whole row, the line included, is a button that folds the
// group. `first` leaves no space above the first heading of a list; the space under a heading equals the space
// above it (16pt). `style` is for a screen that needs other space (a margin, to set how far the heading is
// from the rows above and below, or a left padding, to line the word up with the titles inside a card). The fade
// is a gradient; the web draws a plain line.
export function SectionHeading({
  title,
  collapsed = false,
  onPress,
  first,
  style,
}: {
  title: string;
  collapsed?: boolean;
  onPress?: () => void;
  first?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();
  const rgb = rgbOf(theme.mutedForeground);
  const fromWord = `linear-gradient(to right, rgba(${rgb},1) 0%, rgba(${rgb},0) 100%)`;
  const web = Platform.OS === 'web';
  const content = (
    <>
      <View style={styles.word}>
        <Text style={[styles.text, { color: theme.mutedForeground }]}>{title}</Text>
        {onPress ? <Icon as={collapsed ? ChevronDown : ChevronUp} size={14} color={theme.mutedForeground} /> : null}
      </View>
      <View style={[styles.rule, web ? { backgroundColor: theme.outline } : { experimental_backgroundImage: fromWord }]} />
    </>
  );
  const row = [styles.row, first && styles.first, style];
  return onPress ? (
    <Pressable style={row} onPress={onPress} hitSlop={8} accessibilityRole="button" accessibilityState={{ expanded: !collapsed }}>
      {content}
    </Pressable>
  ) : (
    <View style={row}>{content}</View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 4, marginBottom: 16 },
  first: { marginTop: 0 },
  word: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  rule: { flex: 1, height: 1 },
  text: { fontSize: 14, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },
});
