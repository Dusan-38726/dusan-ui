import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { Text } from './Text';

// A label above a control, with room under it for the next one (shadcn/ui's Field). `hint` is a gray line
// under the control; `error` is a red one (and wins over the hint).
export function Field({
  label,
  hint,
  error,
  children,
  style,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[styles.wrap, style]}>
      <Text variant="label" style={styles.label}>
        {label}
      </Text>
      {children}
      {error ? (
        <Text variant="caption" tone="destructive" style={styles.below}>
          {error}
        </Text>
      ) : hint ? (
        <Text variant="caption" tone="muted" style={styles.below}>
          {hint}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 16 },
  label: { marginBottom: 6 },
  below: { marginTop: 6 },
});
