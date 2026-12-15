import { useEffect, useMemo, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import { Card } from './Card';
import { useTheme } from './theme';
import type { StyleProp, ViewStyle } from 'react-native';

// Wheels drawn like the iPhone's own (a drum): one or more columns side by side, the rows turn away and
// fade toward the top and bottom, and the chosen row sits in a faint rounded band. Each column snaps to a
// row; tapping a row brings it to the middle. It is built from a plain scroll view, with no extra library.
// A column is `{ labels, index, onChange(index), width? }`: without a `width` the columns share the row evenly.
// `onChange` is called when a wheel comes to rest. `style` is for the card around the wheels.
export type WheelColumn = {
  labels: string[];
  index: number;
  onChange: (index: number) => void;
  width?: number;
};

const ITEM = 36;
const VISIBLE = 7;
const rad = (deg: number) => (deg * Math.PI) / 180;

// How each row is turned (in degrees, around the horizontal axis), moved and faded, by how many rows it is
// from the middle: the same drum as the iPhone's picker.
type Face = { index: number; deg: number; offsetY: number; opacity: number };
function makeFaces(): { faces: Face[]; height: number } {
  const steps = Math.trunc((VISIBLE + 2) / 2);
  const stepDeg = 90 / steps;
  const degrees = Array.from({ length: steps }, (_, i) => (i + 1) * stepDeg);
  const shown = degrees.map((d) => ITEM * Math.cos(rad(d)));
  const free = shown.map((h) => ITEM - h);
  const offsets = free.map((f, i) => f / 2 + free.slice(0, i).reduce((a, b) => a + b, 0));
  const opacityOf = (i: number) => ([0, 0.2, 0.35, 0.45, 0.5][i] ?? Math.min(1, 0.5 + i * 0.5));
  const top = degrees
    .map<Face>((deg, i) => ({ index: -(i + 1), deg, opacity: opacityOf(degrees.length - 1 - i), offsetY: -offsets[i] }))
    .reverse();
  const bottom = degrees.map<Face>((deg, i) => ({ index: i + 1, deg: -deg, opacity: opacityOf(degrees.length - 1 - i), offsetY: offsets[i] }));
  const faces = [...top, { index: 0, deg: 0, offsetY: 0, opacity: 1 }, ...bottom];
  const height = faces.reduce((sum, f) => sum + ITEM * Math.cos(rad(Math.abs(f.deg))), 0);
  return { faces, height };
}
const { faces: FACES, height: HEIGHT } = makeFaces();
const PAD = (HEIGHT - ITEM) / 2;

function Wheel({ labels, index, onChange, width }: WheelColumn) {
  const theme = useTheme();
  const scrollRef = useRef<{ scrollTo: (o: { y: number; animated: boolean }) => void } | null>(null);
  const scrollY = useRef(new Animated.Value(index * ITEM)).current;
  const start = useRef({ x: 0, y: index * ITEM }).current;
  // the row the wheel last settled on (or was told to show), so a change from outside can be told from its own
  const shown = useRef(index);
  const positioned = useRef(false);

  const place = () => {
    if (positioned.current) return;
    positioned.current = true;
    scrollRef.current?.scrollTo({ y: index * ITEM, animated: false });
  };
  useEffect(() => {
    if (index !== shown.current) {
      shown.current = index;
      scrollRef.current?.scrollTo({ y: index * ITEM, animated: true });
    }
  }, [index]);

  const settle = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const i = Math.min(Math.max(Math.round(e.nativeEvent.contentOffset.y / ITEM), 0), labels.length - 1);
    if (i === shown.current) return;
    shown.current = i;
    onChange(i);
  };
  const choose = (i: number) => {
    scrollRef.current?.scrollTo({ y: i * ITEM, animated: true });
    if (i !== shown.current) {
      shown.current = i;
      onChange(i);
    }
  };

  const rows = useMemo(
    () =>
      labels.map((label, i) => {
        const input = FACES.map((f) => ITEM * (i + f.index));
        return {
          label,
          opacity: scrollY.interpolate({ inputRange: input, outputRange: FACES.map((f) => f.opacity), extrapolate: 'clamp' }),
          rotateX: scrollY.interpolate({ inputRange: input, outputRange: FACES.map((f) => `${f.deg}deg`) }),
          translateY: scrollY.interpolate({ inputRange: input, outputRange: FACES.map((f) => f.offsetY) }),
        };
      }),
    [labels, scrollY]
  );

  return (
    <View
      style={[width ? { width } : styles.flex, { height: HEIGHT }]}
      accessible
      accessibilityRole="adjustable"
      accessibilityValue={{ text: labels[index] }}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={(e) => choose(Math.min(Math.max(index + (e.nativeEvent.actionName === 'increment' ? 1 : -1), 0), labels.length - 1))}
    >
      {/* the chosen row's band, behind the text, as faint as the iPhone's */}
      <View style={styles.bandWrap} pointerEvents="none">
        <View style={[styles.band, { backgroundColor: theme.foreground }]} />
      </View>
      <Animated.ScrollView
        ref={(node) => {
          scrollRef.current = node as typeof scrollRef.current;
        }}
        nestedScrollEnabled
        contentOffset={start}
        onContentSizeChange={place}
        showsVerticalScrollIndicator={false}
        snapToInterval={ITEM}
        decelerationRate="fast"
        scrollEventThrottle={16}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: true })}
        onMomentumScrollEnd={settle}
        onScrollEndDrag={(e) => {
          // a flick goes on to a momentum end, which settles it; a drag that stops dead settles here
          if (Math.abs(e.nativeEvent.velocity?.y ?? 0) < 0.05) settle(e);
        }}
        contentContainerStyle={{ paddingVertical: PAD }}
      >
        {rows.map((r, i) => (
          <Pressable key={`${r.label}-${i}`} onPress={() => choose(i)} accessible={false}>
            <Animated.View style={[styles.item, { opacity: r.opacity, transform: [{ translateY: r.translateY }, { rotateX: r.rotateX }, { perspective: 1000 }] }]}>
              <Text style={[styles.text, { color: theme.foreground }]}>{r.label}</Text>
            </Animated.View>
          </Pressable>
        ))}
      </Animated.ScrollView>
    </View>
  );
}

export function WheelPicker({ columns, gap = 0, style }: { columns: WheelColumn[]; gap?: number; style?: StyleProp<ViewStyle> }) {
  return (
    <Card style={[styles.card, { gap }, style]}>
      {columns.map((column, i) => (
        <Wheel key={i} {...column} />
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', justifyContent: 'center', padding: 0, overflow: 'hidden' },
  flex: { flex: 1, maxWidth: 150 },
  item: { height: ITEM, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 24, fontWeight: '400' },
  bandWrap: { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, justifyContent: 'center' },
  band: { height: ITEM, marginHorizontal: 16, borderRadius: 22, borderCurve: 'continuous', opacity: 0.05 },
});
