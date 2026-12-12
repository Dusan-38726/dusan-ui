import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { Check } from 'lucide-react-native';
import { Icon } from './Icon';
import { useTheme } from './theme';

// A drop-down menu card: 20pt corners, a hairline edge and a soft shadow. Rows highlight as pills inset
// 6pt from its edges, and lines between groups are inset 18pt. Where it goes on screen is the caller's.
export function MenuPanel({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const theme = useTheme();
  return (
    <View style={[styles.panel, { backgroundColor: theme.menu, borderColor: theme.menuEdge, shadowOpacity: theme.menuShadowOpacity }, style]}>
      {children}
    </View>
  );
}

// One row: the label, and at the right a check when it is the chosen one, with a short grey `detail`
// before the check ("2 saved") or an `icon`. `lit` highlights it as if pressed.
export function MenuItem({
  label,
  checked,
  detail,
  icon,
  danger,
  lit,
  onPress,
}: {
  label: string;
  checked?: boolean;
  detail?: string;
  icon?: ReactNode;
  danger?: boolean;
  lit?: boolean;
  onPress?: () => void;
}) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="menuitem"
      style={({ pressed }) => [styles.item, (pressed || lit) && { backgroundColor: theme.menuLit }]}
    >
      <Text style={[styles.text, { color: danger ? theme.danger : theme.text }]} numberOfLines={1}>
        {label}
      </Text>
      {detail || checked ? (
        <View style={styles.right}>
          {detail ? <Text style={[styles.detail, { color: theme.textSecondary }]}>{detail}</Text> : null}
          {/* the check's space is kept, so details line up whether a row is checked or not */}
          <View style={{ width: 18 }}>{checked ? <Icon as={Check} size={18} color={theme.text} /> : null}</View>
        </View>
      ) : (
        icon
      )}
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
    paddingVertical: 6,
    borderWidth: StyleSheet.hairlineWidth,
    shadowColor: '#000',
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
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
  text: { flexShrink: 1, fontSize: 16, fontWeight: '400' },
  right: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  detail: { fontSize: 14 },
  line: { height: StyleSheet.hairlineWidth, marginVertical: 4, marginHorizontal: 18 },
});
