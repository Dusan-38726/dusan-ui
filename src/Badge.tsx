import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { parts } from './tokens';
import { Text } from './Text';
import { useTheme } from './theme';

// A small status mark (shadcn/ui's Badge): a pill with a short label. `variant`: 'secondary' (a gray pill), 'outline'
// (a line, no fill; "not yet"), 'destructive' (red). An app with a state of its own (a green "done") gives
// `fill` and `color` itself; both are plain colors. `icon` draws before the label, or after it with
// `iconPosition="end"`.
export function Badge({
  label,
  variant = 'secondary',
  fill,
  color,
  icon,
  iconPosition = 'start',
  style,
}: {
  label: string;
  variant?: 'secondary' | 'outline' | 'destructive';
  fill?: string;
  color?: string;
  icon?: ReactNode;
  iconPosition?: 'start' | 'end';
  style?: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();
  const background = fill ?? (variant === 'secondary' ? theme.secondary : variant === 'destructive' ? theme.destructive : 'transparent');
  const ink = color ?? (variant === 'destructive' ? '#ffffff' : variant === 'outline' ? theme.mutedForeground : theme.foreground);
  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: background, borderColor: variant === 'outline' && !fill ? theme.separator : 'transparent' },
        style,
      ]}
    >
      {iconPosition === 'start' ? icon : null}
      <Text variant="label" style={{ color: ink }}>
        {label}
      </Text>
      {iconPosition === 'end' ? icon : null}
    </View>
  );
}

// A status dot: a small filled circle (a song is ready, something needs a look).
export function StatusDot({ color, size = 8 }: { color: string; size?: number }) {
  return <View style={{ width: size, height: size, borderRadius: size / 2, borderCurve: 'continuous', backgroundColor: color }} />;
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    height: parts.badge.height,
    paddingHorizontal: parts.badge.padX,
    borderRadius: 999,
    borderCurve: 'continuous',
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
});
