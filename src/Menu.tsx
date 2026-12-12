import type { ComponentType, ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { Check, type LucideProps } from 'lucide-react-native';
import { Icon } from './Icon';
import { useTheme } from './theme';

// A drop-down menu card: 20pt corners, a hairline edge and a soft shadow. Rows highlight as pills inset
// 6pt from its edges, and lines between groups are inset 18pt. Where it goes on screen is the caller's
// (`style`: position, width, maxHeight). The shadow sits on the outer view and the rows on an inner one that
// clips them, because a view that clips cannot also draw a shadow; put long lists in a ScrollView inside.
export function MenuPanel({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const theme = useTheme();
  return (
    <View style={[styles.panel, { backgroundColor: theme.menu, borderColor: theme.menuEdge, shadowOpacity: theme.menuShadowOpacity }, style]}>
      <View style={styles.clip}>{children}</View>
    </View>
  );
}

// One row, made of up to four parts, left to right: an `icon`, the `label`, a short grey `detail`, and a
// check when it is the chosen one (`checked`). `danger` makes the row red (Sign out, Remove). `lit`
// highlights it as if pressed. The check's space is kept when there is a detail or a check, so details line
// up whether a row is checked or not.
export function MenuItem({
  label,
  icon,
  detail,
  checked,
  danger,
  lit,
  onPress,
}: {
  label: string;
  icon?: ComponentType<LucideProps>;
  detail?: string;
  checked?: boolean;
  danger?: boolean;
  lit?: boolean;
  onPress?: () => void;
}) {
  const theme = useTheme();
  const color = danger ? theme.danger : theme.text;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="menuitem"
      style={({ pressed }) => [styles.item, (pressed || lit) && { backgroundColor: theme.menuLit }]}
    >
      {icon ? <Icon as={icon} size={18} color={color} /> : null}
      <Text style={[styles.text, { color }]} numberOfLines={1}>
        {label}
      </Text>
      {detail || checked ? (
        <View style={styles.right}>
          {detail ? <Text style={[styles.detail, { color: theme.textSecondary }]}>{detail}</Text> : null}
          <View style={{ width: 18 }}>{checked ? <Icon as={Check} size={18} color={theme.text} /> : null}</View>
        </View>
      ) : null}
    </Pressable>
  );
}

export function MenuDivider() {
  const theme = useTheme();
  return <View style={[styles.line, { backgroundColor: theme.menuDivider }]} />;
}

const styles = StyleSheet.create({
  panel: {
    minWidth: 200,
    borderRadius: 20,
    borderCurve: 'continuous',
    borderWidth: StyleSheet.hairlineWidth,
    shadowColor: '#000',
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  clip: { flexShrink: 1, borderRadius: 20, borderCurve: 'continuous', overflow: 'hidden', paddingVertical: 6 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    height: 40,
    paddingHorizontal: 12,
    marginHorizontal: 6,
    marginVertical: 2,
    borderRadius: 20,
    borderCurve: 'continuous',
  },
  text: { flex: 1, fontSize: 16, fontWeight: '400' },
  right: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  detail: { fontSize: 14 },
  line: { height: StyleSheet.hairlineWidth, marginVertical: 4, marginHorizontal: 18 },
});
