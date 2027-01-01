import { Platform, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { ChevronDown, ChevronUp } from 'lucide-react-native';
import { rgbOf } from './color';
import { Icon } from './Icon';
import { FilterPill, FilterPillText } from './Pill';
import { useTheme } from './theme';

// What folds a group in a list: a gray filter pill in the middle of the row, with the group's name and a chevron (up when
// the group is `open`, down when it is folded), and a one-pixel line each side that runs out to the edge of the row. Each
// line is the pill's own color next to the pill and fades to nothing at the far end. Only the pill is tappable; a screen
// reader hears it as a button that is expanded or not. `first` leaves no space above the first one of a list; the space under
// it equals the space above it (16pt). `style` is for a screen that needs other space (a margin, to set how far it is from
// the rows above and below). The fade is a gradient: a background image on a phone, a CSS one on the web.
// (A heading that does not fold is SectionHeading.)
export function FoldPill({
  title,
  open,
  onPress,
  first,
  style,
}: {
  title: string;
  open: boolean;
  onPress: () => void;
  first?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();
  const rgb = rgbOf(theme.secondary);
  const toPill = `linear-gradient(to right, rgba(${rgb},0) 0%, rgba(${rgb},1) 100%)`;
  const fromPill = `linear-gradient(to right, rgba(${rgb},1) 0%, rgba(${rgb},0) 100%)`;
  const line = (image: string) => (Platform.OS === 'web' ? ({ backgroundImage: image } as object) : { experimental_backgroundImage: image });
  return (
    <View style={[styles.row, first && styles.first, style]}>
      <View style={[styles.rule, line(toPill)]} />
      <FilterPill expanded={open} onPress={onPress}>
        <FilterPillText>{title}</FilterPillText>
        <Icon as={open ? ChevronUp : ChevronDown} size={16} color={theme.secondaryForeground} />
      </FilterPill>
      <View style={[styles.rule, line(fromPill)]} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 4, marginBottom: 16 },
  first: { marginTop: 0 },
  rule: { flex: 1, height: 1 },
});
