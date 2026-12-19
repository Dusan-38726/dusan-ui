import type { ReactNode } from 'react';
import { StyleSheet, Text } from 'react-native';
import { ChevronDown, ChevronLeft } from 'lucide-react-native';
import { Glass } from './Glass';
import { Icon } from './Icon';
import { useTheme } from './theme';

// The name pill at the top left of a screen: a name (16 semibold) in frosted glass, an optional grey
// `secondary` word after it, and a chevron saying it opens a menu. Wrap it in a Pressable (or the
// menu's trigger) to make it do something. `back` is the pill on a screen that goes back (a gig's page): a
// left chevron before the name, and the name has less room on the left. `trailing` is whatever goes at the end
// instead of the default chevron (a status icon, a padlock); pass `null` for nothing. On a `back` pill, which
// has no end chevron, it is simply added after the name.
export function NamePill({ name, secondary, back, trailing }: { name: string; secondary?: string; back?: boolean; trailing?: ReactNode }) {
  const theme = useTheme();
  return (
    <Glass style={StyleSheet.flatten([styles.pill, back && styles.back]) as object} scheme={theme.scheme}>
      {back ? <Icon as={ChevronLeft} size={16} color={theme.mutedForeground} /> : null}
      <Text style={[styles.name, { color: theme.foreground }]} numberOfLines={1}>
        {name}
        {secondary ? <Text style={[styles.secondary, { color: theme.mutedForeground }]}>{'  ' + secondary}</Text> : null}
      </Text>
      {trailing !== undefined ? trailing : back ? null : <Icon as={ChevronDown} size={16} color={theme.mutedForeground} />}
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
  back: { paddingLeft: 12, paddingRight: 16 },
  name: { flexShrink: 1, fontSize: 16, fontWeight: '600' },
  secondary: { fontSize: 14, fontWeight: '400' },
});
