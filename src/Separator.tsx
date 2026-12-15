import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from './theme';

// A hairline between two things (shadcn/ui's Separator). Horizontal by default; `orientation="vertical"` is a
// line standing between two columns, which takes the height of the row it is in. Give margins in `style`.
export function Separator({ orientation = 'horizontal', style }: { orientation?: 'horizontal' | 'vertical'; style?: StyleProp<ViewStyle> }) {
  const theme = useTheme();
  return (
    <View
      accessibilityRole="none"
      style={[
        orientation === 'horizontal' ? { height: StyleSheet.hairlineWidth } : { width: StyleSheet.hairlineWidth, alignSelf: 'stretch' },
        { backgroundColor: theme.separator },
        style,
      ]}
    />
  );
}
