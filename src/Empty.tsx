import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { Button } from './Button';
import { Text } from './Text';

// What a list says when there is nothing in it (shadcn/ui's Empty): a gray message, centered, and optionally the
// button that adds the first thing. `description` is a second, smaller line.
export function Empty({
  title,
  description,
  action,
  style,
}: {
  title: string;
  description?: string;
  action?: { label: string; onPress: () => void };
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[styles.wrap, style]}>
      <Text tone="muted" style={styles.text}>
        {title}
      </Text>
      {description ? (
        <Text variant="note" tone="muted" style={[styles.text, styles.description]}>
          {description}
        </Text>
      ) : null}
      {action ? <Button label={action.label} variant="secondary" onPress={action.onPress} style={styles.action} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', marginTop: 40 },
  text: { textAlign: 'center' },
  description: { marginTop: 6 },
  action: { marginTop: 24 },
});
