import { StyleSheet, Text } from 'react-native';
import { ChevronDown } from 'lucide-react-native';
import { Glass } from './Glass';
import { Icon } from './Icon';
import { useTheme } from './theme';

// The name pill at the top left of a screen: a name (16 semibold) in frosted glass, an optional grey
// `secondary` word after it, and a chevron saying it opens a menu. Wrap it in a Pressable (or the
// menu's trigger) to make it do something. `chevronStroke` overrides the shared icon line weight.
export function NamePill({ name, secondary, chevronStroke }: { name: string; secondary?: string; chevronStroke?: number }) {
  const theme = useTheme();
  return (
    <Glass style={styles.pill} scheme={theme.scheme}>
      <Text style={[styles.name, { color: theme.text }]} numberOfLines={1}>
        {name}
        {secondary ? <Text style={[styles.secondary, { color: theme.textSecondary }]}>{'  ' + secondary}</Text> : null}
      </Text>
      <Icon as={ChevronDown} size={16} color={theme.textSecondary} strokeWidth={chevronStroke} />
    </Glass>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 40,
    paddingLeft: 16,
    paddingRight: 12,
    borderRadius: 20,
    borderCurve: 'continuous',
  },
  name: { flexShrink: 1, fontSize: 16, fontWeight: '600' },
  secondary: { fontSize: 14, fontWeight: '400' },
});
