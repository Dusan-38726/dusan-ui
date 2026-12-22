import { Platform, Pressable, Switch as NativeSwitch, View } from 'react-native';
import { useTheme } from './theme';

// An on/off switch (shadcn/ui's Switch). On an iPhone it is Apple's own switch; on the web it is drawn to
// look the same: a 51 x 31 pill, a white round thumb with a soft shadow. Both draw the theme's `switchOff` track
// when off and `switchOn` when on, so the two states differ by the track color, not only by the side the knob is on.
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
  if (Platform.OS !== 'web') {
    // both tracks come from the theme: left to Apple, an off switch is drawn light or dark by the phone's own mode, which can look
    // like the on track in an app that is always dark
    return <NativeSwitch value={checked} onValueChange={onCheckedChange} disabled={disabled} trackColor={{ false: theme.switchOff, true: theme.switchOn }} ios_backgroundColor={theme.switchOff} />;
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
      <View style={[{ width: 51, height: 31, borderRadius: 16, borderCurve: 'continuous', padding: 2, backgroundColor: checked ? theme.switchOn : theme.switchOff }, slide]}>
        <View
          style={[
            {
              width: 27,
              height: 27,
              borderRadius: 14,
              borderCurve: 'continuous',
              backgroundColor: '#FFFFFF',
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
