import { useEffect, useRef, useState, type ComponentType } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, View } from 'react-native';
import { Check, CircleAlert, type LucideProps } from 'lucide-react-native';
import { Button } from './Button';
import { Icon } from './Icon';
import { useTheme } from './theme';
import { size, toast as t } from './tokens';

// A short message that slides in over the app and puts itself away after 5 seconds (shadcn/ui's Sonner).
// It never blocks anything: a pill with an optional icon, a title, an optional smaller line under it and an
// optional action ("Undo", "View"). A darker fill shrinks toward the left as the time runs out; tap the
// toast to put it away early. Solid, not glass: it is a message, not a control.
// `tone`: 'default' (the menu's grey, no icon), 'success' (dark green, a check) or 'warning' (dark orange, an
// exclamation mark). `icon` replaces the tone's icon. `description` makes it 52pt tall instead of 40.
// `position` and `offset`: which edge it slides in from and how far from that edge it rests; the app picks
// them (the Mixer's is at the top over its top bar, Setlist's at the bottom above its tab bar). It lays itself
// out inside whatever fills the screen.
// `open`: false slides it away, then `onExited` is called. `onClose` is called when it should go, however
// that was decided (timed out, tapped, or its action pressed). Apps usually use `toast()` and <Toaster />
// (Toaster.tsx), which keep one toast at a time, and not this directly.
export type ToastProps = {
  title: string;
  description?: string;
  tone?: 'default' | 'success' | 'warning';
  icon?: ComponentType<LucideProps>;
  action?: { label: string; onPress: () => void };
  duration?: number;
  position?: 'top' | 'bottom';
  offset?: number;
  open?: boolean;
  onClose?: () => void;
  onExited?: () => void;
};

export function Toast({
  title,
  description,
  tone = 'default',
  icon,
  action,
  duration = t.showMs,
  position = 'top',
  offset = 16,
  open = true,
  onClose,
  onExited,
}: ToastProps) {
  const theme = useTheme();
  const dark = theme.scheme === 'dark';
  const colors = tone === 'success' ? t.success[theme.scheme] : tone === 'warning' ? t.warning[theme.scheme] : null;
  const bg = colors ? colors.bg : theme.popover;
  const fill = colors ? colors.fill : theme.accent;
  const iconColor = colors ? colors.icon : theme.foreground;
  const glyph = icon ?? (tone === 'success' ? Check : tone === 'warning' ? CircleAlert : undefined);
  const tall = !!description;
  const height = tall ? t.tallHeight : t.height;

  const [slide] = useState(() => new Animated.Value(0)); // 0 = off the edge, 1 = in place
  const [left] = useState(() => new Animated.Value(1)); // time left: 1 = all of it, 0 = none
  const exited = useRef(onExited);
  exited.current = onExited;
  const closed = useRef(onClose);
  closed.current = onClose;

  useEffect(() => {
    if (!open) return;
    slide.setValue(0);
    left.setValue(1);
    Animated.timing(slide, { toValue: 1, duration: t.inMs, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
    Animated.timing(left, { toValue: 0, duration: duration, easing: Easing.linear, useNativeDriver: true }).start();
    const timer = setTimeout(() => closed.current?.(), duration);
    return () => clearTimeout(timer);
  }, [open, duration, slide, left]);

  useEffect(() => {
    if (open) return;
    Animated.timing(slide, { toValue: 0, duration: t.outMs, easing: Easing.in(Easing.cubic), useNativeDriver: true }).start(
      () => exited.current?.(),
    );
  }, [open, slide]);

  const away = (position === 'top' ? -1 : 1) * (offset + height + 24);
  const edge = position === 'top' ? { top: offset } : { bottom: offset };

  return (
    <Animated.View
      pointerEvents={open ? 'box-none' : 'none'}
      style={[
        styles.at,
        edge,
        { opacity: slide, transform: [{ translateY: slide.interpolate({ inputRange: [0, 1], outputRange: [away, 0] }) }] },
      ]}
    >
      <Pressable
        onPress={() => closed.current?.()}
        accessibilityRole="alert"
        style={[
          styles.toast,
          { height, borderRadius: height / 2, backgroundColor: bg, paddingRight: action ? 4 : 16 },
          { shadowOpacity: theme.shadowOpacity },
        ]}
      >
        {/* the time left: a darker fill, clipped to the pill, shrinking toward the left */}
        <View style={[styles.timeClip, { borderRadius: height / 2 }]} pointerEvents="none">
          <Animated.View style={[styles.timeFill, { backgroundColor: fill, transform: [{ scaleX: left }] }]} />
        </View>
        {glyph ? (
          <View>
            <Icon as={glyph} size={size.controlIcon} color={iconColor} />
          </View>
        ) : null}
        <View style={styles.words}>
          <Text style={[styles.title, { color: theme.foreground }]} numberOfLines={1}>
            {title}
          </Text>
          {description ? (
            <Text style={[styles.description, { color: theme.mutedForeground }]} numberOfLines={1}>
              {description}
            </Text>
          ) : null}
        </View>
        {action ? (
          <Button
            size="sm"
            label={action.label}
            onPress={() => {
              closed.current?.();
              action.onPress();
            }}
          />
        ) : null}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  at: { position: 'absolute', left: 16, right: 16 },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderCurve: 'continuous',
    paddingLeft: 14,
    shadowColor: '#000',
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  // rounded like the pill, so the fill's left end stays round; its shrinking right side is a straight cut
  timeClip: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderCurve: 'continuous', overflow: 'hidden' },
  timeFill: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, transformOrigin: 'left' },
  words: { flex: 1 },
  title: { fontSize: 16, fontWeight: '600' },
  description: { fontSize: 13, marginTop: 1 },
});
