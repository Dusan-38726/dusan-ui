import type { ComponentType } from 'react';
import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { Extrapolation, interpolate, useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import type { LucideProps } from 'lucide-react-native';
import { Icon } from './Icon';
import { parts } from './tokens';
import { useTheme } from './theme';

// The button a row reveals as you slide it sideways (swipe to delete, swipe to mark done): a solid rounded
// tile, 64pt wide, with one white icon. Put it in a swipeable row's `renderRightActions` or `renderLeftActions`
// and hand it that row's `progress` (0 when the row is shut, 1 when it is fully open): the button fades in as the
// row slides. It is as tall as the row; give `size` for a square one centered on a shorter row.
// `tone`: 'destructive' (red: delete), 'success' (green: confirm) or 'neutral' (gray: a plain action that is neither,
// such as search or pin, or an action already done, so the swipe now undoes it). `disabled` draws it gray and ignores taps. `side`: the edge it is revealed from,
// which says where the 8pt gap to the row goes. `label` words it for the screen reader ("Delete").
export function SwipeButton({
  progress,
  icon,
  tone = 'destructive',
  side = 'right',
  size,
  disabled,
  label,
  onPress,
  style,
}: {
  progress: SharedValue<number>;
  icon: ComponentType<LucideProps>;
  tone?: 'destructive' | 'success' | 'neutral';
  side?: 'left' | 'right';
  size?: number;
  disabled?: boolean;
  label?: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();
  const fade = useAnimatedStyle(() => ({ opacity: interpolate(progress.value, [0, 1], [0, 1], Extrapolation.CLAMP) }));
  const gray = disabled || tone === 'neutral';
  const fill = gray ? theme.secondary : tone === 'success' ? theme.success ?? '#22a855' : theme.destructive;
  const ink = gray ? theme.secondaryForeground : '#FFFFFF';
  return (
    <Animated.View
      style={[
        styles.tile,
        { backgroundColor: fill },
        side === 'right' ? { marginLeft: parts.swipeButton.gap } : { marginRight: parts.swipeButton.gap },
        size ? { width: size, height: size, alignSelf: 'center' } : null,
        fade,
        style,
      ]}
    >
      <Pressable
        onPress={onPress}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={label}
        style={({ pressed }) => [styles.press, pressed && styles.pressed]}
      >
        <Icon as={icon} size={parts.swipeButton.icon} color={ink} />
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  tile: { width: parts.swipeButton.width, borderRadius: parts.swipeButton.radius, borderCurve: 'continuous', overflow: 'hidden' },
  press: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.7 },
});
