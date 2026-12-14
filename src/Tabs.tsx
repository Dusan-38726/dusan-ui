import { useEffect, useRef, useState, type ComponentType } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import type { LucideProps } from 'lucide-react-native';
import { Glass } from './Glass';
import { Icon } from './Icon';
import { useTheme } from './theme';
import { size, tabBar } from './tokens';

// The bottom tab bar (shadcn/ui's Tabs, as a floating glass pill): five or so choices, each a thin icon
// with its name under it, fixed along the bottom of the screen, 16pt from the sides and the bottom edge.
// A lighter pill sits behind the current choice and slides to the next over 220ms; the slide runs on the
// phone's UI thread (Reanimated), so a screen being built can't make it stutter. Tap a choice to pick
// it; there is no dragging. Each choice is as wide as its name plus an equal share of the room left over.
// `items`: the choices, in order, each with a `value`, a `label` and a Lucide `icon`.
// `value`: the current choice. `onValueChange`: called with the choice that was tapped.
// The bar moves to a tapped choice at once and only then calls `onValueChange` (one frame later), so a
// screen that takes a moment to build doesn't hold the highlight back. If `value` never follows the tap
// (the app refused it), the bar goes back to `value` after a second.
export type TabsItem = { value: string; label: string; icon: ComponentType<LucideProps> };

export function Tabs({
  items,
  value,
  onValueChange,
}: {
  items: TabsItem[];
  value: string;
  onValueChange: (value: string) => void;
}) {
  const theme = useTheme();
  const dark = theme.scheme === 'dark';
  // the choice just tapped, shown before the app has caught up
  const [picked, setPicked] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => setPicked(null), [value]);
  useEffect(() => () => clearTimeout(timer.current), []);
  const current = items.findIndex((i) => i.value === (picked ?? value));
  const [segs, setSegs] = useState<({ x: number; w: number } | undefined)[]>([]);
  const left = useSharedValue(0);
  const width = useSharedValue(0);
  const placed = useRef(false);

  // The highlight hugs the current choice: it jumps there the first time, then slides.
  const seg = segs[current];
  useEffect(() => {
    if (!seg) return;
    if (!placed.current) {
      placed.current = true;
      left.value = seg.x;
      width.value = seg.w;
      return;
    }
    const to = { duration: tabBar.slideMs, easing: Easing.inOut(Easing.ease) };
    left.value = withTiming(seg.x, to);
    width.value = withTiming(seg.w, to);
  }, [seg?.x, seg?.w]); // eslint-disable-line react-hooks/exhaustive-deps
  const slide = useAnimatedStyle(() => ({ left: left.value, width: width.value }));

  return (
    <View style={styles.at} pointerEvents="box-none">
      <Glass style={styles.bar} scheme={theme.scheme}>
        {seg ? (
          <Animated.View
            style={[styles.highlight, slide, { backgroundColor: dark ? tabBar.highlight.dark : tabBar.highlight.light }]}
            pointerEvents="none"
          />
        ) : null}
        {items.map((item, i) => {
          const color = i === current ? theme.foreground : theme.mutedForeground;
          return (
            <Pressable
              key={item.value}
              onPress={() => {
                setPicked(item.value);
                clearTimeout(timer.current);
                timer.current = setTimeout(() => setPicked(null), 1000);
                requestAnimationFrame(() => onValueChange(item.value));
              }}
              onLayout={(e) => {
                const { x, width: w } = e.nativeEvent.layout;
                setSegs((old) => {
                  const next = [...old];
                  next[i] = { x, w };
                  return next;
                });
              }}
              accessibilityRole="tab"
              accessibilityLabel={item.label}
              accessibilityState={{ selected: i === current }}
              style={styles.seg}
            >
              <Icon as={item.icon} size={size.controlIcon} color={color} />
              <Text style={[styles.label, { color }]} numberOfLines={1}>
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </Glass>
    </View>
  );
}

const styles = StyleSheet.create({
  at: { position: 'absolute', left: tabBar.side, right: tabBar.side, bottom: tabBar.bottom, userSelect: 'none' },
  bar: { flexDirection: 'row', height: tabBar.height, borderRadius: tabBar.height / 2, borderCurve: 'continuous', padding: tabBar.pad },
  highlight: {
    position: 'absolute',
    top: tabBar.pad,
    height: tabBar.height - tabBar.pad * 2,
    borderRadius: (tabBar.height - tabBar.pad * 2) / 2,
    borderCurve: 'continuous',
  },
  // each choice is as wide as its name, plus the same share of the room left over
  seg: { flexGrow: 1, flexShrink: 1, flexBasis: 'auto', paddingHorizontal: 2, alignItems: 'center', justifyContent: 'center', gap: 4 },
  label: { fontSize: 11, fontWeight: '500' },
});
