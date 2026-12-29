import { Platform, Pressable, Switch as NativeSwitch, View } from 'react-native';
import { useTheme } from './theme';

// An on/off switch (shadcn/ui's Switch). On an iPhone it is Apple's own switch; on the web it is drawn to
// look the same: a 51 x 31 pill with a round thumb and a soft shadow.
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
  if (Platform.OS !== 'web') {
    // both tracks and the thumb are set here: left to Apple, an off switch is drawn light or dark by the phone's own mode, which can look
    // like the on track in an app that is always dark
    return (
      <NativeSwitch
        value={checked}
        onValueChange={onCheckedChange}
        disabled={disabled}
        trackColor={{ false: c.trackOff, true: c.trackOn }}
        thumbColor={checked ? c.thumbOn : c.thumbOff}
        ios_backgroundColor={c.trackOff}
      />
    );
  }
  const slide = { transitionProperty: 'transform, background-color', transitionDuration: '0.2s' } as object;
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked, disabled: !!disabled }}
      disabled={disabled}
      onPress={() => onCheckedChange?.(!checked)}
      style={{ opacity: disabled ? 0.5 : 1 }}
    >
      <View style={[{ width: 51, height: 31, borderRadius: 16, borderCurve: 'continuous', padding: 2, backgroundColor: checked ? c.trackOn : c.trackOff }, slide]}>
        <View
          style={[
            {
              width: 27,
              height: 27,
              borderRadius: 14,
              borderCurve: 'continuous',
              backgroundColor: checked ? c.thumbOn : c.thumbOff,
              transform: [{ translateX: checked ? 20 : 0 }],
              boxShadow: '0 3px 8px rgba(0,0,0,0.15), 0 1px 1px rgba(0,0,0,0.16), 0 3px 1px rgba(0,0,0,0.1)',
            },
            slide,
          ]}
        />
      </View>
    </Pressable>
  );
}
