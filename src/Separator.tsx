import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from './theme';

// A hairline between two things (shadcn/ui's Separator). Horizontal by default; `orientation="vertical"` is a
// line standing between two columns, which takes the height of the row it is in. Give margins in `style`.
// `soft` is the fainter see-through line for the edge of glass (a header, a tab bar, a sheet title) or between
// sections of a screen; pin it to an edge with `position: 'absolute'` in `style`.
export function Separator({ orientation = 'horizontal', soft, style }: { orientation?: 'horizontal' | 'vertical'; soft?: boolean; style?: StyleProp<ViewStyle> }) {
  const theme = useTheme();
  return (
    <View
      accessibilityRole="none"
      style={[
        orientation === 'horizontal' ? { height: StyleSheet.hairlineWidth } : { width: StyleSheet.hairlineWidth, alignSelf: 'stretch' },
        { backgroundColor: soft ? theme.hairline ?? theme.separator : theme.separator },
        style,
      ]}
    />
  );
}
