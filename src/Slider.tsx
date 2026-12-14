import { useEffect, useRef, useState, type ComponentRef, type ReactNode, type Ref } from 'react';
import { Animated, Platform, StyleSheet, Text, View, type LayoutChangeEvent, type ViewProps } from 'react-native';
import { useTheme } from './theme';
import { slider as t, toast } from './tokens';

// How a slider looks (shadcn/ui's Slider, drawn as a fill box). It draws only; it never reacts to a touch.
// The app that owns the level does the dragging and gives the picture its numbers.
//   The bar: a 40pt pill. Its name sits inside on the left; a tag on the right (a number, "flat", "muted").
//   The fill: the part up to the level, lighter toward the end that moves. `centered` grows it out from the
//     middle (a tone control: a cut to the left, a boost to the right); `flat` is then a plain circle.
//   The left: an icon (`media`) or a short bit of text (`lead`), and the name with an optional gray description.
//   The ticks: faint marks every 10%, only on the empty part. `usual` adds a long mark at that level that
//     shows over the fill too (the usual gain for this instrument).
//   The ends: while it is dragged, `ends` swaps the name and tag for a word at each end ("thinner", "warmer")
//     with the number in the middle; they fade in over 150ms.
//   The live level: a lighter layer 4pt in from the bar's ends, that an app moves like a meter. `level.value`
//     is how far it reaches (0 to 1 of the bar's width: inside the fill, or across the whole bar, as the app
//     decides); `level.hot` and `level.clip` (0 to 1) fade in amber and red near the top. Give numbers, or
//     Animated values to move it without redrawing the slider.
//   States: `muted` (orange icon and tag), `unavailable` (a darker bar, grayed), `dragging` (a faint outline).
//   `dimWords` grays the tag ("flat", "off": nothing applied). `barProps` and `barRef` go on the bar itself, so an
//   app can attach its drag handlers and measure where the bar is on the screen; `right` sits beside the bar.
type Animatable = number | Animated.Value;
export type SliderLevel = { value: Animatable; hot?: Animatable; clip?: Animatable };

export function Slider({
  value,
  label,
  description,
  media,
  lead,
  words,
  fill,
  centered,
  flat,
  muted,
  unavailable,
  dragging,
  ticks = true,
  usual,
  ends,
  level,
  right,
  dimWords,
  barProps,
  barRef,
}: {
  value: number;
  label: string;
  description?: string;
  media?: ReactNode;
  lead?: string;
  words?: string;
  fill?: string;
  centered?: boolean;
  flat?: boolean;
  muted?: boolean;
  unavailable?: boolean;
  dragging?: boolean;
  ticks?: boolean;
  usual?: number;
  ends?: { low: string; high: string };
  level?: SliderLevel;
  right?: ReactNode;
  dimWords?: boolean;
  barProps?: ViewProps;
  barRef?: Ref<ComponentRef<typeof View>>;
}) {
  const theme = useTheme();
  const dark = theme.scheme === 'dark';
  const mode = dark ? 'dark' : 'light';
  const END = t.height / 2; // the radius of the fill's round ends
  const [boxW, setBoxW] = useState(0);
  const travel = Math.max(0, boxW - END * 2);
  const onLayout = (e: LayoutChangeEvent) => {
    setBoxW(e.nativeEvent.layout.width);
    barProps?.onLayout?.(e);
  };

  const norm = Math.min(1, Math.max(0, value));
  const off = !!unavailable || (!centered && (norm <= 0 || !!muted));
  const span = centered
    ? { left: `${Math.min(norm, 0.5) * 100}%` as const, right: `${(1 - Math.max(norm, 0.5)) * 100}%` as const }
    : { left: 0, right: `${(1 - norm) * 100}%` as const };
  const toLeft = !!centered && norm < 0.5;
  const fillColor = fill ?? theme.mutedForeground;
  const bar = unavailable ? t.unavailable : theme.secondary;
  const gradient = `linear-gradient(${toLeft ? 'to left' : 'to right'}, ${bar}, ${fillColor})`;
  const gradientStyle = Platform.OS === 'web' ? ({ backgroundImage: gradient } as object) : ({ experimental_backgroundImage: gradient } as object);

  // ticks are hidden where the fill covers them
  const fillFrom = off ? 0 : centered ? Math.min(norm, 0.5) * travel : 0;
  const fillTo = off ? 0 : (centered ? Math.max(norm, 0.5) : norm) * travel + END * 2;
  const underFill = (pct: number) => !off && boxW > 0 && (pct / 100) * boxW >= fillFrom && (pct / 100) * boxW <= fillTo;

  // the ends fade in while it is dragged
  const showEnds = !!ends && !!dragging;
  const [endsIn] = useState(() => new Animated.Value(0));
  useEffect(() => {
    Animated.timing(endsIn, { toValue: showEnds ? 1 : 0, duration: 150, useNativeDriver: true }).start();
  }, [showEnds, endsIn]);

  const warm = toast.warning[mode].icon;
  const ink = unavailable ? theme.mutedForeground : theme.foreground;
  const dim = theme.mutedForeground;
  const tagColor = muted ? warm : unavailable || dimWords ? dim : theme.foreground;

  // the live level: its width and fades are Animated values, so an app can move them without a redraw
  const lv = useAnimated(level?.value ?? 0);
  const hot = useAnimated(level?.hot ?? 0);
  const clip = useAnimated(level?.clip ?? 0);
  const levelWidth = lv.interpolate({ inputRange: [0, 0.01, 1], outputRange: [0, END * 2 - t.inset * 2, END * 2 + travel - t.inset * 2], extrapolate: 'clamp' });

  return (
    <View style={styles.row}>
      <View
        {...barProps}
        ref={barRef}
        style={[styles.box, { backgroundColor: bar }, Platform.OS === 'web' && ({ userSelect: 'none' } as object)]}
        onLayout={onLayout}
        accessibilityRole="adjustable"
        accessibilityValue={{ min: 0, max: 100, now: Math.round(norm * 100) }}
        accessibilityState={{ disabled: !!unavailable }}
      >
        <View style={[styles.track, { left: END, right: END }]} pointerEvents="none">
          {off ? null : (
            <View style={[styles.span, span]}>
              {flat ? <View style={[styles.fill, { backgroundColor: fillColor, borderRadius: END }]} /> : <View style={[styles.fill, { borderRadius: END }, gradientStyle]} />}
            </View>
          )}
          {level ? (
            <>
              <Animated.View style={[styles.live, { width: levelWidth, left: -END + t.inset, borderRadius: END - t.inset, backgroundColor: t.level[mode] }]} />
              <Animated.View style={[styles.live, { width: levelWidth, left: -END + t.inset, borderRadius: END - t.inset, backgroundColor: t.hot, opacity: hot }]} />
              <Animated.View style={[styles.live, { width: levelWidth, left: -END + t.inset, borderRadius: END - t.inset, backgroundColor: t.clip, opacity: clip }]} />
            </>
          ) : null}
        </View>
        {ticks ? (
          <View style={styles.ticks} pointerEvents="none">
            {t.ticks
              .filter((p) => !underFill(p))
              .map((p) => (
                <View key={p} style={[styles.tick, { left: `${p}%`, backgroundColor: t.tick[mode] }, p === 50 && usual === undefined && [styles.tickMid, { backgroundColor: t.tickMid[mode] }]]} />
              ))}
            {usual !== undefined && !unavailable && boxW > 0 ? (
              <View style={[styles.tick, styles.tickMid, { left: END + usual * travel, backgroundColor: t.tickMid[mode] }]} />
            ) : null}
          </View>
        ) : null}
        {ends ? (
          <Animated.View style={[styles.ends, { opacity: endsIn }]} pointerEvents="none">
            <Text style={[styles.endWord, { color: dim }]} numberOfLines={1}>
              {ends.low}
            </Text>
            {words ? (
              <Text style={[styles.endValue, { color: dimWords ? dim : theme.foreground }]} numberOfLines={1}>
                {words}
              </Text>
            ) : null}
            <Text style={[styles.endWord, styles.endRight, { color: dim }]} numberOfLines={1}>
              {ends.high}
            </Text>
          </Animated.View>
        ) : null}
        <View style={[styles.content, showEnds && styles.hidden]} pointerEvents="none">
          {media ? (
            <View style={styles.icon}>{media}</View>
          ) : lead ? (
            <View style={styles.icon}>
              <Text style={[styles.lead, { color: ink }]}>{lead}</Text>
            </View>
          ) : null}
          <Text style={[styles.label, { color: muted ? dim : ink }]} numberOfLines={1}>
            {label}
            {description ? <Text style={[styles.description, { color: unavailable ? dim : dim }]}>{`  ${description}`}</Text> : null}
          </Text>
          {words ? <Text style={[styles.words, { color: tagColor }]}>{words}</Text> : null}
        </View>
        {dragging ? <View style={[styles.outline, { borderColor: t.outline[mode] }]} pointerEvents="none" /> : null}
      </View>
      {right}
    </View>
  );
}

// A number or an Animated value, as an Animated value that follows it.
function useAnimated(x: Animatable): Animated.Value {
  const own = useRef(new Animated.Value(typeof x === 'number' ? x : 0)).current;
  useEffect(() => {
    if (typeof x === 'number') own.setValue(x);
  }, [x, own]);
  return typeof x === 'number' ? own : x;
}

const END = t.height / 2;
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 6 },
  box: { flex: 1, height: t.height, borderRadius: END, borderCurve: 'continuous', overflow: 'hidden', justifyContent: 'center' },
  outline: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderRadius: END, borderCurve: 'continuous', borderWidth: 1 },
  // the span's ends are the centers of the fill's round ends, so the track is inset by half the bar's height
  track: { position: 'absolute', top: 0, bottom: 0 },
  ticks: { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 },
  tick: { position: 'absolute', top: END - 3, width: 1, height: 6, marginLeft: -0.5 },
  tickMid: { top: END - 6, height: 12 },
  span: { position: 'absolute', top: 0, bottom: 0 },
  fill: { position: 'absolute', left: -END, right: -END, top: 0, bottom: 0, borderCurve: 'continuous', opacity: 0.9 },
  live: { position: 'absolute', top: t.inset, bottom: t.inset, borderCurve: 'continuous' },
  content: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, gap: 10 },
  icon: { width: 16, alignItems: 'center' },
  label: { flex: 1, fontSize: 16, fontWeight: '600' },
  description: { fontSize: 14, fontWeight: '400' },
  lead: { fontSize: 16, fontWeight: '200' },
  words: { fontSize: 14, fontWeight: '400' },
  ends: { position: 'absolute', left: 16, right: 16, top: 0, bottom: 0, flexDirection: 'row', alignItems: 'center', gap: 10 },
  endWord: { flex: 1, fontSize: 14, fontWeight: '400' },
  endRight: { textAlign: 'right' },
  endValue: { fontSize: 14, fontWeight: '600' },
  hidden: { opacity: 0 },
});
