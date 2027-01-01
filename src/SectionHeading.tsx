import { Platform, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { rgbOf } from './color';
import { useTheme } from './theme';

// The heading above a group in a list: "UPCOMING" in small gray capitals, centered, with a line on each
// side that is solid next to the word and fades to nothing at the far ends. It is only a label: a group that folds is
// headed by a FoldPill instead. `first` leaves no space above the first heading of a list; the space under a
// heading equals the space above it (16pt). `style` is for a screen that needs other space (a margin, to set how far
// the heading is from the rows above and below). The fade is a gradient; the web draws a plain line.
export function SectionHeading({
  title,
  first,
  style,
}: {
  title: string;
  first?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();
  const rgb = rgbOf(theme.mutedForeground);
  const toWord = `linear-gradient(to right, rgba(${rgb},0) 0%, rgba(${rgb},1) 100%)`;
  const fromWord = `linear-gradient(to right, rgba(${rgb},1) 0%, rgba(${rgb},0) 100%)`;
  const web = Platform.OS === 'web';
  return (
    <View style={[styles.row, first && styles.first, style]}>
      <View style={[styles.rule, web ? { backgroundColor: theme.outline } : { experimental_backgroundImage: toWord }]} />
      <Text style={[styles.text, { color: theme.mutedForeground }]}>{title}</Text>
      <View style={[styles.rule, web ? { backgroundColor: theme.outline } : { experimental_backgroundImage: fromWord }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 4, marginBottom: 16 },
  first: { marginTop: 0 },
  rule: { flex: 1, height: 1 },
  text: { fontSize: 14, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },
});
