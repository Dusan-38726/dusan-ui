import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import {
  BackHandler,
  Keyboard,
  PanResponder,
  Platform,
  Pressable,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  type FlatListProps,
  type ScrollViewProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { X } from 'lucide-react-native';
import { useTheme } from './theme';
import { drawer as tokens, scrim, size as sizes } from './tokens';
import { GlassButton } from './GlassButton';
import { Icon } from './Icon';

// The one bottom drawer (shadcn/ui's Drawer), the same in every app. It is a layer that fills what it is
// put in (a screen, an app's overlay layer, a modal): a dimmed backdrop and a sheet that slides up from the
// bottom edge. Where it is drawn is the app's choice, because a drawer holding sliders must not be in a
// native <Modal> (on iOS a slider there never gets its sideways drag).
//
//   <Drawer size="full" top={insets.top + 8} onClosed={() => router.back()}>
//     <DrawerHeader title="Add song" />
//     <DrawerScroll>...</DrawerScroll>
//     <DrawerFooter><Button label="Save" /></DrawerFooter>
//   </Drawer>
//
// It slides up when it is shown (`drawer.openMs`). It closes, sliding down (`drawer.closeMs`), by the X, by
// a tap outside, by Android's back button, by `useDrawer().close()` or the `ref`, or by being pulled down
// by its handle or top bar. Then `onClosed(then)` runs, where `then` is whatever `close(then)` was given:
// remove the drawer there. Touches that start in the content never move the drawer, so a slider in it
// keeps every sideways drag and the list under it keeps its scroll.
//   size    'full' reaches `top` from the screen's top, 'list' is three quarters of the layer, and 'fit' is
//           only as tall as its content, up to `maxHeight`.
//   background / sheetStyle   a node drawn behind the content (glass), and style for the sheet.

export type DrawerSize = 'full' | 'list' | 'fit';
export type DrawerHandle = { close: (then?: () => void) => void };

type DrawerContextValue = {
  close: (then?: () => void) => void;
  size: DrawerSize;
  panHandlers: object;
};

const DrawerContext = createContext<DrawerContextValue | null>(null);

// The drawer this is used in, or null outside one: `close(then)` slides it away, then runs `then`.
export function useDrawer() {
  return useContext(DrawerContext);
}

export function Drawer({
  ref,
  size = 'full',
  top = 0,
  maxHeight = '88%',
  background,
  sheetStyle,
  closeLabel = 'Close',
  onClosed,
  children,
}: {
  ref?: Ref<DrawerHandle>;
  size?: DrawerSize;
  top?: number;
  maxHeight?: ViewStyle['maxHeight'];
  background?: ReactNode;
  sheetStyle?: StyleProp<ViewStyle>;
  closeLabel?: string;
  onClosed?: (then?: () => void) => void;
  children: ReactNode;
}) {
  const theme = useTheme();
  const { height: windowHeight } = useWindowDimensions();
  // How far the sheet is below its place, in points: the height of the layer when out of sight.
  const y = useSharedValue(windowHeight);
  const layerHeight = useSharedValue(windowHeight);
  const height = useRef(windowHeight);
  const [closing, setClosing] = useState(false);
  const closingRef = useRef(false);
  const onClosedRef = useRef(onClosed);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    onClosedRef.current = onClosed;
  });
  useEffect(() => {
    y.value = withTiming(0, { duration: tokens.openMs, easing: Easing.out(Easing.cubic) });
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [y]);

  const close = useCallback(
    (then?: () => void) => {
      if (closingRef.current) return;
      closingRef.current = true;
      setClosing(true);
      Keyboard.dismiss();
      y.value = withTiming(height.current, { duration: tokens.closeMs, easing: Easing.in(Easing.cubic) });
      // Told once the slide has had its time. A drawer must never be left behind, out of sight, catching taps.
      timer.current = setTimeout(() => onClosedRef.current?.(then), tokens.closeMs + 30);
    },
    [y]
  );
  useImperativeHandle(ref, () => ({ close }), [close]);

  useEffect(() => {
    // Only Android has a back button.
    if (Platform.OS !== 'android') return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      close();
      return true;
    });
    return () => sub.remove();
  }, [close]);

  // Pulling down: only what starts on the handle or the top bar (DrawerHeader puts these on its bar).
  const closeRef = useRef(close);
  useEffect(() => {
    closeRef.current = close;
  });
  const from = useRef(0);
  const pan = useMemo(() => {
    const back = () => {
      y.value = withTiming(0, { duration: 180, easing: Easing.out(Easing.cubic) });
    };
    return PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => !closingRef.current && g.dy > 6 && g.dy > Math.abs(g.dx),
      onPanResponderGrant: () => {
        from.current = y.value;
      },
      onPanResponderMove: (_, g) => {
        y.value = Math.max(0, from.current + g.dy);
      },
      onPanResponderRelease: (_, g) => {
        if (g.dy > tokens.pullClose.distance || g.vy > tokens.pullClose.speed) closeRef.current();
        else back();
      },
      onPanResponderTerminate: back,
      onPanResponderTerminationRequest: () => false,
    });
  }, [y]);

  const context = useMemo(() => ({ close, size, panHandlers: pan.panHandlers }), [close, size, pan]);

  const backdrop = useAnimatedStyle(() => ({ opacity: 1 - Math.min(1, Math.max(0, y.value / layerHeight.value)) }));
  const slide = useAnimatedStyle(() => ({ transform: [{ translateY: y.value }] }));
  const place: ViewStyle = size === 'full' ? { top } : size === 'list' ? { height: '75%' } : { maxHeight };

  return (
    <DrawerContext.Provider value={context}>
      <View
        style={StyleSheet.absoluteFill}
        pointerEvents={closing ? 'none' : 'box-none'}
        onLayout={(e) => {
          height.current = e.nativeEvent.layout.height;
          layerHeight.value = e.nativeEvent.layout.height;
        }}
      >
        <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: `rgba(0,0,0,${scrim})` }, backdrop]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => close()} accessibilityLabel={closeLabel} />
        </Animated.View>
        {/* The sheet slides by moving, never by fading: a blur drawn behind it would not appear. */}
        <Animated.View style={[styles.sheet, place, { backgroundColor: theme.surface }, sheetStyle, slide]}>
          {background}
          {children}
        </Animated.View>
      </View>
    </DrawerContext.Provider>
  );
}

// The top bar: a grab handle, a centered title and a round glass close button on the right. It lies over
// the content (give the content `drawer.barHeight` of room above it, as DrawerScroll does), which slides
// under it. Pulling it down pulls the drawer. In a Drawer the close button closes it.
// `grabber={false}` leaves the handle off. `wrap` puts the bar inside something else.
export function DrawerHeader({
  title,
  titleSlot,
  onClose,
  grabber = true,
  wrap,
}: {
  grabber?: boolean;
  title?: string;
  titleSlot?: ReactNode;
  onClose?: () => void;
  wrap?: (bar: ReactElement) => ReactElement;
}) {
  const theme = useTheme();
  const drawer = useDrawer();
  const rgb = theme.surface === '#121212' ? '18,18,18' : hexToRgb(theme.surface);
  const bar = (
    <View style={styles.bar} {...(drawer?.panHandlers ?? {})}>
      <View
        pointerEvents="none"
        style={[
          styles.fade,
          {
            experimental_backgroundImage: `linear-gradient(to bottom, rgba(${rgb},1) 0%, rgba(${rgb},0.84) 35%, rgba(${rgb},0.5) 65%, rgba(${rgb},0.16) 85%, rgba(${rgb},0) 100%)`,
          },
        ]}
      />
      {grabber ? (
        <View style={styles.handle}>
          <View style={[styles.grabber, { backgroundColor: tokens.grabber.color }]} />
        </View>
      ) : null}
      <View style={styles.title} pointerEvents={titleSlot ? 'box-none' : 'none'}>
        {titleSlot ?? (
          <Text style={[styles.titleText, { color: theme.foreground }]} numberOfLines={1}>
            {title}
          </Text>
        )}
      </View>
      <View style={styles.close}>
        <GlassButton label="Close" onPress={onClose ?? (() => drawer?.close())} scheme={theme.scheme}>
          <Icon as={X} size={sizes.controlIcon} color={theme.foreground} />
        </GlassButton>
      </View>
    </View>
  );
  return wrap ? wrap(bar) : bar;
}

// The main button of a drawer, held `drawer.edge` from its foot and sides.
export function DrawerFooter({ children }: { children: ReactNode }) {
  return (
    <View style={styles.footer} pointerEvents="box-none">
      {children}
    </View>
  );
}

// Scrolling puts the keyboard away, and the end of the content can be brought above an open keyboard.
const SCROLL = {
  keyboardDismissMode: 'on-drag',
  keyboardShouldPersistTaps: 'handled',
  automaticallyAdjustKeyboardInsets: true,
} as const;

const BAR_INSETS = { top: tokens.barHeight };

// Starts the content below the top bar, on top of whatever padding it asks for itself.
function underBar(style: ScrollViewProps['contentContainerStyle']) {
  const own = (StyleSheet.flatten(style) ?? {}) as ViewStyle;
  const padding = own.paddingTop ?? own.paddingVertical ?? own.padding;
  return [style, { paddingTop: tokens.barHeight + (typeof padding === 'number' ? padding : 0) }];
}

// What scrolls in a drawer. In a 'fit' drawer it is only as tall as its content; in the others it fills.
// Props such as `scrollEnabled` and `automaticallyAdjustKeyboardInsets` can be set by the app.
export function DrawerScroll({ children, contentContainerStyle, style, ...props }: ScrollViewProps) {
  const drawer = useDrawer();
  return (
    <ScrollView
      {...SCROLL}
      scrollIndicatorInsets={BAR_INSETS}
      style={[drawer?.size === 'fit' ? styles.scrollFit : styles.scrollFill, style]}
      {...props}
      contentContainerStyle={underBar(contentContainerStyle)}
    >
      {children}
    </ScrollView>
  );
}

// The same for a list.
export function DrawerList<T>({ contentContainerStyle, style, ...props }: FlatListProps<T>) {
  const drawer = useDrawer();
  return (
    <FlatList
      {...SCROLL}
      scrollIndicatorInsets={BAR_INSETS}
      style={[drawer?.size === 'fit' ? styles.scrollFit : styles.scrollFill, style]}
      {...props}
      contentContainerStyle={underBar(contentContainerStyle)}
    />
  );
}

function hexToRgb(hex: string) {
  const h = hex.replace('#', '');
  const f = h.length === 3 ? h.replace(/./g, '$&$&') : h;
  return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)).join(',');
}

const styles = StyleSheet.create({
  // Cuts what slides under the top bar to the rounded corners.
  sheet: { position: 'absolute', left: 0, right: 0, bottom: 0, borderTopLeftRadius: tokens.radius, borderTopRightRadius: tokens.radius, borderCurve: 'continuous', overflow: 'hidden' },
  scrollFill: { flex: 1 },
  scrollFit: { flexGrow: 0 },
  bar: { position: 'absolute', top: 0, left: 0, right: 0, height: tokens.barHeight, zIndex: 10, userSelect: 'none' },
  fade: { position: 'absolute', top: 0, left: 0, right: 0, height: tokens.barHeight + tokens.edge },
  handle: { height: 16, paddingTop: 8, alignItems: 'center' },
  grabber: { width: tokens.grabber.width, height: tokens.grabber.height, borderRadius: tokens.grabber.height / 2 },
  // The title is centered on the same line as the round button: 16 under the handle, 40 tall.
  title: { position: 'absolute', top: 20, left: 0, right: 0, height: sizes.control, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 + sizes.control + 8 },
  titleText: { fontSize: 17, fontWeight: '600', textAlign: 'center' },
  close: { position: 'absolute', top: 20, right: 16 },
  footer: { position: 'absolute', left: tokens.edge, right: tokens.edge, bottom: tokens.edge },
});
