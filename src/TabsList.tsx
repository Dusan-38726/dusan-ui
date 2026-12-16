import { useRef, useState } from 'react';
import { Pressable, StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import Animated, { Extrapolation, interpolate, interpolateColor, useAnimatedStyle, useSharedValue, type SharedValue } from 'react-native-reanimated';
import { useTheme } from './theme';

// A strip of text tabs at the top of a screen (shadcn/ui's TabsList): a solid pill (`primary`) sits behind the
// chosen tab, with its label in `primaryForeground`; the others are `mutedForeground`. It is for tabs that sit
// over a pager: `position` is a fractional tab index (1.5 is halfway between tabs 1 and 2), so the pill and the
// label colors follow the finger while the pages are dragged. `restIndex` is the tab the pill rests on, drawn
// without animation if the animated values are lost. Tapping a tab calls `onSelect(index)`; the app moves
// `position`. (The bottom bar of icons is `Tabs`.)
type Box = { x: number; width: number; height: number };

function TabLabel({
  label,
  index,
  position,
  ready,
  readySV,
  active,
}: {
  label: string;
  index: number;
  position: SharedValue<number>;
  // `ready` is for the plain fallback color; `readySV` is what the animated color reads.
  ready: boolean;
  readySV: SharedValue<number>;
  active: boolean;
}) {
  const theme = useTheme();
  // Animated colors are worked out here, so they need the plain values.
  const { mutedForeground: muted, primaryForeground: onPrimary } = theme;
  const style = useAnimatedStyle(() => {
    if (readySV.value === 0) return { color: muted };
    const distance = Math.min(1, Math.abs(position.value - index));
    return { color: interpolateColor(distance, [0, 1], [onPrimary, muted]) };
  });
  return (
    <Animated.Text style={[styles.label, { color: ready && active ? onPrimary : muted }, style]} numberOfLines={1}>
      {label}
    </Animated.Text>
  );
}

export function TabsList({
  labels,
  position,
  restIndex,
  onSelect,
}: {
  labels: string[];
  position: SharedValue<number>;
  restIndex: number;
  onSelect: (index: number) => void;
}) {
  const theme = useTheme();
  const [boxes, setBoxes] = useState<(Box | undefined)[]>([]);
  const ready = labels.every((_, i) => !!boxes[i]);
  // What the animated pill reads. These are shared values, not React state captured in the animated style: a
  // captured value can be left stale (the pill stuck hidden until a tap or swipe moves `position`), but a
  // shared value always makes the style redraw.
  const boxesRef = useRef<(Box | undefined)[]>([]);
  const readySV = useSharedValue(0);
  const xsSV = useSharedValue<number[]>([]);
  const widthsSV = useSharedValue<number[]>([]);
  const xs = labels.map((_, i) => boxes[i]?.x ?? 0);
  const widths = labels.map((_, i) => boxes[i]?.width ?? 0);
  const height = boxes[0]?.height ?? 0;
  const restPill = ready ? { opacity: 1, left: xs[restIndex], width: widths[restIndex] } : { opacity: 0 };

  function handleLayout(index: number, e: LayoutChangeEvent) {
    const { x, width, height: h } = e.nativeEvent.layout;
    const prev = boxesRef.current[index];
    if (prev && prev.x === x && prev.width === width && prev.height === h) return;
    const next = [...boxesRef.current];
    next[index] = { x, width, height: h };
    boxesRef.current = next;
    setBoxes(next);
    xsSV.value = labels.map((_, i) => next[i]?.x ?? 0);
    widthsSV.value = labels.map((_, i) => next[i]?.width ?? 0);
    readySV.value = labels.every((_, i) => !!next[i]) ? 1 : 0;
  }

  const pillStyle = useAnimatedStyle(() => {
    if (readySV.value === 0) return { opacity: 0 };
    const lefts = xsSV.value;
    const range = lefts.map((_, i) => i);
    return {
      opacity: 1,
      left: interpolate(position.value, range, lefts, Extrapolation.CLAMP),
      width: interpolate(position.value, range, widthsSV.value, Extrapolation.CLAMP),
    };
  });

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <Animated.View style={[styles.pill, { height, backgroundColor: theme.primary }, restPill, pillStyle]} />
        {labels.map((label, i) => (
          <Pressable key={label} style={styles.segment} onLayout={(e) => handleLayout(i, e)} onPress={() => onSelect(i)} accessibilityRole="tab" accessibilityState={{ selected: i === restIndex }}>
            <TabLabel label={label} index={i} position={position} ready={ready} readySV={readySV} active={i === restIndex} />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', paddingHorizontal: 16, paddingTop: 8, paddingBottom: 12 },
  row: { flexDirection: 'row' },
  pill: { position: 'absolute', top: 0, borderRadius: 999, borderCurve: 'continuous' },
  segment: { paddingVertical: 8, paddingHorizontal: 14, alignItems: 'center' },
  label: { fontWeight: '600', fontSize: 14 },
});
