import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from './theme';

// One line in a list, as a 40pt full-pill row (shadcn/ui's Item): an icon or a short bit of text in its place
// (a slot number), the title in semibold, a gray description after it, and something on the right (a chevron,
// a check, a button). Used for lists on every screen of an app that has no cards for them.
// `media`: the icon (draw it 16pt, in `theme.foreground`). `lead`: short text in the icon's place; `wideLead`
// gives it room for two digits so the names line up. `description`: after the title, in gray.
// `actions`: what sits on the right. `onPress`: makes the row a button. `dim`: faded (nothing there).
// `regular`: the title in regular weight (an empty slot). `variant`: 'default' is the raised pill; 'action'
// is a white pill with dark text, for "+ Add an instrument".
export function Item({
  media,
  lead,
  wideLead,
  title,
  description,
  actions,
  onPress,
  dim,
  regular,
  variant = 'default',
}: {
  media?: ReactNode;
  lead?: string;
  wideLead?: boolean;
  title: string;
  description?: string;
  actions?: ReactNode;
  onPress?: () => void;
  dim?: boolean;
  regular?: boolean;
  variant?: 'default' | 'action';
}) {
  const theme = useTheme();
  const action = variant === 'action';
  const ink = action ? theme.primaryForeground : theme.foreground;
  return (
    <View style={[styles.wrap, dim && { opacity: 0.45 }]}>
      <Pressable
        onPress={onPress}
        disabled={!onPress}
        style={({ pressed }) => [styles.pill, { backgroundColor: action ? theme.primary : theme.secondary }, pressed && { opacity: 0.7 }]}
      >
        {media ? (
          <View style={styles.media}>{media}</View>
        ) : lead ? (
          <View style={[styles.media, wideLead && styles.leadWide]}>
            {/* a number never breaks onto two lines */}
            <Text style={[styles.lead, { color: ink }]} numberOfLines={1}>
              {lead}
            </Text>
          </View>
        ) : null}
        <Text style={[styles.title, { color: ink }, regular && { fontWeight: '400' }]} numberOfLines={1}>
          {title}
          {description ? <Text style={[styles.description, { color: theme.mutedForeground }]}>{`  ${description}`}</Text> : null}
        </Text>
        {actions}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingVertical: 6 }, // 12pt between rows
  pill: { height: 40, borderRadius: 20, borderCurve: 'continuous', flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16 },
  media: { width: 16, alignItems: 'center' },
  lead: { fontSize: 16, fontWeight: '200' }, // Thin, icon-sized: reads like the line icons
  leadWide: { width: 24 },
  title: { flex: 1, fontSize: 16, fontWeight: '600' },
  description: { fontSize: 14, fontWeight: '400' },
});
