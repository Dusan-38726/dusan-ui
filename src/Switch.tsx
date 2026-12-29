import { useEffect, useRef } from 'react';
import { Animated, Pressable, View } from 'react-native';
import { useTheme } from './theme';

// An on/off switch (shadcn/ui's Switch): a 51 x 31 pill with a round thumb and a soft shadow, drawn the same on a phone and on
// the web. It is not Apple's own switch: that one draws its off state in the phone's own style and ignores the colors an app
// gives it, which made on and off look alike in an app that is always dark.
//
// The two states differ in more than the side the thumb is on: when it is off, the track AND the thumb are 50% further
// from the theme's `switchOn` color than when it is on. On the dark theme that is 50% darker (a #909090 track becomes
// #484848 and the white thumb #808080); on the light theme it is 50% lighter (a black track becomes #808080; a white thumb
// cannot get lighter, so it stays white).
function mix(hex: string, towards: number, amount: number): string {
  const n = parseInt(hex.slice(1), 16);
  const channel = (shift: number) => Math.round(((n >> shift) & 255) * (1 - amount) + towards * amount);
  return '#' + [16, 8, 0].map((shift) => channel(shift).toString(16).padStart(2, '0')).join('');
}

export function switchColors(scheme: 'dark' | 'light', switchOn: string) {
  const towards = scheme === 'dark' ? 0 : 255;
  return {
    trackOn: switchOn,
    trackOff: mix(switchOn, towards, 0.5),
    thumbOn: '#FFFFFF',
    thumbOff: scheme === 'dark' ? mix('#FFFFFF', 0, 0.5) : '#FFFFFF',
  };
}

export function Switch({
  checked,
  onCheckedChange,
  disabled,
}: {
  checked: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
}) {
  const theme = useTheme();
  const c = switchColors(theme.scheme, theme.switchOn);
  // 0 = off, 1 = on. The on layers fade in over the off ones, and the thumb slides: all of it opacity and movement, so it runs
  // on the phone's own thread.
  const progress = useRef(new Animated.Value(checked ? 1 : 0)).current;
  useEffect(() => {
    Animated.timing(progress, { toValue: checked ? 1 : 0, duration: 200, useNativeDriver: true }).start();
  }, [checked, progress]);

  const thumb = {
    position: 'absolute' as const,
    top: 2,
    left: 2,
    width: 27,
    height: 27,
    borderRadius: 14,
    borderCurve: 'continuous' as const,
    boxShadow: '0 3px 8px rgba(0,0,0,0.15), 0 1px 1px rgba(0,0,0,0.16), 0 3px 1px rgba(0,0,0,0.1)',
  };
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked, disabled: !!disabled }}
      disabled={disabled}
      onPress={() => onCheckedChange?.(!checked)}
      style={{ opacity: disabled ? 0.5 : 1 }}
    >
      <View style={{ width: 51, height: 31, borderRadius: 16, borderCurve: 'continuous', overflow: 'hidden', backgroundColor: c.trackOff }}>
        <Animated.View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: c.trackOn, opacity: progress }} />
        <Animated.View style={[thumb, { backgroundColor: c.thumbOff, transform: [{ translateX: progress.interpolate({ inputRange: [0, 1], outputRange: [0, 20] }) }] }]} />
        <Animated.View
          style={[thumb, { backgroundColor: c.thumbOn, opacity: progress, transform: [{ translateX: progress.interpolate({ inputRange: [0, 1], outputRange: [0, 20] }) }] }]}
        />
      </View>
    </Pressable>
  );
}
